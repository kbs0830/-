"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { href: "#introSection", label: "首頁" },
  { href: "#orgSection", label: "組織" },
  { href: "#historySection", label: "沿革" },
  { href: "#meaningSection", label: "理念" },
  { href: "#qaSection", label: "Q&A" },
  { href: "#supportSection", label: "支持" },
  { href: "#membersSection", label: "成員" },
  { href: "#eventsSection", label: "活動" },
];

const SECTION_IDS = ["introSection","orgSection","historySection","meaningSection","qaSection","supportSection","membersSection","eventsSection"];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("introSection");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const map = new Map<string, boolean>();

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          map.set(id, entry.isIntersecting);
          const visible = SECTION_IDS.find((sid) => map.get(sid));
          if (visible) setActiveId(visible);
        },
        { threshold: 0.25 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  useEffect(() => {
    document.body.classList.toggle("nav-open", menuOpen);
  }, [menuOpen]);

  return (
    <header id="siteHeader" className="site-header" ref={headerRef}>
      <a className="header-brand" href="#introSection" aria-label="团‧鐵道 首頁"
        onClick={(e) => handleNavClick(e, "#introSection")}>
        <Image src="/logo.jpg" alt="团‧鐵道 LOGO" width={40} height={40} className="header-logo" priority />
        <span className="header-brand-text">
          <span className="header-brand-name">团‧鐵道</span>
          <span className="header-brand-sub">Tuan Rail &amp; Transit</span>
        </span>
      </a>
      <button id="navToggle" className="nav-toggle" type="button"
        aria-label="切換選單" aria-expanded={menuOpen} aria-controls="primaryNav"
        onClick={() => setMenuOpen((v) => !v)}>
        <span className="nav-toggle-bar" aria-hidden="true" />
      </button>
      <nav id="primaryNav" className="primary-nav" aria-label="主導覽">
        {NAV_LINKS.map(({ href, label }) => (
          <a key={href} href={href}
            className={`nav-link${activeId === href.slice(1) ? " active" : ""}`}
            onClick={(e) => handleNavClick(e, href)}>
            {label}
          </a>
        ))}
        <Link href="/admin" className="nav-link nav-admin">後台</Link>
      </nav>
    </header>
  );
}
