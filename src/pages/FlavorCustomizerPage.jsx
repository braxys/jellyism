import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  DEFAULT_CONFIG,
  FLAVOR_LIST,
  SPEED_LIST,
  deriveFlavorTokens,
  generateCodeExports,
} from '../utils/flavorEngine.js';
import { useJelly } from '../context/JellyContext.jsx';
import { JellyMascot } from '../components/JellyMascot.jsx';
import { JellyText } from '../components/JellyText.jsx';
import {
  JellyBadge,
  JellyButton,
  JellyCard,
  JellyInput,
  JellyProgress,
  JellySlider,
  JellySwitch,
} from '../components/jelly/index.js';
import { CodeBlock } from '../components/docs/CodeBlock.jsx';

export function FlavorCustomizerPage() {
  const { config, setFlavor, updateConfig, theme, toggleTheme } = useJelly();
  const [exportTab, setExportTab] = useState('cssVars');

  const tokens = useMemo(() => deriveFlavorTokens(config), [config]);
  const exports = useMemo(() => generateCodeExports(config), [config]);

  const handleReset = () => {
    setFlavor('strawberry');
    updateConfig(DEFAULT_CONFIG);
  };

  return (
    <div className="grid gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-2">
          <JellyBadge size="sm" dot className="w-fit">Live Theme Studio</JellyBadge>
          <h1 className="m-0 font-display text-4xl font-normal sm:text-5xl" style={{ color: 'var(--ink)' }}>
            <JellyText text="Flavor Customizer" />
          </h1>
          <p className="m-0 max-w-2xl text-base font-medium" style={{ color: 'var(--ink-muted)' }}>
            Every flavor shifts the entire milk canvas, ink tone, and jelly gel smoothly — just
            like Jellico. Dial in your gloss, translucency, and bounce below!
          </p>
        </div>
        <JellyButton size="sm" variant="outline" onClick={handleReset}>
          <RotateCcw size={14} /> Reset Defaults
        </JellyButton>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
        {/* Controls */}
        <JellyCard className="min-w-0">
          <div className="grid min-w-0 gap-6">
          {/* Presets */}
          <div className="grid gap-2.5">
            <span className="font-sans text-sm font-bold" style={{ color: 'var(--ink)' }}>
              Fruit Flavor Presets
            </span>
            <div className="flex flex-wrap gap-2">
              {FLAVOR_LIST.map((f) => {
                const active = config.fill.toLowerCase() === f.fill.toLowerCase();
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFlavor(f.id)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 px-3.5 py-2 font-sans text-xs font-bold transition ${
                      active ? 'shadow-sm' : 'opacity-85 hover:opacity-100'
                    }`}
                    style={{
                      background: active ? f.fill : 'var(--glass-bg)',
                      color: active ? f.label : 'var(--ink)',
                      borderColor: active ? 'var(--ink)' : 'var(--glass-outline)',
                    }}
                  >
                    {!active && (
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: f.fill }}
                      />
                    )}
                    <span>{f.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Color Picker */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="min-w-0 grid gap-1.5">
              <span className="font-sans text-xs font-bold" style={{ color: 'var(--ink)' }}>
                Primary Fill
              </span>
              <div className="jelly-mold flex min-w-0 items-center gap-2 px-3 py-2">
                <input
                  type="color"
                  value={tokens.fill}
                  onChange={(e) => updateConfig({ fill: e.target.value })}
                  className="h-7 w-9 shrink-0 cursor-pointer border-0 bg-transparent p-0"
                />
                <span className="truncate font-mono text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                  {tokens.fill}
                </span>
              </div>
            </label>
            <label className="min-w-0 grid gap-1.5">
              <span className="font-sans text-xs font-bold" style={{ color: 'var(--ink)' }}>
                Secondary Glow
              </span>
              <div className="jelly-mold flex min-w-0 items-center gap-2 px-3 py-2">
                <input
                  type="color"
                  value={tokens.secondary}
                  onChange={(e) => updateConfig({ secondary: e.target.value })}
                  className="h-7 w-9 shrink-0 cursor-pointer border-0 bg-transparent p-0"
                />
                <span className="truncate font-mono text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                  {tokens.secondary}
                </span>
              </div>
            </label>
          </div>

          {/* Sliders */}
          <div className="grid gap-4">
            <JellySlider
              label="Corner Puffiness (Radius)"
              min={8}
              max={48}
              value={config.radius}
              onChange={(radius) => updateConfig({ radius })}
              unit="px"
            />
            <JellySlider
              label="Surface Shine (Gloss)"
              min={0}
              max={100}
              value={config.gloss}
              onChange={(gloss) => updateConfig({ gloss })}
              unit="%"
            />
            <JellySlider
              label="Gel Opacity (Translucency)"
              min={35}
              max={100}
              value={config.translucency}
              onChange={(translucency) => updateConfig({ translucency })}
              unit="%"
            />
            <JellySlider
              label="Wobble Bounciness"
              min={0}
              max={160}
              value={config.wobble}
              onChange={(wobble) => updateConfig({ wobble })}
              unit="%"
            />
          </div>

          {/* Speed Pills */}
          <div className="grid gap-2">
            <span className="font-sans text-sm font-bold" style={{ color: 'var(--ink)' }}>
              Spring Feel Preset
            </span>
            <div className="flex flex-wrap gap-2">
              {SPEED_LIST.map((sp) => (
                <JellyButton
                  key={sp.id}
                  size="sm"
                  variant={config.speed === sp.id ? 'juicy' : 'outline'}
                  onClick={() => updateConfig({ speed: sp.id })}
                >
                  {sp.label}
                </JellyButton>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap items-center gap-6 border-t pt-4" style={{ borderColor: 'var(--glass-outline)' }}>
            <JellySwitch
              checked={theme === 'dark'}
              onChange={toggleTheme}
              label="Dark Berry Mode"
            />
            <JellySwitch
              checked={Boolean(config.reducedMotion)}
              onChange={(reducedMotion) => updateConfig({ reducedMotion })}
              label="Reduced Motion"
            />
          </div>
          </div>
        </JellyCard>

        {/* Live Preview Stage */}
        <div className="min-w-0 grid content-start gap-5">
          <JellyCard className="min-w-0">
          <div className="grid min-w-0 gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="m-0 font-display text-xl font-normal" style={{ color: 'var(--ink)' }}>
                Live Preview
              </h2>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-bold"
                style={{
                  background:
                    tokens.contrast >= 4.5 ? 'rgba(34,197,94,0.16)' : 'rgba(244,63,94,0.16)',
                  color:
                    tokens.contrast >= 4.5
                      ? theme === 'dark'
                        ? '#86efac'
                        : '#15803d'
                      : theme === 'dark'
                        ? '#fda4af'
                        : '#be123c',
                }}
              >
                {tokens.contrast >= 4.5 ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
                Contrast {tokens.contrast}:1
              </span>
            </div>

            <div
              className="relative flex flex-col items-center gap-5 overflow-hidden rounded-3xl jelly-dot-grid p-6"
              style={{ background: 'var(--mold-bg)' }}
            >
              <JellyMascot size="md" showBubble />
              <div className="flex flex-wrap items-center justify-center gap-3">
                <JellyButton magnetic>Squish Me!</JellyButton>
                <JellyButton variant="soda">Soda Glass</JellyButton>
                <JellyBadge dot>Live Token</JellyBadge>
              </div>
              <div className="w-full max-w-xs">
                <JellyProgress label="Soft Shine" value={config.gloss} />
              </div>
              <div className="w-full max-w-xs">
                <JellyInput placeholder="Test input glow..." />
              </div>
            </div>

            {tokens.warnings.length > 0 && (
              <ul
                className="m-0 grid gap-1.5 rounded-2xl border p-3.5 text-xs font-bold"
                style={{
                  background: 'rgba(245, 158, 11, 0.14)',
                  borderColor: 'rgba(245, 158, 11, 0.45)',
                  color: 'var(--ink)',
                  listStyle: 'none',
                }}
              >
                {tokens.warnings.map((w) => (
                  <li key={w} className="flex items-start gap-2">
                    <AlertTriangle size={14} className="mt-0.5 shrink-0 text-amber-500" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </JellyCard>
        </div>
      </div>

      {/* Export Code Panel */}
      <JellyCard className="grid gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="m-0 font-display text-2xl font-normal" style={{ color: 'var(--ink)' }}>
            Export Your Flavor
          </h2>
          <div className="jelly-mold inline-flex flex-wrap gap-1 p-1" style={{ borderRadius: 999 }}>
            {[
              { id: 'cssVars', label: 'CSS Variables' },
              { id: 'vanillaCss', label: 'Vanilla CSS' },
              { id: 'tailwindTheme', label: 'Tailwind v4' },
              { id: 'json', label: 'JSON' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setExportTab(t.id)}
                className={`cursor-pointer rounded-full border-0 px-3 py-1.5 font-sans text-xs font-bold transition ${
                  exportTab === t.id ? 'jelly-surface' : 'bg-transparent'
                }`}
                style={{
                  borderRadius: 999,
                  color: exportTab === t.id ? 'var(--jelly-on-primary)' : 'var(--ink-muted)',
                }}
              >
                <span className="jelly-content">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <CodeBlock
          code={exports[exportTab]}
          language={exportTab === 'json' ? 'json' : 'css'}
          title={
            exportTab === 'cssVars'
              ? 'jelly-vars.css'
              : exportTab === 'vanillaCss'
                ? 'jelly-button.css'
                : exportTab === 'tailwindTheme'
                  ? 'tailwind-theme.css'
                  : 'jelly-tokens.json'
          }
        />
      </JellyCard>
    </div>
  );
}
