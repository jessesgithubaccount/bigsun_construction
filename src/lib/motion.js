export const reduce =
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion:reduce)').matches;
export const fine =
  typeof matchMedia !== 'undefined' && matchMedia('(hover:hover) and (pointer:fine)').matches;
export const smooth = fine && !reduce;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const subs = new Set();
let target = 0;
let cur = 0;
let last = 0;

const maxY = () => document.documentElement.scrollHeight - innerHeight;

export const subscribe = (fn) => {
  subs.add(fn);
  return () => subs.delete(fn);
};

export const smoothTo = (y) => {
  if (smooth) target = clamp(y, 0, maxY());
  else scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
};

/* Starts the shared rAF loop and the inertial smooth scroll. Returns a stop function. */
export function startMotion() {
  target = cur = last = scrollY;
  let raf = 0;
  let alive = true;
  const cleanups = [];

  if (smooth) {
    const onWheel = (e) => {
      if (e.ctrlKey || e.defaultPrevented) return;
      if (document.querySelector('dialog[open]') || document.querySelector('#mobileMenu.open')) return;
      e.preventDefault();
      const k = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1;
      target = clamp(target + e.deltaY * k * 0.9, 0, maxY());
    };
    const onScroll = () => {
      if (Math.abs(scrollY - last) > 2) cur = target = last = scrollY;
    };
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (id === '#') {
        e.preventDefault();
        target = 0;
        return;
      }
      const t = document.querySelector(id);
      if (t) {
        e.preventDefault();
        target = clamp(t.getBoundingClientRect().top + scrollY - 30, 0, maxY());
      }
    };
    addEventListener('wheel', onWheel, { passive: false });
    addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClick);
    cleanups.push(
      () => removeEventListener('wheel', onWheel),
      () => removeEventListener('scroll', onScroll),
      () => document.removeEventListener('click', onClick)
    );
  }

  const tick = () => {
    if (!alive) return;
    if (smooth && Math.abs(target - cur) > 0.05) {
      cur += (target - cur) * 0.085;
      last = cur;
      scrollTo(0, cur);
    }
    subs.forEach((fn) => fn());
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    cleanups.forEach((c) => c());
  };
}
