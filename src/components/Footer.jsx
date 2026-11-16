import { useRef } from 'react';
import Reveal from './Reveal.jsx';
import useTick from '../hooks/useTick.js';
import { clamp } from '../lib/motion.js';
import { images, footerCols, phones, apexUrl } from '../data/content.js';
import { ArrowIcon } from './Icons.jsx';

function GiantWordmark() {
  const wrapRef = useRef(null);
  const spanRef = useRef(null);
  useTick(() => {
    const g = wrapRef.current;
    if (!g || !spanRef.current) return;
    const r = g.getBoundingClientRect();
    const t = (1 - clamp((innerHeight - r.top) / (r.height * 1.1), 0, 1)) * 70;
    spanRef.current.style.transform = 'translateY(' + t.toFixed(1) + '%)';
  });
  return (
    <div className="giant" aria-hidden="true" ref={wrapRef}>
      <span ref={spanRef}>BIGSUN</span>
    </div>
  );
}

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <Reveal variant="rv" delay={0} className="foot-col">
            <div className="logo f-logo" style={{ fontSize: '17px' }}>
              <img className="logo-img" src={images.logoFooter} alt="Bigsun logo" />
              <strong className="wm">Bigsun</strong>
            </div>
            <p>Best in building and civil works, proudly serving Kajiado County and beyond.</p>
          </Reveal>

          {footerCols.map((col, i) => (
            <Reveal key={col.title} variant="rv" delay={(i + 1) * 0.09} className="foot-col">
              <h5>{col.title}</h5>
              {col.links.map(([label, href]) => (
                <a key={label} href={href}>{label}</a>
              ))}
            </Reveal>
          ))}

          <Reveal variant="rv" delay={5 * 0.09} className="foot-col">
            <h5>Get In Touch</h5>
            {phones.slice(0, 2).map((p) => (
              <a key={p.tel} href={'tel:' + p.tel}>{p.display}</a>
            ))}
            <span style={{ display: 'block', fontSize: '13px', color: 'var(--gray)' }}>Kajiado County</span>
          </Reveal>
        </div>

        <p className="f-cta">
          Contact Apex Peak if you want a website like this.{' '}
          <a href={apexUrl} target="_blank" rel="noopener">Get in touch</a>
        </p>
        <div className="f-row">
          <div className="f-brand">
            <span className="logo-chip">
              <img className="apex-logo" alt="Apex Peak" src={images.apexLogo} />
            </span>
            <a className="f-powered" href={apexUrl} target="_blank" rel="noopener">
              Powered by <b>Apex Peak</b>
              <ArrowIcon />
            </a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>©2026 Bigsun. All rights reserved</span>
        </div>
      </div>
      <GiantWordmark />
    </footer>
  );
}
