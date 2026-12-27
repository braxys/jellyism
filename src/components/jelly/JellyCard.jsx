import React, { useState } from 'react';
import { FLAVORS } from '../../utils/flavorEngine.js';
import { useJelly } from '../../context/JellyContext.jsx';
import { useJellyTilt } from '../../hooks/useJellyTilt.js';
import { useJellyBounce } from '../../hooks/useJellyBounce.js';

export function JellyCard({
  children,
  variant = 'glass',
  flavor,
  magnetic = false,
  interactive = false,
  bouncy = true,
  className = '',
  style = {},
  onClick,
  ...props
}) {
  const { reducedMotion } = useJelly();
  const { ref, handlers } = useJellyTilt({ maxTilt: 6, maxPull: 3 });
  const { bounceClass, triggerBounce } = useJellyBounce({
    ignoreInteractiveChildren: true,
    sound: 'squish',
    durationMs: 650,
  });
  const [pressed, setPressed] = useState(false);

  const preset = flavor && FLAVORS[flavor] ? FLAVORS[flavor] : null;
  const flavorVars = preset
    ? {
        '--jelly-primary': preset.fill,
        '--jelly-light': preset.light,
        '--jelly-deep': preset.deep,
        '--jelly-glow': preset.glow,
        '--jelly-secondary': preset.secondary,
        '--jelly-shadow': `${preset.fill}42`,
        '--jelly-on-primary': preset.label,
        '--jelly-tint': `${preset.fill}20`,
      }
    : {};

  const variantClass =
    variant === 'juicy'
      ? 'jelly-surface p-6'
      : variant === 'sticker'
        ? 'jelly-glass p-6 border-2 border-[var(--jelly-primary)]/35'
        : 'jelly-glass p-6';

  const handleClick = (event) => {
    if (bouncy) triggerBounce(event);
    onClick?.(event);
  };

  return (
    <div
      ref={magnetic ? ref : undefined}
      onClick={handleClick}
      onPointerMove={magnetic ? handlers.onPointerMove : undefined}
      onPointerLeave={() => {
        setPressed(false);
        if (magnetic) handlers.onPointerLeave();
      }}
      onPointerDown={interactive ? () => setPressed(true) : undefined}
      onPointerUp={interactive ? () => setPressed(false) : undefined}
      onPointerCancel={interactive ? () => setPressed(false) : undefined}
      style={{
        ...flavorVars,
        transform:
          pressed && interactive && !reducedMotion
            ? 'scale(1.02, 0.97)'
            : undefined,
        ...style,
      }}
      className={`${variantClass} ${magnetic ? 'jelly-spotlight jelly-tilt-target' : ''} ${
        interactive ? 'cursor-pointer hover:-translate-y-1' : ''
      } ${bounceClass} ${className}`}
      {...props}
    >
      <div className="jelly-content min-w-0">{children}</div>
    </div>
  );
}
