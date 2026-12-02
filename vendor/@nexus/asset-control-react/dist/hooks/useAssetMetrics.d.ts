import type { SeriesPoint } from '@nexus/live-metrics';
import { type AssetSession } from '@nexus/asset-control';
export type AssetMetrics = {
    latest: Record<string, number>;
    seriesFor: (key: string) => SeriesPoint[];
};
/** Open the live metrics socket once and expose latest values + series. */
export declare function useAssetMetrics(session: AssetSession): AssetMetrics;
//# sourceMappingURL=useAssetMetrics.d.ts.map