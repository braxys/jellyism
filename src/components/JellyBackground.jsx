import React from 'react';

export function JellyBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden jelly-dot-grid"
      aria-hidden="true"
    >
      {/* Top-left flavor blob */}
      <div
        className="animate-jelly-float absolute -top-24 -left-20 h-[420px] w-[420px] blur-[54px]"
        style={{
          opacity: 'var(--blob-opacity)',
          borderRadius: '58% 42% 55% 45% / 48% 52% 48% 52%',
          background:
            'radial-gradient(circle at 35% 35%, var(--jelly-light), var(--jelly-primary) 55%, transparent 78%)',
          animationDuration: '22s',
        }}
      />
      {/* Top-right secondary blob */}
      <div
        className="animate-jelly-float absolute top-[12%] -right-28 h-[460px] w-[460px] blur-[60px]"
        style={{
          opacity: 'var(--blob-opacity)',
          borderRadius: '44% 56% 42% 58% / 54% 46% 54% 46%',
          background:
            'radial-gradient(circle at 60% 40%, var(--jelly-secondary), var(--jelly-glow) 60%, transparent 80%)',
          animationDuration: '26s',
          animationDelay: '-6s',
        }}
      />
      {/* Mid-left sky/soda tint blob */}
      <div
        className="animate-jelly-float absolute top-[54%] left-[8%] h-[340px] w-[340px] blur-[64px]"
        style={{
          opacity: 'calc(var(--blob-opacity) * 0.72)',
          borderRadius: '52% 48% 58% 42% / 45% 55% 45% 55%',
          background:
            'radial-gradient(circle at 50% 45%, #7dd3fc, #c4b5fd 60%, transparent 82%)',
          animationDuration: '24s',
          animationDelay: '-11s',
        }}
      />
      {/* Bottom-right warm peach glow */}
      <div
        className="animate-jelly-float absolute -bottom-24 right-[14%] h-[380px] w-[380px] blur-[62px]"
        style={{
          opacity: 'calc(var(--blob-opacity) * 0.75)',
          borderRadius: '49% 51% 45% 55% / 56% 44% 56% 44%',
          background:
            'radial-gradient(circle at 45% 35%, var(--jelly-primary), var(--jelly-secondary) 52%, transparent 80%)',
          animationDuration: '28s',
          animationDelay: '-3s',
        }}
      />
    </div>
  );
}
