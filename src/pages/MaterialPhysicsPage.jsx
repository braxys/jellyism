import React, { useState } from 'react';
import { SPEED_LIST } from '../utils/flavorEngine.js';
import { JellyText } from '../components/JellyText.jsx';
import { JellyBadge, JellyCard } from '../components/jelly/index.js';

export function MaterialPhysicsPage() {
  const [pressedId, setPressedId] = useState(null);

  return (
    <div className="grid gap-8">
      <header className="grid gap-3">
        <JellyBadge size="sm" flavor="matcha" className="w-fit">Motion Grammar</JellyBadge>
        <h1 className="m-0 font-display text-4xl font-normal sm:text-5xl" style={{ color: 'var(--ink)' }}>
          <JellyText text="Material & Physics" />
        </h1>
        <p className="m-0 max-w-2xl text-base font-medium" style={{ color: 'var(--ink-muted)' }}>
          Great jelly motion feels elastic, not sluggish. Press and release each cube below to
          compare our four canonical spring curves.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {SPEED_LIST.map((preset) => {
          const isDown = pressedId === preset.id;
          const sx = (1 + 0.085 * preset.wobbleScale).toFixed(2);
          const sy = (1 - 0.075 * preset.wobbleScale).toFixed(2);

          return (
            <JellyCard key={preset.id} className="grid gap-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="m-0 font-display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
                    {preset.label}
                  </h2>
                  <p className="mt-1 mb-0 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                    {preset.description}
                  </p>
                </div>
                <JellyBadge variant="soda" size="sm">
                  {preset.releaseMs}ms
                </JellyBadge>
              </div>

              <div
                className="flex h-36 items-center justify-center rounded-2xl jelly-dot-grid"
                style={{ background: 'var(--mold-bg)' }}
              >
                <button
                  type="button"
                  onPointerDown={() => setPressedId(preset.id)}
                  onPointerUp={() => setPressedId(null)}
                  onPointerLeave={() => setPressedId(null)}
                  className="jelly-surface h-20 w-40 cursor-pointer font-display text-lg font-bold select-none"
                  style={{
                    borderRadius: 26,
                    transform: isDown ? `translateY(4px) scale(${sx}, ${sy})` : 'scale(1, 1)',
                    transition: `transform ${isDown ? preset.pressMs : preset.releaseMs}ms ${
                      isDown ? 'ease-out' : preset.curve
                    }`,
                  }}
                >
                  <span className="jelly-content">Squish me!</span>
                </button>
              </div>

              <div
                className="rounded-xl p-3 font-mono text-[11px]"
                style={{ background: 'var(--code-bg)', color: 'var(--code-ink)' }}
              >
                press: {preset.pressMs}ms · release: {preset.releaseMs}ms · {preset.curve}
              </div>
            </JellyCard>
          );
        })}
      </div>

      <JellyCard className="grid gap-3">
        <h2 className="m-0 font-display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
          Volume Preservation Rule
        </h2>
        <p className="m-0 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
          Real gelatin is incompressible: when you squash it vertically by <strong>8%</strong> (
          <code>scaleY(0.92)</code>), it bulges horizontally by roughly <strong>9%</strong> (
          <code>scaleX(1.09)</code>) so <code>scaleX × scaleY ≈ 1.00</code>. Because transforms run
          on the GPU compositor, neighboring layout elements never jump!
        </p>
      </JellyCard>
    </div>
  );
}
