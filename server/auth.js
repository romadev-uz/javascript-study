import express from 'express';
import { rateLimit } from 'express-rate-limit';
import { randomBytes, randomUUID, createHash, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const derive = promisify(scrypt);
const lifetime = 7 * 24 * 60 * 60 * 1000;
const invalidLogin = "Email yoki parol noto'g'ri.";
const projection = { _id: 0, id: 1, email: 1, name: 1, goal: 1, role: 1, avatarColor: 1, createdAt: 1 };
const safeText = (value, max) => typeof value === 'string' && value.trim().length > 0 && value.length <= max;
const digest = token => createHash('sha256').update(token).digest('hex');
const hashPassword = (password, salt) => derive(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 });

async function accountDocument(name, email, password, role) {
  const salt = randomBytes(16).toString('hex');
  const hash = (await hashPassword(password, salt)).toString('hex');
  return { id: randomUUID(), name, email, salt, hash, role,
    goal: 'frontend-basics', avatarColor: '#5c6bc0', createdAt: new Date() };
}

export async function seedConfiguredAccounts(users, env) {
  const accounts = [];
  for (const role of ['admin', 'user']) {
    const prefix = 'DEFAULT_' + role.toUpperCase();
    const email = env[prefix + '_EMAIL']?.trim().toLowerCase();
    const password = env[prefix + '_PASSWORD'];
    if (!email && !password) continue;
    if (!safeText(email, 254) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !password || password.length < 12 || password.length > 256) {
      throw new Error(prefix + ' email va parolini tekshiring (12–256 belgi).');
    }
    if (accounts.some(account => account.email === email)) {
      throw new Error('DEFAULT_ADMIN_EMAIL va DEFAULT_USER_EMAIL turlicha bo‘lishi kerak.');
    }
    accounts.push({ email, password, role });
  }
  for (const { email, password, role } of accounts) {
    const filter = { email, role, seededRole: role };
    if (await users.findOne(filter, { projection: { _id: 1 } })) continue;
    const doc = await accountDocument(role === 'admin' ? 'Admin' : 'User', email, password, role);
    try {
      await users.updateOne(filter, { $setOnInsert: { ...doc, seededRole: role } }, { upsert: true });
    } catch (error) {
      if (error.code !== 11000) throw error;
      if (!await users.findOne(filter)) {
        throw new Error('DEFAULT_' + role.toUpperCase() + '_EMAIL band. Boshqa email tanlang.');
      }
    }
  }
}

export async function authApi(db, secureCookies) {
  const users = db.collection('users');
  const sessions = db.collection('sessions');
  await users.createIndex({ email: 1 }, { unique: true });
  await users.createIndex({ id: 1 }, { unique: true });
  await sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  await seedConfiguredAccounts(users, process.env);
  const router = express.Router();
  const cookie = { httpOnly: true, secure: secureCookies, sameSite: 'lax', path: '/' };
  const cookieName = secureCookies ? '__Host-jsstart' : 'jsstart_sid';
  const throttle = rateLimit({ windowMs: 15 * 60 * 1000, limit: 40, standardHeaders: 'draft-7', legacyHeaders: false,
    message: { success: false, error: "Urinishlar ko'p. Birozdan keyin qayta urinib ko'ring." } });
  function sessionKey(req) {
    const value = (req.headers.cookie || '').split(';').map(c => c.trim()).find(c => c.startsWith(cookieName + '='))?.slice(cookieName.length + 1);
    return value && /^[0-9a-f]{64}$/.test(value) ? digest(value) : null;
  }
  async function startSession(req, res, id) {
    const token = randomBytes(32).toString('hex');
    await sessions.insertOne({ _id: digest(token), userId: id, expiresAt: new Date(Date.now() + lifetime) });
    const previous = sessionKey(req);
    if (previous) await sessions.deleteOne({ _id: previous });
    res.cookie(cookieName, token, { ...cookie, maxAge: lifetime });
    res.json({ success: true, user: await users.findOne({ id }, { projection }) });
  }
  router.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    if (['POST', 'PATCH'].includes(req.method) && !req.is('application/json')) {
      return res.status(415).json({ success: false, error: 'JSON kerak.' });
    }
    next();
  });
  router.use(express.json({ limit: '8kb' }));
  router.post(['/auth/register', '/auth/login'], throttle, async (req, res) => {
    const register = req.path === '/auth/register';
    const { name, email, password } = req.body ?? {};
    if (!safeText(email, 254) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
        typeof password !== 'string' || !password.length || password.length > 256 ||
        (register && (!safeText(name, 100) || password.length < 6))) {
      return res.status(400).json({ success: false, error: "Ism, email yoki parolni tekshiring. Parol kamida 6 belgidan iborat bo'lishi kerak." });
    }
    const address = email.trim().toLowerCase();
    if (register) {
      const user = await accountDocument(name.trim(), address, password, 'user');
      try {
        await users.insertOne(user);
      } catch (err) {
        if (err.code !== 11000) throw err;
        return res.status(409).json({ success: false, error: "Bu email allaqachon ro'yxatdan o'tgan." });
      }
      return startSession(req, res, user.id);
    }
    const user = await users.findOne({ email: address });
    const candidate = await hashPassword(password, user?.salt || '00000000000000000000000000000000');
    if (!user?.hash || !timingSafeEqual(candidate, Buffer.from(user.hash, 'hex'))) {
      return res.status(401).json({ success: false, error: invalidLogin });
    }
    return startSession(req, res, user.id);
  });
  router.post('/auth/logout', async (req, res) => {
    const key = sessionKey(req);
    if (key) await sessions.deleteOne({ _id: key });
    res.clearCookie(cookieName, cookie).json({ success: true });
  });
  router.use(async (req, res, next) => {
    const key = sessionKey(req);
    const current = key && await sessions.findOne({ _id: key, expiresAt: { $gt: new Date() } });
    req.user = current && await users.findOne({ id: current.userId }, { projection });
    next();
  });
  router.get('/auth/me', (req, res) => res.json({ success: true, user: req.user }));
  router.patch('/auth/me', async (req, res) => {
    if (!req.user) return res.status(401).json({ success: false, error: 'Hisobingizga qayta kiring.' });
    const { name, goal } = req.body ?? {};
    if (!safeText(name, 100) || !['js-beginner', 'frontend-basics', 'react-prep'].includes(goal)) {
      return res.status(400).json({ success: false, error: "Ism yoki maqsad noto'g'ri." });
    }
    const user = await users.findOneAndUpdate({ id: req.user.id }, { $set: { name: name.trim(), goal } }, { projection, returnDocument: 'after' });
    res.json({ success: true, user });
  });
  router.get(['/users', '/users/count'], async (req, res) => {
    if (req.user?.role !== 'admin') return res.status(403).json({ success: false, error: 'Admin huquqi kerak.' });
    if (req.path === '/users/count') return res.json({ success: true, count: await users.countDocuments() });
    res.json({ success: true, users: await users.find({}, { projection }).sort({ createdAt: -1 }).toArray() });
  });
  router.use((_req, res) => res.status(404).json({ success: false, error: 'Manzil topilmadi.' }));
  router.use((err, _req, res, _next) => {
    res.status(err.status || 503).json({ success: false, error: err.status ? "So'rovni tekshiring." : "Database bilan aloqa uzildi." });
  });
  return router;
}
