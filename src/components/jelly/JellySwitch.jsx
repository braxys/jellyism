import React, { useId, useState } from 'react';
import { Check } from 'lucide-react';
import { useJelly } from '../../context/JellyContext.jsx';
import { playToggle } from '../../utils/jellySound.js';

export function JellySwitch({
  checked: controlledChecked,
  defaultChecked = false,
  onChange,
  label,
  description,
  disabled = false,
  gooey = true,
  className = '',
}) {
  const id = useId();
  const { soundEnabled, reducedMotion } = useJelly();
  const [internal, setInternal] = useState(defaultChecked);
  const [stretching, setStretching] = useState(false);

  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : internal;

  const handleToggle = (e) => {
    if (disabled) return;
    const next = e.target.checked;
    if (!isControlled) setInternal(next);
    if (soundEnabled) playToggle(next);
    if (!reducedMotion) {
      setStretching(true);
      window.setTimeout(() => setStretching(false), 260);
    }
    onChange?.(next);
  };

  return (
    <label
      htmlFor={id}
      className={`inline-flex items-center gap-3.5 select-none ${
        disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer'
      } ${className}`}
    >
      <input
        id={id}
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={handleToggle}
        className="peer sr-only"
      />
      <span
        className="jelly-mold relative inline-flex h-[34px] w-[66px] shrink-0 items-center rounded-full p-1 transition-all duration-300 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--jelly-primary)]"
        style={{
          background: checked
            ? 'linear-gradient(155deg, color-mix(in srgb, var(--jelly-light) 45%, transparent), color-mix(in srgb, var(--jelly-primary) 35%, transparent))'
            : undefined,
          borderColor: checked ? 'var(--jelly-primary)' : undefined,
        }}
      >
        {/* Gooey visual layer — NO text inside! */}
        <span
          className={`pointer-events-none absolute inset-0 rounded-full ${
            gooey && !reducedMotion ? 'jelly-goo-layer' : ''
          }`}
          aria-hidden="true"
        >
          <span
            className="absolute top-[5px] left-[5px] h-[22px] w-[22px] rounded-full transition-transform duration-300"
            style={{
              background: checked
                ? 'radial-gradient(circle at 35% 30%, var(--jelly-light), var(--jelly-primary) 65%, var(--jelly-deep))'
                : 'radial-gradient(circle at 35% 30%, #ffffff, #d5c7e3 70%, #a592ba)',
              transform: `translateX(${checked ? 32 : 0}px) scaleX(${
                stretching ? 1.48 : 1
              }) scaleY(${stretching ? 0.8 : 1})`,
              transitionTimingFunction: 'var(--jelly-spring)',
              boxShadow: checked
                ? '0 3px 10px var(--jelly-shadow)'
                : '0 2px 6px rgba(43, 27, 61, 0.2)',
            }}
          />
          {stretching && gooey && !reducedMotion && (
            <span
              className="absolute top-[9px] h-[14px] w-[14px] rounded-full transition-all duration-200"
              style={{
                left: checked ? '16px' : '32px',
                background: checked ? 'var(--jelly-primary)' : '#c5b4d6',
                opacity: 0.78,
              }}
            />
          )}
        </span>

        {/* Crisp specular highlight sitting above the goo layer */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[8px] left-[10px] h-[6px] w-[10px] rounded-full bg-white/80 transition-transform duration-300"
          style={{
            transform: `translateX(${checked ? 32 : 0}px)`,
            transitionTimingFunction: 'var(--jelly-spring)',
          }}
        />
      </span>

      {(label || description) && (
        <span className="grid gap-0.5">
          {label && (
            <span className="font-display text-sm font-semibold" style={{ color: 'var(--ink)' }}>
              {label}
            </span>
          )}
          {description && (
            <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
              {description}
            </span>
          )}
        </span>
      )}
    </label>
  );
}

export function JellyCheckbox({
  checked: controlledChecked,
  defaultChecked = false,
  onChange,
  label,
  description,
  disabled = false,
  className = '',
}) {
  const id = useId();
  const { soundEnabled } = useJelly();
  const [internal, setInternal] = useState(defaultChecked);
  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : internal;

  const handleChange = (e) => {
    if (disabled) return;
    const next = e.target.checked;
    if (!isControlled) setInternal(next);
    if (soundEnabled) playToggle(next);
    onChange?.(next);
  };

  return (
    <label
      htmlFor={id}
      className={`inline-flex items-start gap-3 select-none ${
        disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer'
      } ${className}`}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={handleChange}
        className="peer sr-only"
      />
      <span
        className={`mt-0.5 inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[10px] transition-all duration-200 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--jelly-primary)] ${
          checked ? 'jelly-surface animate-jelly-bounce-in' : 'jelly-mold'
        }`}
        style={
          checked
            ? {
                borderRadius: 10,
                boxShadow:
                  'inset 0 2px 2px rgba(255,255,255,0.75), 0 3px 0 color-mix(in srgb, var(--jelly-deep) 75%, transparent), 0 6px 14px var(--jelly-shadow)',
              }
            : { borderRadius: 10 }
        }
      >
        {checked && (
          <Check
            size={15}
            strokeWidth={3.5}
            className="jelly-content"
            style={{ color: 'var(--jelly-on-primary)' }}
          />
        )}
      </span>
      {(label || description) && (
        <span className="grid gap-0.5">
          {label && (
            <span className="font-display text-sm font-semibold" style={{ color: 'var(--ink)' }}>
              {label}
            </span>
          )}
          {description && (
            <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
              {description}
            </span>
          )}
        </span>
      )}
    </label>
  );
}
