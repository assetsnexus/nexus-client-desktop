/**
 * Canvas listing for the storage hub's Canvases section.
 *
 * A canvas is either a markdown document (`.md` / `.canvas.md`) or a mini-app
 * folder (a `storage_folder` entity carrying a `manifest.json`). Both live as
 * `CollectionItemRef` entries on a workspace, so the section reads one
 * `anx.workspace.list.all` page and shapes the canvas rows from the workspace
 * items — no per-canvas reads.
 *
 * Kept pure so the parsing and the "what counts as a canvas" decision are
 * unit-testable without a DOM or a region.
 */

import type { CollectionCommandClient, CollectionPage } from './portal-collections.js';
import { readReply } from './portal-collections.js';

export type CanvasKind = 'markdown' | 'miniapp' | 'plan';

/** A canvas row as the storage hub renders it. */
export type CanvasListRow = {
  /** Stable row id: `<workspaceId>:<folderId|fileId>`. */
  id: string;
  workspaceId: string;
  workspaceName: string;
  /** Markdown file id (markdown/plan canvases). */
  fileId?: string;
  /** Mini-app folder id (folder-shaped canvases). */
  folderId?: string;
  label: string;
  kind: CanvasKind;
  mimeType?: string;
  updatedAt?: string;
};

const MARKDOWN_FILE = /\.md$/i;
const PLAN_FILE = /\.plan\.md$/i;

function str(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

function record(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : null;
}

/**
 * Parse one `anx.workspace.list.all` reply into canvas rows.
 *
 * A workspace item is a canvas when it points at a markdown file or a
 * `storage_folder` entity. A folder-shaped canvas is a mini-app even when its
 * label ends in `.md` (the folder name is the canvas name).
 */
export function parseCanvasList(data: unknown): CollectionPage<CanvasListRow> {
  const workspaces = Array.isArray(data)
    ? data
    : Array.isArray(record(data)?.items)
      ? (record(data)!.items as unknown[])
      : [];
  const rows: CanvasListRow[] = [];
  for (const raw of workspaces) {
    const ws = record(raw);
    if (!ws) continue;
    const workspaceId = str(ws.id) ?? str(ws._id);
    const workspaceName = str(ws.name) ?? str(ws.title) ?? '';
    if (!workspaceId) continue;
    const items = Array.isArray(ws.items) ? ws.items : [];
    for (const rawItem of items) {
      const item = record(rawItem);
      if (!item) continue;
      const fileId = str(item.fileId);
      const entityType = str(item.entityType);
      const folderId =
        entityType === 'storage_folder' ? str(item.entityId) ?? str(item.folderId) : undefined;
      if (!fileId && !folderId) continue;
      const label = str(item.label) ?? str(item.title) ?? str(item.fileName);
      if (!label) continue;
      const mimeType = str(item.mimeType);
      const plan = !folderId && PLAN_FILE.test(label);
      const markdown = !folderId && (MARKDOWN_FILE.test(label) || mimeType === 'text/markdown');
      if (!folderId && !markdown) continue;
      const kind: CanvasKind = folderId ? 'miniapp' : plan ? 'plan' : 'markdown';
      rows.push({
        id: `${workspaceId}:${folderId ?? fileId}`,
        workspaceId,
        workspaceName,
        ...(fileId ? { fileId } : {}),
        ...(folderId ? { folderId } : {}),
        label,
        kind,
        ...(mimeType ? { mimeType } : {}),
        ...(str(item.updatedAt) ? { updatedAt: str(item.updatedAt) } : {}),
      });
    }
  }
  return { items: rows, total: rows.length };
}

/** Request payload for `anx.workspace.list.all`. */
export function canvasListPayload(limit = 20): Record<string, unknown> {
  return {
    limit: Math.max(1, Math.min(Math.trunc(limit) || 20, 100)),
    offset: 0,
    visibility: 'all',
  };
}

/**
 * Fetch canvases from the caller's workspaces. A region error surfaces as a
 * rejected promise with the region's message, so the section can show the reason
 * instead of an empty list that looks like "you have no canvases".
 */
export async function loadCanvases(
  client: CollectionCommandClient,
  limit?: number,
): Promise<CollectionPage<CanvasListRow>> {
  const reply = readReply(await client.send('anx.workspace.list.all', canvasListPayload(limit)));
  if (!reply.ok) throw new Error(reply.message || 'Could not load canvases.');
  return parseCanvasList(reply.data);
}

/** Human label for a canvas kind. */
export function canvasKindLabel(kind: CanvasKind): string {
  if (kind === 'miniapp') return 'Mini-app';
  if (kind === 'plan') return 'Plan';
  return 'Markdown';
}
