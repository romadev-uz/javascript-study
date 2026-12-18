/* ================================================================
   JS Start — Modal.jsx
   Qayta foydalaniladigan modal oyna komponenti.
   ================================================================ */

import { useEffect, useCallback } from 'react';
import './Modal.css';

/**
 * @param {{
 *   isOpen: boolean,
 *   onClose: () => void,
 *   title?: string,
 *   children: React.ReactNode,
 *   maxWidth?: string,
 *   className?: string
 * }} props
 */
export default function Modal({ isOpen, onClose, title, children, maxWidth = '480px', className = '' }) {
  // ESC tugmasi bilan yopish
  const handleKey = useCallback((e) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKey]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      aria-modal="true"
      role="dialog"
      aria-label={title}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{ opacity: 1, visibility: 'visible' }}
    >
      <div
        className={`modal-box ${className}`}
        style={{ maxWidth, transform: 'translateY(0)' }}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Yopish"
          type="button"
        >
          &times;
        </button>
        {title && <h3 className="modal-title">{title}</h3>}
        {children}
      </div>
    </div>
  );
}
