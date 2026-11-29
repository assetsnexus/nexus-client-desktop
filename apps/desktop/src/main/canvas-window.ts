/**
 * Canvas window manager (main process).
 *
 * A canvas opens in its own `BrowserWindow` (like a companion), so the agent can
 * edit it live while the chat stays in the main window. One window per canvas
 * (folder id for mini-apps, file id otherwise); reopening focuses the existing
 * window instead of spawning a duplicate.
 */
import { BrowserWindow } from 'electron';
import {
  buildCanvasHash,
  canvasWindowKey,
  canvasWindowTitle,
  type CanvasLaunch,
} from '../shared/canvas-window.js';

export type CanvasWindowOptions = {
  /** Resolve the renderer base URL (dev server or file:// index.html). */
  resolveRendererUrl: () => string;
  /** Preload script path (same bridge as every other window). */
  preloadPath: string;
  /** Shared navigation guards from main (`hardenWebContents`). */
  harden?: (contents: Electron.WebContents) => void;
  onClosed?: (key: string) => void;
};

export type CanvasWindowManager = {
  open: (launch: CanvasLaunch) => { opened: boolean; key: string };
  close: (key: string) => boolean;
  list: () => string[];
  closeAll: () => void;
};

export function createCanvasWindowManager(options: CanvasWindowOptions): CanvasWindowManager {
  const windows = new Map<string, BrowserWindow>();

  function open(launch: CanvasLaunch): { opened: boolean; key: string } {
    const key = canvasWindowKey(launch);
    if (!key) throw new Error('canvas launch requires a fileId or folderId');

    const existing = windows.get(key);
    if (existing && !existing.isDestroyed()) {
      existing.show();
      existing.focus();
      return { opened: false, key };
    }

    const win = new BrowserWindow({
      width: 1000,
      height: 760,
      minWidth: 480,
      minHeight: 360,
      backgroundColor: '#0e1318',
      title: canvasWindowTitle(launch),
      webPreferences: {
        preload: options.preloadPath,
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
      },
    });
    windows.set(key, win);
    options.harden?.(win.webContents);

    const base = options.resolveRendererUrl();
    void win.loadURL(`${base}${buildCanvasHash(launch)}`);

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
    return true;
  }

  function list(): string[] {
    return [...windows.entries()]
      .filter(([, win]) => !win.isDestroyed())
      .map(([key]) => key);
  }

  function closeAll(): void {
    for (const win of windows.values()) {
      if (!win.isDestroyed()) win.close();
    }
  }

  return { open, close, list, closeAll };
}
