/**
 * Desktop theme tokens — re-exported from the shared `@nexus/theme` package so
 * the desktop shell, the React chat, the portal and the Nexus app share one
 * palette. `theme/theme.css` keeps a small static `:root` dark floor for
 * pre-paint; `useDesktopTheme` overrides the variables at runtime from these
 * canonical tokens.
 */

import type { UiThemeMode } from '../../shared/ipc.js';

export type ThemeMode = UiThemeMode;

export {
  NEXUS_DARK_TOKENS as DARK_TOKENS,
  NEXUS_LIGHT_TOKENS as LIGHT_TOKENS,
  NEXUS_THEME_TOKENS as THEME_TOKENS,
  normalizeThemeMode,
  resolveThemeMode,
  themeTokens as tokensFor,
} from '@nexus/theme';

export type { NexusThemeTokens as ThemeTokens, ResolvedTheme } from '@nexus/theme';
