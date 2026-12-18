/* ================================================================
   JS Start — EmptyState.jsx
   Bo'sh holatlar (dars yo'q, note yo'q, test yo'q) uchun komponent.
   ================================================================ */

export default function EmptyState({ icon = '📭', title, description, action }) {
  return (
    <div className="card text-center" style={{ padding: '3rem 1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
      <div style={{ fontSize: '3rem', opacity: 0.8 }}>{icon}</div>
      <h3 style={{ marginBottom: 0 }}>{title}</h3>
      <p style={{ color: 'var(--muted)', maxWidth: '400px', margin: '0 auto' }}>{description}</p>
      {action && (
        <div style={{ marginTop: '1rem' }}>
          {action}
        </div>
      )}
    </div>
  );
}
