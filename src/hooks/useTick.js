import { useEffect, useRef } from 'react';
import { subscribe } from '../lib/motion.js';

/* Runs fn on every animation frame of the shared loop. */
export default function useTick(fn) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => subscribe(() => ref.current()), []);
}
