/* ================================================================
   JS Start — helpers.js
   Umumiy yordamchi funksiyalar
   ================================================================ */

/**
 * Sana formatlash.
 * @param {string} dateStr — ISO string
 * @returns {string} — "12 Iyul, 2026"
 */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const months = [
    'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
    'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'
  ];
  const d = new Date(dateStr);
  return `${d.getDate()} ${months[d.getMonth()]}, ${d.getFullYear()}`;
}

/**
 * Matnni qisqartirish.
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export function truncate(text, maxLength = 100) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '…';
}

/**
 * Noyob ID generatsiya qilish.
 * @param {string} prefix
 * @returns {string}
 */
export function generateId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Foydalanuvchi ismidan avatar initials olish.
 * @param {string} name
 * @returns {string} — "Ali Valiyev" → "AV"
 */
export function getInitials(name) {
  if (!name) return '?';
  return name
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Foiz hisoblash.
 * @param {number} done
 * @param {number} total
 * @returns {number} 0–100
 */
export function calcPercent(done, total) {
  if (!total || total === 0) return 0;
  return Math.min(100, Math.round((done / total) * 100));
}

/**
 * Vaqt formatlash: daqiqa → "15 daqiqa" yoki "1 soat 30 daqiqa"
 * @param {number} minutes
 * @returns {string}
 */
export function formatDuration(minutes) {
  if (!minutes) return '';
  if (minutes < 60) return `${minutes} daqiqa`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h} soat ${m} daqiqa` : `${h} soat`;
}

/**
 * Qiyinlik darajasini o'zbek tilida qaytaradi.
 * @param {string} level
 * @returns {string}
 */
export function difficultyLabel(level) {
  const map = {
    'Beginner':     'Boshlang\'ich',
    'Intermediate': 'O\'rta',
    'Advanced':     'Ilg\'or',
  };
  return map[level] || level;
}

/**
 * Saralash (order bo'yicha)
 * @param {Array} arr
 * @returns {Array}
 */
export function sortByOrder(arr) {
  return [...arr].sort((a, b) => (a.order || 0) - (b.order || 0));
}

/**
 * String'dan slug yaratish.
 * @param {string} str
 * @returns {string}
 */
export function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

/**
 * Hozirgi vaqt ISO string sifatida.
 * @returns {string}
 */
export function now() {
  return new Date().toISOString();
}
