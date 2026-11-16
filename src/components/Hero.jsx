import useTick from '../hooks/useTick.js';
import useInView from '../hooks/useInView.js';
import Reveal from './Reveal.jsx';
import SplitHeading from './SplitHeading.jsx';
import Counter from './Counter.jsx';
import { images, hero_ } from '../data/content.js';

export default function Hero() {
  const [artRef, artSeen] = useInView({ threshold: 0.2 });

  useTick(() => {
    const el = artRef.current;
    if (el && scrollY < innerHeight * 1.2) el.style.translate = '0 ' + (scrollY * 0.1).toFixed(1) + 'px';
  });

  return (
    <section className="hero">
      <svg className="hero-waves" viewBox="0 0 1180 560" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <g fill="none" stroke="#1d4c86" strokeWidth="1">
          <path d="M0,80 C300,160 600,0 1180,120" />
          <path d="M0,160 C320,240 620,80 1180,200" />
          <path d="M0,240 C340,320 640,160 1180,280" />
          <path d="M0,20 C260,100 560,-40 1180,40" />
        </g>
      </svg>
      <div className="wrap hero-grid">
        <div>
          <SplitHeading as="h1" lines={hero_.lines} dot={<span className="dot"></span>} autoDelay={200} />
          <Reveal as="p">{hero_.text}</Reveal>
          <Reveal className="stats">
            {hero_.stats.map((s) => (
              <div className="stat" key={s.label}>
                <Counter to={s.count} />
                <span>{s.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
        <div className={`hero-art reveal${artSeen ? ' in' : ''}`} ref={artRef}>
          <div className="arch">
            <img src={images.hero} alt={hero_.heroAlt} />
          </div>
        </div>
      </div>
    </section>
  );
}
