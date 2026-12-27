export const FLAVORS = {
  strawberry: {
    id: 'strawberry',
    name: 'Strawberry Pop',
    shortName: 'Strawberry',
    emoji: '🍓',
    fill: '#ff4d94',
    light: '#ffa3c7',
    deep: '#cc1d65',
    glow: '#ffd4e5',
    secondary: '#ff8e53',
    label: '#2a0919',
    description: 'Sweet glossy pink berry with warm coral bounce.',
  },
  matcha: {
    id: 'matcha',
    name: 'Matcha Lime',
    shortName: 'Matcha',
    emoji: '🍵',
    fill: '#8be04e',
    light: '#ccf79c',
    deep: '#4ea31d',
    glow: '#e9ffca',
    secondary: '#34d399',
    label: '#172e05',
    description: 'Zesty green jelly inspired by melon soda & matcha mochi.',
  },
  blueberry: {
    id: 'blueberry',
    name: 'Blueberry Soda',
    shortName: 'Blueberry',
    emoji: '🫐',
    fill: '#3b9eff',
    light: '#9ed2ff',
    deep: '#1562d1',
    glow: '#d4eeff',
    secondary: '#7c6bff',
    label: '#071d3d',
    description: 'Fizzy sky-blue gel with dreamy ramune clarity.',
  },
  peach: {
    id: 'peach',
    name: 'Peach Mango',
    shortName: 'Peach',
    emoji: '🍑',
    fill: '#ff9466',
    light: '#ffd0b5',
    deep: '#d6552a',
    glow: '#ffe8d9',
    secondary: '#ffcc4d',
    label: '#381104',
    description: 'Juicy pastel sunset pudding with sunny highlights.',
  },
  grape: {
    id: 'grape',
    name: 'Grape Gummy',
    shortName: 'Grape',
    emoji: '🍇',
    fill: '#a855f7',
    light: '#dcb5ff',
    deep: '#6b21c4',
    glow: '#f1ddff',
    secondary: '#f472b6',
    label: '#ffffff',
    description: 'Plump candy violet with electric magenta sheen.',
  },
};

export const FLAVOR_LIST = Object.values(FLAVORS);

export const SPEED_PRESETS = {
  snappy: {
    id: 'snappy',
    label: 'Snappy',
    pressMs: 70,
    releaseMs: 320,
    wobbleScale: 0.75,
    curve: 'cubic-bezier(0.22, 1.45, 0.36, 1)',
    description: 'Crisp and fast for frequent toolbar controls.',
  },
  bouncy: {
    id: 'bouncy',
    label: 'Bouncy',
    pressMs: 95,
    releaseMs: 520,
    wobbleScale: 1.0,
    curve: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    description: 'The signature Jellyism spring-back feel.',
  },
  wobbly: {
    id: 'wobbly',
    label: 'Wobbly',
    pressMs: 115,
    releaseMs: 680,
    wobbleScale: 1.35,
    curve: 'cubic-bezier(0.18, 1.78, 0.32, 1)',
    description: 'Extra gelatinous! Fun for hero buttons & toys.',
  },
  pudding: {
    id: 'pudding',
    label: 'Pudding',
    pressMs: 150,
    releaseMs: 820,
    wobbleScale: 1.5,
    curve: 'cubic-bezier(0.14, 1.85, 0.28, 1)',
    description: 'Slow, silky, jiggly dessert physics.',
  },
};

export const SPEED_LIST = Object.values(SPEED_PRESETS);

export const DEFAULT_CONFIG = {
  flavor: 'strawberry',
  fill: FLAVORS.strawberry.fill,
  secondary: FLAVORS.strawberry.secondary,
  radius: 22,
  gloss: 82,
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
  const shadow = hexToRgba(fill, 0.36);
  const tint = hexToRgba(fill, 0.15);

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
  --jelly-spring: ${t.curve};
}`;

  const vanillaCss = `.jelly-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 1.75rem;
  border: 1.5px solid rgba(255, 255, 255, 0.7);
  border-radius: ${t.radius}px;
  background: linear-gradient(
    155deg,
    ${hexToRgba(t.light, t.translucencyDecimal)} 0%,
    ${hexToRgba(t.fill, t.translucencyDecimal * 0.94)} 52%,
    ${hexToRgba(t.deep, t.translucencyDecimal)} 100%
  );
  color: ${t.label};
  font-weight: 700;
  backdrop-filter: blur(14px) saturate(1.65);
  box-shadow:
    inset 0 2px 3px rgba(255, 255, 255, 0.78),
    inset 0 -9px 16px ${hexToRgba(t.glow, 0.6)},
    0 5px 0 ${hexToRgba(t.deep, 0.78)},
    0 12px 26px -4px ${t.shadow};
  cursor: pointer;
  overflow: hidden;
  transition: transform ${t.releaseMs}ms ${t.curve}, box-shadow 200ms ease;
}

.jelly-button::before {
  content: '';
  position: absolute;
  top: 5px;
  left: 12%;
  width: 56%;
  height: 30%;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(255, 255, 255, ${t.glossDecimal}), rgba(255, 255, 255, 0.1));
  pointer-events: none;
}

.jelly-button:hover {
  animation: jelly-jiggle 580ms ease;
}

.jelly-button:active {
  transform: translateY(3px) scale(${t.squishX}, ${t.squishY});
  transition-duration: ${t.pressMs}ms;
}

@keyframes jelly-jiggle {
  0%, 100% { transform: scale(1, 1); }
  25% { transform: scale(${t.squishX}, ${t.squishY}); }
  55% { transform: scale(0.95, 1.06); }
  78% { transform: scale(1.03, 0.97); }
}`;

  const tailwindTheme = `/* Tailwind v4 theme snippet — paste inside your main CSS */
@theme {
  --color-jelly: ${t.fill};
  --color-jelly-light: ${t.light};
  --color-jelly-deep: ${t.deep};
  --color-jelly-glow: ${t.glow};
  --color-jelly-secondary: ${t.secondary};
  --radius-jelly: ${t.radius}px;
  --ease-jelly-spring: ${t.curve};
}

/* Usage */
/* <button class="rounded-[var(--radius-jelly)] bg-jelly text-[${t.label}] shadow-lg jelly-surface jelly-hover-wobble">
     Squish me!
   </button> */`;

  const json = JSON.stringify(
    {
      name: 'Jellyism Flavor Tokens',
      version: '2.0',
      flavor: {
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
