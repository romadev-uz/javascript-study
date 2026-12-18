/* ================================================================
   JS Start — storage.js
   localStorage uchun universal wrapper.
   Barcha komponentlar va service'lar faqat shu modul orqali
   localStorage'ga murojaat qiladi.
   
   Keyinchalik backend qo'shilganda faqat shu faylni o'zgartirish
   yoki service layer'lardagi fetch chaqiruvlari bilan almashtiriladi.
   ================================================================ */

/**
 * Ma'lumotni localStorage'ga saqlaydi.
 * @param {string} key
 * @param {*} value — har qanday JSON-serializatsiya qilinadigan qiymat
 */
export function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('[Storage] setItem error:', key, err);
  }
}

/**
 * Ma'lumotni localStorage'dan oladi.
 * @param {string} key
 * @param {*} defaultValue — kalit topilmasa qaytariladigan standart qiymat
 * @returns {*}
 */
export function getItem(key, defaultValue = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return defaultValue;
    return JSON.parse(raw);
  } catch (err) {
    console.error('[Storage] getItem error:', key, err);
    return defaultValue;
  }
}

/**
 * Ma'lumotni localStorage'dan o'chiradi.
 * @param {string} key
 */
export function removeItem(key) {
  try {
    localStorage.removeItem(key);
  } catch (err) {
    console.error('[Storage] removeItem error:', key, err);
  }
}

/**
 * localStorage'ni to'liq tozalaydi.
 * Faqat development va testing uchun.
 */
export function clearAll() {
  try {
    localStorage.clear();
  } catch (err) {
    console.error('[Storage] clearAll error:', err);
  }
}

/**
 * Ma'lumot mavjudligini tekshiradi.
 * @param {string} key
 * @returns {boolean}
 */
export function hasItem(key) {
  return localStorage.getItem(key) !== null;
}
