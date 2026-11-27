import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
export function AskAgentToJoin({ roomId, inviteParticipant, addRoomParticipant, }) {
    const [agentId, setAgentId] = useState('');
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState(null);
    async function submit(e) {
        e.preventDefault();
        if (!agentId.trim())
            return;
        setBusy(true);
        setMessage(null);
        try {
            if (addRoomParticipant) {
                await addRoomParticipant({ roomId, agentId: agentId.trim() });
            }
            else {
                await inviteParticipant({
                    roomId,
                    participantKind: 'agent',
                    agentId: agentId.trim(),
                });
            }
            setMessage('Invite sent.');
            setAgentId('');
        }
        catch (err) {
            setMessage(err instanceof Error ? err.message : String(err));
        }
        finally {
            setBusy(false);
        }
    }
    return (_jsxs("form", { onSubmit: submit, style: { display: 'grid', gap: 8 }, children: [_jsxs("label", { style: { display: 'grid', gap: 4 }, children: [_jsx("span", { children: "Agent id" }), _jsx("input", { value: agentId, onChange: (e) => setAgentId(e.target.value), placeholder: "agent-uuid" })] }), _jsx("button", { type: "submit", disabled: busy || !agentId.trim(), children: busy ? 'Inviting…' : 'Ask agent to join room' }), message ? _jsx("p", { children: message }) : null] }));
}
//# sourceMappingURL=AskAgentToJoin.js.map