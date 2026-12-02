import React from 'react';
/**
 * Small semi-transparent battery / current / power widgets over the camera.
 * Power, current and voltage are coloured relative to the min/max the client
 * has observed this session; the SOC card shows a charging state derived from
 * the voltage trend (or a `charging` metric when the asset exposes one).
 */
export declare function BatteryWidget({ latest }: {
    latest: Record<string, number>;
}): React.ReactElement | null;
//# sourceMappingURL=BatteryWidget.d.ts.map