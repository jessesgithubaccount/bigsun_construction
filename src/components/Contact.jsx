import Reveal from './Reveal.jsx';
import SplitHeading from './SplitHeading.jsx';
import ScrollFillText from './ScrollFillText.jsx';
import { phones, contactLead } from '../data/content.js';

export default function Contact() {
  const cards = [
    ...phones.map((p, i) => ({
      key: p.tel,
      icon: '📞',
      title: 'Call',
      sub: p.display,
      href: 'tel:' + p.tel,
      cta: 'Call Now',
      filled: i === 0,
    })),
    { key: 'loc', icon: '📍', title: 'Location', sub: 'Kajiado County', cta: 'View Area' },
  ];

  return (
    <section id="contact">
      <div className="wrap contact">
        <div>
          <p className="label">Contact Us</p>
          <SplitHeading className="h2" lines={['Easy to contact us']} dot={<span className="dot">.</span>} />
          <ScrollFillText text={contactLead} />
          <div className="ccards">
            {cards.map((c, i) => (
              <Reveal key={c.key} variant="rv" delay={i * 0.09} className="ccard" data-cursor="get in touch">
                <div className="ico">{c.icon}</div>
                <h4>{c.title}</h4>
                <span>{c.sub}</span>
                <a className={`mini${c.filled ? ' filled' : ''}`} href={c.href}>{c.cta}</a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
