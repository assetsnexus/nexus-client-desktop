/**
 * Desktop theme tokens.
 *
 * The renderer historically hardcoded a dark palette inline. This module is the
 * single source of truth for the shell palette: `theme.css` turns these into
 * `--nx-*` CSS variables, and inline styles reference them via
 * `var(--nx-*, <fallback>)` so an un-themed context still renders the dark
 * fallback (today's look).
 *
 * Phase one ships light + dark. Additional themes (a partner / SDK-user theme)
 * would add another `ThemeTokens` set and a `--nx-theme` value.
 */

import type { UiThemeMode } from '../../shared/ipc.js';

export type ThemeMode = UiThemeMode;
export type ResolvedTheme = 'light' | 'dark';

export type ThemeTokens = {
  bg: string;
  bgDeep: string;
  surface: string;
  surfaceAlt: string;
  surfaceRaised: string;
  border: string;
  borderSoft: string;
  borderStrong: string;
  text: string;
  textSoft: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  success: string;
  successBg: string;
  warning: string;
  warningBg: string;
  error: string;
  errorBg: string;
  violet: string;
  info: string;
  onAccent: string;
  fontFamily: string;
};

/** The current dark palette (kept identical so nothing regresses). */
export const DARK_TOKENS: ThemeTokens = {
  bg: '#0f1419',
  bgDeep: '#0b0f14',
  surface: '#151b22',
  surfaceAlt: '#12171c',
  surfaceRaised: '#1c2430',
  border: '#2a333d',
  borderSoft: '#222b34',
  borderStrong: '#3a4654',
  text: '#e8eef4',
  textSoft: '#cbd5e1',
  textSecondary: '#9aa7b5',
  textMuted: '#6b7784',
  accent: '#2f5c9e',
  accentSoft: '#7fb2ff',
  accentBorder: '#3f6cb0',
  success: '#4ade80',
  successBg: '#0f1f18',
  warning: '#fbbf24',
  warningBg: '#2a2312',
  error: '#f2a1a1',
  errorBg: '#241314',
  violet: '#d8a5ff',
  info: '#4c8bf5',
  onAccent: '#ffffff',
  fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
};

/**
 * Light palette, following the portfolio (`web-nexus-portfolio`) design system:
 * Xchange blue brand, mist/haze grounds, ink text, Open Sans.
 */
export const LIGHT_TOKENS: ThemeTokens = {
  bg: '#f6f8fb',
  bgDeep: '#eef2f7',
  surface: '#ffffff',
  surfaceAlt: '#eef2f7',
  surfaceRaised: '#e6ecf3',
  border: '#dbe2ea',
  borderSoft: '#e6ecf2',
  borderStrong: '#c3cdd8',
  text: '#0f172a',
  textSoft: '#334155',
  textSecondary: '#475569',
  textMuted: '#64748b',
  accent: '#2563eb',
  accentSoft: '#1d4ed8',
  accentBorder: '#2563eb',
  success: '#15803d',
  successBg: '#e7f6ec',
  warning: '#b45309',
  warningBg: '#fdf3d8',
  error: '#b91c1c',
  errorBg: '#fdecec',
  violet: '#7c3aed',
  info: '#2563eb',
  onAccent: '#ffffff',
  fontFamily: "'Open Sans Variable', 'Open Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
};

export const THEME_TOKENS: Record<ResolvedTheme, ThemeTokens> = {
  light: LIGHT_TOKENS,
  dark: DARK_TOKENS,
};

/** Normalize a stored/incoming theme mode. Defaults to dark (today's look). */
export function normalizeThemeMode(raw: unknown): ThemeMode {
  return raw === 'light' || raw === 'system' || raw === 'dark' ? raw : 'dark';
}

/** Resolve `system` against the OS preference. */
export function resolveThemeMode(mode: ThemeMode, prefersDark: boolean): ResolvedTheme {
  if (mode === 'light') return 'light';
  if (mode === 'dark') return 'dark';
  return prefersDark ? 'dark' : 'light';
}

/** Token map for a resolved theme. */
export function tokensFor(theme: ResolvedTheme): ThemeTokens {
  return THEME_TOKENS[theme];
}
