import express from 'express';
import { MongoClient } from 'mongodb';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'node:http';
import { authApi } from './auth.js';

if (existsSync('.env')) process.loadEnvFile('.env');
const dev = process.argv.includes('--dev');
const port = Number(process.env.PORT || (dev ? 5173 : 3000));
if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI kerak.');
let client;
try {
  client = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
  await client.connect();
  const uriHasDatabase = /^mongodb(?:\+srv)?:\/\/[^/?]+\/[^/?]+/i.test(process.env.MONGODB_URI);
  const db = client.db(process.env.MONGODB_DB || (uriHasDatabase ? client.options.dbName : 'js_start'));
  const app = express();
  app.disable('x-powered-by');
  if (process.env.TRUST_PROXY_HOPS) app.set('trust proxy', Number(process.env.TRUST_PROXY_HOPS));
  const server = createServer(app);
  app.use('/api', await authApi(db, process.env.NODE_ENV === 'production'));
  if (dev) {
    const { createServer: createVite } = await import('vite');
    const vite = await createVite({ server: { middlewareMode: true, hmr: { server } } });
    app.use(vite.middlewares);
  } else {
    if (!existsSync('dist/index.html')) throw new Error('BUILD_REQUIRED');
    app.use(express.static(resolve('dist')));
    app.get('/{*path}', (_req, res) => res.sendFile(resolve('dist/index.html')));
  }
  server.listen(port, () => console.log('JS Start: http://localhost:' + port));
  const stop = () => { server.close(); client.close().finally(() => process.exit(0)); };
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
} catch (err) {
  if (err.message?.startsWith('DEFAULT_')) console.error(err.message);
  else console.error(err.message === 'BUILD_REQUIRED' ? 'Avval npm run build bajaring.' : 'Server ishga tushmadi. MongoDB manzili, tarmoq ruxsati va database sozlamalarini tekshiring.', err.code || err.name);
  await client?.close();
  process.exitCode = 1;
}
