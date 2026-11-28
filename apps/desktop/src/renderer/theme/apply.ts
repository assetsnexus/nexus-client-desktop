/**
 * Apply the desktop colour theme to `<html>`.
 *
 * The active theme id comes from `ThemeSettings`: auto-by-time (light between
 * `lightStartHour` and `lightEndHour`) or a manual pick. `theme.css` defines the
 * dark tokens on `:root` and the light tokens on `[data-nexus-theme="light"]` as
 * a pre-paint floor; this module overrides the `--nx-*` variables with the
 * canonical `@nexus/theme` tokens for the resolved theme.
 */

import type { ThemeSettings } from '../../shared/ipc.js';
import {
  findThemeDefinition,
  resolveScheduledThemeId,
  tokensToCssVars,
  type NexusThemeDefinition,
  type ResolvedTheme,
} from './tokens.js';

/** Window event fired after the user changes the appearance settings. */
export const THEME_CHANGED_EVENT = 'nexus:theme-changed';

export type AppliedTheme = {
  id: string;
  label: string;
  baseMode: ResolvedTheme;
};

/** The theme definition the settings resolve to at `now`. */
export function resolveActiveTheme(
  settings: ThemeSettings,
  now: Date = new Date(),
): NexusThemeDefinition {
  return findThemeDefinition(resolveScheduledThemeId(settings, now));
}

/** Apply the active theme and return its identity. */
export function applyTheme(settings: ThemeSettings, now: Date = new Date()): AppliedTheme {
  const def = resolveActiveTheme(settings, now);
  if (typeof document !== 'undefined') {
    const el = document.documentElement;
    // `baseMode` drives the CSS floor + logo variant (light vs dark family).
    el.dataset.nexusTheme = def.baseMode;
    for (const [name, value] of Object.entries(tokensToCssVars(def.tokens))) {
      el.style.setProperty(name, value);
    }
  }
  return { id: def.id, label: def.label, baseMode: def.baseMode };
}

/**
 * Apply immediately and notify other surfaces (the chat surfaces read the same
 * `<html>` attribute, so they update without a prop).
 */
export function announceTheme(settings: ThemeSettings): void {
  applyTheme(settings);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<ThemeSettings>(THEME_CHANGED_EVENT, { detail: settings }));
  }
}
