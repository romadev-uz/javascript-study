/* ================================================================
   JS Start — badgeService.js
   Badge/achievement tizimi.
   Kelajakda: GET /api/badges, /api/user-badges
   ================================================================ */

import { getItem, setItem } from '../utils/storage.js';
import { STORAGE_KEYS, BADGE_IDS } from '../utils/constants.js';
import { initialBadges } from '../data/initialBadges.js';
import { now } from '../utils/helpers.js';

export function seedBadges() {
  if (getItem(STORAGE_KEYS.BADGES, null) === null) {
    setItem(STORAGE_KEYS.BADGES, initialBadges);
  }
}

/** Barcha badge ta'rifnomalari. Kelajakda: GET /api/badges */
export function getAllDefinitions() {
  return getItem(STORAGE_KEYS.BADGES, initialBadges);
}

/** Foydalanuvchi qozongan badge'lari. Kelajakda: GET /api/user-badges?userId= */
export function getUserBadges(userId) {
  const all = getItem(STORAGE_KEYS.USER_BADGES, {});
  return all[userId] || [];
}

/**
 * Badge berish.
 * @param {string} userId
 * @param {string} badgeId
 */
function awardBadge(userId, badgeId) {
  const all = getItem(STORAGE_KEYS.USER_BADGES, {});
  const userBadges = all[userId] || [];

  if (!userBadges.some(b => b.badgeId === badgeId)) {
    userBadges.push({ badgeId, earnedAt: now() });
    all[userId] = userBadges;
    setItem(STORAGE_KEYS.USER_BADGES, all);
    return true;
  }
  return false;
}

/**
 * Progress asosida badge'larni tekshirib, zarurlarini beradi.
 * progressService tomonidan chaqiriladi.
 * @param {string} userId
 * @param {object} progress
 * @returns {string[]} yangi berilgan badge ID'lari
 */
export function checkAndAwardBadges(userId, progress) {
  const awarded = [];
  const { completedLessons, passedQuizzes, completedTasks } = progress;

  // Birinchi dars
  if (completedLessons.length >= 1) {
    if (awardBadge(userId, BADGE_IDS.FIRST_LESSON)) awarded.push(BADGE_IDS.FIRST_LESSON);
  }
  // 3 ta dars
  if (completedLessons.length >= 3) {
    if (awardBadge(userId, BADGE_IDS.THREE_LESSONS)) awarded.push(BADGE_IDS.THREE_LESSONS);
  }
  // Birinchi test
  if (passedQuizzes.length >= 1) {
    if (awardBadge(userId, BADGE_IDS.FIRST_QUIZ)) awarded.push(BADGE_IDS.FIRST_QUIZ);
  }
  // 100% test natijasi
  if (passedQuizzes.some(q => q.score === 100)) {
    if (awardBadge(userId, BADGE_IDS.PERFECT_QUIZ)) awarded.push(BADGE_IDS.PERFECT_QUIZ);
  }
  // Birinchi vazifa
  if (completedTasks.length >= 1) {
    if (awardBadge(userId, BADGE_IDS.FIRST_TASK)) awarded.push(BADGE_IDS.FIRST_TASK);
  }

  return awarded;
}

/** Bookmark qo'shilganda badge berish. */
export function checkBookmarkBadge(userId) {
  return awardBadge(userId, BADGE_IDS.FIRST_BOOKMARK);
}
