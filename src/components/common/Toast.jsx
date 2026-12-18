/* ================================================================
   JS Start — Toast.jsx
   Global toast notification komponenti.
   ================================================================ */

import { useCallback, useRef, useState } from 'react';
import { ToastContext } from './ToastContext.js';

export function ToastProvider({ children }) {
  const [toast, setToast] = useState({ message: '', type: 'default', show: false });
  const timerRef = useRef(null);

  const showToast = useCallback((message, type = 'default') => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast({ message, type, show: true });
    timerRef.current = window.setTimeout(() => setToast((current) => ({ ...current, show: false })), 3500);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div className={`toast${toast.type === 'error' ? ' toast-error' : ''}${toast.type === 'success' ? ' toast-success' : ''}${toast.show ? ' show' : ''}`} aria-live="assertive" aria-atomic="true">
        {toast.message}
      </div>
    </ToastContext.Provider>
  );
}
