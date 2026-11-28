import { jsx as i, Fragment as Jt, jsxs as d } from "react/jsx-runtime";
import { useSyncExternalStore as no, useRef as J, useState as I, useEffect as W, useCallback as ae, useLayoutEffect as ro, useMemo as ge, useId as Zl } from "react";
import { DEFAULT_FEATURES as ec, createOutgoingSendQueue as tc, createOutgoingQueueMetrics as nc, StreamEndpointResolver as rc, subscribeConversationActivity as sc, sessionListPresence as ac, outgoingThreadKey as ic, fallbackTransportSelected as oc, shouldHoldOutgoingForNexus as lc, outgoingQueueBannerText as cc, reduceReachLatch as Qn, flushOutgoingMessages as uc, shouldAutoFlushOutgoing as dc, voiceActivityStore as St, findChatContact as In, buildContactThreadIndex as hc, conversationHighlightsAgent as ms, partitionTimelineRuns as fc, selectPromotedCheckBackRun as mc, parseScheduleCheckBackResult as pc, isCheckBackOverdue as Pa, isScheduleCheckBackTool as so, isCheckBackWaiting as gc, checkBackRemainingMs as yc, isCheckBackTriggerSettledError as vc, formatCheckBackCountdown as bc, explainLastAction as _c, parsePrecedentUse as xc, parseMediaImages as Ic, presentToolRunRow as Cc, explainHasReason as wc, explainInputFromRun as kc, isVoiceBubble as Nc, isPostedFromVoice as Sc, filterSttModelsForPicker as ps, modelHasSttCapability as La, DictationFailure as Pt, micFailureCode as Tc, DEFAULT_SPEECH_CHUNKING_CONFIG as Ac, hashContent as Mc, splitSpeechChunks as Ec, nextSpeechChunk as Rc, getContactTts as Pc, listAudioModels as ao, listTtsVoices as Lc, setContactTts as Uc, clearContactTts as Ua, createAndPollTts as $c, playAudioUrl as Bc, parseMentions as Dc, isRetryableOutgoingFailure as Oc, latestUnsentUserTurnId as jc, decideDictationCapture as Br, createLiveSttSession as Fc, connectLiveSttWebSocket as qc, transcribeOrNull as Wc, transcriptionFailureCode as zc, uploadOptsForChatFileDestination as Hc, fundingQuickSelectModel as Vc, guestContinuePresentation as Kc, UNTITLED_CONVERSATION_LABEL as Gc, resolveConversationLabel as io, ownerMarkUrl as Yc, parseOwnerAttribution as Jc, conversationPartnerNameOf as Xc, createPresenceStore as gs, createVoiceModeState as Qc, readPresenceFromProfile as Zc, createSpeakTurnController as eu, collectSubAgentRuns as tu, visibleSubAgentStripRuns as nu, isActiveSubAgentStripStatus as ru, messageAgentRun as su, getAgentRun as au, cancelAgentRun as iu, resumeAgentRun as ou, pauseAgentRun as lu, usageBarModel as ys, HOSTING_BADGE_LABELS as cu, DATA_POLICY_BADGE_LABELS as Dr, modelPriceSymbols as uu, chatModelPriceLevel as du, isChatAgentPickerModel as hu, modeLabel as Cn, planProgressLabel as fu, mergeParticipantPresenceV1 as lr, writePresenceIntoProfilePatch as oo, resolveConversationListMode as mu, parseHighlightAgentId as pu, buildWorkingOnSummary as gu, buildPermissionSummary as lo, threadEmptyLabel as yu, resolveDisplayAvatar as vu, lockedAgentVisibleName as bu, contextUsageModel as _u, parseLockedAgent as xu, createNexusChat as Iu, initialFundingGate as Cu, createAgentAccessClient as wu, applyAccessDecision as ku, applyTurnFailure as Nu, resolveReasoningEffortLevels as Su, workingOnRunsFromTurns as Tu, isUnreachableLabel as Au, filterConversationsForLockedAgent as $a, modelSupportsSttStream as Mu, permissionSummaryIsEmpty as Ba, selectFunding as Da, sessionErrorAfterFailure as Eu } from "@nexus/chat-core";
import { DEFAULT_FEATURES as Wg, VoiceActivityStore as zg, buildPermissionSummary as Hg, buildWorkingOnSummary as Vg, createNexusChat as Kg, createPresenceStore as Gg, createVoiceModeState as Yg, explainHasReason as Jg, explainInputFromRun as Xg, explainLastAction as Qg, findChatContact as Zg, maskAudience as ey, mergeParticipantPresenceV1 as ty, modeLabel as ny, parseModeChangedEvent as ry, parseParticipantPresenceV1 as sy, parsePendingPauseCard as ay, parsePlanCard as iy, parsePlanPointer as oy, parseUserChoiceQuestion as ly, permissionSummaryIsEmpty as cy, planProgressLabel as uy, readPresenceFromProfile as dy, summarizeArgs as hy, useModeTransition as fy, voiceActivityStore as my, workingOnRunsFromTurns as py, writePresenceIntoProfilePatch as gy } from "@nexus/chat-core";
import { shouldPersistAssetUrl as Oa, fetchCachedPictureObjectUrl as Ru } from "@nexus/character-kit/asset-cache";
import { marked as vs } from "marked";
import co from "dompurify";
const Pu = {
  colorBg: "#0f1117",
  colorSurface: "#1a1d27",
  colorText: "#e8eaef",
  colorMuted: "#8b919e",
  colorAccent: "#5b8def",
  colorBorder: "#2a2f3d",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
  fontSize: "14px",
  radius: "10px",
  density: "comfortable"
}, ja = {
  colorBg: "--nx-chat-bg",
  colorSurface: "--nx-chat-surface",
  colorText: "--nx-chat-text",
  colorMuted: "--nx-chat-muted",
  colorAccent: "--nx-chat-accent",
  colorBorder: "--nx-chat-border",
  fontFamily: "--nx-chat-font",
  fontSize: "--nx-chat-font-size",
  radius: "--nx-chat-radius",
  density: "--nx-chat-density"
};
function Lu(e = {}) {
  const t = { ...Pu, ...e }, n = {};
  for (const r of Object.keys(ja)) {
    const s = t[r];
    s != null && s !== "" && (n[ja[r]] = String(s));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function Uu(e, t = {}) {
  const n = Lu(t);
  for (const [r, s] of Object.entries(n))
    e.style.setProperty(r, s);
}
const $u = {
  ...ec,
  adminPanels: !1
};
function Bu(e) {
  return { ...$u, ...e || {} };
}
function Du(e) {
  const { adminPanels: t, ...n } = e;
  return n;
}
function uo(e) {
  return no(
    (t) => e.subscribe(t),
    () => e.getState(),
    () => e.getState()
  );
}
function Ou(e) {
  return no(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function ju(e) {
  const t = uo(e), n = t.panels[t.activePanelIndex] || null;
  return { state: t, panel: n };
}
const Or = {
  info: (e, t) => {
    console.info(e, t);
  },
  warn: (e, t) => {
    console.warn(e, t);
  }
};
function Fu(e) {
  var Y;
  const t = J(null);
  t.current || (t.current = tc());
  const n = t.current, r = J(nc({ logger: Or })), [s, a] = I(0), [o, l] = I("disconnected"), [c, u] = I(!1), [f, h] = I(!1), y = J(!1), v = J(!1), b = () => a((se) => se + 1), {
    chat: p,
    client: N,
    conversationId: g,
    contactId: S,
    contactStatus: x,
    streaming: _,
    nexusUnavailable: C,
    fallbackTransport: T
  } = e;
  W(() => (u(p.hasLiveStream()), p.subscribe(() => {
    u(p.hasLiveStream());
  })), [p]);
  const q = J(e.onInboxEvent);
  q.current = e.onInboxEvent, W(() => {
    if (!(N != null && N.send)) return;
    const se = new rc();
    return sc({
      client: N,
      streamResolver: se,
      isLiveConnected: () => {
        try {
          return p.hasLiveStream();
        } catch {
          return !1;
        }
      },
      // Was a no-op, so a background agent message (self-wake / reminder) never
      // reached the host: the sidebar badge stayed stale and an open thread
      // stayed blank until the user clicked the conversation again.
      onEvent: (ie) => {
        var he;
        return (he = q.current) == null ? void 0 : he.call(q, ie);
      },
      onConnectionStatus: (ie) => l(ie)
    });
  }, [p, N]);
  const z = ac({
    contactStatus: x,
    activityConnectionStatus: o,
    liveStreamConnected: c
  }), U = ic({ conversationId: g, contactId: S }), w = C || oc(T), P = lc({
    hostUnavailable: w,
    presence: z,
    nexusReplyDelivered: f
  }), R = n.listForThread(U), O = cc({
    count: R.length,
    lastError: (Y = R[0]) == null ? void 0 : Y.lastError,
    presence: z,
    nexusReplyDelivered: f
  }), L = ae(() => {
    h((se) => Qn(se, { type: "nexus_reply" })), y.current = !1;
  }, []), A = ae(() => {
    let se = !1;
    try {
      se = p.hasLiveStream();
    } catch {
      se = !1;
    }
    h((ie) => Qn(ie, { type: "transport_failure", liveStreamConnected: se }));
  }, [p]), B = ae(
    async (se) => {
      if (v.current) return;
      const ie = n.listForThread(U);
      if (ie.length) {
        v.current = !0;
        try {
          if (await uc({
            items: ie,
            reason: se,
            threadKey: U,
            metrics: r.current,
            logger: Or,
            shouldSend: (ye) => n.list().some((ve) => ve.id === ye.id),
            send: async (ye) => {
              const ve = await p.sendMessage(ye.text, {
                conversationId: g || void 0,
                contactId: S || void 0,
                attachments: ye.attachmentRefs,
                ...ye.modelOverride ? { modelOverride: ye.modelOverride } : {},
                ...ye.reasoningEffort ? { reasoningEffort: ye.reasoningEffort } : {},
                bypassFallback: !0
              });
              return ve.ok && ve.transport !== "fallback" && h((ne) => Qn(ne, { type: "nexus_reply" })), ve;
            },
            onSent: (ye) => n.remove(ye.id),
            onFailed: (ye, ve) => n.markError(ye.id, ve)
          }) === "failed") {
            let ye = !1;
            try {
              ye = p.hasLiveStream();
            } catch {
              ye = !1;
            }
            h(
              (ve) => Qn(ve, { type: "transport_failure", liveStreamConnected: ye })
            );
          }
        } finally {
          v.current = !1, b();
        }
      }
    },
    [p, S, g, n, U]
  );
  W(() => {
    if (!(z === "online" || f)) {
      y.current = !1;
      return;
    }
    dc({
      pending: n.listForThread(U).length,
      streaming: _,
      presence: z,
      nexusReplyDelivered: f,
      flushAttempted: y.current
    }) && (y.current = !0, B("auto"));
  }, [B, f, z, n, s, _, U]);
  const G = ae(() => {
    y.current = !0, B("manual");
  }, [B]), H = ae(() => {
    const se = n.cancelThread(U);
    if (!se.length) {
      Or.warn("outgoing_queue_cancel_empty", { threadKey: U });
      return;
    }
    const ie = se.map((he) => he.localTurnId).filter((he) => !!he);
    ie.length && p.discardLocalUnsentTurns(ie), r.current.record("cancelled", se.length), b();
  }, [p, n, U]), le = ae(() => {
    r.current.record("enqueued"), b();
  }, []);
  return {
    queue: n,
    revision: s,
    queueCount: R.length,
    bannerText: O,
    // Holding for Nexus is the only reason to skip the host fallback.
    // A missing grant does not. The queue flush retries Nexus on its own.
    bypassFallback: P,
    presence: z,
    nexusReplyDelivered: f,
    threadKey: U,
    retry: G,
    cancel: H,
    noteNexusReply: L,
    noteTransportFailure: A,
    noteQueued: le
  };
}
function gr(e, t = St) {
  const [n, r] = I(
    () => e ? t.getState(e) : {
      conversationId: "",
      autoVoice: !1,
      speaking: !1,
      source: null,
      agentId: null,
      turnId: null,
      text: null,
      audioUrl: null,
      chunk: null
    }
  );
  return W(() => e ? (r(t.getState(e)), t.subscribe((a) => {
    a.conversationId === e && r(t.getState(e));
  })) : void 0, [e, t]), n;
}
async function Nn(e, t, n, r) {
  const s = n || In(e.getState().contacts, t) || { id: t };
  if (r != null && r.forceNew && typeof e.openContact == "function") {
    const c = (await e.openContact(t, { forceNew: !0 })).conversationId || null;
    return c && (e.rehydrateTurns([], { conversationId: c, detachStream: !0 }), await e.streamInit({ conversationId: c, contactId: s.id })), { conversationId: c, created: !0 };
  }
  if (typeof e.openLatest == "function") {
    const l = await e.openLatest(s), c = l.conversationId || null;
    if (c) {
      try {
        if (typeof e.loadThreadHistory == "function")
          await e.loadThreadHistory(c, { limit: 50 });
        else {
          const u = await e.listMessages(c, { limit: 50 });
          e.rehydrateTurns(
            u.map((f) => ({
              id: f.id,
              role: String(f.role || "assistant"),
              content: String(f.content ?? f.text ?? ""),
              toolCalls: Array.isArray(f.toolCalls) ? f.toolCalls : void 0,
              attachments: f.attachments,
              createdAt: f.createdAt || null,
              senderId: f.senderId || null,
              senderName: f.senderName || null
            })),
            { conversationId: c, detachStream: !0 }
          );
        }
      } catch {
        e.rehydrateTurns([], { conversationId: c, detachStream: !0 });
      }
      await e.streamInit({ conversationId: c, contactId: s.id }), e.observeSubAgents({ conversationId: c });
      try {
        await e.attachLiveGeneration({ conversationId: c });
      } catch {
      }
    }
    return { conversationId: c, created: l.created, lastModelId: l.lastModelId ?? null };
  }
  await e.streamInit({ contactId: s.id });
  const a = e.getState(), o = a.panels[a.activePanelIndex];
  return { conversationId: (o == null ? void 0 : o.conversationId) || a.conversationId };
}
async function ho(e, t, n) {
  if (typeof t.listMessages == "function") {
    const o = await t.listMessages(n, { limit: 80 });
    t.rehydrateTurns(
      o.map((l) => ({
        id: l.id,
        role: String(l.role || "assistant"),
        content: String(l.content ?? l.text ?? ""),
        toolCalls: Array.isArray(l.toolCalls) ? l.toolCalls : void 0,
        attachments: l.attachments,
        createdAt: l.createdAt || null,
        senderId: l.senderId || null,
        senderName: l.senderName || null
      })),
      { conversationId: n, detachStream: !0 }
    );
    return;
  }
  const r = await e.send("anx.communicate.conversations.get", { conversationId: n }), s = r && typeof r == "object" && "data" in r ? r.data : r, a = Array.isArray(s == null ? void 0 : s.messages) ? s.messages : Array.isArray(s == null ? void 0 : s.turns) ? s.turns : [];
  t.rehydrateTurns(
    a.map((o) => ({
      id: o.id,
      role: String(o.role || "assistant"),
      content: String(o.content ?? o.text ?? ""),
      toolCalls: Array.isArray(o.toolCalls) ? o.toolCalls : void 0,
      attachments: o.attachments,
      createdAt: o.createdAt || null,
      senderId: o.senderId || null,
      senderName: o.senderName || null
    })),
    { conversationId: n, detachStream: !0 }
  ), typeof (s == null ? void 0 : s.usage) == "object" && t.applyUsage(s.usage);
}
const qu = 4e3;
function xt(e) {
  return !!e && typeof e == "object";
}
function Wu(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (!xt(n) || typeof n.token != "string" || !n.token) continue;
    const r = String(n.userId || "");
    if (!r) continue;
    const s = n.orgId ? String(n.orgId) : null;
    t.push({
      key: String(n.key || `${r}:${s || "private"}`),
      label: String(n.label || (s ? "Organization" : "Private")),
      userId: r,
      orgId: s,
      role: n.role ? String(n.role) : null,
      deviceId: n.deviceId ? String(n.deviceId) : null,
      token: n.token,
      avatarUrl: typeof n.avatarUrl == "string" ? n.avatarUrl : null,
      orgLogo: typeof n.orgLogo == "string" ? n.orgLogo : null
    });
  }
  return t;
}
function zu(e) {
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return null;
    }
  if (!xt(t) || typeof t.type != "string") return null;
  switch (t.type) {
    case "auth":
      if (typeof t.token != "string") return null;
      const n = Wu(t.identities);
      return {
        type: "auth",
        token: t.token,
        identity: xt(t.identity) ? t.identity : {},
        apiBaseUrl: typeof t.apiBaseUrl == "string" ? t.apiBaseUrl : void 0,
        ...n ? { identities: n } : {}
      };
    case "voiceCommand":
      return t.action !== "mute" && t.action !== "hangup" && t.action !== "expand" ? null : { type: "voiceCommand", action: t.action };
    case "theme":
      return { type: "theme", theme: xt(t.theme) ? t.theme : {} };
    case "locale":
      return { type: "locale", locale: String(t.locale || "en") };
    case "route":
      return {
        type: "route",
        route: t.route === "scene" ? "scene" : "chat",
        params: xt(t.params) ? t.params : void 0
      };
    case "appRoute":
      return {
        type: "appRoute",
        context: xt(t.context) ? t.context : null
      };
    case "wakeUnlock":
      return { type: "wakeUnlock", unlocked: t.unlocked !== !1 };
    case "openContact":
      return { type: "openContact", contactId: String(t.contactId || "") };
    case "pageSitemap":
      return { type: "pageSitemap", pages: Hu(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: Ku(t.screen) };
    case "clientToolResult": {
      const r = typeof t.requestId == "string" ? t.requestId : "";
      return r ? {
        type: "clientToolResult",
        requestId: r,
        result: t.result,
        error: typeof t.error == "string" ? t.error : void 0
      } : null;
    }
    case "chatCacheResult": {
      const r = typeof t.requestId == "string" ? t.requestId : "";
      return r ? {
        type: "chatCacheResult",
        requestId: r,
        ok: t.ok !== !1,
        value: typeof t.value == "string" ? t.value : t.value === null ? null : void 0,
        keys: Array.isArray(t.keys) ? t.keys.map(String) : void 0,
        error: typeof t.error == "string" ? t.error : void 0
      } : null;
    }
    case "prefillComposer":
      return Gu(t);
    default:
      return null;
  }
}
function Hu(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!xt(n)) continue;
    const r = typeof n.path == "string" ? n.path.trim() : "";
    r && t.push({
      path: r,
      title: typeof n.title == "string" ? n.title : r,
      ...typeof n.summary == "string" ? { summary: n.summary } : {}
    });
  }
  return t;
}
function Vu(e) {
  if (!xt(e)) return null;
  const t = typeof e.name == "string" ? e.name.trim() : "";
  if (!t) return null;
  const n = xt(e.parameters) ? e.parameters : null;
  return {
    name: t,
    description: typeof e.description == "string" ? e.description : void 0,
    ...n ? {
      parameters: {
        type: typeof n.type == "string" ? n.type : "object",
        properties: xt(n.properties) ? n.properties : {},
        ...Array.isArray(n.required) ? { required: n.required.map(String) } : {}
      }
    } : {}
  };
}
function Ku(e) {
  if (!xt(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(Vu).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function Gu(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, qu);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let fo = [];
function bs() {
  return typeof window > "u" ? fo : window.__ANX_PENDING_HOST_MSGS || [];
}
function _s(e) {
  if (typeof window > "u") {
    fo = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function Yu(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = bs();
  _s([...t.filter((n) => n.type !== e.type), e]);
}
function Ju() {
  const e = bs();
  return _s(e.filter((t) => t.type === "prefillComposer")), e;
}
function Xu(e) {
  _s(bs().filter((t) => t.type !== e));
}
function mo(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = zu(n.data);
    r && (Yu(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of Ju())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function kg(e, t) {
  const n = mo({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const Qu = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function Zu(e, t) {
  var s;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && Qu.has(r.contactType) ? r.contactId : ((s = e.selectedAgentId) == null ? void 0 : s.trim()) || "";
}
function ed(e, t) {
  var s;
  const n = Zu(e, t), r = ((s = e.panels[e.activePanelIndex]) == null ? void 0 : s.contactId) || "";
  return !n || n === r ? null : n;
}
function td(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = ed(n, e.message.contactId);
    t = !!r, r && Nn(e.chat, r).catch((s) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: s instanceof Error ? s.message : String(s)
      });
    });
  } finally {
    Xu("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function nd(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function rd(e, t) {
  var n;
  for (const r of t || [])
    r != null && r.name && typeof r.handler == "function" && ((n = e.registerClientTool) == null || n.call(e, {
      name: r.name,
      description: r.description,
      parameters: r.parameters,
      access: r.access,
      availability: r.availability,
      conceptSlugs: r.conceptSlugs,
      handler: r.handler
    }));
}
function sd(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function ad(e, t) {
  if (t != null && t.length) {
    const n = hc(e, t), r = new Map(n.map((s, a) => [s.contactId, a]));
    return [...e].sort(
      (s, a) => (r.get(s.id) ?? 999) - (r.get(a.id) ?? 999)
    );
  }
  return [...e].sort((n, r) => {
    const s = n.unreadCount || 0, a = r.unreadCount || 0;
    return a !== s ? a - s : n.name.localeCompare(r.name, void 0, { sensitivity: "base" });
  });
}
function Lt({
  src: e,
  assetId: t,
  alt: n = "",
  className: r,
  style: s,
  fallback: a = null
}) {
  const [o, l] = I(!1), [c, u] = I(() => e ? Oa(e) ? null : e : null);
  return W(() => {
    if (l(!1), !e) {
      u(null);
      return;
    }
    if (!Oa(e)) {
      u(e);
      return;
    }
    let f = !1, h = null;
    return u(null), Ru(e, { assetId: t }).then((y) => {
      if (f) {
        URL.revokeObjectURL(y);
        return;
      }
      h = y, u(y);
    }).catch(() => {
      f || u(e);
    }), () => {
      f = !0, h && URL.revokeObjectURL(h);
    };
  }, [e, t]), !c || o ? /* @__PURE__ */ i(Jt, { children: a }) : /* @__PURE__ */ i("img", { src: c, alt: n, className: r, style: s, onError: () => l(!0) });
}
function id(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function od({
  contact: e,
  active: t,
  highlighted: n,
  onOpen: r,
  onContext: s,
  onLongPress: a
}) {
  var u, f;
  const o = ((f = (u = e.name) == null ? void 0 : u.slice(0, 1)) == null ? void 0 : f.toUpperCase()) || "?", l = J(null), c = () => {
    l.current && (clearTimeout(l.current), l.current = null);
  };
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      className: `nexus-chat__contact${t ? " nexus-chat__contact--active" : ""}${n ? " nexus-chat__contact--highlight" : ""}`,
      "aria-current": n ? "true" : void 0,
      onClick: r,
      onContextMenu: s,
      onTouchStart: () => {
        c(), l.current = setTimeout(a, 550);
      },
      onTouchEnd: c,
      onTouchMove: c,
      onTouchCancel: c,
      children: [
        /* @__PURE__ */ i("div", { className: "nexus-chat__avatar", children: e.avatarUrl ? /* @__PURE__ */ i(Lt, { src: e.avatarUrl, alt: "", fallback: o }) : o }),
        /* @__PURE__ */ d("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ i("div", { className: "nexus-chat__contact-name", children: e.name }),
          /* @__PURE__ */ i("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: e.type })
        ] }),
        (e.unreadCount || 0) > 0 ? /* @__PURE__ */ i("span", { className: "nexus-chat__badge", children: e.unreadCount }) : null
      ]
    }
  );
}
function ld({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: s,
  slots: a,
  onActionSheet: o
}) {
  const l = ad(t, n), c = a == null ? void 0 : a.contactRow, u = async (f) => {
    await Nn(e, f.id, f);
  };
  return /* @__PURE__ */ i("div", { className: "nexus-chat__list", role: "list", children: l.map((f) => {
    const h = f.id === r;
    return c ? /* @__PURE__ */ i("div", { role: "listitem", children: /* @__PURE__ */ i(
      c,
      {
        contact: f,
        active: h,
        onOpen: () => void u(f)
      }
    ) }, f.id) : /* @__PURE__ */ i(
      od,
      {
        contact: f,
        active: h,
        highlighted: ms(
          {
            virtualEmployeeId: f.virtualEmployeeId,
            agentId: f.agentId,
            contactId: f.id,
            id: f.id
          },
          s
        ),
        onOpen: () => void u(f),
        onContext: (y) => {
          y.preventDefault(), o == null || o(f.id);
        },
        onLongPress: () => o == null ? void 0 : o(f.id)
      },
      f.id
    );
  }) });
}
vs.setOptions({ gfm: !0, breaks: !0 });
const cd = "nexus-chat-markdown";
function ud(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var s;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (s = n.parentNode) == null || s.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function dd(e) {
  const t = vs.parse(String(e || ""), { async: !1 }), n = co.sanitize(t, { USE_PROFILES: { html: !0 } });
  return ud(n);
}
function hd(e) {
  return e === "error" || e === "reverted";
}
function fd(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function md(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return mc(t);
}
function pd(e) {
  const t = e.runs, n = t.filter((o) => hd(o.status)).length, r = fd(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: s, plain: a } = fc(t);
  if (!e.expanded) {
    const o = e.streaming, l = [...t].reverse().find((u) => u.status === "running") ?? t[t.length - 1], c = l && "tool" in l && l.tool || "a tool";
    return {
      mode: o ? "working" : "summary",
      items: s.map((u) => ({ run: u, fadeLevel: 0 })),
      hiddenCount: a.length,
      errorCount: n,
      summary: o ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: o ? null : md(t)
    };
  }
  return {
    mode: "full",
    items: t.map((o) => ({ run: o, fadeLevel: 0 })),
    hiddenCount: 0,
    errorCount: n,
    summary: r,
    promotedCheckBack: null
  };
}
function gd({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = pc(e.result), [s, a] = I(Date.now()), [o, l] = I(!1), [c, u] = I(null), [f, h] = I(!1);
  if (W(() => {
    if (!r || r.wakeUp) return;
    const N = window.setInterval(() => a(Date.now()), 250);
    return () => window.clearInterval(N);
  }, [r]), W(() => {
    !r || r.wakeUp || f || !t || Pa(r, s) && (h(!0), p());
  }, [r, s, t, f]), !so(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ i("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ i("span", { children: "Check-back complete" }) });
  const y = gc(r, s), v = yc(r, s), b = Pa(r, s);
  async function p() {
    if (!(!t || o)) {
      l(!0), u(null);
      try {
        await n.triggerCheckBack(t);
      } catch (N) {
        vc(N) ? u(null) : u(N instanceof Error ? N.message : String(N));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ d("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ d("div", { children: [
      /* @__PURE__ */ i("strong", { children: "Check-back" }),
      /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ i("div", { children: y && !b ? bc(v / 1e3) : b ? "Due now" : "—" })
    ] }),
    t ? /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn",
        disabled: o,
        onClick: () => void p(),
        children: o ? "Triggering…" : "Resume now"
      }
    ) : null,
    c ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: c }) : null
  ] });
}
function yd({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [s, a] = I(!1), o = t ?? s, l = _c(r);
  return /* @__PURE__ */ d(
    "span",
    {
      className: e,
      "data-nexus-surface": "explain-action",
      style: { display: "inline-flex", flexDirection: "column", gap: 4 },
      children: [
        /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: "nexus-chat__chip",
            "aria-expanded": o,
            title: "Why did the agent do this?",
            onClick: () => {
              const u = !o;
              n ? n(u) : a(u);
            },
            style: { padding: "1px 8px", cursor: "pointer" },
            children: [
              "Why? ",
              l.needsApproval ? "⚠︎ " : "",
              l.title
            ]
          }
        ),
        o ? /* @__PURE__ */ d(
          "span",
          {
            role: "note",
            style: {
              display: "block",
              fontSize: 12,
              color: "var(--nx-chat-muted)",
              padding: "6px 8px",
              borderLeft: "2px solid var(--nx-chat-border, #2a3138)"
            },
            children: [
              /* @__PURE__ */ i("span", { style: { display: "block" }, children: l.why }),
              l.argSummary ? /* @__PURE__ */ d("span", { style: { display: "block", opacity: 0.75 }, children: [
                "args: ",
                l.argSummary
              ] }) : null
            ]
          }
        ) : null
      ]
    }
  );
}
function vd({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = xc(e.result), [s, a] = I(""), [o, l] = I(!1), [c, u] = I(!1), [f, h] = I(!1), [y, v] = I(null);
  if (!r) return null;
  const b = async () => {
    if (!(c || f)) {
      u(!0), v(null);
      try {
        const p = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: s.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!p.ok) {
          v(p.message || "Could not mark as not applicable");
          return;
        }
        h(!0), l(!1);
      } catch (p) {
        v(p instanceof Error ? p.message : String(p));
      } finally {
        u(!1);
      }
    }
  };
  return /* @__PURE__ */ d("span", { className: "nexus-precedent-chip", style: { display: "inline-flex", flexDirection: "column", gap: 4 }, children: [
    /* @__PURE__ */ d("span", { className: "nexus-precedent-chip__row", style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
      /* @__PURE__ */ d("span", { className: "nexus-chat__chip nexus-precedent-chip__label", title: r.summary || void 0, children: [
        "Precedent used",
        r.summary ? `: ${r.summary}` : ""
      ] }),
      f ? /* @__PURE__ */ i("span", { className: "nexus-chat__muted", children: "Flagged as not applicable" }) : /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-precedent-chip__action",
          "aria-expanded": o,
          disabled: c,
          onClick: () => l((p) => !p),
          children: "Not applicable"
        }
      )
    ] }),
    o && !f ? /* @__PURE__ */ d("span", { style: { display: "inline-flex", gap: 4 }, children: [
      /* @__PURE__ */ i(
        "input",
        {
          className: "nexus-precedent-chip__reason",
          type: "text",
          placeholder: "Why did it not fit? (optional)",
          "aria-label": "Why the precedent did not apply",
          value: s,
          disabled: c,
          onChange: (p) => a(p.target.value),
          onKeyDown: (p) => {
            p.key === "Enter" && b();
          }
        }
      ),
      /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: c,
          onClick: () => void b(),
          children: "Send"
        }
      )
    ] }) : null,
    y ? /* @__PURE__ */ i("span", { className: "nexus-chat__error", children: y }) : null
  ] });
}
function Fa(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function bd({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const s = e.status || "running", [a, o] = I(() => Fa(s));
  W(() => {
    Fa(s) && o(!0);
  }, [s]);
  const l = s === "error" || s === "mode_blocked" || s === "reverted" ? "nexus-chat__tool-row--error" : s === "needs_approval" ? "nexus-chat__tool-row--approval" : "";
  if (t && so(e.tool))
    return /* @__PURE__ */ d("div", { className: `nexus-chat__tool-row ${l}`.trim(), children: [
      /* @__PURE__ */ i("strong", { children: e.label || e.tool }),
      /* @__PURE__ */ d("span", { children: [
        " · ",
        s
      ] }),
      /* @__PURE__ */ i(gd, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = Ic(e.result), u = Cc(e), f = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
  return /* @__PURE__ */ d("div", { className: `nexus-chat__tool-row ${l}${a ? " nexus-chat__tool-row--open" : ""}`.trim(), children: [
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: "nexus-chat__tool-head",
        "aria-expanded": a,
        onClick: () => o((h) => !h),
        children: [
          /* @__PURE__ */ i("strong", { children: u.name }),
          u.server ? /* @__PURE__ */ i("span", { className: "nexus-chat__tool-server", children: u.server }) : null,
          /* @__PURE__ */ i("span", { className: "nexus-chat__tool-status", children: u.status }),
          /* @__PURE__ */ i("span", { className: "nexus-chat__tool-chev", "aria-hidden": "true", children: a ? "▾" : "▸" })
        ]
      }
    ),
    wc(e) ? /* @__PURE__ */ i("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ i(yd, { ...kc(e) }) }) : null,
    t ? /* @__PURE__ */ i("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ i(vd, { run: e, chat: t, conversationId: n }) }) : null,
    c.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__media-strip", role: "list", children: c.map((h) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__media-thumb",
        title: h.label,
        onClick: () => r == null ? void 0 : r({
          id: h.fileId || `img-${h.index}-${h.imageUrl}`,
          name: h.label || `Image ${h.index}`,
          mimeType: "image/*",
          url: h.imageUrl
        }),
        children: /* @__PURE__ */ i("img", { src: h.imageUrl, alt: h.label })
      },
      `${h.index}-${h.imageUrl}`
    )) }) : null,
    u.files.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__file-chips", children: u.files.map((h, y) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => r == null ? void 0 : r({
          id: h.fileId || `file-${h.label}-${y}`,
          name: h.label,
          mimeType: h.mimeType,
          url: h.presignedUrl,
          downloadUrl: h.presignedUrl
        }),
        children: h.label
      },
      `${h.fileId || h.label}-${y}`
    )) }) : null,
    a ? /* @__PURE__ */ d("div", { className: "nexus-chat__tool-details", children: [
      e.error ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: e.error }) : null,
      u.resultText ? /* @__PURE__ */ i("pre", { className: "nexus-chat__tool-result", children: u.resultText }) : null,
      f ? /* @__PURE__ */ i("pre", { className: "nexus-chat__tool-result", children: f }) : null
    ] }) : null
  ] });
}
function _d({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: s
}) {
  const [a, o] = I(!1), l = pd({
    runs: e,
    streaming: !!t,
    expanded: a
  });
  return l.mode === "empty" ? null : /* @__PURE__ */ d(
    "div",
    {
      className: `nexus-chat__tool-timeline${l.mode === "summary" || l.mode === "working" ? " nexus-chat__tool-timeline--summary" : ""}`,
      "data-nexus-tool-timeline": l.mode,
      children: [
        l.mode === "summary" || l.mode === "working" ? l.hiddenCount > 0 || l.mode === "working" ? /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: `nexus-chat__tool-summary${l.errorCount > 0 ? " nexus-chat__tool-summary--errors" : ""}`,
            "aria-expanded": !1,
            title: "Show tool calls",
            onClick: () => o(!0),
            children: [
              /* @__PURE__ */ i("span", { children: l.summary }),
              /* @__PURE__ */ i("span", { "aria-hidden": "true", children: "▸" })
            ]
          }
        ) : null : /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__tool-expand",
            "aria-expanded": !0,
            onClick: () => o(!1),
            children: l.summary
          }
        ),
        l.items.map(({ run: c, fadeLevel: u }) => /* @__PURE__ */ i(
          "div",
          {
            className: `nexus-chat__tool-timeline-item${u === 1 ? " nexus-chat__tool-timeline-item--fade-1" : ""}${u === 2 ? " nexus-chat__tool-timeline-item--fade-2" : ""}`,
            children: /* @__PURE__ */ i(
              bd,
              {
                run: c,
                chat: n,
                conversationId: r,
                onOpenFile: s
              }
            )
          },
          c.id
        ))
      ]
    }
  );
}
const xd = 80, Id = 48;
function Cd(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function wd(e, t) {
  const n = Cd(e), r = "mimeType" in e && e.mimeType || null;
  return e.kind === "entity" ? {
    id: e.ref || `att-${t}`,
    name: n,
    mimeType: r,
    url: e.url || e.previewUrl || e.downloadUrl || null,
    downloadUrl: e.downloadUrl || e.url || null
  } : e.kind === "inline" && e.dataBase64 ? {
    id: `inline-${t}`,
    name: n,
    mimeType: e.mimeType,
    url: `data:${e.mimeType};base64,${e.dataBase64}`
  } : { id: `att-${t}`, name: n, mimeType: r, url: null };
}
function cr({
  turns: e,
  streaming: t,
  empty: n,
  chat: r,
  conversationId: s,
  onOpenFile: a,
  historyHasMore: o,
  historyLoadingMore: l,
  onLoadOlder: c,
  speakingTurnId: u,
  autoVoice: f,
  onCancelSpeak: h,
  onToggleAutoVoice: y,
  onOpenVoiceSettings: v,
  chunkHighlight: b = !0
}) {
  const p = J(null), N = gr(s ?? null), g = J(!0), S = J(s ?? null), x = J(null), _ = J(!1);
  if (ro(() => {
    const T = p.current;
    if (!T) return;
    const q = S.current !== (s ?? null);
    S.current = s ?? null;
    const z = x.current;
    if (!q && z) {
      const U = T.scrollHeight - z.height;
      U > 0 && (T.scrollTop += U), x.current = null, g.current = !1;
      return;
    }
    (q || g.current) && (T.scrollTop = T.scrollHeight, g.current = !0);
  }, [e, t, s]), W(() => {
    l || (_.current = !1);
  }, [l]), W(() => {
    if (!p.current || !t || !g.current) return;
    let q = 0;
    const z = () => {
      p.current && g.current && (p.current.scrollTop = p.current.scrollHeight, q = requestAnimationFrame(z));
    };
    return q = requestAnimationFrame(z), () => cancelAnimationFrame(q);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ i("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const C = () => {
    if (!c || !o || l || _.current) return;
    const T = p.current;
    _.current = !0, x.current = T ? { count: e.length, height: T.scrollHeight } : null, c();
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ref: p,
      className: "nexus-chat__thread",
      role: "log",
      "aria-live": "polite",
      onScroll: () => {
        const T = p.current;
        T && (g.current = T.scrollHeight - T.scrollTop - T.clientHeight <= xd, T.scrollTop <= Id && C());
      },
      children: [
        l ? /* @__PURE__ */ i("div", { className: "nexus-chat__load-older", style: { textAlign: "center", fontSize: 11, color: "var(--nx-chat-muted)" }, children: "Loading older messages…" }) : o && c ? /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__load-older nexus-chat__chip nexus-chat__chip--clickable",
            onClick: C,
            children: "Load older messages"
          }
        ) : null,
        e.map((T) => {
          var R;
          const q = T.role === "user", z = !q && t && T === e[e.length - 1] && !((R = T.text) != null && R.trim()), U = Nc(T), w = Sc(T), P = T.id === u;
          return /* @__PURE__ */ d(
            "div",
            {
              "data-turn-id": T.id,
              className: `nexus-chat__turn nexus-chat__turn--${q ? "user" : "assistant"}${z ? " nexus-chat__turn--streaming" : ""}${U ? " nexus-chat__turn--voice" : ""}${w ? " nexus-chat__turn--chat-only" : ""}${P ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": U ? "voice" : w ? "chat_only" : void 0,
              style: P ? { position: "relative" } : void 0,
              children: [
                P ? /* @__PURE__ */ d("div", { className: "nexus-chat__speaking-controls", children: [
                  /* @__PURE__ */ i("button", { type: "button", onClick: h, title: "Stop speaking", "aria-label": "Stop speaking", children: "⏹" }),
                  /* @__PURE__ */ i(
                    "button",
                    {
                      type: "button",
                      onClick: y,
                      title: f ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-label": f ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-pressed": f ? "true" : "false",
                      children: f ? "🔊" : "🔇"
                    }
                  ),
                  v ? /* @__PURE__ */ i("button", { type: "button", onClick: v, title: "Voice settings", "aria-label": "Voice settings", children: "⚙️" }) : null
                ] }) : null,
                T.senderName || U ? /* @__PURE__ */ d("div", { style: { fontSize: 11, color: "var(--nx-chat-muted)", marginBottom: 4 }, children: [
                  U ? /* @__PURE__ */ i("span", { title: "Spoken in a call", children: "🎙 " }) : null,
                  T.senderName
                ] }) : null,
                w ? /* @__PURE__ */ i(
                  "div",
                  {
                    className: "nexus-chat__posted-from-voice",
                    style: { fontSize: 10, fontStyle: "italic", color: "var(--nx-chat-muted)", marginBottom: 2 },
                    children: "posted from voice"
                  }
                ) : null,
                T.pending ? /* @__PURE__ */ i("div", { style: { fontSize: 11, fontStyle: "italic", color: "var(--nx-chat-muted)", marginTop: 2 }, children: "transcribing…" }) : null,
                T.compaction ? /* @__PURE__ */ d("div", { className: "nexus-chat__compaction", children: [
                  "Compacted",
                  T.compaction.beforeTokens != null || T.compaction.afterTokens != null ? ` · ${T.compaction.beforeTokens ?? "?"} → ${T.compaction.afterTokens ?? "?"} tok` : "",
                  T.compaction.summary ? ` — ${T.compaction.summary}` : ""
                ] }) : null,
                T.text ? /* @__PURE__ */ i(
                  "div",
                  {
                    className: cd,
                    dangerouslySetInnerHTML: { __html: dd(T.text) }
                  }
                ) : null,
                (T.attachments || []).length ? /* @__PURE__ */ i("div", { className: "nexus-chat__file-chips", children: (T.attachments || []).map((O, L) => {
                  const A = wd(O, L);
                  return /* @__PURE__ */ i(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__chip nexus-chat__chip--clickable",
                      onClick: () => a == null ? void 0 : a(A),
                      children: A.name
                    },
                    `${T.id}-att-${L}`
                  );
                }) }) : null,
                (T.cards || []).map((O, L) => /* @__PURE__ */ d("article", { className: "nexus-chat__fallback-card", "data-nexus-card": O.kind || "card", children: [
                  O.title ? /* @__PURE__ */ i("strong", { children: O.title }) : null,
                  O.body ? /* @__PURE__ */ i("p", { children: O.body }) : null
                ] }, O.id || `${T.id}-card-${L}`)),
                /* @__PURE__ */ i(
                  _d,
                  {
                    runs: T.toolEvents || [],
                    streaming: !!(t && T === e[e.length - 1] && !q),
                    chat: r,
                    conversationId: s,
                    onOpenFile: a
                  }
                ),
                P && b && N.chunk ? /* @__PURE__ */ i("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
                  length: Math.max(N.chunk.total, N.chunk.index + 1)
                }).map((O, L) => /* @__PURE__ */ i(
                  "span",
                  {
                    className: `nexus-chat__chunk-dot${L < N.chunk.index ? " is-done" : L === N.chunk.index ? " is-playing" : " is-queued"}`
                  },
                  L
                )) }) : null,
                T.deliveryStatus === "failed" && T.deliveryError ? /* @__PURE__ */ d("div", { style: { color: "#e55353", fontSize: 12, marginTop: 6 }, children: [
                  "Send failed: ",
                  T.deliveryError.message
                ] }) : null
              ]
            },
            T.id
          );
        })
      ]
    }
  );
}
function po(e, t) {
  const n = t.trim();
  return n ? e.trim() ? /\s$/.test(e) ? `${e}${n}` : `${e} ${n}` : n : e;
}
const go = "anx.chat.dictation", yo = "anx.chat.listCollapsed", kd = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function Nd(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function vo(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function qa(e) {
  return e ? Nd(e).some((r) => kd.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function Sd(e) {
  const t = ps(e || []);
  return t.find((r) => vo(r).includes("whisper")) || t[0] || null;
}
function Td(e) {
  var o, l;
  const t = e.models || [], n = ps(t), r = ((o = e.prefs) == null ? void 0 : o.sttModelId) || "", s = n.find((c) => c.id === r || c.modelRef === r) || Sd(n), a = ((l = e.prefs) == null ? void 0 : l.method) || "phone";
  if (a === "direct") {
    if (e.directSupported) return { method: "direct", sttModel: s, note: null };
    if (e.phoneAvailable)
      return {
        method: "phone",
        sttModel: s,
        note: "This model does not take audio. Using the phone microphone."
      };
  }
  if (a === "model")
    return s && La(s) ? { method: "model", sttModel: s, note: null } : {
      method: "phone",
      sttModel: null,
      note: e.phoneAvailable ? "No speech model is on this subscription. Using the phone microphone." : "No speech model is on this subscription."
    };
  if (e.preferWorkload && s && La(s))
    return { method: "model", sttModel: s, note: null };
  if (e.phoneAvailable) return { method: "phone", sttModel: s, note: null };
  if (s) {
    const c = vo(s).includes("whisper");
    return {
      method: "model",
      sttModel: s,
      note: c ? "Phone speech recognition is unavailable. Using Whisper." : "Phone speech recognition is unavailable. Using a speech model from your subscription."
    };
  }
  return {
    method: "phone",
    sttModel: null,
    note: "Phone speech recognition is unavailable, and this subscription has no speech model."
  };
}
function Wa(e) {
  try {
    const t = e.getItem(yo);
    if (t === "1") return !0;
    if (t === "0") return !1;
  } catch {
  }
  return null;
}
function Ad(e, t) {
  try {
    e.setItem(yo, t ? "1" : "0");
  } catch {
  }
}
function Md(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function Ed(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function za(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function Rd(e) {
  try {
    const t = e.getItem(go);
    if (!t) return null;
    const n = JSON.parse(t), r = n.method;
    return r !== "phone" && r !== "model" && r !== "direct" ? null : {
      method: r,
      sttModelId: typeof n.sttModelId == "string" && n.sttModelId ? n.sttModelId : null
    };
  } catch {
    return null;
  }
}
function Pd(e, t) {
  try {
    e.setItem(go, JSON.stringify(t));
  } catch {
  }
}
function Ld() {
  return !1;
}
const bo = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function Ud(e, t) {
  return ("filename" in e && typeof e.filename == "string" ? e.filename.trim() : "") || `Attachment ${t + 1}`;
}
function Ha(e, t) {
  var a;
  const n = t == null ? void 0 : t.trim();
  if (!n) return null;
  const r = e.find((o) => o.id === n);
  if (!r || r.type !== "agent" && r.type !== "asset_agent") return null;
  const s = (r.agentId || r.id).trim();
  return s ? { agentId: s, virtualEmployeeId: ((a = r.virtualEmployeeId) == null ? void 0 : a.trim()) || null } : null;
}
function $d(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && bo.has(n.status)))
      return n;
  }
  return null;
}
function Bd(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function Dd(e, t) {
  var l, c, u, f, h, y, v;
  const n = $d(e), r = !!(t != null && t.callSid && t.status && !bo.has(t.status)), s = n == null ? void 0 : n.dialIn, a = ((l = s == null ? void 0 : s.phoneDisplay) == null ? void 0 : l.trim()) || ((c = s == null ? void 0 : s.phoneE164) == null ? void 0 : c.trim()) || null, o = ((u = s == null ? void 0 : s.accessCode) == null ? void 0 : u.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((f = n == null ? void 0 : n.toMasked) == null ? void 0 : f.trim()) || null,
    dialIn: a || o ? { phone: a, accessCode: o } : null,
    error: n ? ((h = n.errorMessage) == null ? void 0 : h.trim()) || ((y = t == null ? void 0 : t.errorMessage) == null ? void 0 : y.trim()) || null : ((v = t == null ? void 0 : t.errorMessage) == null ? void 0 : v.trim()) || Bd(e)
  };
}
function yr() {
  return window;
}
function ns() {
  if (typeof window > "u") return !1;
  const e = yr();
  return !!(e.SpeechRecognition || e.webkitSpeechRecognition);
}
function _o() {
  var e;
  return typeof window > "u" ? !1 : typeof ((e = yr().ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
function vr(e) {
  var n;
  const t = (n = yr().ReactNativeWebView) == null ? void 0 : n.postMessage;
  t && t(JSON.stringify(e));
}
function xo(e) {
  if (typeof e == "string")
    try {
      const t = JSON.parse(e);
      return t && typeof t == "object" ? t : null;
    } catch {
      return null;
    }
  return e && typeof e == "object" ? e : null;
}
function Od(e = 1500) {
  return ns() ? Promise.resolve(!0) : _o() ? new Promise((t) => {
    let n = !1;
    const r = (o) => {
      n || (n = !0, window.removeEventListener("message", s), clearTimeout(a), t(o));
    }, s = (o) => {
      const l = xo(o.data);
      (l == null ? void 0 : l.type) === "speechAvailability" && r(l.available === !0);
    }, a = setTimeout(() => r(!1), e);
    window.addEventListener("message", s), vr({ type: "speechProbe" });
  }) : Promise.resolve(!1);
}
function jd(e) {
  const t = yr(), n = t.SpeechRecognition || t.webkitSpeechRecognition;
  if (!n) throw new Error("Speech recognition is not available on this device.");
  const r = new n();
  r.lang = e || "en-US", r.continuous = !0, r.interimResults = !0;
  let s = "", a = null;
  return r.onresult = (o) => {
    var u, f;
    const l = [], c = o.results;
    if (c) {
      for (let h = 0; h < c.length; h++) {
        const y = (f = (u = c[h]) == null ? void 0 : u[0]) == null ? void 0 : f.transcript;
        y && l.push(y);
      }
      l.length && (s = l.join(" ").trim());
    }
  }, r.onerror = (o) => {
    o != null && o.error && o.error !== "aborted" && (a = o.error), o != null && o.error && o.error !== "aborted" && o.error !== "no-speech" && console.warn("anx.chat.dictation web speech error", o.error);
  }, r.start(), {
    stop: () => {
      try {
        r.stop();
      } catch (o) {
        console.warn("anx.chat.dictation web speech stop failed", o);
      }
      return s;
    },
    abort: () => {
      try {
        r.abort();
      } catch {
      }
    },
    error: () => a
  };
}
function Fd(e) {
  return new Promise((t, n) => {
    let r = !1;
    const s = (l, c) => {
      r || (r = !0, window.removeEventListener("message", a), clearTimeout(o), l ? n(l) : t(c));
    }, a = (l) => {
      const c = xo(l.data);
      if (!(!c || c.type !== "speechResult" || c.requestId !== e)) {
        if (typeof c.error == "string" && c.error) {
          s(new Error(c.error), "");
          return;
        }
        s(null, typeof c.text == "string" ? c.text : "");
      }
    }, o = setTimeout(() => s(new Error("Speech recognition timed out."), ""), 2e4);
    window.addEventListener("message", a), vr({ type: "speechStart", requestId: e });
  });
}
function qd(e) {
  vr({ type: "speechStop", requestId: e });
}
function Va(e) {
  vr({ type: "speechCancel", requestId: e });
}
function Wd() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function zd(e) {
  const t = e.now ?? (() => Date.now()), { recorder: n, releaseStream: r, mimeType: s } = e, a = [], o = t();
  let l = () => {
  }, c = () => {
  };
  const u = new Promise((b, p) => {
    l = b, c = p;
  });
  let f = !1, h = !1;
  const y = (b) => {
    f || (f = !0, r(), b ? c(b) : l(new Blob(a, { type: n.mimeType || s })));
  };
  n.ondataavailable = (b) => {
    b.data.size && a.push(b.data), e.onChunk && b.data.size && b.data.arrayBuffer().then((p) => {
      var N;
      return (N = e.onChunk) == null ? void 0 : N.call(e, p);
    }).catch(() => {
    });
  }, n.onerror = () => y(new Error("Recording failed.")), n.onstop = () => y();
  const v = () => {
    if (!(h || f))
      if (h = !0, n.state !== "inactive")
        try {
          n.stop();
        } catch {
          y();
        }
      else
        y();
  };
  return {
    stop: () => (v(), u),
    cancel: v,
    elapsedMs: () => Math.max(0, t() - o)
  };
}
async function Hd(e) {
  var a;
  if (typeof navigator > "u" || !((a = navigator.mediaDevices) != null && a.getUserMedia))
    throw new Pt("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new Pt("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (o) {
    throw new Pt(Tc(o));
  }
  const n = Wd(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), s = zd({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((o) => o.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), s;
}
async function Vd(e, t) {
  const n = await new Promise((r, s) => {
    const a = new FileReader();
    a.onerror = () => s(a.error || new Error("Could not read the recording.")), a.onload = () => {
      const o = String(a.result || ""), l = o.indexOf(",");
      r(l >= 0 ? o.slice(l + 1) : o);
    }, a.readAsDataURL(e);
  });
  return {
    kind: "inline",
    mimeType: e.type || "audio/webm",
    dataBase64: n,
    byteLength: e.size,
    filename: t
  };
}
function ft(e, t) {
  return {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": !0,
    className: t
  };
}
function Kd({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...ft(t, e), children: /* @__PURE__ */ i("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function Io({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ i("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ i("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ i("path", { d: "M12 18v3.5" })
  ] });
}
function Co({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...ft(t, e), children: /* @__PURE__ */ i("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function rs({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ i("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ i("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ i("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function wo({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ i("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ i("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function Ka({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ i("path", { d: "M12 20V4" }),
    /* @__PURE__ */ i("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function Gd({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...ft(t, e), children: /* @__PURE__ */ i("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function Yd({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...ft(t, e), children: /* @__PURE__ */ i("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function Jd({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...ft(t, e), children: /* @__PURE__ */ i("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function Xd({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...ft(t, e), children: /* @__PURE__ */ i("path", { d: "M12 5v14M5 12h14" }) });
}
function Qd({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ i("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ i("path", { d: "m16 16 4 4" })
  ] });
}
function Zd({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ft(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ i("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ i("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ i("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function eh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ i("rect", { x: "3", y: "4.5", width: "18", height: "4.5", rx: "1.2" }),
    /* @__PURE__ */ i("path", { d: "M5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18.5V9" }),
    /* @__PURE__ */ i("path", { d: "M10 13h4" })
  ] });
}
const Ga = ["low", "high", "xhigh"];
function ko(e) {
  if (!(e != null && e.length)) return [...Ga];
  const t = Ga.filter((n) => e.includes(n));
  return t.length ? [...t] : [...e];
}
function ar(e) {
  return e === "xhigh" ? "xHigh" : e === "none" ? "None" : e.charAt(0).toUpperCase() + e.slice(1);
}
function No(e, t) {
  const n = ko(t);
  return e && n.includes(e) ? e : n[n.length - 1];
}
function th(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function nh(e) {
  return e !== "off";
}
function rh(e) {
  return e === "clear_queue";
}
const jr = {
  speaking: !1,
  text: null,
  turnId: null,
  agentId: null,
  audioUrl: null,
  chunk: null
};
function sh(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function ah(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let s = { ...jr }, a = !1, o = !1;
  const l = (b) => b ?? "__default__", c = (b) => {
    const p = { ...s, ...b };
    p.speaking === s.speaking && p.text === s.text && p.turnId === s.turnId && p.agentId === s.agentId && p.audioUrl === s.audioUrl && sh(p.chunk, s.chunk) || (s = p, r.forEach((N) => {
      try {
        N(s);
      } catch {
      }
    }));
  };
  function u(b) {
    const p = l(b);
    let N = t.get(p);
    return N || (N = e.createController(b), t.set(p, N)), N;
  }
  function f(b, p) {
    return b.chunk ? { ...b.chunk, status: p } : null;
  }
  async function h() {
    var b, p;
    if (!a) {
      a = !0;
      try {
        for (; n.length > 0 && !o; ) {
          const N = n.shift();
          c({
            speaking: !0,
            text: N.text,
            turnId: N.turnId,
            agentId: N.agentId,
            chunk: f(N, "playing")
          });
          try {
            const g = u(N.agentId);
            if (N.prepared && typeof g.playPrepared == "function") {
              const S = await N.prepared;
              S ? (c({ audioUrl: S.audioUrl }), await g.playPrepared(S.audioUrl)) : (await g.speak(N.text, { forceRecreate: !0 }), c({ audioUrl: ((b = g.getState) == null ? void 0 : b.call(g).audioUrl) ?? null }));
            } else
              await g.speak(N.text, { forceRecreate: !0 }), c({ audioUrl: ((p = g.getState) == null ? void 0 : p.call(g).audioUrl) ?? null });
          } catch (g) {
            console.warn("[chat] auto-speak chunk failed", g);
          }
          N.chunk && c({ chunk: f(N, "done") });
        }
      } finally {
        a = !1, n.length === 0 && c({ ...jr });
      }
    }
  }
  const y = () => {
    for (const b of t.values())
      try {
        b.cancel();
      } catch {
      }
  }, v = () => {
    var b;
    for (const p of n)
      try {
        (b = p.prepareAbort) == null || b.abort();
      } catch {
      }
  };
  return {
    speak(b, p, N = null, g = null) {
      var T;
      const S = String(b || "").trim();
      if (!S) return;
      o = !1;
      const x = l(p);
      if (!(!!N && n.some((q) => l(q.agentId) === x && q.turnId === N))) {
        for (let q = n.length - 1; q >= 0; q -= 1)
          if (l(n[q].agentId) === x) {
            try {
              (T = n[q].prepareAbort) == null || T.abort();
            } catch {
            }
            n.splice(q, 1);
          }
      }
      const C = { text: S, agentId: p, turnId: N, chunk: g };
      if (e.parallel !== !1) {
        const q = u(p);
        if (typeof q.prepare == "function") {
          const z = typeof AbortController < "u" ? new AbortController() : void 0;
          C.prepareAbort = z, C.prepared = q.prepare(S, { signal: z == null ? void 0 : z.signal }).catch(() => null);
        }
      }
      n.push(C), h();
    },
    interrupt() {
      var p;
      const b = th(((p = e.getInterruptPolicy) == null ? void 0 : p.call(e)) ?? "skip_current");
      nh(b) && (y(), rh(b) && (v(), n.length = 0));
    },
    cancel() {
      o = !0, v(), n.length = 0, y(), c({ ...jr });
    },
    reset() {
      this.cancel(), t.clear();
    },
    isBusy() {
      return a || n.length > 0;
    },
    getState() {
      return s;
    },
    subscribe(b) {
      return r.add(b), b(s), () => {
        r.delete(b);
      };
    }
  };
}
const So = "anx-chat-auto-voice";
function Ng(e = !1) {
  try {
    const t = localStorage.getItem(So);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function Sg(e) {
  try {
    localStorage.setItem(So, e ? "1" : "0");
  } catch {
  }
}
function To(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function ih(e) {
  const t = e.trim();
  let n = 5381;
  for (let r = 0; r < t.length; r += 1)
    n = (n << 5) + n + t.charCodeAt(r) | 0;
  return `${t.length}:${n}`;
}
function Ao(e) {
  const {
    conversationId: t,
    agentId: n,
    createController: r,
    getInterruptPolicy: s,
    turns: a,
    streaming: o,
    autoVoice: l,
    enabled: c = !0,
    chunkingConfig: u = Ac,
    idleTimeoutMs: f = 15 * 60 * 1e3,
    store: h = St
  } = e, y = J(r);
  y.current = r;
  const v = J(s);
  v.current = s;
  const b = J(n);
  b.current = n;
  const p = J(t);
  p.current = t;
  const N = J(u);
  N.current = u;
  const g = J(null);
  g.current === null && (g.current = ah({
    createController: (P) => y.current(P),
    getInterruptPolicy: () => {
      var P;
      return ((P = v.current) == null ? void 0 : P.call(v)) ?? "skip_current";
    },
    parallel: N.current.parallel
  }));
  const S = g.current, [x, _] = I(() => S.getState());
  W(() => S.subscribe((R) => {
    _(R);
    const O = p.current;
    O && (R.speaking && R.text ? h.speakingStart(O, R.turnId ?? "", R.text, {
      agentId: R.agentId,
      source: "auto",
      chunk: R.chunk,
      audioUrl: R.audioUrl
    }) : h.speakingEnd(O, { source: "auto" }), R.chunk && h.chunkProgress(O, R.chunk, R.audioUrl));
  }), [S, h]), W(() => t ? h.subscribe((R) => {
    if (R.conversationId === t) {
      if (R.type === "cancel-speech") {
        S.cancel();
        return;
      }
      R.type === "auto-voice-toggle" && !R.enabled && S.cancel();
    }
  }) : void 0, [t, S, h]), W(() => {
    l || S.cancel();
  }, [l, S]);
  const C = J(/* @__PURE__ */ new Map()), T = J(/* @__PURE__ */ new Map());
  W(() => {
    var se;
    if (!l || !c) return;
    const P = a[a.length - 1];
    if (!P || P.role !== "assistant" || !((se = P.text) != null && se.trim())) return;
    const R = P.text.trim(), O = To(P), L = p.current, A = ih(R);
    if (!o && L && h.isSpoken(L, A)) return;
    const B = a.lastIndexOf(P), G = [...a.slice(0, B)].reverse().find((ie) => ie.role === "user");
    if (L && G && !h.isLocalUserTurn(L, Mc(G.text || ""))) {
      h.markSpoken(L, A);
      return;
    }
    if (L && h.isStandby(f)) {
      h.markSpoken(L, A);
      return;
    }
    let H = C.current.get(O) ?? 0;
    const le = Ec(R, N.current).length;
    let Y = T.current.get(O) ?? 0;
    for (; ; ) {
      const ie = Rc(R, H, o, N.current);
      if (!ie) break;
      H = ie.to, C.current.set(O, H);
      const he = Y;
      if (Y += 1, T.current.set(O, Y), ie.skip) {
        L && h.chunkProgress(L, {
          index: he,
          total: le,
          from: ie.from,
          to: ie.to,
          status: "done"
        });
        continue;
      }
      S.speak(ie.text, b.current, P.id ?? null, {
        index: he,
        total: le,
        from: ie.from,
        to: ie.to
      });
    }
    !o && H >= R.length && L && h.markSpoken(L, A);
  }, [l, c, o, a, S, h, f]);
  const [q, z] = I(() => l && h.isStandby(f));
  W(() => {
    var A;
    const P = () => z(l && h.isStandby(f));
    P();
    const R = h.getLastLocalActivityAt();
    if (R == null) return;
    const O = Math.max(0, R + f - Date.now()), L = setTimeout(P, O + 1e3);
    return (A = L.unref) == null || A.call(L), () => clearTimeout(L);
  }, [h, f, a, o, l]);
  const U = ae(() => {
    S.cancel();
  }, [S]), w = ae(() => {
    S.interrupt();
  }, [S]);
  return {
    queue: S,
    speaking: x.speaking,
    speakingText: x.text,
    speakingTurnId: x.turnId,
    cancel: U,
    interrupt: w,
    standby: q
  };
}
const oh = "Hi, this is how I sound.";
function Zn(e) {
  return e instanceof Error ? e.message : String(e ?? "");
}
function Mo({
  open: e,
  onClose: t,
  client: n,
  agentId: r,
  virtualAgentId: s = null,
  agentName: a = null,
  fallbackModelId: o = null,
  fallbackVoiceId: l = null,
  fallbackVoiceSampleRef: c = null,
  fallbackVoiceSampleTranscript: u = null,
  onChanged: f
}) {
  const [h, y] = I(null), [v, b] = I([]), [p, N] = I([]), [g, S] = I(!1), [x, _] = I(null), [C, T] = I(""), [q, z] = I(""), [U, w] = I(!1), [P, R] = I(!1), [O, L] = I(null), [A, B] = I(null), G = J(null), H = ae(() => {
    const X = G.current;
    if (X) {
      try {
        X.pause(), X.src = "";
      } catch {
      }
      G.current = null;
    }
  }, []);
  W(() => {
    if (!e) return;
    let X = !1;
    return S(!0), _(null), L(null), B(null), (async () => {
      try {
        const [Ce, we] = await Promise.all([
          r ? Pc(n, { agentId: r, virtualAgentId: s }).catch(() => null) : Promise.resolve(null),
          ao(n, "tts").catch(() => [])
        ]);
        if (X) return;
        y(Ce), b(we), T((Ce == null ? void 0 : Ce.ttsModelId) ?? ""), z((Ce == null ? void 0 : Ce.ttsVoicePreset) ?? "");
      } catch (Ce) {
        X || _(Zn(Ce) || "Could not load voice settings.");
      } finally {
        X || S(!1);
      }
    })(), () => {
      X = !0;
    };
  }, [e, n, r, s]), W(() => {
    if (!e) return;
    const X = C || (h == null ? void 0 : h.effectiveTtsModelId) || o || "";
    if (!n || !X) {
      N([]);
      return;
    }
    let Ce = !1;
    return Lc(n, { modelId: X }).then((we) => {
      Ce || N(we.voices);
    }).catch(() => {
      Ce || N([]);
    }), () => {
      Ce = !0;
    };
  }, [e, n, C, h == null ? void 0 : h.effectiveTtsModelId, o]), W(() => H, [H, C]);
  const le = (h == null ? void 0 : h.canAdjust) !== !1 && !!r, Y = !!(h != null && h.ttsModelId), se = ge(
    () => {
      var X;
      return C || (h == null ? void 0 : h.effectiveTtsModelId) || o || ((X = v.find((Ce) => Ce.runnable !== !1)) == null ? void 0 : X.id) || "";
    },
    [C, h == null ? void 0 : h.effectiveTtsModelId, o, v]
  ), ie = ge(
    () => q || (C ? "" : h == null ? void 0 : h.effectiveVoicePreset) || (C ? "" : l) || "",
    [q, C, h == null ? void 0 : h.effectiveVoicePreset, l]
  ), he = ge(() => {
    const X = p.map((we) => ({ id: we.id, title: we.title || we.id })), Ce = q.trim();
    return Ce && !X.some((we) => we.id === Ce) && X.unshift({ id: Ce, title: `${Ce} (custom)` }), X;
  }, [p, q]), ye = ae(async () => {
    if (!(!n || !r)) {
      w(!0), L(null), B(null);
      try {
        const X = C ? await Uc(n, {
          agentId: r,
          ttsModelId: C,
          ttsVoicePreset: q.trim() || null,
          virtualAgentId: s
        }) : await Ua(n, { agentId: r, virtualAgentId: s });
        y(X), T((X == null ? void 0 : X.ttsModelId) ?? ""), z((X == null ? void 0 : X.ttsVoicePreset) ?? ""), B(C ? "Voice saved." : "Reset to the agent default."), f == null || f();
      } catch (X) {
        L(Zn(X) || "Could not save voice settings.");
      } finally {
        w(!1);
      }
    }
  }, [n, r, s, C, q, f]), ve = ae(async () => {
    if (!(!n || !r)) {
      w(!0), L(null), B(null);
      try {
        const X = await Ua(n, { agentId: r, virtualAgentId: s });
        y(X), T(""), z(""), B("Reset to the agent default."), f == null || f();
      } catch (X) {
        L(Zn(X) || "Could not reset voice settings.");
      } finally {
        w(!1);
      }
    }
  }, [n, r, s, f]), ne = ae(async () => {
    if (!(!n || !se)) {
      H(), R(!0), L(null), B(null);
      try {
        const X = await $c(
          n,
          {
            model: se,
            text: oh,
            voice: ie || void 0,
            voiceSampleRef: C ? void 0 : c ?? void 0,
            voiceSampleTranscript: C ? void 0 : u ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!X.ok) {
          L(X.errorMessage || "The voice test failed.");
          return;
        }
        G.current = await Bc(X.audioUrl);
      } catch (X) {
        L(Zn(X) || "The voice test failed.");
      } finally {
        R(!1);
      }
    }
  }, [
    n,
    se,
    ie,
    C,
    c,
    u,
    H
  ]);
  if (!e) return null;
  const ot = v.find((X) => X.id === se) ?? null, It = (ot == null ? void 0 : ot.displayName) || se || "—";
  return /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ d(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__context-panel nexus-chat__tts-dialog",
      role: "dialog",
      "aria-label": "Voice settings",
      onClick: (X) => X.stopPropagation(),
      children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ i("strong", { children: a ? `Voice · ${a}` : "Voice settings" }),
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: t, "aria-label": "Close", children: "×" })
        ] }),
        g ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: "Loading voice settings…" }) : null,
        x ? /* @__PURE__ */ i("p", { className: "nexus-chat__error", children: x }) : null,
        g ? null : /* @__PURE__ */ d(Jt, { children: [
          /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ i("h4", { children: Y ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
              It,
              ie ? ` · ${ie}` : ""
            ] }),
            !Y && (h != null && h.effectiveTtsModelId) ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
            !(h != null && h.effectiveTtsModelId) && !o ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: "No model pinned; the subscription's first TTS model is used." }) : null
          ] }),
          le ? /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ i("h4", { children: "Override for this agent" }),
            /* @__PURE__ */ d("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ i("span", { children: "Model" }),
              /* @__PURE__ */ d(
                "select",
                {
                  className: "nexus-chat__select",
                  value: C,
                  disabled: U || !n,
                  onChange: (X) => {
                    T(X.target.value), z("");
                  },
                  children: [
                    /* @__PURE__ */ i("option", { value: "", children: "Use agent default" }),
                    v.map((X) => /* @__PURE__ */ i("option", { value: X.id, children: X.displayName || X.id }, X.id))
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ d("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ i("span", { children: "Voice" }),
              /* @__PURE__ */ d(
                "select",
                {
                  className: "nexus-chat__select",
                  value: q,
                  disabled: U || !n || !se,
                  onChange: (X) => z(X.target.value),
                  children: [
                    /* @__PURE__ */ i("option", { value: "", children: "Model default" }),
                    he.map((X) => /* @__PURE__ */ i("option", { value: X.id, children: X.title }, X.id))
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ d("div", { className: "nexus-chat__tts-actions", children: [
              /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn nexus-chat__btn--primary",
                  disabled: U || !n,
                  onClick: () => void ye(),
                  children: U ? "Saving…" : "Save"
                }
              ),
              /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: U || !n || !Y,
                  onClick: () => void ve(),
                  children: "Reset"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ i("section", { className: "nexus-chat__context-section", children: /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: "This is your agent's profile default. Change it in the agent profile." }) }),
          /* @__PURE__ */ i("div", { className: "nexus-chat__tts-actions", children: /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: P || !n || !se,
              onClick: () => void ne(),
              children: P ? "Testing…" : "Test voice"
            }
          ) }),
          O ? /* @__PURE__ */ i("p", { className: "nexus-chat__error", children: O }) : null,
          A ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: A }) : null
        ] })
      ]
    }
  ) });
}
function Ya(e) {
  return e instanceof Error ? e.message : e == null ? "" : String(e);
}
function Ja({
  chat: e,
  contacts: t,
  conversationId: n,
  contactId: r,
  streaming: s,
  slots: a,
  sendQueue: o,
  threadKey: l,
  queueBannerText: c = "",
  queueCount: u = 0,
  bypassFallback: f = !1,
  onFlushQueue: h,
  onCancelQueue: y,
  onQueued: v,
  onNexusReply: b,
  onTransportFailure: p,
  modelOverride: N,
  reasoningEffort: g = null,
  reasoningLevels: S = null,
  onReasoningEffort: x,
  autoVoice: _ = !1,
  onToggleAutoVoice: C,
  autoSpeak: T = !0,
  ttsEnabled: q = !0,
  idleTimeoutMs: z,
  speakFallback: U = null,
  chunkingConfig: w,
  voiceInterruptPolicy: P = "skip_current",
  textScaleDelta: R = 0,
  onTextScaleDelta: O,
  dictationEnabled: L = !0,
  dictationMethod: A = "phone",
  sttModelId: B = null,
  sttLive: G = !1,
  grantMissing: H = !1,
  dictationNote: le = null,
  commandClient: Y,
  onOpenFile: se,
  callsEnabled: ie = !0,
  onRegisterDraftSetter: he
}) {
  var gt, yt, qt;
  const [ye, ve] = I(""), [ne, ot] = I([]), [It, X] = I(null), [Ce, we] = I(null), [Ue, nt] = I("idle"), ke = J(null), Te = J(null), Xt = J(null), bt = J({
    agentId: null,
    virtualEmployeeId: null
  }), At = J(P);
  At.current = P;
  const rt = J(null), $e = J(null), Ae = J(null);
  W(() => {
    if (he)
      return he((M) => {
        ve((K) => po(K, M));
      }), () => he(null);
  }, [he]), W(() => {
    const M = Xt.current;
    M && (M.style.height = "auto", M.style.height = `${Math.min(M.scrollHeight, 160)}px`);
  }, [ye]);
  const ue = ge(() => {
    if (It == null) return [];
    const M = It.toLowerCase();
    return t.filter((K) => K.name.toLowerCase().includes(M)).slice(0, 8);
  }, [t, It]), We = (M) => {
    const K = M.match(/@([^\s@[]*)$/);
    X(K ? K[1] : null);
  }, Be = ae(async (M = !1) => {
    var Ye;
    const K = ye.trim();
    if (!K && !ne.length) return;
    const ce = Dc(K).cleanText || K, me = (ct, ut, Je) => {
      o.enqueue({
        threadKey: l,
        text: ce,
        attachmentRefs: ne,
        modelOverride: N || void 0,
        reasoningEffort: g,
        localTurnId: Je,
        hold: ct,
        ...ut ? { lastError: ut } : {}
      }) && (Je && e.discardLocalUnsentTurns([Je]), ve(""), ot([]), v == null || v());
    };
    if (s && !M) {
      me("streaming");
      return;
    }
    let Ee;
    try {
      _ && ((Ye = rt.current) == null || Ye.interrupt()), Ee = await e.sendMessage(ce, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: ne.length ? ne : void 0,
        ...N ? { modelOverride: N } : {},
        ...g ? { reasoningEffort: g } : {},
        ...f ? { bypassFallback: !0 } : {},
        ..._ ? { voiceMode: !0 } : {},
        ...M ? { deliveryMode: "steer" } : {}
      });
    } catch (ct) {
      Ee = { ok: !1, code: "exception", message: ct instanceof Error ? ct.message : "Nexus could not be reached. Try again shortly." };
    }
    if (Ee.ok) {
      ve(""), ot([]), Ee.transport !== "fallback" && (b == null || b());
      return;
    }
    if (!Oc({ code: Ee.code, message: Ee.message })) return;
    const Ge = Ee.localTurnId || jc(e.getState().turns);
    me("unreachable", Ee.message, Ge), p == null || p();
  }, [
    f,
    e,
    r,
    n,
    N,
    b,
    v,
    p,
    ne,
    g,
    o,
    s,
    ye,
    l
  ]), F = async (M) => {
    if (!(M != null && M.length)) return;
    we(null);
    const K = Hc("conversation", {
      conversationId: n || void 0
    }), Q = [];
    for (const ce of Array.from(M))
      try {
        const me = await e.uploadAttachment(ce, K);
        me != null && me.descriptor && Q.push(me.descriptor);
      } catch (me) {
        we(me instanceof Error ? me.message : String(me));
      }
    ot((ce) => [...ce, ...Q]), ke.current && (ke.current.value = "");
  }, re = (M) => {
    const K = `@[${M.name}](${M.id}) `;
    ve((Q) => Q.replace(/@([^\s@[]*)$/, K)), X(null);
  }, st = ae((M) => {
    const K = M.trim();
    K && ve((Q) => Q ? `${Q} ${K}` : K);
  }, []), ze = ae(async () => {
    if (!$e.current) {
      if (H) {
        we("Sign in with Nexus to chat.");
        return;
      }
      Ae.current = null, we(null), nt("recording");
      try {
        if (A === "phone" && (ns() || _o()))
          if (ns()) {
            const K = jd(typeof navigator < "u" ? navigator.language : "en-US");
            $e.current = {
              cancel: () => K.abort(),
              finish: async (Q) => {
                if (!Q) {
                  K.abort();
                  return;
                }
                const ce = K.stop();
                st(ce);
                const me = Br({
                  liveText: ce,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: K.error()
                });
                if (me.action === "fail") throw new Pt(me.code);
              }
            };
          } else {
            const K = `stt_${Date.now()}`, Q = Fd(K);
            Q.catch((ce) => {
              console.warn("anx.chat.dictation native speech ended", ce);
            }), $e.current = {
              cancel: () => Va(K),
              finish: async (ce) => {
                if (!ce) {
                  Va(K);
                  return;
                }
                qd(K);
                const me = await Q;
                st(me);
                const Ee = Br({
                  liveText: me,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1
                });
                if (Ee.action === "fail") throw new Pt(Ee.code);
              }
            };
          }
        else {
          if (A === "phone")
            throw new Pt("speech-unavailable", { message: le });
          {
            let K = "", Q = null;
            if (G && Y && B && A !== "direct") {
              const me = await Fc(Y, { modelId: B }), Ee = Array.isArray(me.endpoints) ? me.endpoints[0] : null;
              me.token && Ee && (Q = qc({
                wsUrl: Ee,
                token: me.token,
                modelId: me.modelId || B,
                onPartial: (Ge) => {
                  K = Ge;
                },
                onFinal: (Ge) => {
                  K = `${K} ${Ge}`.trim();
                }
              }));
            }
            const ce = await Hd({
              onChunk: Q ? (me) => Q == null ? void 0 : Q.send(me) : void 0
            });
            $e.current = {
              cancel: () => {
                ce.cancel(), Q == null || Q.close();
              },
              finish: async (me) => {
                var ut;
                if (!me) {
                  ce.cancel(), Q == null || Q.close();
                  return;
                }
                const Ee = ce.elapsedMs(), Ge = await ce.stop();
                Q == null || Q.close();
                const Ye = Br({
                  liveText: K,
                  blobBytes: Ge.size,
                  captureMs: Ee,
                  rail: A === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(Y && B)
                });
                if (Ye.action === "fail")
                  throw new Pt(
                    Ye.code,
                    Ye.code === "no-speech-model" ? { message: le } : {}
                  );
                if (Ye.action === "insert") {
                  st(Ye.text);
                  return;
                }
                if (Ye.action === "send-audio") {
                  const Je = await Vd(Ge, "voice-message.webm"), Oe = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [Je],
                    ...N ? { modelOverride: N } : {},
                    ...g ? { reasoningEffort: g } : {},
                    bypassFallback: !0
                  });
                  if (!Oe.ok) throw new Error(Oe.message || "Could not send the recording.");
                  return;
                }
                nt("working");
                let ct;
                try {
                  ct = await Wc(Y, {
                    modelId: B,
                    audioBlob: Ge
                  });
                } catch (Je) {
                  const Oe = Ya(Je);
                  throw console.warn("anx.chat.dictation transcribe failed", Oe), new Pt(zc(Je));
                }
                if (!((ut = ct.text) != null && ut.trim())) throw new Pt("no-transcript");
                st(ct.text);
              }
            };
          }
        }
        const M = Ae.current;
        if (M && $e.current) {
          const K = $e.current;
          $e.current = null, await K.finish(M === "commit"), nt("idle");
        }
      } catch (M) {
        $e.current = null, nt("idle");
        const K = Ya(M) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", K), we(K);
      }
    }
  }, [
    st,
    e,
    Y,
    r,
    n,
    A,
    le,
    H,
    N,
    g,
    G,
    B
  ]), be = ae(async (M) => {
    const K = $e.current;
    if ($e.current = null, !K) {
      Ae.current = M ? "commit" : "cancel", nt("idle");
      return;
    }
    nt(M ? "working" : "idle");
    try {
      await K.finish(M);
    } catch (Q) {
      const ce = Q instanceof Error ? Q.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", ce), we(ce);
    } finally {
      nt("idle");
    }
  }, []), Ft = (M) => {
    if (M.button === 0) {
      M.preventDefault();
      try {
        M.currentTarget.setPointerCapture(M.pointerId);
      } catch {
      }
      ze();
    }
  }, Mt = (M) => {
    if (Ue !== "recording" && Ue !== "cancel") return;
    const K = M.currentTarget.getBoundingClientRect(), Q = za(K, M.clientX, M.clientY);
    nt(Q ? "cancel" : "recording");
  }, de = (M) => {
    const K = M.currentTarget.getBoundingClientRect(), Q = za(K, M.clientX, M.clientY);
    be(Ed({ leftTarget: Q }) === "commit");
  }, j = uo(e), [Ct, at] = I(!1), [it, Qt] = I(!1), _e = Dd(j.calls, e.getVoiceSurface()), Re = Ha(t, r);
  bt.current = {
    agentId: (Re == null ? void 0 : Re.agentId) ?? r ?? null,
    virtualEmployeeId: (Re == null ? void 0 : Re.virtualEmployeeId) ?? null
  };
  const Et = J(U);
  Et.current = U;
  const De = Ao({
    conversationId: n ?? null,
    agentId: (Re == null ? void 0 : Re.agentId) ?? r ?? null,
    createController: (M) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const K = bt.current, Q = Et.current;
      return e.createSpeakTurn({
        agentId: M,
        virtualAgentId: (K == null ? void 0 : K.virtualEmployeeId) ?? null,
        fallbackModelId: (Q == null ? void 0 : Q.modelId) ?? null,
        fallbackVoiceId: (Q == null ? void 0 : Q.voiceId) ?? null,
        fallbackVoiceSampleRef: (Q == null ? void 0 : Q.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (Q == null ? void 0 : Q.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => At.current,
    turns: j.turns,
    streaming: !!s,
    autoVoice: _,
    enabled: T,
    idleTimeoutMs: z,
    chunkingConfig: w
  });
  rt.current = De;
  const lt = ae(
    async (M) => {
      if (at(!1), !ie) return;
      const K = Ha(t, r);
      if (!K) {
        const Q = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), we(Q);
        return;
      }
      we(null);
      try {
        M === "browser" ? await e.startBrowserCall({
          agentId: K.agentId,
          conversationId: n || void 0,
          virtualAgentId: K.virtualEmployeeId
        }) : M === "phone" ? await e.createOutboundCall({
          agentId: K.agentId,
          conversationId: n || void 0,
          virtualAgentId: K.virtualEmployeeId
        }) : await e.prepareInboundCall(K.agentId);
      } catch (Q) {
        const ce = Q instanceof Error ? Q.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: M, message: ce }), we(ce);
      }
    },
    [ie, e, r, t, n]
  ), wt = ae(async () => {
    at(!1);
    const M = _e.agentId, K = _e.callSid;
    if (!(!M || !K)) {
      we(null);
      try {
        await e.endCall({ agentId: M, callSid: K });
      } catch (Q) {
        const ce = Q instanceof Error ? Q.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: ce }), we(ce);
      }
    }
  }, [_e.agentId, _e.callSid, e]), pt = {
    attachments: {
      pending: ne.map((M, K) => ({ name: Ud(M, K) })),
      pick: () => {
        var M;
        return (M = ke.current) == null ? void 0 : M.click();
      },
      remove: (M) => ot((K) => K.filter((Q, ce) => ce !== M))
    },
    dictation: {
      phase: Ue,
      note: le,
      onPointerDown: Ft,
      onPointerMove: Mt,
      onPointerUp: de,
      onPointerCancel: () => void be(!1)
    },
    call: {
      supported: !!(ie && Re),
      active: _e.active,
      status: _e.status,
      toMasked: _e.toMasked,
      dialIn: _e.dialIn,
      start: lt,
      end: wt
    },
    error: Ce || _e.error
  }, _t = u > 0 ? /* @__PURE__ */ d("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ i("span", { children: c || `${u} queued message${u > 1 ? "s" : ""}` }),
    /* @__PURE__ */ d("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => h == null ? void 0 : h(), children: "Retry" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => y == null ? void 0 : y(), children: "Cancel" })
    ] })
  ] }) : null, He = /* @__PURE__ */ i(
    "input",
    {
      ref: ke,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (M) => void F(M.target.files)
    }
  );
  if (a != null && a.composer) {
    const M = a.composer;
    return /* @__PURE__ */ d("div", { className: "nexus-chat__composer", children: [
      _t,
      /* @__PURE__ */ i(
        M,
        {
          chat: e,
          text: ye,
          setText: ve,
          send: Be,
          streaming: s,
          controls: pt
        }
      ),
      He
    ] });
  }
  return /* @__PURE__ */ d("div", { className: "nexus-chat__composer", children: [
    _t,
    ne.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__strip", children: ne.map((M, K) => {
      const Q = M.filename || "attachment", ce = M.kind === "entity" ? M.previewUrl || M.url || M.downloadUrl || null : M.kind === "inline" ? `data:${M.mimeType};base64,${M.dataBase64}` : null;
      return /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => se == null ? void 0 : se({
            id: M.kind === "entity" ? M.ref : `pending-${K}`,
            name: Q,
            mimeType: "mimeType" in M ? M.mimeType : null,
            url: ce
          }),
          children: Q
        },
        K
      );
    }) }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__composer-wrap", children: [
      ue.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__mention-menu", role: "listbox", children: ue.map((M) => /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          className: "nexus-chat__mention-item",
          onClick: () => re(M),
          children: [
            "@",
            M.name
          ]
        },
        M.id
      )) }) : null,
      Ue === "recording" || Ue === "cancel" ? /* @__PURE__ */ i("div", { className: "nexus-chat__record", role: "status", children: Ue === "cancel" ? "Release to cancel" : "Recording… release to insert, slide off to cancel" }) : null,
      /* @__PURE__ */ d("div", { className: "nexus-chat__composer-box", children: [
        /* @__PURE__ */ i(
          "textarea",
          {
            ref: Xt,
            className: "nexus-chat__input",
            value: ye,
            placeholder: s ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (M) => {
              ve(M.target.value), We(M.target.value);
            },
            onKeyDown: (M) => {
              M.key === "Enter" && !M.shiftKey && (M.preventDefault(), Be(M.metaKey || M.ctrlKey));
            }
          }
        ),
        /* @__PURE__ */ d("div", { className: "nexus-chat__composer-bar", children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__composer-bar-left", children: [
            /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                onClick: () => {
                  var M;
                  return (M = ke.current) == null ? void 0 : M.click();
                },
                "aria-label": "Attach files",
                title: "Attach files",
                children: /* @__PURE__ */ i(Kd, {})
              }
            ),
            L ? /* @__PURE__ */ i(
              "button",
              {
                ref: Te,
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__hold${Ue === "recording" ? " nexus-chat__hold--recording" : ""}${Ue === "cancel" ? " nexus-chat__hold--cancel" : ""}`,
                "aria-label": "Hold to talk",
                title: Ue === "recording" ? "Recording… release to insert" : "Hold to talk",
                disabled: Ue === "working",
                onPointerDown: Ft,
                onPointerMove: Mt,
                onPointerUp: de,
                onPointerCancel: () => void be(!1),
                onContextMenu: (M) => M.preventDefault(),
                children: /* @__PURE__ */ i(Io, {})
              }
            ) : null,
            ie ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${_e.active ? " is-on" : ""}`,
                "aria-label": _e.active ? "End call" : "Call",
                title: _e.active ? "End call" : "Call",
                "aria-expanded": Ct,
                disabled: !pt.call.supported && !_e.active,
                onClick: () => {
                  if (_e.active) {
                    wt();
                    return;
                  }
                  at((M) => !M);
                },
                children: /* @__PURE__ */ i(Co, {})
              }
            ) : null,
            q ? /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${_ ? " is-on" : ""}${De.speaking ? " is-speaking" : ""}${_ && De.standby ? " is-standby" : ""}`,
                "aria-pressed": _ ? "true" : "false",
                "aria-label": `Auto voice: ${_ ? "on" : "off"}`,
                title: _ ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  _ && De.cancel(), C == null || C();
                },
                children: [
                  /* @__PURE__ */ i(rs, {}),
                  /* @__PURE__ */ i("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
                ]
              }
            ) : null,
            q ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                "aria-label": "Voice settings",
                title: "Voice settings",
                onClick: () => Qt(!0),
                children: /* @__PURE__ */ i(wo, {})
              }
            ) : null,
            O ? /* @__PURE__ */ d(Jt, { children: [
              /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
                  "aria-label": "Decrease chat text size",
                  title: "Decrease chat text size",
                  onClick: () => O(Math.max(-2, R - 1)),
                  children: "-a"
                }
              ),
              /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
                  "aria-label": "Increase chat text size",
                  title: "Increase chat text size",
                  onClick: () => O(Math.min(3, R + 1)),
                  children: "+A"
                }
              )
            ] }) : null
          ] }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__composer-bar-right", children: [
            S && S.length && x ? /* @__PURE__ */ i(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: g ?? "",
                onChange: (M) => x(M.target.value),
                children: S.map((M) => /* @__PURE__ */ i("option", { value: M, children: ar(M) }, M))
              }
            ) : null,
            n && s ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                "aria-label": "Stop generating",
                title: "Stop generating",
                onClick: () => {
                  we(null), e.cancelConversation({ conversationId: n }).catch((M) => we(M instanceof Error ? M.message : String(M)));
                },
                children: /* @__PURE__ */ i(Yd, {})
              }
            ) : null,
            /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": s ? "Queue message" : "Send message",
                title: s ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !ye.trim() && !ne.length,
                onClick: () => void Be(),
                children: s ? /* @__PURE__ */ i(Gd, {}) : /* @__PURE__ */ i(Ka, {})
              }
            ),
            s && (ye.trim() || ne.length) ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void Be(!0),
                children: /* @__PURE__ */ i(Ka, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (gt = _e.dialIn) != null && gt.phone || (yt = _e.dialIn) != null && yt.accessCode ? /* @__PURE__ */ d("div", { className: "nexus-chat__call-detail", role: "status", children: [
        _e.dialIn.phone ? `Dial ${_e.dialIn.phone}` : "Dial in",
        _e.dialIn.accessCode ? ` · code ${_e.dialIn.accessCode}` : ""
      ] }) : null,
      _e.active && _e.toMasked ? /* @__PURE__ */ i("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${_e.toMasked}` }) : null,
      Ct && ie ? /* @__PURE__ */ d("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void lt("browser"), children: "Browser call" }),
        /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void lt("phone"), children: "Call my phone" }),
        /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void lt("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    Ce || _e.error ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: Ce || _e.error }) : null,
    /* @__PURE__ */ i(
      Mo,
      {
        open: it,
        onClose: () => Qt(!1),
        client: Y ?? null,
        agentId: (Re == null ? void 0 : Re.agentId) ?? r ?? null,
        virtualAgentId: (Re == null ? void 0 : Re.virtualEmployeeId) ?? null,
        agentName: ((qt = t.find((M) => M.id === r)) == null ? void 0 : qt.name) ?? null,
        fallbackModelId: (U == null ? void 0 : U.modelId) ?? null,
        fallbackVoiceId: (U == null ? void 0 : U.voiceId) ?? null,
        fallbackVoiceSampleRef: (U == null ? void 0 : U.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (U == null ? void 0 : U.voiceSampleTranscript) ?? null
      }
    ),
    He
  ] });
}
var Sn = {}, lh = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, Eo = {}, mt = {};
let xs;
const ch = [
  0,
  // Not used
  26,
  44,
  70,
  100,
  134,
  172,
  196,
  242,
  292,
  346,
  404,
  466,
  532,
  581,
  655,
  733,
  815,
  901,
  991,
  1085,
  1156,
  1258,
  1364,
  1474,
  1588,
  1706,
  1828,
  1921,
  2051,
  2185,
  2323,
  2465,
  2611,
  2761,
  2876,
  3034,
  3196,
  3362,
  3532,
  3706
];
mt.getSymbolSize = function(t) {
  if (!t) throw new Error('"version" cannot be null or undefined');
  if (t < 1 || t > 40) throw new Error('"version" should be in range from 1 to 40');
  return t * 4 + 17;
};
mt.getSymbolTotalCodewords = function(t) {
  return ch[t];
};
mt.getBCHDigit = function(e) {
  let t = 0;
  for (; e !== 0; )
    t++, e >>>= 1;
  return t;
};
mt.setToSJISFunction = function(t) {
  if (typeof t != "function")
    throw new Error('"toSJISFunc" is not a valid function.');
  xs = t;
};
mt.isKanjiModeEnabled = function() {
  return typeof xs < "u";
};
mt.toSJIS = function(t) {
  return xs(t);
};
var br = {};
(function(e) {
  e.L = { bit: 1 }, e.M = { bit: 0 }, e.Q = { bit: 3 }, e.H = { bit: 2 };
  function t(n) {
    if (typeof n != "string")
      throw new Error("Param is not a string");
    switch (n.toLowerCase()) {
      case "l":
      case "low":
        return e.L;
      case "m":
      case "medium":
        return e.M;
      case "q":
      case "quartile":
        return e.Q;
      case "h":
      case "high":
        return e.H;
      default:
        throw new Error("Unknown EC Level: " + n);
    }
  }
  e.isValid = function(r) {
    return r && typeof r.bit < "u" && r.bit >= 0 && r.bit < 4;
  }, e.from = function(r, s) {
    if (e.isValid(r))
      return r;
    try {
      return t(r);
    } catch {
      return s;
    }
  };
})(br);
function Ro() {
  this.buffer = [], this.length = 0;
}
Ro.prototype = {
  get: function(e) {
    const t = Math.floor(e / 8);
    return (this.buffer[t] >>> 7 - e % 8 & 1) === 1;
  },
  put: function(e, t) {
    for (let n = 0; n < t; n++)
      this.putBit((e >>> t - n - 1 & 1) === 1);
  },
  getLengthInBits: function() {
    return this.length;
  },
  putBit: function(e) {
    const t = Math.floor(this.length / 8);
    this.buffer.length <= t && this.buffer.push(0), e && (this.buffer[t] |= 128 >>> this.length % 8), this.length++;
  }
};
var uh = Ro;
function Tn(e) {
  if (!e || e < 1)
    throw new Error("BitMatrix size must be defined and greater than 0");
  this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e);
}
Tn.prototype.set = function(e, t, n, r) {
  const s = e * this.size + t;
  this.data[s] = n, r && (this.reservedBit[s] = !0);
};
Tn.prototype.get = function(e, t) {
  return this.data[e * this.size + t];
};
Tn.prototype.xor = function(e, t, n) {
  this.data[e * this.size + t] ^= n;
};
Tn.prototype.isReserved = function(e, t) {
  return this.reservedBit[e * this.size + t];
};
var dh = Tn, Po = {};
(function(e) {
  const t = mt.getSymbolSize;
  e.getRowColCoords = function(r) {
    if (r === 1) return [];
    const s = Math.floor(r / 7) + 2, a = t(r), o = a === 145 ? 26 : Math.ceil((a - 13) / (2 * s - 2)) * 2, l = [a - 7];
    for (let c = 1; c < s - 1; c++)
      l[c] = l[c - 1] - o;
    return l.push(6), l.reverse();
  }, e.getPositions = function(r) {
    const s = [], a = e.getRowColCoords(r), o = a.length;
    for (let l = 0; l < o; l++)
      for (let c = 0; c < o; c++)
        l === 0 && c === 0 || // top-left
        l === 0 && c === o - 1 || // bottom-left
        l === o - 1 && c === 0 || s.push([a[l], a[c]]);
    return s;
  };
})(Po);
var Lo = {};
const hh = mt.getSymbolSize, Xa = 7;
Lo.getPositions = function(t) {
  const n = hh(t);
  return [
    // top-left
    [0, 0],
    // top-right
    [n - Xa, 0],
    // bottom-left
    [0, n - Xa]
  ];
};
var Uo = {};
(function(e) {
  e.Patterns = {
    PATTERN000: 0,
    PATTERN001: 1,
    PATTERN010: 2,
    PATTERN011: 3,
    PATTERN100: 4,
    PATTERN101: 5,
    PATTERN110: 6,
    PATTERN111: 7
  };
  const t = {
    N1: 3,
    N2: 3,
    N3: 40,
    N4: 10
  };
  e.isValid = function(s) {
    return s != null && s !== "" && !isNaN(s) && s >= 0 && s <= 7;
  }, e.from = function(s) {
    return e.isValid(s) ? parseInt(s, 10) : void 0;
  }, e.getPenaltyN1 = function(s) {
    const a = s.size;
    let o = 0, l = 0, c = 0, u = null, f = null;
    for (let h = 0; h < a; h++) {
      l = c = 0, u = f = null;
      for (let y = 0; y < a; y++) {
        let v = s.get(h, y);
        v === u ? l++ : (l >= 5 && (o += t.N1 + (l - 5)), u = v, l = 1), v = s.get(y, h), v === f ? c++ : (c >= 5 && (o += t.N1 + (c - 5)), f = v, c = 1);
      }
      l >= 5 && (o += t.N1 + (l - 5)), c >= 5 && (o += t.N1 + (c - 5));
    }
    return o;
  }, e.getPenaltyN2 = function(s) {
    const a = s.size;
    let o = 0;
    for (let l = 0; l < a - 1; l++)
      for (let c = 0; c < a - 1; c++) {
        const u = s.get(l, c) + s.get(l, c + 1) + s.get(l + 1, c) + s.get(l + 1, c + 1);
        (u === 4 || u === 0) && o++;
      }
    return o * t.N2;
  }, e.getPenaltyN3 = function(s) {
    const a = s.size;
    let o = 0, l = 0, c = 0;
    for (let u = 0; u < a; u++) {
      l = c = 0;
      for (let f = 0; f < a; f++)
        l = l << 1 & 2047 | s.get(u, f), f >= 10 && (l === 1488 || l === 93) && o++, c = c << 1 & 2047 | s.get(f, u), f >= 10 && (c === 1488 || c === 93) && o++;
    }
    return o * t.N3;
  }, e.getPenaltyN4 = function(s) {
    let a = 0;
    const o = s.data.length;
    for (let c = 0; c < o; c++) a += s.data[c];
    return Math.abs(Math.ceil(a * 100 / o / 5) - 10) * t.N4;
  };
  function n(r, s, a) {
    switch (r) {
      case e.Patterns.PATTERN000:
        return (s + a) % 2 === 0;
      case e.Patterns.PATTERN001:
        return s % 2 === 0;
      case e.Patterns.PATTERN010:
        return a % 3 === 0;
      case e.Patterns.PATTERN011:
        return (s + a) % 3 === 0;
      case e.Patterns.PATTERN100:
        return (Math.floor(s / 2) + Math.floor(a / 3)) % 2 === 0;
      case e.Patterns.PATTERN101:
        return s * a % 2 + s * a % 3 === 0;
      case e.Patterns.PATTERN110:
        return (s * a % 2 + s * a % 3) % 2 === 0;
      case e.Patterns.PATTERN111:
        return (s * a % 3 + (s + a) % 2) % 2 === 0;
      default:
        throw new Error("bad maskPattern:" + r);
    }
  }
  e.applyMask = function(s, a) {
    const o = a.size;
    for (let l = 0; l < o; l++)
      for (let c = 0; c < o; c++)
        a.isReserved(c, l) || a.xor(c, l, n(s, c, l));
  }, e.getBestMask = function(s, a) {
    const o = Object.keys(e.Patterns).length;
    let l = 0, c = 1 / 0;
    for (let u = 0; u < o; u++) {
      a(u), e.applyMask(u, s);
      const f = e.getPenaltyN1(s) + e.getPenaltyN2(s) + e.getPenaltyN3(s) + e.getPenaltyN4(s);
      e.applyMask(u, s), f < c && (c = f, l = u);
    }
    return l;
  };
})(Uo);
var _r = {};
const Ot = br, er = [
  // L  M  Q  H
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  2,
  2,
  1,
  2,
  2,
  4,
  1,
  2,
  4,
  4,
  2,
  4,
  4,
  4,
  2,
  4,
  6,
  5,
  2,
  4,
  6,
  6,
  2,
  5,
  8,
  8,
  4,
  5,
  8,
  8,
  4,
  5,
  8,
  11,
  4,
  8,
  10,
  11,
  4,
  9,
  12,
  16,
  4,
  9,
  16,
  16,
  6,
  10,
  12,
  18,
  6,
  10,
  17,
  16,
  6,
  11,
  16,
  19,
  6,
  13,
  18,
  21,
  7,
  14,
  21,
  25,
  8,
  16,
  20,
  25,
  8,
  17,
  23,
  25,
  9,
  17,
  23,
  34,
  9,
  18,
  25,
  30,
  10,
  20,
  27,
  32,
  12,
  21,
  29,
  35,
  12,
  23,
  34,
  37,
  12,
  25,
  34,
  40,
  13,
  26,
  35,
  42,
  14,
  28,
  38,
  45,
  15,
  29,
  40,
  48,
  16,
  31,
  43,
  51,
  17,
  33,
  45,
  54,
  18,
  35,
  48,
  57,
  19,
  37,
  51,
  60,
  19,
  38,
  53,
  63,
  20,
  40,
  56,
  66,
  21,
  43,
  59,
  70,
  22,
  45,
  62,
  74,
  24,
  47,
  65,
  77,
  25,
  49,
  68,
  81
], tr = [
  // L  M  Q  H
  7,
  10,
  13,
  17,
  10,
  16,
  22,
  28,
  15,
  26,
  36,
  44,
  20,
  36,
  52,
  64,
  26,
  48,
  72,
  88,
  36,
  64,
  96,
  112,
  40,
  72,
  108,
  130,
  48,
  88,
  132,
  156,
  60,
  110,
  160,
  192,
  72,
  130,
  192,
  224,
  80,
  150,
  224,
  264,
  96,
  176,
  260,
  308,
  104,
  198,
  288,
  352,
  120,
  216,
  320,
  384,
  132,
  240,
  360,
  432,
  144,
  280,
  408,
  480,
  168,
  308,
  448,
  532,
  180,
  338,
  504,
  588,
  196,
  364,
  546,
  650,
  224,
  416,
  600,
  700,
  224,
  442,
  644,
  750,
  252,
  476,
  690,
  816,
  270,
  504,
  750,
  900,
  300,
  560,
  810,
  960,
  312,
  588,
  870,
  1050,
  336,
  644,
  952,
  1110,
  360,
  700,
  1020,
  1200,
  390,
  728,
  1050,
  1260,
  420,
  784,
  1140,
  1350,
  450,
  812,
  1200,
  1440,
  480,
  868,
  1290,
  1530,
  510,
  924,
  1350,
  1620,
  540,
  980,
  1440,
  1710,
  570,
  1036,
  1530,
  1800,
  570,
  1064,
  1590,
  1890,
  600,
  1120,
  1680,
  1980,
  630,
  1204,
  1770,
  2100,
  660,
  1260,
  1860,
  2220,
  720,
  1316,
  1950,
  2310,
  750,
  1372,
  2040,
  2430
];
_r.getBlocksCount = function(t, n) {
  switch (n) {
    case Ot.L:
      return er[(t - 1) * 4 + 0];
    case Ot.M:
      return er[(t - 1) * 4 + 1];
    case Ot.Q:
      return er[(t - 1) * 4 + 2];
    case Ot.H:
      return er[(t - 1) * 4 + 3];
    default:
      return;
  }
};
_r.getTotalCodewordsCount = function(t, n) {
  switch (n) {
    case Ot.L:
      return tr[(t - 1) * 4 + 0];
    case Ot.M:
      return tr[(t - 1) * 4 + 1];
    case Ot.Q:
      return tr[(t - 1) * 4 + 2];
    case Ot.H:
      return tr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
var $o = {}, xr = {};
const wn = new Uint8Array(512), ur = new Uint8Array(256);
(function() {
  let t = 1;
  for (let n = 0; n < 255; n++)
    wn[n] = t, ur[t] = n, t <<= 1, t & 256 && (t ^= 285);
  for (let n = 255; n < 512; n++)
    wn[n] = wn[n - 255];
})();
xr.log = function(t) {
  if (t < 1) throw new Error("log(" + t + ")");
  return ur[t];
};
xr.exp = function(t) {
  return wn[t];
};
xr.mul = function(t, n) {
  return t === 0 || n === 0 ? 0 : wn[ur[t] + ur[n]];
};
(function(e) {
  const t = xr;
  e.mul = function(r, s) {
    const a = new Uint8Array(r.length + s.length - 1);
    for (let o = 0; o < r.length; o++)
      for (let l = 0; l < s.length; l++)
        a[o + l] ^= t.mul(r[o], s[l]);
    return a;
  }, e.mod = function(r, s) {
    let a = new Uint8Array(r);
    for (; a.length - s.length >= 0; ) {
      const o = a[0];
      for (let c = 0; c < s.length; c++)
        a[c] ^= t.mul(s[c], o);
      let l = 0;
      for (; l < a.length && a[l] === 0; ) l++;
      a = a.slice(l);
    }
    return a;
  }, e.generateECPolynomial = function(r) {
    let s = new Uint8Array([1]);
    for (let a = 0; a < r; a++)
      s = e.mul(s, new Uint8Array([1, t.exp(a)]));
    return s;
  };
})($o);
const Bo = $o;
function Is(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
Is.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = Bo.generateECPolynomial(this.degree);
};
Is.prototype.encode = function(t) {
  if (!this.genPoly)
    throw new Error("Encoder not initialized");
  const n = new Uint8Array(t.length + this.degree);
  n.set(t);
  const r = Bo.mod(n, this.genPoly), s = this.degree - r.length;
  if (s > 0) {
    const a = new Uint8Array(this.degree);
    return a.set(r, s), a;
  }
  return r;
};
var fh = Is, Do = {}, jt = {}, Cs = {};
Cs.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var Tt = {};
const Oo = "[0-9]+", mh = "[A-Z $%*+\\-./:]+";
let kn = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
kn = kn.replace(/u/g, "\\u");
const ph = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kn + `)(?:.|[\r
]))+`;
Tt.KANJI = new RegExp(kn, "g");
Tt.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
Tt.BYTE = new RegExp(ph, "g");
Tt.NUMERIC = new RegExp(Oo, "g");
Tt.ALPHANUMERIC = new RegExp(mh, "g");
const gh = new RegExp("^" + kn + "$"), yh = new RegExp("^" + Oo + "$"), vh = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
Tt.testKanji = function(t) {
  return gh.test(t);
};
Tt.testNumeric = function(t) {
  return yh.test(t);
};
Tt.testAlphanumeric = function(t) {
  return vh.test(t);
};
(function(e) {
  const t = Cs, n = Tt;
  e.NUMERIC = {
    id: "Numeric",
    bit: 1,
    ccBits: [10, 12, 14]
  }, e.ALPHANUMERIC = {
    id: "Alphanumeric",
    bit: 2,
    ccBits: [9, 11, 13]
  }, e.BYTE = {
    id: "Byte",
    bit: 4,
    ccBits: [8, 16, 16]
  }, e.KANJI = {
    id: "Kanji",
    bit: 8,
    ccBits: [8, 10, 12]
  }, e.MIXED = {
    bit: -1
  }, e.getCharCountIndicator = function(a, o) {
    if (!a.ccBits) throw new Error("Invalid mode: " + a);
    if (!t.isValid(o))
      throw new Error("Invalid version: " + o);
    return o >= 1 && o < 10 ? a.ccBits[0] : o < 27 ? a.ccBits[1] : a.ccBits[2];
  }, e.getBestModeForData = function(a) {
    return n.testNumeric(a) ? e.NUMERIC : n.testAlphanumeric(a) ? e.ALPHANUMERIC : n.testKanji(a) ? e.KANJI : e.BYTE;
  }, e.toString = function(a) {
    if (a && a.id) return a.id;
    throw new Error("Invalid mode");
  }, e.isValid = function(a) {
    return a && a.bit && a.ccBits;
  };
  function r(s) {
    if (typeof s != "string")
      throw new Error("Param is not a string");
    switch (s.toLowerCase()) {
      case "numeric":
        return e.NUMERIC;
      case "alphanumeric":
        return e.ALPHANUMERIC;
      case "kanji":
        return e.KANJI;
      case "byte":
        return e.BYTE;
      default:
        throw new Error("Unknown mode: " + s);
    }
  }
  e.from = function(a, o) {
    if (e.isValid(a))
      return a;
    try {
      return r(a);
    } catch {
      return o;
    }
  };
})(jt);
(function(e) {
  const t = mt, n = _r, r = br, s = jt, a = Cs, o = 7973, l = t.getBCHDigit(o);
  function c(y, v, b) {
    for (let p = 1; p <= 40; p++)
      if (v <= e.getCapacity(p, b, y))
        return p;
  }
  function u(y, v) {
    return s.getCharCountIndicator(y, v) + 4;
  }
  function f(y, v) {
    let b = 0;
    return y.forEach(function(p) {
      const N = u(p.mode, v);
      b += N + p.getBitsLength();
    }), b;
  }
  function h(y, v) {
    for (let b = 1; b <= 40; b++)
      if (f(y, b) <= e.getCapacity(b, v, s.MIXED))
        return b;
  }
  e.from = function(v, b) {
    return a.isValid(v) ? parseInt(v, 10) : b;
  }, e.getCapacity = function(v, b, p) {
    if (!a.isValid(v))
      throw new Error("Invalid QR Code version");
    typeof p > "u" && (p = s.BYTE);
    const N = t.getSymbolTotalCodewords(v), g = n.getTotalCodewordsCount(v, b), S = (N - g) * 8;
    if (p === s.MIXED) return S;
    const x = S - u(p, v);
    switch (p) {
      case s.NUMERIC:
        return Math.floor(x / 10 * 3);
      case s.ALPHANUMERIC:
        return Math.floor(x / 11 * 2);
      case s.KANJI:
        return Math.floor(x / 13);
      case s.BYTE:
      default:
        return Math.floor(x / 8);
    }
  }, e.getBestVersionForData = function(v, b) {
    let p;
    const N = r.from(b, r.M);
    if (Array.isArray(v)) {
      if (v.length > 1)
        return h(v, N);
      if (v.length === 0)
        return 1;
      p = v[0];
    } else
      p = v;
    return c(p.mode, p.getLength(), N);
  }, e.getEncodedBits = function(v) {
    if (!a.isValid(v) || v < 7)
      throw new Error("Invalid QR Code version");
    let b = v << 12;
    for (; t.getBCHDigit(b) - l >= 0; )
      b ^= o << t.getBCHDigit(b) - l;
    return v << 12 | b;
  };
})(Do);
var jo = {};
const ss = mt, Fo = 1335, bh = 21522, Qa = ss.getBCHDigit(Fo);
jo.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let s = r << 10;
  for (; ss.getBCHDigit(s) - Qa >= 0; )
    s ^= Fo << ss.getBCHDigit(s) - Qa;
  return (r << 10 | s) ^ bh;
};
var qo = {};
const _h = jt;
function sn(e) {
  this.mode = _h.NUMERIC, this.data = e.toString();
}
sn.getBitsLength = function(t) {
  return 10 * Math.floor(t / 3) + (t % 3 ? t % 3 * 3 + 1 : 0);
};
sn.prototype.getLength = function() {
  return this.data.length;
};
sn.prototype.getBitsLength = function() {
  return sn.getBitsLength(this.data.length);
};
sn.prototype.write = function(t) {
  let n, r, s;
  for (n = 0; n + 3 <= this.data.length; n += 3)
    r = this.data.substr(n, 3), s = parseInt(r, 10), t.put(s, 10);
  const a = this.data.length - n;
  a > 0 && (r = this.data.substr(n), s = parseInt(r, 10), t.put(s, a * 3 + 1));
};
var xh = sn;
const Ih = jt, Fr = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  " ",
  "$",
  "%",
  "*",
  "+",
  "-",
  ".",
  "/",
  ":"
];
function an(e) {
  this.mode = Ih.ALPHANUMERIC, this.data = e;
}
an.getBitsLength = function(t) {
  return 11 * Math.floor(t / 2) + 6 * (t % 2);
};
an.prototype.getLength = function() {
  return this.data.length;
};
an.prototype.getBitsLength = function() {
  return an.getBitsLength(this.data.length);
};
an.prototype.write = function(t) {
  let n;
  for (n = 0; n + 2 <= this.data.length; n += 2) {
    let r = Fr.indexOf(this.data[n]) * 45;
    r += Fr.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(Fr.indexOf(this.data[n]), 6);
};
var Ch = an;
const wh = jt;
function on(e) {
  this.mode = wh.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
}
on.getBitsLength = function(t) {
  return t * 8;
};
on.prototype.getLength = function() {
  return this.data.length;
};
on.prototype.getBitsLength = function() {
  return on.getBitsLength(this.data.length);
};
on.prototype.write = function(e) {
  for (let t = 0, n = this.data.length; t < n; t++)
    e.put(this.data[t], 8);
};
var kh = on;
const Nh = jt, Sh = mt;
function ln(e) {
  this.mode = Nh.KANJI, this.data = e;
}
ln.getBitsLength = function(t) {
  return t * 13;
};
ln.prototype.getLength = function() {
  return this.data.length;
};
ln.prototype.getBitsLength = function() {
  return ln.getBitsLength(this.data.length);
};
ln.prototype.write = function(e) {
  let t;
  for (t = 0; t < this.data.length; t++) {
    let n = Sh.toSJIS(this.data[t]);
    if (n >= 33088 && n <= 40956)
      n -= 33088;
    else if (n >= 57408 && n <= 60351)
      n -= 49472;
    else
      throw new Error(
        "Invalid SJIS character: " + this.data[t] + `
Make sure your charset is UTF-8`
      );
    n = (n >>> 8 & 255) * 192 + (n & 255), e.put(n, 13);
  }
};
var Th = ln, Wo = { exports: {} };
(function(e) {
  var t = {
    single_source_shortest_paths: function(n, r, s) {
      var a = {}, o = {};
      o[r] = 0;
      var l = t.PriorityQueue.make();
      l.push(r, 0);
      for (var c, u, f, h, y, v, b, p, N; !l.empty(); ) {
        c = l.pop(), u = c.value, h = c.cost, y = n[u] || {};
        for (f in y)
          y.hasOwnProperty(f) && (v = y[f], b = h + v, p = o[f], N = typeof o[f] > "u", (N || p > b) && (o[f] = b, l.push(f, b), a[f] = u));
      }
      if (typeof s < "u" && typeof o[s] > "u") {
        var g = ["Could not find a path from ", r, " to ", s, "."].join("");
        throw new Error(g);
      }
      return a;
    },
    extract_shortest_path_from_predecessor_list: function(n, r) {
      for (var s = [], a = r; a; )
        s.push(a), n[a], a = n[a];
      return s.reverse(), s;
    },
    find_path: function(n, r, s) {
      var a = t.single_source_shortest_paths(n, r, s);
      return t.extract_shortest_path_from_predecessor_list(
        a,
        s
      );
    },
    /**
     * A very naive priority queue implementation.
     */
    PriorityQueue: {
      make: function(n) {
        var r = t.PriorityQueue, s = {}, a;
        n = n || {};
        for (a in r)
          r.hasOwnProperty(a) && (s[a] = r[a]);
        return s.queue = [], s.sorter = n.sorter || r.default_sorter, s;
      },
      default_sorter: function(n, r) {
        return n.cost - r.cost;
      },
      /**
       * Add a new item to the queue and ensure the highest priority element
       * is at the front of the queue.
       */
      push: function(n, r) {
        var s = { value: n, cost: r };
        this.queue.push(s), this.queue.sort(this.sorter);
      },
      /**
       * Return the highest priority element in the queue.
       */
      pop: function() {
        return this.queue.shift();
      },
      empty: function() {
        return this.queue.length === 0;
      }
    }
  };
  e.exports = t;
})(Wo);
var Ah = Wo.exports;
(function(e) {
  const t = jt, n = xh, r = Ch, s = kh, a = Th, o = Tt, l = mt, c = Ah;
  function u(g) {
    return unescape(encodeURIComponent(g)).length;
  }
  function f(g, S, x) {
    const _ = [];
    let C;
    for (; (C = g.exec(x)) !== null; )
      _.push({
        data: C[0],
        index: C.index,
        mode: S,
        length: C[0].length
      });
    return _;
  }
  function h(g) {
    const S = f(o.NUMERIC, t.NUMERIC, g), x = f(o.ALPHANUMERIC, t.ALPHANUMERIC, g);
    let _, C;
    return l.isKanjiModeEnabled() ? (_ = f(o.BYTE, t.BYTE, g), C = f(o.KANJI, t.KANJI, g)) : (_ = f(o.BYTE_KANJI, t.BYTE, g), C = []), S.concat(x, _, C).sort(function(q, z) {
      return q.index - z.index;
    }).map(function(q) {
      return {
        data: q.data,
        mode: q.mode,
        length: q.length
      };
    });
  }
  function y(g, S) {
    switch (S) {
      case t.NUMERIC:
        return n.getBitsLength(g);
      case t.ALPHANUMERIC:
        return r.getBitsLength(g);
      case t.KANJI:
        return a.getBitsLength(g);
      case t.BYTE:
        return s.getBitsLength(g);
    }
  }
  function v(g) {
    return g.reduce(function(S, x) {
      const _ = S.length - 1 >= 0 ? S[S.length - 1] : null;
      return _ && _.mode === x.mode ? (S[S.length - 1].data += x.data, S) : (S.push(x), S);
    }, []);
  }
  function b(g) {
    const S = [];
    for (let x = 0; x < g.length; x++) {
      const _ = g[x];
      switch (_.mode) {
        case t.NUMERIC:
          S.push([
            _,
            { data: _.data, mode: t.ALPHANUMERIC, length: _.length },
            { data: _.data, mode: t.BYTE, length: _.length }
          ]);
          break;
        case t.ALPHANUMERIC:
          S.push([
            _,
            { data: _.data, mode: t.BYTE, length: _.length }
          ]);
          break;
        case t.KANJI:
          S.push([
            _,
            { data: _.data, mode: t.BYTE, length: u(_.data) }
          ]);
          break;
        case t.BYTE:
          S.push([
            { data: _.data, mode: t.BYTE, length: u(_.data) }
          ]);
      }
    }
    return S;
  }
  function p(g, S) {
    const x = {}, _ = { start: {} };
    let C = ["start"];
    for (let T = 0; T < g.length; T++) {
      const q = g[T], z = [];
      for (let U = 0; U < q.length; U++) {
        const w = q[U], P = "" + T + U;
        z.push(P), x[P] = { node: w, lastCount: 0 }, _[P] = {};
        for (let R = 0; R < C.length; R++) {
          const O = C[R];
          x[O] && x[O].node.mode === w.mode ? (_[O][P] = y(x[O].lastCount + w.length, w.mode) - y(x[O].lastCount, w.mode), x[O].lastCount += w.length) : (x[O] && (x[O].lastCount = w.length), _[O][P] = y(w.length, w.mode) + 4 + t.getCharCountIndicator(w.mode, S));
        }
      }
      C = z;
    }
    for (let T = 0; T < C.length; T++)
      _[C[T]].end = 0;
    return { map: _, table: x };
  }
  function N(g, S) {
    let x;
    const _ = t.getBestModeForData(g);
    if (x = t.from(S, _), x !== t.BYTE && x.bit < _.bit)
      throw new Error('"' + g + '" cannot be encoded with mode ' + t.toString(x) + `.
 Suggested mode is: ` + t.toString(_));
    switch (x === t.KANJI && !l.isKanjiModeEnabled() && (x = t.BYTE), x) {
      case t.NUMERIC:
        return new n(g);
      case t.ALPHANUMERIC:
        return new r(g);
      case t.KANJI:
        return new a(g);
      case t.BYTE:
        return new s(g);
    }
  }
  e.fromArray = function(S) {
    return S.reduce(function(x, _) {
      return typeof _ == "string" ? x.push(N(_, null)) : _.data && x.push(N(_.data, _.mode)), x;
    }, []);
  }, e.fromString = function(S, x) {
    const _ = h(S, l.isKanjiModeEnabled()), C = b(_), T = p(C, x), q = c.find_path(T.map, "start", "end"), z = [];
    for (let U = 1; U < q.length - 1; U++)
      z.push(T.table[q[U]].node);
    return e.fromArray(v(z));
  }, e.rawSplit = function(S) {
    return e.fromArray(
      h(S, l.isKanjiModeEnabled())
    );
  };
})(qo);
const Ir = mt, qr = br, Mh = uh, Eh = dh, Rh = Po, Ph = Lo, as = Uo, is = _r, Lh = fh, dr = Do, Uh = jo, $h = jt, Wr = qo;
function Bh(e, t) {
  const n = e.size, r = Ph.getPositions(t);
  for (let s = 0; s < r.length; s++) {
    const a = r[s][0], o = r[s][1];
    for (let l = -1; l <= 7; l++)
      if (!(a + l <= -1 || n <= a + l))
        for (let c = -1; c <= 7; c++)
          o + c <= -1 || n <= o + c || (l >= 0 && l <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && c >= 2 && c <= 4 ? e.set(a + l, o + c, !0, !0) : e.set(a + l, o + c, !1, !0));
  }
}
function Dh(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function Oh(e, t) {
  const n = Rh.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const s = n[r][0], a = n[r][1];
    for (let o = -2; o <= 2; o++)
      for (let l = -2; l <= 2; l++)
        o === -2 || o === 2 || l === -2 || l === 2 || o === 0 && l === 0 ? e.set(s + o, a + l, !0, !0) : e.set(s + o, a + l, !1, !0);
  }
}
function jh(e, t) {
  const n = e.size, r = dr.getEncodedBits(t);
  let s, a, o;
  for (let l = 0; l < 18; l++)
    s = Math.floor(l / 3), a = l % 3 + n - 8 - 3, o = (r >> l & 1) === 1, e.set(s, a, o, !0), e.set(a, s, o, !0);
}
function zr(e, t, n) {
  const r = e.size, s = Uh.getEncodedBits(t, n);
  let a, o;
  for (a = 0; a < 15; a++)
    o = (s >> a & 1) === 1, a < 6 ? e.set(a, 8, o, !0) : a < 8 ? e.set(a + 1, 8, o, !0) : e.set(r - 15 + a, 8, o, !0), a < 8 ? e.set(8, r - a - 1, o, !0) : a < 9 ? e.set(8, 15 - a - 1 + 1, o, !0) : e.set(8, 15 - a - 1, o, !0);
  e.set(r - 8, 8, 1, !0);
}
function Fh(e, t) {
  const n = e.size;
  let r = -1, s = n - 1, a = 7, o = 0;
  for (let l = n - 1; l > 0; l -= 2)
    for (l === 6 && l--; ; ) {
      for (let c = 0; c < 2; c++)
        if (!e.isReserved(s, l - c)) {
          let u = !1;
          o < t.length && (u = (t[o] >>> a & 1) === 1), e.set(s, l - c, u), a--, a === -1 && (o++, a = 7);
        }
      if (s += r, s < 0 || n <= s) {
        s -= r, r = -r;
        break;
      }
    }
}
function qh(e, t, n) {
  const r = new Mh();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), $h.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const s = Ir.getSymbolTotalCodewords(e), a = is.getTotalCodewordsCount(e, t), o = (s - a) * 8;
  for (r.getLengthInBits() + 4 <= o && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const l = (o - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return Wh(r, e, t);
}
function Wh(e, t, n) {
  const r = Ir.getSymbolTotalCodewords(t), s = is.getTotalCodewordsCount(t, n), a = r - s, o = is.getBlocksCount(t, n), l = r % o, c = o - l, u = Math.floor(r / o), f = Math.floor(a / o), h = f + 1, y = u - f, v = new Lh(y);
  let b = 0;
  const p = new Array(o), N = new Array(o);
  let g = 0;
  const S = new Uint8Array(e.buffer);
  for (let q = 0; q < o; q++) {
    const z = q < c ? f : h;
    p[q] = S.slice(b, b + z), N[q] = v.encode(p[q]), b += z, g = Math.max(g, z);
  }
  const x = new Uint8Array(r);
  let _ = 0, C, T;
  for (C = 0; C < g; C++)
    for (T = 0; T < o; T++)
      C < p[T].length && (x[_++] = p[T][C]);
  for (C = 0; C < y; C++)
    for (T = 0; T < o; T++)
      x[_++] = N[T][C];
  return x;
}
function zh(e, t, n, r) {
  let s;
  if (Array.isArray(e))
    s = Wr.fromArray(e);
  else if (typeof e == "string") {
    let u = t;
    if (!u) {
      const f = Wr.rawSplit(e);
      u = dr.getBestVersionForData(f, n);
    }
    s = Wr.fromString(e, u || 40);
  } else
    throw new Error("Invalid data");
  const a = dr.getBestVersionForData(s, n);
  if (!a)
    throw new Error("The amount of data is too big to be stored in a QR Code");
  if (!t)
    t = a;
  else if (t < a)
    throw new Error(
      `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + a + `.
`
    );
  const o = qh(t, n, s), l = Ir.getSymbolSize(t), c = new Eh(l);
  return Bh(c, t), Dh(c), Oh(c, t), zr(c, n, 0), t >= 7 && jh(c, t), Fh(c, o), isNaN(r) && (r = as.getBestMask(
    c,
    zr.bind(null, c, n)
  )), as.applyMask(r, c), zr(c, n, r), {
    modules: c,
    version: t,
    errorCorrectionLevel: n,
    maskPattern: r,
    segments: s
  };
}
Eo.create = function(t, n) {
  if (typeof t > "u" || t === "")
    throw new Error("No input text");
  let r = qr.M, s, a;
  return typeof n < "u" && (r = qr.from(n.errorCorrectionLevel, qr.M), s = dr.from(n.version), a = as.from(n.maskPattern), n.toSJISFunc && Ir.setToSJISFunction(n.toSJISFunc)), zh(t, s, r, a);
};
var zo = {}, ws = {};
(function(e) {
  function t(n) {
    if (typeof n == "number" && (n = n.toString()), typeof n != "string")
      throw new Error("Color should be defined as hex string");
    let r = n.slice().replace("#", "").split("");
    if (r.length < 3 || r.length === 5 || r.length > 8)
      throw new Error("Invalid hex color: " + n);
    (r.length === 3 || r.length === 4) && (r = Array.prototype.concat.apply([], r.map(function(a) {
      return [a, a];
    }))), r.length === 6 && r.push("F", "F");
    const s = parseInt(r.join(""), 16);
    return {
      r: s >> 24 & 255,
      g: s >> 16 & 255,
      b: s >> 8 & 255,
      a: s & 255,
      hex: "#" + r.slice(0, 6).join("")
    };
  }
  e.getOptions = function(r) {
    r || (r = {}), r.color || (r.color = {});
    const s = typeof r.margin > "u" || r.margin === null || r.margin < 0 ? 4 : r.margin, a = r.width && r.width >= 21 ? r.width : void 0, o = r.scale || 4;
    return {
      width: a,
      scale: a ? 4 : o,
      margin: s,
      color: {
        dark: t(r.color.dark || "#000000ff"),
        light: t(r.color.light || "#ffffffff")
      },
      type: r.type,
      rendererOpts: r.rendererOpts || {}
    };
  }, e.getScale = function(r, s) {
    return s.width && s.width >= r + s.margin * 2 ? s.width / (r + s.margin * 2) : s.scale;
  }, e.getImageWidth = function(r, s) {
    const a = e.getScale(r, s);
    return Math.floor((r + s.margin * 2) * a);
  }, e.qrToImageData = function(r, s, a) {
    const o = s.modules.size, l = s.modules.data, c = e.getScale(o, a), u = Math.floor((o + a.margin * 2) * c), f = a.margin * c, h = [a.color.light, a.color.dark];
    for (let y = 0; y < u; y++)
      for (let v = 0; v < u; v++) {
        let b = (y * u + v) * 4, p = a.color.light;
        if (y >= f && v >= f && y < u - f && v < u - f) {
          const N = Math.floor((y - f) / c), g = Math.floor((v - f) / c);
          p = h[l[N * o + g] ? 1 : 0];
        }
        r[b++] = p.r, r[b++] = p.g, r[b++] = p.b, r[b] = p.a;
      }
  };
})(ws);
(function(e) {
  const t = ws;
  function n(s, a, o) {
    s.clearRect(0, 0, a.width, a.height), a.style || (a.style = {}), a.height = o, a.width = o, a.style.height = o + "px", a.style.width = o + "px";
  }
  function r() {
    try {
      return document.createElement("canvas");
    } catch {
      throw new Error("You need to specify a canvas element");
    }
  }
  e.render = function(a, o, l) {
    let c = l, u = o;
    typeof c > "u" && (!o || !o.getContext) && (c = o, o = void 0), o || (u = r()), c = t.getOptions(c);
    const f = t.getImageWidth(a.modules.size, c), h = u.getContext("2d"), y = h.createImageData(f, f);
    return t.qrToImageData(y.data, a, c), n(h, u, f), h.putImageData(y, 0, 0), u;
  }, e.renderToDataURL = function(a, o, l) {
    let c = l;
    typeof c > "u" && (!o || !o.getContext) && (c = o, o = void 0), c || (c = {});
    const u = e.render(a, o, c), f = c.type || "image/png", h = c.rendererOpts || {};
    return u.toDataURL(f, h.quality);
  };
})(zo);
var Ho = {};
const Hh = ws;
function Za(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function Hr(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function Vh(e, t, n) {
  let r = "", s = 0, a = !1, o = 0;
  for (let l = 0; l < e.length; l++) {
    const c = Math.floor(l % t), u = Math.floor(l / t);
    !c && !a && (a = !0), e[l] ? (o++, l > 0 && c > 0 && e[l - 1] || (r += a ? Hr("M", c + n, 0.5 + u + n) : Hr("m", s, 0), s = 0, a = !1), c + 1 < t && e[l + 1] || (r += Hr("h", o), o = 0)) : s++;
  }
  return r;
}
Ho.render = function(t, n, r) {
  const s = Hh.getOptions(n), a = t.modules.size, o = t.modules.data, l = a + s.margin * 2, c = s.color.light.a ? "<path " + Za(s.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", u = "<path " + Za(s.color.dark, "stroke") + ' d="' + Vh(o, a, s.margin) + '"/>', f = 'viewBox="0 0 ' + l + " " + l + '"', y = '<svg xmlns="http://www.w3.org/2000/svg" ' + (s.width ? 'width="' + s.width + '" height="' + s.width + '" ' : "") + f + ' shape-rendering="crispEdges">' + c + u + `</svg>
`;
  return typeof r == "function" && r(null, y), y;
};
const Kh = lh, os = Eo, Vo = zo, Gh = Ho;
function ks(e, t, n, r, s) {
  const a = [].slice.call(arguments, 1), o = a.length, l = typeof a[o - 1] == "function";
  if (!l && !Kh())
    throw new Error("Callback required as last argument");
  if (l) {
    if (o < 2)
      throw new Error("Too few arguments provided");
    o === 2 ? (s = n, n = t, t = r = void 0) : o === 3 && (t.getContext && typeof s > "u" ? (s = r, r = void 0) : (s = r, r = n, n = t, t = void 0));
  } else {
    if (o < 1)
      throw new Error("Too few arguments provided");
    return o === 1 ? (n = t, t = r = void 0) : o === 2 && !t.getContext && (r = n, n = t, t = void 0), new Promise(function(c, u) {
      try {
        const f = os.create(n, r);
        c(e(f, t, r));
      } catch (f) {
        u(f);
      }
    });
  }
  try {
    const c = os.create(n, r);
    s(null, e(c, t, r));
  } catch (c) {
    s(c);
  }
}
Sn.create = os.create;
Sn.toCanvas = ks.bind(null, Vo.render);
Sn.toDataURL = ks.bind(null, Vo.renderToDataURL);
Sn.toString = ks.bind(null, function(e, t, n) {
  return Gh.render(e, n);
});
function Yh({ presentation: e }) {
  const [t, n] = I(""), r = e.kind === "qr" ? e.url : "";
  return W(() => {
    let s = !1;
    if (n(""), !!r)
      return Sn.toDataURL(r, { margin: 1, width: 240, errorCorrectionLevel: "M" }).then((a) => {
        s || n(a);
      }).catch((a) => {
        console.warn("[GuestContinue] QR code failed", a instanceof Error ? a.message : a);
      }), () => {
        s = !0;
      };
  }, [r]), e.kind === "none" ? null : e.kind === "link" ? /* @__PURE__ */ i("a", { href: e.url, children: "Log in to continue this chat" }) : /* @__PURE__ */ d("div", { children: [
    t ? /* @__PURE__ */ i("img", { src: t, width: 240, height: 240, alt: "QR code that opens the login page so this chat can continue" }) : /* @__PURE__ */ i("p", { children: "Preparing the login code…" }),
    /* @__PURE__ */ i("p", { children: "Scan to log in and continue this chat" })
  ] });
}
function ei({
  gate: e,
  currencyExponent: t = 2,
  busy: n = !1,
  onSelectFunding: r,
  onRenew: s,
  onByok: a,
  surface: o = "browser"
}) {
  const l = Vc(e, t), [c, u] = I(""), f = Kc({
    outcome: e.phase === "login_required" ? "login_required" : "chat",
    loginUrl: e.loginUrl,
    surface: o
  });
  if (!l.visible && e.phase !== "denied" && e.phase !== "login_required") return null;
  const h = e.decision && e.decision.mode === "caller_required" ? e.decision.options.ownerResale : null;
  return /* @__PURE__ */ d("section", { className: "nexus-funding-quick", role: "dialog", "aria-label": "How this chat is paid", children: [
    l.meter ? /* @__PURE__ */ i("p", { className: "nexus-funding-quick__meter", children: l.meter }) : null,
    l.switchMessage ? /* @__PURE__ */ i("p", { className: "nexus-funding-quick__switch", children: l.switchMessage }) : null,
    e.phase === "denied" ? /* @__PURE__ */ i("p", { className: "nexus-funding-quick__switch", children: e.reason || "This agent is not available." }) : null,
    l.marginLabel ? /* @__PURE__ */ i("p", { className: "nexus-funding-quick__meter", children: l.marginLabel }) : null,
    l.modalityGaps.map((y) => /* @__PURE__ */ i("p", { className: "nexus-funding-quick__gap", children: y }, y)),
    /* @__PURE__ */ d("div", { className: "nexus-funding-quick__actions", children: [
      l.showByo ? /* @__PURE__ */ i("button", { type: "button", disabled: n, onClick: () => r == null ? void 0 : r("byo"), children: "Use my subscription" }) : null,
      l.showByo && a ? /* @__PURE__ */ i("button", { type: "button", disabled: n, onClick: a, children: "Add my own key" }) : null,
      l.showResale ? /* @__PURE__ */ i("button", { type: "button", disabled: n, onClick: () => r == null ? void 0 : r("owner_resale"), children: "Buy a pass" }) : null,
      e.phase === "open" && e.reason === "expired" && s ? /* @__PURE__ */ i("button", { type: "button", disabled: n, onClick: s, children: "Renew" }) : null
    ] }),
    l.showResale && h ? /* @__PURE__ */ d("label", { className: "nexus-funding-quick__pass", children: [
      "Pass amount (",
      h.minPassMinor,
      h.maxPassMinor != null ? `–${h.maxPassMinor}` : "",
      ")",
      /* @__PURE__ */ i(
        "input",
        {
          inputMode: "numeric",
          value: c,
          onChange: (y) => u(y.target.value),
          "aria-label": "Pass amount"
        }
      )
    ] }) : null,
    l.resalePrices.map((y) => /* @__PURE__ */ i("p", { className: "nexus-funding-quick__gap", children: y.label }, y.modality)),
    /* @__PURE__ */ i(Yh, { presentation: f })
  ] });
}
function Vr(e) {
  return e && typeof e == "object" ? e : null;
}
function Jh(e, t) {
  if (Array.isArray(e)) return e;
  const n = Vr(e);
  if (!n) return [];
  for (const s of t)
    if (Array.isArray(n[s])) return n[s];
  const r = Vr(n.data) || Vr(n.responseObject);
  if (!r) return [];
  for (const s of t)
    if (Array.isArray(r[s])) return r[s];
  return [];
}
function Xh(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function Qh(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function qe(e, t) {
  for (const n of t) {
    const r = e[n];
    if (typeof r == "string" && r.trim()) return r.trim();
  }
  return "";
}
function Zh(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const Tg = Gc, ef = Xc;
function Ko(e) {
  return io(e);
}
function tf(e, t) {
  const n = qe(e, [
    "oneLineSummary",
    "lastMessagePreview",
    "summary",
    "lastMessage",
    "preview",
    "lastText"
  ]);
  return n && n !== t ? n : "";
}
function tn(e) {
  var n;
  const t = e.trim().split(/\s+/).filter(Boolean);
  return t.length >= 2 ? (t[0][0] + t[1][0]).toUpperCase() : ((n = t[0]) == null ? void 0 : n.slice(0, 2).toUpperCase()) || "?";
}
function Go(e, t) {
  const n = qe(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = Xh(e), s = Ko(e), a = qe(e, ["parentConversationId"]) || null, o = qe(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: Jc(e.ownerAttribution),
    orgId: qe(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: qe(e, ["roomId"]) || null,
    contactId: qe(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: qe(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: qe(e, ["agentId"]) || null,
    title: s,
    summary: tf(e, s),
    messageCount: Kr(e, ["messageCount"]),
    avatarUrl: ff(e),
    avatarName: qe(e, ["agentName"]) || ef(e) || s,
    agentName: qe(e, ["agentName"]) || null,
    kind: r,
    scope: qe(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: Zh(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: Kr(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: Kr(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: a,
    conversationRole: o === "primary" || o === "subagent" || o === "agent_run" || o === "notifications" ? o : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: nf(e.assetPresence),
    lastModelId: qe(e, ["lastModelId"]) || null,
    lastPreferredHostingType: qe(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: qe(e, ["lastReasoningEffort"]) || null
  };
}
function Kr(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function nf(e) {
  return typeof e == "string" && [
    "online",
    "connecting",
    "offline",
    "error",
    "disabled",
    "edge-online",
    "edge-offline",
    "registry-offline-edge-online",
    "both-offline"
  ].includes(e) ? e : null;
}
function rf(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function sf(e) {
  switch (e) {
    case "disabled":
      return "Agent disabled by owner";
    case "edge-online":
      return "Edge online";
    case "edge-offline":
      return "Edge offline";
    case "registry-offline-edge-online":
      return "Registry offline, edge online";
    case "both-offline":
      return "Registry and edge offline";
    case "error":
      return "Realtime connection error";
    case "online":
      return "Realtime connected";
    case "connecting":
      return "Connecting…";
    default:
      return "Realtime offline";
  }
}
function af(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function cn(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function of(e, t, n = {}) {
  return t.filter(
    (s) => cn(s) && s.parentConversationId === e.conversationId
  ).filter((s) => s.streaming || s.id === n.activeRowId ? !0 : n.parentFocused ? !1 : s.unreadCount > 0).sort((s, a) => Number(a.streaming) - Number(s.streaming) || a.updatedAt - s.updatedAt);
}
function lf(e) {
  const t = new Set(
    e.filter((s) => !cn(s) && s.conversationId).map((s) => s.conversationId)
  ), n = [], r = [];
  for (const s of e) {
    if (!cn(s)) {
      n.push(s);
      continue;
    }
    s.parentConversationId && t.has(s.parentConversationId) || s.streaming && r.push(s);
  }
  return { parents: n, children: r };
}
function cf(e, t = {}) {
  const n = (a) => a.kind === "room" || a.kind === "group" ? null : (a.contactId || a.virtualEmployeeId || a.agentId || "").trim() || null, r = /* @__PURE__ */ new Map();
  e.forEach((a, o) => {
    var u;
    if (cn(a) || a.pinned || (u = t.isActive) != null && u.call(t, a)) return;
    const l = n(a);
    if (!l) return;
    const c = r.get(l);
    (c == null || a.updatedAt > e[c].updatedAt) && r.set(l, o);
  });
  const s = new Set(r.values());
  return e.filter((a, o) => {
    var c;
    return !n(a) || cn(a) || a.pinned || (c = t.isActive) != null && c.call(t, a) ? !0 : s.has(o);
  });
}
function ls(e, t) {
  return Yc({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function uf(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function df(e, t) {
  const n = t == null ? void 0 : t[e.key];
  return n === "expired" || n === "error" ? n : e.expired ? "expired" : e.status === "error" ? "error" : e.status === "expired" ? "expired" : "ok";
}
function Yo(e) {
  return e === "expired" || e === "error";
}
function Jo(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => [r.virtualEmployeeId, r.agentId, r.contactId].map((a) => (a || "").trim()).filter(Boolean).includes(n)) : [];
}
function hf(e, t) {
  const n = [e.contactId, e.virtualEmployeeId, e.agentId].map((r) => (r || "").trim()).filter(Boolean);
  for (const r of n) {
    const s = t(r), a = s != null && s.id ? String(s.id).trim() : "";
    if (a) return a;
  }
  return n[0];
}
function Gr(e, t) {
  const n = e[t];
  return n && typeof n == "object" && !Array.isArray(n) ? n : null;
}
function ff(e) {
  const t = qe(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = Gr(e, "agent") || Gr(e, "virtualEmployee") || Gr(e, "contact");
  return n && qe(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
}
function Xo(e, t) {
  return e.map((n) => {
    const r = t.find((l) => {
      const c = [l.id, l.virtualEmployeeId, l.agentId].map((f) => (f || "").trim()).filter(Boolean);
      return [n.contactId, n.virtualEmployeeId, n.agentId].map((f) => (f || "").trim()).filter(Boolean).some((f) => c.includes(f));
    }), s = typeof (r == null ? void 0 : r.avatarUrl) == "string" ? r.avatarUrl.trim() : "", a = typeof n.avatarUrl == "string" ? n.avatarUrl.trim() : "", o = s || a || null;
    return o === n.avatarUrl ? n : { ...n, avatarUrl: o };
  });
}
function Qo(e) {
  return [...e].sort((t, n) => n.updatedAt - t.updatedAt || t.title.localeCompare(n.title));
}
const mf = "__single__";
function pf(e, t = [], n = {}) {
  const r = [];
  for (const s of e) {
    const a = Go(s, {
      key: mf,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    a && r.push(a);
  }
  return Qo(Xo(r, t));
}
function gf({ contact: e, chat: t, client: n, onClose: r }) {
  var f, h, y;
  const [s, a] = I([]), [o, l] = I(!1);
  if (W(() => {
    e && (async () => {
      try {
        if (typeof t.history == "function") {
          const N = await t.history(e, { includeArchived: !0 });
          a(
            N.map((g) => ({
              conversationId: g.conversationId,
              displayTitle: g.displayTitle,
              title: g.title,
              agentName: g.agentName,
              lastActivityAt: g.lastActivityAt,
              status: g.status
            }))
          );
          return;
        }
        if (!n) return;
        const v = await n.send("anx.communicate.conversations.list", {
          contactId: e.id,
          limit: 20
        }), b = v && typeof v == "object" && "data" in v ? v.data : v, p = Array.isArray(b == null ? void 0 : b.items) ? b.items : Array.isArray(b == null ? void 0 : b.conversations) ? b.conversations : [];
        a(p);
      } catch {
        a([]);
      }
    })();
  }, [t, n, e]), !e) return null;
  const c = ((f = s.find((v) => String(v.status || "active").toLowerCase() !== "archived")) == null ? void 0 : f.conversationId) || ((h = s[0]) == null ? void 0 : h.conversationId), u = ((y = t.getState().panels[t.getState().activePanelIndex]) == null ? void 0 : y.conversationId) || t.getState().conversationId;
  return /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-backdrop", onClick: r, role: "presentation", children: /* @__PURE__ */ d(
    "div",
    {
      className: "nexus-chat__sheet",
      onClick: (v) => v.stopPropagation(),
      role: "dialog",
      "aria-label": "Contact actions",
      children: [
        /* @__PURE__ */ i("strong", { children: e.name }),
        /* @__PURE__ */ i("div", { style: { color: "var(--nx-chat-muted)", fontSize: 12 }, children: e.type }),
        o ? /* @__PURE__ */ i(
          "pre",
          {
            style: {
              fontSize: 11,
              overflow: "auto",
              maxHeight: 160,
              marginTop: 8,
              background: "var(--nx-chat-bg)",
              padding: 8,
              borderRadius: 8
            },
            children: JSON.stringify(e, null, 2)
          }
        ) : null,
        s.length ? /* @__PURE__ */ i("ul", { style: { margin: "12px 0", paddingLeft: 18, fontSize: 13 }, children: s.map((v) => /* @__PURE__ */ i("li", { children: /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            style: { marginBottom: 4 },
            onClick: () => {
              n ? ho(n, t, v.conversationId).then(r) : t.listMessages(v.conversationId).then((b) => {
                t.rehydrateTurns(
                  b.map((p) => ({
                    id: p.id,
                    role: String(p.role || "assistant"),
                    content: String(p.content ?? p.text ?? "")
                  })),
                  { conversationId: v.conversationId, detachStream: !0 }
                ), r();
              });
            },
            children: [
              "Open ",
              Ko(v),
              v.status && v.status !== "active" ? ` (${v.status})` : ""
            ]
          }
        ) }, v.conversationId)) }) : /* @__PURE__ */ i("p", { style: { fontSize: 13, color: "var(--nx-chat-muted)" }, children: "No conversation history loaded." }),
        /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => l((v) => !v), children: "Details" }),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => void Nn(t, e.id, e).then(r),
              children: "Open latest"
            }
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: !c,
              onClick: () => {
                c && t.archiveConversation(c).then(r);
              },
              children: "Archive"
            }
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: !c,
              onClick: () => {
                c && t.deleteConversation(c).then(r);
              },
              children: "Delete"
            }
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => void t.resetConversation(e, u || c || null).then(async (v) => {
                t.rehydrateTurns([], { conversationId: v.conversationId, detachStream: !0 }), await t.streamInit({ conversationId: v.conversationId, contactId: e.id }), r();
              }),
              children: "Reset thread"
            }
          ),
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: r, children: "Close" })
        ] })
      ]
    }
  ) });
}
function ir(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Zo(e) {
  if (!e) return null;
  const t = e.embodiment;
  if (ir(t)) return t;
  if (t === null) return null;
  const n = e.settings;
  return ir(n) && ir(n.embodiment) ? n.embodiment : null;
}
function yf(e) {
  if (ir(e))
    return typeof e.lipSyncEnabled == "boolean" ? e.lipSyncEnabled : void 0;
}
function el(e, t = "owner") {
  const n = e == null ? void 0 : e.embodimentFace;
  return n === "public" || n === "owner" ? n : t;
}
function tl(e, t, n = {}) {
  if (!e || !t || !t.trim()) return !1;
  const r = n.enabled !== !1;
  return e.playEmbodimentInlineTags ? (e.playEmbodimentInlineTags(t, { enabled: r, source: "chat", face: n.face }), !0) : e.playInlineTags ? (e.playInlineTags(t, { enabled: r, source: "chat" }), !0) : !1;
}
function ti(e, t, n = {}) {
  return e != null && e.playEmbodimentRoutine ? (e.playEmbodimentRoutine(t, { source: "session", face: n.face }), !0) : !1;
}
function ni(e, t) {
  if (!(e != null && e.setMood)) return !1;
  const n = typeof t == "string" ? t.trim() : "";
  return n ? (e.setMood(n, "agent", "emotion"), !0) : !1;
}
function vf(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, s = t.now ?? (() => Date.now());
  let a = null, o, l = null, c = Number.NEGATIVE_INFINITY;
  const u = (f) => {
    ni(e, f), a = f;
  };
  return (f) => {
    var b, p, N;
    if (!e || !f) return;
    const h = typeof f.presenceMood == "string" ? f.presenceMood.trim() : "";
    h && h !== a && u(h);
    const y = f.lastReactionBeat;
    y != null && y.cue && (l == null || y.seq > l) && (tl(e, y.cue, { face: n, enabled: !0 }), l = y.seq, y.mood && y.mood !== a && u(y.mood), (b = t.onBeatPlayed) == null || b.call(t, y.seq));
    const v = f.phase;
    if (v !== o) {
      if (v === "listening") {
        const g = s();
        g - c >= r && (c = g, (p = e.playEmbodimentRoutine) == null || p.call(e, "onListen", { source: "companion", face: n }));
      } else if (v === "thinking")
        (N = e.playEmbodimentRoutine) == null || N.call(e, "onThink", { source: "companion", face: n });
      else if (o === "thinking" || o === "speaking") {
        const g = h || (f.defaultMood ?? "");
        g && (ni(e, g), a = g);
      }
      o = v;
    }
  };
}
function bf(e, t) {
  const n = [];
  return e.forEach((r, s) => {
    if (r.role !== "assistant") return;
    const a = typeof r.text == "string" ? r.text : "";
    if (!a.trim()) return;
    const o = r.id != null ? String(r.id) : `idx:${s}:${a.length}`;
    t.has(o) || (t.add(o), n.push({ key: o, text: a }));
  }), n;
}
const nl = "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm";
function _f(e, t) {
  var s;
  if (!e) return null;
  const n = (t == null ? void 0 : t(e)) || {
    vrmUrl: e.vrmUrl,
    gestureManifestUrl: e.gestureManifestUrl,
    mood: e.defaultMood || "neutral",
    clothes: e.clothes,
    lipSyncEnabled: ((s = e.settings) == null ? void 0 : s.lip_sync_enabled) !== !1,
    // Carry the catalog gate status through: without it the character-kit gate
    // refuses a non-platform VRM (`missing_validation_status`) and 3D avatars
    // silently drop. Mirrors `presenceToCompanionProps`.
    validationStatus: e.vrmValidationStatus ?? null
  }, r = Zo(e);
  return {
    vrmUrl: n.vrmUrl || nl,
    gestureManifestUrl: n.gestureManifestUrl || void 0,
    mood: n.mood || "neutral",
    clothes: n.clothes,
    lipSyncEnabled: n.lipSyncEnabled !== !1,
    embodiment: r ?? n.embodiment ?? null,
    validationStatus: n.validationStatus ?? e.vrmValidationStatus ?? null
  };
}
function xf({
  presence: e,
  playbackStream: t,
  audioContext: n,
  className: r,
  style: s,
  sceneMode: a = !1,
  onHostReady: o
}) {
  var x;
  const [l, c] = I(null), [u, f] = I(null), [h, y] = I(null), v = o, b = ae(
    (_) => {
      y(_), v == null || v(_);
    },
    [v]
  );
  if (W(() => {
    let _ = !1;
    return import(
      /* webpackChunkName: "nexus-character-react" */
      "@nexus/character-react"
    ).then((C) => {
      _ || c(C);
    }).catch((C) => {
      _ || f(C instanceof Error ? C.message : "Failed to load avatar module");
    }), () => {
      _ = !0;
    };
  }, []), W(() => {
    var T;
    if (!h) return;
    if (!(yf(Zo(e)) === !1 ? !1 : ((T = e == null ? void 0 : e.settings) == null ? void 0 : T.lip_sync_enabled) !== !1) || !t) {
      h.stopLipSync();
      return;
    }
    (async () => {
      var q;
      try {
        n && await ((q = h.ensureLipSync) == null ? void 0 : q.call(h, n)), await h.speakWithLipSync(t, n || void 0);
      } catch {
      }
    })();
  }, [h, t, n, (x = e == null ? void 0 : e.settings) == null ? void 0 : x.lip_sync_enabled]), u)
    return /* @__PURE__ */ d("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...s }, children: [
      "Avatar unavailable: ",
      u
    ] });
  if (!l)
    return /* @__PURE__ */ i("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...s }, children: "Loading 3D avatar…" });
  const p = _f(
    e,
    l.presenceToCompanionProps
  ), N = {
    width: "100%",
    height: "100%",
    minHeight: 220,
    ...s
  }, g = l.CompanionSceneCanvas;
  if (a && g)
    return /* @__PURE__ */ i(
      g,
      {
        presence: e,
        className: r,
        style: N,
        onHostReady: b
      }
    );
  const S = l.CompanionCanvas;
  return /* @__PURE__ */ i(
    S,
    {
      vrmUrl: (p == null ? void 0 : p.vrmUrl) ?? nl,
      gestureManifestUrl: p == null ? void 0 : p.gestureManifestUrl,
      mood: (p == null ? void 0 : p.mood) ?? "neutral",
      clothes: p == null ? void 0 : p.clothes,
      lipSyncEnabled: (p == null ? void 0 : p.lipSyncEnabled) !== !1,
      embodiment: (p == null ? void 0 : p.embodiment) ?? null,
      embodimentFace: el(e),
      validationStatus: (p == null ? void 0 : p.validationStatus) ?? null,
      className: r,
      style: N,
      onHostReady: b
    }
  );
}
const If = "The wake word only opens a voice session. It never signs you in and never approves anything.", ri = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function Cf(e) {
  var o, l;
  if (!e)
    return {
      state: "off",
      label: ri.off,
      detail: "",
      live: !1,
      pulse: !1,
      canToggle: !1,
      unavailable: !1
    };
  const t = e.state, n = t === "unavailable", r = t === "wake_listening" && e.listening && e.micActive, s = ((o = e.phrase) == null ? void 0 : o.trim()) || "", a = ((l = e.message) == null ? void 0 : l.trim()) || (n ? "Wake-word detection is not available on this device." : t === "wake_listening" && s ? `Say “${s}” to start a call.` : t === "suspended" ? "Wake is paused while the surface is closed or the device is locked." : t === "active" ? "Wake is paused during the call." : "");
  return {
    state: t,
    label: ri[t],
    detail: a,
    live: r,
    pulse: r || t === "opening",
    canToggle: !n,
    unavailable: n
  };
}
function wf(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function kf(e) {
  return !!e && e.state !== "unavailable";
}
function Nf(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function Sf({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: s
}) {
  const [a, o] = I(!1), [l, c] = I(!1), u = Cf(e);
  if (!e) return null;
  const f = async () => {
    if (!l) {
      c(!0);
      try {
        e.optedIn ? n == null || n() : await (t == null ? void 0 : t());
      } finally {
        c(!1);
      }
    }
  };
  return /* @__PURE__ */ d(
    "div",
    {
      className: `nexus-chat__wake${r ? ` ${r}` : ""}`,
      "data-nexus-surface": "wake-mic",
      "data-wake-state": u.state,
      "data-wake-live": u.live ? "true" : "false",
      style: { position: "relative", display: "inline-flex", alignItems: "center", gap: 6 },
      children: [
        /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: "nexus-chat__chip nexus-chat__chip--clickable nexus-chat__wake-chip",
            "aria-label": `Wake word: ${u.label}`,
            "aria-pressed": e.optedIn,
            "aria-expanded": a,
            title: u.detail || u.label,
            onClick: () => o((h) => !h),
            children: [
              /* @__PURE__ */ i(
                "span",
                {
                  "aria-hidden": !0,
                  className: `nexus-chat__wake-dot${u.pulse ? " nexus-chat__wake-dot--pulse" : ""}`,
                  style: {
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    display: "inline-block",
                    background: u.live ? "var(--nx-chat-accent, #3fb950)" : (u.unavailable, "var(--nx-chat-muted, #8b949e)"),
                    opacity: u.live ? 1 : 0.6
                  }
                }
              ),
              /* @__PURE__ */ i("span", { "aria-hidden": !0, children: "🎙" }),
              s ? null : /* @__PURE__ */ i("span", { children: u.label })
            ]
          }
        ),
        a ? /* @__PURE__ */ d(
          "div",
          {
            className: "nexus-chat__wake-popover",
            role: "dialog",
            "aria-label": "Wake word",
            style: {
              position: "absolute",
              top: "100%",
              right: 0,
              marginTop: 6,
              zIndex: 30,
              minWidth: 240,
              maxWidth: 320,
              padding: 10,
              border: "1px solid var(--nx-chat-border, #2a3138)",
              borderRadius: 10,
              background: "var(--nx-chat-surface, #161b22)",
              fontSize: 12
            },
            children: [
              /* @__PURE__ */ i("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: wf(e).map((h) => /* @__PURE__ */ d("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ i("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: h.label }),
                /* @__PURE__ */ i("span", { children: h.value })
              ] }, h.label)) }),
              u.detail ? /* @__PURE__ */ i("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: u.detail }) : null,
              /* @__PURE__ */ i("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: If }),
              kf(e) ? /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__btn${e.optedIn ? "" : " nexus-chat__btn--primary"}`,
                  disabled: l,
                  onClick: () => void f(),
                  children: e.optedIn ? "Turn off listening" : "Listen for wake word"
                }
              ) : /* @__PURE__ */ i("div", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: "Wake word is not available here." })
            ]
          }
        ) : null
      ]
    }
  );
}
const Tf = gs("nexus-chat-react");
function Af({
  chat: e,
  contact: t,
  turns: n,
  streaming: r,
  collapsed: s,
  client: a,
  avatarSlot: o,
  speakFallback: l = null,
  onOpenVoiceSettings: c,
  autoVoice: u = !1,
  onToggleAutoVoice: f,
  autoSpeak: h = !0,
  ttsEnabled: y = !0,
  idleTimeoutMs: v,
  chunkingConfig: b,
  vrmEnabled: p = !0,
  mirrorPlayback: N = !1,
  voiceInterruptPolicy: g = "skip_current",
  presence: S,
  onPlaybackStream: x,
  onVoiceActive: _,
  view: C,
  onView: T,
  onVoiceState: q,
  onSpeakState: z,
  conversationId: U,
  autoStart: w,
  sceneMode: P = !1,
  onAvatarHost: R,
  splitAxis: O = "vertical",
  initialLayout: L = "split",
  hideWakeIndicator: A = !1,
  captureEnabled: B = !0
}) {
  const G = gr(U ?? null), H = U ? G.autoVoice : u, le = ae(() => {
    if (U) {
      St.setAutoVoice(U, !H);
      return;
    }
    f == null || f();
  }, [U, H, f]), Y = ge(
    () => Qc({ layout: L, splitRatio: 0.45 }),
    [L]
  ), [se, ie] = I(Y.get()), [he, ye] = I(
    L === "transcript" ? "transcript" : "avatar"
  ), ve = J(!1), [ne, ot] = I(() => e.getVoiceSurface()), [It, X] = I(null), [Ce, we] = I(null);
  W(() => Y.subscribe(ie), [Y]), W(
    () => e.subscribe(() => {
      ot(e.getVoiceSurface());
    }),
    [e]
  );
  const [Ue, nt] = I(null);
  W(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const $ = e.subscribeWakeState(nt);
    return nt(e.getWakeState()), $;
  }, [e]), W(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), W(() => {
    const $ = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId($);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const ke = S || (t ? Tf.get(t.id) || Zc(t) : null);
  W(() => {
    if (typeof e.configureWake != "function") return;
    const $ = Nf(ke);
    e.configureWake($ ?? null);
  }, [e, ke == null ? void 0 : ke.wakeWord]);
  const Te = J(null), Xt = J(/* @__PURE__ */ new Set()), [bt, At] = I(0), rt = el(ke), $e = J(
    null
  ), Ae = ae(
    ($) => {
      Te.current = $, $e.current = $ ? vf($, { face: rt }) : null, At((V) => V + 1), R == null || R($);
    },
    [R, rt]
  );
  W(() => {
    const $ = Te.current;
    if (!$) return;
    const V = bf(n, Xt.current);
    for (const fe of V)
      tl($, fe.text, { face: rt, profile: ke == null ? void 0 : ke.embodiment });
  }, [n, bt, rt, ke == null ? void 0 : ke.embodiment]);
  const ue = Ou(e);
  W(() => {
    var $;
    ($ = $e.current) == null || $.call($e, ue);
  }, [ue, bt]), W(() => {
    var $;
    ($ = e.setCompanionDefaultMood) == null || $.call(e, (ke == null ? void 0 : ke.defaultMood) ?? null);
  }, [e, ke == null ? void 0 : ke.defaultMood]);
  const We = J(!1);
  W(() => {
    const $ = Te.current;
    if (!$) return;
    const V = ne.status === "live" || ne.status === "connecting";
    V && !We.current ? ti($, "greeting", { face: rt }) : !V && We.current && ti($, "farewell", { face: rt }), We.current = V;
  }, [ne.status, bt, rt]);
  const Be = ae(
    ($, V) => {
      X($), we(V.audioContext ?? null), x == null || x($, V);
    },
    [x]
  ), F = J(Be);
  F.current = Be;
  const re = J("");
  re.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", W(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream(($, V) => {
        Be($, {
          agentId: V.agentId,
          conversationId: V.conversationId,
          source: "webrtc"
        });
      });
  }, [e, Be]);
  const [st, ze] = I(null), [be, Ft] = I({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [Mt, de] = I(!1), [j, Ct] = I(null), at = J(null), it = J(null), Qt = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  W(() => {
    const $ = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      it.current = null;
      return;
    }
    const V = e.createSpeakTurn({
      agentId: $,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (Ie, Qe) => {
        Be(Ie, {
          agentId: $,
          conversationId: e.getState().conversationId,
          audioContext: Qe,
          source: "tts"
        });
      }
    });
    it.current = V;
    const fe = V.subscribe(Ft);
    return () => {
      fe(), V.dispose(), it.current === V && (it.current = null);
    };
  }, [e, Qt, Be]);
  const _e = be.phase === "processing" || be.phase === "playing";
  W(() => {
    be.phase === "playing" || be.phase === "processing" || at.current !== null && (at.current = null, Ct(null));
  }, [be.phase]);
  const Re = J({
    agentId: null,
    ve: null
  });
  Re.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const Et = J(g);
  Et.current = g;
  const De = Ao({
    conversationId: U ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: ($) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const V = Re.current;
      return e.createSpeakTurn({
        agentId: $,
        virtualAgentId: (V == null ? void 0 : V.ve) ?? null,
        fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
        fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
        fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
        // Auto-spoken replies must drive the avatar's lip-sync too — the
        // manual Speak button already did, but the auto-voice path did not.
        // Scope to the bound agent so a second agent's stream cannot animate
        // this avatar.
        onPlaybackStream: (fe, Ie) => {
          const Qe = re.current;
          Qe && $ && $ !== Qe || F.current(fe, {
            agentId: $ ?? Qe,
            conversationId: e.getState().conversationId,
            audioContext: Ie,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => Et.current,
    turns: n,
    streaming: !!r,
    autoVoice: H,
    enabled: h,
    idleTimeoutMs: v,
    chunkingConfig: b
  }), lt = J(null);
  W(() => {
    const $ = [...n].reverse().find((fe) => fe.role === "user"), V = $ ? To({ ...$, role: "user" }) : null;
    if (V && V !== lt.current) {
      const fe = lt.current !== null;
      lt.current = V, fe && De.interrupt();
    }
  }, [n, De]);
  const wt = ae(async () => {
    var fe;
    if (!B) {
      ze("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      ze("Open an agent conversation before starting a call.");
      return;
    }
    ze(null);
    const $ = t.agentId || t.id, V = e.getState().conversationId;
    _ == null || _(!0), Y.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: $,
        conversationId: V,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const Ie = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      Ie && Be(Ie, { agentId: $, conversationId: V, source: "webrtc" });
    } catch {
      ze("The call could not start. Speaking the last reply instead."), _ == null || _(!1), Y.set({ active: !1 });
      const Ie = [...n].reverse().find((Ze) => {
        var Ve;
        return Ze.role === "assistant" && ((Ve = Ze.text) == null ? void 0 : Ve.trim());
      }), Qe = ((fe = Ie == null ? void 0 : Ie.text) == null ? void 0 : fe.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: $,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Ve, et) => {
          Be(Ve, {
            agentId: $,
            conversationId: V,
            audioContext: et,
            source: "tts"
          }), _ == null || _(!!Ve), Y.set({ active: !!Ve });
        }
      }).speak(Qe) : a && eu({
        client: a,
        agentId: $,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Ve, et) => {
          Be(Ve, {
            agentId: $,
            conversationId: V,
            audioContext: et,
            source: "tts"
          });
        }
      }).speak(Qe);
    }
  }, [e, a, t, Be, _, n, Y, B]), pt = J(!1);
  W(() => {
    !w || pt.current || B && (pt.current = !0, wt());
  }, [w, wt, B]), W(() => {
    if (B) return;
    const $ = ne.callSid;
    if (!$) return;
    const V = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    V && e.endCall({ agentId: V, callSid: $ });
  }, [B, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, ne.callSid]), W(() => {
    const $ = (V) => {
      const fe = V.data;
      if (!(!fe || fe.type !== "voiceCommand") && (fe.action === "mute" && e.toggleMute(), fe.action === "expand" && (T == null || T("transcript")), fe.action === "hangup")) {
        const Ie = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        ne.callSid && e.endCall({ agentId: Ie, callSid: ne.callSid }), _ == null || _(!1), T == null || T("background");
      }
    };
    return window.addEventListener("message", $), () => window.removeEventListener("message", $);
  }, [e, t, T, _, ne.callSid]);
  const _t = J(q);
  _t.current = q;
  const He = J(_);
  He.current = _;
  const gt = J(null);
  W(() => {
    var Ze, Ve;
    const $ = ne.status === "live" || ne.status === "connecting", V = st || ne.errorMessage || null, fe = !!ne.muted, Ie = `${$}|${fe}|${ne.status}|${V ?? ""}`;
    Ie !== gt.current && (gt.current = Ie, (Ze = _t.current) == null || Ze.call(_t, { active: $, muted: fe, status: ne.status, errorMessage: V }), (Ve = He.current) == null || Ve.call(He, $)), Y.get().active !== $ && Y.set({ active: $ });
  }, [st, ne.errorMessage, ne.muted, ne.status, Y]);
  const yt = J(z);
  yt.current = z;
  const qt = J(null), M = be.phase === "playing" || be.phase === "processing", K = M || De.speaking, Q = M ? be.text : De.speakingText, ce = M ? j : De.speakingTurnId, me = M ? be.phase : De.speaking ? "playing" : "idle";
  W(() => {
    if (!N || !U || K) return;
    const $ = G.audioUrl;
    if (!$) return;
    let V = !1, fe = null, Ie = null;
    return (async () => {
      try {
        const Qe = globalThis, Ze = Qe.AudioContext ?? Qe.webkitAudioContext;
        if (!Ze) return;
        Ie = new Ze(), fe = new Audio($), fe.muted = !0;
        const Ve = Ie.createMediaElementSource(fe), et = Ie.createMediaStreamDestination();
        if (Ve.connect(et), Ve.connect(Ie.destination), await fe.play(), V) return;
        X(et.stream), we(Ie);
      } catch {
      }
    })(), () => {
      V = !0;
      try {
        fe == null || fe.pause();
      } catch {
      }
      try {
        Ie == null || Ie.close();
      } catch {
      }
      X(null), we(null);
    };
  }, [N, U, K, G.audioUrl]), W(() => {
    var V;
    const $ = `${K}|${me}|${Q ?? ""}|${ce ?? ""}`;
    $ !== qt.current && (qt.current = $, (V = yt.current) == null || V.call(yt, {
      speaking: K,
      text: Q,
      turnId: ce,
      phase: me
    }), U && (M && ce ? St.speakingStart(U, ce, be.text ?? "", {
      agentId: re.current || null,
      source: "manual"
    }) : M || St.speakingEnd(U, { source: "manual" })));
  }, [K, me, Q, ce, U, M, be.text]), W(() => U ? St.subscribe((V) => {
    var fe;
    V.type !== "cancel-speech" || V.conversationId !== U || (fe = it.current) == null || fe.cancel();
  }) : void 0, [U]), W(() => {
    const $ = (fe) => {
      if (!ve.current) return;
      const Ie = O === "horizontal" ? Math.min(75, Math.max(25, fe.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, fe.clientY / window.innerHeight * 100));
      Y.set({ splitRatio: Ie / 100, layout: "split" });
    }, V = () => {
      ve.current = !1;
    };
    return window.addEventListener("mousemove", $), window.addEventListener("mouseup", V), () => {
      window.removeEventListener("mousemove", $), window.removeEventListener("mouseup", V);
    };
  }, [Y, O]);
  const Ee = ($) => Y.set({ layout: $ }), Ge = C ?? he, Ye = ($) => {
    ye($), T == null || T($), $ === "transcript" ? Ee("transcript") : $ === "avatar" ? Ee("avatar") : T || Ee("avatar");
  }, ct = se.layout === "avatar" || se.layout === "split", ut = /* @__PURE__ */ i("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: o || (p && ct ? /* @__PURE__ */ i(
    xf,
    {
      presence: ke,
      playbackStream: It,
      audioContext: Ce,
      sceneMode: P,
      onHostReady: Ae
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ i(
    Lt,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), Je = ne.status === "live" || ne.status === "paused" || ne.status === "connecting", Oe = [...n].reverse().find(($) => {
    var V;
    return $.role === "assistant" && ((V = $.text) == null ? void 0 : V.trim());
  }), un = typeof e.createSpeakTurn == "function", An = !!(Oe != null && Oe.text) && un, Xe = be.phase === "needs_setup" ? {
    message: be.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : be.phase === "error" ? { message: be.errorMessage || "Voice playback failed.", cta: null } : null, dn = /* @__PURE__ */ i(
    "div",
    {
      className: `nexus-chat__voice-status${Xe ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: Xe ? /* @__PURE__ */ d(Jt, { children: [
        /* @__PURE__ */ i("span", { children: Xe.message }),
        Xe.cta === "setup" ? /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__icon-btn nexus-chat__icon-btn--label",
            style: { marginLeft: 8 },
            onClick: () => c == null ? void 0 : c(),
            children: "Set up voice"
          }
        ) : null
      ] }) : st || ne.errorMessage || `Status: ${ne.status}`
    }
  ), kt = /* @__PURE__ */ d("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !A && Ue ? /* @__PURE__ */ i(
      Sf,
      {
        snapshot: Ue,
        onOptIn: () => {
          var $;
          ($ = e.optInWake) == null || $.call(e);
        },
        onOptOut: () => {
          var $;
          return ($ = e.optOutWake) == null ? void 0 : $.call(e);
        }
      }
    ) : null,
    [
      ["background", "Background"],
      ["transcript", "Transcript"],
      ["avatar", "Avatar"]
    ].map(([$, V]) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Ge === $ ? " is-on" : ""}`,
        "aria-pressed": Ge === $,
        title: V,
        onClick: () => Ye($),
        children: V
      },
      $
    )),
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: ne.status === "live" || ne.status === "connecting",
        title: B ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void wt(),
        children: [
          /* @__PURE__ */ i(Co, {}),
          /* @__PURE__ */ i("span", { className: "nexus-chat__icon-btn-label", children: ne.status === "live" ? "Connected" : ne.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    y ? /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${be.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !An && !_e,
        "aria-pressed": be.phase === "playing",
        title: _e ? "Stop speaking" : be.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const $ = it.current;
          if (_e) {
            $ == null || $.cancel(), ze(null);
            return;
          }
          if (!(Oe != null && Oe.text) || !$) {
            ze(
              un ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          ze(null), at.current = Oe.id, Ct(Oe.id), $.speak(Oe.text);
        },
        children: [
          /* @__PURE__ */ i(rs, {}),
          /* @__PURE__ */ i("span", { className: "nexus-chat__icon-btn-label", children: be.phase === "playing" ? "Stop" : be.phase === "processing" ? "Preparing…" : be.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    y ? /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${H ? " is-on" : ""}${De.speaking ? " is-speaking" : ""}${H && De.standby ? " is-standby" : ""}`,
        "aria-pressed": H,
        title: H ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          H && De.cancel(), le();
        },
        children: [
          /* @__PURE__ */ i(rs, {}),
          /* @__PURE__ */ i("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
        ]
      }
    ) : null,
    y ? /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn",
        "aria-label": "Voice settings",
        title: "Voice settings",
        onClick: () => de(!0),
        children: /* @__PURE__ */ i(wo, {})
      }
    ) : null,
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${ne.muted ? " is-on" : ""}`,
        "aria-disabled": !Je,
        "aria-pressed": !!ne.muted,
        title: ne.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!Je) {
            ze("No live call to mute.");
            return;
          }
          ze(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ i(Io, {}),
          /* @__PURE__ */ i("span", { className: "nexus-chat__icon-btn-label", children: ne.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${ne.paused ? " is-on" : ""}`,
        "aria-disabled": !Je,
        "aria-pressed": !!ne.paused,
        title: ne.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!Je) {
            ze("No live call to pause.");
            return;
          }
          ze(null), e.pauseOrResumeCall();
        },
        children: ne.paused ? "Resume" : "Pause"
      }
    ),
    ne.callSid ? /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
        title: "End call",
        onClick: () => void e.endCall({ agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", callSid: ne.callSid }),
        children: "End"
      }
    ) : null,
    /* @__PURE__ */ i(
      Mo,
      {
        open: Mt,
        onClose: () => de(!1),
        client: a ?? null,
        agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
        virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) ?? null,
        agentName: (t == null ? void 0 : t.name) ?? null,
        fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
        fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
        fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null
      }
    )
  ] });
  if (s)
    return /* @__PURE__ */ d("div", { className: "nexus-chat__header", style: { flexWrap: "wrap" }, children: [
      /* @__PURE__ */ d("span", { children: [
        "Voice · ",
        ne.status
      ] }),
      ct ? /* @__PURE__ */ i("div", { style: { width: "100%", height: 160 }, children: ut }) : null,
      kt
    ] });
  const hn = Q ?? G.text, Wt = (K || G.speaking) && hn ? /* @__PURE__ */ i("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: hn }) : null, mn = {
    speakingTurnId: ce,
    autoVoice: H,
    onCancelSpeak: () => {
      var $;
      ($ = it.current) == null || $.cancel(), De.cancel();
    },
    onToggleAutoVoice: le,
    onOpenVoiceSettings: c
  };
  if (se.layout === "avatar")
    return /* @__PURE__ */ i("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ d("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      ut,
      Wt,
      kt,
      dn
    ] }) });
  if (se.layout === "transcript")
    return /* @__PURE__ */ i("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ d("div", { className: "nexus-chat__voice-pane", children: [
      kt,
      /* @__PURE__ */ i(cr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...mn })
    ] }) });
  const Ut = Math.round(se.splitRatio * 100);
  return /* @__PURE__ */ d(
    "div",
    {
      className: `nexus-chat__voice${O === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${Ut}%` },
      children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          ut,
          Wt,
          kt,
          dn
        ] }),
        /* @__PURE__ */ i(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              ve.current = !0;
            },
            "aria-hidden": !0
          }
        ),
        /* @__PURE__ */ i("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ i(cr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...mn }) })
      ]
    }
  );
}
function Mf({ chat: e }) {
  var S;
  const [t, n] = I([]), [r, s] = I(null), [a, o] = I(""), [l, c] = I(""), [u, f] = I(""), [h, y] = I(""), [v, b] = I(null), p = ae(async () => {
    const x = await e.listRooms();
    n(x);
  }, [e]);
  W(() => {
    p();
  }, [p]);
  const N = async () => {
    const { roomId: x } = await e.createRoom({
      title: a.trim() || "New room",
      type: "group"
    });
    o(""), await p();
    const _ = await e.getRoom(x);
    s(_);
  }, g = async (x) => {
    const _ = await e.getRoom(x.id);
    s(_), await e.streamInit({ roomId: x.id });
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__list", style: { padding: 8 }, children: [
    /* @__PURE__ */ d("div", { style: { display: "flex", gap: 6, marginBottom: 8 }, children: [
      /* @__PURE__ */ i(
        "input",
        {
          className: "nexus-chat__input",
          style: { minHeight: 36 },
          placeholder: "Room title",
          value: a,
          onChange: (x) => o(x.target.value)
        }
      ),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: () => void N(), children: "Create" })
    ] }),
    t.map((x) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__contact",
        onClick: () => void g(x),
        children: /* @__PURE__ */ d("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ i("div", { className: "nexus-chat__contact-name", children: io(x) }),
          /* @__PURE__ */ d("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: [
            x.type || "group",
            " · ",
            x.participantCount ?? "?",
            " members"
          ] })
        ] })
      },
      x.id
    )),
    r ? /* @__PURE__ */ d("div", { style: { marginTop: 12, fontSize: 13, borderTop: "1px solid var(--nx-chat-border)", paddingTop: 12 }, children: [
      /* @__PURE__ */ i("strong", { children: r.title }),
      /* @__PURE__ */ d("div", { style: { marginTop: 6, color: "var(--nx-chat-muted)" }, children: [
        ((S = r.participants) == null ? void 0 : S.length) ?? 0,
        " participants ·",
        " ",
        r.encryptionMode || "encryption n/a"
      ] }),
      /* @__PURE__ */ d("div", { style: { display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            onClick: () => void e.createRoomInvite({ roomId: r.id }).then((x) => c(x.inviteCode)),
            children: "Invite"
          }
        ),
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            onClick: () => void e.updateRoomOrchestration({
              roomId: r.id,
              defaultAiResponseMode: "mention_only"
            }),
            children: "Orchestration"
          }
        ),
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            onClick: () => void e.upgradeRoomEncryption({
              roomId: r.id,
              targetMode: "server_group_v1"
            }),
            children: "Encryption"
          }
        )
      ] }),
      l ? /* @__PURE__ */ d("div", { style: { marginTop: 6 }, children: [
        "Invite code: ",
        /* @__PURE__ */ i("code", { children: l })
      ] }) : null,
      /* @__PURE__ */ d("div", { style: { display: "flex", gap: 6, marginTop: 8 }, children: [
        /* @__PURE__ */ i(
          "input",
          {
            className: "nexus-chat__input",
            style: { minHeight: 32 },
            placeholder: "Message room…",
            value: h,
            onChange: (x) => y(x.target.value)
          }
        ),
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const x = h.trim();
              x && e.sendMessage(x, { roomId: r.id }).then((_) => {
                _.ok ? (y(""), b(null)) : b(_.message || "Send failed");
              }).catch((_) => {
                b(_ instanceof Error ? _.message : "Send failed");
              });
            },
            children: "Send"
          }
        )
      ] }),
      v ? /* @__PURE__ */ i("div", { style: { marginTop: 6, color: "#e55353", fontSize: 12 }, children: v }) : null,
      /* @__PURE__ */ d("div", { style: { display: "flex", gap: 6, marginTop: 8 }, children: [
        /* @__PURE__ */ i(
          "input",
          {
            className: "nexus-chat__input",
            style: { minHeight: 32 },
            placeholder: "TTL seconds",
            value: u,
            onChange: (x) => f(x.target.value)
          }
        ),
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            onClick: () => void e.setRoomRetention({
              roomId: r.id,
              messageTtlSeconds: u ? Number(u) : null
            }),
            children: "Retention"
          }
        )
      ] })
    ] }) : null
  ] });
}
function Ef(e) {
  const t = [];
  for (const n of e)
    for (const r of n.toolEvents || [])
      r.status === "needs_approval" && r.approvalId && t.push({
        approvalId: r.approvalId,
        label: r.label || r.tool,
        callId: r.id
      });
  return t;
}
function si({ chat: e, turns: t }) {
  const n = Ef(t), [r, s] = I(null);
  if (!n.length && !r)
    return /* @__PURE__ */ i("div", { "data-nexus-surface": "approvals", hidden: !0 });
  const a = async (o, l) => {
    s(null);
    try {
      await o() || s(`${l} failed (SCA may be required — check the banner).`);
    } catch (c) {
      s(c instanceof Error ? c.message : String(c));
    }
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__strip", "data-nexus-surface": "approvals", role: "region", "aria-label": "Pending approvals", children: [
    n.map((o) => /* @__PURE__ */ d("div", { className: "nexus-chat__chip nexus-chat__chip--warn", children: [
      /* @__PURE__ */ i("span", { children: o.label }),
      /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          style: { marginLeft: 6, padding: "2px 6px" },
          onClick: () => void a(
            () => e.approveTool({ approvalId: o.approvalId, callId: o.callId }),
            "Approve"
          ),
          children: "Approve"
        }
      ),
      /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          style: { marginLeft: 4, padding: "2px 6px" },
          onClick: () => void a(
            () => e.revertTool({ approvalId: o.approvalId, callId: o.callId }),
            "Reject"
          ),
          children: "Reject"
        }
      )
    ] }, o.approvalId)),
    r ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: r }) : null
  ] });
}
const Rf = {
  error: 100,
  failed: 100,
  timeout: 95,
  interrupted: 90,
  awaiting_approval: 80,
  paused: 70,
  running: 50,
  queued: 45,
  pending: 40,
  cancelled: 20,
  completed: 10,
  success: 10
};
function ai(e) {
  return Rf[String(e || "").toLowerCase()] ?? 30;
}
function Pf(e) {
  if (!e.length) return "idle";
  let t = e[0], n = ai(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const s = e[r], a = ai(s.status);
    a > n && (t = s, n = a);
  }
  return t.status || "running";
}
function Lf(e, t) {
  const n = tu(e), r = nu(n, t);
  if (!r.length) return null;
  const s = Pf(r);
  return {
    count: r.length,
    worstStatus: s,
    runs: r,
    hasError: r.some((a) => !!a.error) || ["error", "failed", "timeout"].includes(String(s).toLowerCase())
  };
}
function Uf(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const s = e.runs[0], a = (r = s == null ? void 0 : s.name) == null ? void 0 : r.trim();
    if (a) return `${a} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const $f = "#1a1d27", rl = "#e8eaef", Bf = "#2a2f3d", Df = 2e3, Of = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function jf(e, t) {
  return e === !0 && t > 0;
}
function Ff(e, t) {
  const n = String(e.status || "").toLowerCase(), r = ru(n), s = n === "paused", a = n === "awaiting_approval", o = t.hasClient && !!(e.runId && String(e.runId).trim()), l = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: o && r && !s && !a,
    resume: o && s,
    cancel: o && r,
    openChat: l || o,
    steer: o && r
  };
}
function qf(e, t = Df) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function or(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function Yr(e) {
  return `rgb(${or(e.r)}, ${or(e.g)}, ${or(e.b)})`;
}
function Dt(e) {
  return Number.parseInt(e, 16);
}
function nr(e) {
  const t = String(e || "").trim().toLowerCase();
  if (!t) return null;
  if (t === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
  const n = t.match(/^#([0-9a-f]{3,8})$/);
  if (n) {
    const s = n[1];
    if (s.length === 3 || s.length === 4) {
      const a = Dt(s[0] + s[0]), o = Dt(s[1] + s[1]), l = Dt(s[2] + s[2]), c = s.length === 4 ? Dt(s[3] + s[3]) / 255 : 1;
      return { r: a, g: o, b: l, a: c };
    }
    return s.length === 6 || s.length === 8 ? {
      r: Dt(s.slice(0, 2)),
      g: Dt(s.slice(2, 4)),
      b: Dt(s.slice(4, 6)),
      a: s.length === 8 ? Dt(s.slice(6, 8)) / 255 : 1
    } : null;
  }
  const r = t.match(
    /^rgba?\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)\s*(?:,\s*([0-9.]+)\s*)?\)$/
  );
  return r ? {
    r: Number(r[1]),
    g: Number(r[2]),
    b: Number(r[3]),
    a: r[4] == null ? 1 : Number(r[4])
  } : null;
}
function Wf(e) {
  const t = (n) => {
    const r = or(n) / 255;
    return r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * t(e.r) + 0.7152 * t(e.g) + 0.0722 * t(e.b);
}
function ii(e, t) {
  const n = e.a + t.a * (1 - e.a);
  if (n <= 0) return { r: t.r, g: t.g, b: t.b, a: 1 };
  const r = (s, a) => (s * e.a + a * t.a * (1 - e.a)) / n;
  return { r: r(e.r, t.r), g: r(e.g, t.g), b: r(e.b, t.b), a: 1 };
}
function zf(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function Hf(e) {
  return Wf(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function Vf(e) {
  const t = nr(e.text) ?? nr(rl), n = nr(e.surface), r = nr(e.border), s = n && n.a >= 0.92 ? { ...n, a: 1 } : Hf(t), a = n ? ii(n, s) : s, o = r && r.a >= 0.2 ? ii(r, a) : zf({ ...t }, a, 0.35);
  return {
    backgroundColor: Yr(a),
    color: Yr({ ...t }),
    borderColor: Yr(o)
  };
}
function Kf(e) {
  const t = e.ownerDocument, n = t.createElement("div");
  n.setAttribute("data-nexus-paint-probe", ""), n.style.cssText = [
    "position:absolute",
    "width:0",
    "height:0",
    "overflow:hidden",
    "visibility:hidden",
    "pointer-events:none",
    "background-color:var(--nx-chat-surface, #1a1d27)",
    "color:var(--nx-chat-text, #e8eaef)",
    "border-top:1px solid var(--nx-chat-border, #2a2f3d)"
  ].join(";"), e.appendChild(n);
  const r = t.defaultView, s = r ? r.getComputedStyle(n) : null, a = {
    surface: (s == null ? void 0 : s.backgroundColor) || $f,
    text: (s == null ? void 0 : s.color) || rl,
    border: (s == null ? void 0 : s.borderTopColor) || Bf
  };
  return n.remove(), a;
}
function Gf({
  run: e,
  busy: t,
  controls: n,
  onPause: r,
  onResume: s,
  onCancel: a,
  onOpen: o,
  onSteer: l
}) {
  var v, b, p;
  const [c, u] = I("steer"), [f, h] = I(""), y = f.trim().length > 0 && !t;
  return /* @__PURE__ */ d("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ d("div", { children: [
      /* @__PURE__ */ i("strong", { children: ((v = e.name) == null ? void 0 : v.trim()) || e.mission }),
      (b = e.name) != null && b.trim() && ((p = e.description) != null && p.trim()) ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: e.description }) : null,
      /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: e.status }),
      e.error ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: e.error }) : null
    ] }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__subagents-actions", children: [
      n.openChat ? /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: t,
          onClick: o,
          children: "View chat"
        }
      ) : null,
      n.pause ? /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: r, children: "Pause" }) : null,
      n.resume ? /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: s, children: "Resume" }) : null,
      n.cancel ? /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: "Cancel" }) : null
    ] }),
    n.steer ? /* @__PURE__ */ d(
      "form",
      {
        className: "nexus-chat__subagents-steer",
        onSubmit: (N) => {
          N.preventDefault(), y && l(f, c).then((g) => {
            g && h("");
          });
        },
        children: [
          /* @__PURE__ */ i("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: Of.map((N) => /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: `nexus-chat__btn${c === N.value ? " nexus-chat__btn--primary" : ""}`,
              "aria-pressed": c === N.value,
              title: N.hint,
              disabled: t,
              onClick: () => u(N.value),
              children: N.label
            },
            N.value
          )) }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__subagents-compose", children: [
            /* @__PURE__ */ i(
              "input",
              {
                className: "nexus-chat__subagents-input",
                type: "text",
                value: f,
                maxLength: 2e3,
                placeholder: "Message the sub-agent…",
                "aria-label": "Message the sub-agent",
                disabled: t,
                onChange: (N) => h(N.target.value)
              }
            ),
            /* @__PURE__ */ i("button", { type: "submit", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: !y, children: "Send" })
          ] })
        ]
      }
    ) : null
  ] });
}
function Jr(e) {
  return e instanceof Error ? e.message : String(e);
}
function oi({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, s] = I(!1), [a, o] = I(null), [l, c] = I(null), u = J(null), f = J(null), h = Zl(), y = Lf(n), v = (y == null ? void 0 : y.runs.length) ?? 0, b = jf(r, v);
  if (ro(() => {
    const S = f.current, x = u.current;
    if (!b || !S || !x) return;
    const _ = Vf(Kf(x));
    S.style.backgroundColor = _.backgroundColor, S.style.backgroundImage = "none", S.style.color = _.color, S.style.borderColor = _.borderColor;
  }, [b, v]), W(() => {
    if (!b) return;
    const S = (_) => {
      _.key === "Escape" && s(!1);
    }, x = (_) => {
      const C = u.current;
      !C || C.contains(_.target) || s(!1);
    };
    return document.addEventListener("keydown", S), document.addEventListener("pointerdown", x), () => {
      document.removeEventListener("keydown", S), document.removeEventListener("pointerdown", x);
    };
  }, [b]), !y)
    return /* @__PURE__ */ i("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const p = async (S, x) => {
    if (!(!t || !x.runId)) {
      c(x.id), o(null);
      try {
        await S(t, { runId: x.runId, workloadId: x.runId });
      } catch (_) {
        o(Jr(_));
      } finally {
        c(null);
      }
    }
  }, N = async (S) => {
    c(S.id), o(null);
    try {
      let x = S.linkedConversationId || null;
      if (!x && t && S.runId && (x = (await au(t, { runId: S.runId, workloadId: S.runId })).linkedConversationId || null), !x) {
        o("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await ho(t, e, x);
      else {
        const _ = await e.listMessages(x);
        e.rehydrateTurns(
          _.map((C) => ({
            id: C.id,
            role: String(C.role || "assistant"),
            content: String(C.content ?? C.text ?? "")
          })),
          { conversationId: x, detachStream: !0 }
        );
      }
      s(!1);
    } catch (x) {
      o(Jr(x));
    } finally {
      c(null);
    }
  }, g = async (S, x, _) => {
    if (!t || !S.runId) return !1;
    const C = qf(x);
    if (!C.ok)
      return o(C.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(S.id), o(null);
    try {
      return await su(t, {
        runId: S.runId,
        workloadId: S.runId,
        text: C.text,
        delivery: _
      }), !0;
    } catch (T) {
      return o(Jr(T)), !1;
    } finally {
      c(null);
    }
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ref: u,
      className: `nexus-chat__subagents${b ? " nexus-chat__subagents--open" : ""}`,
      "data-nexus-surface": "subagents",
      "data-open": b ? "true" : "false",
      role: "region",
      "aria-label": "Sub-agents",
      children: [
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: `nexus-chat__chip nexus-chat__chip--clickable${y.hasError ? " nexus-chat__chip--warn" : ""}`,
            "aria-expanded": b,
            "aria-controls": h,
            onClick: (S) => {
              S.preventDefault(), S.stopPropagation(), s((x) => !x);
            },
            children: Uf(y)
          }
        ),
        b ? /* @__PURE__ */ d(
          "div",
          {
            ref: f,
            id: h,
            className: "nexus-chat__subagents-overlay",
            role: "dialog",
            "aria-label": "Sub-agent details",
            children: [
              y.runs.map((S) => {
                const x = Ff(S, { hasClient: !!t });
                return /* @__PURE__ */ i(
                  Gf,
                  {
                    run: S,
                    busy: l === S.id,
                    controls: x,
                    onPause: () => void p(lu, S),
                    onResume: () => void p(ou, S),
                    onCancel: () => void p(iu, S),
                    onOpen: () => void N(S),
                    onSteer: (_, C) => g(S, _, C)
                  },
                  S.id
                );
              }),
              a ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: a }) : null,
              /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => s(!1), children: "Close" })
            ]
          }
        ) : null
      ]
    }
  );
}
function Yf(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null || r == null ? null : Math.min(100, Math.max(0, Math.round(n / r * 100)));
}
function li(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null && r == null ? "—" : r == null ? n != null && n > 0 ? `${n} tok` : "—" : `${n ?? 0} / ${r} tok`;
}
function nn({
  usage: e,
  compact: t = !1,
  title: n = "Context usage and prompt-cache hit rate"
}) {
  const r = ys(e);
  return r.hasAny ? /* @__PURE__ */ d("span", { className: "nexus-chat__usage-bars", "data-nexus-usage-bars": "", title: n, children: [
    r.contextPct != null ? /* @__PURE__ */ d("span", { className: "nexus-chat__usage-bar", "data-nexus-usage-bar": "context", children: [
      /* @__PURE__ */ i("span", { className: "nexus-chat__usage-bar-label", children: "Context" }),
      /* @__PURE__ */ i(
        "span",
        {
          className: "nexus-chat__usage-bar-track",
          role: "progressbar",
          "aria-label": "Context window used",
          "aria-valuenow": r.contextPct,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          children: /* @__PURE__ */ i(
            "span",
            {
              className: "nexus-chat__usage-bar-fill",
              "data-nexus-usage-fill": "context",
              style: { width: `${r.contextPct}%` }
            }
          )
        }
      ),
      /* @__PURE__ */ d("span", { className: "nexus-chat__usage-bar-value", children: [
        r.contextPct,
        "%"
      ] }),
      t ? null : /* @__PURE__ */ i("span", { className: "nexus-chat__usage-bar-hint", children: r.contextLabel })
    ] }) : null,
    r.cachePct != null ? /* @__PURE__ */ d("span", { className: "nexus-chat__usage-bar", "data-nexus-usage-bar": "cache", children: [
      /* @__PURE__ */ i("span", { className: "nexus-chat__usage-bar-label", children: "Cache" }),
      /* @__PURE__ */ i(
        "span",
        {
          className: "nexus-chat__usage-bar-track",
          role: "progressbar",
          "aria-label": "Prompt cache hit rate",
          "aria-valuenow": r.cachePct,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          children: /* @__PURE__ */ i(
            "span",
            {
              className: "nexus-chat__usage-bar-fill nexus-chat__usage-bar-fill--cache",
              "data-nexus-usage-fill": "cache",
              style: { width: `${r.cachePct}%` }
            }
          )
        }
      ),
      /* @__PURE__ */ i("span", { className: "nexus-chat__usage-bar-value", children: r.cacheLabel })
    ] }) : null
  ] }) : r.contextLabel === "—" ? null : /* @__PURE__ */ i("span", { className: "nexus-chat__usage-bars", "data-nexus-usage-bars": "", title: n, children: /* @__PURE__ */ i("span", { className: "nexus-chat__usage-bar nexus-chat__usage-bar--text", children: r.contextLabel }) });
}
function sl(e, t) {
  const n = e / 100, r = (t == null ? void 0 : t.trim().toUpperCase()) || null;
  if (r)
    try {
      return new Intl.NumberFormat(void 0, {
        style: "currency",
        currency: r,
        minimumFractionDigits: 4,
        maximumFractionDigits: 4
      }).format(n);
    } catch {
      return `${n.toFixed(4)} ${r}`;
    }
  return n.toFixed(4);
}
function Jf({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: s,
  voiceCostCurrency: a
}) {
  const [o, l] = I(!1), [c, u] = I(null), [f, h] = I(!1), [y, v] = I(null), [b, p] = I([]), [N, g] = I(!1), [S, x] = I(null), [_, C] = I(null), [T, q] = I(!1), z = e == null ? void 0 : e.usage, U = e == null ? void 0 : e.credits, w = e == null ? void 0 : e.spendLimits, P = z == null ? void 0 : z.tokensUsed, R = z == null ? void 0 : z.maxContextTokens, O = Yf(P, R), L = [];
  O != null && L.push(`${O}%`), L.push(li(P, R));
  const B = ((z == null ? void 0 : z.displayCostMinor) ?? (z == null ? void 0 : z.costCents) ?? null ?? 0) + (s ?? 0);
  B > 0 && L.push(sl(B, (z == null ? void 0 : z.displayCurrency) ?? a ?? null)), (U == null ? void 0 : U.availableCents) != null && L.push(`bal ${(U.availableCents / 100).toFixed(2)}`), w != null && w.reached && L.push("limit reached");
  const G = r || (e == null ? void 0 : e.conversationId) || null, H = ae(async () => {
    if (!(!(n != null && n.send) || !G)) {
      h(!0), v(null);
      try {
        const Y = await n.send("anx.communicate.conversations.context-details", {
          conversationId: G
        });
        u((Y == null ? void 0 : Y.responseObject) || (Y == null ? void 0 : Y.data) || null);
      } catch (Y) {
        v(Y instanceof Error ? Y.message : "Failed to load context details");
      } finally {
        h(!1);
      }
    }
  }, [n, G]), le = ae(async () => {
    if (!(n != null && n.send) || !G) {
      p([]);
      return;
    }
    g(!0);
    try {
      const Y = await n.send("anx.ai-agents.elevations.list", {
        conversationId: G,
        status: ["active", "pending"]
      }), se = (Y == null ? void 0 : Y.responseObject) || (Y == null ? void 0 : Y.data) || [];
      p(Array.isArray(se) ? se : []);
    } catch {
      p([]);
    } finally {
      g(!1);
    }
  }, [n, G]);
  return W(() => {
    o && (H(), le());
  }, [o, H, le]), !e || !L.length ? null : /* @__PURE__ */ d(Jt, { children: [
    /* @__PURE__ */ i("div", { className: "nexus-chat__strip", children: /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => l(!0),
        title: "Context & cost",
        children: L.join(" · ")
      }
    ) }),
    o ? /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-backdrop", onClick: () => l(!1), role: "presentation", children: /* @__PURE__ */ d(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context details",
        onClick: (Y) => Y.stopPropagation(),
        children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ i("strong", { children: "Context" }),
            /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => l(!1), children: "×" })
          ] }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__context-pct", children: [
            /* @__PURE__ */ i("div", { className: "nexus-chat__context-pct-value", children: O == null ? "—" : `${O}%` }),
            /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: li(P, R) }),
            /* @__PURE__ */ i("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ i(nn, { usage: z }) })
          ] }),
          f ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          y ? /* @__PURE__ */ i("p", { className: "nexus-chat__error", children: y }) : null,
          c != null && c.toolCatalog ? /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ i("h4", { children: "Tool catalog" }),
            /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
              "Active packs: ",
              (c.toolCatalog.activePacks || []).length
            ] }),
            (c.toolCatalog.activePacks || []).map((Y) => /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
              Y.name,
              Y.toolCount != null ? ` · ${Y.toolCount} tools` : ""
            ] }, Y.name))
          ] }) : null,
          c != null && c.memory ? /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ i("h4", { children: "Memory" }),
            /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
              c.memory.injectedTokens || 0,
              " / ",
              c.memory.budgetTokens ?? "∞",
              " tok"
            ] })
          ] }) : null,
          /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ i("h4", { children: "Active permissions" }),
            N ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: "Loading…" }) : null,
            !N && !b.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: "None" }) : null,
            /* @__PURE__ */ i("ul", { className: "nexus-chat__elevation-list", children: b.map((Y) => /* @__PURE__ */ d("li", { children: [
              /* @__PURE__ */ d("span", { children: [
                (Y.packs || []).join(", ") || "commands",
                " · ",
                Y.status || "—"
              ] }),
              Y.status === "active" ? /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: S === Y.elevationId,
                  onClick: () => {
                    n != null && n.send && (x(Y.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: Y.elevationId }).then(() => le()).catch(
                      (se) => v(se instanceof Error ? se.message : "Revoke failed")
                    ).finally(() => x(null)));
                  },
                  children: "Revoke"
                }
              ) : null
            ] }, Y.elevationId)) })
          ] }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-actions", children: [
            /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__btn--primary",
                disabled: !G || T,
                onClick: () => {
                  G && (q(!0), C(null), t.compactConversation({ conversationId: G }).then(() => {
                    H();
                  }).catch((Y) => {
                    C(Y instanceof Error ? Y.message : "Compact failed");
                  }).finally(() => q(!1)));
                },
                children: T ? "Compacting…" : "Compact"
              }
            ),
            /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: f,
                onClick: () => {
                  H(), le();
                },
                children: "Refresh context"
              }
            )
          ] }),
          _ ? /* @__PURE__ */ i("p", { className: "nexus-chat__error", children: _ }) : null
        ]
      }
    ) }) : null
  ] });
}
const Xr = [
  { id: "brain", title: "Brain" },
  { id: "memory", title: "Memory" },
  { id: "automations", title: "Automations" },
  { id: "cost", title: "Cost" },
  { id: "proxy-key", title: "Proxy key" }
];
function Xf() {
  const [e, t] = I("brain"), n = Xr.find((r) => r.id === e) || Xr[0];
  return /* @__PURE__ */ d("div", { style: { display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }, children: [
    /* @__PURE__ */ i("nav", { className: "nexus-chat__admin-nav", "aria-label": "Admin", children: Xr.map((r) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: `nexus-chat__btn${r.id === e ? " nexus-chat__btn--primary" : ""}`,
        onClick: () => t(r.id),
        children: r.title
      },
      r.id
    )) }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__admin-page", children: [
      /* @__PURE__ */ i("h2", { style: { marginTop: 0 }, children: n.title }),
      /* @__PURE__ */ d("p", { style: { color: "var(--nx-chat-muted)" }, children: [
        "Placeholder admin surface for ",
        n.title,
        ". Wire portal commands here when embedding in management UI."
      ] })
    ] })
  ] });
}
function Qf(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function al(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function Ns(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function il(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function ol(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function Ss(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const Zf = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function xe(e, t) {
  return `${Zf}/${e}/${t}`;
}
function ll(e) {
  return {
    deepseek: { label: "DeepSeek", color: "#4d6bfe", iconUrl: xe(e, "deepseek.png") },
    openai: { label: "OpenAI", color: "#10a37f", iconUrl: xe(e, "openai.png") },
    gpt: { label: "OpenAI", color: "#10a37f", iconUrl: xe(e, "openai.png") },
    anthropic: { label: "Anthropic", color: "#d4a27f", iconUrl: xe(e, "anthropic.png") },
    claude: { label: "Anthropic", color: "#d4a27f", iconUrl: xe(e, "claude.png") },
    google: { label: "Google", color: "#4285f4", iconUrl: xe(e, "gemini-color.png") },
    gemini: { label: "Google", color: "#4285f4", iconUrl: xe(e, "gemini-color.png") },
    "meta-llama": { label: "Meta", color: "#0668e1", iconUrl: xe(e, "meta-color.png") },
    meta: { label: "Meta", color: "#0668e1", iconUrl: xe(e, "meta-color.png") },
    llama: { label: "Meta", color: "#0668e1", iconUrl: xe(e, "meta-color.png") },
    mistralai: { label: "Mistral", color: "#ff7000", iconUrl: xe(e, "mistral.png") },
    mistral: { label: "Mistral", color: "#ff7000", iconUrl: xe(e, "mistral.png") },
    qwen: { label: "Qwen", color: "#615ced", iconUrl: xe(e, "qwen-color.png") },
    alibaba: { label: "Qwen", color: "#615ced", iconUrl: xe(e, "qwen-color.png") },
    xai: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: xe(e, "xai.png") },
    grok: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: xe(e, "grok.png") },
    cohere: { label: "Cohere", color: "#39594d", iconUrl: xe(e, "cohere-color.png") },
    perplexity: { label: "Perplexity", color: "#22b8cd", iconUrl: xe(e, "perplexity-color.png") },
    moonshot: { label: "Moonshot", color: "#161616", iconUrl: xe(e, "moonshot.png") },
    moonshotai: { label: "Moonshot", color: "#161616", iconUrl: xe(e, "moonshot.png") },
    amazon: { label: "Amazon", color: "#ff9900", iconUrl: xe(e, "aws.png") },
    aws: { label: "Amazon", color: "#ff9900", iconUrl: xe(e, "aws.png") },
    bedrock: { label: "Amazon", color: "#ff9900", iconUrl: xe(e, "bedrock.png") },
    azure: { label: "Azure", color: "#0078d4", iconUrl: xe(e, "azure.png") },
    azureai: { label: "Azure", color: "#0078d4", iconUrl: xe(e, "azureai.png") },
    microsoft: { label: "Microsoft", color: "#00a4ef", iconUrl: xe(e, "microsoft.png") },
    together: { label: "Together", color: "#0f6fff", iconUrl: xe(e, "together.png") },
    togethercomputer: { label: "Together", color: "#0f6fff", iconUrl: xe(e, "together.png") },
    fireworks: { label: "Fireworks", color: "#5019c5", iconUrl: xe(e, "fireworks.png") },
    "fireworks-ai": { label: "Fireworks", color: "#5019c5", iconUrl: xe(e, "fireworks.png") },
    huggingface: { label: "Hugging Face", color: "#ffd21e", iconUrl: xe(e, "huggingface.png") },
    nvidia: { label: "NVIDIA", color: "#76b900", iconUrl: xe(e, "nvidia-color.png") },
    openrouter: { label: "OpenRouter", color: "#6566f1", iconUrl: xe(e, "openrouter.png") }
  };
}
const em = ll("dark"), tm = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function cl(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function ci(e) {
  const t = cl(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function nm(e, t) {
  const n = cl(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function rm(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function Cr(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? em : ll("light"), r = Ss(e.iconUrl), s = String(e.providerId || "").trim().toLowerCase(), a = s && !tm.has(s) ? s : "";
  if (r) {
    const c = a || ci(e.modelId) || "model";
    return {
      prefix: c,
      label: a || c,
      color: "#8a96a3",
      iconUrl: r
    };
  }
  const o = a || ci(e.modelId);
  if (!o) return { prefix: "", label: "Model", color: "#8a96a3" };
  const l = n[o];
  return l ? { prefix: o, ...l } : { prefix: o, label: o, color: rm(o) };
}
const ul = "nexus-chat-model-recent", dl = 5;
function cs() {
  try {
    const e = localStorage.getItem(ul);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, dl) : [];
  } catch {
    return [];
  }
}
function sm(e) {
  const t = e.trim();
  if (!t) return cs();
  const n = [t, ...cs().filter((r) => r !== t)].slice(0, dl);
  try {
    localStorage.setItem(ul, JSON.stringify(n));
  } catch {
  }
  return n;
}
const hl = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), am = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, im = /^\d{10,}-[a-z0-9]+$/i;
function hr(e) {
  const t = String(e ?? "").trim();
  return !!t && (am.test(t) || im.test(t));
}
function wr(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !hl.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: Ss(e.iconUrl)
  };
}
const om = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function ui(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function lm(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = om.exec(n);
  if (!r) return n;
  const s = r[2].trim();
  if (!s) return n;
  const a = ui(r[1]);
  return !a || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map(ui).filter(Boolean).includes(a) ? n : s;
}
function Ts(e) {
  const t = String(e.label ?? "").trim(), n = t && !hr(t) ? t : "", r = nm(e.externalModelId || e.id), s = n || (hr(r) ? "" : r), a = Cr(wr(e));
  return lm(s, a) || s;
}
function cm(e) {
  const t = String(e.externalModelId ?? "").trim();
  if (t) {
    if (t.includes("/")) return t;
    const r = String(e.providerId ?? "").trim().toLowerCase();
    return r && !hl.has(r) ? `${r}/${t}` : t;
  }
  const n = String(e.id ?? "").trim().replace(/^static:/i, "").trim();
  return !n || n.includes("::") || hr(n) ? null : n;
}
function fl(e) {
  const t = String(e.label ?? "").trim(), n = t && !hr(t) ? t : Ts(e), r = cm(e), s = [];
  return n && s.push(n), r && r !== n && s.push(r), s.length ? s.join(`
`) : null;
}
function As(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function Ms(e) {
  const t = As(e);
  if (t != null) {
    const s = il(t);
    return s === "—" ? null : s === "free" ? "free" : `${s}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = uu(du(n));
  return r && r !== "–" ? r : ol(n) || null;
}
function ml(e) {
  const t = [], n = (r, s, a) => {
    if (typeof a != "number" || !Number.isFinite(a)) return;
    const o = il(a);
    if (o === "—") return;
    const l = o === "free" ? "free" : `${o}/M`;
    t.push({ key: r, label: s, text: l, tone: Ns(a), value: a });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function Es(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = Qf(e);
  return t === "—" ? null : t;
}
const di = {
  public_cloud: "Public cloud",
  managed_cloud: "Managed cloud",
  private_cloud: "Private cloud",
  edge_processing: "Edge"
};
function pl(e, t) {
  const n = Array.isArray(e) ? e.map((s) => String(s)) : [];
  return [...new Set(n)].filter((s) => s in di).map((s) => {
    const a = cu[s] || s, o = di[s], l = !!(t != null && t.preferred && t.preferred === s);
    return {
      key: s,
      short: a,
      icon: s === "edge_processing" ? "☀" : void 0,
      label: l ? `${o} (preferred)` : o,
      preferred: l
    };
  });
}
function Ag(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in Dr).map((r) => ({
    key: r,
    short: Dr[r].short,
    label: Dr[r].label
  }));
}
function Qr(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function um(e) {
  const t = e.costCurrency || "USD", n = [], r = Qr(e.inputPerM, t), s = Qr(e.outputPerM, t), a = Qr(e.cachedPerM, t);
  if (r && n.push(`In: ${r}`), s && n.push(`Out: ${s}`), a) {
    const c = e.cachedPerMSource === "derived";
    n.push(`Cached: ${a}${c ? " (est. 10% of input)" : ""}`);
  }
  const o = e.chatPriceCreditsPerMillion, l = ol(o);
  return l && n.push(`Billing: ${l}`), {
    lines: n,
    hasUsd: !!(r || s || a),
    hasCredits: !!l
  };
}
function gl(e) {
  const { lines: t } = um(e);
  return t.length ? t.join(`
`) : null;
}
function fr({ models: e, value: t, loading: n, disabled: r, onChange: s }) {
  const a = J(null), [o, l] = I(!1), [c, u] = I(""), [f, h] = I({ left: 0, top: 0, width: 520 }), [y, v] = I(
    () => typeof localStorage > "u" ? [] : cs()
  ), b = ge(() => {
    const R = /* @__PURE__ */ new Map();
    for (const O of e) R.set(O.id, O);
    return R;
  }, [e]), p = ge(() => {
    const R = [];
    for (const O of y) {
      const L = b.get(O);
      L && R.push(L);
    }
    return R.slice(0, 5);
  }, [y, b]), N = ge(() => {
    const R = c.trim().toLowerCase();
    return R ? e.filter((O) => `${O.id} ${O.label} ${O.externalModelId || ""} ${O.providerId || ""}`.toLowerCase().includes(R)) : e;
  }, [e, c]), g = t && b.get(t) || null, S = ae(() => {
    const R = a.current;
    if (!R) return;
    const O = R.getBoundingClientRect(), L = Math.max(280, window.innerWidth - 16), A = Math.max(480, Math.round(O.width + 300)), B = Math.min(680, A, L);
    let G = O.right - B;
    G = Math.max(8, Math.min(G, window.innerWidth - B - 8));
    let H = O.bottom + 4;
    const le = 420;
    H + le > window.innerHeight - 8 && (H = Math.max(8, O.top - le - 4)), h({ left: G, top: H, width: B });
  }, []);
  W(() => {
    if (!o) return;
    S();
    function R(L) {
      L.key === "Escape" && l(!1);
    }
    function O(L) {
      var B;
      const A = document.getElementById("nexus-chat-model-menu");
      (B = a.current) != null && B.contains(L.target) || A != null && A.contains(L.target) || l(!1);
    }
    return window.addEventListener("keydown", R), window.addEventListener("mousedown", O), window.addEventListener("resize", S), () => {
      window.removeEventListener("keydown", R), window.removeEventListener("mousedown", O), window.removeEventListener("resize", S);
    };
  }, [o, S]);
  function x(R) {
    R && v(sm(R)), s(R), l(!1), u("");
  }
  const _ = n ? "Loading…" : e.length ? g ? Ts(g) : "Agent default" : "No LLM catalog", C = g ? Cr(wr(g)) : null, T = g ? ml(g) : [], q = g && !T.length ? Ms(g) : null, z = g ? Es(g.intelligenceIndex) : null, U = g ? fl(g) : null, w = g ? gl(g) : null, P = g ? pl(g.availableHostingTypes, { preferred: g.preferredHostingType }) : [];
  return /* @__PURE__ */ d("div", { className: "nexus-chat-model-picker", ref: a, children: [
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: "nexus-chat-model-picker-trigger",
        disabled: r || n || !e.length,
        "aria-haspopup": "listbox",
        "aria-expanded": o,
        title: U || void 0,
        "aria-label": U || void 0,
        onClick: () => {
          r || n || !e.length || l((R) => !R);
        },
        children: [
          C ? /* @__PURE__ */ i(yl, { provider: C }) : null,
          /* @__PURE__ */ i("span", { className: "nexus-chat-model-picker-trigger-label", children: _ }),
          T.length || q || z || P.length ? /* @__PURE__ */ d("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            P.length ? /* @__PURE__ */ i(vl, { badges: P }) : null,
            T.length || q ? /* @__PURE__ */ d("span", { className: "nexus-chat-model-price-col", title: w || "Catalog price", children: [
              T.map((R) => /* @__PURE__ */ d("span", { className: `nexus-chat-model-price ${R.tone}`, children: [
                /* @__PURE__ */ i("span", { className: "nexus-chat-model-price-label", children: R.label }),
                " ",
                R.text
              ] }, R.key)),
              !T.length && q ? /* @__PURE__ */ i(
                "span",
                {
                  className: `nexus-chat-model-price ${Ns(
                    (g ? As(g) : null) ?? (g == null ? void 0 : g.chatPriceCreditsPerMillion)
                  )}`,
                  children: q
                }
              ) : null
            ] }) : null,
            z ? /* @__PURE__ */ i("span", { className: `nexus-chat-model-intel ${al(g == null ? void 0 : g.intelligenceIndex)}`, title: "Intelligence score", children: z }) : null
          ] }) : null,
          /* @__PURE__ */ i("span", { className: "nexus-chat-model-picker-caret", "aria-hidden": "true", children: "▾" })
        ]
      }
    ),
    o ? /* @__PURE__ */ d(
      "div",
      {
        id: "nexus-chat-model-menu",
        className: "nexus-chat-model-picker-menu",
        role: "listbox",
        style: { left: f.left, top: f.top, width: f.width },
        children: [
          /* @__PURE__ */ i("div", { className: "nexus-chat-model-picker-toolbar", children: /* @__PURE__ */ i(
            "input",
            {
              autoFocus: !0,
              type: "search",
              placeholder: "Filter models…",
              value: c,
              onChange: (R) => u(R.target.value)
            }
          ) }),
          p.length && !c.trim() ? /* @__PURE__ */ d("div", { className: "nexus-chat-model-picker-recent", children: [
            /* @__PURE__ */ i("div", { className: "nexus-chat-model-picker-section-label", children: "Recent" }),
            p.map((R) => /* @__PURE__ */ i(
              hi,
              {
                model: R,
                active: R.id === t,
                onSelect: () => x(R.id)
              },
              `recent-${R.id}`
            ))
          ] }) : null,
          /* @__PURE__ */ d("div", { className: "nexus-chat-model-picker-list", children: [
            /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                role: "option",
                "aria-selected": !t,
                className: `nexus-chat-model-picker-row${t ? "" : " active"}`,
                onClick: () => x(null),
                children: /* @__PURE__ */ i("span", { className: "nexus-chat-model-picker-name", children: /* @__PURE__ */ i("strong", { children: "Agent default" }) })
              }
            ),
            N.map((R) => /* @__PURE__ */ i(hi, { model: R, active: R.id === t, onSelect: () => x(R.id) }, R.id)),
            N.length ? null : /* @__PURE__ */ i("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function yl({
  provider: e
}) {
  const [t, n] = I(!1), r = e.prefix ? `${e.label} (${e.prefix})` : e.label;
  if (e.iconUrl && !t)
    return /* @__PURE__ */ i(
      "img",
      {
        className: "nexus-chat-model-provider-icon",
        src: e.iconUrl,
        alt: "",
        title: r,
        width: 16,
        height: 16,
        loading: "lazy",
        referrerPolicy: "no-referrer",
        onError: () => n(!0)
      }
    );
  const s = (e.prefix || "?").slice(0, 1).toUpperCase();
  return /* @__PURE__ */ i(
    "span",
    {
      className: "nexus-chat-model-provider-badge",
      title: r,
      style: { background: e.color },
      "aria-hidden": "true",
      children: s
    }
  );
}
function vl({ badges: e }) {
  return e.length ? /* @__PURE__ */ i("span", { className: "nexus-chat-model-hosting", role: "group", "aria-label": "Available hosting types", children: e.map((t) => /* @__PURE__ */ d(
    "span",
    {
      className: `nexus-chat-model-hosting-pill hosting-${t.key.replace(/_cloud$|_processing$/, "")}${t.preferred ? " is-preferred" : ""}`,
      title: t.label,
      "aria-label": t.label,
      children: [
        t.icon ? /* @__PURE__ */ i("span", { className: "nexus-chat-model-hosting-icon", "aria-hidden": "true", children: t.icon }) : null,
        t.short
      ]
    },
    t.key
  )) }) : null;
}
function hi({
  model: e,
  active: t,
  onSelect: n
}) {
  const r = Cr(wr(e)), s = Ts(e), a = fl(e), o = ml(e), l = o.length ? null : Ms(e), c = Es(e.intelligenceIndex), u = gl(e), f = pl(e.availableHostingTypes, {
    preferred: e.preferredHostingType
  });
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      role: "option",
      "aria-selected": t,
      className: `nexus-chat-model-picker-row${t ? " active" : ""}`,
      title: a || void 0,
      "aria-label": a || void 0,
      onClick: n,
      children: [
        /* @__PURE__ */ d("span", { className: "nexus-chat-model-picker-name", children: [
          /* @__PURE__ */ i(yl, { provider: r }),
          /* @__PURE__ */ i("strong", { children: s })
        ] }),
        /* @__PURE__ */ i("span", { className: "nexus-chat-model-col nexus-chat-model-col-hosting", children: /* @__PURE__ */ i(vl, { badges: f }) }),
        /* @__PURE__ */ i("span", { className: "nexus-chat-model-col nexus-chat-model-col-intel", children: c ? /* @__PURE__ */ i(
          "span",
          {
            className: `nexus-chat-model-intel ${al(e.intelligenceIndex)}`,
            title: "Intelligence score",
            children: c
          }
        ) : /* @__PURE__ */ i("span", { className: "nexus-chat-model-col-empty", title: "No intelligence score", children: "—" }) }),
        /* @__PURE__ */ d("span", { className: "nexus-chat-model-col nexus-chat-model-col-price", title: u || "Catalog price", children: [
          o.map((h) => /* @__PURE__ */ d("span", { className: `nexus-chat-model-price ${h.tone}`, children: [
            /* @__PURE__ */ i("span", { className: "nexus-chat-model-price-label", children: h.label }),
            " ",
            h.text
          ] }, h.key)),
          !o.length && l ? /* @__PURE__ */ i(
            "span",
            {
              className: `nexus-chat-model-price ${Ns(As(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: l
            }
          ) : null
        ] })
      ]
    }
  );
}
const dm = 1e5, hm = 0.1;
function fm(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function mm(e) {
  const t = String(e || "").trim().toLowerCase().replace(/[^a-z_]/g, "");
  return t === "cache_read" || t === "token_in_cache_read" || t === "token_cache_read" || t === "cached_input" || t === "input_cache_read";
}
function mr(e) {
  const t = [e.costPricing, e.suggestedCostPricing], n = [];
  for (const r of t)
    if (Array.isArray(r))
      for (const s of r) s && typeof s == "object" && n.push(s);
    else r && typeof r == "object" && n.push(r);
  return n;
}
function bl(e) {
  return typeof e != "number" || !Number.isFinite(e) ? null : e / dm * 1e6;
}
function us(e, t) {
  const n = t === "input" ? "token_in" : "token_out";
  for (const s of mr(e)) {
    const a = t === "input" ? s.inputUsdPerMillion ?? s.input_per_m ?? s.inputPerMillion : s.outputUsdPerMillion ?? s.output_per_m ?? s.outputPerMillion;
    if (typeof a == "number" && Number.isFinite(a)) return a;
  }
  const r = t === "input" ? e.inputUsdPerMillion ?? e.input_per_m : e.outputUsdPerMillion ?? e.output_per_m;
  if (typeof r == "number" && Number.isFinite(r)) return r;
  for (const s of mr(e)) {
    if (fm(s.unit) !== n) continue;
    const a = bl(s.unitPriceMillicents);
    if (a != null) return a;
  }
  return null;
}
function pm(e) {
  const t = mr(e);
  for (const r of t) {
    if (!mm(r.unit)) continue;
    const s = bl(r.unitPriceMillicents);
    if (s != null) return s;
    const a = r.cachedUsdPerMillion ?? r.cached_per_m ?? r.cacheReadUsdPerMillion ?? r.cache_read_per_m;
    if (typeof a == "number" && Number.isFinite(a)) return a;
  }
  for (const r of t) {
    const s = r.cachedUsdPerMillion ?? r.cached_per_m ?? r.cacheReadUsdPerMillion ?? r.cache_read_per_m;
    if (typeof s == "number" && Number.isFinite(s)) return s;
  }
  const n = e.cachedUsdPerMillion ?? e.cached_per_m;
  return typeof n == "number" && Number.isFinite(n) ? n : null;
}
function gm(e) {
  const t = pm(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = us(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * hm, source: "derived" };
}
function ym(e) {
  for (const t of mr(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function vm(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const bm = [
  "public_cloud",
  "managed_cloud",
  "private_cloud",
  "edge_processing"
], fi = {
  public: "public_cloud",
  public_cloud: "public_cloud",
  "public-cloud": "public_cloud",
  managed: "managed_cloud",
  managed_cloud: "managed_cloud",
  "managed-cloud": "managed_cloud",
  private: "private_cloud",
  private_cloud: "private_cloud",
  "private-cloud": "private_cloud",
  edge: "edge_processing",
  edge_processing: "edge_processing",
  "edge-processing": "edge_processing"
};
function ds(e) {
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(bm), r = [];
  for (const s of t) {
    const a = String(s ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), o = fi[a] || fi[a.replace(/_cloud$/, "")];
    o && n.has(o) && !r.includes(o) && r.push(o);
  }
  return r;
}
function _m(e) {
  const t = ds(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : ds(e.preferredHostingType);
}
function _l(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((o) => String(o)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, s = ds(
    e.preferredHostingType || e.hostingType
  )[0], a = gm(e);
  return {
    id: t,
    modelRef: typeof e.modelRef == "string" ? e.modelRef : void 0,
    label: String(e.catalogDisplayName || e.displayName || e.name || e.label || t),
    externalModelId: e.externalModelId != null ? String(e.externalModelId) : void 0,
    providerId: e.providerId != null ? String(e.providerId) : null,
    // http(s) URLs only — a `data:`/base64 payload is dropped here so it can
    // never ride into a picker list (and the row falls back to the letter badge).
    iconUrl: Ss(
      typeof e.iconUrl == "string" ? e.iconUrl : typeof e.providerIconUrl == "string" ? e.providerIconUrl : typeof e.logoUrl == "string" ? e.logoUrl : null
    ),
    intelligenceIndex: vm(e),
    inputPerM: us(e, "input"),
    outputPerM: us(e, "output"),
    cachedPerM: a.cachedPerM,
    cachedPerMSource: a.source,
    costCurrency: ym(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: s,
    availableHostingTypes: _m(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((o) => String(o)) : void 0
  };
}
function xm(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of [...t, ...e]) {
    const s = _l(r);
    if (!s) continue;
    const a = n.get(s.id);
    if (!a) {
      n.set(s.id, s);
      continue;
    }
    n.set(s.id, {
      ...a,
      ...s,
      intelligenceIndex: s.intelligenceIndex ?? a.intelligenceIndex,
      inputPerM: s.inputPerM ?? a.inputPerM,
      outputPerM: s.outputPerM ?? a.outputPerM,
      // An explicit catalog cache row outranks a value derived from input.
      cachedPerM: s.cachedPerMSource === "catalog" ? s.cachedPerM : s.cachedPerM ?? a.cachedPerM,
      cachedPerMSource: s.cachedPerMSource === "catalog" ? "catalog" : s.cachedPerMSource ?? a.cachedPerMSource,
      costCurrency: s.costCurrency || a.costCurrency,
      availableHostingTypes: xl(
        a.availableHostingTypes,
        s.availableHostingTypes
      ),
      preferredHostingType: s.preferredHostingType || a.preferredHostingType,
      iconUrl: s.iconUrl || a.iconUrl,
      providerId: s.providerId || a.providerId,
      dataPolicyBadges: Il(a.dataPolicyBadges, s.dataPolicyBadges)
    });
  }
  return [...n.values()].filter(
    (r) => hu({
      capabilities: r.capabilities,
      category: r.category,
      externalModelId: r.externalModelId
    })
  );
}
function xl(e, t) {
  const n = [...e];
  for (const r of t) n.includes(r) || n.push(r);
  return n;
}
function Il(e, t) {
  const n = [];
  for (const r of [...e ?? [], ...t ?? []])
    r && !n.includes(r) && n.push(r);
  return n.length ? n : void 0;
}
const Im = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), mi = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function Cl(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), s = [t, n, r].filter(Boolean), a = [];
  for (const o of s)
    a.push(o), !o.startsWith("~") && !o.startsWith("openrouter/") && a.push(`openrouter/${o}`);
  return [...new Set(a)];
}
function Cm(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), s = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", a = /* @__PURE__ */ new Set();
  for (const o of [n, s, r, t]) {
    for (const c of Cl(o)) a.add(c);
    const l = String(o || "").trim();
    l && a.add(l);
  }
  return a;
}
function wm(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of [
      n.id,
      n.modelRef,
      n.externalModelId,
      String(n.modelRef || "").replace(/^static:/, ""),
      ...Cl(n.externalModelId)
    ]) {
      const s = String(r || "").trim();
      s && !t.has(s) && t.set(s, n);
      const a = s.toLowerCase();
      a && !t.has(a) && t.set(a, n);
    }
  return t;
}
function km(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function Nm(e, t) {
  const n = String(
    e.inferenceCatalogModelId || (t == null ? void 0 : t.id) || e.catalogModelId || ""
  ).trim();
  if (n) return n;
  const r = String(e.externalModelId || (t == null ? void 0 : t.externalModelId) || "").trim();
  if (r) return r.replace(/^~/u, "").replace(/^openrouter\//iu, "");
  const s = String(e.modelKey || "").trim();
  if (s) return s;
  const a = String(e.id || e._id || e.modelId || "").trim();
  return (a.startsWith("private::") || a.startsWith("reseller::")) && a.split("::").slice(2).join("::") || a;
}
function Sm(e) {
  if (Array.isArray(e.models) && e.models.length)
    return e.models;
  const t = e.bySource && typeof e.bySource == "object" ? e.bySource : {};
  return Object.keys(t).flatMap(
    (n) => (Array.isArray(t[n]) ? t[n] : []).map((r) => ({
      ...r && typeof r == "object" ? r : {},
      source: (r == null ? void 0 : r.source) || n
    }))
  );
}
function Tm(e, t) {
  var n;
  return {
    ...e,
    ...t,
    intelligenceIndex: t.intelligenceIndex ?? e.intelligenceIndex,
    inputPerM: t.inputPerM ?? e.inputPerM,
    outputPerM: t.outputPerM ?? e.outputPerM,
    // An explicit catalog cache row outranks a value derived from input.
    cachedPerM: t.cachedPerMSource === "catalog" ? t.cachedPerM : t.cachedPerM ?? e.cachedPerM,
    cachedPerMSource: t.cachedPerMSource === "catalog" ? "catalog" : t.cachedPerMSource ?? e.cachedPerMSource,
    costCurrency: t.costCurrency || e.costCurrency,
    iconUrl: t.iconUrl || e.iconUrl,
    providerId: t.providerId || e.providerId,
    subscriptionIds: [
      .../* @__PURE__ */ new Set([...e.subscriptionIds || [], ...t.subscriptionIds || []])
    ],
    capabilities: (n = t.capabilities) != null && n.length ? t.capabilities : e.capabilities,
    visionSupported: t.visionSupported ?? e.visionSupported,
    preferredHostingType: t.preferredHostingType || e.preferredHostingType,
    availableHostingTypes: xl(
      e.availableHostingTypes,
      t.availableHostingTypes
    ),
    dataPolicyBadges: Il(e.dataPolicyBadges, t.dataPolicyBadges)
  };
}
function Am(e) {
  var a;
  const t = Sm(e.entitlementsPayload || {}), n = xm(e.availableRows || [], e.catalogRows || []), r = wm(n), s = /* @__PURE__ */ new Map();
  for (const o of t) {
    const l = String(o.id || o._id || o.modelId || "").trim();
    if (!l) continue;
    const c = o.subscriptionId ? String(o.subscriptionId) : "", u = String(o.source || "").trim(), f = Array.isArray(o.routes) && o.routes.length > 0;
    if (!c && !f || u && !Im.has(u) && !l.startsWith("private::") && !l.startsWith("reseller::") && !f)
      continue;
    const h = km(r, Cm(o)), y = Nm(o, h);
    if (!y) continue;
    const v = (h != null && h.id && mi.test(String(h.id)) ? String(h.id) : null) || (o.inferenceCatalogModelId && mi.test(String(o.inferenceCatalogModelId)) ? String(o.inferenceCatalogModelId) : null), b = v || (h == null ? void 0 : h.id) || y, p = v || (h != null && h.id ? h.id : b.startsWith("static:") ? b : `static:${b}`), N = Array.isArray(o.routes) ? o.routes : [], g = (a = N.find((_) => Array.isArray(_.pricing) && _.pricing.length)) == null ? void 0 : a.pricing, S = N.map((_) => _.hostingType || _.preferredHostingType).find((_) => typeof _ == "string" && _), x = _l({
      ...o,
      id: b,
      modelRef: p,
      displayName: (h == null ? void 0 : h.label) || o.name || o.displayName || y,
      name: (h == null ? void 0 : h.label) || o.name || o.displayName || y,
      category: o.category || (h == null ? void 0 : h.category) || "chat",
      capabilities: o.capabilities || (h == null ? void 0 : h.capabilities),
      externalModelId: o.externalModelId || (h == null ? void 0 : h.externalModelId) || y,
      preferredHostingType: o.preferredHostingType || S || (h == null ? void 0 : h.preferredHostingType),
      availableHostingTypes: o.availableHostingTypes || (h == null ? void 0 : h.availableHostingTypes),
      hostingType: o.hostingType || S || (h == null ? void 0 : h.preferredHostingType),
      dataPolicyBadges: o.dataPolicyBadges || (h == null ? void 0 : h.dataPolicyBadges),
      intelligenceIndex: o.intelligenceIndex ?? (h == null ? void 0 : h.intelligenceIndex),
      iconUrl: h == null ? void 0 : h.iconUrl,
      providerId: o.providerId || (h == null ? void 0 : h.providerId),
      providerIconUrl: h == null ? void 0 : h.iconUrl,
      costPricing: o.costPricing || g,
      suggestedCostPricing: o.suggestedCostPricing,
      chatPriceCreditsPerMillion: o.chatPriceCreditsPerMillion ?? (h == null ? void 0 : h.chatPriceCreditsPerMillion),
      visionSupported: o.visionSupported === !0 || (h == null ? void 0 : h.visionSupported) === !0,
      subscriptionId: c || void 0
    });
    x && (x.modelRef = p, h ? s.set(b, Tm(x, { ...h, id: b, modelRef: p })) : s.set(b, { ...x, id: b, modelRef: p }));
  }
  return [...s.values()];
}
function rr(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  if (t.data && typeof t.data == "object") return t.data;
  if (t.responseObject && typeof t.responseObject == "object")
    return t.responseObject;
  if (t.response && typeof t.response == "object") {
    const n = t.response;
    return n.responseObject && typeof n.responseObject == "object" ? n.responseObject : n;
  }
  return t;
}
function pi(e) {
  return !(!e || typeof e != "object" || "ok" in e && e.ok === !1);
}
function gi(e) {
  return !e || typeof e != "object" ? !0 : e.ok !== !0;
}
function Mm(e) {
  if (e && typeof e == "object") {
    const t = e;
    if (typeof t.message == "string" && t.message.trim()) return t.message;
    if (typeof t.error == "string" && t.error.trim()) return t.error;
  }
  return "entitlements.list failed";
}
function yi(e) {
  return Array.isArray(e.models) ? e.models : Array.isArray(e.items) ? e.items : [];
}
function Em(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function Rm(e, t) {
  const n = typeof (t == null ? void 0 : t.employeeId) == "string" ? t.employeeId.trim() : "", [r, s] = await Promise.all([
    e.send("anx.inference.models.available", {}),
    e.send("anx.inference.models.list", { publishedOnly: !1 })
  ]);
  let a = await e.send(
    "anx.ai-agents.entitlements.list",
    n ? { employeeId: n } : {}
  );
  if (n) {
    const y = rr(a);
    (gi(a) || !Em(y)) && (a = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (gi(a))
    throw new Error(Mm(a));
  const o = pi(r) ? yi(rr(r)) : [], l = pi(s) ? yi(rr(s)) : [], c = rr(a), u = Am({
    availableRows: o,
    catalogRows: l,
    entitlementsPayload: c
  }), f = c.defaultModel ?? c.defaultModelId, h = typeof f == "string" && f.trim() ? f.trim() : null;
  return Object.assign(u, { defaultModelId: h });
}
function Pm(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((u) => u.id === n || u.modelRef === n), s = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, a = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, o = String(a).replace(/^static:/i, "");
  let l;
  s.test(o) ? l = o : String(a).startsWith("static:") ? l = String(a) : l = `static:${o}`;
  const c = { modelId: l };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const Lm = Object.freeze({
  USE_PROFILES: { html: !0 },
  FORBID_TAGS: Object.freeze([
    "script",
    "iframe",
    "object",
    "embed",
    "link",
    "meta",
    "base",
    "form",
    "input",
    "button",
    "textarea",
    "select"
  ]),
  FORBID_ATTR: Object.freeze([
    "onerror",
    "onload",
    "onclick",
    "onmouseover",
    "onfocus",
    "onblur",
    "onchange",
    "onsubmit",
    "onanimationstart",
    "onpointerenter"
  ]),
  ALLOW_DATA_ATTR: !1,
  ALLOW_UNKNOWN_PROTOCOLS: !1
}), Um = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function $m(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function hs(e, t) {
  const n = $m(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, Lm) || "");
}
function vi(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${Um}"></head><body>${t}</body></html>`;
}
function Bm(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return hs(typeof n == "string" ? n : "", t.purify);
}
function Dm(e = {}) {
  const t = Array.isArray(e.sheets) ? e.sheets : Array.isArray(e.SheetNames) ? e.SheetNames.map((s) => ({ name: s })) : [];
  let n = e.rows || e.data || e.values;
  !n && Array.isArray(e.sheets) && e.sheets[0] && Array.isArray(e.sheets[0].rows) && (n = e.sheets[0].rows);
  const r = typeof e.sheetName == "string" && e.sheetName || typeof e.name == "string" && e.name || t[0] && (typeof t[0] == "string" ? t[0] : t[0].name) || "Sheet";
  return {
    sheetName: String(r),
    rows: Array.isArray(n) ? n : [],
    sheets: t
  };
}
const Le = Object.freeze({
  TEXT: "text",
  MARKDOWN: "markdown",
  HTML: "html",
  PDF: "pdf",
  IMAGE: "image",
  OFFICE_WORD: "office-word",
  OFFICE_SHEET: "office-sheet",
  OFFICE_SLIDE: "office-slide",
  OTHER: "other"
}), Om = /^image\//, jm = /^application\/pdf$/, Fm = /^(text\/html|application\/xhtml\+xml)$/, qm = /^(text\/markdown|text\/x-markdown)$/, Wm = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, zm = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), Hm = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), Vm = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function Km(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return Om.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? Le.IMAGE : jm.test(n) || /\.pdf$/i.test(r) ? Le.PDF : Fm.test(n) || /\.html?$/i.test(r) ? Le.HTML : qm.test(n) || /\.md$/i.test(r) ? Le.MARKDOWN : zm.has(n) || /\.(docx|doc|odt)$/i.test(r) ? Le.OFFICE_WORD : Hm.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? Le.TEXT : Le.OFFICE_SHEET : Vm.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? Le.OFFICE_SLIDE : Wm.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? Le.TEXT : Le.OTHER;
}
const Zr = 2e5;
function Gm(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function Ym(e) {
  const n = await (await import("./jszip.min-DN0gYE6Q.js").then((l) => l.j)).default.loadAsync(e), r = Object.keys(n.files).filter((l) => /^ppt\/slides\/slide\d+\.xml$/i.test(l)).sort((l, c) => {
    var h, y;
    const u = Number(((h = l.match(/slide(\d+)/i)) == null ? void 0 : h[1]) || 0), f = Number(((y = c.match(/slide(\d+)/i)) == null ? void 0 : y[1]) || 0);
    return u - f;
  }), s = [], a = Object.keys(n.files).filter((l) => l.startsWith("ppt/media/"));
  for (const l of a.slice(0, 12)) {
    const c = await n.file(l).async("blob");
    (c.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|emf|wmf)$/i.test(l)) && (/\.(png|jpe?g|gif|webp)$/i.test(l) || c.type.startsWith("image/")) && s.push(URL.createObjectURL(c));
  }
  const o = [];
  for (let l = 0; l < r.length; l += 1) {
    const c = r[l], u = await n.file(c).async("string"), f = Gm(u);
    o.push({ index: l + 1, text: f, images: l === 0 ? s : [] });
  }
  return o;
}
async function Jm(e, t) {
  const n = Km(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
  if (!r && n !== Le.OTHER)
    return { kind: "other", downloadUrl: null, message: "No URL available for this file." };
  if (n === Le.IMAGE && r)
    return { kind: "image", objectUrl: r };
  if (n === Le.PDF && r)
    return { kind: "pdf", objectUrl: r };
  if (!r)
    return { kind: "other", downloadUrl: null, message: "No preview available." };
  const s = await fetch(r);
  if (!s.ok)
    throw new Error(`Failed to fetch file (${s.status})`);
  const a = await s.arrayBuffer();
  if (n === Le.TEXT)
    return { kind: "text", text: new TextDecoder().decode(a).slice(0, Zr) };
  if (n === Le.MARKDOWN) {
    const o = new TextDecoder().decode(a).slice(0, Zr);
    return { kind: "markdown", html: Bm(o, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === Le.HTML) {
    const o = new TextDecoder().decode(a).slice(0, Zr), l = hs(o, t.purify);
    return { kind: "html", srcdoc: vi(l) };
  }
  if (n === Le.OFFICE_WORD) {
    const o = await import("./index-aTRBWGVt.js").then((f) => f.i), c = await (o.default || o).convertToHtml({ arrayBuffer: a }), u = hs((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: vi(u) };
  }
  if (n === Le.OFFICE_SHEET) {
    const o = await import("./xlsx-sGWAEn_t.js"), l = o.read(a, { type: "array", cellDates: !0 }), c = l.SheetNames || [], u = c[0], f = u ? l.Sheets[u] : null, h = f ? o.utils.sheet_to_json(f, { header: 1, defval: "" }) : [], y = Dm({
      sheetName: u || "Sheet",
      rows: h,
      sheets: c.map((v) => ({ name: v }))
    });
    return {
      kind: "office-sheet",
      sheetName: y.sheetName,
      rows: y.rows,
      sheets: c
    };
  }
  if (n === Le.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await Ym(a), downloadUrl: r };
    } catch {
      return {
        kind: "other",
        downloadUrl: r,
        message: "PowerPoint preview unavailable. Download the file instead (macros are never executed)."
      };
    }
  return {
    kind: "other",
    downloadUrl: r,
    message: "Preview not available for this file type."
  };
}
function Xm(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function Qm({ preview: e, name: t }) {
  return e.kind === "image" ? /* @__PURE__ */ i("img", { className: "nexus-chat__viewer-img", src: e.objectUrl, alt: t }) : e.kind === "text" ? /* @__PURE__ */ i("pre", { className: "nexus-chat__viewer-pre", children: e.text }) : e.kind === "markdown" ? /* @__PURE__ */ i(
    "div",
    {
      className: "nexus-chat-markdown nexus-chat__viewer-md",
      dangerouslySetInnerHTML: { __html: e.html }
    }
  ) : e.kind === "html" || e.kind === "office-word" ? /* @__PURE__ */ i(
    "iframe",
    {
      className: "nexus-chat__viewer-iframe",
      title: t,
      sandbox: "",
      srcDoc: e.srcdoc
    }
  ) : e.kind === "office-sheet" ? /* @__PURE__ */ d("div", { className: "nexus-chat__viewer-sheet", children: [
    /* @__PURE__ */ i("div", { className: "nexus-chat__viewer-sheet-name", children: e.sheetName }),
    /* @__PURE__ */ i("table", { children: /* @__PURE__ */ i("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ i("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((s, a) => /* @__PURE__ */ i("td", { children: Xm(s) }, a)) }, r)) }) })
  ] }) : e.kind === "office-slide" ? /* @__PURE__ */ d("div", { className: "nexus-chat__viewer-slides", children: [
    e.slides.map((n) => /* @__PURE__ */ d("div", { className: "nexus-chat__viewer-slide", children: [
      /* @__PURE__ */ d("strong", { children: [
        "Slide ",
        n.index
      ] }),
      n.text ? /* @__PURE__ */ i("p", { children: n.text }) : null,
      n.images.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__media-strip", children: n.images.map((r, s) => /* @__PURE__ */ i("img", { src: r, alt: `Slide ${n.index} image ${s + 1}` }, s)) }) : null
    ] }, n.index)),
    e.downloadUrl ? /* @__PURE__ */ i("a", { className: "nexus-chat__btn", href: e.downloadUrl, download: t, children: "Download" }) : null
  ] }) : e.kind === "pdf" ? /* @__PURE__ */ i("iframe", { className: "nexus-chat__viewer-iframe", title: t, src: e.objectUrl }) : /* @__PURE__ */ d("div", { className: "nexus-chat__viewer-other", children: [
    /* @__PURE__ */ i("p", { children: e.message }),
    e.downloadUrl ? /* @__PURE__ */ i("a", { className: "nexus-chat__btn", href: e.downloadUrl, download: t, children: "Download" }) : null
  ] });
}
function Zm({ file: e }) {
  const [t, n] = I(null), [r, s] = I(null), [a, o] = I(!0);
  return W(() => {
    let l = !1;
    return o(!0), s(null), n(null), Jm(e, {
      purify: co,
      parseMarkdown: (c) => vs.parse(String(c || ""), { async: !1 })
    }).then((c) => {
      l || n(c);
    }).catch((c) => {
      l || s(c instanceof Error ? c.message : String(c));
    }).finally(() => {
      l || o(!1);
    }), () => {
      l = !0;
    };
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), a ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ i(Qm, { preview: t, name: e.name }) : null;
}
function bi({ tabs: e, activeTabId: t, onSelectTab: n, onCloseTab: r }) {
  if (!e.length) return null;
  const s = e.find((a) => a.tabId === t) || e[0];
  return /* @__PURE__ */ d("aside", { className: "nexus-chat__viewer", "aria-label": "File viewer", children: [
    /* @__PURE__ */ i("div", { className: "nexus-chat__viewer-tabs", children: e.map((a) => /* @__PURE__ */ d(
      "div",
      {
        className: `nexus-chat__viewer-tab${a.tabId === s.tabId ? " nexus-chat__viewer-tab--active" : ""}`,
        children: [
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__viewer-tab-btn", onClick: () => n(a.tabId), children: a.name }),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__viewer-tab-close",
              "aria-label": `Close ${a.name}`,
              onClick: () => r(a.tabId),
              children: "×"
            }
          )
        ]
      },
      a.tabId
    )) }),
    /* @__PURE__ */ i("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ i(Zm, { file: s }, s.tabId) })
  ] });
}
function es(e, t) {
  if (!e) return t;
  const n = e.error;
  return typeof e.message == "string" && e.message || (n == null ? void 0 : n.message) || t;
}
function ep({
  open: e,
  client: t,
  conversationId: n,
  workspace: r,
  loading: s,
  busy: a,
  error: o,
  onClose: l,
  onChanged: c,
  onError: u,
  onOpenItem: f,
  onUpload: h
}) {
  if (!e) return null;
  const y = async () => {
    if (!(t != null && t.send)) return;
    if (r) {
      c();
      return;
    }
    const p = await t.send("anx.workspace.create", {
      name: "Chat workspace",
      conversationId: n || void 0
    });
    if ((p == null ? void 0 : p.ok) === !1) {
      u(es(p, "Failed to create workspace"));
      return;
    }
    c();
  }, v = async (p) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const N = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: p.id
    });
    if ((N == null ? void 0 : N.ok) === !1) {
      u(es(N, "Failed to remove item"));
      return;
    }
    c();
  }, b = async () => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const p = await t.send("anx.workspace.unlink", {
      workspaceId: r.id,
      conversationId: n || void 0
    });
    if ((p == null ? void 0 : p.ok) === !1) {
      u(es(p, "Failed to unlink workspace"));
      return;
    }
    c();
  };
  return /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-backdrop", onClick: l, role: "presentation", children: /* @__PURE__ */ d(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__workspace-popup",
      role: "dialog",
      "aria-label": "Workspace",
      onClick: (p) => p.stopPropagation(),
      children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ i("strong", { children: "Workspace" }),
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: l, children: "×" })
        ] }),
        s ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: "Loading…" }) : null,
        o ? /* @__PURE__ */ i("p", { className: "nexus-chat__error", children: o }) : null,
        !s && !r ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: "No workspace linked to this conversation." }) : null,
        r ? /* @__PURE__ */ d("div", { children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__workspace-popup-head", children: [
            /* @__PURE__ */ d("div", { children: [
              /* @__PURE__ */ i("div", { children: r.name || "Chat workspace" }),
              /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
                (r.items || []).length,
                " item",
                (r.items || []).length === 1 ? "" : "s"
              ] })
            ] }),
            /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: a, onClick: () => void b(), children: "Unlink" })
          ] }),
          /* @__PURE__ */ i("ul", { className: "nexus-chat__workspace-list", children: (r.items || []).map((p) => /* @__PURE__ */ d("li", { children: [
            /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => f(p), children: p.label || p.fileId || p.id }),
            /* @__PURE__ */ i("span", { className: "nexus-chat__muted", children: p.mimeType || "—" }),
            /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: a,
                onClick: () => void v(p),
                children: "Remove"
              }
            )
          ] }, p.id)) })
        ] }) : null,
        /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: a, onClick: h, children: "Upload" }),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: a,
              onClick: () => void y(),
              children: r ? "Refresh" : "Create workspace"
            }
          )
        ] })
      ]
    }
  ) });
}
function _i({
  card: e,
  chat: t,
  onResolved: n
}) {
  const [r, s] = I(null), [a, o] = I(!1), l = async (c) => {
    o(!0), s(null);
    try {
      const u = await c();
      if (!u.ok) {
        s(u.message || "Failed to resume");
        return;
      }
      n();
    } catch (u) {
      s(u instanceof Error ? u.message : String(u));
    } finally {
      o(!1);
    }
  };
  return e.kind === "approval" ? /* @__PURE__ */ i(
    tp,
    {
      card: e,
      busy: a,
      error: r,
      onApprove: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ i(
    rp,
    {
      card: e,
      busy: a,
      error: r,
      onAllow: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ i(
    np,
    {
      card: e,
      busy: a,
      error: r,
      onApprove: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ i(
    sp,
    {
      card: e,
      busy: a,
      error: r,
      onApprove: () => (
        // Run the registered handler and resume with its REAL result. The old
        // synthetic `{ granted: true }` stub never executed the tool.
        void l(() => t.approveClientTool({ callId: e.callId }))
      ),
      onDeny: () => void l(() => t.approveClientTool({ callId: e.callId, approved: !1 }))
    }
  );
}
function tp({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onContinueAgent: s,
  onDeny: a
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Plan-mode write approval", children: [
    /* @__PURE__ */ i("strong", { children: "Approval needed" }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
      /* @__PURE__ */ i("code", { children: e.command }),
      e.mutationClass ? ` · ${e.mutationClass}` : "",
      e.mode ? ` · ${Cn(e.mode)} mode` : ""
    ] }),
    /* @__PURE__ */ i("pre", { className: "nexus-chat__viewer-pre nexus-chat__grant-args", children: JSON.stringify(e.preview ?? e.arguments, null, 2) }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: "Approve" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: s, children: "Continue in Agent mode" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: "Decline" })
    ] }),
    n ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function np({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDecline: s
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Mode switch request", children: [
    /* @__PURE__ */ i("strong", { children: "Switch mode?" }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
      Cn(e.from),
      " → ",
      Cn(e.to)
    ] }),
    e.reason ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: e.reason }) : null,
    e.planRef ? /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
      "Plan: ",
      e.planRef
    ] }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ d("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: [
        "Switch to ",
        Cn(e.to)
      ] }),
      /* @__PURE__ */ d("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: s, children: [
        "Stay in ",
        Cn(e.from)
      ] })
    ] }),
    n ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function rp({
  card: e,
  busy: t,
  error: n,
  onAllow: r,
  onDeny: s
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Organisation consent", children: [
    /* @__PURE__ */ i("strong", { children: "Use this organisation in this chat?" }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
      e.agentName ? `${e.agentName} would use ` : "",
      e.orgName || "this linked organisation",
      " here."
    ] }),
    e.reason ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: e.reason }) : null,
    /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: "Only this chat is affected. Access still follows your org permissions." }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: "Use in this chat" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: s, children: "Not now" })
    ] }),
    n ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function sp({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDeny: s
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Client tool approval", children: [
    /* @__PURE__ */ i("strong", { children: "Client tool needs approval" }),
    /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: e.name }),
    /* @__PURE__ */ i("pre", { className: "nexus-chat__viewer-pre nexus-chat__grant-args", children: JSON.stringify(e.arguments, null, 2) }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: "Run" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: s, children: "Deny" })
    ] }),
    n ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
const ap = [
  { id: "user", label: "Just me" },
  { id: "org", label: "My organization" },
  { id: "agent", label: "This agent" }
];
function xi(e) {
  return {
    title: e.title || "Active plan",
    status: e.status,
    todos: e.todos
  };
}
function Ii({
  question: e,
  chat: t,
  conversationId: n,
  onAnswered: r
}) {
  const [s, a] = I([]), [o, l] = I(""), [c, u] = I(!1), [f, h] = I(null), [y, v] = I(e.rememberDecision === !0), [b, p] = I("user"), [N, g] = I(""), S = (C) => {
    a((T) => e.multiSelect ? T.includes(C) ? T.filter((q) => q !== C) : [...T, C] : T.includes(C) ? [] : [C]);
  }, x = s.length > 0 || o.trim().length > 0, _ = async () => {
    if (x) {
      u(!0), h(null);
      try {
        const C = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: s,
          customText: o.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: y, scope: b, why: N.trim() || null } } : {}
        });
        if (C && typeof C == "object" && "ok" in C && C.ok === !1) {
          h(C.message || "Failed to send answer");
          return;
        }
        r == null || r();
      } catch (C) {
        h(C instanceof Error ? C.message : String(C));
      } finally {
        u(!1);
      }
    }
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card nexus-ask-choice", role: "region", "aria-label": "Agent question", children: [
    /* @__PURE__ */ i("strong", { children: e.question }),
    e.summary ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: e.summary }) : null,
    /* @__PURE__ */ i("div", { className: "nexus-ask-choice__options", children: e.options.map((C) => /* @__PURE__ */ d("label", { className: "nexus-ask-choice__option", children: [
      /* @__PURE__ */ i(
        "input",
        {
          type: e.multiSelect ? "checkbox" : "radio",
          name: `ask-${e.questionId}`,
          checked: s.includes(C.id),
          disabled: c,
          onChange: () => S(C.id)
        }
      ),
      " ",
      C.label,
      C.recommended ? /* @__PURE__ */ i("span", { className: "nexus-chat__muted", children: " (recommended)" }) : null,
      C.description ? /* @__PURE__ */ d("span", { className: "nexus-chat__muted", children: [
        " — ",
        C.description
      ] }) : null
    ] }, C.id)) }),
    /* @__PURE__ */ i(
      "input",
      {
        className: "nexus-ask-choice__custom",
        type: "text",
        placeholder: "Or type your own answer…",
        "aria-label": "Type your own answer",
        value: o,
        disabled: c,
        onChange: (C) => l(C.target.value)
      }
    ),
    e.rememberDecision ? /* @__PURE__ */ d("div", { className: "nexus-ask-choice__persist", role: "group", "aria-label": "Remember this decision", children: [
      /* @__PURE__ */ d("label", { className: "nexus-ask-choice__persist-toggle", children: [
        /* @__PURE__ */ i(
          "input",
          {
            type: "checkbox",
            checked: y,
            disabled: c,
            onChange: (C) => v(C.target.checked)
          }
        ),
        " ",
        "Remember this decision"
      ] }),
      y ? /* @__PURE__ */ d("div", { className: "nexus-ask-choice__persist-details", children: [
        /* @__PURE__ */ d("label", { className: "nexus-ask-choice__persist-scope", children: [
          "Store it for:",
          " ",
          /* @__PURE__ */ i(
            "select",
            {
              value: b,
              disabled: c,
              onChange: (C) => p(C.target.value),
              children: ap.map((C) => /* @__PURE__ */ i("option", { value: C.id, children: C.label }, C.id))
            }
          )
        ] }),
        /* @__PURE__ */ i(
          "input",
          {
            className: "nexus-ask-choice__persist-why",
            type: "text",
            placeholder: "Why? (optional context for the decision)",
            "aria-label": "Why remember this decision",
            value: N,
            disabled: c,
            onChange: (C) => g(C.target.value)
          }
        )
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ i("div", { className: "nexus-chat__grant-actions", children: /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__btn--primary",
        disabled: c || !x,
        onClick: () => void _(),
        children: "Send"
      }
    ) }),
    f ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: f }) : null
  ] });
}
function Ci({
  plan: e
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__plan-card", role: "region", "aria-label": "Active plan", children: [
    /* @__PURE__ */ d("div", { className: "nexus-chat__plan-head", children: [
      /* @__PURE__ */ i("strong", { children: e.title }),
      /* @__PURE__ */ d("span", { className: "nexus-chat__muted", children: [
        e.status || "active",
        " · ",
        fu(e.todos).label
      ] })
    ] }),
    e.description ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: e.description }) : null,
    /* @__PURE__ */ i("ul", { className: "nexus-chat__plan-todos", children: e.todos.map((t) => /* @__PURE__ */ d("li", { className: `nexus-chat__plan-todo nexus-chat__plan-todo--${t.status}`, children: [
      t.status === "done" ? "✓" : t.status === "cancelled" ? "✕" : t.status === "in_progress" ? "▸" : "○",
      " ",
      t.text
    ] }, t.index)) })
  ] });
}
function wi({
  request: e,
  chat: t,
  onResolved: n
}) {
  const [r, s] = I(null), [a, o] = I(!1), l = async (c) => {
    o(!0), s(null);
    try {
      if (c) {
        const f = await t.approveClientTool({
          callId: e.callId,
          conversationId: e.conversationId || void 0
        });
        if (f.ok) {
          n();
          return;
        }
        if (f.code !== "NO_CLIENT_TOOL_HANDLER" && f.code !== "NO_PAUSED_CLIENT_TOOL") {
          s(f.message || "Failed to run client tool");
          return;
        }
      }
      const u = await t.resumeClientTool({
        callId: e.callId,
        conversationId: e.conversationId || void 0,
        result: c ? { ok: !0, granted: !0, name: e.name, arguments: e.arguments } : { ok: !1, granted: !1, error: "User denied client tool" }
      });
      if (!u.ok) {
        s(u.message || "Failed to resume client tool");
        return;
      }
      n();
    } catch (u) {
      s(u instanceof Error ? u.message : String(u));
    } finally {
      o(!1);
    }
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Client tool grant", children: [
    /* @__PURE__ */ i("strong", { children: "Client tool request" }),
    /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: e.name }),
    /* @__PURE__ */ i("pre", { className: "nexus-chat__viewer-pre nexus-chat__grant-args", children: JSON.stringify(e.arguments, null, 2) }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: a,
          onClick: () => void l(!0),
          children: "Grant"
        }
      ),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: a, onClick: () => void l(!1), children: "Deny" })
    ] }),
    r ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: r }) : null
  ] });
}
function ki(e) {
  var s, a;
  if (!e || typeof e != "object") return !1;
  const t = e;
  if ([t.code, t.kind, (s = t.error) == null ? void 0 : s.code, ...(t.errorObjects || []).map((o) => o == null ? void 0 : o.code)].some((o) => o === "APP_ACCESS_FORBIDDEN" || o === "APP_COMMAND_FORBIDDEN")) return !0;
  const r = [t.message, (a = t.error) == null ? void 0 : a.message, ...(t.errorObjects || []).map((o) => o == null ? void 0 : o.message)].filter(Boolean).join(" ");
  return /APP_ACCESS_FORBIDDEN|not available to app identities|OAuth2 app grant/i.test(r);
}
function Ni(e) {
  const { grantId: t, decision: n, selectedScope: r = null, transport: s = "command" } = e, a = n !== "deny_once" && r ? { scope: r } : {};
  return s === "client-tool-result" ? {
    command: "anx.communicate.client-tool.result",
    payload: { result: { approved: n === "allow_once" || n === "allow_always", decision: n, grantId: t, ...a } }
  } : {
    command: "anx.security.data-access.respond",
    payload: { grantId: t, decision: n, ...a }
  };
}
function Si({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  dataAccessTransport: s = "command",
  onResponded: a,
  onSca: o
}) {
  var p;
  const [l, c] = I(null), [u, f] = I(!1), [h, y] = I(
    (p = e.scopeChoices) != null && p[0] ? `${e.scopeChoices[0].kind}:${e.scopeChoices[0].id}` : ""
  ), v = async (N, g) => {
    var C;
    const x = Ni({
      grantId: e.grantId,
      decision: N,
      selectedScope: g,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const T = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: x
      });
      if (T.ok) {
        a();
        return;
      }
      c(T.message || "Failed to record decision");
      return;
    }
    const _ = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: x
    }));
    if (_ && _.ok === !1) {
      c(((C = _.error) == null ? void 0 : C.message) || _.message || "Failed to record decision");
      return;
    }
    a();
  }, b = async (N) => {
    var x;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    f(!0), c(null);
    const g = (e.scopeChoices || []).find((_) => `${_.kind}:${_.id}` === h), S = g && !g.isLeaf ? { kind: g.kind, id: g.id } : null;
    try {
      if (s === "client-tool-result") {
        await v(N, S);
        return;
      }
      if (!(t != null && t.send)) {
        a();
        return;
      }
      const _ = Ni({
        grantId: e.grantId,
        decision: N,
        selectedScope: S,
        transport: "command"
      }), C = await t.send(_.command, _.payload);
      if ((C == null ? void 0 : C.kind) === "sca_required" || (C == null ? void 0 : C.responseCode) === 202) {
        o == null || o({
          authRequestId: C.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((C == null ? void 0 : C.ok) === !1) {
        if (ki(C)) {
          await v(N, S);
          return;
        }
        c(((x = C.error) == null ? void 0 : x.message) || C.message || "Failed to record decision");
        return;
      }
      a();
    } catch (_) {
      if (ki(_))
        try {
          await v(
            N,
            g && !g.isLeaf ? { kind: g.kind, id: g.id } : null
          );
          return;
        } catch (C) {
          c(C instanceof Error ? C.message : String(C));
          return;
        }
      c(_ instanceof Error ? _.message : String(_));
    } finally {
      f(!1);
    }
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Data access approval", children: [
    /* @__PURE__ */ i("strong", { children: "Data access required" }),
    /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: e.message }),
    (e.scopeChoices || []).length ? /* @__PURE__ */ i("div", { className: "nexus-chat__grant-scopes", children: (e.scopeChoices || []).map((N) => {
      const g = `${N.kind}:${N.id}`;
      return /* @__PURE__ */ d("label", { children: [
        /* @__PURE__ */ i(
          "input",
          {
            type: "radio",
            name: "data-access-scope",
            checked: h === g,
            onChange: () => y(g)
          }
        ),
        " ",
        N.label
      ] }, g);
    }) }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: u, onClick: () => void b("allow_once"), children: "Once" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: u, onClick: () => void b("allow_always"), children: "Always" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: u, onClick: () => void b("deny_once"), children: "Deny once" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: u, onClick: () => void b("deny_always"), children: "Never" })
    ] }),
    l ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: l }) : null
  ] });
}
function ip(e) {
  return [...e.commandNames || [], ...e.command ? [e.command] : []].filter((t, n, r) => t.trim() && r.indexOf(t) === n).slice(0, 6);
}
function Ti(e) {
  return !!(e.requiredOnboardingType && !e.onboardingSatisfied);
}
async function Ai(e, t, n) {
  var a, o, l, c, u, f, h;
  if (!(e != null && e.send)) return { kind: "ok" };
  const r = await e.send("anx.ai-agents.elevations.respond", {
    elevationId: t,
    decision: n
  });
  if ((r == null ? void 0 : r.kind) === "sca_required" || (r == null ? void 0 : r.responseCode) === 202)
    return { kind: "sca", authRequestId: r.authRequestId ?? null };
  if (!((r == null ? void 0 : r.ok) === !0 || (r == null ? void 0 : r.kind) === "ok" || (r == null ? void 0 : r.responseCode) === 200 || ((a = r == null ? void 0 : r.response) == null ? void 0 : a.responseCode) === 200)) {
    const y = ((o = r == null ? void 0 : r.error) == null ? void 0 : o.message) || ((c = (l = r == null ? void 0 : r.errorObjects) == null ? void 0 : l[0]) == null ? void 0 : c.message) || ((h = (f = (u = r == null ? void 0 : r.response) == null ? void 0 : u.errorObjects) == null ? void 0 : f[0]) == null ? void 0 : h.message) || (r == null ? void 0 : r.message) || "Failed to record decision";
    return n !== "deny" && /in status 'active'/.test(y) ? { kind: "ok" } : { kind: "error", message: y };
  }
  return { kind: "ok" };
}
async function Mi(e, t) {
  const n = String(t.callId || "").trim();
  return !(e != null && e.resumeClientTool) || !n ? { ok: !0 } : e.resumeClientTool({
    callId: n,
    conversationId: t.conversationId || void 0,
    result: { approved: t.decision !== "deny", decision: t.decision }
  });
}
function wl({
  prompts: e,
  client: t,
  chat: n,
  conversationId: r,
  onChange: s,
  onSca: a
}) {
  const [o, l] = I(null), [c, u] = I(null), [f, h] = I(!1);
  if (!e.length) return null;
  const y = e.filter((g) => g.elevationId && !Ti(g)), v = async (g, S) => {
    const x = String(g.elevationId || "").trim();
    if (!x) {
      l("Missing elevationId");
      return;
    }
    u(x), l(null);
    try {
      const _ = await Ai(t, x, S);
      if (_.kind === "sca") {
        a == null || a({
          authRequestId: _.authRequestId,
          command: "anx.ai-agents.elevations.respond"
        });
        return;
      }
      if (_.kind === "error") {
        l(_.message);
        return;
      }
      s(e.filter((C) => C.elevationId !== x)), await Mi(n, {
        callId: g.callId,
        conversationId: g.conversationId ?? r,
        decision: S
      });
    } catch (_) {
      l(_ instanceof Error ? _.message : String(_));
    } finally {
      u(null);
    }
  }, b = async (g) => {
    if (!y.length) return;
    h(!0), l(null);
    const S = [...e], x = [], _ = /* @__PURE__ */ new Set();
    let C;
    try {
      for (const T of y) {
        const q = String(T.elevationId || "").trim();
        if (!q) continue;
        const z = await Ai(t, q, g);
        if (z.kind === "sca") {
          a == null || a({
            authRequestId: z.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (z.kind === "error") {
          x.push(`${T.pack || q}: ${z.message}`);
          continue;
        }
        const U = S.findIndex((P) => P.elevationId === q);
        U >= 0 && S.splice(U, 1);
        const w = String(T.callId || "").trim();
        w && (_.add(w), C = C ?? T.conversationId);
      }
      s(S), x.length && l(x[0]);
      for (const T of _)
        await Mi(n, {
          callId: T,
          conversationId: C ?? r,
          decision: g
        });
    } catch (T) {
      l(T instanceof Error ? T.message : String(T));
    } finally {
      h(!1);
    }
  }, p = f || c != null, N = e.length > 1;
  return /* @__PURE__ */ d("div", { className: "nexus-chat__elevation-dock", role: "region", "aria-label": "Permission elevation", children: [
    /* @__PURE__ */ i("div", { className: "nexus-chat__elevation-head", children: /* @__PURE__ */ i("strong", { children: N ? `Permissions needed (${e.length})` : "Permission needed" }) }),
    N && y.length > 1 ? /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
      /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          disabled: p,
          onClick: () => void b("deny"),
          children: "Deny all"
        }
      ),
      /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: p,
          onClick: () => void b("allow_session"),
          children: "Allow all for conversation"
        }
      )
    ] }) : null,
    /* @__PURE__ */ i("ul", { className: "nexus-chat__elevation-items", children: e.map((g) => {
      const S = String(g.elevationId || ""), x = Ti(g), _ = ip(g), C = c === S || f;
      return /* @__PURE__ */ d("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__elevation-item-head", children: [
          g.pack ? /* @__PURE__ */ i("span", { className: "nexus-chat__elevation-pack", children: g.pack }) : null,
          /* @__PURE__ */ i("p", { className: "nexus-chat__elevation-reason", children: g.reason || g.message || "This action needs your approval before the agent can continue." })
        ] }),
        _.length ? /* @__PURE__ */ i("ul", { className: "nexus-chat__elevation-commands", children: _.map((T) => /* @__PURE__ */ i("li", { children: /* @__PURE__ */ i("code", { children: T }) }, T)) }) : null,
        x ? /* @__PURE__ */ d("div", { className: "nexus-chat__error", children: [
          "Complete ",
          g.requiredOnboardingType,
          " onboarding before granting this permission."
        ] }) : /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: C,
              onClick: () => void v(g, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: C,
              onClick: () => void v(g, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: C,
              onClick: () => void v(g, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: C,
              onClick: () => void v(g, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        x ? null : /* @__PURE__ */ d("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ i("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, S || _[0] || g.pack || "elevation");
    }) }),
    o ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: op(o) }) : null
  ] });
}
function Mg({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  onResponded: s,
  onSca: a
}) {
  return /* @__PURE__ */ i(
    wl,
    {
      prompts: [e],
      client: t,
      chat: n,
      conversationId: r,
      onChange: (o) => {
        o.length || s();
      },
      onSca: a
    }
  );
}
function op(e) {
  return e === "COMMAND_NOT_ALLOWED" || e.includes("COMMAND_NOT_ALLOWED") ? "This app cannot record that decision yet." : /OAuth2 app grant|APP_COMMAND_FORBIDDEN/i.test(e) ? "Sign in again so this app can approve agent permissions." : e;
}
function Ei({
  info: e
}) {
  return e ? /* @__PURE__ */ d("div", { className: "nexus-chat__sca-banner", role: "status", children: [
    /* @__PURE__ */ i("strong", { children: "Approve in the ANX app" }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
      "Strong customer authentication is required for ",
      /* @__PURE__ */ i("code", { children: e.command }),
      e.authRequestId ? ` (${e.authRequestId})` : "",
      ". This is not a success — complete SCA, then retry."
    ] })
  ] }) : null;
}
function lp(e) {
  var r;
  const t = String(e.elevationId || "").trim();
  if (!t) return null;
  const n = (e.commandNames || []).filter(
    (s) => typeof s == "string" && s.trim().length > 0
  );
  return {
    elevationId: t,
    pack: ((r = e.packs) == null ? void 0 : r[0]) || null,
    command: n[0] || null,
    commandNames: n,
    reason: e.reason || "This action needs your approval before the agent can continue.",
    resourceRef: e.resourceRef && typeof e.resourceRef == "object" ? e.resourceRef : null,
    requiredOnboardingType: e.requiredOnboardingType || null,
    onboardingSatisfied: e.onboardingSatisfied
  };
}
function kl(e) {
  if (!Array.isArray(e) || !e.length) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (String(r.status || "").toLowerCase() !== "pending") continue;
    const s = lp(r);
    !(s != null && s.elevationId) || n.has(s.elevationId) || (n.add(s.elevationId), t.push(s));
  }
  return t;
}
function Eg(e) {
  return kl(e)[0] || null;
}
function Ri(e, t = {}) {
  const n = Array.isArray(e) ? e : [], r = t.conversationId || null, s = t.callId || null;
  return n.map((a) => ({
    ...a,
    conversationId: a.conversationId ?? r,
    callId: a.callId ?? s
  }));
}
function cp(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  if (t.ok === !1) return [];
  const n = t.responseObject ?? t.data;
  return Array.isArray(n) ? n : [];
}
function Pi(e, t) {
  if (!t) return [...e];
  const n = String(t.elevationId || "").trim();
  if (!n) return [...e];
  const r = { ...t, elevationId: n }, s = e.findIndex((o) => o.elevationId === n);
  if (s < 0) return [...e, r];
  const a = [...e];
  return a[s] = { ...a[s], ...r }, a;
}
function Rg(e, t) {
  const n = String(t || "").trim();
  return n ? e.filter((r) => r.elevationId !== n) : [...e];
}
function Li(e) {
  const t = typeof e.url == "string" ? e.url : null;
  if (!t || t.startsWith("blob:")) return null;
  const n = e.validationStatus === "verified" || e.validationStatus === "rejected" || e.validationStatus === "pending_admin" ? e.validationStatus : "pending_admin", r = (e.kind || "vrm").toLowerCase();
  return r === "vrma" || r === "manifest" ? {
    gestureManifestUrl: t,
    gestureManifestAssetId: e.id,
    gestureManifestValidationStatus: n
  } : {
    vrmUrl: t,
    vrmAssetId: e.id,
    vrmValidationStatus: n
  };
}
const Ui = gs("nexus-chat-react");
function $i(e) {
  if (!e || typeof e != "object") return [];
  const t = e, n = t.responseObject ?? t.data ?? t;
  if (Array.isArray(n)) return n;
  if (n && typeof n == "object") {
    const r = n.items || n.assets;
    if (Array.isArray(r)) return r;
  }
  return [];
}
function up(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = typeof t.id == "string" ? t.id : typeof t._id == "string" ? t._id : null;
  return n ? {
    id: n,
    ownerId: typeof t.ownerId == "string" ? t.ownerId : null,
    license: typeof t.license == "string" ? t.license : null,
    visibility: typeof t.visibility == "string" ? t.visibility : void 0,
    validationStatus: typeof t.validationStatus == "string" ? t.validationStatus : void 0,
    url: typeof t.url == "string" ? t.url : typeof t.serveUrl == "string" ? t.serveUrl : null,
    kind: typeof t.kind == "string" ? t.kind : void 0,
    details: t.details && typeof t.details == "object" ? t.details : {}
  } : null;
}
function dp({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: s }) {
  var L;
  const [a, o] = I([]), [l, c] = I("me"), [u, f] = I({ v: 1 }), [h, y] = I([]), [v, b] = I(null), [p, N] = I(null), [g, S] = I(null), [x, _] = I(!1), [C, T] = I(null), q = ge(
    () => [{ kind: "me", id: "me", label: "Me" }, ...a],
    [a]
  ), z = ae(async () => {
    if (n != null && n.send)
      try {
        const A = await n.send("anx.ai-agents.virtual-employees.list", {}), B = $i(A);
        o(
          B.map((G) => {
            if (!G || typeof G != "object") return null;
            const H = G, le = String(H.id || H._id || H.virtualEmployeeId || "");
            if (!le) return null;
            const Y = String(H.displayName || H.name || le);
            return { kind: "agent", id: le, label: Y };
          }).filter((G) => !!G)
        );
      } catch {
        o([]);
      }
  }, [n]), U = ae(async () => {
    if (n != null && n.send) {
      b(null);
      try {
        const A = await n.send("anx.inference.avatar-assets.list", {}), B = $i(A).map(up).filter((H) => !!H), G = s || null;
        y(
          B.filter(
            (H) => H.visibility === "public" && H.validationStatus === "verified" ? !0 : G != null && H.ownerId === G
          )
        );
      } catch (A) {
        b(
          A instanceof Error ? A.message : "Avatar catalog unavailable (commands may not be deployed yet)."
        ), y([]);
      }
    }
  }, [n, s]);
  if (W(() => {
    e && (z(), U());
  }, [e, z, U]), W(() => {
    const A = Ui.get(l) || { v: 1 };
    f(lr(A, { v: 1 })), N(null), S(null);
  }, [l]), !e) return null;
  const w = (A) => {
    f((B) => lr(B, { ...A, v: 1 }));
  }, P = async () => {
    if (u.vrmUrl && String(u.vrmUrl).startsWith("blob:")) {
      N("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    if (u.gestureManifestUrl && String(u.gestureManifestUrl).startsWith("blob:")) {
      N("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    _(!0), N(null), S(null);
    const A = { ...u, v: 1 };
    Ui.set(l, A);
    const B = oo(A);
    try {
      if (!(n != null && n.send)) {
        S("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const G = await n.send("anx.users.profile.update", {
          profile: B,
          ...B
        });
        if ((G == null ? void 0 : G.ok) === !1) {
          N(G.message || "Profile update failed");
          return;
        }
      } else {
        const G = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: B.presence,
          vrmUrl: B.vrmUrl,
          avatar3dUrl: B.avatar3dUrl,
          publicProfile: B
        });
        if ((G == null ? void 0 : G.ok) === !1) {
          N(G.message || "Agent update failed");
          return;
        }
      }
      S("Saved");
    } catch (G) {
      N(G instanceof Error ? G.message : String(G));
    } finally {
      _(!1);
    }
  }, R = async (A) => {
    if (!(!A || !(n != null && n.send))) {
      T(null), _(!0);
      try {
        const B = await A.arrayBuffer(), G = new Uint8Array(B);
        let H = "";
        for (let ve = 0; ve < G.length; ve += 1) H += String.fromCharCode(G[ve]);
        const le = btoa(H), Y = A.name.toLowerCase(), se = Y.endsWith(".vrma") ? "vrma" : Y.endsWith(".vrm") ? "vrm" : void 0, ie = await n.send("anx.inference.avatar-assets.upload", {
          filename: A.name,
          mimeType: A.type || "application/octet-stream",
          dataBase64: le,
          visibility: "private",
          license: "owner",
          ...se ? { kind: se } : {}
        });
        if ((ie == null ? void 0 : ie.ok) === !1) {
          T(ie.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const he = ie.responseObject || ie.data, ye = he && typeof he.id == "string" ? he.id : null;
        if (ye) {
          const ve = Li({
            id: ye,
            url: he == null ? void 0 : he.url,
            kind: (he == null ? void 0 : he.kind) || se,
            validationStatus: (he == null ? void 0 : he.validationStatus) || "pending_admin"
          });
          ve ? w(ve) : T("Upload did not return a catalog URL.");
        } else
          T("Upload did not return a catalog asset id.");
        await U();
      } catch (B) {
        T(
          B instanceof Error ? B.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        _(!1);
      }
    }
  }, O = async (A, B) => {
    if (!(!(n != null && n.send) || !r)) {
      _(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: A,
          validationStatus: B
        }), await U();
      } catch (G) {
        b(G instanceof Error ? G.message : "set-validation failed");
      } finally {
        _(!1);
      }
    }
  };
  return /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ d(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__config-sheet",
      role: "dialog",
      "aria-label": "Chat config",
      onClick: (A) => A.stopPropagation(),
      children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ i("strong", { children: "Config" }),
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: t, children: "×" })
        ] }),
        /* @__PURE__ */ d("label", { className: "nexus-chat__config-field", children: [
          "Subject",
          /* @__PURE__ */ i(
            "select",
            {
              className: "nexus-chat__input",
              value: l,
              onChange: (A) => c(A.target.value),
              children: q.map((A) => /* @__PURE__ */ i("option", { value: A.id, children: A.label }, A.id))
            }
          )
        ] }),
        /* @__PURE__ */ d("label", { className: "nexus-chat__config-field", children: [
          "VRM URL",
          /* @__PURE__ */ i(
            "input",
            {
              className: "nexus-chat__input",
              value: u.vrmUrl || "",
              onChange: (A) => {
                const B = A.target.value || null;
                if (B != null && B.startsWith("blob:")) {
                  T("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                w({
                  vrmUrl: B,
                  vrmAssetId: null,
                  vrmValidationStatus: null
                });
              },
              placeholder: "https://… (no blob:)"
            }
          )
        ] }),
        /* @__PURE__ */ d("label", { className: "nexus-chat__config-field", children: [
          "Gesture manifest URL",
          /* @__PURE__ */ i(
            "input",
            {
              className: "nexus-chat__input",
              value: u.gestureManifestUrl || "",
              onChange: (A) => {
                const B = A.target.value || null;
                if (B != null && B.startsWith("blob:")) {
                  T("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                w({
                  gestureManifestUrl: B,
                  gestureManifestAssetId: null,
                  gestureManifestValidationStatus: null
                });
              }
            }
          )
        ] }),
        /* @__PURE__ */ d("label", { className: "nexus-chat__config-field", children: [
          "Default mood",
          /* @__PURE__ */ i(
            "input",
            {
              className: "nexus-chat__input",
              value: u.defaultMood || "",
              onChange: (A) => w({ defaultMood: A.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ d("label", { className: "nexus-chat__config-field", children: [
          "Voice id",
          /* @__PURE__ */ i(
            "input",
            {
              className: "nexus-chat__input",
              value: u.voiceId || u.fishVoiceId || "",
              onChange: (A) => w({ voiceId: A.target.value || null, fishVoiceId: A.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ d("label", { className: "nexus-chat__config-field nexus-chat__config-check", children: [
          /* @__PURE__ */ i(
            "input",
            {
              type: "checkbox",
              checked: ((L = u.settings) == null ? void 0 : L.lip_sync_enabled) !== !1,
              onChange: (A) => w({ settings: { ...u.settings, lip_sync_enabled: A.target.checked } })
            }
          ),
          "Lip-sync enabled"
        ] }),
        /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
          /* @__PURE__ */ i("h4", { children: "Avatar catalog" }),
          v ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: v }) : null,
          /* @__PURE__ */ i(
            "input",
            {
              type: "file",
              accept: ".vrm,.vrma,model/*,*/*",
              disabled: x || !n,
              onChange: (A) => {
                var B;
                return void R(((B = A.target.files) == null ? void 0 : B[0]) || null);
              }
            }
          ),
          C ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: C }) : null,
          /* @__PURE__ */ i("ul", { className: "nexus-chat__asset-list", children: h.map((A) => {
            var B, G;
            return /* @__PURE__ */ d("li", { children: [
              /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !A.url || A.url.startsWith("blob:"),
                  onClick: () => {
                    const H = Li(A);
                    H && w(H);
                  },
                  children: "Use"
                }
              ),
              id(A) && A.url && !A.url.startsWith("blob:") ? /* @__PURE__ */ i(
                Lt,
                {
                  src: A.url,
                  assetId: A.id,
                  alt: "",
                  className: "nexus-chat__asset-thumb",
                  style: { width: 40, height: 40, objectFit: "cover", borderRadius: 6 }
                }
              ) : null,
              /* @__PURE__ */ d("div", { children: [
                /* @__PURE__ */ d("div", { children: [
                  A.kind || "asset",
                  " · ",
                  A.validationStatus || "—",
                  " · ",
                  A.visibility || "—"
                ] }),
                /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
                  "owner ",
                  A.ownerId || "—",
                  " · license ",
                  A.license || "—"
                ] }),
                /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
                  "clamav: ",
                  ((B = A.details) == null ? void 0 : B.clamav) == null ? "—" : JSON.stringify(A.details.clamav)
                ] }),
                /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
                  "aiReview: ",
                  ((G = A.details) == null ? void 0 : G.aiReview) == null ? "null" : JSON.stringify(A.details.aiReview)
                ] })
              ] }),
              r ? /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
                /* @__PURE__ */ i(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: x,
                    onClick: () => void O(A.id, "verified"),
                    children: "Verify"
                  }
                ),
                /* @__PURE__ */ i(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: x,
                    onClick: () => void O(A.id, "rejected"),
                    children: "Reject"
                  }
                )
              ] }) : null
            ] }, A.id);
          }) })
        ] }),
        /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            disabled: x,
            onClick: () => void P(),
            children: "Save presence"
          }
        ) }),
        p ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: p }) : null,
        g ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: g }) : null
      ]
    }
  ) });
}
function hp({
  conversationId: e,
  title: t,
  store: n = St
}) {
  const r = gr(e, n), s = r.speaking, a = r.autoVoice;
  if (!a && !s) return null;
  const o = s ? "Agent is speaking — click to stop" : a ? "Auto voice is on — click to turn off" : "Auto voice is off — click to turn on";
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: `nexus-chat__voice-icon${s ? " is-speaking" : ""}${a ? " is-on" : ""}`,
      title: t ?? o,
      "aria-label": o,
      "aria-pressed": a,
      onClick: (l) => {
        if (l.stopPropagation(), s) {
          n.cancelSpeech(e);
          return;
        }
        n.setAutoVoice(e, !a);
      },
      children: /* @__PURE__ */ i("span", { "aria-hidden": !0, children: s ? "🔊" : a ? "🔉" : "🔇" })
    }
  );
}
const fp = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function mp(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const Bi = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function pp(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function Di(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return Yo(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const Nl = "anx-chat-session-list:latest-only";
function gp(e = !1) {
  try {
    const t = localStorage.getItem(Nl);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function yp(e) {
  try {
    localStorage.setItem(Nl, e ? "1" : "0");
  } catch {
  }
}
function Oi(e) {
  const [t, n] = I("all"), [r, s] = I(""), [a, o] = I(!1), [l, c] = I(!1), [u, f] = I(() => gp(!1)), [h, y] = I({}), [v, b] = I(null), p = J(null), g = e.identities.filter((w) => !e.hiddenKeys.includes(w.key)).length > 1, S = ge(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), x = (w) => {
    if (!w) return null;
    const P = e.identities.find((R) => R.orgId === w);
    return (P == null ? void 0 : P.label) || null;
  }, _ = ge(() => {
    const w = Bi.find((P) => P.id === t);
    return w ? `Filter: ${w.label}` : "Filter";
  }, [t]), { rows: C, nestedByParent: T } = ge(() => {
    const w = r.trim().toLowerCase(), { parents: P, children: R } = lf(e.rows), O = /* @__PURE__ */ new Map();
    for (const A of P) {
      const B = of(A, e.rows, {
        parentFocused: A.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      B.length && O.set(A.conversationId, B);
    }
    let L = [...P, ...R].filter((A) => Qh(A, t)).filter((A) => !w || `${A.title} ${A.summary} ${A.agentName || ""}`.toLowerCase().includes(w) ? !0 : cn(A) ? !1 : (O.get(A.conversationId) || []).some(
      (G) => `${G.title} ${G.summary}`.toLowerCase().includes(w)
    )).sort((A, B) => B.updatedAt - A.updatedAt);
    return u && (L = cf(L, { isActive: (A) => A.id === e.activeRowId })), { rows: L, nestedByParent: O };
  }, [e.rows, e.activeRowId, t, r, u]), q = () => {
    o(!1), c(!1), b(null);
  };
  W(() => {
    const w = (P) => {
      const R = p.current;
      R && P.target instanceof Node && R.contains(P.target) || (q(), y((O) => Object.values(O).some(Boolean) ? {} : O));
    };
    return document.addEventListener("pointerdown", w, !0), () => document.removeEventListener("pointerdown", w, !0);
  }, []);
  const z = () => {
    f((w) => (yp(!w), !w));
  }, U = (w, P) => {
    P.preventDefault(), P.stopPropagation(), o(!1), c(!1), b({ row: w, x: P.clientX || 0, y: P.clientY || 0 });
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__inbox", ref: p, children: [
    /* @__PURE__ */ d("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ d("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ i("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ i(Qd, { className: "nexus-chat__session-search-icon", size: 14 }),
        /* @__PURE__ */ i(
          "input",
          {
            value: r,
            type: "search",
            onChange: (w) => s(w.target.value),
            placeholder: "Search…",
            "aria-label": "Search conversations"
          }
        )
      ] }),
      /* @__PURE__ */ d("div", { className: "nexus-chat__session-menu", children: [
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: `nexus-chat__session-icon-btn${a || t !== "all" ? " is-active" : ""}`,
            title: _,
            "aria-label": _,
            "aria-haspopup": "listbox",
            "aria-expanded": a,
            onClick: (w) => {
              w.stopPropagation(), c(!1), o((P) => !P);
            },
            children: /* @__PURE__ */ i(Jd, { size: 14 })
          }
        ),
        a ? /* @__PURE__ */ i("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: Bi.map((w) => /* @__PURE__ */ i(
          "li",
          {
            role: "option",
            "aria-selected": t === w.id,
            className: `nexus-chat__session-dropdown-item${t === w.id ? " is-active" : ""}`,
            onClick: (P) => {
              P.stopPropagation(), n(w.id), o(!1);
            },
            children: w.label
          },
          w.id
        )) }) : null
      ] }),
      /* @__PURE__ */ d("div", { className: "nexus-chat__session-menu", children: [
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__session-icon-btn nexus-chat__session-icon-btn--primary",
            title: "New conversation",
            "aria-label": "New conversation",
            "aria-haspopup": "menu",
            "aria-expanded": l,
            onClick: (w) => {
              w.stopPropagation(), o(!1), c((P) => !P);
            },
            children: /* @__PURE__ */ i(Xd, { size: 15 })
          }
        ),
        l ? /* @__PURE__ */ d(
          "ul",
          {
            className: "nexus-chat__session-dropdown nexus-chat__session-dropdown--end",
            role: "menu",
            "aria-label": "New conversation",
            children: [
              /* @__PURE__ */ i(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (w) => {
                    var P;
                    w.stopPropagation(), c(!1), (P = e.onNewConversation) == null || P.call(e, "new-agent");
                  },
                  children: "Message agent"
                }
              ),
              /* @__PURE__ */ i(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (w) => {
                    var P;
                    w.stopPropagation(), c(!1), (P = e.onNewConversation) == null || P.call(e, "new-dm");
                  },
                  children: "Direct message"
                }
              ),
              /* @__PURE__ */ i(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (w) => {
                    var P;
                    w.stopPropagation(), c(!1), (P = e.onNewConversation) == null || P.call(e, "new-group");
                  },
                  children: "New group"
                }
              )
            ]
          }
        ) : null
      ] })
    ] }),
    e.identities.length > 1 ? /* @__PURE__ */ i("div", { className: "nexus-chat__identity-row", role: "toolbar", "aria-label": "Identities", children: e.identities.map((w) => {
      const P = e.hiddenKeys.includes(w.key), R = df(w, e.identityStatus), O = Yo(R), L = pp(w);
      return /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${w.orgId ? "" : " nexus-chat__identity-chip--private"}${P ? " is-hidden" : ""}${O ? " is-error" : ""}`,
          title: Di(w, P, R),
          "aria-label": Di(w, P, R),
          "aria-pressed": !P,
          onClick: (A) => {
            A.stopPropagation(), e.onToggleIdentity(w.key);
          },
          children: L ? /* @__PURE__ */ i(
            Lt,
            {
              src: L,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ i("span", { className: "nexus-chat__identity-initials", children: tn(w.label) })
            }
          ) : /* @__PURE__ */ i("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ i("span", { className: "nexus-chat__identity-initials", children: tn(w.label) }) })
        },
        w.key
      );
    }) }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__session-quickbar", children: [
      /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          className: `nexus-chat__session-archive${e.archivedActive ? " is-active" : ""}`,
          onClick: (w) => {
            var P;
            w.stopPropagation(), (P = e.onOpenArchived) == null || P.call(e);
          },
          children: [
            /* @__PURE__ */ i(eh, { size: 12 }),
            /* @__PURE__ */ i("span", { children: "Archive" })
          ]
        }
      ),
      /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: `nexus-chat__session-latest${u ? " is-active" : ""}`,
          "aria-pressed": u,
          title: u ? "Showing the latest conversation per contact" : "Showing all conversations",
          onClick: (w) => {
            w.stopPropagation(), z();
          },
          children: "Latest"
        }
      )
    ] }),
    e.error ? /* @__PURE__ */ d("div", { className: "nexus-chat__banner", role: "alert", children: [
      /* @__PURE__ */ i("span", { children: e.error }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: e.onRetry, children: "Retry" })
    ] }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__inbox-list", role: "list", children: [
      e.loading && !C.length ? [0, 1, 2, 3].map((w) => /* @__PURE__ */ i("div", { className: "nexus-chat__skeleton" }, w)) : null,
      !e.loading && !C.length ? /* @__PURE__ */ i("p", { className: "nexus-chat__empty", children: "No conversations yet. Start a chat with an agent." }) : null,
      C.map((w) => {
        var G;
        const P = ms(w, e.highlightAgentId), R = af(w, x(w.orgId)), O = rf(w, e.activityConnectionStatus || "disconnected"), L = T.get(w.conversationId) || [], A = !!h[w.conversationId], B = L.filter((H) => H.streaming).length;
        return /* @__PURE__ */ d(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === w.id ? " is-active" : ""}${P ? " nexus-chat__session-row--highlight" : ""}${A ? " is-nest-open" : ""}`,
            "aria-current": P ? "true" : void 0,
            onClick: () => e.onOpen(w),
            onContextMenu: (H) => U(w, H),
            children: [
              /* @__PURE__ */ d("span", { className: "nexus-chat__session-stack", children: [
                ls(w, g) ? /* @__PURE__ */ i(
                  Lt,
                  {
                    src: ls(w, g) || "",
                    alt: ((G = w.ownerAttribution) == null ? void 0 : G.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ d("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ i("span", { className: "nexus-chat__session-face", children: w.avatarUrl ? /* @__PURE__ */ i(
                    Lt,
                    {
                      src: w.avatarUrl,
                      alt: "",
                      fallback: tn(w.avatarName || w.title)
                    }
                  ) : /* @__PURE__ */ i("span", { className: "nexus-chat__session-initials", children: tn(w.avatarName || w.title) }) }),
                  /* @__PURE__ */ i(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${O}`,
                      title: sf(O),
                      "aria-hidden": "true"
                    }
                  ),
                  w.kind === "agent" ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--ai", children: "AI" }) : w.kind === "group" || w.kind === "room" ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--group", children: "G" }) : null
                ] })
              ] }),
              /* @__PURE__ */ d("span", { className: "nexus-chat__session-body", children: [
                /* @__PURE__ */ d("span", { className: "nexus-chat__session-top", children: [
                  /* @__PURE__ */ i("span", { className: "nexus-chat__session-title", children: w.title }),
                  S.has(w.conversationId) ? /* @__PURE__ */ i(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--approval",
                      title: "Tool run awaiting approval",
                      children: "Approval"
                    }
                  ) : null,
                  w.streaming ? /* @__PURE__ */ i(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--streaming",
                      title: "Generating",
                      children: "…"
                    }
                  ) : null,
                  w.backgroundSubAgentCompleted && !L.length ? /* @__PURE__ */ i(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--done",
                      title: "Background subagent finished",
                      children: "Done"
                    }
                  ) : null,
                  w.unreadCount > 0 ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-unread", children: w.unreadCount }) : null,
                  /* @__PURE__ */ i(hp, { conversationId: w.conversationId, title: `Voice: ${w.title}` })
                ] }),
                L.length || w.activeSubAgentCount || w.summary || R ? /* @__PURE__ */ d("span", { className: "nexus-chat__session-subtitle", children: [
                  L.length ? /* @__PURE__ */ d(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${B ? " is-live" : ""}${A ? " is-open" : ""}`,
                      "aria-expanded": A,
                      title: B ? `${B} running · click to ${A ? "collapse" : "expand"}` : `Subagents · click to ${A ? "collapse" : "expand"}`,
                      onClick: (H) => {
                        H.stopPropagation(), y((le) => le[w.conversationId] ? {} : { [w.conversationId]: !0 });
                      },
                      children: [
                        B ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-label", children: B && B === L.length ? B === 1 ? "1 subagent" : `${B} subagents` : B ? `${B}/${L.length} subagents` : L.length === 1 ? "1 subagent" : `${L.length} subagents` }),
                        /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: A ? "▾" : "▸" })
                      ]
                    }
                  ) : w.activeSubAgentCount ? /* @__PURE__ */ d("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ i("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-label", children: w.activeSubAgentCount === 1 ? "1 subagent" : `${w.activeSubAgentCount} subagents` })
                  ] }) : w.summary ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-subtitle-text", children: w.summary }) : null,
                  R && !L.length && !w.activeSubAgentCount ? /* @__PURE__ */ i("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${R.tone}`, children: R.text }) : null
                ] }) : null,
                A && L.length ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest", role: "list", onClick: (H) => H.stopPropagation(), children: L.map((H) => /* @__PURE__ */ d(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${H.id === e.activeRowId ? " is-active" : ""}${H.streaming ? " is-live" : ""}`,
                    title: H.title,
                    onClick: (le) => {
                      le.stopPropagation(), e.onOpen(H);
                    },
                    children: [
                      /* @__PURE__ */ i(
                        "span",
                        {
                          className: `nexus-chat__session-nest-dot${H.streaming ? " is-live" : " is-done"}`,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-name", children: H.title }),
                      H.streaming ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-meta", children: "live" }) : H.unreadCount ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-meta is-unread", children: H.unreadCount }) : null
                    ]
                  },
                  H.id
                )) }) : null
              ] }),
              /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__session-kebab",
                  title: "Actions",
                  "aria-label": `Actions for ${w.title}`,
                  onClick: (H) => U(w, H),
                  children: /* @__PURE__ */ i(Zd, { size: 14 })
                }
              )
            ]
          },
          w.id
        );
      })
    ] }),
    v ? /* @__PURE__ */ i(
      "div",
      {
        className: "nexus-chat__session-menu-root",
        role: "presentation",
        onClick: () => b(null),
        onContextMenu: (w) => {
          w.preventDefault(), b(null);
        },
        children: /* @__PURE__ */ i(
          "ul",
          {
            className: "nexus-chat__session-context",
            role: "menu",
            style: { top: v.y, left: v.x },
            children: mp(v.row).map((w) => /* @__PURE__ */ i(
              "li",
              {
                role: "menuitem",
                onClick: (P) => {
                  var R;
                  P.stopPropagation(), b(null), (R = e.onRowAction) == null || R.call(e, w, v.row);
                },
                children: fp[w]
              },
              w
            ))
          }
        )
      }
    ) : null
  ] });
}
function ji(e) {
  return !e || e.type !== "agent" ? !1 : !!(e.scope === "org" || e.orgId);
}
function vp(e, t) {
  const n = Array.isArray(e) ? e.filter(Boolean) : [];
  return t === "agent" ? n.filter((r) => r.type === "agent" || r.type === "asset_agent") : n.filter((r) => r.type === "user");
}
function bp(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => String(r.name || "").toLowerCase().includes(n)) : e;
}
function Fi(e) {
  return e.filter((t) => t.contacts.length);
}
function _p(e, t, n = "general") {
  if (t !== "agent")
    return [{ id: "people", label: null, contacts: e }];
  const r = e.filter((u) => u.type === "agent"), s = e.filter((u) => u.type === "asset_agent"), a = r.filter((u) => !ji(u)), o = r.filter((u) => ji(u)), l = s.filter((u) => u.relation !== "operator"), c = s.filter((u) => u.relation === "operator");
  return Fi(n === "assets" ? [
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ] : [
    { id: "own_agents", label: "Own agents", contacts: a },
    { id: "org_agents", label: "Org agents", contacts: o },
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ]);
}
function xp(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const r of e) {
    const s = String((r == null ? void 0 : r.id) || "").trim();
    !s || t.has(s) || (t.add(s), n.push(r));
  }
  return n;
}
function qi(e) {
  return e === "agent" ? "Message agent" : "Direct message";
}
function Wi(e, t) {
  return e !== "agent" ? "Search people…" : t === "assets" ? "Search assets…" : "Search agents and assets…";
}
function Ip(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : "No agents found";
}
function zi(e) {
  const [t, n] = I(""), [r, s] = I(""), [a, o] = I("general"), [l, c] = I(!1);
  W(() => {
    e.open && (n(""), s(""), o("general"), c(!1));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const y = (v) => {
      v.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", y), () => document.removeEventListener("keydown", y);
  }, [e.open, e.onClose]);
  const u = ge(() => {
    const y = bp(xp(vp(e.contacts, e.mode)), t);
    return _p(y, e.mode, a);
  }, [e.contacts, e.mode, a, t]), f = ge(
    () => u.reduce((y, v) => y + v.contacts.length, 0),
    [u]
  ), h = ge(
    () => new Set((e.resumableContactIds || []).map((y) => String(y || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  return e.open ? /* @__PURE__ */ d("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": qi(e.mode), children: [
    /* @__PURE__ */ i("div", { className: "nexus-chat__picker-backdrop", onClick: e.onClose }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ d("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ i("strong", { children: qi(e.mode) }),
        /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__picker-close", "aria-label": "Close", onClick: e.onClose, children: "×" })
      ] }),
      /* @__PURE__ */ d("div", { className: "nexus-chat__picker-body", children: [
        e.allowName ? /* @__PURE__ */ d("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ i("span", { children: "Name (optional)" }),
          /* @__PURE__ */ i(
            "input",
            {
              type: "text",
              value: r,
              maxLength: 200,
              autoComplete: "off",
              placeholder: "Name this conversation",
              onChange: (y) => s(y.target.value)
            }
          )
        ] }) : null,
        e.mode === "agent" ? /* @__PURE__ */ d("div", { className: "nexus-chat__picker-tabs", role: "tablist", children: [
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": a === "general",
              className: `nexus-chat__picker-tab${a === "general" ? " is-active" : ""}`,
              onClick: () => o("general"),
              children: "General"
            }
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": a === "assets",
              className: `nexus-chat__picker-tab${a === "assets" ? " is-active" : ""}`,
              onClick: () => o("assets"),
              children: "Assets"
            }
          )
        ] }) : null,
        e.mode === "dm" ? /* @__PURE__ */ d("label", { className: "nexus-chat__picker-check", children: [
          /* @__PURE__ */ i(
            "input",
            {
              type: "checkbox",
              checked: l,
              onChange: (y) => c(y.target.checked)
            }
          ),
          /* @__PURE__ */ i("span", { children: "Start a new conversation" })
        ] }) : null,
        /* @__PURE__ */ i(
          "input",
          {
            type: "search",
            className: "nexus-chat__picker-search",
            value: t,
            placeholder: Wi(e.mode, a),
            "aria-label": Wi(e.mode, a),
            onChange: (y) => n(y.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ i("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ d("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          u.map((y) => /* @__PURE__ */ d("li", { className: "nexus-chat__picker-group", children: [
            y.label ? /* @__PURE__ */ i("div", { className: "nexus-chat__picker-group-label", children: y.label }) : null,
            /* @__PURE__ */ i("ul", { className: "nexus-chat__picker-group-list", children: y.contacts.map((v) => /* @__PURE__ */ i("li", { children: /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                role: "option",
                "aria-selected": "false",
                className: "nexus-chat__picker-row",
                disabled: e.saving,
                onClick: () => e.onSelect({
                  contact: v,
                  name: r.trim(),
                  // Agent mode is always a fresh thread; DM mode honors
                  // the "Start a new conversation" checkbox.
                  forceNew: e.mode === "agent" ? !0 : l
                }),
                children: [
                  /* @__PURE__ */ i("span", { className: "nexus-chat__picker-avatar", children: v.avatarUrl ? /* @__PURE__ */ i(
                    Lt,
                    {
                      src: v.avatarUrl,
                      alt: "",
                      fallback: tn(v.name)
                    }
                  ) : tn(v.name) }),
                  /* @__PURE__ */ i("span", { className: "nexus-chat__picker-name", children: v.name }),
                  e.mode === "dm" && h.has(String(v.id || "").trim()) ? /* @__PURE__ */ i("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
                  v.type === "asset_agent" ? /* @__PURE__ */ i("span", { className: "nexus-chat__picker-tag", children: "Asset" }) : null
                ]
              }
            ) }, v.id)) })
          ] }, y.id)),
          f ? null : /* @__PURE__ */ i("li", { className: "nexus-chat__picker-empty", children: Ip(e.mode, a) })
        ] })
      ] })
    ] })
  ] }) : null;
}
function Rs(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function Cp(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: Rs(t, n) };
  }).filter((t) => t.id);
}
function wp(e) {
  return (e || []).filter((t) => t && t.type === "asset_agent").map((t) => {
    const n = String(t.assetId || ""), r = String(t.assetAgentKey || "");
    return {
      key: `asset_agent:${n}:${r}`,
      type: "asset_agent",
      id: n,
      assetAgentKey: r,
      label: Rs(t, r || n)
    };
  }).filter((t) => t.id && t.assetAgentKey);
}
function kp(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: Rs(t, t.id) })).filter((t) => t.id);
}
const pr = 30 * 24 * 3600, Np = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(pr), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function Sp(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : pr;
}
function Tp(e) {
  const [t, n] = I(""), [r, s] = I([]), [a, o] = I([]), [l, c] = I([]), [u, f] = I(String(pr));
  W(() => {
    e.open && (n(""), s([]), o([]), c([]), f(String(pr)));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const g = (S) => {
      S.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", g), () => document.removeEventListener("keydown", g);
  }, [e.open, e.onCancel]);
  const h = ge(() => Cp(e.contacts), [e.contacts]), y = ge(() => wp(e.contacts), [e.contacts]), v = ge(() => kp(e.contacts), [e.contacts]), b = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const p = (g, S, x) => {
    S(g.includes(x) ? g.filter((_) => _ !== x) : [...g, x]);
  }, N = () => {
    if (!b) return;
    const g = [
      ...r.map((x) => h.find((_) => _.key === x)).filter((x) => !!x).map((x) => ({ type: "agent", id: x.id, displayName: x.label })),
      ...a.map((x) => y.find((_) => _.key === x)).filter((x) => !!x).map((x) => ({
        type: "asset_agent",
        id: x.id,
        assetAgentKey: x.assetAgentKey,
        displayName: x.label
      }))
    ], S = l.map((x) => v.find((_) => _.key === x)).filter((x) => !!x).map((x) => ({ type: "user", id: x.id, displayName: x.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: g,
      participants: S,
      messageTtlSeconds: Sp(u),
      createInviteForHumans: S.length > 0
    });
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": "New group", children: [
    /* @__PURE__ */ i("div", { className: "nexus-chat__picker-backdrop", onClick: e.onCancel }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ d("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ i("strong", { children: "New group" }),
        /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__picker-close", "aria-label": "Close", onClick: e.onCancel, children: "×" })
      ] }),
      /* @__PURE__ */ i("div", { className: "nexus-chat__picker-body", children: e.inviteToken ? /* @__PURE__ */ d("div", { className: "nexus-chat__picker-invite", children: [
        /* @__PURE__ */ i("p", { children: /* @__PURE__ */ i("strong", { children: "Room ready — invite code" }) }),
        /* @__PURE__ */ i("code", { children: e.inviteToken }),
        e.inviteExpiresAt ? /* @__PURE__ */ d("p", { className: "nexus-chat__picker-hint", children: [
          "Expires ",
          e.inviteExpiresAt
        ] }) : null,
        /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: e.onDone, children: "Done" })
      ] }) : /* @__PURE__ */ d(Jt, { children: [
        /* @__PURE__ */ i("p", { className: "nexus-chat__picker-hint", children: "Create a group conversation and add agents, assets, and people." }),
        /* @__PURE__ */ d("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ i("span", { children: "Room name" }),
          /* @__PURE__ */ i(
            "input",
            {
              type: "text",
              value: t,
              maxLength: 200,
              autoComplete: "off",
              onChange: (g) => n(g.target.value),
              onKeyDown: (g) => {
                g.key === "Enter" && (g.preventDefault(), N());
              }
            }
          )
        ] }),
        h.length ? /* @__PURE__ */ d("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ i("legend", { children: "Agents" }),
          /* @__PURE__ */ i("div", { className: "nexus-chat__picker-checklist", children: h.map((g) => /* @__PURE__ */ d("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ i(
              "input",
              {
                type: "checkbox",
                checked: r.includes(g.key),
                onChange: () => p(r, s, g.key)
              }
            ),
            /* @__PURE__ */ i("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        y.length ? /* @__PURE__ */ d("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ i("legend", { children: "Asset agents" }),
          /* @__PURE__ */ i("div", { className: "nexus-chat__picker-checklist", children: y.map((g) => /* @__PURE__ */ d("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ i(
              "input",
              {
                type: "checkbox",
                checked: a.includes(g.key),
                onChange: () => p(a, o, g.key)
              }
            ),
            /* @__PURE__ */ i("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        v.length ? /* @__PURE__ */ d("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ i("legend", { children: "People" }),
          /* @__PURE__ */ i("div", { className: "nexus-chat__picker-checklist", children: v.map((g) => /* @__PURE__ */ d("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ i(
              "input",
              {
                type: "checkbox",
                checked: l.includes(g.key),
                onChange: () => p(l, c, g.key)
              }
            ),
            /* @__PURE__ */ i("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        /* @__PURE__ */ d("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ i("span", { children: "Message retention" }),
          /* @__PURE__ */ i("select", { value: u, onChange: (g) => f(g.target.value), children: Np.map((g) => /* @__PURE__ */ i("option", { value: g.value, children: g.label }, g.value)) })
        ] }),
        e.error ? /* @__PURE__ */ i("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ d("div", { className: "nexus-chat__picker-actions", children: [
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: e.saving, onClick: e.onCancel, children: "Cancel" }),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: !b,
              onClick: N,
              children: e.saving ? "Creating…" : "Create"
            }
          )
        ] })
      ] }) })
    ] })
  ] });
}
async function Ap(e, t, n) {
  if (t.type === "asset_agent") {
    const { roomId: s } = await e.createRoom({
      title: (n == null ? void 0 : n.title) || "",
      type: "dm",
      aiParticipants: [
        {
          type: "asset_agent",
          id: t.assetId || t.id,
          assetAgentKey: t.assetAgentKey || void 0,
          displayName: t.name
        }
      ]
    });
    return e.rehydrateTurns([], { roomId: s, detachStream: !0 }), await e.streamInit({ roomId: s }), { conversationId: null, roomId: s };
  }
  const { conversationId: r } = await Nn(e, t.id, t, { forceNew: !0 });
  return { conversationId: r, roomId: null };
}
const Sl = 25;
async function Mp(e, t) {
  const n = String(t.id || "").trim();
  if (!n) return null;
  let r;
  try {
    r = await e.listRooms();
  } catch {
    return null;
  }
  const s = String(t.name || "").trim().toLowerCase(), a = r.filter((o) => String(o.type || "") === "dm").filter((o) => s ? (Array.isArray(o.participantNames) ? o.participantNames : []).some((c) => String(c || "").trim().toLowerCase() === s) : !0).slice(0, Sl);
  for (const o of a)
    try {
      const l = await e.getRoom(o.id);
      if (((l == null ? void 0 : l.participants) || []).some(
        (u) => String((u == null ? void 0 : u.id) || "").trim() === n
      )) return o.id;
    } catch {
    }
  return null;
}
async function Ep(e) {
  let t;
  try {
    t = await e.listRooms();
  } catch {
    return [];
  }
  const n = t.filter((s) => String(s.type || "") === "dm").slice(0, Sl), r = /* @__PURE__ */ new Set();
  for (const s of n)
    try {
      const a = await e.getRoom(s.id);
      for (const o of (a == null ? void 0 : a.participants) || []) {
        if ((o == null ? void 0 : o.type) !== "user") continue;
        const l = String(o.id || "").trim();
        l && r.add(l);
      }
    } catch {
    }
  return Array.from(r);
}
async function Rp(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const a = await Mp(e, t);
    if (a)
      return r && await e.updateRoom({ roomId: a, name: r }).catch(() => {
      }), e.rehydrateTurns([], { roomId: a, detachStream: !0 }), await e.streamInit({ roomId: a }), { roomId: a, resumed: !0 };
  }
  const { roomId: s } = await e.createRoom({
    title: r,
    type: "dm",
    participants: [{ type: "user", id: t.id, displayName: t.name }]
  });
  return r && await e.updateRoom({ roomId: s, name: r }).catch(() => {
  }), e.rehydrateTurns([], { roomId: s, detachStream: !0 }), await e.streamInit({ roomId: s }), { roomId: s, resumed: !1 };
}
async function Pp(e, t) {
  const { roomId: n } = await e.createRoom({
    title: t.title,
    type: "group",
    encryptionMode: t.encryptionMode,
    participants: t.participants,
    aiParticipants: t.aiParticipants,
    ...t.messageTtlSeconds !== null ? { messageTtlSeconds: t.messageTtlSeconds } : {}
  });
  let r = null;
  if (t.createInviteForHumans)
    try {
      r = (await e.createRoomInvite({ roomId: n })).inviteCode || null;
    } catch {
      r = null;
    }
  return r || (e.rehydrateTurns([], { roomId: n, detachStream: !0 }), await e.streamInit({ roomId: n })), { roomId: n, inviteCode: r };
}
const Lp = 0.125, Up = -2, $p = 3, Tl = "anx-chat-text-scale-delta";
function rn(e) {
  return Number.isFinite(e) ? Math.max(Up, Math.min($p, Math.round(e))) : 0;
}
function Bp(e) {
  return 1 + rn(e) * Lp;
}
function Dp(e, t = "14px") {
  const n = rn(e);
  return n === 0 ? null : `calc(${t} * ${Bp(n)})`;
}
function Op(e = 0) {
  try {
    const t = localStorage.getItem(Tl);
    return t == null ? rn(e) : rn(Number(t));
  } catch {
    return rn(e);
  }
}
function jp(e) {
  try {
    localStorage.setItem(Tl, String(rn(e)));
  } catch {
  }
}
function Fp(e, t) {
  if (!e) return;
  const n = Dp(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function qp(e) {
  var l, c;
  const t = !!((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) != null && c.trim()), n = mu({
    conversationList: e.conversationList,
    lockedAgent: e.lockedAgent
  }), r = n === "sidebar", s = e.contacts === !0 && r, a = e.groups === !0 && r && !t;
  return {
    showContactsSidebar: s,
    showContactsTab: s,
    showRoomsTab: a,
    showNewDm: s && !t,
    showContactSheet: s && !t,
    showSidebar: s || a,
    conversationList: n,
    showConversationList: n === "drawer" || s || a,
    showConversationDrawer: n === "drawer",
    highlightAgentId: pu(e.highlightAgentId)
  };
}
function Hi({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const s = gu({ runs: e, ledger: t });
  return s.items.length ? /* @__PURE__ */ d(
    "div",
    {
      className: n,
      "data-nexus-surface": "working-on",
      role: "region",
      "aria-label": "Working on",
      style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", fontSize: 12 },
      children: [
        /* @__PURE__ */ i("span", { style: { color: "var(--nx-chat-muted)" }, children: s.headline }),
        s.items.map((a) => /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: `nexus-chat__chip${a.needsUser ? " nexus-chat__chip--warn" : ""}`,
            title: a.status,
            onClick: r ? () => r({ id: a.id, kind: a.kind }) : void 0,
            style: { padding: "1px 8px", cursor: r ? "pointer" : "default" },
            children: [
              a.kind === "run" ? "⏳ " : "• ",
              a.label
            ]
          },
          `${a.kind}:${a.id}`
        ))
      ]
    }
  ) : /* @__PURE__ */ i("div", { className: n, "data-nexus-surface": "working-on", hidden: !0 });
}
function Vi({
  className: e,
  compact: t,
  ...n
}) {
  const r = lo(n);
  return t ? /* @__PURE__ */ d(
    "div",
    {
      className: e,
      "data-nexus-surface": "permission-summary",
      title: r.headline,
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontSize: 12,
        color: "var(--nx-chat-muted)"
      },
      children: [
        /* @__PURE__ */ i("span", { "aria-hidden": !0, children: "🔐" }),
        /* @__PURE__ */ i("span", { children: r.headline })
      ]
    }
  ) : /* @__PURE__ */ d(
    "div",
    {
      className: e,
      "data-nexus-surface": "permission-summary",
      role: "region",
      "aria-label": "What this agent can do",
      style: {
        border: "1px solid var(--nx-chat-border, #2a3138)",
        borderRadius: 10,
        padding: 12,
        fontSize: 13
      },
      children: [
        /* @__PURE__ */ i("div", { style: { fontWeight: 600, marginBottom: 6 }, children: "What this agent can do" }),
        /* @__PURE__ */ i("div", { style: { color: "var(--nx-chat-muted)", marginBottom: 8 }, children: r.headline }),
        r.sections.map((s) => /* @__PURE__ */ d("div", { style: { marginBottom: 6 }, children: [
          /* @__PURE__ */ d("div", { style: { fontSize: 12, opacity: 0.7 }, children: [
            s.label,
            s.masked ? " (masked)" : ""
          ] }),
          /* @__PURE__ */ i("div", { style: { display: "flex", flexWrap: "wrap", gap: 4 }, children: s.items.map((a, o) => /* @__PURE__ */ i(
            "span",
            {
              className: "nexus-chat__chip",
              style: { padding: "1px 6px" },
              children: a
            },
            `${s.key}:${o}`
          )) })
        ] }, s.key)),
        /* @__PURE__ */ d("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 6 }, children: [
          "Approvals: ",
          r.approvalMode === "auto" ? "automatic" : "ask me per command"
        ] })
      ]
    }
  );
}
function Wp(e) {
  var r, s, a;
  const t = (s = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && s.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? bu(t, e.contactName) : ((a = e.contactName) == null ? void 0 : a.trim()) || "Nexus Chat",
    avatarUrl: vu((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: yu({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function zp(e) {
  if (e instanceof Error) {
    const t = "code" in e && typeof e.code == "string" ? e.code : void 0;
    return { message: e.message.trim() || "Chat request failed.", code: t };
  }
  if (e && typeof e == "object") {
    const t = e, n = typeof t.message == "string" ? t.message.trim() : "", r = typeof t.code == "string" && t.code.trim() ? t.code.trim() : void 0;
    return { message: n || "Chat request failed.", code: r };
  }
  return { message: "Chat request failed." };
}
const Ki = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], Hp = {
  identity: "Identity & persona",
  instructions: "Instructions & tool guidance",
  app_guidance: "App guidance",
  world_knowledge: "World knowledge",
  plan: "Active plan",
  page_context: "Page / session context",
  page_tools: "Page tools",
  workspace: "Workspace",
  entity_index: "Tracked entity index",
  objectives: "Agent objectives",
  tools: "Tool schemas",
  tool_concepts: "Tool guidance concepts",
  lifecycle: "Conversation lifecycle",
  chat_history: "Chat history",
  tool_results: "Tool call payloads",
  compaction_summary: "Compaction summary"
};
function Vp(e) {
  const t = Hp[e];
  return t || e.replace(/_/g, " ").replace(/\b\w/g, (n) => n.toUpperCase());
}
function Gi(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? null : e;
}
function Yi(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function Al(e) {
  const t = Gi(e.snapshot), r = (Array.isArray(t == null ? void 0 : t.categories) ? t.categories : []).map((f) => Gi(f)).filter((f) => !!f).map((f) => ({
    category: String(f.category || "other"),
    tokens: Yi(f.tokens) ?? 0,
    pct: Yi(f.pct) ?? 0
  })).filter((f) => f.tokens > 0 || f.pct > 0);
  let s = 25;
  const a = r.map((f, h) => {
    const y = Math.max(0, Math.min(100, Math.round(f.pct))), v = {
      category: f.category,
      label: Vp(f.category),
      pct: y,
      color: Ki[h % Ki.length] || "#aaaaaa",
      offset: s
    };
    return s -= y, v;
  }), o = _u({
    snapshot: t ?? null,
    tokensUsed: e.tokensUsed ?? null,
    maxContextTokens: e.maxContextTokens ?? null
  }), l = o.pct, c = o.label, u = (t == null ? void 0 : t.measured) !== !1 && Array.isArray(t == null ? void 0 : t.categories);
  return { pct: l, tokenLabel: c, slices: a, measured: u };
}
function fs({ model: e }) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__donut-wrap", children: [
    /* @__PURE__ */ d("svg", { viewBox: "0 0 42 42", className: "nexus-chat__donut", "aria-hidden": "true", children: [
      /* @__PURE__ */ i("circle", { className: "nexus-chat__donut-ring", cx: "21", cy: "21", r: "15.915" }),
      e.measured ? e.slices.map((t) => /* @__PURE__ */ i(
        "circle",
        {
          className: "nexus-chat__donut-segment",
          cx: "21",
          cy: "21",
          r: "15.915",
          stroke: t.color,
          strokeDasharray: `${t.pct} ${100 - t.pct}`,
          strokeDashoffset: t.offset
        },
        t.category
      )) : null
    ] }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__donut-center", children: [
      /* @__PURE__ */ i("div", { className: "nexus-chat__donut-pct", children: e.pct == null ? "" : `${e.pct}%` }),
      e.tokenLabel && e.tokenLabel !== "—" ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: e.tokenLabel }) : null
    ] }),
    e.measured ? null : /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: "Context lanes are not measured for this thread yet." })
  ] });
}
function Kp({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, s] = I(!1), [a, o] = I(!1), [l, c] = I(null), u = e == null ? void 0 : e.usage, f = n ?? (e == null ? void 0 : e.conversationId) ?? null, h = !!(f && !(e != null && e.roomId) && (t != null && t.compactConversation)), y = Al({
    snapshot: u == null ? void 0 : u.contextSnapshot,
    tokensUsed: u == null ? void 0 : u.tokensUsed,
    maxContextTokens: u == null ? void 0 : u.maxContextTokens
  }), v = ys(u), b = () => {
    !f || !t || (o(!0), c(null), t.compactConversation({ conversationId: f }).catch((p) => c(p instanceof Error ? p.message : "Compact failed")).finally(() => o(!1)));
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__column-meters", children: [
    /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__meter",
        "data-nexus-context": "",
        "aria-label": `Context ${y.pct == null ? "—" : `${y.pct}%`}`,
        title: "Context usage and prompt-cache hit rate",
        onClick: () => s(!0),
        children: /* @__PURE__ */ i(nn, { usage: u, compact: !0 })
      }
    ),
    r ? /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-backdrop", onClick: () => s(!1), role: "presentation", children: /* @__PURE__ */ d(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (p) => p.stopPropagation(),
        children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ i("strong", { children: "Context" }),
            /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => s(!1), children: "×" })
          ] }),
          /* @__PURE__ */ i(fs, { model: y }),
          y.slices.length ? /* @__PURE__ */ i("ul", { className: "nexus-chat__donut-legend", children: y.slices.map((p) => /* @__PURE__ */ d("li", { children: [
            /* @__PURE__ */ d("span", { children: [
              /* @__PURE__ */ i("span", { className: "nexus-chat__donut-dot", style: { background: p.color } }),
              p.label
            ] }),
            /* @__PURE__ */ d("span", { children: [
              p.pct,
              "%"
            ] })
          ] }, p.category)) }) : /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: y.tokenLabel }),
          v.hasAny ? /* @__PURE__ */ i("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ i(nn, { usage: u }) }) : null,
          h ? /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: a,
              onClick: b,
              children: a ? "Compacting…" : "Compact"
            }
          ) }) : null,
          l ? /* @__PURE__ */ i("p", { className: "nexus-chat__error", children: l }) : null
        ]
      }
    ) }) : null
  ] });
}
function Ml({
  levels: e,
  value: t,
  onChange: n
}) {
  if (e && !e.length) return null;
  const r = ko(e), s = No(t, e), a = Math.max(0, r.indexOf(s));
  return /* @__PURE__ */ d("div", { className: "nexus-chat__reasoning", children: [
    /* @__PURE__ */ d("div", { className: "nexus-chat__reasoning-head", children: [
      /* @__PURE__ */ i("span", { children: "Reasoning" }),
      /* @__PURE__ */ i("span", { "data-nexus-reasoning": "", children: ar(s) })
    ] }),
    /* @__PURE__ */ i(
      "input",
      {
        type: "range",
        min: 0,
        max: Math.max(0, r.length - 1),
        step: 1,
        value: a,
        "aria-label": "Reasoning effort",
        "aria-valuemin": 0,
        "aria-valuemax": Math.max(0, r.length - 1),
        "aria-valuenow": a,
        "aria-valuetext": ar(s),
        "data-nexus-reasoning": "",
        onChange: (o) => {
          const l = r[Number(o.target.value)];
          l && n(l);
        }
      }
    ),
    /* @__PURE__ */ i("div", { className: "nexus-chat__reasoning-stops", children: r.map((o) => /* @__PURE__ */ i("span", { className: o === s ? "is-active" : void 0, children: ar(o) }, o)) })
  ] });
}
const Ji = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function ts(e) {
  const t = e.trim();
  if (!t || Ji.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || Ji.test(r) ? null : r;
}
function Gp(e) {
  const t = ts(e.label || "");
  if (t) return t;
  const n = ts(e.externalModelId || "");
  return n || ts(e.id || "");
}
function Yp(e) {
  const t = Cr(wr(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function Jp(e) {
  if (!e) return null;
  const t = {
    name: Gp(e),
    author: Yp(e),
    price: Ms(e),
    intel: Es(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function Xp(e, t, n) {
  const r = String(t || "").trim();
  if (r) {
    const a = e.find((o) => o.id === r || o.modelRef === r);
    if (a) return a;
  }
  const s = String(n || "").trim().toLowerCase();
  return s && e.find((a) => {
    const o = [a.id, a.modelRef, a.externalModelId, a.label].map((l) => String(l || "").trim().toLowerCase()).filter(Boolean);
    return o.includes(s) ? !0 : o.some((l) => l.endsWith(`/${s}`) || s.endsWith(`/${l}`));
  }) || null;
}
function Qp(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function Zp(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function eg({
  panel: e,
  models: t,
  modelsLoading: n,
  selectedModelId: r,
  onSelectModel: s,
  reasoningLevels: a,
  reasoningEffort: o,
  onReasoningEffort: l,
  unavailable: c,
  nexusLogin: u,
  variant: f = "bar",
  effectiveModel: h = null,
  modelsError: y = null,
  chat: v = null,
  conversationId: b = null
}) {
  const [p, N] = I(!1), [g, S] = I(!1), [x, _] = I(null), C = e == null ? void 0 : e.usage, T = b ?? (e == null ? void 0 : e.conversationId) ?? null, q = !!(T && !(e != null && e.roomId) && (v != null && v.compactConversation)), z = () => {
    !T || !v || (S(!0), _(null), v.compactConversation({ conversationId: T }).catch((L) => _(L instanceof Error ? L.message : "Compact failed")).finally(() => S(!1)));
  }, U = Al({
    snapshot: C == null ? void 0 : C.contextSnapshot,
    tokensUsed: C == null ? void 0 : C.tokensUsed,
    maxContextTokens: C == null ? void 0 : C.maxContextTokens
  }), w = t.length ? Jp(h ?? null) : null, P = Zp(U), R = ys(C), O = Qp({
    modelsError: y,
    modelCount: t.length,
    loading: n
  });
  return f === "advanced" ? /* @__PURE__ */ d("details", { className: "nexus-chat__advanced", open: void 0, children: [
    /* @__PURE__ */ i("summary", { children: "Advanced" }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__advanced-body", children: [
      c ? u : null,
      /* @__PURE__ */ i("div", { "data-nexus-model": "", children: /* @__PURE__ */ i(
        fr,
        {
          models: t,
          value: r,
          loading: n,
          onChange: s
        }
      ) }),
      /* @__PURE__ */ i(
        Ml,
        {
          levels: a,
          value: o,
          onChange: l
        }
      ),
      O ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", role: y ? "alert" : void 0, children: O }) : null,
      w ? /* @__PURE__ */ d("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        w.name ? /* @__PURE__ */ i("strong", { children: w.name }) : null,
        w.author ? /* @__PURE__ */ i("span", { children: w.author }) : null,
        w.price ? /* @__PURE__ */ i("span", { title: "Catalog price", children: w.price }) : null,
        w.intel ? /* @__PURE__ */ i("span", { title: "Intelligence score", children: w.intel }) : null
      ] }) : null,
      P ? /* @__PURE__ */ d("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ i(fs, { model: U }),
        U.slices.length ? /* @__PURE__ */ i("ul", { className: "nexus-chat__donut-legend", children: U.slices.map((L) => /* @__PURE__ */ d("li", { children: [
          /* @__PURE__ */ d("span", { children: [
            /* @__PURE__ */ i("span", { className: "nexus-chat__donut-dot", style: { background: L.color } }),
            L.label
          ] }),
          /* @__PURE__ */ d("span", { children: [
            L.pct,
            "%"
          ] })
        ] }, L.category)) }) : U.tokenLabel && U.tokenLabel !== "—" ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: U.tokenLabel }) : null
      ] }) : null,
      R.hasAny ? /* @__PURE__ */ i("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ i(nn, { usage: C }) }) : null
    ] })
  ] }) : c ? u ? /* @__PURE__ */ i("div", { className: "nexus-chat__usage", "data-nexus-surface": "nexus-login", children: u }) : null : /* @__PURE__ */ d("div", { className: "nexus-chat__usage", children: [
    /* @__PURE__ */ i("div", { "data-nexus-model": "", children: /* @__PURE__ */ i(fr, { models: t, value: r, loading: n, onChange: s }) }),
    /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__usage-bars-btn",
        "data-nexus-context": "",
        title: "Context usage and prompt-cache hit rate",
        onClick: () => N(!0),
        children: /* @__PURE__ */ i(nn, { usage: C, compact: !0 })
      }
    ),
    p ? /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-backdrop", onClick: () => N(!1), role: "presentation", children: /* @__PURE__ */ d(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (L) => L.stopPropagation(),
        children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ i("strong", { children: "Context" }),
            /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => N(!1), children: "×" })
          ] }),
          /* @__PURE__ */ i(fs, { model: U }),
          U.slices.length ? /* @__PURE__ */ i("ul", { className: "nexus-chat__donut-legend", children: U.slices.map((L) => /* @__PURE__ */ d("li", { children: [
            /* @__PURE__ */ d("span", { children: [
              /* @__PURE__ */ i("span", { className: "nexus-chat__donut-dot", style: { background: L.color } }),
              L.label
            ] }),
            /* @__PURE__ */ d("span", { children: [
              L.pct,
              "%"
            ] })
          ] }, L.category)) }) : /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: U.tokenLabel }),
          /* @__PURE__ */ i(nn, { usage: C }),
          q ? /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: g,
              onClick: z,
              children: g ? "Compacting…" : "Compact"
            }
          ) }) : null,
          x ? /* @__PURE__ */ i("p", { className: "nexus-chat__error", children: x }) : null
        ]
      }
    ) }) : null
  ] });
}
function tg(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function ng(e) {
  var l, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((u) => u.token && !t.has(u.key)), r = ((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) == null ? void 0 : c.trim()) || "", s = e.status || "active", a = [], o = [];
  return await Promise.all(
    n.map(async (u) => {
      try {
        const f = tg(
          await e.send(u, "anx.communicate.conversations.list", { limit: 50, status: s })
        ), h = Jh(f, ["conversations", "items", "rows"]);
        for (const y of h) {
          if (!y || typeof y != "object") continue;
          const v = Go(y, {
            key: u.key,
            label: u.label,
            logo: uf(u),
            orgId: u.orgId
          });
          v && (r && !Jo([v], r).length || o.push(v));
        }
      } catch (f) {
        a.push(`${u.label}: ${f instanceof Error ? f.message : "Could not load conversations"}`);
      }
    })
  ), { rows: Qo(o), errors: a };
}
function rg(e) {
  return async (t, n, r) => {
    var s;
    return (s = e.updateAuth) == null || s.call(e, {
      identity: {
        token: t.token,
        userId: t.userId,
        orgId: t.orgId,
        role: t.role,
        deviceId: t.deviceId
      }
    }), e.send(n, r);
  };
}
function sg(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  return t.data && typeof t.data == "object" ? t.data : t.responseObject && typeof t.responseObject == "object" ? t.responseObject : t;
}
function Xi(e) {
  return e.map((t) => ({
    id: t.id,
    role: String(t.role || "assistant"),
    content: String(t.content ?? t.text ?? ""),
    toolCalls: Array.isArray(t.toolCalls) ? t.toolCalls : void 0,
    attachments: t.attachments,
    createdAt: t.createdAt || null,
    senderId: t.senderId || null,
    senderName: t.senderName || null
  }));
}
function ag(e) {
  return Array.isArray(e.messages) ? e.messages : Array.isArray(e.turns) ? e.turns : [];
}
async function Qi(e) {
  const { chat: t, client: n, conversationId: r } = e;
  if (typeof t.loadThreadHistory == "function")
    try {
      const a = await t.loadThreadHistory(r, { limit: e.limit });
      if (a.fetched > 0 || a.fromCache)
        return {
          turnCount: a.fetched,
          via: a.fromCache ? "cache" : "list",
          fromCache: a.fromCache
        };
    } catch {
    }
  let s = [];
  try {
    s = await t.listMessages(r, {
      limit: e.limit ?? 20
    }) || [];
  } catch {
    s = [];
  }
  if (s.length)
    return t.rehydrateTurns(Xi(s), { conversationId: r, detachStream: !0 }), { turnCount: s.length, via: "list" };
  if (n && e.expectsContent)
    try {
      const a = await n.send("anx.communicate.conversations.get", { conversationId: r });
      if (!(a && typeof a == "object" && "ok" in a && a.ok === !1)) {
        const l = ag(sg(a));
        if (l.length)
          return t.rehydrateTurns(Xi(l), { conversationId: r, detachStream: !0 }), { turnCount: l.length, via: "get" };
      }
    } catch {
    }
  return t.rehydrateTurns([], { conversationId: r, detachStream: !0 }), { turnCount: 0, via: "none" };
}
function Zi(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = t.details && typeof t.details == "object" ? t.details : {}, r = typeof t.grantId == "string" && t.grantId || typeof n.grantId == "string" && n.grantId || null, a = (t.resource && typeof t.resource == "object" ? t.resource : n.resource) || {}, o = Array.isArray(t.parents) ? t.parents : Array.isArray(n.parents) ? n.parents : [], l = [
    {
      kind: String(a.kind || "unknown"),
      id: String(a.id || ""),
      label: String(a.name || a.id || "This resource"),
      isLeaf: !0
    },
    ...o.filter((c) => !!c && typeof c == "object").map((c) => ({
      kind: String(c.kind || "unknown"),
      id: String(c.id || ""),
      label: String(c.name || `${c.kind} ${c.id}`),
      isLeaf: !1
    }))
  ].filter((c) => c.id);
  return !r && !l.length ? null : {
    grantId: r,
    message: String(t.message || t.reason || "Data access requires your approval."),
    access: typeof t.access == "string" ? t.access : void 0,
    scopeChoices: l,
    callId: typeof t.callId == "string" ? t.callId : null
  };
}
const ig = [];
function og({
  chat: e,
  createOptions: t,
  client: n,
  theme: r,
  slots: s,
  features: a,
  collapsed: o,
  className: l,
  layout: c = "app",
  onPostToHost: u,
  onInboxEvent: f,
  locale: h,
  isAdmin: y,
  currentUserId: v,
  identities: b = ig,
  agentTarget: p = null,
  lockedAgent: N = null,
  highlightAgentId: g = null,
  conversationList: S,
  pageContext: x = null,
  tools: _,
  clientTools: C = null,
  pageTools: T = null,
  dataAccessTransport: q = "command",
  openQuestion: z = null,
  activePlan: U = null,
  onQuestionAnswered: w,
  voiceInterruptPolicy: P = "skip_current",
  voiceIdleTimeoutMs: R,
  speakFallback: O = null,
  chunkingConfig: L = null,
  onError: A,
  displayName: B,
  avatarUrl: G,
  fallbackTransport: H = null,
  nexusUnavailable: le = !1,
  nexusLogin: Y = null,
  modelPickerFilter: se,
  permissionSummary: ie = null,
  workingOnLedger: he,
  onChatReady: ye,
  grantUrl: ve,
  onOpenVoiceSettings: ne,
  voiceCostMinor: ot = null,
  voiceCostCurrency: It = null
}) {
  var ya, va, ba, _a, xa, Ia, Ca, wa, ka, Na, Sa, Ta, Aa;
  const X = J(null), Ce = J(A), we = J(() => {
  });
  Ce.current = A;
  const Ue = J(ye);
  Ue.current = ye;
  const nt = J(null), ke = J(""), Te = ge(
    () => Bu(a),
    [
      a == null ? void 0 : a.contacts,
      a == null ? void 0 : a.groups,
      a == null ? void 0 : a.aiGroups,
      a == null ? void 0 : a.userDatabases,
      a == null ? void 0 : a.modelPicker,
      a == null ? void 0 : a.modelPricing,
      a == null ? void 0 : a.publicEdgeBadges,
      a == null ? void 0 : a.agentContextDetails,
      a == null ? void 0 : a.agentApprovals,
      a == null ? void 0 : a.encryptionModes,
      a == null ? void 0 : a.spendLimits,
      a == null ? void 0 : a.calls,
      a == null ? void 0 : a.adminPanels
    ]
  ), Xt = J(H);
  Xt.current = H;
  const bt = J(_);
  bt.current = _;
  const At = J(C);
  At.current = C;
  const rt = J(T);
  rt.current = T;
  const $e = J(se);
  $e.current = se;
  const Ae = ge(() => {
    const m = N ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!m) return null;
    const k = G !== void 0 ? G || void 0 : m.avatarUrl;
    return xu({
      ...m,
      displayName: B || m.displayName,
      avatarUrl: k
    });
  }, [
    N == null ? void 0 : N.virtualEmployeeId,
    N == null ? void 0 : N.displayName,
    N == null ? void 0 : N.avatarUrl,
    (ya = t == null ? void 0 : t.lockedAgent) == null ? void 0 : ya.virtualEmployeeId,
    (va = t == null ? void 0 : t.lockedAgent) == null ? void 0 : va.displayName,
    (ba = t == null ? void 0 : t.lockedAgent) == null ? void 0 : ba.avatarUrl,
    e,
    B,
    G
  ]), ue = ge(
    () => qp({
      contacts: Te.contacts,
      groups: Te.groups,
      lockedAgent: Ae,
      conversationList: S,
      highlightAgentId: g
    }),
    [Te.contacts, Te.groups, Ae, S, g]
  ), We = J({}), Be = J({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), F = ge(() => {
    var E, ee;
    if (e) return e;
    const m = n || (t == null ? void 0 : t.client);
    if (!m)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const k = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (D) => {
        var Z, te, pe, Me;
        (te = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onScaRequired) == null || te.call(Z, D), (Me = (pe = We.current).onScaRequired) == null || Me.call(pe, D);
      },
      onDataAccessApproval: (D) => {
        var Z, te, pe, Me;
        (te = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onDataAccessApproval) == null || te.call(Z, D), (Me = (pe = We.current).onDataAccessApproval) == null || Me.call(pe, D);
      },
      onPermissionElevationRequired: (D) => {
        var Z, te, pe, Me;
        (te = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onPermissionElevationRequired) == null || te.call(Z, D), (Me = (pe = We.current).onPermissionElevationRequired) == null || Me.call(pe, D);
      },
      onClientToolRequest: async (D) => {
        var Z, te, pe, Me;
        await ((te = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onClientToolRequest) == null ? void 0 : te.call(Z, D)), await ((Me = (pe = We.current).onClientToolRequest) == null ? void 0 : Me.call(pe, D));
      },
      onPendingPause: (D) => {
        var Z, te, pe, Me;
        (te = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onPendingPause) == null || te.call(Z, D), (Me = (pe = We.current).onPendingPause) == null || Me.call(pe, D);
      },
      onModeChanged: (D) => {
        var Z, te, pe, Me;
        (te = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onModeChanged) == null || te.call(Z, D), (Me = (pe = We.current).onModeChanged) == null || Me.call(pe, D);
      },
      onError: (D) => {
        var Me, en, Xn;
        (en = (Me = t == null ? void 0 : t.hooks) == null ? void 0 : Me.onError) == null || en.call(Me, D);
        const Z = zp(D), te = Be.current, pe = Eu({
          current: te.sessionError,
          message: Z.message,
          code: Z.code,
          presence: te.presence,
          nexusReplyDelivered: te.nexusReplyDelivered
        });
        te.sessionError = pe, we.current(pe), (Xn = Ce.current) == null || Xn.call(Ce, Z);
      }
    };
    return Iu({
      ...t,
      client: m,
      hooks: k,
      features: { ...t == null ? void 0 : t.features, ...Du(Te) },
      lockedAgent: Ae ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: H,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (E = bt.current) != null && E.length ? bt.current : t == null ? void 0 : t.tools,
      clientTools: (ee = At.current) != null && ee.length ? At.current : t == null ? void 0 : t.clientTools,
      pageTools: rt.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, Te, Ae, H]);
  W(() => {
    F.setHostPageContext(x ?? null);
  }, [F, x]), W(() => {
    var m;
    (m = Ue.current) == null || m.call(Ue, F);
  }, [F]), W(() => {
    sd(F, rt.current ?? null);
  }, [F, T]), W(() => {
    nd(F, bt.current);
  }, [F, _]), W(() => {
    rd(F, At.current);
  }, [F, C]);
  const re = n || (t == null ? void 0 : t.client), st = J(F);
  st.current = F;
  const ze = J(re);
  ze.current = re;
  const be = J(null), [Ft, Mt] = I(Cu());
  W(() => {
    if (!re || !p) return;
    let m = !1;
    return wu(re).resolve(p).then((E) => {
      m || Mt((ee) => ku(ee, E.data));
    }).catch((E) => {
      const ee = E && typeof E == "object" && "code" in E ? String(E.code) : "", D = E && typeof E == "object" && "httpStatus" in E ? Number(E.httpStatus) : void 0, Z = E && typeof E == "object" && "switchOffer" in E ? E.switchOffer : null;
      m || Mt((te) => Nu(te, { httpStatus: D, code: ee, switchOffer: Z }));
    }), () => {
      m = !0;
    };
  }, [re, p]);
  const { state: de, panel: j } = ju(F), Ct = de.pendingPause ?? null, [at, it] = I("none"), [Qt, _e] = I(!1), [Re, Et] = I(!1), [De, lt] = I(!1), [wt, pt] = I(!1), [_t, He] = I(null), [gt, yt] = I(null), [qt, M] = I([]), [K, Q] = I(null), [ce, me] = I("chat"), [Ee, Ge] = I(!1), [Ye, ct] = I(h || "en"), [ut, Je] = I(r), [Oe, un] = I([]), [An, Xe] = I(null), [dn, kt] = I([]), [hn, fn] = I(!1), [Wt, mn] = I([]), [Ut, $] = I(null), [V, fe] = I(null), [Ie, Qe] = I(!1), [Ze, Ve] = I(() => Op(0)), [et, kr] = I("background"), [Rl, Ps] = I(!1), [Pe, Nr] = I([]), Ls = J([]);
  Ls.current = Pe;
  const [Sr, Mn] = I(null), [Pl, Tr] = I(null), [Ll, En] = I([]), [pn, Ar] = I(!1), [tt, $t] = I(null);
  W(() => {
    if (!tt || Pe.some((k) => k.id === tt)) return;
    const m = Pe.find((k) => k.modelRef === tt);
    m && $t(m.id);
  }, [Pe, tt]);
  const [Us, Rn] = I("xhigh"), [$s, Bs] = I([]), [Ds, Pn] = I(null), [Ul, Ln] = I(null), [$l, Os] = I(!1), [Bl, Un] = I(null), [Dl, Mr] = I(!1), [Ol, js] = I(!1), [$n, Er] = I(!1), [gn, Zt] = I(!1), [Nt, Fs] = I(null), [qs, jl] = I(!0), [Bn, Dn] = I(null), [On, jn] = I(null), [Ws, yn] = I([]), [zs, Fl] = I(
    null
  ), [vn, Hs] = I(null);
  we.current = Hs;
  const Vs = ae((m) => {
    if (nt.current = m, !m || !ke.current) return;
    const k = ke.current;
    ke.current = "", m(k);
  }, []), Ks = ae((m) => {
    const k = nt.current;
    if (k) {
      k(m);
      return;
    }
    ke.current = po(ke.current, m);
  }, []), zt = (j == null ? void 0 : j.contactId) || de.selectedAgentId, Ht = ge(() => {
    const m = Xo(dn, de.contacts);
    return ue.conversationList !== "drawer" || !Ae ? m : Jo(m, Ae.virtualEmployeeId);
  }, [dn, de.contacts, ue.conversationList, Ae]), Ke = Ht.find((m) => m.id === Ut) || null, Gs = ge(() => {
    var D;
    const m = /* @__PURE__ */ new Set(), k = (D = j == null ? void 0 : j.turns) != null && D.length ? j.turns : de.turns;
    for (const Z of k)
      for (const te of Z.toolEvents || [])
        if (te.status === "needs_approval") {
          const pe = String(Z.conversationId || "");
          pe && m.add(pe);
        }
    const E = (j == null ? void 0 : j.conversationId) || de.conversationId || "";
    return m.size || !E ? Array.from(m) : k.some(
      (Z) => (Z.toolEvents || []).some((te) => te.status === "needs_approval")
    ) ? [E] : [];
  }, [j == null ? void 0 : j.turns, j == null ? void 0 : j.conversationId, de.turns, de.conversationId]), Fn = In(de.contacts, zt || (Ke == null ? void 0 : Ke.contactId) || "") || null, Ne = Fn || (Ke ? {
    id: Ke.contactId || Ke.conversationId,
    name: Ke.title,
    type: Ke.kind === "agent" ? "agent" : Ke.kind === "human" ? "user" : "group",
    avatarUrl: Ke.avatarUrl,
    agentId: Ke.kind === "agent" ? Ke.contactId : null
  } : null), Ys = In(de.contacts, K || "") || null, oe = (j == null ? void 0 : j.conversationId) || de.conversationId, Js = (((_a = j == null ? void 0 : j.usage) == null ? void 0 : _a.displayCostMinor) ?? ((xa = j == null ? void 0 : j.usage) == null ? void 0 : xa.costCents) ?? 0) + (ot ?? 0), Xs = Js > 0 ? sl(
    Js,
    ((Ia = j == null ? void 0 : j.usage) == null ? void 0 : Ia.displayCurrency) ?? It ?? null
  ) : null, qn = gr(oe), Wn = qn.autoVoice, Qs = ge(() => {
    const m = oe || "", k = m && Ht.find((E) => E.conversationId === m) || (Ke && (!m || Ke.conversationId === m) ? Ke : null);
    return k != null && k.ownerAttribution ? ls(k, !1) : null;
  }, [Ke, oe, Ht]), vt = de.history, Zs = ae(() => {
    F.loadOlderHistory({ conversationId: oe || void 0 });
  }, [F, oe]), bn = ge(() => {
    if (!V) return null;
    const m = !!V.contactId;
    return {
      id: V.contactId || V.conversationId || "",
      name: V.title,
      type: V.roomId ? "group" : m ? "agent" : "user",
      avatarUrl: V.avatarUrl,
      agentId: null
    };
  }, [V]), Rr = ge(() => {
    if (!V) return !1;
    const m = (j == null ? void 0 : j.conversationId) || de.conversationId || "", k = (j == null ? void 0 : j.roomId) || "";
    return !m && !k ? !1 : !!(V.conversationId && V.conversationId === m || V.roomId && V.roomId === k);
  }, [j == null ? void 0 : j.conversationId, j == null ? void 0 : j.roomId, V, de.conversationId]), Vt = Rr ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...bn, avatarUrl: (bn == null ? void 0 : bn.avatarUrl) || (Ne == null ? void 0 : Ne.avatarUrl) || null }
  ) : Ne || bn;
  W(() => {
    if (!V) return;
    const m = (j == null ? void 0 : j.conversationId) || de.conversationId || "", k = (j == null ? void 0 : j.roomId) || "";
    !m && !k || Rr || V.roomId && !m || V.conversationId && !k || fe(null);
  }, [j == null ? void 0 : j.conversationId, j == null ? void 0 : j.roomId, Rr, V, de.conversationId]);
  const ea = ge(() => {
    var m;
    return Ut || (oe ? ((m = Ht.find((k) => k.conversationId === oe)) == null ? void 0 : m.id) ?? null : null);
  }, [Ut, oe, Ht]), je = Wp({
    lockedAgent: Ae,
    contactName: B || (Vt == null ? void 0 : Vt.name),
    contactSelected: !!Vt,
    serverAvatarUrl: Vt == null ? void 0 : Vt.avatarUrl,
    hostAvatarUrl: G,
    fallback: le
  }), Bt = ge(() => {
    const m = Pe.find((k) => k.id === tt);
    return m ? Su(
      m.externalModelId || m.id,
      m.category,
      m.capabilities
    ) ?? [] : null;
  }, [Pe, tt]), zn = ge(
    () => Tu((j == null ? void 0 : j.turns) || de.turns),
    [j == null ? void 0 : j.turns, de.turns]
  ), Hn = ge(
    () => ie ? lo(ie) : null,
    [ie]
  ), Vn = ge(
    () => Bt && !Bt.length ? null : No(Us, Bt),
    [Us, Bt]
  ), ta = ge(
    () => Pm(tt, Pe),
    [tt, Pe]
  ), Pr = !!(j != null && j.streaming || de.streaming), na = J(null);
  na.current = oe ?? null;
  const ra = J(null);
  W(() => {
    let m = F.getState().streaming;
    return F.subscribe(() => {
      const k = F.getState();
      m && !k.streaming && (ra.current = {
        conversationId: k.conversationId ?? null,
        at: Date.now()
      }), m = k.streaming;
    });
  }, [F]);
  const ql = ae(
    (m) => {
      var Ea, Ra;
      const k = (m == null ? void 0 : m.data) || {}, E = typeof k.conversationId == "string" ? k.conversationId : "";
      if (!E) return;
      const ee = typeof k.unreadDelta == "number" ? k.unreadDelta : 0, D = typeof k.kind == "string" ? k.kind : "", Z = !!ee || D === "message" || D === "new_message", te = st.current.getState(), pe = te.turns[te.turns.length - 1], Me = !!(pe && pe.role === "assistant" && (pe.text || "").trim()), en = ra.current, Xn = Me && (te.streaming || !!(en && en.conversationId === E && Date.now() - en.at < 1e4));
      if (typeof k.generationInProgress == "boolean" || D === "generation") {
        const Gt = k.generationInProgress === !0;
        if (kt(
          (Yt) => Yt.map(
            (xn) => xn.conversationId === E ? { ...xn, streaming: Gt, updatedAt: Date.now() } : xn
          )
        ), !Z) {
          Gt || (Ea = be.current) == null || Ea.call(be), f == null || f(m);
          return;
        }
      }
      if (!Z) return;
      const Ma = typeof k.preview == "string" ? k.preview : "";
      kt(
        (Gt) => Gt.map(
          (Yt) => Yt.conversationId === E ? {
            ...Yt,
            unreadCount: Math.max(0, (Yt.unreadCount || 0) + (ee || 0)),
            ...Ma ? { summary: Ma } : {},
            updatedAt: Date.now()
          } : Yt
        )
      );
      const Xl = na.current === E, Ql = typeof document > "u" || document.visibilityState === "visible";
      if (Xl && Ql) {
        const Gt = typeof k.messageId == "string" ? k.messageId : null;
        !(Gt ? st.current.getState().turns.some((xn) => xn.id === Gt) : !1) && !Xn && Qi({
          chat: st.current,
          client: ze.current,
          conversationId: E,
          expectsContent: !0
        });
      } else
        (Ra = be.current) == null || Ra.call(be);
      f == null || f(m);
    },
    [F, re, f]
  ), Se = Fu({
    chat: F,
    client: re,
    conversationId: oe,
    contactId: zt,
    contactStatus: Fn == null ? void 0 : Fn.contactStatus,
    streaming: Pr,
    nexusUnavailable: le,
    fallbackTransport: H,
    onInboxEvent: ql
  });
  Be.current = {
    presence: Se.presence,
    nexusReplyDelivered: Se.nexusReplyDelivered,
    sessionError: vn
  }, W(() => {
    Se.presence !== "online" && !Se.nexusReplyDelivered || Hs((m) => m && Au(m) ? null : m);
  }, [Se.nexusReplyDelivered, Se.presence]);
  const Kt = ae(
    (m) => {
      Fl(m), u == null || u({
        type: "scaRequired",
        authRequestId: m.authRequestId,
        command: m.command
      });
    },
    [u]
  );
  W(() => {
    We.current.onScaRequired = Kt, We.current.onDataAccessApproval = (m) => {
      const k = Zi(m);
      k && jn(k);
    }, We.current.onPermissionElevationRequired = (m) => {
      yn(
        (k) => Pi(
          k,
          Ri([m], {
            conversationId: oe,
            callId: (m == null ? void 0 : m.callId) ?? null
          })[0] ?? m
        )
      );
    }, We.current.onClientToolRequest = async (m) => {
      Dn(m);
    };
  }, [Kt, oe]), W(() => {
    yn([]);
  }, [oe]), W(() => {
    if (!je.mountGrants || !(re != null && re.send) || !oe) return;
    let m = !1;
    return (async () => {
      try {
        const [k, E] = await Promise.all([
          re.send("anx.ai-agents.elevations.list", {
            conversationId: oe,
            status: ["pending"]
          }),
          re.send("anx.communicate.conversations.get", { conversationId: oe }).catch(() => null)
        ]);
        if (m) return;
        const ee = kl(cp(k)), D = E && typeof E == "object" ? E.responseObject ?? E.data ?? E : null, Z = D && typeof D == "object" ? (() => {
          const te = D, pe = typeof te.pendingClientToolCallId == "string" ? te.pendingClientToolCallId : "", Me = te.pendingPause && typeof te.pendingPause.callId == "string" ? te.pendingPause.callId : "";
          return pe || Me;
        })() : "";
        yn(
          Ri(ee, {
            conversationId: oe,
            callId: Z || null
          })
        );
      } catch {
      }
    })(), () => {
      m = !0;
    };
  }, [je.mountGrants, re, oe]), W(() => {
    if (!(t != null && t.hooks)) return;
    const m = t.hooks, k = { ...m };
    return m.onScaRequired = (E) => {
      var ee;
      (ee = k.onScaRequired) == null || ee.call(k, E), Kt(E);
    }, m.onDataAccessApproval = (E) => {
      var D;
      (D = k.onDataAccessApproval) == null || D.call(k, E);
      const ee = Zi(E);
      ee && jn(ee);
    }, m.onPermissionElevationRequired = (E) => {
      var ee;
      (ee = k.onPermissionElevationRequired) == null || ee.call(k, E), yn((D) => Pi(D, E));
    }, m.onClientToolRequest = async (E) => {
      var ee;
      await ((ee = k.onClientToolRequest) == null ? void 0 : ee.call(k, E)), Dn(E);
    }, () => {
      Object.assign(m, k);
    };
  }, [t, Kt]), W(() => {
    X.current && Uu(X.current, ut || {});
  }, [ut]), W(() => {
    Fp(X.current, Ze);
  }, [Ze]);
  const sa = ae(() => {
    oe && St.setAutoVoice(oe, !Wn);
  }, [oe, Wn]), aa = ae((m) => {
    Ve((k) => {
      const E = Math.max(-2, Math.min(3, m));
      return E === k ? k : (jp(E), E);
    });
  }, []), dt = ae(async () => {
    if (!ue.showConversationList) return;
    const m = ue.conversationList === "drawer" ? Ae : null;
    Xe(null);
    const k = !!(b.length && re);
    try {
      await F.loadContacts();
    } catch (E) {
      if (Xe(E instanceof Error ? E.message : "Could not load contacts"), !k) return;
    }
    if (k) {
      fn(!0);
      try {
        const E = await ng({
          identities: b,
          hiddenKeys: Wt,
          lockedAgent: m,
          status: Ie ? "archived" : "active",
          send: rg(re)
        });
        kt(E.rows), E.errors.length && !E.rows.length ? Xe(E.errors.join(" ")) : E.errors.length && Xe(E.errors[0]);
      } catch (E) {
        Xe(E instanceof Error ? E.message : "Could not load conversations");
      } finally {
        fn(!1);
      }
      return;
    }
    fn(!0);
    try {
      try {
        const E = await F.listConversations({
          status: Ie ? "archived" : "active",
          limit: 100
        });
        un(m ? $a(E, m) : E), kt(
          pf(
            m ? $a(E, m) : E,
            F.getState().contacts
          )
        );
      } catch (E) {
        un([]), kt([]), Xe(E instanceof Error ? E.message : "Could not load conversations");
      }
    } finally {
      fn(!1);
    }
  }, [F, ue.showConversationList, ue.conversationList, re, b, Wt, Ae == null ? void 0 : Ae.virtualEmployeeId, Ie]);
  be.current = dt, W(() => {
    ue.conversationList === "drawer" && !gn || dt();
  }, [dt, ue.conversationList, gn]), W(() => {
    !ue.showContactsTab && ue.showRoomsTab && it("rooms"), !ue.showContactsTab && !ue.showRoomsTab && it("none");
  }, [ue.showContactsTab, ue.showRoomsTab]);
  const ia = ae(
    async (m) => {
      if (Ae && !ms(
        {
          virtualEmployeeId: m.virtualEmployeeId,
          agentId: m.agentId,
          contactId: m.contactId,
          id: m.contactId
        },
        Ae.virtualEmployeeId
      ))
        return;
      ue.showConversationDrawer && Zt(!1);
      const k = b.find((te) => te.key === m.identityKey), E = re;
      k && (E != null && E.updateAuth) && E.updateAuth({
        identity: {
          token: k.token,
          userId: k.userId,
          orgId: k.orgId,
          role: k.role,
          deviceId: k.deviceId
        }
      }), $(m.id), ue.showConversationDrawer && Zt(!1);
      const ee = hf(
        m,
        (te) => In(F.getState().contacts, te)
      );
      fe({
        title: m.title,
        avatarUrl: m.avatarUrl,
        contactId: ee ?? m.contactId ?? null,
        conversationId: m.conversationId || null,
        roomId: m.roomId
      });
      const D = m.lastModelId ?? null, Z = D ? Pe.find((te) => te.id === D || te.modelRef === D) : null;
      if ($t((Z == null ? void 0 : Z.id) ?? D), m.roomId && !m.conversationId) {
        F.rehydrateTurns([], { roomId: m.roomId, detachStream: !0 });
        try {
          await F.streamInit({ roomId: m.roomId });
        } catch (te) {
          Xe(te instanceof Error ? te.message : "Could not open the room");
        }
        return;
      }
      if (!(!m.conversationId || !re))
        try {
          await Qi({
            chat: F,
            client: re,
            conversationId: m.conversationId,
            expectsContent: m.messageCount > 0 || !!m.summary
          }), await F.streamInit({ conversationId: m.conversationId, contactId: ee });
        } catch (te) {
          Xe(te instanceof Error ? te.message : "Could not open conversation");
        }
    },
    [F, ue.showConversationDrawer, re, b, Ae, Pe]
  ), Kn = ae(
    async (m, k) => {
      const E = await F.resetConversation(m, k || void 0);
      F.rehydrateTurns([], { conversationId: E.conversationId, detachStream: !0 }), await F.streamInit({ conversationId: E.conversationId, contactId: m.id }), F.observeSubAgents({ conversationId: E.conversationId });
    },
    [F]
  ), oa = ae(
    async (m, k) => {
      Xe(null);
      const E = re, ee = b.find((D) => D.key === k.identityKey);
      ee && (E != null && E.updateAuth) && E.updateAuth({
        identity: {
          token: ee.token,
          userId: ee.userId,
          orgId: ee.orgId,
          role: ee.role,
          deviceId: ee.deviceId
        }
      });
      try {
        if (m === "rename") {
          const Z = (window.prompt("Rename conversation", k.title) || "").trim();
          if (!Z || Z === k.title) return;
          k.kind === "group" || k.kind === "room" ? await F.updateRoom({ roomId: k.conversationId, name: Z }) : re && await re.send("anx.communicate.conversations.update", {
            conversationId: k.conversationId,
            title: Z
          });
        } else if (m === "archive")
          await F.archiveConversation(k.conversationId);
        else if (m === "delete")
          await F.deleteConversation(k.conversationId);
        else if (m === "reset") {
          const D = In(F.getState().contacts, k.contactId || "");
          D && await Kn(D, k.conversationId);
        } else m === "leave_group" && await F.leaveRoom({ roomId: k.conversationId, action: "leave" });
        await dt();
      } catch (D) {
        Xe(D instanceof Error ? D.message : "The action failed");
      }
    },
    [F, re, b, dt, Kn]
  ), la = ae(
    (m) => {
      if (He(null), yt(null), m === "new-group") {
        if (!ue.showRoomsTab) return;
        lt(!0);
        return;
      }
      if (ue.showContactsTab) {
        if (m === "new-agent") {
          _e(!0);
          return;
        }
        Et(!0), Ep(F).then(M).catch(() => M([]));
      }
    },
    [F, ue.showContactsTab, ue.showRoomsTab]
  ), Wl = ae(
    async (m) => {
      pt(!0), He(null);
      try {
        await Ap(F, m.contact, { title: m.name }), _e(!1), $(null), await dt();
      } catch (k) {
        He(k instanceof Error ? k.message : "Could not start the conversation");
      } finally {
        pt(!1);
      }
    },
    [F, dt]
  ), zl = ae(
    async (m) => {
      pt(!0), He(null);
      try {
        await Rp(F, m.contact, {
          title: m.name,
          forceNew: m.forceNew
        }), Et(!1), $(null), await dt();
      } catch (k) {
        He(k instanceof Error ? k.message : "Could not start the direct message");
      } finally {
        pt(!1);
      }
    },
    [F, dt]
  ), Hl = ae(
    async (m) => {
      pt(!0), He(null);
      try {
        const { roomId: k, inviteCode: E } = await Pp(F, m);
        $(null), await dt(), E ? yt({ token: E, expiresAt: "" }) : lt(!1);
      } catch (k) {
        He(k instanceof Error ? k.message : "Could not create the room");
      } finally {
        pt(!1);
      }
    },
    [F, dt]
  );
  W(() => {
    const m = window.localStorage, k = Wa(m);
    k != null && Er(k), Fs(Rd(m));
    let E = !1;
    return Od().then((ee) => {
      E || jl(ee);
    }), () => {
      E = !0;
    };
  }, []), W(() => {
    const m = !!(oe || zt || Ut), k = window.matchMedia("(max-width: 720px)").matches;
    Md({
      stored: Wa(window.localStorage),
      narrow: k,
      threadOpen: m
    }) === !0 && Er(!0);
  }, [zt, Ut, oe]), W(() => {
    if (le) {
      Nr([]), Mn(null), Tr(null), En([]), Ar(!1);
      return;
    }
    let m = !1;
    Ar(!0), Mn(null);
    const k = (Ne == null ? void 0 : Ne.virtualEmployeeId) || void 0;
    return (re ? Rm(re, { employeeId: k }) : F.listAvailableModels().then(
      (ee) => ee.models.map((D) => ({
        id: D.id,
        modelRef: D.modelRef,
        label: D.displayName,
        externalModelId: D.externalModelId || void 0,
        providerId: D.providerId,
        intelligenceIndex: D.intelligenceIndex,
        inputPerM: null,
        outputPerM: null,
        cachedPerM: null,
        cachedPerMSource: null,
        costCurrency: null,
        chatPriceCreditsPerMillion: D.chatPriceCreditsPerMillion,
        preferredHostingType: D.preferredHostingType || void 0,
        availableHostingTypes: D.availableHostingTypes || [],
        visionSupported: D.visionSupported,
        capabilities: D.capabilities,
        category: D.category,
        dataPolicyBadges: D.dataPolicyBadges
      }))
    )).then((ee) => {
      var pe;
      if (m) return;
      const D = $e.current, Z = D ? ee.filter(D) : ee;
      Nr(Z), Mn(null), Tr(((pe = ee.defaultModelId) == null ? void 0 : pe.trim()) || null);
    }).catch((ee) => {
      if (!m) {
        Nr([]), Tr(null);
        const D = ee instanceof Error ? ee.message.trim() : "";
        Mn(D || "Models could not be loaded.");
      }
    }).finally(() => {
      m || Ar(!1);
    }), () => {
      m = !0;
    };
  }, [F, re, Ne == null ? void 0 : Ne.virtualEmployeeId, le]), W(() => {
    if (!re || le) {
      En([]);
      return;
    }
    let m = !1;
    return ao(re, "stt").then((k) => {
      m || En(
        k.map((E) => {
          var ee;
          return {
            id: E.id,
            label: E.displayName,
            externalModelId: E.externalModelId || void 0,
            capabilities: (ee = E.capabilities) != null && ee.length ? E.capabilities : ["stt"],
            category: "stt",
            modalityTransport: E.modalityTransport
          };
        })
      );
    }).catch((k) => {
      console.warn("anx.chat.stt models failed", k instanceof Error ? k.message : k), m || En([]);
    }), () => {
      m = !0;
    };
  }, [re, le]), W(() => {
    le || F.observeSubAgents({ conversationId: oe || null });
  }, [F, oe, le]);
  const Lr = ae(async () => {
    var m, k, E, ee;
    if (!(re != null && re.send) || !oe) {
      Ln(null);
      return;
    }
    Os(!0), Un(null);
    try {
      const D = await re.send("anx.workspace.list", {
        conversationId: oe
      });
      if ((D == null ? void 0 : D.ok) === !1) {
        Un(D.message || "Failed to list workspace"), Ln(null);
        return;
      }
      const Z = ((m = D == null ? void 0 : D.data) == null ? void 0 : m.items) || ((k = D == null ? void 0 : D.data) == null ? void 0 : k.workspaces) || ((E = D == null ? void 0 : D.responseObject) == null ? void 0 : E.items) || ((ee = D == null ? void 0 : D.responseObject) == null ? void 0 : ee.workspaces) || [];
      Ln(Array.isArray(Z) && Z[0] ? Z[0] : null);
    } catch (D) {
      Un(D instanceof Error ? D.message : String(D)), Ln(null);
    } finally {
      Os(!1);
    }
  }, [re, oe]);
  W(() => {
    Lr();
  }, [Lr]), W(() => {
    if (!u) return;
    const m = de.contacts.reduce((k, E) => k + (E.unreadCount || 0), 0);
    u({ type: "unread", count: m });
  }, [u, de.contacts]), W(() => {
    if (!u) return;
    let m = null;
    return m = mo({
      postToHost: u,
      onFromHost: (k) => {
        var E, ee;
        if (k.type === "theme" && Je(k.theme), k.type === "locale" && ct(k.locale), k.type === "route" && (me(k.route === "scene" ? "scene" : "chat"), k.route === "scene" && Ge(!0)), k.type === "appRoute" && F.setAppRouteContext(k.context), k.type === "wakeUnlock" && ((E = F.setWakeUnlocked) == null || E.call(F, k.unlocked)), k.type === "openContact" && k.contactId) {
          if (Ae && k.contactId !== Ae.virtualEmployeeId) return;
          Nn(F, k.contactId).then((D) => {
            const Z = D.lastModelId ?? null, te = Z ? Ls.current.find((pe) => pe.id === Z || pe.modelRef === Z) : null;
            $t((te == null ? void 0 : te.id) ?? Z);
          });
        }
        if (k.type === "prefillComposer") {
          const D = (ee = k.contactId) == null ? void 0 : ee.trim(), Z = Ae && D && D !== Ae.virtualEmployeeId ? { ...k, contactId: void 0 } : k;
          td({
            chat: F,
            message: Z,
            ensureChatRoute: () => me("chat"),
            applyDraft: Ks
          });
        }
      }
    }), () => m == null ? void 0 : m.dispose();
  }, [Ks, F, Ae, u]);
  const _n = ae((m) => {
    const k = `${m.id}:${m.name}`;
    Bs((E) => E.some((ee) => ee.tabId === k) ? E : [...E, { ...m, tabId: k }]), Pn(k);
  }, []), ca = ae((m) => {
    Bs((k) => {
      const E = k.filter((ee) => ee.tabId !== m);
      return Pn((ee) => {
        var D;
        return ee !== m ? ee : ((D = E[E.length - 1]) == null ? void 0 : D.tabId) || null;
      }), E;
    });
  }, []), Vl = ae(async () => {
    Ne && await Kn(Ne, oe);
  }, [Ne, oe, Kn]), ua = Pe.find((m) => m.id === tt) || null, Kl = Xp(Pe, tt, Pl), Fe = Td({
    prefs: Nt,
    phoneAvailable: qs,
    models: [...Pe, ...Ll],
    directSupported: qa(ua),
    preferWorkload: (Nt == null ? void 0 : Nt.method) !== "phone"
  }), da = Mu(Fe.sttModel), Gn = ps(Pe), Yn = (m) => {
    Fs(m), Pd(window.localStorage, m);
  }, Gl = () => {
    Er((m) => {
      const k = !m;
      return Ad(window.localStorage, k), k;
    });
  }, ha = s == null ? void 0 : s.header, fa = s == null ? void 0 : s.headerActions, ma = s == null ? void 0 : s.empty, Yl = Te.adminPanels && ce === "admin", Ur = (Ca = j == null ? void 0 : j.turns) != null && Ca.length ? j.turns : de.turns, pa = ue.showConversationDrawer && gn && !o ? /* @__PURE__ */ i("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => Zt(!1), children: /* @__PURE__ */ d(
    "aside",
    {
      className: "nexus-chat__past-dialog",
      role: "dialog",
      "aria-label": "Past conversations",
      onClick: (m) => m.stopPropagation(),
      children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__past-dialog-head", children: [
          /* @__PURE__ */ i("strong", { children: "Past conversations" }),
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => Zt(!1), children: "Close" })
        ] }),
        /* @__PURE__ */ i(
          Oi,
          {
            identities: b,
            hiddenKeys: Wt,
            rows: Ht,
            loading: hn,
            error: An,
            activeRowId: ea,
            activityConnectionStatus: Se.presence,
            pendingApprovalConversationIds: Gs,
            archivedActive: Ie,
            onToggleIdentity: (m) => mn(
              (k) => k.includes(m) ? k.filter((E) => E !== m) : [...k, m]
            ),
            onOpen: (m) => void ia(m),
            onRetry: () => void dt(),
            onOpenArchived: () => Qe((m) => !m),
            onNewConversation: la,
            onRowAction: (m, k) => void oa(m, k)
          }
        )
      ]
    }
  ) }) : null, ga = je.mountGrants && Ws.length ? /* @__PURE__ */ i(
    wl,
    {
      prompts: Ws,
      client: re,
      chat: F,
      conversationId: oe,
      onChange: yn,
      onSca: Kt
    }
  ) : null;
  if (c === "column")
    return /* @__PURE__ */ d(
      "div",
      {
        ref: X,
        className: `nexus-chat nexus-chat--column${l ? ` ${l}` : ""}`,
        lang: Ye,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__column-bar", children: [
            ue.showConversationDrawer ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__past",
                "aria-label": "Past conversations",
                "aria-expanded": gn,
                onClick: () => Zt((m) => !m),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ i("span", {}),
            /* @__PURE__ */ i(Kp, { panel: j, chat: F, conversationId: oe })
          ] }),
          pa,
          /* @__PURE__ */ d("div", { className: "nexus-chat__column-thread", children: [
            zn.length || he && he.length ? /* @__PURE__ */ i(Hi, { runs: zn, ledger: he }) : null,
            Hn && !Ba(Hn) ? /* @__PURE__ */ d("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ i("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ i(Vi, { ...ie || {} })
            ] }) : null,
            vn ? /* @__PURE__ */ i("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ i("span", { children: vn }) }) : null,
            je.mountGrants ? /* @__PURE__ */ d("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ i(Ei, { info: zs }),
              Bn ? /* @__PURE__ */ i(
                wi,
                {
                  request: Bn,
                  chat: F,
                  onResolved: () => Dn(null)
                }
              ) : null,
              On ? /* @__PURE__ */ i(
                Si,
                {
                  prompt: On,
                  client: re,
                  dataAccessTransport: q,
                  conversationId: oe,
                  chat: F,
                  onResponded: () => jn(null),
                  onSca: Kt
                }
              ) : null,
              Ct ? /* @__PURE__ */ i(
                _i,
                {
                  card: Ct,
                  chat: F,
                  onResolved: () => {
                  }
                }
              ) : null,
              z ? /* @__PURE__ */ i(
                Ii,
                {
                  question: z,
                  chat: F,
                  conversationId: oe,
                  onAnswered: w
                }
              ) : null
            ] }) : null,
            U ? /* @__PURE__ */ i(Ci, { plan: xi(U) }) : null,
            je.mountApprovals ? /* @__PURE__ */ i(si, { chat: F, turns: Ur }) : null,
            je.mountSubagents ? /* @__PURE__ */ i(oi, { chat: F, client: re, turns: Ur }) : null,
            /* @__PURE__ */ d("div", { className: "nexus-chat__thread-row", children: [
              je.mountToolTimeline ? /* @__PURE__ */ i("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ i(
                cr,
                {
                  turns: Ur,
                  streaming: (j == null ? void 0 : j.streaming) || de.streaming,
                  empty: "",
                  chat: F,
                  conversationId: oe,
                  onOpenFile: _n,
                  historyHasMore: vt == null ? void 0 : vt.hasMore,
                  historyLoadingMore: vt == null ? void 0 : vt.loadingMore,
                  onLoadOlder: Zs
                }
              ),
              /* @__PURE__ */ i(
                bi,
                {
                  tabs: $s,
                  activeTabId: Ds,
                  onSelectTab: Pn,
                  onCloseTab: ca
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__model-row", children: [
            Te.modelPicker ? /* @__PURE__ */ i(
              fr,
              {
                models: Pe,
                value: tt,
                loading: pn,
                onChange: $t
              }
            ) : null,
            /* @__PURE__ */ i(
              Ml,
              {
                levels: Bt,
                value: Vn,
                onChange: Rn
              }
            ),
            Xs ? /* @__PURE__ */ i(
              "span",
              {
                className: "nexus-chat__model-row-cost",
                title: "Conversation cost (LLM + speech)",
                children: Xs
              }
            ) : null
          ] }),
          Sr ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", role: "alert", children: Sr }) : null,
          p ? /* @__PURE__ */ i(
            ei,
            {
              gate: Ft,
              onSelectFunding: (m) => Mt((k) => Da(k, m))
            }
          ) : null,
          ga,
          /* @__PURE__ */ i(
            Ja,
            {
              chat: F,
              contacts: de.contacts,
              conversationId: oe,
              contactId: zt,
              streaming: Pr,
              slots: s,
              sendQueue: Se.queue,
              threadKey: Se.threadKey,
              queueBannerText: Se.bannerText,
              queueCount: Se.queueCount,
              bypassFallback: Se.bypassFallback,
              onFlushQueue: Se.retry,
              onCancelQueue: Se.cancel,
              onQueued: Se.noteQueued,
              onNexusReply: Se.noteNexusReply,
              onTransportFailure: Se.noteTransportFailure,
              models: Pe,
              modelsLoading: pn,
              selectedModelId: tt,
              onSelectModel: $t,
              modelOverride: ta,
              reasoningEffort: Vn,
              reasoningLevels: Bt,
              onReasoningEffort: Rn,
              showModelPicker: !1,
              autoVoice: Wn,
              onToggleAutoVoice: sa,
              ttsEnabled: Te.tts,
              idleTimeoutMs: R,
              speakFallback: O,
              chunkingConfig: L ?? void 0,
              voiceInterruptPolicy: P,
              textScaleDelta: Ze,
              onTextScaleDelta: aa,
              dictationEnabled: Te.dictation,
              dictationMethod: Fe.method,
              sttModelId: ((wa = Fe.sttModel) == null ? void 0 : wa.id) || ((ka = Fe.sttModel) == null ? void 0 : ka.modelRef) || null,
              sttLive: da,
              grantMissing: !!le,
              dictationNote: Fe.note,
              commandClient: re,
              onOpenFile: _n,
              hideCompact: !0,
              callsEnabled: Te.calls,
              onRegisterDraftSetter: Vs
            }
          )
        ]
      }
    );
  const $r = Te.voice && (Ee || ce === "scene"), Jl = !!(o || ce === "scene"), Jn = !o && ce !== "scene";
  return /* @__PURE__ */ d(
    "div",
    {
      ref: X,
      className: `nexus-chat${o ? " nexus-chat--collapsed" : ""}${l ? ` ${l}` : ""}`,
      lang: Ye,
      children: [
        /* @__PURE__ */ i("div", { className: "nexus-chat__header", children: ha ? /* @__PURE__ */ i(ha, { chat: F, locale: Ye }) : /* @__PURE__ */ d(Jt, { children: [
          ue.showConversationDrawer ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Past conversations",
              "aria-expanded": gn,
              onClick: () => Zt((m) => !m),
              children: "Past conversations"
            }
          ) : null,
          ue.showSidebar ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": $n ? "Show conversations" : "Hide conversations",
              "aria-expanded": !$n,
              onClick: Gl,
              children: $n ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ d("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ d("span", { className: "nexus-chat__session-stack", children: [
              Qs ? /* @__PURE__ */ i(
                Lt,
                {
                  src: Qs,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              je.avatarUrl ? /* @__PURE__ */ i(
                Lt,
                {
                  src: je.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ i("span", { children: je.title }),
            Hn && !Ba(Hn) ? /* @__PURE__ */ i(Vi, { ...ie || {}, compact: !0 }) : null
          ] }),
          Ne ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                Ge(!0), kr("background");
              },
              children: "Call"
            }
          ) : null,
          fa ? /* @__PURE__ */ i(fa, { chat: F, contact: Ne }) : null,
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => Ps(!0), children: "Config" }),
          Te.adminPanels ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => me((m) => m === "admin" ? "chat" : "admin"),
              children: "Admin"
            }
          ) : null,
          u ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => u({ type: "minimize" }),
              children: "−"
            }
          ) : null
        ] }) }),
        (Na = de.permissionDenied) != null && Na.length ? /* @__PURE__ */ d("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ d("span", { children: [
            "This app is missing",
            " ",
            de.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          ve ? /* @__PURE__ */ i("a", { href: ve, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        Yl ? /* @__PURE__ */ i(Xf, {}) : /* @__PURE__ */ d("div", { className: "nexus-chat__shell", children: [
          ue.showSidebar && !o && !$n ? /* @__PURE__ */ d("aside", { className: "nexus-chat__sidebar", children: [
            ue.showContactsTab || ue.showRoomsTab ? /* @__PURE__ */ d("div", { className: "nexus-chat__tabs", children: [
              ue.showContactsTab ? /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${at === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": at === "contacts",
                  onClick: () => it((m) => m === "contacts" ? "none" : "contacts"),
                  children: "Contacts"
                }
              ) : null,
              ue.showRoomsTab ? /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${at === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": at === "rooms",
                  onClick: () => it((m) => m === "rooms" ? "none" : "rooms"),
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ i(
              Oi,
              {
                identities: b,
                hiddenKeys: Wt,
                rows: Ht,
                loading: hn,
                error: An,
                activeRowId: ea,
                highlightAgentId: ue.highlightAgentId,
                activityConnectionStatus: Se.presence,
                pendingApprovalConversationIds: Gs,
                archivedActive: Ie,
                onToggleIdentity: (m) => mn(
                  (k) => k.includes(m) ? k.filter((E) => E !== m) : [...k, m]
                ),
                onOpen: (m) => void ia(m),
                onRetry: () => void dt(),
                onOpenArchived: () => Qe((m) => !m),
                onNewConversation: la,
                onRowAction: (m, k) => void oa(m, k)
              }
            ),
            at === "contacts" && ue.showNewDm ? /* @__PURE__ */ i("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ i(
              ld,
              {
                chat: F,
                contacts: de.contacts,
                conversationRows: Oe,
                activeContactId: zt,
                highlightAgentId: ue.highlightAgentId,
                slots: s,
                onActionSheet: ue.showContactSheet ? (m) => Q(m) : void 0
              }
            ) }) : null,
            at === "rooms" && ue.showRoomsTab ? /* @__PURE__ */ i("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ i(Mf, { chat: F }) }) : null
          ] }) : null,
          pa,
          /* @__PURE__ */ d("main", { className: "nexus-chat__main", children: [
            Ee && et === "background" ? (
              /*
               * `Background / Transcript / Avatar` view switcher. `role="status"`
               * was wrong: it made the bar an ARIA live region, and a live region
               * must not own focusable controls (every view change would
               * re-announce the whole bar, and the buttons read as passive status
               * text rather than toggles). `role="group"` + `aria-label` is the
               * correct container for a labelled set of toggle buttons, and it
               * matches the VoiceLayout control row (`role="group"`,
               * "Voice controls"). All three views are rendered so the user can
               * both see which view is active (`aria-pressed` + `.is-on`) and
               * switch back to `Background`, which previously had no control.
               */
              /* @__PURE__ */ d("div", { className: "nexus-chat__callbar", role: "group", "aria-label": "Call controls", children: [
                /* @__PURE__ */ i("span", { children: je.title }),
                [
                  ["background", "Background"],
                  ["transcript", "Transcript"],
                  ["avatar", "Avatar"]
                ].map(([m, k]) => /* @__PURE__ */ i(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${et === m ? " is-on" : ""}`,
                    "aria-pressed": et === m,
                    "aria-label": k,
                    title: k,
                    onClick: () => kr(m),
                    children: k
                  },
                  m
                ))
              ] })
            ) : null,
            vn ? /* @__PURE__ */ i("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ i("span", { children: vn }) }) : null,
            je.mountGrants ? /* @__PURE__ */ d("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ i(Ei, { info: zs }),
              Bn ? /* @__PURE__ */ i(
                wi,
                {
                  request: Bn,
                  chat: F,
                  onResolved: () => Dn(null)
                }
              ) : null,
              On ? /* @__PURE__ */ i(
                Si,
                {
                  prompt: On,
                  client: re,
                  dataAccessTransport: q,
                  conversationId: oe,
                  chat: F,
                  onResponded: () => jn(null),
                  onSca: Kt
                }
              ) : null,
              Ct ? /* @__PURE__ */ i(
                _i,
                {
                  card: Ct,
                  chat: F,
                  onResolved: () => {
                  }
                }
              ) : null,
              z ? /* @__PURE__ */ i(
                Ii,
                {
                  question: z,
                  chat: F,
                  conversationId: oe,
                  onAnswered: w
                }
              ) : null
            ] }) : null,
            U ? /* @__PURE__ */ i(Ci, { plan: xi(U) }) : null,
            je.mountApprovals ? /* @__PURE__ */ i(si, { chat: F, turns: (j == null ? void 0 : j.turns) || de.turns }) : null,
            zn.length || he && he.length ? /* @__PURE__ */ i(Hi, { runs: zn, ledger: he }) : null,
            je.mountSubagents ? /* @__PURE__ */ i(
              oi,
              {
                chat: F,
                client: re,
                turns: (j == null ? void 0 : j.turns) || de.turns
              }
            ) : null,
            /* @__PURE__ */ d("div", { className: "nexus-chat__thread-row", children: [
              je.mountToolTimeline ? /* @__PURE__ */ i("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              $r ? /* @__PURE__ */ i("div", { style: et === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ i(
                Af,
                {
                  chat: F,
                  client: re,
                  contact: Ne,
                  conversationId: oe,
                  turns: (j == null ? void 0 : j.turns) || [],
                  streaming: (j == null ? void 0 : j.streaming) || de.streaming,
                  collapsed: Jl,
                  view: et,
                  autoStart: !0,
                  autoSpeak: et !== "background",
                  ttsEnabled: Te.tts,
                  idleTimeoutMs: R,
                  speakFallback: O,
                  chunkingConfig: L ?? void 0,
                  vrmEnabled: Te.companionVrm,
                  onView: kr,
                  onVoiceActive: (m) => u == null ? void 0 : u({ type: "voiceActive", active: m }),
                  onVoiceState: (m) => u == null ? void 0 : u({
                    type: "voiceState",
                    active: m.active,
                    muted: m.muted,
                    status: m.status,
                    title: je.title,
                    avatarUrl: (Ne == null ? void 0 : Ne.avatarUrl) || null,
                    errorMessage: m.errorMessage,
                    contactId: (Ne == null ? void 0 : Ne.id) ?? null,
                    agentId: (Ne == null ? void 0 : Ne.agentId) ?? (Ne == null ? void 0 : Ne.virtualEmployeeId) ?? null
                  })
                }
              ) }) : null,
              et === "background" || !$r ? /* @__PURE__ */ i(
                cr,
                {
                  turns: (j == null ? void 0 : j.turns) || de.turns,
                  streaming: (j == null ? void 0 : j.streaming) || de.streaming,
                  empty: ma ? /* @__PURE__ */ i(ma, {}) : je.empty,
                  chat: F,
                  conversationId: oe,
                  onOpenFile: _n,
                  historyHasMore: vt == null ? void 0 : vt.hasMore,
                  historyLoadingMore: vt == null ? void 0 : vt.loadingMore,
                  onLoadOlder: Zs,
                  speakingTurnId: qn.turnId,
                  autoVoice: qn.autoVoice,
                  onCancelSpeak: () => {
                    oe && St.cancelSpeech(oe);
                  },
                  onToggleAutoVoice: () => {
                    oe && St.setAutoVoice(oe, !qn.autoVoice);
                  },
                  onOpenVoiceSettings: ne
                }
              ) : null,
              /* @__PURE__ */ i(
                bi,
                {
                  tabs: $s,
                  activeTabId: Ds,
                  onSelectTab: Pn,
                  onCloseTab: ca
                }
              )
            ] }),
            Jn && p ? /* @__PURE__ */ i(
              ei,
              {
                gate: Ft,
                onSelectFunding: (m) => Mt((k) => Da(k, m))
              }
            ) : null,
            Jn ? /* @__PURE__ */ i(
              eg,
              {
                panel: j,
                models: Te.modelPicker ? Pe : [],
                modelsLoading: pn,
                selectedModelId: tt,
                onSelectModel: $t,
                reasoningLevels: Bt,
                reasoningEffort: Vn,
                onReasoningEffort: Rn,
                unavailable: le,
                nexusLogin: Y,
                effectiveModel: Kl,
                modelsError: Sr,
                chat: F,
                conversationId: oe
              }
            ) : null,
            Jn ? ga : null,
            Jn ? /* @__PURE__ */ i(
              Ja,
              {
                chat: F,
                contacts: de.contacts,
                conversationId: oe,
                contactId: zt,
                streaming: Pr,
                slots: s,
                sendQueue: Se.queue,
                threadKey: Se.threadKey,
                queueBannerText: Se.bannerText,
                queueCount: Se.queueCount,
                bypassFallback: Se.bypassFallback,
                onFlushQueue: Se.retry,
                onCancelQueue: Se.cancel,
                onQueued: Se.noteQueued,
                onNexusReply: Se.noteNexusReply,
                onTransportFailure: Se.noteTransportFailure,
                models: Pe,
                modelsLoading: pn,
                selectedModelId: tt,
                onSelectModel: $t,
                modelOverride: ta,
                reasoningEffort: Vn,
                reasoningLevels: Bt,
                onReasoningEffort: Rn,
                showModelPicker: Ld(),
                autoVoice: Wn,
                onToggleAutoVoice: sa,
                ttsEnabled: Te.tts,
                idleTimeoutMs: R,
                speakFallback: O,
                chunkingConfig: L ?? void 0,
                autoSpeak: et === "background" || !$r,
                voiceInterruptPolicy: P,
                textScaleDelta: Ze,
                onTextScaleDelta: aa,
                dictationEnabled: Te.dictation,
                dictationMethod: Fe.method,
                sttModelId: ((Sa = Fe.sttModel) == null ? void 0 : Sa.id) || ((Ta = Fe.sttModel) == null ? void 0 : Ta.modelRef) || null,
                sttLive: da,
                grantMissing: !!le,
                dictationNote: Fe.note,
                commandClient: re,
                onOpenFile: _n,
                hideCompact: !0,
                callsEnabled: Te.calls,
                onRegisterDraftSetter: Vs
              }
            ) : null
          ] })
        ] }),
        ue.showContactSheet && Ys ? /* @__PURE__ */ i(
          gf,
          {
            contact: Ys,
            chat: F,
            client: re,
            onClose: () => Q(null)
          }
        ) : null,
        /* @__PURE__ */ i(
          ep,
          {
            open: Dl,
            client: re,
            conversationId: oe,
            workspace: Ul,
            loading: $l,
            error: Bl,
            onClose: () => Mr(!1),
            onChanged: () => void Lr(),
            onError: (m) => Un(m),
            onOpenItem: (m) => _n({
              id: m.fileId || m.id,
              name: m.label || m.fileId || m.id,
              mimeType: m.mimeType,
              url: m.url || m.previewUrl || m.downloadUrl,
              downloadUrl: m.downloadUrl || m.url
            }),
            onUpload: () => {
              Mr(!1);
            }
          }
        ),
        Rl ? /* @__PURE__ */ d("div", { className: "nexus-chat__sheet", role: "dialog", "aria-label": "Chat options", children: [
          /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-handle" }),
          /* @__PURE__ */ d("fieldset", { className: "nexus-chat__dictation", children: [
            /* @__PURE__ */ i("legend", { children: "Voice input" }),
            /* @__PURE__ */ d("label", { children: [
              /* @__PURE__ */ i(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: Fe.method === "phone",
                  disabled: !qs,
                  onChange: () => Yn({ method: "phone", sttModelId: (Nt == null ? void 0 : Nt.sttModelId) || null })
                }
              ),
              "Phone"
            ] }),
            /* @__PURE__ */ d("label", { children: [
              /* @__PURE__ */ i(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: Fe.method === "model",
                  disabled: !Gn.length,
                  onChange: () => {
                    var m, k;
                    return Yn({
                      method: "model",
                      sttModelId: ((m = Fe.sttModel) == null ? void 0 : m.id) || ((k = Gn[0]) == null ? void 0 : k.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            Fe.method === "model" && Gn.length ? /* @__PURE__ */ i(
              "select",
              {
                "aria-label": "Speech model",
                value: ((Aa = Fe.sttModel) == null ? void 0 : Aa.id) || "",
                onChange: (m) => Yn({ method: "model", sttModelId: m.target.value || null }),
                children: Gn.map((m) => /* @__PURE__ */ i("option", { value: m.id || m.modelRef, children: m.label || m.id }, m.id || m.modelRef))
              }
            ) : null,
            /* @__PURE__ */ d("label", { children: [
              /* @__PURE__ */ i(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: Fe.method === "direct",
                  disabled: !qa(ua),
                  onChange: () => Yn({ method: "direct", sttModelId: (Nt == null ? void 0 : Nt.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            Fe.note ? /* @__PURE__ */ i("p", { className: "nexus-chat__hint", children: Fe.note }) : null
          ] }),
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => js(!0), children: "Avatar config" }),
          Ne ? /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => void Vl(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => Mr(!0), children: "Workspace" }),
          Te.modelPicker ? /* @__PURE__ */ i(
            fr,
            {
              models: Pe,
              value: tt,
              loading: pn,
              onChange: $t
            }
          ) : null,
          /* @__PURE__ */ i(
            Jf,
            {
              panel: j,
              chat: F,
              client: re,
              conversationId: oe,
              voiceCostMinor: ot,
              voiceCostCurrency: It
            }
          ),
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => Ps(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ i(
          dp,
          {
            open: Ol,
            onClose: () => js(!1),
            client: re,
            isAdmin: y,
            currentUserId: v
          }
        ),
        /* @__PURE__ */ i(
          zi,
          {
            open: Qt,
            mode: "agent",
            contacts: de.contacts,
            allowName: !0,
            saving: wt,
            error: _t,
            onClose: () => _e(!1),
            onSelect: (m) => void Wl(m)
          }
        ),
        /* @__PURE__ */ i(
          zi,
          {
            open: Re,
            mode: "dm",
            contacts: de.contacts,
            allowName: !0,
            resumableContactIds: qt,
            saving: wt,
            error: _t,
            onClose: () => Et(!1),
            onSelect: (m) => void zl(m)
          }
        ),
        /* @__PURE__ */ i(
          Tp,
          {
            open: De,
            contacts: de.contacts,
            saving: wt,
            error: _t,
            inviteToken: gt == null ? void 0 : gt.token,
            inviteExpiresAt: gt == null ? void 0 : gt.expiresAt,
            onCancel: () => {
              lt(!1), yt(null), He(null);
            },
            onDone: () => {
              lt(!1), yt(null);
            },
            onSubmit: (m) => void Hl(m)
          }
        )
      ]
    }
  );
}
const Rt = {
  width: 760,
  height: 700,
  minWidth: 360,
  minHeight: 420,
  maxWidthRatio: 0.94,
  maxHeightRatio: 0.9,
  splitRatio: 0.5
};
function ht(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function El(e, t, n, r, s, a) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const o = ht(e, n, window.innerWidth * s), l = ht(t, r, window.innerHeight * a);
  return {
    x: Math.max(8, window.innerWidth - o - 20),
    y: Math.max(8, window.innerHeight - l - 84),
    width: o,
    height: l
  };
}
function lg(e, t, n, r, s) {
  const a = El(Rt.width, Rt.height, t, n, r, s);
  if (!e) return a;
  const o = ht(Number(e.width) || a.width, t, typeof window > "u" ? a.width : window.innerWidth * r), l = ht(Number(e.height) || a.height, n, typeof window > "u" ? a.height : window.innerHeight * s), c = ht(Number(e.x) || a.x, 8, typeof window > "u" ? a.x : Math.max(8, window.innerWidth - o - 8)), u = ht(Number(e.y) || a.y, 8, typeof window > "u" ? a.y : Math.max(8, window.innerHeight - l - 8));
  return { x: c, y: u, width: o, height: l };
}
function Pg({
  title: e = "Nexus chat",
  storageKey: t = "nexus-chat-widget-shell-v1",
  defaultMode: n = "floating",
  defaultWidth: r = Rt.width,
  defaultHeight: s = Rt.height,
  minWidth: a = Rt.minWidth,
  minHeight: o = Rt.minHeight,
  maxWidthRatio: l = Rt.maxWidthRatio,
  maxHeightRatio: c = Rt.maxHeightRatio,
  splitRatio: u = Rt.splitRatio,
  onModeChange: f,
  ...h
}) {
  const [y, v] = I(!1), [b, p] = I(n), [N, g] = I(
    () => El(r, s, a, o, l, c)
  ), [S, x] = I(() => ht(u, 0.22, 0.7)), [_, C] = I(null), T = J(null);
  W(() => {
    try {
      const w = localStorage.getItem(t);
      if (!w) return;
      const P = JSON.parse(w);
      (P.mode === "floating" || P.mode === "split") && p(P.mode), P.layout && g(lg(P.layout, a, o, l, c)), typeof P.splitRatio == "number" && x(ht(P.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, a, o, l, c]), W(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: b, layout: N, splitRatio: S }));
    } catch {
    }
  }, [t, b, N, S]);
  const q = ae(
    (w) => {
      p(w), f == null || f(w);
    },
    [f]
  ), z = ae(
    (w, P) => {
      P.preventDefault(), T.current = {
        startX: P.clientX,
        startY: P.clientY,
        startLayout: N,
        startRatio: S
      }, C(w);
    },
    [N, S]
  );
  W(() => {
    if (!_) return;
    const w = (R) => {
      const O = T.current;
      if (!O || typeof window > "u") return;
      const L = R.clientX - O.startX, A = R.clientY - O.startY;
      _ === "move" ? g((B) => ({
        ...B,
        x: ht(O.startLayout.x + L, 8, Math.max(8, window.innerWidth - B.width - 8)),
        y: ht(O.startLayout.y + A, 8, Math.max(8, window.innerHeight - B.height - 8))
      })) : _ === "resize" ? g((B) => ({
        ...B,
        width: ht(O.startLayout.width + L, a, window.innerWidth * l),
        height: ht(O.startLayout.height + A, o, window.innerHeight * c)
      })) : _ === "split" && x(ht(O.startRatio - L / window.innerWidth, 0.22, 0.7));
    }, P = () => C(null);
    return window.addEventListener("pointermove", w), window.addEventListener("pointerup", P), () => {
      window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", P);
    };
  }, [_, a, o, l, c]);
  const U = ge(
    () => b === "split" ? { width: `${S * 100}%` } : { left: N.x, top: N.y, width: N.width, height: N.height },
    [b, S, N]
  );
  return /* @__PURE__ */ d("div", { className: "nexus-chat-widget-shell", "data-mode": b, children: [
    /* @__PURE__ */ i(
      "button",
      {
        className: "nexus-chat-widget-shell__fab",
        type: "button",
        title: y ? "Close Nexus chat" : "Nexus chat",
        onClick: () => v((w) => !w),
        children: y ? "×" : "💬"
      }
    ),
    y ? /* @__PURE__ */ d(
      "div",
      {
        className: `nexus-chat-widget-shell__panel nexus-chat-widget-shell__panel--${b}`,
        style: U,
        children: [
          /* @__PURE__ */ d(
            "div",
            {
              className: "nexus-chat-widget-shell__bar",
              onPointerDown: (w) => {
                b === "floating" && z("move", w);
              },
              children: [
                /* @__PURE__ */ i("strong", { children: e }),
                /* @__PURE__ */ i(
                  "button",
                  {
                    type: "button",
                    title: b === "split" ? "Float the chat" : "Split screen",
                    onClick: () => q(b === "split" ? "floating" : "split"),
                    children: b === "split" ? "Float" : "Split"
                  }
                ),
                /* @__PURE__ */ i("button", { type: "button", title: "Close", onClick: () => v(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ i("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ i(og, { ...h }) }),
          b === "floating" ? /* @__PURE__ */ i(
            "div",
            {
              className: "nexus-chat-widget-shell__resize",
              title: "Resize",
              onPointerDown: (w) => z("resize", w)
            }
          ) : /* @__PURE__ */ i(
            "div",
            {
              className: "nexus-chat-widget-shell__split-handle",
              title: "Resize split",
              onPointerDown: (w) => z("split", w)
            }
          )
        ]
      }
    ) : null
  ] });
}
async function cg(e) {
  try {
    const t = await import(
      /* webpackChunkName: "nexus-wake-word" */
      "@nexus/wake-word"
    );
    if (typeof t.createWakeWordEngine != "function") return null;
    const n = e.engine === "custom_sample" || e.engine === "external" ? e.engine : "builtin";
    return t.createWakeWordEngine(
      { builtin: e.builtin, customSample: e.customSample },
      n
    ) || null;
  } catch {
    return null;
  }
}
async function Lg() {
  return !!await cg({});
}
const eo = gs("nexus-chat-react");
function Ug({ subjectId: e, initial: t, onSave: n }) {
  var l;
  const r = ge(
    () => lr(eo.get(e), t || { v: 1 }),
    [e, t]
  ), [s, a] = I(r), o = (c) => {
    a((u) => lr(u, { ...c, v: 1 }));
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__admin", style: { padding: 12, display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ i("h3", { style: { margin: 0 }, children: "Avatar presence" }),
    /* @__PURE__ */ d("label", { children: [
      "VRM URL",
      /* @__PURE__ */ i(
        "input",
        {
          className: "nexus-chat__input",
          value: s.vrmUrl || "",
          onChange: (c) => o({ vrmUrl: c.target.value || null })
        }
      )
    ] }),
    /* @__PURE__ */ d("label", { children: [
      "Gesture manifest URL",
      /* @__PURE__ */ i(
        "input",
        {
          className: "nexus-chat__input",
          value: s.gestureManifestUrl || "",
          onChange: (c) => o({ gestureManifestUrl: c.target.value || null })
        }
      )
    ] }),
    /* @__PURE__ */ d("label", { children: [
      "Default mood",
      /* @__PURE__ */ i(
        "input",
        {
          className: "nexus-chat__input",
          value: s.defaultMood || "",
          onChange: (c) => o({ defaultMood: c.target.value || null })
        }
      )
    ] }),
    /* @__PURE__ */ d("label", { children: [
      "Voice id",
      /* @__PURE__ */ i(
        "input",
        {
          className: "nexus-chat__input",
          value: s.voiceId || s.fishVoiceId || "",
          onChange: (c) => o({ voiceId: c.target.value || null, fishVoiceId: c.target.value || null })
        }
      )
    ] }),
    /* @__PURE__ */ d("label", { style: { display: "flex", gap: 8, alignItems: "center" }, children: [
      /* @__PURE__ */ i(
        "input",
        {
          type: "checkbox",
          checked: ((l = s.settings) == null ? void 0 : l.lip_sync_enabled) !== !1,
          onChange: (c) => o({ settings: { ...s.settings, lip_sync_enabled: c.target.checked } })
        }
      ),
      "Lip-sync enabled"
    ] }),
    /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__btn--primary",
        onClick: () => {
          const c = { ...s, v: 1 };
          eo.set(e, c), n == null || n(c, oo(c));
        },
        children: "Save presence"
      }
    ),
    /* @__PURE__ */ i("p", { style: { fontSize: 12, color: "var(--nx-chat-muted)", margin: 0 }, children: "Persists locally and emits a profile patch (`presence` + `vrmUrl` / `avatar3dUrl`) for existing update commands. Portal ClusterEditor reads the same fields." })
  ] });
}
function ug(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function $g({
  items: e,
  loading: t,
  error: n,
  onOpenPopup: r,
  onOpenItem: s,
  onRemoveItem: a
}) {
  return !e.length && !t && !n ? null : /* @__PURE__ */ d("div", { className: "nexus-chat__workspace-strip", role: "region", "aria-label": "Workspace", children: [
    /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__workspace-label", onClick: r, children: "Workspace" }),
    t ? /* @__PURE__ */ i("span", { className: "nexus-chat__muted", children: "…" }) : null,
    n ? /* @__PURE__ */ i("span", { className: "nexus-chat__error", children: n }) : null,
    e.map((o) => /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__workspace-chip",
        title: o.label || o.fileId || o.id,
        onClick: () => s(o),
        children: [
          /* @__PURE__ */ i("span", { "aria-hidden": !0, children: ug(o) }),
          /* @__PURE__ */ i("span", { className: "nexus-chat__workspace-name", children: o.label || o.fileId || o.id }),
          /* @__PURE__ */ i(
            "span",
            {
              className: "nexus-chat__workspace-remove",
              role: "button",
              tabIndex: 0,
              onClick: (l) => {
                l.stopPropagation(), a(o);
              },
              onKeyDown: (l) => {
                (l.key === "Enter" || l.key === " ") && (l.preventDefault(), l.stopPropagation(), a(o));
              },
              children: "×"
            }
          )
        ]
      },
      o.id
    ))
  ] });
}
function sr() {
  return `chat-cache-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
const dg = 15e3;
function Bg(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((a) => {
    const o = t.get(a.requestId);
    o && (t.delete(a.requestId), clearTimeout(o.timer), o.resolve(a));
  }), r = (a) => new Promise((o) => {
    const l = setTimeout(() => {
      t.has(a.requestId) && (t.delete(a.requestId), o({ type: "chatCacheResult", requestId: a.requestId, ok: !1 }));
    }, dg);
    t.set(a.requestId, { resolve: o, timer: l });
    try {
      e.send(a);
    } catch {
      clearTimeout(l), t.delete(a.requestId), o({ type: "chatCacheResult", requestId: a.requestId, ok: !1 });
    }
  });
  return {
    async get(a) {
      const o = await r({ type: "chatCacheRequest", requestId: sr(), op: "get", key: a });
      return o.ok && typeof o.value == "string" ? o.value : null;
    },
    async set(a, o) {
      await r({ type: "chatCacheRequest", requestId: sr(), op: "set", key: a, value: o });
    },
    async delete(a) {
      await r({ type: "chatCacheRequest", requestId: sr(), op: "delete", key: a });
    },
    async keys() {
      const a = await r({ type: "chatCacheRequest", requestId: sr(), op: "keys" });
      return a.ok && Array.isArray(a.keys) ? a.keys : [];
    },
    dispose() {
      n();
      for (const [, a] of t) clearTimeout(a.timer);
      t.clear();
    }
  };
}
const to = [
  {
    name: "anx.page.search",
    description: "Search the app screens by title or summary. Returns paths and titles; call anx.page.navigate to open one.",
    parameters: {
      type: "object",
      properties: {
        query: { type: "string", description: "Free-text screen query" },
        limit: { type: "number", description: "Max hits (default 10)" }
      },
      required: ["query"]
    }
  },
  {
    name: "anx.page.navigate",
    description: "Open an app screen by path. Ask the user with ask_user_choice first unless they already asked to go there.",
    parameters: {
      type: "object",
      properties: { path: { type: "string" } },
      required: ["path"]
    }
  },
  {
    name: "anx.page.understand",
    description: "Load the instructions and available tools for the CURRENT app screen. Call before guiding or acting on it.",
    parameters: { type: "object", properties: {}, required: [] }
  }
];
function Dg(e) {
  const t = () => {
    var r;
    return ((r = e.getScreen()) == null ? void 0 : r.tools) || [];
  }, n = new Set(to.map((r) => r.name));
  return {
    schemas() {
      const r = /* @__PURE__ */ new Map();
      for (const s of [...to, ...t()])
        r.set(s.name, s);
      return [...r.values()];
    },
    canExecute(r) {
      return n.has(r) ? !0 : t().some((s) => s.name === r) && typeof e.runHostTool == "function";
    },
    async execute(r, s) {
      if (r === "anx.page.search") return hg(e.getSitemap(), s);
      if (r === "anx.page.understand") return mg(e.getScreen());
      if (r === "anx.page.navigate") {
        const a = String(s.path || "").trim();
        return a ? e.navigate ? (await e.navigate(a), { ok: !0, path: a, navigated: !0 }) : { ok: !1, error: "navigation is not available in this host" } : { ok: !1, error: "path is required" };
      }
      return e.runHostTool ? e.runHostTool(r, s || {}) : { ok: !1, error: `Unknown page tool: ${r}` };
    },
    pointer() {
      const r = e.getScreen();
      return r != null && r.path ? {
        path: r.path,
        prompt: r.instructions ? `Current app screen: ${r.title} (${r.path}). ${r.instructions}` : `Current app screen: ${r.title} (${r.path}).`
      } : null;
    }
  };
}
function hg(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((a) => ({ page: a, score: fg(a, n) })).filter((a) => a.score > 0).sort((a, o) => o.score - a.score).slice(0, r).map((a) => a.page) } : { ok: !1, hits: [] };
}
function fg(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), s = (e.summary || "").toLowerCase();
  let a = 0;
  return (n === t || r === t) && (a += 100), n.includes(t) && (a += 40), r.includes(t) && (a += 25), s.includes(t) && (a += 10), a;
}
function mg(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function Og() {
  let e = [];
  return {
    list: () => [...e],
    enqueue(t) {
      const n = `q_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      return e = [
        ...e,
        {
          id: n,
          text: t.text,
          attachmentRefs: t.attachmentRefs,
          modelOverride: t.modelOverride,
          createdAt: Date.now()
        }
      ], n;
    },
    remove(t) {
      e = e.filter((n) => n.id !== t);
    },
    markError(t, n) {
      e = e.map((r) => r.id === t ? { ...r, lastError: n } : r);
    }
  };
}
function jg(e) {
  const t = e.fetchFn || fetch;
  let n = { ...e.identity }, r = e.apiBaseUrl.replace(/\/$/, "");
  return {
    async send(s, a) {
      const o = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `req_${Date.now()}_${Math.random().toString(36).slice(2)}`, l = {
        command: s,
        requestId: o,
        payload: a || {},
        identity: {
          userId: n.userId || void 0,
          orgId: n.orgId || void 0,
          role: n.role || void 0,
          deviceId: n.deviceId || void 0,
          token: n.token
        },
        responseExpected: !0,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }, c = pg() ? await yg(l) : await gg(t, r, n.token, l), u = Number(c.responseCode ?? c.status ?? 0), f = c.responseObject ?? c.data ?? c;
      return {
        ok: u >= 200 && u < 300,
        data: f,
        responseCode: u,
        responseObject: f,
        message: typeof c.message == "string" ? c.message : void 0,
        authorizationRequired: !!c.authorizationRequired,
        authRequestId: c.authRequestId
      };
    },
    updateAuth(s) {
      s.apiBaseUrl && (r = s.apiBaseUrl.replace(/\/$/, "")), s.identity && (n = { ...n, ...s.identity });
    },
    ...e.fetchAudio ? { fetchAudio: e.fetchAudio } : {}
  };
}
function pg() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function gg(e, t, n, r) {
  const s = await e(`${t}/command`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${n}`
    },
    body: JSON.stringify(r)
  }), a = await s.json().catch(() => ({}));
  return a.responseCode == null && (a.responseCode = s.status), a;
}
function yg(e) {
  const t = String(e.requestId || "");
  return new Promise((n, r) => {
    var o;
    const s = window.setTimeout(() => {
      window.removeEventListener("message", a), r(new Error("Chat command timed out"));
    }, 2e4), a = (l) => {
      const c = l.data;
      !c || c.type !== "commandResult" || c.requestId !== t || (window.clearTimeout(s), window.removeEventListener("message", a), c.error ? r(new Error(c.error)) : n(c.json || {}));
    };
    window.addEventListener("message", a), (o = window.ReactNativeWebView) == null || o.postMessage(
      JSON.stringify({
        type: "regionCommand",
        requestId: t,
        command: e.command,
        payload: e.payload,
        identity: e.identity
      })
    );
  });
}
export {
  Xf as AdminRoutes,
  si as ApprovalsStrip,
  Ii as AskUserChoiceWidget,
  cd as CHAT_MARKDOWN_ROOT_CLASS,
  Lt as CachedAvatarImage,
  gd as CheckBackCard,
  wi as ClientToolGrantCard,
  Ja as Composer,
  dp as ConfigSheet,
  gf as ContactActionSheet,
  ld as ContactList,
  Wg as DEFAULT_FEATURES,
  $u as DEFAULT_REACT_FEATURES,
  Pu as DEFAULT_THEME,
  Si as DataAccessPromptCard,
  yd as ExplainActionChip,
  nl as FALLBACK_VOICE_VRM,
  bi as FileViewer,
  ei as FundingQuickSelect,
  Yh as GuestContinue,
  to as HOST_GENERIC_PAGE_TOOLS,
  qu as HOST_PREFILL_TEXT_MAX,
  Lm as HTML_PURIFY_CONFIG,
  Um as HTML_VIEWER_CSP,
  fr as ModelPicker,
  hi as ModelPickerRow,
  og as NexusChatApp,
  Pg as NexusChatWidgetShell,
  Le as PREVIEW_KIND,
  _i as PendingPauseCardView,
  Mg as PermissionElevationCard,
  wl as PermissionElevationDock,
  Vi as PermissionSummaryCard,
  Ci as PlanCardView,
  vd as PrecedentUsedChip,
  Ug as PresenceStudio,
  Mf as RoomsPanel,
  Ei as ScaRequiredBanner,
  Jf as SpendChip,
  oi as SubAgentsStrip,
  oh as TTS_DIALOG_TEST_PHRASE,
  cr as ThreadView,
  bd as ToolTimelineRow,
  Mo as TtsSettingsDialog,
  Tg as UNTITLED_CONVERSATION_LABEL,
  nn as UsageBars,
  hp as VoiceActivityIcon,
  zg as VoiceActivityStore,
  xf as VoiceAvatarCanvas,
  Af as VoiceLayout,
  If as WAKE_NOT_AUTH_COPY,
  Sf as WakeMicIndicator,
  Hi as WorkingOnStrip,
  ep as WorkspacePopup,
  $g as WorkspaceStrip,
  rd as applyClientToolsProps,
  sd as applyPageToolsProp,
  Uu as applyThemeToElement,
  nd as applyToolsProps,
  Vd as blobToInlineAudio,
  Pm as buildModelOverride,
  Hg as buildPermissionSummary,
  Vg as buildWorkingOnSummary,
  Yf as contextUsagePercent,
  Ko as conversationTitleOf,
  Du as coreFeaturesFromReact,
  ah as createAutoSpeakQueue,
  mo as createHostBridge,
  Dg as createHostPageTools,
  Kg as createNexusChat,
  Gg as createPresenceStore,
  jg as createRegionCommandClient,
  Og as createSendQueue,
  Yg as createVoiceModeState,
  Bg as createWebViewChatCacheAdapter,
  Km as detectPreviewKind,
  Ju as drainStashedHostMessages,
  yf as embodimentLipSyncEnabled,
  Jg as explainHasReason,
  Xg as explainInputFromRun,
  Qg as explainLastAction,
  Zg as findChatContact,
  li as formatContextTokensLabel,
  pl as hostingBadges,
  ki as isDataAccessAppForbidden,
  id as isPictureCatalogAsset,
  kg as listenWindowMessages,
  ho as loadConversationHistory,
  Rm as loadPickerModels,
  cg as loadWakeEngine,
  ey as maskAudience,
  Am as mergeEntitledModelsForPicker,
  ty as mergeParticipantPresenceV1,
  xm as mergePickerModels,
  Bu as mergeReactFeatures,
  ny as modeLabel,
  Dm as normalizeSheetView,
  th as normalizeVoiceInterruptPolicy,
  Nn as openContactThread,
  zu as parseHostMessage,
  ry as parseModeChangedEvent,
  sy as parseParticipantPresenceV1,
  ay as parsePendingPauseCard,
  iy as parsePlanCard,
  oy as parsePlanPointer,
  ly as parseUserChoiceQuestion,
  Eg as pendingElevationPrompt,
  kl as pendingElevationPrompts,
  cy as permissionSummaryIsEmpty,
  Ni as planDataAccessResponse,
  xi as planFromPointer,
  uy as planProgressLabel,
  tl as playAssistantEmbodiment,
  ti as playSessionRoutine,
  Ag as policyBadges,
  Ng as readAutoVoice,
  Zo as readEmbodimentProfile,
  dy as readPresenceFromProfile,
  Nf as readWakeWordConfig,
  Rg as removeElevationPrompt,
  dd as renderChatMarkdown,
  Bm as renderMarkdown,
  el as resolveEmbodimentFace,
  Cr as resolveModelProvider,
  hs as sanitizeHtml,
  Ss as sanitizeProviderIconUrl,
  rh as shouldClearQueueOnSend,
  nh as shouldStopOnSend,
  ad as sortContactsForList,
  To as spokenTurnKey,
  Hd as startMicCapture,
  Yu as stashHostMessage,
  Uf as subAgentChipLabel,
  hy as summarizeArgs,
  Lf as summarizeSubAgentChip,
  Lu as themeToCssVars,
  bf as unplayedAssistantTurns,
  cp as unwrapElevationList,
  Pi as upsertElevationPrompt,
  ju as useChatPanel,
  uo as useChatState,
  Ou as useCompanionState,
  fy as useModeTransition,
  gr as useVoiceActivity,
  my as voiceActivityStore,
  Lg as wakeEngineAvailable,
  wf as wakeIndicatorFacts,
  Cf as wakeIndicatorView,
  kf as wakeToggleVisible,
  Ri as withElevationResumeBinding,
  py as workingOnRunsFromTurns,
  Pf as worstSubAgentStatus,
  vi as wrapSanitizedHtmlDocument,
  Sg as writeAutoVoice,
  gy as writePresenceIntoProfilePatch
};
//# sourceMappingURL=index.mjs.map
