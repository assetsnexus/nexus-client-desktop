/**
 * Connection configuration for the Nexus desktop client.
 *
 * The desktop is a *client*: region node + inference are cloud-hosted per
 * region stack. All three connection points are user-overridable in settings
 * and fall back to the sandbox defaults below.
 *
 * Final Nexus architecture introduces anx-gateways as registries of region
 * nodes. Until then the gateway defaults to the region node URL, so an unset
 * gateway transparently resolves to the region.
 */

/** Canonical client app identity sent as `X-Anx-App`. */
export const DESKTOP_APP_ID = 'nexus-desktop';

/**
 * Electron / Windows shell identity (`app.setAppUserModelId`).
 *
 * Must match `appId` in `apps/desktop/electron-builder.yml` so NSIS Start Menu
 * / desktop shortcuts (stamped with that id) and the running process share one
 * AppUserModelID — otherwise Windows ignores the window icon and shows the
 * generic taskbar entry. Distinct from `DESKTOP_APP_ID` (HTTP `X-Anx-App`).
 */
export const DESKTOP_ELECTRON_APP_ID = 'org.assetsnexus.nexus-desktop';

/** Device type registered with `anx.device.register`. */
export const DESKTOP_DEVICE_TYPE = 'desktop';

/**
 * Sandbox region default. The real host is build/run-time configuration:
 * `NEXUS_REGION_URL` in the gitignored `.env` (or the shell) overrides it, so
 * a self-hosted or local region can be used without rebuilding. Shipping
 * builds without a `.env` fall back to the public sandbox region.
 */
export const DEFAULT_REGION_URL = 'https://1.west.eu.region.sandbox.assetsnexus.org';

/** Sandbox portal default (fallback; the region may advertise its own). */
export const DEFAULT_PORTAL_URL = 'https://portal.sandbox.assetsnexus.org';

export type DesktopConnectionConfig = {
  /**
   * Gateway registry URL. Defaults to the resolved region URL when unset
   * (gateways are not deployed yet).
   */
  gatewayUrl?: string | null;
  /** Region node base URL. */
  regionUrl: string;
  /**
   * Primary region-node URL (the default preset). Both this and
   * {@link regionFallbackUrl} point at the *same* region node — they are just
   * alternative addresses. Defaults to {@link regionUrl} when unset.
   */
  regionPrimaryUrl?: string | null;
  /**
   * Fallback region-node URL (the alternative preset). Defaults to
   * {@link regionPrimaryUrl} when unset.
   */
  regionFallbackUrl?: string | null;
  /** Optional portal URL for redirects; falls back to {@link DEFAULT_PORTAL_URL}. */
  portalUrl?: string | null;
  /** Custom CA bundle contents (PEM) for local/self-signed region nodes. */
  customCaPem?: string | null;
  /** App identity header value. */
  appId?: string;
  /** Device type reported at registration. */
  deviceType?: string;
};

export type ResolvedConnectionConfig = {
  gatewayUrl: string;
  regionUrl: string;
  regionPrimaryUrl: string;
  regionFallbackUrl: string;
  portalUrl: string;
  customCaPem: string | null;
  appId: string;
  deviceType: string;
};

/** Normalize a base URL: require http(s) and strip trailing slashes. */
export function normalizeBaseUrl(raw: string): string {
  const trimmed = typeof raw === 'string' ? raw.trim() : '';
  if (!trimmed) throw new Error('base url is empty');
  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    throw new Error(`invalid base url: ${trimmed}`);
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error(`unsupported protocol: ${url.protocol}`);
  }
  const path = url.pathname.replace(/\/+$/, '');
  return `${url.origin}${path}${url.search}`;
}

/** True for loopback hosts, where plain `http:` is acceptable for local dev. */
export function isLocalHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  return host === 'localhost' || host === '127.0.0.1' || host === '::1';
}

/**
 * Resolve raw (possibly partial) config into a complete, validated config.
 * Gateway defaults to the region; portal falls back to the sandbox default.
 */
export function resolveConnectionConfig(
  input: Partial<DesktopConnectionConfig> = {},
): ResolvedConnectionConfig {
  const regionUrl = normalizeBaseUrl(input.regionUrl?.trim() || DEFAULT_REGION_URL);
  const regionPrimaryUrl = normalizeBaseUrl(
    input.regionPrimaryUrl?.trim() || regionUrl,
  );
  const regionFallbackUrl = normalizeBaseUrl(
    input.regionFallbackUrl?.trim() || regionPrimaryUrl,
  );
  const gatewayUrl = normalizeBaseUrl(input.gatewayUrl?.trim() || regionUrl);
  const portalUrl = normalizeBaseUrl(input.portalUrl?.trim() || DEFAULT_PORTAL_URL);
  return {
    gatewayUrl,
    regionUrl,
    regionPrimaryUrl,
    regionFallbackUrl,
    portalUrl,
    customCaPem: input.customCaPem?.trim() ? input.customCaPem : null,
    appId: input.appId?.trim() || DESKTOP_APP_ID,
    deviceType: input.deviceType?.trim() || DESKTOP_DEVICE_TYPE,
  };
}
