# Rework: SDK themes + Xchange Nexus rebrand (desktop first, then anx-app)

Status: **in progress** (phase one = light + dark; 3rd/4th custom themes deferred)

## Goal

Bring the shared SDK UI (chat-react used by desktop + Nexus app) onto a real
theme system with bundled light and dark presets, and rebrand the clients to the
portfolio (`web-nexus-portfolio`) identity.

## Branding (final)

- **Xchange Nexus** — the whole ANX side. Wordmark logo (navy on light / white on dark),
  assets copied from `tmp_side_projects/web-nexus-portfolio/apps/landing/src/assets/nexus-logo-on-{light,dark}.png`.
- **OmniBot.OS** — subbrand (the `anx-inference` / agents side), links to https://omnibot.ai.
- Footers (login/register + Settings) list:
  - © 2026 Xchange GmbH — https://xchange.eco/
  - © 2026 Blue Axion Labs LLC — https://blueaxionlabs.com/
  - AssetsNexus.org by BAL — https://assetsnexus.org + GitHub link
  - https://omnibot.ai

## Phase one (this work)

1. SDK `chat-react`: `LIGHT_THEME` / `DARK_THEME` presets exported, `NEXUS_THEME_PRESETS`,
   `applyThemePresetToElement`, and CSS `--nx-chat-*` light defaults scoped to
   `[data-nexus-theme='light']`.
2. Desktop: `UiSettings.theme` (`light|dark|system`) + `useTheme` + `--nx-*` shell
   tokens (light/dark) + a Settings → General switcher. Neutral palette hexes
   replaced with `var(--nx-*, <current fallback>)` so light mode applies broadly.
3. Desktop rebrand: header logo (light/dark), login, Settings footer.
4. `anx-app`: light palette (`lightColors`) resolved through `ThemeContext`
   (screens already use `useTheme().colors`), a Light/Dark/System switcher in the
   profile screen, Xchange Nexus logo + brand footer on login. Remaining gap:
   the 3 files that still import the static `colors` object, plus per-screen
   light polish.

## Deferred

- 3rd/4th switchable themes (per-SDK-user / partner theme packages).
- anx-app: the 3 remaining static `colors` imports and per-screen light polish.
