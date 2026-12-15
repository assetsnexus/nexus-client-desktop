/**
 * Desktop `createRegionCommandClient` wrapper that adds optional command-payload
 * encryption.
 *
 * Off by default: the preference is read from localStorage (the same key the
 * portal uses, `anx_command_crypto_mode:<userId>`). When enabled, a per-user
 * P-256 device key is published and payloads are sealed to the region key.
 */
import { createRegionCommandClient } from '@nexus/chat-react';
import type { RegionCommandClientOptions } from '@nexus/chat-react';
import { createDesktopCommandCryptoAdapter } from './command-crypto-adapter.js';

// Publish the device key once per user per process (the adapter is rebuilt per
// client, but the key is stable).
const publishedUsers = new Set<string>();

function isEnabled(userId: string | null | undefined): boolean {
  try {
    const key = userId ? `anx_command_crypto_mode:${userId}` : 'anx_command_crypto_mode';
    return localStorage.getItem(key) === 'sealed';
  } catch {
    return false;
  }
}

export function createDesktopRegionCommandClient(
  opts: RegionCommandClientOptions,
): ReturnType<typeof createRegionCommandClient> {
  const userId = opts.identity?.userId ?? null;
  if (!isEnabled(userId)) {
    return createRegionCommandClient(opts);
  }

  // A plaintext client for key-directory lookups (never recurses through crypto).
  const plain = createRegionCommandClient({ ...opts, crypto: undefined });
  const sendPlain = async (command: string, payload?: Record<string, unknown>) => {
    const result = await plain.send(command, payload);
    return (result as { data?: unknown })?.data ?? result;
  };
  const crypto = createDesktopCommandCryptoAdapter({ sendPlain, userId });
  const publishKey = userId || 'anon';
  if (!publishedUsers.has(publishKey)) {
    publishedUsers.add(publishKey);
    crypto.publish().catch(() => publishedUsers.delete(publishKey));
  }

  return createRegionCommandClient({ ...opts, crypto });
}
