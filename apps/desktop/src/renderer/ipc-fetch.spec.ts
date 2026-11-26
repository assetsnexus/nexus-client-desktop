import { describe, expect, it, vi } from 'vitest';

const sendCommand = vi.fn();

vi.mock('./bridge.js', () => ({
  bridge: { sendCommand: (...args: unknown[]) => sendCommand(...args) },
}));

import { createIpcFetch } from './ipc-fetch.js';

describe('createIpcFetch', () => {
  it('routes a POST /command through the IPC bridge', async () => {
    sendCommand.mockResolvedValueOnce({ ok: true, responseCode: 200, responseObject: { hello: 'world' } });
    const fetchFn = createIpcFetch();
    const res = await fetchFn('https://region.example/command', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ command: 'anx.test.ping', payload: { a: 1 } }),
    });
    expect(sendCommand).toHaveBeenCalledWith('anx.test.ping', { a: 1 });
    expect(res.ok).toBe(true);
    expect(await res.json()).toEqual({ ok: true, responseCode: 200, responseObject: { hello: 'world' } });
  });

  it('falls through to the real fetch for non-command requests', async () => {
    const realFetch = vi.fn(async () => new Response('ok', { status: 200 }));
    vi.stubGlobal('fetch', realFetch);
    const fetchFn = createIpcFetch();
    const res = await fetchFn('https://region.example/health', { method: 'GET' });
    expect(realFetch).toHaveBeenCalled();
    expect(res.status).toBe(200);
    vi.unstubAllGlobals();
  });

  it('falls through when the body is not a command envelope', async () => {
    const realFetch = vi.fn(async () => new Response('ok', { status: 200 }));
    vi.stubGlobal('fetch', realFetch);
    const fetchFn = createIpcFetch();
    await fetchFn('https://region.example/command', { method: 'POST', body: 'not-json' });
    expect(realFetch).toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});
