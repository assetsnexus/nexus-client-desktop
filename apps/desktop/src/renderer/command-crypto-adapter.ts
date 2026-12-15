/**
 * Desktop command-payload crypto adapter.
 *
 * Self-contained WebCrypto P-256 ECDH + HKDF-SHA256 + AES-256-GCM, matching the
 * region/sidecar `sealed` wire format. Used by `createRegionCommandClient` and
 * `createDesktopCommandClient` when the user enables command encryption.
 *
 * Off by default: callers only build it when the preference is on.
 */

const VERSION = 'anx-crypto-v1';
const IV_LEN = 12;
const TAG_LEN = 16;
const P256_SPKI_LEN = 91;
const ALG = 'p256-hkdf-sha256-aes256gcm' as const;

export type DesktopCommandCryptoAdapter = {
  enabled: boolean;
  publish(): Promise<void>;
  seal(
    command: string,
    payload: Record<string, unknown>,
    requestId: string,
  ): Promise<{ crypto: unknown; payload: Record<string, unknown> } | null>;
  unseal(response: unknown): Promise<unknown>;
};

const KEY_DIRECTORY_COMMANDS = new Set([
  'anx.crypto.keys.publish',
  'anx.crypto.keys.get',
  'anx.crypto.keys.list',
  'anx.crypto.keys.rotate',
  'anx.crypto.keys.revoke',
  'anx.crypto.keys.trust.set',
  'anx.crypto.keys.verify',
  'anx.crypto.keys.changes.list',
]);

function subtle(): SubtleCrypto {
  const s = (globalThis as { crypto?: { subtle?: SubtleCrypto } }).crypto?.subtle;
  if (!s) throw new Error('WebCrypto is not available');
  return s;
}

function randomBytes(len: number): Uint8Array<ArrayBuffer> {
  const c = (globalThis as { crypto?: Crypto }).crypto;
  if (!c?.getRandomValues) throw new Error('getRandomValues is not available');
  return c.getRandomValues(new Uint8Array(len));
}

function b64url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromB64url(value: string): Uint8Array<ArrayBuffer> {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) out[i] = binary.charCodeAt(i);
  return out;
}

function utf8(value: string): Uint8Array<ArrayBuffer> {
  return new Uint8Array(new TextEncoder().encode(value));
}

function fromUtf8(bytes: Uint8Array): string {
  return new TextDecoder().decode(bytes);
}

function concat(parts: Uint8Array[]): Uint8Array<ArrayBuffer> {
  const total = parts.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

function deriveAad(command: string, requestId: string): string {
  return `${VERSION}:${command}:${requestId}`;
}

async function deriveAesKey(shared: ArrayBuffer, info: string): Promise<CryptoKey> {
  const hkdf = await subtle().importKey('raw', shared, 'HKDF', false, ['deriveBits']);
  const bits = await subtle().deriveBits(
    { name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(0), info: utf8(info) },
    hkdf,
    256,
  );
  return subtle().importKey('raw', bits, 'AES-GCM', false, ['encrypt', 'decrypt']);
}

async function sealSealed(
  plaintext: Uint8Array<ArrayBuffer>,
  recipientPublicKeySpki: string,
  aad: string,
): Promise<string> {
  const recipient = await subtle().importKey(
    'spki',
    fromB64url(recipientPublicKeySpki),
    { name: 'ECDH', namedCurve: 'P-256' },
    true,
    [],
  );
  const ephemeral = await subtle().generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, [
    'deriveBits',
  ]);
  const shared = await subtle().deriveBits(
    { name: 'ECDH', public: recipient },
    ephemeral.privateKey,
    256,
  );
  const key = await deriveAesKey(shared, `${VERSION} sealed ${ALG} ${aad}`);
  const iv = randomBytes(IV_LEN);
  const encrypted = new Uint8Array(
    await subtle().encrypt({ name: 'AES-GCM', iv, additionalData: utf8(aad) }, key, plaintext),
  );
  const ct = encrypted.slice(0, encrypted.length - TAG_LEN);
  const tag = encrypted.slice(encrypted.length - TAG_LEN);
  const encSpki = new Uint8Array(await subtle().exportKey('spki', ephemeral.publicKey));
  return b64url(concat([encSpki, iv, tag, ct]));
}

async function openSealed(
  sealed: string,
  recipientPrivateKey: CryptoKey,
  aad: string,
): Promise<Uint8Array<ArrayBuffer>> {
  const buf = fromB64url(sealed);
  if (buf.length < P256_SPKI_LEN + IV_LEN + TAG_LEN) throw new Error('sealed envelope is truncated');
  const encSpki = buf.slice(0, P256_SPKI_LEN);
  const iv = buf.slice(P256_SPKI_LEN, P256_SPKI_LEN + IV_LEN);
  const tag = buf.slice(P256_SPKI_LEN + IV_LEN, P256_SPKI_LEN + IV_LEN + TAG_LEN);
  const ct = buf.slice(P256_SPKI_LEN + IV_LEN + TAG_LEN);
  const ephemeralPublic = await subtle().importKey(
    'spki',
    encSpki,
    { name: 'ECDH', namedCurve: 'P-256' },
    true,
    [],
  );
  const shared = await subtle().deriveBits(
    { name: 'ECDH', public: ephemeralPublic },
    recipientPrivateKey,
    256,
  );
  const key = await deriveAesKey(shared, `${VERSION} sealed ${ALG} ${aad}`);
  return new Uint8Array(
    await subtle().decrypt({ name: 'AES-GCM', iv, additionalData: utf8(aad) }, key, concat([ct, tag])),
  );
}

type StoredIdentity = { keyId: string; publicKey: string; privateKey: string };

const IDB_NAME = 'anx_cmd_crypto';
const IDB_STORE = 'keys';

function hasIndexedDb(): boolean {
  return typeof indexedDB !== 'undefined' && indexedDB !== null;
}

function idbOpen(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(IDB_STORE)) req.result.createObjectStore(IDB_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGet(key: string): Promise<unknown> {
  const db = await idbOpen();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readonly');
    const req = tx.objectStore(IDB_STORE).get(key);
    req.onsuccess = () => resolve(req.result ?? null);
    req.onerror = () => reject(req.error);
  });
}

async function idbPut(key: string, value: unknown): Promise<void> {
  const db = await idbOpen();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function createDesktopCommandCryptoAdapter(opts: {
  sendPlain: (command: string, payload?: Record<string, unknown>) => Promise<unknown>;
  userId?: string | null;
  recipientKeyId?: string;
  storage?: Pick<Storage, 'getItem' | 'setItem'>;
}): DesktopCommandCryptoAdapter {
  const recipientKeyId = opts.recipientKeyId ?? 'region-transport';
  const storage = opts.storage ?? (typeof localStorage !== 'undefined' ? localStorage : null);
  const storageKey = `anx_cmd_crypto_key:${opts.userId || 'anon'}`;
  let identityPromise: Promise<{ keyId: string; publicKey: string; privateKey: CryptoKey }> | null =
    null;
  let published = false;
  let cachedRecipient: { keyId: string; publicKey: string } | null = null;

  async function loadIdentity() {
    const storeKey = opts.userId || 'anon';
    // IndexedDB first: a non-extractable CryptoKey cannot be exported by XSS.
    if (hasIndexedDb()) {
      try {
        const row = (await idbGet(storeKey)) as {
          keyId: string;
          publicKey: string;
          privateKey: CryptoKey;
        } | null;
        if (row?.privateKey) {
          return { keyId: row.keyId, publicKey: row.publicKey, privateKey: row.privateKey };
        }
      } catch {
        /* fall through to localStorage */
      }
    }
    let stored: StoredIdentity | null = null;
    try {
      stored = storage ? JSON.parse(storage.getItem(storageKey) || 'null') : null;
    } catch {
      stored = null;
    }
    if (stored?.privateKey && stored?.publicKey) {
      const privateKey = await subtle().importKey(
        'pkcs8',
        fromB64url(stored.privateKey),
        { name: 'ECDH', namedCurve: 'P-256' },
        false,
        ['deriveBits'],
      );
      return { keyId: stored.keyId, publicKey: stored.publicKey, privateKey };
    }
    const pair = await subtle().generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, [
      'deriveBits',
    ]);
    const publicKey = b64url(new Uint8Array(await subtle().exportKey('spki', pair.publicKey)));
    const pkcs8 = b64url(new Uint8Array(await subtle().exportKey('pkcs8', pair.privateKey)));
    // Re-import non-extractable so the persisted key cannot be exported.
    const privateKey = await subtle().importKey(
      'pkcs8',
      fromB64url(pkcs8),
      { name: 'ECDH', namedCurve: 'P-256' },
      false,
      ['deriveBits'],
    );
    const keyId = `device:${opts.userId || 'anon'}`;
    if (hasIndexedDb()) {
      try {
        await idbPut(storeKey, { keyId, publicKey, privateKey });
        return { keyId, publicKey, privateKey };
      } catch {
        /* fall through to localStorage */
      }
    }
    try {
      storage?.setItem(storageKey, JSON.stringify({ keyId, publicKey, privateKey: pkcs8 }));
    } catch {
      /* storage unavailable */
    }
    return { keyId, publicKey, privateKey };
  }

  async function ensureIdentity() {
    if (!identityPromise) identityPromise = loadIdentity();
    return identityPromise;
  }

  async function resolveRecipient() {
    if (cachedRecipient) return cachedRecipient;
    const data = (await opts.sendPlain('anx.crypto.keys.get', { keyId: recipientKeyId })) as
      | { keyId?: string; publicKey?: string; revoked?: boolean }
      | null;
    if (!data?.publicKey || data.revoked) return null;
    cachedRecipient = { keyId: String(data.keyId || recipientKeyId), publicKey: String(data.publicKey) };
    return cachedRecipient;
  }

  return {
    enabled: true,
    async publish() {
      if (published) return;
      const identity = await ensureIdentity();
      await opts.sendPlain('anx.crypto.keys.publish', {
        keyId: identity.keyId,
        alg: ALG,
        publicKey: identity.publicKey,
      });
      published = true;
    },
    async seal(command, payload, requestId) {
      if (KEY_DIRECTORY_COMMANDS.has(command)) return null;
      const recipient = await resolveRecipient();
      if (!recipient) return null;
      const aad = deriveAad(command, requestId || '');
      const sealed = await sealSealed(utf8(JSON.stringify(payload ?? {})), recipient.publicKey, aad);
      return {
        crypto: { v: 1, mode: 'sealed', keyId: recipient.keyId, sealed },
        payload: {},
      };
    },
    async unseal(response) {
      const block = (response as { crypto?: { mode?: string; sealed?: string } })?.crypto;
      if (!block || block.mode !== 'sealed' || !block.sealed) {
        return (response as { responseObject?: unknown })?.responseObject;
      }
      const identity = await ensureIdentity();
      const r = response as { command?: string; requestId?: string };
      const aad = deriveAad(r.command || '', r.requestId || '');
      const plaintext = await openSealed(block.sealed, identity.privateKey, aad);
      return JSON.parse(fromUtf8(plaintext));
    },
  };
}
