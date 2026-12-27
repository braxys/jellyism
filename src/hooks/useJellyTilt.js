import { useRef, useCallback } from 'react';
import { useJelly } from '../context/JellyContext.jsx';

export function useJellyTilt({ maxTilt = 10, maxPull = 5 } = {}) {
  const ref = useRef(null);
  const { reducedMotion } = useJelly();

  const handlePointerMove = useCallback(
    (event) => {
      if (reducedMotion || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const cx = px - 0.5;
      const cy = py - 0.5;

      const rx = (-cy * maxTilt * 2).toFixed(2);
      const ry = (cx * maxTilt * 2).toFixed(2);
      const tx = (cx * maxPull * 2).toFixed(2);
      const ty = (cy * maxPull * 2).toFixed(2);

      const el = ref.current;
      el.classList.add('is-tilting');
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      el.style.setProperty('--rx', `${rx}deg`);
      el.style.setProperty('--ry', `${ry}deg`);
      el.style.setProperty('--tx', `${tx}px`);
      el.style.setProperty('--ty', `${ty}px`);
    },
    [maxTilt, maxPull, reducedMotion],
  );

  const handlePointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove('is-tilting');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--tx', '0px');
    el.style.setProperty('--ty', '0px');
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '25%');
  }, []);

  return {
    ref,
    handlers: {
      onPointerMove: handlePointerMove,
      onPointerLeave: handlePointerLeave,
    },
  };
}
