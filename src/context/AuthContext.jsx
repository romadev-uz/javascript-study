/* ================================================================
   JS Start — AuthContext.jsx
   Global auth holati. Barcha komponentlarga useAuth() orqali kirish.
   ================================================================ */

import { useState, useEffect, useCallback } from 'react';
import { removeItem } from '../utils/storage.js';
import { STORAGE_KEYS } from '../utils/constants.js';
import { AuthContext } from './AuthContextValue.js';
import * as authService from '../services/authService.js';
import * as lessonService from '../services/lessonService.js';
import * as quizService from '../services/quizService.js';
import * as taskService from '../services/taskService.js';
import * as badgeService from '../services/badgeService.js';


export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  /* Boshlang'ich ma'lumotlarni seed qilish va userini yuklash */
  useEffect(() => {
    removeItem(STORAGE_KEYS.USERS);
    removeItem(STORAGE_KEYS.CURRENT_USER);
    lessonService.seedLessons();
    quizService.seedQuizzes();
    taskService.seedTasks();
    taskService.migrateTaskValidationV2();
    badgeService.seedBadges();

    let active = true;
    authService.getCurrentUser().then(result => {
      if (active) {
        setUser(result.user ?? null);
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, []);

  const login = useCallback(async (credentials) => {
    const result = await authService.login(credentials);
    if (result.success) {
      setUser(result.user);
    }
    return result;
  }, []);

  const register = useCallback(async (data) => {
    const result = await authService.register(data);
    if (result.success) {
      setUser(result.user);
    }
    return result;
  }, []);

  const logout = useCallback(async () => {
    const result = await authService.logout();
    if (result.success) setUser(null);
    return result;
  }, []);

  const updateProfile = useCallback(async (updates) => {
    const result = await authService.updateProfile(updates);
    if (result.success) {
      setUser(result.user);
    }
    return result;
  }, []);

  const value = {
    user,
    loading,
    isLoggedIn: !!user,
    isAdmin:    user?.role === 'admin',
    login,
    register,
    logout,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {loading ? <p className="section text-center">Yuklanmoqda...</p> : children}
    </AuthContext.Provider>
  );
}
