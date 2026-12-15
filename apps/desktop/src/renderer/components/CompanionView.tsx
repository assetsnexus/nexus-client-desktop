import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import {
  ThreadView,
  VoiceLayout,
  createNexusChat,
  createPresenceStore,
  createRegionCommandClient,
  findChatContact,
  readAutoVoice,
  writeAutoVoice,
  readPresenceFromProfile,
  useVoiceActivity,
  voiceActivityStore,
  type ChatContact,
  type ChatTurn,
  type CompanionState,
  type NexusChat,
  type ParticipantPresenceV1,
} from '@nexus/chat-react';
import '@nexus/chat-react/style.css';
import { createDesktopRegionCommandClient } from '../createDesktopRegionCommandClient.js';
// Reuse the character library's cached avatar image (same avatar-asset cache the
// chat surface uses). Imported from `@nexus/character-react` because the
// published `@nexus/chat-react` type entry does not re-export it.
import { CachedAvatarImage, createCompanionSceneHost } from '@nexus/character-react';
// Motion-feed / status-motion debug surfaces. The *panels* now render in their
// own standalone windows (Deliverable 3), but the companion still needs the
// action-feed provider (to mirror events to those windows) and the status-motion
// hook (to cycle working clips on the live stage).
import {
  MotionFeedProvider,
  useMotionFeed,
  useAgentStatusMotions,
  parseStatusMotions,
  serializeStatusMotions,
  type StatusMotionMap,
} from '@nexus/character-react';
import '@nexus/character-ui-kit/style.css';
import { CHARACTER_SKILL, COMPANION_EYE_PITCH_MAX, COMPANION_EYE_YAW_MAX } from '@nexus/character-kit';
import {
  registerCharacterTools,
  type CompanionStageHost,
} from '../companion/character-tools.js';
import { companionCursorToGazeNdc } from '../companion/companion-cursor.js';
import { useCompanionLocomotion } from '../companion/use-companion-locomotion.js';
import { CompanionAvatarGallery } from './CompanionAvatarGallery.js';
import {
  bridge,
  callBridge,
  hasBridgeMethod,
  onBridge,
  type AppDefaultTtsSettings,
  type AuthState,
  type CompanionAvatarSettings,
  type CompanionDebugSettings,
  type CompanionLaunch,
  type CompanionPresent,
  type CompanionSttOwner,
  type DesktopConnectionConfig,
  type VoiceModeSettings,
  DEFAULT_VOICE_MODE_SETTINGS,
  normalizeVoiceModeSettings,
} from '../bridge.js';
import { useDesktopTheme } from '../theme/use-desktop-theme.js';
import { createIpcFetch } from '../ipc-fetch.js';
import { instrumentVoiceCommandClient } from '../voice/usage-instrument.js';
import { setVoiceUsageContext } from '../voice/usage-context.js';
import { CompanionComposer } from './CompanionComposer.js';
import { resolveAppDefaultTts } from '../../shared/tts.js';
import { DEFAULT_SPEECH_CHUNKING_CONFIG, type SpeechChunkingConfig } from '@nexus/chat-core';
import { companionCameraPose } from '../../shared/companion-camera.js';
import { bindCompanionThread } from '../companion/thread-binding.js';
import { showsDictationStrip } from '../../shared/companion-strip.js';
import { CompanionRoomStage } from './CompanionRoomStage.js';
import {
  buildAvatarChoices,
  createCompanionAvatarStore,
  cyclePictureIndex,
  latestTranscriptPreview,
  mappedLocalAvatar,
  parseProfilePictures,
  pictureChoices,
  resolveCarouselChoice,
  resolveCompanionStage,
  selectionToPresence,
  type CompanionAvatarAsset,
  type CompanionAvatarChoice,
  type CompanionAvatarPref,
  type CompanionProfilePicture,
} from '../companion/avatar-gallery.js';
import {
  CLOSED_COMPANION_MENU,
  companionMenuReducer,
  type CompanionMenuAction,
} from '../companion/companion-scene-menu.js';
import { SceneContextMenu, SceneMenuAnchorContext } from '../companion/SceneContextMenu.js';
import {
  companionLabelCandidates,
  isReportableCompanionLabel,
  normalizePoseContext,
  poseToBrowserContext,
  type CompanionTitleReport,
} from '../../shared/companion.js';
import { resolveCompanionLabel, resolveCompanionLabelOrNull } from '../../shared/companion-label.js';
import type { CompanionToolId, LocalAvatarsConfig } from '../../shared/ipc.js';

type ChatIdentity = Parameters<typeof createRegionCommandClient>[0]['identity'];

const shell: CSSProperties = {
  height: '100vh',
  display: 'flex',
  flexDirection: 'column',
  background: 'var(--nx-bg-deep, #0b0f14)',
  color: 'var(--nx-text, #e8eef4)',
  fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
};

const bar: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  padding: '6px 10px',
  borderBottom: '1px solid var(--nx-border-soft, #1e2731)',
  background: 'var(--nx-bg, #0f141a)',
  flexShrink: 0,
};

const btn: CSSProperties = {
  padding: '4px 9px',
  borderRadius: 8,
  border: '1px solid var(--nx-border-strong, #3a4654)',
  background: 'var(--nx-surface-raised, #1c2430)',
  color: 'var(--nx-text, #e8eef4)',
  cursor: 'pointer',
  fontSize: 12,
};

const btnActive: CSSProperties = {
  ...btn,
  border: '1px solid var(--nx-accent-border, #3f6cb0)',
  background: 'var(--nx-accent, #2f5c9e)',
  color: '#fff',
};

/**
 * Compact square icon button for the header (pin / fullscreen). Deliberately
 * smaller than {@link btn} so the crowded bar leaves room for the agent name.
 */
const iconBtn = (active: boolean): CSSProperties => ({
  ...(active ? btnActive : btn),
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 22,
  height: 22,
  minWidth: 22,
  padding: 0,
  lineHeight: 1,
  fontSize: 12,
});

const voiceBadge: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 5,
  padding: '3px 8px',
  borderRadius: 999,
  fontSize: 11,
  border: '1px solid var(--nx-border, #2a333d)',
  background: 'var(--nx-bg, #141a21)',
  color: 'var(--nx-text-secondary, #9aa7b5)',
};

// Reuse the same presence store ConfigSheet writes to, so a model chosen there
// is the one the companion opens with.
const presenceStore = createPresenceStore('nexus-chat-react');
const avatarStore = createCompanionAvatarStore('nexus-desktop');

/**
 * The app's shipped default avatar (same CDN sample as
 * `@nexus/character-kit` `DEFAULT_SAMPLE_VRM` / chat-react `FALLBACK_VOICE_VRM`).
 * Kept local so the renderer does not pull Three.js in through the kit just for a
 * URL string.
 */
const SHIPPED_DEFAULT_VRM =
  'https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm';

/** Bottom-left WASD hint shown only when the mounted stage is walkable. */
const locomotionHint: CSSProperties = {
  position: 'absolute',
  left: 10,
  bottom: 10,
  zIndex: 15,
  display: 'flex',
  alignItems: 'center',
  gap: 4,
  padding: '5px 8px',
  borderRadius: 8,
  border: '1px solid var(--nx-border, #2a333d)',
  background: 'rgba(15,20,26,0.85)',
  color: 'var(--nx-text-secondary, #9aa7b5)',
  fontSize: 11,
  pointerEvents: 'none',
};

const kbd: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: 16,
  height: 16,
  padding: '0 3px',
  borderRadius: 4,
  border: '1px solid var(--nx-border-strong, #3a4654)',
  background: 'var(--nx-surface-raised, #1c2430)',
  color: 'var(--nx-text, #e8eef4)',
  fontSize: 10,
  fontFamily: 'inherit',
};

/**
 * Bottom-right picture carousel (Deliverable 5). Only rendered in picture mode
 * when the agent has more than one profile picture. `pointerEvents: 'auto'` so
 * the arrows are clickable (the sibling locomotion hint stays inert).
 */
const carouselBar: CSSProperties = {
  position: 'absolute',
  right: 10,
  bottom: 10,
  zIndex: 16,
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  padding: '4px 6px',
  borderRadius: 8,
  border: '1px solid var(--nx-border, #2a333d)',
  background: 'rgba(15,20,26,0.85)',
};

const carouselCount: CSSProperties = {
  color: 'var(--nx-text-secondary, #9aa7b5)',
  fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
  minWidth: 34,
  textAlign: 'center',
};

function unwrapAssets(result: unknown): CompanionAvatarAsset[] {
  const r = result as Record<string, unknown> | null;
  if (!r || typeof r !== 'object') return [];
  const data = (r.responseObject ?? r.data ?? r) as Record<string, unknown> | unknown[];
  const items = Array.isArray(data)
    ? data
    : Array.isArray((data as { assets?: unknown }).assets)
      ? (data as { assets: unknown[] }).assets
      : [];
  return items
    .map((row): CompanionAvatarAsset | null => {
      if (!row || typeof row !== 'object') return null;
      const v = row as Record<string, unknown>;
      const id = typeof v.id === 'string' ? v.id : typeof v._id === 'string' ? v._id : null;
      if (!id) return null;
      return {
        id,
        kind: typeof v.kind === 'string' ? v.kind : null,
        url: typeof v.url === 'string' ? v.url : null,
        validationStatus: typeof v.validationStatus === 'string' ? v.validationStatus : null,
        visibility: typeof v.visibility === 'string' ? v.visibility : null,
        ownerId: typeof v.ownerId === 'string' ? v.ownerId : null,
        name: typeof v.name === 'string' ? v.name : null,
      };
    })
    .filter((x): x is CompanionAvatarAsset => Boolean(x));
}

/**
 * Immersive companion window body (Phase 7a / 11e).
 *
 * One agent, small and album-shaped: the 3D/VRM avatar (or a profile image) with
 * a live voice session, plus a compact chat strip that expands to a full pane.
 * The window owns its own chat session; only the conversation address comes in
 * via the URL hash, and the token is read from the main process as usual.
 */
export function CompanionView({ launch }: { launch: CompanionLaunch }) {
  const desktopTheme = useDesktopTheme();
  const [auth, setAuth] = useState<AuthState>({ status: 'signed_out' });
  const [connection, setConnection] = useState<DesktopConnectionConfig | null>(null);
  const [chat, setChat] = useState<NexusChat | null>(null);
  const [contact, setContact] = useState<ChatContact | null>(null);
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [streaming, setStreaming] = useState(false);
  /**
   * Plan §P6c — the framework-free companion slice (mood / phase / beat). Kept in
   * React state here (rather than read off `chat`) because the desktop companion
   * window must re-render on a *silent* mood shift that produced no new turn.
   */
  const [companionState, setCompanionState] = useState<CompanionState | null>(null);
  /**
   * A conversation link failure (e.g. the agent is not ours to resume) must not
   * blank the stage — the companion still renders the agent's avatar and voice
   * surface; only the transcript/composer binding is degraded. The same holds for
   * a contact-list failure during a region outage: the launch payload already
   * carries the agent, so the stage mounts and the notice lands in the transcript.
   */
  const [conversationError, setConversationError] = useState<string | null>(null);
  // Compact chat strip by default; expands to the full pane without leaving.
  // A `split` launch opens already expanded.
  const [chatOpen, setChatOpen] = useState(launch.mode === 'split');
  const [voiceStatus, setVoiceStatus] = useState<{ active: boolean; status: string }>({
    active: false,
    status: 'idle',
  });
  /**
   * Live speak-controller state from `VoiceLayout`: whether the agent is
   * speaking right now and the text being spoken. Drives the companion's
   * speaking indicator + subtitle strip.
   */
  const [speakState, setSpeakState] = useState<{
    speaking: boolean;
    text: string | null;
    turnId: string | null;
    phase: string;
  }>({ speaking: false, text: null, turnId: null, phase: 'idle' });
  const [onTop, setOnTop] = useState(launch.alwaysOnTop === true);
  /**
   * Wake present state. When a wake resolves here in dictation mode the companion
   * becomes the STT surface (composer strip), and the realtime call is opt-in — so
   * the strip shows unless the user has an active call. Defaults to dictation when
   * the launch did not ask for an auto-started call.
   */
  const [present, setPresent] = useState<CompanionPresent | null>(null);
  const [dictate, setDictate] = useState(launch.autoStart === false);
  /**
   * The conversation this window is actually bound to.
   *
   * Kept in state (not read live from `chat.getState()` at render time) so a
   * binding made by the wake path or by the initial link re-renders the
   * transcript/composer against the bound thread. Reading the store inline left
   * `ThreadView` on `null` whenever the store update landed after the render that
   * showed the pane — and it made the pane's binding depend on `contact`, which is
   * loaded asynchronously (a contacts-fetch failure passed `null` even though the
   * launch carried a valid conversation).
   */
  const [boundConversationId, setBoundConversationId] = useState<string | null>(
    launch.conversationId ?? null,
  );
  /**
   * Single-owner STT election. Exactly one companion may capture the mic; main
   * pushes each window's role here. A window that is *not* primary keeps its
   * avatar(s) rendering (all windows work in parallel) but must not run the
   * dictation composer or auto-answer, so two windows never compete for speech.
   */
  const [sttPrimary, setSttPrimary] = useState(true);
  /**
   * Shared room scene host, when this companion was opened for a group/meeting
   * room. Every agent of the room renders together here (no companion-only
   * path); the host is a single-agent façade over the shared `SceneRoom`, bound
   * to this companion's agent occupant.
   */
  const [roomHost, setRoomHost] = useState<CompanionStageHost | null>(null);
  /**
   * Latest room host for the long-lived `onPlaybackStream` callback. The
   * callback is created once per render, but the room host arrives asynchronously
   * from `onRoomReady`; a ref keeps lip-sync pointed at the live host without
   * rebuilding the callback (and re-rendering `VoiceLayout`) on every change.
   */
  const roomHostRef = useRef<CompanionStageHost | null>(null);
  roomHostRef.current = roomHost;
  /**
   * Stable playback-stream handler for `VoiceLayout`. Re-creating it on every
   * render would rebuild the speak controller (and its lip-sync subscription)
   * each time, so keep the identity stable and read the live host via the ref.
   */
  const handlePlaybackStream = useCallback(
    (
      stream: MediaStream | null,
      ctx: { audioContext: AudioContext | null },
    ) => {
      if (stream && ctx.audioContext) {
        void roomHostRef.current?.speakWithLipSync?.(stream, ctx.audioContext);
      } else {
        roomHostRef.current?.stopLipSync?.();
      }
    },
    [],
  );
  const handleSpeakState = useCallback(
    (state: { speaking: boolean; text: string | null; turnId: string | null; phase: string }) => {
      setSpeakState(state);
    },
    [],
  );
  const [galleryOpen, setGalleryOpen] = useState(false);
  // Scene right-click menu: the reducer owns open/close, the anchor feeds the
  // card's clamped position. Keeping both here (rather than inside the menu) lets
  // a scene click anywhere open it at the cursor.
  const [menu, dispatchMenu] = useReducer(companionMenuReducer, CLOSED_COMPANION_MENU);
  const [menuAnchor, setMenuAnchor] = useState<{ x: number; y: number } | null>(null);
  // Windowed vs fullscreen for this companion window (standard Fullscreen API).
  const [fullscreen, setFullscreen] = useState(false);
  const [assets, setAssets] = useState<CompanionAvatarAsset[]>([]);
  // Per-contact avatar preference: the 3D⇄picture **mode** and the selected
  // model/picture id, plus the carousel index (Deliverable 5). Remembered in a
  // local store keyed by contact so reopening restores the same surface.
  const [avatarPref, setAvatarPref] = useState<CompanionAvatarPref | null>(
    () => avatarStore.get(launch.contactId),
  );
  // This device's own avatar library + per-agent mapping (Deliverable 2).
  const [localAvatars, setLocalAvatars] = useState<LocalAvatarsConfig | null>(null);
  /**
   * Bumped when the local presence is cleared, so `basePresence` re-reads the
   * region profile instead of the stale stored selection (its memo deps do not
   * otherwise change on a clear).
   */
  const [presenceResetKey, setPresenceResetKey] = useState(0);
  /**
   * Live avatar-stage snapshot, kept in a ref so the dev debug handle can read it
   * without depending on values declared further down the component (which would
   * be a TDZ error). Written below, after `resolved` / `carouselPictures`.
   */
  const avatarDebugRef = useRef<Record<string, unknown>>({});
  const clientRef = useRef<ReturnType<typeof createRegionCommandClient> | null>(null);
  // 3D companion host (flat canvas or walkable scene). The character tool pack
  // and the debug panels bind to whichever stage is mounted.
  const [avatarHost, setAvatarHost] = useState<CompanionStageHost | null>(null);
  // Debug surfaces: from Settings, force-enabled by `?companionDebug=1`.
  const [debug, setDebug] = useState<CompanionDebugSettings | null>(null);
  // User-facing avatar behaviour (click nod). Defaults ON when settings are absent.
  const [avatarSettings, setAvatarSettings] = useState<CompanionAvatarSettings | null>(null);
  // App-default TTS, used as the speak-turn fallback when the agent has none.
  const [appDefaultTts, setAppDefaultTts] = useState<AppDefaultTtsSettings | null>(null);
  // Voice-mode settings: interruption-on-send + the shared auto-voice toggle.
  const [voiceModes, setVoiceModes] = useState<VoiceModeSettings>(DEFAULT_VOICE_MODE_SETTINGS);
  // Auto-voice is per conversation and event-driven: the shared store keeps
  // every window (main chat, companion, conversation list) in sync and persists
  // the flag per conversation. Until the window binds to a conversation we fall
  // back to the global preference so a cold companion still honours the toggle.
  const [fallbackAutoVoice, setFallbackAutoVoice] = useState(() => readAutoVoice(false));
  const voiceActivity = useVoiceActivity(boundConversationId);
  const autoVoice = boundConversationId ? voiceActivity.autoVoice : fallbackAutoVoice;
  const toggleAutoVoice = useCallback(() => {
    if (boundConversationId) {
      voiceActivityStore.setAutoVoice(boundConversationId, !voiceActivity.autoVoice);
      return;
    }
    setFallbackAutoVoice((prev) => {
      const next = !prev;
      writeAutoVoice(next);
      return next;
    });
  }, [boundConversationId, voiceActivity.autoVoice]);
  const forcedDebug = useMemo(() => new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('companionDebug') === '1', []);
  /**
   * Detached tool windows (Deliverable 3). Each context-menu tool ("Motion feed",
   * "Gesture tester", "Status motions") opens as its own `BrowserWindow` scoped to
   * this contact, so nothing is docked inside the companion anymore. This tracks
   * *whether* main reports one open, so the menu can show it as active and the
   * companion only runs the (small) state-relay loop while something listens.
   */
  const [toolWindowsOpen, setToolWindowsOpen] = useState(false);
  // Which of this agent's tools currently have a window open (for the menu's
  // per-row state and to know what the relay needs to publish).
  const [openTools, setOpenTools] = useState<CompanionToolId[]>([]);
  const [statusMotions, setStatusMotions] = useState<StatusMotionMap>(() => parseStatusMotions(null));
  const registeredToolsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    void bridge.getConnectionConfig().then(setConnection);
    void bridge.getAuthState().then(setAuth);
    const readSettings = () => {
      void bridge.getUiSettings().then((ui) => {
        setDebug(ui.companionDebug);
        setAvatarSettings(ui.companionAvatar);
        setAppDefaultTts(ui.appDefaultTts ?? null);
        // Tolerate an older main-process bundle that predates `voiceModes`.
        setVoiceModes(normalizeVoiceModeSettings(ui?.voiceModes));
      });
    };
    readSettings();
    // A change made in Settings (a separate surface) applies without a reopen.
    window.addEventListener('focus', readSettings);
    return () => window.removeEventListener('focus', readSettings);
  }, []);

  /**
   * App-default TTS model/voice, passed to `VoiceLayout` so a speak turn (and
   * its voice-mode pre-flight) can resolve a model even when the agent has no
   * contact override — the exact case that produced the "Agent not found" 404.
   */
  const chunkingConfig = useMemo<SpeechChunkingConfig>(
    () => ({
      ...DEFAULT_SPEECH_CHUNKING_CONFIG,
      enabled: appDefaultTts?.chunking?.enabled ?? true,
      parallel: appDefaultTts?.chunking?.parallel ?? true,
      minChunkChars: appDefaultTts?.chunking?.minChunkChars ?? 160,
      highlight: appDefaultTts?.chunking?.highlight ?? true,
    }),
    [appDefaultTts],
  );

  const speakFallback = useMemo(() => {
    const resolved = resolveAppDefaultTts(appDefaultTts);
    if (!resolved?.modelId) return null;
    return {
      modelId: resolved.modelId,
      voiceId: resolved.voiceId ?? null,
      voiceSampleRef: resolved.voiceSampleRef ?? null,
      voiceSampleTranscript: resolved.voiceSampleTranscript ?? null,
    };
  }, [appDefaultTts]);

  // Debug surfaces effectively on when the Settings toggle says so, or a
  // developer forced them with `?companionDebug=1` in the companion URL hash.
  const debugEnabled = useMemo<CompanionDebugSettings>(
    () => ({
      motionFeed: forcedDebug || Boolean(debug?.motionFeed),
      gestureTest: forcedDebug || Boolean(debug?.gestureTest),
      statusMotions: forcedDebug || Boolean(debug?.statusMotions),
      sceneMode: forcedDebug || Boolean(debug?.sceneMode),
    }),
    [debug, forcedDebug],
  );

  // Register the 3D scene client tools (character_* / locomotion / scene) so the
  // agent can walk, gesture, change mood, and move scene objects. Registered once
  // per session; handlers close over a getter so they always hit the live host.
  //
  // In room mode the flat stage is not mounted; the shared-scene façade
  // (`roomHost`) is the live host, so tools target this companion's occupant
  // inside the multi-agent room.
  const stageHost = roomHost ?? avatarHost;
  const hostGetterRef = useRef<CompanionStageHost | null>(null);
  hostGetterRef.current = stageHost;
  useEffect(() => {
    if (!chat) return;
    const names = registerCharacterTools(
      CHARACTER_SKILL.allTools(),
      () => hostGetterRef.current,
      (descriptor, handler) => {
        chat.registerTool(descriptor, handler);
        registeredToolsRef.current.add(descriptor.name);
      },
    );
    return () => {
      registeredToolsRef.current = new Set(names);
    };
  }, [chat]);

  // OS-global cursor feed: the main process samples `screen.getCursorScreenPoint`
  // and pushes display-normalized coords, so the avatar's head/eyes keep following
  // the pointer even when it leaves this window and moves across the whole OS
  // screen. Bound to the live 3D host; re-runs on host swap so a scene/flat swap
  // re-enables the external pointer on the new controller.
  useEffect(() => {
    const host = stageHost;
    if (!host) return;
    host.setExternalPointerEnabled?.(true);
    const unsubscribe = bridge.onCompanionGlobalCursor((coords) => {
      if (coords.contactId !== launch.contactId) return;
      const ndc = companionCursorToGazeNdc(coords);
      host.setPointerNdc?.(ndc.x, ndc.y);
    });
    return () => {
      unsubscribe();
      host.setExternalPointerEnabled?.(false);
    };
  }, [stageHost, launch.contactId]);

  // Gaze cone: the companion tracks the cursor across the whole screen, so the
  // tight library default (head ~8° of actual turn) reads as "barely moves". The
  // **head** cone is user-configurable and wide; the **eyes** use the anatomical
  // companion cones (28° yaw / 20° pitch), and the *applied* iris rotation is
  // further capped inside character-kit (26° / 18°) so a far target can never
  // slide the iris out of the eye opening. Bound to the live host so a scene/flat
  // swap re-applies it.
  useEffect(() => {
    const host = stageHost;
    if (!host?.setGazeLimits) return;
    host.setGazeLimits({
      headYawMaxDeg: avatarSettings?.gazeYawMaxDeg,
      headPitchMaxDeg: avatarSettings?.gazePitchMaxDeg,
      eyeYawMaxDeg: Math.round((COMPANION_EYE_YAW_MAX * 180) / Math.PI),
      eyePitchMaxDeg: Math.round((COMPANION_EYE_PITCH_MAX * 180) / Math.PI),
    });
  }, [stageHost, avatarSettings?.gazeYawMaxDeg, avatarSettings?.gazePitchMaxDeg]);

  // Click nod: the avatar nods (configurable gesture) when the user clicks the
  // companion. Bound to the live host so a scene/flat swap re-applies it.
  useEffect(() => {
    const host = stageHost;
    if (!host?.setClickAck) return;
    host.setClickAck({
      enabled: avatarSettings?.clickNod !== false,
      gesture: avatarSettings?.clickNodGesture,
    });
  }, [stageHost, avatarSettings?.clickNod, avatarSettings?.clickNodGesture]);

  // Camera framing preset (face / bust / full-body / custom). Room mode is a
  // no-op: a shared room's camera is not steered per companion. Re-applied when
  // the scene/flat host swaps and when the avatar host reports ready, because
  // the controller's own `frameOrbitOnHead()` runs after VRM load and would
  // otherwise clobber the height — the preset pins the framing so it survives.
  useEffect(() => {
    const host = stageHost;
    if (!host?.setCameraPreset) return;
    if (launch.roomId) return;
    const camera = avatarSettings?.camera;
    if (!camera) return;
    host.setCameraPreset(companionCameraPose(camera));
    // `avatarHost` in the deps re-runs this once the flat stage is ready.
  }, [stageHost, launch.roomId, avatarSettings?.camera, avatarHost]);

  // Dev-only live handle (gated on `?companionDebug=1`): expose the *live* stage
  // host to the page so an Electron CDP client can measure head/eye aim
  // (`getGazeDebugState`), read the ground pose (`getPoseFeedback`) and inject
  // locomotion (`setMoveInput` / `setAnalogSpeed`) without a screenshot. Never
  // present for a normal user — the guard is the same one the debug surfaces use.
  useEffect(() => {
    if (!forcedDebug || typeof window === 'undefined') return;
    const api = {
      pose: (radius?: number) => stageHost?.getPoseFeedback?.(radius) ?? null,
      gaze: () => stageHost?.getGazeDebugState?.() ?? null,
      /** Per-bone angle (deg) off rest, keyed by VRM bone name (gesture audits). */
      bones: () => stageHost?.getBonePoseDeg?.() ?? null,
      /** Id of the gesture clip currently driving the body (null when idle). */
      currentGesture: () => {
        const host = stageHost as { getGestureId?: () => string | null } | null
        return host?.getGestureId?.() ?? null
      },
      gestures: () => stageHost?.listGestures?.() ?? [],
      /**
       * Request a gesture. The scene façade's `playGesture` is fire-and-forget
       * (void), so this returns the id that was *requested*; read `currentGesture()`
       * after a frame for the clip the controller actually resolved to.
       */
      play: (id: string, loop = false) => {
        stageHost?.playGesture?.(id, loop, 'user');
        return id;
      },
      move: (input: { x?: number; z?: number; yaw?: number; jump?: boolean }) =>
        stageHost?.setMoveInput?.(input),
      speed: (speed: number) => stageHost?.setAnalogSpeed?.(speed),
      limits: (limits: Record<string, number>) => stageHost?.setGazeLimits?.(limits),
      pointer: (x: number, y: number) => stageHost?.setPointerNdc?.(x, y),
      /** Arm/disarm the OS-global cursor feed (proves the single-writer guard). */
      external: (on: boolean) => stageHost?.setExternalPointerEnabled?.(on),
      /** Route the next NDC through the external writer (as the main process does). */
      globalPointer: (x: number, y: number) => {
        const host = stageHost as { setExternalPointerNdc?: (x: number, y: number) => void } | null;
        host?.setExternalPointerNdc?.(x, y);
      },
      /**
       * Live avatar stage state: the toggled surface (`vrm` | `image`), the
       * resolved choice, the carousel index + the agent's own picture indices and
       * the picture URL. Lets an Electron CDP client verify the avatar toggle and
       * the multi-picture carousel without a pixel screenshot.
       */
      avatar: () => avatarDebugRef.current,
      /**
       * Drive the **exact** avatar-selection functions the view uses with a
       * synthetic multi-picture agent, so an Electron CDP client can verify the
       * 3D⇄picture toggle and the carousel without a region round-trip.
       * Returns the resolved surface for each mode and the carousel sequence.
       */
      simulateAvatar: (pictureCount: number) => {
        const count = Math.max(1, Math.min(9, Math.floor(pictureCount) || 1));
        const pictures: CompanionProfilePicture[] = Array.from({ length: count }, (_, i) => ({
          url: `https://example.test/agent/${i}.png`,
          primary: i === 0,
          label: `Picture ${i + 1}`,
        }));
        const simChoices = buildAvatarChoices({
          contact: { id: 'sim-contact', name: 'Sim', avatarUrl: 'https://example.test/primary.png', profilePictures: pictures },
          presence: { vrmUrl: 'https://example.test/agent.vrm', vrmAssetId: 'vrm-sim', vrmValidationStatus: 'verified' },
          assets: [],
          localAvatars: null,
        });
        const carousel = pictureChoices(simChoices);
        const vrmStage = resolveCompanionStage(simChoices, {
          mode: 'vrm',
          choiceId: simChoices.find((c) => c.kind === 'vrm')?.id ?? '',
        });
        const pictureStage = resolveCompanionStage(simChoices, { mode: 'image', choiceId: '', pictureIndex: 1 });
        const rotated = cyclePictureIndex(simChoices, 1, 1);
        return {
          pictures: carousel.map((c) => ({ index: c.pictureIndex, url: c.url, label: c.label })),
          showCarousel: carousel.length > 1,
          vrm: vrmStage ? { mode: vrmStage.choice.kind, vrmUrl: vrmStage.vrmUrl } : null,
          picture: pictureStage
            ? { mode: pictureStage.choice.kind, index: pictureStage.choice.pictureIndex, url: pictureStage.imageUrl }
            : null,
          rotatedIndex: rotated,
          allChoiceIds: simChoices.map((c) => c.id),
        };
      },
    };
    (window as unknown as { __nexusCompanion?: typeof api }).__nexusCompanion = api;
    return () => {
      const w = window as unknown as { __nexusCompanion?: unknown };
      if (w.__nexusCompanion === api) delete w.__nexusCompanion;
    };
  }, [stageHost, forcedDebug]);

  // Deliverable 4: WASD / Shift / Space locomotion. The listeners live in a hook
  // so the stage-swap guard (the host owns a `this.controller` method) is
  // unit-testable; `enabled` is false in room mode, where the shared room stage
  // owns the camera build and a companion window must not steer a shared avatar.
  useCompanionLocomotion({
    host: stageHost,
    hostRef: hostGetterRef,
    enabled: !launch.roomId,
  });

  // Cycle status gestures while the agent is working (only when the editor is on).
  // §P6c — pass the live emotion mood so a `worried` / `annoyed` agent does not
  // snap back to `neutral` when its thinking beat ends.
  useAgentStatusMotions({
    host: stageHost as CompanionStageHost | null,
    agentStatus: streaming ? { state: 'thinking' } : null,
    motions: statusMotions,
    enabled: debugEnabled.statusMotions,
    emotionMood: companionState?.presenceMood ?? null,
    defaultMood: companionState?.defaultMood ?? null,
  });

  const apiBaseUrl = connection?.regionUrl ?? '';
  const identity = useMemo<ChatIdentity | null>(
    () =>
      auth.status === 'signed_in'
        ? {
            token: auth.token,
            userId: auth.identity.userId ?? null,
            orgId: auth.identity.orgId ?? null,
            role: auth.identity.role ?? null,
            deviceId: auth.identity.deviceId ?? null,
          }
        : null,
    [auth],
  );

  // Build the chat, hydrate the contact, and pull turns as the session streams.
  useEffect(() => {
    if (!apiBaseUrl || !identity) return;
    let cancelled = false;
    const client = instrumentVoiceCommandClient(
      createDesktopRegionCommandClient({
        apiBaseUrl,
        identity,
        fetchFn: createIpcFetch(),
        fetchAudio: async (url) => {
          const res = await bridge.fetchAudio(url);
          if (!res.ok || !res.base64) return null;
          return `data:${res.contentType || 'audio/mpeg'};base64,${res.base64}`;
        },
      }),
    );
    clientRef.current = client;
    // The companion window is bound to one agent; attribute its STT/TTS calls.
    setVoiceUsageContext({
      agentId: launch.agentId ?? launch.contactId,
      agentName: resolveCompanionLabel(launch.title),
      conversationId: launch.conversationId ?? null,
      source: 'chat',
    });
    const nextChat = createNexusChat({
      client,
      features: { adminPanels: false },
      publicFilesBaseUrl: apiBaseUrl,
    });
    setChat(nextChat);
    const unsubscribe = nextChat.subscribe(() => {
      const state = nextChat.getState();
      setTurns(state.turns);
      setStreaming(Boolean(state.streaming));
      // §P6c — mirror the companion slice so a mood-only change re-renders the
      // stage even though `turns` did not grow.
      setCompanionState(state.companionState ?? null);
    });

    // The launch already carries everything the stage needs (id, title, avatar),
    // so a contact-list failure must never blank the window. Build the fallback
    // contact from the launch and keep the 3D/voice stage mounted; only the
    // transcript binding degrades. A region outage used to unmount the avatar
    // stage for *every* companion window, which read as "all avatars are broken".
    const fallbackContact: ChatContact = {
      id: launch.contactId,
      // Neutral literal, never the raw `contactId`: a region outage must not put
      // an internal id where the agent's name belongs. The contact list enriches
      // this with the real name when it loads.
      name: resolveCompanionLabel(launch.title),
      type: 'agent',
      virtualEmployeeId: launch.virtualEmployeeId ?? undefined,
      agentId: launch.agentId ?? undefined,
      avatarUrl: launch.avatarUrl ?? undefined,
    };
    // Mount the stage immediately from the launch payload; the contact list only
    // enriches it. Waiting on `loadContacts()` meant a slow or failing region left
    // the window on "Starting companion…" with no avatar for as long as the
    // request hung — the dominant "avatars are not spawning" symptom.
    setContact((current) => current ?? fallbackContact);

    void (async () => {
      try {
        await nextChat.loadContacts();
        if (cancelled) return;
        const fromState = findChatContact(nextChat.getState().contacts, launch.contactId);
        setContact(fromState ?? fallbackContact);
      } catch (err) {
        if (cancelled) return;
        // Degrade instead of unmounting the stage: render the agent from the
        // launch payload and surface the failure in the transcript pane.
        setContact(fallbackContact);
        setConversationError(
          err instanceof Error ? err.message : 'could not load contacts',
        );
      }
      if (cancelled) return;
      // Link to the *same* thread the main chat view shows. Binding goes through
      // the shared helper rather than a bare `reopenConversation` (which only
      // flips the server-side status and leaves this window's chat store
      // unbound): it reads the wake's thread, rehydrates it (that is what sets
      // `conversationId` here), and falls back to `openContact` — resuming the
      // contact's latest active thread and creating one only when none exists, so
      // opening a companion never forks a session. This is deliberately separate
      // from contact loading: a link failure degrades to the transcript-less
      // stage instead of blanking the avatar stage.
      try {
        const binding = await bindCompanionThread(nextChat, {
          contactId: launch.contactId,
          conversationId: launch.conversationId,
        });
        if (cancelled) return;
        if (binding.conversationId) setBoundConversationId(binding.conversationId);
        setConversationError(null);
        // Autostart companion: announce the boot once the thread is bound, so the
        // companion visibly comes alive (and can reply with TTS if configured).
        if (launch.pingOnStart && binding.conversationId) {
          void nextChat
            .sendMessage('Client PC just started', {
              conversationId: binding.conversationId,
              ...(launch.forceTts ? { voiceMode: true as const } : {}),
            })
            .catch(() => undefined);
        }
        // A binding that could not load the thread's turns leaves the stage
        // intact; the composer is still bound to a real conversation.
      } catch (err) {
        if (!cancelled) {
          setConversationError(err instanceof Error ? err.message : 'could not open the agent');
        }
      }
    })();

    return () => {
      cancelled = true;
      unsubscribe();
      clientRef.current = null;
    };
  }, [apiBaseUrl, identity, launch.contactId, launch.conversationId, launch.title, launch.virtualEmployeeId, launch.agentId, launch.avatarUrl]);

  // Load the agent's usable avatar catalog (public + verified own uploads) once
  // the client is ready. Failures degrade to the profile image only.
  useEffect(() => {
    if (!clientRef.current || !apiBaseUrl) return;
    let cancelled = false;
    void clientRef.current
      .send('anx.inference.avatar-assets.list', {})
      .then((result) => {
        if (!cancelled) setAssets(unwrapAssets(result));
      })
      .catch(() => {
        if (!cancelled) setAssets([]);
      });
    return () => {
      cancelled = true;
    };
  }, [apiBaseUrl, chat]);

  // Reflect the current pin state from main (covers reopening an existing window).
  useEffect(() => {
    void bridge
      .companionIsAlwaysOnTop(launch.contactId)
      .then((value) => {
        if (typeof value === 'boolean') setOnTop(value);
      })
      .catch(() => undefined);
  }, [launch.contactId]);

  // A wake that resolves to this companion is handed over live (no reload). A
  // `dictate` presentation makes this the STT surface; a voice presentation
  // leaves the realtime call (already running) untouched.
  useEffect(() => {
    // `onBridge` yields a no-op unsubscribe on a preload that predates the
    // channel, so an older main process cannot blank this window.
    const off = onBridge<CompanionPresent>(bridge, 'onCompanionPresent', (payload) => {
      if (payload.contactId !== launch.contactId) return;
      setPresent(payload);
      setDictate(payload.dictate);
      setConversationError(null);
    });
    return () => off();
  }, [launch.contactId]);

  // Single-owner STT election: main broadcasts whether *this* window owns the
  // microphone. A demoted window stops its own capture (ends the realtime call,
  // hides the composer) so several companions never capture at once, while all
  // of them keep rendering their avatars in parallel.
  useEffect(() => {
    const off = onBridge<CompanionSttOwner>(bridge, 'onCompanionSttOwner', (message) => {
      if (message.contactId !== launch.contactId) return;
      setSttPrimary(message.primary);
    });
    return () => off();
  }, [launch.contactId]);

  // A demotion releases the mic: drop the dictation composer and let
  // `VoiceLayout` end any live call (it owns the surface), so this window cannot
  // compete with the new primary while still rendering its avatar.
  useEffect(() => {
    if (sttPrimary) return;
    setDictate(false);
  }, [sttPrimary]);

  const basePresence: ParticipantPresenceV1 | null = useMemo(() => {
    const fromContact = contact ? readPresenceFromProfile(contact) : null;
    const stored = presenceStore.get(launch.contactId) || null;
    return stored ?? fromContact ?? null;
    // `presenceResetKey` forces a re-read after a "Clear avatar".
  }, [contact, launch.contactId, presenceResetKey]);

  /**
   * The agent's own multi-picture set (Deliverable 5). The region exposes
   * `profilePictures[]` on the virtual-employee row; the chat contact list maps
   * only the canonical avatar, so the companion reads it directly for the
   * *this agent* row. Failures degrade to the single-picture path.
   */
  const [profilePictures, setProfilePictures] = useState<CompanionProfilePicture[]>([]);
  useEffect(() => {
    const client = clientRef.current;
    if (!client) return;
    const id = launch.virtualEmployeeId ?? launch.contactId;
    if (!id) return;
    let cancelled = false;
    void client
      .send('anx.ai-agents.virtual-employees.get', { id })
      .then((result) => {
        if (cancelled) return;
        const r = result as Record<string, unknown> | null;
        const data = ((r?.responseObject ?? r?.data ?? r) as Record<string, unknown>) || null;
        if (data) setProfilePictures(parseProfilePictures(data.profilePictures));
      })
      .catch(() => {
        if (!cancelled) setProfilePictures([]);
      });
    return () => {
      cancelled = true;
    };
  }, [launch.virtualEmployeeId, launch.contactId, chat]);

  // This device's own avatar library (Deliverable 2). Read once on mount and
  // refreshed after an import/remove; a preload that predates the feature simply
  // yields `null` and the gallery falls back to its old copy.
  useEffect(() => {
    if (!hasBridgeMethod(bridge, 'localAvatarsList')) return;
    let cancelled = false;
    const read = () => {
      void callBridge<LocalAvatarsConfig | null>(bridge, 'localAvatarsList', null).then((config) => {
        if (!cancelled) setLocalAvatars(config);
      });
    };
    read();
    // The Settings surface can add/remove models and remap agents while this
    // window is open, so re-read on focus — no reload (which would drop the live
    // voice call) and no polling.
    const onFocus = () => read();
    window.addEventListener('focus', onFocus);
    return () => {
      cancelled = true;
      window.removeEventListener('focus', onFocus);
    };
  }, []);

  /**
   * The library avatar mapped to **this** agent wins the initial selection when
   * the user has not explicitly picked a tile in this window. It is deliberately
   * per-contact: several companions can be open and each remembers its own
   * agent's model instead of one global avatar.
   */
  const mappedLocal = useMemo(
    () => mappedLocalAvatar(localAvatars, launch.contactId),
    [localAvatars, launch.contactId],
  );
  const effectiveChoiceId = useMemo(() => {
    if (avatarPref?.choiceId) return avatarPref.choiceId;
    return mappedLocal ? `local:${mappedLocal.id}` : null;
  }, [avatarPref?.choiceId, mappedLocal]);

  const choices: CompanionAvatarChoice[] = useMemo(
    () =>
      buildAvatarChoices({
        // Layer the agent's own multi-picture set over the chat contact (which
        // only carries the canonical avatar) so the carousel sees every picture.
        contact: contact ? { ...contact, profilePictures } : contact,
        presence: basePresence,
        assets,
        localAvatars,
        publicFilesBaseUrl: apiBaseUrl,
      }),
    [contact, profilePictures, basePresence, assets, localAvatars, apiBaseUrl],
  );
  // The mounted stage: honors the stored 3D⇄picture mode, falling back to the
  // library-mapped model when the user has not toggled yet (the D2 default).
  const resolved = useMemo(() => {
    const withMapping: CompanionAvatarPref | null =
      avatarPref ?? (effectiveChoiceId ? { mode: 'vrm', choiceId: effectiveChoiceId } : null);
    // The presence doc remembers the rotated picture index alongside the VRM
    // overwrite; use it when the local avatar pref has none (e.g. a fresh local
    // store that still carries the presence).
    const withPicture =
      withMapping &&
      withMapping.pictureIndex == null &&
      typeof basePresence?.profilePictureIndex === 'number'
        ? { ...withMapping, pictureIndex: basePresence.profilePictureIndex }
        : withMapping;
    return resolveCompanionStage(choices, withPicture);
  }, [choices, avatarPref, effectiveChoiceId, basePresence]);
  const selectionPresence = useMemo(
    () => selectionToPresence(basePresence, resolved),
    [basePresence, resolved],
  );

  /** Persist the pref locally (per contact) and apply the choice's presence. */
  const applyAvatarPref = useCallback(
    (pref: CompanionAvatarPref, choice: CompanionAvatarChoice) => {
      setAvatarPref(pref);
      avatarStore.set(launch.contactId, pref);
      const next = selectionToPresence(basePresence, {
        choice,
        vrmUrl: choice.kind === 'vrm' ? choice.url : null,
        vrmAssetId: choice.kind === 'vrm' ? (choice.assetId ?? null) : null,
        vrmValidationStatus: choice.kind === 'vrm' ? (choice.validationStatus ?? null) : null,
        imageUrl: choice.kind === 'image' ? choice.url : null,
      });
      presenceStore.set(launch.contactId, next);
      // Deliverable 2: a picked library model becomes this agent's remembered
      // mapping (so the gallery highlights it and a reopen restores it). Picking
      // anything else clears the mapping, so it never overrides an explicit pick.
      if (hasBridgeMethod(bridge, 'localAvatarsSetMapping')) {
        const avatarId = choice.local ? (choice.localAvatarId ?? null) : null;
        void callBridge<LocalAvatarsConfig | null>(
          bridge,
          'localAvatarsSetMapping',
          null,
          launch.contactId,
          avatarId,
        ).then((config) => {
          if (config) setLocalAvatars(config);
        });
      }
    },
    [basePresence, launch.contactId],
  );

  const chooseAvatar = useCallback(
    (choice: CompanionAvatarChoice) => {
      const pref: CompanionAvatarPref = { mode: choice.kind, choiceId: choice.id };
      if (typeof choice.pictureIndex === 'number') pref.pictureIndex = choice.pictureIndex;
      applyAvatarPref(pref, choice);
      setGalleryOpen(false);
    },
    [applyAvatarPref],
  );

  /**
   * Clear this agent's avatar selection and revert to the **app's shipped
   * default** avatar (the sample VRM), not the agent's own configured VRM or the
   * first local-library tile. Drops the per-agent mapping and the local pref,
   * pins the shipped default in presence, and selects it so the stage does not
   * fall through to `xeni`/the first library model.
   */
  const clearAvatar = useCallback(() => {
    const pref: CompanionAvatarPref = { mode: 'vrm', choiceId: 'presence:vrm' };
    setAvatarPref(pref);
    avatarStore.set(launch.contactId, pref);
    presenceStore.set(
      launch.contactId,
      selectionToPresence(basePresence, {
        choice: { id: 'presence:vrm', kind: 'vrm', label: 'App default', url: SHIPPED_DEFAULT_VRM },
        vrmUrl: SHIPPED_DEFAULT_VRM,
        vrmAssetId: null,
        vrmValidationStatus: null,
        imageUrl: null,
      }),
    );
    setPresenceResetKey((key) => key + 1);
    // Drop the mapping optimistically so the stage reverts immediately, instead
    // of waiting for the IPC round-trip below.
    setLocalAvatars((prev) => {
      if (!prev || !(launch.contactId in prev.contactMappings)) return prev;
      const contactMappings = { ...prev.contactMappings };
      delete contactMappings[launch.contactId];
      return { ...prev, contactMappings };
    });
    if (hasBridgeMethod(bridge, 'localAvatarsSetMapping')) {
      void callBridge<LocalAvatarsConfig | null>(
        bridge,
        'localAvatarsSetMapping',
        null,
        launch.contactId,
        null,
      ).then((config) => {
        if (config) setLocalAvatars(config);
      });
    }
    setGalleryOpen(false);
  }, [basePresence, launch.contactId]);

  /**
   * The avatar button: flip between the 3D stage and the agent's profile
   * picture. The chosen *surface* is remembered per contact; toggling back to 3D
   * restores the last model rather than dropping to the first tile.
   */
  const toggleAvatarMode = useCallback(() => {
    if (!resolved) return;
    if (resolved.choice.kind === 'image') {
      // Picture → 3D: restore the last VRM (or the library mapping / first model).
      const vrmChoice =
        choices.find((c) => c.id === avatarPref?.choiceId && c.kind === 'vrm') ??
        (effectiveChoiceId ? choices.find((c) => c.id === effectiveChoiceId && c.kind === 'vrm') : undefined) ??
        choices.find((c) => c.kind === 'vrm');
      if (!vrmChoice) return; // no model available — stay on the picture
      applyAvatarPref({ mode: 'vrm', choiceId: vrmChoice.id }, vrmChoice);
      return;
    }
    // 3D → picture: prefer the current carousel index, else the primary picture.
    const carousel = resolveCarouselChoice(choices, avatarPref?.pictureIndex);
    const picture =
      carousel ??
      choices.find((c) => c.kind === 'image' && typeof c.pictureIndex === 'number') ??
      choices.find((c) => c.kind === 'image');
    if (!picture) return; // no picture at all — keep the 3D stage
    const pref: CompanionAvatarPref = { mode: 'image', choiceId: picture.id };
    if (typeof picture.pictureIndex === 'number') pref.pictureIndex = picture.pictureIndex;
    applyAvatarPref(pref, picture);
  }, [resolved, choices, avatarPref?.choiceId, avatarPref?.pictureIndex, effectiveChoiceId, applyAvatarPref]);

  /** Rotate the picture carousel (only meaningful with >1 agent picture). */
  const rotateAvatarPicture = useCallback(
    (step: number) => {
      const current = avatarPref?.pictureIndex ?? resolveCarouselChoice(choices, null)?.pictureIndex ?? 0;
      const nextIndex = cyclePictureIndex(choices, current, step);
      const picture = choices.find((c) => c.kind === 'image' && c.pictureIndex === nextIndex);
      if (!picture) return;
      applyAvatarPref({ mode: 'image', choiceId: picture.id, pictureIndex: nextIndex }, picture);
    },
    [avatarPref?.pictureIndex, choices, applyAvatarPref],
  );

  const togglePin = useCallback(() => {
    const next = !onTop;
    setOnTop(next);
    void bridge.companionSetAlwaysOnTop(launch.contactId, next).then((applied) => {
      if (typeof applied === 'boolean') setOnTop(applied);
    });
  }, [onTop, launch.contactId]);

  // Fullscreen toggle: the whole companion window (browser Fullscreen API). The
  // document-level `fullscreenchange` listener keeps the button in sync when the
  // user leaves fullscreen with Esc or an OS shortcut.
  const toggleFullscreen = useCallback(() => {
    const doc = document;
    if (doc.fullscreenElement) {
      void doc.exitFullscreen?.().catch(() => undefined);
    } else {
      void doc.documentElement.requestFullscreen?.().catch(() => undefined);
    }
  }, []);

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    onChange();
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  // Right-click anywhere on the scene surface opens the companion menu at the
  // cursor instead of the browser context menu.
  const openSceneMenu = useCallback(
    (e: ReactMouseEvent) => {
      e.preventDefault();
      const anchor = { x: e.clientX, y: e.clientY };
      setMenuAnchor(anchor);
      dispatchMenu({ type: 'open', ...anchor });
    },
    [],
  );
  const closeSceneMenu = useCallback(() => dispatchMenu({ type: 'close' }), []);

  // Reset the avatar to its idle rest pose. Routed through the live stage host so
  // it works for both the flat stage and the shared room scene.
  const resetPose = useCallback(() => {
    const host = hostGetterRef.current;
    if (!host?.resetPose) return;
    host.resetPose('menu');
  }, []);

  const onMenuAction = useCallback(
    (action: CompanionMenuAction) => {
      switch (action) {
        case 'avatars':
          setGalleryOpen(true);
          break;
        case 'reset-pose':
          resetPose();
          break;
        case 'motion-feed':
        case 'gestures':
        case 'status-motions':
          // Deliverable 3: these open as their own windows, scoped to this
          // contact's agent, instead of docking inside the companion.
          void callBridge<{ contactId: string } | null>(bridge, 'companionOpenTool', null, {
            tool: action as CompanionToolId,
            contactId: launch.contactId,
            // A human name for the tool-window title; `null` (not an id) when the
            // agent is not resolved yet, so the window falls back to its literal.
            agentName: resolveCompanionLabelOrNull(...companionLabelCandidates(launch, contact?.name)),
            // The tool window resolves the *same* live session as this companion,
            // so the conversation binding is carried through instead of leaving the
            // window to guess which thread it belongs to.
            conversationId: launch.conversationId ?? null,
            agentId: launch.agentId ?? null,
            virtualEmployeeId: launch.virtualEmployeeId ?? null,
          });
          break;
      }
    },
    [
      resetPose,
      launch.contactId,
      launch.title,
      launch.roomId,
      launch.roomTitle,
      launch.conversationId,
      launch.agentId,
      launch.virtualEmployeeId,
      contact?.name,
    ],
  );

  // Deliverable 3: main tells us which of our tool windows are open, so the
  // companion only runs the state-relay loop while a window is listening and the
  // menu can show each tool row's live state.
  useEffect(() => {
    const off = onBridge<{ contactId: string; open: boolean; tools?: string[] }>(
      bridge,
      'onCompanionToolPresence',
      (presence) => {
        if (!presence || presence.contactId !== launch.contactId) return;
        const tools = (presence.tools ?? []) as CompanionToolId[];
        setOpenTools(tools);
        setToolWindowsOpen(Boolean(presence.open));
      },
    );
    return () => off();
  }, [launch.contactId]);

  // Deliverable 3: a status-motions edit made in a detached tool window is relayed
  // back here — the window that owns the agent's session persists + applies it.
  useEffect(() => {
    const off = onBridge<{ contactId: string; statusMotions: Record<string, unknown> | null }>(
      bridge,
      'onCompanionToolSync',
      (sync) => {
        if (!sync || sync.contactId !== launch.contactId) return;
        const next = parseStatusMotions(sync.statusMotions);
        setStatusMotions(next);
        const profile = presenceStore.get(launch.contactId);
        if (profile) {
          presenceStore.set(launch.contactId, {
            ...profile,
            settings: {
              ...(profile.settings ?? {}),
              status_motions: serializeStatusMotions(next),
            },
          });
        }
      },
    );
    return () => off();
  }, [launch.contactId]);

  // Deliverable 3: turn metadata for the next outbound companion turn — where the
  // avatar stands now. Read at send time (see `CompanionComposer.getTurnContext`)
  // so a turn carries the live pose, and shape it as a `browserContext` block the
  // chat call already forwards.
  const getTurnContext = useCallback((): Record<string, unknown> | undefined => {
    const host = hostGetterRef.current;
    if (!host?.getPoseFeedback) return undefined;
    const pose = normalizePoseContext(host.getPoseFeedback(), launch.contactId);
    return poseToBrowserContext(pose);
  }, [launch.contactId]);

  // A wake may resolve a different (latest active) conversation than the one this
  // window opened with; follow it so the composer sends to the right thread.
  // Binding through the helper (rehydrate under the target id) is what actually
  // sets this window's `conversationId` — `reopenConversation` alone only touched
  // the server-side status, which left the composer unbound and produced
  // "No conversation or room to send to" on the next send.
  useEffect(() => {
    const conversationId = present?.conversationId ?? null;
    if (!conversationId || !chat) return;
    if (conversationId === boundConversationId) return;
    let cancelled = false;
    void bindCompanionThread(chat, {
      contactId: launch.contactId,
      conversationId,
    })
      .then((binding) => {
        if (cancelled) return;
        if (binding.conversationId) setBoundConversationId(binding.conversationId);
        setConversationError(null);
      })
      .catch((err) => {
        if (cancelled) return;
        setConversationError(err instanceof Error ? err.message : 'could not resume the conversation');
      });
    return () => {
      cancelled = true;
    };
  }, [present?.conversationId, present?.token, chat, launch.contactId, boundConversationId]);

  const preview = latestTranscriptPreview(turns);
  /**
   * The room's live name once its roster loads (Deliverable: room companions are
   * named after the room). Seeded from the launch hint and enriched by
   * {@link CompanionRoomStage}, so a room opened before the name was known still
   * ends up titled with the room.
   */
  const [roomTitle, setRoomTitle] = useState<string | null>(launch.roomTitle ?? null);
  /**
   * Adopt the room's name once the roster resolves it. Stable identity so the
   * room stage's report effect does not re-run on every render; an already-known
   * name is never replaced by a later (or missing) one.
   */
  const applyRoomTitle = useCallback((title: string | null) => {
    if (!title) return;
    setRoomTitle((current) => current ?? title);
  }, []);
  /**
   * Header label, following the shared precedence exactly (never a second rule):
   * the room's own name for a room companion, else the launch title (only ever a
   * human name — a raw id is dropped at hash build/parse), then the live contact
   * name, then the neutral literal. Ordered through {@link companionLabelCandidates}
   * so main's OS caption and this header can never disagree about what the window
   * is called.
   */
  const agentName = resolveCompanionLabel(
    ...companionLabelCandidates(
      { roomId: launch.roomId, roomTitle, title: launch.title },
      contact?.name,
    ),
  );
  /**
   * The same label, but `null` when all that is available is the neutral floor
   * literal. Handed to the tool relay (and used for the OS caption report) so the
   * literal `Companion` is never mistaken for a name.
   */
  const reportableAgentName = isReportableCompanionLabel(agentName) ? agentName : null;
  /**
   * Report the resolved label to main so the OS window caption follows the live
   * session, not just the one-shot launch hint. Without this a companion opened
   * before its contact/room resolved would keep `Nexus Companion` in the title bar
   * forever. The report only carries *candidates*: main re-applies the shared
   * id-shape rule and ignores a report that resolves nothing, so this can never
   * downgrade a good name. Re-runs as `contact`/room data fills in.
   */
  useEffect(() => {
    // Only *reportable* candidates are sent: the fallback contact's neutral literal
    // (`Companion`) is not a name, and reporting it would only set the OS caption
    // to `Nexus · Companion`. The helper is shared with main so the two agree.
    const titles = companionLabelCandidates(
      { roomId: launch.roomId, roomTitle, title: launch.title },
      contact?.name,
    ).filter((value) => isReportableCompanionLabel(value));
    if (titles.length === 0) return;
    void callBridge<boolean>(bridge, 'companionSetTitle', false, {
      contactId: launch.contactId,
      titles,
    } satisfies CompanionTitleReport);
  }, [launch.contactId, launch.title, launch.roomId, roomTitle, contact?.name]);
  const isImageAvatar = resolved?.choice.kind === 'image';
  // The agent's own multi-picture set, for the carousel control (only shown when
  // there is more than one picture to rotate through).
  const carouselPictures = useMemo(() => pictureChoices(choices), [choices]);
  const showCarousel = isImageAvatar && carouselPictures.length > 1;
  // Publish the live avatar snapshot for the dev debug handle (`?companionDebug=1`).
  avatarDebugRef.current = {
    mode: resolved?.choice.kind ?? null,
    choiceId: resolved?.choice.id ?? null,
    pictureIndex: resolved?.choice.pictureIndex ?? avatarPref?.pictureIndex ?? null,
    pictureUrl: resolved?.imageUrl ?? null,
    vrmUrl: resolved?.vrmUrl ?? null,
    pictures: carouselPictures.map((c) => ({ index: c.pictureIndex, url: c.url })),
    showCarousel,
  };
  const carouselPosition = useMemo(() => {
    if (!showCarousel) return 0;
    const current = resolved?.choice.pictureIndex ?? avatarPref?.pictureIndex ?? 0;
    const idx = carouselPictures.findIndex((c) => c.pictureIndex === current);
    return (idx < 0 ? 0 : idx) + 1;
  }, [showCarousel, resolved?.choice.pictureIndex, avatarPref?.pictureIndex, carouselPictures]);
  // The composer is the STT surface when a wake handed dictation here and the
  // realtime call is not live (voice mode owns the capture). A window that does
  // not own the mic never shows the composer, so captures never compete. The
  // gate lives in `showsDictationStrip` so the wake → strip contract is pinned by
  // a unit test instead of only by this expression.
  const showComposer = showsDictationStrip({ dictate, sttPrimary, voiceActive: voiceStatus.active });
  /**
   * Deliverable 4: whether this companion's window can be **steered** by the
   * keyboard (flat walkable scene with scene mode on). Only then do WASD/Shift/
   * Space mean anything, so the on-screen hint is shown only here.
   *
   * Room mode is deliberately excluded: the shared room stage drives its
   * occupants through `ClusterRoomViewer` (the build/party camera), so a single
   * companion window must not steer a shared avatar — and the 3D<->picture
   * toggle is inert there for the same reason (the room, not one agent's choice,
   * owns the render). This mirrors `useCompanionLocomotion`'s `enabled`.
   */
  const walkable = !launch.roomId && debugEnabled.sceneMode && !isImageAvatar;

  return (
    <MotionFeedProvider host={stageHost}>
    <div style={shell}>
      <header style={bar}>
        <strong style={{ fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {agentName}
        </strong>
        <span style={voiceBadge} title="Companion opens in voice mode">
          <span aria-hidden>{voiceStatus.active ? '🎙' : '🔈'}</span>
          {voiceStatus.active ? 'voice live' : 'voice mode'}
        </span>
        {speakState.speaking || voiceActivity.speaking ? (
          <span style={voiceBadge} title="The agent is speaking right now">
            <span aria-hidden>🔊</span>
            speaking
          </span>
        ) : null}
        {launch.roomId ? (
          <span style={voiceBadge} title="This room shows every agent together in one shared scene">
            <span aria-hidden>👥</span>
            shared scene
          </span>
        ) : null}
        {!sttPrimary ? (
          <span
            style={{ ...voiceBadge, borderColor: '#6b5a2a', color: 'var(--nx-warning, #ffd479)' }}
            title="Another companion window owns the microphone. Focus it or say its wake word to take over."
          >
            <span aria-hidden>🎙</span>
            mic elsewhere
          </span>
        ) : null}
        <span style={{ flex: 1 }} />
        {resolved ? (
          <button
            type="button"
            style={iconBtn(isImageAvatar)}
            aria-label={isImageAvatar ? 'Show the 3D avatar' : 'Show the profile picture'}
            title={isImageAvatar ? 'Switch to the 3D avatar' : 'Switch to the profile picture'}
            onClick={toggleAvatarMode}
          >
            <span aria-hidden>{isImageAvatar ? '🧍' : '🖼'}</span>
          </button>
        ) : null}
        <button
          type="button"
          style={chatOpen ? btnActive : btn}
          aria-label="Expand chat"
          title={chatOpen ? 'Collapse chat' : 'Expand chat'}
          onClick={() => setChatOpen((open) => !open)}
        >
          {chatOpen ? 'Chat ▾' : 'Chat ▴'}
        </button>
        <button
          type="button"
          style={iconBtn(onTop)}
          aria-label="Always on top"
          title={onTop ? 'Unpin from top' : 'Keep on top'}
          onClick={togglePin}
        >
          <span aria-hidden>{onTop ? '📌' : '📍'}</span>
        </button>
        <button
          type="button"
          style={iconBtn(fullscreen)}
          aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          title={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          onClick={toggleFullscreen}
        >
          <FullscreenGlyph exit={fullscreen} />
        </button>
        <button
          type="button"
          style={btn}
          aria-label="Close companion"
          onClick={() => void bridge.companionClose(launch.contactId)}
        >
          Close
        </button>
      </header>

      {galleryOpen ? (
        <CompanionAvatarGallery
          choices={choices}
          resolved={resolved}
          onChoose={chooseAvatar}
          onClear={clearAvatar}
          onClose={() => setGalleryOpen(false)}
          onOpenSettings={() => void callBridge<boolean>(bridge, 'openSettings', false)}
          onLibraryChange={setLocalAvatars}
        />
      ) : null}

      {/* The 3D/voice stage stays mounted across chat collapse/expand so the
          live voice session is never torn down. Expanding reveals the
          transcript pane beside it — the chat-app "view" axis is not used here
          because `VoiceLayout`'s layout is mount-only state (a re-render would
          not switch panes and remounting would drop the call). */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: chatOpen ? 'row' : 'column',
        }}
      >
        <div
          // Right-clicking the scene surface opens the companion menu (avatar
          // controls + Reset pose) instead of the browser context menu.
          onContextMenu={openSceneMenu}
          style={{
            flex: chatOpen ? '0 0 60%' : 1,
            minWidth: 0,
            minHeight: 0,
            // Flex column so the voice surface's `flex: 1` chain (voice →
            // pane → avatar pane → canvas) gets a definite height. As a plain
            // block this wrapper let the 3D pane collapse to content height.
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
          }}
        >
          {!identity ? (
            <p style={{ padding: 24, color: 'var(--nx-text-secondary, #9aa7b5)' }}>Sign in from the main window.</p>
          ) : !chat || !contact ? (
            <p style={{ padding: 24, color: 'var(--nx-text-secondary, #9aa7b5)' }}>Starting companion…</p>
          ) : (
            <VoiceLayout
              // Remount when the target contact changes so the voice session
              // re-auto-starts against the right agent. VoiceLayout gates
              // `autoStart` on `contact` being a resolved agent, so the
              // fail-fast "Open an agent conversation…" path never fires on a
              // cold open.
              key={contact.id}
              chat={chat}
              client={clientRef.current}
              contact={contact}
              conversationId={boundConversationId}
              turns={turns}
              streaming={streaming}
              presence={selectionPresence}
              autoVoice={autoVoice}
              onToggleAutoVoice={toggleAutoVoice}
              voiceInterruptPolicy={voiceModes.interruptOnSend}
              theme={desktopTheme.baseMode}
              // A group/meeting room renders the shared multi-agent scene as the
              // stage; otherwise a gallery image selection overrides the 3D
              // canvas with the profile image and a VRM selection lets
              // VoiceAvatarCanvas render it.
              avatarSlot={
                launch.roomId && identity && chat && contact ? (
                  <CompanionRoomStage
                    roomId={launch.roomId}
                    theme={desktopTheme.baseMode}
                    // The room roster keys occupants by participant id, which may
                    // be the agent id or the VE id rather than the contact id.
                    focusIds={[launch.contactId, launch.agentId, launch.virtualEmployeeId]}
                    // Enrich the room's own name once the roster loads, so a room
                    // companion opened before the name was known is titled with the
                    // room (never one occupant's name).
                    onRoomTitle={applyRoomTitle}
                    onRoomReady={(room, occupantId) => {
                      // `CompanionSceneHost` satisfies the stage-host contract at
                      // runtime (the tool pack only calls these methods); its
                      // `setMood` narrows `source` to `CharacterActionSource`,
                      // which is a strict subset of the host's `string`.
                      setRoomHost(
                        room && occupantId
                          ? (createCompanionSceneHost(room, occupantId) as unknown as CompanionStageHost)
                          : null,
                      );
                    }}
                  />
                ) : isImageAvatar && resolved?.imageUrl ? (
                  <CachedAvatarImage
                    src={resolved.imageUrl}
                    alt={agentName}
                    // The avatar-only stage forces `width/height: 100%` on its
                    // child, so `object-fit: contain` is what keeps the picture's
                    // aspect ratio when the window is resized.
                    style={{
                      maxHeight: '100%',
                      maxWidth: '100%',
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      borderRadius: 12,
                    }}
                    fallback={'🎙️'}
                  />
                ) : undefined
              }
              initialLayout="avatar"
              splitAxis="vertical"
              autoStart={launch.autoStart !== false}
              // A group room is a shared scene (below), not the flat walkable
              // stage; the room viewer owns its own 3D stage.
              sceneMode={!launch.roomId && debugEnabled.sceneMode}
              // The wake engine is owned by the main window; the companion never
              // shows the (always "off") wake chip, and only the elected window
              // may capture the microphone.
              hideWakeIndicator
              captureEnabled={sttPrimary}
              speakFallback={speakFallback}
              chunkingConfig={chunkingConfig}
              // The main chat owns auto-speak (one TTS/playback source). This
              // window mirrors its audio muted for the avatar lip-sync instead of
              // starting a second queue, so the reply is never spoken twice.
              autoSpeak={false}
              mirrorPlayback
              onOpenVoiceSettings={() => void callBridge<boolean>(bridge, 'openSettings', false, 'voice')}
              onAvatarHost={(host: CompanionStageHost | null) => setAvatarHost(host)}
              onVoiceState={(state: { active: boolean; muted: boolean; status: string; errorMessage: string | null }) =>
                setVoiceStatus({ active: state.active, status: state.status })
              }
              // Drive the room avatar's mouth from the TTS/WebRTC audio stream.
              // Scoped to the bound agent by VoiceLayout, so a second agent's
              // stream never animates the wrong face.
              onPlaybackStream={handlePlaybackStream}
              // Live speaking indicator + subtitle text for the companion window.
              onSpeakState={handleSpeakState}
            />
          )}
        </div>
        {walkable && stageHost?.setMoveInput ? (
          // Deliverable 4: the 3D scene is keyboard-drivable here. The hint is
          // pointer-events:none so it never eats a scene click / right-click.
          <div style={locomotionHint} aria-hidden>
            <kbd style={kbd}>W</kbd>
            <kbd style={kbd}>A</kbd>
            <kbd style={kbd}>S</kbd>
            <kbd style={kbd}>D</kbd>
            <span style={{ margin: '0 4px' }}>walk</span>
            <kbd style={kbd}>Shift</kbd>
            <span style={{ margin: '0 4px' }}>run</span>
            <kbd style={kbd}>Space</kbd>
            <span>jump</span>
          </div>
        ) : null}
        {showCarousel ? (
          // Multi-picture carousel (Deliverable 5): rotate the agent's own
          // profile pictures when it has more than one. The selected index is
          // remembered per contact, like the model/picture mode.
          <div style={carouselBar} role="group" aria-label="Profile pictures">
            <button
              type="button"
              style={btn}
              aria-label="Previous picture"
              onClick={() => rotateAvatarPicture(-1)}
            >
              ‹
            </button>
            <span style={{ ...carouselCount, fontSize: 11 }}>
              {carouselPosition} / {carouselPictures.length}
            </span>
            <button
              type="button"
              style={btn}
              aria-label="Next picture"
              onClick={() => rotateAvatarPicture(1)}
            >
              ›
            </button>
          </div>
        ) : null}
        {chatOpen && chat ? (
          <div
            data-testid="companion-transcript"
            style={{
              flex: '1 1 40%',
              minWidth: 0,
              minHeight: 0,
              display: 'flex',
              flexDirection: 'column',
              borderLeft: '1px solid var(--nx-border-soft, #1e2731)',
              background: 'var(--nx-bg-deep, #0b0f14)',
            }}
          >
            <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '10px 12px' }}>
              {conversationError ? (
                <p style={{ fontSize: 12, color: 'var(--nx-warning, #fbbf24)', margin: 0 }}>
                  Could not link the shared conversation: {conversationError}. The avatar and voice
                  surfaces still work; reopen from the main chat to restore the transcript.
                </p>
              ) : (
                <ThreadView
                  turns={turns}
                  streaming={streaming}
                  chat={chat}
                  // The thread this window bound to (not `contact && store`): a
                  // contact row can legitimately be missing (cold open, failed
                  // contact fetch) while the launch already carries a valid
                  // conversation, and the store read raced the binding. Passing
                  // null there made the threaded tools and the send preflight see
                  // no address at all.
                  conversationId={boundConversationId}
                  empty="Transcript will appear here."
                />
              )}
            </div>
          </div>
        ) : null}
      </div>

      {showComposer ? (
        <CompanionComposer contactId={launch.contactId} getTurnContext={getTurnContext} />
      ) : null}

      {!chatOpen && preview ? (
        <div
          style={{
            padding: '6px 12px',
            borderTop: '1px solid var(--nx-border-soft, #1e2731)',
            background: 'var(--nx-bg, #0f141a)',
            fontSize: 11,
            color: 'var(--nx-text-secondary, #9aa7b5)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            flexShrink: 0,
          }}
          title={preview}
        >
          {preview}
        </div>
      ) : null}

      {/* Deliverable 3: the debug tool panels are no longer docked here — they
          open as their own per-agent windows. This relay keeps the owning
          companion streaming live state (status motions, loaded gestures, action
          feed) to those windows only while one is listening. */}
      <CompanionToolRelay
        contactId={launch.contactId}
        active={toolWindowsOpen}
        statusMotions={statusMotions}
        getGestures={() => hostGetterRef.current?.listGestures?.() ?? []}
        // The resolved agent name, so a tool window opened before the name was
        // known can title itself (and be re-titled in the OS caption) instead of
        // showing the bare tool label forever. `null` (not the floor literal) when
        // nothing human-readable exists yet.
        agentName={reportableAgentName}
      />

      {menu.open ? (
        <SceneMenuAnchorContext.Provider value={menuAnchor}>
          <SceneContextMenu
            debugEnabled={debugEnabled}
            open={{
              galleryOpen,
              // A tool row shows as active when that tool's own window is open.
              motionFeedOpen: openTools.includes('motion-feed'),
              gestureTestOpen: openTools.includes('gestures'),
              statusMotionsOpen: openTools.includes('status-motions'),
            }}
            poseResetAvailable={Boolean(stageHost?.resetPose)}
            onAction={onMenuAction}
            onClose={closeSceneMenu}
          />
        </SceneMenuAnchorContext.Provider>
      ) : null}
    </div>
    </MotionFeedProvider>
  );
}

/**
 * Fullscreen toggle glyph. Inline SVG rather than an emoji/symbol so it renders
 * identically across platforms and stays crisp at the compact 22px button size.
 * `exit` swaps the corner arrows inward (contract) for outward (expand).
 */
function FullscreenGlyph({ exit }: { exit: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
    >
      {exit ? (
        // Contract: corner brackets pulled inward (Minimize).
        <path d="M4.5 1.5 V4.5 H1.5 M7.5 1.5 V4.5 H10.5 M4.5 10.5 V7.5 H1.5 M7.5 10.5 V7.5 H10.5" />
      ) : (
        // Expand: corner brackets pushed outward (Maximize).
        <path d="M1.5 4.5 V1.5 H4.5 M7.5 1.5 H10.5 V4.5 M1.5 7.5 V10.5 H4.5 M10.5 7.5 V10.5 H7.5" />
      )}
    </svg>
  );
}

/**
 * Tool-state relay (Deliverable 3). Runs inside the `MotionFeedProvider` so it
 * can read the live action feed, and mirrors this agent's stage into its own
 * detached tool windows while any is open.
 *
 * The gestures are read straight off the live host each tick; the action feed
 * comes from the provider (its events update every action, so an effect keyed on
 * them republishes immediately rather than on a poll). Publishing stops when the
 * last tool window closes, so an idle companion does no periodic work.
 */
function CompanionToolRelay({
  contactId,
  active,
  statusMotions,
  getGestures,
  agentName,
}: {
  contactId: string;
  active: boolean;
  statusMotions: StatusMotionMap;
  getGestures: () => string[];
  /** The resolved agent label, pushed so a tool window can title itself. */
  agentName?: string | null;
}) {
  const feed = useMotionFeed();
  // A tool window has no session of its own, so this companion is the only surface
  // that can tell it the agent's name once it resolves: `agentName` rides the
  // tool snapshot, and the tool window re-titles itself from it.
  useEffect(() => {
    if (!active) return;
    void callBridge<boolean>(bridge, 'companionToolPublish', false, {
      contactId,
      statusMotions: serializeStatusMotions(statusMotions),
      gestures: getGestures(),
      actionFeed: feed.events,
      agentName: agentName ?? null,
    });
    // `feed.events` is a fresh array per event, so this republishes on every
    // action without a timer; `statusMotions` publishes on an edit too. The
    // gestures are read through the getter so a stage swap is reflected live.
  }, [active, contactId, statusMotions, getGestures, feed.events, agentName]);
  return null;
}
