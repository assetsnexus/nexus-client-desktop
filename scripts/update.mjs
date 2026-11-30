#!/usr/bin/env node
/**
 * Update the Nexus desktop app.
 *
 * Install and update are the same operation: `install.mjs` already pulls the
 * latest code, rebuilds for the current OS and reinstalls. This alias exists so
 * people can run `update` without wondering whether it is a different flow.
 *
 * All flags are forwarded (`--no-pull`, `--no-start`, `--build-only`,
 * `--portable`).
 */

import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const result = spawnSync(
  process.execPath,
  [join(here, 'install.mjs'), ...process.argv.slice(2)],
  { stdio: 'inherit' },
);
process.exit(result.status ?? 1);
