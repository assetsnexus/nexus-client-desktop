/**
 * 3D scene theme presets shared by the solo avatar, room, and cluster stages.
 *
 * The scene is WebGL, so it cannot read CSS variables directly. Each preset
 * names the background, grid, and light values; hosts pass a preset name (or a
 * custom object) and can switch at runtime via `setTheme`.
 */
export type Nexus3DThemeName = 'dark' | 'light';
export type Nexus3DTheme = {
    name: Nexus3DThemeName;
    /** Clear colour behind the stage. */
    background: number;
    /** Grid helper centre / edge colours. */
    gridMajor: number;
    gridMinor: number;
    /** Key (directional) light. */
    keyColor: number;
    keyIntensity: number;
    /** Flat ambient fill. */
    ambientColor: number;
    ambientIntensity: number;
    /** Hemisphere sky/ground fill (room + companion scene). */
    hemiSky: number;
    hemiGround: number;
    hemiIntensity: number;
};
export declare const NEXUS_3D_THEMES: Record<Nexus3DThemeName, Nexus3DTheme>;
/** Resolve a preset name, a custom theme, or nothing (dark default). */
export declare function resolve3DTheme(value?: Nexus3DThemeName | Nexus3DTheme | null): Nexus3DTheme;
/** The preset name for a resolved theme (for hosts that store only a name). */
export declare function theme3DName(value?: Nexus3DThemeName | Nexus3DTheme | null): Nexus3DThemeName;
