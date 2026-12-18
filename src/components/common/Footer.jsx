/* ================================================================
   JS Start — Footer.jsx
   ================================================================ */

import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-left">
          <span className="logo">JS<span className="logo-accent">Start</span></span>
        </div>
        <div className="footer-right">JavaScript'ni bir qadamdan boshlang.</div>
      </div>
      <div className="footer-line" aria-hidden="true"></div>
      <p className="footer-copy">© 2026 JS Start. Barcha huquqlar himoyalangan.</p>
      <p className="footer-credit">Made by <span>RomaDev</span></p>
    </footer>
  );
}
