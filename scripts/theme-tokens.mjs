#!/usr/bin/env node
/**
 * One-time (idempotent) migration of the desktop renderer's hardcoded dark
 * palette to theme tokens.
 *
 * Replaces a curated set of neutral/status hex literals with
 * `var(--nx-<token>, <hex>)`, so:
 *  - dark mode is byte-identical to before (the variable resolves to the same
 *    hex), and
 *  - light mode (`[data-nexus-theme="light"]` in `theme/theme.css`) swaps the
 *    whole shell palette.
 *
 * The dark hex is kept as the fallback, so a context without the stylesheet
 * still renders the original colour. Skips test files, the canvas tray icon, and
 * the theme module. Idempotent: a hex already used as a `var(--nx-…, #hex)`
 * fallback is not re-wrapped (negative lookbehind).
 *
 *   node scripts/theme-tokens.mjs
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const renderer = join(root, 'apps', 'desktop', 'src', 'renderer');

/** hex (lowercase) → theme token name. */
const TOKENS = {
  '#0f1419': 'bg',
  '#0f1117': 'bg',
  '#0f141a': 'bg',
  '#141a21': 'bg',
  '#0b0f14': 'bg-deep',
  '#0b1015': 'bg-deep',
  '#0d1218': 'bg-deep',
  '#12171c': 'surface-alt',
  '#101823': 'surface',
  '#151b22': 'surface',
  '#161d25': 'surface',
  '#1a1d27': 'surface',
  '#1c2430': 'surface-raised',
  '#1c2836': 'surface-raised',
  '#243244': 'surface-raised',
  '#1e2731': 'border-soft',
  '#222b34': 'border-soft',
  '#1d2732': 'border-soft',
  '#2a333d': 'border',
  '#3a4654': 'border-strong',
  '#e8eef4': 'text',
  '#e8eaef': 'text',
  '#cbd5e1': 'text-soft',
  '#9aa7b5': 'text-secondary',
  '#8a97a5': 'text-secondary',
  '#6b7784': 'text-muted',
  '#8b95a1': 'text-muted',
  '#3f6cb0': 'accent-border',
  '#2f5c9e': 'accent',
  '#3f7fd6': 'accent',
  '#7fb2ff': 'accent-soft',
  '#4c8bf5': 'info',
  '#4ade80': 'success',
  '#9fe3c0': 'success',
  '#8fe3c0': 'success',
  '#8fd08f': 'success',
  '#8fbf7f': 'success',
  '#fbbf24': 'warning',
  '#ffd479': 'warning',
  '#e6c07b': 'warning',
  '#efb15a': 'warning',
  '#f2a1a1': 'error',
  '#f87171': 'error',
  '#f0a4a4': 'error',
  '#e0736b': 'error',
  '#d8a5ff': 'violet',
  '#6a3f9e': 'violet',
  '#0f1f18': 'success-bg',
  '#2a2312': 'warning-bg',
  '#241314': 'error-bg',
};

const SKIP_FILES = new Set(['tray-badge.ts']);
const SKIP_DIRS = new Set(['assets', 'theme', 'i18n']);

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) out.push(...walk(full));
    else if (['.ts', '.tsx'].includes(extname(entry)) && !/\.spec\./.test(entry)) {
      if (!SKIP_FILES.has(entry)) out.push(full);
    }
  }
  return out;
}

function main() {
  const files = walk(renderer);
  let changedFiles = 0;
  let replacements = 0;
  for (const file of files) {
    const before = readFileSync(file, 'utf8');
    let after = before;
    for (const [hex, token] of Object.entries(TOKENS)) {
      // Match the hex (case-insensitive), but not when it is already the
      // fallback of a `var(--nx-<token>, #hex)`.
      const re = new RegExp(`(?<!var\\(--nx-[a-z-]+, )${hex.replace('#', '#')}`, 'gi');
      after = after.replace(re, `var(--nx-${token}, ${hex})`);
    }
    if (after !== before) {
      writeFileSync(file, after);
      changedFiles += 1;
      replacements += before.match(/#[0-9a-fA-F]{3,6}/g)?.length ?? 0;
    }
  }
  console.log(`theme-tokens: ${changedFiles} file(s) updated, ~${replacements} hex occurrence(s) scanned.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
