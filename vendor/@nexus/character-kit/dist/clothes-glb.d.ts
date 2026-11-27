import { type ClothesItem } from './clothes-parse.js';
interface GltfJson {
    materials?: Array<{
        name?: string;
    }>;
    meshes?: Array<{
        name?: string;
    }>;
    nodes?: Array<{
        name?: string;
    }>;
}
/** Collect clothing ids from a glTF JSON document (VRM materials / mesh names). */
export declare function listClothesFromGltfJson(json: GltfJson): ClothesItem[];
/** Parse the JSON chunk of a GLB / VRM buffer. */
export declare function readGlbJson(data: ArrayBuffer): GltfJson | null;
export declare function listClothesFromVrmBuffer(data: ArrayBuffer): ClothesItem[];
export {};
//# sourceMappingURL=clothes-glb.d.ts.map