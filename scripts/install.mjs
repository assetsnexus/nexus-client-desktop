#!/usr/bin/env node
/**
 * Build and install/update the Nexus desktop app for the current OS.
 *
 * One entry point for every platform:
 *   1. pull the latest code (unless --no-pull),
 *   2. install dependencies,
 *   3. build + package for the current OS (electron-builder),
 *   4. install the artifact:
 *        Linux   → .deb (dpkg) / .rpm (rpm) / AppImage fallback
 *        macOS   → copy Nexus.app from the .dmg to /Applications
 *        Windows → run the NSIS installer (or the portable .exe),
 *   5. start the app (unless --no-start).
 *
 * `update.mjs` is a thin alias: install and update are the same operation.
 *
 * Flags:
 *   --no-pull      skip `git pull`
 *   --no-start     build + install, do not launch
 *   --build-only   build + package, do not install or launch
 *   --portable     Linux: install the AppImage instead of the deb/rpm
 *   --help         show this help
 */

import { spawn, spawnSync } from 'node:child_process';
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, '..');
const appDir = join(repoRoot, 'apps', 'desktop');
const releaseDir = join(appDir, 'release');

const args = new Set(process.argv.slice(2));
const noPull = args.has('--no-pull');
const noStart = args.has('--no-start');
const buildOnly = args.has('--build-only');
const portable = args.has('--portable');

const isRoot = typeof process.getuid === 'function' && process.getuid() === 0;
const platform = process.platform;
const arch = process.arch;

function log(msg) {
  process.stdout.write(`\n[install] ${msg}\n`);
}
function warn(msg) {
  process.stderr.write(`\n[install] WARN: ${msg}\n`);
}
function fail(msg) {
  process.stderr.write(`\n[install] ERROR: ${msg}\n`);
  process.exit(1);
}

function run(cmd, argv, opts = {}) {
  log(`$ ${cmd} ${argv.join(' ')}`);
  const r = spawnSync(cmd, argv, { stdio: 'inherit', cwd: repoRoot, ...opts });
  if (r.error) fail(`${cmd} failed: ${r.error.message}`);
  if (r.status !== 0) fail(`${cmd} exited with ${r.status}`);
  return r;
}

function runSoft(cmd, argv, opts = {}) {
  const r = spawnSync(cmd, argv, { stdio: 'inherit', cwd: repoRoot, ...opts });
  return r.status === 0;
}

function have(cmd) {
  const r = spawnSync(cmd, ['--version'], { stdio: 'ignore' });
  return r.status === 0;
}

function runAsRoot(cmd, argv) {
  if (isRoot) return run(cmd, argv);
  if (!have('sudo')) fail(`This step needs root; install sudo or run as root (${cmd}).`);
  return run('sudo', [cmd, ...argv]);
}

/** Newest artifact in `release/` matching `pattern` and (optionally) the arch. */
function findArtifact(pattern, archHint) {
  if (!existsSync(releaseDir)) return null;
  const files = readdirSync(releaseDir).filter((name) => pattern.test(name));
  if (!files.length) return null;
  const archMatch = archHint
    ? files.filter((name) => name.includes(archHint))
    : [];
  const pool = archMatch.length ? archMatch : files;
  pool.sort((a, b) => statSync(join(releaseDir, b)).mtimeMs - statSync(join(releaseDir, a)).mtimeMs);
  return join(releaseDir, pool[0]);
}

/** electron-builder arch spelling for the current process arch. */
function archHint() {
  if (arch === 'x64') return 'amd64';
  if (arch === 'arm64') return 'arm64';
  return arch;
}

function launch(cmd, argv) {
  try {
    const child = spawn(cmd, argv, { detached: true, stdio: 'ignore' });
    child.unref();
  } catch (err) {
    warn(`Could not start ${cmd}: ${err instanceof Error ? err.message : String(err)}`);
  }
}

if (args.has('--help') || args.has('-h')) {
  process.stdout.write(
    [
      'Usage: node scripts/install.mjs [--no-pull] [--no-start] [--build-only] [--portable]',
      '',
      'Pulls the latest code, builds and packages for the current OS, then installs',
      'and starts the app. `update.mjs` is an alias for this script.',
      '',
    ].join('\n'),
  );
  process.exit(0);
}

// ── 1. Node version ──────────────────────────────────────────────────────────
const nodeMajor = Number(process.versions.node.split('.')[0]);
if (nodeMajor < 18) {
  fail(`Node.js >= 18 is required (found ${process.versions.node}).`);
}

// ── 2. Pull ──────────────────────────────────────────────────────────────────
if (!noPull) {
  if (existsSync(join(repoRoot, '.git'))) {
    // `npm install` rewrites package-lock.json on a different OS (platform
    // optional deps), which then blocks `git pull`. Discard it first.
    runSoft('git', ['checkout', '--', 'package-lock.json']);
    log('Pulling latest changes');
    if (!runSoft('git', ['pull', '--ff-only'])) {
      warn('git pull failed (local changes?). Building the current checkout.');
    }
  } else {
    warn('Not a git checkout — skipping pull.');
  }
}

// ── 3. Dependencies ──────────────────────────────────────────────────────────
log('Installing dependencies');
if (!runSoft('npm', ['ci', '--no-audit', '--no-fund'])) {
  warn('npm ci failed; falling back to npm install');
  run('npm', ['install', '--no-audit', '--no-fund']);
}

// ── 4. Build + package ───────────────────────────────────────────────────────
log(`Building and packaging for ${platform}-${arch}`);
run('npm', ['run', 'package']);

if (buildOnly) {
  log(`Build-only: artifacts are in ${releaseDir}`);
  process.exit(0);
}

// ── 5. Install ───────────────────────────────────────────────────────────────
if (platform === 'linux') {
  installLinux();
} else if (platform === 'darwin') {
  installMac();
} else if (platform === 'win32') {
  installWindows();
} else {
  fail(`Unsupported platform: ${platform}`);
}

// ── 6. Start ─────────────────────────────────────────────────────────────────
if (!noStart) startApp();

// ── Platform installers ──────────────────────────────────────────────────────

function installLinux() {
  const deb = findArtifact(/^nexus-desktop_.*\.deb$/, archHint());
  if (!portable && deb && have('dpkg')) {
    log(`Installing ${deb}`);
    const ok = isRoot ? runSoft('dpkg', ['-i', deb]) : runSoft('sudo', ['dpkg', '-i', deb]);
    if (!ok) {
      // `dpkg -i` does not resolve dependencies; let apt fix them.
      warn('dpkg reported missing dependencies; running apt-get install -f');
      if (isRoot) runSoft('apt-get', ['install', '-f', '-y']);
      else runSoft('sudo', ['apt-get', 'install', '-f', '-y']);
    }
    return;
  }

  const rpm = findArtifact(/^nexus-desktop-.*\.rpm$/, archHint());
  if (!portable && rpm && have('rpm')) {
    log(`Installing ${rpm}`);
    runAsRoot('rpm', ['-U', rpm]);
    return;
  }

  // Fedora/RHEL without a prebuilt rpm: build one, else fall back to AppImage.
  if (!portable && !deb && have('rpm')) {
    log('Building an rpm package');
    if (runSoft('npm', ['run', 'package:rpm'])) {
      const built = findArtifact(/^nexus-desktop-.*\.rpm$/, archHint());
      if (built) {
        runAsRoot('rpm', ['-U', built]);
        return;
      }
    }
    warn('rpm build failed; falling back to the AppImage');
  }

  const appImage = findArtifact(/^Nexus-.*\.AppImage$/, archHint());
  if (appImage) {
    const binDir = join(process.env.HOME || process.cwd(), '.local', 'bin');
    mkdirSync(binDir, { recursive: true });
    const dest = join(binDir, 'nexus-desktop');
    copyFileSync(appImage, dest);
    chmodSync(dest, 0o755);
    log(`Installed the portable AppImage to ${dest}`);
    return;
  }

  fail('No installable artifact found in the release directory.');
}

function installMac() {
  const dmg = findArtifact(/^Nexus-.*\.dmg$/, arch === 'arm64' ? 'arm64' : 'x64');
  if (!dmg) fail('No .dmg found in the release directory.');

  const mountPoint = join(process.env.TMPDIR || '/tmp', `nexus-dmg-${process.pid}`);
  mkdirSync(mountPoint, { recursive: true });
  log(`Mounting ${dmg}`);
  run('hdiutil', ['attach', dmg, '-nobrowse', '-mountpoint', mountPoint]);
  try {
    const app = join(mountPoint, 'Nexus.app');
    if (!existsSync(app)) fail('Nexus.app not found in the dmg.');

    const applications = '/Applications';
    const targetRoot = existsSync(applications) ? applications : join(process.env.HOME || '', 'Applications');
    mkdirSync(targetRoot, { recursive: true });
    const dest = join(targetRoot, 'Nexus.app');

    log(`Copying Nexus.app to ${dest}`);
    runSoft('rm', ['-rf', dest]);
    run('cp', ['-R', app, dest]);
    // The preview build is unsigned; clear the quarantine flag so it launches.
    runSoft('xattr', ['-dr', 'com.apple.quarantine', dest]);
  } finally {
    runSoft('hdiutil', ['detach', mountPoint]);
  }
}

function installWindows() {
  const installer = findArtifact(/^Nexus Setup .*\.exe$/);
  if (installer) {
    log(`Running the installer: ${installer}`);
    // The NSIS installer is interactive; a cancel returns non-zero, which must
    // not look like a build failure.
    if (!runSoft(installer, [])) warn('The installer did not complete.');
    return;
  }
  const portableExe = findArtifact(/^Nexus .*\.exe$/);
  if (portableExe) {
    log(`No installer found — launching the portable build: ${portableExe}`);
    launch(portableExe, []);
    return;
  }
  fail('No .exe found in the release directory.');
}

// ── Start ────────────────────────────────────────────────────────────────────

function startApp() {
  log('Starting Nexus');
  if (platform === 'linux') {
    if (have('nexus-desktop')) {
      launch('nexus-desktop', []);
      return;
    }
    const appImage = findArtifact(/^Nexus-.*\.AppImage$/, archHint());
    if (appImage) launch(appImage, []);
    return;
  }
  if (platform === 'darwin') {
    runSoft('open', ['-a', 'Nexus']);
    return;
  }
  if (platform === 'win32') {
    const installed = join(process.env.LOCALAPPDATA || '', 'Programs', 'Nexus', 'Nexus.exe');
    if (existsSync(installed)) {
      launch(installed, []);
      return;
    }
    const portableExe = findArtifact(/^Nexus .*\.exe$/);
    if (portableExe) launch(portableExe, []);
  }
}
