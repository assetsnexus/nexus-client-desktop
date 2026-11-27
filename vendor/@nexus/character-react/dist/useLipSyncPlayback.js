import { useCallback, useRef } from 'react';
function resolveSpeakTarget(host, avatarId) {
    if (!host)
        return null;
    if ('speakWithLipSync' in host && typeof host.speakWithLipSync === 'function') {
        return host;
    }
    if ('getAvatar' in host && typeof host.getAvatar === 'function' && avatarId) {
        const handle = host.getAvatar(avatarId);
        if (handle?.controller) {
            const ctrl = handle.controller;
            return {
                speakWithLipSync: (stream, ctx) => ctrl.speakWithLipSync(stream, ctx),
                stopLipSync: () => ctrl.stopLipSync(),
            };
        }
    }
    return null;
}
export function useLipSyncPlayback(hostOrRoom, avatarId) {
    const audioContextRef = useRef(null);
    const speakWithLipSync = useCallback(async (mediaStream, audioContext) => {
        const target = resolveSpeakTarget(hostOrRoom, avatarId);
        if (!target)
            return;
        const ctx = audioContext ?? audioContextRef.current ?? new AudioContext();
        audioContextRef.current = ctx;
        await target.speakWithLipSync(mediaStream, ctx);
    }, [hostOrRoom, avatarId]);
    const stopLipSync = useCallback(() => {
        resolveSpeakTarget(hostOrRoom, avatarId)?.stopLipSync();
    }, [hostOrRoom, avatarId]);
    return { speakWithLipSync, stopLipSync, audioContextRef };
}
//# sourceMappingURL=useLipSyncPlayback.js.map