import React, { useId } from 'react';
import { FLAVORS } from '../utils/flavorEngine.js';
import { useJellyBounce } from '../hooks/useJellyBounce.js';

const SIZES = {
  xs: 14,
  sm: 18,
  md: 24,
  lg: 34,
};

export function JellyDropIcon({
  flavor,
  color,
  size = 'sm',
  bouncy = true,
  className = '',
  title,
}) {
  const uid = useId().replace(/:/g, '');
  const { bounceClass, triggerBounce } = useJellyBounce({
    durationMs: 640,
  });

  const preset = flavor && FLAVORS[flavor] ? FLAVORS[flavor] : null;
  const fill = preset?.fill || color || 'var(--jelly-primary)';
  const light = preset?.light || '#ffffff';
  const deep = preset?.deep || fill;
  const px = SIZES[size] || SIZES.sm;

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 28 28"
      aria-hidden={title ? undefined : 'true'}
      role={title ? 'img' : undefined}
      onClick={bouncy ? triggerBounce : undefined}
      className={`inline-block shrink-0 align-middle ${bouncy ? 'cursor-pointer' : ''} ${bounceClass} ${className}`}
      style={{ transformOrigin: 'center' }}
    >
      {title && <title>{title}</title>}
      <defs>
        <radialGradient id={`drop-${uid}`} cx="36%" cy="28%" r="72%">
          <stop offset="0%" stopColor={light} stopOpacity="0.92" />
          <stop offset="56%" stopColor={fill} stopOpacity="0.94" />
          <stop offset="100%" stopColor={deep} stopOpacity="0.98" />
        </radialGradient>
      </defs>
      <path
        d="M14 2.5 C19 9, 24 13.5, 24 18.2 C24 23, 19.5 26, 14 26 C8.5 26, 4 23, 4 18.2 C4 13.5, 9 9, 14 2.5 Z"
        fill={`url(#drop-${uid})`}
        stroke="rgba(255,255,255,0.46)"
        strokeWidth="1.2"
      />
      <path
        d="M9.6 15.8 C9.8 13.2, 11.1 11.3, 12.6 9.8"
        fill="none"
        stroke="rgba(255,255,255,0.52)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
