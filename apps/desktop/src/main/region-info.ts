/**
 * Read the connected region's short display name.
 *
 * The header used to print the full host (`1.west.eu.region.sandbox.assetsnexus.org`).
 * The region already exposes a human name/slug through the public
 * `anx.region.node.info` command, so the header can show "Europe West" (or
 * `eu-west`) with the full URL on the tooltip instead.
 *
 * The node's own `publicUrl` / `instanceId` carry a `.sandbox` marker when it is
 * the sandbox deployment. That is a more reliable sandbox signal than
 * `anx.config.environment` alone (a node can run with `ANX_ENVIRONMENT` unset and
 * still be the sandbox host), so it is derived here.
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

/** Derive `sandbox` from a node's public URL / instance id, else null. */
export function environmentFromNodeText(...parts: Array<string | null>): 'sandbox' | null {
  // A word-boundary match so `1.1.west.eu.region.sandbox` (instanceId, which ends
  // in `.sandbox`) and `foo.sandbox.example.org` both count, while
  // `sandboxing` / `notasandbox` do not.
  return parts.some((part) => typeof part === 'string' && /\bsandbox\b/i.test(part))
    ? 'sandbox'
    : null;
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
    const instanceId = str(body.instanceId);
    const publicUrl = first ? str(first.publicUrl) : null;
    return {
      instanceId,
      regionName: first ? str(first.name) : null,
      regionSlug: first ? str(first.slug) : null,
      publicUrl,
      environment: environmentFromNodeText(instanceId, publicUrl),
    };
  } catch {
    return null;
  }
}
