import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  Heart,
  Music2,
  Palette,
  Pause,
  Play,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { FLAVOR_LIST } from '../utils/flavorEngine.js';
import { useJelly } from '../context/JellyContext.jsx';
import { JellyMascot } from '../components/JellyMascot.jsx';
import {
  JellyAvatar,
  JellyBadge,
  JellyButton,
  JellyCard,
  JellyInput,
  JellyProgress,
  JellySlider,
  JellySwitch,
  JellyTabs,
  useJellyToast,
} from '../components/jelly/index.js';
import { Footer } from '../components/layout/Footer.jsx';

const MARQUEE_ITEMS = [
  '🍓 Strawberry Pop',
  '✨ 5-Layer Translucent Gloss',
  '🍵 Matcha Lime',
  '🫧 Bubble Pop Clicks',
  '🫐 Blueberry Soda',
  '🧲 Magnetic 3D Tilt',
  '🍑 Peach Mango',
  '💧 SVG Gooey Morph',
  '🍇 Grape Gummy',
  '🎧 Optional Bloop FX',
];

function StyleComparisonCard({ type, title, subtitle, desc, isJelly }) {
  const [pressed, setPressed] = useState(false);

  if (isJelly) {
    return (
      <JellyCard
        variant="juicy"
        magnetic
        interactive
        className="flex h-full flex-col justify-between"
      >
        <div>
          <span className="mb-3 inline-flex rounded-full bg-white/40 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase">
            {subtitle}
          </span>
          <h3 className="m-0 font-display text-2xl font-bold">{title}</h3>
          <p className="mt-2 mb-0 text-sm font-semibold opacity-90">{desc}</p>
        </div>
        <div className="mt-5 flex items-center gap-2 font-display text-xs font-bold">
          <Sparkles size={14} /> Press &amp; hover me!
        </div>
      </JellyCard>
    );
  }

  return (
    <div
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      className="flex h-full flex-col justify-between p-6 transition-all"
      style={
        type === 'flat'
          ? {
              borderRadius: 12,
              background: 'var(--glass-bg-strong)',
              border: '1px solid var(--glass-outline)',
              color: 'var(--ink)',
            }
          : type === 'glass'
            ? {
                borderRadius: 18,
                background: 'rgba(255,255,255,0.22)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.45)',
                color: 'var(--ink)',
              }
            : {
                borderRadius: 24,
                background: 'var(--canvas-2)',
                boxShadow:
                  'inset 0 -6px 10px rgba(43,27,61,0.08), inset 0 6px 10px rgba(255,255,255,0.6), 0 8px 18px rgba(43,27,61,0.08)',
                color: 'var(--ink)',
                transform: pressed ? 'scale(0.985)' : undefined,
              }
      }
    >
      <div>
        <span
          className="mb-3 inline-flex rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase"
          style={{ background: 'var(--mold-bg)', color: 'var(--ink-muted)' }}
        >
          {subtitle}
        </span>
        <h3 className="m-0 font-display text-2xl font-bold">{title}</h3>
        <p className="mt-2 mb-0 text-sm font-medium" style={{ color: 'var(--ink-muted)' }}>
          {desc}
        </p>
      </div>
      <div className="mt-5 font-mono text-[11px]" style={{ color: 'var(--ink-subtle)' }}>
        No elastic feedback
      </div>
    </div>
  );
}

export function HomePage() {
  const { flavor, setFlavor } = useJelly();
  const { showToast } = useJellyToast();

  const [heroSwitch, setHeroSwitch] = useState(true);
  const [heroSquish, setHeroSquish] = useState(72);
  const [playing, setPlaying] = useState(true);
  const [songProgress, setSongProgress] = useState(44);
  const [mood, setMood] = useState('happy');
  const [likes, setLikes] = useState(128);

  useEffect(() => {
    if (!playing) return undefined;
    const id = window.setInterval(() => {
      setSongProgress((p) => (p >= 100 ? 0 : p + 1));
    }, 450);
    return () => window.clearInterval(id);
  }, [playing]);

  return (
    <div className="relative z-10">
      {/* HERO */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pt-12 pb-16 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:pt-16">
        <div className="grid gap-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <JellyBadge dot>v2.0 Open Reference</JellyBadge>
            <JellyBadge variant="soda" flavor="blueberry">
              12 Interactive Components
            </JellyBadge>
          </div>

          <h1
            className="m-0 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
            style={{ color: 'var(--ink)' }}
          >
            Interfaces that{' '}
            <span
              className="inline-block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, var(--jelly-primary) 0%, var(--jelly-secondary) 100%)',
              }}
            >
              squish, gloss
            </span>{' '}
            &amp; bounce.
          </h1>

          <p
            className="m-0 max-w-xl text-base font-semibold leading-relaxed sm:text-lg"
            style={{ color: 'var(--ink-muted)' }}
          >
            <strong>Jellyism</strong> is a playful design language and copy-paste documentation site
            for translucent, candy-glossy, spring-physics UI components — built to feel irresistibly
            tactile and joyful.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link to="/docs/components" className="no-underline">
              <JellyButton size="lg" magnetic>
                <span>Browse Components</span>
                <ArrowRight size={18} />
              </JellyButton>
            </Link>
            <Link to="/docs/flavors" className="no-underline">
              <JellyButton size="lg" variant="soda">
                <Palette size={18} />
                <span>Flavor Customizer</span>
              </JellyButton>
            </Link>
          </div>

          {/* Quick Flavor Selector Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="font-mono text-xs font-semibold" style={{ color: 'var(--ink-subtle)' }}>
              Try a flavor:
            </span>
            {FLAVOR_LIST.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFlavor(f.id)}
                className={`jelly-hover-wobble inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-display text-xs font-semibold transition ${
                  flavor === f.id ? 'scale-105 shadow-md' : 'opacity-80 hover:opacity-100'
                }`}
                style={{
                  background: flavor === f.id ? f.fill : 'var(--glass-bg)',
                  color: flavor === f.id ? f.label : 'var(--ink)',
                  borderColor: flavor === f.id ? 'rgba(255,255,255,0.9)' : 'var(--glass-outline)',
                }}
              >
                <span>{f.emoji}</span>
                <span>{f.shortName}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Hero Interactive Toy Stage */}
        <div className="relative">
          <JellyCard magnetic className="overflow-visible p-6 sm:p-8">
            <div className="relative flex flex-col items-center gap-5">
              {/* Mascot floating greeting */}
              <div className="flex flex-col items-center gap-2">
                <JellyMascot size="xl" showBubble />
                <span
                  className="rounded-full px-3 py-1 font-mono text-[11px] font-bold"
                  style={{ background: 'var(--jelly-tint)', color: 'var(--ink-muted)' }}
                >
                  Poke Jelli! She tracks your cursor 👀
                </span>
              </div>

              {/* Mini live controls */}
              <div className="grid w-full gap-4 pt-2">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <JellyButton
                    size="sm"
                    magnetic
                    onClick={() => {
                      setLikes((n) => n + 1);
                      showToast({
                        tone: 'success',
                        title: 'Boing! +1 Squish',
                        description: `You popped Jelli ${likes + 1} times!`,
                      });
                    }}
                  >
                    <Heart size={15} fill="currentColor" /> Squish ({likes})
                  </JellyButton>
                  <JellySwitch
                    checked={heroSwitch}
                    onChange={setHeroSwitch}
                    label={heroSwitch ? 'Goo ON' : 'Goo OFF'}
                  />
                </div>

                <JellySlider
                  label="Bounce Feel"
                  value={heroSquish}
                  onChange={setHeroSquish}
                  unit="%"
                />
              </div>
            </div>
          </JellyCard>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="relative overflow-hidden py-5" aria-label="Jellyism highlights">
        <div
          className="border-y py-3.5 backdrop-blur-md"
          style={{
            borderColor: 'var(--glass-outline)',
            background: 'color-mix(in srgb, var(--glass-bg) 70%, transparent)',
          }}
        >
          <div className="animate-jelly-marquee flex w-max items-center gap-4">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center rounded-full border border-white/65 px-4 py-1.5 font-display text-sm font-semibold shadow-sm"
                style={{
                  background: 'var(--glass-bg-strong)',
                  color: 'var(--ink)',
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* WHY JELLYISM */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <JellyBadge variant="outline" size="sm" className="mb-3">
            Design Philosophy
          </JellyBadge>
          <h2 className="m-0 font-display text-4xl font-bold tracking-tight sm:text-5xl" style={{ color: 'var(--ink)' }}>
            Not just rounded. Not just glass.
          </h2>
          <p className="mt-3 mb-0 text-base font-medium" style={{ color: 'var(--ink-muted)' }}>
            Hover and press each card below to feel the difference between static styles and
            authentic translucent elastic Jellyism.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StyleComparisonCard
            type="flat"
            subtitle="Flat UI"
            title="Crisp & Still"
            desc="Clean and predictable, zero material depth or tactile bounce."
          />
          <StyleComparisonCard
            type="glass"
            subtitle="Glassmorphism"
            title="Clear & Rigid"
            desc="Blurred transparency, but feels like cold glass panes."
          />
          <StyleComparisonCard
            type="clay"
            subtitle="Claymorphism"
            title="Soft & Matte"
            desc="Puffy molded shapes, opaque matte surface, minimal spring physics."
          />
          <StyleComparisonCard
            isJelly
            subtitle="Jellyism ✨"
            title="Juicy & Alive"
            desc="Translucent gloss, inner glow, magnetic tilt, gooey morphs, and bounce!"
          />
        </div>
      </section>

      {/* TOUCH EVERYTHING BENTO PLAYGROUND */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <JellyBadge flavor="peach" size="sm" className="mb-3">
              Interactive Bento
            </JellyBadge>
            <h2 className="m-0 font-display text-4xl font-bold tracking-tight sm:text-5xl" style={{ color: 'var(--ink)' }}>
              Touch everything.
            </h2>
          </div>
          <Link to="/docs/effects" className="no-underline">
            <JellyButton variant="outline">
              <Wand2 size={16} /> Open Effects Lab
            </JellyButton>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: Mini Jelly Music Player */}
          <JellyCard magnetic className="grid gap-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="jelly-surface inline-flex h-12 w-12 items-center justify-center"
                  style={{ borderRadius: 16 }}
                >
                  <Music2 size={22} className="jelly-content" />
                </span>
                <div>
                  <h3 className="m-0 font-display text-lg font-bold" style={{ color: 'var(--ink)' }}>
                    Pudding Pop Lo-Fi
                  </h3>
                  <p className="m-0 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    Bloop Beats · 2:45
                  </p>
                </div>
              </div>
              <JellyButton
                size="sm"
                aria-label={playing ? 'Pause' : 'Play'}
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? <Pause size={15} /> : <Play size={15} />}
              </JellyButton>
            </div>
            <JellyProgress value={songProgress} label="Now Playing" />
          </JellyCard>

          {/* Card 2: Toast Trigger */}
          <JellyCard magnetic className="flex flex-col justify-between gap-4">
            <div>
              <h3 className="m-0 font-display text-xl font-bold" style={{ color: 'var(--ink)' }}>
                Pop a Notification
              </h3>
              <p className="mt-1 mb-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
                Trigger bouncy fruit-tinted corner toasts with optional sound FX.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <JellyButton
                size="sm"
                flavor="strawberry"
                onClick={() =>
                  showToast({
                    tone: 'success',
                    title: 'Freshly Jiggly! 🍓',
                    description: 'Toasts bounce right into your corner.',
                  })
                }
              >
                <Bell size={14} /> Send Toast
              </JellyButton>
              <JellyButton
                size="sm"
                variant="soda"
                flavor="blueberry"
                onClick={() =>
                  showToast({
                    tone: 'info',
                    title: 'Fizz tip 🫧',
                    description: 'Toggle Dark Berry Mode in the navbar!',
                  })
                }
              >
                Fizz Tip
              </JellyButton>
            </div>
          </JellyCard>

          {/* Card 3: Mood Gummy Picker */}
          <JellyCard magnetic className="grid gap-4">
            <h3 className="m-0 font-display text-xl font-bold" style={{ color: 'var(--ink)' }}>
              Pick Your Mood Drop
            </h3>
            <div className="flex items-center justify-around gap-2">
              {[
                { id: 'happy', emoji: '🍓', label: 'Sweet', f: 'strawberry' },
                { id: 'chill', emoji: '🍵', label: 'Zen', f: 'matcha' },
                { id: 'fizzy', emoji: '🫐', label: 'Fizzy', f: 'blueberry' },
                { id: 'sunny', emoji: '🍑', label: 'Sunny', f: 'peach' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setMood(m.id);
                    setFlavor(m.f);
                  }}
                  className={`flex cursor-pointer flex-col items-center gap-1.5 border-0 bg-transparent p-1 transition ${
                    mood === m.id ? 'scale-110' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <JellyAvatar
                    emoji={m.emoji}
                    flavor={m.f}
                    size="md"
                    status={mood === m.id ? 'online' : undefined}
                  />
                  <span className="font-display text-xs font-bold" style={{ color: 'var(--ink)' }}>
                    {m.label}
                  </span>
                </button>
              ))}
            </div>
          </JellyCard>

          {/* Card 4: Gooey Mini Tabs */}
          <JellyCard className="lg:col-span-2">
            <h3 className="mt-0 mb-3 font-display text-xl font-bold" style={{ color: 'var(--ink)' }}>
              Gooey Liquid Tabs
            </h3>
            <JellyTabs
              tabs={[
                {
                  value: 'docs',
                  label: 'Clear Docs',
                  content: 'Structured like NeoBrutalism docs: sidebar navigation, live preview stage, React + HTML/CSS tabs, and instant copy.',
                },
                {
                  value: 'fun',
                  label: 'Extra Fun',
                  content: 'Magnetic 3D tilt, specular cursor shine, SVG goo morphing, bubble pops, and our eye-tracking mascot Jelli!',
                },
                {
                  value: 'a11y',
                  label: 'Accessible',
                  content: 'Auto-checked WCAG contrast, full keyboard support, and respectful Reduced Motion fallbacks everywhere.',
                },
              ]}
            />
          </JellyCard>

          {/* Card 5: Mini Kawaii Input */}
          <JellyCard magnetic className="grid gap-3">
            <h3 className="m-0 font-display text-xl font-bold" style={{ color: 'var(--ink)' }}>
              Soft Mold Input
            </h3>
            <JellyInput label="Your Nickname" placeholder="SweetBean42" />
            <Link to="/docs/flavors" className="no-underline">
              <JellyButton size="sm" className="w-full">
                Customize Site Theme ✨
              </JellyButton>
            </Link>
          </JellyCard>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-6 sm:px-6">
        <JellyCard
          variant="juicy"
          magnetic
          className="flex flex-col items-center gap-5 px-6 py-12 text-center sm:py-16"
        >
          <JellyBadge variant="soda" size="sm">
            Ready to build something adorable?
          </JellyBadge>
          <h2 className="m-0 max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Make the web feel delicious again.
          </h2>
          <p className="m-0 max-w-xl text-base font-semibold opacity-90">
            Explore all 12 canonical Jellyism components, test wild physics inside the Effects Lab,
            and copy ready-to-use CSS variables or React snippets.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link to="/docs" className="no-underline">
              <JellyButton variant="soda" size="lg">
                Read the Docs
              </JellyButton>
            </Link>
            <Link to="/docs/components" className="no-underline">
              <JellyButton variant="outline" size="lg">
                Explore All 12 Components
              </JellyButton>
            </Link>
          </div>
        </JellyCard>
      </section>

      <Footer />
    </div>
  );
}
