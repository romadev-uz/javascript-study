/* ================================================================
   JS Start — ProgressCard.jsx
   ================================================================ */

import { calcPercent } from '../../utils/helpers.js';
import './ProgressCard.css';

/**
 * @param {{
 *   completedCount: number,
 *   totalLessons: number
 * }} props
 */
export default function ProgressCard({ completedCount = 0, totalLessons = 0 }) {
  const percent = calcPercent(completedCount, totalLessons);

  return (
    <div className="progress-card-widget">
      <p className="progress-label">Sizning boshlang'ich yo'lingiz</p>
      <div className="progress-bar-wrap mb-2">
        <div 
          className="progress-bar" 
          style={{ width: `${percent}%` }}
          aria-valuenow={percent}
          aria-valuemin="0"
          aria-valuemax="100"
          role="progressbar"
        ></div>
      </div>
      <p className="progress-text">
        <span className="done-count">{completedCount}</span> / {totalLessons} mavzu tugallandi
      </p>
    </div>
  );
}
