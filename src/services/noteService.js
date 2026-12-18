/* ================================================================
   JS Start — noteService.js
   Shaxsiy yozuvlar (notes) service qatlami.
   Kelajakda: GET/PUT /api/notes
   ================================================================ */

import { getItem, setItem } from '../utils/storage.js';
import { STORAGE_KEYS } from '../utils/constants.js';
import { now } from '../utils/helpers.js';

/**
 * Bitta dars uchun note olish.
 * @param {string} userId
 * @param {string} lessonId
 * @returns {string}
 * Kelajakda: GET /api/notes/:lessonId
 */
export function getNote(userId, lessonId) {
  const all = getItem(STORAGE_KEYS.NOTES, {});
  const key = `${userId}_${lessonId}`;
  return all[key]?.text || '';
}

/**
 * Note saqlash.
 * @param {string} userId
 * @param {string} lessonId
 * @param {string} text
 * Kelajakda: PUT /api/notes/:lessonId
 */
export function saveNote(userId, lessonId, text) {
  const all = getItem(STORAGE_KEYS.NOTES, {});
  const key = `${userId}_${lessonId}`;
  all[key] = { text, lessonId, userId, updatedAt: now() };
  setItem(STORAGE_KEYS.NOTES, all);
}

/**
 * Foydalanuvchining barcha note'larini olish.
 * @param {string} userId
 * @returns {Array}
 * Kelajakda: GET /api/notes?userId=...
 */
export function getAllNotes(userId) {
  const all = getItem(STORAGE_KEYS.NOTES, {});
  return Object.values(all)
    .filter(n => n.userId === userId && n.text)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
}

/**
 * Note o'chirish.
 * @param {string} userId
 * @param {string} lessonId
 */
export function deleteNote(userId, lessonId) {
  const all = getItem(STORAGE_KEYS.NOTES, {});
  const key = `${userId}_${lessonId}`;
  delete all[key];
  setItem(STORAGE_KEYS.NOTES, all);
}
