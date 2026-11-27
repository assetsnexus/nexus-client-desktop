const STORAGE_KEY = 'nexus.participant.presence.v1';
function storage() {
    if (typeof localStorage === 'undefined')
        return null;
    return localStorage;
}
/** Local-only presence draft (e.g. avatar studio before save). */
export function readLocalPresenceDraft(scopeKey) {
    const store = storage();
    if (!store)
        return null;
    try {
        const raw = JSON.parse(store.getItem(STORAGE_KEY) || '{}');
        return raw[scopeKey] ?? null;
    }
    catch {
        return null;
    }
}
export function writeLocalPresenceDraft(scopeKey, presence) {
    const store = storage();
    if (!store)
        return;
    try {
        const raw = JSON.parse(store.getItem(STORAGE_KEY) || '{}');
        raw[scopeKey] = { v: 1, ...presence };
        store.setItem(STORAGE_KEY, JSON.stringify(raw));
    }
    catch {
        /* quota */
    }
}
/**
 * Read soft presence from user profile / membership publicProfile / agent record.
 * Portal can import these helpers instead of duplicating field paths.
 */
export function readPresenceFromProfile(source) {
    if (!source)
        return { v: 1 };
    const nested = source.publicProfile?.presence ?? source.presence;
    const vrmUrl = nested?.vrmUrl ??
        source.publicProfile?.avatar3dUrl ??
        source.avatar3dUrl ??
        undefined;
    return {
        v: 1,
        ...nested,
        vrmUrl: vrmUrl ?? nested?.vrmUrl,
    };
}
/** Build a patch object for anx.profile / agent update commands (non-destructive merge). */
export function writePresenceIntoProfilePatch(presence, opts) {
    const p = { v: 1, ...presence };
    if (opts?.agent) {
        return {
            avatar3dUrl: p.vrmUrl ?? null,
            presence: p,
        };
    }
    return {
        avatar3dUrl: p.vrmUrl ?? null,
        publicProfile: {
            avatar3dUrl: p.vrmUrl ?? null,
            presence: p,
        },
        presence: p,
    };
}
//# sourceMappingURL=presencePersistence.js.map