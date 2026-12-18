/* ================================================================
   JS Start — FloatingSymbols.jsx
   Hero va dashboard sahifalarida flaoting JS symbols animatsiyasi.
   Mavjud saytdagi script.js'dan to'liq ko'chirildi.
   ================================================================ */

import { useEffect, useRef } from 'react';
import '../../styles/animations.css';

const JS_SYMBOLS = [
  'const', 'let', '{}', '()', '[]', ';', ':', '=>',
  '===', 'if', 'else', 'function', 'return', '//',
];

/**
 * @param {{ calm?: boolean }} props
 *   calm=true → dashboard (kamroq, sekinroq)
 *   calm=false → homepage (ko'proq, tezroq)
 */
export default function FloatingSymbols({ calm = false }) {
  const containerRef  = useRef(null);
  const intervalRef   = useRef(null);
  const reduceMotion  = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile      = window.innerWidth < 600;

  useEffect(() => {
    if (reduceMotion) return;
    const bg = containerRef.current;
    if (!bg) return;

    function spawnSymbol() {
      const span = document.createElement('span');
      span.className   = 'float-sym';
      span.textContent = JS_SYMBOLS[Math.floor(Math.random() * JS_SYMBOLS.length)];

      const size = calm
        ? 0.65 + Math.random() * 0.5
        : 0.75 + Math.random() * 0.85;

      span.style.fontSize = size + 'rem';
      span.style.left     = Math.random() * 100 + '%';
      span.style.bottom   = '-3rem';

      const dur = calm
        ? 20 + Math.random() * 14
        : 14 + Math.random() * 12;

      span.style.animationDuration = dur + 's';
      span.style.animationDelay   = (Math.random() * 2) + 's';

      bg.appendChild(span);
      span.addEventListener('animationend', () => span.remove(), { once: true });
    }

    // Boshlang'ich symbollar
    const initial  = isMobile ? (calm ? 3 : 5) : (calm ? 6 : 10);
    const interval = isMobile ? 4000 : 2500;

    for (let i = 0; i < initial; i++) {
      setTimeout(() => spawnSymbol(), i * 500);
    }
    intervalRef.current = setInterval(spawnSymbol, interval);

    return () => {
      clearInterval(intervalRef.current);
      // Qolgan elementlarni tozala
      if (bg) bg.innerHTML = '';
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calm]);

  return (
    <div
      ref={containerRef}
      className="hero-bg-symbols"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
      }}
    />
  );
}
