declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initNav() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const links = document.getElementById('nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }),
  );
}

function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  );
  items.forEach((el) => io.observe(el));
}

function animateCount(el: HTMLElement) {
  const target = Number(el.dataset.target ?? 0);
  const suffix = el.dataset.suffix ?? '';
  const duration = 1300;
  let start: number | null = null;
  const step = (ts: number) => {
    start ??= ts;
    const p = Math.min((ts - start) / duration, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initCounters() {
  const counters = document.querySelectorAll<HTMLElement>('[data-count]');
  if (reducedMotion || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      animateCount(e.target as HTMLElement);
      io.unobserve(e.target);
    }
  });
  counters.forEach((el) => io.observe(el));
}

function initTypewriter() {
  const el = document.querySelector<HTMLElement>('[data-roles]');
  if (!el || reducedMotion) return;
  const roles: string[] = JSON.parse(el.dataset.roles ?? '[]');
  if (roles.length < 2) return;
  let ri = 0;
  let ci = roles[0].length;
  let deleting = true;
  const tick = () => {
    const word = roles[ri];
    el.textContent = word.slice(0, ci);
    if (!deleting && ci < word.length) {
      ci++;
      setTimeout(tick, 70);
    } else if (!deleting) {
      deleting = true;
      setTimeout(tick, 1800);
    } else if (ci > 0) {
      ci--;
      setTimeout(tick, 35);
    } else {
      deleting = false;
      ri = (ri + 1) % roles.length;
      setTimeout(tick, 250);
    }
  };
  setTimeout(tick, 2200);
}

function initTracking() {
  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[data-track]');
    if (!link || !window.gtag) return;
    window.gtag('event', link.dataset.track, {
      link_url: link.href,
      link_text: link.textContent?.trim().slice(0, 80),
      page_path: location.pathname,
    });
  });
}

initNav();
initReveal();
initCounters();
initTypewriter();
initTracking();

export {};
