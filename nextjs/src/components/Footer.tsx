"use client";
import { useEffect, useState } from "react";

export default function Footer() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("zh-TW", { hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo-text">団・鐵・道</span>
          <span className="footer-tagline">Tuan Rail &amp; Transit Society</span>
        </div>
        <div className="footer-info">
          <p className="live-clock" aria-live="polite">{time}</p>
          <p>合作及服務信箱: <a href="mailto:a380.500er@gmail.com">a380.500er@gmail.com</a></p>
          <p className="copyright-note">© 2026 網頁工程師 kbs0830. 保留所有權利。</p>
        </div>
      </div>
    </footer>
  );
}
