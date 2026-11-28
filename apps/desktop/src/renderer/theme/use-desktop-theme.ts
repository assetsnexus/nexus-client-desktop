import { useEffect, useState } from 'react';
import { bridge, DEFAULT_THEME_SETTINGS, type ThemeSettings } from '../bridge.js';
import { applyTheme, THEME_CHANGED_EVENT, type AppliedTheme } from './apply.js';

/**
 * Read the persisted appearance settings, apply the resolved theme to `<html>`,
 * and keep it live:
 *  - a Settings change (via `THEME_CHANGED_EVENT`) re-applies immediately;
 *  - in auto-by-time mode the active theme is re-resolved once a minute so the
 *    light/dark switch happens at the configured hour without a reload.
 */
export function useDesktopTheme(): AppliedTheme {
  const [settings, setSettings] = useState<ThemeSettings>(DEFAULT_THEME_SETTINGS);
  const [applied, setApplied] = useState<AppliedTheme>(() => applyTheme(DEFAULT_THEME_SETTINGS));

  useEffect(() => {
    if (typeof bridge.getUiSettings !== 'function') return;
    void bridge
      .getUiSettings()
      .then((ui) => setSettings(ui.theme))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    const apply = () => setApplied(applyTheme(settings));
    apply();
    const onTheme = (event: Event) => {
      const next = (event as CustomEvent<ThemeSettings>).detail;
      if (!next || typeof next !== 'object') return;
      setSettings(next);
      setApplied(applyTheme(next));
    };
    window.addEventListener(THEME_CHANGED_EVENT, onTheme);
    const timer = settings.auto ? window.setInterval(apply, 60_000) : null;
    return () => {
      window.removeEventListener(THEME_CHANGED_EVENT, onTheme);
      if (timer !== null) window.clearInterval(timer);
    };
  }, [settings]);

  return applied;
}
