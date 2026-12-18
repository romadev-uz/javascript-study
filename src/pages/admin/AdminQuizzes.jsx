/* ================================================================
   JS Start — AdminQuizzes.jsx
   Testlar CRUD ro‘yxati.
   ================================================================ */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as quizService from '../../services/quizService.js';
import * as lessonService from '../../services/lessonService.js';
import { ROUTES } from '../../utils/constants.js';
import { useToast } from '../../hooks/useToast.js';

export default function AdminQuizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const showToast = useToast();
  const load = () => setQuizzes(quizService.getAll());
  useEffect(() => { load(); }, []);

  const handleDelete = (quiz) => {
    if (!window.confirm(`“${quiz.title}” testini o‘chirmoqchimisiz?`)) return;
    quizService.remove(quiz.id);
    const lesson = lessonService.getById(quiz.lessonId);
    if (lesson?.quizId === quiz.id) lessonService.update(lesson.id, { quizId: null });
    load();
    showToast('Test o‘chirildi', 'success');
  };

  return (
    <div>
      <div className="admin-page-header"><div><h1 className="admin-page-title">Testlar</h1><p className="admin-page-description">Darslar uchun mini-testlarni yarating va boshqaring.</p></div><Link className="btn btn-primary" to={ROUTES.ADMIN_QUIZ_NEW}>Yangi test</Link></div>
      <div className="admin-table-wrap">
        <table className="admin-table"><thead><tr><th>Nomi</th><th>Dars</th><th>Savollar</th><th>O‘tish bali</th><th style={{ textAlign: 'right' }}>Amallar</th></tr></thead><tbody>
          {quizzes.length === 0 ? <tr><td colSpan="5" className="text-center text-muted admin-empty-action">Hali test yo‘q.</td></tr> : quizzes.map((quiz) => <tr key={quiz.id}><td style={{ fontWeight: 600 }}>{quiz.title}</td><td className="text-muted">{lessonService.getById(quiz.lessonId)?.title || 'Biriktirilmagan'}</td><td>{quiz.questions?.length || 0}</td><td>{quiz.passingScore}%</td><td style={{ textAlign: 'right' }}><div className="flex justify-end gap-1"><Link className="btn btn-outline btn-sm" to={ROUTES.adminQuizEdit(quiz.id)}>Tahrirlash</Link><button type="button" className="btn btn-ghost btn-sm text-error" onClick={() => handleDelete(quiz)}>O‘chirish</button></div></td></tr>)}
        </tbody></table>
      </div>
    </div>
  );
}
