import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Github, Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { FLAVOR_LIST } from '../../utils/flavorEngine.js';
import { useJelly } from '../../context/JellyContext.jsx';
import { playBloop, playPop } from '../../utils/jellySound.js';
import { JellyMascot } from '../JellyMascot.jsx';

const NAV_LINKS = [
  { to: '/docs', label: 'Docs', end: true },
  { to: '/docs/components', label: 'Components' },
  { to: '/docs/effects', label: 'Effects Lab' },
  { to: '/docs/flavors', label: 'Flavors' },
];

export function Navbar() {
  const { theme, toggleTheme, flavor, setFlavor, soundEnabled, toggleSound } = useJelly();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSoundClick = () => {
    const turningOn = !soundEnabled;
    toggleSound();
    if (turningOn) {
      window.setTimeout(() => playBloop(), 20);
    }
  };

  const handleFlavorSelect = (id) => {
    setFlavor(id);
    if (soundEnabled) playPop();
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div
        className="jelly-glass mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-5"
        style={{
          borderRadius: 999,
          background: 'var(--glass-bg-strong)',
        }}
      >
        {/* Brand */}
        <Link to="/" className="group flex shrink-0 items-center gap-2.5 no-underline">
          <span className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
            <JellyMascot size="sm" interactive={false} />
          </span>
          <span
            className="font-display text-xl font-bold tracking-tight"
            style={{ color: 'var(--ink)' }}
          >
            Jellyism
          </span>
          <span
            className="hidden rounded-full px-2 py-0.5 font-mono text-[10px] font-bold sm:inline-flex"
            style={{
              background: 'var(--jelly-tint)',
              color: 'var(--jelly-primary)',
            }}
          >
            v2.0
          </span>
        </Link>

        {/* Center Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `jelly-hover-wobble rounded-full px-3.5 py-2 font-display text-sm font-semibold no-underline transition-all ${
                  isActive ? 'shadow-sm' : 'hover:bg-[var(--jelly-tint)]/60'
                }`
              }
              style={({ isActive }) => ({
                background: isActive ? 'var(--jelly-tint)' : 'transparent',
                color: isActive ? 'var(--ink)' : 'var(--ink-muted)',
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Quick 5 Flavor Swatch Dots */}
          <div
            className="hidden items-center gap-1.5 rounded-full border border-white/60 px-2 py-1 lg:flex"
            style={{ background: 'var(--mold-bg)' }}
            role="group"
            aria-label="Quick flavor switcher"
          >
            {FLAVOR_LIST.map((f) => {
              const active = flavor === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  title={f.name}
                  aria-label={`Switch flavor to ${f.name}`}
                  aria-pressed={active}
                  onClick={() => handleFlavorSelect(f.id)}
                  className="h-5 w-5 cursor-pointer rounded-full border-2 p-0 transition-transform duration-200 hover:scale-125"
                  style={{
                    background: `radial-gradient(circle at 32% 28%, ${f.light}, ${f.fill} 65%, ${f.deep})`,
                    borderColor: active ? 'var(--ink)' : 'rgba(255,255,255,0.85)',
                    transform: active ? 'scale(1.18)' : undefined,
                  }}
                />
              );
            })}
          </div>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={handleSoundClick}
            title={soundEnabled ? 'Mute jelly sounds' : 'Enable cute bloop sounds'}
            aria-label={soundEnabled ? 'Mute jelly sounds' : 'Enable cute bloop sounds'}
            aria-pressed={soundEnabled}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/60 transition hover:scale-105"
            style={{
              background: soundEnabled ? 'var(--jelly-tint)' : 'transparent',
              color: soundEnabled ? 'var(--jelly-primary)' : 'var(--ink-muted)',
            }}
          >
            {soundEnabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Switch to Dark Berry Mode' : 'Switch to Cream Light Mode'}
            aria-label={theme === 'light' ? 'Switch to Dark Berry Mode' : 'Switch to Cream Light Mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/60 transition hover:scale-105"
            style={{
              background: 'transparent',
              color: 'var(--ink)',
            }}
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>

          {/* GitHub */}
          <a
            href="https://github.com/braxys/jellyism"
            target="_blank"
            rel="noreferrer"
            aria-label="Jellyism GitHub repository"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/60 transition hover:scale-105 sm:inline-flex"
            style={{ color: 'var(--ink)' }}
          >
            <Github size={17} />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/60 md:hidden"
            style={{ color: 'var(--ink)', background: 'var(--jelly-tint)' }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          className="animate-jelly-bounce-in jelly-glass mx-auto mt-2 max-w-7xl p-4 md:hidden"
          style={{ background: 'var(--glass-bg-strong)' }}
        >
          <div className="grid gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl px-4 py-2.5 font-display text-sm font-semibold no-underline hover:bg-[var(--jelly-tint)]"
                style={{ color: 'var(--ink)' }}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-[var(--glass-outline)] pt-3">
            <span className="text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>
              Flavor:
            </span>
            {FLAVOR_LIST.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-label={f.name}
                onClick={() => handleFlavorSelect(f.id)}
                className="h-6 w-6 cursor-pointer rounded-full border-2 p-0"
                style={{
                  background: `radial-gradient(circle at 32% 28%, ${f.light}, ${f.fill} 65%, ${f.deep})`,
                  borderColor: flavor === f.id ? 'var(--ink)' : 'rgba(255,255,255,0.85)',
                }}
              />
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
