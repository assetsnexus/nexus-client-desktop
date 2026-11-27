export interface ClothesPieceTransform {
    mirrorX: boolean;
    mirrorY: boolean;
    mirrorZ: boolean;
    offsetX: number;
    offsetY: number;
    offsetZ: number;
    /** Uniform scale. 1 = bind size. */
    scale: number;
    /** Euler degrees. */
    rotateX: number;
    rotateY: number;
    rotateZ: number;
}
export interface ClothesOverlayPiece {
    sourceId: string;
    sourceUrl: string;
    itemId: string;
    transform?: Partial<ClothesPieceTransform>;
}
export declare function defaultClothesTransform(): ClothesPieceTransform;
export declare function normalizeClothesTransform(raw?: Partial<ClothesPieceTransform> | null): ClothesPieceTransform;
export declare function isIdentityClothesTransform(t: ClothesPieceTransform): boolean;
export declare function clothesOverlayKey(sourceId: string, itemId: string): string;
/** True when an odd number of axis mirrors flips triangle winding (det < 0). */
export declare function isOddAxisMirror(mirrorX: boolean, mirrorY: boolean, mirrorZ: boolean): boolean;
export declare function compactClothesTransform(t: ClothesPieceTransform): Partial<ClothesPieceTransform> | undefined;
//# sourceMappingURL=clothes-transform.d.ts.map