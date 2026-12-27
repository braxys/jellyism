import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { DEFAULT_CONFIG, FLAVORS, deriveFlavorTokens } from '../utils/flavorEngine.js';

const JellyContext = createContext(null);
const STORAGE_KEY = 'jellyism-v2-prefs';

function loadSaved() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function JellyProvider({ children }) {
  const initial = useMemo(() => loadSaved(), []);
  const systemReduced = useMemo(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const [theme, setTheme] = useState(initial.theme === 'dark' ? 'dark' : 'light');
  const [flavor, setFlavorState] = useState(
    initial.flavor && FLAVORS[initial.flavor] ? initial.flavor : 'strawberry',
  );
  const [config, setConfig] = useState(() => ({
    ...DEFAULT_CONFIG,
    ...(initial.config || {}),
    reducedMotion: systemReduced || Boolean(initial.config?.reducedMotion),
  }));
  const [soundEnabled, setSoundEnabled] = useState(Boolean(initial.soundEnabled));

  const setFlavor = useCallback((nextFlavor) => {
    const preset = FLAVORS[nextFlavor];
    if (!preset) return;
    setFlavorState(nextFlavor);
    setConfig((prev) => ({
      ...prev,
      flavor: nextFlavor,
      fill: preset.fill,
      secondary: preset.secondary,
    }));
  }, []);

  const updateConfig = useCallback((patch) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const setReducedMotion = useCallback((next) => {
    setConfig((prev) => ({ ...prev, reducedMotion: Boolean(next) }));
  }, []);

  const tokens = useMemo(() => deriveFlavorTokens(config), [config]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-flavor', flavor);
    root.setAttribute('data-reduced-motion', String(Boolean(config.reducedMotion)));

    root.style.setProperty('--jelly-primary', tokens.fill);
    root.style.setProperty('--jelly-light', tokens.light);
    root.style.setProperty('--jelly-deep', tokens.deep);
    root.style.setProperty('--jelly-glow', tokens.glow);
    root.style.setProperty('--jelly-secondary', tokens.secondary);
    root.style.setProperty('--jelly-shadow', tokens.shadow);
    root.style.setProperty('--jelly-tint', tokens.tint);
    root.style.setProperty('--jelly-on-primary', tokens.label);
    root.style.setProperty('--jelly-radius', `${tokens.radius}px`);
    root.style.setProperty('--jelly-gloss', String(tokens.glossDecimal));
    root.style.setProperty('--jelly-translucency', String(tokens.translucencyDecimal));
    root.style.setProperty('--jelly-wobble', String(tokens.wobbleFactor));
    root.style.setProperty('--jelly-press-ms', `${tokens.pressMs}ms`);
    root.style.setProperty('--jelly-release-ms', `${tokens.releaseMs}ms`);
    root.style.setProperty('--jelly-spring', tokens.curve);
    root.style.setProperty('--jelly-squish-x', String(tokens.squishX));
    root.style.setProperty('--jelly-squish-y', String(tokens.squishY));

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ theme, flavor, config, soundEnabled }),
      );
    } catch {
      // Ignore storage quota errors.
    }
  }, [theme, flavor, config, soundEnabled, tokens]);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      flavor,
      setFlavor,
      config,
      updateConfig,
      tokens,
      soundEnabled,
      setSoundEnabled,
      toggleSound,
      reducedMotion: Boolean(config.reducedMotion),
      setReducedMotion,
    }),
    [
      theme,
      toggleTheme,
      flavor,
      setFlavor,
      config,
      updateConfig,
      tokens,
      soundEnabled,
      toggleSound,
      setReducedMotion,
    ],
  );

  return <JellyContext.Provider value={value}>{children}</JellyContext.Provider>;
}

export function useJelly() {
  const ctx = useContext(JellyContext);
  if (!ctx) throw new Error('useJelly must be used inside a <JellyProvider>');
  return ctx;
}
