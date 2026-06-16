import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "活動展廊 | 团‧鐵道",
  description: "団‧鐵道活動記錄與展廊。",
};

export default function ActivitiesPage() {
  return (
    <div className="home-rebuild">
      <header id="siteHeader" className="site-header">
        <Link className="header-brand" href="/">
          <Image src="/logo.jpg" alt="团‧鐵道 LOGO" width={40} height={40} className="header-logo" />
          <span className="header-brand-text">
            <span className="header-brand-name">团‧鐵道</span>
            <span className="header-brand-sub">Tuan Rail &amp; Transit</span>
          </span>
        </Link>
        <nav className="primary-nav" aria-label="主導覽">
          <Link href="/" className="nav-link">首頁</Link>
          <Link href="/partners" className="nav-link">合作夥伴</Link>
        </nav>
      </header>
      <div className="content-wrap">
        <main id="mainContent" className="layout" tabIndex={-1}>
          <section className="card" data-platform="1">
            <div className="card-chapter">
              <span className="cc-platform">PLT · 01</span>
              <span className="cc-code">TRA · ACT</span>
            </div>
            <h2>活動展廊</h2>
            <p>活動資訊即將公告，敬請持續關注我們的社群頁面以獲取最新消息。</p>
            <div className="support-links" style={{ marginTop: "2rem" }}>
              <Link href="/" className="hero-btn">← 返回首頁</Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
