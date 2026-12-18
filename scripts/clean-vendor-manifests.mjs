/**
 * Strip build-time fields from the vendored `@nexus/*` manifests.
 *
 * The vendored packages are prebuilt artifacts: the desktop app ships their
 * `dist`, it does not build them. Their source `package.json` carries
 * `prepare`/`build`/`test`/`typecheck` scripts that point at the monorepo
 * (`../../scripts/git-prepare.mjs`) and devDependencies for that toolchain.
 * Neither exists here, so keep only the runtime fields.
 *
 *   node scripts/clean-vendor-manifests.mjs
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const vendorDir = join(root, 'vendor', '@nexus');

let changed = 0;
for (const name of readdirSync(vendorDir)) {
  const file = join(vendorDir, name, 'package.json');
  let pkg;
  try {
    pkg = JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    continue;
  }
  const next = { ...pkg };
  delete next.scripts;
  delete next.devDependencies;
  if (JSON.stringify(pkg) !== JSON.stringify(next)) {
    writeFileSync(file, `${JSON.stringify(next, null, 2)}\n`);
    changed += 1;
  }
}
console.log(`clean-vendor-manifests: updated ${changed} package.json file(s)`);
