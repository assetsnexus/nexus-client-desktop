import { describe, expect, it } from 'vitest';
import {
  canvasKindLabel,
  canvasListPayload,
  loadCanvases,
  parseCanvasList,
} from './canvas-collections.js';

describe('parseCanvasList', () => {
  it('shapes markdown, plan and mini-app canvases from workspace items', () => {
    const page = parseCanvasList({
      items: [
        {
          _id: 'w1',
          name: 'Engineering',
          items: [
            { fileId: 'f1', label: 'notes.canvas.md', mimeType: 'text/markdown' },
            { fileId: 'f2', label: 'roadmap.plan.md', mimeType: 'text/markdown' },
            { entityType: 'storage_folder', entityId: 'fold1', label: 'Board' },
            { fileId: 'f3', label: 'photo.png', mimeType: 'image/png' },
          ],
        },
      ],
    });
    expect(page.items).toHaveLength(3);
    expect(page.items[0]).toMatchObject({
      id: 'w1:f1',
      workspaceId: 'w1',
      workspaceName: 'Engineering',
      fileId: 'f1',
      label: 'notes.canvas.md',
      kind: 'markdown',
    });
    expect(page.items[1]).toMatchObject({ id: 'w1:f2', kind: 'plan' });
    expect(page.items[2]).toMatchObject({
      id: 'w1:fold1',
      folderId: 'fold1',
      label: 'Board',
      kind: 'miniapp',
    });
  });

  it('drops non-canvas items and workspaces without an id', () => {
    const page = parseCanvasList({
      items: [
        { name: 'No id', items: [{ fileId: 'f1', label: 'a.md' }] },
        { _id: 'w2', name: 'Empty', items: [] },
        { _id: 'w3', name: 'Mixed', items: [{ fileId: 'f9', label: 'photo.png' }] },
      ],
    });
    expect(page.items).toHaveLength(0);
    expect(page.total).toBe(0);
  });

  it('tolerates a bare array and a missing items array', () => {
    expect(parseCanvasList([]).items).toHaveLength(0);
    expect(parseCanvasList(null).items).toHaveLength(0);
    expect(parseCanvasList({ items: [{ _id: 'w1', name: 'W' }] }).items).toHaveLength(0);
  });

  it('uses the folder id as the row id when a folder carries a fileId too', () => {
    const page = parseCanvasList({
      items: [
        {
          _id: 'w1',
          name: 'W',
          items: [{ fileId: 'f1', entityType: 'storage_folder', entityId: 'fold1', label: 'Board' }],
        },
      ],
    });
    expect(page.items[0]).toMatchObject({ id: 'w1:fold1', folderId: 'fold1', fileId: 'f1' });
  });
});

describe('canvasKindLabel', () => {
  it('labels each kind', () => {
    expect(canvasKindLabel('markdown')).toBe('Markdown');
    expect(canvasKindLabel('plan')).toBe('Plan');
    expect(canvasKindLabel('miniapp')).toBe('Mini-app');
  });
});

describe('canvasListPayload', () => {
  it('defaults to a bounded page', () => {
    expect(canvasListPayload()).toEqual({ limit: 20, offset: 0, visibility: 'all' });
    expect(canvasListPayload(10)).toEqual({ limit: 10, offset: 0, visibility: 'all' });
  });
});

describe('loadCanvases', () => {
  it('reads the workspace list and shapes the canvases', async () => {
    const client = {
      send: async () => ({
        ok: true,
        data: {
          items: [
            {
              _id: 'w1',
              name: 'Engineering',
              items: [{ fileId: 'f1', label: 'notes.canvas.md', mimeType: 'text/markdown' }],
            },
          ],
        },
      }),
    };
    const page = await loadCanvases(client);
    expect(page.items).toHaveLength(1);
    expect(page.items[0]).toMatchObject({ id: 'w1:f1', label: 'notes.canvas.md' });
  });

  it('throws the region error message on a failed reply', async () => {
    const client = {
      send: async () => ({ ok: false, responseCode: 403, message: 'forbidden' }),
    };
    await expect(loadCanvases(client)).rejects.toThrow('forbidden');
  });
});
