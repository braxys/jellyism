import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useJelly } from '../../context/JellyContext.jsx';
import { playTab } from '../../utils/jellySound.js';

export function JellyAccordion({ items = [], defaultOpen = 0, className = '' }) {
  const { soundEnabled } = useJelly();
  const [openIndex, setOpenIndex] = useState(defaultOpen);

  const toggle = (index) => {
    if (soundEnabled) playTab();
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <div className={`grid gap-3 ${className}`}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.id || item.title}
            className="jelly-glass overflow-hidden transition-all"
            style={{
              borderRadius: 'calc(var(--jelly-radius) - 2px)',
              borderColor: isOpen
                ? 'color-mix(in srgb, var(--jelly-primary) 48%, rgba(255,255,255,0.75))'
                : undefined,
            }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(index)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-5 py-4 text-left font-display text-sm font-bold transition hover:bg-[var(--jelly-tint)]/50 sm:text-base"
              style={{ color: 'var(--ink)' }}
            >
              <span>{item.title}</span>
              <span
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300"
                style={{
                  background: isOpen ? 'var(--jelly-primary)' : 'var(--jelly-tint)',
                  color: isOpen ? 'var(--jelly-on-primary)' : 'var(--jelly-primary)',
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transitionTimingFunction: 'var(--jelly-spring)',
                }}
              >
                <ChevronDown size={17} strokeWidth={2.8} />
              </span>
            </button>
            {isOpen && (
              <div
                className="animate-jelly-bounce-in px-5 pb-5 text-sm leading-relaxed"
                style={{ color: 'var(--ink-muted)' }}
              >
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
