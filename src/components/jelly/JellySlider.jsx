import React, { useId, useState } from 'react';
import { useJelly } from '../../context/JellyContext.jsx';

export function JellySlider({
  label,
  min = 0,
  max = 100,
  step = 1,
  value: controlledValue,
  defaultValue = 50,
  onChange,
  unit = '',
  showBubble = true,
  className = '',
}) {
  const id = useId();
  const { reducedMotion } = useJelly();
  const [internal, setInternal] = useState(defaultValue);
  const [dragging, setDragging] = useState(false);

  const value = controlledValue !== undefined ? controlledValue : internal;
  const pct = max === min ? 0 : Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

  const handleChange = (e) => {
    const next = Number(e.target.value);
    if (controlledValue === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <div className={`grid gap-2 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        {label && (
          <label
            htmlFor={id}
            className="font-sans text-sm font-bold"
            style={{ color: 'var(--ink)' }}
          >
            {label}
          </label>
        )}
        <span
          className="rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold"
          style={{
            background: 'var(--jelly-tint)',
            color: 'var(--ink)',
          }}
        >
          {value}
          {unit}
        </span>
      </div>

      <div className="relative flex h-9 items-center">
        {/* Track mold */}
        <div
          className="jelly-mold relative h-4 w-full overflow-hidden rounded-full"
          style={{ borderRadius: 999 }}
        >
          {/* Liquid fill */}
          <div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              width: `${pct}%`,
              background:
                'linear-gradient(90deg, var(--jelly-light), var(--jelly-primary) 75%, var(--jelly-deep))',
              boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.6)',
              transition: dragging ? 'none' : 'width 120ms ease-out',
            }}
          >
            <div
              className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-jelly-shimmer"
            />
          </div>
        </div>

        {/* Floating value pill when dragging */}
        {showBubble && dragging && (
          <div
            className="animate-jelly-bounce-in pointer-events-none absolute -top-8 z-20 -translate-x-1/2 rounded-full border border-white/80 px-2.5 py-0.5 font-mono text-[11px] font-bold shadow-md"
            style={{
              left: `${pct}%`,
              background: 'var(--jelly-primary)',
              color: 'var(--jelly-on-primary)',
            }}
          >
            {value}
            {unit}
          </div>
        )}

        {/* Glossy jelly bubble thumb (softened satin highlight) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 z-10 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/60"
          style={{
            left: `${pct}%`,
            background:
              'radial-gradient(circle at 35% 30%, var(--jelly-light) 0%, var(--jelly-primary) 62%, var(--jelly-deep) 100%)',
            boxShadow: '0 4px 10px var(--jelly-shadow), inset 0 -2px 5px rgba(0,0,0,0.12)',
            transform: `translate(-50%, -50%) scale(${
              dragging && !reducedMotion ? '1.22, 0.86' : '1, 1'
            })`,
            transition: dragging
              ? 'transform 120ms ease-out'
              : 'left 120ms ease-out, transform 420ms var(--jelly-boing)',
          }}
        >
          <span className="absolute top-1.5 left-1.5 h-1.5 w-2 -rotate-20 rounded-full bg-white/50" />
        </div>

        {/* Accessible native range input overlay */}
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          onPointerDown={() => setDragging(true)}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          onBlur={() => setDragging(false)}
          className="jelly-native-range absolute inset-0 z-20 h-full w-full opacity-0"
        />
      </div>
    </div>
  );
}
