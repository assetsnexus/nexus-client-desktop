/**
 * Desktop theme tokens — re-exported from the shared `@nexus/theme` package so
 * the desktop shell, the React chat, the portal and the Nexus app share one
 * palette and one scheduling model.
 *
 * `theme/theme.css` keeps a small static `:root` dark floor for pre-paint;
 * `useDesktopTheme` overrides the variables at runtime from the canonical
 * tokens. The active theme comes from `ThemeSettings` (auto-by-time or manual,
 * with configurable light/dark theme ids).
 */

export {
  NEXUS_DARK_TOKENS as DARK_TOKENS,
  NEXUS_LIGHT_TOKENS as LIGHT_TOKENS,
  NEXUS_THEME_TOKENS as THEME_TOKENS,
  NEXUS_THEME_DEFINITIONS,
  addTheme,
  defineTheme,
  findThemeDefinition,
  getThemeDefinitions,
  orderedThemeDefinitions,
  registerThemes,
  resetThemes,
  isDaylight,
  normalizeThemeMode,
  normalizeThemeSchedule,
  resolveScheduledThemeId,
  resolveThemeMode,
  themeCssVars,
  tokensToCssVars,
  themeTokens as tokensFor,
} from '@nexus/theme';

export type {
  NexusThemeDefinition,
  NexusThemeTokens as ThemeTokens,
  ResolvedTheme,
  ThemeMode,
  ThemeSchedule,
} from '@nexus/theme';
