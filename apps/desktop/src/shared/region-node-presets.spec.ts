import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  normalizeRegionNodeUrl,
  probeRegionNode,
  resolveAutoRegionNode,
  type RegionNodePresets,
} from './region-node-presets.js';

const presets: RegionNodePresets = {
  primaryUrl: 'https://primary.example:3005',
  fallbackUrl: 'https://fallback.example:3005',
};

describe('region-node-presets', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('normalizes a URL by trimming and dropping trailing slashes', () => {
    expect(normalizeRegionNodeUrl('  https://region.example:3005/  ')).toBe(
      'https://region.example:3005',
    );
    expect(normalizeRegionNodeUrl('https://region.example:3005///')).toBe(
      'https://region.example:3005',
    );
  });

  it('probes the /health endpoint and reports reachability', async () => {
    const ok = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', ok);
    await expect(probeRegionNode('https://region.example:3005/')).resolves.toBe(
      true,
    );
    expect(ok).toHaveBeenCalledWith(
      'https://region.example:3005/health',
      expect.objectContaining({ method: 'GET' }),
    );
  });

  it('reports unreachable when the probe throws', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new Error('network down')),
    );
    await expect(probeRegionNode('https://region.example:3005')).resolves.toBe(
      false,
    );
  });

  it('prefers the primary URL when it is reachable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true }));
    await expect(resolveAutoRegionNode(presets)).resolves.toBe(
      presets.primaryUrl,
    );
  });

  it('falls back to the alternative URL when the primary is unreachable', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: false })
      .mockResolvedValueOnce({ ok: true });
    vi.stubGlobal('fetch', fetchMock);
    await expect(resolveAutoRegionNode(presets)).resolves.toBe(
      presets.fallbackUrl,
    );
  });

  it('falls back to the primary URL when neither node is reachable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));
    await expect(resolveAutoRegionNode(presets)).resolves.toBe(
      presets.primaryUrl,
    );
  });

  it('skips the fallback probe when no fallback URL is configured', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: false });
    vi.stubGlobal('fetch', fetchMock);
    await expect(
      resolveAutoRegionNode({ primaryUrl: presets.primaryUrl, fallbackUrl: '' }),
    ).resolves.toBe(presets.primaryUrl);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
