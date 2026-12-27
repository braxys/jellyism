import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_CONFIG,
  FLAVOR_LIST,
  JELLY_BOING_CURVE,
  deriveFlavorTokens,
  hexToRgba,
  mixHex,
} from '../src/utils/flavorEngine.js';
import { getSiteUrl } from '../src/utils/seoConfig.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicRegistryDir = path.join(rootDir, 'public', 'r');
const stylingDir = path.join(publicRegistryDir, 'styling');

const siteUrl = getSiteUrl();
const REGISTRY_ITEM_SCHEMA = 'https://ui.shadcn.com/schema/registry-item.json';
const REGISTRY_SCHEMA = 'https://ui.shadcn.com/schema/registry.json';

const IMPORT_REWRITES = [
  [/(['"])(?:\.\.\/)+utils\/flavorEngine\.js\1/g, '$1@/lib/jellyism/flavor-engine$1'],
  [/(['"])(?:\.\.\/)+utils\/jellySound\.js\1/g, '$1@/lib/jellyism/jelly-sound$1'],
  [/(['"])(?:\.\.\/)+context\/JellyContext\.jsx\1/g, '$1@/lib/jellyism/jelly-context$1'],
  [/(['"])(?:\.\.\/)+hooks\/useJellyPop\.js\1/g, '$1@/hooks/use-jelly-pop$1'],
  [/(['"])(?:\.\.\/)+hooks\/useJellyTilt\.js\1/g, '$1@/hooks/use-jelly-tilt$1'],
];

function rewriteImports(source, relPath) {
  let out = source;
  for (const [pattern, replacement] of IMPORT_REWRITES) {
    out = out.replace(pattern, replacement);
  }
  const leftover = out.match(/from\s+['"]\.\.\//g);
  if (leftover) {
    throw new Error(`build-registry: leftover relative import(s) found in ${relPath}`);
  }
  return out;
}

function readTransformed(relPath) {
  const fullPath = path.join(rootDir, relPath);
  const raw = fs.readFileSync(fullPath, 'utf8');
  return rewriteImports(raw, relPath);
}

function detectNpmDeps(source) {
  const deps = [];
  if (/from\s+['"]lucide-react['"]/.test(source)) {
    deps.push('lucide-react');
  }
  return deps;
}

function buildStyleCssVars(flavor) {
  const baseTokens = deriveFlavorTokens({
    ...DEFAULT_CONFIG,
    flavor: flavor.id,
    fill: flavor.fill,
    secondary: flavor.secondary,
  });

  const lightCanvas = flavor.milk;
  const lightInk = flavor.ink;
  const darkCanvas = flavor.darkCanvas;
  const darkInk = flavor.darkInk;

  return {
    theme: {
      'font-display': "'Bagel Fat One', ui-rounded, system-ui, sans-serif",
      'font-sans': "'Figtree', ui-sans-serif, system-ui, sans-serif",
      'font-mono': "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
    },
    light: {
      canvas: lightCanvas,
      'canvas-2': mixHex(lightCanvas, flavor.light, 0.18),
      'canvas-dot': hexToRgba(flavor.fill, 0.13),
      ink: lightInk,
      'ink-muted': mixHex(lightInk, lightCanvas, 0.3),
      'ink-subtle': mixHex(lightInk, lightCanvas, 0.48),
      word: flavor.word,
      'jelly-primary': flavor.fill,
      'jelly-light': flavor.light,
      'jelly-deep': flavor.deep,
      'jelly-glow': flavor.glow,
      'jelly-secondary': flavor.secondary,
      'jelly-shadow': hexToRgba(flavor.fill, 0.26),
      'jelly-on-primary': flavor.label,
      'jelly-tint': hexToRgba(flavor.fill, 0.13),
      'jelly-radius': `${baseTokens.radius}px`,
      'jelly-gloss': String(baseTokens.glossDecimal),
      'jelly-translucency': String(baseTokens.translucencyDecimal),
      'jelly-wobble': String(baseTokens.wobbleFactor),
      'jelly-press-ms': `${baseTokens.pressMs}ms`,
      'jelly-release-ms': `${baseTokens.releaseMs}ms`,
      'jelly-boing': JELLY_BOING_CURVE,
      'jelly-spring': 'var(--jelly-boing)',
      'jelly-squish-x': String(baseTokens.squishX),
      'jelly-squish-y': String(baseTokens.squishY),
      'glass-bg': 'rgba(255, 255, 255, 0.66)',
      'glass-bg-strong': 'rgba(255, 255, 255, 0.84)',
      'glass-border': 'rgba(255, 255, 255, 0.72)',
      'glass-outline': hexToRgba(lightInk, 0.08),
      'glass-shadow': hexToRgba(lightInk, 0.08),
      'mold-bg': mixHex(lightCanvas, lightInk, 0.12),
      'mold-border': hexToRgba(lightInk, 0.16),
      'mold-shadow-top': hexToRgba(lightInk, 0.1),
      'mold-shadow-bottom': 'rgba(255, 255, 255, 0.72)',
      'jelly-success': '#22c55e',
      'jelly-success-light': '#86efac',
      'jelly-success-deep': '#15803d',
      'jelly-warning': '#f59e0b',
      'jelly-warning-light': '#fde68a',
      'jelly-warning-deep': '#b45309',
      'jelly-danger': '#f43f5e',
      'jelly-danger-light': '#fda4af',
      'jelly-danger-deep': '#be123c',
      'jelly-info': '#0b7df0',
      'jelly-info-light': '#8ec5ff',
      'jelly-info-deep': '#0756b0',
    },
    dark: {
      canvas: darkCanvas,
      'canvas-2': mixHex(darkCanvas, flavor.fill, 0.1),
      'canvas-dot': hexToRgba(flavor.light, 0.12),
      ink: darkInk,
      'ink-muted': mixHex(darkInk, darkCanvas, 0.28),
      'ink-subtle': mixHex(darkInk, darkCanvas, 0.45),
      'glass-bg': 'rgba(46, 22, 42, 0.62)',
      'glass-bg-strong': 'rgba(46, 22, 42, 0.82)',
      'glass-border': 'rgba(255, 255, 255, 0.13)',
      'glass-outline': 'rgba(255, 255, 255, 0.07)',
      'glass-shadow': 'rgba(6, 2, 12, 0.42)',
      'mold-bg': 'rgba(18, 7, 18, 0.68)',
      'mold-border': 'rgba(255, 255, 255, 0.12)',
      'mold-shadow-top': 'rgba(0, 0, 0, 0.42)',
      'mold-shadow-bottom': 'rgba(255, 255, 255, 0.06)',
    },
  };
}

const STYLE_CSS = {
  '.jelly-surface': {
    position: 'relative',
    isolation: 'isolate',
    overflow: 'hidden',
    border: '1.5px solid color-mix(in srgb, var(--jelly-primary) 26%, rgba(255, 255, 255, 0.52))',
    'border-radius': 'var(--jelly-radius)',
    color: 'var(--jelly-on-primary)',
    background:
      'linear-gradient(155deg, color-mix(in srgb, var(--jelly-light) calc(var(--jelly-translucency) * 96%), transparent) 0%, color-mix(in srgb, var(--jelly-primary) calc(var(--jelly-translucency) * 90%), transparent) 54%, color-mix(in srgb, var(--jelly-deep) calc(var(--jelly-translucency) * 95%), transparent) 100%)',
    'backdrop-filter': 'blur(12px) saturate(1.4)',
    '-webkit-backdrop-filter': 'blur(12px) saturate(1.4)',
    'box-shadow':
      'inset 0 1.5px 2px rgba(255, 255, 255, 0.44), inset 0 6px 12px color-mix(in srgb, #ffffff calc(var(--jelly-gloss) * 20%), transparent), inset 0 -8px 14px color-mix(in srgb, var(--jelly-glow) 36%, transparent), 0 4px 0 color-mix(in srgb, var(--jelly-deep) 68%, transparent), 0 10px 22px -6px var(--jelly-shadow)',
    transition:
      'transform var(--jelly-release-ms) var(--jelly-boing), box-shadow 220ms ease, border-color 180ms ease',
  },
  '.jelly-surface::before': {
    content: "''",
    position: 'absolute',
    'z-index': '1',
    top: '4px',
    left: '14%',
    width: '42%',
    height: '16%',
    'min-height': '4px',
    'max-height': '7px',
    'border-radius': '999px',
    background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.56), transparent)',
    filter: 'blur(0.6px)',
    opacity: 'calc(var(--jelly-gloss) * 0.78)',
    'pointer-events': 'none',
  },
  '.jelly-surface::after': {
    content: "''",
    position: 'absolute',
    'z-index': '1',
    top: '6px',
    right: '13%',
    width: '5px',
    height: '5px',
    'border-radius': '50%',
    background: 'rgba(255, 255, 255, 0.48)',
    opacity: 'calc(var(--jelly-gloss) * 0.65)',
    'pointer-events': 'none',
    filter: 'blur(0.5px)',
  },
  '.jelly-surface-soda': {
    background:
      'linear-gradient(155deg, color-mix(in srgb, var(--jelly-light) calc(var(--jelly-translucency) * 42%), rgba(255, 255, 255, 0.3)) 0%, color-mix(in srgb, var(--jelly-primary) calc(var(--jelly-translucency) * 26%), rgba(255, 255, 255, 0.14)) 100%)',
    color: 'var(--ink)',
    'border-color': 'color-mix(in srgb, var(--jelly-primary) 34%, rgba(255, 255, 255, 0.56))',
    'box-shadow':
      'inset 0 1.5px 2px rgba(255, 255, 255, 0.52), inset 0 -6px 12px color-mix(in srgb, var(--jelly-primary) 16%, transparent), 0 3px 0 color-mix(in srgb, var(--jelly-primary) 26%, transparent), 0 10px 20px -8px var(--jelly-shadow)',
  },
  '.jelly-surface-outline': {
    background: 'color-mix(in srgb, var(--glass-bg) 82%, var(--jelly-tint))',
    color: 'var(--ink)',
    border: '2px solid color-mix(in srgb, var(--jelly-primary) 60%, rgba(255, 255, 255, 0.3))',
    'box-shadow':
      'inset 0 1.5px 2px rgba(255, 255, 255, 0.38), inset 0 -5px 10px var(--jelly-tint), 0 3px 0 color-mix(in srgb, var(--jelly-primary) 22%, transparent), 0 8px 18px -8px var(--jelly-shadow)',
  },
  '.jelly-content': {
    position: 'relative',
    'z-index': '2',
  },
  '.jelly-glass': {
    position: 'relative',
    background: 'var(--glass-bg)',
    border: '1.5px solid var(--glass-border)',
    'border-radius': 'calc(var(--jelly-radius) + 4px)',
    'backdrop-filter': 'blur(16px) saturate(1.35)',
    '-webkit-backdrop-filter': 'blur(16px) saturate(1.35)',
    'box-shadow':
      'inset 0 1.5px 2px rgba(255, 255, 255, 0.34), inset 0 -6px 12px color-mix(in srgb, var(--jelly-primary) 5%, transparent), 0 0 0 1px var(--glass-outline), 0 12px 30px -12px var(--glass-shadow)',
    transition:
      'background-color 320ms ease, border-color 280ms ease, box-shadow 260ms ease, transform var(--jelly-release-ms) var(--jelly-boing)',
  },
  '.jelly-mold': {
    background: 'var(--mold-bg)',
    border: '1.5px solid var(--mold-border)',
    'border-radius': 'var(--jelly-radius)',
    'box-shadow':
      'inset 0 2.5px 7px var(--mold-shadow-top), inset 0 -1.5px 2px var(--mold-shadow-bottom)',
    transition:
      'border-color 180ms ease, box-shadow 220ms ease, transform var(--jelly-release-ms) var(--jelly-boing)',
  },
  '.jelly-spotlight': {
    position: 'relative',
    '--mx': '50%',
    '--my': '25%',
  },
  '.jelly-spotlight::after': {
    content: "''",
    position: 'absolute',
    inset: '0',
    'border-radius': 'inherit',
    'pointer-events': 'none',
    'z-index': '3',
    opacity: '0',
    background:
      'radial-gradient(circle 190px at var(--mx) var(--my), rgba(255, 255, 255, 0.18), transparent 68%)',
    transition: 'opacity 220ms ease',
  },
  '.jelly-spotlight:hover::after': {
    opacity: 'calc(0.45 + var(--jelly-gloss) * 0.55)',
  },
  '.jelly-tilt-target': {
    '--rx': '0deg',
    '--ry': '0deg',
    '--tx': '0px',
    '--ty': '0px',
    transform:
      'perspective(760px) translate3d(var(--tx), var(--ty), 0) rotateX(var(--rx)) rotateY(var(--ry))',
    transition: 'transform 420ms var(--jelly-boing), box-shadow 220ms ease',
    'will-change': 'transform',
  },
  '.jelly-tilt-target.is-tilting': {
    transition: 'transform 90ms ease-out, box-shadow 220ms ease',
  },
  '.jelly-goo-layer': {
    filter: 'url(#jelly-goo)',
  },
  '.jelly-dot-grid': {
    'background-image': 'radial-gradient(var(--canvas-dot) 1.5px, transparent 1.5px)',
    'background-size': '28px 28px',
  },
  '.jelly-hover-wobble:hover:not(:disabled):not(.is-pressed) .jelly-wobble-shell': {
    animation: 'jelly-jiggle 580ms ease',
  },
  '.jelly-pop-particle': {
    position: 'fixed',
    'z-index': '9999',
    width: 'var(--size, 9px)',
    height: 'var(--size, 9px)',
    'border-radius': '50%',
    'pointer-events': 'none',
    background:
      'radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.85) 0%, var(--bubble-color, var(--jelly-primary)) 48%, color-mix(in srgb, var(--bubble-color, var(--jelly-primary)) 78%, #000) 100%)',
    'box-shadow': '0 2px 6px rgba(0, 0, 0, 0.12)',
    animation: 'jelly-bubble-pop 560ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
  },
  "input[type='range'].jelly-native-range": {
    '-webkit-appearance': 'none',
    appearance: 'none',
    background: 'transparent',
    cursor: 'pointer',
  },
  '@keyframes jelly-jiggle': {
    '0%': { transform: 'scale(1, 1)' },
    '25%': {
      transform:
        'scale(calc(1 + 0.045 * var(--jelly-wobble)), calc(1 - 0.04 * var(--jelly-wobble)))',
    },
    '55%': {
      transform:
        'scale(calc(1 - 0.028 * var(--jelly-wobble)), calc(1 + 0.03 * var(--jelly-wobble)))',
    },
    '80%': {
      transform:
        'scale(calc(1 + 0.012 * var(--jelly-wobble)), calc(1 - 0.01 * var(--jelly-wobble)))',
    },
    '100%': { transform: 'scale(1, 1)' },
  },
  '@keyframes jelly-bounce-in': {
    '0%': { opacity: '0', transform: 'scale(0.76) translateY(14px)' },
    '55%': { opacity: '1', transform: 'scale(1.04) translateY(-3px)' },
    '78%': { transform: 'scale(0.985) translateY(1px)' },
    '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
  },
  '@keyframes jelly-bubble-pop': {
    '0%': { opacity: '0.92', transform: 'translate(-50%, -50%) scale(0.45)' },
    '70%': { opacity: '0.75' },
    '100%': {
      opacity: '0',
      transform: 'translate(calc(-50% + var(--bx)), calc(-50% + var(--by))) scale(1.05)',
    },
  },
  '@keyframes jelly-shimmer': {
    '0%': { transform: 'translateX(-100%) skewX(-20deg)' },
    '100%': { transform: 'translateX(260%) skewX(-20deg)' },
  },
  '@keyframes jelly-shake': {
    '0%, 100%': { transform: 'translateX(0)' },
    '20%': { transform: 'translateX(-6px) rotate(-1deg)' },
    '40%': { transform: 'translateX(6px) rotate(1deg)' },
    '60%': { transform: 'translateX(-3px)' },
    '80%': { transform: 'translateX(3px)' },
  },
  '.animate-jelly-jiggle': { animation: 'jelly-jiggle 520ms ease both' },
  '.animate-jelly-bounce-in': { animation: 'jelly-bounce-in 520ms var(--jelly-boing) both' },
  '.animate-jelly-shimmer': { animation: 'jelly-shimmer 2.8s ease-in-out infinite' },
  '.animate-jelly-shake': { animation: 'jelly-shake 420ms ease both' },
  '@media (prefers-reduced-motion: reduce)': {
    '.animate-jelly-jiggle, .animate-jelly-bounce-in, .animate-jelly-shimmer, .animate-jelly-shake, .jelly-pop-particle':
      {
        animation: 'none !important',
      },
    '.jelly-hover-wobble:hover .jelly-wobble-shell': {
      animation: 'none !important',
    },
    '.jelly-surface, .jelly-glass, .jelly-mold, .jelly-tilt-target': {
      transition:
        'border-color 120ms ease, box-shadow 120ms ease, background-color 120ms ease !important',
      transform: 'none !important',
    },
  },
};

const CORE_FILES = [
  {
    src: 'src/utils/flavorEngine.js',
    type: 'registry:lib',
    target: 'lib/jellyism/flavor-engine.js',
  },
  {
    src: 'src/utils/jellySound.js',
    type: 'registry:lib',
    target: 'lib/jellyism/jelly-sound.js',
  },
  {
    src: 'src/context/JellyContext.jsx',
    type: 'registry:lib',
    target: 'lib/jellyism/jelly-context.jsx',
  },
  {
    src: 'src/hooks/useJellyPop.js',
    type: 'registry:hook',
    target: 'hooks/use-jelly-pop.js',
  },
  {
    src: 'src/hooks/useJellyTilt.js',
    type: 'registry:hook',
    target: 'hooks/use-jelly-tilt.js',
  },
  {
    src: 'src/components/JellyGooFilter.jsx',
    type: 'registry:ui',
    target: 'components/ui/jelly-goo-filter.jsx',
  },
];

const COMPONENT_SPECS = [
  {
    slug: 'button',
    title: 'Jelly Button',
    description: 'Translucent tactile button with volume-preserving squish, spring release, bubble-pop particles, and magnetic tilt.',
    src: 'src/components/jelly/JellyButton.jsx',
    target: 'components/ui/jelly-button.jsx',
    needsCore: true,
  },
  {
    slug: 'card',
    title: 'Jelly Card',
    description: 'Frosted milky glass and juicy gel surface container with optional magnetic 3D spotlight tilt.',
    src: 'src/components/jelly/JellyCard.jsx',
    target: 'components/ui/jelly-card.jsx',
    needsCore: true,
  },
  {
    slug: 'badge',
    title: 'Jelly Badge',
    description: 'Glossy status pill and dismissible flavor chip with optional bubble-pop exit effect.',
    src: 'src/components/jelly/JellyBadge.jsx',
    target: 'components/ui/jelly-badge.jsx',
    needsCore: true,
  },
  {
    slug: 'input',
    title: 'Jelly Input & Textarea',
    description: 'Recessed jelly mold text inputs and textareas with error shake feedback and validation states.',
    src: 'src/components/jelly/JellyInput.jsx',
    target: 'components/ui/jelly-input.jsx',
    needsCore: false,
  },
  {
    slug: 'switch',
    title: 'Jelly Switch & Checkbox',
    description: 'Tactile toggle switch and checkbox with bouncy spring knob motion and optional audio cues.',
    src: 'src/components/jelly/JellySwitch.jsx',
    target: 'components/ui/jelly-switch.jsx',
    needsCore: true,
  },
  {
    slug: 'tabs',
    title: 'Jelly Tabs',
    description: 'Segmented control tabs with a spring-animated sliding gel indicator pill.',
    src: 'src/components/jelly/JellyTabs.jsx',
    target: 'components/ui/jelly-tabs.jsx',
    needsCore: true,
  },
  {
    slug: 'slider',
    title: 'Jelly Slider',
    description: 'Smooth range slider styled as a recessed mold track with a glossy bouncy jelly thumb.',
    src: 'src/components/jelly/JellySlider.jsx',
    target: 'components/ui/jelly-slider.jsx',
    needsCore: true,
  },
  {
    slug: 'dialog',
    title: 'Jelly Dialog',
    description: 'Portal-mounted modal dialog with frosted backdrop blur, Escape dismissal, and spring entrance.',
    src: 'src/components/jelly/JellyDialog.jsx',
    target: 'components/ui/jelly-dialog.jsx',
    needsCore: false,
  },
  {
    slug: 'toast',
    title: 'Jelly Alert & Toast',
    description: 'Semantic alert banners and a toast notification provider with spring-in popups.',
    src: 'src/components/jelly/JellyToast.jsx',
    target: 'components/ui/jelly-toast.jsx',
    needsCore: true,
  },
  {
    slug: 'tooltip',
    title: 'Jelly Tooltip',
    description: 'Lightweight hover and focus tooltip with frosted jelly glass surface and bounce entrance.',
    src: 'src/components/jelly/JellyTooltip.jsx',
    target: 'components/ui/jelly-tooltip.jsx',
    needsCore: false,
  },
  {
    slug: 'accordion',
    title: 'Jelly Accordion',
    description: 'Expandable disclosure panels with smooth chevron bounce and soft tactile feedback.',
    src: 'src/components/jelly/JellyAccordion.jsx',
    target: 'components/ui/jelly-accordion.jsx',
    needsCore: true,
  },
  {
    slug: 'progress',
    title: 'Jelly Progress & Avatar',
    description: 'Shimmering liquid progress bar and glossy translucent avatar component.',
    src: 'src/components/jelly/JellyProgress.jsx',
    target: 'components/ui/jelly-progress.jsx',
    needsCore: true,
  },
];

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function toIndexSummary(item) {
  const summary = {
    name: item.name,
    type: item.type,
    title: item.title,
    description: item.description,
  };
  if (item.dependencies?.length) summary.dependencies = item.dependencies;
  if (item.registryDependencies?.length) summary.registryDependencies = item.registryDependencies;
  if (item.files?.length) {
    summary.files = item.files.map(({ path: filePath, type, target }) => ({
      path: filePath,
      type,
      target,
    }));
  }
  return summary;
}

// Clean stale generated JSON files in public/r/
fs.rmSync(publicRegistryDir, { recursive: true, force: true });
fs.mkdirSync(stylingDir, { recursive: true });

const allItems = [];

// 1. Five Flavor Style items (public/r/styling/{id}.json)
for (const flavor of FLAVOR_LIST) {
  const styleItem = {
    $schema: REGISTRY_ITEM_SCHEMA,
    name: `jellyism-${flavor.id}`,
    type: 'registry:style',
    title: `Jellyism — ${flavor.name}`,
    description: `${flavor.description} Includes 5-layer satin jelly CSS, spring physics tokens, and Dark Berry mode.`,
    author: `Jellyism <${siteUrl}>`,
    dependencies: ['lucide-react'],
    registryDependencies: [`${siteUrl}/r/jelly-core.json`, `${siteUrl}/r/button.json`],
    cssVars: buildStyleCssVars(flavor),
    css: STYLE_CSS,
  };
  writeJson(path.join(stylingDir, `${flavor.id}.json`), styleItem);
  allItems.push(styleItem);
}

// 2. Shared Core Runtime item (public/r/jelly-core.json)
const coreItem = {
  $schema: REGISTRY_ITEM_SCHEMA,
  name: 'jelly-core',
  type: 'registry:lib',
  title: 'Jellyism Core Runtime',
  description:
    'Flavor token engine, optional Web Audio synth, JellyProvider context with standalone fallback, bubble-pop & magnetic tilt hooks, and SVG goo filter.',
  author: `Jellyism <${siteUrl}>`,
  dependencies: [],
  files: CORE_FILES.map((file) => ({
    path: file.src,
    content: readTransformed(file.src),
    type: file.type,
    target: file.target,
  })),
};
writeJson(path.join(publicRegistryDir, 'jelly-core.json'), coreItem);
allItems.push(coreItem);

// 3. Twelve UI Component items (public/r/{slug}.json)
for (const spec of COMPONENT_SPECS) {
  const content = readTransformed(spec.src);
  const dependencies = detectNpmDeps(content);
  const registryDependencies = spec.needsCore ? [`${siteUrl}/r/jelly-core.json`] : [];

  const compItem = {
    $schema: REGISTRY_ITEM_SCHEMA,
    name: spec.slug,
    type: 'registry:ui',
    title: spec.title,
    description: spec.description,
    author: `Jellyism <${siteUrl}>`,
    dependencies,
    ...(registryDependencies.length ? { registryDependencies } : {}),
    files: [
      {
        path: spec.src,
        content,
        type: 'registry:ui',
        target: spec.target,
      },
    ],
  };
  writeJson(path.join(publicRegistryDir, `${spec.slug}.json`), compItem);
  allItems.push(compItem);
}

// 4. Registry index manifests (root registry.json and public/r/registry.json)
const registryIndex = {
  $schema: REGISTRY_SCHEMA,
  name: 'jellyism',
  homepage: siteUrl,
  items: allItems.map(toIndexSummary),
};

writeJson(path.join(rootDir, 'registry.json'), registryIndex);
writeJson(path.join(publicRegistryDir, 'registry.json'), registryIndex);

console.log(
  `build-registry: generated ${allItems.length} registry items (${FLAVOR_LIST.length} styles, 1 core, ${COMPONENT_SPECS.length} components) for ${siteUrl}`,
);
