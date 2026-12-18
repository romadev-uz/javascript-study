/* ================================================================
   JS Start — codeService.js
   Foydalanuvchi editoridagi kodni saqlash uchun service qatlam.
   Hozir: localStorage. Keyinchalik: /api/code-saves.
   ================================================================ */

import { getItem, setItem } from '../utils/storage.js';
import { STORAGE_KEYS } from '../utils/constants.js';
import { now } from '../utils/helpers.js';

export function getSavedCode(userId, scopeId) {
  if (!userId || !scopeId) return null;
  const all = getItem(STORAGE_KEYS.CODE_SAVES, {});
  return all[`${userId}_${scopeId}`] || null;
}

export function saveCode(userId, scopeId, code) {
  if (!userId || !scopeId) return null;
  const all = getItem(STORAGE_KEYS.CODE_SAVES, {});
  const value = { code, savedAt: now() };
  all[`${userId}_${scopeId}`] = value;
  setItem(STORAGE_KEYS.CODE_SAVES, all);
  return value;
}
