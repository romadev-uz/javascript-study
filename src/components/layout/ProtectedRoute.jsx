/* ================================================================
   JS Start — ProtectedRoute.jsx
   Faqat tizimga kirgan yoki adminlar uchun route himoyasi.
   ================================================================ */

import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { ROUTES } from '../../utils/constants.js';

/**
 * @param {{ adminOnly?: boolean }} props
 */
export default function ProtectedRoute({ adminOnly = false }) {
  const { isLoggedIn, isAdmin, loading } = useAuth();

  if (loading) {
    return <div className="section text-center"><p>Yuklanmoqda...</p></div>;
  }

  if (!isLoggedIn) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return <Outlet />;
}
