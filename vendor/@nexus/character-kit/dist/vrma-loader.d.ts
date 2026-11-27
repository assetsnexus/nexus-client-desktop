import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { type VRMAnimation } from '@pixiv/three-vrm-animation';
import type { FetchCachedOptions } from './asset-cache.js';
export type LoadVrmAnimationsOptions = FetchCachedOptions & {
    onProgress?: (ratio: number) => void;
};
/**
 * Decode a VRMA once per URL and reuse the humanoid tracks for every avatar.
 * Clips are still bound per VRM via createVRMAnimationClip.
 */
export declare function loadVrmAnimations(url: string, loader?: GLTFLoader, opts?: LoadVrmAnimationsOptions): Promise<VRMAnimation[]>;
export declare function clearVrmAnimationCache(): void;
//# sourceMappingURL=vrma-loader.d.ts.map