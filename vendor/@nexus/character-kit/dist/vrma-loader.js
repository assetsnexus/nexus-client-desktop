import { loadCachedGltf } from './asset-cache.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { VRMAnimationLoaderPlugin } from '@pixiv/three-vrm-animation';
const inflight = new Map();
function createVrmaLoader() {
    const loader = new GLTFLoader();
    loader.register((parser) => new VRMAnimationLoaderPlugin(parser));
    return loader;
}
/**
 * Decode a VRMA once per URL and reuse the humanoid tracks for every avatar.
 * Clips are still bound per VRM via createVRMAnimationClip.
 */
export function loadVrmAnimations(url, loader = createVrmaLoader(), opts = {}) {
    const existing = inflight.get(url);
    if (existing) {
        opts.onProgress?.(1);
        return existing;
    }
    const pending = loadCachedGltf(loader, url, opts.onProgress, opts)
        .then((gltf) => (gltf.userData.vrmAnimations ?? []))
        .catch((err) => {
        inflight.delete(url);
        throw err;
    });
    inflight.set(url, pending);
    return pending.then((animations) => {
        if (!animations.length)
            inflight.delete(url);
        return animations;
    });
}
export function clearVrmAnimationCache() {
    inflight.clear();
}
//# sourceMappingURL=vrma-loader.js.map