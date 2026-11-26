/**
 * A `fetch`-like function that routes region `/command` POSTs through the main
 * process IPC bridge.
 *
 * The shared `createRegionCommandClient` posts to `{region}/command` from the
 * renderer. In Electron that direct browser fetch is blocked by the region's
 * CORS policy (the public sandbox region only allows its own known origins) and
 * bypasses the main process's custom-CA trust. Intercepting command posts and
 * sending them over `nexus:command:send` keeps the session token in the main
 * process and reuses the same session-loss handling as every other command.
 *
 * Non-command requests fall through to the real `fetch`.
 */

import { bridge } from './bridge.js';

type CommandEnvelope = {
  command?: string;
  payload?: Record<string, unknown>;
};

export function createIpcFetch(): typeof fetch {
  return (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url =
      typeof input === 'string'
        ? input
        : input instanceof URL
          ? input.toString()
          : input.url;
    const method = (init?.method ?? 'GET').toUpperCase();
    if (method === 'POST' && url.endsWith('/command') && typeof init?.body === 'string') {
      let envelope: CommandEnvelope = {};
      try {
        envelope = JSON.parse(init.body) as CommandEnvelope;
      } catch {
        // Not a command envelope — fall through to the real fetch.
      }
      if (envelope.command) {
        const result = await bridge.sendCommand(envelope.command, envelope.payload);
        return new Response(JSON.stringify(result), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        });
      }
    }
    return fetch(input, init);
  }) as typeof fetch;
}
