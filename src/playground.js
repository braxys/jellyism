export const DEFAULTS = {
  fill: '#B4F03C',
  accent: '#FF4FA8',
  rim: '#4A3A80',
  radius: 28,
  highlight: 58,
  depth: 58,
  squash: 58,
  preset: 'bouncy',
  reducedMotion: false,
};

export const MOTION_PRESETS = {
  snappy: { duration: 90, squashMultiplier: 0.85, label: 'Snappy' },
  bouncy: { duration: 140, squashMultiplier: 1, label: 'Bouncy' },
  gentle: { duration: 200, squashMultiplier: 0.65, label: 'Gentle' },
};

export const WARNINGS = {
  lowContrast: 'Low contrast: label is hard to read on this fill.',
  extremeSquash: 'Extreme squash: this can look like a layout error.',
  largeRadius: 'Very large radius: the surface may clip or look like a pill.',
  reducedMotion: 'Reduced motion preview is on: squash is shown as an outline instead.',
};

const DARK_LABEL = '#100A23';
const LIGHT_LABEL = '#FFF6FF';

export function normalizeHex(value, fallback) {
  const raw = String(value ?? '').trim().replace(/^#/, '');
  if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(raw)) return fallback;
  const hex = raw.length === 3 ? raw.split('').map((c) => c + c).join('') : raw;
  return `#${hex.toLowerCase()}`;
}

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a, b) {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

export function mixHex(hex, target, amount) {
  const from = hexToRgb(hex);
  const to = hexToRgb(target);
  const out = from.map((v, i) => Math.round(v + (to[i] - v) * amount));
  return `#${out.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

function clamp(value, min, max) {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function surfaceMetrics(t) {
  const outerEdge = Math.round(4 + (t.depth / 100) * 12);
  const outerBlur = Math.round(14 + (t.depth / 100) * 24);
  const shade = mixHex(t.fill, '#000000', 0.55);

  return {
    glossAlpha: (0.18 + (t.highlight / 100) * 0.5).toFixed(2),
    topInset: (2 + (t.highlight / 100) * 6).toFixed(1),
    bottomInset: (6 + (t.depth / 100) * 12).toFixed(1),
    outerEdge,
    outerBlur,
    pressedEdge: Math.round(outerEdge * 0.55),
    pressedBlur: Math.round(outerBlur * 0.7),
    shade,
    shadeEdge: `${shade}80`,
  };
}

export function deriveTokens(state = {}) {
  const fill = normalizeHex(state.fill ?? DEFAULTS.fill, DEFAULTS.fill);
  const accent = normalizeHex(state.accent ?? DEFAULTS.accent, DEFAULTS.accent);
  const rim = normalizeHex(state.rim ?? DEFAULTS.rim, DEFAULTS.rim);
  const radius = Math.round(clamp(state.radius ?? DEFAULTS.radius, 0, 999));
  const highlight = Math.round(clamp(state.highlight ?? DEFAULTS.highlight, 0, 100));
  const depth = Math.round(clamp(state.depth ?? DEFAULTS.depth, 0, 100));
  const squash = Math.round(clamp(state.squash ?? DEFAULTS.squash, 0, 100));
  const reducedMotion = Boolean(state.reducedMotion);

  const presetKey = Object.prototype.hasOwnProperty.call(MOTION_PRESETS, state.preset)
    ? state.preset
    : DEFAULTS.preset;
  const preset = MOTION_PRESETS[presetKey];

  const squashX = Number((1 + (squash / 100) * preset.squashMultiplier * 0.14).toFixed(3));
  const squashY = Number((1 - (squash / 100) * preset.squashMultiplier * 0.11).toFixed(3));
  const pressDuration = preset.duration;
  const releaseDuration = Math.round(preset.duration * 3.4);

  const darkContrast = contrastRatio(DARK_LABEL, fill);
  const lightContrast = contrastRatio(LIGHT_LABEL, fill);
  const label = lightContrast > darkContrast ? LIGHT_LABEL : DARK_LABEL;
  const contrast = Number(Math.max(darkContrast, lightContrast).toFixed(2));

  const lightStop = mixHex(fill, '#ffffff', 0.32);
  const darkStop = mixHex(fill, '#000000', 0.28);
  const gradientContrast = Number(
    Math.min(...[lightStop, fill, darkStop].map((stop) => contrastRatio(label, stop))).toFixed(2),
  );

  const warnings = [];
  if (gradientContrast < 4.5) warnings.push(WARNINGS.lowContrast);
  if (squash >= 90) warnings.push(WARNINGS.extremeSquash);
  if (radius >= 120) warnings.push(WARNINGS.largeRadius);
  if (reducedMotion) warnings.push(WARNINGS.reducedMotion);

  return {
    fill,
    accent,
    rim,
    radius,
    highlight,
    depth,
    squash,
    preset: presetKey,
    presetLabel: preset.label,
    reducedMotion,
    pressDuration,
    releaseDuration,
    squashX,
    squashY,
    label,
    contrast,
    gradientContrast,
    stops: { light: lightStop, dark: darkStop },
    warnings,
  };
}

export function buildPlaygroundOutput(state = {}) {
  const t = deriveTokens(state);
  const metrics = surfaceMetrics(t);
  const lightFill = t.stops.light;
  const darkFill = t.stops.dark;
  const {
    glossAlpha,
    topInset,
    bottomInset,
    outerEdge,
    outerBlur,
    pressedEdge,
    pressedBlur,
    shadeEdge,
  } = metrics;
  const label = t.label.toLowerCase();
  const accent = t.accent;
  const rim = t.rim;

  const cssVars = `:root {
  --jelly-fill: ${t.fill};
  --jelly-accent: ${t.accent};
  --jelly-rim: ${t.rim};
  --jelly-radius: ${t.radius}px;
  --jelly-highlight: ${t.highlight}%;
  --jelly-depth: ${t.depth}%;
  --jelly-squash-x: ${t.squashX};
  --jelly-squash-y: ${t.squashY};
  --jelly-press-duration: ${t.pressDuration}ms;
  --jelly-release-duration: ${t.releaseDuration}ms;
  --jelly-label: ${label};
  --jelly-lime: ${t.fill};
  --jelly-pink: ${t.accent};
}`;

  const html = `<button class="jelly-button" type="button">
  <span class="jelly-surface" aria-hidden="true">
    <span class="jelly-highlight"></span>
  </span>
  <span class="jelly-label">Press and hold</span>
</button>`;

  const baseSurface = t.reducedMotion
    ? `  transition: none;`
    : `  transition: transform ${t.pressDuration}ms ease, box-shadow ${t.pressDuration}ms ease;`;

  const pressedSurface = t.reducedMotion
    ? `.jelly-button.is-pressed .jelly-surface {
  transform: none;
  outline: 3px solid ${accent};
  outline-offset: 4px;
  box-shadow:
    inset 0 ${topInset}px 0 rgba(255, 255, 255, ${glossAlpha}),
    inset 0 -${bottomInset}px 0 rgba(0, 0, 0, 0.18);
}`
    : `.jelly-button.is-pressed .jelly-surface {
  transform: scale(${t.squashX}, ${t.squashY});
  transition-duration: ${t.pressDuration}ms;
  box-shadow:
    inset 0 ${topInset}px 0 rgba(255, 255, 255, ${glossAlpha}),
    inset 0 -${bottomInset}px 0 rgba(0, 0, 0, 0.18),
    0 ${pressedEdge}px 0 ${shadeEdge},
    0 ${pressedBlur}px ${outerBlur}px rgba(7, 3, 20, 0.3);
}`;

  const releaseRule = t.reducedMotion
    ? ''
    : `
.jelly-button:not(.is-pressed) .jelly-surface {
  transition-duration: ${t.releaseDuration}ms;
  transition-timing-function: cubic-bezier(0.18, 1.32, 0.3, 1);
}
`;

  const css = `/* Jellyism button · generated in the playground (v0.1)
   Self-contained: every value is resolved, no external dependencies. */
.jelly-button {
  position: relative;
  display: grid;
  width: 206px;
  min-height: 122px;
  place-items: center;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${label};
  cursor: pointer;
  isolation: isolate;
}

.jelly-button:focus-visible {
  outline: 3px solid ${accent};
  outline-offset: 5px;
}

.jelly-surface {
  position: absolute;
  z-index: -1;
  inset: 0;
  border: 1px solid ${rim};
  border-radius: ${t.radius}px;
  background: linear-gradient(145deg, ${lightFill} 0%, ${t.fill} 52%, ${darkFill} 100%);
  box-shadow:
    inset 0 ${topInset}px 0 rgba(255, 255, 255, ${glossAlpha}),
    inset 0 -${bottomInset}px 0 rgba(0, 0, 0, 0.18),
    0 ${outerEdge}px 0 ${shadeEdge},
    0 ${outerBlur}px ${outerBlur + 10}px rgba(7, 3, 20, 0.3);
  transform: scale(1);
  transform-origin: center;
${baseSurface}
  will-change: transform;
}

.jelly-highlight {
  position: absolute;
  top: 13px;
  left: 24px;
  width: 54px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255, 255, 255, ${glossAlpha});
  transform: rotate(-8deg);
}

.jelly-label {
  position: relative;
  font-size: 0.83rem;
  font-weight: 800;
  letter-spacing: -0.03em;
}

${pressedSurface}
${releaseRule}
@media (prefers-reduced-motion: reduce) {
  .jelly-surface {
    transition: none;
  }

  .jelly-button.is-pressed .jelly-surface {
    transform: none;
    outline: 3px solid ${accent};
    outline-offset: 4px;
  }
}`;

  const json = JSON.stringify(
    {
      version: '0.1',
      component: 'button',
      tokens: {
        fill: t.fill,
        accent: t.accent,
        rim: t.rim,
        radius: t.radius,
        highlight: t.highlight,
        depth: t.depth,
        squash: t.squash,
        preset: t.preset,
      },
      derived: {
        squashX: t.squashX,
        squashY: t.squashY,
        label: t.label,
        contrast: t.contrast,
      },
      preset: t.preset,
      reducedMotion: t.reducedMotion,
    },
    null,
    2,
  );

  return { cssVars, html, css, json };
}

export function initPlayground() {
  if (typeof document === 'undefined') return;
  const stage = document.querySelector('#pg-stage');
  if (!stage) return;

  const control = (id) => document.querySelector(id);
  const controls = {
    fill: control('#pg-fill'),
    accent: control('#pg-accent'),
    rim: control('#pg-rim'),
    radius: control('#pg-radius'),
    highlight: control('#pg-highlight'),
    depth: control('#pg-depth'),
    squash: control('#pg-squash'),
    preset: control('#pg-preset'),
    reduced: control('#pg-reduced'),
  };

  const outputs = {
    cssVars: control('#pg-out-cssvars'),
    html: control('#pg-out-html'),
    css: control('#pg-out-css'),
    json: control('#pg-out-json'),
  };

  const valueOutputs = {
    '#pg-radius-value': (t) => `${t.radius}px`,
    '#pg-highlight-value': (t) => `${t.highlight}%`,
    '#pg-depth-value': (t) => `${t.depth}%`,
    '#pg-squash-value': (t) => `${t.squash}%`,
    '#pg-fill-value': (t) => t.fill,
    '#pg-accent-value': (t) => t.accent,
    '#pg-rim-value': (t) => t.rim,
  };

  const status = control('#pg-status');
  const warningsList = control('#pg-warnings');
  const previewButton = control('#pg-preview-button');
  const previewCard = control('#pg-preview-card');
  const motionQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  let current = buildPlaygroundOutput(DEFAULTS);
  let hasRendered = false;

  function readState() {
    return {
      fill: controls.fill ? controls.fill.value : DEFAULTS.fill,
      accent: controls.accent ? controls.accent.value : DEFAULTS.accent,
      rim: controls.rim ? controls.rim.value : DEFAULTS.rim,
      radius: controls.radius ? Number(controls.radius.value) : DEFAULTS.radius,
      highlight: controls.highlight ? Number(controls.highlight.value) : DEFAULTS.highlight,
      depth: controls.depth ? Number(controls.depth.value) : DEFAULTS.depth,
      squash: controls.squash ? Number(controls.squash.value) : DEFAULTS.squash,
      preset: controls.preset ? controls.preset.value : DEFAULTS.preset,
      reducedMotion: controls.reduced ? controls.reduced.checked : DEFAULTS.reducedMotion,
    };
  }

  function render() {
    const state = readState();
    const tokens = deriveTokens(state);
    const metrics = surfaceMetrics(tokens);
    current = buildPlaygroundOutput(state);

    stage.style.setProperty('--pg-fill', tokens.fill);
    stage.style.setProperty('--pg-fill-light', tokens.stops.light);
    stage.style.setProperty('--pg-fill-dark', tokens.stops.dark);
    stage.style.setProperty('--pg-shade', metrics.shade);
    stage.style.setProperty('--pg-shade-soft', metrics.shadeEdge);
    stage.style.setProperty('--pg-accent', tokens.accent);
    stage.style.setProperty('--pg-rim', tokens.rim);
    stage.style.setProperty('--pg-radius', `${tokens.radius}px`);
    stage.style.setProperty('--pg-highlight', `${tokens.highlight}%`);
    stage.style.setProperty('--pg-depth', `${tokens.depth}%`);
    stage.style.setProperty('--pg-gloss', metrics.glossAlpha);
    stage.style.setProperty('--pg-top-inset', `${metrics.topInset}px`);
    stage.style.setProperty('--pg-bottom-inset', `${metrics.bottomInset}px`);
    stage.style.setProperty('--pg-outer-edge', `${metrics.outerEdge}px`);
    stage.style.setProperty('--pg-outer-blur', `${metrics.outerBlur}px`);
    stage.style.setProperty('--pg-outer-edge-pressed', `${metrics.pressedEdge}px`);
    stage.style.setProperty('--pg-outer-blur-pressed', `${metrics.pressedBlur}px`);
    stage.style.setProperty('--pg-squash-x', String(tokens.squashX));
    stage.style.setProperty('--pg-squash-y', String(tokens.squashY));
    stage.style.setProperty('--pg-label', tokens.label);
    stage.style.setProperty('--pg-press-duration', `${tokens.pressDuration}ms`);
    stage.style.setProperty('--pg-release-duration', `${tokens.releaseDuration}ms`);
    stage.classList.toggle('is-reduced-motion', tokens.reducedMotion);

    [
      [controls.radius, tokens.radius, 999],
      [controls.highlight, tokens.highlight, 100],
      [controls.depth, tokens.depth, 100],
      [controls.squash, tokens.squash, 100],
    ].forEach(([input, value, max]) => {
      if (input) input.style.setProperty('--pg-progress', `${(value / max) * 100}%`);
    });

    if (previewCard) {
      previewCard.style.setProperty('--pg-card-radius', `${Math.min(tokens.radius, 48)}px`);
    }

    Object.entries(outputs).forEach(([key, el]) => {
      if (el) el.textContent = current[key];
    });

    Object.entries(valueOutputs).forEach(([selector, format]) => {
      const el = control(selector);
      if (el) el.textContent = format(tokens);
    });

    if (warningsList) {
      warningsList.replaceChildren(
        ...tokens.warnings.map((warning) => {
          const item = document.createElement('li');
          item.textContent = warning;
          return item;
        }),
      );
      warningsList.hidden = tokens.warnings.length === 0;
    }

    if (status) {
      if (!hasRendered) {
        status.textContent = 'Defaults loaded.';
      } else if (tokens.warnings.length) {
        status.textContent = `Preview updated with ${tokens.warnings.length} warning${tokens.warnings.length > 1 ? 's' : ''}.`;
      } else {
        status.textContent = 'Preview updated.';
      }
    }

    hasRendered = true;
  }

  Object.values(controls).forEach((el) => {
    if (!el) return;
    el.addEventListener('input', render);
    el.addEventListener('change', render);
  });

  if (previewButton) {
    const press = () => previewButton.classList.add('is-pressed');
    const release = () => previewButton.classList.remove('is-pressed');

    previewButton.addEventListener('pointerdown', (event) => {
      if (typeof previewButton.setPointerCapture === 'function') {
        previewButton.setPointerCapture(event.pointerId);
      }
      press();
    });
    previewButton.addEventListener('pointerup', release);
    previewButton.addEventListener('pointercancel', release);
    previewButton.addEventListener('lostpointercapture', release);
    previewButton.addEventListener('keydown', (event) => {
      if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) press();
    });
    previewButton.addEventListener('keyup', (event) => {
      if (event.key === ' ' || event.key === 'Enter') release();
    });
    previewButton.addEventListener('blur', release);
    previewButton.addEventListener('click', () => {
      if (status) status.textContent = 'Activated. This preview has no product action.';
    });
  }

  const tabs = [...document.querySelectorAll('.pg-tab')];
  const panels = [...document.querySelectorAll('.pg-panel')];

  function selectTab(nextTab) {
    tabs.forEach((tab) => {
      const selected = tab === nextTab;
      const panel = document.querySelector(`#${tab.getAttribute('aria-controls')}`);
      tab.classList.toggle('is-selected', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (panel) panel.hidden = !selected;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const nextIndex = event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? tabs.length - 1
          : (index + (event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1) + tabs.length) % tabs.length;
      tabs[nextIndex].focus();
      selectTab(tabs[nextIndex]);
    });
  });

  if (panels.length && tabs.length) selectTab(tabs[0]);

  async function copyText(text, button, label) {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      } else {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.append(area);
        try {
          area.select();
          copied = document.execCommand('copy') === true;
        } finally {
          area.remove();
        }
      }
    } catch {
      copied = false;
    }
    button.textContent = copied ? 'Copied' : 'Copy failed';
    window.setTimeout(() => { button.textContent = label; }, 1600);
  }

  document.querySelectorAll('.pg-copy').forEach((button) => {
    const key = button.dataset.copy === 'cssvars' ? 'cssVars' : button.dataset.copy;
    const label = button.textContent;
    button.addEventListener('click', () => copyText(current[key] ?? '', button, label));
  });

  function syncSystemMotion() {
    if (!motionQuery || !controls.reduced) return;
    if (motionQuery.matches) {
      controls.reduced.checked = true;
      controls.reduced.disabled = true;
    } else if (controls.reduced.disabled) {
      controls.reduced.disabled = false;
      controls.reduced.checked = false;
    }
  }

  if (motionQuery) {
    syncSystemMotion();
    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', () => {
        syncSystemMotion();
        render();
      });
    }
  }

  render();
}
