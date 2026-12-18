/* ================================================================
   JS Start — AdminQuizForm.jsx
   Test yaratish va tahrirlash.
   ================================================================ */

import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import * as lessonService from '../../services/lessonService.js';
import * as quizService from '../../services/quizService.js';
import { ROUTES } from '../../utils/constants.js';
import { useToast } from '../../hooks/useToast.js';

const emptyQuestion = () => ({ question: '', options: ['', '', '', ''], correctIndex: 0, explanation: '' });
const emptyQuiz = { lessonId: '', title: '', passingScore: 60, questions: [emptyQuestion()] };

function syncQuizWithLesson(quiz, previousLessonId = null) {
  if (previousLessonId && previousLessonId !== quiz.lessonId) {
    const oldLesson = lessonService.getById(previousLessonId);
    if (oldLesson?.quizId === quiz.id) lessonService.update(previousLessonId, { quizId: null });
  }
  if (quiz.lessonId) lessonService.update(quiz.lessonId, { quizId: quiz.id });
}

export default function AdminQuizForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const showToast = useToast();
  const [lessons, setLessons] = useState([]);
  const [formData, setFormData] = useState(emptyQuiz);
  const [previousLessonId, setPreviousLessonId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setLessons(lessonService.getAll());
    if (!isEdit) return;
    const quiz = quizService.getById(id);
    if (!quiz) {
      showToast('Test topilmadi', 'error');
      navigate(ROUTES.ADMIN_QUIZZES, { replace: true });
      return;
    }
    setPreviousLessonId(quiz.lessonId || null);
    setFormData({ ...emptyQuiz, ...quiz, questions: quiz.questions?.length ? quiz.questions : [emptyQuestion()] });
  }, [id, isEdit, navigate, showToast]);

  const updateQuestion = (index, updates) => {
    setFormData((current) => ({
      ...current,
      questions: current.questions.map((question, questionIndex) => questionIndex === index ? { ...question, ...updates } : question),
    }));
  };
  const updateOption = (questionIndex, optionIndex, value) => {
    const options = [...formData.questions[questionIndex].options];
    options[optionIndex] = value;
    updateQuestion(questionIndex, { options });
  };
  const addQuestion = () => setFormData((current) => ({ ...current, questions: [...current.questions, emptyQuestion()] }));
  const removeQuestion = (index) => {
    if (formData.questions.length === 1) return;
    setFormData((current) => ({ ...current, questions: current.questions.filter((_, questionIndex) => questionIndex !== index) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const normalizedQuestions = formData.questions.map((question) => ({
      ...question,
      question: question.question.trim(),
      options: question.options.map((option) => option.trim()),
      correctIndex: Number(question.correctIndex),
      explanation: question.explanation.trim(),
    }));
    const valid = formData.title.trim() && formData.lessonId && normalizedQuestions.every((question) => question.question && question.options.every(Boolean) && question.explanation);
    if (!valid) {
      setError('Test nomi, dars, barcha savol variantlari va izohlar to‘ldirilishi shart.');
      return;
    }

    const data = { ...formData, title: formData.title.trim(), passingScore: Math.min(100, Math.max(1, Number(formData.passingScore) || 60)), questions: normalizedQuestions };
    const saved = isEdit ? quizService.update(id, data) : quizService.create(data);
    if (!saved) {
      setError('Testni saqlab bo‘lmadi.');
      return;
    }
    syncQuizWithLesson(saved, previousLessonId);
    showToast(isEdit ? 'Test yangilandi' : 'Yangi test yaratildi', 'success');
    navigate(ROUTES.ADMIN_QUIZZES);
  };

  return (
    <div>
      <div className="admin-page-header">
        <div><h1 className="admin-page-title">{isEdit ? 'Testni tahrirlash' : 'Yangi test yaratish'}</h1><p className="admin-page-description">Bitta testni bitta darsga biriktiring.</p></div>
        <Link to={ROUTES.ADMIN_QUIZZES} className="btn btn-ghost">← Bekor qilish</Link>
      </div>

      <form className="admin-table-wrap admin-form-card" onSubmit={handleSubmit}>
        {error && <p className="form-error mb-2">{error}</p>}
        <div className="form-grid">
          <div className="form-group"><label htmlFor="quiz-title">Test nomi</label><input id="quiz-title" className="form-input" value={formData.title} onChange={(event) => setFormData((current) => ({ ...current, title: event.target.value }))} required /></div>
          <div className="form-group"><label htmlFor="quiz-lesson">Dars</label><select id="quiz-lesson" className="form-select" value={formData.lessonId} onChange={(event) => setFormData((current) => ({ ...current, lessonId: event.target.value }))} required><option value="">Darsni tanlang</option>{lessons.map((lesson) => <option key={lesson.id} value={lesson.id}>{lesson.order}. {lesson.title}</option>)}</select></div>
        </div>
        <div className="form-group" style={{ maxWidth: '220px' }}><label htmlFor="quiz-score">O‘tish bali (%)</label><input id="quiz-score" type="number" min="1" max="100" className="form-input" value={formData.passingScore} onChange={(event) => setFormData((current) => ({ ...current, passingScore: event.target.value }))} /></div>

        <section className="content-block-editor mt-2">
          <div className="content-block-editor-head"><div><h3 className="admin-subtitle">Savollar</h3><p className="text-muted text-sm">Har bir savol uchun to‘g‘ri javob va tushuntirish yozing.</p></div><button type="button" className="btn btn-outline btn-sm" onClick={addQuestion}>+ Savol qo‘shish</button></div>
          <div className="content-block-list">
            {formData.questions.map((question, questionIndex) => (
              <article key={questionIndex} className="question-card">
                <div className="content-block-card-head"><strong>{questionIndex + 1}-savol</strong>{formData.questions.length > 1 && <button type="button" className="btn btn-danger btn-sm" onClick={() => removeQuestion(questionIndex)}>O‘chirish</button>}</div>
                <div className="form-group"><label> Savol matni</label><textarea className="form-textarea" rows="2" value={question.question} onChange={(event) => updateQuestion(questionIndex, { question: event.target.value })} /></div>
                <div className="question-options">
                  {question.options.map((option, optionIndex) => <div key={optionIndex} className="flex gap-1 items-center"><input className="form-input" value={option} onChange={(event) => updateOption(questionIndex, optionIndex, event.target.value)} placeholder={`${optionIndex + 1}-variant`} /><label className="text-sm" style={{ whiteSpace: 'nowrap' }}><input type="radio" name={`correct-${questionIndex}`} checked={Number(question.correctIndex) === optionIndex} onChange={() => updateQuestion(questionIndex, { correctIndex: optionIndex })} /> To‘g‘ri</label></div>)}
                </div>
                <div className="form-group mt-1"><label>Izoh</label><textarea className="form-textarea" rows="2" value={question.explanation} onChange={(event) => updateQuestion(questionIndex, { explanation: event.target.value })} placeholder="Nega javob to‘g‘ri yoki noto‘g‘ri ekanini tushuntiring" /></div>
              </article>
            ))}
          </div>
        </section>
        <div className="mt-3 text-right"><button type="submit" className="btn btn-primary">{isEdit ? 'O‘zgarishlarni saqlash' : 'Testni yaratish'}</button></div>
      </form>
    </div>
  );
}
