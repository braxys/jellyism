import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { COMPONENTS_DATA } from '../data/componentsData.jsx';
import { JellyText } from '../components/JellyText.jsx';
import { JellyBadge, JellyCard, JellyInput } from '../components/jelly/index.js';

export function ComponentsIndexPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMPONENTS_DATA;
    return COMPONENTS_DATA.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="grid gap-8">
      <header className="grid gap-4">
        <JellyBadge size="sm" dot className="w-fit">12 Components</JellyBadge>
        <h1 className="m-0 font-display text-4xl font-normal sm:text-5xl" style={{ color: 'var(--ink)' }}>
          <JellyText text="All Components" />
        </h1>
        <p className="m-0 max-w-2xl text-base font-medium" style={{ color: 'var(--ink-muted)' }}>
          Browse our canonical translucent Jellyism building blocks. Each page includes a live
          preview stage, React + HTML/CSS copy tabs, props reference, and accessibility notes.
        </p>
        <div className="max-w-md">
          <JellyInput
            placeholder="Search components (e.g. switch, toast, button)..."
            icon={Search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <Link key={item.slug} to={`/docs/components/${item.slug}`} className="no-underline">
            <JellyCard magnetic interactive className="flex h-full flex-col justify-between gap-4">
              <div className="grid gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[10px] font-bold uppercase tracking-wider"
                    style={{ color: 'var(--ink-subtle)' }}
                  >
                    {item.category}
                  </span>
                  {item.badge && (
                    <JellyBadge size="sm" variant="soda">
                      {item.badge}
                    </JellyBadge>
                  )}
                </div>
                <h2 className="m-0 font-display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
                  {item.name}
                </h2>
                <p className="m-0 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {item.tagline}
                </p>
              </div>
              <div
                className="inline-flex items-center gap-1.5 font-display text-sm font-bold"
                style={{ color: 'var(--jelly-primary)' }}
              >
                <span>Open docs</span>
                <ArrowRight size={15} />
              </div>
            </JellyCard>
          </Link>
        ))}
      </div>
    </div>
  );
}
