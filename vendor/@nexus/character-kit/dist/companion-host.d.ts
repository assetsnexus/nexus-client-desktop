import type { CharacterController } from './controller.js';
import { AnimationDirector, type DirectorOptions } from './animation-director.js';
import type { CharacterActionEvent, CharacterActionSource } from './action-feed.js';
import type { ClothesOverlayPiece } from './clothes-transform.js';
import type { CharacterOptions, GestureManifest, LoadedGestureInfo, ToolResult } from './types.js';
import { type InlineTagCatalog, type ParsedInlineTags } from './inline-tags.js';
import { type GazeLimits } from './gaze.js';
import type { MoveInput } from './locomotion.js';
import type { WalkTrailOptions } from './walk-trail.js';
import { type EmbodimentFace, type EmbodimentProfileV1, type EmbodimentRoutineName } from './embodiment-profile.js';
import { type InteractionAckOptions } from './interaction-ack.js';
import type { AvatarAssetValidationStatus } from './avatar-asset-gate.js';
import { type AvatarAssetLoadProgress, type AvatarAssetLoadProgressListener } from './load-progress.js';
import type { RendererStatus, RendererStatusListener } from './renderer-resilience.js';
/**
 * Where the gesture catalogue came from. `procedural` means no manifest was
 * provided (or it failed) and the built-in fallback clips are driving presence —
 * the avatar is still lively, but there are no authored VRMA gestures.
 */
export type GesturePackStatus = 'loading' | 'loaded' | 'procedural' | 'failed';
export type CompanionClothesInput = {
    id?: string;
    ids?: string[];
    overlayPieces?: ClothesOverlayPiece[];
};
export type CompanionLoadOptions = {
    vrmUrl: string;
    /** Absolute URL to gesture manifest (JSON). Gesture entry URLs are rewritten relative to its directory. */
    gestureManifestUrl?: string;
    mood?: string;
    clothes?: CompanionClothesInput;
    pointerLook?: boolean;
    bodyFollowCamera?: boolean;
    gazeLimits?: Partial<GazeLimits>;
    presence?: DirectorOptions['presence'];
    /** Catalog gate for `vrmUrl` when not previewing. */
    validationStatus?: AvatarAssetValidationStatus | string | null;
    /**
     * Owner-local studio preview: allow unverified / pending VRM+VRMA loads.
     * SceneRoom occupant loads for other participants must not set this.
     */
    previewUnverified?: boolean;
};
export type CompanionHostOptions = CharacterOptions & {
    logger?: Pick<Console, 'info' | 'warn' | 'error'>;
    agentId?: string;
};
/**
 * Framework-agnostic companion session: CharacterController + AnimationDirector
 * with the same boot sequence as the playground (VRM → gesture pack → idle → presence).
 * Use from Vue, React, or tests — do not clone playground UI into apps.
 */
export declare class CompanionHost {
    readonly controller: CharacterController;
    readonly director: AnimationDirector;
    private readonly logger;
    private disposed;
    private loadedUrl;
    private unsubLoco;
    private unsubUser;
    private readonly interactionAck;
    private readonly standIn;
    private lastUserLogAt;
    private loadProgress;
    private readonly loadProgressListeners;
    private embodiment;
    private embodimentFace;
    private seededMoodIds;
    private gesturePackStatus;
    private readonly gesturePackStatusListeners;
    constructor(canvas: HTMLCanvasElement, options?: CompanionHostOptions);
    getPresence(): import("./idle-presence.js").IdlePresenceDirector;
    /** Switch the stage background/grid/lights (dark ↔ light). */
    setTheme(value: Parameters<CharacterController['setTheme']>[0]): void;
    getTheme(): import("./scene-theme.js").Nexus3DTheme;
    /**
     * Subscribe to WebGL renderer status (`ok` | `lost` | `restored` | `failed`).
     * Optional and additive: hosts that ignore it keep today's behaviour. Returns
     * an unsubscribe function.
     */
    onRendererStatus(handler: RendererStatusListener): () => void;
    /** Current renderer status (`{ state: 'ok' }` when all is well). */
    getRendererStatus(): RendererStatus;
    onAction(listener: (ev: CharacterActionEvent) => void): () => void;
    getLoadProgress(): AvatarAssetLoadProgress;
    onLoadProgress(listener: AvatarAssetLoadProgressListener): () => void;
    private setLoadProgress;
    pushAction(op: string, label: string, source: CharacterActionSource, detail?: string): void;
    private logUserThrottled;
    private bindUserFeed;
    /**
     * Load (or reload) avatar + gestures + clothes, then start ambient presence.
     */
    load(opts: CompanionLoadOptions): Promise<void>;
    /** How the current gesture catalogue was sourced (procedural vs manifest). */
    getGesturePackStatus(): GesturePackStatus;
    onGesturePackStatus(listener: (status: GesturePackStatus) => void): () => void;
    /**
     * Execute one character tool call (character_* / locomotion / scene_*)
     * through the AnimationDirector: it dispatches to the controller, records the
     * action on the motion feed, applies generation cancellation, and awaits
     * locomotion arrival so the model gets the real result. This is the single
     * entry point the desktop client-tool pack uses, so the routing lives here
     * rather than being re-derived per host.
     */
    runToolCall(name: string, args?: Record<string, unknown>): Promise<ToolResult>;
    /** Synchronous transform-only path (no timeline / action-feed entry). */
    applyToolCall(name: string, args?: Record<string, unknown>): ToolResult;
    private setGesturePackStatus;
    setClothes(clothes?: CompanionClothesInput): Promise<void>;
    setMood(mood: string, source?: CharacterActionSource, detail?: string): boolean;
    playGesture(id: string, loop?: boolean, source?: CharacterActionSource, detail?: string, timeScale?: number, sceneTarget?: string): void;
    setAgentId(agentId?: string): void;
    /**
     * Reset the avatar to its idle rest pose: halt any clip that is still holding
     * weight (an interrupted gesture, a stuck sit rest) and restart idle. The
     * companion's "Reset pose" action and the auto-recovery guard both land here.
     */
    resetPose(reason?: string): void;
    setInteractionAck(partial: Partial<InteractionAckOptions>): void;
    getInteractionAck(): InteractionAckOptions;
    /**
     * Convenience for the avatar setting: enable/disable the click nod and pick the
     * gesture. Pass `enabled: false` to silence click acks without losing the
     * configured gesture id.
     */
    setClickAck(opts: {
        enabled?: boolean;
        gesture?: string;
    }): InteractionAckOptions;
    setInteractionAckActive(active: boolean): void;
    private playAckGesture;
    /** Build catalog from the loaded VRM + gesture pack (falls back to defaults). */
    inlineTagCatalog(): InlineTagCatalog;
    /**
     * Parse compact `[walk:…]` / `[mood:…]` cues from assistant text and run them
     * on the AnimationDirector (same path as the playground chat performance).
     */
    playInlineTags(text: string, opts?: {
        enabled?: boolean;
        source?: CharacterActionSource;
        locomotionOnly?: boolean;
    }): Promise<ParsedInlineTags>;
    /** Fire a short face/gesture beat timed to TTS (does not await afterTts). */
    playTimedSteps(steps: import('./inline-tags.js').InlineSequenceStep[], opts?: {
        source?: CharacterActionSource;
    }): Promise<void>;
    /**
     * Install (or clear) the agent embodiment profile (plan Part C1).
     *
     * Seeds idle mood overrides into PRESENCE_MOODS, applies the face mood and
     * remembers the viewer face so `playEmbodimentInlineTags` / routines stay
     * within the public/owner intensity caps. Returns the ids changed.
     */
    setEmbodiment(profile: EmbodimentProfileV1 | Record<string, unknown> | null | undefined, opts?: {
        face?: EmbodimentFace;
    }): {
        moods: string[];
        mood: string | null;
    };
    getEmbodiment(): EmbodimentProfileV1 | null;
    /** Switch the viewer face (public vs owner). Re-applies the face mood. */
    setEmbodimentFace(face: EmbodimentFace): void;
    getEmbodimentFace(): EmbodimentFace;
    /** Because PRESENCE_MOODS is a shared catalog, report what we seeded. */
    getSeededMoodIds(): string[];
    /**
     * Play a named embodiment routine (greeting / farewell / onListen / onThink)
     * with face caps and Zen quiet mode applied.
     */
    playEmbodimentRoutine(name: EmbodimentRoutineName, opts?: {
        source?: CharacterActionSource;
        face?: EmbodimentFace;
    }): Promise<boolean>;
    /**
     * Chat-surface entry point: parse inline tags from assistant text AND apply
     * the embodiment face caps / Zen mode before playing. Falls back to
     * `playInlineTags` behaviour when no embodiment profile is installed.
     */
    playEmbodimentInlineTags(text: string, opts?: {
        enabled?: boolean;
        source?: CharacterActionSource;
        locomotionOnly?: boolean;
        face?: EmbodimentFace;
    }): Promise<ParsedInlineTags>;
    pausePresence(reason?: string): void;
    resumePresence(): void;
    setWalkTrailOptions(opts: Partial<WalkTrailOptions>): void;
    getWalkTrailOptions(): WalkTrailOptions;
    clearWalkTrail(): void;
    setLocoNearbyRadius(meters: number): void;
    getLocoNearbyRadius(): number;
    getPoseFeedback(nearbyRadiusM?: number): Record<string, unknown>;
    listGestures(): string[];
    listLoadedGestures(): LoadedGestureInfo[];
    setMoveInput(input: MoveInput): void;
    setAnalogSpeed(speed: number): void;
    setPointerLookEnabled(on: boolean): void;
    /**
     * Push an explicit gaze NDC from an external cursor feed (e.g. Electron
     * `screen.getCursorScreenPoint` mapped through the window bounds). Pair with
     * {@link setExternalPointerEnabled} so in-window DOM moves stop overriding it.
     */
    setPointerNdc(x: number, y: number): void;
    /**
     * Route gaze through the external cursor feed instead of DOM pointer events,
     * so the avatar keeps tracking while the cursor is off-window.
     */
    setExternalPointerEnabled(on: boolean): void;
    setBodyFollowCamera(on: boolean): void;
    setGazeLimits(limits: Partial<GazeLimits>): GazeLimits;
    /**
     * Apply a camera framing preset (face / bust / full-body / custom). Numbers
     * are derived by the host from `shared/companion-camera.ts`, so the library
     * stays free of any preset table. Pass `null` to restore the default framing.
     */
    setCameraPreset(pose?: {
        distanceM?: number;
        heightM?: number;
        pitchRad?: number;
        fovDeg?: number;
    } | null): void;
    resize(): void;
    getLoadedUrl(): string | null;
    ensureLipSync(audioContext?: AudioContext): Promise<import("three-vrm-lip-sync").VRMLipSync>;
    /** Drive visemes from a TTS MediaStream (same AudioContext as playback). */
    speakWithLipSync(mediaStream: MediaStream, audioContext?: AudioContext): Promise<void>;
    stopLipSync(): void;
    dispose(): void;
}
export type FetchRewrittenManifestOptions = {
    previewUnverified?: boolean;
    onSkip?: (info: {
        id?: string;
        url: string;
        reason: string;
    }) => void;
};
/** Fetch manifest and rewrite `/assets/vrma/...` (or relative) URLs to sit beside the manifest. */
export declare function fetchRewrittenManifest(manifestUrl: string, opts?: FetchRewrittenManifestOptions): Promise<GestureManifest>;
