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
/**
 * A selectable theme. `baseMode` decides the contrast family (so hosts can pick
 * the right logo / fallbacks); `id` is what the schedule stores.
 *
 * Phase one ships `light` and `dark`; a partner/SDK-user theme appends another
 * definition here (or the host passes its own list — see `findThemeDefinition`).
 */
type NexusThemeDefinition = {
    id: string;
    label: string;
    baseMode: ResolvedTheme;
    tokens: NexusThemeTokens;
    chat: NexusChatThemeTokens;
};
declare const NEXUS_THEME_DEFINITIONS: NexusThemeDefinition[];
/** Derive a chat palette from app tokens (used by `defineTheme`). */
declare function chatFromTokens(tokens: NexusThemeTokens): NexusChatThemeTokens;
/** Build a theme definition; `chat` is derived from `tokens` when omitted. */
declare function defineTheme(input: {
    id: string;
    label: string;
    baseMode?: ResolvedTheme;
    tokens: NexusThemeTokens;
    chat?: NexusChatThemeTokens;
}): NexusThemeDefinition;
declare function getThemeDefinitions(): NexusThemeDefinition[];
declare function registerThemes(definitions: NexusThemeDefinition[]): void;
declare function addTheme(definition: NexusThemeDefinition): void;
declare function resetThemes(): void;
/** Look up a theme definition; unknown/absent falls back to the dark theme. */
declare function findThemeDefinition(id: string | null | undefined, definitions?: readonly NexusThemeDefinition[]): NexusThemeDefinition;
/**
 * How the client picks a theme.
 *  - `auto`: by the user's local clock (light between `lightStartHour` and
 *    `lightEndHour`), using `lightThemeId` / `darkThemeId`;
 *  - manual: `manualThemeId`.
 */
type ThemeSchedule = {
    auto: boolean;
    /** Local hour (0-23) the light period starts. */
    lightStartHour: number;
    /** Local hour (0-23) the light period ends (exclusive). */
    lightEndHour: number;
    /** Theme id used when `auto` is off. */
    manualThemeId: string;
    /** Which loaded theme is the "light" one (used by auto mode). */
    lightThemeId: string;
    /** Which loaded theme is the "dark" one (used by auto mode). */
    darkThemeId: string;
};
declare const DEFAULT_THEME_SCHEDULE: ThemeSchedule;
/**
 * Coerce a persisted/patched schedule. Accepts the legacy `theme` string
 * (`light` | `dark` | `system`) so an older settings file migrates cleanly:
 * `system` becomes auto-by-time, an explicit theme becomes manual.
 */
declare function normalizeThemeSchedule(raw: unknown): ThemeSchedule;
/** True when the local wall-clock hour is inside the light window. */
declare function isDaylight(now: Date, lightStartHour: number, lightEndHour: number): boolean;
/** The theme id the schedule picks at `now`. */
declare function resolveScheduledThemeId(schedule: ThemeSchedule, now?: Date): string;
/**
 * Definitions ordered for the manual picker: the configured dark theme first,
 * then the configured light theme, then the rest.
 */
declare function orderedThemeDefinitions(lightThemeId: string, darkThemeId: string, definitions?: readonly NexusThemeDefinition[]): NexusThemeDefinition[];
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
/**
 * App-chrome CSS (portfolio header style): pill buttons, account chip, role
 * badge, and the round theme toggle. Token-driven (`--nx-*`), so a host that
 * applies `themeCssVars` gets the matching look. Inject once, then use the
 * `nx-*` classes. Kept as a string so a framework-agnostic package can ship it.
 */
declare const NEXUS_CHROME_CSS: string;
declare const NEXUS_LOGO_CSS: string;
/** Fonts used by the light palette (informational; hosts load their own). */
declare const NEXUS_THEME_FONT_HINT = "The light theme uses 'Open Sans' when available and falls back to the system UI font.";
/** The `--nx-*` CSS variables for a token set (any theme, built-in or custom). */
declare function tokensToCssVars(tokens: NexusThemeTokens): Record<string, string>;
/** The `--nx-*` CSS variables for a resolved theme. */
declare function themeCssVars(theme: ResolvedTheme): Record<string, string>;
/**
 * A CSS block defining the variables for one theme. Hosts that ship a static
 * stylesheet can paste this; hosts that inject at runtime call it directly.
 */
declare function themeCssBlock(theme: ResolvedTheme, selector: string): string;

export { DEFAULT_THEME_SCHEDULE, NEXUS_CHAT_DARK, NEXUS_CHAT_LIGHT, NEXUS_CHAT_THEMES, NEXUS_CHROME_CSS, NEXUS_DARK_TOKENS, NEXUS_LIGHT_TOKENS, NEXUS_LOGO_CSS, NEXUS_THEME_DEFINITIONS, NEXUS_THEME_FONT_HINT, NEXUS_THEME_TOKENS, type NexusChatThemeTokens, type NexusThemeDefinition, type NexusThemeTokens, type ResolvedTheme, type ThemeMode, type ThemeSchedule, addTheme, chatFromTokens, chatThemeTokens, defineTheme, findThemeDefinition, getThemeDefinitions, isDaylight, normalizeThemeMode, normalizeThemeSchedule, orderedThemeDefinitions, registerThemes, resetThemes, resolveScheduledThemeId, resolveThemeMode, themeCssBlock, themeCssVars, themeTokens, themeVarName, tokensToCssVars };
