import React from 'react';

export function JellyBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden jelly-dot-grid"
      aria-hidden="true"
    >
      {/* Calm ambient blurred washes — subtle translucency backdrop, never clickable */}
      <div
        className="animate-jelly-float absolute -top-28 -left-24 h-[440px] w-[440px] rounded-full blur-[86px]"
        style={{
          background: 'radial-gradient(circle at 36% 32%, var(--jelly-light), var(--jelly-primary) 58%, transparent 80%)',
          opacity: 'calc(var(--blob-opacity) * 0.9)',
          animationDuration: '26s',
        }}
      />
      <div
        className="animate-jelly-float absolute top-[12%] -right-28 h-[460px] w-[460px] rounded-full blur-[92px]"
        style={{
          background: 'radial-gradient(circle at 58% 40%, var(--jelly-secondary), var(--jelly-glow) 60%, transparent 82%)',
          opacity: 'calc(var(--blob-opacity) * 0.85)',
          animationDuration: '30s',
          animationDelay: '-8s',
        }}
      />
      <div
        className="animate-jelly-float absolute top-[56%] left-[10%] h-[340px] w-[340px] rounded-full blur-[90px]"
        style={{
          background: 'radial-gradient(circle at 50% 45%, var(--jelly-light), transparent 76%)',
          opacity: 'calc(var(--blob-opacity) * 0.58)',
          animationDuration: '28s',
          animationDelay: '-14s',
        }}
      />
      <div
        className="animate-jelly-float absolute -bottom-28 right-[14%] h-[380px] w-[380px] rounded-full blur-[94px]"
        style={{
          background: 'radial-gradient(circle at 46% 38%, var(--jelly-primary), var(--jelly-secondary) 56%, transparent 82%)',
          opacity: 'calc(var(--blob-opacity) * 0.62)',
          animationDuration: '32s',
          animationDelay: '-4s',
        }}
      />
    </div>
  );
}
