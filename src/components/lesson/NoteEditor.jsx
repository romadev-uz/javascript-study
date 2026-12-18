/* ================================================================
   JS Start — NoteEditor.jsx
   Har bir dars uchun shaxsiy qaydlar yozish qismi.
   ================================================================ */

import { useState, useEffect, useRef } from 'react';
import * as noteService from '../../services/noteService.js';
import { useAuth } from '../../hooks/useAuth.js';
import { useToast } from '../../hooks/useToast.js';
import './NoteEditor.css';

export default function NoteEditor({ lessonId }) {
  const { user } = useAuth();
  const showToast = useToast();
  const [note, setNote] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const saveTimeout = useRef(null);

  // Dars o'zgarganda yoki komponent yuklanganda note'ni olish
  useEffect(() => {
    if (user && lessonId) {
      const savedNote = noteService.getNote(user.id, lessonId);
      setNote(savedNote || '');
    }
  }, [user, lessonId]);

  // Debounced auto-save
  const handleChange = (e) => {
    const val = e.target.value;
    setNote(val);
    
    setIsSaving(true);
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    
    saveTimeout.current = setTimeout(() => {
      if (user && lessonId) {
        noteService.saveNote(user.id, lessonId, val);
        setIsSaving(false);
      }
    }, 1500); // 1.5 sek yozilmasa saqlaydi
  };

  const handleManualSave = () => {
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    if (user && lessonId) {
      noteService.saveNote(user.id, lessonId, note);
      setIsSaving(false);
      showToast('Qayd saqlandi', 'success');
    }
  };

  return (
    <div className="note-editor">
      <div className="note-header">
        <h4>📝 Shaxsiy qaydlar</h4>
        <span className="save-status">
          {isSaving ? 'Saqlanmoqda...' : 'Saqlangan'}
        </span>
      </div>
      <textarea
        className="form-textarea note-textarea"
        placeholder="Bu dars bo'yicha o'z qaydlaringizni yozib qo'ying..."
        value={note}
        onChange={handleChange}
      />
      <div className="note-footer">
        <button className="btn btn-outline btn-sm" onClick={handleManualSave}>Saqlash</button>
      </div>
    </div>
  );
}
