/* ================================================================
   JS Start — PracticeCard.jsx
   ================================================================ */

import { useState } from 'react';
import CodeEditor from '../lesson/CodeEditor.jsx';
import { useProgress } from '../../hooks/useProgress.js';
import { useAuth } from '../../hooks/useAuth.js';
import * as taskService from '../../services/taskService.js';
import './PracticeCard.css';

function normalise(value) {
  return String(value).toLocaleLowerCase('uz-UZ').replace(/\s+/g, ' ').trim();
}

function validateTaskResult(task, result) {
  if (result.hasError) {
    return { passed: false, message: 'Kodingizda xato bor. Konsoldagi xatoni tuzatib, qayta urinib ko‘ring.' };
  }

  if (!result.logs.length) {
    return { passed: false, message: 'Konsolga hech qanday natija chiqmadi. Funksiyani console.log() bilan tekshirib ko‘ring.' };
  }

  if (result.hasUndefinedOutput) {
    return { passed: false, message: 'Kod `undefined` qaytardi. Funksiya kerakli qiymatni `return` qilayotganini tekshiring.' };
  }

  // Manual tekshiruvli vazifalar avtomatik yakunlanmaydi: ular backenddagi
  // kelajakdagi mentor/admin review oqimi uchun saqlab qo'yiladi.
  if (task.checkType === 'manual') {
    return { passed: false, message: 'Bu vazifa avtomatik tekshiruvga ega emas. Keyinroq u mentor yoki admin tekshiruvi bilan baholanadi.' };
  }

  if (task.checkType === 'contains') {
    const expectedTokens = task.checkRules?.mustContain || [];
    const actualOutput = normalise(result.logs.join('\n'));
    const isValid = expectedTokens.every((token) => actualOutput.includes(normalise(token)));

    return isValid
      ? { passed: true, message: '' }
      : { passed: false, message: 'Natija kutilgan javobga mos kelmadi. Hintdan foydalanib, qayta urinib ko‘ring.' };
  }

  return { passed: false, message: 'Bu vazifa uchun tekshirish qoidasi topilmadi.' };
}

export default function PracticeCard({ task, isCompleted = false }) {
  const { user } = useAuth();
  const { completeTask } = useProgress();
  const [showHint, setShowHint] = useState(false);
  const [status, setStatus] = useState(isCompleted ? 'success' : 'idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleRunCode = (result) => {
    const validation = validateTaskResult(task, result);

    taskService.saveResult({
      userId: user.id,
      taskId: task.id,
      lessonId: task.lessonId || null,
      code: result.code,
      output: result.logs,
      errors: result.errors,
      completed: validation.passed,
    });

    if (validation.passed) {
      setStatus('success');
      setErrorMsg('');
      completeTask(task.id);
      return;
    }

    setStatus('error');
    setErrorMsg(validation.message);
  };

  return (
    <article className={`practice-card ${status === 'success' ? 'completed' : ''}`}>
      <div className="practice-header">
        <h3 className="practice-title">{task.title}</h3>
        <span className={`badge-pill ${task.difficulty.toLowerCase()}`}>{task.difficulty}</span>
      </div>

      <p className="practice-desc">{task.description}</p>

      {task.hint && (
        <div className="practice-hint-wrap">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowHint((open) => !open)}>
            {showHint ? 'Yordamni yashirish' : '💡 Yordam ko‘rsatish'}
          </button>
          {showHint && <div className="practice-hint mt-1">{task.hint}</div>}
        </div>
      )}

      <div className="practice-editor-wrap mt-2">
        <CodeEditor initialCode={task.starterCode} onRun={handleRunCode} userId={user.id} storageId={`task_${task.id}`} />
      </div>

      {status === 'error' && <div className="practice-msg text-error">❌ {errorMsg}</div>}
      {status === 'success' && <div className="practice-msg text-success">✅ Barakalla! Vazifa tugallandi.</div>}
    </article>
  );
}
