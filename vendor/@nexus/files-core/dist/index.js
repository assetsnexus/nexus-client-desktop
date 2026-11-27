// src/index.ts
function capabilitiesFromBackend(raw) {
  return {
    read: raw?.read !== false,
    partialWrite: Boolean(raw?.partialWrite),
    revert: Boolean(raw?.revert),
    livePreview: Boolean(raw?.livePreview),
    shareLinks: raw?.shareLinks !== false,
    pageDwell: Boolean(raw?.pageDwell)
  };
}
function limitationBadges(item) {
  const fromItem = Array.isArray(item.limitations) ? item.limitations : [];
  if (item.source === "external_bucket" && !fromItem.includes("provider_limited")) {
    return fromItem.concat("provider_limited");
  }
  return fromItem;
}
function nextIfMatchRevision(current) {
  return typeof current === "number" && Number.isFinite(current) ? current : 0;
}
function isImageMime(mimeType, filename) {
  const mime = String(mimeType || "").toLowerCase();
  if (mime.startsWith("image/")) return true;
  return /\.(png|jpe?g|gif|webp|avif|bmp)$/i.test(String(filename || ""));
}
export {
  capabilitiesFromBackend,
  isImageMime,
  limitationBadges,
  nextIfMatchRevision
};
