import React, { useState } from 'react';
import { FLAVORS } from '../../utils/flavorEngine.js';
import { useJelly } from '../../context/JellyContext.jsx';
import { useJellyPop } from '../../hooks/useJellyPop.js';
import { useJellyTilt } from '../../hooks/useJellyTilt.js';
import { playSquish, playPop } from '../../utils/jellySound.js';

const SIZES = {
  sm: 'px-4 py-2 text-xs gap-1.5 min-h-[36px]',
  md: 'px-6 py-3 text-sm gap-2 min-h-[46px]',
  lg: 'px-8 py-4 text-base gap-2.5 min-h-[56px]',
};

export function JellyButton({
  children,
  variant = 'juicy',
  size = 'md',
  flavor,
  wobble = true,
  magnetic = false,
  pop,
  disabled = false,
  className = '',
  onClick,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onPointerCancel,
  onKeyDown,
  onKeyUp,
  type = 'button',
  style = {},
  ...props
}) {
  const { reducedMotion, soundEnabled } = useJelly();
  const { triggerPop } = useJellyPop();
  const { ref: tiltRef, handlers: tiltHandlers } = useJellyTilt({ maxTilt: 9, maxPull: 4 });
  const [isPressed, setIsPressed] = useState(false);

  const shouldPop = pop ?? variant === 'juicy';
  const preset = flavor && FLAVORS[flavor] ? FLAVORS[flavor] : null;

  const flavorVars = preset
    ? {
        '--jelly-primary': preset.fill,
        '--jelly-light': preset.light,
        '--jelly-deep': preset.deep,
        '--jelly-glow': preset.glow,
        '--jelly-secondary': preset.secondary,
        '--jelly-shadow': `${preset.fill}5c`,
        '--jelly-on-primary': preset.label,
        '--jelly-tint': `${preset.fill}26`,
      }
    : {};

  const variantClass =
    variant === 'soda'
      ? 'jelly-surface jelly-surface-soda'
      : variant === 'outline'
        ? 'jelly-surface jelly-surface-outline'
        : variant === 'ghost'
          ? 'rounded-[var(--jelly-radius)] bg-transparent text-[var(--ink)] hover:bg-[var(--jelly-tint)] border border-transparent'
          : 'jelly-surface';

  const handlePressStart = (event) => {
    if (disabled) return;
    setIsPressed(true);
    if (soundEnabled) playSquish();
    onPointerDown?.(event);
  };

  const handlePressEnd = (event) => {
    setIsPressed(false);
    onPointerUp?.(event);
  };

  const handleClick = (event) => {
    if (disabled) return;
    if (shouldPop) triggerPop(event, preset?.fill, 7);
    if (soundEnabled && !shouldPop) playPop();
    onClick?.(event);
  };

  return (
    <button
      ref={magnetic ? tiltRef : undefined}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      onPointerDown={handlePressStart}
      onPointerUp={handlePressEnd}
      onPointerCancel={(e) => {
        setIsPressed(false);
        onPointerCancel?.(e);
      }}
      onPointerMove={magnetic && !disabled ? tiltHandlers.onPointerMove : undefined}
      onPointerLeave={(e) => {
        setIsPressed(false);
        if (magnetic) tiltHandlers.onPointerLeave();
        onPointerLeave?.(e);
      }}
      onKeyDown={(e) => {
        if (!disabled && (e.key === ' ' || e.key === 'Enter')) setIsPressed(true);
        onKeyDown?.(e);
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') setIsPressed(false);
        onKeyUp?.(e);
      }}
      style={{ ...flavorVars, ...style }}
      className={`group relative inline-flex select-none items-center justify-center border-0 bg-transparent p-0 font-display font-semibold tracking-tight ${
        disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
      } ${wobble && !disabled ? 'jelly-hover-wobble' : ''} ${
        magnetic && !disabled ? 'jelly-tilt-target' : ''
      } ${isPressed ? 'is-pressed' : ''} ${className}`}
      {...props}
    >
      <span
        className={`jelly-wobble-shell inline-flex w-full items-center justify-center transition-transform ${variantClass} ${
          SIZES[size] || SIZES.md
        } ${magnetic ? 'jelly-spotlight' : ''} ${isPressed ? 'is-pressed-visual' : ''}`}
        style={{
          transform:
            isPressed && !reducedMotion
              ? 'translateY(3px) scale(var(--jelly-squish-x, 1.09), var(--jelly-squish-y, 0.91))'
              : undefined,
          transitionDuration: isPressed ? 'var(--jelly-press-ms, 95ms)' : 'var(--jelly-release-ms, 520ms)',
          transitionTimingFunction: isPressed ? 'ease-out' : 'var(--jelly-spring)',
        }}
      >
        <span className="jelly-content inline-flex items-center justify-center gap-2 whitespace-nowrap">
          {children}
        </span>
      </span>
    </button>
  );
}
