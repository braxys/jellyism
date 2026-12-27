import React, { useState } from 'react';
import { FLAVOR_LIST } from '../utils/flavorEngine.js';
import { useJelly } from '../context/JellyContext.jsx';
import { DEFAULT_SITE_URL } from '../utils/seoConfig.js';
import { COMPONENTS_DATA } from '../data/componentsData.jsx';
import { JellyText } from '../components/JellyText.jsx';
import { JellyAlert, JellyBadge, JellyCard } from '../components/jelly/index.js';
import { CodeBlock } from '../components/docs/CodeBlock.jsx';
import { PackageManagerCommand } from '../components/docs/PackageManagerCommand.jsx';

const FONTS_HTML = `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Figtree:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet" />`;

const TOKENS_CSS = `:root {
  --canvas: #fff4f5;
  --ink: #57061f;
  --jelly-primary: #e0174a;
  --jelly-light: #ff9fb2;
  --jelly-deep: #aa0e36;
  --jelly-glow: #ffd4de;
  --jelly-shadow: rgba(224, 23, 74, 0.26);
  --jelly-on-primary: #ffffff;
  --jelly-radius: 24px;
  --jelly-gloss: 0.42;
  --jelly-translucency: 0.82;
  --jelly-boing: linear(0, .009, .035 2.1%, .141, .281 6.7%, .723 12.9%, .938 16.7%, 1.017, 1.077, 1.121, 1.149 24.3%, 1.159, 1.163, 1.161, 1.154 29.9%, 1.129 32.8%, 1.051 39.6%, 1.017 43.1%, .991, .977 51%, .974 53.8%, .975 57.1%, .997 69.8%, 1.003 76.9%, 1.004 83.8%, 1);
}`;

const GOO_SVG = `<!-- Mount once near the root of your app -->
<svg class="sr-only" aria-hidden="true" width="0" height="0">
  <defs>
    <filter id="jelly-goo">
      <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
      <feColorMatrix
        in="blur"
        mode="matrix"
        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
        result="goo"
      />
      <feComposite in="SourceGraphic" in2="goo" operator="atop" />
    </filter>
  </defs>
</svg>`;

export function InstallationPage() {
  const { flavor: activeSiteFlavor } = useJelly();
  const [selectedFlavor, setSelectedFlavor] = useState(activeSiteFlavor || 'strawberry');
  const [selectedSlug, setSelectedSlug] = useState('button');
  const [showManualCss, setShowManualCss] = useState(false);

  const styleUrl = `${DEFAULT_SITE_URL}/r/styling/${selectedFlavor}.json`;
  const componentUrl = `${DEFAULT_SITE_URL}/r/${selectedSlug}.json`;

  return (
    <div className="grid gap-8">
      <header className="grid gap-3">
        <JellyBadge size="sm" flavor="blueberry" className="w-fit">Setup Guide</JellyBadge>
        <h1 className="m-0 font-display text-4xl font-normal sm:text-5xl" style={{ color: 'var(--ink)' }}>
          <JellyText text="Installation" />
        </h1>
        <p className="m-0 max-w-2xl text-base font-medium" style={{ color: 'var(--ink-muted)' }}>
          Install Jellyism styles and components directly with the <code>shadcn</code> CLI — no repo
          cloning required. Every flavor palette is published as a static registry style.
        </p>
      </header>

      {/* 1. Add the styling */}
      <JellyCard className="grid gap-5">
        <div className="grid gap-2">
          <h2 className="m-0 font-display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
            1. Add the styling
          </h2>
          <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
            Pick a flavor palette below. Each style writes the color tokens, 5-layer satin jelly
            CSS, and Dark Berry mode variables directly into your app.
          </p>
        </div>

        {/* Flavor selector pills */}
        <div className="flex flex-wrap items-center gap-2">
          {FLAVOR_LIST.map((f) => {
            const active = selectedFlavor === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setSelectedFlavor(f.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 font-sans text-xs font-bold transition ${
                  active ? 'shadow-sm' : 'opacity-85 hover:opacity-100'
                }`}
                style={{
                  background: active ? f.fill : 'var(--glass-bg)',
                  color: active ? f.label : 'var(--ink)',
                  borderColor: active ? 'rgba(255,255,255,0.6)' : 'var(--glass-outline)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full border border-white/70"
                  style={{ backgroundColor: f.fill }}
                />
                <span>{f.name}</span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-3">
          <h3 className="m-0 font-display text-lg font-normal" style={{ color: 'var(--ink)' }}>
            New project
          </h3>
          <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
            Creates <code>components.json</code>, injects the flavor palette and satin jelly rules
            into <code>globals.css</code>, installs <code>lucide-react</code>, and adds{' '}
            <code>jelly-core</code> plus the Button component:
          </p>
          <PackageManagerCommand action="init" url={styleUrl} title="New project CLI command" />
        </div>

        <div className="grid gap-3">
          <h3 className="m-0 font-display text-lg font-normal" style={{ color: 'var(--ink)' }}>
            Existing project
          </h3>
          <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
            Already using shadcn/ui? Merge the selected Jellyism palette and material layer into
            your existing setup:
          </p>
          <PackageManagerCommand action="add" url={styleUrl} title="Existing project CLI command" />
        </div>

        <div className="grid gap-3 border-t pt-4" style={{ borderColor: 'var(--glass-outline)' }}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="m-0 font-display text-lg font-normal" style={{ color: 'var(--ink)' }}>
              Manually
            </h3>
            <button
              type="button"
              onClick={() => setShowManualCss((prev) => !prev)}
              className="cursor-pointer rounded-full border px-3 py-1 font-mono text-xs font-semibold transition"
              style={{
                background: 'var(--jelly-tint)',
                color: 'var(--ink)',
                borderColor: 'var(--glass-outline)',
              }}
            >
              {showManualCss ? 'Hide CSS tokens' : 'Show CSS tokens'}
            </button>
          </div>
          <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
            For vanilla CSS or non-shadcn projects, copy the core tokens below or export a custom
            palette from the <strong>Flavor Customizer</strong>.
          </p>
          {showManualCss && <CodeBlock code={TOKENS_CSS} language="css" title="jellyism.css" />}
        </div>
      </JellyCard>

      {/* 2. Change the font */}
      <JellyCard className="grid gap-4">
        <h2 className="m-0 font-display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
          2. Change the font
        </h2>
        <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
          We pair <strong>Bagel Fat One</strong> for plump bouncy headings, <strong>Figtree</strong>{' '}
          for crisp readable body copy, and <strong>JetBrains Mono</strong> for tokens and code.
        </p>
        <CodeBlock code={FONTS_HTML} language="html" title="index.html" />
      </JellyCard>

      {/* 3. Install components */}
      <JellyCard className="grid gap-5">
        <div className="grid gap-2">
          <h2 className="m-0 font-display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
            3. Install components
          </h2>
          <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
            Add individual components on demand. Shared hooks and the flavor engine are pulled in
            automatically via <code>registryDependencies</code>.
          </p>
        </div>

        <div className="grid gap-3">
          <h3 className="m-0 font-display text-lg font-normal" style={{ color: 'var(--ink)' }}>
            Install via shadcn CLI
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {COMPONENTS_DATA.map((comp) => {
              const active = selectedSlug === comp.slug;
              return (
                <button
                  key={comp.slug}
                  type="button"
                  onClick={() => setSelectedSlug(comp.slug)}
                  className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-xs font-semibold transition ${
                    active ? 'shadow-sm' : 'opacity-80 hover:opacity-100'
                  }`}
                  style={{
                    background: active ? 'var(--jelly-primary)' : 'var(--glass-bg)',
                    color: active ? 'var(--jelly-on-primary)' : 'var(--ink)',
                    borderColor: active ? 'rgba(255,255,255,0.55)' : 'var(--glass-outline)',
                  }}
                >
                  {comp.slug}
                </button>
              );
            })}
          </div>
          <PackageManagerCommand
            action="add"
            url={componentUrl}
            title={`Install ${selectedSlug} component`}
          />
        </div>

        <div className="grid gap-3 border-t pt-4" style={{ borderColor: 'var(--glass-outline)' }}>
          <h3 className="m-0 font-display text-lg font-normal" style={{ color: 'var(--ink)' }}>
            Mount the SVG Goo Filter (Optional)
          </h3>
          <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
            Included inside <code>jelly-core</code> as <code>JellyGooFilter</code>. Required for
            liquid metaball transitions on Switches, Tabs, and the Effects Lab sandbox.
          </p>
          <JellyAlert tone="warning" title="Golden rule for goo filters">
            Apply <code>filter: url(#jelly-goo)</code> ONLY to pure shape layers (
            <code>aria-hidden=&quot;true&quot;</code>). Never wrap readable text inside a goo
            filter!
          </JellyAlert>
          <CodeBlock code={GOO_SVG} language="html" title="JellyGooFilter.jsx" />
        </div>
      </JellyCard>
    </div>
  );
}
