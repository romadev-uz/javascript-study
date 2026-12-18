/* ================================================================
   JS Start — progressService.js
   Foydalanuvchi progressini boshqarish.
   Kelajakda: GET/POST /api/progress
   ================================================================ */

import { getItem, setItem } from '../utils/storage.js';
import { STORAGE_KEYS } from '../utils/constants.js';
import { now } from '../utils/helpers.js';
import * as badgeService from './badgeService.js';

/**
 * Foydalanuvchi progress obyektini oladi yoki bo'sh yaratadi.
 * @param {string} userId
 * @returns {object}
 * Kelajakda: GET /api/progress/:userId
 */
export function getUserProgress(userId) {
  const all = getItem(STORAGE_KEYS.PROGRESS, {});
  if (!all[userId]) {
    all[userId] = {
      userId,
      completedLessons: [],
      passedQuizzes:    [],
      completedTasks:   [],
      lastLessonId:     null,
      updatedAt:        now(),
    };
    setItem(STORAGE_KEYS.PROGRESS, all);
  }
  return all[userId];
}

/**
 * Darsni tugallangan deb belgilaydi.
 * @param {string} userId
 * @param {string} lessonId
 * Kelajakda: POST /api/progress/complete-lesson
 */
export function completeLesson(userId, lessonId) {
  const all  = getItem(STORAGE_KEYS.PROGRESS, {});
  const prog = getUserProgress(userId);

  if (!prog.completedLessons.includes(lessonId)) {
    prog.completedLessons.push(lessonId);
  }
  prog.lastLessonId = lessonId;
  prog.updatedAt    = now();

  all[userId] = prog;
  setItem(STORAGE_KEYS.PROGRESS, all);

  // Badge tekshirish
  badgeService.checkAndAwardBadges(userId, prog);

  return prog;
}

/**
 * Test o'tildi deb belgilaydi.
 * @param {string} userId
 * @param {string} quizId
 * @param {number} score  (0–100)
 * Kelajakda: POST /api/progress/complete-quiz
 */
export function recordQuizPass(userId, quizId, score) {
  const all  = getItem(STORAGE_KEYS.PROGRESS, {});
  const prog = getUserProgress(userId);

  const existing = prog.passedQuizzes.find(q => q.quizId === quizId);
  if (existing) {
    if (score > existing.score) existing.score = score;
  } else {
    prog.passedQuizzes.push({ quizId, score, passedAt: now() });
  }

  prog.updatedAt = now();
  all[userId] = prog;
  setItem(STORAGE_KEYS.PROGRESS, all);

  badgeService.checkAndAwardBadges(userId, prog);
  return prog;
}

/**
 * Amaliy vazifa tugallandi deb belgilaydi.
 * @param {string} userId
 * @param {string} taskId
 * Kelajakda: POST /api/progress/complete-task
 */
export function completeTask(userId, taskId) {
  const all  = getItem(STORAGE_KEYS.PROGRESS, {});
  const prog = getUserProgress(userId);

  if (!prog.completedTasks.includes(taskId)) {
    prog.completedTasks.push(taskId);
  }
  prog.updatedAt = now();
  all[userId] = prog;
  setItem(STORAGE_KEYS.PROGRESS, all);

  badgeService.checkAndAwardBadges(userId, prog);
  return prog;
}

/**
 * Dars tugallanganmi?
 * @param {string} userId
 * @param {string} lessonId
 * @returns {boolean}
 */
export function isLessonCompleted(userId, lessonId) {
  const prog = getUserProgress(userId);
  return prog.completedLessons.includes(lessonId);
}

/**
 * Oxirgi davom ettirilgan dars ID'sini saqlaydi.
 * @param {string} userId
 * @param {string} lessonId
 */
export function setLastLesson(userId, lessonId) {
  const all  = getItem(STORAGE_KEYS.PROGRESS, {});
  const prog = getUserProgress(userId);
  prog.lastLessonId = lessonId;
  prog.updatedAt    = now();
  all[userId] = prog;
  setItem(STORAGE_KEYS.PROGRESS, all);
}
