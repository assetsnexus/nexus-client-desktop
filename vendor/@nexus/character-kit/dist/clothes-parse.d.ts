import type { ClothesOverlayPiece } from './clothes-transform.js';
export declare const CLOTHES_NONE_ID = "none";
export declare const CLOTHES_DEFAULT_ID = "default";
export type ClothesCategory = 'tops' | 'bottoms' | 'shoes' | 'onepiece' | 'accessory' | 'other';
export type ClothesSelectMode = 'none' | 'default' | 'items';
export interface ClothesItem {
    id: string;
    label: string;
    category: ClothesCategory;
}
export interface ClothesGroup {
    category: ClothesCategory;
    label: string;
    items: ClothesItem[];
}
export interface ClothesSelection {
    mode: ClothesSelectMode;
    /** Item or category ids when mode is `items`. */
    ids: string[];
}
export interface ClothesSpec {
    /** none | default | catalog id | native group id | tops+shoes */
    id?: string;
    /** Visible native item/category ids. Empty means none; omit with no id means default. */
    ids?: string[];
    /**
     * Legacy full-outfit overlay URL. Used only when `overlayPieces` is omitted:
     * all clothing from that VRM is added on top of native slots.
     */
    url?: string | null;
    /** Additive overlay pieces (combinable with native clothes). */
    overlayPieces?: ClothesOverlayPiece[];
}
export declare const CLOTHES_CATEGORY_ORDER: ClothesCategory[];
export declare const CLOTHES_CATEGORY_LABEL: Record<ClothesCategory, string>;
export declare function isReservedClothesId(id: string): boolean;
export declare function normalizeClothesId(raw: string | undefined | null): string;
/**
 * Classify a VRoid / VRM material or mesh as a clothing item, or null if it is body/face/hair.
 * Slot names (Tops / Bottoms / Shoes / Onepiece / Accessory) count even without `_CLOTH`.
 */
export declare function parseClothesMaterialName(name: string): ClothesItem | null;
/** Split `tops+shoes`, `tops,shoes`, or an ids array into normalized clothes ids. */
export declare function parseClothesIdList(raw: string | string[] | undefined | null): string[];
export declare function resolveClothesSelection(spec: {
    id?: string | null;
    ids?: string[] | string | null;
}): ClothesSelection;
export declare function isClothesItemSelected(item: ClothesItem, selection: ClothesSelection): boolean;
export declare function summarizeClothesSelection(selection: ClothesSelection): string;
export declare function groupClothesByCategory(items: ClothesItem[]): ClothesGroup[];
export declare function uniqueClothesItems(items: ClothesItem[]): ClothesItem[];
export declare function describeClothesState(opts: {
    id: string;
    ids?: string[];
    native: ClothesItem[];
    overlayUrl?: string | null;
}): {
    id: string;
    ids: string[];
    mode: ClothesSelectMode | 'overlay';
    overlayUrl: string | null;
    native: ClothesItem[];
    groups: ClothesGroup[];
};
//# sourceMappingURL=clothes-parse.d.ts.map