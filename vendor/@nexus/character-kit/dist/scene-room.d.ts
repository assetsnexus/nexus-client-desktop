import * as THREE from 'three';
import { CSS2DRenderer } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import { CharacterController } from './controller.js';
import type { GazeLimits } from './gaze.js';
import { AnimationDirector } from './animation-director.js';
import { type InlineSequenceStep, type ParsedInlineTags } from './inline-tags.js';
import type { CharacterActionListener, CharacterActionSource } from './action-feed.js';
import { SceneRegistry } from './scene-registry.js';
import { SceneObjectLayer } from './scene-fx.js';
import { SceneEventLog, type CompactSceneEvent } from './scene-events.js';
import { type ContextState, type RendererStatus, type RendererStatusListener } from './renderer-resilience.js';
import { type InteractionAckOptions } from './interaction-ack.js';
import { PhoneVrController, type PhoneVrStatus } from './phone-vr-controller.js';
import { type PhoneVrSettingsV1 } from './viewer-profiles.js';
import { type AvatarAssetLoadProgress, type AvatarAssetLoadProgressListener } from './load-progress.js';
import { type Nexus3DTheme, type Nexus3DThemeName } from './scene-theme.js';
export interface SceneRoomOptions {
    /** Legacy explicit background; `theme` wins when set. */
    background?: number;
    /** 3D scene theme preset or custom colours (dark/light). */
    theme?: Nexus3DThemeName | Nexus3DTheme;
    maxPixelRatio?: number;
    orbitControls?: boolean;
    pointerLook?: boolean;
    spacing?: number;
    logger?: Pick<Console, 'info' | 'warn' | 'error'>;
    onLabelClick?: (id: string) => void;
    onLabelDblClick?: (id: string) => void;
    gestureManifestUrl?: string;
    /** Local phone-VR viewer settings (smartphone cardboard-class glasses). */
    phoneVrSettings?: PhoneVrSettingsV1;
    onPhoneVrStatus?: (status: PhoneVrStatus) => void;
    /**
     * Single-occupant companion stage: skip roster nametags / status circles and
     * frame the lone avatar instead of a group. The room bounds + grid stay, so
     * `character_walk` / `character_approach` remain visibly meaningful.
     */
    soloStage?: boolean;
}
export interface SceneRoomAvatarConfig {
    id: string;
    vrmUrl: string;
    slotIndex: number;
    label?: string;
    mood?: string;
    /** Restored world XZ; omitted values spawn at the reserved slot. */
    x?: number;
    z?: number;
    facing?: number;
}
export interface SceneRoomOccupant {
    id: string;
    label: string;
    slotIndex: number;
    vrmUrl?: string | null;
    /** Catalog gate for `vrmUrl`; room peers only auto-load when verified (or platform default). */
    validationStatus?: 'pending_admin' | 'rejected' | 'verified' | string | null;
    mood?: string;
    statusColor: number;
    /** false keeps the spawn slot and draws a status-colored empty circle. */
    present: boolean;
    /** Restored world XZ from a previous visit. Not part of roster identity. */
    x?: number;
    z?: number;
    facing?: number;
}
export interface SceneRoomAvatarHandle {
    id: string;
    controller: CharacterController;
    director: AnimationDirector;
    setMood: (mood: string, intensity?: number) => void;
    playGesture: (gestureId: string, sceneTarget?: string) => Promise<boolean>;
    faceToward: (x: number, z: number) => void;
    worldPosition: () => THREE.Vector3;
}
/** Compact XZ pose for Hermes scene prompt (no mesh). */
export type SceneOccupantPose = {
    slug: string;
    x: number;
    z: number;
    facing: number;
    present: boolean;
};
export declare class SceneRoom {
    readonly scene: THREE.Scene;
    readonly camera: THREE.PerspectiveCamera;
    /** Null when no WebGL context could be acquired (stage disabled in this window). */
    readonly renderer: THREE.WebGLRenderer | null;
    readonly labelRenderer: CSS2DRenderer;
    /** WebGL context loss/restore tracker (null when no context was granted). */
    private contextRecovery;
    /** Unbind for the context-loss/restore subscription. */
    private unsubRendererStatus;
    /** Pixel-ratio cap so a post-restore resize re-applies the same value. */
    private readonly maxPixelRatio;
    private theme;
    private keyLight;
    private ambientLight;
    private hemiLight;
    private grid;
    private readonly gridSize;
    private readonly gridDivisions;
    private readonly clock;
    private readonly avatars;
    private readonly placeholders;
    private readonly labels;
    private readonly canvas;
    private readonly logger;
    private readonly spacing;
    private readonly onLabelClick?;
    /** Companion solo stage: no nametags / status circles for the lone occupant. */
    private readonly soloStage;
    private controls;
    private resizeObserver;
    private animationFrame;
    private pointerLookEnabled;
    /** When true, gaze follows an OS-global cursor feed (desktop companion). */
    private externalPointerLook;
    /** Occupant gaze-cone overrides; applied to avatars on add and via the setter. */
    private gazeLimits;
    private audioContext;
    private disposed;
    private occupants;
    private occupantSyncing;
    private occupantSyncPending;
    private occupantSyncPromise;
    private selectedId;
    private speakingId;
    private readonly onLabelDblClick?;
    private framedForCount;
    private labelLayer;
    private readonly gestureManifestUrl?;
    readonly sceneRegistry: SceneRegistry;
    readonly sceneFx: SceneObjectLayer;
    readonly eventLog: SceneEventLog;
    private readonly actionListeners;
    private readonly phoneVr;
    private readonly onPhoneVrStatus?;
    /**
     * Solo-stage click/zoom ack (nod on click). Only created for the single-avatar
     * companion stage, where a page click meaningfully targets "the avatar"; in a
     * shared meeting roster it would be ambiguous, so it stays null there.
     */
    private clickAck;
    private loadProgress;
    private readonly loadProgressListeners;
    private readonly modelLoadRatios;
    private readonly gestureLoadRatios;
    constructor(canvas: HTMLCanvasElement, options?: SceneRoomOptions);
    /**
     * Enable/disable the solo click-ack (nod on page click) with a configurable
     * gesture id. Created lazily so a shared roster (meeting) never installs a
     * document click listener, where click targeting would be ambiguous.
     */
    setClickAckOptions(opts: Partial<InteractionAckOptions> & {
        enabled?: boolean;
    }): void;
    /** Current solo click-ack options (null when disabled / not installed). */
    getClickAckOptions(): (InteractionAckOptions & {
        enabled: boolean;
    }) | null;
    /**
     * Sync the shared roster. Slot indices stay reserved; missing occupants
     * keep an empty status circle instead of closing the gap.
     *
     * Overlapping calls coalesce onto the latest roster. In-flight VRM loads
     * that no longer match `occupants[].vrmUrl` are disposed instead of being
     * registered — otherwise two meshes share a slot when the catalog changes.
     */
    setOccupants(occupants: SceneRoomOccupant[]): Promise<void>;
    private runOccupantSync;
    private syncRosterShell;
    private applyOccupants;
    addAvatar(config: SceneRoomAvatarConfig): Promise<SceneRoomAvatarHandle>;
    /**
     * Idle + leftover VRMA after the mesh is already on screen.
     * Awaiting the pack here used to leave the stand-in up until every clip
     * finished — one stalled VRMA on mobile never replaced the placeholder.
     */
    private kickGesturePack;
    /** True when this load must not be registered (room gone, or roster URL moved on). */
    private isStaleAvatarAdd;
    removeAvatar(id: string): boolean;
    getAvatar(id: string): SceneRoomAvatarHandle | null;
    /** Idle / mood snapshot for each loaded occupant (shared-scene debug). */
    debugOccupants(): Array<{
        id: string;
        mood: string;
        idleLoop: string;
        gesture: string | null;
        gestureCount: number;
        idlePlaying: boolean;
    }>;
    getSelectedId(): string | null;
    /** Live spawn-slot poses for the controller scene digest. */
    snapshotOccupants(): SceneOccupantPose[];
    /** Teleport loaded avatars to saved XZ. Skips anyone mid-walk. */
    applyOccupantPoses(poses: SceneOccupantPose[]): number;
    /** Highlight only the nametag; no mesh/ring overlay. */
    setSelected(id: string | null): void;
    /** Speaker icon over the avatar whose TTS is currently playing. */
    setSpeaking(id: string | null): void;
    getSpeakingId(): string | null;
    /**
     * Orbit camera to stand in front of the character (they face the lens).
     * Returns false when the occupant is missing.
     */
    frameFacing(id: string, distance?: number): boolean;
    /**
     * Apply a camera framing preset to this room's orbit camera, framing the
     * given occupant (or the room centre when absent). Numbers are derived by the
     * host from `shared/companion-camera.ts`; `null` resets to the room default.
     */
    setCameraPreset(pose?: {
        distanceM?: number;
        heightM?: number;
        pitchRad?: number;
        fovDeg?: number;
    } | null, occupantId?: string | null): void;
    private cameraYawXZ;
    private syncNametagSelection;
    private syncNametagSpeaking;
    onAction(listener: CharacterActionListener): () => void;
    getLoadProgress(): AvatarAssetLoadProgress;
    onLoadProgress(listener: AvatarAssetLoadProgressListener): () => void;
    private publishLoadProgress;
    private setModelLoadRatio;
    private setGestureLoadRatio;
    playInlineTags(id: string, text: string, opts?: {
        enabled?: boolean;
        source?: CharacterActionSource;
        locomotionOnly?: boolean;
    }): Promise<ParsedInlineTags>;
    playTimedSteps(id: string, steps: InlineSequenceStep[], source?: CharacterActionSource): Promise<void>;
    applyToolCall(id: string, name: string, args: Record<string, unknown>): Promise<import("./types.js").ToolResult> | {
        ok: boolean;
        name: string;
        message: string;
    };
    /** Route a tool call through the director so the motion feed records it. */
    runToolCall(id: string, name: string, args?: Record<string, unknown>): Promise<import('./types.js').ToolResult>;
    /**
     * Hard-reset one occupant (or every occupant) to the idle rest pose. The
     * escape hatch behind the scene "Reset pose" action and the auto-recovery
     * guard: no clip is left holding weight.
     */
    resetAvatarPose(id?: string | null, reason?: string): boolean;
    setAvatarMood(id: string, mood: string, source?: CharacterActionSource, detail?: string): boolean;
    listAvatarGestures(id: string): string[];
    listLoadedAvatarGestures(id: string): import('./types.js').LoadedGestureInfo[];
    isAvatarIdlePlaying(id: string): boolean;
    playAvatarGesture(id: string, gestureId: string, opts?: {
        loop?: boolean;
        timeScale?: number;
        source?: CharacterActionSource;
        target?: string;
    }): Promise<boolean>;
    drainSceneDigest(agent: string): {
        events: CompactSceneEvent[];
        faces: Record<string, string>;
    };
    faceAvatar(id: string, targetId: string): boolean;
    faceToward(id: string, x: number, z: number): boolean;
    worldPosition(id: string): THREE.Vector3 | null;
    speakWithLipSync(id: string, mediaStream: MediaStream, audioContext?: AudioContext): Promise<void>;
    stopLipSync(id?: string): void;
    setPointerLook(enabled: boolean): void;
    /**
     * Push an OS-global cursor NDC to every occupant (see the desktop companion
     * global-cursor IPC). Pair with {@link setExternalPointerEnabled} so in-window
     * DOM moves and window-leave clears stop overriding the external aim.
     */
    setPointerNdc(ndcX: number, ndcY: number): void;
    /** Route every occupant's gaze through an external cursor feed. */
    setExternalPointerEnabled(on: boolean): void;
    /**
     * Apply an in-window DOM pointer sample to every occupant. A no-op per
     * occupant while the OS-global (external) feed is armed, so the room's
     * external writer stays the single source of aim.
     */
    applyDomPointerNdc(ndcX: number, ndcY: number): void;
    /**
     * Set the head/neck gaze cone (degrees) for every occupant, and remember it so
     * avatars added later inherit it. The desktop companion widens this beyond the
     * tight library default so the head visibly turns as the cursor crosses the
     * whole screen instead of barely moving.
     */
    setGazeLimits(limits: Partial<GazeLimits>): void;
    /** Current occupant gaze cone overrides (empty when the library default is used). */
    getGazeLimits(): Partial<GazeLimits>;
    /** Smartphone VR glasses mode (stereo + IMU / WebXR). Same enter/exit rails as portal play-webxr. */
    getPhoneVr(): PhoneVrController;
    enterPhoneVr(): Promise<PhoneVrStatus>;
    exitPhoneVr(): Promise<PhoneVrStatus>;
    isPhoneVrActive(): boolean;
    resize(): void;
    /** Current WebGL context state (`'unavailable'` when no context was granted). */
    contextState(): ContextState;
    /** Subscribe to context loss/restore so a host can show a fallback notice. */
    onContextStateChange(listener: (state: ContextState, detail: {
        reason: string | null;
    }) => void): () => void;
    /**
     * Subscribe to renderer status. Fires `ok` at subscribe time, then `lost` /
     * `restored` / `failed`. Optional and additive; returns an unsubscribe.
     */
    onRendererStatus(handler: RendererStatusListener): () => void;
    /** Current renderer status without subscribing. */
    rendererStatus(): RendererStatus;
    /** Stop the loop on loss, restart it on restore. */
    private handleRendererStatus;
    /**
     * Re-apply pixel ratio / size / colour space after a context restore. Unlike
     * {@link resize} this always runs, because the restored buffer has no memory of
     * our previous renderer state.
     */
    private reapplyRendererState;
    /** Current 3D theme (background, grid, lights). */
    getTheme(): Nexus3DTheme;
    /** Switch the room between the dark and light presets at runtime. */
    setTheme(value: Nexus3DThemeName | Nexus3DTheme): void;
    dispose(): void;
    private toAvatarHandle;
    private emitAction;
    private slotCount;
    private slotPose;
    private layoutAll;
    private frameGroup;
    private ensurePlaceholder;
    private removePlaceholder;
    private ensureLabel;
    private removeLabel;
    private updateLabels;
    private onPointerMove;
    private onPointerLeave;
    private tickCollisions;
    private tick;
}
export { layoutSpawnSlots, facingYawRad } from './spawn-slots.js';
export type { SpawnSlot } from './spawn-slots.js';
