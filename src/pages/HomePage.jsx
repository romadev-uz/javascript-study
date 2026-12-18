/* ================================================================
   JS Start — HomePage.jsx
   Asosiy landing page (mavjud sayt dizayni to'liq saqlanadi).
   ================================================================ */

import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FloatingSymbols from '../components/common/FloatingSymbols.jsx';
import Modal from '../components/common/Modal.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { ROUTES } from '../utils/constants.js';
import './HomePage.css';

export default function HomePage() {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const pageRef = useRef(null);
  const [modalData, setModalData] = useState(null);
  
  // Interactive greeting state
  const [name, setName] = useState('');
  const [greetMsg, setGreetMsg] = useState('');
  const [greetError, setGreetError] = useState(false);

  // Code demo effect
  const handleRestartCode = () => {
    // Typing effect can be implemented here if needed, 
    // or just rely on a simple static view for React version.
    // For simplicity, we just show the code.
  };

  const handleGreet = () => {
    if (name.trim()) {
      setGreetMsg(`Salom, ${name.trim()}! JavaScript bilan tanishuvni boshlaymiz.`);
      setGreetError(false);
    } else {
      setGreetMsg('Avval ismingizni yozing.');
      setGreetError(true);
    }
  };

  const topicData = [
    {
      title: "O'zgaruvchilar",
      text: "O'zgaruvchilar ma'lumotni saqlash uchun ishlatiladi. let va const — eng ko'p ishlatiladigan usullar.",
      code: 'let ism = "Ali";'
    },
    {
      title: "Ma'lumot turlari",
      text: "JavaScript da bir nechta ma'lumot turi mavjud: string, number, boolean, array, object.",
      code: '"matn", 24, true'
    },
    {
      title: "Shart operatorlari",
      text: "if/else orqali dastur turli holatlarda turlicha ishlaydi.",
      code: 'if (shart) { ... }'
    },
    {
      title: "Funksiyalar",
      text: "Funksiya — qayta-qayta ishlatiladigan kod bo'lagi. Uni bir marta yozib, kerak bo'lgan joyda chaqirasiz.",
      code: 'function salom() { return "Salom!"; }'
    },
    {
      title: "Massivlar",
      text: "Massiv — bir nechta qiymatni tartib bilan saqlaydigan ro'yxat. Indeks 0 dan boshlanadi.",
      code: '["HTML", "CSS", "JS"]'
    },
    {
      title: "DOM",
      text: "DOM orqali siz istalgan HTML elementini topib, uning holatini o'zgartira olasiz.",
      code: 'document.querySelector("#btn");'
    }
  ];

  const handleCtaClick = () => {
    if (isLoggedIn) navigate(ROUTES.DASHBOARD);
    else navigate(ROUTES.REGISTER);
  };

  // `.reveal` elementlari avval CSS orqali yashiriladi. Ushbu observer
  // ular ekranga kirganda `is-visible` klassini qo'shib ko'rsatadi.
  // Observer bo'lmagan eski brauzerlarda barcha bloklar darhol ko'rinadi.
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return undefined;

    const elements = [...page.querySelectorAll('.reveal')];
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main ref={pageRef}>
      {/* ===================== HERO ===================== */}
      <section id="hero" className="hero-section">
        <FloatingSymbols calm={false} />

        <div className="hero-inner">
          <div className="hero-text">
            <p className="hero-eyebrow anim-fade-up anim-delay-1">JavaScript 0 dan boshlanadi</p>
            <h1 className="hero-title anim-fade-up anim-delay-2">
              JavaScript —<br />saytni<br /><span className="accent">jonlantiradigan</span> til
            </h1>
            <p className="hero-desc anim-fade-up anim-delay-3">
              Siz HTML bilan saytning tuzilishini, CSS bilan uning ko'rinishini yaratasiz.
              JavaScript esa saytga harakat, tugmalar va haqiqiy interaktivlik beradi.
            </p>
            <div className="hero-btns anim-fade-up anim-delay-4">
              <a href="#why-js" className="btn btn-primary">JavaScript nima?</a>
              <a href="#code-demo" className="btn btn-outline">Birinchi kodni ko'rish</a>
            </div>
          </div>

          <div className="terminal terminal-hero anim-fade-up anim-delay-3" aria-label="JavaScript kodi namunasi">
            <div className="terminal-bar">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
              <span className="terminal-title">script.js</span>
            </div>
            <pre className="terminal-body"><code>
<span className="c-kw">const</span> boshlanish <span className="c-op">=</span> <span className="c-str">"JavaScript"</span>;<br/>
<span className="c-fn">console</span>.<span className="c-fn">log</span>(<span className="c-str">"Assalomu alaykum!"</span>);<br/><br/>
<span className="c-comment">// Natija:</span><br/>
<span className="c-comment">// Assalomu alaykum!</span>
            </code></pre>
          </div>
        </div>
      </section>

      {/* ===================== WHY JS ===================== */}
      <section id="why-js" className="section">
        <div className="section-inner">
          <h2 className="section-title reveal">JavaScript nima uchun kerak?</h2>
          <div className="cards-row">
            <article className="card reveal">
              <div className="card-icon">⚡</div>
              <h3>Interaktivlik</h3>
              <p>Tugmalar, menyular, sliderlar va foydalanuvchi harakatlariga javob beradigan elementlar JavaScript bilan ishlaydi.</p>
            </article>
            <article className="card reveal">
              <div className="card-icon">🧠</div>
              <h3>Mantiq</h3>
              <p>Sayt qachon nima qilishi kerakligini JavaScript orqali belgilash mumkin.</p>
            </article>
            <article className="card reveal">
              <div className="card-icon">🚀</div>
              <h3>Haqiqiy loyihalar</h3>
              <p>Kalkulyator, to-do list, testlar, ob-havo ilovasi va boshqa ko'plab loyihalar JavaScript bilan yaratiladi.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ===================== TOPICS ===================== */}
      <section id="topics" className="section section-dark">
        <div className="section-inner">
          <h2 className="section-title reveal">Boshlanish uchun mavzular</h2>
          <div className="topics-grid">
            {topicData.map((topic, i) => (
              <article 
                key={i} 
                className="card topic-card reveal"
                onClick={() => setModalData(topic)}
              >
                <h3>{topic.title}</h3>
                <pre className="snippet"><code>{topic.code}</code></pre>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== CODE DEMO ===================== */}
      <section id="code-demo" className="section">
        <div className="section-inner">
          <h2 className="section-title reveal">Sizning birinchi JavaScript kodingiz</h2>
          <div className="demo-wrapper">
            
            <div className="demo-code reveal">
              <div className="terminal-bar">
                <span className="dot red"></span><span className="dot yellow"></span><span className="dot green"></span>
                <span className="terminal-title">script.js</span>
              </div>
              <pre className="demo-pre">
<span className="c-kw">const</span> ism <span className="c-op">=</span> <span className="c-str">"Rahmatillo"</span>;<br/><br/>
<span className="c-kw">function</span> <span className="c-fn">salomBer</span>() {'{\n'}
  <span className="c-kw">return</span> <span className="c-str">{'`Salom, ${ism}!`'}</span>;
{'}\n\n'}
<span className="c-fn">console</span>.<span className="c-fn">log</span>(<span className="c-fn">salomBer</span>());
              </pre>
            </div>

            <div className="demo-result reveal">
              <p className="result-label">▶ Natija:</p>
              <pre className="result-pre">Salom, Rahmatillo!</pre>
              <button className="btn btn-outline mt-2" onClick={handleRestartCode}>↻ Kod qayta boshlansin</button>
              
              <div className="explanation mt-2">
                <p><code>const</code> — qiymati o'zgarmaydigan o'zgaruvchi</p>
                <p><code>function</code> — qayta ishlatish mumkin bo'lgan kod bo'lagi</p>
                <p><code>console.log()</code> — natijani konsolda ko'rsatadi</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===================== INTERACTIVE ===================== */}
      <section id="interactive" className="section section-dark">
        <div className="section-inner section-narrow">
          <h2 className="section-title reveal">JavaScript ishlayotganini sinab ko'ring</h2>
          <p className="section-desc reveal">Ismingizni yozing va JavaScript siz bilan salomlashadi.</p>
          <div className="greet-form reveal">
            <input 
              type="text" 
              className="greet-input" 
              placeholder="Ismingizni yozing" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGreet()}
            />
            <button className="btn btn-primary" onClick={handleGreet}>Salom ber</button>
          </div>
          <p className={`greet-output reveal ${greetError ? 'text-error' : 'text-accent'}`} aria-live="polite">
            {greetMsg}
          </p>
        </div>
      </section>

      {/* ===================== FINAL CTA ===================== */}
      <section id="final-cta" className="section final-section">
        <div className="section-inner section-narrow text-center">
          <h2 className="cta-title reveal">JavaScript'ni o'rganishning<br/>eng yaxshi usuli — kod yozish.</h2>
          <p className="cta-sub reveal">Bugun birinchi kichik loyihangizni boshlang.</p>
          <button className="btn btn-primary btn-lg reveal" onClick={handleCtaClick}>
            {isLoggedIn ? 'Darslarga qaytish' : 'Boshlash'}
          </button>
        </div>
      </section>

      {/* Topic Modal */}
      <Modal isOpen={!!modalData} onClose={() => setModalData(null)} title={modalData?.title}>
        <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>{modalData?.text}</p>
      </Modal>

    </main>
  );
}
