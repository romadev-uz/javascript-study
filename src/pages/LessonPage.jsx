/* ================================================================
   JS Start — LessonPage.jsx
   Yakka dars sahifasi. Video, Kontent (Markdown/JSON o'rniga strukturali),
   Kod editor, va Test.
   ================================================================ */

import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import * as lessonService from '../services/lessonService.js';
import * as quizService from '../services/quizService.js';
import * as taskService from '../services/taskService.js';
import * as bookmarkService from '../services/bookmarkService.js';
import { useAuth } from '../hooks/useAuth.js';
import { useProgress } from '../hooks/useProgress.js';
import { useToast } from '../hooks/useToast.js';
import { ROUTES } from '../utils/constants.js';

import VideoPlaceholder from '../components/lesson/VideoPlaceholder.jsx';
import CodeEditor from '../components/lesson/CodeEditor.jsx';
import PracticeCard from '../components/practice/PracticeCard.jsx';
import QuizRunner from '../components/quiz/QuizRunner.jsx';
import NoteEditor from '../components/lesson/NoteEditor.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import './LessonPage.css';

export default function LessonPage() {
  const { lessonId } = useParams();
  const { user } = useAuth();
  const { progress, completeLesson, recordQuizPass, isLessonCompleted } = useProgress();
  const showToast = useToast();
  const navigate = useNavigate();

  const [lesson, setLesson] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [lessonTasks, setLessonTasks] = useState([]);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('content'); // 'content' | 'quiz'

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    const data = lessonService.getById(lessonId);
    
    if (data && data.status === 'published') {
      setLesson(data);
      if (data.quizId) {
        setQuiz(quizService.getById(data.quizId));
      } else {
        setQuiz(null);
      }
      setLessonTasks(taskService.getByLessonId(data.id).filter((task) => task.status === 'published'));
      setIsBookmarked(bookmarkService.isBookmarked(user.id, data.id));
    } else {
      setLesson(null);
    }
    setLoading(false);
  }, [lessonId, user.id]);

  const handleBookmark = () => {
    if (!lesson) return;
    const added = bookmarkService.toggle(user.id, lesson.id);
    setIsBookmarked(added);
    showToast(added ? "Dars saqlandi" : "Saqlanganlardan olib tashlandi", 'success');
  };

  const handleQuizComplete = (score) => {
    const passed = score >= quiz.passingScore;
    quizService.saveResult({
      userId: user.id,
      quizId: quiz.id,
      lessonId: lesson.id,
      score,
      answers: [],
      passed,
    });
    if (passed) {
      recordQuizPass(quiz.id, score);
      completeLesson(lesson.id);
      showToast('Dars muvaffaqiyatli yakunlandi!', 'success');
    } else {
      showToast(`Testdan o'tish uchun kamida ${quiz.passingScore}% kerak.`, 'error');
    }
  };

  const handleMarkAsDone = () => {
    completeLesson(lesson.id);
    showToast('Dars tugallandi', 'success');
    navigate(ROUTES.DASHBOARD);
  };

  if (loading) {
    return <div className="page-loader">Yuklanmoqda...</div>;
  }

  if (!lesson) {
    return (
      <main className="container section">
        <Link to={ROUTES.DASHBOARD} className="btn btn-ghost mb-2">← Darslarga qaytish</Link>
        <EmptyState 
          icon="🚧"
          title="Dars topilmadi"
          description="Siz izlayotgan dars mavjud emas yoki hali tayyor bo'lmagan."
        />
      </main>
    );
  }

  return (
    <main className="lesson-page">
      <div className="container" style={{ maxWidth: '900px' }}>
        
        {/* Navigatsiya qatorlari */}
        <div className="lesson-top-nav">
          <Link to={ROUTES.DASHBOARD} className="back-link">← Darslar</Link>
          <div className="lesson-actions">
            <button className="btn btn-ghost btn-sm" onClick={handleBookmark}>
              {isBookmarked ? '🔖 Saqlangan' : '🔖 Saqlash'}
            </button>
          </div>
        </div>

        {/* Dars sarlavhasi */}
        <header className="lesson-header mb-2">
          <h1 className="lesson-title">{lesson.title}</h1>
          <div className="lesson-meta">
            <span className="badge-pill beginner">{lesson.difficulty}</span>
            <span className="text-muted">⏱ {lesson.duration} daqiqa</span>
            {isLessonCompleted(lesson.id) && <span className="text-success ml-2">✅ Tugallangan</span>}
          </div>
        </header>

        {/* Video */}
        <VideoPlaceholder videoUrl={lesson.videoUrl} thumbnail={lesson.videoThumbnail} />

        {/* Tablar */}
        {quiz && (
          <div className="lesson-tabs mb-2">
            <button 
              className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`}
              onClick={() => setActiveTab('content')}
            >
              Ma'lumot
            </button>
            <button 
              className={`tab-btn ${activeTab === 'quiz' ? 'active' : ''}`}
              onClick={() => setActiveTab('quiz')}
            >
              Test
            </button>
          </div>
        )}

        {/* Kontent qismi */}
        {activeTab === 'content' && (
          <div className="lesson-content-area anim-fade-up">
            
            {/* Dinamik bloklar (content array'dan render qilinadi) */}
            {lesson.content.map((block, idx) => {
              switch (block.type) {
                case 'heading':
                  return <h2 key={idx} className="content-h2">{block.text}</h2>;
                case 'paragraph':
                  return <p key={idx} className="content-p">{block.text}</p>;
                case 'list':
                  return (
                    <ul key={idx} className="content-ul">
                      {block.items.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  );
                case 'highlight':
                  return (
                    <div key={idx} className={`highlight-box ${block.variant}`}>
                      {block.title && <div className="hl-title">{block.title}</div>}
                      <p>{block.text}</p>
                    </div>
                  );
                case 'code':
                  return (
                    <div key={idx} className="static-code-block mb-2">
                      {block.label && <div className="static-code-label">{block.label}</div>}
                      <pre><code>{block.code}</code></pre>
                    </div>
                  );
                default:
                  return null;
              }
            })}

            {/* Dars oxirida Code Editor (faqat dars o'zida biriktirilgan starterCode bo'lsa) */}
            {lesson.starterCode && (
              <div className="lesson-editor-wrap mt-3">
                <CodeEditor initialCode={lesson.starterCode} userId={user.id} storageId={`lesson_${lesson.id}`} />
              </div>
            )}

            {lessonTasks.length > 0 && (
              <section className="lesson-practice-section mt-3">
                <h2 className="content-h2">Amaliy vazifalar</h2>
                <div className="practice-list">
                  {lessonTasks.map((task) => (
                    <PracticeCard key={task.id} task={task} isCompleted={progress?.completedTasks?.includes(task.id)} />
                  ))}
                </div>
              </section>
            )}

            {/* Qaydlar */}
            <NoteEditor lessonId={lesson.id} />

            <div className="lesson-bottom-nav mt-3">
              <button className="btn btn-primary" onClick={handleMarkAsDone}>
                Darsni tugatish
              </button>
            </div>
          </div>
        )}

        {/* Test qismi */}
        {activeTab === 'quiz' && quiz && (
          <div className="lesson-quiz-area anim-fade-up">
            <QuizRunner quiz={quiz} onComplete={handleQuizComplete} />
          </div>
        )}

      </div>
    </main>
  );
}
