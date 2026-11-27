export type AskAgentToJoinProps = {
    roomId: string;
    /** Host wires anx room invite / add participant. */
    inviteParticipant: (args: {
        roomId: string;
        participantKind: 'agent' | 'user';
        agentId?: string;
        email?: string;
    }) => Promise<void>;
    addRoomParticipant?: (args: {
        roomId: string;
        userId?: string;
        agentId?: string;
    }) => Promise<void>;
};
export declare function AskAgentToJoin({ roomId, inviteParticipant, addRoomParticipant, }: AskAgentToJoinProps): import("react").JSX.Element;
//# sourceMappingURL=AskAgentToJoin.d.ts.map