"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  DEFAULT_THEME_SCHEDULE: () => DEFAULT_THEME_SCHEDULE,
  NEXUS_CHAT_DARK: () => NEXUS_CHAT_DARK,
  NEXUS_CHAT_LIGHT: () => NEXUS_CHAT_LIGHT,
  NEXUS_CHAT_THEMES: () => NEXUS_CHAT_THEMES,
  NEXUS_CHROME_CSS: () => NEXUS_CHROME_CSS,
  NEXUS_DARK_TOKENS: () => NEXUS_DARK_TOKENS,
  NEXUS_LIGHT_TOKENS: () => NEXUS_LIGHT_TOKENS,
  NEXUS_LOGO_CSS: () => NEXUS_LOGO_CSS,
  NEXUS_THEME_DEFINITIONS: () => NEXUS_THEME_DEFINITIONS,
  NEXUS_THEME_FONT_HINT: () => NEXUS_THEME_FONT_HINT,
  NEXUS_THEME_TOKENS: () => NEXUS_THEME_TOKENS,
  addTheme: () => addTheme,
  chatFromTokens: () => chatFromTokens,
  chatThemeTokens: () => chatThemeTokens,
  defineTheme: () => defineTheme,
  findThemeDefinition: () => findThemeDefinition,
  getThemeDefinitions: () => getThemeDefinitions,
  isDaylight: () => isDaylight,
  normalizeThemeMode: () => normalizeThemeMode,
  normalizeThemeSchedule: () => normalizeThemeSchedule,
  orderedThemeDefinitions: () => orderedThemeDefinitions,
  registerThemes: () => registerThemes,
  resetThemes: () => resetThemes,
  resolveScheduledThemeId: () => resolveScheduledThemeId,
  resolveThemeMode: () => resolveThemeMode,
  themeCssBlock: () => themeCssBlock,
  themeCssVars: () => themeCssVars,
  themeTokens: () => themeTokens,
  themeVarName: () => themeVarName,
  tokensToCssVars: () => tokensToCssVars
});
module.exports = __toCommonJS(index_exports);
var NEXUS_DARK_TOKENS = {
  bg: "#0f1419",
  bgDeep: "#0b0f14",
  surface: "#151b22",
  surfaceAlt: "#12171c",
  surfaceRaised: "#1c2430",
  border: "#2a333d",
  borderSoft: "#222b34",
  borderStrong: "#3a4654",
  text: "#e8eef4",
  textSoft: "#cbd5e1",
  textSecondary: "#9aa7b5",
  textMuted: "#6b7784",
  accent: "#2f5c9e",
  accentSoft: "#7fb2ff",
  accentBorder: "#3f6cb0",
  success: "#4ade80",
  successBg: "#0f1f18",
  warning: "#fbbf24",
  warningBg: "#2a2312",
  error: "#f2a1a1",
  errorBg: "#241314",
  violet: "#d8a5ff",
  info: "#4c8bf5",
  onAccent: "#ffffff",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
var NEXUS_LIGHT_TOKENS = {
  bg: "#f6f8fb",
  bgDeep: "#eef2f7",
  surface: "#ffffff",
  surfaceAlt: "#eef2f7",
  surfaceRaised: "#e6ecf3",
  border: "#dbe2ea",
  borderSoft: "#e6ecf2",
  borderStrong: "#c3cdd8",
  text: "#0f172a",
  textSoft: "#334155",
  textSecondary: "#475569",
  textMuted: "#64748b",
  accent: "#2563eb",
  accentSoft: "#1d4ed8",
  accentBorder: "#2563eb",
  success: "#15803d",
  successBg: "#e7f6ec",
  warning: "#b45309",
  warningBg: "#fdf3d8",
  error: "#b91c1c",
  errorBg: "#fdecec",
  violet: "#7c3aed",
  info: "#2563eb",
  onAccent: "#ffffff",
  fontFamily: "'Open Sans', 'Open Sans Variable', system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
var NEXUS_THEME_TOKENS = {
  light: NEXUS_LIGHT_TOKENS,
  dark: NEXUS_DARK_TOKENS
};
var NEXUS_CHAT_DARK = {
  bg: "#0f1117",
  surface: "#1a1d27",
  text: "#e8eaef",
  muted: "#8b919e",
  accent: "#5b8def",
  border: "#2a2f3d",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
var NEXUS_CHAT_LIGHT = {
  bg: "#f6f8fb",
  surface: "#ffffff",
  text: "#0f172a",
  muted: "#64748b",
  accent: "#2563eb",
  border: "#dbe2ea",
  fontFamily: "'Open Sans Variable', 'Open Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
var NEXUS_CHAT_THEMES = {
  light: NEXUS_CHAT_LIGHT,
  dark: NEXUS_CHAT_DARK
};
var NEXUS_THEME_DEFINITIONS = [
  { id: "light", label: "Light", baseMode: "light", tokens: NEXUS_LIGHT_TOKENS, chat: NEXUS_CHAT_LIGHT },
  { id: "dark", label: "Dark", baseMode: "dark", tokens: NEXUS_DARK_TOKENS, chat: NEXUS_CHAT_DARK }
];
function chatFromTokens(tokens) {
  return {
    bg: tokens.bg,
    surface: tokens.surface,
    text: tokens.text,
    muted: tokens.textMuted,
    accent: tokens.accent,
    border: tokens.border,
    fontFamily: tokens.fontFamily
  };
}
function defineTheme(input) {
  const baseMode = input.baseMode ?? "dark";
  return {
    id: input.id,
    label: input.label,
    baseMode,
    tokens: input.tokens,
    chat: input.chat ?? chatFromTokens(input.tokens)
  };
}
var registry = [...NEXUS_THEME_DEFINITIONS];
function getThemeDefinitions() {
  return registry;
}
function registerThemes(definitions) {
  registry = definitions.length ? [...definitions] : [...NEXUS_THEME_DEFINITIONS];
}
function addTheme(definition) {
  registry = [...registry.filter((d) => d.id !== definition.id), definition];
}
function resetThemes() {
  registry = [...NEXUS_THEME_DEFINITIONS];
}
function findThemeDefinition(id, definitions = getThemeDefinitions()) {
  const match = definitions.find((d) => d.id === id);
  return match ?? definitions.find((d) => d.id === "dark") ?? definitions[0] ?? NEXUS_THEME_DEFINITIONS[1];
}
var DEFAULT_THEME_SCHEDULE = {
  auto: true,
  lightStartHour: 6,
  lightEndHour: 20,
  manualThemeId: "dark",
  lightThemeId: "light",
  darkThemeId: "dark"
};
function hour(value, fallback) {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? Math.min(23, Math.max(0, Math.round(n))) : fallback;
}
function themeId(value, fallback) {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}
function normalizeThemeSchedule(raw) {
  if (raw === "system") return { ...DEFAULT_THEME_SCHEDULE, auto: true };
  if (raw === "light" || raw === "dark") {
    return { ...DEFAULT_THEME_SCHEDULE, auto: false, manualThemeId: raw };
  }
  const value = raw && typeof raw === "object" ? raw : {};
  return {
    auto: typeof value.auto === "boolean" ? value.auto : DEFAULT_THEME_SCHEDULE.auto,
    lightStartHour: hour(value.lightStartHour, DEFAULT_THEME_SCHEDULE.lightStartHour),
    lightEndHour: hour(value.lightEndHour, DEFAULT_THEME_SCHEDULE.lightEndHour),
    manualThemeId: themeId(value.manualThemeId, DEFAULT_THEME_SCHEDULE.manualThemeId),
    lightThemeId: themeId(value.lightThemeId, DEFAULT_THEME_SCHEDULE.lightThemeId),
    darkThemeId: themeId(value.darkThemeId, DEFAULT_THEME_SCHEDULE.darkThemeId)
  };
}
function isDaylight(now, lightStartHour, lightEndHour) {
  const h = now.getHours();
  const start = hour(lightStartHour, DEFAULT_THEME_SCHEDULE.lightStartHour);
  const end = hour(lightEndHour, DEFAULT_THEME_SCHEDULE.lightEndHour);
  if (start === end) return false;
  return start < end ? h >= start && h < end : h >= start || h < end;
}
function resolveScheduledThemeId(schedule, now = /* @__PURE__ */ new Date()) {
  if (!schedule.auto) return schedule.manualThemeId;
  return isDaylight(now, schedule.lightStartHour, schedule.lightEndHour) ? schedule.lightThemeId : schedule.darkThemeId;
}
function orderedThemeDefinitions(lightThemeId, darkThemeId, definitions = getThemeDefinitions()) {
  const first = findThemeDefinition(darkThemeId, definitions);
  const second = findThemeDefinition(lightThemeId, definitions);
  const rest = definitions.filter((d) => d.id !== first.id && d.id !== second.id);
  return [first, ...second.id === first.id ? [] : [second], ...rest];
}
function normalizeThemeMode(raw) {
  return raw === "light" || raw === "system" || raw === "dark" ? raw : "dark";
}
function resolveThemeMode(mode, prefersDark) {
  if (mode === "light") return "light";
  if (mode === "dark") return "dark";
  return prefersDark ? "dark" : "light";
}
function themeTokens(theme) {
  return NEXUS_THEME_TOKENS[theme];
}
function chatThemeTokens(theme) {
  return NEXUS_CHAT_THEMES[theme];
}
function themeVarName(key) {
  return `--nx-${key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`;
}
var NEXUS_CHROME_CSS = `
.nx-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid transparent;border-radius:999px;padding:9px 14px;font-weight:700;font-size:14px;cursor:pointer;background:var(--nx-surface-raised);color:var(--nx-text);font-family:inherit}
.nx-btn:disabled{opacity:.6;cursor:not-allowed}
.nx-btn--sm{padding:6px 10px;font-size:12px;border-radius:999px}
.nx-btn--ghost{background:transparent;border-color:var(--nx-border)}
.nx-btn--ghost:hover:not(:disabled){border-color:var(--nx-accent-border);color:var(--nx-accent-soft)}
.nx-auth-chip{display:flex;align-items:center;gap:8px}
.nx-auth-chip__email{font-size:13px;color:var(--nx-text-muted);max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nx-badge{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:600;background:var(--nx-surface-alt);color:var(--nx-text-muted);border:1px solid var(--nx-border)}
.nx-theme-toggle{width:34px;height:34px;border-radius:999px;cursor:pointer;font-size:15px;line-height:1;border:1px solid var(--nx-border);background:var(--nx-surface);color:var(--nx-text)}
.nx-theme-toggle:hover{border-color:var(--nx-accent-border);color:var(--nx-accent-soft)}
`.trim();
var NEXUS_LOGO_CSS = `
.nx-logo-light{display:none}
.nx-logo-dark{display:block}
:root[data-nexus-theme='light'] .nx-logo-light{display:block}
:root[data-nexus-theme='light'] .nx-logo-dark{display:none}
`.trim();
var NEXUS_THEME_FONT_HINT = "The light theme uses 'Open Sans' when available and falls back to the system UI font.";
function tokensToCssVars(tokens) {
  const out = {};
  for (const [key, value] of Object.entries(tokens)) {
    out[themeVarName(key)] = value;
  }
  return out;
}
function themeCssVars(theme) {
  return tokensToCssVars(themeTokens(theme));
}
function themeCssBlock(theme, selector) {
  const vars = themeCssVars(theme);
  const body = Object.entries(vars).map(([name, value]) => `  ${name}: ${value};`).join("\n");
  return `${selector} {
${body}
}`;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DEFAULT_THEME_SCHEDULE,
  NEXUS_CHAT_DARK,
  NEXUS_CHAT_LIGHT,
  NEXUS_CHAT_THEMES,
  NEXUS_CHROME_CSS,
  NEXUS_DARK_TOKENS,
  NEXUS_LIGHT_TOKENS,
  NEXUS_LOGO_CSS,
  NEXUS_THEME_DEFINITIONS,
  NEXUS_THEME_FONT_HINT,
  NEXUS_THEME_TOKENS,
  addTheme,
  chatFromTokens,
  chatThemeTokens,
  defineTheme,
  findThemeDefinition,
  getThemeDefinitions,
  isDaylight,
  normalizeThemeMode,
  normalizeThemeSchedule,
  orderedThemeDefinitions,
  registerThemes,
  resetThemes,
  resolveScheduledThemeId,
  resolveThemeMode,
  themeCssBlock,
  themeCssVars,
  themeTokens,
  themeVarName,
  tokensToCssVars
});
