import React from 'react';
import { FLAVORS } from '../../utils/flavorEngine.js';

export function JellyProgress({
  value = 60,
  max = 100,
  label,
  showPercent = true,
  size = 'md',
  flavor,
  className = '',
}) {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  const preset = flavor && FLAVORS[flavor] ? FLAVORS[flavor] : null;
  const heightClass = size === 'sm' ? 'h-3' : size === 'lg' ? 'h-7' : 'h-5';

  const flavorVars = preset
    ? {
        '--jelly-primary': preset.fill,
        '--jelly-light': preset.light,
        '--jelly-deep': preset.deep,
        '--jelly-glow': preset.glow,
      }
    : {};

  return (
    <div className={`grid gap-1.5 ${className}`} style={flavorVars}>
      {(label || showPercent) && (
        <div className="flex items-center justify-between gap-2 text-xs font-bold">
          {label ? (
            <span className="font-display text-sm" style={{ color: 'var(--ink)' }}>
              {label}
            </span>
          ) : (
            <span />
          )}
          {showPercent && (
            <span className="font-mono" style={{ color: 'var(--ink-muted)' }}>
              {pct}%
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`jelly-mold relative w-full overflow-hidden rounded-full ${heightClass}`}
        style={{ borderRadius: 999 }}
      >
        <div
          className="relative h-full overflow-hidden rounded-full transition-all duration-500"
          style={{
            width: `${pct}%`,
            background:
              'linear-gradient(90deg, var(--jelly-light) 0%, var(--jelly-primary) 65%, var(--jelly-deep) 100%)',
            boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.68), inset 0 -3px 6px rgba(0,0,0,0.12)',
            transitionTimingFunction: 'var(--jelly-spring)',
          }}
        >
          {/* Gloss top strip */}
          <span
            aria-hidden="true"
            className="absolute top-[2px] right-2 left-2 h-[35%] rounded-full bg-white/55"
          />
          {/* Shimmer sweep */}
          <span
            aria-hidden="true"
            className="animate-jelly-shimmer absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/45 to-transparent"
          />
        </div>
      </div>
    </div>
  );
}

const AVATAR_SIZES = {
  sm: 'h-9 w-9 text-xs',
  md: 'h-12 w-12 text-sm',
  lg: 'h-16 w-16 text-lg',
};

export function JellyAvatar({
  initials = 'JL',
  emoji,
  flavor,
  size = 'md',
  status,
  className = '',
}) {
  const preset = flavor && FLAVORS[flavor] ? FLAVORS[flavor] : null;
  const flavorVars = preset
    ? {
        '--jelly-primary': preset.fill,
        '--jelly-light': preset.light,
        '--jelly-deep': preset.deep,
        '--jelly-glow': preset.glow,
        '--jelly-on-primary': preset.label,
        '--jelly-shadow': `${preset.fill}4d`,
      }
    : {};

  const statusColor =
    status === 'online'
      ? '#22c55e'
      : status === 'busy'
        ? '#f43f5e'
        : status === 'away'
          ? '#f59e0b'
          : null;

  return (
    <span className={`relative inline-flex ${className}`} style={flavorVars}>
      <span
        className={`jelly-surface jelly-hover-wobble inline-flex items-center justify-center font-display font-bold ${
          AVATAR_SIZES[size] || AVATAR_SIZES.md
        }`}
        style={{
          borderRadius: '34%',
          boxShadow:
            'inset 0 2px 3px rgba(255,255,255,0.82), inset 0 -6px 10px color-mix(in srgb, var(--jelly-glow) 55%, transparent), 0 4px 12px var(--jelly-shadow)',
        }}
      >
        <span className="jelly-content">{emoji || initials}</span>
      </span>
      {statusColor && (
        <span
          aria-label={`Status: ${status}`}
          className="absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full border-2 border-white shadow-sm"
          style={{ backgroundColor: statusColor }}
        />
      )}
    </span>
  );
}
