import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, PanelLeft } from 'lucide-react';
import { DOCS_NAV, FLAT_DOCS_NAV } from '../../data/docsNav.js';
import { Footer } from './Footer.jsx';

export function DocsLayout({ children }) {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const currentIdx = FLAT_DOCS_NAV.findIndex((item) => item.to === location.pathname);
  const prevItem = currentIdx > 0 ? FLAT_DOCS_NAV[currentIdx - 1] : null;
  const nextItem =
    currentIdx >= 0 && currentIdx < FLAT_DOCS_NAV.length - 1
      ? FLAT_DOCS_NAV[currentIdx + 1]
      : null;

  const renderSidebarLinks = () => (
    <div className="grid gap-6">
      {DOCS_NAV.map((group) => (
        <div key={group.title} className="grid gap-1.5">
          <p
            className="m-0 px-3 font-mono text-[11px] font-semibold uppercase tracking-wider"
            style={{ color: 'var(--ink-subtle)' }}
          >
            {group.title}
          </p>
          <div className="grid gap-1">
            {group.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/docs' || item.to === '/docs/components'}
                className={({ isActive }) =>
                  `flex items-center justify-between gap-2 rounded-2xl px-3 py-2 font-display text-sm font-semibold no-underline transition-all ${
                    isActive
                      ? 'jelly-surface'
                      : 'hover:bg-[var(--jelly-tint)]/60'
                  }`
                }
                style={({ isActive }) => ({
                  color: isActive ? 'var(--jelly-on-primary)' : 'var(--ink-muted)',
                  borderRadius: 16,
                  boxShadow: isActive
                    ? 'inset 0 1.5px 2px rgba(255,255,255,0.75), 0 4px 12px -2px var(--jelly-shadow)'
                    : undefined,
                })}
              >
                <span className="jelly-content">{item.label}</span>
                {item.badge && (
                  <span
                    className="jelly-content rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
                    style={{
                      background: 'rgba(255,255,255,0.45)',
                      color: 'inherit',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="relative z-10">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        {/* Mobile Docs Drawer Toggle */}
        <div className="mb-4 lg:hidden">
          <button
            type="button"
            onClick={() => setDrawerOpen((o) => !o)}
            className="jelly-glass inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-display text-sm font-semibold"
            style={{ color: 'var(--ink)', borderRadius: 999 }}
          >
            <PanelLeft size={16} />
            <span>{drawerOpen ? 'Hide Docs Menu' : 'Docs Menu'}</span>
          </button>
          {drawerOpen && (
            <aside className="animate-jelly-bounce-in jelly-glass mt-3 p-4">
              {renderSidebarLinks()}
            </aside>
          )}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Desktop Sticky Sidebar */}
          <aside className="hidden lg:block">
            <div
              className="jelly-glass sticky top-24 max-h-[calc(100vh-7.5rem)] overflow-y-auto p-4"
              style={{ borderRadius: 'calc(var(--jelly-radius) + 4px)' }}
            >
              {renderSidebarLinks()}
            </div>
          </aside>

          {/* Main Content */}
          <main className="min-w-0">
            <div className="grid gap-8">{children}</div>

            {/* Previous / Next Pagination */}
            {(prevItem || nextItem) && (
              <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {prevItem ? (
                  <Link
                    to={prevItem.to}
                    className="jelly-glass group flex items-center gap-3 p-4 no-underline transition hover:-translate-y-1"
                  >
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full"
                      style={{ background: 'var(--jelly-tint)', color: 'var(--jelly-primary)' }}
                    >
                      <ArrowLeft size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="m-0 font-mono text-[10px] uppercase" style={{ color: 'var(--ink-subtle)' }}>
                        Previous
                      </p>
                      <p className="m-0 truncate font-display text-base font-bold" style={{ color: 'var(--ink)' }}>
                        {prevItem.label}
                      </p>
                    </div>
                  </Link>
                ) : (
                  <div />
                )}

                {nextItem && (
                  <Link
                    to={nextItem.to}
                    className="jelly-glass group flex items-center justify-end gap-3 p-4 text-right no-underline transition hover:-translate-y-1"
                  >
                    <div className="min-w-0">
                      <p className="m-0 font-mono text-[10px] uppercase" style={{ color: 'var(--ink-subtle)' }}>
                        Next
                      </p>
                      <p className="m-0 truncate font-display text-base font-bold" style={{ color: 'var(--ink)' }}>
                        {nextItem.label}
                      </p>
                    </div>
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full"
                      style={{ background: 'var(--jelly-tint)', color: 'var(--jelly-primary)' }}
                    >
                      <ArrowRight size={18} />
                    </span>
                  </Link>
                )}
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
