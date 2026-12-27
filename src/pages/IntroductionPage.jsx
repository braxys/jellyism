import React, { useState } from 'react';
import { Accessibility, BookOpen, Droplets, Sparkles } from 'lucide-react';
import { useJellyBounce } from '../hooks/useJellyBounce.js';
import { JellyText } from '../components/JellyText.jsx';
import { JellyBadge, JellyCard, JellyCheckbox } from '../components/jelly/index.js';

const LAYERS = [
  { key: 'fill', label: '1. Translucent Juicy Fill', desc: 'Semi-transparent diagonal gradient tinted by the active fruit flavor.' },
  { key: 'blur', label: '2. Backdrop Refraction', desc: 'Blur + saturate pulls soft background color through the gel.' },
  { key: 'glow', label: '3. Subsurface Inner Glow', desc: 'Soft inner glow along the bottom curve makes light feel gently diffused inside.' },
  { key: 'gloss', label: '4. Delicate Satin Glint', desc: 'Thin curved highlight stroke + tiny dewdrop — soft, never harsh plastic.' },
  { key: 'shadow', label: '5. Colored Caustic Shadow', desc: 'Soft flavor-colored drop shadow instead of muddy flat gray/black.' },
];

const PRINCIPLES = [
  { Icon: Sparkles, title: 'Fun with Purpose', body: 'Playful bounce and soft shimmer reward real user actions — never noisy chaos.' },
  { Icon: Droplets, title: 'Volume Preserved', body: 'When a jelly surface gets shorter on press (scaleY < 1), it widens (scaleX > 1) just like real gelatin.' },
  { Icon: BookOpen, title: 'Crisp Legibility', body: 'Text always sits above soft gloss highlights and never inside SVG goo blur filters.' },
  { Icon: Accessibility, title: 'Accessible Joy', body: 'WCAG contrast checks, native keyboard controls, and graceful Reduced Motion fallbacks.' },
];

export function IntroductionPage() {
  const [active, setActive] = useState({
    fill: true,
    blur: true,
    glow: true,
    gloss: true,
    shadow: true,
  });

  const { bounceClass, triggerBounce } = useJellyBounce({
    pop: true,
    popCount: 7,
    sound: 'squish',
    animationClass: 'animate-jelly-blob-boing',
    durationMs: 780,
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
          and velvety like fruit jelly</strong> — and respond to every hover, press, and click with
          <strong> volume-preserving elastic bounce</strong>.
        </p>
      </header>

      {/* Interactive 5-Layer Dissector */}
      <JellyCard className="grid gap-6">
        <div>
          <h2 className="m-0 font-display text-2xl font-normal" style={{ color: 'var(--ink)' }}>
            Interactive 5-Layer Material Dissector
          </h2>
          <p className="mt-1 mb-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
            Toggle each checkbox and click the jelly cube to feel how every layer contributes to soft gelatin depth.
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

            <button
              type="button"
              onClick={triggerBounce}
              className={`relative z-10 flex h-36 w-56 cursor-pointer items-center justify-center font-display text-3xl font-normal transition-all duration-300 ${bounceClass}`}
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
              <span className="relative z-10">Jelly!</span>
            </button>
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

      {/* Core Principles — clean Lucide icons, zero emojis */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {PRINCIPLES.map(({ Icon, title, body }) => (
          <JellyCard key={title} className="grid gap-2">
            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl"
              style={{ background: 'var(--jelly-tint)', color: 'var(--jelly-primary)' }}
            >
              <Icon size={20} strokeWidth={2.2} />
            </span>
            <h3 className="m-0 font-display text-xl font-normal" style={{ color: 'var(--ink)' }}>
              {title}
            </h3>
            <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
              {body}
            </p>
          </JellyCard>
        ))}
      </div>
    </div>
  );
}
