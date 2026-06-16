"use client";
import { useEffect, useState } from "react";

const TINY_TIPS = [
  "台灣鐵路管理局成立於 1948 年。",
  "台灣高鐵全長 345 公里，連接台北與左營。",
  "台北捷運日均運量約 200 萬人次。",
  "台鐵縱貫線為台灣最重要的南北鐵路幹線。",
  "花東線鐵路全長 172.7 公里，穿越中央山脈。",
];

export default function ScrollEffects() {
  const [tip, setTip] = useState("");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    setTip(TINY_TIPS[Math.floor(Math.random() * TINY_TIPS.length)]);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const prog = document.getElementById("scrollProgress");
      if (prog) {
        const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        prog.style.setProperty("--progress", `${pct}%`);
      }
      setShowTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      document.querySelectorAll<HTMLElement>(".home-rebuild .card").forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    document.body.classList.add("reveal-ready");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("is-visible"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const statEls = document.querySelectorAll<HTMLElement>("[data-count]");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const target = parseInt(el.dataset.count ?? "0", 10);
        const suffix = el.dataset.suffix ?? "";
        let start = 0;
        const step = Math.ceil(target / 40);
        const id = setInterval(() => {
          start = Math.min(start + step, target);
          el.textContent = String(start) + suffix;
          if (start >= target) clearInterval(id);
        }, 30);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });
    statEls.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <div id="scrollProgress" className="scroll-progress-rail" aria-hidden="true"
        style={{ "--progress": "0%" } as React.CSSProperties} />
      <div id="tinyTip" style={{ display: "none" }}>{tip}</div>
      {showTop && (
        <button id="backToTop" className="back-to-top" type="button"
          aria-label="返回頂部" onClick={scrollTop}>↑ 頂部</button>
      )}
    </>
  );
}
