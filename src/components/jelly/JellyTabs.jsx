import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useJelly } from '../../context/JellyContext.jsx';
import { playTab } from '../../utils/jellySound.js';

export function JellyTabs({
  tabs = [],
  defaultValue,
  value: controlledValue,
  onChange,
  gooey = true,
  className = '',
}) {
  const { soundEnabled, reducedMotion } = useJelly();
  const [internal, setInternal] = useState(defaultValue || tabs[0]?.value);
  const activeValue = controlledValue !== undefined ? controlledValue : internal;

  const listRef = useRef(null);
  const tabRefs = useRef({});
  const [pill, setPill] = useState({ left: 4, width: 80, ready: false });

  const updatePill = () => {
    const activeEl = tabRefs.current[activeValue];
    const containerEl = listRef.current;
    if (!activeEl || !containerEl) return;
    const cRect = containerEl.getBoundingClientRect();
    const tRect = activeEl.getBoundingClientRect();
    setPill({
      left: tRect.left - cRect.left,
      width: tRect.width,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    updatePill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeValue, tabs.length]);

  useEffect(() => {
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeValue]);

  const selectTab = (nextVal) => {
    if (nextVal === activeValue) return;
    if (controlledValue === undefined) setInternal(nextVal);
    if (soundEnabled) playTab();
    onChange?.(nextVal);
  };

  const handleKeyDown = (event, index) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const nextIdx =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? tabs.length - 1
          : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    const target = tabs[nextIdx];
    if (!target) return;
    selectTab(target.value);
    tabRefs.current[target.value]?.focus();
  };

  const activeTab = tabs.find((t) => t.value === activeValue) || tabs[0];

  return (
    <div className={`grid gap-4 ${className}`}>
      <div
        ref={listRef}
        role="tablist"
        className="jelly-mold relative inline-flex w-fit max-w-full flex-wrap items-center gap-1 overflow-x-auto p-1.5"
        style={{ borderRadius: 999 }}
      >
        {/* Animated liquid jelly pill sitting behind crisp text */}
        {pill.ready && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-1.5 left-0 ${
              gooey && !reducedMotion ? 'jelly-goo-layer' : ''
            }`}
            style={{ width: '100%' }}
          >
            <div
              className="jelly-surface h-full rounded-full"
              style={{
                position: 'absolute',
                left: 0,
                width: `${pill.width}px`,
                transform: `translateX(${pill.left}px)`,
                borderRadius: 999,
                transition: reducedMotion
                  ? 'none'
                  : 'transform 460ms var(--jelly-spring), width 360ms var(--jelly-spring)',
                boxShadow:
                  'inset 0 2px 3px rgba(255,255,255,0.75), inset 0 -5px 10px color-mix(in srgb, var(--jelly-glow) 55%, transparent), 0 4px 12px -2px var(--jelly-shadow)',
              }}
            />
          </div>
        )}

        {tabs.map((tab, index) => {
          const isSelected = tab.value === activeValue;
          return (
            <button
              key={tab.value}
              ref={(el) => {
                tabRefs.current[tab.value] = el;
              }}
              role="tab"
              type="button"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(tab.value)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="relative z-10 inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border-0 bg-transparent px-4 py-2 font-display text-sm font-semibold transition-colors"
              style={{
                color: isSelected ? 'var(--jelly-on-primary)' : 'var(--ink-muted)',
              }}
            >
              {tab.icon && <span className="inline-flex">{tab.icon}</span>}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab?.content && (
        <div
          role="tabpanel"
          key={activeTab.value}
          className="animate-jelly-bounce-in jelly-glass p-5 text-sm leading-relaxed"
          style={{ color: 'var(--ink-muted)' }}
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
}
