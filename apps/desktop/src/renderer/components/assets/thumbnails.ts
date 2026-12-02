/**
 * Blueprint thumbnail resolution for the desktop assets list.
 *
 * Mirrors the portal's `blueprint-list-media`: the list payload carries media
 * refs only; an immediate URL is used as-is, otherwise
 * `anx.asset.blueprint.media.get` resolves the slot to a URL. Resolved URLs are
 * cached in memory; the browser caches the image bytes by URL.
 */

export type BlueprintMediaRef = {
  kind?: string;
  value?: string;
  fileId?: string;
  slot?: string;
};

export type BlueprintLike = {
  _id?: string;
  id?: string;
  thumbnailMediaRef?: BlueprintMediaRef;
  clusterLayoutConfig?: {
    thumbnailMediaRef?: BlueprintMediaRef;
    profilePictures?: Array<{ photoRef?: BlueprintMediaRef; photo?: string }>;
    profileImage?: string;
  };
};

function isFetchable(value: unknown): value is string {
  if (typeof value !== 'string' || !value.trim()) return false;
  const v = value.trim();
  return (
    v.startsWith('data:image/') ||
    v.startsWith('blob:') ||
    v.startsWith('http://') ||
    v.startsWith('https://') ||
    v.startsWith('/')
  );
}

export function immediateThumbnailSrc(bp: BlueprintLike | null | undefined): string | null {
  if (!bp) return null;
  const ref = bp.thumbnailMediaRef || bp.clusterLayoutConfig?.thumbnailMediaRef;
  if (ref?.kind === 'url' && isFetchable(ref.value)) return ref.value.trim();
  const first = bp.clusterLayoutConfig?.profilePictures?.[0];
  if (first?.photo && isFetchable(first.photo)) return first.photo.trim();
  if (bp.clusterLayoutConfig?.profileImage && isFetchable(bp.clusterLayoutConfig.profileImage)) {
    return bp.clusterLayoutConfig.profileImage.trim();
  }
  return null;
}
