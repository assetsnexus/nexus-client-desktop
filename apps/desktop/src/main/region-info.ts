/**
 * Read the connected region's short display name.
 *
 * The header used to print the full host (`1.west.eu.region.sandbox.assetsnexus.org`).
 * The region already exposes a human name/slug through the public
 * `anx.region.node.info` command, so the header can show "Europe West" (or
 * `eu-west`) with the full URL on the tooltip instead.
 *
 * Best-effort and signed-out-safe: any failure resolves to `null` so the header
 * falls back to the host and never blocks the shell.
 */

import { sendCommand, type AuthClientOptions } from '@nexus/node-core';
import type { RegionNodeInfo } from '../shared/ipc.js';

export type { RegionNodeInfo };

function str(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

export async function readRegionNodeInfo(
  options: AuthClientOptions,
): Promise<RegionNodeInfo | null> {
  try {
    const res = await sendCommand(options, 'anx.region.node.info', {});
    if (res.responseCode !== 200) return null;
    const body =
      res.responseObject && typeof res.responseObject === 'object'
        ? (res.responseObject as Record<string, unknown>)
        : null;
    if (!body) return null;
    const regions = Array.isArray(body.managedRegions) ? body.managedRegions : [];
    const first =
      regions[0] && typeof regions[0] === 'object'
        ? (regions[0] as Record<string, unknown>)
        : null;
    return {
      instanceId: str(body.instanceId),
      regionName: first ? str(first.name) : null,
      regionSlug: first ? str(first.slug) : null,
      publicUrl: first ? str(first.publicUrl) : null,
    };
  } catch {
    return null;
  }
}
