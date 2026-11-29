import { type CSSProperties } from 'react';
import { SceneRoom, type CharacterActionEvent, type CharacterActionSource, type LoadedGestureInfo, type SceneRoomOptions, type ToolResult, type Nexus3DTheme, type Nexus3DThemeName, type RendererStatusListener } from '@nexus/character-kit';
import type { ParticipantPresenceV1 } from './presence-types.js';
/** Single-occupant id used inside the companion scene room. */
export declare const COMPANION_SCENE_AVATAR_ID = "companion";
/**
 * Host handle a companion scene exposes to the chat voice layout / tool pack.
 *
 * It is the single-avatar facade over {@link SceneRoom}: every method fans out to
 * the one occupant, so `VoiceAvatarCanvas`'s host contract and the character
 * tool pack (via `runToolCall`) both work without knowing the room is shared.
 */
export type CompanionSceneHost = {
    kind: 'scene';
    sceneRoom: SceneRoom;
    occupantId: string;
    runToolCall: (name: string, args?: Record<string, unknown>) => Promise<ToolResult>;
    setMood: (mood: string, source?: CharacterActionSource, detail?: string) => boolean;
    playGesture: (id: string, loop?: boolean, source?: CharacterActionSource, detail?: string, timeScale?: number, sceneTarget?: string) => void;
    listLoadedGestures: () => LoadedGestureInfo[];
    listGestures: () => string[];
    onAction: (listener: (ev: CharacterActionEvent) => void) => () => void;
    pausePresence: (reason?: string) => void;
    resumePresence: () => void;
    /**
     * Hard-reset this occupant to its idle rest pose (scene "Reset pose" action +
     * auto-recovery). Safe to call any time; halts any clip still holding weight.
     */
    resetPose: (reason?: string) => void;
    /** OS-global cursor feed: push gaze NDC / route gaze through the external feed. */
    setPointerNdc: (x: number, y: number) => void;
    setExternalPointerEnabled: (on: boolean) => void;
    /** Head/neck gaze cone (degrees) for a cursor that tracks across the screen. */
    setGazeLimits: (limits: {
        headYawMaxDeg?: number;
        headPitchMaxDeg?: number;
        eyeYawMaxDeg?: number;
        eyePitchMaxDeg?: number;
    }) => void;
    /** Solo click-ack (nod) control: enable + pick the gesture. */
    setClickAck: (opts: {
        enabled?: boolean;
        gesture?: string;
    }) => void;
    getClickAck: () => {
        enabled: boolean;
        clickGesture: string;
    } | null;
    /** Camera framing preset applied to this occupant (face / bust / full-body). */
    setCameraPreset?: (pose?: {
        distanceM?: number;
        heightM?: number;
        pitchRad?: number;
        fovDeg?: number;
    } | null) => void;
    /**
     * Analog locomotion input for this occupant (`WASD` keys / a virtual stick).
     * `x`/`z` are strafe/forward in `[-1, 1]`, `yaw` is a turn rate in `[-1, 1]`,
     * and `jump` is a rising-edge pulse. Drives the same integrate path the agent's
     * `character_walk` tool uses, so keys and tools never fight.
     */
    setMoveInput: (input: {
        x?: number;
        z?: number;
        yaw?: number;
        jump?: boolean;
    }) => void;
    /** Analog speed (m/s) applied to `setMoveInput`; Shift selects the run gait. */
    setAnalogSpeed: (speed: number) => void;
    /** Current ground pose (`x`/`y`/`z` + `facingRad`/`facingDeg`) for turn metadata. */
    getPoseFeedback: (nearbyRadiusM?: number) => Record<string, unknown> | null;
    /** Id of the gesture clip currently driving the body (null when idle) — debug. */
    getGestureId?: () => string | null;
    /** Read-only gaze snapshot (head vs eye aim, limits) for live debugging. */
    getGazeDebugState?: () => Record<string, unknown> | null;
    /** Per-bone angle (deg) off rest, keyed by VRM bone name, for gesture audits. */
    getBonePoseDeg?: () => Record<string, number> | null;
    speakWithLipSync: (stream: MediaStream, ctx?: AudioContext) => Promise<void>;
    stopLipSync: () => void;
    ensureLipSync: (ctx?: AudioContext) => Promise<unknown>;
    playInlineTags: (text: string, opts?: {
        enabled?: boolean;
        source?: string;
        locomotionOnly?: boolean;
    }) => Promise<unknown>;
};
export type CompanionSceneCanvasProps = {
    presence?: ParticipantPresenceV1 | null;
    className?: string;
    style?: CSSProperties;
    roomOptions?: Omit<SceneRoomOptions, 'logger' | 'onPhoneVrStatus' | 'soloStage'>;
    /** 3D stage theme (dark/light); follows the host palette. */
    theme?: Nexus3DThemeName | Nexus3DTheme;
    onHostReady?: (host: CompanionSceneHost | null) => void;
    /**
     * Optional WebGL renderer status feed (`ok` | `lost` | `restored` | `failed`).
     * Purely additive: when omitted, behaviour is unchanged.
     */
    onRendererStatus?: RendererStatusListener;
};
/**
 * Minimal walkable companion stage: a {@link SceneRoom} with one occupant, the
 * ground grid + soft room bounds, and orbit framing. Rendered in place of the
 * flat {@link CompanionCanvas} when locomotion should be visible
 * (`character_walk` / `character_approach` / `character_turn_to`).
 *
 * Nametags and status circles are suppressed (`soloStage`) so the companion does
 * not look like a meeting roster.
 */
export declare function CompanionSceneCanvas({ presence, className, style, roomOptions, theme, onHostReady, onRendererStatus, }: CompanionSceneCanvasProps): import("react").JSX.Element;
/**
 * Adapt a {@link SceneRoom} + its single occupant to the flat-host contract the
 * chat surface and tool pack expect. Pure fan-out; no Three.js here.
 */
export declare function createCompanionSceneHost(room: SceneRoom, occupantId?: string): CompanionSceneHost;
