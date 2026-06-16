"use client";
import { useEffect, useRef } from "react";

const FLIP_DURATION = 360;
const FLIP_MID = 165;

function flipTile(tile: HTMLSpanElement, newChar: string) {
  if (tile.textContent === newChar) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) { tile.textContent = newChar; return; }
  tile.classList.add("sc-flipping");
  setTimeout(() => { tile.textContent = newChar; }, FLIP_MID);
  setTimeout(() => { tile.classList.remove("sc-flipping"); }, FLIP_DURATION + 20);
}

function updateSegment(container: HTMLElement, id: string, value: string) {
  const tiles = container.querySelectorAll<HTMLSpanElement>(`#${id} .sc-tile`);
  [...value].forEach((char, i) => { if (tiles[i]) flipTile(tiles[i], char); });
}

export default function StationClock() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.innerHTML = `
      <div class="sc-board" aria-hidden="true">
        <div class="sc-header">
          <span class="sc-label-en">TAIPEI TIME</span>
          <span class="sc-label-tc">臺北時刻</span>
        </div>
        <div class="sc-digits">
          <div class="sc-segment" id="scHH"><span class="sc-tile">0</span><span class="sc-tile">0</span></div>
          <span class="sc-colon">:</span>
          <div class="sc-segment" id="scMM"><span class="sc-tile">0</span><span class="sc-tile">0</span></div>
          <span class="sc-colon">:</span>
          <div class="sc-segment" id="scSS"><span class="sc-tile">0</span><span class="sc-tile">0</span></div>
        </div>
      </div>`;

    let prev = { hh: "", mm: "", ss: "" };
    const tick = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      const ss = String(now.getSeconds()).padStart(2, "0");
      if (hh !== prev.hh) { updateSegment(el, "scHH", hh); prev.hh = hh; }
      if (mm !== prev.mm) { updateSegment(el, "scMM", mm); prev.mm = mm; }
      if (ss !== prev.ss) { updateSegment(el, "scSS", ss); prev.ss = ss; }
      el.setAttribute("aria-label", `目前時間 ${hh} 時 ${mm} 分 ${ss} 秒`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return <div ref={ref} aria-live="polite" aria-label="目前時間" />;
}
