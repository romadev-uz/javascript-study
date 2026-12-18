/* ================================================================
   JS Start — lessonService.js
   Darslar bilan ishlash service qatlami.
   
   Hozir: localStorage
   Kelajakda: GET/POST/PUT/DELETE /api/lessons
   ================================================================ */

import { getItem, setItem } from '../utils/storage.js';
import { STORAGE_KEYS } from '../utils/constants.js';
import { initialLessons } from '../data/initialLessons.js';
import { generateId, now, sortByOrder } from '../utils/helpers.js';

/**
 * Boshlang'ich darslarni seed qiladi (birinchi yuklashda).
 */
export function seedLessons() {
  const existing = getItem(STORAGE_KEYS.LESSONS, null);
  if (existing === null) {
    setItem(STORAGE_KEYS.LESSONS, initialLessons);
  }
}

/**
 * Barcha darslarni oladi (tartib bo'yicha).
 * @returns {Array}
 *
 * Kelajakda: GET /api/lessons
 */
export function getAll() {
  const lessons = getItem(STORAGE_KEYS.LESSONS, initialLessons);
  return sortByOrder(lessons);
}

/**
 * Faqat published darslarni oladi.
 * @returns {Array}
 *
 * Kelajakda: GET /api/lessons?status=published
 */
export function getPublished() {
  return getAll().filter(l => l.status === 'published');
}

/**
 * ID bo'yicha bitta darsni oladi.
 * @param {string} id
 * @returns {object|null}
 *
 * Kelajakda: GET /api/lessons/:id
 */
export function getById(id) {
  const lessons = getItem(STORAGE_KEYS.LESSONS, initialLessons);
  return lessons.find(l => l.id === id) || null;
}

/**
 * Slug bo'yicha bitta darsni oladi.
 * @param {string} slug
 * @returns {object|null}
 */
export function getBySlug(slug) {
  const lessons = getItem(STORAGE_KEYS.LESSONS, initialLessons);
  return lessons.find(l => l.slug === slug) || null;
}

/**
 * Yangi dars yaratadi.
 * @param {object} data
 * @returns {object} yaratilgan dars
 *
 * Kelajakda: POST /api/lessons
 */
export function create(data) {
  const lessons = getItem(STORAGE_KEYS.LESSONS, []);
  const maxOrder = lessons.reduce((max, l) => Math.max(max, l.order || 0), 0);

  const newLesson = {
    id:               generateId('lesson'),
    title:            data.title || '',
    slug:             data.slug || generateId('slug'),
    category:         data.category || 'JavaScript Basics',
    difficulty:       data.difficulty || 'Beginner',
    duration:         Number(data.duration) || 10,
    shortDescription: data.shortDescription || '',
    status:           data.status || 'draft',
    order:            Number(data.order) || maxOrder + 1,
    quizId:           data.quizId || null,
    taskIds:          data.taskIds || [],
    videoUrl:         data.videoUrl || '',
    videoThumbnail:   data.videoThumbnail || '',
    content:          data.content || [],
    starterCode:      data.starterCode || '',
    createdAt:        now(),
    updatedAt:        now(),
  };

  setItem(STORAGE_KEYS.LESSONS, [...lessons, newLesson]);
  return newLesson;
}

/**
 * Mavjud darsni yangilaydi.
 * @param {string} id
 * @param {object} updates
 * @returns {object|null}
 *
 * Kelajakda: PUT /api/lessons/:id
 */
export function update(id, updates) {
  const lessons = getItem(STORAGE_KEYS.LESSONS, []);
  let found = null;

  const updated = lessons.map(l => {
    if (l.id === id) {
      found = { ...l, ...updates, id, updatedAt: now() };
      return found;
    }
    return l;
  });

  if (!found) return null;
  setItem(STORAGE_KEYS.LESSONS, updated);
  return found;
}

/**
 * Darsni o'chiradi.
 * @param {string} id
 * @returns {boolean}
 *
 * Kelajakda: DELETE /api/lessons/:id
 */
export function remove(id) {
  const lessons = getItem(STORAGE_KEYS.LESSONS, []);
  const filtered = lessons.filter(l => l.id !== id);
  if (filtered.length === lessons.length) return false;
  setItem(STORAGE_KEYS.LESSONS, filtered);
  return true;
}

/**
 * Tartib bo'yicha avvalgi va keyingi darsni oladi.
 * @param {string} currentId
 * @returns {{ prev: object|null, next: object|null }}
 */
export function getAdjacentLessons(currentId) {
  const published = getPublished();
  const idx = published.findIndex(l => l.id === currentId);
  return {
    prev: idx > 0 ? published[idx - 1] : null,
    next: idx < published.length - 1 ? published[idx + 1] : null,
  };
}
