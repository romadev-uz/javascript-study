/* ================================================================
   JS Start — AdminDashboard.jsx
   ================================================================ */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as lessonService from '../../services/lessonService.js';
import * as userService from '../../services/userService.js';
import * as quizService from '../../services/quizService.js';
import * as taskService from '../../services/taskService.js';
import { ROUTES } from '../../utils/constants.js';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    userService.getCount().then(result => setStats({
      users: result.success ? result.count : '—',
      lessons: lessonService.getAll().length,
      quizzes: quizService.getAll().length,
      tasks: taskService.getAll().length,
    }));
  }, []);

  if (!stats) return null;

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Umumiy Holat</h1>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--accent)' }}>{stats.users}</div>
          <div className="text-muted text-sm uppercase">Foydalanuvchilar</div>
        </div>
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--success)' }}>{stats.lessons}</div>
          <div className="text-muted text-sm uppercase">Darslar</div>
        </div>
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', fontWeight: '700', color: '#00bcd4' }}>{stats.quizzes}</div>
          <div className="text-muted text-sm uppercase">Testlar</div>
        </div>
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--error)' }}>{stats.tasks}</div>
          <div className="text-muted text-sm uppercase">Amaliy vazifalar</div>
        </div>
      </div>

      <div className="admin-table-wrap p-2">
        <h3>Tezkor amallar</h3>
        <div className="flex gap-1 mt-2">
          <Link to={ROUTES.ADMIN_LESSON_NEW} className="btn btn-primary">Yangi dars qo'shish</Link>
          <Link to={ROUTES.ADMIN_USERS} className="btn btn-outline">Foydalanuvchilarni ko'rish</Link>
        </div>
      </div>
    </div>
  );
}
