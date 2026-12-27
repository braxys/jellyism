import React, { useState } from 'react';
import { Sparkles, Volume2, Wand2 } from 'lucide-react';
import { useJelly } from '../context/JellyContext.jsx';
import { useJellyBounce } from '../hooks/useJellyBounce.js';
import { playBloop, playPop, playSquish } from '../utils/jellySound.js';
import { JellyMascot } from '../components/JellyMascot.jsx';
import { JellyText } from '../components/JellyText.jsx';
import { JellyBadge, JellyButton, JellyCard, JellySlider } from '../components/jelly/index.js';

export function EffectsLabPage() {
  const { soundEnabled, toggleSound } = useJelly();
  const [gooSpread, setGooSpread] = useState(46);
  const [gooMerged, setGooMerged] = useState(false);
  const { bounceClass: gooBounce, triggerBounce: triggerGooBounce } = useJellyBounce({
    animationClass: 'animate-jelly-blob-boing',
    durationMs: 780,
  });

  return (
    <div className="grid gap-8">
      <header className="grid gap-3">
        <JellyBadge size="sm" flavor="peach" dot className="w-fit">Signature Fun</JellyBadge>
        <h1 className="m-0 font-display text-4xl font-normal sm:text-5xl" style={{ color: 'var(--ink)' }}>
          <JellyText text="Effects & Hover Lab" />
        </h1>
        <p className="m-0 max-w-2xl text-base font-medium" style={{ color: 'var(--ink-muted)' }}>
          Six playful signature interactions that make Jellyism unmistakable. Hover letters, poke
          droplets, drag sliders, and click anywhere that looks like jelly!
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* 1. Jelly Header Typography Hover */}
        <JellyCard className="grid gap-4 md:col-span-2">
          <h2 className="m-0 font-display text-2xl font-normal" style={{ color: 'var(--ink)' }}>
            1. Jelly Header Typography Hover
          </h2>
          <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
            Sweep your cursor across the plump Bagel Fat One letters below — each glyph squishes
            and rebounds independently with damped spring bounce. Click a letter for a pop sound!
          </p>
          <div
            className="flex min-h-[120px] items-center justify-center rounded-3xl jelly-dot-grid px-6 py-8 text-center"
            style={{ background: 'var(--mold-bg)' }}
          >
            <div className="font-display text-4xl font-normal sm:text-5xl" style={{ color: 'var(--ink)' }}>
              <JellyText text="Hover every single letter" gradient />
            </div>
          </div>
        </JellyCard>

        {/* 2. Wobble Hover */}
        <JellyCard className="grid gap-4">
          <h2 className="m-0 font-display text-xl font-normal" style={{ color: 'var(--ink)' }}>
            2. Multi-Bounce Wobble Hover
          </h2>
          <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
            Hover across each gummy pill to trigger damped elastic jiggle oscillations.
          </p>
          <div className="flex flex-wrap gap-3 py-3">
            <JellyButton flavor="strawberry">Wobble 1</JellyButton>
            <JellyButton flavor="matcha" variant="soda">Wobble 2</JellyButton>
            <JellyButton flavor="blueberry" variant="outline">Wobble 3</JellyButton>
          </div>
        </JellyCard>

        {/* 3. Magnetic Specular Tilt */}
        <JellyCard magnetic className="grid gap-4">
          <h2 className="m-0 font-display text-xl font-normal" style={{ color: 'var(--ink)' }}>
            3. Soft Spotlight &amp; 3D Tilt
          </h2>
          <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
            Move your mouse around this card or button for a gentle diffused highlight and subtle 3D
            magnetic tilt.
          </p>
          <div className="py-2">
            <JellyButton magnetic size="lg" flavor="grape">
              <Wand2 size={18} /> Magnetic Tilt
            </JellyButton>
          </div>
        </JellyCard>

        {/* 4. Gooey Metaball Sandbox */}
        <JellyCard className="grid gap-4 md:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="m-0 font-display text-xl font-normal" style={{ color: 'var(--ink)' }}>
                4. Interactive Gooey Metaball Sandbox
              </h2>
              <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
                Powered by SVG <code>#jelly-goo</code>. Click to bounce &amp; merge the liquid jelly
                droplets!
              </p>
            </div>
            <JellyButton size="sm" onClick={() => setGooMerged((m) => !m)}>
              {gooMerged ? 'Split Droplets' : 'Merge Droplets'}
            </JellyButton>
          </div>

          <div
            onClick={(e) => {
              triggerGooBounce(e);
              setGooMerged((m) => !m);
            }}
            className={`relative flex h-56 cursor-pointer items-center justify-center overflow-hidden rounded-3xl jelly-dot-grid ${gooBounce}`}
            style={{ background: 'var(--mold-bg)' }}
          >
            <div className="jelly-goo-layer relative flex h-full w-full items-center justify-center">
              <span
                className="absolute h-24 w-24 rounded-full transition-transform duration-500"
                style={{
                  background: 'var(--jelly-primary)',
                  transform: `translateX(${gooMerged ? -10 : -gooSpread - 24}px) scale(${gooMerged ? 1.15 : 1})`,
                  transitionTimingFunction: 'var(--jelly-boing)',
                }}
              />
              <span
                className="absolute h-28 w-28 rounded-full transition-transform duration-500"
                style={{
                  background: 'var(--jelly-primary)',
                  transform: `scale(${gooMerged ? 1.25 : 0.9})`,
                  transitionTimingFunction: 'var(--jelly-boing)',
                }}
              />
              <span
                className="absolute h-24 w-24 rounded-full transition-transform duration-500"
                style={{
                  background: 'var(--jelly-secondary)',
                  transform: `translateX(${gooMerged ? 10 : gooSpread + 24}px) scale(${gooMerged ? 1.15 : 1})`,
                  transitionTimingFunction: 'var(--jelly-boing)',
                }}
              />
            </div>
            <span
              className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/85 px-3.5 py-1 font-mono text-[11px] font-bold shadow-sm"
              style={{ color: 'var(--ink)' }}
            >
              Click stage or drag slider
            </span>
          </div>

          <JellySlider
            label="Droplet Separation"
            min={0}
            max={120}
            value={gooMerged ? 0 : gooSpread}
            onChange={(val) => {
              setGooMerged(false);
              setGooSpread(val);
            }}
            unit="px"
          />
        </JellyCard>

        {/* 5. Bubble Pop Burst */}
        <JellyCard className="grid gap-4">
          <h2 className="m-0 font-display text-xl font-normal" style={{ color: 'var(--ink)' }}>
            5. Bubble Pop Click Burst
          </h2>
          <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
            Click anywhere on these candy buttons to burst soft micro-droplets outward.
          </p>
          <div className="flex flex-wrap gap-3 py-2">
            <JellyButton flavor="strawberry" pop><Sparkles size={16} /> Berry Pop</JellyButton>
            <JellyButton flavor="blueberry" pop>Fizz Pop</JellyButton>
            <JellyButton flavor="peach" pop>Peach Pop</JellyButton>
          </div>
        </JellyCard>

        {/* 6. Mascot & Audio FX */}
        <JellyCard className="grid gap-4">
          <h2 className="m-0 font-display text-xl font-normal" style={{ color: 'var(--ink)' }}>
            6. Mascot &amp; Web Audio Bloop FX
          </h2>
          <div className="flex flex-wrap items-center gap-5">
            <JellyMascot size="md" showBubble />
            <div className="grid flex-1 gap-2.5">
              <JellyButton
                size="sm"
                variant={soundEnabled ? 'juicy' : 'outline'}
                onClick={() => {
                  const next = !soundEnabled;
                  toggleSound();
                  if (next) window.setTimeout(() => playBloop(), 20);
                }}
              >
                <Volume2 size={15} /> {soundEnabled ? 'Sound FX: ON' : 'Turn Sound FX ON'}
              </JellyButton>
              <div className="flex flex-wrap gap-2">
                <JellyButton size="sm" variant="soda" onClick={() => playBloop()}>Bloop</JellyButton>
                <JellyButton size="sm" variant="soda" onClick={() => playSquish()}>Squish</JellyButton>
                <JellyButton size="sm" variant="soda" onClick={() => playPop()}>Pop</JellyButton>
              </div>
            </div>
          </div>
        </JellyCard>
      </div>
    </div>
  );
}
