import { describe, expect, it } from 'vitest';
import { createDesktopCommandCryptoAdapter } from './command-crypto-adapter.js';

function makeStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (k: string) => (store.has(k) ? (store.get(k) as string) : null),
    setItem: (k: string, v: string) => store.set(k, String(v)),
  };
}

function b64url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

describe('createDesktopCommandCryptoAdapter', () => {
  it('publishes a device key and seals a payload', async () => {
    const recipient = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, [
      'deriveBits',
    ]);
    const recipientSpki = b64url(
      new Uint8Array(await crypto.subtle.exportKey('spki', recipient.publicKey)),
    );
    let published: Record<string, unknown> | null = null;
    const adapter = createDesktopCommandCryptoAdapter({
      userId: 'u1',
      storage: makeStorage() as never,
      sendPlain: async (command, payload) => {
        if (command === 'anx.crypto.keys.publish') {
          published = payload ?? null;
          return { ok: true };
        }
        if (command === 'anx.crypto.keys.get') {
          return { keyId: 'region-transport', publicKey: recipientSpki };
        }
        return { ok: true };
      },
    });
    await adapter.publish();
    expect(published).toMatchObject({ keyId: 'device:u1', alg: 'p256-hkdf-sha256-aes256gcm' });

    const sealed = await adapter.seal('anx.test', { a: 1 }, 'req-1');
    expect(sealed?.crypto).toMatchObject({ mode: 'sealed', keyId: 'region-transport' });
    expect(sealed?.payload).toEqual({});
  });

  it('skips key-directory commands', async () => {
    const adapter = createDesktopCommandCryptoAdapter({
      userId: 'u1',
      storage: makeStorage() as never,
      sendPlain: async () => ({ ok: true }),
    });
    expect(await adapter.seal('anx.crypto.keys.get', { keyId: 'x' }, 'r1')).toBeNull();
  });
});
