/* ================================================================
   JS Start — quizService.js
   Test tizimi service qatlami.
   Kelajakda: /api/quizzes, /api/quiz-attempts
   ================================================================ */

import { getItem, setItem } from '../utils/storage.js';
import { STORAGE_KEYS } from '../utils/constants.js';
import { initialQuizzes } from '../data/initialQuizzes.js';
import { generateId, now } from '../utils/helpers.js';

export function seedQuizzes() {
  if (getItem(STORAGE_KEYS.QUIZZES, null) === null) {
    setItem(STORAGE_KEYS.QUIZZES, initialQuizzes);
  }
}

/** Barcha testlar. Kelajakda: GET /api/quizzes */
export function getAll() {
  return getItem(STORAGE_KEYS.QUIZZES, initialQuizzes);
}

/** ID bo'yicha test. Kelajakda: GET /api/quizzes/:id */
export function getById(id) {
  return getAll().find(q => q.id === id) || null;
}

/** Lesson ID bo'yicha test. Kelajakda: GET /api/quizzes?lessonId=... */
export function getByLessonId(lessonId) {
  return getAll().find(q => q.lessonId === lessonId) || null;
}

/** Yangi test yaratish. Kelajakda: POST /api/quizzes */
export function create(data) {
  const quizzes = getAll();
  const newQuiz = {
    id:           generateId('quiz'),
    lessonId:     data.lessonId || null,
    title:        data.title || '',
    passingScore: Number(data.passingScore) || 60,
    questions:    data.questions || [],
    createdAt:    now(),
    updatedAt:    now(),
  };
  setItem(STORAGE_KEYS.QUIZZES, [...quizzes, newQuiz]);
  return newQuiz;
}

/** Test yangilash. Kelajakda: PUT /api/quizzes/:id */
export function update(id, updates) {
  const quizzes = getAll();
  let found = null;
  const updated = quizzes.map(q => {
    if (q.id === id) {
      found = { ...q, ...updates, id, updatedAt: now() };
      return found;
    }
    return q;
  });
  if (!found) return null;
  setItem(STORAGE_KEYS.QUIZZES, updated);
  return found;
}

/** Test o'chirish. Kelajakda: DELETE /api/quizzes/:id */
export function remove(id) {
  const quizzes = getAll();
  const filtered = quizzes.filter(q => q.id !== id);
  setItem(STORAGE_KEYS.QUIZZES, filtered);
  return filtered.length < quizzes.length;
}

/* ----------------------------------------------------------------
   Quiz attempts (natijalar)
   ---------------------------------------------------------------- */

/**
 * Test natijasini saqlash.
 * @param {{ userId, quizId, lessonId, score, answers, passed }} attempt
 * Kelajakda: POST /api/quiz-attempts
 */
export function saveResult(attempt) {
  const results = getItem(STORAGE_KEYS.QUIZ_RESULTS, []);
  const newResult = {
    id:        generateId('qa'),
    ...attempt,
    createdAt: now(),
  };
  setItem(STORAGE_KEYS.QUIZ_RESULTS, [...results, newResult]);
  return newResult;
}

/**
 * Foydalanuvchining test natijalarini olish.
 * @param {string} userId
 * Kelajakda: GET /api/quiz-attempts?userId=...
 */
export function getUserResults(userId) {
  return getItem(STORAGE_KEYS.QUIZ_RESULTS, [])
    .filter(r => r.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

/**
 * Bitta dars uchun foydalanuvchining eng yuqori natijasi.
 * @param {string} userId
 * @param {string} lessonId
 * Kelajakda: GET /api/quiz-attempts/best?userId=&lessonId=
 */
export function getBestScore(userId, lessonId) {
  const results = getUserResults(userId).filter(r => r.lessonId === lessonId);
  if (results.length === 0) return null;
  return results.reduce((best, r) => r.score > best.score ? r : best, results[0]);
}
