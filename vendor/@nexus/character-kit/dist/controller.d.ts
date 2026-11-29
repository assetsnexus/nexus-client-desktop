import * as THREE from 'three';
import { type VRM } from '@pixiv/three-vrm';
import { type Nexus3DTheme, type Nexus3DThemeName } from './scene-theme.js';
import { type ContextState, type RendererStatus, type RendererStatusListener } from './renderer-resilience.js';
import { VRMLipSync } from 'three-vrm-lip-sync';
import { type GazeLimits, type GazeLookOptions } from './gaze.js';
import type { CharacterActionSource } from './action-feed.js';
import { type GesturePlayResult } from './gesture-overlap.js';
import { type GuardActionSnapshot, type StuckVerdict } from './animation-guard.js';
import { type ExpressionInfo } from './expressions.js';
import { type FaceLayer } from './face-score.js';
import { describeClothesState, type ClothesItem, type ClothesSpec } from './clothes.js';
import { type WalkTrailOptions } from './walk-trail.js';
import { type MoveInput, type LocomotionSnapshot } from './locomotion.js';
import { SceneRegistry, type SceneObject, type SceneObjectFilter } from './scene-registry.js';
import type { CharacterEvent, CharacterOptions, EmotionId, GestureManifest, LoadedGestureInfo, LookAtTarget, ToolResult, WalkOptions, WalkTarget } from './types.js';
export type LoadGesturePackOptions = {
    /** Owner-local studio preview may fetch unverified clips. */
    previewUnverified?: boolean;
    /** Overall gesture-pack fetch progress (0–1 or -1 indeterminate). */
    onProgress?: (ratio: number) => void;
};
export type LoadGesturePackResult = {
    skipped: Array<{
        id: string;
        url: string;
        reason: string;
    }>;
};
type EventHandler = (ev: CharacterEvent) => void;
/**
 * Owns a Three.js scene + one VRM avatar: emotions, VRMA gestures, lip-sync,
 * kinematic locomotion, and a named scene-object catalog.
 */
export declare class CharacterController {
    private readonly canvas;
    readonly scene: THREE.Scene;
    readonly camera: THREE.PerspectiveCamera;
    readonly renderer: THREE.WebGLRenderer | null;
    /**
     * WebGL context loss/restore tracker for this controller's canvas. Null when
     * the controller is embedded (an outer renderer owns the context) or when no
     * context could be created. Hosts that manage their own loop can read
     * {@link contextState} instead of touching the canvas directly.
     */
    private contextRecovery;
    /** Unbind for the context-loss/restore subscription (null when embedded). */
    private unsubRendererStatus;
    /** Pixel-ratio cap so a post-restore resize re-applies the same value. */
    private readonly maxPixelRatio;
    private readonly clock;
    private readonly lookTarget;
    private readonly eyeTarget;
    private readonly rig;
    private readonly gaze;
    /** When true, gaze follows an OS-global cursor feed (desktop companion). */
    private externalPointerLook;
    private controls;
    /** Coalesce container resizes into one renderer-buffer update per frame. */
    private resizeObserver;
    private resizeRaf;
    private vrm;
    private mixer;
    private lipSync;
    private lipSyncPending;
    /**
     * True when `ensureLipSync` was called without an AudioContext, so the
     * instance owns (and must close) the context the lip-sync engine created.
     * A caller-provided context is shared and never closed here.
     */
    private lipSyncOwnsContext;
    private gestures;
    private currentAction;
    private idleAction;
    private overlaySlots;
    private bodySlot;
    private gestureQueue;
    private drainingGestureQueue;
    private overlayIdleMask;
    /** Bind-pose quats captured at VRM load so idle can own bones VRMA omits. */
    private humanoidRest;
    private restPaddedClips;
    private fadingActions;
    private pendingGestureEndGlance;
    /** Keep overlay idle-mask until the overlay weight actually hits 0. */
    private pendingOverlayIdleRestore;
    private readonly restReturn;
    private idleLoopId;
    private currentGestureId;
    private idleTimeScaleCenter;
    private idlePulseEnabled;
    private readonly idlePulse;
    private seat;
    /**
     * Normalized names of every humanoid bone this rig actually has (captured at
     * load). Gestures keying far more than this are refused instead of leaving the
     * skeleton half-driven.
     */
    private rigBones;
    /**
     * Watchdog that notices a pose the controller cannot leave on its own (an
     * orphan action holding weight, a one-shot that outlived its clip) and forces
     * the idle rest loop back. Cheap: it only samples every
     * {@link GUARD_SAMPLE_INTERVAL_MS}.
     */
    private guard;
    private readonly face;
    private raf;
    private disposed;
    private listeners;
    private logger;
    private readonly blink;
    private readonly saccades;
    private saccadesEnabled;
    private vrmUrl;
    private nativeClothes;
    private clothesSpec;
    private clothesEpoch;
    private overlayRoot;
    private overlayUrl;
    private overlayPieceKey;
    private readonly overlayCache;
    private readonly loco;
    private sceneRegistry;
    private readonly sceneFx;
    private readonly ownsSceneFx;
    private readonly embedded;
    private readonly agentId?;
    private facingHold;
    private hoverY;
    private overrideCameraYaw;
    private walkAction;
    private walkClipActive;
    private walkClipId;
    private locoGait;
    /** When true, stick/speed must not override the gait chosen for the active seek. */
    private locoGaitLocked;
    private locomotionOverrides;
    private grid;
    /** Key/ambient lights + grid colours are themeable at runtime. */
    private theme;
    private keyLight;
    private ambientLight;
    private readonly gridSize;
    private readonly gridDivisions;
    private locoListeners;
    private lastLocoMoving;
    private turnRemainingRad;
    private turnSpeedRad;
    /** Orbit look-at height (m). Raised to head once a VRM is loaded. */
    private orbitFocusY;
    /** True while Shift/Ctrl/right-drag pan is held so follow-cam does not eat the offset. */
    private orbitPanning;
    /** A host-applied framing preset owns the camera; suppresses head reframing. */
    private cameraPresetPinned;
    /** Last host framing preset, re-applied around the actual head once a VRM loads. */
    private lastCameraPreset;
    /**
     * After locomotion, stand still this long then ease facing back to the user
     * (loco yaw 0 — gaze aims at the camera).
     */
    private faceUserArmed;
    private faceUserIdleSec;
    private faceUserTurning;
    private seekWaiters;
    private idleWaiters;
    private readonly walkTrail;
    /** Nearby objects radius for loco tool feedback (0 = off). */
    private locoNearbyRadiusM;
    private readonly knownTools;
    constructor(canvas: HTMLCanvasElement, options?: CharacterOptions);
    on(handler: EventHandler): () => void;
    getAgentId(): string | undefined;
    getVrm(): VRM | null;
    getRig(): THREE.Group;
    attachHelper(object: THREE.Object3D): void;
    getSceneRegistry(): SceneRegistry;
    setPointerNdc(x: number, y: number): void;
    /**
     * Apply an in-window DOM pointer sample. A **no-op while the external
     * OS-global feed is armed** (`setExternalPointerEnabled(true)`), so the
     * external sampler is the single writer of the aim and the two feeds never
     * fight. Returns whether the sample was applied.
     */
    applyDomPointerNdc(x: number, y: number): boolean;
    /**
     * Switch gaze to an OS-global cursor feed. The host then pushes NDC via
     * {@link setPointerNdc} from Electron screen coordinates (see the desktop
     * global-cursor IPC), and DOM pointer leave / blur no longer clears the aim.
     */
    setExternalPointerEnabled(on: boolean): void;
    isExternalPointerEnabled(): boolean;
    /**
     * True while the gaze considers the pointer over the canvas (any window focus
     * state). The host uses this to pick the gaze frame: window-relative while the
     * cursor is inside, screen-relative once it has left. The external feed also
     * sets the flag, so it reflects the last known cursor side.
     */
    isPointerInside(): boolean;
    clearPointerLook(): void;
    /** Place the avatar without a locomotion seek (spawn slots). */
    placeAt(x: number, z: number, yawRad: number, y?: number): void;
    groundPosition(): {
        x: number;
        y: number;
        z: number;
    };
    avatarRadius(): number;
    /** Parent-driven frame when embedded in SceneRoom. */
    tickSimulation(delta: number, cameraYawRad?: number): void;
    private emit;
    loadVRM(url: string, onProgress?: (ratio: number) => void, opts?: {
        previewUnverified?: boolean;
        assetId?: string | null;
        validationStatus?: string | null;
    }): Promise<void>;
    /** Relative-to-rest procedural clips for ids without VRMA. */
    installProceduralFallbacks(): void;
    /** @deprecated use installProceduralFallbacks */
    installProceduralGestures(): void;
    private startIdle;
    /**
     * Switch the looping rest clip fidgets return to (standing idle or sit).
     * Shows a seat cube while the rest loop is a sit pose.
     */
    setIdleLoop(id: string, opts?: {
        crossFade?: number;
        timeScale?: number;
        preserveOverlays?: boolean;
    }): void;
    /** True when this action is the id's rest loop (padded clip) or its one-shot. */
    private isActionForGesture;
    /**
     * Every mixer action a gesture id could be playing from.
     *
     * Rest loops (idle / sit) play the *rest-padded* clone of a clip
     * (`ensureRestPaddedClip`), which is a different `AnimationClip` object than
     * the one held in `gestures`. `mixer.existingAction(rawClip)` therefore returns
     * null for a rest loop, and a lookup that misses the padded clip leaves the sit
     * action running at full weight forever — the "avatar stuck in a sit pose" bug.
     */
    private actionsForGesture;
    clearSitRest(): void;
    /** Normalized humanoid bones this rig actually has (empty until a VRM loads). */
    getRigBones(): string[];
    /**
     * Whether a clip can be expressed by this rig. Unknown rigs pass (a VRM that
     * has not reported bones yet must not block a gesture).
     */
    isRigCompatible(clip: THREE.AnimationClip): boolean;
    /**
     * Snapshot the mixer in the shape {@link detectStuckPose} understands. A
     * running action is "tracked" when the controller owns it (idle loop, overlay
     * slot, body slot, walk clip, or an in-flight fade-out); anything else holding
     * weight is an orphan nobody will ever stop.
     */
    poseSnapshot(): GuardActionSnapshot[];
    /** Current stuck verdict (does not recover; see {@link recoverPose}). */
    detectStuckPose(opts?: {
        minWeight?: number;
        overrunGraceSec?: number;
    }): StuckVerdict;
    /**
     * Hard reset to the idle rest pose: halt every mixer action that is not the
     * idle loop, drop queued gestures and locomotion, snap the humanoid to its
     * relaxed rest pose, and restart the idle loop instantly.
     *
     * This is the escape hatch behind "Reset pose" and the auto-recovery target,
     * so it must be idempotent and safe to call at any time.
     */
    resetToIdlePose(reason?: string): void;
    /** Auto-recovery entry point used by the watchdog when a pose is stuck. */
    recoverPose(verdict: StuckVerdict): void;
    /** Sample the mixer and auto-recover when a stuck pose persists. */
    private tickPoseGuard;
    setIdleTimeScale(center: number): void;
    /** Ambient idle only. Pulses rest-loop timeScale like the face LFO. */
    setIdlePulseEnabled(on: boolean): void;
    getIdleLoopId(): string;
    isIdlePlaying(): boolean;
    getGestureId(): string | null;
    /**
     * Read-only per-bone pose snapshot: the angle (degrees) of each humanoid bone
     * off its captured rest quaternion, keyed by canonical VRM bone name. Used by
     * live CDP auditing to prove a gesture drives the bones it should (e.g. `orbit`
     * leans the stance instead of lifting an arm) without a pixel screenshot.
     * Returns `null` before a VRM is bound.
     */
    getBonePoseDeg(): Record<string, number> | null;
    getLocomotionSnapshot(): LocomotionSnapshot;
    getVrmUrl(): string | null;
    private playOneShot;
    private stopOverlay;
    /**
     * Keep idle on bones no overlay keys. Idle+overlay both at weight 1
     * otherwise 50/50-blend the right arm and the hand never reaches the face.
     */
    private startOverlayIdleMask;
    private startOverlayIdleMaskFromOccupied;
    private rebuildOverlayIdleMask;
    private stopOverlayIdleMask;
    private ensureRestPaddedClip;
    private fadeOutAction;
    private haltAction;
    private tickFadingActions;
    private scheduleGestureEndGlance;
    private logOverlayRestCoverage;
    private beginRestReturn;
    private beginRestReturnFromClip;
    private dropRestReturn;
    private syncPrimaryOverlay;
    private playingSnapshot;
    private incomingSpec;
    private enqueueGesture;
    private drainGestureQueue;
    private onOverlayFinished;
    /**
     * Head/arm overlays keep the idle loop running so unkeyed bones (the other arm)
     * stay on idle instead of snapping to T-pose. Mergable overlays stack.
     */
    private playOverlayGesture;
    private playBodyGesture;
    private startResolvedGesture;
    private restoreIdleLoop;
    private ensureSeat;
    private syncSeatVisibility;
    loadGesturePack(manifest: GestureManifest | string, opts?: LoadGesturePackOptions): Promise<LoadGesturePackResult>;
    /** Must be called from a user gesture for AudioContext / lip-sync. */
    ensureLipSync(audioContext?: AudioContext): Promise<VRMLipSync>;
    getLipSync(): VRMLipSync | null;
    /** Feed a live TTS / mic stream into visemes. Analysis only — does not play audio. */
    speakWithLipSync(mediaStream: MediaStream, audioContext?: AudioContext): Promise<void>;
    stopLipSync(): void;
    /**
     * Store the mood rest face. Does not apply it — call `restoreRestFace` to ease back.
     */
    setRestFace(emotion: EmotionId, intensity?: number): void;
    getRestFace(): {
        emotion: string;
        intensity: number;
    };
    /** Ambient idle only. Off during speech / tool face cues. */
    setRestPulseEnabled(on: boolean): void;
    /** Ease every emotion channel toward the current mood rest face. */
    restoreRestFace(fadeMs?: number): void;
    setFaceLayers(layers: FaceLayer[], fadeMs?: number): void;
    /**
     * Performance face from a tag/tool step. Does not restore between chained
     * gestures — the speech beat / holdMs eases back to the mood rest face.
     */
    applyFaceCue(opts: {
        emotion?: string;
        intensity?: number;
        faces?: FaceLayer[];
        fadeMs?: number;
        holdMs?: number;
    }): void;
    setEmotion(emotion: EmotionId, intensity?: number, holdMs?: number, fadeMs?: number): void;
    setExpression(name: string, weight: number, fadeMs?: number): void;
    getExpression(name: string): number;
    resetFace(): void;
    listExpressions(): ExpressionInfo[];
    setSaccadesEnabled(on: boolean): void;
    playGesture(id: string, loop?: boolean, crossFade?: number, timeScale?: number, source?: CharacterActionSource, sceneTarget?: string): GesturePlayResult;
    /**
     * One-shot clip length in ms after timeScale. Null when looping or unknown.
     */
    gesturePlaybackMs(id: string, opts?: {
        loop?: boolean;
        timeScale?: number;
    }): number | null;
    listGestures(): string[];
    /** Exact loaded clips with wall-clock length (no variant randomization). */
    listLoadedGestures(): LoadedGestureInfo[];
    listClothes(): ClothesItem[];
    listClothesFromUrl(url: string): Promise<ClothesItem[]>;
    getClothesId(): string;
    getClothesIds(): string[];
    describeClothes(): ReturnType<typeof describeClothesState>;
    /**
     * Apply native slot visibility plus additive overlay pieces. Overlay meshes mix
     * with the loaded VRM's own clothes; they no longer replace them.
     */
    setClothes(spec: ClothesSpec | string): Promise<boolean>;
    private applyClothes;
    private rebuildClothesOverlay;
    private disposeClothesOverlayGroup;
    lookAt(target: LookAtTarget, opts?: GazeLookOptions): void;
    setPointerLookEnabled(on: boolean): void;
    getPointerLookEnabled(): boolean;
    setBodyFollowCamera(on: boolean): void;
    getBodyFollowCamera(): boolean;
    setGazeLimits(limits: Partial<GazeLimits>): GazeLimits;
    getGazeLimits(): GazeLimits;
    /** Read-only gaze snapshot for live debugging (head vs eye aim, limits). */
    getGazeDebugState(): {
        pointerOver: boolean;
        pointerWriter: "none" | "dom" | "external";
        externalPointer: boolean;
        ndc: {
            x: number;
            y: number;
        };
        headYawDeg: number;
        headPitchDeg: number;
        eyeYawDeg: number;
        eyePitchDeg: number;
        eyeBonesApplied: boolean;
        hasLookAtApplyer: boolean;
        hasEyeBones: boolean;
        lookAtApplyer: string | null;
        eyeBoneRotDeg: {
            x: number;
            y: number;
            z: number;
        } | null;
        eyeLookDeg: number | null;
        appliedEyeMaxDeg: {
            yaw: number;
            pitch: number;
        };
        eyeAtAppliedCap: boolean;
        eyeRangeMap: {
            inputMaxValue: number;
            outputScale: number;
        } | null;
        limits: {
            yawDeg: number;
            pitchDeg: number;
            eyeYawDeg: number;
            eyePitchDeg: number;
        };
    };
    /** Speech lock: watch the camera; pointer/idle wait. Explicit xyz still wins. */
    setGazeCameraLock(on: boolean): void;
    private isPerformanceBusy;
    /** Client coords → canvas NDC (may be outside ±1 when the pointer is off-canvas). */
    private pointerNdc;
    private onPointerMove;
    /** Cursor left the browser chrome / window lost focus — stop tracking. */
    private onPointerLeaveWindow;
    /**
     * Observe the canvas host so a container resize (companion window drag) updates
     * the drawing buffer instead of CSS-stretching the last frame. Kept off the
     * embedded path, where an outer renderer owns sizing.
     */
    private observeResize;
    /** Subscribe to locomotion moving start/stop (for presence pause). */
    onLocomoting(handler: (moving: boolean) => void): () => void;
    isLocomoting(): boolean;
    setMoveInput(raw: Partial<MoveInput>): void;
    /** Stick / keyboard max speed (m/s). Also drives gait clip selection by band. */
    setAnalogSpeed(speed: number): void;
    getAnalogSpeed(): number;
    setWalkTrailOptions(opts: Partial<WalkTrailOptions>): void;
    getWalkTrailOptions(): WalkTrailOptions;
    clearWalkTrail(): void;
    setLocoNearbyRadius(meters: number): void;
    getLocoNearbyRadius(): number;
    /** Current ground pose + optional nearby scene objects (for tool results). */
    getPoseFeedback(nearbyRadiusM?: number): Record<string, unknown>;
    registerSceneObject(obj: Partial<SceneObject> & {
        id: string;
    }): SceneObject;
    unregisterSceneObject(id: string): boolean;
    listSceneObjects(filter?: SceneObjectFilter): import("./scene-registry.js").SceneListResult;
    getSceneObject(id: string): SceneObject | undefined;
    private syncLiveSceneObjects;
    private notifyLocoMoving;
    private flushIdleWaiters;
    private resolveArriveFace;
    /**
     * Start walking (relative, world to, or beside object). Returns a promise that
     * resolves when the seek arrives or is cancelled.
     */
    walk(args: Record<string, unknown>): ToolResult;
    /** Await current seek arrival (or timeout). */
    waitUntilArrived(timeoutMs?: number): Promise<void>;
    /** Await seek and/or continuous turn (`character_turn`) finishing. */
    waitUntilIdle(timeoutMs?: number): Promise<void>;
    private flushSeekWaiters;
    turn(degrees: number, speedDegPerSec?: number): ToolResult;
    jump(): ToolResult;
    walkTo(target: WalkTarget, opts?: WalkOptions): void;
    stopLocomotion(): void;
    teleport(args: Record<string, unknown> | WalkTarget): ToolResult;
    private applyLocoPose;
    /**
     * Apply a camera framing preset (face / bust / full-body), placing the orbit
     * camera at the preset's distance/height/FOV in front of the avatar and
     * tilting it down by `pitchRad`. A missing pose falls back to the historical
     * default framing.
     *
     * The desktop bridge derives these numbers from `companion-camera.ts` and
     * passes them through, so no preset table lives in the library. Works without
     * active OrbitControls too (embedded stages): the camera is still moved.
     */
    setCameraPreset(pose?: {
        distanceM?: number;
        heightM?: number;
        pitchRad?: number;
        fovDeg?: number;
    } | null): void;
    /**
     * Recenter orbit on the avatar (clears Shift-pan offset) and restore the
     * default front distance / height.
     */
    resetOrbit(): void;
    private onOrbitPointerDown;
    private onOrbitPointerUp;
    /**
     * World Y of the avatar's head (eyes-ish), or 90% of its bounding box when the
     * rig has no humanoid head bone. Null until a VRM is loaded.
     */
    private headWorldY;
    /**
     * Point the orbit target at the VRM head (eyes-ish) and lift the camera by
     * the same delta so zoom-in frames the face instead of the chest.
     */
    private frameOrbitOnHead;
    private setWalkClip;
    private cameraYawXZ;
    private tickLocomotion;
    /**
     * After walk/turn/seek stops, wait {@link FACE_USER_IDLE_SEC} then ease
     * locomotion yaw back to 0 so idle gaze faces the user/camera again.
     * Skipped unless body-follow-camera is on.
     */
    private tickFaceUserIdle;
    private syncAvatarCatalog;
    resolveSceneObject(raw: unknown): SceneObject | null;
    faceSceneTarget(raw: unknown): boolean;
    turnToWorld(x: number, z: number, stay?: boolean): ToolResult;
    turnToTarget(args: Record<string, unknown>): ToolResult;
    approach(args: Record<string, unknown>): ToolResult;
    sceneOverview(args?: Record<string, unknown>): ToolResult;
    sceneMoveObject(args: Record<string, unknown>): ToolResult;
    sceneGlowObject(args: Record<string, unknown>): ToolResult;
    applyToolCall(name: string, args: Record<string, unknown>): ToolResult;
    applyToolCallsFromMessage(message: {
        tool_calls?: Array<{
            function?: {
                name?: string;
                arguments?: string;
            };
        }>;
    }): ToolResult[];
    /**
     * Resize the drawing buffer to the canvas' CSS box. Called by the resize
     * observer (coalesced to one rAF) and on demand by hosts that manage their own
     * layout. Without this the fixed initial buffer would be stretched by CSS and
     * the model would look distorted after a window resize.
     */
    resize(): void;
    /** Synchronous resize for hosts that must measure immediately (tests). */
    resizeNow(): void;
    private applyResize;
    /**
     * Re-apply pixel ratio / size / colour space after a context restore. Unlike
     * {@link applyResize} this always runs, because a restored context has the new
     * buffer but not necessarily our previous renderer state.
     */
    private reapplyRendererState;
    /**
     * Current WebGL context state. `'unavailable'` means no context was ever
     * granted (the stage cannot draw); `'lost'` is transient recovery.
     */
    contextState(): ContextState;
    /** Subscribe to context loss/restore (drives fallback notices on the host). */
    onContextStateChange(listener: (state: ContextState, detail: {
        reason: string | null;
    }) => void): () => void;
    /**
     * Subscribe to renderer status. Fires `ok` at subscribe time, then `lost` /
     * `restored` as the GPU revokes and returns the context, or `failed` when no
     * context could be created. Optional and additive: hosts that ignore it keep
     * today's behaviour. Returns an unsubscribe function.
     */
    onRendererStatus(handler: RendererStatusListener): () => void;
    /** Current renderer status without subscribing. */
    rendererStatus(): RendererStatus;
    /** Stop the loop on loss, restart it on restore. */
    private handleRendererStatus;
    private tick;
    private stepSimulation;
    /** Current 3D theme (background, grid, lights). */
    getTheme(): Nexus3DTheme;
    /**
     * Switch the stage between the dark and light presets (or a custom theme)
     * without rebuilding the controller. Embedded guests have no lights/background
     * of their own, so only the host that owns the scene applies it.
     */
    setTheme(value: Nexus3DThemeName | Nexus3DTheme): void;
    dispose(): void;
}
export {};
