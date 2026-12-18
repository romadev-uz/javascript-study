/* ================================================================
   JS Start — Navbar.jsx
   Header / Navigation komponenti.
   Mobile va desktop uchun moslashgan.
   ================================================================ */

import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useToast } from '../../hooks/useToast.js';
import { useAuth } from '../../hooks/useAuth.js';
import { ROUTES } from '../../utils/constants.js';
import './Navbar.css';

export default function Navbar() {
  const { isLoggedIn, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Home page da id orqali scroll qilish uchun yordamchi funksiya
  const handleScroll = (id) => {
    if (location.pathname !== ROUTES.HOME) {
      navigate(ROUTES.HOME);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const showToast = useToast();
  const handleLogout = async () => {
    const result = await logout();
    if (!result.success) return showToast(result.error, 'error');
    navigate(ROUTES.HOME);
  };

  const isHome = location.pathname === ROUTES.HOME;

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to={ROUTES.HOME} className="logo" onClick={() => setMobileMenuOpen(false)}>
          JS<span className="logo-accent">Start</span>
        </Link>

        {/* Hamburger */}
        <input 
          type="checkbox" 
          id="nav-toggle" 
          className="nav-toggle" 
          checked={mobileMenuOpen}
          onChange={(e) => setMobileMenuOpen(e.target.checked)}
          aria-hidden="true" 
        />
        <label htmlFor="nav-toggle" className="hamburger" aria-label="Menyu">
          <span></span><span></span><span></span>
        </label>

        <nav aria-label="Asosiy navigatsiya" className={mobileMenuOpen ? 'open' : ''}>
          <ul className="nav-list">
            {isHome ? (
              <>
                <li><a href="#hero" onClick={(e) => { e.preventDefault(); handleScroll('hero'); }}>Bosh sahifa</a></li>
                <li><a href="#why-js" onClick={(e) => { e.preventDefault(); handleScroll('why-js'); }}>Nima uchun JS?</a></li>
                <li><a href="#topics" onClick={(e) => { e.preventDefault(); handleScroll('topics'); }}>Mavzular</a></li>
                <li><a href="#code-demo" onClick={(e) => { e.preventDefault(); handleScroll('code-demo'); }}>Kod</a></li>
              </>
            ) : (
              <>
                <li><Link to={ROUTES.HOME} onClick={() => setMobileMenuOpen(false)}>Bosh sahifa</Link></li>
                {isLoggedIn && (
                  <>
                    <li><Link to={ROUTES.DASHBOARD} onClick={() => setMobileMenuOpen(false)}>Darslar</Link></li>
                    <li><Link to={ROUTES.PRACTICE} onClick={() => setMobileMenuOpen(false)}>Amaliyot</Link></li>
                    <li><Link to={ROUTES.PROFILE} onClick={() => setMobileMenuOpen(false)}>Profil</Link></li>
                    {isAdmin && (
                      <li><Link to={ROUTES.ADMIN} onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--accent)' }}>Admin Panel</Link></li>
                    )}
                  </>
                )}
              </>
            )}

            <li className="nav-actions">
              {isLoggedIn ? (
                <div className="db-user-area-desktop flex items-center gap-1">
                  {/* Dashboardda auth actions */}
                  {!isHome && (
                    <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Chiqish</button>
                  )}
                  {isHome && (
                    <Link to={ROUTES.DASHBOARD} className="nav-back-dash" onClick={() => setMobileMenuOpen(false)}>
                      Darslarga qaytish
                    </Link>
                  )}
                </div>
              ) : (
                <Link to={ROUTES.LOGIN} className="nav-cta" onClick={() => setMobileMenuOpen(false)}>
                  Boshlash
                </Link>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
