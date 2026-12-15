/**
 * localStorage-backed store for the client_v1 room crypto in the desktop
 * renderer. The device private key and per-room keys stay on this machine.
 */

const DEVICE_KEY = 'anx.roomCrypto.deviceKey';
const ROOM_KEY_PREFIX = 'anx.roomCrypto.roomKey.';

function readJson(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    if (value == null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Quota / privacy mode: the in-memory cache still works for this session.
  }
}

export function createDesktopRoomCryptoStore() {
  return {
    async loadDeviceKey() {
      return readJson(DEVICE_KEY) as {
        deviceId: string;
        algorithm: 'p256';
        publicKey: string;
        privateKeyJwk: JsonWebKey;
      } | null;
    },
    async saveDeviceKey(key: {
      deviceId: string;
      algorithm: 'p256';
      publicKey: string;
      privateKeyJwk: JsonWebKey;
    }) {
      writeJson(DEVICE_KEY, key);
    },
    async loadRoomKey(roomId: string) {
      const row = readJson(ROOM_KEY_PREFIX + roomId) as { key?: string } | null;
      return row && typeof row.key === 'string' ? row.key : null;
    },
    async saveRoomKey(roomId: string, key: string | null) {
      writeJson(ROOM_KEY_PREFIX + roomId, key ? { key } : null);
    },
  };
}
