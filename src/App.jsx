import { Routes, Route, Outlet, Link } from 'react-router-dom';
import { ROUTES } from './utils/constants.js';
import { AuthProvider } from './context/AuthContext.jsx';
import { ToastProvider } from './components/common/Toast.jsx';

// Komponentlar
import Navbar from './components/common/Navbar.jsx';
import Footer from './components/common/Footer.jsx';
import ProtectedRoute from './components/layout/ProtectedRoute.jsx';
import AdminLayout from './components/layout/AdminLayout.jsx';

// Sahifalar
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import LessonPage from './pages/LessonPage.jsx';
import PracticePage from './pages/PracticePage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';

// Admin Sahifalar
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminLessons from './pages/admin/AdminLessons.jsx';
import AdminLessonForm from './pages/admin/AdminLessonForm.jsx';
import AdminUsers from './pages/admin/AdminUsers.jsx';
import AdminQuizzes from './pages/admin/AdminQuizzes.jsx';
import AdminQuizForm from './pages/admin/AdminQuizForm.jsx';
import AdminTasks from './pages/admin/AdminTasks.jsx';
import AdminTaskForm from './pages/admin/AdminTaskForm.jsx';

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Routes>
          {/* Asosiy sayt layouti */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path={ROUTES.LOGIN} element={<LoginPage />} />
            <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
            
            {/* Tizimga kirgan foydalanuvchilar uchun */}
            <Route element={<ProtectedRoute />}>
              <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
              <Route path={ROUTES.LESSON} element={<LessonPage />} />
              <Route path={ROUTES.PRACTICE} element={<PracticePage />} />
              <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
            </Route>
          </Route>

          {/* Admin qismi layouti (sidebar) */}
          <Route path={ROUTES.ADMIN} element={<ProtectedRoute adminOnly />}>
            <Route element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path={ROUTES.ADMIN_LESSONS} element={<AdminLessons />} />
              <Route path={ROUTES.ADMIN_LESSON_NEW} element={<AdminLessonForm />} />
              <Route path={ROUTES.ADMIN_LESSON_EDIT} element={<AdminLessonForm />} />
              <Route path={ROUTES.ADMIN_USERS} element={<AdminUsers />} />
              <Route path={ROUTES.ADMIN_QUIZZES} element={<AdminQuizzes />} />
              <Route path={ROUTES.ADMIN_QUIZ_NEW} element={<AdminQuizForm />} />
              <Route path={ROUTES.ADMIN_QUIZ_EDIT} element={<AdminQuizForm />} />
              <Route path={ROUTES.ADMIN_TASKS} element={<AdminTasks />} />
              <Route path={ROUTES.ADMIN_TASK_NEW} element={<AdminTaskForm />} />
              <Route path={ROUTES.ADMIN_TASK_EDIT} element={<AdminTaskForm />} />
            </Route>
          </Route>

          {/* 404 */}
          <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
        </Routes>
      </ToastProvider>
    </AuthProvider>
  );
}

// PublicLayout faqat asosiy sayt uchun Navbar va Footer beradi. 
// Admin panelda o'zining layout'i ishlaydi.
function PublicLayout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ flex: 1 }}>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

function NotFound() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main className="section text-center" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <h1 style={{ fontSize: '4rem', color: 'var(--accent)', margin: 0 }}>404</h1>
        <h2>Sahifa topilmadi</h2>
        <p className="text-muted mb-2">Siz izlayotgan sahifa mavjud emas yoki o'chirilgan.</p>
        <Link to={ROUTES.HOME} className="btn btn-primary">Bosh sahifaga qaytish</Link>
      </main>
      <Footer />
    </div>
  );
}
