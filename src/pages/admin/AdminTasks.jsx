/* ================================================================
   JS Start — AdminTasks.jsx
   Amaliy vazifalar CRUD ro‘yxati.
   ================================================================ */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as taskService from '../../services/taskService.js';
import * as lessonService from '../../services/lessonService.js';
import { ROUTES } from '../../utils/constants.js';
import { useToast } from '../../hooks/useToast.js';

export default function AdminTasks() {
  const [tasks, setTasks] = useState([]);
  const showToast = useToast();
  const load = () => setTasks(taskService.getAll());
  useEffect(() => { load(); }, []);

  const handleDelete = (task) => {
    if (!window.confirm(`“${task.title}” vazifasini o‘chirmoqchimisiz?`)) return;
    taskService.remove(task.id);
    const lesson = lessonService.getById(task.lessonId);
    if (lesson) lessonService.update(lesson.id, { taskIds: (lesson.taskIds || []).filter((taskId) => taskId !== task.id) });
    load();
    showToast('Vazifa o‘chirildi', 'success');
  };

  return (
    <div>
      <div className="admin-page-header"><div><h1 className="admin-page-title">Amaliy vazifalar</h1><p className="admin-page-description">Foydalanuvchi bajaradigan kod amaliyotlarini boshqaring.</p></div><Link className="btn btn-primary" to={ROUTES.ADMIN_TASK_NEW}>Yangi vazifa</Link></div>
      <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Tartib</th><th>Nomi</th><th>Dars</th><th>Holat</th><th style={{ textAlign: 'right' }}>Amallar</th></tr></thead><tbody>
        {tasks.length === 0 ? <tr><td colSpan="5" className="text-center text-muted admin-empty-action">Hali amaliy vazifa yo‘q.</td></tr> : tasks.map((task) => <tr key={task.id}><td>{task.order}</td><td style={{ fontWeight: 600 }}>{task.title}</td><td className="text-muted">{lessonService.getById(task.lessonId)?.title || 'Umumiy'}</td><td><span className={`badge-pill ${task.status === 'published' ? 'beginner' : 'advanced'}`}>{task.status}</span></td><td style={{ textAlign: 'right' }}><div className="flex justify-end gap-1"><Link className="btn btn-outline btn-sm" to={ROUTES.adminTaskEdit(task.id)}>Tahrirlash</Link><button className="btn btn-ghost btn-sm text-error" type="button" onClick={() => handleDelete(task)}>O‘chirish</button></div></td></tr>)}
      </tbody></table></div>
    </div>
  );
}
