import React from 'react';
import { Link } from 'react-router-dom';
import { JellyMascot } from '../JellyMascot.jsx';

export function Footer() {
  return (
    <footer className="relative z-10 mt-20 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className="jelly-glass flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8"
          style={{ borderRadius: 'calc(var(--jelly-radius) + 8px)' }}
        >
          <div className="flex items-center gap-3.5">
            <JellyMascot size="md" showBubble />
            <div>
              <p className="m-0 font-display text-xl font-bold" style={{ color: 'var(--ink)' }}>
                Jellyism
              </p>
              <p className="m-0 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                Open design reference for translucent, glossy, bouncy interfaces.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-display text-sm font-semibold">
            <Link to="/docs" className="no-underline hover:underline" style={{ color: 'var(--ink-muted)' }}>
              Docs
            </Link>
            <Link to="/docs/components" className="no-underline hover:underline" style={{ color: 'var(--ink-muted)' }}>
              Components
            </Link>
            <Link to="/docs/effects" className="no-underline hover:underline" style={{ color: 'var(--ink-muted)' }}>
              Effects Lab
            </Link>
            <Link to="/docs/flavors" className="no-underline hover:underline" style={{ color: 'var(--ink-muted)' }}>
              Flavors
            </Link>
            <a
              href="https://github.com/braxys/jellyism"
              target="_blank"
              rel="noreferrer"
              className="no-underline hover:underline"
              style={{ color: 'var(--jelly-primary)' }}
            >
              GitHub ↗
            </a>
          </div>
        </div>
        <p className="mt-4 text-center text-xs font-semibold" style={{ color: 'var(--ink-subtle)' }}>
          Made with squish, gloss, and spring physics · Jellyism v2.0 Reference
        </p>
      </div>
    </footer>
  );
}
