/**
 * Remote-control window manager (main process).
 *
 * The remote control opens in its own `BrowserWindow` so it can go fullscreen
 * and stay beside the main window. One window per asset; reopening focuses the
 * existing window instead of spawning a duplicate.
 */
import { BrowserWindow } from 'electron';
import {
  buildRemoteControlHash,
  remoteControlWindowKey,
  remoteControlWindowTitle,
  type RemoteControlLaunch,
} from '../shared/remote-control-window.js';

export type RemoteControlWindowOptions = {
  /** Resolve the renderer base URL (dev server or file:// index.html). */
  resolveRendererUrl: () => string;
  /** Preload script path (same bridge as every other window). */
  preloadPath: string;
  /** Shared navigation guards from main (`hardenWebContents`). */
  harden?: (contents: Electron.WebContents) => void;
  onClosed?: (key: string) => void;
};

export type RemoteControlWindowManager = {
  open: (launch: RemoteControlLaunch) => { opened: boolean; key: string };
  close: (key: string) => boolean;
  list: () => string[];
  closeAll: () => void;
};

export function createRemoteControlWindowManager(
  options: RemoteControlWindowOptions,
): RemoteControlWindowManager {
  const windows = new Map<string, BrowserWindow>();

  function open(launch: RemoteControlLaunch): { opened: boolean; key: string } {
    const key = remoteControlWindowKey(launch);
    const existing = windows.get(key);
    if (existing && !existing.isDestroyed()) {
      existing.show();
      existing.focus();
      return { opened: false, key };
    }

    const win = new BrowserWindow({
      width: 960,
      height: 540,
      minWidth: 480,
      minHeight: 320,
      backgroundColor: '#0e1318',
      title: remoteControlWindowTitle(launch),
      autoHideMenuBar: true,
      webPreferences: {
        preload: options.preloadPath,
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
      },
    });
    windows.set(key, win);
    options.harden?.(win.webContents);

    void win.loadURL(`${options.resolveRendererUrl()}${buildRemoteControlHash(launch)}`);

    win.on('closed', () => {
      windows.delete(key);
      options.onClosed?.(key);
    });
    return { opened: true, key };
  }

  function close(key: string): boolean {
    const win = windows.get(key);
    if (!win || win.isDestroyed()) {
      windows.delete(key);
      return false;
    }
    win.close();
    windows.delete(key);
    return true;
  }

  function list(): string[] {
    return [...windows.keys()];
  }

  function closeAll(): void {
    for (const win of windows.values()) {
      if (!win.isDestroyed()) win.close();
    }
    windows.clear();
  }

  return { open, close, list, closeAll };
}
