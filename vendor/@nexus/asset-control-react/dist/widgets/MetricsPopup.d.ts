import React from 'react';
import type { SeriesPoint } from '@nexus/live-metrics';
export type MetricsPopupProps = {
    latest: Record<string, number>;
    seriesFor: (key: string) => SeriesPoint[];
    onClose: () => void;
};
export declare function MetricsPopup({ latest, seriesFor, onClose }: MetricsPopupProps): React.ReactElement;
//# sourceMappingURL=MetricsPopup.d.ts.map