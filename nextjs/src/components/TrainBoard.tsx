"use client";
import { useEffect, useRef } from "react";

const VIA_OPTIONS = ["南迴", "北迴", "山線", "海線"];
const TRAIN_TYPES = ["區間", "自強"];
const FALLBACK_STATIONS = ["臺北", "臺中", "高雄", "花蓮", "屏東"];

interface Station { stationName?: string; name?: string }

function formatTime(date: Date) {
  return date.toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit", hour12: false });
}

function buildRow(destination: string, offsetMin: number) {
  return {
    destination,
    trainNo: String(Math.floor(100 + Math.random() * 900)),
    via: VIA_OPTIONS[Math.floor(Math.random() * VIA_OPTIONS.length)],
    type: TRAIN_TYPES[Math.floor(Math.random() * TRAIN_TYPES.length)],
    time: formatTime(new Date(Date.now() + offsetMin * 60000)),
  };
}

function buildRows(stations: Station[], count: number) {
  const names = [...new Set(stations.map((s) => s.stationName ?? s.name ?? "").filter(Boolean))];
  const pool = names.length ? names : FALLBACK_STATIONS;
  const picks: string[] = [];
  while (picks.length < count && picks.length < pool.length) {
    const c = pool[Math.floor(Math.random() * pool.length)];
    if (!picks.includes(c)) picks.push(c);
  }
  while (picks.length < count) picks.push(pool[Math.floor(Math.random() * pool.length)]);
  return picks.map((dest, i) => buildRow(dest, 10 + i * 12));
}

export default function TrainBoard({ stations }: { stations: Station[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const stationsRef = useRef(stations);
  stationsRef.current = stations;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const isMobile = () => window.matchMedia("(max-width: 768px)").matches;
    const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const render = (animate: boolean) => {
      const rows = buildRows(stationsRef.current, isMobile() ? 1 : 2);
      el.innerHTML = rows.map((row, i) => `
        <div class="flip-row" data-row="${i + 1}">
          <span class="flip-pair" data-key="destination"><span class="flip-label">開往</span><span class="flip-value">${row.destination}</span></span>
          <span class="flip-pair" data-key="trainNo"><span class="flip-label">車次</span><span class="flip-value">${row.trainNo}</span></span>
          <span class="flip-pair" data-key="via"><span class="flip-label">經由</span><span class="flip-value">${row.via}</span></span>
          <span class="flip-pair" data-key="type"><span class="flip-label">車種</span><span class="flip-value">${row.type}</span></span>
          <span class="flip-pair" data-key="time"><span class="flip-label">開車時刻</span><span class="flip-value">${row.time}</span></span>
        </div>`).join("");
      if (animate && !reduced()) {
        requestAnimationFrame(() => {
          el.querySelectorAll<HTMLElement>(".flip-row").forEach((r) => r.classList.add("is-flipping"));
          setTimeout(() => el.querySelectorAll<HTMLElement>(".flip-row").forEach((r) => r.classList.remove("is-flipping")), 650);
        });
      }
    };

    render(false);
    const id = setInterval(() => render(true), 3000);
    const mq = window.matchMedia("(max-width: 768px)");
    const onBreak = () => render(false);
    mq.addEventListener("change", onBreak);
    return () => { clearInterval(id); mq.removeEventListener("change", onBreak); };
  }, []);

  return <div ref={ref} className="flip-board-rows" aria-live="polite" />;
}
