/* ================================================================
   JS Start — ContentBlocksEditor.jsx
   Admin dars kontentini JSON yozmasdan boshqarish uchun.
   ================================================================ */

const BLOCK_TYPES = [
  { value: 'heading', label: 'Sarlavha' },
  { value: 'paragraph', label: 'Matn' },
  { value: 'code', label: 'Kod misoli' },
  { value: 'highlight', label: 'Muhim blok' },
  { value: 'list', label: 'Ro‘yxat' },
];

function newBlock(type = 'paragraph') {
  if (type === 'code') return { type, label: '', code: '' };
  if (type === 'highlight') return { type, variant: 'info', title: '', text: '' };
  if (type === 'list') return { type, items: [''] };
  return { type, text: '' };
}

export default function ContentBlocksEditor({ value = [], onChange }) {
  const blocks = Array.isArray(value) ? value : [];

  const updateBlock = (index, changes) => {
    onChange(blocks.map((block, blockIndex) => (blockIndex === index ? { ...block, ...changes } : block)));
  };

  const removeBlock = (index) => onChange(blocks.filter((_, blockIndex) => blockIndex !== index));
  const moveBlock = (index, direction) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= blocks.length) return;
    const next = [...blocks];
    [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
    onChange(next);
  };

  return (
    <section className="content-block-editor">
      <div className="content-block-editor-head">
        <div>
          <h3 className="admin-subtitle">Dars kontenti</h3>
          <p className="text-muted text-sm">Sarlavha, matn, kod va eslatmalarni bloklar orqali qo‘shing.</p>
        </div>
        <div className="content-block-add-wrap">
          <select aria-label="Yangi blok turi" className="form-select content-block-type" defaultValue="paragraph" id="content-block-type">
            {BLOCK_TYPES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => {
              const select = document.getElementById('content-block-type');
              onChange([...blocks, newBlock(select?.value || 'paragraph')]);
            }}
          >
            + Blok qo‘shish
          </button>
        </div>
      </div>

      {blocks.length === 0 ? (
        <p className="content-block-empty">Hali kontent bloki yo‘q. Yuqoridan birinchi blokni qo‘shing.</p>
      ) : (
        <div className="content-block-list">
          {blocks.map((block, index) => (
            <article key={`${block.type}-${index}`} className="content-block-card">
              <div className="content-block-card-head">
                <strong>{BLOCK_TYPES.find((item) => item.value === block.type)?.label || block.type}</strong>
                <div className="content-block-actions">
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => moveBlock(index, -1)} disabled={index === 0} aria-label="Yuqoriga surish">↑</button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => moveBlock(index, 1)} disabled={index === blocks.length - 1} aria-label="Pastga surish">↓</button>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => removeBlock(index)}>O‘chirish</button>
                </div>
              </div>

              {(block.type === 'heading' || block.type === 'paragraph') && (
                <textarea
                  className="form-textarea"
                  rows={block.type === 'heading' ? 2 : 4}
                  value={block.text || ''}
                  onChange={(event) => updateBlock(index, { text: event.target.value })}
                  placeholder={block.type === 'heading' ? 'Sarlavhani yozing' : 'Matnni yozing'}
                />
              )}

              {block.type === 'code' && (
                <>
                  <input className="form-input mb-1" value={block.label || ''} onChange={(event) => updateBlock(index, { label: event.target.value })} placeholder="Kod blokining nomi" />
                  <textarea className="form-textarea code-content-field" rows="7" value={block.code || ''} onChange={(event) => updateBlock(index, { code: event.target.value })} placeholder="JavaScript kodini yozing" />
                </>
              )}

              {block.type === 'highlight' && (
                <>
                  <div className="flex gap-1 mb-1" style={{ flexWrap: 'wrap' }}>
                    <input className="form-input" style={{ flex: 1, minWidth: '180px' }} value={block.title || ''} onChange={(event) => updateBlock(index, { title: event.target.value })} placeholder="Blok nomi, masalan: 🧠 Eslab qoling" />
                    <select className="form-select" style={{ flex: 1, minWidth: '150px' }} value={block.variant || 'info'} onChange={(event) => updateBlock(index, { variant: event.target.value })}>
                      <option value="info">Info</option>
                      <option value="remember">Eslab qoling</option>
                      <option value="practice">Amaliyot</option>
                    </select>
                  </div>
                  <textarea className="form-textarea" rows="4" value={block.text || ''} onChange={(event) => updateBlock(index, { text: event.target.value })} placeholder="Muhim tushuntirishni yozing" />
                </>
              )}

              {block.type === 'list' && (
                <textarea
                  className="form-textarea"
                  rows="5"
                  value={(block.items || []).join('\n')}
                  onChange={(event) => updateBlock(index, { items: event.target.value.split('\n').map((item) => item.trim()).filter(Boolean) })}
                  placeholder={'Har bir bandni yangi qatordan yozing\n1-band\n2-band'}
                />
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
