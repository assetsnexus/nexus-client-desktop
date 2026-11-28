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
  NEXUS_CHAT_DARK: () => NEXUS_CHAT_DARK,
  NEXUS_CHAT_LIGHT: () => NEXUS_CHAT_LIGHT,
  NEXUS_CHAT_THEMES: () => NEXUS_CHAT_THEMES,
  NEXUS_DARK_TOKENS: () => NEXUS_DARK_TOKENS,
  NEXUS_LIGHT_TOKENS: () => NEXUS_LIGHT_TOKENS,
  NEXUS_THEME_TOKENS: () => NEXUS_THEME_TOKENS,
  chatThemeTokens: () => chatThemeTokens,
  normalizeThemeMode: () => normalizeThemeMode,
  resolveThemeMode: () => resolveThemeMode,
  themeCssBlock: () => themeCssBlock,
  themeCssVars: () => themeCssVars,
  themeTokens: () => themeTokens,
  themeVarName: () => themeVarName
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
function themeCssVars(theme) {
  const tokens = themeTokens(theme);
  const out = {};
  for (const [key, value] of Object.entries(tokens)) {
    out[themeVarName(key)] = value;
  }
  return out;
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
  NEXUS_CHAT_DARK,
  NEXUS_CHAT_LIGHT,
  NEXUS_CHAT_THEMES,
  NEXUS_DARK_TOKENS,
  NEXUS_LIGHT_TOKENS,
  NEXUS_THEME_TOKENS,
  chatThemeTokens,
  normalizeThemeMode,
  resolveThemeMode,
  themeCssBlock,
  themeCssVars,
  themeTokens,
  themeVarName
});
