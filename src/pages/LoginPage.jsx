/* ================================================================
   JS Start — LoginPage.jsx
   ================================================================ */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { ROUTES } from '../utils/constants.js';
import FloatingSymbols from '../components/common/FloatingSymbols.jsx';
import './LoginPage.css';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login({ email, password });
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
          <h2 className="auth-title">Xush kelibsiz!</h2>
          <p className="auth-subtitle">O'rganishni davom ettirish uchun tizimga kiring.</p>
          
          <form className="auth-form" onSubmit={handleSubmit}>
            {error && <div className="auth-error">{error}</div>}
            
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
              {loading ? 'Kirilmoqda...' : 'Tizimga kirish'}
            </button>
          </form>
          
          <div className="auth-footer">
            <p>Hali hisobingiz yo'qmi? <Link to={ROUTES.REGISTER}>Ro'yxatdan o'tish</Link></p>
          </div>
        </div>
      </div>
    </main>
  );
}
