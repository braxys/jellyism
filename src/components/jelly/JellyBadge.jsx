import React from 'react';
import { X } from 'lucide-react';
import { FLAVORS } from '../../utils/flavorEngine.js';
import { useJellyPop } from '../../hooks/useJellyPop.js';
import { useJellyBounce } from '../../hooks/useJellyBounce.js';

export function JellyBadge({
  children,
  variant = 'juicy',
  flavor,
  dot = false,
  size = 'md',
  onDismiss,
  className = '',
  style = {},
}) {
  const { triggerPop } = useJellyPop();
  const { bounceClass, triggerBounce } = useJellyBounce({
    ignoreInteractiveChildren: true,
    durationMs: 620,
  });

  const preset = flavor && FLAVORS[flavor] ? FLAVORS[flavor] : null;
  const flavorVars = preset
    ? {
        '--jelly-primary': preset.fill,
        '--jelly-light': preset.light,
        '--jelly-deep': preset.deep,
        '--jelly-glow': preset.glow,
        '--jelly-shadow': `${preset.fill}38`,
        '--jelly-on-primary': preset.label,
        '--jelly-tint': `${preset.fill}22`,
      }
    : {};

  const sizeClass = size === 'sm' ? 'px-2.5 py-0.5 text-[11px]' : 'px-3.5 py-1 text-xs';
  const variantClass =
    variant === 'soda'
      ? 'jelly-surface jelly-surface-soda'
      : variant === 'outline'
        ? 'jelly-surface jelly-surface-outline'
        : 'jelly-surface';

  return (
    <span
      onClick={triggerBounce}
      style={{
        borderRadius: 999,
        boxShadow:
          variant === 'juicy'
            ? 'inset 0 1px 2px rgba(255,255,255,0.44), inset 0 -4px 8px color-mix(in srgb, var(--jelly-glow) 34%, transparent), 0 3px 10px -3px var(--jelly-shadow)'
            : undefined,
        ...flavorVars,
        ...style,
      }}
      className={`jelly-hover-wobble inline-flex cursor-pointer items-center gap-1.5 rounded-full font-sans font-bold tracking-wide ${variantClass} ${sizeClass} ${bounceClass} ${className}`}
    >
      <span className="jelly-content inline-flex items-center gap-1.5">
        {dot && (
          <span
            className="h-2 w-2 rounded-full animate-pulse"
            style={{
              backgroundColor: variant === 'juicy' ? 'currentColor' : 'var(--jelly-primary)',
            }}
          />
        )}
        <span>{children}</span>
        {onDismiss && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              triggerPop(e, preset?.fill, 5);
              onDismiss();
            }}
            aria-label="Remove badge"
            className="ml-0.5 inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-full border-0 bg-white/30 p-0 text-current transition hover:bg-white/55"
          >
            <X size={10} strokeWidth={3} />
          </button>
        )}
      </span>
    </span>
  );
}
