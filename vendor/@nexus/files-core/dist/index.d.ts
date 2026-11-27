type CollectionItemKind = 'file' | 'entity';
type CollectionItemSource = 'conversation_media' | 'storage_bucket' | 'external_bucket';
type CollectionItemRef = {
    id: string;
    kind: CollectionItemKind;
    source?: CollectionItemSource;
    fileId?: string;
    entityType?: string;
    entityId?: string;
    label: string;
    mimeType?: string;
    revisionNo?: number;
    viaDataRoomId?: string;
    limitations?: string[];
};
type StorageCapabilityFlags = {
    read: boolean;
    partialWrite: boolean;
    revert: boolean;
    livePreview: boolean;
    shareLinks: boolean;
    pageDwell: boolean;
};
declare function capabilitiesFromBackend(raw: Partial<StorageCapabilityFlags> | null | undefined): StorageCapabilityFlags;
declare function limitationBadges(item: Pick<CollectionItemRef, 'limitations' | 'source'>): string[];
declare function nextIfMatchRevision(current: number | undefined): number;
declare function isImageMime(mimeType?: string, filename?: string): boolean;

export { type CollectionItemKind, type CollectionItemRef, type CollectionItemSource, type StorageCapabilityFlags, capabilitiesFromBackend, isImageMime, limitationBadges, nextIfMatchRevision };
