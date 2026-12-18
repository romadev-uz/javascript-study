/* ================================================================
   JS Start — AdminLessons.jsx
   Darslar ro'yxati va ularni boshqarish (CRUD: Read, Delete).
   ================================================================ */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as lessonService from '../../services/lessonService.js';
import { ROUTES } from '../../utils/constants.js';
import { useToast } from '../../hooks/useToast.js';

export default function AdminLessons() {
  const [lessons, setLessons] = useState([]);
  const showToast = useToast();

  const loadLessons = () => {
    setLessons(lessonService.getAll());
  };

  useEffect(() => {
    loadLessons();
  }, []);

  const handleDelete = (id, title) => {
    if (window.confirm(`"${title}" darsini o'chirishni xohlaysizmi? Bu amalni ortga qaytarib bo'lmaydi.`)) {
      lessonService.remove(id);
      showToast('Dars o\'chirildi', 'success');
      loadLessons();
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Darslar</h1>
        <Link to={ROUTES.ADMIN_LESSON_NEW} className="btn btn-primary">Yangi qo'shish</Link>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Tartib</th>
              <th>Sarlavha</th>
              <th>Kategoriya</th>
              <th>Holat</th>
              <th style={{ textAlign: 'right' }}>Amallar</th>
            </tr>
          </thead>
          <tbody>
            {lessons.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center text-muted">Darslar topilmadi.</td>
              </tr>
            ) : (
              lessons.map(lesson => (
                <tr key={lesson.id}>
                  <td>{lesson.order}</td>
                  <td style={{ fontWeight: '500' }}>{lesson.title}</td>
                  <td className="text-muted">{lesson.category}</td>
                  <td>
                    <span className={`badge-pill ${lesson.status === 'published' ? 'beginner' : 'advanced'}`}>
                      {lesson.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="flex justify-end gap-1">
                      <Link to={ROUTES.adminLessonEdit(lesson.id)} className="btn btn-outline btn-sm">Tahrirlash</Link>
                      <button 
                        className="btn btn-ghost btn-sm text-error"
                        onClick={() => handleDelete(lesson.id, lesson.title)}
                      >
                        O'chirish
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
