import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  getAutostartStatus,
  linuxAutostartFile,
  setAutostart,
  type AutostartDeps,
} from './autostart.js';

const tempDirs: string[] = [];
function tempDir(): string {
  const dir = mkdtempSync(join(tmpdir(), 'anx-autostart-'));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length) {
    const dir = tempDirs.pop()!;
    try {
      rmSync(dir, { recursive: true, force: true });
    } catch {
      /* ignore */
    }
  }
  vi.clearAllMocks();
});

function linuxDeps(overrides: Partial<AutostartDeps> = {}): AutostartDeps {
  const home = tempDir();
  return {
    platform: 'linux',
    isPackaged: true,
    execPath: '/opt/Nexus/nexus',
    homeDir: home,
    xdgConfigHome: join(home, '.config'),
    appName: 'Nexus',
    setLoginItemSettings: vi.fn(),
    getLoginItemSettings: () => ({ openAtLogin: false }),
    ...overrides,
  };
}

describe('autostart on Linux', () => {
  it('writes and removes an XDG autostart entry', () => {
    const deps = linuxDeps();
    const file = linuxAutostartFile(deps);

    expect(getAutostartStatus(deps)).toMatchObject({ supported: true, enabled: false });

    expect(setAutostart(deps, true)).toMatchObject({ supported: true, enabled: true });
    expect(existsSync(file)).toBe(true);
    const body = readFileSync(file, 'utf8');
    expect(body).toContain('[Desktop Entry]');
    expect(body).toContain('Exec="/opt/Nexus/nexus" --hidden');
    expect(getAutostartStatus(deps)).toMatchObject({ supported: true, enabled: true });

    expect(setAutostart(deps, false)).toMatchObject({ supported: true, enabled: false });
    expect(existsSync(file)).toBe(false);
  });

  it('reports unsupported when there is no home/config directory', () => {
    const deps = linuxDeps({ homeDir: '', xdgConfigHome: null });
    expect(getAutostartStatus(deps)).toMatchObject({ supported: false, reason: 'no-home' });
    expect(setAutostart(deps, true)).toMatchObject({ supported: false, reason: 'no-home' });
  });
});

describe('autostart on macOS / Windows', () => {
  it('uses Electron login-item settings on macOS', () => {
    let openAtLogin = false;
    const setLoginItemSettings = vi.fn((opts: { openAtLogin: boolean }) => {
      openAtLogin = opts.openAtLogin;
    });
    const deps: AutostartDeps = {
      platform: 'darwin',
      isPackaged: true,
      execPath: '/Applications/Nexus.app',
      homeDir: '/Users/me',
      appName: 'Nexus',
      setLoginItemSettings,
      getLoginItemSettings: () => ({ openAtLogin }),
    };

    expect(getAutostartStatus(deps)).toMatchObject({ supported: true, enabled: false });
    expect(setAutostart(deps, true)).toMatchObject({ supported: true, enabled: true });
    expect(setLoginItemSettings).toHaveBeenCalledWith({ openAtLogin: true });
    expect(getAutostartStatus(deps)).toMatchObject({ supported: true, enabled: true });
  });

  it('passes the executable and --hidden on Windows', () => {
    const setLoginItemSettings = vi.fn();
    const deps: AutostartDeps = {
      platform: 'win32',
      isPackaged: true,
      execPath: 'C:\\Program Files\\Nexus\\Nexus.exe',
      homeDir: 'C:\\Users\\me',
      appName: 'Nexus',
      setLoginItemSettings,
      getLoginItemSettings: () => ({ openAtLogin: false }),
    };

    setAutostart(deps, true);
    expect(setLoginItemSettings).toHaveBeenCalledWith({
      openAtLogin: true,
      path: 'C:\\Program Files\\Nexus\\Nexus.exe',
      args: ['--hidden'],
    });
  });
});

describe('autostart unsupported cases', () => {
  it('is unsupported in a dev build', () => {
    const deps = linuxDeps({ isPackaged: false });
    expect(getAutostartStatus(deps)).toMatchObject({ supported: false, reason: 'dev-build' });
    expect(setAutostart(deps, true)).toMatchObject({ supported: false, reason: 'dev-build' });
  });

  it('is unsupported on an unknown platform', () => {
    const deps = linuxDeps({ platform: 'freebsd' as NodeJS.Platform });
    expect(getAutostartStatus(deps)).toMatchObject({
      supported: false,
      reason: 'unsupported-platform',
    });
  });
});
