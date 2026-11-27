/** Named scene objects for LLM list/get + stand-beside placement. */
export type SceneObjectKind = 'landmark' | 'prop' | 'seat' | 'camera' | string;
export type StandSide = 'front' | 'back' | 'left' | 'right';
export interface SceneObject {
    id: string;
    kind: SceneObjectKind;
    label: string;
    position: {
        x: number;
        y: number;
        z: number;
    };
    /** Object facing; 0 = world +Z (toward default camera). Degrees. */
    yawDeg: number;
    /** Ground XZ half-extent used for stand distance. */
    radius: number;
    size?: {
        x: number;
        y: number;
        z: number;
    };
    tags: string[];
    description?: string;
}
export interface SceneObjectFilter {
    query?: string;
    kind?: string;
    tag?: string;
    ids?: string[];
    limit?: number;
}
export interface StandBesideOpts {
    side?: StandSide;
    /** Extra meters past object radius. Default 1. */
    distance?: number;
    /** Orbit degrees from object front; overrides side when set. 0=front, +CCW. */
    orbitDeg?: number;
}
export interface StandPose {
    x: number;
    z: number;
    /** Character facing (rad) — always toward object center. */
    facingRad: number;
}
export declare const SCENE_LIST_DEFAULT_LIMIT = 20;
export declare const SCENE_LIST_MAX_LIMIT = 50;
export declare const SCENE_OVERVIEW_DEFAULT_RADIUS_M = 20;
export declare const SCENE_OVERVIEW_MAX_RADIUS_M = 80;
export declare const SCENE_OVERVIEW_MAX_ROWS = 24;
export declare const STAND_DISTANCE_DEFAULT = 1;
export declare const STAND_DISTANCE_MAX = 6;
export declare function clampStandDistance(distance: number | undefined): number;
export declare function parseStandSide(raw: unknown): StandSide;
/**
 * Place character beside an object. Always faces the object center.
 * Front-to-front: side=front stands on the object's forward axis looking at it.
 */
export declare function standBeside(obj: SceneObject, opts?: StandBesideOpts): StandPose;
export declare function normalizeSceneObject(raw: Partial<SceneObject> & {
    id: string;
}): SceneObject;
export interface SceneListResult {
    objects: SceneObject[];
    total: number;
}
export declare class SceneRegistry {
    private readonly objects;
    register(raw: Partial<SceneObject> & {
        id: string;
    }): SceneObject;
    unregister(id: string): boolean;
    update(id: string, patch: Partial<Omit<SceneObject, 'id'>>): SceneObject | null;
    get(id: string): SceneObject | undefined;
    ids(): string[];
    all(): SceneObject[];
    list(filter?: SceneObjectFilter): SceneListResult;
    /** Compact public record (no Three internals). */
    toPublic(obj: SceneObject): Record<string, unknown>;
    /** One-line metadata for LLM context (no description, rounded xz). */
    toCompact(obj: SceneObject, origin?: {
        x: number;
        z: number;
    }): Record<string, unknown>;
    overview(opts: {
        origin: {
            x: number;
            z: number;
        };
        radiusM?: number;
        selfId?: string;
        limit?: number;
    }): {
        radiusM: number;
        count: number;
        objects: Record<string, unknown>[];
    };
}
/** Built-in catalog entries (positions may be live-updated by the controller). */
export declare function createBuiltinSceneObjects(): SceneObject[];
export interface ParsedTeleportArgs {
    kind: 'object' | 'world';
    objectId?: string;
    side?: StandSide;
    distance?: number;
    orbitDeg?: number;
    x?: number;
    z?: number;
}
export declare function parseStandOpts(args: Record<string, unknown>): StandBesideOpts;
export declare function parseTeleportArgs(args: Record<string, unknown>): {
    ok: true;
    value: ParsedTeleportArgs;
} | {
    ok: false;
    message: string;
};
//# sourceMappingURL=scene-registry.d.ts.map