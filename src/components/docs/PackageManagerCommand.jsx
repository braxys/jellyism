import React, { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useJellyPop } from '../../hooks/useJellyPop.js';

const PACKAGE_MANAGERS = [
  { id: 'pnpm', label: 'pnpm', prefix: 'pnpm dlx shadcn@latest' },
  { id: 'npm', label: 'npm', prefix: 'npx shadcn@latest' },
  { id: 'yarn', label: 'yarn', prefix: 'yarn shadcn@latest' },
  { id: 'bun', label: 'bun', prefix: 'bunx --bun shadcn@latest' },
];

const STORAGE_KEY = 'jellyism-pm';
const SYNC_EVENT = 'jellyism-pm-change';

function getInitialPm() {
  if (typeof window === 'undefined') return 'npm';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (PACKAGE_MANAGERS.some((pm) => pm.id === saved)) return saved;
  } catch {
    // Ignore storage access errors.
  }
  return 'npm';
}

export function PackageManagerCommand({ action = 'add', url, title }) {
  const [pmId, setPmId] = useState(getInitialPm);
  const [copied, setCopied] = useState(false);
  const { triggerPop } = useJellyPop();

  useEffect(() => {
    const handleSync = (event) => {
      const next = event.detail;
      if (PACKAGE_MANAGERS.some((pm) => pm.id === next)) {
        setPmId(next);
      }
    };
    window.addEventListener(SYNC_EVENT, handleSync);
    return () => window.removeEventListener(SYNC_EVENT, handleSync);
  }, []);

  const activePm = PACKAGE_MANAGERS.find((pm) => pm.id === pmId) || PACKAGE_MANAGERS[1];
  const command = `${activePm.prefix} ${action} ${url}`;

  const handleSelectPm = (nextId) => {
    setPmId(nextId);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextId);
    } catch {
      // Ignore storage quota errors.
    }
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: nextId }));
  };

  const handleCopy = async (event) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      triggerPop(event, '#22c55e', 6);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const area = document.createElement('textarea');
      area.value = command;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div
      className="relative overflow-hidden rounded-[20px] border border-white/15 shadow-xl"
      style={{ background: 'var(--code-bg)', color: 'var(--code-ink)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-2">
        <div className="flex items-center gap-1" role="tablist" aria-label={title || 'Package manager'}>
          {PACKAGE_MANAGERS.map((pm) => {
            const active = pm.id === pmId;
            return (
              <button
                key={pm.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectPm(pm.id)}
                className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition ${
                  active
                    ? 'border-white/35 text-white shadow-sm'
                    : 'border-transparent bg-transparent text-white/60 hover:bg-white/10 hover:text-white'
                }`}
                style={active ? { background: 'var(--jelly-primary)' } : undefined}
              >
                {pm.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="jelly-hover-wobble inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-display text-xs font-semibold text-white transition hover:bg-white/20"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>

      <pre className="m-0 max-w-full overflow-x-auto px-4 py-3.5 font-mono text-xs leading-relaxed sm:text-[13px]">
        <code>{command}</code>
      </pre>
    </div>
  );
}
