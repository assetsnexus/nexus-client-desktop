import { describe, expect, it } from 'vitest';
import {
  buildCanvasHash,
  canvasWindowKey,
  canvasWindowTitle,
  parseCanvasHash,
} from './canvas-window.js';

describe('canvas window launch', () => {
  it('round-trips a markdown canvas launch', () => {
    const launch = { fileId: 'f1', workspaceId: 'w1', name: 'notes.canvas.md' };
    expect(parseCanvasHash(buildCanvasHash(launch))).toEqual(launch);
  });

  it('round-trips a mini-app folder launch with an org id', () => {
    const launch = { folderId: 'fold1', workspaceId: 'w1', orgId: 'o1', name: 'Board' };
    expect(parseCanvasHash(buildCanvasHash(launch))).toEqual(launch);
  });

  it('ignores other hashes and a bare/other canvas route', () => {
    expect(parseCanvasHash('')).toBeNull();
    expect(parseCanvasHash('#companion?contactId=x')).toBeNull();
    expect(parseCanvasHash('#canvas-something')).toBeNull();
    expect(parseCanvasHash('#canvas')).toBeNull();
  });

  it('keys folder canvases ahead of file canvases', () => {
    expect(canvasWindowKey({ fileId: 'f1', folderId: 'fold1' })).toBe('folder:fold1');
    expect(canvasWindowKey({ fileId: 'f1' })).toBe('file:f1');
    expect(canvasWindowKey({})).toBe('');
  });

  it('titles the window with the canvas name', () => {
    expect(canvasWindowTitle({ name: 'Ops' })).toBe('Ops — Nexus Canvas');
    expect(canvasWindowTitle({})).toBe('Nexus Canvas');
  });
});
