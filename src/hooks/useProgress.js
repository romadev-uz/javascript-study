/* ================================================================
   JS Start — useProgress.js
   Foydalanuvchi progressini olish uchun hook.
   ================================================================ */

import { useState, useEffect, useCallback } from 'react';
import * as progressService from '../services/progressService.js';
import { useAuth } from './useAuth.js';

export function useProgress() {
  const { user } = useAuth();
  const [progress, setProgress] = useState(null);

  const reload = useCallback(() => {
    if (!user) { setProgress(null); return; }
    const p = progressService.getUserProgress(user.id);
    setProgress({ ...p });
  }, [user]);

  useEffect(() => { reload(); }, [reload]);

  const completeLesson = useCallback((lessonId) => {
    if (!user) return;
    progressService.completeLesson(user.id, lessonId);
    reload();
  }, [user, reload]);

  const recordQuizPass = useCallback((quizId, score) => {
    if (!user) return;
    progressService.recordQuizPass(user.id, quizId, score);
    reload();
  }, [user, reload]);

  const completeTask = useCallback((taskId) => {
    if (!user) return;
    progressService.completeTask(user.id, taskId);
    reload();
  }, [user, reload]);

  const isLessonCompleted = useCallback((lessonId) => {
    if (!progress) return false;
    return progress.completedLessons?.includes(lessonId) || false;
  }, [progress]);

  return {
    progress,
    reload,
    completeLesson,
    recordQuizPass,
    completeTask,
    isLessonCompleted,
  };
}
