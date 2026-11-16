import { Fragment, useEffect, useState } from 'react';
import useInView from '../hooks/useInView.js';

/* Headline whose words slide up through a mask. `lines` are joined by <br>.
   `dot` is appended to the last word. Pass autoDelay (ms) to animate on load. */
export default function SplitHeading({ as: Tag = 'h2', className = '', lines, dot, autoDelay }) {
  const [ref, seen] = useInView({ threshold: 0.25, rootMargin: '0px 0px -6% 0px' });
  const [auto, setAuto] = useState(false);
  useEffect(() => {
    if (autoDelay == null) return;
    const t = setTimeout(() => setAuto(true), autoDelay);
    return () => clearTimeout(t);
  }, [autoDelay]);

  const lineWords = lines.map((l) => l.split(/\s+/).filter(Boolean));
  const total = lineWords.reduce((n, w) => n + w.length, 0);
  let i = 0;
  const on = autoDelay != null ? auto : seen;

  return (
    <Tag ref={ref} className={`${className}${on ? ' in-view' : ''}`.trim()} aria-label={lines.join(' ')}>
      {lineWords.map((words, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {words.map((w, wi) => {
            const idx = i++;
            const isLast = idx === total - 1;
            return (
              <Fragment key={wi}>
                {wi > 0 && ' '}
                <span className="mk" aria-hidden="true">
                  <span className="wi" style={{ '--i': idx, ...(isLast && dot ? { whiteSpace: 'nowrap' } : null) }}>
                    {w}
                    {isLast && dot}
                  </span>
                </span>
              </Fragment>
            );
          })}
        </Fragment>
      ))}
    </Tag>
  );
}
