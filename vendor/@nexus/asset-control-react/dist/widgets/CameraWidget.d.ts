import React from 'react';
import type { AssetSession, CameraEntry } from '@nexus/asset-control';
export type CameraWidgetProps = {
    session: AssetSession;
    cameras: CameraEntry[];
    activeCameraId: string;
    onSelectCamera: (id: string) => void;
};
export declare function CameraWidget({ session, cameras, activeCameraId, onSelectCamera }: CameraWidgetProps): React.ReactElement;
//# sourceMappingURL=CameraWidget.d.ts.map