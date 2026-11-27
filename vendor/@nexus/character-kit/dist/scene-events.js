/**
 * Compact scene / peer-action log for group chats.
 * Bots do not share tool-call history; this is the cross-agent digest.
 */
const NOISY_OPS = new Set(['emotion', 'face', 'mood', 'camera', 'wait', 'cancel']);
export const SCENE_ACTION_LIMIT = 12;
export const SCENE_COLLISION_LIMIT = 4;
const COLLISION_DEDUP_MS = 1200;
const LOG_MAX = 80;
const OUTBOUND_MAX = 40;
export function isNoisySceneOp(op) {
    return Boolean(op && NOISY_OPS.has(op));
}
function pairKey(a, b) {
    return a < b ? `${a}|${b}` : `${b}|${a}`;
}
function roundDist(m) {
    return Math.round(m * 10) / 10;
}
function publicEvent(ev) {
    return {
        at: ev.at,
        kind: ev.kind,
        agent: ev.agent,
        op: ev.op,
        target: ev.target,
        label: ev.label,
        other: ev.other,
        distM: ev.distM,
    };
}
function relevantForAgent(ev, self) {
    if (ev.kind === 'action') {
        return ev.agent.toLowerCase() !== self ? 'action' : null;
    }
    const mine = ev.agent.toLowerCase() === self || ev.other?.toLowerCase() === self;
    return mine ? 'collision' : null;
}
export class SceneEventLog {
    events = [];
    outbound = [];
    latestFace = new Map();
    lastCollisionAt = new Map();
    cursors = new Map();
    faceSent = new Map();
    seq = 0;
    clear() {
        this.events = [];
        this.outbound = [];
        this.latestFace.clear();
        this.lastCollisionAt.clear();
        this.cursors.clear();
        this.faceSent.clear();
        this.seq = 0;
    }
    recordAction(input) {
        const agent = input.agent?.trim();
        if (!agent)
            return null;
        const at = input.at ?? Date.now();
        if (input.op === 'emotion' || input.op === 'face' || input.op === 'mood') {
            this.latestFace.set(agent, input.label);
            return null;
        }
        if (isNoisySceneOp(input.op))
            return null;
        if (input.source === 'routine' || input.source === 'auto')
            return null;
        if (input.source === 'user' && (input.op === 'camera' || input.op === 'gesture'))
            return null;
        const ev = {
            at,
            kind: 'action',
            agent,
            op: input.op,
            label: input.label.slice(0, 48),
            target: input.target,
        };
        this.push(ev);
        return ev;
    }
    recordCollision(a, b, distM, at = Date.now()) {
        const left = a.trim();
        const right = b.trim();
        if (!left || !right || left === right)
            return null;
        const key = pairKey(left, right);
        const prev = this.lastCollisionAt.get(key);
        if (prev !== undefined && at - prev < COLLISION_DEDUP_MS)
            return null;
        this.lastCollisionAt.set(key, at);
        const ev = {
            at,
            kind: 'collision',
            agent: left,
            other: right,
            distM: roundDist(distM),
            op: 'contact',
            label: `contact ${left} ↔ ${right}`,
        };
        this.push(ev);
        return ev;
    }
    snapshot() {
        return this.events.map(publicEvent);
    }
    latestFaces() {
        return Object.fromEntries(this.latestFace);
    }
    /**
     * Events not yet POSTed to the backend. Faces are latest-known, not unread.
     */
    consumeOutbound() {
        const events = this.outbound.splice(0, this.outbound.length).slice(0, OUTBOUND_MAX);
        return { events, faces: this.latestFaces() };
    }
    /**
     * Compact unread digest for one bot: peer actions + collisions involving them.
     * Independent per agent so a group of N bots each see the others' moves.
     */
    drainForAgent(agent, limit = SCENE_ACTION_LIMIT) {
        const self = agent.trim().toLowerCase();
        if (!self)
            return { events: [], faces: {} };
        const last = this.cursors.get(self) ?? 0;
        const pending = this.events.filter((ev) => ev.seq > last);
        if (pending.length)
            this.cursors.set(self, pending[pending.length - 1].seq);
        const kept = [];
        let actions = 0;
        let collisions = 0;
        for (const ev of pending) {
            const kind = relevantForAgent(ev, self);
            if (kind === 'action' && actions < limit) {
                kept.push(publicEvent(ev));
                actions += 1;
            }
            else if (kind === 'collision' && collisions < SCENE_COLLISION_LIMIT) {
                kept.push(publicEvent(ev));
                collisions += 1;
            }
        }
        const faces = {};
        for (const [slug, face] of this.latestFace) {
            if (slug.toLowerCase() === self)
                continue;
            const sentKey = `${self}|${slug.toLowerCase()}`;
            if (this.faceSent.get(sentKey) === face)
                continue;
            this.faceSent.set(sentKey, face);
            faces[slug] = face;
        }
        return { events: kept, faces };
    }
    peekForAgent(agent, limit = SCENE_ACTION_LIMIT) {
        const copy = new SceneEventLog();
        copy.events = this.events.map((ev) => ({ ...ev }));
        copy.latestFace = new Map(this.latestFace);
        copy.cursors = new Map(this.cursors);
        copy.faceSent = new Map(this.faceSent);
        copy.seq = this.seq;
        return copy.drainForAgent(agent, limit).events;
    }
    push(ev) {
        const stored = { ...ev, seq: ++this.seq };
        this.events.push(stored);
        if (this.events.length > LOG_MAX)
            this.events.splice(0, this.events.length - LOG_MAX);
        this.outbound.push(publicEvent(stored));
        if (this.outbound.length > OUTBOUND_MAX) {
            this.outbound.splice(0, this.outbound.length - OUTBOUND_MAX);
        }
    }
}
export function formatSceneDigest(events, faces = {}) {
    if (!events.length && !Object.keys(faces).length)
        return '';
    const lines = ['Scene (since last turn, compact):'];
    for (const ev of events) {
        if (ev.kind === 'collision') {
            const dist = ev.distM != null ? ` ${ev.distM}m` : '';
            lines.push(`- contact @${ev.agent} ↔ ${ev.other}${dist}`);
            continue;
        }
        const target = ev.target ? ` → ${ev.target}` : '';
        const label = ev.label && ev.label !== ev.op ? ` ${ev.label}` : '';
        lines.push(`- @${ev.agent} ${ev.op ?? 'move'}${label}${target}`);
    }
    const faceBits = Object.entries(faces).map(([slug, face]) => `@${slug} ${face}`);
    if (faceBits.length)
        lines.push(`- faces: ${faceBits.join(', ')}`);
    return lines.join('\n');
}
//# sourceMappingURL=scene-events.js.map