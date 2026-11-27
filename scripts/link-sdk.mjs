#!/usr/bin/env node
/**
 * Point the app's external `@nexus/*` dependencies at local SDK checkouts.
 *
 * By default the app installs the shared Nexus libraries from pinned GitHub
 * tags (`github:assetsnexus/nexus-clients-lib#sdk-vX.Y.Z&path:/packages/...`
 * and `github:assetsnexus/nexus-collaboration-vr#vX.Y.Z&path:/packages/...`).
 * If you are working on the SDK itself and want the app to use your local
 * checkouts instead, run:
 *
 *   node scripts/link-sdk.mjs /path/to/workspace-root
 *   npm install
 *
 * The script rewrites only the `github:` `@nexus/*` entries to `file:` links;
 * the desktop's own workspace packages (`file:../../packages/...`) and every
 * other dependency are left alone. Revert `package.json` before committing.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const target = process.argv[2];

if (!target) {
  console.error('Usage: node scripts/link-sdk.mjs <path-to-workspace-root>');
  process.exit(1);
}

const workspace = isAbsolute(target) ? target : resolve(process.cwd(), target);
const packageDirs = [
  join(workspace, 'anx-npm-modules', 'packages'),
  join(workspace, 'anx-libs', 'nexus-collaboration-vr', 'packages'),
];

function findPackageDir(name) {
  for (const dir of packageDirs) {
    const candidate = join(dir, name);
    if (existsSync(join(candidate, 'package.json'))) return candidate;
  }
  return null;
}

function rewrite(packageJsonPath) {
  const raw = readFileSync(packageJsonPath, 'utf8');
  const pkg = JSON.parse(raw);
  let changed = 0;
  for (const section of ['dependencies', 'devDependencies', 'peerDependencies']) {
    const deps = pkg[section];
    if (!deps) continue;
    for (const name of Object.keys(deps)) {
      if (!name.startsWith('@nexus/')) continue;
      const value = deps[name];
      if (typeof value !== 'string') continue;
      const isGithub = value.startsWith('github:');
      const isFile = value.startsWith('file:');
      const isWorkspace = value === '*' || value === 'workspace:*';
      if (!isGithub && !isFile && !isWorkspace) continue;
      const packageName = name.slice('@nexus/'.length);
      const absolute = findPackageDir(packageName);
      if (!absolute) {
        // The desktop's own workspace packages (`file:../../packages/*`) are not
        // in the SDK checkouts; leave them alone without noise.
        if (isGithub) {
          console.warn(
            `${relative(root, packageJsonPath)}: no local checkout for ${name} (left as ${value})`,
          );
        }
        continue;
      }
      const rel = relative(dirname(packageJsonPath), absolute).split('\\').join('/');
      const next = `file:${rel.startsWith('.') ? rel : `./${rel}`}`;
      if (deps[name] !== next) {
        deps[name] = next;
        changed += 1;
      }
    }
  }
  if (changed) {
    writeFileSync(packageJsonPath, `${JSON.stringify(pkg, null, 2)}\n`);
  }
  console.log(`${relative(root, packageJsonPath)}: ${changed} link(s) updated`);
}

rewrite(join(root, 'apps', 'desktop', 'package.json'));
rewrite(join(root, 'apps', 'cli', 'package.json'));
console.log('Now run: npm install');
