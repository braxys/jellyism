import { useCallback, useEffect, useRef, useState } from 'react';
import { useJelly } from '../context/JellyContext.jsx';
import { playSquish } from '../utils/jellySound.js';
import { spawnJellyBubbles } from './useJellyPop.js';

const INTERACTIVE_SELECTOR =
  'button, a, input, textarea, select, label, [role="button"], [role="tab"], [role="switch"]';

export function useJellyBounce({
  ignoreInteractiveChildren = false,
  sound = 'none',
  pop = false,
  popColor,
  popCount = 5,
  animationClass = 'animate-jelly-click-boing',
  durationMs = 660,
} = {}) {
  const { reducedMotion, soundEnabled, tokens } = useJelly();
  const [bouncing, setBouncing] = useState(false);
  const [bounceKey, setBounceKey] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  const triggerBounce = useCallback(
    (event) => {
      if (reducedMotion) return;
      if (ignoreInteractiveChildren && event?.target && event?.currentTarget) {
        const match = event.target.closest?.(INTERACTIVE_SELECTOR);
        if (match && match !== event.currentTarget && event.currentTarget.contains(match)) {
          return;
        }
      }

      setBouncing(false);
      setBounceKey((k) => k + 1);
      window.requestAnimationFrame(() => setBouncing(true));

      if (soundEnabled && sound === 'squish') {
        playSquish();
      }
      if (pop && event?.clientX !== undefined && event?.clientY !== undefined) {
        spawnJellyBubbles(event.clientX, event.clientY, popColor || tokens.fill, popCount);
      }

      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setBouncing(false), durationMs);
    },
    [
      reducedMotion,
      ignoreInteractiveChildren,
      soundEnabled,
      sound,
      pop,
      popColor,
      popCount,
      tokens.fill,
      durationMs,
    ],
  );

  return {
    bounceClass: bouncing ? animationClass : '',
    bounceKey,
    bouncing,
    triggerBounce,
  };
}
