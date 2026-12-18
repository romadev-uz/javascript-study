/* ================================================================
   JS Start — RegisterPage.jsx
   ================================================================ */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { ROUTES } from '../utils/constants.js';
import FloatingSymbols from '../components/common/FloatingSymbols.jsx';
import './LoginPage.css'; // Qayta foydalanamiz

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (password.length < 6) {
      setError('Parol kamida 6 ta belgidan iborat bo\'lishi kerak.');
      return;
    }

    setLoading(true);

    try {
      const result = await register({ name, email, password });
      if (result.success) {
        navigate(ROUTES.DASHBOARD);
      } else {
        setError(result.error);
      }
    } catch {
      setError('Tizimda xatolik yuz berdi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <FloatingSymbols calm={true} />
      
      <div className="auth-container anim-fade-up">
        <Link to={ROUTES.HOME} className="auth-back">← Bosh sahifaga</Link>
        
        <div className="auth-box">
          <h2 className="auth-title">Ro'yxatdan o'tish</h2>
          <p className="auth-subtitle">JS Start bilan birga o'rganishni boshlang.</p>
          
          <form className="auth-form" onSubmit={handleSubmit}>
            {error && <div className="auth-error">{error}</div>}
            
            <div className="form-group">
              <label htmlFor="name">Ism</label>
              <input
                id="name"
                type="text"
                className="form-input"
                placeholder="Ali Valiyev"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                className="form-input"
                placeholder="ali@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Parol</label>
              <input
                id="password"
                type="password"
                className="form-input"
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading ? 'Yaratilmoqda...' : 'Hisob yaratish'}
            </button>
          </form>
          
          <div className="auth-footer">
            <p>Allaqachon hisobingiz bormi? <Link to={ROUTES.LOGIN}>Tizimga kirish</Link></p>
          </div>
        </div>
      </div>
    </main>
  );
}
