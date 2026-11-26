/**
 * Region-node presets shared by the desktop settings UI.
 *
 * The desktop's connection config already accepts any region URL. These presets
 * mirror the mobile app's login-screen picker so both clients offer the same
 * "primary / fallback / auto" choices. The runtime seed only chooses the initial
 * region URL; region-advertised alternative routes and future gateway registries
 * still take precedence for failover.
 *
 * The URLs are build/run-time configuration (`NEXUS_REGION_URL` /
 * `NEXUS_REGION_FALLBACK_URL` in the gitignored `.env`), never hardcoded here.
 * Both point at the *same* region node — they are just alternative addresses.
 */

export type RegionNodePresets = {
  /** Primary region-node URL (the default preset). */
  primaryUrl: string;
  /** Fallback region-node URL (the alternative preset). */
  fallbackUrl: string;
};

export type RegionNodePreset = 'auto' | 'primary' | 'fallback' | 'custom';

export function normalizeRegionNodeUrl(url: string): string {
  return url.trim().replace(/\/+$/, '');
}

/**
 * Probe a region node's `/health` endpoint. The renderer's Electron certificate
 * verify proc trusts the custom CA, so a local/self-signed node is reachable
 * here too.
 */
export async function probeRegionNode(
  url: string,
  timeoutMs = 2500,
): Promise<boolean> {
  const normalized = normalizeRegionNodeUrl(url);
  if (!normalized) return false;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${normalized}/health`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/** Prefer the primary URL; fall back to the alternative when it is unreachable. */
export async function resolveAutoRegionNode(
  presets: RegionNodePresets,
): Promise<string> {
  if (await probeRegionNode(presets.primaryUrl)) {
    return presets.primaryUrl;
  }
  if (presets.fallbackUrl && (await probeRegionNode(presets.fallbackUrl))) {
    return presets.fallbackUrl;
  }
  return presets.primaryUrl;
}
