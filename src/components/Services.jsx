import { useLayoutEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';
import SplitHeading from './SplitHeading.jsx';
import ScrollFillText from './ScrollFillText.jsx';
import ParallaxImg from './ParallaxImg.jsx';
import { images, servicesContent } from '../data/content.js';

function AccItem({ item, index, open, onToggle }) {
  const bodyRef = useRef(null);
  const [h, setH] = useState(0);

  useLayoutEffect(() => {
    const measure = () => setH(open && bodyRef.current ? bodyRef.current.scrollHeight : 0);
    measure();
    if (!open) return;
    addEventListener('resize', measure);
    return () => removeEventListener('resize', measure);
  }, [open]);

  return (
    <Reveal variant="rv" delay={index * 0.09} className={`acc-item${open ? ' open' : ''}`}>
      <div className="acc-head" onClick={onToggle}>
        <div className="acc-ico">{item.icon}</div>
        <h4>{item.title}</h4>
        <span className="chev">▾</span>
      </div>
      <div className="acc-body" ref={bodyRef} style={{ maxHeight: open ? h : undefined }}>
        <p>{item.body}</p>
      </div>
    </Reveal>
  );
}

export default function Services() {
  const [openIdx, setOpenIdx] = useState(servicesContent.defaultOpen);

  return (
    <section id="services">
      <div className="wrap value">
        <Reveal className="arch" parallax={0.04}>
          <ParallaxImg src={images.services} alt={servicesContent.alt} loading="lazy" />
        </Reveal>
        <div>
          <p className="label">Our Services</p>
          <SplitHeading className="h2" lines={['What We Offer']} dot={<span className="dot">.</span>} />
          <ScrollFillText text={servicesContent.lead} />
          <div className="accordion">
            {servicesContent.items.map((item, i) => (
              <AccItem
                key={item.title}
                item={item}
                index={i}
                open={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
