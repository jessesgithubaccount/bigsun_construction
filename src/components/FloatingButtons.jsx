import { useEffect, useRef, useState } from 'react';
import { smoothTo } from '../lib/motion.js';
import { WhatsAppIcon } from './Icons.jsx';
import { quoteWhatsApp } from '../data/content.js';

export function WhatsAppFloat() {
  return (
    <a id="waFloat" href={quoteWhatsApp} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <WhatsAppIcon />
    </a>
  );
}

export function ToTop() {
  const [show, setShow] = useState(false);
  const timer = useRef(null);
  const hover = useRef(false);

  useEffect(() => {
    const nearFooter = () => {
      const f = document.querySelector('footer');
      return !!f && f.getBoundingClientRect().top < innerHeight - 40;
    };
    const update = () => {
      clearTimeout(timer.current);
      if (scrollY <= 500) return setShow(false);
      setShow(true);
      if (nearFooter()) return;
      timer.current = setTimeout(() => {
        if (!hover.current && !nearFooter()) setShow(false);
      }, 1000);
    };
    addEventListener('scroll', update, { passive: true });
    return () => {
      removeEventListener('scroll', update);
      clearTimeout(timer.current);
    };
  }, []);

  return (
    <button
      id="toTop"
      className={show ? 'show' : ''}
      aria-label="Back to top"
      onMouseEnter={() => {
        hover.current = true;
        clearTimeout(timer.current);
      }}
      onMouseLeave={() => {
        hover.current = false;
        timer.current = setTimeout(() => setShow(false), 1000);
      }}
      onClick={() => smoothTo(0)}
    >
      ↑
    </button>
  );
}
