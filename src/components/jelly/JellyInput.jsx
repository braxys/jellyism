import React, { useId, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export function JellyInput({
  label,
  hint,
  error,
  success,
  icon: Icon,
  className = '',
  id,
  ...props
}) {
  const autoId = useId();
  const inputId = id || autoId;
  const [focused, setFocused] = useState(false);

  return (
    <div className={`grid gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="font-display text-sm font-semibold"
          style={{ color: 'var(--ink)' }}
        >
          {label}
        </label>
      )}
      <div
        className={`jelly-mold relative flex items-center gap-2.5 px-4 ${
          error ? 'animate-jelly-shake' : ''
        }`}
        style={{
          minHeight: 48,
          borderColor: error
            ? 'var(--jelly-danger)'
            : success
              ? 'var(--jelly-success)'
              : focused
                ? 'var(--jelly-primary)'
                : undefined,
          boxShadow: focused
            ? error
              ? '0 0 0 4px rgba(244, 63, 94, 0.22), inset 0 2px 6px var(--mold-shadow-top)'
              : success
                ? '0 0 0 4px rgba(34, 197, 94, 0.22), inset 0 2px 6px var(--mold-shadow-top)'
                : '0 0 0 4px var(--jelly-tint), inset 0 2px 6px var(--mold-shadow-top)'
            : undefined,
          transform: focused ? 'scale(1.01, 0.99)' : undefined,
        }}
      >
        {Icon && (
          <Icon
            size={17}
            style={{
              color: focused ? 'var(--jelly-primary)' : 'var(--ink-subtle)',
              flexShrink: 0,
            }}
          />
        )}
        <input
          id={inputId}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          className="w-full border-0 bg-transparent py-2.5 text-sm font-semibold outline-none placeholder:opacity-55"
          style={{ color: 'var(--ink)' }}
          aria-invalid={Boolean(error)}
          {...props}
        />
        {error && <AlertCircle size={17} style={{ color: 'var(--jelly-danger)', flexShrink: 0 }} />}
        {!error && success && (
          <CheckCircle2 size={17} style={{ color: 'var(--jelly-success)', flexShrink: 0 }} />
        )}
      </div>
      {error ? (
        <p className="m-0 flex items-center gap-1 text-xs font-bold" style={{ color: 'var(--jelly-danger)' }}>
          {error}
        </p>
      ) : success && typeof success === 'string' ? (
        <p className="m-0 text-xs font-bold" style={{ color: 'var(--jelly-success-deep)' }}>
          {success}
        </p>
      ) : hint ? (
        <p className="m-0 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function JellyTextarea({
  label,
  hint,
  error,
  rows = 4,
  className = '',
  id,
  ...props
}) {
  const autoId = useId();
  const textareaId = id || autoId;
  const [focused, setFocused] = useState(false);

  return (
    <div className={`grid gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={textareaId}
          className="font-display text-sm font-semibold"
          style={{ color: 'var(--ink)' }}
        >
          {label}
        </label>
      )}
      <div
        className={`jelly-mold relative p-1 ${error ? 'animate-jelly-shake' : ''}`}
        style={{
          borderColor: error
            ? 'var(--jelly-danger)'
            : focused
              ? 'var(--jelly-primary)'
              : undefined,
          boxShadow: focused
            ? '0 0 0 4px var(--jelly-tint), inset 0 2px 6px var(--mold-shadow-top)'
            : undefined,
        }}
      >
        <textarea
          id={textareaId}
          rows={rows}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          className="w-full resize-y border-0 bg-transparent px-3.5 py-2.5 text-sm font-semibold outline-none placeholder:opacity-55"
          style={{ color: 'var(--ink)' }}
          aria-invalid={Boolean(error)}
          {...props}
        />
      </div>
      {error ? (
        <p className="m-0 text-xs font-bold" style={{ color: 'var(--jelly-danger)' }}>
          {error}
        </p>
      ) : hint ? (
        <p className="m-0 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
