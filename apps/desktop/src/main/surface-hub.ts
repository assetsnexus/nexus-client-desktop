/**
 * Surface hub (main process).
 *
 * Routes a chat page tool for a live client surface to the window that owns it
 * (the canvas window) and awaits the reply. Kept dependency-free so the routing
 * and timeout behaviour are unit-tested without Electron.
 */
import type {
  SurfaceDescriptor,
  SurfaceRequest,
  SurfaceRequestEnvelope,
  SurfaceResult,
} from '../shared/surface.js';

type SurfaceSender = (message: SurfaceRequestEnvelope) => void;

type Entry = {
  descriptor: SurfaceDescriptor;
  send: SurfaceSender;
};

type Pending = {
  resolve: (result: SurfaceResult) => void;
  timer: ReturnType<typeof setTimeout>;
};

export type SurfaceHub = {
  register(descriptor: SurfaceDescriptor, send: SurfaceSender): void;
  unregister(key: string): void;
  unregisterBy(send: SurfaceSender): void;
  list(): SurfaceDescriptor[];
  invoke(key: string, request: SurfaceRequest): Promise<SurfaceResult>;
  complete(requestId: string, result: SurfaceResult): void;
  dispose(): void;
};

export function createSurfaceHub(options: { timeoutMs?: number } = {}): SurfaceHub {
  const timeoutMs = Number.isFinite(options.timeoutMs) ? Number(options.timeoutMs) : 30_000;
  const entries = new Map<string, Entry>();
  const pending = new Map<string, Pending>();
  let seq = 0;

  function register(descriptor: SurfaceDescriptor, send: SurfaceSender): void {
    entries.set(descriptor.key, { descriptor, send });
  }

  function unregister(key: string): void {
    entries.delete(key);
  }

  function unregisterBy(send: SurfaceSender): void {
    for (const [key, entry] of entries) {
      if (entry.send === send) entries.delete(key);
    }
  }

  function list(): SurfaceDescriptor[] {
    return [...entries.values()].map((entry) => entry.descriptor);
  }

  async function invoke(key: string, request: SurfaceRequest): Promise<SurfaceResult> {
    const entry = entries.get(key);
    if (!entry) return { ok: false, error: `No live surface is open for ${key}` };
    const requestId = `surface-${++seq}`;
    return new Promise<SurfaceResult>((resolve) => {
      const timer = setTimeout(() => {
        pending.delete(requestId);
        resolve({ ok: false, error: 'The canvas did not answer in time' });
      }, timeoutMs);
      pending.set(requestId, { resolve, timer });
      try {
        entry.send({ requestId, ...request });
      } catch (err) {
        clearTimeout(timer);
        pending.delete(requestId);
        resolve({ ok: false, error: err instanceof Error ? err.message : String(err) });
      }
    });
  }

  function complete(requestId: string, result: SurfaceResult): void {
    const hit = pending.get(requestId);
    if (!hit) return;
    clearTimeout(hit.timer);
    pending.delete(requestId);
    hit.resolve(result);
  }

  function dispose(): void {
    for (const hit of pending.values()) clearTimeout(hit.timer);
    pending.clear();
    entries.clear();
  }

  return { register, unregister, unregisterBy, list, invoke, complete, dispose };
}
