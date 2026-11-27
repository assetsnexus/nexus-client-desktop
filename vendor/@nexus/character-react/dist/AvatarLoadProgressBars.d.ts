import type { CSSProperties } from 'react';
import type { AvatarAssetLoadProgress } from '@nexus/character-kit';
export type AvatarLoadProgressBarsProps = {
    progress: AvatarAssetLoadProgress;
    className?: string;
    style?: CSSProperties;
};
/**
 * Thin top-of-view progress: model bar always while loading; gestures bar only when motions load.
 */
export declare function AvatarLoadProgressBars({ progress, className, style }: AvatarLoadProgressBarsProps): import("react").JSX.Element | null;
//# sourceMappingURL=AvatarLoadProgressBars.d.ts.map