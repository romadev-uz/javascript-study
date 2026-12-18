/* ================================================================
   JS Start — bookmarkService.js
   Saqlangan darslar (bookmarks) service.
   Kelajakda: GET/POST/DELETE /api/bookmarks
   ================================================================ */

import { getItem, setItem } from '../utils/storage.js';
import { STORAGE_KEYS } from '../utils/constants.js';
import { now } from '../utils/helpers.js';
import * as badgeService from './badgeService.js';

/**
 * Foydalanuvchining barcha bookmark'larini olish.
 * @param {string} userId
 * @returns {string[]} lessonId'lar ro'yxati
 * Kelajakda: GET /api/bookmarks
 */
export function getAll(userId) {
  const all = getItem(STORAGE_KEYS.BOOKMARKS, {});
  return all[userId] || [];
}

/**
 * Dars bookmark qilinganmi?
 * @param {string} userId
 * @param {string} lessonId
 * @returns {boolean}
 */
export function isBookmarked(userId, lessonId) {
  return getAll(userId).some(b => b.lessonId === lessonId);
}

/**
 * Bookmark qo'shish/olib tashlash (toggle).
 * @param {string} userId
 * @param {string} lessonId
 * @returns {boolean} yangi holat (true = qo'shildi, false = o'chirildi)
 * Kelajakda: POST /api/bookmarks/toggle
 */
export function toggle(userId, lessonId) {
  const all  = getItem(STORAGE_KEYS.BOOKMARKS, {});
  const list = all[userId] || [];

  const idx = list.findIndex(b => b.lessonId === lessonId);
  let added;

  if (idx >= 0) {
    list.splice(idx, 1);
    added = false;
  } else {
    list.push({ lessonId, savedAt: now() });
    added = true;
    // Birinchi bookmark badge
    badgeService.checkBookmarkBadge(userId);
  }

  all[userId] = list;
  setItem(STORAGE_KEYS.BOOKMARKS, all);
  return added;
}
