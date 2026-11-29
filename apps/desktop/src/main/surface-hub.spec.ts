import { describe, expect, it, vi } from 'vitest';
import { createSurfaceHub } from './surface-hub.js';
import type { SurfaceDescriptor, SurfaceRequestEnvelope } from '../shared/surface.js';

const descriptor: SurfaceDescriptor = {
  key: 'canvas:file:f1',
  kind: 'canvas',
  label: 'Ops',
  tools: [{ name: 'anx.storage.file.apply-edits' }],
  context: { fileId: 'f1' },
};

describe('createSurfaceHub', () => {
  it('registers, lists and unregisters surfaces', () => {
    const hub = createSurfaceHub();
    hub.register(descriptor, () => undefined);
    expect(hub.list()).toEqual([descriptor]);
    hub.unregister('canvas:file:f1');
    expect(hub.list()).toEqual([]);
  });

  it('routes an invoke to the owning window and resolves its reply', async () => {
    const hub = createSurfaceHub();
    let seen: SurfaceRequestEnvelope | null = null;
    hub.register(descriptor, (message) => {
      seen = message;
      queueMicrotask(() => hub.complete(message.requestId, { ok: true, data: { live: true } }));
    });
    const result = await hub.invoke('canvas:file:f1', {
      op: 'apply',
      name: 'anx.storage.file.apply-edits',
      args: { edits: [] },
    });
    expect(result).toEqual({ ok: true, data: { live: true } });
    expect(seen).toMatchObject({ op: 'apply', name: 'anx.storage.file.apply-edits' });
  });

  it('returns an error for an unknown surface', async () => {
    const hub = createSurfaceHub();
    await expect(hub.invoke('missing', { op: 'save' })).resolves.toMatchObject({ ok: false });
  });

  it('times out when the window does not answer', async () => {
    vi.useFakeTimers();
    const hub = createSurfaceHub({ timeoutMs: 50 });
    hub.register(descriptor, () => undefined);
    const pending = hub.invoke('canvas:file:f1', { op: 'save' });
    await vi.advanceTimersByTimeAsync(60);
    await expect(pending).resolves.toMatchObject({ ok: false, error: expect.stringMatching(/did not answer/) });
    vi.useRealTimers();
  });

  it('drops every surface owned by a sender (window destroyed)', () => {
    const hub = createSurfaceHub();
    const send = () => undefined;
    hub.register(descriptor, send);
    hub.register({ ...descriptor, key: 'canvas:file:f2' }, () => undefined);
    hub.unregisterBy(send);
    expect(hub.list().map((row) => row.key)).toEqual(['canvas:file:f2']);
  });
});
