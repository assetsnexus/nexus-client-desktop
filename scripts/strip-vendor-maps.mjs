#!/usr/bin/env node
/**
 * Strip `//# sourceMappingURL=` comments from the vendored `@nexus/*` builds.
 *
 * The vendoring step copies each package's `dist` and deletes the `.map` files
 * (they are large and not needed to run the app), but the emitted JS still ends
 * with a `//# sourceMappingURL=index.mjs.map` comment. Vite's dev server then
 * tries to read the missing map and logs
 *   "Failed to load source map ... ENOENT ... index.mjs.map"
 * on every reload.
 *
 * This rewrites only the last `sourceMappingURL` comment (the one on its own
 * trailing line) and leaves inline `data:` maps untouched. Run it after copying
 * fresh SDK builds into `vendor/@nexus/`:
 *
 *   node scripts/strip-vendor-maps.mjs
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const vendorDir = join(root, 'vendor', '@nexus');

/** Files whose trailing source-map comment is safe to drop. */
const STRIP_EXT = new Set(['.js', '.mjs', '.cjs', '.ts']);

/**
 * Remove a trailing `//# sourceMappingURL=<file>.map` comment (not inline
 * `data:` maps). Returns the new text and whether anything changed.
 */
export function stripTrailingSourceMapComment(text) {
  // Match the comment on its own trailing line, optionally preceded by a newline.
  const re = /(?:^|\r?\n)\/\/# sourceMappingURL=(?!data:)[^\r\n]*\.map[ \t]*(?:\r?\n)?$/;
  if (!re.test(text)) return { text, changed: false };
  return { text: text.replace(re, '\n'), changed: true };
}

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) out.push(...walk(full));
    else if (STRIP_EXT.has(extname(entry))) out.push(full);
  }
  return out;
}

function main() {
  let changed = 0;
  let scanned = 0;
  let dirs = [];
  try {
    dirs = readdirSync(vendorDir).map((name) => join(vendorDir, name, 'dist'));
  } catch {
    console.error(`No vendored packages at ${vendorDir}`);
    process.exit(1);
  }
  for (const dist of dirs) {
    let files = [];
    try {
      files = walk(dist);
    } catch {
      continue;
    }
    for (const file of files) {
      scanned += 1;
      const raw = readFileSync(file, 'utf8');
      const { text, changed: didChange } = stripTrailingSourceMapComment(raw);
      if (didChange) {
        writeFileSync(file, text);
        changed += 1;
      }
    }
  }
  console.log(`strip-vendor-maps: scanned ${scanned} file(s), stripped ${changed}.`);
}

// Only auto-run when invoked directly (the export is unit-testable).
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
