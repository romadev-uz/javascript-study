/* ================================================================
   JS Start — ProfilePage.jsx
   Foydalanuvchi profili, statistika, saqlangan darslar va yozuvlar.
   ================================================================ */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { useProgress } from '../hooks/useProgress.js';
import { useToast } from '../hooks/useToast.js';
import * as lessonService from '../services/lessonService.js';
import * as bookmarkService from '../services/bookmarkService.js';
import * as noteService from '../services/noteService.js';
import * as badgeService from '../services/badgeService.js';
import { getInitials, formatDate } from '../utils/helpers.js';
import { LEARNING_GOALS, ROUTES } from '../utils/constants.js';

import StatsGrid from '../components/dashboard/StatsGrid.jsx';
import BadgeGrid from '../components/dashboard/BadgeGrid.jsx';
import FloatingSymbols from '../components/common/FloatingSymbols.jsx';
import './ProfilePage.css';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { progress } = useProgress();
  const showToast = useToast();

  const [activeTab, setActiveTab] = useState('overview'); // overview | bookmarks | notes | settings
  const [bookmarks, setBookmarks] = useState([]);
  const [notes, setNotes] = useState([]);

  // Settings form state
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('');
  
  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setGoal(user.goal || 'frontend-basics');
    }
  }, [user]);

  useEffect(() => {
    if (user && activeTab === 'bookmarks') {
      const bMarks = bookmarkService.getAll(user.id);
      const populated = bMarks.map(b => ({
        ...b,
        lesson: lessonService.getById(b.lessonId)
      })).filter(b => b.lesson);
      setBookmarks(populated);
    }
  }, [user, activeTab]);

  useEffect(() => {
    if (user && activeTab === 'notes') {
      const allNotes = noteService.getAllNotes(user.id);
      const populated = allNotes.map(n => ({
        ...n,
        lesson: lessonService.getById(n.lessonId)
      })).filter(n => n.lesson);
      setNotes(populated);
    }
  }, [user, activeTab]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    const result = await updateProfile({ name, goal });
    if (!result.success) return showToast(result.error, 'error');
    showToast('Profil yangilandi', 'success');
  };

  if (!user || !progress) return null;

  const stats = {
    lessons: progress.completedLessons.length,
    quizzes: progress.passedQuizzes.length,
    tasks: progress.completedTasks.length,
    badges: badgeService.getUserBadges(user.id).length
  };

  return (
    <main className="profile-page relative">
      <FloatingSymbols calm={true} />
      
      <div className="container relative z-10" style={{ maxWidth: '1000px' }}>
        
        <div className="profile-layout">
          
          {/* Sidebar */}
          <aside className="profile-sidebar anim-fade-right">
            <div className="profile-card text-center mb-2">
              <div 
                className="profile-avatar mx-auto mb-1" 
                style={{ backgroundColor: user.avatarColor || '#5c6bc0' }}
              >
                {getInitials(user.name)}
              </div>
              <h2 className="profile-name">{user.name}</h2>
              <p className="profile-email text-muted">{user.email}</p>
              <div className="badge-pill beginner mt-1 inline-block">
                {LEARNING_GOALS.find(g => g.value === user.goal)?.label || 'O\'quvchi'}
              </div>
              <p className="text-xs text-muted mt-2">A'zo bo'ldi: {formatDate(user.createdAt)}</p>
            </div>

            <nav className="profile-nav">
              <button 
                className={`profile-nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                📊 Umumiy ko'rinish
              </button>
              <button 
                className={`profile-nav-btn ${activeTab === 'bookmarks' ? 'active' : ''}`}
                onClick={() => setActiveTab('bookmarks')}
              >
                🔖 Saqlangan darslar
              </button>
              <button 
                className={`profile-nav-btn ${activeTab === 'notes' ? 'active' : ''}`}
                onClick={() => setActiveTab('notes')}
              >
                📝 Shaxsiy qaydlar
              </button>
              <button 
                className={`profile-nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                ⚙️ Sozlamalar
              </button>
            </nav>
          </aside>

          {/* Asosiy kontent */}
          <section className="profile-content anim-fade-up">
            
            {activeTab === 'overview' && (
              <div className="profile-section">
                <h3 className="section-title mb-2">Sizning natijalaringiz</h3>
                <StatsGrid stats={stats} />
                
                <h3 className="section-title mb-2 mt-3">Badge'lar (Yutuqlar)</h3>
                <BadgeGrid userId={user.id} />
              </div>
            )}

            {activeTab === 'bookmarks' && (
              <div className="profile-section">
                <h3 className="section-title mb-2">Saqlangan darslar</h3>
                {bookmarks.length === 0 ? (
                  <p className="text-muted">Hali hech qanday dars saqlanmagan.</p>
                ) : (
                  <div className="flex-col gap-1">
                    {bookmarks.map(b => (
                      <div key={b.lessonId} className="card p-2 flex justify-between align-center">
                        <div>
                          <h4 className="m-0 mb-0-5">{b.lesson.title}</h4>
                          <span className="text-xs text-muted">Saqlangan: {formatDate(b.savedAt)}</span>
                        </div>
                        <Link to={ROUTES.lessonPath(b.lessonId)} className="btn btn-outline btn-sm">O'qish</Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'notes' && (
              <div className="profile-section">
                <h3 className="section-title mb-2">Shaxsiy qaydlar</h3>
                {notes.length === 0 ? (
                  <p className="text-muted">Hali hech qanday qayd yozilmagan.</p>
                ) : (
                  <div className="flex-col gap-1-5">
                    {notes.map(n => (
                      <div key={n.lessonId} className="card p-2">
                        <div className="flex justify-between align-center mb-1 border-b pb-1">
                          <h4 className="m-0">{n.lesson.title}</h4>
                          <Link to={ROUTES.lessonPath(n.lessonId)} className="text-accent text-sm no-underline hover-underline">Darsga o'tish →</Link>
                        </div>
                        <p className="m-0 text-sm whitespace-pre-wrap">{n.text}</p>
                        <div className="text-xs text-muted mt-1 text-right">Oxirgi marta: {formatDate(n.updatedAt)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="profile-section">
                <h3 className="section-title mb-2">Sozlamalar</h3>
                <form className="max-w-md" onSubmit={handleUpdateProfile}>
                  <div className="form-group">
                    <label>Ism</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email (O'zgartirib bo'lmaydi)</label>
                    <input 
                      type="email" 
                      className="form-input" 
                      value={user.email} 
                      disabled 
                    />
                  </div>
                  <div className="form-group">
                    <label>O'quv maqsadingiz</label>
                    <select 
                      className="form-input"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                    >
                      {LEARNING_GOALS.map(g => (
                        <option key={g.value} value={g.value}>{g.label}</option>
                      ))}
                    </select>
                  </div>
                  <button type="submit" className="btn btn-primary mt-1">Saqlash</button>
                </form>
              </div>
            )}

          </section>
        </div>
      </div>
    </main>
  );
}
