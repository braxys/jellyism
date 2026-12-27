import React, { useState } from 'react';
import { Code2, Eye, FileCode2 } from 'lucide-react';
import { FLAVOR_LIST } from '../../utils/flavorEngine.js';
import { CodeBlock } from './CodeBlock.jsx';

export function ComponentPreview({
  children,
  reactCode = '',
  htmlCssCode = '',
  title,
}) {
  const [tab, setTab] = useState('preview');
  const [bgStyle, setBgStyle] = useState('blobs');
  const [localFlavor, setLocalFlavor] = useState(null);

  const stageBgClass =
    bgStyle === 'dots'
      ? 'jelly-dot-grid'
      : bgStyle === 'plain'
        ? ''
        : 'jelly-dot-grid';

  return (
    <div className="jelly-glass overflow-hidden" style={{ borderRadius: 'calc(var(--jelly-radius) + 6px)' }}>
      {/* Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3"
        style={{ borderColor: 'var(--glass-outline)' }}
      >
        {/* View Tabs */}
        <div className="jelly-mold inline-flex items-center gap-1 p-1" style={{ borderRadius: 999 }}>
          {[
            { id: 'preview', label: 'Preview', icon: Eye },
            { id: 'react', label: 'React', icon: Code2 },
            { id: 'css', label: 'HTML + CSS', icon: FileCode2 },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-0 px-3 py-1.5 font-display text-xs font-semibold transition ${
                  active ? 'jelly-surface' : 'bg-transparent hover:bg-[var(--jelly-tint)]/50'
                }`}
                style={{
                  borderRadius: 999,
                  color: active ? 'var(--jelly-on-primary)' : 'var(--ink-muted)',
                  boxShadow: active
                    ? 'inset 0 1px 2px rgba(255,255,255,0.7), 0 3px 8px -2px var(--jelly-shadow)'
                    : undefined,
                }}
              >
                <span className="jelly-content inline-flex items-center gap-1.5">
                  <Icon size={13} />
                  <span>{item.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Stage Controls */}
        {tab === 'preview' && (
          <div className="flex flex-wrap items-center gap-2">
            {/* Local Flavor override dots */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setLocalFlavor(null)}
                className="cursor-pointer rounded-full border border-white/60 px-2 py-0.5 font-mono text-[10px] font-bold"
                style={{
                  background: !localFlavor ? 'var(--jelly-tint)' : 'transparent',
                  color: 'var(--ink-muted)',
                }}
              >
                Site
              </button>
              {FLAVOR_LIST.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  title={`Preview in ${f.name}`}
                  aria-label={`Preview in ${f.name}`}
                  onClick={() => setLocalFlavor(f.id)}
                  className="h-4 w-4 cursor-pointer rounded-full border p-0 transition hover:scale-125"
                  style={{
                    background: f.fill,
                    borderColor: localFlavor === f.id ? 'var(--ink)' : 'rgba(255,255,255,0.85)',
                  }}
                />
              ))}
            </div>

            <div className="flex items-center gap-1 rounded-full border border-white/50 p-0.5" style={{ background: 'var(--mold-bg)' }}>
              {['blobs', 'dots', 'plain'].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setBgStyle(mode)}
                  className="cursor-pointer rounded-full border-0 px-2 py-0.5 font-mono text-[10px] font-semibold capitalize transition"
                  style={{
                    background: bgStyle === mode ? 'var(--glass-bg-strong)' : 'transparent',
                    color: bgStyle === mode ? 'var(--ink)' : 'var(--ink-subtle)',
                  }}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Body */}
      {tab === 'preview' ? (
        <div
          data-flavor={localFlavor || undefined}
          className={`relative flex min-h-[260px] flex-wrap items-center justify-center gap-4 overflow-hidden p-8 sm:p-12 ${stageBgClass}`}
        >
          {bgStyle === 'blobs' && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <span
                className="absolute -top-10 left-[12%] h-44 w-44 rounded-full blur-2xl"
                style={{ background: 'var(--jelly-light)', opacity: 0.55 }}
              />
              <span
                className="absolute -bottom-10 right-[14%] h-48 w-48 rounded-full blur-2xl"
                style={{ background: 'var(--jelly-secondary)', opacity: 0.4 }}
              />
            </div>
          )}
          <div className="relative z-10 flex w-full flex-wrap items-center justify-center gap-4">
            {children}
          </div>
        </div>
      ) : tab === 'react' ? (
        <div className="p-4">
          <CodeBlock code={reactCode} language="jsx" title={`${title || 'Component'}.jsx`} />
        </div>
      ) : (
        <div className="p-4">
          <CodeBlock code={htmlCssCode} language="html" title={`${title || 'component'}.html`} />
        </div>
      )}
    </div>
  );
}
