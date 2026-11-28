import { useEffect, useState } from 'react';
import { bridge } from '../bridge.js';
import type { UiThemeMode } from '../../shared/ipc.js';
import {
  applyThemeMode,
  subscribeSystemTheme,
  THEME_CHANGED_EVENT,
} from './apply.js';
import type { ResolvedTheme } from './tokens.js';

/**
 * Read the persisted theme, apply it to `<html>`, and keep it live: a Settings
 * change (via `THEME_CHANGED_EVENT`) or an OS light/dark switch (when the mode
 * is `system`) re-applies immediately.
 */
export function useDesktopTheme(): ResolvedTheme {
  const [mode, setMode] = useState<UiThemeMode>('dark');
  const [resolved, setResolved] = useState<ResolvedTheme>('dark');

  useEffect(() => {
    if (typeof bridge.getUiSettings !== 'function') return;
    void bridge
      .getUiSettings()
      .then((ui) => setMode(ui.theme))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    const apply = () => setResolved(applyThemeMode(mode));
    apply();
    const offSystem = subscribeSystemTheme(mode, apply);
    const onTheme = (event: Event) => {
      const next = (event as CustomEvent<UiThemeMode>).detail;
      if (next !== 'light' && next !== 'dark' && next !== 'system') return;
      setMode(next);
      setResolved(applyThemeMode(next));
    };
    window.addEventListener(THEME_CHANGED_EVENT, onTheme);
    return () => {
      offSystem();
      window.removeEventListener(THEME_CHANGED_EVENT, onTheme);
    };
  }, [mode]);

  return resolved;
}
