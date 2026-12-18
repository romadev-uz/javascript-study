/* ================================================================
   JS Start — StatsGrid.jsx
   ================================================================ */

export default function StatsGrid({ stats }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
      gap: '1rem',
      marginBottom: '2rem'
    }}>
      <div className="card text-center" style={{ padding: '1rem' }}>
        <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--accent)' }}>{stats.lessons}</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--muted)', textTransform: 'uppercase' }}>Darslar</div>
      </div>
      <div className="card text-center" style={{ padding: '1rem' }}>
        <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--success)' }}>{stats.quizzes}</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--muted)', textTransform: 'uppercase' }}>Testlar</div>
      </div>
      <div className="card text-center" style={{ padding: '1rem' }}>
        <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--error)' }}>{stats.tasks}</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--muted)', textTransform: 'uppercase' }}>Vazifalar</div>
      </div>
      <div className="card text-center" style={{ padding: '1rem' }}>
        <div style={{ fontSize: '2rem', fontWeight: '700', color: '#00bcd4' }}>{stats.badges}</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--muted)', textTransform: 'uppercase' }}>Badge'lar</div>
      </div>
    </div>
  );
}
