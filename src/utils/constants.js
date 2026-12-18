/* ================================================================
   JS Start — constants.js
   Application-wide constants: storage keys, routes, config
   ================================================================ */

/**
 * localStorage kalitlari.
 * Keyinchalik backend bilan ishlaganda bu kalitlar olib tashlanadi.
 * Faqat localStorage wrapper (storage.js) orqali ishlatiladi.
 */
export const STORAGE_KEYS = {
  USERS: "jsstart_users", // Ro'yxatdan o'tgan foydalanuvchilar
  CURRENT_USER: "jsstart_current_user", // Hozirgi tizimga kirgan user
  LESSONS: "jsstart_lessons", // Darslar (admin tomonidan kengaytiriladi)
  QUIZZES: "jsstart_quizzes", // Testlar
  TASKS: "jsstart_tasks", // Amaliy vazifalar
  PROGRESS: "jsstart_progress", // Foydalanuvchi progressi
  NOTES: "jsstart_notes", // Shaxsiy yozuvlar
  BOOKMARKS: "jsstart_bookmarks", // Saqlangan darslar
  QUIZ_RESULTS: "jsstart_quiz_results", // Test natijalari
  TASK_RESULTS: "jsstart_task_results", // Vazifa natijalari
  BADGES: "jsstart_badges", // Badge ta'rifnomalari
  USER_BADGES: "jsstart_user_badges", // Foydalanuvchi badge'lari
  CODE_SAVES: "jsstart_code_saves", // Saqlangan kodlar
  TASK_VALIDATION_VERSION: "jsstart_task_validation_version", // Task tekshiruv migratsiyasi
};


/**
 * Route yo'llari (type-safe constants)
 * Komponentlarda navigate('/dashboard') o'rniga ROUTES.DASHBOARD ishlatiladi.
 */
export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  LESSON: "/lesson/:lessonId",
  lessonPath: (id) => `/lesson/${id}`,
  PRACTICE: "/practice",
  PROFILE: "/profile",
  ADMIN: "/admin",
  ADMIN_LESSONS: "/admin/lessons",
  ADMIN_LESSON_NEW: "/admin/lessons/new",
  ADMIN_LESSON_EDIT: "/admin/lessons/:id/edit",
  adminLessonEdit: (id) => `/admin/lessons/${id}/edit`,
  ADMIN_QUIZZES: "/admin/quizzes",
  ADMIN_QUIZ_NEW: "/admin/quizzes/new",
  ADMIN_QUIZ_EDIT: "/admin/quizzes/:id/edit",
  adminQuizEdit: (id) => `/admin/quizzes/${id}/edit`,
  ADMIN_TASKS: "/admin/tasks",
  ADMIN_TASK_NEW: "/admin/tasks/new",
  ADMIN_TASK_EDIT: "/admin/tasks/:id/edit",
  adminTaskEdit: (id) => `/admin/tasks/${id}/edit`,
  ADMIN_USERS: "/admin/users",
  NOT_FOUND: "*",
};

/** Qiyinlik darajalari */
export const DIFFICULTY_LEVELS = [
  { value: "Beginner", label: "Boshlang'ich", color: "beginner" },
  { value: "Intermediate", label: "O'rta", color: "intermediate" },
  { value: "Advanced", label: "Ilg'or", color: "advanced" },
];

/** Dars kategoriyalari */
export const LESSON_CATEGORIES = [
  "JavaScript Basics",
  "Functions",
  "Arrays & Objects",
  "DOM",
  "Async JS",
  "ES6+",
  "Projects",
];

/** O'quv maqsadlari (profil sahifasi) */
export const LEARNING_GOALS = [
  { value: "js-beginner", label: "JavaScript boshlovchi" },
  { value: "frontend-basics", label: "Front-end asoslari" },
  { value: "react-prep", label: "React'ga tayyorgarlik" },
];

/** Badge ID'lari */
export const BADGE_IDS = {
  FIRST_LESSON: "badge-first-lesson",
  FIRST_QUIZ: "badge-first-quiz",
  FIRST_TASK: "badge-first-task",
  THREE_LESSONS: "badge-three-lessons",
  PERFECT_QUIZ: "badge-perfect-quiz",
  FIRST_BOOKMARK: "badge-first-bookmark",
};

/** Passing score (default) */
export const DEFAULT_PASSING_SCORE = 60;

/** Avatar rang tanlovlari */
export const AVATAR_COLORS = [
  "#f7df1e",
  "#5c6bc0",
  "#28c840",
  "#ff5f57",
  "#7c4dff",
  "#00bcd4",
  "#ff6f00",
  "#e91e63",
];
