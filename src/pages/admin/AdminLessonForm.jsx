/* ================================================================
   JS Start — AdminLessonForm.jsx
   Dars yaratish va tahrirlash. LocalStorage service layer orqali ishlaydi.
   ================================================================ */

import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import * as lessonService from '../../services/lessonService.js';
import { DIFFICULTY_LEVELS, LESSON_CATEGORIES, ROUTES } from '../../utils/constants.js';
import { useToast } from '../../hooks/useToast.js';
import ContentBlocksEditor from '../../components/admin/ContentBlocksEditor.jsx';

const emptyLesson = {
  title: '', slug: '', category: LESSON_CATEGORIES[0], difficulty: 'Beginner', duration: 10,
  shortDescription: '', status: 'draft', order: 1, starterCode: '', videoUrl: '', videoThumbnail: '', content: [],
};

const toSlug = (value) => value
  .toLowerCase()
  .trim()
  .replace(/[‘’'`]/g, '')
  .replace(/[^a-z0-9\s-]/g, '')
  .replace(/\s+/g, '-')
  .replace(/-+/g, '-');

export default function AdminLessonForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const isEdit = Boolean(id);
  const [formData, setFormData] = useState(emptyLesson);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    const lesson = lessonService.getById(id);
    if (!lesson) {
      showToast('Dars topilmadi', 'error');
      navigate(ROUTES.ADMIN_LESSONS, { replace: true });
      return;
    }
    setFormData({ ...emptyLesson, ...lesson, content: Array.isArray(lesson.content) ? lesson.content : [] });
  }, [id, isEdit, navigate, showToast]);

  const titleSlug = useMemo(() => toSlug(formData.title), [formData.title]);
  const update = (changes) => setFormData((current) => ({ ...current, ...changes }));

  const handleChange = (event) => {
    const { name, value } = event.target;
    update({ [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const title = formData.title.trim();
    const slug = (formData.slug || titleSlug).trim();
    if (!title || !formData.shortDescription.trim()) {
      setError('Sarlavha va qisqacha ta’rif majburiy.');
      return;
    }

    const data = {
      ...formData,
      title,
      slug,
      duration: Math.max(1, Number(formData.duration) || 10),
      order: Math.max(1, Number(formData.order) || 1),
    };

    const saved = isEdit ? lessonService.update(id, data) : lessonService.create(data);
    if (!saved) {
      setError('Darsni saqlab bo‘lmadi. Qayta urinib ko‘ring.');
      return;
    }

    showToast(isEdit ? 'Dars yangilandi' : 'Yangi dars yaratildi', 'success');
    navigate(ROUTES.ADMIN_LESSONS);
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">{isEdit ? 'Darsni tahrirlash' : 'Yangi dars yaratish'}</h1>
          <p className="admin-page-description">Dars kontenti, kod editor va kelajakdagi video uchun ma’lumotlarni kiriting.</p>
        </div>
        <Link to={ROUTES.ADMIN_LESSONS} className="btn btn-ghost">← Bekor qilish</Link>
      </div>

      <form onSubmit={handleSubmit} className="admin-table-wrap admin-form-card">
        {error && <p className="form-error mb-2">{error}</p>}

        <div className="form-group">
          <label htmlFor="lesson-title">Sarlavha</label>
          <input id="lesson-title" type="text" name="title" className="form-input" value={formData.title} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="lesson-slug">Slug (URL identifikatori)</label>
          <input id="lesson-slug" type="text" name="slug" className="form-input" value={formData.slug} onChange={handleChange} placeholder={titleSlug || 'masalan-javascript-asoslari'} />
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="lesson-category">Kategoriya</label>
            <select id="lesson-category" name="category" className="form-select" value={formData.category} onChange={handleChange}>
              {LESSON_CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="lesson-difficulty">Qiyinlik darajasi</label>
            <select id="lesson-difficulty" name="difficulty" className="form-select" value={formData.difficulty} onChange={handleChange}>
              {DIFFICULTY_LEVELS.map((level) => <option key={level.value} value={level.value}>{level.label}</option>)}
            </select>
          </div>
        </div>

        <div className="form-grid-3">
          <div className="form-group"><label htmlFor="lesson-order">Tartib raqami</label><input id="lesson-order" type="number" min="1" name="order" className="form-input" value={formData.order} onChange={handleChange} /></div>
          <div className="form-group"><label htmlFor="lesson-duration">Davomiyligi (daqiqa)</label><input id="lesson-duration" type="number" min="1" name="duration" className="form-input" value={formData.duration} onChange={handleChange} /></div>
          <div className="form-group"><label htmlFor="lesson-status">Holati</label><select id="lesson-status" name="status" className="form-select" value={formData.status} onChange={handleChange}><option value="draft">Qoralama</option><option value="published">Ommaviy</option></select></div>
        </div>

        <div className="form-group">
          <label htmlFor="lesson-description">Qisqacha ta’rif</label>
          <textarea id="lesson-description" name="shortDescription" className="form-textarea" rows="3" value={formData.shortDescription} onChange={handleChange} required />
        </div>

        <div className="form-grid">
          <div className="form-group"><label htmlFor="lesson-video">YouTube embed URL</label><input id="lesson-video" type="url" name="videoUrl" className="form-input" value={formData.videoUrl} onChange={handleChange} placeholder="https://www.youtube.com/embed/..." /></div>
          <div className="form-group"><label htmlFor="lesson-thumbnail">Video preview rasmi URL</label><input id="lesson-thumbnail" type="url" name="videoThumbnail" className="form-input" value={formData.videoThumbnail} onChange={handleChange} placeholder="https://.../preview.jpg" /></div>
        </div>
        <p className="text-muted text-sm mb-2">Video URL bo‘sh qolsa, dars sahifasida avtomatik “Video tez orada qo‘shiladi” placeholder chiqadi.</p>

        <div className="form-group">
          <label htmlFor="lesson-starter-code">Code editor uchun boshlang‘ich kod</label>
          <textarea id="lesson-starter-code" name="starterCode" className="form-textarea code-content-field" rows="7" value={formData.starterCode} onChange={handleChange} placeholder={'console.log("Salom!");'} />
        </div>

        <ContentBlocksEditor value={formData.content} onChange={(content) => update({ content })} />

        <div className="mt-3 text-right"><button type="submit" className="btn btn-primary">{isEdit ? 'O‘zgarishlarni saqlash' : 'Darsni yaratish'}</button></div>
      </form>
    </div>
  );
}
