import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "合作夥伴 | 团‧鐵道",
  description: "団‧鐵道合作夥伴介紹。",
};

export default function PartnersPage() {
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
          <Link href="/activities" className="nav-link">活動展廊</Link>
        </nav>
      </header>
      <div className="content-wrap">
        <main id="mainContent" className="layout" tabIndex={-1}>
          <section className="card" data-platform="1">
            <div className="card-chapter">
              <span className="cc-platform">PLT · 01</span>
              <span className="cc-code">TRA · PTN</span>
            </div>
            <h2>合作夥伴</h2>
            <p>合作夥伴資訊即將公告，敬請持續關注。</p>
            <div className="support-links" style={{ marginTop: "2rem" }}>
              <Link href="/" className="hero-btn">← 返回首頁</Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
