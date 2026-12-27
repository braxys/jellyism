import React, { useState } from 'react';
import { JellyText } from '../components/JellyText.jsx';
import { JellyBadge, JellyCard, JellyCheckbox } from '../components/jelly/index.js';

const LAYERS = [
  { key: 'fill', label: '1. Translucent Juicy Fill', desc: 'Semi-transparent diagonal gradient tinted by the active fruit flavor.' },
  { key: 'blur', label: '2. Backdrop Refraction', desc: 'Blur + saturate pulls soft background color through the gel.' },
  { key: 'glow', label: '3. Subsurface Inner Glow', desc: 'Soft inner glow along the bottom curve makes light feel gently diffused inside.' },
  { key: 'gloss', label: '4. Delicate Satin Glint', desc: 'Thin curved highlight stroke and tiny dewdrop. Soft, never harsh plastic.' },
  { key: 'shadow', label: '5. Colored Caustic Shadow', desc: 'Soft flavor-colored drop shadow instead of muddy flat gray/black.' },
];

const PRINCIPLES = [
  { index: '01', title: 'Fun with Purpose', body: 'Playful motion and soft shimmer reward real user actions without noisy chaos.' },
  { index: '02', title: 'Volume Preserved', body: 'When a jelly surface gets shorter on press (scaleY < 1), it widens (scaleX > 1) just like real gelatin.' },
  { index: '03', title: 'Crisp Legibility', body: 'Text always sits above soft gloss highlights and never inside SVG goo blur filters.' },
  { index: '04', title: 'Accessible Joy', body: 'WCAG contrast checks, native keyboard controls, and graceful Reduced Motion fallbacks.' },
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
        <h1 className="m-0 font-display text-4xl font-normal sm:text-5xl" style={{ color: 'var(--ink)' }}>
          <JellyText text="What is Jellyism?" />
        </h1>
        <p className="m-0 max-w-2xl text-base leading-relaxed font-medium" style={{ color: 'var(--ink-muted)' }}>
          Jellyism is an open UI design language where surfaces look <strong>soft, translucent,
          and velvety like fruit jelly</strong>, with subtle and controlled elastic feedback.
        </p>
      </header>

      {/* Interactive 5-Layer Dissector */}
      <JellyCard>
        <div className="grid gap-6">
          <div>
            <h2 className="m-0 font-display text-2xl font-normal" style={{ color: 'var(--ink)' }}>
              Interactive 5-Layer Material Dissector
            </h2>
            <p className="mt-1 mb-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
              Toggle each checkbox to inspect how every layer contributes to soft gelatin depth.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
            {/* Live Cube Stage */}
            <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-3xl jelly-dot-grid p-8" style={{ background: 'var(--mold-bg)' }}>
              <span
                className="pointer-events-none absolute top-4 left-6 h-32 w-32 rounded-full blur-xl"
                style={{ background: 'var(--jelly-secondary)', opacity: 0.58 }}
              />
              <span
                className="pointer-events-none absolute right-6 bottom-4 h-36 w-36 rounded-full blur-xl"
                style={{ background: '#38bdf8', opacity: 0.5 }}
              />

              <div
                className="relative z-10 flex h-36 w-56 items-center justify-center font-display text-3xl font-normal transition-all duration-300"
                style={{
                  borderRadius: 34,
                  border: active.gloss
                    ? '1.5px solid color-mix(in srgb, var(--jelly-primary) 26%, rgba(255,255,255,0.52))'
                    : '1.5px solid var(--glass-outline)',
                  background: active.fill
                    ? 'linear-gradient(155deg, color-mix(in srgb, var(--jelly-light) 86%, transparent), color-mix(in srgb, var(--jelly-primary) 76%, transparent) 55%, color-mix(in srgb, var(--jelly-deep) 82%, transparent))'
                    : 'rgba(180, 180, 200, 0.25)',
                  backdropFilter: active.blur ? 'blur(12px) saturate(1.4)' : 'none',
                  WebkitBackdropFilter: active.blur ? 'blur(12px) saturate(1.4)' : 'none',
                  color: active.fill ? 'var(--jelly-on-primary)' : 'var(--ink)',
                  boxShadow: [
                    active.glow
                      ? 'inset 0 2px 3px rgba(255,255,255,0.44), inset 0 -10px 18px color-mix(in srgb, var(--jelly-glow) 38%, transparent)'
                      : '',
                    active.shadow
                      ? '0 6px 0 color-mix(in srgb, var(--jelly-deep) 68%, transparent), 0 16px 28px -6px var(--jelly-shadow)'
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
                      className="pointer-events-none absolute top-2.5 left-6 h-2 w-24 rounded-full blur-[0.7px]"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(255,255,255,0.56), transparent)',
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 right-7 h-2 w-2 rounded-full bg-white/48 blur-[0.5px]"
                    />
                  </>
                )}
                <span className="relative z-10">Jelly</span>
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
        </div>
      </JellyCard>

      {/* Core Principles — clean numbered editorial cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {PRINCIPLES.map((p) => (
          <JellyCard key={p.index}>
            <div className="grid gap-2">
              <span
                className="font-mono text-xs font-bold"
                style={{ color: 'var(--jelly-primary)' }}
              >
                {p.index}
              </span>
              <h3 className="m-0 font-display text-xl font-normal" style={{ color: 'var(--ink)' }}>
                {p.title}
              </h3>
              <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
                {p.body}
              </p>
            </div>
          </JellyCard>
        ))}
      </div>

      {/* Style Comparison Table */}
      <section className="grid gap-3">
        <h2 className="m-0 font-display text-2xl font-normal" style={{ color: 'var(--ink)' }}>
          Jellyism vs Neighboring UI Styles
        </h2>
        <JellyCard className="overflow-x-auto p-0">
          <table className="w-full min-w-[580px] border-collapse text-left text-sm">
            <thead>
              <tr
                className="border-b font-mono text-[11px] uppercase"
                style={{ borderColor: 'var(--glass-outline)', color: 'var(--ink-subtle)' }}
              >
                <th className="px-5 py-3.5">Style</th>
                <th className="px-5 py-3.5">Surface</th>
                <th className="px-5 py-3.5">Lighting</th>
                <th className="px-5 py-3.5">Interaction Feel</th>
                <th className="px-5 py-3.5">Contrast</th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  style: 'Jellyism',
                  surface: 'Translucent fruit-tinted gel',
                  lighting: 'Satin top glint + inner glow + colored shadow',
                  motion: 'Restrained volume-preserving spring give',
                  contrast: 'Tested >= 4.5:1 across all presets',
                  highlight: true,
                },
                {
                  style: 'Claymorphism',
                  surface: 'Opaque matte puffy shapes',
                  lighting: 'Soft dual inner shadows',
                  motion: 'Usually static',
                  contrast: 'Depends on fill lightness',
                },
                {
                  style: 'Glassmorphism',
                  surface: 'Frosted neutral glass pane',
                  lighting: 'Backdrop blur + thin white rim',
                  motion: 'Rigid fade or lift',
                  contrast: 'Sensitive to busy backgrounds',
                },
                {
                  style: 'Neumorphism',
                  surface: 'Monochrome extruded plastic',
                  lighting: 'Opposing light/dark outer shadows',
                  motion: 'Subtle shadow inversion',
                  contrast: 'Often low without strong borders',
                },
              ].map((row) => (
                <tr
                  key={row.style}
                  className="border-b last:border-b-0"
                  style={{
                    borderColor: 'var(--glass-outline)',
                    background: row.highlight ? 'var(--jelly-tint)' : 'transparent',
                  }}
                >
                  <td
                    className="px-5 py-3.5 font-display text-base font-normal"
                    style={{ color: row.highlight ? 'var(--jelly-primary)' : 'var(--ink)' }}
                  >
                    {row.style}
                  </td>
                  <td className="px-5 py-3.5 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    {row.surface}
                  </td>
                  <td className="px-5 py-3.5 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    {row.lighting}
                  </td>
                  <td className="px-5 py-3.5 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    {row.motion}
                  </td>
                  <td className="px-5 py-3.5 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    {row.contrast}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </JellyCard>
      </section>
    </div>
  );
}
