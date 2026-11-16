import { useRef } from 'react';
import useTick from './useTick.js';
import { clamp } from '../lib/motion.js';

/* Vertical parallax via the CSS translate property. Pass speed = null to disable. */
export default function useParallax(ref, speed, clampToImage = false) {
  const ty = useRef(0);
  useTick(() => {
    const el = ref.current;
    if (!el || speed == null) return;
    const h = innerHeight;
    const r = el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > h + 200) return;
    const d = r.top - ty.current + r.height / 2 - h / 2;
    let t = -d * speed;
    if (clampToImage) {
      const m = el.offsetHeight * 0.055;
      t = clamp(t, -m, m);
    }
    ty.current = t;
    el.style.translate = '0 ' + t.toFixed(2) + 'px';
  });
}
