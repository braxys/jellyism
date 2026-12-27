import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useJellyBounce } from '../../hooks/useJellyBounce.js';

export function JellyDialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  maxWidth = '480px',
}) {
  const { bounceClass, triggerBounce } = useJellyBounce({
    ignoreInteractiveChildren: true,
    durationMs: 620,
  });

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'jelly-dialog-title' : undefined}
    >
      {/* Frosted backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 transition-opacity"
        style={{
          background: 'rgba(26, 12, 46, 0.42)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
      />

      {/* Bouncy satin modal card */}
      <div
        onClick={triggerBounce}
        className={`animate-jelly-bounce-in jelly-glass relative z-10 w-full overflow-hidden p-6 sm:p-7 ${bounceClass}`}
        style={{
          maxWidth,
          background: 'var(--glass-bg-strong)',
          borderRadius: 'calc(var(--jelly-radius) + 8px)',
        }}
      >
        {/* Top glossy sheen bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-8 left-8 h-1 rounded-b-full opacity-80"
          style={{
            background:
              'linear-gradient(90deg, var(--jelly-light), var(--jelly-primary), var(--jelly-secondary))',
          }}
        />

        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="grid gap-1">
            {title && (
              <h3
                id="jelly-dialog-title"
                className="m-0 font-display text-xl font-bold sm:text-2xl"
                style={{ color: 'var(--ink)' }}
              >
                {title}
              </h3>
            )}
            {description && (
              <p className="m-0 text-sm font-medium" style={{ color: 'var(--ink-muted)' }}>
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="jelly-hover-wobble inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/60 transition hover:scale-105"
            style={{
              background: 'var(--jelly-tint)',
              color: 'var(--ink)',
            }}
          >
            <X size={18} strokeWidth={2.6} />
          </button>
        </div>

        <div className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
          {children}
        </div>

        {footer && <div className="mt-6 flex flex-wrap items-center justify-end gap-3">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}
