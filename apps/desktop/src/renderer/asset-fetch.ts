/**
 * Host fetch for the character kit's avatar/VRM/picture cache.
 *
 * The renderer cannot fetch a cross-origin region URL directly — the region's
 * CORS policy blocks it (`No 'Access-Control-Allow-Origin' header`). The main
 * process can, with the same custom-CA trust every region call uses, so this
 * adapter turns `bridge.fetchAsset(url)` into a normal `Response` the shared
 * asset cache can consume.
 *
 * Non-GET / non-http(s) requests fall through to the real `fetch`, and an older
 * preload without `fetchAsset` degrades to the real `fetch` rather than throwing.
 */

import { bridge } from './bridge.js';

type AssetFetchBridge = {
  fetchAsset?: (url: string) => Promise<
    | { ok: true; status: number; contentType: string; base64: string }
    | { ok: false; status: number; error: string }
  >;
};

export function createAssetFetch(): typeof fetch {
  return (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url =
      typeof input === 'string'
        ? input
        : input instanceof URL
          ? input.toString()
          : input.url;
    const method = (init?.method ?? 'GET').toUpperCase();
    const fetchAsset = (bridge as unknown as AssetFetchBridge).fetchAsset;
    if (method !== 'GET' || !/^https?:\/\//i.test(url) || typeof fetchAsset !== 'function') {
      return fetch(input, init);
    }
    const result = await fetchAsset(url);
    if (!result.ok) {
      return new Response(null, {
        status: result.status || 502,
        statusText: result.error || 'Asset fetch failed',
      });
    }
    const binary = atob(result.base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return new Response(bytes, {
      status: result.status,
      headers: {
        'content-type': result.contentType,
        'content-length': String(bytes.byteLength),
      },
    });
  }) as typeof fetch;
}
