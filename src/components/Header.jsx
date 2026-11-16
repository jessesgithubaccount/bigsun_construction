import { useEffect, useRef, useState } from 'react';
import useTick from '../hooks/useTick.js';
import { images, navLinks, apexUrl } from '../data/content.js';
import { ArrowIcon } from './Icons.jsx';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const openRef = useRef(open);
  openRef.current = open;
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = scrollY;
    const onScroll = () => setScrolled(scrollY > 40);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  /* hide on scroll down, show on scroll up */
  useTick(() => {
    const y = scrollY;
    const d = y - lastY.current;
    if (Math.abs(d) > 4) {
      if (y > 240 && d > 0 && !openRef.current) setHidden(true);
      else if (d < 0) setHidden(false);
      lastY.current = y;
    }
    if (y <= 60) setHidden(false);
  });

  const close = () => setOpen(false);

  return (
    <>
      <header id="siteHeader" className={`${scrolled ? 'scrolled' : ''} ${hidden ? 'hide' : ''}`.trim()}>
        <div className="wrap">
          <div className="logo">
            <img className="logo-img" src={images.logo} alt="Bigsun Constructions logo" />
            <strong className="wm">BIGSUN</strong>
          </div>
          <nav className="links">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href}>{l.label}</a>
            ))}
          </nav>
          <a href="#contact" className="btn">Contact</a>
          <button
            className={`hamb${open ? ' open' : ''}`}
            id="hambBtn"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      <nav className={`mobile-menu${open ? ' open' : ''}`} id="mobileMenu">
        {navLinks.map((l) => (
          <a key={l.label} href={l.href} onClick={close}>{l.label}</a>
        ))}
        <a href="#contact" className="btn" style={{ textAlign: 'center' }} onClick={close}>Contact</a>

        <div className="mm-credit">
          <p className="mm-cta">
            Contact Apex Peak if you want a website like this.{' '}
            <a href={apexUrl} target="_blank" rel="noopener" onClick={close}>Get in touch</a>
          </p>
          <div className="mm-brand">
            <img className="apex-logo" alt="Apex Peak" src={images.apexLogo} />
            <a className="mm-powered" href={apexUrl} target="_blank" rel="noopener" onClick={close}>
              Powered by <b>Apex Peak</b> <ArrowIcon />
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
