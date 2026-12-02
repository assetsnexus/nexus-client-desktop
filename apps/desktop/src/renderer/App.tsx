import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { bridge, type AuthState, type DesktopConnectionConfig, type SessionHydrationState, type SettingsSectionId, type StorageHubSectionId } from './bridge.js';
import { LoginForm } from './components/LoginForm.js';
import { ChatHost } from './components/ChatHost.js';
import { ApprovalsPanel } from './components/ApprovalsPanel.js';
import { NotificationsPanel } from './components/NotificationsPanel.js';
import { HomePanel } from './components/HomePanel.js';
import { ErrorBoundary } from './components/ErrorBoundary.js';
import { SettingsPanel } from './components/SettingsPanel.js';
import { StorageHubPanel } from './components/storage-hub/StorageHubPanel.js';
import { IdentitySwitcher } from './components/IdentitySwitcher.js';
import { CalendarPanel } from './components/CalendarPanel.js';
import { MeetingRoomPanel } from './components/MeetingRoomPanel.js';
import { MeetingsPanel } from './components/MeetingsPanel.js';
import { AssetsPanel } from './components/assets/AssetsPanel.js';
import { AssetDetailPanel } from './components/assets/AssetDetailPanel.js';
import { AssetRemoteControlPanel } from './components/assets/AssetRemoteControlPanel.js';
import { AppLockGate } from './components/AppLockGate.js';
import { LogoutDialog } from './components/LogoutDialog.js';
import { CertTrustPrompt } from './components/CertTrustPrompt.js';
import { useI18n, type MessageKey } from './i18n/index.js';
import { onBridge, hasBridgeMethod, callBridge } from './bridge-compat.js';
import { WakeBottomBar } from './components/WakeBottomBar.js';
import { ShellFooter } from './components/ShellFooter.js';
import { useWakeHost } from './wake/director-host.js';
import { useRegionEnvironment } from './sandbox/use-region-environment.js';
import { useRegionInfo } from './sandbox/use-region-info.js';
import { compositeTrayBadge } from './tray-badge.js';
import { useDesktopTheme } from './theme/use-desktop-theme.js';
import { sandboxBadgeStyle } from './sandbox/badge-style.js';
import {
  SANDBOX_BADGE_DESCRIPTION,
  SANDBOX_BADGE_LABEL,
  shouldShowSandboxBadge,
} from '../shared/sandbox-environment.js';
import { lockGateVisible } from '../shared/app-lock.js';
import { resolveShellView } from '../shared/auth-view.js';
import nexusLogoOnLight from './assets/nexus-logo-on-light.png';
import nexusLogoOnDark from './assets/nexus-logo-on-dark.png';

/** Shell tabs, in display order. */
const views = ['home', 'chat', 'notifications', 'approvals', 'storage', 'calendar', 'meetings'] as const;

/** `assets` is an icon-only tab (tooltip "My Assets"), not a text tab. */
type View = (typeof views)[number] | 'assets';

const shellStyle: CSSProperties = {
  height: '100vh',
  display: 'flex',
  flexDirection: 'column',
  background: 'var(--nx-bg, #0f1419)',
  color: 'var(--nx-text, #e8eef4)',
  fontFamily: 'var(--nx-font, system-ui, -apple-system, Segoe UI, Roboto, sans-serif)',
};

const topBarStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '10px 14px',
  borderBottom: '1px solid var(--nx-border, #2a333d)',
  background: 'var(--nx-surface-alt, #12171c)',
  color: 'var(--nx-text, #e8eef4)',
  flexShrink: 0,
};

const btnStyle: CSSProperties = {
  padding: '6px 12px',
  borderRadius: 8,
  border: '1px solid var(--nx-border-strong, #3a4654)',
  background: 'var(--nx-surface-raised, #1c2430)',
  color: 'var(--nx-text, #e8eef4)',
  cursor: 'pointer',
  fontSize: 13,
};

/**
 * The Xchange Nexus wordmark in the header. Visibility is driven entirely by the
 * `nx-logo-light` / `nx-logo-dark` classes in `theme.css` (so it tracks the
 * active theme) — do NOT set `display` here or it wins over those rules.
 */
const brandWordmark: CSSProperties = {
  height: 24,
  width: 'auto',
  flexShrink: 0,
};

/**
 * Desktop shell root: routes between login, chat, and settings. Auth + settings
 * are owned by the main process; the renderer only reads/writes via the bridge.
 */
export function App() {
  const { t } = useI18n();
  useWakeHost();
  /**
   * Connected region's environment (sandbox badge). Best-effort, non-blocking;
   * null while loading/unknown, and the UI fails closed (no badge) rather than
   * guessing.
   */
  const regionEnv = useRegionEnvironment();
  // Short region name for the header (falls back to the host).
  const regionInfo = useRegionInfo();
  // Apply the persisted colour theme (`light` | `dark` | `system`).
  const theme = useDesktopTheme();

  // Tray badge: main sends the base icon + count; draw the numbered badge here
  // (tray icons cannot render text natively) and hand the PNG back.
  useEffect(() => {
    if (typeof bridge.onTrayBadgeCount !== 'function') return;
    return bridge.onTrayBadgeCount(({ count, baseIconDataUrl }) => {
      if (!baseIconDataUrl) return;
      void compositeTrayBadge(baseIconDataUrl, count)
        .then((dataUrl) => bridge.setTrayBadgeImage(dataUrl))
        .catch(() => undefined);
    });
  }, []);
  const [auth, setAuth] = useState<AuthState>({ status: 'signed_out' });
  const [connection, setConnection] = useState<DesktopConnectionConfig | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  /**
   * Section a deep-link (`onOpenSettings`) asked for. `null` means "open where
   * the user last was" — a plain gear click must not be hijacked to a section.
   */
  const [settingsSection, setSettingsSection] = useState<SettingsSectionId | null>(null);
  /**
   * Section a deep-link (`onOpenStorage`) asked for, and whether the Storage hub
   * is open as an overlay. Storage is also a top-bar tab; a plain tab click opens
   * the hub without a section, while a deep-link jumps to one.
   */
  const [storageSection, setStorageSection] = useState<StorageHubSectionId | null>(null);
  const [view, setView] = useState<View>('chat');
  /** Asset opened in the remote-control screen (null = the assets list). */
  const [assetControl, setAssetControl] = useState<{ id: string; name: string } | null>(null);
  /** Asset opened in the details page (null = the assets list). */
  const [assetDetail, setAssetDetail] = useState<{ id: string; name: string } | null>(null);
  /**
   * A "chat with app agent" hand-off from the Home tab. The token forces
   * ChatHost to act even when the same agent is picked twice.
   */
  const [homeAgentRequest, setHomeAgentRequest] = useState<{
    id: string;
    token: number;
  } | null>(null);
  /** A recent-file click from the Home tab, handed to the chat's file viewer. */
  const [homeFileRequest, setHomeFileRequest] = useState<{
    file: {
      id: string;
      name: string;
      mimeType?: string | null;
      url?: string | null;
      downloadUrl?: string | null;
    };
    token: number;
  } | null>(null);
  const [showIdentities, setShowIdentities] = useState(false);
  const [version, setVersion] = useState('');
  const [openRoomId, setOpenRoomId] = useState<string | null>(null);
  /** Unread notification count for the tab badge (0 hides the badge). */
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  /** Unread notifications at/above the warning band; drives the badge number. */
  const [notificationAttention, setNotificationAttention] = useState(0);
  /** Re-read the region summary after a home mark-read (main owns the cache). */
  const refreshNotificationBadge = useCallback(async () => {
    if (!hasBridgeMethod(bridge, 'notifySummary')) return;
    try {
      const summary = await bridge.notifySummary();
      setUnreadNotifications(summary.unread);
      setNotificationAttention(summary.attention ?? 0);
    } catch {
      /* the badge is advisory; keep the last value */
    }
  }, []);
  /**
   * Startup hydration (Deliverable 2): what the shell should show before it
   * knows whether the stored session is still good. `null` = still deciding.
   */
  const [hydration, setHydration] = useState<SessionHydrationState | null>(null);
  /** App PIN lock (Deliverable 3): set while the UI must stay behind the PIN. */
  const [locked, setLocked] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  /** Bumped to retry hydration from the offline screen. */
  const [hydrateNonce, setHydrateNonce] = useState(0);
  /**
   * The most recent wake activation. Kept here (not in `ChatHost`) so a wake that
   * fires while another tab is open still switches to chat and routes once the
   * chat host is mounted. `token` makes each activation unique even for the same
   * phrase, so a repeated wake is not swallowed as a no-op.
   */
  const [wakeActivation, setWakeActivation] = useState<{
    phrase: string;
    agentId: string | null;
    token: number;
  } | null>(null);

  useEffect(() => {
    void bridge.getVersion().then(setVersion);
    void bridge.getConnectionConfig().then(setConnection);
    // Device removed in the portal -> region rejects every command -> the main
    // process tears down storage/sync/mounts and tells us to return to sign-in.
    const off = bridge.onSessionLost(() => {
      setShowSettings(false);
      setShowIdentities(false);
      setOpenRoomId(null);
      setView('chat');
      setLocked(false);
      void bridge.getAuthState().then(setAuth);
    });
    // A notification click focuses the window in main; here we surface the tab the
    // user was told about. An inbox row (tagged with `notificationId`) opens the
    // Notifications tab; a chat-activity card opens the chat tab.
    const offNotify = bridge.onNotificationActivated((payload) => {
      setShowSettings(false);
      setShowIdentities(false);
      setOpenRoomId(null);
      setView(payload?.notificationId ? 'notifications' : 'chat');
    });
    // Deliverable 2: the companion's avatar gallery links here to map agents to
    // library models, so a request from any window opens the Settings surface.
    const offSettings = bridge.onOpenSettings((section) => {
      setShowIdentities(false);
      setOpenRoomId(null);
      setSettingsSection(section ?? null);
      setShowSettings(true);
    });
    // A companion (or another window) can deep-link straight to a Storage section.
    const offStorage = bridge.onOpenStorage((section) => {
      setShowSettings(false);
      setShowIdentities(false);
      setOpenRoomId(null);
      setStorageSection(section ?? null);
      setView('storage');
    });
    return () => {
      off();
      offNotify();
      offSettings();
      offStorage();
    };
  }, []);

  // Notification badge: seed the count once signed in and refresh it on every
  // push ping, so an unread arriving while the Inbox tab is closed still shows.
  // An older preload hides the badge without throwing.
  //
  // Gated on `auth.status === 'signed_in'`: before the session is hydrated the
  // region has no valid token, so an early `notifySummary()` would reject with
  // "Invalid or expired token" and the main process would classify it as a
  // session loss (tearing down a session that is about to be established).
  useEffect(() => {
    if (!hasBridgeMethod(bridge, 'notifySummary')) return;
    if (auth.status !== 'signed_in') return;
    const refresh = () => {
      // A token can still expire mid-session; the main process already tears
      // the session down on that failure. Swallow the rejection so the badge
      // does not surface an uncaught promise in the console.
      void bridge
        .notifySummary()
        .then((s) => setUnreadNotifications(s.unread))
        .catch(() => undefined);
    };
    refresh();
    const offPush = onBridge<{ notificationId: string | null }>(bridge, 'onNotifyPush', refresh);
    return () => offPush();
  }, [auth.status]);

  // Session hydration (Deliverable 2). Runs at startup and whenever the user hits
  // "Retry" on the offline screen. Main already decided; we just render the view.
  useEffect(() => {
    let cancelled = false;
    setHydration(null);
    void bridge
      .hydrateSession()
      .then((state) => {
        if (cancelled) return;
        setHydration(state);
        if (state.view === 'signed_in') {
          void bridge.getAuthState().then(setAuth);
        } else {
          setAuth({ status: 'signed_out' });
        }
      })
      .catch(() => {
        if (cancelled) return;
        // A hydration crash must not dead-end: fall back to the sign-in screen.
        setHydration({
          view: 'signed_out',
          reason: 'no_session',
          message: null,
          canRetry: false,
          hasSession: false,
          token: null,
          identity: null,
        });
        setAuth({ status: 'signed_out' });
      });
    return () => {
      cancelled = true;
    };
  }, [hydrateNonce]);

  // Which surface the shell shows. Hydration is a one-shot startup snapshot, so
  // a sign-in that completes afterwards (password + 2FA, QR link, code) must win
  // over it — otherwise the OTP step succeeds but the shell bounces back to the
  // login form. See `resolveShellView` for the precedence rules.
  const shellView = resolveShellView({ auth, hydration });
  const hydrationSignedIn = shellView === 'signed_in';

  // App PIN lock (Deliverable 3): poll the pure policy ~every 15s while the app
  // is visible, and report any user input so the idle timer resets. The lock is a
  // UI gate only; it never blocks a command or a 2FA flow in main.
  useEffect(() => {
    if (!hydrationSignedIn) return;
    let cancelled = false;
    const tick = async () => {
      try {
        const next = await bridge.appLockEvaluate();
        if (!cancelled) setLocked(next);
      } catch {
        /* non-fatal */
      }
    };
    void tick();
    const interval = window.setInterval(() => void tick(), 15_000);
    const note = () => void bridge.appLockNoteActivity().catch(() => undefined);
    const events = ['pointerdown', 'keydown', 'wheel', 'focus'] as const;
    for (const event of events) window.addEventListener(event, note, { passive: true });
    return () => {
      cancelled = true;
      window.clearInterval(interval);
      for (const event of events) window.removeEventListener(event, note);
    };
  }, [hydrationSignedIn]);

  const onLogout = useCallback(() => {
    setShowIdentities(false);
    setShowSettings(false);
    setShowLogout(true);
  }, []);

  const finishLogout = useCallback(() => {
    setShowLogout(false);
    setLocked(false);
    // Drop the signed-in auth state *before* the re-hydrate: a stale
    // `status: 'signed_in'` would otherwise win over the fresh hydration
    // snapshot and briefly render the shell with a token that was just revoked.
    setAuth({ status: 'signed_out' });
    setHydration(null);
    setHydrateNonce((n) => n + 1);
  }, []);

  // Wake words: a wake must route even when another tab (or settings) is open,
  // so the shell owns the subscription and brings chat forward, then hands the
  // activation to the chat host. Main has already raised the window.
  useEffect(() => {
    let seq = 0;
    const offWake = bridge.onWakeActivated((payload) => {
      if (!payload.agentId) return;
      setShowSettings(false);
      setShowIdentities(false);
      setOpenRoomId(null);
      setView('chat');
      setWakeActivation({ phrase: payload.phrase, agentId: payload.agentId, token: ++seq });
    });
    return () => offWake();
  }, []);

  const refreshAuth = useCallback(() => {
    void bridge.getAuthState().then(setAuth);
  }, []);

  // `auth.status` is re-checked (rather than only read through `shellView`) so
  // TypeScript narrows `auth` to the signed-in variant for the panels below.
  const signedIn = shellView === 'signed_in' && auth.status === 'signed_in';
  // Portfolio-style account chip: the signed-in email + role badge (never a raw id).
  const accountEmail = auth.status === 'signed_in' ? auth.identity.email ?? null : null;
  const accountRole = auth.status === 'signed_in' ? auth.identity.role ?? null : null;

  // Sandbox badge in the signed-in chrome. The region answer is authoritative;
  // unknown/null fails closed (no badge), so a production instance is never
  // mislabelled. The node's own public URL / instance id is also consulted: a
  // sandbox host can run with `ANX_ENVIRONMENT` unset and still report
  // `production` from `anx.config.environment`, which would hide the badge.
  const isSandbox =
    regionInfo?.environment === 'sandbox' ||
    shouldShowSandboxBadge({ regionEnvironment: regionEnv, buildEnvironment: null });

  const tabLabels: Record<(typeof views)[number], MessageKey> = {
    home: 'shell.tab.home',
    chat: 'shell.tab.chat',
    notifications: 'shell.tab.notifications',
    approvals: 'shell.tab.approvals',
    storage: 'shell.tab.storage',
    calendar: 'shell.tab.calendar',
    meetings: 'shell.tab.meetings',
  };

  return (
    <div style={shellStyle}>
      <header style={topBarStyle}>
        <img
          src={nexusLogoOnLight}
          alt="Xchange Nexus"
          className="nx-logo-light"
          style={brandWordmark}
        />
        <img
          src={nexusLogoOnDark}
          alt="Xchange Nexus"
          className="nx-logo-dark"
          style={brandWordmark}
        />
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
          <strong style={{ fontSize: 13, color: 'var(--nx-text, #e8eef4)' }}>Xchange Nexus</strong>
          <a
            href="https://omnibot.ai"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--nx-accent-soft, #7fb2ff)', fontSize: 10, textDecoration: 'none' }}
            title="OmniBot.OS — the agent and inference side of Nexus"
          >
            OmniBot.OS · v{version}
          </a>
        </div>
        {signedIn && isSandbox ? (
          <span
            style={sandboxBadgeStyle}
            title={SANDBOX_BADGE_DESCRIPTION}
            aria-label={SANDBOX_BADGE_LABEL}
          >
            {SANDBOX_BADGE_LABEL}
          </span>
        ) : null}
        <span style={{ flex: 1 }} />
        {signedIn ? (
          <div style={{ display: 'flex', gap: 0, borderRadius: 8, overflow: 'hidden', border: '1px solid var(--nx-border-strong, #3a4654)' }}>
            {views.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setView(tab);
                  setOpenRoomId(null);
                  setShowSettings(false);
                  // A manual tab click starts the hub fresh; a deep-link only
                  // applies while it is the most recent request.
                  if (tab === 'storage') setStorageSection(null);
                }}
                style={{
                  ...btnStyle,
                  border: 'none',
                  borderRadius: 0,
                  background: view === tab && !showSettings && !openRoomId ? 'var(--nx-surface-raised, #243244)' : 'var(--nx-surface-raised, #1c2430)',
                }}
              >
                {t(tabLabels[tab])}
                {tab === 'notifications' && (notificationAttention > 0 || unreadNotifications > 0) ? (
                  <span
                    title={`${notificationAttention} high priority · ${unreadNotifications} unread`}
                    style={{
                      marginLeft: 6,
                      padding: '1px 6px',
                      borderRadius: 999,
                      background:
                        notificationAttention > 0
                          ? 'var(--nx-warning, #fbbf24)'
                          : 'var(--nx-info, #4c8bf5)',
                      color:
                        notificationAttention > 0
                          ? 'var(--nx-on-warning, #0b0f14)'
                          : 'var(--nx-on-accent, #fff)',
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    {notificationAttention > 0
                      ? notificationAttention > 99
                        ? '99+'
                        : notificationAttention
                      : '•'}
                  </span>
                ) : null}
              </button>
            ))}
            <button
              type="button"
              title="My Assets"
              aria-label="My Assets"
              onClick={() => {
                setView('assets');
                setOpenRoomId(null);
                setShowSettings(false);
              }}
              style={{
                ...btnStyle,
                border: 'none',
                borderRadius: 0,
                background:
                  view === 'assets' && !showSettings && !openRoomId
                    ? 'var(--nx-surface-raised, #243244)'
                    : 'var(--nx-surface-raised, #1c2430)',
              }}
            >
              <span aria-hidden style={{ fontSize: 15 }}>
                ▦
              </span>
            </button>
          </div>
        ) : null}
        {connection ? (
          <button
            type="button"
            style={{ ...btnStyle, border: 'none', background: 'transparent', color: 'var(--nx-text-muted, #6b7784)', fontSize: 12, padding: '4px 6px' }}
            title={connection.regionUrl}
            aria-label={`Region: ${connection.regionUrl}. Open connection settings.`}
            onClick={() => {
              setSettingsSection('connection');
              setShowSettings(true);
            }}
          >
            {regionInfo?.regionName || regionInfo?.regionSlug || new URL(connection.regionUrl).host}
          </button>
        ) : null}
        {signedIn ? (
          <button
            type="button"
            className="nx-btn nx-btn--sm nx-btn--ghost"
            onClick={() => setShowIdentities((v) => !v)}
          >
            {t('shell.identities')}
          </button>
        ) : null}
        <button
          type="button"
          className="nx-btn nx-btn--sm nx-btn--ghost"
          onClick={() => {
            // A manual open must not replay an old deep-link — clear it so the
            // panel keeps its own last-used section.
            setSettingsSection(null);
            setShowSettings((v) => !v);
          }}
        >
          {showSettings ? t('shell.settingsClose') : t('shell.settings')}
        </button>
        {signedIn && (accountEmail || accountRole) ? (
          <div className="nx-auth-chip" title="Signed in">
            {accountEmail ? <span className="nx-auth-chip__email">{accountEmail}</span> : null}
            {accountRole ? <span className="nx-badge">{accountRole}</span> : null}
          </div>
        ) : null}
        {signedIn ? (
          <button type="button" className="nx-btn nx-btn--sm nx-btn--ghost" onClick={onLogout}>
            {t('shell.signOut')}
          </button>
        ) : null}
        <button
          type="button"
          className="nx-theme-toggle"
          aria-label={theme.baseMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme.baseMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={theme.toggleLightDark}
          data-nexus-theme-toggle={theme.baseMode}
        >
          {theme.baseMode === 'dark' ? '☀' : '☾'}
        </button>
      </header>

      <main style={{ flex: 1, minHeight: 0, position: 'relative' }}>
        {shellView === 'starting' ? (
          <p style={{ padding: 24, color: 'var(--nx-text-secondary, #9aa7b5)' }}>{t('shell.starting')}</p>
        ) : shellView === 'offline_retry' ? (
          <div style={{ padding: 24, maxWidth: 460, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <strong style={{ fontSize: 16 }}>{t('shell.offline.title')}</strong>
            <p style={{ margin: 0, color: 'var(--nx-text-secondary, #9aa7b5)', fontSize: 13 }}>
              {hydration?.message ?? t('shell.offline.message')}
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" style={btnStyle} onClick={() => setHydrateNonce((n) => n + 1)}>
                {t('shell.offline.retry')}
              </button>
              <button
                type="button"
                style={btnStyle}
                onClick={() => {
                  // Give up on the stored session: run the keep-data logout so the
                  // user can sign in as someone else instead of being stuck.
                  void bridge
                    .logoutRun({ kind: 'switch_user', unmount: false })
                    .finally(() => finishLogout());
                }}
              >
                {t('shell.offline.signIn')}
              </button>
            </div>
          </div>
        ) : (
          <ErrorBoundary
            label={showSettings ? t('shell.settings') : view === 'assets' ? 'My Assets' : t(tabLabels[view])}
            key={`${view}:${showSettings}:${openRoomId ?? ''}:${showIdentities}`}
          >
          <>
            {showIdentities && signedIn ? (
              <IdentitySwitcher
                baseUrl={connection?.gatewayUrl ?? connection?.regionUrl ?? null}
                onClose={() => {
                  setShowIdentities(false);
                  refreshAuth();
                }}
              />
            ) : null}
            {showSettings && connection ? (
              <SettingsPanel
                connection={connection}
                onConnectionChange={setConnection}
                initialSection={settingsSection}
                onSectionChange={setSettingsSection}
                onClose={() => setShowSettings(false)}
              />
            ) : signedIn ? (
              openRoomId ? (
                <MeetingRoomPanel
                  roomId={openRoomId}
                  auth={auth}
                  connection={connection}
                  onClose={() => setOpenRoomId(null)}
                />
              ) : view === 'assets' ? (
                assetControl ? (
                  <AssetRemoteControlPanel
                    assetId={assetControl.id}
                    assetName={assetControl.name}
                    theme={theme.baseMode}
                    onBack={() => setAssetControl(null)}
                  />
                ) : assetDetail ? (
                  <AssetDetailPanel
                    assetId={assetDetail.id}
                    assetName={assetDetail.name}
                    onBack={() => setAssetDetail(null)}
                    onOpenRemoteControl={(asset) => {
                      // Desktop: open the remote control in its own window so it
                      // can go fullscreen. Older preloads fall back to inline.
                      if (hasBridgeMethod(bridge, 'openRemoteControlWindow')) {
                        void callBridge(bridge, 'openRemoteControlWindow', null, asset.id, asset.name);
                      } else {
                        setAssetControl(asset);
                      }
                    }}
                    onOpenAgent={(agentId) => {
                      setHomeAgentRequest((prev) => ({ id: agentId, token: (prev?.token ?? 0) + 1 }));
                      setView('chat');
                    }}
                  />
                ) : (
                  <AssetsPanel onOpenDetail={setAssetDetail} />
                )
              ) : view === 'home' ? (
                <HomePanel
                  auth={auth}
                  connection={connection}
                  theme={theme.baseMode}
                  onOpenAgent={(agentId) => {
                    setHomeAgentRequest((prev) => ({
                      id: agentId,
                      token: (prev?.token ?? 0) + 1,
                    }));
                    setView('chat');
                  }}
                  onOpenView={(next) => setView(next as (typeof views)[number])}
                  onOpenFile={(file) => {
                    setHomeFileRequest((prev) => ({
                      file,
                      token: (prev?.token ?? 0) + 1,
                    }));
                    setView('chat');
                  }}
                  onNotificationsChanged={() => void refreshNotificationBadge()}
                />
              ) : view === 'notifications' ? (
                <NotificationsPanel
                  onOpenConversation={() => {
                    setView('chat');
                  }}
                  onUnreadChange={setUnreadNotifications}
                  onAttentionChange={setNotificationAttention}
                />
              ) : view === 'approvals' ? (
                <ApprovalsPanel />
              ) : view === 'storage' ? (
                <StorageHubPanel
                  initialSection={storageSection}
                  baseUrl={connection?.gatewayUrl ?? connection?.regionUrl ?? null}
                  onSectionChange={setStorageSection}
                  onClose={() => {
                    setStorageSection(null);
                    setView('chat');
                  }}
                />
              ) : view === 'calendar' ? (
                <CalendarPanel />
              ) : view === 'meetings' ? (
                <MeetingsPanel onOpenRoom={setOpenRoomId} />
              ) : (
                <ChatHost
                  auth={auth}
                  connection={connection}
                  wakeActivation={wakeActivation}
                  openAgentRequest={homeAgentRequest}
                  openFileRequest={homeFileRequest}
                  onOpenView={(next) => setView(next as (typeof views)[number])}
                  onNotificationsChanged={() => void refreshNotificationBadge()}
                  themeMode={theme.baseMode}
                />
              )
            ) : (
              <LoginForm
                auth={auth}
                connection={connection}
                onAuthChange={refreshAuth}
              />
            )}
          </>
          </ErrorBoundary>
        )}
      </main>

      {signedIn ? <WakeBottomBar /> : null}
      {signedIn ? <ShellFooter /> : null}

      {lockGateVisible({ locked, signedIn, recoveryOpen: showLogout }) ? (
        <AppLockGate
          onUnlocked={() => setLocked(false)}
          onRecover={() => {
            setShowLogout(true);
          }}
        />
      ) : null}

      {showLogout ? <LogoutDialog onClose={() => setShowLogout(false)} onDone={finishLogout} /> : null}

      {/* Global: a TLS connection to the region/gateway needs explicit trust. */}
      <CertTrustPrompt />
    </div>
  );
}
