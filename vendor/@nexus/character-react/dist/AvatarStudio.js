import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useMemo, useState } from 'react';
import { PRESENCE_MOODS } from '@nexus/character-kit';
import { emptyPresence } from './presence-types.js';
export function AvatarStudio({ value, onChange, onPreviewGesture, onUploadVrm, }) {
    const merged = useMemo(() => ({ ...emptyPresence(), ...value }), [value]);
    const [clothesText, setClothesText] = useState(() => merged.clothes ? JSON.stringify(merged.clothes, null, 2) : '');
    const [statusMotionsText, setStatusMotionsText] = useState(() => merged.settings?.status_motions
        ? JSON.stringify(merged.settings.status_motions, null, 2)
        : '{}');
    const [previewGestureId, setPreviewGestureId] = useState('wave');
    const [uploadBusy, setUploadBusy] = useState(false);
    const [uploadError, setUploadError] = useState(null);
    const patch = useCallback((partial) => {
        onChange({ ...merged, ...partial, v: 1 });
    }, [merged, onChange]);
    const patchSettings = useCallback((partial) => {
        onChange({
            ...merged,
            v: 1,
            settings: { ...merged.settings, ...partial },
        });
    }, [merged, onChange]);
    const onVrmFile = useCallback(async (file) => {
        if (!file)
            return;
        setUploadError(null);
        if (!onUploadVrm) {
            setUploadError('Upload requires a catalog handler (blob: previews are disabled).');
            return;
        }
        setUploadBusy(true);
        try {
            const result = await onUploadVrm(file);
            const url = typeof result === 'string'
                ? result
                : result && typeof result.url === 'string'
                    ? result.url
                    : null;
            if (!url || url.startsWith('blob:')) {
                setUploadError('Upload did not return a catalog URL.');
                return;
            }
            const validationStatus = typeof result === 'object' && result && 'validationStatus' in result
                ? result.validationStatus
                : 'pending_admin';
            const assetId = typeof result === 'object' && result && typeof result.assetId === 'string'
                ? result.assetId
                : undefined;
            patch({
                vrmUrl: url,
                vrmAssetId: assetId,
                vrmValidationStatus: validationStatus === 'verified' ||
                    validationStatus === 'rejected' ||
                    validationStatus === 'pending_admin'
                    ? validationStatus
                    : 'pending_admin',
            });
        }
        catch (err) {
            setUploadError(err instanceof Error ? err.message : String(err));
        }
        finally {
            setUploadBusy(false);
        }
    }, [onUploadVrm, patch]);
    return (_jsxs("div", { className: "nexus-avatar-studio", style: { display: 'grid', gap: 12, maxWidth: 520 }, children: [_jsxs("label", { style: { display: 'grid', gap: 4 }, children: [_jsx("span", { children: "VRM URL" }), _jsx("input", { type: "url", value: merged.vrmUrl ?? '', onChange: (e) => {
                            const next = e.target.value || undefined;
                            if (next?.startsWith('blob:')) {
                                setUploadError('blob: URLs are not allowed — upload via the catalog.');
                                return;
                            }
                            patch({ vrmUrl: next, vrmValidationStatus: undefined, vrmAssetId: undefined });
                        }, placeholder: "https://\u2026/avatar.vrm or catalog /api/inference/avatar-assets/\u2026" }), _jsx("input", { type: "file", accept: ".vrm,model/gltf-binary,application/octet-stream", disabled: uploadBusy || !onUploadVrm, onChange: (e) => {
                            const file = e.target.files?.[0];
                            e.target.value = '';
                            void onVrmFile(file);
                        } }), !onUploadVrm ? (_jsx("span", { style: { fontSize: 12, opacity: 0.75 }, children: "File upload disabled until the host provides onUploadVrm (catalog + ClamAV)." })) : null, uploadBusy ? _jsx("span", { style: { fontSize: 12 }, children: "Uploading\u2026" }) : null, uploadError ? (_jsx("span", { style: { fontSize: 12, color: '#b00020' }, role: "alert", children: uploadError })) : null, merged.vrmValidationStatus ? (_jsxs("span", { style: { fontSize: 12, opacity: 0.8 }, children: ["Validation: ", merged.vrmValidationStatus] })) : null] }), _jsxs("label", { style: { display: 'grid', gap: 4 }, children: [_jsx("span", { children: "Default mood" }), _jsx("select", { value: merged.defaultMood ?? 'neutral', onChange: (e) => patch({ defaultMood: e.target.value }), children: Object.values(PRESENCE_MOODS).map((m) => (_jsx("option", { value: m.id, children: m.description ? `${m.id} — ${m.description.slice(0, 48)}` : m.id }, m.id))) })] }), _jsxs("label", { style: { display: 'grid', gap: 4 }, children: [_jsx("span", { children: "Gesture manifest URL" }), _jsx("input", { type: "url", value: merged.gestureManifestUrl ?? '', onChange: (e) => {
                            const next = e.target.value || undefined;
                            if (next?.startsWith('blob:')) {
                                setUploadError('blob: URLs are not allowed.');
                                return;
                            }
                            patch({
                                gestureManifestUrl: next,
                                gestureManifestValidationStatus: undefined,
                                gestureManifestAssetId: undefined,
                            });
                        } })] }), _jsxs("label", { style: { display: 'grid', gap: 4 }, children: [_jsx("span", { children: "Clothes (JSON)" }), _jsx("textarea", { rows: 4, value: clothesText, onChange: (e) => {
                            setClothesText(e.target.value);
                            try {
                                const parsed = JSON.parse(e.target.value || '{}');
                                patch({ clothes: parsed });
                            }
                            catch {
                                /* wait for valid JSON */
                            }
                        } })] }), _jsxs("label", { style: { display: 'grid', gap: 4 }, children: [_jsx("span", { children: "Status motions (JSON map)" }), _jsx("textarea", { rows: 3, value: statusMotionsText, onChange: (e) => {
                            setStatusMotionsText(e.target.value);
                            try {
                                const parsed = JSON.parse(e.target.value || '{}');
                                patchSettings({ status_motions: parsed });
                            }
                            catch {
                                /* invalid */
                            }
                        } })] }), _jsxs("label", { style: { display: 'flex', gap: 8, alignItems: 'center' }, children: [_jsx("input", { type: "checkbox", checked: merged.settings?.lip_sync_enabled !== false, onChange: (e) => patchSettings({ lip_sync_enabled: e.target.checked }) }), _jsx("span", { children: "Lip-sync enabled" })] }), _jsxs("div", { style: { display: 'flex', gap: 8, alignItems: 'center' }, children: [_jsx("input", { value: previewGestureId, onChange: (e) => setPreviewGestureId(e.target.value), placeholder: "gesture id", "aria-label": "Preview gesture id" }), _jsx("button", { type: "button", onClick: () => onPreviewGesture?.(previewGestureId), children: "Preview routine / gesture" })] })] }));
}
//# sourceMappingURL=AvatarStudio.js.map