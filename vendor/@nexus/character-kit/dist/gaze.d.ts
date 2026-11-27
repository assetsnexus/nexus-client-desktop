import { Object3D, PerspectiveCamera, Quaternion, Vector3 } from 'three';
import type { VRM } from '@pixiv/three-vrm';
import type { LookAtTarget } from './types.js';
export interface Xyz {
    x: number;
    y: number;
    z: number;
}
/** Exponential ease toward a value (frame-rate independent). */
export declare function expSmooth(current: number, target: number, lambda: number, dt: number): number;
export declare function clamp(n: number, min: number, max: number): number;
/**
 * Quaternion that maps world +Z → VRM `lookAt.faceFront`.
 * VRM0 models use −Z (three-vrm sets `faceFront` accordingly); conjugating
 * local YXZ look deltas with this matches three-vrm's VRMLookAtBoneApplier.
 */
export declare function faceFrontLookSpace(faceFront: Vector3 | {
    x: number;
    y: number;
    z: number;
} | null | undefined, out?: Quaternion): Quaternion;
/**
 * Local look delta in bone space, conjugated into the model's faceFront frame
 * (no-op for VRM1 / +Z faceFront; flips pitch for typical VRM0 −Z).
 */
export declare function spineLookDeltaQuat(yaw: number, pitch: number, faceFrontSpace: Quaternion, out?: Quaternion, scratch?: Quaternion, scratchInv?: Quaternion): Quaternion;
/**
 * Parse camera / clear / `{x,y,z}` / `"1,1.4,-0.5"` / `"x=1 y=1.4 z=-0.5"`.
 * Returns `undefined` when the value is not a look target.
 */
export declare function parseLookAtTarget(raw: unknown): LookAtTarget | undefined;
/**
 * World point the character should look at for a canvas-relative pointer.
 *
 * Screen center → toward the camera (conversation). Screen edges yaw up to
 * `yawMax` (default {@link GAZE_POINTER_YAW_MAX}).
 */
export declare function pointerLookPoint(ndcX: number, ndcY: number, camera: Xyz, head: Xyz, out?: Xyz, opts?: {
    yawMax?: number;
    pitchMax?: number;
}): Xyz;
/** Signed yaw (rad) around Y that rotates current +Z toward the XZ target. */
export declare function yawTowardXZ(from: Xyz, to: Xyz, restYaw?: number): number;
/**
 * Residual yaw/pitch (radians) from the head to a world target, clamped to a
 * per-surface cone. Used by both the head chain and the eye-bone fallback so the
 * eyes and head aim at the **same** world point and each converge on their own
 * clamp. Eyes pass their own (wider) limits, which is what makes the irises lead
 * the head and keep looking past the neck once the head has hit its clamp.
 */
export declare function residualLookOffsets(head: Xyz, target: Xyz, facingYaw: number, yawMax: number, pitchMax: number): {
    yaw: number;
    pitch: number;
};
/** Wrap to (−π, π]. */
export declare function wrapPi(rad: number): number;
/** Rig yaw that matches locomotion heading (VRM rest is often 180° from +Z). */
export declare function locoRigYaw(locoYaw: number, restForwardYaw: number): number;
/**
 * Idle / orbit hip yaw. When body-follow-camera is off and nothing else asked
 * to face the viewer (speech lock, look-at with turn), keep locomotion heading
 * instead of auto-spinning toward the camera.
 */
export declare function desiredIdleBodyYaw(opts: {
    locomoting: boolean;
    followViewer: boolean;
    locoYaw: number;
    restForwardYaw: number;
    cameraFacingYaw: number;
    bodyFromCamera: number;
}): number;
export declare function expSmoothAngle(current: number, target: number, lambda: number, dt: number): number;
/** Natural look offsets on top of the clip pose (radians). Cheap clamps, not IK.
 * Combined head+neck+chest defaults leave room for eyes to glance past the face. */
export declare const GAZE_HEAD_YAW_MAX: number;
export declare const GAZE_HEAD_PITCH_MAX: number;
export declare const GAZE_NECK_YAW_MAX: number;
export declare const GAZE_NECK_PITCH_MAX: number;
export declare const GAZE_CHEST_YAW_MAX: number;
export declare const GAZE_CHEST_PITCH_MAX: number;
/** Default total spine yaw for pointer — eyes may go further. */
export declare const GAZE_SPINE_YAW_MAX: number;
export declare const GAZE_SPINE_PITCH_MAX: number;
/** Default head pointer cone (matches spine). */
export declare const GAZE_POINTER_YAW_MAX: number;
export declare const GAZE_POINTER_PITCH_MAX: number;
/**
 * Default eye aim cone. Anatomically the eyeball can only rotate ~25–30° yaw /
 * ~15–20° pitch before the iris slides off the visible eye opening, so this is a
 * deliberately *narrow* cone (the old 70°/30° "look past the nose" value is what
 * pushed the iris off the eye). The eyes still lead the head *bone*, which only
 * takes half the head chain (see {@link EYE_YAW_ANATOMIC_MAX_DEG}).
 */
export declare const GAZE_EYE_YAW_MAX: number;
export declare const GAZE_EYE_PITCH_MAX: number;
/**
 * The **applied** (anatomical) iris-rotation cap — the gaze target may point
 * anywhere, but the eyeball itself must not rotate past this or the iris leaves
 * the eye opening. A far target therefore cannot over-rotate the eye; only the
 * applied magnitude is capped (the target keeps pointing correctly).
 *
 * This is deliberately *below* {@link GAZE_EYE_YAW_MAX}: the registered cone is
 * the **gaze target** cone (where the iris *would* look if it could), and this
 * is the hard limit actually driven into the eye bone/applier. Both live in one
 * place so a caller cannot re-widen the applied travel without changing it here.
 */
export declare const EYE_YAW_ANATOMIC_MAX_DEG = 26;
export declare const EYE_PITCH_ANATOMIC_MAX_DEG = 18;
/** Clamp an eye gaze cone (degrees) to the anatomical applied limit (axis-wise). */
export declare function clampEyeConeDeg(eyeYawMaxDeg: number, eyePitchMaxDeg: number): {
    yawDeg: number;
    pitchDeg: number;
};
/** Body barely turns for pointer (hips stay toward the viewer). */
export declare const GAZE_BODY_POINTER_MAX: number;
export declare const GAZE_BODY_EXPLICIT_MAX: number;
/** Idle glances: body only helps past this residual. */
export declare const GAZE_HEAD_COVER: number;
/** After this long with no pointer motion, eyes ease back to the user. */
export declare const GAZE_EYE_IDLE_MS = 5000;
/**
 * Per-surface eye-look cones (degrees). The eyes still lead the **head bone**
 * (which only takes `0.5 × headYawMax ≈ 10–15°` of the chain) so the irises
 * reach the residual the head left behind — but the cone is now clamped to the
 * **anatomical** iris range, not the old 70°/30° "look past the nose" value that
 * slid the iris off the eye.
 *
 * The companion scene tracks the cursor across the whole OS screen and uses a
 * wider *head* cone (default 20°/22°) than the shared (in-page) scene; the eye
 * cone stays anatomical on both — past ~28°/20° the eyeball geometry runs out,
 * so a bigger cone only pushes the iris out of the eye opening.
 */
export declare const COMPANION_EYE_YAW_MAX: number;
export declare const COMPANION_EYE_PITCH_MAX: number;
/**
 * A three-vrm `VRMLookAtRangeMap`: it maps an **input gaze angle** (degrees,
 * measured from the head's *current* orientation in the rest-head frame) to an
 * **eye-bone rotation** (degrees) via `outputScale * clamp(src / inputMaxValue)`.
 * Both fields are public and mutable on the live applier.
 */
export interface LookAtRangeMapLike {
    inputMaxValue: number;
    outputScale: number;
}
/** The bone applier's range maps + a marker property (`humanoid`). */
interface LookAtBoneApplierLike {
    humanoid?: unknown;
    applyYawPitch?: (yaw: number, pitch: number) => void;
    rangeMapHorizontalInner?: LookAtRangeMapLike;
    rangeMapHorizontalOuter?: LookAtRangeMapLike;
    rangeMapVerticalDown?: LookAtRangeMapLike;
    rangeMapVerticalUp?: LookAtRangeMapLike;
}
/**
 * Range-map pair that turns a three-vrm **bone** eye applier into full
 * convergence clamped to our own eye cone.
 *
 * `VRMLookAtBoneApplier` defaults to `outputScale 10` / `inputMaxValue 90`, so it
 * rotates the eyes only ~1/9 of the gaze angle: the head visibly turns while the
 * irises barely move ("the avatar does not track with its eyes"). We want the eyes
 * to reach the **residual** the head left behind, clamped to a wider cone than the
 * head so they converge on the same target after the head hits its own clamp. That
 * is exactly `outputScale === inputMaxValue === eyeMaxDeg` (an identity map with a
 * clamp at the eye cone).
 *
 * The applier already removes the head's current rotation
 * (`restHeadWorld * headWorld⁻¹`), so its input is the residual a converged iris
 * needs — we only have to stop squashing it. Returns `{}` for a non-positive cone.
 */
export declare function eyeLookRangeMap(eyeMaxDeg: number): LookAtRangeMapLike | null;
/**
 * The VRM's eye applier when it is a three-vrm **bone** applier, else null.
 *
 * `VRMLookAtExpressionApplier` drives blend shapes instead of eye bones, so the
 * range-map retune must never touch it — the marker `humanoid` property is only
 * present on the bone applier. Detection is duck-typed so a three-vrm upgrade
 * that renames the class still works.
 */
export declare function resolveLookAtBoneApplier(vrm: VRM | null | undefined): LookAtBoneApplierLike | null;
export interface GazeLimits {
    /** Max head/neck/chest yaw toward the pointer (degrees). */
    headYawMaxDeg: number;
    /** Max head/neck/chest pitch (degrees). */
    headPitchMaxDeg: number;
    /**
     * Max eye **gaze target** yaw from camera-facing (degrees). Should be ≥ head
     * for a visible iris lead, but the applied iris rotation is capped anatomically
     * (see {@link EYE_YAW_ANATOMIC_MAX_DEG}) so a large value cannot over-rotate
     * the eye.
     */
    eyeYawMaxDeg: number;
    /** Max eye gaze target pitch (degrees). Applied pitch is capped anatomically. */
    eyePitchMaxDeg: number;
}
export declare const DEFAULT_GAZE_LIMITS: GazeLimits;
export declare function clampGazeLimits(raw: Partial<GazeLimits> | null | undefined): GazeLimits;
export interface GazeLookOptions {
    /** Yaw the rig toward world points. Default true. */
    turn?: boolean;
    /** Auto-release back to idle/pointer after this many ms. */
    holdMs?: number;
    /**
     * Keep looking at the camera until cleared / hold expires.
     * Without this (and without holdMs), `lookAt('camera')` is soft and does not
     * block pointer head-follow.
     */
    lock?: boolean;
}
export interface GazeUpdateContext {
    vrm: VRM | null;
    camera: PerspectiveCamera;
    lookTarget: Object3D;
    /** Dedicated VRM lookAt target for eyes (separate from head aim). */
    eyeTarget: Object3D;
    rig: Object3D;
    delta: number;
    /** One-shot performance clip is running — keep body yaw small unless explicit. */
    performanceBusy?: boolean;
    /** Stick / LLM walk active — hold body yaw at locomotion facing. */
    locomoting?: boolean;
}
/**
 * Idle / pointer / speech / explicit look-at, plus a yaw rig so the body can
 * turn past VRM eye limits. Apply after the animation mixer, before `vrm.update`.
 *
 * Spine offsets are undo→apply each frame. Idle VRMA often omits head/neck tracks,
 * so multiplying onto the live quaternion would accumulate and spin forever.
 */
export declare class CharacterGaze {
    pointerEnabled: boolean;
    /** Yaw hips toward the camera as it orbits. Default off. */
    bodyFollowCamera: boolean;
    private pointerOver;
    /**
     * When true, gaze is driven by an OS-global cursor feed (Electron screen
     * coords) rather than DOM pointer events, so window-leave must not clear it.
     */
    private externalPointer;
    /**
     * Which input last armed the pointer aim. There must be exactly **one** writer
     * for the aim: the OS-global (external) feed wins whenever it is armed, and an
     * in-webview DOM sample is rejected while it is — otherwise the two writers
     * fight and the head tracks only one of them depending on event order.
     */
    private pointerWriter;
    private ndcX;
    private ndcY;
    private explicit;
    private explicitIsCamera;
    private explicitTurn;
    private cameraLocked;
    private bodyYaw;
    /** Base yaw from locomotion (walk / turn / teleport). Gaze body yaw is relative. */
    private locoYaw;
    private spineYaw;
    private spinePitch;
    private idleElapsed;
    private nextIdleAfter;
    private readonly idleOffset;
    private holdLeftMs;
    /** World yaw of the face with the rig at 0 (captures VRM0/1 + scene.y = π). */
    private restForwardYaw;
    private restReady;
    /** Last look offsets applied to normalized bones (identity = none). */
    private readonly prevChestLook;
    private readonly prevNeckLook;
    private readonly prevHeadLook;
    private spineApplied;
    /**
     * Eye-bone fallback state. `eyeBonesApplied` mirrors `spineApplied` for the
     * eyeball rotations so {@link preMixer} can undo them before the mixer writes
     * the next clip pose (many idle clips omit eye tracks, so without the undo the
     * pupils would accumulate and drift).
     */
    private eyeBonesApplied;
    private readonly prevEyeLook;
    private readonly eyeLookDelta;
    /** Last applied eye yaw/pitch (radians) — diagnostics only. */
    private lastEyeYaw;
    private lastEyePitch;
    /** Rig capability snapshot (diagnostics): has a VRM lookAt applyer / eye bones. */
    private hasLookAtApplyer;
    private hasEyeBones;
    /** Retained for diagnostics only (reading live eye-bone orientation). */
    private debugVrm;
    /**
     * The VRM's eye applier, when it is a **bone** applier (the common case). Its
     * default range maps squash eye rotation to ~1/9 of the gaze, so we retune them
     * once on bind and on every limit change (see {@link eyeLookRangeMap}).
     */
    private eyeApplier;
    /** Right-eye bind orientation, captured once, to measure the eye's look delta. */
    private readonly restEyeQuat;
    private restEyeReady;
    /**
     * Maps +Z → model faceFront (identity for VRM1). Conjugate spine look deltas
     * so VRM0 (−Z face) pitch matches three-vrm eye look.
     */
    private readonly faceFrontSpace;
    private readonly lookDelta;
    private readonly lookDeltaScratch;
    private readonly lookDeltaScratchInv;
    /** Last pointer motion (performance.now). */
    private lastPointerMotionAt;
    private readonly eyeAim;
    private eyeAimReady;
    private eyeReturning;
    private headYawMax;
    private headPitchMax;
    private eyeYawMax;
    private eyePitchMax;
    /**
     * The **applied** iris cone — anatomically capped independently of the gaze
     * target cone, so a far target (or a widened companion cone) cannot rotate the
     * eyeball past where the iris leaves the eye opening.
     */
    private appliedEyeYawMax;
    private appliedEyePitchMax;
    /** World facing from locomotion (0 = face camera / +Z). */
    setLocomotionYaw(yaw: number): void;
    /** Instant hip yaw for teleports / spawn (no lerp across the avatar's back). */
    snapBodyToLocomotion(): number;
    getLocomotionYaw(): number;
    /** Runtime head / eye cones (degrees). Eyes should exceed head for visible iris offset. */
    setLimits(raw: Partial<GazeLimits>): GazeLimits;
    getLimits(): GazeLimits;
    setPointerEnabled(on: boolean): void;
    /**
     * Drive gaze from an external (OS-global) cursor feed instead of DOM pointer
     * events. While enabled, DOM `mouseleave` / `blur` clears are ignored and the
     * eyes keep holding the last external target, so the avatar follows the cursor
     * even when it is outside the window. The host pushes coordinates via
     * {@link setPointerNdc}.
     */
    setExternalPointerEnabled(on: boolean): void;
    setBodyFollowCamera(on: boolean): void;
    /**
     * Sample from the in-webview DOM pointer. A **no-op while the OS-global feed
     * is armed** (`setExternalPointerEnabled(true)`), so the external sampler stays
     * the single writer of the aim and the two feeds never fight. Returns whether
     * the sample was applied.
     */
    setDomPointerNdc(ndcX: number, ndcY: number): boolean;
    /**
     * Own the aim from an external cursor feed (alias of {@link setPointerNdc} for
     * symmetry with {@link setDomPointerNdc}; marks the external writer active).
     */
    setExternalPointerNdc(ndcX: number, ndcY: number): void;
    setPointerNdc(ndcX: number, ndcY: number): void;
    clearPointer(): void;
    /**
     * The cursor left the canvas *without* the window losing focus. Unlike
     * {@link clearPointer} this always drops the pointer-over flag, even in
     * external-pointer mode — it is the signal the desktop companion uses to widen
     * tracking from the webview box to the whole OS screen. Safe to call when the
     * cursor merely grazed an overlay, since any later move re-arms tracking.
     */
    clearPointerOnLeave(): boolean;
    isPointerTracking(): boolean;
    /** Last known cursor-over state (set by DOM moves or the external feed). */
    isPointerOver(): boolean;
    /** Eyes are driven by pointer aim / smooth return — skip idle saccades. */
    drivesEyes(): boolean;
    isPointerEyeTracking(): boolean;
    lookAt(target: LookAtTarget, opts?: GazeLookOptions): void;
    /** Speech: watch the user; pointer and idle wait. Explicit world looks still win. */
    setCameraLock(on: boolean): void;
    /** After a one-shot gesture, glance somewhere new then return. */
    notifyGestureEnd(): void;
    resetRig(): void;
    /**
     * Sample face-forward after the VRM is parented (rig yaw 0). VRM0 models are
     * rotated 180° (`VRMUtils.rotateVRM0`); VRM1 already faces +Z.
     * Parent yaw must be zero while sampling — spawn `placeAt` often runs first
     * and would otherwise bake slot heading into restForwardYaw, locking every
     * avatar to the same visual facing (usually backs to camera).
     */
    bind(vrm: VRM | null): void;
    /** 0–1 multiplier for idle eye saccades on top of the current look point. */
    saccadeAmplitude(): number;
    private hasExplicit;
    private pickIdleOffset;
    /**
     * Call before `mixer.update`. Strips last frame's look offsets so the mixer
     * writes onto the clean animation pose (or rest). Required because many idle
     * clips omit head/neck tracks — without undo those bones would accumulate.
     */
    preMixer(vrm: VRM | null): void;
    update(ctx: GazeUpdateContext): void;
    /**
     * Eyes track the cursor on a plane in front of the face (independent of head
     * bone aim). After {@link GAZE_EYE_IDLE_MS} with no motion, ease eyes back to
     * the camera — head aim is left unchanged until the pointer leaves.
     */
    private updateEyeAim;
    /** World point under the cursor at the character's depth (screen → eyes). */
    private projectPointerEyePoint;
    /**
     * Residual after body yaw — neck/head catch the rest, clamped to configured
     * head limits. Assumes {@link preMixer} already cleared last frame's offsets.
     */
    private applySpineLook;
    /**
     * Fallback eye look for rigs the VRM `lookAt` applyer does **not** drive.
     *
     * `upperEye`/`lowerEye` materials can be missing, but the humanoid rig almost
     * always has `leftEye`/`rightEye` nodes — rotating those is what makes the
     * pupils animate even without a materials applyer. Same residual-to-target math
     * as the head, but with the **wider** eye cone, so the eyes lead the head and
     * keep converging on the target after the head hits its own clamp.
     *
     * Costs nothing when `vrm.lookAt` exists (the materials applyer already owns
     * the eyes) or the rig has no eye bones: rare enough that the per-frame
     * `getObjectByName` lookup is not worth caching.
     */
    /**
     * Retune the VRM's bone eye applier range maps so it converges instead of
     * squashing the irises (see {@link eyeLookRangeMap}). Idempotent and cheap; a
     * rig without a bone applier (no lookAt, or an expression applier) is a no-op.
     *
     * Called on bind and whenever the eye cone changes, so a `setGazeLimits` on the
     * live companion immediately widens the visible eye travel.
     */
    private retuneEyeApplier;
    private applyEyeBones;
    /**
     * Read-only gaze snapshot for live debugging: the pointer aim/pitch actually
     * applied to the head chain plus the eye cone, and the effective limits. Only
     * the fields are exposed — no Three.js objects — so an Electron CDP client can
     * measure head-vs-eye tracking without touching internals.
     */
    getDebugState(): {
        pointerOver: boolean;
        pointerWriter: 'none' | 'dom' | 'external';
        /** True while the OS-global cursor feed is armed (DOM samples rejected). */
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
        /** three-vrm lookAt applyer class when present (`VRMLookAtBoneApplyer` …). */
        lookAtApplyer: string | null;
        /** Live left-eye rotation (degrees) — reveals whether the applyer drives eyes. */
        eyeBoneRotDeg: {
            x: number;
            y: number;
            z: number;
        } | null;
        /** Angle (deg) between the current eye bone and its bind rest = eye look. */
        eyeLookDeg: number | null;
        /** The anatomical cap actually applied to the iris rotation (degrees). */
        appliedEyeMaxDeg: {
            yaw: number;
            pitch: number;
        };
        /** True when the applied iris rotation is at/over its anatomical cap. */
        eyeAtAppliedCap: boolean;
        /** Retuned bone-applier range maps (`outputScale`/`inputMaxValue`), if a bone applier drives the eyes. */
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
    private undoBoneLook;
    private applyBoneLook;
    private headWorld;
}
export {};
//# sourceMappingURL=gaze.d.ts.map