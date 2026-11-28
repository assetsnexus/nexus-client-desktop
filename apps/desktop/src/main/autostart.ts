/**
 * Start-at-sign-in registration.
 *
 * Electron's `setLoginItemSettings` covers macOS and Windows; on Linux it is a
 * no-op, so the app writes an XDG autostart `.desktop` file instead. The logic is
 * kept dependency-injected so it can be unit-tested without Electron or a real
 * home directory.
 *
 * The persisted `UiSettings.autostart` is the user's intent. Main applies it on
 * boot and whenever the switch changes; the renderer reads the effective OS
 * state from `getAutostartStatus()` so a manual OS change is reflected.
 */

import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import type { AutostartStatus } from '../shared/ipc.js';

export type AutostartDeps = {
  platform: NodeJS.Platform;
  /** Packaged builds only: a dev Electron binary is not a valid startup target. */
  isPackaged: boolean;
  execPath: string;
  homeDir: string;
  xdgConfigHome?: string | null;
  appName: string;
  setLoginItemSettings: (opts: {
    openAtLogin: boolean;
    path?: string;
    args?: string[];
  }) => void;
  getLoginItemSettings: () => { openAtLogin?: boolean };
};

const LINUX_DESKTOP_FILE = 'nexus.desktop';

/** Absolute path of the XDG autostart entry on Linux. */
export function linuxAutostartFile(deps: AutostartDeps): string {
  const base = deps.xdgConfigHome?.trim() || join(deps.homeDir, '.config');
  return join(base, 'autostart', LINUX_DESKTOP_FILE);
}

/** The `.desktop` entry body. `--hidden` starts the app in the tray. */
export function linuxDesktopEntry(deps: AutostartDeps): string {
  return [
    '[Desktop Entry]',
    'Type=Application',
    `Name=${deps.appName}`,
    `Exec="${deps.execPath}" --hidden`,
    'Terminal=false',
    'X-GNOME-Autostart-enabled=true',
    'Hidden=false',
    '',
  ].join('\n');
}

function linuxSupported(deps: AutostartDeps): boolean {
  return Boolean(deps.homeDir || deps.xdgConfigHome);
}

function unsupported(deps: AutostartDeps, reason: string): AutostartStatus {
  return { supported: false, enabled: false, platform: deps.platform, reason };
}

/** Read the effective registration state without changing it. */
export function getAutostartStatus(deps: AutostartDeps): AutostartStatus {
  if (!deps.isPackaged) return unsupported(deps, 'dev-build');
  if (deps.platform === 'linux') {
    if (!linuxSupported(deps)) return unsupported(deps, 'no-home');
    return {
      supported: true,
      enabled: existsSync(linuxAutostartFile(deps)),
      platform: deps.platform,
    };
  }
  if (deps.platform === 'darwin' || deps.platform === 'win32') {
    try {
      return {
        supported: true,
        enabled: deps.getLoginItemSettings().openAtLogin === true,
        platform: deps.platform,
      };
    } catch {
      return unsupported(deps, 'login-item-unavailable');
    }
  }
  return unsupported(deps, 'unsupported-platform');
}

/** Register or unregister the app to start at sign-in. */
export function setAutostart(deps: AutostartDeps, enabled: boolean): AutostartStatus {
  if (!deps.isPackaged) return unsupported(deps, 'dev-build');
  if (deps.platform === 'linux') {
    if (!linuxSupported(deps)) return unsupported(deps, 'no-home');
    const file = linuxAutostartFile(deps);
    try {
      if (enabled) {
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, linuxDesktopEntry(deps), 'utf8');
      } else if (existsSync(file)) {
        rmSync(file, { force: true });
      }
      return { supported: true, enabled, platform: deps.platform };
    } catch {
      return unsupported(deps, 'write-failed');
    }
  }
  if (deps.platform === 'darwin' || deps.platform === 'win32') {
    try {
      deps.setLoginItemSettings({
        openAtLogin: enabled,
        // `args` is Windows-only; macOS starts hidden via
        // `wasOpenedAtLogin` (checked in main), so it is not passed here.
        ...(deps.platform === 'win32' ? { path: deps.execPath, args: ['--hidden'] } : {}),
      });
      return { supported: true, enabled, platform: deps.platform };
    } catch {
      return unsupported(deps, 'login-item-unavailable');
    }
  }
  return unsupported(deps, 'unsupported-platform');
}
