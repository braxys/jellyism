import { useCallback } from 'react';
import { useJelly } from '../context/JellyContext.jsx';

export function spawnJellyBubbles(x, y, color, count = 8) {
  if (typeof document === 'undefined') return;
  const fragment = document.createDocumentFragment();
  const created = [];

  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement('span');
    dot.className = 'jelly-pop-particle';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const distance = 26 + Math.random() * 44;
    const bx = Math.cos(angle) * distance;
    const by = Math.sin(angle) * distance - 10;
    const size = 6 + Math.random() * 9;

    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.setProperty('--bx', `${bx.toFixed(1)}px`);
    dot.style.setProperty('--by', `${by.toFixed(1)}px`);
    dot.style.setProperty('--size', `${size.toFixed(1)}px`);
    if (color) {
      dot.style.setProperty('--bubble-color', color);
    }

    fragment.appendChild(dot);
    created.push(dot);
  }

  document.body.appendChild(fragment);
  window.setTimeout(() => {
    created.forEach((node) => node.remove());
  }, 660);
}

export function useJellyPop() {
  const { reducedMotion, tokens } = useJelly();

  const triggerPop = useCallback(
    (event, customColor, count = 8) => {
      if (reducedMotion) return;
      let x = event?.clientX;
      let y = event?.clientY;
      if ((!x && !y) && event?.currentTarget?.getBoundingClientRect) {
        const rect = event.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }
      if (typeof x !== 'number' || typeof y !== 'number') return;
      spawnJellyBubbles(x, y, customColor || tokens.fill, count);
    },
    [reducedMotion, tokens.fill],
  );

  return { triggerPop };
}
