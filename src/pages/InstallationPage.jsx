import React from 'react';
import { JellyText } from '../components/JellyText.jsx';
import { JellyAlert, JellyBadge, JellyCard } from '../components/jelly/index.js';
import { CodeBlock } from '../components/docs/CodeBlock.jsx';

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
  return (
    <div className="grid gap-8">
      <header className="grid gap-3">
        <JellyBadge size="sm" flavor="blueberry" className="w-fit">Setup Guide</JellyBadge>
        <h1 className="m-0 font-display text-4xl font-normal sm:text-5xl" style={{ color: 'var(--ink)' }}>
          <JellyText text="Installation" />
        </h1>
        <p className="m-0 max-w-2xl text-base font-medium" style={{ color: 'var(--ink-muted)' }}>
          Jellyism is framework-friendly and copy-paste ready. Add the rounded fonts, drop in the
          CSS tokens, and optionally mount the SVG goo filter.
        </p>
      </header>

      <JellyCard className="grid gap-4">
        <h2 className="m-0 font-display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
          1. Add Playful Rounded Typography
        </h2>
        <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
          We pair <strong>Bagel Fat One</strong> for plump bouncy headings, <strong>Figtree</strong> for
          crisp readable body copy, and <strong>JetBrains Mono</strong> for tokens and code.
        </p>
        <CodeBlock code={FONTS_HTML} language="html" title="index.html" />
      </JellyCard>

      <JellyCard className="grid gap-4">
        <h2 className="m-0 font-display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
          2. Define Core Flavor Tokens
        </h2>
        <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
          Use our <strong>Flavor Customizer</strong> to export a tailored palette for Strawberry,
          Matcha, Blueberry, Peach, Grape, or your own brand hex.
        </p>
        <CodeBlock code={TOKENS_CSS} language="css" title="jellyism.css" />
      </JellyCard>

      <JellyCard className="grid gap-4">
        <h2 className="m-0 font-display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
          3. Mount the SVG Goo Filter (Optional)
        </h2>
        <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
          Required for liquid metaball transitions on Switches, Tabs, and the Effects Lab sandbox.
        </p>
        <JellyAlert tone="warning" title="Golden rule for goo filters">
          Apply <code>filter: url(#jelly-goo)</code> ONLY to pure shape layers (
          <code>aria-hidden=&quot;true&quot;</code>). Never wrap readable text inside a goo filter!
        </JellyAlert>
        <CodeBlock code={GOO_SVG} language="html" title="JellyGooFilter.jsx" />
      </JellyCard>
    </div>
  );
}
