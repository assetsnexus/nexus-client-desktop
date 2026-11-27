/** Pure kinematic locomotion — no Three/VRM. Stick analog + LLM seek. */
export declare const LOCO_WALK_SPEED = 1.4;
export declare const LOCO_RUN_SPEED = 2.4;
export declare const LOCO_SPEED_MIN = 0.3;
export declare const LOCO_SPEED_MAX = 3.5;
export declare const LOCO_MAX_RELATIVE_M = 8;
export declare const LOCO_ARRIVE_EPS = 0.08;
export declare const LOCO_MOVE_EPS = 0.04;
export declare const LOCO_TURN_RATE = 1.8;
export declare const LOCO_JUMP_IMPULSE = 3.2;
export declare const LOCO_GRAVITY = -18;
export declare const LOCO_YAW_SMOOTH = 8;
/** Seek auto-upgrades to run when a normal walk would take longer than this. */
export declare const LOCO_AUTO_RUN_SEC = 4;
export declare const LOCO_GAIT_IDS: readonly ["crawl", "crouch", "careful", "walk", "run", "roll"];
export type LocoGaitId = (typeof LOCO_GAIT_IDS)[number];
/** Nominal m/s for each gait (also used when gait is set without speed). */
export declare const LOCO_GAIT_SPEED: Record<LocoGaitId, number>;
/** Default gesture / procedural clip id per gait. */
export declare const LOCO_GAIT_DEFAULT_CLIP: Record<LocoGaitId, string>;
export type LocomotionClipOverrides = Partial<Record<LocoGaitId, string>>;
export declare function isLocoGaitId(raw: unknown): raw is LocoGaitId;
export declare function parseGaitArg(raw: unknown): LocoGaitId | undefined;
/** Pick gait from kinematic speed when the caller did not name one. */
export declare function gaitFromSpeed(speed: number): LocoGaitId;
export declare function speedForGait(gait: LocoGaitId): number;
/**
 * Resolve which looping clip to play. Prefers model overrides, then default
 * id, then falls back through walk → run so locomotion never goes silent.
 */
export declare function resolveLocomotionClipId(gait: LocoGaitId, overrides: LocomotionClipOverrides | null | undefined, available: Iterable<string>): string;
/**
 * If a normal walk (1.4 m/s) would take longer than {@link LOCO_AUTO_RUN_SEC},
 * upgrade to run — unless the caller locked a non-walk locomotion gait.
 */
export declare function applyAutoRun(distanceM: number, speed: number, gait: LocoGaitId, opts?: {
    gaitExplicit: boolean;
    maxWalkSec?: number;
}): {
    speed: number;
    gait: LocoGaitId;
    autoRan: boolean;
};
/** Parse optional manifest.locomotion map (gait → clip id). */
export declare function parseLocomotionOverrides(raw: unknown): LocomotionClipOverrides;
/** Clip timeScale so animation rate tracks kinematic speed vs gait nominal. */
export declare function gaitAnimTimeScale(speed: number, gait: LocoGaitId): number;
export type LocoFaceMode = 'camera' | 'movement' | 'keep' | number;
export interface MoveInput {
    /** Analog strafe: −1 left … +1 right (camera-relative when used with stick). */
    x: number;
    /** Analog forward: −1 back … +1 forward. */
    z: number;
    /** Continuous yaw: −1 left … +1 right. */
    yaw: number;
    /** Rising-edge jump pulse. */
    jump: boolean;
}
export interface SeekTarget {
    x: number;
    z: number;
    speed: number;
    face: LocoFaceMode;
    /** World point to face after arrive (object center). Overrides `face` when set. */
    faceAt?: {
        x: number;
        z: number;
    };
}
export interface LocomotionSnapshot {
    x: number;
    y: number;
    z: number;
    facing: number;
    vy: number;
    grounded: boolean;
    moving: boolean;
    seeking: boolean;
}
export interface LocomotionTickResult {
    arrived: boolean;
    startedMoving: boolean;
    stoppedMoving: boolean;
    jumped: boolean;
    cancelledSeek: boolean;
}
export declare function clampSpeed(speed: number | undefined, gait?: LocoGaitId | 'walk' | 'run'): number;
export declare function clampMoveInput(raw: Partial<MoveInput>): MoveInput;
export declare function relativeOffset(facing: number, forward: number, right: number): {
    x: number;
    z: number;
};
export declare function capRelativeMeters(forward: number, right: number): {
    forward: number;
    right: number;
};
export declare function resolveFaceRad(face: LocoFaceMode, current: number, moveDir: number | null): number;
export declare function parseFaceArg(raw: unknown): LocoFaceMode;
export interface ParsedWalkArgs {
    kind: 'relative' | 'to' | 'object';
    forward?: number;
    right?: number;
    to?: {
        x: number;
        z: number;
    };
    objectId?: string;
    side?: 'front' | 'back' | 'left' | 'right';
    distance?: number;
    orbitDeg?: number;
    face: LocoFaceMode;
    speed: number;
    /** Resolved gait (from arg or inferred from speed). */
    gait: LocoGaitId;
    /** True when the caller named `gait` explicitly. */
    gaitExplicit: boolean;
    /** True when the caller named `speed` explicitly. */
    speedExplicit: boolean;
}
export declare function parseWalkArgs(args: Record<string, unknown>): {
    ok: true;
    value: ParsedWalkArgs;
} | {
    ok: false;
    message: string;
};
export declare function relativeToWorld(facing: number, forward: number, right: number, originX: number, originZ: number): {
    x: number;
    z: number;
};
/**
 * Owns position / facing / jump. Analog input and seek share one integrator.
 * Stick analog with non-zero xz cancels an active seek.
 */
export declare class LocomotionState {
    x: number;
    y: number;
    z: number;
    facing: number;
    vy: number;
    grounded: boolean;
    moving: boolean;
    private seek;
    private input;
    private analogSpeed;
    private jumpConsumed;
    get seeking(): boolean;
    snapshot(): LocomotionSnapshot;
    setAnalogSpeed(speed: number): void;
    getAnalogSpeed(): number;
    /** Effective horizontal speed this frame (seek speed or stick * analog). */
    currentMoveSpeed(): number;
    setMoveInput(raw: Partial<MoveInput>): void;
    getMoveInput(): MoveInput;
    /** Start seeking a world XZ point. Cancels prior seek. */
    beginSeek(target: SeekTarget): void;
    cancelSeek(reason?: string): boolean;
    setPose(x: number, z: number, facing: number, y?: number): void;
    /** Fire a jump if grounded. Returns whether the jump started. */
    tryJump(): boolean;
    /**
     * Integrate one frame.
     * @param cameraYaw World yaw of camera forward on XZ (0 = +Z). Stick x/z rotate by this.
     */
    tick(dt: number, cameraYaw?: number): LocomotionTickResult;
}
//# sourceMappingURL=locomotion.d.ts.map