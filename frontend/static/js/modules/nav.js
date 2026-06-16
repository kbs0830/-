import { getElement, getAllElements } from './dom-utils.js';

const REDUCE_MOTION_QUERY = window.matchMedia
  ? window.matchMedia('(prefers-reduced-motion: reduce)')
  : null;
const shouldReduceMotion = () => Boolean(REDUCE_MOTION_QUERY && REDUCE_MOTION_QUERY.matches);

const BODY_OPEN_CLASS = 'nav-open';

// 頂部導覽列：平滑捲動 + 滾動高亮 + 手機漢堡選單
export function createNav({ sectionIds = [] } = {}) {
  const toggle = getElement('#navToggle');
  const links = getAllElements('.nav-link');

  const closeMobileMenu = () => {
    document.body.classList.remove(BODY_OPEN_CLASS);
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
    }
  };

  const toggleMobileMenu = () => {
    const willOpen = !document.body.classList.contains(BODY_OPEN_CLASS);
    document.body.classList.toggle(BODY_OPEN_CLASS, willOpen);
    if (toggle) {
      toggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    }
  };

  if (toggle) {
    toggle.addEventListener('click', toggleMobileMenu);
  }

  const scrollToId = (id) => {
    const target = getElement(`#${id}`);
    if (!target) {
      return;
    }
    const behavior = shouldReduceMotion() ? 'auto' : 'smooth';
    target.scrollIntoView({ behavior, block: 'start' });
  };

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href') || '';
      if (!href.startsWith('#')) {
        return; // 後台等外部連結照常跳轉
      }
      event.preventDefault();
      scrollToId(href.slice(1));
      window.history.replaceState(null, '', href);
      closeMobileMenu();
    });
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMobileMenu();
    }
  });

  setupScrollSpy(sectionIds, links);

  // 進站時若帶有 section hash，捲到該區塊
  const initialId = (window.location.hash || '').slice(1);
  if (initialId && sectionIds.includes(initialId)) {
    window.requestAnimationFrame(() => scrollToId(initialId));
  }

  return { closeMobileMenu };
}

// 依目前捲動位置，把對應的 nav-link 標為 active
function setupScrollSpy(sectionIds, links) {
  if (!('IntersectionObserver' in window) || !sectionIds.length || !links.length) {
    return;
  }

  const setActive = (id) => {
    links.forEach((link) => {
      const match = (link.getAttribute('href') || '').slice(1) === id;
      link.classList.toggle('active', match);
      if (match) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const visible = new Set();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visible.add(entry.target.id);
        } else {
          visible.delete(entry.target.id);
        }
      });

      // 取目前在視窗中、最靠近頂端的 section
      let topId = null;
      let topY = Infinity;
      visible.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) {
          return;
        }
        const y = el.getBoundingClientRect().top;
        if (y < topY) {
          topY = y;
          topId = id;
        }
      });

      if (topId) {
        setActive(topId);
      }
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );

  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      observer.observe(el);
    }
  });
}
