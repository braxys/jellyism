export const JELLY_BOING_CURVE =
  'linear(0, .009, .035 2.1%, .141, .281 6.7%, .723 12.9%, .938 16.7%, 1.017, 1.077, 1.121, 1.149 24.3%, 1.159, 1.163, 1.161, 1.154 29.9%, 1.129 32.8%, 1.051 39.6%, 1.017 43.1%, .991, .977 51%, .974 53.8%, .975 57.1%, .997 69.8%, 1.003 76.9%, 1.004 83.8%, 1)';

export const FLAVORS = {
  strawberry: {
    id: 'strawberry',
    name: 'Strawberry Pop',
    shortName: 'Strawberry',
    fill: '#e0174a',
    light: '#ff9fb2',
    deep: '#aa0e36',
    glow: '#ffd4de',
    secondary: '#ff8a5b',
    milk: '#fff4f5',
    ink: '#57061f',
    word: '#fff1f3',
    darkCanvas: '#1c0a14',
    darkInk: '#fff2f5',
    label: '#ffffff',
    description: 'Cherry-milk strawberry gel with velvet warmth and soft cherry rim.',
  },
  matcha: {
    id: 'matcha',
    name: 'Matcha Lime',
    shortName: 'Matcha',
    fill: '#4fa800',
    light: '#b4e356',
    deep: '#337500',
    glow: '#dff8a8',
    secondary: '#18b68c',
    milk: '#f8ffe6',
    ink: '#1d3d00',
    word: '#f8ffe6',
    darkCanvas: '#0e1908',
    darkInk: '#f4ffe3',
    label: '#142900',
    description: 'Calm botanical matcha jelly paired with soft yuzu milk.',
  },
  blueberry: {
    id: 'blueberry',
    name: 'Blueberry Soda',
    shortName: 'Blueberry',
    fill: '#0b7df0',
    light: '#8ec5ff',
    deep: '#0756b0',
    glow: '#cbe5ff',
    secondary: '#6b63ff',
    milk: '#f1f8ff',
    ink: '#052a55',
    word: '#f1f8ff',
    darkCanvas: '#081224',
    darkInk: '#eef6ff',
    label: '#041d3c',
    description: 'Clear sky ramune jelly tinted with cool milk-blue calm.',
  },
  peach: {
    id: 'peach',
    name: 'Peach Mango',
    shortName: 'Peach',
    fill: '#f76a00',
    light: '#ffb066',
    deep: '#c44d00',
    glow: '#ffe0c2',
    secondary: '#ef3f71',
    milk: '#fff5ea',
    ink: '#571d00',
    word: '#fff5ea',
    darkCanvas: '#1f0e07',
    darkInk: '#fff4ea',
    label: '#2d0e00',
    description: 'Warm tangerine custard with plush apricot milk backdrop.',
  },
  grape: {
    id: 'grape',
    name: 'Grape Gummy',
    shortName: 'Grape',
    fill: '#8f35e6',
    light: '#c9a2ff',
    deep: '#631bb0',
    glow: '#e8d4ff',
    secondary: '#ec4899',
    milk: '#f8f2ff',
    ink: '#2f0c5e',
    word: '#f8f2ff',
    darkCanvas: '#160b26',
    darkInk: '#f6efff',
    label: '#ffffff',
    description: 'Velvet violet gummy with subtle orchid depth.',
  },
};

export const FLAVOR_LIST = Object.values(FLAVORS);

export const SPEED_PRESETS = {
  snappy: {
    id: 'snappy',
    label: 'Snappy',
    pressMs: 70,
    releaseMs: 360,
    wobbleScale: 0.78,
    curve: 'cubic-bezier(0.22, 1.45, 0.36, 1)',
    description: 'Crisp and fast for frequent toolbar controls.',
  },
  bouncy: {
    id: 'bouncy',
    label: 'Bouncy',
    pressMs: 85,
    releaseMs: 680,
    wobbleScale: 1.0,
    curve: JELLY_BOING_CURVE,
    description: 'The signature Jellico-inspired damped spring boing.',
  },
  wobbly: {
    id: 'wobbly',
    label: 'Wobbly',
    pressMs: 110,
    releaseMs: 760,
    wobbleScale: 1.32,
    curve: JELLY_BOING_CURVE,
    description: 'Extra gelatinous oscillation for hero toys.',
  },
  pudding: {
    id: 'pudding',
    label: 'Pudding',
    pressMs: 140,
    releaseMs: 900,
    wobbleScale: 1.5,
    curve: JELLY_BOING_CURVE,
    description: 'Slow, silky, jiggly dessert physics.',
  },
};

export const SPEED_LIST = Object.values(SPEED_PRESETS);

export const DEFAULT_CONFIG = {
  flavor: 'strawberry',
  fill: FLAVORS.strawberry.fill,
  secondary: FLAVORS.strawberry.secondary,
  radius: 24,
  gloss: 42,
  translucency: 82,
  wobble: 100,
  speed: 'bouncy',
  reducedMotion: false,
};

export const WARNING_MESSAGES = {
  lowContrast: 'Low label contrast (< 4.5:1). Choose a lighter or richer fill for better readability.',
  extremeWobble: 'High wobble intensity (> 130%): great for toys, keep restrained for forms.',
  veryClear: 'Very high translucency: ensure background blobs do not hurt text legibility.',
};

const DARK_INK = '#1d0d2e';
const WHITE_INK = '#ffffff';

export function normalizeHex(value, fallback = FLAVORS.strawberry.fill) {
  const raw = String(value ?? '').trim().replace(/^#/, '');
  if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(raw)) return fallback;
  const full = raw.length === 3 ? raw.split('').map((c) => c + c).join('') : raw;
  return `#${full.toLowerCase()}`;
}

export function hexToRgb(hex) {
  const normalized = normalizeHex(hex);
  const n = parseInt(normalized.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function mixHex(hex, targetHex, amount) {
  const t = Math.min(1, Math.max(0, Number(amount) || 0));
  const [r1, g1, b1] = hexToRgb(hex);
  const [r2, g2, b2] = hexToRgb(targetHex);
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const b = Math.round(b1 + (b2 - b1) * t);
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export function hexToRgba(hex, alpha = 1) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${Number(alpha).toFixed(2)})`;
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return Number(((hi + 0.05) / (lo + 0.05)).toFixed(2));
}

function clamp(val, min, max) {
  const n = Number(val);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

export function deriveFlavorTokens(rawConfig = {}) {
  const fill = normalizeHex(rawConfig.fill ?? DEFAULT_CONFIG.fill, DEFAULT_CONFIG.fill);
  const secondary = normalizeHex(
    rawConfig.secondary ?? DEFAULT_CONFIG.secondary,
    DEFAULT_CONFIG.secondary,
  );
  const radius = Math.round(clamp(rawConfig.radius ?? DEFAULT_CONFIG.radius, 8, 48));
  const gloss = Math.round(clamp(rawConfig.gloss ?? DEFAULT_CONFIG.gloss, 0, 100));
  const translucency = Math.round(
    clamp(rawConfig.translucency ?? DEFAULT_CONFIG.translucency, 35, 100),
  );
  const wobble = Math.round(clamp(rawConfig.wobble ?? DEFAULT_CONFIG.wobble, 0, 160));
  const speedKey = Object.prototype.hasOwnProperty.call(SPEED_PRESETS, rawConfig.speed)
    ? rawConfig.speed
    : DEFAULT_CONFIG.speed;
  const speed = SPEED_PRESETS[speedKey];
  const reducedMotion = Boolean(rawConfig.reducedMotion);

  const presetMatch = Object.values(FLAVORS).find(
    (f) => f.fill.toLowerCase() === fill.toLowerCase(),
  );

  const light = presetMatch ? presetMatch.light : mixHex(fill, '#ffffff', 0.42);
  const deep = presetMatch ? presetMatch.deep : mixHex(fill, '#180521', 0.28);
  const glow = presetMatch ? presetMatch.glow : mixHex(fill, '#ffffff', 0.68);
  const milk = presetMatch ? presetMatch.milk : mixHex(fill, '#fff9fb', 0.92);
  const ink = presetMatch ? presetMatch.ink : mixHex(fill, '#180521', 0.68);
  const word = presetMatch ? presetMatch.word : '#fff6f8';
  const darkCanvas = presetMatch ? presetMatch.darkCanvas : mixHex(fill, '#0c0616', 0.88);
  const darkInk = presetMatch ? presetMatch.darkInk : '#fff4f8';

  const shadow = hexToRgba(fill, 0.26);
  const tint = hexToRgba(fill, 0.13);

  const darkContrast = contrastRatio(DARK_INK, fill);
  const whiteContrast = contrastRatio(WHITE_INK, fill);
  const label = whiteContrast >= darkContrast ? WHITE_INK : DARK_INK;
  const contrast = Math.max(darkContrast, whiteContrast);

  const wobbleFactor = Number(((wobble / 100) * speed.wobbleScale).toFixed(2));
  const squishX = Number((1 + Math.min(0.18, 0.085 * wobbleFactor)).toFixed(3));
  const squishY = Number((1 - Math.min(0.16, 0.08 * wobbleFactor)).toFixed(3));

  const warnings = [];
  if (contrast < 4.5) warnings.push(WARNING_MESSAGES.lowContrast);
  if (wobble > 130) warnings.push(WARNING_MESSAGES.extremeWobble);
  if (translucency < 50) warnings.push(WARNING_MESSAGES.veryClear);

  return {
    fill,
    secondary,
    light,
    deep,
    glow,
    milk,
    ink,
    word,
    darkCanvas,
    darkInk,
    shadow,
    tint,
    label,
    contrast,
    radius,
    gloss,
    glossDecimal: Number((gloss / 100).toFixed(2)),
    translucency,
    translucencyDecimal: Number((translucency / 100).toFixed(2)),
    wobble,
    wobbleFactor,
    speed: speed.id,
    speedLabel: speed.label,
    pressMs: speed.pressMs,
    releaseMs: speed.releaseMs,
    curve: speed.curve,
    squishX,
    squishY,
    reducedMotion,
    warnings,
  };
}

export function generateCodeExports(rawConfig = {}) {
  const t = deriveFlavorTokens(rawConfig);

  const cssVars = `:root {
  --canvas: ${t.milk};
  --ink: ${t.ink};
  --jelly-primary: ${t.fill};
  --jelly-light: ${t.light};
  --jelly-deep: ${t.deep};
  --jelly-glow: ${t.glow};
  --jelly-secondary: ${t.secondary};
  --jelly-on-primary: ${t.label};
  --jelly-shadow: ${t.shadow};
  --jelly-tint: ${t.tint};
  --jelly-radius: ${t.radius}px;
  --jelly-gloss: ${t.glossDecimal};
  --jelly-translucency: ${t.translucencyDecimal};
  --jelly-wobble: ${t.wobbleFactor};
  --jelly-press-ms: ${t.pressMs}ms;
  --jelly-release-ms: ${t.releaseMs}ms;
  --jelly-boing: ${JELLY_BOING_CURVE};
}`;

  const vanillaCss = `.jelly-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 1.75rem;
  border: 1.5px solid color-mix(in srgb, ${t.fill} 28%, rgba(255, 255, 255, 0.54));
  border-radius: ${t.radius}px;
  background: linear-gradient(
    155deg,
    ${hexToRgba(t.light, t.translucencyDecimal * 0.96)} 0%,
    ${hexToRgba(t.fill, t.translucencyDecimal * 0.9)} 54%,
    ${hexToRgba(t.deep, t.translucencyDecimal * 0.95)} 100%
  );
  color: ${t.label};
  font-weight: 600;
  backdrop-filter: blur(12px) saturate(1.4);
  box-shadow:
    inset 0 1.5px 2px rgba(255, 255, 255, 0.44),
    inset 0 -8px 14px ${hexToRgba(t.glow, 0.36)},
    0 4px 0 ${hexToRgba(t.deep, 0.68)},
    0 10px 22px -6px ${t.shadow};
  cursor: pointer;
  overflow: hidden;
  transition: transform ${t.releaseMs}ms var(--jelly-boing), box-shadow 200ms ease;
}

.jelly-button::before {
  content: '';
  position: absolute;
  top: 4px;
  left: 14%;
  width: 42%;
  height: 16%;
  max-height: 7px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(255, 255, 255, ${(t.glossDecimal * 0.72).toFixed(2)}), transparent);
  filter: blur(0.6px);
  pointer-events: none;
}

.jelly-button:hover {
  animation: jelly-jiggle 620ms ease;
}

.jelly-button:active {
  transform: translateY(3px) scale(${t.squishX}, ${t.squishY});
  transition-duration: ${t.pressMs}ms;
}`;

  const tailwindTheme = `/* Tailwind v4 theme snippet — paste inside your main CSS */
@theme {
  --font-display: 'Bagel Fat One', ui-rounded, system-ui, sans-serif;
  --font-sans: 'Figtree', ui-sans-serif, system-ui, sans-serif;
  --color-jelly: ${t.fill};
  --color-jelly-milk: ${t.milk};
  --color-jelly-ink: ${t.ink};
  --color-jelly-light: ${t.light};
  --color-jelly-deep: ${t.deep};
  --color-jelly-glow: ${t.glow};
  --color-jelly-secondary: ${t.secondary};
  --radius-jelly: ${t.radius}px;
  --ease-jelly-boing: ${JELLY_BOING_CURVE};
}`;

  const json = JSON.stringify(
    {
      name: 'Jellyism Flavor Tokens',
      version: '2.1',
      flavor: {
        milk: t.milk,
        ink: t.ink,
        fill: t.fill,
        light: t.light,
        deep: t.deep,
        glow: t.glow,
        secondary: t.secondary,
        onPrimary: t.label,
        contrastRatio: t.contrast,
      },
      material: {
        radiusPx: t.radius,
        glossPercent: t.gloss,
        translucencyPercent: t.translucency,
      },
      motion: {
        preset: t.speed,
        wobblePercent: t.wobble,
        pressMs: t.pressMs,
        releaseMs: t.releaseMs,
        springCurve: t.curve,
        squishX: t.squishX,
        squishY: t.squishY,
        reducedMotion: t.reducedMotion,
      },
    },
    null,
    2,
  );

  return { cssVars, vanillaCss, tailwindTheme, json };
}
