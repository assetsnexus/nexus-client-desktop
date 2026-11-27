import { jsxs as l, jsx as n, Fragment as h } from "react/jsx-runtime";
import { resolveOpenTarget as v, meetingViewTabs as z, agentParticipantCount as w, availableVoiceModes as C, preferredVoiceMode as T, voiceModeUnavailableReason as D } from "@nexus/meetings-core";
import { endpointTlsWarning as L, meetingViewTabs as Q, resolveVoiceEngineEndpoint as X } from "@nexus/meetings-core";
import { useState as R, useMemo as V } from "react";
const A = {
  nexus: "#7aa2f7",
  zoom: "#4a9eff",
  teams: "#8b8bf5",
  google_meet: "#4ade80",
  webex: "#38bdf8",
  custom: "#a78bfa",
  in_person: "#94a3b8"
}, I = {
  display: "flex",
  flexDirection: "column",
  gap: 4,
  padding: "10px 12px",
  borderRadius: 10,
  background: "#151b22",
  border: "1px solid #2a333d",
  color: "#e8eef4",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
  cursor: "pointer",
  textAlign: "left"
};
function $(e) {
  if (e.allDay) return "All day";
  const t = new Date(e.startsAt), i = new Date(e.endsAt), r = { hour: "2-digit", minute: "2-digit" };
  return `${t.toLocaleTimeString(void 0, r)} – ${i.toLocaleTimeString(void 0, r)}`;
}
function q({ card: e, onOpen: t, onOpenRoom: i, compact: r }) {
  const s = v(e);
  function o() {
    if (t) {
      t(e);
      return;
    }
    if (s.kind === "room") {
      i == null || i(s.roomId, e);
      return;
    }
    s.kind === "external" && typeof window < "u" && window.open(s.url, "_blank", "noopener,noreferrer");
  }
  const a = e.clickable;
  return /* @__PURE__ */ l(
    "button",
    {
      type: "button",
      disabled: !a,
      onClick: o,
      style: {
        ...I,
        borderLeft: `3px solid ${A[e.provider] ?? "#94a3b8"}`,
        opacity: e.cancelled ? 0.55 : 1,
        cursor: a ? "pointer" : "default",
        textDecoration: e.cancelled ? "line-through" : "none"
      },
      children: [
        /* @__PURE__ */ n("strong", { style: { fontSize: r ? 12 : 14 }, children: e.title }),
        /* @__PURE__ */ l("span", { style: { fontSize: 12, color: "#9aa7b5" }, children: [
          $(e),
          " · ",
          e.providerLabel,
          s.kind === "describe" && e.description ? ` · ${e.description}` : ""
        ] }),
        e.myStatus === "needs_action" ? /* @__PURE__ */ n("span", { style: { fontSize: 11, color: "#fbbf24" }, children: "Awaiting your reply" }) : null
      ]
    }
  );
}
const N = {
  display: "flex",
  flexDirection: "column",
  height: "100%",
  minHeight: 0,
  background: "#0b0f14",
  color: "#e8eef4",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
}, _ = {
  display: "flex",
  gap: 6,
  padding: "8px 10px",
  borderBottom: "1px solid #1e2731"
}, y = {
  padding: "5px 10px",
  borderRadius: 8,
  border: "1px solid #3a4654",
  background: "#1c2430",
  color: "#e8eef4",
  cursor: "pointer",
  fontSize: 12
};
function F({ card: e, session: t, videoSlot: i, sceneSlot: r, onModerate: s }) {
  const o = z(e), [a, u] = R(o[0] ?? "participants"), p = w(t);
  return /* @__PURE__ */ l("div", { style: N, children: [
    /* @__PURE__ */ l("div", { style: _, children: [
      o.map((d) => /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          onClick: () => u(d),
          style: {
            ...y,
            background: a === d ? "#243244" : "#1c2430",
            textTransform: "capitalize"
          },
          children: d
        },
        d
      )),
      /* @__PURE__ */ n("span", { style: { flex: 1 } }),
      e.provider === "nexus" && p > 0 ? /* @__PURE__ */ l("span", { style: { fontSize: 11, color: "#9aa7b5" }, children: [
        p,
        " agent(s)"
      ] }) : null
    ] }),
    /* @__PURE__ */ l("div", { style: { flex: 1, minHeight: 0, overflow: "auto", padding: 12 }, children: [
      a === "video" ? i ?? /* @__PURE__ */ n("p", { style: { color: "#9aa7b5" }, children: "Video surface unavailable." }) : null,
      a === "screenshare" ? /* @__PURE__ */ n("p", { style: { color: "#9aa7b5" }, children: "Screenshare surface." }) : null,
      a === "scene" ? r ?? /* @__PURE__ */ n("p", { style: { color: "#9aa7b5" }, children: "No 3D scene bound to this room." }) : null,
      a === "participants" ? /* @__PURE__ */ l("ul", { style: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 6 }, children: [
        t.participants.map((d) => /* @__PURE__ */ n(U, { participant: d, onModerate: s }, d.id)),
        t.participants.length === 0 ? /* @__PURE__ */ n("li", { style: { color: "#9aa7b5", fontSize: 13 }, children: "No one is in the room yet." }) : null
      ] }) : null
    ] })
  ] });
}
function U({
  participant: e,
  onModerate: t
}) {
  const i = e.kind === "agent" || e.kind === "virtual_agent" || e.kind === "asset_agent";
  return /* @__PURE__ */ l(
    "li",
    {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 8px",
        borderRadius: 8,
        background: "#151b22",
        border: "1px solid #232c36"
      },
      children: [
        /* @__PURE__ */ n("strong", { style: { fontSize: 13 }, children: e.displayName }),
        /* @__PURE__ */ l("span", { style: { fontSize: 11, color: "#6b7784" }, children: [
          i ? "agent" : "user",
          " · ",
          e.transport,
          e.muted ? " · muted" : "",
          e.listening ? "" : " · listening off"
        ] }),
        /* @__PURE__ */ n("span", { style: { flex: 1 } }),
        t ? /* @__PURE__ */ l(h, { children: [
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              style: { ...y, padding: "2px 8px" },
              onClick: () => t(e.id, "mute", !e.muted),
              children: e.muted ? "Unmute" : "Mute"
            }
          ),
          i ? /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              style: { ...y, padding: "2px 8px" },
              onClick: () => t(e.id, "disable-listening", e.listening),
              children: e.listening ? "Disable listening" : "Enable listening"
            }
          ) : null
        ] }) : null
      ]
    }
  );
}
const E = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  flexWrap: "wrap",
  padding: "8px 10px",
  borderRadius: 10,
  background: "#151b22",
  border: "1px solid #232c36"
}, f = (e) => ({
  padding: "5px 10px",
  borderRadius: 8,
  border: `1px solid ${e ? "#3f6cb0" : "#3a4654"}`,
  background: e ? "#2f5c9e" : "#1c2430",
  color: e ? "#fff" : "#e8eef4",
  cursor: "pointer",
  fontSize: 12
});
function M({
  capabilities: e,
  mode: t,
  active: i,
  statusText: r,
  muted: s,
  fellBack: o,
  preferLocal: a,
  onSelectMode: u,
  onTogglePreferLocal: p,
  onStart: d,
  onEnd: x,
  onToggleMute: m
}) {
  const k = V(() => C(e), [e]), b = t ?? T(e);
  return /* @__PURE__ */ l("div", { style: E, children: [
    /* @__PURE__ */ n("span", { style: { fontSize: 12, color: "#9aa7b5" }, children: "Voice" }),
    ["realtime", "pipeline"].map((c) => {
      const g = k.includes(c), S = g ? null : D(e, c);
      return /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          style: { ...f(b === c), opacity: g ? 1 : 0.5 },
          disabled: !g,
          title: S ?? void 0,
          onClick: () => u == null ? void 0 : u(c),
          children: c === "realtime" ? "Realtime (WebRTC)" : "STT / TTS"
        },
        c
      );
    }),
    b === "pipeline" ? /* @__PURE__ */ l("label", { style: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#9aa7b5" }, children: [
      /* @__PURE__ */ n(
        "input",
        {
          type: "checkbox",
          checked: !!a,
          onChange: (c) => p == null ? void 0 : p(c.target.checked)
        }
      ),
      "Prefer on-device engines"
    ] }) : null,
    /* @__PURE__ */ n("span", { style: { flex: 1 } }),
    o ? /* @__PURE__ */ n("span", { style: { fontSize: 11, color: "#fbbf24" }, children: "Fell back to STT/TTS" }) : null,
    r ? /* @__PURE__ */ n("span", { style: { fontSize: 11, color: "#6b7784" }, children: r }) : null,
    i ? /* @__PURE__ */ l(h, { children: [
      /* @__PURE__ */ n("button", { type: "button", style: f(!1), onClick: m, children: s ? "Unmute" : "Mute" }),
      /* @__PURE__ */ n("button", { type: "button", style: f(!1), onClick: x, children: "End" })
    ] }) : /* @__PURE__ */ n("button", { type: "button", style: f(!0), disabled: !b, onClick: d, children: b ? "Start call" : "Voice unavailable" })
  ] });
}
const W = (e) => ({
  display: "flex",
  alignItems: "center",
  gap: 6,
  padding: "4px 8px",
  borderRadius: 999,
  border: `1px solid #${e.statusColor.toString(16).padStart(6, "0")}`,
  background: "#12171c",
  color: "#e8eef4",
  fontSize: 12
});
function G({
  occupants: e,
  sceneRenderer: t,
  voice: i,
  onFocusOccupant: r,
  emptyHint: s
}) {
  return /* @__PURE__ */ l("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
    i ? /* @__PURE__ */ n(M, { ...i }) : null,
    t ?? /* @__PURE__ */ n("div", { style: { padding: 12, borderRadius: 10, background: "#12171c", border: "1px solid #232c36" }, children: /* @__PURE__ */ n("p", { style: { margin: 0, color: "#9aa7b5", fontSize: 12 }, children: s ?? "No 3D scene is bound to this room." }) }),
    /* @__PURE__ */ l("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
      e.map((o) => /* @__PURE__ */ l(
        "button",
        {
          type: "button",
          style: W(o),
          title: o.present ? void 0 : "No verified avatar — showing a status stand-in",
          onClick: () => r == null ? void 0 : r(o.id),
          children: [
            /* @__PURE__ */ n("span", { children: o.label }),
            o.agent ? /* @__PURE__ */ n("span", { style: { color: "#b07cff" }, children: "agent" }) : null,
            o.speaking ? /* @__PURE__ */ n("span", { "aria-label": "speaking", children: "🔊" }) : null,
            o.present ? null : /* @__PURE__ */ n("span", { style: { color: "#6b7784" }, children: "·" })
          ]
        },
        o.id
      )),
      e.length === 0 ? /* @__PURE__ */ n("span", { style: { fontSize: 12, color: "#6b7784" }, children: "No participants in the scene yet." }) : null
    ] })
  ] });
}
export {
  q as MeetingCard,
  G as MeetingSceneTab,
  F as MeetingView,
  M as MeetingVoiceBar,
  L as endpointTlsWarning,
  Q as meetingViewTabs,
  X as resolveVoiceEngineEndpoint
};
//# sourceMappingURL=index.mjs.map
