"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  capabilitiesFromBackend: () => capabilitiesFromBackend,
  isImageMime: () => isImageMime,
  limitationBadges: () => limitationBadges,
  nextIfMatchRevision: () => nextIfMatchRevision
});
module.exports = __toCommonJS(index_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  capabilitiesFromBackend,
  isImageMime,
  limitationBadges,
  nextIfMatchRevision
});
