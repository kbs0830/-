const REDUCE_MOTION_QUERY = window.matchMedia
  ? window.matchMedia('(prefers-reduced-motion: reduce)')
  : null;
const shouldReduceMotion = () => Boolean(REDUCE_MOTION_QUERY && REDUCE_MOTION_QUERY.matches);

const REVEAL_SELECTORS = [
  '.mission-quote',
  '.station-board',
  '.mission-pillars',
  '.pillar-item',
  '.announcement-section',
  '.keyword-item',
  '.principle-item',
  '.qa-item',
  '.member-card',
  '.timeline-item',
  '.org-group-item',
].join(',');

// 捲動進度條：頁首細線顯示頁面閱讀進度
export function bindScrollProgress() {
  const rail = document.getElementById('scrollProgress');
  if (!rail) return;

  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    rail.style.setProperty('--progress', `${Math.min(progress, 100).toFixed(2)}%`);
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// 統計數字滾動進場時跑 count-up 動畫
export function bindStatCountUp() {
  if (shouldReduceMotion() || !('IntersectionObserver' in window)) return;

  const stats = document.querySelectorAll('.ms-value[data-count]');
  if (!stats.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const duration = target > 100 ? 1400 : 800;
        const start = performance.now();

        const tick = (now) => {
          const elapsed = now - start;
          const t = Math.min(elapsed / duration, 1);
          // Ease out quart
          const eased = 1 - Math.pow(1 - t, 4);
          const current = Math.round(eased * target);
          el.textContent = current.toLocaleString('zh-TW') + suffix;
          if (t < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );

  stats.forEach((el) => observer.observe(el));
}

// 卡片暖色聚光燈：讓背景的 radial-gradient 跟著滑鼠跑
export function bindCardSpotlight() {
  if (shouldReduceMotion()) {
    return;
  }

  const cards = document.querySelectorAll('.home-rebuild .card');
  cards.forEach((card) => {
    let ticking = false;
    let nextX = 50;
    let nextY = -30;

    const apply = () => {
      card.style.setProperty('--spot-x', `${nextX}%`);
      card.style.setProperty('--spot-y', `${nextY}%`);
      ticking = false;
    };

    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      nextX = ((event.clientX - rect.left) / rect.width) * 100;
      nextY = ((event.clientY - rect.top) / rect.height) * 100;
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(apply);
      }
    });

    card.addEventListener('pointerleave', () => {
      // 把聚光燈移回卡片上緣外，柔和淡出
      card.style.setProperty('--spot-x', '50%');
      card.style.setProperty('--spot-y', '-30%');
    });
  });
}

// 滾動進場：元素進入視窗才淡入上移，內容感覺是邊看邊長出來的
export function revealOnScroll() {
  if (shouldReduceMotion() || !('IntersectionObserver' in window)) {
    return;
  }

  const targets = document.querySelectorAll(REVEAL_SELECTORS);
  if (!targets.length) {
    return;
  }

  // 只有 JS 跑起來才開始隱藏，沒 JS 不會留白
  document.body.classList.add('reveal-ready');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );

  let groupIndex = 0;
  let lastParent = null;
  targets.forEach((el) => {
    // 同一群組（同一個父層）的元素錯開時間，做出依序滑入感
    if (el.parentElement !== lastParent) {
      lastParent = el.parentElement;
      groupIndex = 0;
    }
    el.classList.add('reveal');
    el.style.setProperty('--reveal-delay', `${Math.min(groupIndex, 6) * 70}ms`);
    groupIndex += 1;
    observer.observe(el);
  });
}
