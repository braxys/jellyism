import React, { createContext, useCallback, useContext, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useJelly } from '../../context/JellyContext.jsx';
import { useJellyBounce } from '../../hooks/useJellyBounce.js';
import { playPop } from '../../utils/jellySound.js';

const TONES = {
  info: {
    icon: Info,
    accent: '#38bdf8',
    light: '#bae6fd',
    bg: 'rgba(56, 189, 248, 0.14)',
    text: '#0369a1',
  },
  success: {
    icon: CheckCircle2,
    accent: '#22c55e',
    light: '#bbf7d0',
    bg: 'rgba(34, 197, 94, 0.14)',
    text: '#15803d',
  },
  warning: {
    icon: AlertTriangle,
    accent: '#f59e0b',
    light: '#fde68a',
    bg: 'rgba(245, 158, 11, 0.16)',
    text: '#b45309',
  },
  danger: {
    icon: XCircle,
    accent: '#f43f5e',
    light: '#fecdd3',
    bg: 'rgba(244, 63, 94, 0.14)',
    text: '#be123c',
  },
};

export function JellyAlert({
  tone = 'info',
  title,
  children,
  onDismiss,
  className = '',
}) {
  const palette = TONES[tone] || TONES.info;
  const Icon = palette.icon;
  const { bounceClass, triggerBounce } = useJellyBounce({
    ignoreInteractiveChildren: true,
    durationMs: 620,
  });

  return (
    <div
      role="status"
      onClick={triggerBounce}
      className={`jelly-glass relative flex cursor-pointer items-start gap-3.5 overflow-hidden p-4 ${bounceClass} ${className}`}
      style={{
        background: palette.bg,
        borderColor: `color-mix(in srgb, ${palette.accent} 40%, rgba(255,255,255,0.45))`,
        boxShadow: `inset 0 1px 2px rgba(255,255,255,0.34), 0 8px 20px -10px ${palette.accent}38`,
      }}
    >
      <span
        className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/50 text-white"
        style={{
          background: `linear-gradient(155deg, ${palette.light}, ${palette.accent})`,
          boxShadow: `0 3px 8px ${palette.accent}42`,
        }}
      >
        <Icon size={16} strokeWidth={2.5} />
      </span>
      <div className="min-w-0 flex-1 grid gap-0.5">
        {title && (
          <strong className="font-display text-sm font-bold" style={{ color: 'var(--ink)' }}>
            {title}
          </strong>
        )}
        <div className="text-xs font-semibold leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
          {children}
        </div>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss alert"
          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-0 bg-white/30 text-[var(--ink)] hover:bg-white/55"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}

const ToastContext = createContext(null);

export function JellyToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const { soundEnabled } = useJelly();

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    ({ title, description, tone = 'info', duration = 3200 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      if (soundEnabled) playPop();
      setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }]);
      window.setTimeout(() => dismissToast(id), duration);
    },
    [dismissToast, soundEnabled],
  );

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed right-4 bottom-4 z-[70] flex w-[min(360px,calc(100vw-2rem))] flex-col gap-2.5"
      >
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto animate-jelly-bounce-in">
            <JellyAlert
              tone={toast.tone}
              title={toast.title}
              onDismiss={() => dismissToast(toast.id)}
              className="backdrop-blur-xl"
            >
              {toast.description}
            </JellyAlert>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useJellyToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useJellyToast must be used within JellyToastProvider');
  return ctx;
}
