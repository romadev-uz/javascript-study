/* ================================================================
   JS Start — taskService.js
   Amaliy vazifalar service qatlami.
   Kelajakda: /api/tasks, /api/task-attempts
   ================================================================ */

import { getItem, setItem } from '../utils/storage.js';
import { STORAGE_KEYS } from '../utils/constants.js';
import { initialTasks } from '../data/initialTasks.js';
import { generateId, now } from '../utils/helpers.js';

export function seedTasks() {
  if (getItem(STORAGE_KEYS.TASKS, null) === null) {
    setItem(STORAGE_KEYS.TASKS, initialTasks);
  }
}

/**
 * Eski versiyada amaliy vazifa kodning o'zidan tekshirilgan edi. Natijada
 * starter-code ichidagi so'zlar sabab noto'g'ri completed holatlar saqlanib
 * qolishi mumkin. V2 faqat real console output bilan tasdiqlangan natijani
 * completed sifatida qoldiradi va progressni qayta hisoblaydi.
 */
export function migrateTaskValidationV2() {
  const currentVersion = Number(getItem(STORAGE_KEYS.TASK_VALIDATION_VERSION, 0));
  if (currentVersion >= 2) return;

  const previousResults = getItem(STORAGE_KEYS.TASK_RESULTS, []);
  const migratedResults = previousResults.map((result) => {
    const hasVerifiableOutput = Array.isArray(result.output);
    if (hasVerifiableOutput) return result;

    return {
      ...result,
      completed: false,
      validationVersion: 2,
    };
  });

  const verifiedTaskIdsByUser = {};
  migratedResults.forEach((result) => {
    const hasOutput = Array.isArray(result.output) && result.output.length > 0;
    const hasErrors = Array.isArray(result.errors) && result.errors.length > 0;
    const hasUndefinedOutput = Array.isArray(result.output)
      && result.output.some((line) => /\bundefined\b/i.test(String(line)));

    if (!result.completed || !hasOutput || hasErrors || hasUndefinedOutput) return;

    if (!verifiedTaskIdsByUser[result.userId]) verifiedTaskIdsByUser[result.userId] = new Set();
    verifiedTaskIdsByUser[result.userId].add(result.taskId);
  });

  const allProgress = getItem(STORAGE_KEYS.PROGRESS, {});
  Object.entries(allProgress).forEach(([userId, progress]) => {
    allProgress[userId] = {
      ...progress,
      completedTasks: [...(verifiedTaskIdsByUser[userId] || new Set())],
      updatedAt: now(),
    };
  });

  setItem(STORAGE_KEYS.TASK_RESULTS, migratedResults);
  setItem(STORAGE_KEYS.PROGRESS, allProgress);
  setItem(STORAGE_KEYS.TASK_VALIDATION_VERSION, 2);
}

/** Barcha vazifalar. Kelajakda: GET /api/tasks */
export function getAll() {
  return getItem(STORAGE_KEYS.TASKS, initialTasks)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}

/** Published vazifalar. Kelajakda: GET /api/tasks?status=published */
export function getPublished() {
  return getAll().filter(t => t.status === 'published');
}

/** ID bo'yicha. Kelajakda: GET /api/tasks/:id */
export function getById(id) {
  return getAll().find(t => t.id === id) || null;
}

/** Lesson ID bo'yicha. Kelajakda: GET /api/tasks?lessonId=... */
export function getByLessonId(lessonId) {
  return getAll().filter(t => t.lessonId === lessonId);
}

/** Yangi vazifa. Kelajakda: POST /api/tasks */
export function create(data) {
  const tasks   = getAll();
  const maxOrder = tasks.reduce((m, t) => Math.max(m, t.order || 0), 0);
  const newTask = {
    id:          generateId('task'),
    lessonId:    data.lessonId || null,
    title:       data.title || '',
    description: data.description || '',
    difficulty:  data.difficulty || 'Beginner',
    order:       Number(data.order) || maxOrder + 1,
    status:      data.status || 'draft',
    hint:        data.hint || '',
    starterCode: data.starterCode || '',
    checkType:   data.checkType || 'manual',
    checkRules:  data.checkRules || {},
    createdAt:   now(),
    updatedAt:   now(),
  };
  setItem(STORAGE_KEYS.TASKS, [...tasks, newTask]);
  return newTask;
}

/** Yangilash. Kelajakda: PUT /api/tasks/:id */
export function update(id, updates) {
  const tasks = getAll();
  let found = null;
  const updated = tasks.map(t => {
    if (t.id === id) { found = { ...t, ...updates, id, updatedAt: now() }; return found; }
    return t;
  });
  if (!found) return null;
  setItem(STORAGE_KEYS.TASKS, updated);
  return found;
}

/** O'chirish. Kelajakda: DELETE /api/tasks/:id */
export function remove(id) {
  const tasks   = getAll();
  const filtered = tasks.filter(t => t.id !== id);
  setItem(STORAGE_KEYS.TASKS, filtered);
  return filtered.length < tasks.length;
}

/* ----------------------------------------------------------------
   Task attempts
   ---------------------------------------------------------------- */

/**
 * Vazifa natijasini saqlash.
 * Kelajakda: POST /api/task-attempts
 */
export function saveResult(attempt) {
  const results = getItem(STORAGE_KEYS.TASK_RESULTS, []);
  const entry = { id: generateId('ta'), ...attempt, createdAt: now() };
  setItem(STORAGE_KEYS.TASK_RESULTS, [...results, entry]);
  return entry;
}

/**
 * Foydalanuvchi tugallagan vazifalar.
 * Kelajakda: GET /api/task-attempts?userId=
 */
export function getCompletedTasks(userId) {
  return getItem(STORAGE_KEYS.TASK_RESULTS, [])
    .filter(r => r.userId === userId && r.completed);
}

/**
 * Foydalanuvchi saqlangan kodni olish.
 * Kelajakda: GET /api/code-saves/:taskId
 */
export function getSavedCode(userId, taskId) {
  const all = getItem(STORAGE_KEYS.CODE_SAVES, {});
  return all[`${userId}_${taskId}`] || null;
}

/**
 * Foydalanuvchi kodini saqlash.
 * Kelajakda: PUT /api/code-saves/:taskId
 */
export function saveCode(userId, taskId, code) {
  const all = getItem(STORAGE_KEYS.CODE_SAVES, {});
  all[`${userId}_${taskId}`] = { code, savedAt: now() };
  setItem(STORAGE_KEYS.CODE_SAVES, all);
}
