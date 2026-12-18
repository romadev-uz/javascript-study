/* ================================================================
   JS Start — CodeEditor.jsx
   Foydalanuvchi JS kodini yozishi va yurgizishi uchun.
   Iframe sandbox orqali browser ichida izolyatsiyalangan ishga tushadi.
   ================================================================ */

import { useEffect, useRef, useState } from 'react';
import * as codeService from '../../services/codeService.js';
import './CodeEditor.css';

/**
 * `onRun` faqat sandbox kodi tugagandan keyin chaqiriladi.
 * Natija shakli:
 * {
 *   code: string,
 *   logs: string[],
 *   errors: string[],
 *   hasError: boolean,
 *   hasUndefinedOutput: boolean
 * }
 */
export default function CodeEditor({ initialCode = '', onRun, userId, storageId }) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const iframeRef = useRef(null);
  const onRunRef = useRef(onRun);
  const runRef = useRef({ id: null, code: '', logs: [], errors: [], completed: false });

  useEffect(() => {
    onRunRef.current = onRun;
  }, [onRun]);

  useEffect(() => {
    const saved = userId && storageId ? codeService.getSavedCode(userId, storageId) : null;
    setCode(saved?.code ?? initialCode ?? '');
    setOutput([]);
    setIsRunning(false);
  }, [initialCode, storageId, userId]);

  const persistCode = (value) => {
    if (userId && storageId) codeService.saveCode(userId, storageId, value);
  };

  const finishRun = () => {
    const run = runRef.current;
    if (!run.id || run.completed) return;

    run.completed = true;
    setIsRunning(false);

    const logs = run.logs.map((line) => line.text);
    const errors = run.errors.map((line) => line.text);
    const hasUndefinedOutput = logs.some((line) => /\bundefined\b/i.test(String(line)));

    onRunRef.current?.({
      code: run.code,
      logs,
      errors,
      hasError: errors.length > 0,
      hasUndefinedOutput,
    });
  };

  const handleRun = () => {
    persistCode(code);
    setOutput([]);
    setIsRunning(true);

    const iframe = iframeRef.current;
    if (!iframe) {
      setIsRunning(false);
      return;
    }

    const runId = `${Date.now()}_${Math.random().toString(36).slice(2)}`;
    runRef.current = { id: runId, code, logs: [], errors: [], completed: false };

    // User kiritgan </script> iframe markup'ini buzmasligi uchun uni xavfsizlashtiramiz.
    const safeCode = String(code).replace(/<\/script/gi, '<\\/script');
    const serializedCode = JSON.stringify(safeCode);
    const serializedRunId = JSON.stringify(runId);

    // Foydalanuvchi kodi sandbox ichida alohida <script> sifatida qo'shiladi.
    // Shu yondashuv `eval()` ishlatmasdan console, runtime error va syntax errorlarni ushlashga yordam beradi.
    const html = `<!doctype html><html><head><meta charset="utf-8"></head><body><script>
      const runId = ${serializedRunId};
      const send = (payload) => window.parent.postMessage({ ...payload, runId }, '*');
      const serialise = (value) => {
        if (typeof value === 'undefined') return 'undefined';
        if (value === null) return 'null';
        try { return typeof value === 'object' ? JSON.stringify(value) : String(value); }
        catch { return String(value); }
      };
      const forwardConsole = (type) => (...args) => send({
        type: 'jsstart-console',
        level: type,
        log: args.map(serialise),
      });
      console.log = forwardConsole('log');
      console.info = forwardConsole('info');
      console.warn = forwardConsole('warn');
      console.error = forwardConsole('error');
      window.onerror = (message, source, line, column, error) => {
        send({ type: 'jsstart-error', error: String(error?.message || message) });
        return true;
      };
      window.onunhandledrejection = (event) => {
        send({ type: 'jsstart-error', error: String(event.reason?.message || event.reason) });
      };

      const userScript = document.createElement('script');
      userScript.textContent = ${serializedCode};
      document.body.appendChild(userScript);

      // Boshlang'ich amaliy vazifalar sinxron. Shuning uchun kodning
      // konsol xabarlari yuborilgach yakun xabari jo'natiladi.
      window.setTimeout(() => send({ type: 'jsstart-complete' }), 0);
    </script></body></html>`;

    iframe.srcdoc = html;
  };

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.source !== iframeRef.current?.contentWindow || !event.data) return;

      const run = runRef.current;
      if (!run.id || event.data.runId !== run.id) return;

      if (event.data.type === 'jsstart-console') {
        const line = { type: 'log', text: (event.data.log || []).join(' ') };
        run.logs.push(line);
        setOutput((previous) => [...previous, line]);
      }

      if (event.data.type === 'jsstart-error') {
        const line = { type: 'error', text: event.data.error || 'Noma’lum xato yuz berdi.' };
        run.errors.push(line);
        setOutput((previous) => [...previous, line]);
      }

      if (event.data.type === 'jsstart-complete') {
        finishRun();
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleReset = () => {
    setCode(initialCode || '');
    persistCode(initialCode || '');
    setOutput([]);
    setIsRunning(false);
  };

  return (
    <div className="code-editor-container">
      <div className="code-editor-header">
        <div className="terminal-bar" style={{ padding: 0, borderBottom: 'none' }}>
          <span className="dot red"></span>
          <span className="dot yellow"></span>
          <span className="dot green"></span>
          <span className="terminal-title">script.js</span>
        </div>
        <div className="code-editor-actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={handleReset} disabled={isRunning}>Qayta tiklash</button>
          <button type="button" className="btn btn-primary btn-sm" onClick={handleRun} disabled={isRunning}>
            {isRunning ? 'Tekshirilmoqda...' : '▶ Ishga tushirish'}
          </button>
        </div>
      </div>

      <div className="code-editor-body">
        <textarea
          className="code-textarea"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          onBlur={() => persistCode(code)}
          spellCheck="false"
          aria-label="JavaScript code editor"
        />

        <div className="code-output-panel">
          <div className="output-label">Konsol natijasi:</div>
          <div className="output-content" aria-live="polite">
            {output.length === 0 && <span className="output-empty">{isRunning ? 'Kod ishga tushirilmoqda...' : 'Hali ishga tushirilmadi'}</span>}
            {output.map((line, index) => (
              <div key={`${line.text}-${index}`} className={`output-line ${line.type === 'error' ? 'text-error' : ''}`}>
                {line.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      <iframe ref={iframeRef} title="JavaScript sandbox" sandbox="allow-scripts" style={{ display: 'none' }} />
    </div>
  );
}
