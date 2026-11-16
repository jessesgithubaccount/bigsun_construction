import { useRef, useState } from 'react';
import useTick from '../hooks/useTick.js';
import { clamp, reduce } from '../lib/motion.js';

/* Paragraph whose words fill from gray to navy as it scrolls into view. */
export default function ScrollFillText({ text, className = 'lead' }) {
  const ref = useRef(null);
  const words = text.split(' ');
  const [n, setN] = useState(reduce ? words.length : 0);

  useTick(() => {
    if (reduce || !ref.current) return;
    const h = innerHeight;
    const r = ref.current.getBoundingClientRect();
    if (r.bottom < -50 || r.top > h) return;
    setN(Math.round(clamp((h * 0.9 - r.top) / (h * 0.42 + r.height * 0.5), 0, 1) * words.length));
  });

  return (
    <p ref={ref} className={`${className} sr`} aria-label={text}>
      {words.map((w, k) => (
        <span key={k}>
          <span className={'w' + (k < n ? ' on' : '')} aria-hidden="true">{w}</span>
          {k < words.length - 1 && ' '}
        </span>
      ))}
    </p>
  );
}
