import React, { useState } from 'react';
import { JellyBadge, JellyCard, JellyCheckbox } from '../components/jelly/index.js';

const LAYERS = [
  { key: 'fill', label: '1. Translucent Juicy Fill', desc: 'Semi-transparent diagonal gradient tinted by the active fruit flavor.' },
  { key: 'blur', label: '2. Backdrop Refraction', desc: 'Blur + saturate pulls soft background color through the gel.' },
  { key: 'glow', label: '3. Subsurface Inner Glow', desc: 'Bright inner glow along the bottom curve makes light feel trapped inside.' },
  { key: 'gloss', label: '4. Specular Gloss Pill & Sparkle', desc: 'Curved white pill highlight + crisp sparkle dot at top-left.' },
  { key: 'shadow', label: '5. Colored Caustic Shadow', desc: 'Soft flavor-colored drop shadow instead of muddy flat gray/black.' },
];

export function IntroductionPage() {
  const [active, setActive] = useState({
    fill: true,
    blur: true,
    glow: true,
    gloss: true,
    shadow: true,
  });

  const toggle = (key) => setActive((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="grid gap-8">
      <header className="grid gap-3">
        <JellyBadge size="sm" dot className="w-fit">Getting Started</JellyBadge>
        <h1 className="m-0 font-display text-4xl font-bold sm:text-5xl" style={{ color: 'var(--ink)' }}>
          What is Jellyism?
        </h1>
        <p className="m-0 max-w-2xl text-base leading-relaxed font-medium" style={{ color: 'var(--ink-muted)' }}>
          Jellyism is an open UI design language where surfaces look <strong>soft, translucent,
          and glossy like fruit jelly</strong> — and respond to every hover, press, and toggle with
          <strong> volume-preserving elastic bounce</strong>.
        </p>
      </header>

      {/* Interactive 5-Layer Dissector */}
      <JellyCard className="grid gap-6">
        <div>
          <h2 className="m-0 font-display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
            Interactive 5-Layer Material Dissector
          </h2>
          <p className="mt-1 mb-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
            Toggle each checkbox to watch a plain rectangle transform into convincing translucent
            candy jelly.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
          {/* Live Cube Stage */}
          <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-3xl jelly-dot-grid p-8" style={{ background: 'var(--mold-bg)' }}>
            {/* Colorful blobs behind to demonstrate refraction */}
            <span
              className="pointer-events-none absolute top-4 left-6 h-32 w-32 rounded-full blur-xl"
              style={{ background: 'var(--jelly-secondary)', opacity: 0.7 }}
            />
            <span
              className="pointer-events-none absolute right-6 bottom-4 h-36 w-36 rounded-full blur-xl"
              style={{ background: '#38bdf8', opacity: 0.65 }}
            />

            <div
              className="relative z-10 flex h-36 w-56 items-center justify-center font-display text-2xl font-bold transition-all duration-300"
              style={{
                borderRadius: 34,
                border: active.gloss
                  ? '2px solid rgba(255,255,255,0.78)'
                  : '1.5px solid var(--glass-outline)',
                background: active.fill
                  ? 'linear-gradient(155deg, color-mix(in srgb, var(--jelly-light) 86%, transparent), color-mix(in srgb, var(--jelly-primary) 76%, transparent) 55%, color-mix(in srgb, var(--jelly-deep) 82%, transparent))'
                  : 'rgba(180, 180, 200, 0.25)',
                backdropFilter: active.blur ? 'blur(14px) saturate(1.7)' : 'none',
                WebkitBackdropFilter: active.blur ? 'blur(14px) saturate(1.7)' : 'none',
                color: active.fill ? 'var(--jelly-on-primary)' : 'var(--ink)',
                boxShadow: [
                  active.glow
                    ? 'inset 0 3px 4px rgba(255,255,255,0.8), inset 0 -14px 22px color-mix(in srgb, var(--jelly-glow) 68%, transparent)'
                    : '',
                  active.shadow
                    ? '0 8px 0 color-mix(in srgb, var(--jelly-deep) 78%, transparent), 0 20px 36px -4px var(--jelly-shadow)'
                    : '',
                ]
                  .filter(Boolean)
                  .join(', ') || 'none',
              }}
            >
              {active.gloss && (
                <>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2.5 left-5 h-7 w-28 -rotate-2 rounded-full"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(255,255,255,0.92), rgba(255,255,255,0.12))',
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3.5 right-6 h-3.5 w-3.5 rounded-full bg-white/85"
                  />
                </>
              )}
              <span className="relative z-10">Jelly!</span>
            </div>
          </div>

          <div className="grid gap-3">
            {LAYERS.map((layer) => (
              <JellyCheckbox
                key={layer.key}
                checked={active[layer.key]}
                onChange={() => toggle(layer.key)}
                label={layer.label}
                description={layer.desc}
              />
            ))}
          </div>
        </div>
      </JellyCard>

      {/* Core Principles */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          { title: '✨ Fun with Purpose', body: 'Playful bounce and sparkle reward real user actions — never noisy chaos.' },
          { title: '🫧 Volume Preserved', body: 'When a jelly surface gets shorter on press (scaleY < 1), it widens (scaleX > 1) just like real gelatin.' },
          { title: '📖 Crisp Legibility', body: 'Text always sits above gloss highlights and never inside SVG goo blur filters.' },
          { title: '♿ Accessible Joy', body: 'WCAG contrast checks, native keyboard controls, and graceful Reduced Motion fallbacks.' },
        ].map((p) => (
          <JellyCard key={p.title}>
            <h3 className="m-0 font-display text-lg font-bold" style={{ color: 'var(--ink)' }}>
              {p.title}
            </h3>
            <p className="mt-1.5 mb-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
              {p.body}
            </p>
          </JellyCard>
        ))}
      </div>
    </div>
  );
}
