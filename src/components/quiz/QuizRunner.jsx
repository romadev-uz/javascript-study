/* ================================================================
   JS Start — QuizRunner.jsx
   Dars oxiridagi mini-testni o'tkazish uchun komponent.
   ================================================================ */

import { useState } from 'react';
import './QuizRunner.css';

/**
 * @param {{
 *   quiz: object,
 *   onComplete: (score: number) => void
 * }} props
 */
export default function QuizRunner({ quiz, onComplete }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!quiz || !quiz.questions || quiz.questions.length === 0) {
    return <div className="quiz-error">Test topilmadi yoki savollar yo'q.</div>;
  }

  const question = quiz.questions[currentIdx];
  const total = quiz.questions.length;

  const handleSelect = (idx) => {
    if (isAnswered) return;
    setSelectedOpt(idx);
  };

  const handleCheck = () => {
    if (selectedOpt === null) return;
    setIsAnswered(true);
    if (selectedOpt === question.correctIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < total - 1) {
      setCurrentIdx(i => i + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      const finalScore = Math.round(((score + (selectedOpt === question.correctIndex ? 1 : 0)) / total) * 100);
      if (onComplete) onComplete(finalScore);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    const finalScore = Math.round((score / total) * 100);
    const passed = finalScore >= quiz.passingScore;
    return (
      <div className="quiz-container text-center">
        <h3>Test yakunlandi!</h3>
        <div className={`quiz-score-circle ${passed ? 'passed' : 'failed'}`}>
          {finalScore}%
        </div>
        <p className="mt-2">
          {passed 
            ? 'Tabriklaymiz, siz testdan muvaffaqiyatli o\'tdingiz!' 
            : `Testdan o'tish uchun kamida ${quiz.passingScore}% kerak.`}
        </p>
        <div className="mt-2 flex justify-center gap-2">
          <button className="btn btn-outline" onClick={handleRestart}>Qayta topshirish</button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h4>{quiz.title}</h4>
        <span className="quiz-progress">{currentIdx + 1} / {total}</span>
      </div>
      
      <div className="quiz-question">
        <p>{question.question}</p>
      </div>

      <div className="quiz-options">
        {question.options.map((opt, idx) => {
          let className = 'quiz-opt';
          if (isAnswered) {
            if (idx === question.correctIndex) className += ' correct';
            else if (idx === selectedOpt) className += ' wrong';
          } else if (idx === selectedOpt) {
            className += ' selected';
          }

          return (
            <button
              key={idx}
              className={className}
              onClick={() => handleSelect(idx)}
              disabled={isAnswered}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className={`quiz-explanation ${selectedOpt === question.correctIndex ? 'text-success' : 'text-error'}`}>
          <strong>{selectedOpt === question.correctIndex ? 'To\'g\'ri!' : 'Noto\'g\'ri.'}</strong> {question.explanation}
        </div>
      )}

      <div className="quiz-footer">
        {!isAnswered ? (
          <button 
            className="btn btn-primary" 
            onClick={handleCheck} 
            disabled={selectedOpt === null}
          >
            Tekshirish
          </button>
        ) : (
          <button className="btn btn-primary" onClick={handleNext}>
            {currentIdx < total - 1 ? 'Keyingi savol' : 'Natijani ko\'rish'}
          </button>
        )}
      </div>
    </div>
  );
}
