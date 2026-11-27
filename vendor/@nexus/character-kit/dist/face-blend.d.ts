import type { VRM } from '@pixiv/three-vrm';
import type { ExpressionInfo } from './expressions.js';
import { type FaceLayer } from './face-score.js';
/**
 * Smooth emotion / custom blendshape weights. Never writes visemes or blink
 * (lip-sync and BlinkController own those every frame).
 */
export declare class FaceBlendController {
    private restEmotion;
    private restIntensity;
    private channels;
    private holdTimer;
    private kinds;
    private binary;
    /** Non-emotion channels this blender drove (eased back to 0 on restore). */
    private extras;
    private sampler;
    /** Last applyRest / no active cue — idle pulse may run. */
    private restLive;
    private restAppliedName;
    /** Presence idle only; off during speech / tools. */
    private pulseEnabled;
    private pulse;
    bindSampler(fn: ((name: string) => number) | null): void;
    syncMeta(infos: readonly ExpressionInfo[]): void;
    reset(): void;
    setRest(emotion: string, intensity: number): void;
    /** Idle presence only. No-ops while a performance face cue owns the face. */
    setPulseEnabled(on: boolean): void;
    isRestLive(): boolean;
    getRest(): {
        emotion: string;
        intensity: number;
    };
    clearHold(): void;
    /**
     * Drive listed emotion layers; other emotion channels ease to 0.
     * Custom extras in `layers` fade too. Viseme/blink names are ignored.
     */
    applyLayers(layers: FaceLayer[], resolvedByRequested: Map<string, string>, fadeMs?: number): void;
    applyRest(resolvedRestName: string | null, fadeMs?: number): void;
    /** Fade a single non-viseme channel (raw set_expression). */
    applyChannel(name: string, weight: number, fadeMs?: number): void;
    scheduleRestore(delayMs: number, onFire: () => void): void;
    update(vrm: VRM | null, delta: number): void;
    dispose(): void;
    private tickRestPulse;
    private settlePulseToRest;
    private commit;
    private ensure;
}
//# sourceMappingURL=face-blend.d.ts.map