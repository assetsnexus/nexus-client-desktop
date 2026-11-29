import { describe, expect, it, vi } from 'vitest';
import type { CanvasViewerApi } from '@nexus/canvas-react';
import type { SurfaceRequestEnvelope } from '../../shared/surface.js';
import { handleCanvasSurfaceRequest } from './surface-tools.js';

function api(overrides: Partial<CanvasViewerApi> = {}): CanvasViewerApi {
  return {
    document: {
      kind: 'markdown',
      file: { _id: 'file-1', name: 'notes.canvas.md' },
      text: 'hello',
    } as unknown as CanvasViewerApi['document'],
    applyLiveEdit: vi.fn(() => ({ ok: true as const, slot: 'markdown', changed: true })),
    save: vi.fn(async () => ({ ok: true })),
    discard: vi.fn(),
    reload: vi.fn(async () => undefined),
    isDirty: vi.fn(() => false),
    errorsText: vi.fn(() => ''),
    errorsList: vi.fn(() => []),
    readText: vi.fn(() => 'hello'),
    ...overrides,
  };
}

function request(overrides: Partial<SurfaceRequestEnvelope>): SurfaceRequestEnvelope {
  return { requestId: 'req-1', op: 'apply', ...overrides };
}

describe('handleCanvasSurfaceRequest', () => {
  it('reports a loading canvas when the API is not ready', async () => {
    const result = await handleCanvasSurfaceRequest(null, request({ name: 'canvas_reload' }));
    expect(result).toMatchObject({ ok: false, error: 'The canvas is still loading' });
  });

  it('reads text for both the backend and page tool names', async () => {
    const readText = vi.fn(() => 'live text');
    const a = api({ readText });
    for (const name of ['anx.storage.file.read-text', 'canvas_file_read']) {
      const result = await handleCanvasSurfaceRequest(a, request({ name, args: { fileId: 'f1' } }));
      expect(result).toMatchObject({ ok: true, data: { content: 'live text' } });
      expect(readText).toHaveBeenCalledWith('f1');
    }
  });

  it('returns a not-found error when readText has no content', async () => {
    const a = api({ readText: vi.fn(() => null) });
    const result = await handleCanvasSurfaceRequest(a, request({ name: 'canvas_file_read' }));
    expect(result).toMatchObject({ ok: false, error: 'File not found' });
  });

  it('applies live edits for apply-edits, apply_edits and write', async () => {
    const applyLiveEdit = vi.fn(() => ({ ok: true as const, slot: 'markdown', changed: true }));
    const a = api({ applyLiveEdit });
    for (const name of ['anx.storage.file.apply-edits', 'canvas_file_apply_edits', 'canvas_file_write']) {
      const result = await handleCanvasSurfaceRequest(a, request({ name, args: { content: 'x' } }));
      expect(result).toMatchObject({
        ok: true,
        data: { live: true, persisted: false, slot: 'markdown', changed: true },
      });
      expect(applyLiveEdit).toHaveBeenCalledWith({ content: 'x' });
    }
  });

  it('surfaces a live edit failure', async () => {
    const a = api({ applyLiveEdit: vi.fn(() => ({ ok: false as const, error: 'Canvas is not ready' })) });
    const result = await handleCanvasSurfaceRequest(a, request({ name: 'canvas_file_write' }));
    expect(result).toMatchObject({ ok: false, error: 'Canvas is not ready' });
  });

  it('lists structured errors', async () => {
    const errors = [{ kind: 'runtime', message: 'boom' }];
    const a = api({ errorsList: vi.fn(() => errors as never) });
    const result = await handleCanvasSurfaceRequest(a, request({ name: 'canvas_errors_list' }));
    expect(result).toMatchObject({ ok: true, data: { count: 1, errors } });
  });

  it('returns the manifest for mini-apps and null for markdown', async () => {
    const markdown = api();
    const markdownResult = await handleCanvasSurfaceRequest(markdown, request({ name: 'canvas_manifest_get' }));
    expect(markdownResult).toMatchObject({ ok: true, data: { kind: 'markdown', manifest: null } });

    const miniApp = api({
      document: {
        kind: 'mini-app',
        manifest: { name: 'Mini', entry: 'index.html' },
      } as unknown as CanvasViewerApi['document'],
    });
    const miniResult = await handleCanvasSurfaceRequest(miniApp, request({ name: 'canvas_manifest_get' }));
    expect(miniResult).toMatchObject({
      ok: true,
      data: { kind: 'mini-app', manifest: { name: 'Mini', entry: 'index.html' } },
    });
  });

  it('reloads the canvas', async () => {
    const reload = vi.fn(async () => undefined);
    const a = api({ reload });
    const result = await handleCanvasSurfaceRequest(a, request({ name: 'canvas_reload' }));
    expect(result).toMatchObject({ ok: true });
    expect(reload).toHaveBeenCalled();
  });

  it('handles save, discard and reload ops', async () => {
    const save = vi.fn(async () => ({ ok: true }));
    const discard = vi.fn();
    const reload = vi.fn(async () => undefined);
    const a = api({ save, discard, reload });

    expect(await handleCanvasSurfaceRequest(a, request({ op: 'save' }))).toMatchObject({ ok: true });
    expect(await handleCanvasSurfaceRequest(a, request({ op: 'discard' }))).toMatchObject({ ok: true });
    expect(await handleCanvasSurfaceRequest(a, request({ op: 'reload' }))).toMatchObject({ ok: true });
    expect(save).toHaveBeenCalled();
    expect(discard).toHaveBeenCalled();
    expect(reload).toHaveBeenCalled();
  });

  it('reports a failed save', async () => {
    const a = api({ save: vi.fn(async () => ({ ok: false, message: 'disk full' })) });
    const result = await handleCanvasSurfaceRequest(a, request({ op: 'save' }));
    expect(result).toMatchObject({ ok: false, error: 'disk full' });
  });

  it('rejects unknown tools and ops', async () => {
    const a = api();
    expect(await handleCanvasSurfaceRequest(a, request({ name: 'nope' }))).toMatchObject({
      ok: false,
      error: 'Unsupported live tool: nope',
    });
    expect(await handleCanvasSurfaceRequest(a, request({ op: 'bogus' as never }))).toMatchObject({
      ok: false,
      error: 'Unknown surface op: bogus',
    });
  });
});
