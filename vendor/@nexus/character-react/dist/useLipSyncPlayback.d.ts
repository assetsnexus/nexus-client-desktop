import type { CompanionHost, SceneRoom } from '@nexus/character-kit';
type LipSyncHost = CompanionHost | SceneRoom | null | undefined;
export declare function useLipSyncPlayback(hostOrRoom: LipSyncHost, avatarId?: string): {
    speakWithLipSync: (mediaStream: MediaStream, audioContext?: AudioContext) => Promise<void>;
    stopLipSync: () => void;
    audioContextRef: import("react").MutableRefObject<AudioContext | null>;
};
export {};
//# sourceMappingURL=useLipSyncPlayback.d.ts.map