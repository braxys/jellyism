import React, { useState } from 'react';
import { useJelly } from '../context/JellyContext.jsx';
import { spawnJellyBubbles } from '../hooks/useJellyPop.js';
import { playBloop } from '../utils/jellySound.js';

const BLOB_CONFIGS = [
  {
    id: 'blob-top-left',
    className: '-top-14 -left-14 h-56 w-56 sm:h-72 sm:w-72',
    radius: '58% 42% 55% 45% / 48% 52% 48% 52%',
    colorA: 'var(--jelly-light)',
    colorB: 'var(--jelly-primary)',
    delay: '0s',
    duration: '22s',
  },
  {
    id: 'blob-top-right',
    className: 'top-[10%] -right-20 h-60 w-60 sm:h-80 sm:w-80',
    radius: '44% 56% 42% 58% / 54% 46% 54% 46%',
    colorA: 'var(--jelly-secondary)',
    colorB: 'var(--jelly-glow)',
    delay: '-6s',
    duration: '26s',
  },
  {
    id: 'blob-mid-left',
    className: 'top-[48%] -left-16 h-40 w-40 sm:h-52 sm:w-52',
    radius: '52% 48% 58% 42% / 45% 55% 45% 55%',
    colorA: 'var(--jelly-light)',
    colorB: 'var(--jelly-secondary)',
    delay: '-10s',
    duration: '24s',
  },
  {
    id: 'blob-mid-right',
    className: 'top-[58%] -right-14 h-44 w-44 sm:h-56 sm:w-56',
    radius: '49% 51% 45% 55% / 56% 44% 56% 44%',
    colorA: 'var(--jelly-primary)',
    colorB: 'var(--jelly-light)',
    delay: '-3s',
    duration: '28s',
  },
  {
    id: 'blob-bottom-left',
    className: '-bottom-16 left-[14%] h-48 w-48 sm:h-60 sm:w-60',
    radius: '56% 44% 48% 52% / 50% 46% 54% 50%',
    colorA: 'var(--jelly-secondary)',
    colorB: 'var(--jelly-primary)',
    delay: '-14s',
    duration: '25s',
  },
];

function InteractiveJellyBlob({ blob }) {
  const { reducedMotion, soundEnabled, tokens } = useJelly();
  const [boing, setBoing] = useState(false);

  const handleClick = (event) => {
    event.stopPropagation();
    if (soundEnabled) playBloop();
    if (reducedMotion) return;
    setBoing(false);
    window.requestAnimationFrame(() => setBoing(true));
    spawnJellyBubbles(event.clientX, event.clientY, tokens.fill, 6);
  };

  return (
    <div
      className={`pointer-events-none absolute ${blob.className}`}
      style={{
        animation: reducedMotion ? 'none' : `jelly-float ${blob.duration} ease-in-out ${blob.delay} infinite`,
      }}
    >
      <button
        type="button"
        onClick={handleClick}
        onAnimationEnd={() => setBoing(false)}
        aria-label="Poke floating background jelly"
        title="Squish me"
        className={`pointer-events-auto relative h-full w-full cursor-pointer border p-0 transition-transform duration-300 hover:scale-105 focus-visible:outline-none ${
          boing ? 'animate-jelly-blob-boing' : ''
        }`}
        style={{
          borderRadius: blob.radius,
          opacity: 'var(--blob-opacity)',
          borderColor: 'rgba(255,255,255,0.42)',
          background: `radial-gradient(circle at 34% 30%, ${blob.colorA} 0%, ${blob.colorB} 68%, transparent 100%)`,
          backdropFilter: 'blur(6px)',
          boxShadow: 'inset 0 2px 6px rgba(255,255,255,0.32)',
        }}
      >
        {/* Subtle soft dew curve */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[14%] left-[18%] h-[10%] w-[28%] -rotate-18 rounded-full bg-white/35 blur-[2px]"
        />
      </button>
    </div>
  );
}

export function JellyBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden jelly-dot-grid"
      aria-hidden="true"
    >
      {/* Ambient soft color wash behind blobs */}
      <div
        className="pointer-events-none absolute -top-28 -left-28 h-[460px] w-[460px] rounded-full blur-[90px]"
        style={{
          background: 'var(--jelly-light)',
          opacity: 0.24,
        }}
      />
      <div
        className="pointer-events-none absolute -right-28 bottom-0 h-[440px] w-[440px] rounded-full blur-[95px]"
        style={{
          background: 'var(--jelly-secondary)',
          opacity: 0.2,
        }}
      />

      {/* 5 Interactive bouncy floating translucent jelly blobs */}
      {BLOB_CONFIGS.map((blob) => (
        <InteractiveJellyBlob key={blob.id} blob={blob} />
      ))}
    </div>
  );
}
