/**
 * localStorage-backed store for the client_v1 room crypto in the desktop
 * renderer. Delegates to the shared SDK store so the portal and the desktop app
 * use the same key layout.
 */
import { createWebRoomCryptoStore } from '@nexus/chat-core';

export function createDesktopRoomCryptoStore() {
  return createWebRoomCryptoStore('anx.roomCrypto');
}
