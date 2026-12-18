/**
 * Copy a built `@nexus/*` package from the sibling `anx-npm-modules` repo into
 * `vendor/@nexus/<name>`, writing a runtime-only `package.json`.
 *
 * The desktop app is a separate repo that packages an Electron app, so it
 * vendors the built `dist` instead of building SDKs at install time. The
 * source `package.json` carries `prepare`/`build`/`test` scripts that point at
 * the monorepo (`../../scripts/git-prepare.mjs`); those do not exist here, so
 * the vendored copy keeps only the runtime fields.
 *
 *   node scripts/vendor-sdk.mjs payments-core
 *
 * Build the package in `anx-npm-modules` first (`npm run build --workspace
 * @nexus/payments-core`), then run this and `node scripts/strip-vendor-maps.mjs`.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const name = process.argv[2];
if (!name) {
  console.error('usage: node scripts/vendor-sdk.mjs <package-name>');
  process.exit(1);
}

const src = resolve(root, '..', 'anx-npm-modules', 'packages', name);
if (!existsSync(join(src, 'dist', 'index.d.ts'))) {
  console.error(`No built dist at ${src}/dist — run the package build first.`);
  process.exit(1);
}

const dest = join(root, 'vendor', '@nexus', name);
rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
cpSync(join(src, 'dist'), join(dest, 'dist'), { recursive: true });
for (const file of ['README.md', 'CHANGELOG.md']) {
  if (existsSync(join(src, file))) cpSync(join(src, file), join(dest, file));
}

const pkg = JSON.parse(readFileSync(join(src, 'package.json'), 'utf8'));
const runtime = {
  name: pkg.name,
  version: pkg.version,
  description: pkg.description,
  license: pkg.license,
  publishConfig: pkg.publishConfig,
  sideEffects: pkg.sideEffects,
  type: pkg.type,
  main: pkg.main,
  module: pkg.module,
  types: pkg.types,
  exports: pkg.exports,
  files: pkg.files,
  peerDependencies: pkg.peerDependencies,
};
writeFileSync(join(dest, 'package.json'), `${JSON.stringify(runtime, null, 2)}\n`);
console.log(`vendored ${pkg.name}@${pkg.version} -> ${dest}`);
