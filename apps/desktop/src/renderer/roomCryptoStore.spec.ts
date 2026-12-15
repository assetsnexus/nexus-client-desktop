import { beforeEach, describe, expect, it } from 'vitest';
import { createDesktopRoomCryptoStore } from './roomCryptoStore';

function installLocalStorage() {
  const store = new Map<string, string>();
  (globalThis as { window?: unknown }).window = {
    localStorage: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value);
      },
      removeItem: (key: string) => {
        store.delete(key);
      },
    },
  };
}

describe('createDesktopRoomCryptoStore', () => {
  beforeEach(() => {
    installLocalStorage();
  });

  it('round-trips the device key and room keys', async () => {
    const store = createDesktopRoomCryptoStore();
    const device = {
      deviceId: 'd1',
      algorithm: 'p256' as const,
      publicKey: 'pk',
      privateKeyJwk: { kty: 'EC' },
    };
    await store.saveDeviceKey(device);
    expect(await store.loadDeviceKey()).toEqual(device);
    await store.saveRoomKey('r1', 'key');
    expect(await store.loadRoomKey('r1')).toBe('key');
    await store.saveRoomKey('r1', null);
    expect(await store.loadRoomKey('r1')).toBeNull();
  });

  it('returns null when nothing is stored', async () => {
    const store = createDesktopRoomCryptoStore();
    expect(await store.loadDeviceKey()).toBeNull();
    expect(await store.loadRoomKey('missing')).toBeNull();
  });
});
