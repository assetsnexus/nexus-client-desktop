/** Scene object or @participant reference used by gestures / approach / turn-to. */
export type SceneRefKind = 'object' | 'participant';
export interface SceneRef {
    kind: SceneRefKind;
    id: string;
}
export declare function normalizeParticipantId(raw: string): string;
export declare function looksLikeSceneRef(raw: string): boolean;
export declare function parseSceneRef(raw: unknown): SceneRef | null;
export declare function sceneRefLabel(ref: SceneRef): string;
export declare function sceneRefKey(ref: SceneRef): string;
export declare function splitTrailingSceneTarget(token: string): {
    body: string;
    target?: string;
};
//# sourceMappingURL=scene-ref.d.ts.map