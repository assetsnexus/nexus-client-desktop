import type { ParticipantPresenceV1 } from './presence-types.js';
export type AvatarStudioUploadResult = {
    /** Catalog serve URL — never a blob: URL. */
    url: string;
    assetId?: string;
    validationStatus?: ParticipantPresenceV1['vrmValidationStatus'];
};
export type AvatarStudioProps = {
    value?: ParticipantPresenceV1;
    onChange: (presence: ParticipantPresenceV1) => void;
    /** Called when user clicks routine preview — host should call host.playGesture(id). */
    onPreviewGesture?: (gestureId: string) => void;
    /**
     * Host uploads the file via `anx.inference.avatar-assets.upload` (ClamAV)
     * and returns the catalog URL. Studio never creates blob: URLs.
     */
    onUploadVrm?: (file: File) => Promise<AvatarStudioUploadResult | string | null | undefined>;
    scopeKey?: string;
};
export declare function AvatarStudio({ value, onChange, onPreviewGesture, onUploadVrm, }: AvatarStudioProps): import("react").JSX.Element;
//# sourceMappingURL=AvatarStudio.d.ts.map