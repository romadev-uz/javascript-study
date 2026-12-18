/* ================================================================
   JS Start — AdminLayout.jsx
   Admin panel uchun asosiy qolip.
   ================================================================ */

import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useToast } from '../../hooks/useToast.js';
import { useAuth } from '../../hooks/useAuth.js';
import { ROUTES } from '../../utils/constants.js';
import Footer from '../common/Footer.jsx';
import './AdminLayout.css';

export default function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const showToast = useToast();
  const handleLogout = async () => {
    const result = await logout();
    if (!result.success) return showToast(result.error, 'error');
    navigate(ROUTES.HOME);
  };

  const navItems = [
    { to: ROUTES.ADMIN, label: 'Umumiy Holat', end: true },
    { to: ROUTES.ADMIN_LESSONS, label: 'Darslar', end: false },
    { to: ROUTES.ADMIN_QUIZZES, label: 'Testlar', end: false },
    { to: ROUTES.ADMIN_TASKS, label: 'Vazifalar', end: false },
    { to: ROUTES.ADMIN_USERS, label: 'Foydalanuvchilar', end: false },
  ];

  return (
    <div className="admin-layout">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="admin-sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-brand">
          JS<span className="text-accent">Admin</span>
        </div>
        
        <nav className="admin-nav">
          {navItems.map(item => (
            <NavLink 
              key={item.to} 
              to={item.to} 
              end={item.end}
              className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <Link to={ROUTES.DASHBOARD} className="admin-nav-link">← Saytga qaytish</Link>
          <button className="admin-nav-link text-error" onClick={handleLogout}>Chiqish</button>
        </div>
      </aside>

      {/* Asosiy qism */}
      <div className="admin-content">
        <header className="admin-header">
          <button className="admin-menu-btn" onClick={() => setSidebarOpen(true)}>
            ☰ Menyu
          </button>
          <div className="admin-header-right">
            <span>Admin Panel</span>
          </div>
        </header>
        
        <main className="admin-main">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
