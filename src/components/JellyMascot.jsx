import React, { useEffect, useRef, useState } from 'react';
import { useJelly } from '../context/JellyContext.jsx';
import { useJellyPop } from '../hooks/useJellyPop.js';
import { playBloop } from '../utils/jellySound.js';

const POKE_LINES = [
  'Boing!',
  'Squishy~',
  'Wobble wobble!',
  'So soft!',
  'Try another flavor!',
  'Hehe, tickles!',
];

const SIZE_MAP = {
  sm: { box: 36, gloss: false },
  md: { box: 84, gloss: true },
  lg: { box: 148, gloss: true },
  xl: { box: 184, gloss: true },
};

export function JellyMascot({
  size = 'lg',
  interactive = true,
  showBubble = false,
  className = '',
  flavorOverride,
}) {
  const { reducedMotion, soundEnabled, tokens } = useJelly();
  const { triggerPop } = useJellyPop();
  const rootRef = useRef(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isSquished, setIsSquished] = useState(false);
  const [bubbleText, setBubbleText] = useState('');
  const [lineIndex, setLineIndex] = useState(0);
  const [jiggleKey, setJiggleKey] = useState(0);
  const bubbleTimerRef = useRef(null);

  const dims = SIZE_MAP[size] || SIZE_MAP.lg;
  const fill = flavorOverride?.fill || tokens.fill;
  const light = flavorOverride?.light || tokens.light;
  const deep = flavorOverride?.deep || tokens.deep;
  const glow = flavorOverride?.glow || tokens.glow;

  useEffect(() => {
    if (reducedMotion || size === 'sm') {
      setPupil({ x: 0, y: 0 });
      return undefined;
    }

    const handleMove = (event) => {
      if (!rootRef.current) return;
      const rect = rootRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = event.clientX - cx;
      const dy = event.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const maxOffset = size === 'md' ? 2.6 : 4;
      const distance = Math.min(maxOffset, Math.hypot(dx, dy) / 55);
      setPupil({
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
      });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [reducedMotion, size]);

  useEffect(() => () => {
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
  }, []);

  const handlePoke = (event) => {
    if (!interactive) return;
    if (soundEnabled) playBloop();
    triggerPop(event, fill, size === 'sm' ? 4 : 8);
    setJiggleKey((k) => k + 1);
    setIsSquished(true);
    window.setTimeout(() => setIsSquished(false), 260);

    if (showBubble) {
      setBubbleText(POKE_LINES[lineIndex % POKE_LINES.length]);
      setLineIndex((i) => i + 1);
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
      bubbleTimerRef.current = window.setTimeout(() => setBubbleText(''), 1900);
    }
  };

  const isButton = interactive && size !== 'sm';
  const Wrapper = isButton ? 'button' : 'span';
  const gradientId = `jelli-grad-${size}-${fill.replace('#', '')}`;

  return (
    <Wrapper
      ref={rootRef}
      type={isButton ? 'button' : undefined}
      onClick={interactive ? handlePoke : undefined}
      onMouseEnter={interactive ? () => setIsHovered(true) : undefined}
      onMouseLeave={interactive ? () => setIsHovered(false) : undefined}
      aria-label={isButton ? 'Poke Jelli the mascot' : undefined}
      className={`relative inline-flex select-none items-center justify-center border-0 bg-transparent p-0 focus-visible:outline-none ${
        interactive ? 'cursor-pointer' : ''
      } ${className}`}
      style={{ width: dims.box, height: dims.box }}
    >
      {showBubble && bubbleText && (
        <span
          className="animate-jelly-bounce-in pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/60 px-3 py-1 font-display text-sm shadow-md"
          style={{
            background: 'var(--glass-bg-strong)',
            color: 'var(--ink)',
            backdropFilter: 'blur(12px)',
          }}
        >
          {bubbleText}
        </span>
      )}

      <svg
        key={jiggleKey}
        viewBox="0 0 120 120"
        width={dims.box}
        height={dims.box}
        className={`${jiggleKey > 0 && !reducedMotion ? 'animate-jelly-blob-boing' : ''} ${
          interactive && !reducedMotion ? 'transition-transform duration-300 hover:scale-105' : ''
        }`}
        style={{
          filter:
            size === 'sm'
              ? `drop-shadow(0 3px 6px ${fill}40)`
              : `drop-shadow(0 12px 20px ${fill}3d)`,
          transform: isSquished && !reducedMotion ? 'scale(1.16, 0.84)' : undefined,
        }}
        role="img"
        aria-label="Cute translucent jelly mascot named Jelli"
      >
        <defs>
          <radialGradient id={gradientId} cx="35%" cy="26%" r="76%">
            <stop offset="0%" stopColor={light} stopOpacity="0.94" />
            <stop offset="50%" stopColor={fill} stopOpacity="0.88" />
            <stop offset="100%" stopColor={deep} stopOpacity="0.95" />
          </radialGradient>
          <radialGradient id={`${gradientId}-glow`} cx="50%" cy="88%" r="55%">
            <stop offset="0%" stopColor={glow} stopOpacity="0.56" />
            <stop offset="100%" stopColor={glow} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Plump jelly body */}
        <path
          d="M60 14 C88 14, 106 34, 106 66 C106 94, 88 106, 60 106 C32 106, 14 94, 14 66 C14 34, 32 14, 60 14 Z"
          fill={`url(#${gradientId})`}
          stroke="rgba(255,255,255,0.52)"
          strokeWidth="2.2"
        />

        {/* Soft subsurface inner glow */}
        <path
          d="M22 68 C22 90, 38 101, 60 101 C82 101, 98 90, 98 68 C90 88, 76 96, 60 96 C44 96, 30 88, 22 68 Z"
          fill={`url(#${gradientId}-glow)`}
        />

        {/* Tamed delicate curved highlight (Jellico satin feel) */}
        <path
          d="M28 40 C33 27, 45 21, 58 21"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.46"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        {dims.gloss && <circle cx="70" cy="23" r="2.8" fill="#ffffff" fillOpacity="0.42" />}

        {/* Rosy blushing cheeks */}
        <ellipse cx="32" cy="72" rx="8.5" ry="5" fill="#ff7ab8" fillOpacity="0.45" />
        <ellipse cx="88" cy="72" rx="8.5" ry="5" fill="#ff7ab8" fillOpacity="0.45" />

        {/* Eyes */}
        {isSquished ? (
          <g stroke="#2a1238" strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M36 58 L44 63 L36 68" />
            <path d="M84 58 L76 63 L84 68" />
          </g>
        ) : (
          <g className={size !== 'sm' && !reducedMotion ? 'animate-jelly-blink' : ''}>
            <circle cx="43" cy="63" r="8" fill="#2a1238" />
            <circle cx={43 + pupil.x} cy={63 + pupil.y} r="3.1" fill="#ffffff" fillOpacity="0.92" />
            <circle
              cx={46.5 + pupil.x * 0.6}
              cy={67 + pupil.y * 0.6}
              r={isHovered ? 1.6 : 1.2}
              fill="#ffffff"
              fillOpacity="0.72"
            />
            <circle cx="77" cy="63" r="8" fill="#2a1238" />
            <circle cx={77 + pupil.x} cy={63 + pupil.y} r="3.1" fill="#ffffff" fillOpacity="0.92" />
            <circle
              cx={80.5 + pupil.x * 0.6}
              cy={67 + pupil.y * 0.6}
              r={isHovered ? 1.6 : 1.2}
              fill="#ffffff"
              fillOpacity="0.72"
            />
          </g>
        )}

        {/* Cute expressive mouth */}
        {isSquished ? (
          <ellipse cx="60" cy="77" rx="5.8" ry="4.2" fill="#2a1238" />
        ) : isHovered ? (
          <path
            d="M52 74 Q60 85 68 74 Z"
            fill="#2a1238"
            stroke="#2a1238"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M52 74 Q60 82 68 74"
            fill="none"
            stroke="#2a1238"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}
      </svg>
    </Wrapper>
  );
}
