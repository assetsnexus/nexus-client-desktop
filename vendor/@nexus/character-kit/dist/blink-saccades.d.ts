import { Object3D } from 'three';
import type { VRM } from '@pixiv/three-vrm';
/** AIRI-style automatic blink (expression morph). */
export declare class BlinkController {
    private isBlinking;
    private blinkProgress;
    private timeSinceLastBlink;
    private nextBlinkTime;
    private readonly blinkDuration;
    private readonly minInterval;
    private readonly maxInterval;
    update(vrm: VRM | null, delta: number): void;
}
/** Naive idle eye saccades around the current look-at target. */
export declare class IdleEyeSaccades {
    private nextSaccadeAfter;
    private timeSinceLastSaccade;
    private readonly fixationTarget;
    private readonly proxy;
    private enabled;
    private amplitude;
    setEnabled(on: boolean): void;
    setAmplitude(value: number): void;
    update(vrm: VRM | null, baseTarget: Object3D, delta: number): void;
    /** Snap eyes back to camera / explicit look-at (conversation). */
    snapTo(baseTarget: Object3D): void;
}
//# sourceMappingURL=blink-saccades.d.ts.map