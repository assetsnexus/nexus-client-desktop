// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';

// The renderer bridge is `window.nexus`; install a fake before importing the
// adapter so its module-level `bridge` reference points at it.
const fetchAsset = vi.fn();
(globalThis as unknown as { window: { nexus: unknown } }).window.nexus = { fetchAsset };

const { createAssetFetch } = await import('./asset-fetch.js');

afterEach(() => {
  fetchAsset.mockReset();
  vi.unstubAllGlobals();
});

describe('createAssetFetch', () => {
  it('routes an http(s) GET through the main-process bridge', async () => {
    fetchAsset.mockResolvedValue({
      ok: true,
      status: 200,
      contentType: 'image/jpeg',
      base64: btoa('hello'),
    });
    const res = await createAssetFetch()('https://region.test/public-files/a.jpg');
    expect(fetchAsset).toHaveBeenCalledWith('https://region.test/public-files/a.jpg');
    expect(res.ok).toBe(true);
    expect(res.headers.get('content-type')).toBe('image/jpeg');
    expect(await res.text()).toBe('hello');
  });

  it('returns a failed Response when main reports a failure', async () => {
    fetchAsset.mockResolvedValue({ ok: false, status: 404, error: 'not found' });
    const res = await createAssetFetch()('https://region.test/missing.jpg');
    expect(res.ok).toBe(false);
    expect(res.status).toBe(404);
  });

  it('falls through to the real fetch for non-http URLs', async () => {
    const real = vi.fn(async () => new Response('local'));
    vi.stubGlobal('fetch', real);
    const res = await createAssetFetch()('/local/asset.json');
    expect(fetchAsset).not.toHaveBeenCalled();
    expect(real).toHaveBeenCalled();
    expect(await res.text()).toBe('local');
  });
});
