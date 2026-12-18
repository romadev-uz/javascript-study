/* ================================================================
   JS Start — LessonCard.jsx
   ================================================================ */

import { Link } from 'react-router-dom';
import { ROUTES } from '../../utils/constants.js';
import './LessonCard.css';

/**
 * @param {{
 *   lesson: object,
 *   isCompleted: boolean,
 *   isLocked: boolean
 * }} props
 */
export default function LessonCard({ lesson, isCompleted, isLocked }) {
  const orderStr = lesson.order < 10 ? `0${lesson.order}` : lesson.order;

  return (
    <article className={`lesson-card ${isCompleted ? 'completed' : ''} ${isLocked ? 'locked' : ''}`}>
      <div className="lesson-num">{orderStr}</div>
      <div className="lesson-body">
        <h3>{lesson.title}</h3>
        <p>{lesson.shortDescription}</p>
      </div>
      <div className="lesson-footer mt-2">
        {isLocked ? (
          <button className="btn btn-ghost btn-sm" disabled>Tez orada</button>
        ) : (
          <Link to={ROUTES.lessonPath(lesson.id)} className={`btn ${isCompleted ? 'btn-outline' : 'btn-primary'} btn-sm`}>
            {isCompleted ? 'Takrorlash' : 'Boshlash'}
          </Link>
        )}
        {isCompleted && <span className="lesson-status-icon" title="Tugallangan">✅</span>}
        {isLocked && <span className="lesson-status-icon" title="Yopiq">🔒</span>}
      </div>
    </article>
  );
}
