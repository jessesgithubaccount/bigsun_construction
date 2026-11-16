import { useEffect, useState } from 'react';
import useInView from '../hooks/useInView.js';

export default function Counter({ to, suffix = '+' }) {
  const [ref, seen] = useInView({ threshold: 0.4 });
  const [text, setText] = useState('0');

  useEffect(() => {
    if (!seen) return;
    let cur = 0;
    const step = Math.max(1, Math.round(to / 40));
    const t = setInterval(() => {
      cur += step;
      if (cur >= to) {
        cur = to;
        clearInterval(t);
      }
      setText(cur + suffix);
    }, 30);
    return () => clearInterval(t);
  }, [seen, to, suffix]);

  return <b ref={ref}>{text}</b>;
}
