import React, { useState } from 'react';

const POSITIONS = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2.5',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2.5',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2.5',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2.5',
};

export function JellyTooltip({ content, placement = 'top', children, className = '' }) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className={`relative inline-flex ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open && content && (
        <span
          role="tooltip"
          className={`animate-jelly-bounce-in pointer-events-none absolute z-40 whitespace-nowrap rounded-full border border-white/80 px-3.5 py-1.5 font-display text-xs font-semibold shadow-lg ${
            POSITIONS[placement] || POSITIONS.top
          }`}
          style={{
            background: 'var(--glass-bg-strong)',
            color: 'var(--ink)',
            backdropFilter: 'blur(12px)',
            boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.4), 0 8px 18px -6px var(--jelly-shadow)',
          }}
        >
          {content}
        </span>
      )}
    </span>
  );
}
