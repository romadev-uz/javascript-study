/* ================================================================
   JS Start — BadgeGrid.jsx
   ================================================================ */

import { useState, useEffect } from 'react';
import * as badgeService from '../../services/badgeService.js';

export default function BadgeGrid({ userId }) {
  const [allBadges, setAllBadges] = useState([]);
  const [userBadges, setUserBadges] = useState([]);

  useEffect(() => {
    if (userId) {
      setAllBadges(badgeService.getAllDefinitions());
      setUserBadges(badgeService.getUserBadges(userId));
    }
  }, [userId]);

  const hasBadge = (badgeId) => userBadges.some(b => b.badgeId === badgeId);

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
      gap: '1rem'
    }}>
      {allBadges.map(badge => {
        const earned = hasBadge(badge.id);
        return (
          <div 
            key={badge.id} 
            className="card text-center" 
            style={{ 
              padding: '1rem 0.5rem',
              opacity: earned ? 1 : 0.4,
              filter: earned ? 'none' : 'grayscale(100%)',
              borderColor: earned ? 'rgba(247, 223, 30, 0.3)' : 'var(--border)'
            }}
            title={badge.description}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
              {earned ? badge.icon : '🔒'}
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: '600', lineHeight: 1.2 }}>
              {badge.title}
            </div>
          </div>
        );
      })}
    </div>
  );
}
