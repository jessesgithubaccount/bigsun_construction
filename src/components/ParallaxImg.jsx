import { useRef } from 'react';
import useParallax from '../hooks/useParallax.js';

export default function ParallaxImg({ speed = -0.05, ...props }) {
  const ref = useRef(null);
  useParallax(ref, speed, true);
  return <img ref={ref} className="pimg" {...props} />;
}
