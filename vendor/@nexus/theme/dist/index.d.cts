/**
 * `@nexus/theme` — the canonical Nexus light/dark theme tokens.
 *
 * Framework- and platform-agnostic (no React, no DOM at import time). Every
 * client derives its colours from here so the desktop shell, the React chat
 * (`chat-react`), the portal and the Nexus app share one palette:
 *
 *   - desktop: `renderer/theme` re-exports these tokens and injects `--nx-*`
 *   - chat:    `chat-react` builds `LIGHT_THEME`/`DARK_THEME` from `chatThemeFor`
 *   - mobile:  `anx-app` maps its semantic colour keys onto `themeTokens`
 *
 * Phase one ships `light` and `dark`; a partner/SDK-user theme would add another
 * `NexusThemeTokens` entry (see `NEXUS_THEME_TOKENS`).
 */
type ThemeMode = 'light' | 'dark' | 'system';
type ResolvedTheme = 'light' | 'dark';
/** App-shell palette (backgrounds, surfaces, borders, text, accents, status). */
type NexusThemeTokens = {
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
/**
 * Dark palette — the values the desktop shipped before the theme rework, kept
 * byte-identical so dark mode does not regress.
 */
declare const NEXUS_DARK_TOKENS: NexusThemeTokens;
/**
 * Light palette — the portfolio (`web-nexus-portfolio`) design system: Xchange
 * blue brand, mist/haze grounds, ink text, Open Sans.
 */
declare const NEXUS_LIGHT_TOKENS: NexusThemeTokens;
declare const NEXUS_THEME_TOKENS: Record<ResolvedTheme, NexusThemeTokens>;
/** Chat-surface palette subset (`--nx-chat-*`). */
type NexusChatThemeTokens = {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    accent: string;
    border: string;
    fontFamily: string;
};
/** Chat dark palette — the exact values `chat-react` shipped before the rework. */
declare const NEXUS_CHAT_DARK: NexusChatThemeTokens;
/** Chat light palette. */
declare const NEXUS_CHAT_LIGHT: NexusChatThemeTokens;
declare const NEXUS_CHAT_THEMES: Record<ResolvedTheme, NexusChatThemeTokens>;
/** Normalize a stored/incoming mode. Defaults to dark (the app's historical look). */
declare function normalizeThemeMode(raw: unknown): ThemeMode;
/** Resolve `system` against the OS preference. */
declare function resolveThemeMode(mode: ThemeMode, prefersDark: boolean): ResolvedTheme;
/** App-shell tokens for a resolved theme. */
declare function themeTokens(theme: ResolvedTheme): NexusThemeTokens;
/** Chat tokens for a resolved theme. */
declare function chatThemeTokens(theme: ResolvedTheme): NexusChatThemeTokens;
/** `bg` → `--nx-bg`, `surfaceRaised` → `--nx-surface-raised`. */
declare function themeVarName(key: string): string;
/** The `--nx-*` CSS variables for a resolved theme. */
declare function themeCssVars(theme: ResolvedTheme): Record<string, string>;
/**
 * A CSS block defining the variables for one theme. Hosts that ship a static
 * stylesheet can paste this; hosts that inject at runtime call it directly.
 */
declare function themeCssBlock(theme: ResolvedTheme, selector: string): string;

export { NEXUS_CHAT_DARK, NEXUS_CHAT_LIGHT, NEXUS_CHAT_THEMES, NEXUS_DARK_TOKENS, NEXUS_LIGHT_TOKENS, NEXUS_THEME_TOKENS, type NexusChatThemeTokens, type NexusThemeTokens, type ResolvedTheme, type ThemeMode, chatThemeTokens, normalizeThemeMode, resolveThemeMode, themeCssBlock, themeCssVars, themeTokens, themeVarName };
