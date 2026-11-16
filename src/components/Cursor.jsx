import { useEffect, useRef } from 'react';
import useTick from '../hooks/useTick.js';
import { fine, reduce } from '../lib/motion.js';

/* Custom cursor dot plus a chip that follows the pointer over [data-cursor] elements. */
function CursorInner() {
  const dotRef = useRef(null);
  const chipRef = useRef(null);
  const s = useRef({ mx: -100, my: -100, dx: -100, dy: -100, cx: -100, cy: -100, chk: false });

  const setChip = (t) => {
    const chip = chipRef.current;
    const c = t && t.closest && t.closest('[data-cursor]');
    if (c) {
      chip.textContent = c.dataset.cursor;
      chip.classList.add('on');
    } else chip.classList.remove('on');
  };

  useEffect(() => {
    const st = s.current;
    const dot = dotRef.current;
    const chip = chipRef.current;
    const onMove = (e) => {
      st.mx = e.clientX;
      st.my = e.clientY;
      dot.style.opacity = 1;
      chip.style.opacity = '';
      setChip(e.target);
    };
    const onLeave = () => {
      dot.style.opacity = 0;
      chip.classList.remove('on');
    };
    const onScroll = () => {
      st.chk = true;
    };
    addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      removeEventListener('scroll', onScroll);
    };
  }, []);

  useTick(() => {
    const st = s.current;
    if (st.chk) {
      st.chk = false;
      setChip(document.elementFromPoint(st.mx, st.my));
    }
    st.dx += (st.mx - st.dx) * 0.2;
    st.dy += (st.my - st.dy) * 0.2;
    st.cx += (st.mx - st.cx) * 0.12;
    st.cy += (st.my - st.cy) * 0.12;
    dotRef.current.style.transform = `translate3d(${st.dx}px,${st.dy}px,0)`;
    chipRef.current.style.transform = `translate3d(${st.cx + 16}px,${st.cy + 20}px,0)`;
  });

  return (
    <>
      <div className="cur-dot" ref={dotRef}></div>
      <div className="cur-chip" ref={chipRef}></div>
    </>
  );
}

export default function Cursor() {
  return fine && !reduce ? <CursorInner /> : null;
}
