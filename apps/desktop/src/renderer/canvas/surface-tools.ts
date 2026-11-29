/**
 * Canvas surface tool handling (pure, Electron-free).
 *
 * The canvas window registers itself as a live surface so the main window's
 * chat page tools can read and edit the open canvas. This module maps a
 * `SurfaceRequest` to the matching `CanvasViewerApi` call and returns the
 * `SurfaceResult`, keeping the component thin and the mapping unit-testable.
 */
import type { CanvasViewerApi } from '@nexus/canvas-react';
import type { SurfaceRequestEnvelope, SurfaceResult } from '../../shared/surface.js';

/** Tool names mirrored from the backend command rail plus canvas page tools. */
export const CANVAS_SURFACE_TOOL_NAMES = [
  'anx.storage.file.apply-edits',
  'anx.storage.file.read-text',
  'canvas_errors_list',
  'canvas_manifest_get',
  'canvas_file_read',
  'canvas_file_write',
  'canvas_file_apply_edits',
  'canvas_reload',
] as const;

export type CanvasSurfaceToolName = (typeof CANVAS_SURFACE_TOOL_NAMES)[number];

function readText(api: CanvasViewerApi, args: Record<string, unknown>): SurfaceResult {
  const fileId = typeof args.fileId === 'string' ? args.fileId : undefined;
  const text = api.readText(fileId);
  return text === null ? { ok: false, error: 'File not found' } : { ok: true, data: { content: text } };
}

function applyEdit(api: CanvasViewerApi, args: Record<string, unknown>): SurfaceResult {
  const applied = api.applyLiveEdit(args);
  return applied.ok
    ? { ok: true, data: { live: true, persisted: false, slot: applied.slot, changed: applied.changed } }
    : { ok: false, error: applied.error };
}

/**
 * Resolve one surface request against the live canvas API.
 *
 * `apply` carries the tool name; `save`/`discard`/`reload` are the generic
 * surface ops. Unknown tools return an error so the agent gets a clear signal.
 */
export async function handleCanvasSurfaceRequest(
  api: CanvasViewerApi | null,
  message: SurfaceRequestEnvelope,
): Promise<SurfaceResult> {
  if (!api) return { ok: false, error: 'The canvas is still loading' };

  if (message.op === 'apply') {
    const name = message.name ?? '';
    const args = message.args ?? {};
    switch (name) {
      case 'anx.storage.file.read-text':
      case 'canvas_file_read':
        return readText(api, args);
      case 'anx.storage.file.apply-edits':
      case 'canvas_file_apply_edits':
      case 'canvas_file_write':
        return applyEdit(api, args);
      case 'canvas_errors_list': {
        const errors = api.errorsList();
        return { ok: true, data: { count: errors.length, errors } };
      }
      case 'canvas_manifest_get': {
        const doc = api.document;
        return {
          ok: true,
          data: { kind: doc.kind, manifest: doc.kind === 'mini-app' ? doc.manifest : null },
        };
      }
      case 'canvas_reload':
        await api.reload();
        return { ok: true };
      default:
        return { ok: false, error: `Unsupported live tool: ${name || message.op}` };
    }
  }

  if (message.op === 'save') {
    const saved = await api.save();
    return saved.ok ? { ok: true, data: { saved: true } } : { ok: false, error: saved.message };
  }
  if (message.op === 'discard') {
    api.discard();
    return { ok: true };
  }
  if (message.op === 'reload') {
    await api.reload();
    return { ok: true };
  }
  return { ok: false, error: `Unknown surface op: ${message.op}` };
}
