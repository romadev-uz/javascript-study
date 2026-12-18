/* ================================================================
   JS Start — AdminTaskForm.jsx
   Amaliy vazifa yaratish va tahrirlash.
   ================================================================ */

import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import * as lessonService from '../../services/lessonService.js';
import * as taskService from '../../services/taskService.js';
import { DIFFICULTY_LEVELS, ROUTES } from '../../utils/constants.js';
import { useToast } from '../../hooks/useToast.js';

const emptyTask = {
  lessonId: '', title: '', description: '', difficulty: 'Beginner', order: 1, status: 'draft', hint: '', starterCode: '', checkType: 'contains', mustContain: '',
};

function syncTaskWithLesson(task, previousLessonId = null) {
  const removeFromLesson = (lessonId) => {
    if (!lessonId) return;
    const lesson = lessonService.getById(lessonId);
    if (!lesson) return;
    lessonService.update(lessonId, { taskIds: (lesson.taskIds || []).filter((taskId) => taskId !== task.id) });
  };
  if (previousLessonId && previousLessonId !== task.lessonId) removeFromLesson(previousLessonId);
  if (task.lessonId) {
    const lesson = lessonService.getById(task.lessonId);
    if (lesson) lessonService.update(lesson.id, { taskIds: [...new Set([...(lesson.taskIds || []), task.id])] });
  }
}

export default function AdminTaskForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const showToast = useToast();
  const [lessons, setLessons] = useState([]);
  const [formData, setFormData] = useState(emptyTask);
  const [previousLessonId, setPreviousLessonId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setLessons(lessonService.getAll());
    if (!isEdit) return;
    const task = taskService.getById(id);
    if (!task) {
      showToast('Vazifa topilmadi', 'error');
      navigate(ROUTES.ADMIN_TASKS, { replace: true });
      return;
    }
    setPreviousLessonId(task.lessonId || null);
    setFormData({ ...emptyTask, ...task, mustContain: (task.checkRules?.mustContain || []).join(', ') });
  }, [id, isEdit, navigate, showToast]);

  const update = (key, value) => setFormData((current) => ({ ...current, [key]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      setError('Vazifa nomi va tushuntirishi majburiy.');
      return;
    }
    const tokens = formData.mustContain.split(',').map((token) => token.trim()).filter(Boolean);
    if (formData.checkType === 'contains' && tokens.length === 0) {
      setError('“Kod ichida bo‘lishi kerak” uchun kamida bitta kalit so‘z yozing.');
      return;
    }
    const data = {
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
      hint: formData.hint.trim(),
      starterCode: formData.starterCode,
      order: Math.max(1, Number(formData.order) || 1),
      checkRules: { mustContain: tokens },
    };
    delete data.mustContain;
    const saved = isEdit ? taskService.update(id, data) : taskService.create(data);
    if (!saved) {
      setError('Vazifani saqlab bo‘lmadi.');
      return;
    }
    syncTaskWithLesson(saved, previousLessonId);
    showToast(isEdit ? 'Vazifa yangilandi' : 'Yangi vazifa yaratildi', 'success');
    navigate(ROUTES.ADMIN_TASKS);
  };

  return (
    <div>
      <div className="admin-page-header"><div><h1 className="admin-page-title">{isEdit ? 'Vazifani tahrirlash' : 'Yangi amaliy vazifa'}</h1><p className="admin-page-description">Vazifani darsga bog‘lang va uning frontend tekshiruv qoidasini belgilang.</p></div><Link className="btn btn-ghost" to={ROUTES.ADMIN_TASKS}>← Bekor qilish</Link></div>
      <form className="admin-table-wrap admin-form-card" onSubmit={handleSubmit}>
        {error && <p className="form-error mb-2">{error}</p>}
        <div className="form-grid"><div className="form-group"><label htmlFor="task-title">Vazifa nomi</label><input id="task-title" className="form-input" value={formData.title} onChange={(event) => update('title', event.target.value)} required /></div><div className="form-group"><label htmlFor="task-lesson">Bog‘langan dars</label><select id="task-lesson" className="form-select" value={formData.lessonId} onChange={(event) => update('lessonId', event.target.value)}><option value="">Umumiy amaliyot</option>{lessons.map((lesson) => <option key={lesson.id} value={lesson.id}>{lesson.order}. {lesson.title}</option>)}</select></div></div>
        <div className="form-group"><label htmlFor="task-description">Vazifa tushuntirishi</label><textarea id="task-description" className="form-textarea" rows="3" value={formData.description} onChange={(event) => update('description', event.target.value)} required /></div>
        <div className="form-grid-3"><div className="form-group"><label htmlFor="task-difficulty">Qiyinlik</label><select id="task-difficulty" className="form-select" value={formData.difficulty} onChange={(event) => update('difficulty', event.target.value)}>{DIFFICULTY_LEVELS.map((level) => <option key={level.value} value={level.value}>{level.label}</option>)}</select></div><div className="form-group"><label htmlFor="task-order">Tartib</label><input id="task-order" type="number" min="1" className="form-input" value={formData.order} onChange={(event) => update('order', event.target.value)} /></div><div className="form-group"><label htmlFor="task-status">Holat</label><select id="task-status" className="form-select" value={formData.status} onChange={(event) => update('status', event.target.value)}><option value="draft">Qoralama</option><option value="published">Ommaviy</option></select></div></div>
        <div className="form-group"><label htmlFor="task-starter">Boshlang‘ich kod</label><textarea id="task-starter" className="form-textarea code-content-field" rows="8" value={formData.starterCode} onChange={(event) => update('starterCode', event.target.value)} placeholder={'function solve() {\n  // kodingiz\n}'} /></div>
        <div className="form-group"><label htmlFor="task-hint">Hint / yordam</label><textarea id="task-hint" className="form-textarea" rows="2" value={formData.hint} onChange={(event) => update('hint', event.target.value)} /></div>
        <div className="form-grid"><div className="form-group"><label htmlFor="task-check-type">Tekshirish turi</label><select id="task-check-type" className="form-select" value={formData.checkType} onChange={(event) => update('checkType', event.target.value)}><option value="contains">Kod ichidagi kalit so‘zlar</option><option value="manual">Ishga tushirganda tugallash</option></select></div>{formData.checkType === 'contains' && <div className="form-group"><label htmlFor="task-contains">Kod ichida bo‘lishi kerak</label><input id="task-contains" className="form-input" value={formData.mustContain} onChange={(event) => update('mustContain', event.target.value)} placeholder="masalan: function, return" /><small className="text-muted">Kalit so‘zlarni vergul bilan ajrating.</small></div>}</div>
        <div className="mt-3 text-right"><button className="btn btn-primary" type="submit">{isEdit ? 'O‘zgarishlarni saqlash' : 'Vazifani yaratish'}</button></div>
      </form>
    </div>
  );
}
