/**
 * Apply the desktop colour theme to `<html>`.
 *
 * `theme.css` defines the dark tokens on `:root` and the light tokens on
 * `[data-nexus-theme="light"]`, so applying the theme is just setting that
 * attribute. `system` resolves against the OS preference (and re-applies when it
 * changes).
 */

import type { UiThemeMode } from '../../shared/ipc.js';
import { resolveThemeMode, type ResolvedTheme } from './tokens.js';
import { themeCssVars } from '@nexus/theme';

/** Window event fired after the user picks a theme in Settings. */
export const THEME_CHANGED_EVENT = 'nexus:theme-changed';

function prefersDark(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/** Apply a mode and return the resolved light/dark value. */
export function applyThemeMode(mode: UiThemeMode): ResolvedTheme {
  const resolved = resolveThemeMode(mode, prefersDark());
  if (typeof document !== 'undefined') {
    const el = document.documentElement;
    el.dataset.nexusTheme = resolved;
    // Override the static CSS floor with the canonical `@nexus/theme` values, so
    // the runtime can never drift from the shared palette.
    for (const [name, value] of Object.entries(themeCssVars(resolved))) {
      el.style.setProperty(name, value);
    }
  }
  return resolved;
}

/**
 * Apply a mode immediately and notify other surfaces (App re-reads the event so
 * the chat surfaces, which read the same `<html>` attribute, update too).
 */
export function announceThemeMode(mode: UiThemeMode): void {
  applyThemeMode(mode);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<UiThemeMode>(THEME_CHANGED_EVENT, { detail: mode }));
  }
}

/** Re-apply `system` when the OS preference changes. Returns an unsubscribe. */
export function subscribeSystemTheme(mode: UiThemeMode, onChange: () => void): () => void {
  if (mode !== 'system' || typeof window === 'undefined') return () => undefined;
  const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
  if (!mq || typeof mq.addEventListener !== 'function') return () => undefined;
  const handler = () => onChange();
  mq.addEventListener('change', handler);
  return () => mq.removeEventListener('change', handler);
}
