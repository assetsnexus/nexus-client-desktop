import * as THREE from 'three';
import type { VRM } from '@pixiv/three-vrm';
/** Gestures that keep the avatar in a chair-sit pose. */
export declare const SIT_GESTURE_IDS: Set<string>;
/** Rest-loop id for sitting. sit_wave is a one-shot fidget on top of this. */
export declare function isSitRestLoopId(id: string | null | undefined): boolean;
/** Playing these should not stand the character up. */
export declare function gesturePreservesSitRest(id: string): boolean;
export declare const SEAT_CUBE_SIZE = 0.44;
export declare function isSitGestureId(id: string | null | undefined): boolean;
export declare function createSeatMesh(): THREE.Mesh;
export declare function disposeSeatMesh(mesh: THREE.Mesh | null): void;
/** Place a cube so its top sits just under the hips. Floats if the sit clip does. */
export declare function placeSeatUnderHips(seat: THREE.Object3D, vrm: VRM): boolean;
//# sourceMappingURL=seat-prop.d.ts.map