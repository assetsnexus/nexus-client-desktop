import { jsx as i, Fragment as cn, jsxs as d } from "react/jsx-runtime";
import { useSyncExternalStore as Zi, useRef as G, useState as I, useEffect as q, useCallback as ae, useLayoutEffect as eo, useMemo as _e, useId as Gl } from "react";
import { DEFAULT_FEATURES as Yl, createOutgoingSendQueue as Jl, createOutgoingQueueMetrics as Xl, StreamEndpointResolver as Ql, subscribeConversationActivity as Zl, sessionListPresence as ec, outgoingThreadKey as tc, fallbackTransportSelected as nc, shouldHoldOutgoingForNexus as rc, outgoingQueueBannerText as ac, reduceReachLatch as Jn, flushOutgoingMessages as sc, shouldAutoFlushOutgoing as ic, voiceActivityStore as It, findChatContact as _n, buildContactThreadIndex as oc, conversationHighlightsAgent as ha, partitionTimelineRuns as lc, selectPromotedCheckBackRun as cc, parseScheduleCheckBackResult as uc, isCheckBackOverdue as Ms, isScheduleCheckBackTool as to, isCheckBackWaiting as dc, checkBackRemainingMs as hc, isCheckBackTriggerSettledError as fc, formatCheckBackCountdown as mc, explainLastAction as pc, parsePrecedentUse as gc, parseMediaImages as yc, presentToolRunRow as bc, explainHasReason as vc, explainInputFromRun as _c, isVoiceBubble as xc, isPostedFromVoice as Ic, filterSttModelsForPicker as fa, modelHasSttCapability as Rs, DictationFailure as Et, micFailureCode as Cc, DEFAULT_SPEECH_CHUNKING_CONFIG as kc, hashContent as wc, splitSpeechChunks as Nc, nextSpeechChunk as Sc, parseMentions as Ac, isRetryableOutgoingFailure as Tc, latestUnsentUserTurnId as Ec, decideDictationCapture as Ur, createLiveSttSession as Mc, connectLiveSttWebSocket as Rc, transcribeOrNull as Pc, transcriptionFailureCode as Lc, uploadOptsForChatFileDestination as Uc, fundingQuickSelectModel as $c, guestContinuePresentation as Bc, UNTITLED_CONVERSATION_LABEL as Dc, resolveConversationLabel as no, ownerMarkUrl as Oc, parseOwnerAttribution as Fc, conversationPartnerNameOf as jc, createPresenceStore as ma, createVoiceModeState as qc, readPresenceFromProfile as Wc, createSpeakTurnController as zc, collectSubAgentRuns as Hc, visibleSubAgentStripRuns as Kc, isActiveSubAgentStripStatus as Vc, messageAgentRun as Gc, getAgentRun as Yc, cancelAgentRun as Jc, resumeAgentRun as Xc, pauseAgentRun as Qc, usageBarModel as pa, HOSTING_BADGE_LABELS as Zc, DATA_POLICY_BADGE_LABELS as $r, modelPriceSymbols as eu, chatModelPriceLevel as tu, isChatAgentPickerModel as nu, modeLabel as xn, planProgressLabel as ru, mergeParticipantPresenceV1 as sr, writePresenceIntoProfilePatch as ro, resolveConversationListMode as au, parseHighlightAgentId as su, buildWorkingOnSummary as iu, buildPermissionSummary as ao, threadEmptyLabel as ou, resolveDisplayAvatar as lu, lockedAgentVisibleName as cu, contextUsageModel as uu, parseLockedAgent as du, createNexusChat as hu, initialFundingGate as fu, createAgentAccessClient as mu, applyAccessDecision as pu, applyTurnFailure as gu, resolveReasoningEffortLevels as yu, workingOnRunsFromTurns as bu, isUnreachableLabel as vu, filterConversationsForLockedAgent as Ps, listAudioModels as _u, modelSupportsSttStream as xu, permissionSummaryIsEmpty as Ls, selectFunding as Us, sessionErrorAfterFailure as Iu } from "@nexus/chat-core";
import { DEFAULT_FEATURES as Pg, VoiceActivityStore as Lg, buildPermissionSummary as Ug, buildWorkingOnSummary as $g, createNexusChat as Bg, createPresenceStore as Dg, createVoiceModeState as Og, explainHasReason as Fg, explainInputFromRun as jg, explainLastAction as qg, findChatContact as Wg, maskAudience as zg, mergeParticipantPresenceV1 as Hg, modeLabel as Kg, parseModeChangedEvent as Vg, parseParticipantPresenceV1 as Gg, parsePendingPauseCard as Yg, parsePlanCard as Jg, parsePlanPointer as Xg, parseUserChoiceQuestion as Qg, permissionSummaryIsEmpty as Zg, planProgressLabel as ey, readPresenceFromProfile as ty, summarizeArgs as ny, useModeTransition as ry, voiceActivityStore as ay, workingOnRunsFromTurns as sy, writePresenceIntoProfilePatch as iy } from "@nexus/chat-core";
import { shouldPersistAssetUrl as $s, fetchCachedPictureObjectUrl as Cu } from "@nexus/character-kit/asset-cache";
import { marked as ga } from "marked";
import so from "dompurify";
const ku = {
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
}, Bs = {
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
function wu(e = {}) {
  const t = { ...ku, ...e }, n = {};
  for (const r of Object.keys(Bs)) {
    const a = t[r];
    a != null && a !== "" && (n[Bs[r]] = String(a));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function Nu(e, t = {}) {
  const n = wu(t);
  for (const [r, a] of Object.entries(n))
    e.style.setProperty(r, a);
}
const Su = {
  ...Yl,
  adminPanels: !1
};
function Au(e) {
  return { ...Su, ...e || {} };
}
function Tu(e) {
  const { adminPanels: t, ...n } = e;
  return n;
}
function io(e) {
  return Zi(
    (t) => e.subscribe(t),
    () => e.getState(),
    () => e.getState()
  );
}
function Eu(e) {
  return Zi(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function Mu(e) {
  const t = io(e), n = t.panels[t.activePanelIndex] || null;
  return { state: t, panel: n };
}
const Br = {
  info: (e, t) => {
    console.info(e, t);
  },
  warn: (e, t) => {
    console.warn(e, t);
  }
};
function Ru(e) {
  var J;
  const t = G(null);
  t.current || (t.current = Jl());
  const n = t.current, r = G(Xl({ logger: Br })), [a, s] = I(0), [o, l] = I("disconnected"), [c, u] = I(!1), [h, m] = I(!1), y = G(!1), _ = G(!1), b = () => s((le) => le + 1), {
    chat: p,
    client: w,
    conversationId: g,
    contactId: N,
    contactStatus: x,
    streaming: v,
    nexusUnavailable: S,
    fallbackTransport: A
  } = e;
  q(() => (u(p.hasLiveStream()), p.subscribe(() => {
    u(p.hasLiveStream());
  })), [p]);
  const W = G(e.onInboxEvent);
  W.current = e.onInboxEvent, q(() => {
    if (!(w != null && w.send)) return;
    const le = new Ql();
    return Zl({
      client: w,
      streamResolver: le,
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
        var fe;
        return (fe = W.current) == null ? void 0 : fe.call(W, ie);
      },
      onConnectionStatus: (ie) => l(ie)
    });
  }, [p, w]);
  const z = ec({
    contactStatus: x,
    activityConnectionStatus: o,
    liveStreamConnected: c
  }), j = tc({ conversationId: g, contactId: N }), k = S || nc(A), P = rc({
    hostUnavailable: k,
    presence: z,
    nexusReplyDelivered: h
  }), R = n.listForThread(j), D = ac({
    count: R.length,
    lastError: (J = R[0]) == null ? void 0 : J.lastError,
    presence: z,
    nexusReplyDelivered: h
  }), $ = ae(() => {
    m((le) => Jn(le, { type: "nexus_reply" })), y.current = !1;
  }, []), T = ae(() => {
    let le = !1;
    try {
      le = p.hasLiveStream();
    } catch {
      le = !1;
    }
    m((ie) => Jn(ie, { type: "transport_failure", liveStreamConnected: le }));
  }, [p]), O = ae(
    async (le) => {
      if (_.current) return;
      const ie = n.listForThread(j);
      if (ie.length) {
        _.current = !0;
        try {
          if (await sc({
            items: ie,
            reason: le,
            threadKey: j,
            metrics: r.current,
            logger: Br,
            shouldSend: (ve) => n.list().some((xe) => xe.id === ve.id),
            send: async (ve) => {
              const xe = await p.sendMessage(ve.text, {
                conversationId: g || void 0,
                contactId: N || void 0,
                attachments: ve.attachmentRefs,
                ...ve.modelOverride ? { modelOverride: ve.modelOverride } : {},
                ...ve.reasoningEffort ? { reasoningEffort: ve.reasoningEffort } : {},
                bypassFallback: !0
              });
              return xe.ok && xe.transport !== "fallback" && m((ne) => Jn(ne, { type: "nexus_reply" })), xe;
            },
            onSent: (ve) => n.remove(ve.id),
            onFailed: (ve, xe) => n.markError(ve.id, xe)
          }) === "failed") {
            let ve = !1;
            try {
              ve = p.hasLiveStream();
            } catch {
              ve = !1;
            }
            m(
              (xe) => Jn(xe, { type: "transport_failure", liveStreamConnected: ve })
            );
          }
        } finally {
          _.current = !1, b();
        }
      }
    },
    [p, N, g, n, j]
  );
  q(() => {
    if (!(z === "online" || h)) {
      y.current = !1;
      return;
    }
    ic({
      pending: n.listForThread(j).length,
      streaming: v,
      presence: z,
      nexusReplyDelivered: h,
      flushAttempted: y.current
    }) && (y.current = !0, O("auto"));
  }, [O, h, z, n, a, v, j]);
  const V = ae(() => {
    y.current = !0, O("manual");
  }, [O]), K = ae(() => {
    const le = n.cancelThread(j);
    if (!le.length) {
      Br.warn("outgoing_queue_cancel_empty", { threadKey: j });
      return;
    }
    const ie = le.map((fe) => fe.localTurnId).filter((fe) => !!fe);
    ie.length && p.discardLocalUnsentTurns(ie), r.current.record("cancelled", le.length), b();
  }, [p, n, j]), oe = ae(() => {
    r.current.record("enqueued"), b();
  }, []);
  return {
    queue: n,
    revision: a,
    queueCount: R.length,
    bannerText: D,
    // Holding for Nexus is the only reason to skip the host fallback.
    // A missing grant does not. The queue flush retries Nexus on its own.
    bypassFallback: P,
    presence: z,
    nexusReplyDelivered: h,
    threadKey: j,
    retry: V,
    cancel: K,
    noteNexusReply: $,
    noteTransportFailure: T,
    noteQueued: oe
  };
}
function fr(e, t = It) {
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
  return q(() => e ? (r(t.getState(e)), t.subscribe((s) => {
    s.conversationId === e && r(t.getState(e));
  })) : void 0, [e, t]), n;
}
async function kn(e, t, n, r) {
  const a = n || _n(e.getState().contacts, t) || { id: t };
  if (r != null && r.forceNew && typeof e.openContact == "function") {
    const c = (await e.openContact(t, { forceNew: !0 })).conversationId || null;
    return c && (e.rehydrateTurns([], { conversationId: c, detachStream: !0 }), await e.streamInit({ conversationId: c, contactId: a.id })), { conversationId: c, created: !0 };
  }
  if (typeof e.openLatest == "function") {
    const l = await e.openLatest(a), c = l.conversationId || null;
    if (c) {
      try {
        if (typeof e.loadThreadHistory == "function")
          await e.loadThreadHistory(c, { limit: 50 });
        else {
          const u = await e.listMessages(c, { limit: 50 });
          e.rehydrateTurns(
            u.map((h) => ({
              id: h.id,
              role: String(h.role || "assistant"),
              content: String(h.content ?? h.text ?? ""),
              toolCalls: Array.isArray(h.toolCalls) ? h.toolCalls : void 0,
              attachments: h.attachments,
              createdAt: h.createdAt || null,
              senderId: h.senderId || null,
              senderName: h.senderName || null
            })),
            { conversationId: c, detachStream: !0 }
          );
        }
      } catch {
        e.rehydrateTurns([], { conversationId: c, detachStream: !0 });
      }
      await e.streamInit({ conversationId: c, contactId: a.id }), e.observeSubAgents({ conversationId: c });
      try {
        await e.attachLiveGeneration({ conversationId: c });
      } catch {
      }
    }
    return { conversationId: c, created: l.created, lastModelId: l.lastModelId ?? null };
  }
  await e.streamInit({ contactId: a.id });
  const s = e.getState(), o = s.panels[s.activePanelIndex];
  return { conversationId: (o == null ? void 0 : o.conversationId) || s.conversationId };
}
async function oo(e, t, n) {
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
  const r = await e.send("anx.communicate.conversations.get", { conversationId: n }), a = r && typeof r == "object" && "data" in r ? r.data : r, s = Array.isArray(a == null ? void 0 : a.messages) ? a.messages : Array.isArray(a == null ? void 0 : a.turns) ? a.turns : [];
  t.rehydrateTurns(
    s.map((o) => ({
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
  ), typeof (a == null ? void 0 : a.usage) == "object" && t.applyUsage(a.usage);
}
const Pu = 4e3;
function bt(e) {
  return !!e && typeof e == "object";
}
function Lu(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (!bt(n) || typeof n.token != "string" || !n.token) continue;
    const r = String(n.userId || "");
    if (!r) continue;
    const a = n.orgId ? String(n.orgId) : null;
    t.push({
      key: String(n.key || `${r}:${a || "private"}`),
      label: String(n.label || (a ? "Organization" : "Private")),
      userId: r,
      orgId: a,
      role: n.role ? String(n.role) : null,
      deviceId: n.deviceId ? String(n.deviceId) : null,
      token: n.token,
      avatarUrl: typeof n.avatarUrl == "string" ? n.avatarUrl : null,
      orgLogo: typeof n.orgLogo == "string" ? n.orgLogo : null
    });
  }
  return t;
}
function Uu(e) {
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return null;
    }
  if (!bt(t) || typeof t.type != "string") return null;
  switch (t.type) {
    case "auth":
      if (typeof t.token != "string") return null;
      const n = Lu(t.identities);
      return {
        type: "auth",
        token: t.token,
        identity: bt(t.identity) ? t.identity : {},
        apiBaseUrl: typeof t.apiBaseUrl == "string" ? t.apiBaseUrl : void 0,
        ...n ? { identities: n } : {}
      };
    case "voiceCommand":
      return t.action !== "mute" && t.action !== "hangup" && t.action !== "expand" ? null : { type: "voiceCommand", action: t.action };
    case "theme":
      return { type: "theme", theme: bt(t.theme) ? t.theme : {} };
    case "locale":
      return { type: "locale", locale: String(t.locale || "en") };
    case "route":
      return {
        type: "route",
        route: t.route === "scene" ? "scene" : "chat",
        params: bt(t.params) ? t.params : void 0
      };
    case "appRoute":
      return {
        type: "appRoute",
        context: bt(t.context) ? t.context : null
      };
    case "wakeUnlock":
      return { type: "wakeUnlock", unlocked: t.unlocked !== !1 };
    case "openContact":
      return { type: "openContact", contactId: String(t.contactId || "") };
    case "pageSitemap":
      return { type: "pageSitemap", pages: $u(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: Du(t.screen) };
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
      return Ou(t);
    default:
      return null;
  }
}
function $u(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!bt(n)) continue;
    const r = typeof n.path == "string" ? n.path.trim() : "";
    r && t.push({
      path: r,
      title: typeof n.title == "string" ? n.title : r,
      ...typeof n.summary == "string" ? { summary: n.summary } : {}
    });
  }
  return t;
}
function Bu(e) {
  if (!bt(e)) return null;
  const t = typeof e.name == "string" ? e.name.trim() : "";
  if (!t) return null;
  const n = bt(e.parameters) ? e.parameters : null;
  return {
    name: t,
    description: typeof e.description == "string" ? e.description : void 0,
    ...n ? {
      parameters: {
        type: typeof n.type == "string" ? n.type : "object",
        properties: bt(n.properties) ? n.properties : {},
        ...Array.isArray(n.required) ? { required: n.required.map(String) } : {}
      }
    } : {}
  };
}
function Du(e) {
  if (!bt(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(Bu).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function Ou(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, Pu);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let lo = [];
function ya() {
  return typeof window > "u" ? lo : window.__ANX_PENDING_HOST_MSGS || [];
}
function ba(e) {
  if (typeof window > "u") {
    lo = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function Fu(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = ya();
  ba([...t.filter((n) => n.type !== e.type), e]);
}
function ju() {
  const e = ya();
  return ba(e.filter((t) => t.type === "prefillComposer")), e;
}
function qu(e) {
  ba(ya().filter((t) => t.type !== e));
}
function co(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = Uu(n.data);
    r && (Fu(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of ju())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function pg(e, t) {
  const n = co({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const Wu = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function zu(e, t) {
  var a;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && Wu.has(r.contactType) ? r.contactId : ((a = e.selectedAgentId) == null ? void 0 : a.trim()) || "";
}
function Hu(e, t) {
  var a;
  const n = zu(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function Ku(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = Hu(n, e.message.contactId);
    t = !!r, r && kn(e.chat, r).catch((a) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: a instanceof Error ? a.message : String(a)
      });
    });
  } finally {
    qu("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function Vu(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function Gu(e, t) {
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
function Yu(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function Ju(e, t) {
  if (t != null && t.length) {
    const n = oc(e, t), r = new Map(n.map((a, s) => [a.contactId, s]));
    return [...e].sort(
      (a, s) => (r.get(a.id) ?? 999) - (r.get(s.id) ?? 999)
    );
  }
  return [...e].sort((n, r) => {
    const a = n.unreadCount || 0, s = r.unreadCount || 0;
    return s !== a ? s - a : n.name.localeCompare(r.name, void 0, { sensitivity: "base" });
  });
}
function Mt({
  src: e,
  assetId: t,
  alt: n = "",
  className: r,
  style: a,
  fallback: s = null
}) {
  const [o, l] = I(!1), [c, u] = I(() => e ? $s(e) ? null : e : null);
  return q(() => {
    if (l(!1), !e) {
      u(null);
      return;
    }
    if (!$s(e)) {
      u(e);
      return;
    }
    let h = !1, m = null;
    return u(null), Cu(e, { assetId: t }).then((y) => {
      if (h) {
        URL.revokeObjectURL(y);
        return;
      }
      m = y, u(y);
    }).catch(() => {
      h || u(e);
    }), () => {
      h = !0, m && URL.revokeObjectURL(m);
    };
  }, [e, t]), !c || o ? /* @__PURE__ */ i(cn, { children: s }) : /* @__PURE__ */ i("img", { src: c, alt: n, className: r, style: a, onError: () => l(!0) });
}
function Xu(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function Qu({
  contact: e,
  active: t,
  highlighted: n,
  onOpen: r,
  onContext: a,
  onLongPress: s
}) {
  var u, h;
  const o = ((h = (u = e.name) == null ? void 0 : u.slice(0, 1)) == null ? void 0 : h.toUpperCase()) || "?", l = G(null), c = () => {
    l.current && (clearTimeout(l.current), l.current = null);
  };
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      className: `nexus-chat__contact${t ? " nexus-chat__contact--active" : ""}${n ? " nexus-chat__contact--highlight" : ""}`,
      "aria-current": n ? "true" : void 0,
      onClick: r,
      onContextMenu: a,
      onTouchStart: () => {
        c(), l.current = setTimeout(s, 550);
      },
      onTouchEnd: c,
      onTouchMove: c,
      onTouchCancel: c,
      children: [
        /* @__PURE__ */ i("div", { className: "nexus-chat__avatar", children: e.avatarUrl ? /* @__PURE__ */ i(Mt, { src: e.avatarUrl, alt: "", fallback: o }) : o }),
        /* @__PURE__ */ d("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ i("div", { className: "nexus-chat__contact-name", children: e.name }),
          /* @__PURE__ */ i("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: e.type })
        ] }),
        (e.unreadCount || 0) > 0 ? /* @__PURE__ */ i("span", { className: "nexus-chat__badge", children: e.unreadCount }) : null
      ]
    }
  );
}
function Zu({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: a,
  slots: s,
  onActionSheet: o
}) {
  const l = Ju(t, n), c = s == null ? void 0 : s.contactRow, u = async (h) => {
    await kn(e, h.id, h);
  };
  return /* @__PURE__ */ i("div", { className: "nexus-chat__list", role: "list", children: l.map((h) => {
    const m = h.id === r;
    return c ? /* @__PURE__ */ i("div", { role: "listitem", children: /* @__PURE__ */ i(
      c,
      {
        contact: h,
        active: m,
        onOpen: () => void u(h)
      }
    ) }, h.id) : /* @__PURE__ */ i(
      Qu,
      {
        contact: h,
        active: m,
        highlighted: ha(
          {
            virtualEmployeeId: h.virtualEmployeeId,
            agentId: h.agentId,
            contactId: h.id,
            id: h.id
          },
          a
        ),
        onOpen: () => void u(h),
        onContext: (y) => {
          y.preventDefault(), o == null || o(h.id);
        },
        onLongPress: () => o == null ? void 0 : o(h.id)
      },
      h.id
    );
  }) });
}
ga.setOptions({ gfm: !0, breaks: !0 });
const ed = "nexus-chat-markdown";
function td(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var a;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (a = n.parentNode) == null || a.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function nd(e) {
  const t = ga.parse(String(e || ""), { async: !1 }), n = so.sanitize(t, { USE_PROFILES: { html: !0 } });
  return td(n);
}
function rd(e) {
  return e === "error" || e === "reverted";
}
function ad(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function sd(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return cc(t);
}
function id(e) {
  const t = e.runs, n = t.filter((o) => rd(o.status)).length, r = ad(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: a, plain: s } = lc(t);
  if (!e.expanded) {
    const o = e.streaming, l = [...t].reverse().find((u) => u.status === "running") ?? t[t.length - 1], c = l && "tool" in l && l.tool || "a tool";
    return {
      mode: o ? "working" : "summary",
      items: a.map((u) => ({ run: u, fadeLevel: 0 })),
      hiddenCount: s.length,
      errorCount: n,
      summary: o ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: o ? null : sd(t)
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
function od({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = uc(e.result), [a, s] = I(Date.now()), [o, l] = I(!1), [c, u] = I(null), [h, m] = I(!1);
  if (q(() => {
    if (!r || r.wakeUp) return;
    const w = window.setInterval(() => s(Date.now()), 250);
    return () => window.clearInterval(w);
  }, [r]), q(() => {
    !r || r.wakeUp || h || !t || Ms(r, a) && (m(!0), p());
  }, [r, a, t, h]), !to(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ i("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ i("span", { children: "Check-back complete" }) });
  const y = dc(r, a), _ = hc(r, a), b = Ms(r, a);
  async function p() {
    if (!(!t || o)) {
      l(!0), u(null);
      try {
        await n.triggerCheckBack(t);
      } catch (w) {
        fc(w) ? u(null) : u(w instanceof Error ? w.message : String(w));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ d("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ d("div", { children: [
      /* @__PURE__ */ i("strong", { children: "Check-back" }),
      /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ i("div", { children: y && !b ? mc(_ / 1e3) : b ? "Due now" : "—" })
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
function ld({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, s] = I(!1), o = t ?? a, l = pc(r);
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
              n ? n(u) : s(u);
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
function cd({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = gc(e.result), [a, s] = I(""), [o, l] = I(!1), [c, u] = I(!1), [h, m] = I(!1), [y, _] = I(null);
  if (!r) return null;
  const b = async () => {
    if (!(c || h)) {
      u(!0), _(null);
      try {
        const p = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: a.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!p.ok) {
          _(p.message || "Could not mark as not applicable");
          return;
        }
        m(!0), l(!1);
      } catch (p) {
        _(p instanceof Error ? p.message : String(p));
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
      h ? /* @__PURE__ */ i("span", { className: "nexus-chat__muted", children: "Flagged as not applicable" }) : /* @__PURE__ */ i(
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
    o && !h ? /* @__PURE__ */ d("span", { style: { display: "inline-flex", gap: 4 }, children: [
      /* @__PURE__ */ i(
        "input",
        {
          className: "nexus-precedent-chip__reason",
          type: "text",
          placeholder: "Why did it not fit? (optional)",
          "aria-label": "Why the precedent did not apply",
          value: a,
          disabled: c,
          onChange: (p) => s(p.target.value),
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
function Ds(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function ud({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [s, o] = I(() => Ds(a));
  q(() => {
    Ds(a) && o(!0);
  }, [a]);
  const l = a === "error" || a === "mode_blocked" || a === "reverted" ? "nexus-chat__tool-row--error" : a === "needs_approval" ? "nexus-chat__tool-row--approval" : "";
  if (t && to(e.tool))
    return /* @__PURE__ */ d("div", { className: `nexus-chat__tool-row ${l}`.trim(), children: [
      /* @__PURE__ */ i("strong", { children: e.label || e.tool }),
      /* @__PURE__ */ d("span", { children: [
        " · ",
        a
      ] }),
      /* @__PURE__ */ i(od, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = yc(e.result), u = bc(e), h = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
  return /* @__PURE__ */ d("div", { className: `nexus-chat__tool-row ${l}${s ? " nexus-chat__tool-row--open" : ""}`.trim(), children: [
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: "nexus-chat__tool-head",
        "aria-expanded": s,
        onClick: () => o((m) => !m),
        children: [
          /* @__PURE__ */ i("strong", { children: u.name }),
          u.server ? /* @__PURE__ */ i("span", { className: "nexus-chat__tool-server", children: u.server }) : null,
          /* @__PURE__ */ i("span", { className: "nexus-chat__tool-status", children: u.status }),
          /* @__PURE__ */ i("span", { className: "nexus-chat__tool-chev", "aria-hidden": "true", children: s ? "▾" : "▸" })
        ]
      }
    ),
    vc(e) ? /* @__PURE__ */ i("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ i(ld, { ..._c(e) }) }) : null,
    t ? /* @__PURE__ */ i("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ i(cd, { run: e, chat: t, conversationId: n }) }) : null,
    c.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__media-strip", role: "list", children: c.map((m) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__media-thumb",
        title: m.label,
        onClick: () => r == null ? void 0 : r({
          id: m.fileId || `img-${m.index}-${m.imageUrl}`,
          name: m.label || `Image ${m.index}`,
          mimeType: "image/*",
          url: m.imageUrl
        }),
        children: /* @__PURE__ */ i("img", { src: m.imageUrl, alt: m.label })
      },
      `${m.index}-${m.imageUrl}`
    )) }) : null,
    u.files.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__file-chips", children: u.files.map((m, y) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => r == null ? void 0 : r({
          id: m.fileId || `file-${m.label}-${y}`,
          name: m.label,
          mimeType: m.mimeType,
          url: m.presignedUrl,
          downloadUrl: m.presignedUrl
        }),
        children: m.label
      },
      `${m.fileId || m.label}-${y}`
    )) }) : null,
    s ? /* @__PURE__ */ d("div", { className: "nexus-chat__tool-details", children: [
      e.error ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: e.error }) : null,
      u.resultText ? /* @__PURE__ */ i("pre", { className: "nexus-chat__tool-result", children: u.resultText }) : null,
      h ? /* @__PURE__ */ i("pre", { className: "nexus-chat__tool-result", children: h }) : null
    ] }) : null
  ] });
}
function dd({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: a
}) {
  const [s, o] = I(!1), l = id({
    runs: e,
    streaming: !!t,
    expanded: s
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
              ud,
              {
                run: c,
                chat: n,
                conversationId: r,
                onOpenFile: a
              }
            )
          },
          c.id
        ))
      ]
    }
  );
}
const hd = 80, fd = 48;
function md(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function pd(e, t) {
  const n = md(e), r = "mimeType" in e && e.mimeType || null;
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
function ir({
  turns: e,
  streaming: t,
  empty: n,
  chat: r,
  conversationId: a,
  onOpenFile: s,
  historyHasMore: o,
  historyLoadingMore: l,
  onLoadOlder: c,
  speakingTurnId: u,
  autoVoice: h,
  onCancelSpeak: m,
  onToggleAutoVoice: y,
  onOpenVoiceSettings: _,
  chunkHighlight: b = !0
}) {
  const p = G(null), w = fr(a ?? null), g = G(!0), N = G(a ?? null), x = G(null), v = G(!1);
  if (eo(() => {
    const A = p.current;
    if (!A) return;
    const W = N.current !== (a ?? null);
    N.current = a ?? null;
    const z = x.current;
    if (!W && z) {
      const j = A.scrollHeight - z.height;
      j > 0 && (A.scrollTop += j), x.current = null, g.current = !1;
      return;
    }
    (W || g.current) && (A.scrollTop = A.scrollHeight, g.current = !0);
  }, [e, t, a]), q(() => {
    l || (v.current = !1);
  }, [l]), q(() => {
    if (!p.current || !t || !g.current) return;
    let W = 0;
    const z = () => {
      p.current && g.current && (p.current.scrollTop = p.current.scrollHeight, W = requestAnimationFrame(z));
    };
    return W = requestAnimationFrame(z), () => cancelAnimationFrame(W);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ i("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const S = () => {
    if (!c || !o || l || v.current) return;
    const A = p.current;
    v.current = !0, x.current = A ? { count: e.length, height: A.scrollHeight } : null, c();
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ref: p,
      className: "nexus-chat__thread",
      role: "log",
      "aria-live": "polite",
      onScroll: () => {
        const A = p.current;
        A && (g.current = A.scrollHeight - A.scrollTop - A.clientHeight <= hd, A.scrollTop <= fd && S());
      },
      children: [
        l ? /* @__PURE__ */ i("div", { className: "nexus-chat__load-older", style: { textAlign: "center", fontSize: 11, color: "var(--nx-chat-muted)" }, children: "Loading older messages…" }) : o && c ? /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__load-older nexus-chat__chip nexus-chat__chip--clickable",
            onClick: S,
            children: "Load older messages"
          }
        ) : null,
        e.map((A) => {
          var R;
          const W = A.role === "user", z = !W && t && A === e[e.length - 1] && !((R = A.text) != null && R.trim()), j = xc(A), k = Ic(A), P = A.id === u;
          return /* @__PURE__ */ d(
            "div",
            {
              "data-turn-id": A.id,
              className: `nexus-chat__turn nexus-chat__turn--${W ? "user" : "assistant"}${z ? " nexus-chat__turn--streaming" : ""}${j ? " nexus-chat__turn--voice" : ""}${k ? " nexus-chat__turn--chat-only" : ""}${P ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": j ? "voice" : k ? "chat_only" : void 0,
              style: P ? { position: "relative" } : void 0,
              children: [
                P ? /* @__PURE__ */ d("div", { className: "nexus-chat__speaking-controls", children: [
                  /* @__PURE__ */ i("button", { type: "button", onClick: m, title: "Stop speaking", "aria-label": "Stop speaking", children: "⏹" }),
                  /* @__PURE__ */ i(
                    "button",
                    {
                      type: "button",
                      onClick: y,
                      title: h ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-label": h ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-pressed": h ? "true" : "false",
                      children: h ? "🔊" : "🔇"
                    }
                  ),
                  _ ? /* @__PURE__ */ i("button", { type: "button", onClick: _, title: "Voice settings", "aria-label": "Voice settings", children: "⚙️" }) : null
                ] }) : null,
                A.senderName || j ? /* @__PURE__ */ d("div", { style: { fontSize: 11, color: "var(--nx-chat-muted)", marginBottom: 4 }, children: [
                  j ? /* @__PURE__ */ i("span", { title: "Spoken in a call", children: "🎙 " }) : null,
                  A.senderName
                ] }) : null,
                k ? /* @__PURE__ */ i(
                  "div",
                  {
                    className: "nexus-chat__posted-from-voice",
                    style: { fontSize: 10, fontStyle: "italic", color: "var(--nx-chat-muted)", marginBottom: 2 },
                    children: "posted from voice"
                  }
                ) : null,
                A.pending ? /* @__PURE__ */ i("div", { style: { fontSize: 11, fontStyle: "italic", color: "var(--nx-chat-muted)", marginTop: 2 }, children: "transcribing…" }) : null,
                A.compaction ? /* @__PURE__ */ d("div", { className: "nexus-chat__compaction", children: [
                  "Compacted",
                  A.compaction.beforeTokens != null || A.compaction.afterTokens != null ? ` · ${A.compaction.beforeTokens ?? "?"} → ${A.compaction.afterTokens ?? "?"} tok` : "",
                  A.compaction.summary ? ` — ${A.compaction.summary}` : ""
                ] }) : null,
                A.text ? /* @__PURE__ */ i(
                  "div",
                  {
                    className: ed,
                    dangerouslySetInnerHTML: { __html: nd(A.text) }
                  }
                ) : null,
                (A.attachments || []).length ? /* @__PURE__ */ i("div", { className: "nexus-chat__file-chips", children: (A.attachments || []).map((D, $) => {
                  const T = pd(D, $);
                  return /* @__PURE__ */ i(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__chip nexus-chat__chip--clickable",
                      onClick: () => s == null ? void 0 : s(T),
                      children: T.name
                    },
                    `${A.id}-att-${$}`
                  );
                }) }) : null,
                (A.cards || []).map((D, $) => /* @__PURE__ */ d("article", { className: "nexus-chat__fallback-card", "data-nexus-card": D.kind || "card", children: [
                  D.title ? /* @__PURE__ */ i("strong", { children: D.title }) : null,
                  D.body ? /* @__PURE__ */ i("p", { children: D.body }) : null
                ] }, D.id || `${A.id}-card-${$}`)),
                /* @__PURE__ */ i(
                  dd,
                  {
                    runs: A.toolEvents || [],
                    streaming: !!(t && A === e[e.length - 1] && !W),
                    chat: r,
                    conversationId: a,
                    onOpenFile: s
                  }
                ),
                P && b && w.chunk ? /* @__PURE__ */ i("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
                  length: Math.max(w.chunk.total, w.chunk.index + 1)
                }).map((D, $) => /* @__PURE__ */ i(
                  "span",
                  {
                    className: `nexus-chat__chunk-dot${$ < w.chunk.index ? " is-done" : $ === w.chunk.index ? " is-playing" : " is-queued"}`
                  },
                  $
                )) }) : null,
                A.deliveryStatus === "failed" && A.deliveryError ? /* @__PURE__ */ d("div", { style: { color: "#e55353", fontSize: 12, marginTop: 6 }, children: [
                  "Send failed: ",
                  A.deliveryError.message
                ] }) : null
              ]
            },
            A.id
          );
        })
      ]
    }
  );
}
function uo(e, t) {
  const n = t.trim();
  return n ? e.trim() ? /\s$/.test(e) ? `${e}${n}` : `${e} ${n}` : n : e;
}
const ho = "anx.chat.dictation", fo = "anx.chat.listCollapsed", gd = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function yd(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function mo(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function Os(e) {
  return e ? yd(e).some((r) => gd.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function bd(e) {
  const t = fa(e || []);
  return t.find((r) => mo(r).includes("whisper")) || t[0] || null;
}
function vd(e) {
  var o, l;
  const t = e.models || [], n = fa(t), r = ((o = e.prefs) == null ? void 0 : o.sttModelId) || "", a = n.find((c) => c.id === r || c.modelRef === r) || bd(n), s = ((l = e.prefs) == null ? void 0 : l.method) || "phone";
  if (s === "direct") {
    if (e.directSupported) return { method: "direct", sttModel: a, note: null };
    if (e.phoneAvailable)
      return {
        method: "phone",
        sttModel: a,
        note: "This model does not take audio. Using the phone microphone."
      };
  }
  if (s === "model")
    return a && Rs(a) ? { method: "model", sttModel: a, note: null } : {
      method: "phone",
      sttModel: null,
      note: e.phoneAvailable ? "No speech model is on this subscription. Using the phone microphone." : "No speech model is on this subscription."
    };
  if (e.preferWorkload && a && Rs(a))
    return { method: "model", sttModel: a, note: null };
  if (e.phoneAvailable) return { method: "phone", sttModel: a, note: null };
  if (a) {
    const c = mo(a).includes("whisper");
    return {
      method: "model",
      sttModel: a,
      note: c ? "Phone speech recognition is unavailable. Using Whisper." : "Phone speech recognition is unavailable. Using a speech model from your subscription."
    };
  }
  return {
    method: "phone",
    sttModel: null,
    note: "Phone speech recognition is unavailable, and this subscription has no speech model."
  };
}
function Fs(e) {
  try {
    const t = e.getItem(fo);
    if (t === "1") return !0;
    if (t === "0") return !1;
  } catch {
  }
  return null;
}
function _d(e, t) {
  try {
    e.setItem(fo, t ? "1" : "0");
  } catch {
  }
}
function xd(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function Id(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function js(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function Cd(e) {
  try {
    const t = e.getItem(ho);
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
function kd(e, t) {
  try {
    e.setItem(ho, JSON.stringify(t));
  } catch {
  }
}
function wd() {
  return !1;
}
const po = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function Nd(e, t) {
  return ("filename" in e && typeof e.filename == "string" ? e.filename.trim() : "") || `Attachment ${t + 1}`;
}
function qs(e, t) {
  var s;
  const n = t == null ? void 0 : t.trim();
  if (!n) return null;
  const r = e.find((o) => o.id === n);
  if (!r || r.type !== "agent" && r.type !== "asset_agent") return null;
  const a = (r.agentId || r.id).trim();
  return a ? { agentId: a, virtualEmployeeId: ((s = r.virtualEmployeeId) == null ? void 0 : s.trim()) || null } : null;
}
function Sd(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && po.has(n.status)))
      return n;
  }
  return null;
}
function Ad(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function Td(e, t) {
  var l, c, u, h, m, y, _;
  const n = Sd(e), r = !!(t != null && t.callSid && t.status && !po.has(t.status)), a = n == null ? void 0 : n.dialIn, s = ((l = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : l.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, o = ((u = a == null ? void 0 : a.accessCode) == null ? void 0 : u.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((h = n == null ? void 0 : n.toMasked) == null ? void 0 : h.trim()) || null,
    dialIn: s || o ? { phone: s, accessCode: o } : null,
    error: n ? ((m = n.errorMessage) == null ? void 0 : m.trim()) || ((y = t == null ? void 0 : t.errorMessage) == null ? void 0 : y.trim()) || null : ((_ = t == null ? void 0 : t.errorMessage) == null ? void 0 : _.trim()) || Ad(e)
  };
}
function mr() {
  return window;
}
function ea() {
  if (typeof window > "u") return !1;
  const e = mr();
  return !!(e.SpeechRecognition || e.webkitSpeechRecognition);
}
function go() {
  var e;
  return typeof window > "u" ? !1 : typeof ((e = mr().ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
function pr(e) {
  var n;
  const t = (n = mr().ReactNativeWebView) == null ? void 0 : n.postMessage;
  t && t(JSON.stringify(e));
}
function yo(e) {
  if (typeof e == "string")
    try {
      const t = JSON.parse(e);
      return t && typeof t == "object" ? t : null;
    } catch {
      return null;
    }
  return e && typeof e == "object" ? e : null;
}
function Ed(e = 1500) {
  return ea() ? Promise.resolve(!0) : go() ? new Promise((t) => {
    let n = !1;
    const r = (o) => {
      n || (n = !0, window.removeEventListener("message", a), clearTimeout(s), t(o));
    }, a = (o) => {
      const l = yo(o.data);
      (l == null ? void 0 : l.type) === "speechAvailability" && r(l.available === !0);
    }, s = setTimeout(() => r(!1), e);
    window.addEventListener("message", a), pr({ type: "speechProbe" });
  }) : Promise.resolve(!1);
}
function Md(e) {
  const t = mr(), n = t.SpeechRecognition || t.webkitSpeechRecognition;
  if (!n) throw new Error("Speech recognition is not available on this device.");
  const r = new n();
  r.lang = e || "en-US", r.continuous = !0, r.interimResults = !0;
  let a = "", s = null;
  return r.onresult = (o) => {
    var u, h;
    const l = [], c = o.results;
    if (c) {
      for (let m = 0; m < c.length; m++) {
        const y = (h = (u = c[m]) == null ? void 0 : u[0]) == null ? void 0 : h.transcript;
        y && l.push(y);
      }
      l.length && (a = l.join(" ").trim());
    }
  }, r.onerror = (o) => {
    o != null && o.error && o.error !== "aborted" && (s = o.error), o != null && o.error && o.error !== "aborted" && o.error !== "no-speech" && console.warn("anx.chat.dictation web speech error", o.error);
  }, r.start(), {
    stop: () => {
      try {
        r.stop();
      } catch (o) {
        console.warn("anx.chat.dictation web speech stop failed", o);
      }
      return a;
    },
    abort: () => {
      try {
        r.abort();
      } catch {
      }
    },
    error: () => s
  };
}
function Rd(e) {
  return new Promise((t, n) => {
    let r = !1;
    const a = (l, c) => {
      r || (r = !0, window.removeEventListener("message", s), clearTimeout(o), l ? n(l) : t(c));
    }, s = (l) => {
      const c = yo(l.data);
      if (!(!c || c.type !== "speechResult" || c.requestId !== e)) {
        if (typeof c.error == "string" && c.error) {
          a(new Error(c.error), "");
          return;
        }
        a(null, typeof c.text == "string" ? c.text : "");
      }
    }, o = setTimeout(() => a(new Error("Speech recognition timed out."), ""), 2e4);
    window.addEventListener("message", s), pr({ type: "speechStart", requestId: e });
  });
}
function Pd(e) {
  pr({ type: "speechStop", requestId: e });
}
function Ws(e) {
  pr({ type: "speechCancel", requestId: e });
}
function Ld() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function Ud(e) {
  const t = e.now ?? (() => Date.now()), { recorder: n, releaseStream: r, mimeType: a } = e, s = [], o = t();
  let l = () => {
  }, c = () => {
  };
  const u = new Promise((b, p) => {
    l = b, c = p;
  });
  let h = !1, m = !1;
  const y = (b) => {
    h || (h = !0, r(), b ? c(b) : l(new Blob(s, { type: n.mimeType || a })));
  };
  n.ondataavailable = (b) => {
    b.data.size && s.push(b.data), e.onChunk && b.data.size && b.data.arrayBuffer().then((p) => {
      var w;
      return (w = e.onChunk) == null ? void 0 : w.call(e, p);
    }).catch(() => {
    });
  }, n.onerror = () => y(new Error("Recording failed.")), n.onstop = () => y();
  const _ = () => {
    if (!(m || h))
      if (m = !0, n.state !== "inactive")
        try {
          n.stop();
        } catch {
          y();
        }
      else
        y();
  };
  return {
    stop: () => (_(), u),
    cancel: _,
    elapsedMs: () => Math.max(0, t() - o)
  };
}
async function $d(e) {
  var s;
  if (typeof navigator > "u" || !((s = navigator.mediaDevices) != null && s.getUserMedia))
    throw new Et("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new Et("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (o) {
    throw new Et(Cc(o));
  }
  const n = Ld(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), a = Ud({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((o) => o.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), a;
}
async function Bd(e, t) {
  const n = await new Promise((r, a) => {
    const s = new FileReader();
    s.onerror = () => a(s.error || new Error("Could not read the recording.")), s.onload = () => {
      const o = String(s.result || ""), l = o.indexOf(",");
      r(l >= 0 ? o.slice(l + 1) : o);
    }, s.readAsDataURL(e);
  });
  return {
    kind: "inline",
    mimeType: e.type || "audio/webm",
    dataBase64: n,
    byteLength: e.size,
    filename: t
  };
}
function mt(e, t) {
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
function Dd({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...mt(t, e), children: /* @__PURE__ */ i("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function bo({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...mt(t, e), children: [
    /* @__PURE__ */ i("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ i("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ i("path", { d: "M12 18v3.5" })
  ] });
}
function vo({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...mt(t, e), children: /* @__PURE__ */ i("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function ta({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...mt(t, e), children: [
    /* @__PURE__ */ i("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ i("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ i("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function zs({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...mt(t, e), children: [
    /* @__PURE__ */ i("path", { d: "M12 20V4" }),
    /* @__PURE__ */ i("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function Od({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...mt(t, e), children: /* @__PURE__ */ i("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function Fd({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...mt(t, e), children: /* @__PURE__ */ i("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function jd({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...mt(t, e), children: /* @__PURE__ */ i("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function qd({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...mt(t, e), children: /* @__PURE__ */ i("path", { d: "M12 5v14M5 12h14" }) });
}
function Wd({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...mt(t, e), children: [
    /* @__PURE__ */ i("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ i("path", { d: "m16 16 4 4" })
  ] });
}
function zd({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...mt(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ i("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ i("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ i("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function Hd({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...mt(t, e), children: [
    /* @__PURE__ */ i("rect", { x: "3", y: "4.5", width: "18", height: "4.5", rx: "1.2" }),
    /* @__PURE__ */ i("path", { d: "M5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18.5V9" }),
    /* @__PURE__ */ i("path", { d: "M10 13h4" })
  ] });
}
const Hs = ["low", "high", "xhigh"];
function _o(e) {
  if (!(e != null && e.length)) return [...Hs];
  const t = Hs.filter((n) => e.includes(n));
  return t.length ? [...t] : [...e];
}
function nr(e) {
  return e === "xhigh" ? "xHigh" : e === "none" ? "None" : e.charAt(0).toUpperCase() + e.slice(1);
}
function xo(e, t) {
  const n = _o(t);
  return e && n.includes(e) ? e : n[n.length - 1];
}
function Kd(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function Vd(e) {
  return e !== "off";
}
function Gd(e) {
  return e === "clear_queue";
}
const Dr = {
  speaking: !1,
  text: null,
  turnId: null,
  agentId: null,
  audioUrl: null,
  chunk: null
};
function Yd(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function Jd(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let a = { ...Dr }, s = !1, o = !1;
  const l = (b) => b ?? "__default__", c = (b) => {
    const p = { ...a, ...b };
    p.speaking === a.speaking && p.text === a.text && p.turnId === a.turnId && p.agentId === a.agentId && p.audioUrl === a.audioUrl && Yd(p.chunk, a.chunk) || (a = p, r.forEach((w) => {
      try {
        w(a);
      } catch {
      }
    }));
  };
  function u(b) {
    const p = l(b);
    let w = t.get(p);
    return w || (w = e.createController(b), t.set(p, w)), w;
  }
  function h(b, p) {
    return b.chunk ? { ...b.chunk, status: p } : null;
  }
  async function m() {
    var b, p;
    if (!s) {
      s = !0;
      try {
        for (; n.length > 0 && !o; ) {
          const w = n.shift();
          c({
            speaking: !0,
            text: w.text,
            turnId: w.turnId,
            agentId: w.agentId,
            chunk: h(w, "playing")
          });
          try {
            const g = u(w.agentId);
            if (w.prepared && typeof g.playPrepared == "function") {
              const N = await w.prepared;
              N ? (c({ audioUrl: N.audioUrl }), await g.playPrepared(N.audioUrl)) : (await g.speak(w.text, { forceRecreate: !0 }), c({ audioUrl: ((b = g.getState) == null ? void 0 : b.call(g).audioUrl) ?? null }));
            } else
              await g.speak(w.text, { forceRecreate: !0 }), c({ audioUrl: ((p = g.getState) == null ? void 0 : p.call(g).audioUrl) ?? null });
          } catch (g) {
            console.warn("[chat] auto-speak chunk failed", g);
          }
          w.chunk && c({ chunk: h(w, "done") });
        }
      } finally {
        s = !1, n.length === 0 && c({ ...Dr });
      }
    }
  }
  const y = () => {
    for (const b of t.values())
      try {
        b.cancel();
      } catch {
      }
  }, _ = () => {
    var b;
    for (const p of n)
      try {
        (b = p.prepareAbort) == null || b.abort();
      } catch {
      }
  };
  return {
    speak(b, p, w = null, g = null) {
      var A;
      const N = String(b || "").trim();
      if (!N) return;
      o = !1;
      const x = l(p);
      if (!(!!w && n.some((W) => l(W.agentId) === x && W.turnId === w))) {
        for (let W = n.length - 1; W >= 0; W -= 1)
          if (l(n[W].agentId) === x) {
            try {
              (A = n[W].prepareAbort) == null || A.abort();
            } catch {
            }
            n.splice(W, 1);
          }
      }
      const S = { text: N, agentId: p, turnId: w, chunk: g };
      if (e.parallel !== !1) {
        const W = u(p);
        if (typeof W.prepare == "function") {
          const z = typeof AbortController < "u" ? new AbortController() : void 0;
          S.prepareAbort = z, S.prepared = W.prepare(N, { signal: z == null ? void 0 : z.signal }).catch(() => null);
        }
      }
      n.push(S), m();
    },
    interrupt() {
      var p;
      const b = Kd(((p = e.getInterruptPolicy) == null ? void 0 : p.call(e)) ?? "skip_current");
      Vd(b) && (y(), Gd(b) && (_(), n.length = 0));
    },
    cancel() {
      o = !0, _(), n.length = 0, y(), c({ ...Dr });
    },
    reset() {
      this.cancel(), t.clear();
    },
    isBusy() {
      return s || n.length > 0;
    },
    getState() {
      return a;
    },
    subscribe(b) {
      return r.add(b), b(a), () => {
        r.delete(b);
      };
    }
  };
}
const Io = "anx-chat-auto-voice";
function gg(e = !1) {
  try {
    const t = localStorage.getItem(Io);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function yg(e) {
  try {
    localStorage.setItem(Io, e ? "1" : "0");
  } catch {
  }
}
function Co(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function Xd(e) {
  const t = e.trim();
  let n = 5381;
  for (let r = 0; r < t.length; r += 1)
    n = (n << 5) + n + t.charCodeAt(r) | 0;
  return `${t.length}:${n}`;
}
function ko(e) {
  const {
    conversationId: t,
    agentId: n,
    createController: r,
    getInterruptPolicy: a,
    turns: s,
    streaming: o,
    autoVoice: l,
    enabled: c = !0,
    chunkingConfig: u = kc,
    idleTimeoutMs: h = 15 * 60 * 1e3,
    store: m = It
  } = e, y = G(r);
  y.current = r;
  const _ = G(a);
  _.current = a;
  const b = G(n);
  b.current = n;
  const p = G(t);
  p.current = t;
  const w = G(u);
  w.current = u;
  const g = G(null);
  g.current === null && (g.current = Jd({
    createController: (P) => y.current(P),
    getInterruptPolicy: () => {
      var P;
      return ((P = _.current) == null ? void 0 : P.call(_)) ?? "skip_current";
    },
    parallel: w.current.parallel
  }));
  const N = g.current, [x, v] = I(() => N.getState());
  q(() => N.subscribe((R) => {
    v(R);
    const D = p.current;
    D && (R.speaking && R.text ? m.speakingStart(D, R.turnId ?? "", R.text, {
      agentId: R.agentId,
      source: "auto",
      chunk: R.chunk,
      audioUrl: R.audioUrl
    }) : m.speakingEnd(D, { source: "auto" }), R.chunk && m.chunkProgress(D, R.chunk, R.audioUrl));
  }), [N, m]), q(() => t ? m.subscribe((R) => {
    if (R.conversationId === t) {
      if (R.type === "cancel-speech") {
        N.cancel();
        return;
      }
      R.type === "auto-voice-toggle" && !R.enabled && N.cancel();
    }
  }) : void 0, [t, N, m]), q(() => {
    l || N.cancel();
  }, [l, N]);
  const S = G(/* @__PURE__ */ new Map()), A = G(/* @__PURE__ */ new Map());
  q(() => {
    var le;
    if (!l || !c) return;
    const P = s[s.length - 1];
    if (!P || P.role !== "assistant" || !((le = P.text) != null && le.trim())) return;
    const R = P.text.trim(), D = Co(P), $ = p.current, T = Xd(R);
    if (!o && $ && m.isSpoken($, T)) return;
    const O = s.lastIndexOf(P), V = [...s.slice(0, O)].reverse().find((ie) => ie.role === "user");
    if ($ && V && !m.isLocalUserTurn($, wc(V.text || ""))) {
      m.markSpoken($, T);
      return;
    }
    if ($ && m.isStandby(h)) {
      m.markSpoken($, T);
      return;
    }
    let K = S.current.get(D) ?? 0;
    const oe = Nc(R, w.current).length;
    let J = A.current.get(D) ?? 0;
    for (; ; ) {
      const ie = Sc(R, K, o, w.current);
      if (!ie) break;
      K = ie.to, S.current.set(D, K);
      const fe = J;
      if (J += 1, A.current.set(D, J), ie.skip) {
        $ && m.chunkProgress($, {
          index: fe,
          total: oe,
          from: ie.from,
          to: ie.to,
          status: "done"
        });
        continue;
      }
      N.speak(ie.text, b.current, P.id ?? null, {
        index: fe,
        total: oe,
        from: ie.from,
        to: ie.to
      });
    }
    !o && K >= R.length && $ && m.markSpoken($, T);
  }, [l, c, o, s, N, m, h]);
  const [W, z] = I(() => l && m.isStandby(h));
  q(() => {
    var T;
    const P = () => z(l && m.isStandby(h));
    P();
    const R = m.getLastLocalActivityAt();
    if (R == null) return;
    const D = Math.max(0, R + h - Date.now()), $ = setTimeout(P, D + 1e3);
    return (T = $.unref) == null || T.call($), () => clearTimeout($);
  }, [m, h, s, o, l]);
  const j = ae(() => {
    N.cancel();
  }, [N]), k = ae(() => {
    N.interrupt();
  }, [N]);
  return {
    queue: N,
    speaking: x.speaking,
    speakingText: x.text,
    speakingTurnId: x.turnId,
    cancel: j,
    interrupt: k,
    standby: W
  };
}
function Ks(e) {
  return e instanceof Error ? e.message : e == null ? "" : String(e);
}
function Vs({
  chat: e,
  contacts: t,
  conversationId: n,
  contactId: r,
  streaming: a,
  slots: s,
  sendQueue: o,
  threadKey: l,
  queueBannerText: c = "",
  queueCount: u = 0,
  bypassFallback: h = !1,
  onFlushQueue: m,
  onCancelQueue: y,
  onQueued: _,
  onNexusReply: b,
  onTransportFailure: p,
  modelOverride: w,
  reasoningEffort: g = null,
  reasoningLevels: N = null,
  onReasoningEffort: x,
  autoVoice: v = !1,
  onToggleAutoVoice: S,
  autoSpeak: A = !0,
  ttsEnabled: W = !0,
  idleTimeoutMs: z,
  speakFallback: j = null,
  chunkingConfig: k,
  voiceInterruptPolicy: P = "skip_current",
  textScaleDelta: R = 0,
  onTextScaleDelta: D,
  dictationEnabled: $ = !0,
  dictationMethod: T = "phone",
  sttModelId: O = null,
  sttLive: V = !1,
  grantMissing: K = !1,
  dictationNote: oe = null,
  commandClient: J,
  onOpenFile: le,
  callsEnabled: ie = !0,
  onRegisterDraftSetter: fe
}) {
  var At, We;
  const [ve, xe] = I(""), [ne, kt] = I([]), [Rt, ot] = I(null), [vt, Te] = I(null), [Re, Ze] = I("idle"), Ie = G(null), we = G(null), Yt = G(null), pt = G({
    agentId: null,
    virtualEmployeeId: null
  }), wt = G(P);
  wt.current = P;
  const et = G(null), Pe = G(null), Ne = G(null);
  q(() => {
    if (fe)
      return fe((M) => {
        xe((H) => uo(H, M));
      }), () => fe(null);
  }, [fe]), q(() => {
    const M = Yt.current;
    M && (M.style.height = "auto", M.style.height = `${Math.min(M.scrollHeight, 160)}px`);
  }, [ve]);
  const ce = _e(() => {
    if (Rt == null) return [];
    const M = Rt.toLowerCase();
    return t.filter((H) => H.name.toLowerCase().includes(M)).slice(0, 8);
  }, [t, Rt]), je = (M) => {
    const H = M.match(/@([^\s@[]*)$/);
    ot(H ? H[1] : null);
  }, Le = ae(async (M = !1) => {
    var ze;
    const H = ve.trim();
    if (!H && !ne.length) return;
    const he = Ac(H).cleanText || H, me = (rt, ut, He) => {
      o.enqueue({
        threadKey: l,
        text: he,
        attachmentRefs: ne,
        modelOverride: w || void 0,
        reasoningEffort: g,
        localTurnId: He,
        hold: rt,
        ...ut ? { lastError: ut } : {}
      }) && (He && e.discardLocalUnsentTurns([He]), xe(""), kt([]), _ == null || _());
    };
    if (a && !M) {
      me("streaming");
      return;
    }
    let Ae;
    try {
      v && ((ze = et.current) == null || ze.interrupt()), Ae = await e.sendMessage(he, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: ne.length ? ne : void 0,
        ...w ? { modelOverride: w } : {},
        ...g ? { reasoningEffort: g } : {},
        ...h ? { bypassFallback: !0 } : {},
        ...v ? { voiceMode: !0 } : {},
        ...M ? { deliveryMode: "steer" } : {}
      });
    } catch (rt) {
      Ae = { ok: !1, code: "exception", message: rt instanceof Error ? rt.message : "Nexus could not be reached. Try again shortly." };
    }
    if (Ae.ok) {
      xe(""), kt([]), Ae.transport !== "fallback" && (b == null || b());
      return;
    }
    if (!Tc({ code: Ae.code, message: Ae.message })) return;
    const Ue = Ae.localTurnId || Ec(e.getState().turns);
    me("unreachable", Ae.message, Ue), p == null || p();
  }, [
    h,
    e,
    r,
    n,
    w,
    b,
    _,
    p,
    ne,
    g,
    o,
    a,
    ve,
    l
  ]), F = async (M) => {
    if (!(M != null && M.length)) return;
    Te(null);
    const H = Uc("conversation", {
      conversationId: n || void 0
    }), Y = [];
    for (const he of Array.from(M))
      try {
        const me = await e.uploadAttachment(he, H);
        me != null && me.descriptor && Y.push(me.descriptor);
      } catch (me) {
        Te(me instanceof Error ? me.message : String(me));
      }
    kt((he) => [...he, ...Y]), Ie.current && (Ie.current.value = "");
  }, te = (M) => {
    const H = `@[${M.name}](${M.id}) `;
    xe((Y) => Y.replace(/@([^\s@[]*)$/, H)), ot(null);
  }, tt = ae((M) => {
    const H = M.trim();
    H && xe((Y) => Y ? `${Y} ${H}` : H);
  }, []), qe = ae(async () => {
    if (!Pe.current) {
      if (K) {
        Te("Sign in with Nexus to chat.");
        return;
      }
      Ne.current = null, Te(null), Ze("recording");
      try {
        if (T === "phone" && (ea() || go()))
          if (ea()) {
            const H = Md(typeof navigator < "u" ? navigator.language : "en-US");
            Pe.current = {
              cancel: () => H.abort(),
              finish: async (Y) => {
                if (!Y) {
                  H.abort();
                  return;
                }
                const he = H.stop();
                tt(he);
                const me = Ur({
                  liveText: he,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: H.error()
                });
                if (me.action === "fail") throw new Et(me.code);
              }
            };
          } else {
            const H = `stt_${Date.now()}`, Y = Rd(H);
            Y.catch((he) => {
              console.warn("anx.chat.dictation native speech ended", he);
            }), Pe.current = {
              cancel: () => Ws(H),
              finish: async (he) => {
                if (!he) {
                  Ws(H);
                  return;
                }
                Pd(H);
                const me = await Y;
                tt(me);
                const Ae = Ur({
                  liveText: me,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1
                });
                if (Ae.action === "fail") throw new Et(Ae.code);
              }
            };
          }
        else {
          if (T === "phone")
            throw new Et("speech-unavailable", { message: oe });
          {
            let H = "", Y = null;
            if (V && J && O && T !== "direct") {
              const me = await Mc(J, { modelId: O }), Ae = Array.isArray(me.endpoints) ? me.endpoints[0] : null;
              me.token && Ae && (Y = Rc({
                wsUrl: Ae,
                token: me.token,
                modelId: me.modelId || O,
                onPartial: (Ue) => {
                  H = Ue;
                },
                onFinal: (Ue) => {
                  H = `${H} ${Ue}`.trim();
                }
              }));
            }
            const he = await $d({
              onChunk: Y ? (me) => Y == null ? void 0 : Y.send(me) : void 0
            });
            Pe.current = {
              cancel: () => {
                he.cancel(), Y == null || Y.close();
              },
              finish: async (me) => {
                var ut;
                if (!me) {
                  he.cancel(), Y == null || Y.close();
                  return;
                }
                const Ae = he.elapsedMs(), Ue = await he.stop();
                Y == null || Y.close();
                const ze = Ur({
                  liveText: H,
                  blobBytes: Ue.size,
                  captureMs: Ae,
                  rail: T === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(J && O)
                });
                if (ze.action === "fail")
                  throw new Et(
                    ze.code,
                    ze.code === "no-speech-model" ? { message: oe } : {}
                  );
                if (ze.action === "insert") {
                  tt(ze.text);
                  return;
                }
                if (ze.action === "send-audio") {
                  const He = await Bd(Ue, "voice-message.webm"), dt = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [He],
                    ...w ? { modelOverride: w } : {},
                    ...g ? { reasoningEffort: g } : {},
                    bypassFallback: !0
                  });
                  if (!dt.ok) throw new Error(dt.message || "Could not send the recording.");
                  return;
                }
                Ze("working");
                let rt;
                try {
                  rt = await Pc(J, {
                    modelId: O,
                    audioBlob: Ue
                  });
                } catch (He) {
                  const dt = Ks(He);
                  throw console.warn("anx.chat.dictation transcribe failed", dt), new Et(Lc(He));
                }
                if (!((ut = rt.text) != null && ut.trim())) throw new Et("no-transcript");
                tt(rt.text);
              }
            };
          }
        }
        const M = Ne.current;
        if (M && Pe.current) {
          const H = Pe.current;
          Pe.current = null, await H.finish(M === "commit"), Ze("idle");
        }
      } catch (M) {
        Pe.current = null, Ze("idle");
        const H = Ks(M) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", H), Te(H);
      }
    }
  }, [
    tt,
    e,
    J,
    r,
    n,
    T,
    oe,
    K,
    w,
    g,
    V,
    O
  ]), ye = ae(async (M) => {
    const H = Pe.current;
    if (Pe.current = null, !H) {
      Ne.current = M ? "commit" : "cancel", Ze("idle");
      return;
    }
    Ze(M ? "working" : "idle");
    try {
      await H.finish(M);
    } catch (Y) {
      const he = Y instanceof Error ? Y.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", he), Te(he);
    } finally {
      Ze("idle");
    }
  }, []), Ft = (M) => {
    if (M.button === 0) {
      M.preventDefault();
      try {
        M.currentTarget.setPointerCapture(M.pointerId);
      } catch {
      }
      qe();
    }
  }, Nt = (M) => {
    if (Re !== "recording" && Re !== "cancel") return;
    const H = M.currentTarget.getBoundingClientRect(), Y = js(H, M.clientX, M.clientY);
    Ze(Y ? "cancel" : "recording");
  }, ue = (M) => {
    const H = M.currentTarget.getBoundingClientRect(), Y = js(H, M.clientX, M.clientY);
    ye(Id({ leftTarget: Y }) === "commit");
  }, B = io(e), [Ge, lt] = I(!1), ge = Td(B.calls, e.getVoiceSurface()), Ye = qs(t, r);
  pt.current = {
    agentId: (Ye == null ? void 0 : Ye.agentId) ?? r ?? null,
    virtualEmployeeId: (Ye == null ? void 0 : Ye.virtualEmployeeId) ?? null
  };
  const St = G(j);
  St.current = j;
  const $e = ko({
    conversationId: n ?? null,
    agentId: (Ye == null ? void 0 : Ye.agentId) ?? r ?? null,
    createController: (M) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const H = pt.current, Y = St.current;
      return e.createSpeakTurn({
        agentId: M,
        virtualAgentId: (H == null ? void 0 : H.virtualEmployeeId) ?? null,
        fallbackModelId: (Y == null ? void 0 : Y.modelId) ?? null,
        fallbackVoiceId: (Y == null ? void 0 : Y.voiceId) ?? null,
        fallbackVoiceSampleRef: (Y == null ? void 0 : Y.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (Y == null ? void 0 : Y.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => wt.current,
    turns: B.turns,
    streaming: !!a,
    autoVoice: v,
    enabled: A,
    idleTimeoutMs: z,
    chunkingConfig: k
  });
  et.current = $e;
  const ct = ae(
    async (M) => {
      if (lt(!1), !ie) return;
      const H = qs(t, r);
      if (!H) {
        const Y = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), Te(Y);
        return;
      }
      Te(null);
      try {
        M === "browser" ? await e.startBrowserCall({
          agentId: H.agentId,
          conversationId: n || void 0,
          virtualAgentId: H.virtualEmployeeId
        }) : M === "phone" ? await e.createOutboundCall({
          agentId: H.agentId,
          conversationId: n || void 0,
          virtualAgentId: H.virtualEmployeeId
        }) : await e.prepareInboundCall(H.agentId);
      } catch (Y) {
        const he = Y instanceof Error ? Y.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: M, message: he }), Te(he);
      }
    },
    [ie, e, r, t, n]
  ), Pt = ae(async () => {
    lt(!1);
    const M = ge.agentId, H = ge.callSid;
    if (!(!M || !H)) {
      Te(null);
      try {
        await e.endCall({ agentId: M, callSid: H });
      } catch (Y) {
        const he = Y instanceof Error ? Y.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: he }), Te(he);
      }
    }
  }, [ge.agentId, ge.callSid, e]), _t = {
    attachments: {
      pending: ne.map((M, H) => ({ name: Nd(M, H) })),
      pick: () => {
        var M;
        return (M = Ie.current) == null ? void 0 : M.click();
      },
      remove: (M) => kt((H) => H.filter((Y, he) => he !== M))
    },
    dictation: {
      phase: Re,
      note: oe,
      onPointerDown: Ft,
      onPointerMove: Nt,
      onPointerUp: ue,
      onPointerCancel: () => void ye(!1)
    },
    call: {
      supported: !!(ie && Ye),
      active: ge.active,
      status: ge.status,
      toMasked: ge.toMasked,
      dialIn: ge.dialIn,
      start: ct,
      end: Pt
    },
    error: vt || ge.error
  }, gt = u > 0 ? /* @__PURE__ */ d("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ i("span", { children: c || `${u} queued message${u > 1 ? "s" : ""}` }),
    /* @__PURE__ */ d("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => m == null ? void 0 : m(), children: "Retry" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => y == null ? void 0 : y(), children: "Cancel" })
    ] })
  ] }) : null, nt = /* @__PURE__ */ i(
    "input",
    {
      ref: Ie,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (M) => void F(M.target.files)
    }
  );
  if (s != null && s.composer) {
    const M = s.composer;
    return /* @__PURE__ */ d("div", { className: "nexus-chat__composer", children: [
      gt,
      /* @__PURE__ */ i(
        M,
        {
          chat: e,
          text: ve,
          setText: xe,
          send: Le,
          streaming: a,
          controls: _t
        }
      ),
      nt
    ] });
  }
  return /* @__PURE__ */ d("div", { className: "nexus-chat__composer", children: [
    gt,
    ne.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__strip", children: ne.map((M, H) => {
      const Y = M.filename || "attachment", he = M.kind === "entity" ? M.previewUrl || M.url || M.downloadUrl || null : M.kind === "inline" ? `data:${M.mimeType};base64,${M.dataBase64}` : null;
      return /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => le == null ? void 0 : le({
            id: M.kind === "entity" ? M.ref : `pending-${H}`,
            name: Y,
            mimeType: "mimeType" in M ? M.mimeType : null,
            url: he
          }),
          children: Y
        },
        H
      );
    }) }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__composer-wrap", children: [
      ce.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__mention-menu", role: "listbox", children: ce.map((M) => /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          className: "nexus-chat__mention-item",
          onClick: () => te(M),
          children: [
            "@",
            M.name
          ]
        },
        M.id
      )) }) : null,
      Re === "recording" || Re === "cancel" ? /* @__PURE__ */ i("div", { className: "nexus-chat__record", role: "status", children: Re === "cancel" ? "Release to cancel" : "Recording… release to insert, slide off to cancel" }) : null,
      /* @__PURE__ */ d("div", { className: "nexus-chat__composer-box", children: [
        /* @__PURE__ */ i(
          "textarea",
          {
            ref: Yt,
            className: "nexus-chat__input",
            value: ve,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (M) => {
              xe(M.target.value), je(M.target.value);
            },
            onKeyDown: (M) => {
              M.key === "Enter" && !M.shiftKey && (M.preventDefault(), Le(M.metaKey || M.ctrlKey));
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
                  return (M = Ie.current) == null ? void 0 : M.click();
                },
                "aria-label": "Attach files",
                title: "Attach files",
                children: /* @__PURE__ */ i(Dd, {})
              }
            ),
            $ ? /* @__PURE__ */ i(
              "button",
              {
                ref: we,
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__hold${Re === "recording" ? " nexus-chat__hold--recording" : ""}${Re === "cancel" ? " nexus-chat__hold--cancel" : ""}`,
                "aria-label": "Hold to talk",
                title: Re === "recording" ? "Recording… release to insert" : "Hold to talk",
                disabled: Re === "working",
                onPointerDown: Ft,
                onPointerMove: Nt,
                onPointerUp: ue,
                onPointerCancel: () => void ye(!1),
                onContextMenu: (M) => M.preventDefault(),
                children: /* @__PURE__ */ i(bo, {})
              }
            ) : null,
            ie ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${ge.active ? " is-on" : ""}`,
                "aria-label": ge.active ? "End call" : "Call",
                title: ge.active ? "End call" : "Call",
                "aria-expanded": Ge,
                disabled: !_t.call.supported && !ge.active,
                onClick: () => {
                  if (ge.active) {
                    Pt();
                    return;
                  }
                  lt((M) => !M);
                },
                children: /* @__PURE__ */ i(vo, {})
              }
            ) : null,
            W ? /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${v ? " is-on" : ""}${$e.speaking ? " is-speaking" : ""}${v && $e.standby ? " is-standby" : ""}`,
                "aria-pressed": v ? "true" : "false",
                "aria-label": `Auto voice: ${v ? "on" : "off"}`,
                title: v ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  v && $e.cancel(), S == null || S();
                },
                children: [
                  /* @__PURE__ */ i(ta, {}),
                  /* @__PURE__ */ i("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
                ]
              }
            ) : null,
            D ? /* @__PURE__ */ d(cn, { children: [
              /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
                  "aria-label": "Decrease chat text size",
                  title: "Decrease chat text size",
                  onClick: () => D(Math.max(-2, R - 1)),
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
                  onClick: () => D(Math.min(3, R + 1)),
                  children: "+A"
                }
              )
            ] }) : null
          ] }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__composer-bar-right", children: [
            N && N.length && x ? /* @__PURE__ */ i(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: g ?? "",
                onChange: (M) => x(M.target.value),
                children: N.map((M) => /* @__PURE__ */ i("option", { value: M, children: nr(M) }, M))
              }
            ) : null,
            n && a ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                "aria-label": "Stop generating",
                title: "Stop generating",
                onClick: () => {
                  Te(null), e.cancelConversation({ conversationId: n }).catch((M) => Te(M instanceof Error ? M.message : String(M)));
                },
                children: /* @__PURE__ */ i(Fd, {})
              }
            ) : null,
            /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": a ? "Queue message" : "Send message",
                title: a ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !ve.trim() && !ne.length,
                onClick: () => void Le(),
                children: a ? /* @__PURE__ */ i(Od, {}) : /* @__PURE__ */ i(zs, {})
              }
            ),
            a && (ve.trim() || ne.length) ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void Le(!0),
                children: /* @__PURE__ */ i(zs, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (At = ge.dialIn) != null && At.phone || (We = ge.dialIn) != null && We.accessCode ? /* @__PURE__ */ d("div", { className: "nexus-chat__call-detail", role: "status", children: [
        ge.dialIn.phone ? `Dial ${ge.dialIn.phone}` : "Dial in",
        ge.dialIn.accessCode ? ` · code ${ge.dialIn.accessCode}` : ""
      ] }) : null,
      ge.active && ge.toMasked ? /* @__PURE__ */ i("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${ge.toMasked}` }) : null,
      Ge && ie ? /* @__PURE__ */ d("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void ct("browser"), children: "Browser call" }),
        /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void ct("phone"), children: "Call my phone" }),
        /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void ct("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    vt || ge.error ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: vt || ge.error }) : null,
    nt
  ] });
}
var wn = {}, Qd = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, wo = {}, it = {};
let va;
const Zd = [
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
it.getSymbolSize = function(t) {
  if (!t) throw new Error('"version" cannot be null or undefined');
  if (t < 1 || t > 40) throw new Error('"version" should be in range from 1 to 40');
  return t * 4 + 17;
};
it.getSymbolTotalCodewords = function(t) {
  return Zd[t];
};
it.getBCHDigit = function(e) {
  let t = 0;
  for (; e !== 0; )
    t++, e >>>= 1;
  return t;
};
it.setToSJISFunction = function(t) {
  if (typeof t != "function")
    throw new Error('"toSJISFunc" is not a valid function.');
  va = t;
};
it.isKanjiModeEnabled = function() {
  return typeof va < "u";
};
it.toSJIS = function(t) {
  return va(t);
};
var gr = {};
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
  }, e.from = function(r, a) {
    if (e.isValid(r))
      return r;
    try {
      return t(r);
    } catch {
      return a;
    }
  };
})(gr);
function No() {
  this.buffer = [], this.length = 0;
}
No.prototype = {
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
var eh = No;
function Nn(e) {
  if (!e || e < 1)
    throw new Error("BitMatrix size must be defined and greater than 0");
  this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e);
}
Nn.prototype.set = function(e, t, n, r) {
  const a = e * this.size + t;
  this.data[a] = n, r && (this.reservedBit[a] = !0);
};
Nn.prototype.get = function(e, t) {
  return this.data[e * this.size + t];
};
Nn.prototype.xor = function(e, t, n) {
  this.data[e * this.size + t] ^= n;
};
Nn.prototype.isReserved = function(e, t) {
  return this.reservedBit[e * this.size + t];
};
var th = Nn, So = {};
(function(e) {
  const t = it.getSymbolSize;
  e.getRowColCoords = function(r) {
    if (r === 1) return [];
    const a = Math.floor(r / 7) + 2, s = t(r), o = s === 145 ? 26 : Math.ceil((s - 13) / (2 * a - 2)) * 2, l = [s - 7];
    for (let c = 1; c < a - 1; c++)
      l[c] = l[c - 1] - o;
    return l.push(6), l.reverse();
  }, e.getPositions = function(r) {
    const a = [], s = e.getRowColCoords(r), o = s.length;
    for (let l = 0; l < o; l++)
      for (let c = 0; c < o; c++)
        l === 0 && c === 0 || // top-left
        l === 0 && c === o - 1 || // bottom-left
        l === o - 1 && c === 0 || a.push([s[l], s[c]]);
    return a;
  };
})(So);
var Ao = {};
const nh = it.getSymbolSize, Gs = 7;
Ao.getPositions = function(t) {
  const n = nh(t);
  return [
    // top-left
    [0, 0],
    // top-right
    [n - Gs, 0],
    // bottom-left
    [0, n - Gs]
  ];
};
var To = {};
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
  e.isValid = function(a) {
    return a != null && a !== "" && !isNaN(a) && a >= 0 && a <= 7;
  }, e.from = function(a) {
    return e.isValid(a) ? parseInt(a, 10) : void 0;
  }, e.getPenaltyN1 = function(a) {
    const s = a.size;
    let o = 0, l = 0, c = 0, u = null, h = null;
    for (let m = 0; m < s; m++) {
      l = c = 0, u = h = null;
      for (let y = 0; y < s; y++) {
        let _ = a.get(m, y);
        _ === u ? l++ : (l >= 5 && (o += t.N1 + (l - 5)), u = _, l = 1), _ = a.get(y, m), _ === h ? c++ : (c >= 5 && (o += t.N1 + (c - 5)), h = _, c = 1);
      }
      l >= 5 && (o += t.N1 + (l - 5)), c >= 5 && (o += t.N1 + (c - 5));
    }
    return o;
  }, e.getPenaltyN2 = function(a) {
    const s = a.size;
    let o = 0;
    for (let l = 0; l < s - 1; l++)
      for (let c = 0; c < s - 1; c++) {
        const u = a.get(l, c) + a.get(l, c + 1) + a.get(l + 1, c) + a.get(l + 1, c + 1);
        (u === 4 || u === 0) && o++;
      }
    return o * t.N2;
  }, e.getPenaltyN3 = function(a) {
    const s = a.size;
    let o = 0, l = 0, c = 0;
    for (let u = 0; u < s; u++) {
      l = c = 0;
      for (let h = 0; h < s; h++)
        l = l << 1 & 2047 | a.get(u, h), h >= 10 && (l === 1488 || l === 93) && o++, c = c << 1 & 2047 | a.get(h, u), h >= 10 && (c === 1488 || c === 93) && o++;
    }
    return o * t.N3;
  }, e.getPenaltyN4 = function(a) {
    let s = 0;
    const o = a.data.length;
    for (let c = 0; c < o; c++) s += a.data[c];
    return Math.abs(Math.ceil(s * 100 / o / 5) - 10) * t.N4;
  };
  function n(r, a, s) {
    switch (r) {
      case e.Patterns.PATTERN000:
        return (a + s) % 2 === 0;
      case e.Patterns.PATTERN001:
        return a % 2 === 0;
      case e.Patterns.PATTERN010:
        return s % 3 === 0;
      case e.Patterns.PATTERN011:
        return (a + s) % 3 === 0;
      case e.Patterns.PATTERN100:
        return (Math.floor(a / 2) + Math.floor(s / 3)) % 2 === 0;
      case e.Patterns.PATTERN101:
        return a * s % 2 + a * s % 3 === 0;
      case e.Patterns.PATTERN110:
        return (a * s % 2 + a * s % 3) % 2 === 0;
      case e.Patterns.PATTERN111:
        return (a * s % 3 + (a + s) % 2) % 2 === 0;
      default:
        throw new Error("bad maskPattern:" + r);
    }
  }
  e.applyMask = function(a, s) {
    const o = s.size;
    for (let l = 0; l < o; l++)
      for (let c = 0; c < o; c++)
        s.isReserved(c, l) || s.xor(c, l, n(a, c, l));
  }, e.getBestMask = function(a, s) {
    const o = Object.keys(e.Patterns).length;
    let l = 0, c = 1 / 0;
    for (let u = 0; u < o; u++) {
      s(u), e.applyMask(u, a);
      const h = e.getPenaltyN1(a) + e.getPenaltyN2(a) + e.getPenaltyN3(a) + e.getPenaltyN4(a);
      e.applyMask(u, a), h < c && (c = h, l = u);
    }
    return l;
  };
})(To);
var yr = {};
const Dt = gr, Xn = [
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
], Qn = [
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
yr.getBlocksCount = function(t, n) {
  switch (n) {
    case Dt.L:
      return Xn[(t - 1) * 4 + 0];
    case Dt.M:
      return Xn[(t - 1) * 4 + 1];
    case Dt.Q:
      return Xn[(t - 1) * 4 + 2];
    case Dt.H:
      return Xn[(t - 1) * 4 + 3];
    default:
      return;
  }
};
yr.getTotalCodewordsCount = function(t, n) {
  switch (n) {
    case Dt.L:
      return Qn[(t - 1) * 4 + 0];
    case Dt.M:
      return Qn[(t - 1) * 4 + 1];
    case Dt.Q:
      return Qn[(t - 1) * 4 + 2];
    case Dt.H:
      return Qn[(t - 1) * 4 + 3];
    default:
      return;
  }
};
var Eo = {}, br = {};
const In = new Uint8Array(512), or = new Uint8Array(256);
(function() {
  let t = 1;
  for (let n = 0; n < 255; n++)
    In[n] = t, or[t] = n, t <<= 1, t & 256 && (t ^= 285);
  for (let n = 255; n < 512; n++)
    In[n] = In[n - 255];
})();
br.log = function(t) {
  if (t < 1) throw new Error("log(" + t + ")");
  return or[t];
};
br.exp = function(t) {
  return In[t];
};
br.mul = function(t, n) {
  return t === 0 || n === 0 ? 0 : In[or[t] + or[n]];
};
(function(e) {
  const t = br;
  e.mul = function(r, a) {
    const s = new Uint8Array(r.length + a.length - 1);
    for (let o = 0; o < r.length; o++)
      for (let l = 0; l < a.length; l++)
        s[o + l] ^= t.mul(r[o], a[l]);
    return s;
  }, e.mod = function(r, a) {
    let s = new Uint8Array(r);
    for (; s.length - a.length >= 0; ) {
      const o = s[0];
      for (let c = 0; c < a.length; c++)
        s[c] ^= t.mul(a[c], o);
      let l = 0;
      for (; l < s.length && s[l] === 0; ) l++;
      s = s.slice(l);
    }
    return s;
  }, e.generateECPolynomial = function(r) {
    let a = new Uint8Array([1]);
    for (let s = 0; s < r; s++)
      a = e.mul(a, new Uint8Array([1, t.exp(s)]));
    return a;
  };
})(Eo);
const Mo = Eo;
function _a(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
_a.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = Mo.generateECPolynomial(this.degree);
};
_a.prototype.encode = function(t) {
  if (!this.genPoly)
    throw new Error("Encoder not initialized");
  const n = new Uint8Array(t.length + this.degree);
  n.set(t);
  const r = Mo.mod(n, this.genPoly), a = this.degree - r.length;
  if (a > 0) {
    const s = new Uint8Array(this.degree);
    return s.set(r, a), s;
  }
  return r;
};
var rh = _a, Ro = {}, Ot = {}, xa = {};
xa.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var Ct = {};
const Po = "[0-9]+", ah = "[A-Z $%*+\\-./:]+";
let Cn = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
Cn = Cn.replace(/u/g, "\\u");
const sh = "(?:(?![A-Z0-9 $%*+\\-./:]|" + Cn + `)(?:.|[\r
]))+`;
Ct.KANJI = new RegExp(Cn, "g");
Ct.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
Ct.BYTE = new RegExp(sh, "g");
Ct.NUMERIC = new RegExp(Po, "g");
Ct.ALPHANUMERIC = new RegExp(ah, "g");
const ih = new RegExp("^" + Cn + "$"), oh = new RegExp("^" + Po + "$"), lh = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
Ct.testKanji = function(t) {
  return ih.test(t);
};
Ct.testNumeric = function(t) {
  return oh.test(t);
};
Ct.testAlphanumeric = function(t) {
  return lh.test(t);
};
(function(e) {
  const t = xa, n = Ct;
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
  }, e.getCharCountIndicator = function(s, o) {
    if (!s.ccBits) throw new Error("Invalid mode: " + s);
    if (!t.isValid(o))
      throw new Error("Invalid version: " + o);
    return o >= 1 && o < 10 ? s.ccBits[0] : o < 27 ? s.ccBits[1] : s.ccBits[2];
  }, e.getBestModeForData = function(s) {
    return n.testNumeric(s) ? e.NUMERIC : n.testAlphanumeric(s) ? e.ALPHANUMERIC : n.testKanji(s) ? e.KANJI : e.BYTE;
  }, e.toString = function(s) {
    if (s && s.id) return s.id;
    throw new Error("Invalid mode");
  }, e.isValid = function(s) {
    return s && s.bit && s.ccBits;
  };
  function r(a) {
    if (typeof a != "string")
      throw new Error("Param is not a string");
    switch (a.toLowerCase()) {
      case "numeric":
        return e.NUMERIC;
      case "alphanumeric":
        return e.ALPHANUMERIC;
      case "kanji":
        return e.KANJI;
      case "byte":
        return e.BYTE;
      default:
        throw new Error("Unknown mode: " + a);
    }
  }
  e.from = function(s, o) {
    if (e.isValid(s))
      return s;
    try {
      return r(s);
    } catch {
      return o;
    }
  };
})(Ot);
(function(e) {
  const t = it, n = yr, r = gr, a = Ot, s = xa, o = 7973, l = t.getBCHDigit(o);
  function c(y, _, b) {
    for (let p = 1; p <= 40; p++)
      if (_ <= e.getCapacity(p, b, y))
        return p;
  }
  function u(y, _) {
    return a.getCharCountIndicator(y, _) + 4;
  }
  function h(y, _) {
    let b = 0;
    return y.forEach(function(p) {
      const w = u(p.mode, _);
      b += w + p.getBitsLength();
    }), b;
  }
  function m(y, _) {
    for (let b = 1; b <= 40; b++)
      if (h(y, b) <= e.getCapacity(b, _, a.MIXED))
        return b;
  }
  e.from = function(_, b) {
    return s.isValid(_) ? parseInt(_, 10) : b;
  }, e.getCapacity = function(_, b, p) {
    if (!s.isValid(_))
      throw new Error("Invalid QR Code version");
    typeof p > "u" && (p = a.BYTE);
    const w = t.getSymbolTotalCodewords(_), g = n.getTotalCodewordsCount(_, b), N = (w - g) * 8;
    if (p === a.MIXED) return N;
    const x = N - u(p, _);
    switch (p) {
      case a.NUMERIC:
        return Math.floor(x / 10 * 3);
      case a.ALPHANUMERIC:
        return Math.floor(x / 11 * 2);
      case a.KANJI:
        return Math.floor(x / 13);
      case a.BYTE:
      default:
        return Math.floor(x / 8);
    }
  }, e.getBestVersionForData = function(_, b) {
    let p;
    const w = r.from(b, r.M);
    if (Array.isArray(_)) {
      if (_.length > 1)
        return m(_, w);
      if (_.length === 0)
        return 1;
      p = _[0];
    } else
      p = _;
    return c(p.mode, p.getLength(), w);
  }, e.getEncodedBits = function(_) {
    if (!s.isValid(_) || _ < 7)
      throw new Error("Invalid QR Code version");
    let b = _ << 12;
    for (; t.getBCHDigit(b) - l >= 0; )
      b ^= o << t.getBCHDigit(b) - l;
    return _ << 12 | b;
  };
})(Ro);
var Lo = {};
const na = it, Uo = 1335, ch = 21522, Ys = na.getBCHDigit(Uo);
Lo.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; na.getBCHDigit(a) - Ys >= 0; )
    a ^= Uo << na.getBCHDigit(a) - Ys;
  return (r << 10 | a) ^ ch;
};
var $o = {};
const uh = Ot;
function rn(e) {
  this.mode = uh.NUMERIC, this.data = e.toString();
}
rn.getBitsLength = function(t) {
  return 10 * Math.floor(t / 3) + (t % 3 ? t % 3 * 3 + 1 : 0);
};
rn.prototype.getLength = function() {
  return this.data.length;
};
rn.prototype.getBitsLength = function() {
  return rn.getBitsLength(this.data.length);
};
rn.prototype.write = function(t) {
  let n, r, a;
  for (n = 0; n + 3 <= this.data.length; n += 3)
    r = this.data.substr(n, 3), a = parseInt(r, 10), t.put(a, 10);
  const s = this.data.length - n;
  s > 0 && (r = this.data.substr(n), a = parseInt(r, 10), t.put(a, s * 3 + 1));
};
var dh = rn;
const hh = Ot, Or = [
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
  this.mode = hh.ALPHANUMERIC, this.data = e;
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
    let r = Or.indexOf(this.data[n]) * 45;
    r += Or.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(Or.indexOf(this.data[n]), 6);
};
var fh = an;
const mh = Ot;
function sn(e) {
  this.mode = mh.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
}
sn.getBitsLength = function(t) {
  return t * 8;
};
sn.prototype.getLength = function() {
  return this.data.length;
};
sn.prototype.getBitsLength = function() {
  return sn.getBitsLength(this.data.length);
};
sn.prototype.write = function(e) {
  for (let t = 0, n = this.data.length; t < n; t++)
    e.put(this.data[t], 8);
};
var ph = sn;
const gh = Ot, yh = it;
function on(e) {
  this.mode = gh.KANJI, this.data = e;
}
on.getBitsLength = function(t) {
  return t * 13;
};
on.prototype.getLength = function() {
  return this.data.length;
};
on.prototype.getBitsLength = function() {
  return on.getBitsLength(this.data.length);
};
on.prototype.write = function(e) {
  let t;
  for (t = 0; t < this.data.length; t++) {
    let n = yh.toSJIS(this.data[t]);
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
var bh = on, Bo = { exports: {} };
(function(e) {
  var t = {
    single_source_shortest_paths: function(n, r, a) {
      var s = {}, o = {};
      o[r] = 0;
      var l = t.PriorityQueue.make();
      l.push(r, 0);
      for (var c, u, h, m, y, _, b, p, w; !l.empty(); ) {
        c = l.pop(), u = c.value, m = c.cost, y = n[u] || {};
        for (h in y)
          y.hasOwnProperty(h) && (_ = y[h], b = m + _, p = o[h], w = typeof o[h] > "u", (w || p > b) && (o[h] = b, l.push(h, b), s[h] = u));
      }
      if (typeof a < "u" && typeof o[a] > "u") {
        var g = ["Could not find a path from ", r, " to ", a, "."].join("");
        throw new Error(g);
      }
      return s;
    },
    extract_shortest_path_from_predecessor_list: function(n, r) {
      for (var a = [], s = r; s; )
        a.push(s), n[s], s = n[s];
      return a.reverse(), a;
    },
    find_path: function(n, r, a) {
      var s = t.single_source_shortest_paths(n, r, a);
      return t.extract_shortest_path_from_predecessor_list(
        s,
        a
      );
    },
    /**
     * A very naive priority queue implementation.
     */
    PriorityQueue: {
      make: function(n) {
        var r = t.PriorityQueue, a = {}, s;
        n = n || {};
        for (s in r)
          r.hasOwnProperty(s) && (a[s] = r[s]);
        return a.queue = [], a.sorter = n.sorter || r.default_sorter, a;
      },
      default_sorter: function(n, r) {
        return n.cost - r.cost;
      },
      /**
       * Add a new item to the queue and ensure the highest priority element
       * is at the front of the queue.
       */
      push: function(n, r) {
        var a = { value: n, cost: r };
        this.queue.push(a), this.queue.sort(this.sorter);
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
})(Bo);
var vh = Bo.exports;
(function(e) {
  const t = Ot, n = dh, r = fh, a = ph, s = bh, o = Ct, l = it, c = vh;
  function u(g) {
    return unescape(encodeURIComponent(g)).length;
  }
  function h(g, N, x) {
    const v = [];
    let S;
    for (; (S = g.exec(x)) !== null; )
      v.push({
        data: S[0],
        index: S.index,
        mode: N,
        length: S[0].length
      });
    return v;
  }
  function m(g) {
    const N = h(o.NUMERIC, t.NUMERIC, g), x = h(o.ALPHANUMERIC, t.ALPHANUMERIC, g);
    let v, S;
    return l.isKanjiModeEnabled() ? (v = h(o.BYTE, t.BYTE, g), S = h(o.KANJI, t.KANJI, g)) : (v = h(o.BYTE_KANJI, t.BYTE, g), S = []), N.concat(x, v, S).sort(function(W, z) {
      return W.index - z.index;
    }).map(function(W) {
      return {
        data: W.data,
        mode: W.mode,
        length: W.length
      };
    });
  }
  function y(g, N) {
    switch (N) {
      case t.NUMERIC:
        return n.getBitsLength(g);
      case t.ALPHANUMERIC:
        return r.getBitsLength(g);
      case t.KANJI:
        return s.getBitsLength(g);
      case t.BYTE:
        return a.getBitsLength(g);
    }
  }
  function _(g) {
    return g.reduce(function(N, x) {
      const v = N.length - 1 >= 0 ? N[N.length - 1] : null;
      return v && v.mode === x.mode ? (N[N.length - 1].data += x.data, N) : (N.push(x), N);
    }, []);
  }
  function b(g) {
    const N = [];
    for (let x = 0; x < g.length; x++) {
      const v = g[x];
      switch (v.mode) {
        case t.NUMERIC:
          N.push([
            v,
            { data: v.data, mode: t.ALPHANUMERIC, length: v.length },
            { data: v.data, mode: t.BYTE, length: v.length }
          ]);
          break;
        case t.ALPHANUMERIC:
          N.push([
            v,
            { data: v.data, mode: t.BYTE, length: v.length }
          ]);
          break;
        case t.KANJI:
          N.push([
            v,
            { data: v.data, mode: t.BYTE, length: u(v.data) }
          ]);
          break;
        case t.BYTE:
          N.push([
            { data: v.data, mode: t.BYTE, length: u(v.data) }
          ]);
      }
    }
    return N;
  }
  function p(g, N) {
    const x = {}, v = { start: {} };
    let S = ["start"];
    for (let A = 0; A < g.length; A++) {
      const W = g[A], z = [];
      for (let j = 0; j < W.length; j++) {
        const k = W[j], P = "" + A + j;
        z.push(P), x[P] = { node: k, lastCount: 0 }, v[P] = {};
        for (let R = 0; R < S.length; R++) {
          const D = S[R];
          x[D] && x[D].node.mode === k.mode ? (v[D][P] = y(x[D].lastCount + k.length, k.mode) - y(x[D].lastCount, k.mode), x[D].lastCount += k.length) : (x[D] && (x[D].lastCount = k.length), v[D][P] = y(k.length, k.mode) + 4 + t.getCharCountIndicator(k.mode, N));
        }
      }
      S = z;
    }
    for (let A = 0; A < S.length; A++)
      v[S[A]].end = 0;
    return { map: v, table: x };
  }
  function w(g, N) {
    let x;
    const v = t.getBestModeForData(g);
    if (x = t.from(N, v), x !== t.BYTE && x.bit < v.bit)
      throw new Error('"' + g + '" cannot be encoded with mode ' + t.toString(x) + `.
 Suggested mode is: ` + t.toString(v));
    switch (x === t.KANJI && !l.isKanjiModeEnabled() && (x = t.BYTE), x) {
      case t.NUMERIC:
        return new n(g);
      case t.ALPHANUMERIC:
        return new r(g);
      case t.KANJI:
        return new s(g);
      case t.BYTE:
        return new a(g);
    }
  }
  e.fromArray = function(N) {
    return N.reduce(function(x, v) {
      return typeof v == "string" ? x.push(w(v, null)) : v.data && x.push(w(v.data, v.mode)), x;
    }, []);
  }, e.fromString = function(N, x) {
    const v = m(N, l.isKanjiModeEnabled()), S = b(v), A = p(S, x), W = c.find_path(A.map, "start", "end"), z = [];
    for (let j = 1; j < W.length - 1; j++)
      z.push(A.table[W[j]].node);
    return e.fromArray(_(z));
  }, e.rawSplit = function(N) {
    return e.fromArray(
      m(N, l.isKanjiModeEnabled())
    );
  };
})($o);
const vr = it, Fr = gr, _h = eh, xh = th, Ih = So, Ch = Ao, ra = To, aa = yr, kh = rh, lr = Ro, wh = Lo, Nh = Ot, jr = $o;
function Sh(e, t) {
  const n = e.size, r = Ch.getPositions(t);
  for (let a = 0; a < r.length; a++) {
    const s = r[a][0], o = r[a][1];
    for (let l = -1; l <= 7; l++)
      if (!(s + l <= -1 || n <= s + l))
        for (let c = -1; c <= 7; c++)
          o + c <= -1 || n <= o + c || (l >= 0 && l <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && c >= 2 && c <= 4 ? e.set(s + l, o + c, !0, !0) : e.set(s + l, o + c, !1, !0));
  }
}
function Ah(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function Th(e, t) {
  const n = Ih.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const a = n[r][0], s = n[r][1];
    for (let o = -2; o <= 2; o++)
      for (let l = -2; l <= 2; l++)
        o === -2 || o === 2 || l === -2 || l === 2 || o === 0 && l === 0 ? e.set(a + o, s + l, !0, !0) : e.set(a + o, s + l, !1, !0);
  }
}
function Eh(e, t) {
  const n = e.size, r = lr.getEncodedBits(t);
  let a, s, o;
  for (let l = 0; l < 18; l++)
    a = Math.floor(l / 3), s = l % 3 + n - 8 - 3, o = (r >> l & 1) === 1, e.set(a, s, o, !0), e.set(s, a, o, !0);
}
function qr(e, t, n) {
  const r = e.size, a = wh.getEncodedBits(t, n);
  let s, o;
  for (s = 0; s < 15; s++)
    o = (a >> s & 1) === 1, s < 6 ? e.set(s, 8, o, !0) : s < 8 ? e.set(s + 1, 8, o, !0) : e.set(r - 15 + s, 8, o, !0), s < 8 ? e.set(8, r - s - 1, o, !0) : s < 9 ? e.set(8, 15 - s - 1 + 1, o, !0) : e.set(8, 15 - s - 1, o, !0);
  e.set(r - 8, 8, 1, !0);
}
function Mh(e, t) {
  const n = e.size;
  let r = -1, a = n - 1, s = 7, o = 0;
  for (let l = n - 1; l > 0; l -= 2)
    for (l === 6 && l--; ; ) {
      for (let c = 0; c < 2; c++)
        if (!e.isReserved(a, l - c)) {
          let u = !1;
          o < t.length && (u = (t[o] >>> s & 1) === 1), e.set(a, l - c, u), s--, s === -1 && (o++, s = 7);
        }
      if (a += r, a < 0 || n <= a) {
        a -= r, r = -r;
        break;
      }
    }
}
function Rh(e, t, n) {
  const r = new _h();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), Nh.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const a = vr.getSymbolTotalCodewords(e), s = aa.getTotalCodewordsCount(e, t), o = (a - s) * 8;
  for (r.getLengthInBits() + 4 <= o && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const l = (o - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return Ph(r, e, t);
}
function Ph(e, t, n) {
  const r = vr.getSymbolTotalCodewords(t), a = aa.getTotalCodewordsCount(t, n), s = r - a, o = aa.getBlocksCount(t, n), l = r % o, c = o - l, u = Math.floor(r / o), h = Math.floor(s / o), m = h + 1, y = u - h, _ = new kh(y);
  let b = 0;
  const p = new Array(o), w = new Array(o);
  let g = 0;
  const N = new Uint8Array(e.buffer);
  for (let W = 0; W < o; W++) {
    const z = W < c ? h : m;
    p[W] = N.slice(b, b + z), w[W] = _.encode(p[W]), b += z, g = Math.max(g, z);
  }
  const x = new Uint8Array(r);
  let v = 0, S, A;
  for (S = 0; S < g; S++)
    for (A = 0; A < o; A++)
      S < p[A].length && (x[v++] = p[A][S]);
  for (S = 0; S < y; S++)
    for (A = 0; A < o; A++)
      x[v++] = w[A][S];
  return x;
}
function Lh(e, t, n, r) {
  let a;
  if (Array.isArray(e))
    a = jr.fromArray(e);
  else if (typeof e == "string") {
    let u = t;
    if (!u) {
      const h = jr.rawSplit(e);
      u = lr.getBestVersionForData(h, n);
    }
    a = jr.fromString(e, u || 40);
  } else
    throw new Error("Invalid data");
  const s = lr.getBestVersionForData(a, n);
  if (!s)
    throw new Error("The amount of data is too big to be stored in a QR Code");
  if (!t)
    t = s;
  else if (t < s)
    throw new Error(
      `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + s + `.
`
    );
  const o = Rh(t, n, a), l = vr.getSymbolSize(t), c = new xh(l);
  return Sh(c, t), Ah(c), Th(c, t), qr(c, n, 0), t >= 7 && Eh(c, t), Mh(c, o), isNaN(r) && (r = ra.getBestMask(
    c,
    qr.bind(null, c, n)
  )), ra.applyMask(r, c), qr(c, n, r), {
    modules: c,
    version: t,
    errorCorrectionLevel: n,
    maskPattern: r,
    segments: a
  };
}
wo.create = function(t, n) {
  if (typeof t > "u" || t === "")
    throw new Error("No input text");
  let r = Fr.M, a, s;
  return typeof n < "u" && (r = Fr.from(n.errorCorrectionLevel, Fr.M), a = lr.from(n.version), s = ra.from(n.maskPattern), n.toSJISFunc && vr.setToSJISFunction(n.toSJISFunc)), Lh(t, a, r, s);
};
var Do = {}, Ia = {};
(function(e) {
  function t(n) {
    if (typeof n == "number" && (n = n.toString()), typeof n != "string")
      throw new Error("Color should be defined as hex string");
    let r = n.slice().replace("#", "").split("");
    if (r.length < 3 || r.length === 5 || r.length > 8)
      throw new Error("Invalid hex color: " + n);
    (r.length === 3 || r.length === 4) && (r = Array.prototype.concat.apply([], r.map(function(s) {
      return [s, s];
    }))), r.length === 6 && r.push("F", "F");
    const a = parseInt(r.join(""), 16);
    return {
      r: a >> 24 & 255,
      g: a >> 16 & 255,
      b: a >> 8 & 255,
      a: a & 255,
      hex: "#" + r.slice(0, 6).join("")
    };
  }
  e.getOptions = function(r) {
    r || (r = {}), r.color || (r.color = {});
    const a = typeof r.margin > "u" || r.margin === null || r.margin < 0 ? 4 : r.margin, s = r.width && r.width >= 21 ? r.width : void 0, o = r.scale || 4;
    return {
      width: s,
      scale: s ? 4 : o,
      margin: a,
      color: {
        dark: t(r.color.dark || "#000000ff"),
        light: t(r.color.light || "#ffffffff")
      },
      type: r.type,
      rendererOpts: r.rendererOpts || {}
    };
  }, e.getScale = function(r, a) {
    return a.width && a.width >= r + a.margin * 2 ? a.width / (r + a.margin * 2) : a.scale;
  }, e.getImageWidth = function(r, a) {
    const s = e.getScale(r, a);
    return Math.floor((r + a.margin * 2) * s);
  }, e.qrToImageData = function(r, a, s) {
    const o = a.modules.size, l = a.modules.data, c = e.getScale(o, s), u = Math.floor((o + s.margin * 2) * c), h = s.margin * c, m = [s.color.light, s.color.dark];
    for (let y = 0; y < u; y++)
      for (let _ = 0; _ < u; _++) {
        let b = (y * u + _) * 4, p = s.color.light;
        if (y >= h && _ >= h && y < u - h && _ < u - h) {
          const w = Math.floor((y - h) / c), g = Math.floor((_ - h) / c);
          p = m[l[w * o + g] ? 1 : 0];
        }
        r[b++] = p.r, r[b++] = p.g, r[b++] = p.b, r[b] = p.a;
      }
  };
})(Ia);
(function(e) {
  const t = Ia;
  function n(a, s, o) {
    a.clearRect(0, 0, s.width, s.height), s.style || (s.style = {}), s.height = o, s.width = o, s.style.height = o + "px", s.style.width = o + "px";
  }
  function r() {
    try {
      return document.createElement("canvas");
    } catch {
      throw new Error("You need to specify a canvas element");
    }
  }
  e.render = function(s, o, l) {
    let c = l, u = o;
    typeof c > "u" && (!o || !o.getContext) && (c = o, o = void 0), o || (u = r()), c = t.getOptions(c);
    const h = t.getImageWidth(s.modules.size, c), m = u.getContext("2d"), y = m.createImageData(h, h);
    return t.qrToImageData(y.data, s, c), n(m, u, h), m.putImageData(y, 0, 0), u;
  }, e.renderToDataURL = function(s, o, l) {
    let c = l;
    typeof c > "u" && (!o || !o.getContext) && (c = o, o = void 0), c || (c = {});
    const u = e.render(s, o, c), h = c.type || "image/png", m = c.rendererOpts || {};
    return u.toDataURL(h, m.quality);
  };
})(Do);
var Oo = {};
const Uh = Ia;
function Js(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function Wr(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function $h(e, t, n) {
  let r = "", a = 0, s = !1, o = 0;
  for (let l = 0; l < e.length; l++) {
    const c = Math.floor(l % t), u = Math.floor(l / t);
    !c && !s && (s = !0), e[l] ? (o++, l > 0 && c > 0 && e[l - 1] || (r += s ? Wr("M", c + n, 0.5 + u + n) : Wr("m", a, 0), a = 0, s = !1), c + 1 < t && e[l + 1] || (r += Wr("h", o), o = 0)) : a++;
  }
  return r;
}
Oo.render = function(t, n, r) {
  const a = Uh.getOptions(n), s = t.modules.size, o = t.modules.data, l = s + a.margin * 2, c = a.color.light.a ? "<path " + Js(a.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", u = "<path " + Js(a.color.dark, "stroke") + ' d="' + $h(o, s, a.margin) + '"/>', h = 'viewBox="0 0 ' + l + " " + l + '"', y = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + h + ' shape-rendering="crispEdges">' + c + u + `</svg>
`;
  return typeof r == "function" && r(null, y), y;
};
const Bh = Qd, sa = wo, Fo = Do, Dh = Oo;
function Ca(e, t, n, r, a) {
  const s = [].slice.call(arguments, 1), o = s.length, l = typeof s[o - 1] == "function";
  if (!l && !Bh())
    throw new Error("Callback required as last argument");
  if (l) {
    if (o < 2)
      throw new Error("Too few arguments provided");
    o === 2 ? (a = n, n = t, t = r = void 0) : o === 3 && (t.getContext && typeof a > "u" ? (a = r, r = void 0) : (a = r, r = n, n = t, t = void 0));
  } else {
    if (o < 1)
      throw new Error("Too few arguments provided");
    return o === 1 ? (n = t, t = r = void 0) : o === 2 && !t.getContext && (r = n, n = t, t = void 0), new Promise(function(c, u) {
      try {
        const h = sa.create(n, r);
        c(e(h, t, r));
      } catch (h) {
        u(h);
      }
    });
  }
  try {
    const c = sa.create(n, r);
    a(null, e(c, t, r));
  } catch (c) {
    a(c);
  }
}
wn.create = sa.create;
wn.toCanvas = Ca.bind(null, Fo.render);
wn.toDataURL = Ca.bind(null, Fo.renderToDataURL);
wn.toString = Ca.bind(null, function(e, t, n) {
  return Dh.render(e, n);
});
function Oh({ presentation: e }) {
  const [t, n] = I(""), r = e.kind === "qr" ? e.url : "";
  return q(() => {
    let a = !1;
    if (n(""), !!r)
      return wn.toDataURL(r, { margin: 1, width: 240, errorCorrectionLevel: "M" }).then((s) => {
        a || n(s);
      }).catch((s) => {
        console.warn("[GuestContinue] QR code failed", s instanceof Error ? s.message : s);
      }), () => {
        a = !0;
      };
  }, [r]), e.kind === "none" ? null : e.kind === "link" ? /* @__PURE__ */ i("a", { href: e.url, children: "Log in to continue this chat" }) : /* @__PURE__ */ d("div", { children: [
    t ? /* @__PURE__ */ i("img", { src: t, width: 240, height: 240, alt: "QR code that opens the login page so this chat can continue" }) : /* @__PURE__ */ i("p", { children: "Preparing the login code…" }),
    /* @__PURE__ */ i("p", { children: "Scan to log in and continue this chat" })
  ] });
}
function Xs({
  gate: e,
  currencyExponent: t = 2,
  busy: n = !1,
  onSelectFunding: r,
  onRenew: a,
  onByok: s,
  surface: o = "browser"
}) {
  const l = $c(e, t), [c, u] = I(""), h = Bc({
    outcome: e.phase === "login_required" ? "login_required" : "chat",
    loginUrl: e.loginUrl,
    surface: o
  });
  if (!l.visible && e.phase !== "denied" && e.phase !== "login_required") return null;
  const m = e.decision && e.decision.mode === "caller_required" ? e.decision.options.ownerResale : null;
  return /* @__PURE__ */ d("section", { className: "nexus-funding-quick", role: "dialog", "aria-label": "How this chat is paid", children: [
    l.meter ? /* @__PURE__ */ i("p", { className: "nexus-funding-quick__meter", children: l.meter }) : null,
    l.switchMessage ? /* @__PURE__ */ i("p", { className: "nexus-funding-quick__switch", children: l.switchMessage }) : null,
    e.phase === "denied" ? /* @__PURE__ */ i("p", { className: "nexus-funding-quick__switch", children: e.reason || "This agent is not available." }) : null,
    l.marginLabel ? /* @__PURE__ */ i("p", { className: "nexus-funding-quick__meter", children: l.marginLabel }) : null,
    l.modalityGaps.map((y) => /* @__PURE__ */ i("p", { className: "nexus-funding-quick__gap", children: y }, y)),
    /* @__PURE__ */ d("div", { className: "nexus-funding-quick__actions", children: [
      l.showByo ? /* @__PURE__ */ i("button", { type: "button", disabled: n, onClick: () => r == null ? void 0 : r("byo"), children: "Use my subscription" }) : null,
      l.showByo && s ? /* @__PURE__ */ i("button", { type: "button", disabled: n, onClick: s, children: "Add my own key" }) : null,
      l.showResale ? /* @__PURE__ */ i("button", { type: "button", disabled: n, onClick: () => r == null ? void 0 : r("owner_resale"), children: "Buy a pass" }) : null,
      e.phase === "open" && e.reason === "expired" && a ? /* @__PURE__ */ i("button", { type: "button", disabled: n, onClick: a, children: "Renew" }) : null
    ] }),
    l.showResale && m ? /* @__PURE__ */ d("label", { className: "nexus-funding-quick__pass", children: [
      "Pass amount (",
      m.minPassMinor,
      m.maxPassMinor != null ? `–${m.maxPassMinor}` : "",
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
    /* @__PURE__ */ i(Oh, { presentation: h })
  ] });
}
function zr(e) {
  return e && typeof e == "object" ? e : null;
}
function Fh(e, t) {
  if (Array.isArray(e)) return e;
  const n = zr(e);
  if (!n) return [];
  for (const a of t)
    if (Array.isArray(n[a])) return n[a];
  const r = zr(n.data) || zr(n.responseObject);
  if (!r) return [];
  for (const a of t)
    if (Array.isArray(r[a])) return r[a];
  return [];
}
function jh(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function qh(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function Fe(e, t) {
  for (const n of t) {
    const r = e[n];
    if (typeof r == "string" && r.trim()) return r.trim();
  }
  return "";
}
function Wh(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const bg = Dc, zh = jc;
function jo(e) {
  return no(e);
}
function Hh(e, t) {
  const n = Fe(e, [
    "oneLineSummary",
    "lastMessagePreview",
    "summary",
    "lastMessage",
    "preview",
    "lastText"
  ]);
  return n && n !== t ? n : "";
}
function en(e) {
  var n;
  const t = e.trim().split(/\s+/).filter(Boolean);
  return t.length >= 2 ? (t[0][0] + t[1][0]).toUpperCase() : ((n = t[0]) == null ? void 0 : n.slice(0, 2).toUpperCase()) || "?";
}
function qo(e, t) {
  const n = Fe(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = jh(e), a = jo(e), s = Fe(e, ["parentConversationId"]) || null, o = Fe(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: Fc(e.ownerAttribution),
    orgId: Fe(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: Fe(e, ["roomId"]) || null,
    contactId: Fe(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: Fe(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: Fe(e, ["agentId"]) || null,
    title: a,
    summary: Hh(e, a),
    messageCount: Hr(e, ["messageCount"]),
    avatarUrl: nf(e),
    avatarName: Fe(e, ["agentName"]) || zh(e) || a,
    agentName: Fe(e, ["agentName"]) || null,
    kind: r,
    scope: Fe(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: Wh(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: Hr(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: Hr(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: s,
    conversationRole: o === "primary" || o === "subagent" || o === "agent_run" || o === "notifications" ? o : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: Kh(e.assetPresence),
    lastModelId: Fe(e, ["lastModelId"]) || null,
    lastPreferredHostingType: Fe(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: Fe(e, ["lastReasoningEffort"]) || null
  };
}
function Hr(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function Kh(e) {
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
function Vh(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function Gh(e) {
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
function Yh(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function ln(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function Jh(e, t, n = {}) {
  return t.filter(
    (a) => ln(a) && a.parentConversationId === e.conversationId
  ).filter((a) => a.streaming || a.id === n.activeRowId ? !0 : n.parentFocused ? !1 : a.unreadCount > 0).sort((a, s) => Number(s.streaming) - Number(a.streaming) || s.updatedAt - a.updatedAt);
}
function Xh(e) {
  const t = new Set(
    e.filter((a) => !ln(a) && a.conversationId).map((a) => a.conversationId)
  ), n = [], r = [];
  for (const a of e) {
    if (!ln(a)) {
      n.push(a);
      continue;
    }
    a.parentConversationId && t.has(a.parentConversationId) || a.streaming && r.push(a);
  }
  return { parents: n, children: r };
}
function Qh(e, t = {}) {
  const n = (s) => s.kind === "room" || s.kind === "group" ? null : (s.contactId || s.virtualEmployeeId || s.agentId || "").trim() || null, r = /* @__PURE__ */ new Map();
  e.forEach((s, o) => {
    var u;
    if (ln(s) || s.pinned || (u = t.isActive) != null && u.call(t, s)) return;
    const l = n(s);
    if (!l) return;
    const c = r.get(l);
    (c == null || s.updatedAt > e[c].updatedAt) && r.set(l, o);
  });
  const a = new Set(r.values());
  return e.filter((s, o) => {
    var c;
    return !n(s) || ln(s) || s.pinned || (c = t.isActive) != null && c.call(t, s) ? !0 : a.has(o);
  });
}
function ia(e, t) {
  return Oc({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function Zh(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function ef(e, t) {
  const n = t == null ? void 0 : t[e.key];
  return n === "expired" || n === "error" ? n : e.expired ? "expired" : e.status === "error" ? "error" : e.status === "expired" ? "expired" : "ok";
}
function Wo(e) {
  return e === "expired" || e === "error";
}
function zo(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => [r.virtualEmployeeId, r.agentId, r.contactId].map((s) => (s || "").trim()).filter(Boolean).includes(n)) : [];
}
function tf(e, t) {
  const n = [e.contactId, e.virtualEmployeeId, e.agentId].map((r) => (r || "").trim()).filter(Boolean);
  for (const r of n) {
    const a = t(r), s = a != null && a.id ? String(a.id).trim() : "";
    if (s) return s;
  }
  return n[0];
}
function Kr(e, t) {
  const n = e[t];
  return n && typeof n == "object" && !Array.isArray(n) ? n : null;
}
function nf(e) {
  const t = Fe(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = Kr(e, "agent") || Kr(e, "virtualEmployee") || Kr(e, "contact");
  return n && Fe(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
}
function Ho(e, t) {
  return e.map((n) => {
    const r = t.find((l) => {
      const c = [l.id, l.virtualEmployeeId, l.agentId].map((h) => (h || "").trim()).filter(Boolean);
      return [n.contactId, n.virtualEmployeeId, n.agentId].map((h) => (h || "").trim()).filter(Boolean).some((h) => c.includes(h));
    }), a = typeof (r == null ? void 0 : r.avatarUrl) == "string" ? r.avatarUrl.trim() : "", s = typeof n.avatarUrl == "string" ? n.avatarUrl.trim() : "", o = a || s || null;
    return o === n.avatarUrl ? n : { ...n, avatarUrl: o };
  });
}
function Ko(e) {
  return [...e].sort((t, n) => n.updatedAt - t.updatedAt || t.title.localeCompare(n.title));
}
const rf = "__single__";
function af(e, t = [], n = {}) {
  const r = [];
  for (const a of e) {
    const s = qo(a, {
      key: rf,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    s && r.push(s);
  }
  return Ko(Ho(r, t));
}
function sf({ contact: e, chat: t, client: n, onClose: r }) {
  var h, m, y;
  const [a, s] = I([]), [o, l] = I(!1);
  if (q(() => {
    e && (async () => {
      try {
        if (typeof t.history == "function") {
          const w = await t.history(e, { includeArchived: !0 });
          s(
            w.map((g) => ({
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
        const _ = await n.send("anx.communicate.conversations.list", {
          contactId: e.id,
          limit: 20
        }), b = _ && typeof _ == "object" && "data" in _ ? _.data : _, p = Array.isArray(b == null ? void 0 : b.items) ? b.items : Array.isArray(b == null ? void 0 : b.conversations) ? b.conversations : [];
        s(p);
      } catch {
        s([]);
      }
    })();
  }, [t, n, e]), !e) return null;
  const c = ((h = a.find((_) => String(_.status || "active").toLowerCase() !== "archived")) == null ? void 0 : h.conversationId) || ((m = a[0]) == null ? void 0 : m.conversationId), u = ((y = t.getState().panels[t.getState().activePanelIndex]) == null ? void 0 : y.conversationId) || t.getState().conversationId;
  return /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-backdrop", onClick: r, role: "presentation", children: /* @__PURE__ */ d(
    "div",
    {
      className: "nexus-chat__sheet",
      onClick: (_) => _.stopPropagation(),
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
        a.length ? /* @__PURE__ */ i("ul", { style: { margin: "12px 0", paddingLeft: 18, fontSize: 13 }, children: a.map((_) => /* @__PURE__ */ i("li", { children: /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            style: { marginBottom: 4 },
            onClick: () => {
              n ? oo(n, t, _.conversationId).then(r) : t.listMessages(_.conversationId).then((b) => {
                t.rehydrateTurns(
                  b.map((p) => ({
                    id: p.id,
                    role: String(p.role || "assistant"),
                    content: String(p.content ?? p.text ?? "")
                  })),
                  { conversationId: _.conversationId, detachStream: !0 }
                ), r();
              });
            },
            children: [
              "Open ",
              jo(_),
              _.status && _.status !== "active" ? ` (${_.status})` : ""
            ]
          }
        ) }, _.conversationId)) }) : /* @__PURE__ */ i("p", { style: { fontSize: 13, color: "var(--nx-chat-muted)" }, children: "No conversation history loaded." }),
        /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => l((_) => !_), children: "Details" }),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => void kn(t, e.id, e).then(r),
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
              onClick: () => void t.resetConversation(e, u || c || null).then(async (_) => {
                t.rehydrateTurns([], { conversationId: _.conversationId, detachStream: !0 }), await t.streamInit({ conversationId: _.conversationId, contactId: e.id }), r();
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
function rr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Vo(e) {
  if (!e) return null;
  const t = e.embodiment;
  if (rr(t)) return t;
  if (t === null) return null;
  const n = e.settings;
  return rr(n) && rr(n.embodiment) ? n.embodiment : null;
}
function of(e) {
  if (rr(e))
    return typeof e.lipSyncEnabled == "boolean" ? e.lipSyncEnabled : void 0;
}
function Go(e, t = "owner") {
  const n = e == null ? void 0 : e.embodimentFace;
  return n === "public" || n === "owner" ? n : t;
}
function Yo(e, t, n = {}) {
  if (!e || !t || !t.trim()) return !1;
  const r = n.enabled !== !1;
  return e.playEmbodimentInlineTags ? (e.playEmbodimentInlineTags(t, { enabled: r, source: "chat", face: n.face }), !0) : e.playInlineTags ? (e.playInlineTags(t, { enabled: r, source: "chat" }), !0) : !1;
}
function Qs(e, t, n = {}) {
  return e != null && e.playEmbodimentRoutine ? (e.playEmbodimentRoutine(t, { source: "session", face: n.face }), !0) : !1;
}
function Zs(e, t) {
  if (!(e != null && e.setMood)) return !1;
  const n = typeof t == "string" ? t.trim() : "";
  return n ? (e.setMood(n, "agent", "emotion"), !0) : !1;
}
function lf(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, a = t.now ?? (() => Date.now());
  let s = null, o, l = null, c = Number.NEGATIVE_INFINITY;
  const u = (h) => {
    Zs(e, h), s = h;
  };
  return (h) => {
    var b, p, w;
    if (!e || !h) return;
    const m = typeof h.presenceMood == "string" ? h.presenceMood.trim() : "";
    m && m !== s && u(m);
    const y = h.lastReactionBeat;
    y != null && y.cue && (l == null || y.seq > l) && (Yo(e, y.cue, { face: n, enabled: !0 }), l = y.seq, y.mood && y.mood !== s && u(y.mood), (b = t.onBeatPlayed) == null || b.call(t, y.seq));
    const _ = h.phase;
    if (_ !== o) {
      if (_ === "listening") {
        const g = a();
        g - c >= r && (c = g, (p = e.playEmbodimentRoutine) == null || p.call(e, "onListen", { source: "companion", face: n }));
      } else if (_ === "thinking")
        (w = e.playEmbodimentRoutine) == null || w.call(e, "onThink", { source: "companion", face: n });
      else if (o === "thinking" || o === "speaking") {
        const g = m || (h.defaultMood ?? "");
        g && (Zs(e, g), s = g);
      }
      o = _;
    }
  };
}
function cf(e, t) {
  const n = [];
  return e.forEach((r, a) => {
    if (r.role !== "assistant") return;
    const s = typeof r.text == "string" ? r.text : "";
    if (!s.trim()) return;
    const o = r.id != null ? String(r.id) : `idx:${a}:${s.length}`;
    t.has(o) || (t.add(o), n.push({ key: o, text: s }));
  }), n;
}
const Jo = "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm";
function uf(e, t) {
  var a;
  if (!e) return null;
  const n = (t == null ? void 0 : t(e)) || {
    vrmUrl: e.vrmUrl,
    gestureManifestUrl: e.gestureManifestUrl,
    mood: e.defaultMood || "neutral",
    clothes: e.clothes,
    lipSyncEnabled: ((a = e.settings) == null ? void 0 : a.lip_sync_enabled) !== !1,
    // Carry the catalog gate status through: without it the character-kit gate
    // refuses a non-platform VRM (`missing_validation_status`) and 3D avatars
    // silently drop. Mirrors `presenceToCompanionProps`.
    validationStatus: e.vrmValidationStatus ?? null
  }, r = Vo(e);
  return {
    vrmUrl: n.vrmUrl || Jo,
    gestureManifestUrl: n.gestureManifestUrl || void 0,
    mood: n.mood || "neutral",
    clothes: n.clothes,
    lipSyncEnabled: n.lipSyncEnabled !== !1,
    embodiment: r ?? n.embodiment ?? null,
    validationStatus: n.validationStatus ?? e.vrmValidationStatus ?? null
  };
}
function df({
  presence: e,
  playbackStream: t,
  audioContext: n,
  className: r,
  style: a,
  sceneMode: s = !1,
  onHostReady: o
}) {
  var x;
  const [l, c] = I(null), [u, h] = I(null), [m, y] = I(null), _ = o, b = ae(
    (v) => {
      y(v), _ == null || _(v);
    },
    [_]
  );
  if (q(() => {
    let v = !1;
    return import(
      /* webpackChunkName: "nexus-character-react" */
      "@nexus/character-react"
    ).then((S) => {
      v || c(S);
    }).catch((S) => {
      v || h(S instanceof Error ? S.message : "Failed to load avatar module");
    }), () => {
      v = !0;
    };
  }, []), q(() => {
    var A;
    if (!m) return;
    if (!(of(Vo(e)) === !1 ? !1 : ((A = e == null ? void 0 : e.settings) == null ? void 0 : A.lip_sync_enabled) !== !1) || !t) {
      m.stopLipSync();
      return;
    }
    (async () => {
      var W;
      try {
        n && await ((W = m.ensureLipSync) == null ? void 0 : W.call(m, n)), await m.speakWithLipSync(t, n || void 0);
      } catch {
      }
    })();
  }, [m, t, n, (x = e == null ? void 0 : e.settings) == null ? void 0 : x.lip_sync_enabled]), u)
    return /* @__PURE__ */ d("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: [
      "Avatar unavailable: ",
      u
    ] });
  if (!l)
    return /* @__PURE__ */ i("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: "Loading 3D avatar…" });
  const p = uf(
    e,
    l.presenceToCompanionProps
  ), w = {
    width: "100%",
    height: "100%",
    minHeight: 220,
    ...a
  }, g = l.CompanionSceneCanvas;
  if (s && g)
    return /* @__PURE__ */ i(
      g,
      {
        presence: e,
        className: r,
        style: w,
        onHostReady: b
      }
    );
  const N = l.CompanionCanvas;
  return /* @__PURE__ */ i(
    N,
    {
      vrmUrl: (p == null ? void 0 : p.vrmUrl) ?? Jo,
      gestureManifestUrl: p == null ? void 0 : p.gestureManifestUrl,
      mood: (p == null ? void 0 : p.mood) ?? "neutral",
      clothes: p == null ? void 0 : p.clothes,
      lipSyncEnabled: (p == null ? void 0 : p.lipSyncEnabled) !== !1,
      embodiment: (p == null ? void 0 : p.embodiment) ?? null,
      embodimentFace: Go(e),
      validationStatus: (p == null ? void 0 : p.validationStatus) ?? null,
      className: r,
      style: w,
      onHostReady: b
    }
  );
}
const hf = "The wake word only opens a voice session. It never signs you in and never approves anything.", ei = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function ff(e) {
  var o, l;
  if (!e)
    return {
      state: "off",
      label: ei.off,
      detail: "",
      live: !1,
      pulse: !1,
      canToggle: !1,
      unavailable: !1
    };
  const t = e.state, n = t === "unavailable", r = t === "wake_listening" && e.listening && e.micActive, a = ((o = e.phrase) == null ? void 0 : o.trim()) || "", s = ((l = e.message) == null ? void 0 : l.trim()) || (n ? "Wake-word detection is not available on this device." : t === "wake_listening" && a ? `Say “${a}” to start a call.` : t === "suspended" ? "Wake is paused while the surface is closed or the device is locked." : t === "active" ? "Wake is paused during the call." : "");
  return {
    state: t,
    label: ei[t],
    detail: s,
    live: r,
    pulse: r || t === "opening",
    canToggle: !n,
    unavailable: n
  };
}
function mf(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function pf(e) {
  return !!e && e.state !== "unavailable";
}
function gf(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function yf({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: a
}) {
  const [s, o] = I(!1), [l, c] = I(!1), u = ff(e);
  if (!e) return null;
  const h = async () => {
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
            "aria-expanded": s,
            title: u.detail || u.label,
            onClick: () => o((m) => !m),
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
              a ? null : /* @__PURE__ */ i("span", { children: u.label })
            ]
          }
        ),
        s ? /* @__PURE__ */ d(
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
              /* @__PURE__ */ i("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: mf(e).map((m) => /* @__PURE__ */ d("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ i("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: m.label }),
                /* @__PURE__ */ i("span", { children: m.value })
              ] }, m.label)) }),
              u.detail ? /* @__PURE__ */ i("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: u.detail }) : null,
              /* @__PURE__ */ i("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: hf }),
              pf(e) ? /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__btn${e.optedIn ? "" : " nexus-chat__btn--primary"}`,
                  disabled: l,
                  onClick: () => void h(),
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
const bf = ma("nexus-chat-react");
function vf({
  chat: e,
  contact: t,
  turns: n,
  streaming: r,
  collapsed: a,
  client: s,
  avatarSlot: o,
  speakFallback: l = null,
  onOpenVoiceSettings: c,
  autoVoice: u = !1,
  onToggleAutoVoice: h,
  autoSpeak: m = !0,
  ttsEnabled: y = !0,
  idleTimeoutMs: _,
  chunkingConfig: b,
  vrmEnabled: p = !0,
  mirrorPlayback: w = !1,
  voiceInterruptPolicy: g = "skip_current",
  presence: N,
  onPlaybackStream: x,
  onVoiceActive: v,
  view: S,
  onView: A,
  onVoiceState: W,
  onSpeakState: z,
  conversationId: j,
  autoStart: k,
  sceneMode: P = !1,
  onAvatarHost: R,
  splitAxis: D = "vertical",
  initialLayout: $ = "split",
  hideWakeIndicator: T = !1,
  captureEnabled: O = !0
}) {
  const V = fr(j ?? null), K = j ? V.autoVoice : u, oe = ae(() => {
    if (j) {
      It.setAutoVoice(j, !K);
      return;
    }
    h == null || h();
  }, [j, K, h]), J = _e(
    () => qc({ layout: $, splitRatio: 0.45 }),
    [$]
  ), [le, ie] = I(J.get()), [fe, ve] = I(
    $ === "transcript" ? "transcript" : "avatar"
  ), xe = G(!1), [ne, kt] = I(() => e.getVoiceSurface()), [Rt, ot] = I(null), [vt, Te] = I(null);
  q(() => J.subscribe(ie), [J]), q(
    () => e.subscribe(() => {
      kt(e.getVoiceSurface());
    }),
    [e]
  );
  const [Re, Ze] = I(null);
  q(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const L = e.subscribeWakeState(Ze);
    return Ze(e.getWakeState()), L;
  }, [e]), q(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), q(() => {
    const L = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(L);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const Ie = N || (t ? bf.get(t.id) || Wc(t) : null);
  q(() => {
    if (typeof e.configureWake != "function") return;
    const L = gf(Ie);
    e.configureWake(L ?? null);
  }, [e, Ie == null ? void 0 : Ie.wakeWord]);
  const we = G(null), Yt = G(/* @__PURE__ */ new Set()), [pt, wt] = I(0), et = Go(Ie), Pe = G(
    null
  ), Ne = ae(
    (L) => {
      we.current = L, Pe.current = L ? lf(L, { face: et }) : null, wt((Q) => Q + 1), R == null || R(L);
    },
    [R, et]
  );
  q(() => {
    const L = we.current;
    if (!L) return;
    const Q = cf(n, Yt.current);
    for (const de of Q)
      Yo(L, de.text, { face: et, profile: Ie == null ? void 0 : Ie.embodiment });
  }, [n, pt, et, Ie == null ? void 0 : Ie.embodiment]);
  const ce = Eu(e);
  q(() => {
    var L;
    (L = Pe.current) == null || L.call(Pe, ce);
  }, [ce, pt]), q(() => {
    var L;
    (L = e.setCompanionDefaultMood) == null || L.call(e, (Ie == null ? void 0 : Ie.defaultMood) ?? null);
  }, [e, Ie == null ? void 0 : Ie.defaultMood]);
  const je = G(!1);
  q(() => {
    const L = we.current;
    if (!L) return;
    const Q = ne.status === "live" || ne.status === "connecting";
    Q && !je.current ? Qs(L, "greeting", { face: et }) : !Q && je.current && Qs(L, "farewell", { face: et }), je.current = Q;
  }, [ne.status, pt, et]);
  const Le = ae(
    (L, Q) => {
      ot(L), Te(Q.audioContext ?? null), x == null || x(L, Q);
    },
    [x]
  ), F = G(Le);
  F.current = Le;
  const te = G("");
  te.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", q(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((L, Q) => {
        Le(L, {
          agentId: Q.agentId,
          conversationId: Q.conversationId,
          source: "webrtc"
        });
      });
  }, [e, Le]);
  const [tt, qe] = I(null), [ye, Ft] = I({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [Nt, ue] = I(null), B = G(null), Ge = G(null), lt = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  q(() => {
    const L = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      Ge.current = null;
      return;
    }
    const Q = e.createSpeakTurn({
      agentId: L,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (se, Xe) => {
        Le(se, {
          agentId: L,
          conversationId: e.getState().conversationId,
          audioContext: Xe,
          source: "tts"
        });
      }
    });
    Ge.current = Q;
    const de = Q.subscribe(Ft);
    return () => {
      de(), Q.dispose(), Ge.current === Q && (Ge.current = null);
    };
  }, [e, lt, Le]);
  const ge = ye.phase === "processing" || ye.phase === "playing";
  q(() => {
    ye.phase === "playing" || ye.phase === "processing" || B.current !== null && (B.current = null, ue(null));
  }, [ye.phase]);
  const Ye = G({
    agentId: null,
    ve: null
  });
  Ye.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const St = G(g);
  St.current = g;
  const $e = ko({
    conversationId: j ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (L) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const Q = Ye.current;
      return e.createSpeakTurn({
        agentId: L,
        virtualAgentId: (Q == null ? void 0 : Q.ve) ?? null,
        fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
        fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
        fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
        // Auto-spoken replies must drive the avatar's lip-sync too — the
        // manual Speak button already did, but the auto-voice path did not.
        // Scope to the bound agent so a second agent's stream cannot animate
        // this avatar.
        onPlaybackStream: (de, se) => {
          const Xe = te.current;
          Xe && L && L !== Xe || F.current(de, {
            agentId: L ?? Xe,
            conversationId: e.getState().conversationId,
            audioContext: se,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => St.current,
    turns: n,
    streaming: !!r,
    autoVoice: K,
    enabled: m,
    idleTimeoutMs: _,
    chunkingConfig: b
  }), ct = G(null);
  q(() => {
    const L = [...n].reverse().find((de) => de.role === "user"), Q = L ? Co({ ...L, role: "user" }) : null;
    if (Q && Q !== ct.current) {
      const de = ct.current !== null;
      ct.current = Q, de && $e.interrupt();
    }
  }, [n, $e]);
  const Pt = ae(async () => {
    var de;
    if (!O) {
      qe("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      qe("Open an agent conversation before starting a call.");
      return;
    }
    qe(null);
    const L = t.agentId || t.id, Q = e.getState().conversationId;
    v == null || v(!0), J.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: L,
        conversationId: Q,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const se = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      se && Le(se, { agentId: L, conversationId: Q, source: "webrtc" });
    } catch {
      qe("The call could not start. Speaking the last reply instead."), v == null || v(!1), J.set({ active: !1 });
      const se = [...n].reverse().find((Ke) => {
        var Be;
        return Ke.role === "assistant" && ((Be = Ke.text) == null ? void 0 : Be.trim());
      }), Xe = ((de = se == null ? void 0 : se.text) == null ? void 0 : de.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: L,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Be, yt) => {
          Le(Be, {
            agentId: L,
            conversationId: Q,
            audioContext: yt,
            source: "tts"
          }), v == null || v(!!Be), J.set({ active: !!Be });
        }
      }).speak(Xe) : s && zc({
        client: s,
        agentId: L,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Be, yt) => {
          Le(Be, {
            agentId: L,
            conversationId: Q,
            audioContext: yt,
            source: "tts"
          });
        }
      }).speak(Xe);
    }
  }, [e, s, t, Le, v, n, J, O]), _t = G(!1);
  q(() => {
    !k || _t.current || O && (_t.current = !0, Pt());
  }, [k, Pt, O]), q(() => {
    if (O) return;
    const L = ne.callSid;
    if (!L) return;
    const Q = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    Q && e.endCall({ agentId: Q, callSid: L });
  }, [O, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, ne.callSid]), q(() => {
    const L = (Q) => {
      const de = Q.data;
      if (!(!de || de.type !== "voiceCommand") && (de.action === "mute" && e.toggleMute(), de.action === "expand" && (A == null || A("transcript")), de.action === "hangup")) {
        const se = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        ne.callSid && e.endCall({ agentId: se, callSid: ne.callSid }), v == null || v(!1), A == null || A("background");
      }
    };
    return window.addEventListener("message", L), () => window.removeEventListener("message", L);
  }, [e, t, A, v, ne.callSid]);
  const gt = G(W);
  gt.current = W;
  const nt = G(v);
  nt.current = v;
  const At = G(null);
  q(() => {
    var Ke, Be;
    const L = ne.status === "live" || ne.status === "connecting", Q = tt || ne.errorMessage || null, de = !!ne.muted, se = `${L}|${de}|${ne.status}|${Q ?? ""}`;
    se !== At.current && (At.current = se, (Ke = gt.current) == null || Ke.call(gt, { active: L, muted: de, status: ne.status, errorMessage: Q }), (Be = nt.current) == null || Be.call(nt, L)), J.get().active !== L && J.set({ active: L });
  }, [tt, ne.errorMessage, ne.muted, ne.status, J]);
  const We = G(z);
  We.current = z;
  const M = G(null), H = ye.phase === "playing" || ye.phase === "processing", Y = H || $e.speaking, he = H ? ye.text : $e.speakingText, me = H ? Nt : $e.speakingTurnId, Ae = H ? ye.phase : $e.speaking ? "playing" : "idle";
  q(() => {
    if (!w || !j || Y) return;
    const L = V.audioUrl;
    if (!L) return;
    let Q = !1, de = null, se = null;
    return (async () => {
      try {
        const Xe = globalThis, Ke = Xe.AudioContext ?? Xe.webkitAudioContext;
        if (!Ke) return;
        se = new Ke(), de = new Audio(L), de.muted = !0;
        const Be = se.createMediaElementSource(de), yt = se.createMediaStreamDestination();
        if (Be.connect(yt), Be.connect(se.destination), await de.play(), Q) return;
        ot(yt.stream), Te(se);
      } catch {
      }
    })(), () => {
      Q = !0;
      try {
        de == null || de.pause();
      } catch {
      }
      try {
        se == null || se.close();
      } catch {
      }
      ot(null), Te(null);
    };
  }, [w, j, Y, V.audioUrl]), q(() => {
    var Q;
    const L = `${Y}|${Ae}|${he ?? ""}|${me ?? ""}`;
    L !== M.current && (M.current = L, (Q = We.current) == null || Q.call(We, {
      speaking: Y,
      text: he,
      turnId: me,
      phase: Ae
    }), j && (H && me ? It.speakingStart(j, me, ye.text ?? "", {
      agentId: te.current || null,
      source: "manual"
    }) : H || It.speakingEnd(j, { source: "manual" })));
  }, [Y, Ae, he, me, j, H, ye.text]), q(() => j ? It.subscribe((Q) => {
    var de;
    Q.type !== "cancel-speech" || Q.conversationId !== j || (de = Ge.current) == null || de.cancel();
  }) : void 0, [j]), q(() => {
    const L = (de) => {
      if (!xe.current) return;
      const se = D === "horizontal" ? Math.min(75, Math.max(25, de.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, de.clientY / window.innerHeight * 100));
      J.set({ splitRatio: se / 100, layout: "split" });
    }, Q = () => {
      xe.current = !1;
    };
    return window.addEventListener("mousemove", L), window.addEventListener("mouseup", Q), () => {
      window.removeEventListener("mousemove", L), window.removeEventListener("mouseup", Q);
    };
  }, [J, D]);
  const Ue = (L) => J.set({ layout: L }), ze = S ?? fe, rt = (L) => {
    ve(L), A == null || A(L), L === "transcript" ? Ue("transcript") : L === "avatar" ? Ue("avatar") : A || Ue("avatar");
  }, ut = le.layout === "avatar" || le.layout === "split", He = /* @__PURE__ */ i("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: o || (p && ut ? /* @__PURE__ */ i(
    df,
    {
      presence: Ie,
      playbackStream: Rt,
      audioContext: vt,
      sceneMode: P,
      onHostReady: Ne
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ i(
    Mt,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), dt = ne.status === "live" || ne.status === "paused" || ne.status === "connecting", ht = [...n].reverse().find((L) => {
    var Q;
    return L.role === "assistant" && ((Q = L.text) == null ? void 0 : Q.trim());
  }), Sn = typeof e.createSpeakTurn == "function", Ir = !!(ht != null && ht.text) && Sn, jt = ye.phase === "needs_setup" ? {
    message: ye.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : ye.phase === "error" ? { message: ye.errorMessage || "Voice playback failed.", cta: null } : null, un = /* @__PURE__ */ i(
    "div",
    {
      className: `nexus-chat__voice-status${jt ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: jt ? /* @__PURE__ */ d(cn, { children: [
        /* @__PURE__ */ i("span", { children: jt.message }),
        jt.cta === "setup" ? /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__icon-btn nexus-chat__icon-btn--label",
            style: { marginLeft: 8 },
            onClick: () => c == null ? void 0 : c(),
            children: "Set up voice"
          }
        ) : null
      ] }) : tt || ne.errorMessage || `Status: ${ne.status}`
    }
  ), Je = /* @__PURE__ */ d("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !T && Re ? /* @__PURE__ */ i(
      yf,
      {
        snapshot: Re,
        onOptIn: () => {
          var L;
          (L = e.optInWake) == null || L.call(e);
        },
        onOptOut: () => {
          var L;
          return (L = e.optOutWake) == null ? void 0 : L.call(e);
        }
      }
    ) : null,
    [
      ["background", "Background"],
      ["transcript", "Transcript"],
      ["avatar", "Avatar"]
    ].map(([L, Q]) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${ze === L ? " is-on" : ""}`,
        "aria-pressed": ze === L,
        title: Q,
        onClick: () => rt(L),
        children: Q
      },
      L
    )),
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: ne.status === "live" || ne.status === "connecting",
        title: O ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void Pt(),
        children: [
          /* @__PURE__ */ i(vo, {}),
          /* @__PURE__ */ i("span", { className: "nexus-chat__icon-btn-label", children: ne.status === "live" ? "Connected" : ne.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    y ? /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${ye.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !Ir && !ge,
        "aria-pressed": ye.phase === "playing",
        title: ge ? "Stop speaking" : ye.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const L = Ge.current;
          if (ge) {
            L == null || L.cancel(), qe(null);
            return;
          }
          if (!(ht != null && ht.text) || !L) {
            qe(
              Sn ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          qe(null), B.current = ht.id, ue(ht.id), L.speak(ht.text);
        },
        children: [
          /* @__PURE__ */ i(ta, {}),
          /* @__PURE__ */ i("span", { className: "nexus-chat__icon-btn-label", children: ye.phase === "playing" ? "Stop" : ye.phase === "processing" ? "Preparing…" : ye.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    y ? /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${K ? " is-on" : ""}${$e.speaking ? " is-speaking" : ""}${K && $e.standby ? " is-standby" : ""}`,
        "aria-pressed": K,
        title: K ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          K && $e.cancel(), oe();
        },
        children: [
          /* @__PURE__ */ i(ta, {}),
          /* @__PURE__ */ i("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
        ]
      }
    ) : null,
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${ne.muted ? " is-on" : ""}`,
        "aria-disabled": !dt,
        "aria-pressed": !!ne.muted,
        title: ne.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!dt) {
            qe("No live call to mute.");
            return;
          }
          qe(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ i(bo, {}),
          /* @__PURE__ */ i("span", { className: "nexus-chat__icon-btn-label", children: ne.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${ne.paused ? " is-on" : ""}`,
        "aria-disabled": !dt,
        "aria-pressed": !!ne.paused,
        title: ne.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!dt) {
            qe("No live call to pause.");
            return;
          }
          qe(null), e.pauseOrResumeCall();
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
    ) : null
  ] });
  if (a)
    return /* @__PURE__ */ d("div", { className: "nexus-chat__header", style: { flexWrap: "wrap" }, children: [
      /* @__PURE__ */ d("span", { children: [
        "Voice · ",
        ne.status
      ] }),
      ut ? /* @__PURE__ */ i("div", { style: { width: "100%", height: 160 }, children: He }) : null,
      Je
    ] });
  const dn = he ?? V.text, hn = (Y || V.speaking) && dn ? /* @__PURE__ */ i("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: dn }) : null, qt = {
    speakingTurnId: me,
    autoVoice: K,
    onCancelSpeak: () => {
      var L;
      (L = Ge.current) == null || L.cancel(), $e.cancel();
    },
    onToggleAutoVoice: oe,
    onOpenVoiceSettings: c
  };
  if (le.layout === "avatar")
    return /* @__PURE__ */ i("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ d("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      He,
      hn,
      Je,
      un
    ] }) });
  if (le.layout === "transcript")
    return /* @__PURE__ */ i("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ d("div", { className: "nexus-chat__voice-pane", children: [
      Je,
      /* @__PURE__ */ i(ir, { turns: n, streaming: r, empty: "Transcript will appear here.", ...qt })
    ] }) });
  const Xt = Math.round(le.splitRatio * 100);
  return /* @__PURE__ */ d(
    "div",
    {
      className: `nexus-chat__voice${D === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${Xt}%` },
      children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          He,
          hn,
          Je,
          un
        ] }),
        /* @__PURE__ */ i(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              xe.current = !0;
            },
            "aria-hidden": !0
          }
        ),
        /* @__PURE__ */ i("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ i(ir, { turns: n, streaming: r, empty: "Transcript will appear here.", ...qt }) })
      ]
    }
  );
}
function _f({ chat: e }) {
  var N;
  const [t, n] = I([]), [r, a] = I(null), [s, o] = I(""), [l, c] = I(""), [u, h] = I(""), [m, y] = I(""), [_, b] = I(null), p = ae(async () => {
    const x = await e.listRooms();
    n(x);
  }, [e]);
  q(() => {
    p();
  }, [p]);
  const w = async () => {
    const { roomId: x } = await e.createRoom({
      title: s.trim() || "New room",
      type: "group"
    });
    o(""), await p();
    const v = await e.getRoom(x);
    a(v);
  }, g = async (x) => {
    const v = await e.getRoom(x.id);
    a(v), await e.streamInit({ roomId: x.id });
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__list", style: { padding: 8 }, children: [
    /* @__PURE__ */ d("div", { style: { display: "flex", gap: 6, marginBottom: 8 }, children: [
      /* @__PURE__ */ i(
        "input",
        {
          className: "nexus-chat__input",
          style: { minHeight: 36 },
          placeholder: "Room title",
          value: s,
          onChange: (x) => o(x.target.value)
        }
      ),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: () => void w(), children: "Create" })
    ] }),
    t.map((x) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__contact",
        onClick: () => void g(x),
        children: /* @__PURE__ */ d("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ i("div", { className: "nexus-chat__contact-name", children: no(x) }),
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
        ((N = r.participants) == null ? void 0 : N.length) ?? 0,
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
            value: m,
            onChange: (x) => y(x.target.value)
          }
        ),
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const x = m.trim();
              x && e.sendMessage(x, { roomId: r.id }).then((v) => {
                v.ok ? (y(""), b(null)) : b(v.message || "Send failed");
              }).catch((v) => {
                b(v instanceof Error ? v.message : "Send failed");
              });
            },
            children: "Send"
          }
        )
      ] }),
      _ ? /* @__PURE__ */ i("div", { style: { marginTop: 6, color: "#e55353", fontSize: 12 }, children: _ }) : null,
      /* @__PURE__ */ d("div", { style: { display: "flex", gap: 6, marginTop: 8 }, children: [
        /* @__PURE__ */ i(
          "input",
          {
            className: "nexus-chat__input",
            style: { minHeight: 32 },
            placeholder: "TTL seconds",
            value: u,
            onChange: (x) => h(x.target.value)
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
function xf(e) {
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
function ti({ chat: e, turns: t }) {
  const n = xf(t), [r, a] = I(null);
  if (!n.length && !r)
    return /* @__PURE__ */ i("div", { "data-nexus-surface": "approvals", hidden: !0 });
  const s = async (o, l) => {
    a(null);
    try {
      await o() || a(`${l} failed (SCA may be required — check the banner).`);
    } catch (c) {
      a(c instanceof Error ? c.message : String(c));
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
          onClick: () => void s(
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
          onClick: () => void s(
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
const If = {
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
function ni(e) {
  return If[String(e || "").toLowerCase()] ?? 30;
}
function Cf(e) {
  if (!e.length) return "idle";
  let t = e[0], n = ni(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const a = e[r], s = ni(a.status);
    s > n && (t = a, n = s);
  }
  return t.status || "running";
}
function kf(e, t) {
  const n = Hc(e), r = Kc(n, t);
  if (!r.length) return null;
  const a = Cf(r);
  return {
    count: r.length,
    worstStatus: a,
    runs: r,
    hasError: r.some((s) => !!s.error) || ["error", "failed", "timeout"].includes(String(a).toLowerCase())
  };
}
function wf(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const a = e.runs[0], s = (r = a == null ? void 0 : a.name) == null ? void 0 : r.trim();
    if (s) return `${s} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const Nf = "#1a1d27", Xo = "#e8eaef", Sf = "#2a2f3d", Af = 2e3, Tf = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function Ef(e, t) {
  return e === !0 && t > 0;
}
function Mf(e, t) {
  const n = String(e.status || "").toLowerCase(), r = Vc(n), a = n === "paused", s = n === "awaiting_approval", o = t.hasClient && !!(e.runId && String(e.runId).trim()), l = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: o && r && !a && !s,
    resume: o && a,
    cancel: o && r,
    openChat: l || o,
    steer: o && r
  };
}
function Rf(e, t = Af) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function ar(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function Vr(e) {
  return `rgb(${ar(e.r)}, ${ar(e.g)}, ${ar(e.b)})`;
}
function Bt(e) {
  return Number.parseInt(e, 16);
}
function Zn(e) {
  const t = String(e || "").trim().toLowerCase();
  if (!t) return null;
  if (t === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
  const n = t.match(/^#([0-9a-f]{3,8})$/);
  if (n) {
    const a = n[1];
    if (a.length === 3 || a.length === 4) {
      const s = Bt(a[0] + a[0]), o = Bt(a[1] + a[1]), l = Bt(a[2] + a[2]), c = a.length === 4 ? Bt(a[3] + a[3]) / 255 : 1;
      return { r: s, g: o, b: l, a: c };
    }
    return a.length === 6 || a.length === 8 ? {
      r: Bt(a.slice(0, 2)),
      g: Bt(a.slice(2, 4)),
      b: Bt(a.slice(4, 6)),
      a: a.length === 8 ? Bt(a.slice(6, 8)) / 255 : 1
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
function Pf(e) {
  const t = (n) => {
    const r = ar(n) / 255;
    return r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * t(e.r) + 0.7152 * t(e.g) + 0.0722 * t(e.b);
}
function ri(e, t) {
  const n = e.a + t.a * (1 - e.a);
  if (n <= 0) return { r: t.r, g: t.g, b: t.b, a: 1 };
  const r = (a, s) => (a * e.a + s * t.a * (1 - e.a)) / n;
  return { r: r(e.r, t.r), g: r(e.g, t.g), b: r(e.b, t.b), a: 1 };
}
function Lf(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function Uf(e) {
  return Pf(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function $f(e) {
  const t = Zn(e.text) ?? Zn(Xo), n = Zn(e.surface), r = Zn(e.border), a = n && n.a >= 0.92 ? { ...n, a: 1 } : Uf(t), s = n ? ri(n, a) : a, o = r && r.a >= 0.2 ? ri(r, s) : Lf({ ...t }, s, 0.35);
  return {
    backgroundColor: Vr(s),
    color: Vr({ ...t }),
    borderColor: Vr(o)
  };
}
function Bf(e) {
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
  const r = t.defaultView, a = r ? r.getComputedStyle(n) : null, s = {
    surface: (a == null ? void 0 : a.backgroundColor) || Nf,
    text: (a == null ? void 0 : a.color) || Xo,
    border: (a == null ? void 0 : a.borderTopColor) || Sf
  };
  return n.remove(), s;
}
function Df({
  run: e,
  busy: t,
  controls: n,
  onPause: r,
  onResume: a,
  onCancel: s,
  onOpen: o,
  onSteer: l
}) {
  var _, b, p;
  const [c, u] = I("steer"), [h, m] = I(""), y = h.trim().length > 0 && !t;
  return /* @__PURE__ */ d("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ d("div", { children: [
      /* @__PURE__ */ i("strong", { children: ((_ = e.name) == null ? void 0 : _.trim()) || e.mission }),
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
      n.resume ? /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: "Resume" }) : null,
      n.cancel ? /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: s, children: "Cancel" }) : null
    ] }),
    n.steer ? /* @__PURE__ */ d(
      "form",
      {
        className: "nexus-chat__subagents-steer",
        onSubmit: (w) => {
          w.preventDefault(), y && l(h, c).then((g) => {
            g && m("");
          });
        },
        children: [
          /* @__PURE__ */ i("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: Tf.map((w) => /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: `nexus-chat__btn${c === w.value ? " nexus-chat__btn--primary" : ""}`,
              "aria-pressed": c === w.value,
              title: w.hint,
              disabled: t,
              onClick: () => u(w.value),
              children: w.label
            },
            w.value
          )) }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__subagents-compose", children: [
            /* @__PURE__ */ i(
              "input",
              {
                className: "nexus-chat__subagents-input",
                type: "text",
                value: h,
                maxLength: 2e3,
                placeholder: "Message the sub-agent…",
                "aria-label": "Message the sub-agent",
                disabled: t,
                onChange: (w) => m(w.target.value)
              }
            ),
            /* @__PURE__ */ i("button", { type: "submit", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: !y, children: "Send" })
          ] })
        ]
      }
    ) : null
  ] });
}
function Gr(e) {
  return e instanceof Error ? e.message : String(e);
}
function ai({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, a] = I(!1), [s, o] = I(null), [l, c] = I(null), u = G(null), h = G(null), m = Gl(), y = kf(n), _ = (y == null ? void 0 : y.runs.length) ?? 0, b = Ef(r, _);
  if (eo(() => {
    const N = h.current, x = u.current;
    if (!b || !N || !x) return;
    const v = $f(Bf(x));
    N.style.backgroundColor = v.backgroundColor, N.style.backgroundImage = "none", N.style.color = v.color, N.style.borderColor = v.borderColor;
  }, [b, _]), q(() => {
    if (!b) return;
    const N = (v) => {
      v.key === "Escape" && a(!1);
    }, x = (v) => {
      const S = u.current;
      !S || S.contains(v.target) || a(!1);
    };
    return document.addEventListener("keydown", N), document.addEventListener("pointerdown", x), () => {
      document.removeEventListener("keydown", N), document.removeEventListener("pointerdown", x);
    };
  }, [b]), !y)
    return /* @__PURE__ */ i("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const p = async (N, x) => {
    if (!(!t || !x.runId)) {
      c(x.id), o(null);
      try {
        await N(t, { runId: x.runId, workloadId: x.runId });
      } catch (v) {
        o(Gr(v));
      } finally {
        c(null);
      }
    }
  }, w = async (N) => {
    c(N.id), o(null);
    try {
      let x = N.linkedConversationId || null;
      if (!x && t && N.runId && (x = (await Yc(t, { runId: N.runId, workloadId: N.runId })).linkedConversationId || null), !x) {
        o("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await oo(t, e, x);
      else {
        const v = await e.listMessages(x);
        e.rehydrateTurns(
          v.map((S) => ({
            id: S.id,
            role: String(S.role || "assistant"),
            content: String(S.content ?? S.text ?? "")
          })),
          { conversationId: x, detachStream: !0 }
        );
      }
      a(!1);
    } catch (x) {
      o(Gr(x));
    } finally {
      c(null);
    }
  }, g = async (N, x, v) => {
    if (!t || !N.runId) return !1;
    const S = Rf(x);
    if (!S.ok)
      return o(S.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(N.id), o(null);
    try {
      return await Gc(t, {
        runId: N.runId,
        workloadId: N.runId,
        text: S.text,
        delivery: v
      }), !0;
    } catch (A) {
      return o(Gr(A)), !1;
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
            "aria-controls": m,
            onClick: (N) => {
              N.preventDefault(), N.stopPropagation(), a((x) => !x);
            },
            children: wf(y)
          }
        ),
        b ? /* @__PURE__ */ d(
          "div",
          {
            ref: h,
            id: m,
            className: "nexus-chat__subagents-overlay",
            role: "dialog",
            "aria-label": "Sub-agent details",
            children: [
              y.runs.map((N) => {
                const x = Mf(N, { hasClient: !!t });
                return /* @__PURE__ */ i(
                  Df,
                  {
                    run: N,
                    busy: l === N.id,
                    controls: x,
                    onPause: () => void p(Qc, N),
                    onResume: () => void p(Xc, N),
                    onCancel: () => void p(Jc, N),
                    onOpen: () => void w(N),
                    onSteer: (v, S) => g(N, v, S)
                  },
                  N.id
                );
              }),
              s ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: s }) : null,
              /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => a(!1), children: "Close" })
            ]
          }
        ) : null
      ]
    }
  );
}
function Of(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null || r == null ? null : Math.min(100, Math.max(0, Math.round(n / r * 100)));
}
function si(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null && r == null ? "—" : r == null ? n != null && n > 0 ? `${n} tok` : "—" : `${n ?? 0} / ${r} tok`;
}
function tn({
  usage: e,
  compact: t = !1,
  title: n = "Context usage and prompt-cache hit rate"
}) {
  const r = pa(e);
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
function Qo(e, t) {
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
function Ff({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: a,
  voiceCostCurrency: s
}) {
  const [o, l] = I(!1), [c, u] = I(null), [h, m] = I(!1), [y, _] = I(null), [b, p] = I([]), [w, g] = I(!1), [N, x] = I(null), [v, S] = I(null), [A, W] = I(!1), z = e == null ? void 0 : e.usage, j = e == null ? void 0 : e.credits, k = e == null ? void 0 : e.spendLimits, P = z == null ? void 0 : z.tokensUsed, R = z == null ? void 0 : z.maxContextTokens, D = Of(P, R), $ = [];
  D != null && $.push(`${D}%`), $.push(si(P, R));
  const O = ((z == null ? void 0 : z.displayCostMinor) ?? (z == null ? void 0 : z.costCents) ?? null ?? 0) + (a ?? 0);
  O > 0 && $.push(Qo(O, (z == null ? void 0 : z.displayCurrency) ?? s ?? null)), (j == null ? void 0 : j.availableCents) != null && $.push(`bal ${(j.availableCents / 100).toFixed(2)}`), k != null && k.reached && $.push("limit reached");
  const V = r || (e == null ? void 0 : e.conversationId) || null, K = ae(async () => {
    if (!(!(n != null && n.send) || !V)) {
      m(!0), _(null);
      try {
        const J = await n.send("anx.communicate.conversations.context-details", {
          conversationId: V
        });
        u((J == null ? void 0 : J.responseObject) || (J == null ? void 0 : J.data) || null);
      } catch (J) {
        _(J instanceof Error ? J.message : "Failed to load context details");
      } finally {
        m(!1);
      }
    }
  }, [n, V]), oe = ae(async () => {
    if (!(n != null && n.send) || !V) {
      p([]);
      return;
    }
    g(!0);
    try {
      const J = await n.send("anx.ai-agents.elevations.list", {
        conversationId: V,
        status: ["active", "pending"]
      }), le = (J == null ? void 0 : J.responseObject) || (J == null ? void 0 : J.data) || [];
      p(Array.isArray(le) ? le : []);
    } catch {
      p([]);
    } finally {
      g(!1);
    }
  }, [n, V]);
  return q(() => {
    o && (K(), oe());
  }, [o, K, oe]), !e || !$.length ? null : /* @__PURE__ */ d(cn, { children: [
    /* @__PURE__ */ i("div", { className: "nexus-chat__strip", children: /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => l(!0),
        title: "Context & cost",
        children: $.join(" · ")
      }
    ) }),
    o ? /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-backdrop", onClick: () => l(!1), role: "presentation", children: /* @__PURE__ */ d(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context details",
        onClick: (J) => J.stopPropagation(),
        children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ i("strong", { children: "Context" }),
            /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => l(!1), children: "×" })
          ] }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__context-pct", children: [
            /* @__PURE__ */ i("div", { className: "nexus-chat__context-pct-value", children: D == null ? "—" : `${D}%` }),
            /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: si(P, R) }),
            /* @__PURE__ */ i("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ i(tn, { usage: z }) })
          ] }),
          h ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          y ? /* @__PURE__ */ i("p", { className: "nexus-chat__error", children: y }) : null,
          c != null && c.toolCatalog ? /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ i("h4", { children: "Tool catalog" }),
            /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
              "Active packs: ",
              (c.toolCatalog.activePacks || []).length
            ] }),
            (c.toolCatalog.activePacks || []).map((J) => /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
              J.name,
              J.toolCount != null ? ` · ${J.toolCount} tools` : ""
            ] }, J.name))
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
            w ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: "Loading…" }) : null,
            !w && !b.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: "None" }) : null,
            /* @__PURE__ */ i("ul", { className: "nexus-chat__elevation-list", children: b.map((J) => /* @__PURE__ */ d("li", { children: [
              /* @__PURE__ */ d("span", { children: [
                (J.packs || []).join(", ") || "commands",
                " · ",
                J.status || "—"
              ] }),
              J.status === "active" ? /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: N === J.elevationId,
                  onClick: () => {
                    n != null && n.send && (x(J.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: J.elevationId }).then(() => oe()).catch(
                      (le) => _(le instanceof Error ? le.message : "Revoke failed")
                    ).finally(() => x(null)));
                  },
                  children: "Revoke"
                }
              ) : null
            ] }, J.elevationId)) })
          ] }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-actions", children: [
            /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__btn--primary",
                disabled: !V || A,
                onClick: () => {
                  V && (W(!0), S(null), t.compactConversation({ conversationId: V }).then(() => {
                    K();
                  }).catch((J) => {
                    S(J instanceof Error ? J.message : "Compact failed");
                  }).finally(() => W(!1)));
                },
                children: A ? "Compacting…" : "Compact"
              }
            ),
            /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: h,
                onClick: () => {
                  K(), oe();
                },
                children: "Refresh context"
              }
            )
          ] }),
          v ? /* @__PURE__ */ i("p", { className: "nexus-chat__error", children: v }) : null
        ]
      }
    ) }) : null
  ] });
}
const Yr = [
  { id: "brain", title: "Brain" },
  { id: "memory", title: "Memory" },
  { id: "automations", title: "Automations" },
  { id: "cost", title: "Cost" },
  { id: "proxy-key", title: "Proxy key" }
];
function jf() {
  const [e, t] = I("brain"), n = Yr.find((r) => r.id === e) || Yr[0];
  return /* @__PURE__ */ d("div", { style: { display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }, children: [
    /* @__PURE__ */ i("nav", { className: "nexus-chat__admin-nav", "aria-label": "Admin", children: Yr.map((r) => /* @__PURE__ */ i(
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
function qf(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function Zo(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function ka(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function el(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function tl(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function wa(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const Wf = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function be(e, t) {
  return `${Wf}/${e}/${t}`;
}
function nl(e) {
  return {
    deepseek: { label: "DeepSeek", color: "#4d6bfe", iconUrl: be(e, "deepseek.png") },
    openai: { label: "OpenAI", color: "#10a37f", iconUrl: be(e, "openai.png") },
    gpt: { label: "OpenAI", color: "#10a37f", iconUrl: be(e, "openai.png") },
    anthropic: { label: "Anthropic", color: "#d4a27f", iconUrl: be(e, "anthropic.png") },
    claude: { label: "Anthropic", color: "#d4a27f", iconUrl: be(e, "claude.png") },
    google: { label: "Google", color: "#4285f4", iconUrl: be(e, "gemini-color.png") },
    gemini: { label: "Google", color: "#4285f4", iconUrl: be(e, "gemini-color.png") },
    "meta-llama": { label: "Meta", color: "#0668e1", iconUrl: be(e, "meta-color.png") },
    meta: { label: "Meta", color: "#0668e1", iconUrl: be(e, "meta-color.png") },
    llama: { label: "Meta", color: "#0668e1", iconUrl: be(e, "meta-color.png") },
    mistralai: { label: "Mistral", color: "#ff7000", iconUrl: be(e, "mistral.png") },
    mistral: { label: "Mistral", color: "#ff7000", iconUrl: be(e, "mistral.png") },
    qwen: { label: "Qwen", color: "#615ced", iconUrl: be(e, "qwen-color.png") },
    alibaba: { label: "Qwen", color: "#615ced", iconUrl: be(e, "qwen-color.png") },
    xai: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: be(e, "xai.png") },
    grok: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: be(e, "grok.png") },
    cohere: { label: "Cohere", color: "#39594d", iconUrl: be(e, "cohere-color.png") },
    perplexity: { label: "Perplexity", color: "#22b8cd", iconUrl: be(e, "perplexity-color.png") },
    moonshot: { label: "Moonshot", color: "#161616", iconUrl: be(e, "moonshot.png") },
    moonshotai: { label: "Moonshot", color: "#161616", iconUrl: be(e, "moonshot.png") },
    amazon: { label: "Amazon", color: "#ff9900", iconUrl: be(e, "aws.png") },
    aws: { label: "Amazon", color: "#ff9900", iconUrl: be(e, "aws.png") },
    bedrock: { label: "Amazon", color: "#ff9900", iconUrl: be(e, "bedrock.png") },
    azure: { label: "Azure", color: "#0078d4", iconUrl: be(e, "azure.png") },
    azureai: { label: "Azure", color: "#0078d4", iconUrl: be(e, "azureai.png") },
    microsoft: { label: "Microsoft", color: "#00a4ef", iconUrl: be(e, "microsoft.png") },
    together: { label: "Together", color: "#0f6fff", iconUrl: be(e, "together.png") },
    togethercomputer: { label: "Together", color: "#0f6fff", iconUrl: be(e, "together.png") },
    fireworks: { label: "Fireworks", color: "#5019c5", iconUrl: be(e, "fireworks.png") },
    "fireworks-ai": { label: "Fireworks", color: "#5019c5", iconUrl: be(e, "fireworks.png") },
    huggingface: { label: "Hugging Face", color: "#ffd21e", iconUrl: be(e, "huggingface.png") },
    nvidia: { label: "NVIDIA", color: "#76b900", iconUrl: be(e, "nvidia-color.png") },
    openrouter: { label: "OpenRouter", color: "#6566f1", iconUrl: be(e, "openrouter.png") }
  };
}
const zf = nl("dark"), Hf = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function rl(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function ii(e) {
  const t = rl(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function Kf(e, t) {
  const n = rl(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function Vf(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function _r(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? zf : nl("light"), r = wa(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), s = a && !Hf.has(a) ? a : "";
  if (r) {
    const c = s || ii(e.modelId) || "model";
    return {
      prefix: c,
      label: s || c,
      color: "#8a96a3",
      iconUrl: r
    };
  }
  const o = s || ii(e.modelId);
  if (!o) return { prefix: "", label: "Model", color: "#8a96a3" };
  const l = n[o];
  return l ? { prefix: o, ...l } : { prefix: o, label: o, color: Vf(o) };
}
const al = "nexus-chat-model-recent", sl = 5;
function oa() {
  try {
    const e = localStorage.getItem(al);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, sl) : [];
  } catch {
    return [];
  }
}
function Gf(e) {
  const t = e.trim();
  if (!t) return oa();
  const n = [t, ...oa().filter((r) => r !== t)].slice(0, sl);
  try {
    localStorage.setItem(al, JSON.stringify(n));
  } catch {
  }
  return n;
}
const il = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), Yf = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, Jf = /^\d{10,}-[a-z0-9]+$/i;
function cr(e) {
  const t = String(e ?? "").trim();
  return !!t && (Yf.test(t) || Jf.test(t));
}
function xr(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !il.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: wa(e.iconUrl)
  };
}
const Xf = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function oi(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function Qf(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = Xf.exec(n);
  if (!r) return n;
  const a = r[2].trim();
  if (!a) return n;
  const s = oi(r[1]);
  return !s || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map(oi).filter(Boolean).includes(s) ? n : a;
}
function Na(e) {
  const t = String(e.label ?? "").trim(), n = t && !cr(t) ? t : "", r = Kf(e.externalModelId || e.id), a = n || (cr(r) ? "" : r), s = _r(xr(e));
  return Qf(a, s) || a;
}
function Zf(e) {
  const t = String(e.externalModelId ?? "").trim();
  if (t) {
    if (t.includes("/")) return t;
    const r = String(e.providerId ?? "").trim().toLowerCase();
    return r && !il.has(r) ? `${r}/${t}` : t;
  }
  const n = String(e.id ?? "").trim().replace(/^static:/i, "").trim();
  return !n || n.includes("::") || cr(n) ? null : n;
}
function ol(e) {
  const t = String(e.label ?? "").trim(), n = t && !cr(t) ? t : Na(e), r = Zf(e), a = [];
  return n && a.push(n), r && r !== n && a.push(r), a.length ? a.join(`
`) : null;
}
function Sa(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function Aa(e) {
  const t = Sa(e);
  if (t != null) {
    const a = el(t);
    return a === "—" ? null : a === "free" ? "free" : `${a}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = eu(tu(n));
  return r && r !== "–" ? r : tl(n) || null;
}
function ll(e) {
  const t = [], n = (r, a, s) => {
    if (typeof s != "number" || !Number.isFinite(s)) return;
    const o = el(s);
    if (o === "—") return;
    const l = o === "free" ? "free" : `${o}/M`;
    t.push({ key: r, label: a, text: l, tone: ka(s), value: s });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function Ta(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = qf(e);
  return t === "—" ? null : t;
}
const li = {
  public_cloud: "Public cloud",
  managed_cloud: "Managed cloud",
  private_cloud: "Private cloud",
  edge_processing: "Edge"
};
function cl(e, t) {
  const n = Array.isArray(e) ? e.map((a) => String(a)) : [];
  return [...new Set(n)].filter((a) => a in li).map((a) => {
    const s = Zc[a] || a, o = li[a], l = !!(t != null && t.preferred && t.preferred === a);
    return {
      key: a,
      short: s,
      icon: a === "edge_processing" ? "☀" : void 0,
      label: l ? `${o} (preferred)` : o,
      preferred: l
    };
  });
}
function vg(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in $r).map((r) => ({
    key: r,
    short: $r[r].short,
    label: $r[r].label
  }));
}
function Jr(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function em(e) {
  const t = e.costCurrency || "USD", n = [], r = Jr(e.inputPerM, t), a = Jr(e.outputPerM, t), s = Jr(e.cachedPerM, t);
  if (r && n.push(`In: ${r}`), a && n.push(`Out: ${a}`), s) {
    const c = e.cachedPerMSource === "derived";
    n.push(`Cached: ${s}${c ? " (est. 10% of input)" : ""}`);
  }
  const o = e.chatPriceCreditsPerMillion, l = tl(o);
  return l && n.push(`Billing: ${l}`), {
    lines: n,
    hasUsd: !!(r || a || s),
    hasCredits: !!l
  };
}
function ul(e) {
  const { lines: t } = em(e);
  return t.length ? t.join(`
`) : null;
}
function ur({ models: e, value: t, loading: n, disabled: r, onChange: a }) {
  const s = G(null), [o, l] = I(!1), [c, u] = I(""), [h, m] = I({ left: 0, top: 0, width: 520 }), [y, _] = I(
    () => typeof localStorage > "u" ? [] : oa()
  ), b = _e(() => {
    const R = /* @__PURE__ */ new Map();
    for (const D of e) R.set(D.id, D);
    return R;
  }, [e]), p = _e(() => {
    const R = [];
    for (const D of y) {
      const $ = b.get(D);
      $ && R.push($);
    }
    return R.slice(0, 5);
  }, [y, b]), w = _e(() => {
    const R = c.trim().toLowerCase();
    return R ? e.filter((D) => `${D.id} ${D.label} ${D.externalModelId || ""} ${D.providerId || ""}`.toLowerCase().includes(R)) : e;
  }, [e, c]), g = t && b.get(t) || null, N = ae(() => {
    const R = s.current;
    if (!R) return;
    const D = R.getBoundingClientRect(), $ = Math.max(280, window.innerWidth - 16), T = Math.max(480, Math.round(D.width + 300)), O = Math.min(680, T, $);
    let V = D.right - O;
    V = Math.max(8, Math.min(V, window.innerWidth - O - 8));
    let K = D.bottom + 4;
    const oe = 420;
    K + oe > window.innerHeight - 8 && (K = Math.max(8, D.top - oe - 4)), m({ left: V, top: K, width: O });
  }, []);
  q(() => {
    if (!o) return;
    N();
    function R($) {
      $.key === "Escape" && l(!1);
    }
    function D($) {
      var O;
      const T = document.getElementById("nexus-chat-model-menu");
      (O = s.current) != null && O.contains($.target) || T != null && T.contains($.target) || l(!1);
    }
    return window.addEventListener("keydown", R), window.addEventListener("mousedown", D), window.addEventListener("resize", N), () => {
      window.removeEventListener("keydown", R), window.removeEventListener("mousedown", D), window.removeEventListener("resize", N);
    };
  }, [o, N]);
  function x(R) {
    R && _(Gf(R)), a(R), l(!1), u("");
  }
  const v = n ? "Loading…" : e.length ? g ? Na(g) : "Agent default" : "No LLM catalog", S = g ? _r(xr(g)) : null, A = g ? ll(g) : [], W = g && !A.length ? Aa(g) : null, z = g ? Ta(g.intelligenceIndex) : null, j = g ? ol(g) : null, k = g ? ul(g) : null, P = g ? cl(g.availableHostingTypes, { preferred: g.preferredHostingType }) : [];
  return /* @__PURE__ */ d("div", { className: "nexus-chat-model-picker", ref: s, children: [
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: "nexus-chat-model-picker-trigger",
        disabled: r || n || !e.length,
        "aria-haspopup": "listbox",
        "aria-expanded": o,
        title: j || void 0,
        "aria-label": j || void 0,
        onClick: () => {
          r || n || !e.length || l((R) => !R);
        },
        children: [
          S ? /* @__PURE__ */ i(dl, { provider: S }) : null,
          /* @__PURE__ */ i("span", { className: "nexus-chat-model-picker-trigger-label", children: v }),
          A.length || W || z || P.length ? /* @__PURE__ */ d("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            P.length ? /* @__PURE__ */ i(hl, { badges: P }) : null,
            A.length || W ? /* @__PURE__ */ d("span", { className: "nexus-chat-model-price-col", title: k || "Catalog price", children: [
              A.map((R) => /* @__PURE__ */ d("span", { className: `nexus-chat-model-price ${R.tone}`, children: [
                /* @__PURE__ */ i("span", { className: "nexus-chat-model-price-label", children: R.label }),
                " ",
                R.text
              ] }, R.key)),
              !A.length && W ? /* @__PURE__ */ i(
                "span",
                {
                  className: `nexus-chat-model-price ${ka(
                    (g ? Sa(g) : null) ?? (g == null ? void 0 : g.chatPriceCreditsPerMillion)
                  )}`,
                  children: W
                }
              ) : null
            ] }) : null,
            z ? /* @__PURE__ */ i("span", { className: `nexus-chat-model-intel ${Zo(g == null ? void 0 : g.intelligenceIndex)}`, title: "Intelligence score", children: z }) : null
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
        style: { left: h.left, top: h.top, width: h.width },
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
              ci,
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
            w.map((R) => /* @__PURE__ */ i(ci, { model: R, active: R.id === t, onSelect: () => x(R.id) }, R.id)),
            w.length ? null : /* @__PURE__ */ i("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function dl({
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
  const a = (e.prefix || "?").slice(0, 1).toUpperCase();
  return /* @__PURE__ */ i(
    "span",
    {
      className: "nexus-chat-model-provider-badge",
      title: r,
      style: { background: e.color },
      "aria-hidden": "true",
      children: a
    }
  );
}
function hl({ badges: e }) {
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
function ci({
  model: e,
  active: t,
  onSelect: n
}) {
  const r = _r(xr(e)), a = Na(e), s = ol(e), o = ll(e), l = o.length ? null : Aa(e), c = Ta(e.intelligenceIndex), u = ul(e), h = cl(e.availableHostingTypes, {
    preferred: e.preferredHostingType
  });
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      role: "option",
      "aria-selected": t,
      className: `nexus-chat-model-picker-row${t ? " active" : ""}`,
      title: s || void 0,
      "aria-label": s || void 0,
      onClick: n,
      children: [
        /* @__PURE__ */ d("span", { className: "nexus-chat-model-picker-name", children: [
          /* @__PURE__ */ i(dl, { provider: r }),
          /* @__PURE__ */ i("strong", { children: a })
        ] }),
        /* @__PURE__ */ i("span", { className: "nexus-chat-model-col nexus-chat-model-col-hosting", children: /* @__PURE__ */ i(hl, { badges: h }) }),
        /* @__PURE__ */ i("span", { className: "nexus-chat-model-col nexus-chat-model-col-intel", children: c ? /* @__PURE__ */ i(
          "span",
          {
            className: `nexus-chat-model-intel ${Zo(e.intelligenceIndex)}`,
            title: "Intelligence score",
            children: c
          }
        ) : /* @__PURE__ */ i("span", { className: "nexus-chat-model-col-empty", title: "No intelligence score", children: "—" }) }),
        /* @__PURE__ */ d("span", { className: "nexus-chat-model-col nexus-chat-model-col-price", title: u || "Catalog price", children: [
          o.map((m) => /* @__PURE__ */ d("span", { className: `nexus-chat-model-price ${m.tone}`, children: [
            /* @__PURE__ */ i("span", { className: "nexus-chat-model-price-label", children: m.label }),
            " ",
            m.text
          ] }, m.key)),
          !o.length && l ? /* @__PURE__ */ i(
            "span",
            {
              className: `nexus-chat-model-price ${ka(Sa(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: l
            }
          ) : null
        ] })
      ]
    }
  );
}
const tm = 1e5, nm = 0.1;
function rm(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function am(e) {
  const t = String(e || "").trim().toLowerCase().replace(/[^a-z_]/g, "");
  return t === "cache_read" || t === "token_in_cache_read" || t === "token_cache_read" || t === "cached_input" || t === "input_cache_read";
}
function dr(e) {
  const t = [e.costPricing, e.suggestedCostPricing], n = [];
  for (const r of t)
    if (Array.isArray(r))
      for (const a of r) a && typeof a == "object" && n.push(a);
    else r && typeof r == "object" && n.push(r);
  return n;
}
function fl(e) {
  return typeof e != "number" || !Number.isFinite(e) ? null : e / tm * 1e6;
}
function la(e, t) {
  const n = t === "input" ? "token_in" : "token_out";
  for (const a of dr(e)) {
    const s = t === "input" ? a.inputUsdPerMillion ?? a.input_per_m ?? a.inputPerMillion : a.outputUsdPerMillion ?? a.output_per_m ?? a.outputPerMillion;
    if (typeof s == "number" && Number.isFinite(s)) return s;
  }
  const r = t === "input" ? e.inputUsdPerMillion ?? e.input_per_m : e.outputUsdPerMillion ?? e.output_per_m;
  if (typeof r == "number" && Number.isFinite(r)) return r;
  for (const a of dr(e)) {
    if (rm(a.unit) !== n) continue;
    const s = fl(a.unitPriceMillicents);
    if (s != null) return s;
  }
  return null;
}
function sm(e) {
  const t = dr(e);
  for (const r of t) {
    if (!am(r.unit)) continue;
    const a = fl(r.unitPriceMillicents);
    if (a != null) return a;
    const s = r.cachedUsdPerMillion ?? r.cached_per_m ?? r.cacheReadUsdPerMillion ?? r.cache_read_per_m;
    if (typeof s == "number" && Number.isFinite(s)) return s;
  }
  for (const r of t) {
    const a = r.cachedUsdPerMillion ?? r.cached_per_m ?? r.cacheReadUsdPerMillion ?? r.cache_read_per_m;
    if (typeof a == "number" && Number.isFinite(a)) return a;
  }
  const n = e.cachedUsdPerMillion ?? e.cached_per_m;
  return typeof n == "number" && Number.isFinite(n) ? n : null;
}
function im(e) {
  const t = sm(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = la(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * nm, source: "derived" };
}
function om(e) {
  for (const t of dr(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function lm(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const cm = [
  "public_cloud",
  "managed_cloud",
  "private_cloud",
  "edge_processing"
], ui = {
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
function ca(e) {
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(cm), r = [];
  for (const a of t) {
    const s = String(a ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), o = ui[s] || ui[s.replace(/_cloud$/, "")];
    o && n.has(o) && !r.includes(o) && r.push(o);
  }
  return r;
}
function um(e) {
  const t = ca(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : ca(e.preferredHostingType);
}
function ml(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((o) => String(o)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, a = ca(
    e.preferredHostingType || e.hostingType
  )[0], s = im(e);
  return {
    id: t,
    modelRef: typeof e.modelRef == "string" ? e.modelRef : void 0,
    label: String(e.catalogDisplayName || e.displayName || e.name || e.label || t),
    externalModelId: e.externalModelId != null ? String(e.externalModelId) : void 0,
    providerId: e.providerId != null ? String(e.providerId) : null,
    // http(s) URLs only — a `data:`/base64 payload is dropped here so it can
    // never ride into a picker list (and the row falls back to the letter badge).
    iconUrl: wa(
      typeof e.iconUrl == "string" ? e.iconUrl : typeof e.providerIconUrl == "string" ? e.providerIconUrl : typeof e.logoUrl == "string" ? e.logoUrl : null
    ),
    intelligenceIndex: lm(e),
    inputPerM: la(e, "input"),
    outputPerM: la(e, "output"),
    cachedPerM: s.cachedPerM,
    cachedPerMSource: s.source,
    costCurrency: om(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: a,
    availableHostingTypes: um(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((o) => String(o)) : void 0
  };
}
function dm(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of [...t, ...e]) {
    const a = ml(r);
    if (!a) continue;
    const s = n.get(a.id);
    if (!s) {
      n.set(a.id, a);
      continue;
    }
    n.set(a.id, {
      ...s,
      ...a,
      intelligenceIndex: a.intelligenceIndex ?? s.intelligenceIndex,
      inputPerM: a.inputPerM ?? s.inputPerM,
      outputPerM: a.outputPerM ?? s.outputPerM,
      // An explicit catalog cache row outranks a value derived from input.
      cachedPerM: a.cachedPerMSource === "catalog" ? a.cachedPerM : a.cachedPerM ?? s.cachedPerM,
      cachedPerMSource: a.cachedPerMSource === "catalog" ? "catalog" : a.cachedPerMSource ?? s.cachedPerMSource,
      costCurrency: a.costCurrency || s.costCurrency,
      availableHostingTypes: pl(
        s.availableHostingTypes,
        a.availableHostingTypes
      ),
      preferredHostingType: a.preferredHostingType || s.preferredHostingType,
      iconUrl: a.iconUrl || s.iconUrl,
      providerId: a.providerId || s.providerId,
      dataPolicyBadges: gl(s.dataPolicyBadges, a.dataPolicyBadges)
    });
  }
  return [...n.values()].filter(
    (r) => nu({
      capabilities: r.capabilities,
      category: r.category,
      externalModelId: r.externalModelId
    })
  );
}
function pl(e, t) {
  const n = [...e];
  for (const r of t) n.includes(r) || n.push(r);
  return n;
}
function gl(e, t) {
  const n = [];
  for (const r of [...e ?? [], ...t ?? []])
    r && !n.includes(r) && n.push(r);
  return n.length ? n : void 0;
}
const hm = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), di = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function yl(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), a = [t, n, r].filter(Boolean), s = [];
  for (const o of a)
    s.push(o), !o.startsWith("~") && !o.startsWith("openrouter/") && s.push(`openrouter/${o}`);
  return [...new Set(s)];
}
function fm(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), a = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", s = /* @__PURE__ */ new Set();
  for (const o of [n, a, r, t]) {
    for (const c of yl(o)) s.add(c);
    const l = String(o || "").trim();
    l && s.add(l);
  }
  return s;
}
function mm(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of [
      n.id,
      n.modelRef,
      n.externalModelId,
      String(n.modelRef || "").replace(/^static:/, ""),
      ...yl(n.externalModelId)
    ]) {
      const a = String(r || "").trim();
      a && !t.has(a) && t.set(a, n);
      const s = a.toLowerCase();
      s && !t.has(s) && t.set(s, n);
    }
  return t;
}
function pm(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function gm(e, t) {
  const n = String(
    e.inferenceCatalogModelId || (t == null ? void 0 : t.id) || e.catalogModelId || ""
  ).trim();
  if (n) return n;
  const r = String(e.externalModelId || (t == null ? void 0 : t.externalModelId) || "").trim();
  if (r) return r.replace(/^~/u, "").replace(/^openrouter\//iu, "");
  const a = String(e.modelKey || "").trim();
  if (a) return a;
  const s = String(e.id || e._id || e.modelId || "").trim();
  return (s.startsWith("private::") || s.startsWith("reseller::")) && s.split("::").slice(2).join("::") || s;
}
function ym(e) {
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
function bm(e, t) {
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
    availableHostingTypes: pl(
      e.availableHostingTypes,
      t.availableHostingTypes
    ),
    dataPolicyBadges: gl(e.dataPolicyBadges, t.dataPolicyBadges)
  };
}
function vm(e) {
  var s;
  const t = ym(e.entitlementsPayload || {}), n = dm(e.availableRows || [], e.catalogRows || []), r = mm(n), a = /* @__PURE__ */ new Map();
  for (const o of t) {
    const l = String(o.id || o._id || o.modelId || "").trim();
    if (!l) continue;
    const c = o.subscriptionId ? String(o.subscriptionId) : "", u = String(o.source || "").trim(), h = Array.isArray(o.routes) && o.routes.length > 0;
    if (!c && !h || u && !hm.has(u) && !l.startsWith("private::") && !l.startsWith("reseller::") && !h)
      continue;
    const m = pm(r, fm(o)), y = gm(o, m);
    if (!y) continue;
    const _ = (m != null && m.id && di.test(String(m.id)) ? String(m.id) : null) || (o.inferenceCatalogModelId && di.test(String(o.inferenceCatalogModelId)) ? String(o.inferenceCatalogModelId) : null), b = _ || (m == null ? void 0 : m.id) || y, p = _ || (m != null && m.id ? m.id : b.startsWith("static:") ? b : `static:${b}`), w = Array.isArray(o.routes) ? o.routes : [], g = (s = w.find((v) => Array.isArray(v.pricing) && v.pricing.length)) == null ? void 0 : s.pricing, N = w.map((v) => v.hostingType || v.preferredHostingType).find((v) => typeof v == "string" && v), x = ml({
      ...o,
      id: b,
      modelRef: p,
      displayName: (m == null ? void 0 : m.label) || o.name || o.displayName || y,
      name: (m == null ? void 0 : m.label) || o.name || o.displayName || y,
      category: o.category || (m == null ? void 0 : m.category) || "chat",
      capabilities: o.capabilities || (m == null ? void 0 : m.capabilities),
      externalModelId: o.externalModelId || (m == null ? void 0 : m.externalModelId) || y,
      preferredHostingType: o.preferredHostingType || N || (m == null ? void 0 : m.preferredHostingType),
      availableHostingTypes: o.availableHostingTypes || (m == null ? void 0 : m.availableHostingTypes),
      hostingType: o.hostingType || N || (m == null ? void 0 : m.preferredHostingType),
      dataPolicyBadges: o.dataPolicyBadges || (m == null ? void 0 : m.dataPolicyBadges),
      intelligenceIndex: o.intelligenceIndex ?? (m == null ? void 0 : m.intelligenceIndex),
      iconUrl: m == null ? void 0 : m.iconUrl,
      providerId: o.providerId || (m == null ? void 0 : m.providerId),
      providerIconUrl: m == null ? void 0 : m.iconUrl,
      costPricing: o.costPricing || g,
      suggestedCostPricing: o.suggestedCostPricing,
      chatPriceCreditsPerMillion: o.chatPriceCreditsPerMillion ?? (m == null ? void 0 : m.chatPriceCreditsPerMillion),
      visionSupported: o.visionSupported === !0 || (m == null ? void 0 : m.visionSupported) === !0,
      subscriptionId: c || void 0
    });
    x && (x.modelRef = p, m ? a.set(b, bm(x, { ...m, id: b, modelRef: p })) : a.set(b, { ...x, id: b, modelRef: p }));
  }
  return [...a.values()];
}
function er(e) {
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
function hi(e) {
  return !(!e || typeof e != "object" || "ok" in e && e.ok === !1);
}
function fi(e) {
  return !e || typeof e != "object" ? !0 : e.ok !== !0;
}
function _m(e) {
  if (e && typeof e == "object") {
    const t = e;
    if (typeof t.message == "string" && t.message.trim()) return t.message;
    if (typeof t.error == "string" && t.error.trim()) return t.error;
  }
  return "entitlements.list failed";
}
function mi(e) {
  return Array.isArray(e.models) ? e.models : Array.isArray(e.items) ? e.items : [];
}
function xm(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function Im(e, t) {
  const n = typeof (t == null ? void 0 : t.employeeId) == "string" ? t.employeeId.trim() : "", [r, a] = await Promise.all([
    e.send("anx.inference.models.available", {}),
    e.send("anx.inference.models.list", { publishedOnly: !1 })
  ]);
  let s = await e.send(
    "anx.ai-agents.entitlements.list",
    n ? { employeeId: n } : {}
  );
  if (n) {
    const y = er(s);
    (fi(s) || !xm(y)) && (s = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (fi(s))
    throw new Error(_m(s));
  const o = hi(r) ? mi(er(r)) : [], l = hi(a) ? mi(er(a)) : [], c = er(s), u = vm({
    availableRows: o,
    catalogRows: l,
    entitlementsPayload: c
  }), h = c.defaultModel ?? c.defaultModelId, m = typeof h == "string" && h.trim() ? h.trim() : null;
  return Object.assign(u, { defaultModelId: m });
}
function Cm(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((u) => u.id === n || u.modelRef === n), a = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, s = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, o = String(s).replace(/^static:/i, "");
  let l;
  a.test(o) ? l = o : String(s).startsWith("static:") ? l = String(s) : l = `static:${o}`;
  const c = { modelId: l };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const km = Object.freeze({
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
}), wm = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function Nm(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function ua(e, t) {
  const n = Nm(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, km) || "");
}
function pi(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${wm}"></head><body>${t}</body></html>`;
}
function Sm(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return ua(typeof n == "string" ? n : "", t.purify);
}
function Am(e = {}) {
  const t = Array.isArray(e.sheets) ? e.sheets : Array.isArray(e.SheetNames) ? e.SheetNames.map((a) => ({ name: a })) : [];
  let n = e.rows || e.data || e.values;
  !n && Array.isArray(e.sheets) && e.sheets[0] && Array.isArray(e.sheets[0].rows) && (n = e.sheets[0].rows);
  const r = typeof e.sheetName == "string" && e.sheetName || typeof e.name == "string" && e.name || t[0] && (typeof t[0] == "string" ? t[0] : t[0].name) || "Sheet";
  return {
    sheetName: String(r),
    rows: Array.isArray(n) ? n : [],
    sheets: t
  };
}
const Me = Object.freeze({
  TEXT: "text",
  MARKDOWN: "markdown",
  HTML: "html",
  PDF: "pdf",
  IMAGE: "image",
  OFFICE_WORD: "office-word",
  OFFICE_SHEET: "office-sheet",
  OFFICE_SLIDE: "office-slide",
  OTHER: "other"
}), Tm = /^image\//, Em = /^application\/pdf$/, Mm = /^(text\/html|application\/xhtml\+xml)$/, Rm = /^(text\/markdown|text\/x-markdown)$/, Pm = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, Lm = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), Um = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), $m = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function Bm(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return Tm.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? Me.IMAGE : Em.test(n) || /\.pdf$/i.test(r) ? Me.PDF : Mm.test(n) || /\.html?$/i.test(r) ? Me.HTML : Rm.test(n) || /\.md$/i.test(r) ? Me.MARKDOWN : Lm.has(n) || /\.(docx|doc|odt)$/i.test(r) ? Me.OFFICE_WORD : Um.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? Me.TEXT : Me.OFFICE_SHEET : $m.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? Me.OFFICE_SLIDE : Pm.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? Me.TEXT : Me.OTHER;
}
const Xr = 2e5;
function Dm(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function Om(e) {
  const n = await (await import("./jszip.min-DN0gYE6Q.js").then((l) => l.j)).default.loadAsync(e), r = Object.keys(n.files).filter((l) => /^ppt\/slides\/slide\d+\.xml$/i.test(l)).sort((l, c) => {
    var m, y;
    const u = Number(((m = l.match(/slide(\d+)/i)) == null ? void 0 : m[1]) || 0), h = Number(((y = c.match(/slide(\d+)/i)) == null ? void 0 : y[1]) || 0);
    return u - h;
  }), a = [], s = Object.keys(n.files).filter((l) => l.startsWith("ppt/media/"));
  for (const l of s.slice(0, 12)) {
    const c = await n.file(l).async("blob");
    (c.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|emf|wmf)$/i.test(l)) && (/\.(png|jpe?g|gif|webp)$/i.test(l) || c.type.startsWith("image/")) && a.push(URL.createObjectURL(c));
  }
  const o = [];
  for (let l = 0; l < r.length; l += 1) {
    const c = r[l], u = await n.file(c).async("string"), h = Dm(u);
    o.push({ index: l + 1, text: h, images: l === 0 ? a : [] });
  }
  return o;
}
async function Fm(e, t) {
  const n = Bm(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
  if (!r && n !== Me.OTHER)
    return { kind: "other", downloadUrl: null, message: "No URL available for this file." };
  if (n === Me.IMAGE && r)
    return { kind: "image", objectUrl: r };
  if (n === Me.PDF && r)
    return { kind: "pdf", objectUrl: r };
  if (!r)
    return { kind: "other", downloadUrl: null, message: "No preview available." };
  const a = await fetch(r);
  if (!a.ok)
    throw new Error(`Failed to fetch file (${a.status})`);
  const s = await a.arrayBuffer();
  if (n === Me.TEXT)
    return { kind: "text", text: new TextDecoder().decode(s).slice(0, Xr) };
  if (n === Me.MARKDOWN) {
    const o = new TextDecoder().decode(s).slice(0, Xr);
    return { kind: "markdown", html: Sm(o, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === Me.HTML) {
    const o = new TextDecoder().decode(s).slice(0, Xr), l = ua(o, t.purify);
    return { kind: "html", srcdoc: pi(l) };
  }
  if (n === Me.OFFICE_WORD) {
    const o = await import("./index-aTRBWGVt.js").then((h) => h.i), c = await (o.default || o).convertToHtml({ arrayBuffer: s }), u = ua((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: pi(u) };
  }
  if (n === Me.OFFICE_SHEET) {
    const o = await import("./xlsx-sGWAEn_t.js"), l = o.read(s, { type: "array", cellDates: !0 }), c = l.SheetNames || [], u = c[0], h = u ? l.Sheets[u] : null, m = h ? o.utils.sheet_to_json(h, { header: 1, defval: "" }) : [], y = Am({
      sheetName: u || "Sheet",
      rows: m,
      sheets: c.map((_) => ({ name: _ }))
    });
    return {
      kind: "office-sheet",
      sheetName: y.sheetName,
      rows: y.rows,
      sheets: c
    };
  }
  if (n === Me.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await Om(s), downloadUrl: r };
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
function jm(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function qm({ preview: e, name: t }) {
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
    /* @__PURE__ */ i("table", { children: /* @__PURE__ */ i("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ i("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((a, s) => /* @__PURE__ */ i("td", { children: jm(a) }, s)) }, r)) }) })
  ] }) : e.kind === "office-slide" ? /* @__PURE__ */ d("div", { className: "nexus-chat__viewer-slides", children: [
    e.slides.map((n) => /* @__PURE__ */ d("div", { className: "nexus-chat__viewer-slide", children: [
      /* @__PURE__ */ d("strong", { children: [
        "Slide ",
        n.index
      ] }),
      n.text ? /* @__PURE__ */ i("p", { children: n.text }) : null,
      n.images.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__media-strip", children: n.images.map((r, a) => /* @__PURE__ */ i("img", { src: r, alt: `Slide ${n.index} image ${a + 1}` }, a)) }) : null
    ] }, n.index)),
    e.downloadUrl ? /* @__PURE__ */ i("a", { className: "nexus-chat__btn", href: e.downloadUrl, download: t, children: "Download" }) : null
  ] }) : e.kind === "pdf" ? /* @__PURE__ */ i("iframe", { className: "nexus-chat__viewer-iframe", title: t, src: e.objectUrl }) : /* @__PURE__ */ d("div", { className: "nexus-chat__viewer-other", children: [
    /* @__PURE__ */ i("p", { children: e.message }),
    e.downloadUrl ? /* @__PURE__ */ i("a", { className: "nexus-chat__btn", href: e.downloadUrl, download: t, children: "Download" }) : null
  ] });
}
function Wm({ file: e }) {
  const [t, n] = I(null), [r, a] = I(null), [s, o] = I(!0);
  return q(() => {
    let l = !1;
    return o(!0), a(null), n(null), Fm(e, {
      purify: so,
      parseMarkdown: (c) => ga.parse(String(c || ""), { async: !1 })
    }).then((c) => {
      l || n(c);
    }).catch((c) => {
      l || a(c instanceof Error ? c.message : String(c));
    }).finally(() => {
      l || o(!1);
    }), () => {
      l = !0;
    };
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), s ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ i(qm, { preview: t, name: e.name }) : null;
}
function gi({ tabs: e, activeTabId: t, onSelectTab: n, onCloseTab: r }) {
  if (!e.length) return null;
  const a = e.find((s) => s.tabId === t) || e[0];
  return /* @__PURE__ */ d("aside", { className: "nexus-chat__viewer", "aria-label": "File viewer", children: [
    /* @__PURE__ */ i("div", { className: "nexus-chat__viewer-tabs", children: e.map((s) => /* @__PURE__ */ d(
      "div",
      {
        className: `nexus-chat__viewer-tab${s.tabId === a.tabId ? " nexus-chat__viewer-tab--active" : ""}`,
        children: [
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__viewer-tab-btn", onClick: () => n(s.tabId), children: s.name }),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__viewer-tab-close",
              "aria-label": `Close ${s.name}`,
              onClick: () => r(s.tabId),
              children: "×"
            }
          )
        ]
      },
      s.tabId
    )) }),
    /* @__PURE__ */ i("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ i(Wm, { file: a }, a.tabId) })
  ] });
}
function Qr(e, t) {
  if (!e) return t;
  const n = e.error;
  return typeof e.message == "string" && e.message || (n == null ? void 0 : n.message) || t;
}
function zm({
  open: e,
  client: t,
  conversationId: n,
  workspace: r,
  loading: a,
  busy: s,
  error: o,
  onClose: l,
  onChanged: c,
  onError: u,
  onOpenItem: h,
  onUpload: m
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
      u(Qr(p, "Failed to create workspace"));
      return;
    }
    c();
  }, _ = async (p) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const w = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: p.id
    });
    if ((w == null ? void 0 : w.ok) === !1) {
      u(Qr(w, "Failed to remove item"));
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
      u(Qr(p, "Failed to unlink workspace"));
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
        a ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: "Loading…" }) : null,
        o ? /* @__PURE__ */ i("p", { className: "nexus-chat__error", children: o }) : null,
        !a && !r ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: "No workspace linked to this conversation." }) : null,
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
            /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: s, onClick: () => void b(), children: "Unlink" })
          ] }),
          /* @__PURE__ */ i("ul", { className: "nexus-chat__workspace-list", children: (r.items || []).map((p) => /* @__PURE__ */ d("li", { children: [
            /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => h(p), children: p.label || p.fileId || p.id }),
            /* @__PURE__ */ i("span", { className: "nexus-chat__muted", children: p.mimeType || "—" }),
            /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: s,
                onClick: () => void _(p),
                children: "Remove"
              }
            )
          ] }, p.id)) })
        ] }) : null,
        /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: s, onClick: m, children: "Upload" }),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: s,
              onClick: () => void y(),
              children: r ? "Refresh" : "Create workspace"
            }
          )
        ] })
      ]
    }
  ) });
}
function yi({
  card: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = I(null), [s, o] = I(!1), l = async (c) => {
    o(!0), a(null);
    try {
      const u = await c();
      if (!u.ok) {
        a(u.message || "Failed to resume");
        return;
      }
      n();
    } catch (u) {
      a(u instanceof Error ? u.message : String(u));
    } finally {
      o(!1);
    }
  };
  return e.kind === "approval" ? /* @__PURE__ */ i(
    Hm,
    {
      card: e,
      busy: s,
      error: r,
      onApprove: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ i(
    Vm,
    {
      card: e,
      busy: s,
      error: r,
      onAllow: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ i(
    Km,
    {
      card: e,
      busy: s,
      error: r,
      onApprove: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ i(
    Gm,
    {
      card: e,
      busy: s,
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
function Hm({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onContinueAgent: a,
  onDeny: s
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Plan-mode write approval", children: [
    /* @__PURE__ */ i("strong", { children: "Approval needed" }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
      /* @__PURE__ */ i("code", { children: e.command }),
      e.mutationClass ? ` · ${e.mutationClass}` : "",
      e.mode ? ` · ${xn(e.mode)} mode` : ""
    ] }),
    /* @__PURE__ */ i("pre", { className: "nexus-chat__viewer-pre nexus-chat__grant-args", children: JSON.stringify(e.preview ?? e.arguments, null, 2) }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: "Approve" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: "Continue in Agent mode" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: s, children: "Decline" })
    ] }),
    n ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function Km({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDecline: a
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Mode switch request", children: [
    /* @__PURE__ */ i("strong", { children: "Switch mode?" }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
      xn(e.from),
      " → ",
      xn(e.to)
    ] }),
    e.reason ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: e.reason }) : null,
    e.planRef ? /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
      "Plan: ",
      e.planRef
    ] }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ d("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: [
        "Switch to ",
        xn(e.to)
      ] }),
      /* @__PURE__ */ d("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: [
        "Stay in ",
        xn(e.from)
      ] })
    ] }),
    n ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function Vm({
  card: e,
  busy: t,
  error: n,
  onAllow: r,
  onDeny: a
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
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: "Not now" })
    ] }),
    n ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function Gm({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDeny: a
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Client tool approval", children: [
    /* @__PURE__ */ i("strong", { children: "Client tool needs approval" }),
    /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: e.name }),
    /* @__PURE__ */ i("pre", { className: "nexus-chat__viewer-pre nexus-chat__grant-args", children: JSON.stringify(e.arguments, null, 2) }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: "Run" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: "Deny" })
    ] }),
    n ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
const Ym = [
  { id: "user", label: "Just me" },
  { id: "org", label: "My organization" },
  { id: "agent", label: "This agent" }
];
function bi(e) {
  return {
    title: e.title || "Active plan",
    status: e.status,
    todos: e.todos
  };
}
function vi({
  question: e,
  chat: t,
  conversationId: n,
  onAnswered: r
}) {
  const [a, s] = I([]), [o, l] = I(""), [c, u] = I(!1), [h, m] = I(null), [y, _] = I(e.rememberDecision === !0), [b, p] = I("user"), [w, g] = I(""), N = (S) => {
    s((A) => e.multiSelect ? A.includes(S) ? A.filter((W) => W !== S) : [...A, S] : A.includes(S) ? [] : [S]);
  }, x = a.length > 0 || o.trim().length > 0, v = async () => {
    if (x) {
      u(!0), m(null);
      try {
        const S = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: o.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: y, scope: b, why: w.trim() || null } } : {}
        });
        if (S && typeof S == "object" && "ok" in S && S.ok === !1) {
          m(S.message || "Failed to send answer");
          return;
        }
        r == null || r();
      } catch (S) {
        m(S instanceof Error ? S.message : String(S));
      } finally {
        u(!1);
      }
    }
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card nexus-ask-choice", role: "region", "aria-label": "Agent question", children: [
    /* @__PURE__ */ i("strong", { children: e.question }),
    e.summary ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: e.summary }) : null,
    /* @__PURE__ */ i("div", { className: "nexus-ask-choice__options", children: e.options.map((S) => /* @__PURE__ */ d("label", { className: "nexus-ask-choice__option", children: [
      /* @__PURE__ */ i(
        "input",
        {
          type: e.multiSelect ? "checkbox" : "radio",
          name: `ask-${e.questionId}`,
          checked: a.includes(S.id),
          disabled: c,
          onChange: () => N(S.id)
        }
      ),
      " ",
      S.label,
      S.recommended ? /* @__PURE__ */ i("span", { className: "nexus-chat__muted", children: " (recommended)" }) : null,
      S.description ? /* @__PURE__ */ d("span", { className: "nexus-chat__muted", children: [
        " — ",
        S.description
      ] }) : null
    ] }, S.id)) }),
    /* @__PURE__ */ i(
      "input",
      {
        className: "nexus-ask-choice__custom",
        type: "text",
        placeholder: "Or type your own answer…",
        "aria-label": "Type your own answer",
        value: o,
        disabled: c,
        onChange: (S) => l(S.target.value)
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
            onChange: (S) => _(S.target.checked)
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
              onChange: (S) => p(S.target.value),
              children: Ym.map((S) => /* @__PURE__ */ i("option", { value: S.id, children: S.label }, S.id))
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
            value: w,
            disabled: c,
            onChange: (S) => g(S.target.value)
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
        onClick: () => void v(),
        children: "Send"
      }
    ) }),
    h ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: h }) : null
  ] });
}
function _i({
  plan: e
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__plan-card", role: "region", "aria-label": "Active plan", children: [
    /* @__PURE__ */ d("div", { className: "nexus-chat__plan-head", children: [
      /* @__PURE__ */ i("strong", { children: e.title }),
      /* @__PURE__ */ d("span", { className: "nexus-chat__muted", children: [
        e.status || "active",
        " · ",
        ru(e.todos).label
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
function xi({
  request: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = I(null), [s, o] = I(!1), l = async (c) => {
    o(!0), a(null);
    try {
      if (c) {
        const h = await t.approveClientTool({
          callId: e.callId,
          conversationId: e.conversationId || void 0
        });
        if (h.ok) {
          n();
          return;
        }
        if (h.code !== "NO_CLIENT_TOOL_HANDLER" && h.code !== "NO_PAUSED_CLIENT_TOOL") {
          a(h.message || "Failed to run client tool");
          return;
        }
      }
      const u = await t.resumeClientTool({
        callId: e.callId,
        conversationId: e.conversationId || void 0,
        result: c ? { ok: !0, granted: !0, name: e.name, arguments: e.arguments } : { ok: !1, granted: !1, error: "User denied client tool" }
      });
      if (!u.ok) {
        a(u.message || "Failed to resume client tool");
        return;
      }
      n();
    } catch (u) {
      a(u instanceof Error ? u.message : String(u));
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
          disabled: s,
          onClick: () => void l(!0),
          children: "Grant"
        }
      ),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: s, onClick: () => void l(!1), children: "Deny" })
    ] }),
    r ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: r }) : null
  ] });
}
function Ii(e) {
  var a, s;
  if (!e || typeof e != "object") return !1;
  const t = e;
  if ([t.code, t.kind, (a = t.error) == null ? void 0 : a.code, ...(t.errorObjects || []).map((o) => o == null ? void 0 : o.code)].some((o) => o === "APP_ACCESS_FORBIDDEN" || o === "APP_COMMAND_FORBIDDEN")) return !0;
  const r = [t.message, (s = t.error) == null ? void 0 : s.message, ...(t.errorObjects || []).map((o) => o == null ? void 0 : o.message)].filter(Boolean).join(" ");
  return /APP_ACCESS_FORBIDDEN|not available to app identities|OAuth2 app grant/i.test(r);
}
function Ci(e) {
  const { grantId: t, decision: n, selectedScope: r = null, transport: a = "command" } = e, s = n !== "deny_once" && r ? { scope: r } : {};
  return a === "client-tool-result" ? {
    command: "anx.communicate.client-tool.result",
    payload: { result: { approved: n === "allow_once" || n === "allow_always", decision: n, grantId: t, ...s } }
  } : {
    command: "anx.security.data-access.respond",
    payload: { grantId: t, decision: n, ...s }
  };
}
function ki({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  dataAccessTransport: a = "command",
  onResponded: s,
  onSca: o
}) {
  var p;
  const [l, c] = I(null), [u, h] = I(!1), [m, y] = I(
    (p = e.scopeChoices) != null && p[0] ? `${e.scopeChoices[0].kind}:${e.scopeChoices[0].id}` : ""
  ), _ = async (w, g) => {
    var S;
    const x = Ci({
      grantId: e.grantId,
      decision: w,
      selectedScope: g,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const A = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: x
      });
      if (A.ok) {
        s();
        return;
      }
      c(A.message || "Failed to record decision");
      return;
    }
    const v = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: x
    }));
    if (v && v.ok === !1) {
      c(((S = v.error) == null ? void 0 : S.message) || v.message || "Failed to record decision");
      return;
    }
    s();
  }, b = async (w) => {
    var x;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    h(!0), c(null);
    const g = (e.scopeChoices || []).find((v) => `${v.kind}:${v.id}` === m), N = g && !g.isLeaf ? { kind: g.kind, id: g.id } : null;
    try {
      if (a === "client-tool-result") {
        await _(w, N);
        return;
      }
      if (!(t != null && t.send)) {
        s();
        return;
      }
      const v = Ci({
        grantId: e.grantId,
        decision: w,
        selectedScope: N,
        transport: "command"
      }), S = await t.send(v.command, v.payload);
      if ((S == null ? void 0 : S.kind) === "sca_required" || (S == null ? void 0 : S.responseCode) === 202) {
        o == null || o({
          authRequestId: S.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((S == null ? void 0 : S.ok) === !1) {
        if (Ii(S)) {
          await _(w, N);
          return;
        }
        c(((x = S.error) == null ? void 0 : x.message) || S.message || "Failed to record decision");
        return;
      }
      s();
    } catch (v) {
      if (Ii(v))
        try {
          await _(
            w,
            g && !g.isLeaf ? { kind: g.kind, id: g.id } : null
          );
          return;
        } catch (S) {
          c(S instanceof Error ? S.message : String(S));
          return;
        }
      c(v instanceof Error ? v.message : String(v));
    } finally {
      h(!1);
    }
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Data access approval", children: [
    /* @__PURE__ */ i("strong", { children: "Data access required" }),
    /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: e.message }),
    (e.scopeChoices || []).length ? /* @__PURE__ */ i("div", { className: "nexus-chat__grant-scopes", children: (e.scopeChoices || []).map((w) => {
      const g = `${w.kind}:${w.id}`;
      return /* @__PURE__ */ d("label", { children: [
        /* @__PURE__ */ i(
          "input",
          {
            type: "radio",
            name: "data-access-scope",
            checked: m === g,
            onChange: () => y(g)
          }
        ),
        " ",
        w.label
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
function Jm(e) {
  return [...e.commandNames || [], ...e.command ? [e.command] : []].filter((t, n, r) => t.trim() && r.indexOf(t) === n).slice(0, 6);
}
function wi(e) {
  return !!(e.requiredOnboardingType && !e.onboardingSatisfied);
}
async function Ni(e, t, n) {
  var s, o, l, c, u, h, m;
  if (!(e != null && e.send)) return { kind: "ok" };
  const r = await e.send("anx.ai-agents.elevations.respond", {
    elevationId: t,
    decision: n
  });
  if ((r == null ? void 0 : r.kind) === "sca_required" || (r == null ? void 0 : r.responseCode) === 202)
    return { kind: "sca", authRequestId: r.authRequestId ?? null };
  if (!((r == null ? void 0 : r.ok) === !0 || (r == null ? void 0 : r.kind) === "ok" || (r == null ? void 0 : r.responseCode) === 200 || ((s = r == null ? void 0 : r.response) == null ? void 0 : s.responseCode) === 200)) {
    const y = ((o = r == null ? void 0 : r.error) == null ? void 0 : o.message) || ((c = (l = r == null ? void 0 : r.errorObjects) == null ? void 0 : l[0]) == null ? void 0 : c.message) || ((m = (h = (u = r == null ? void 0 : r.response) == null ? void 0 : u.errorObjects) == null ? void 0 : h[0]) == null ? void 0 : m.message) || (r == null ? void 0 : r.message) || "Failed to record decision";
    return n !== "deny" && /in status 'active'/.test(y) ? { kind: "ok" } : { kind: "error", message: y };
  }
  return { kind: "ok" };
}
async function Si(e, t) {
  const n = String(t.callId || "").trim();
  return !(e != null && e.resumeClientTool) || !n ? { ok: !0 } : e.resumeClientTool({
    callId: n,
    conversationId: t.conversationId || void 0,
    result: { approved: t.decision !== "deny", decision: t.decision }
  });
}
function bl({
  prompts: e,
  client: t,
  chat: n,
  conversationId: r,
  onChange: a,
  onSca: s
}) {
  const [o, l] = I(null), [c, u] = I(null), [h, m] = I(!1);
  if (!e.length) return null;
  const y = e.filter((g) => g.elevationId && !wi(g)), _ = async (g, N) => {
    const x = String(g.elevationId || "").trim();
    if (!x) {
      l("Missing elevationId");
      return;
    }
    u(x), l(null);
    try {
      const v = await Ni(t, x, N);
      if (v.kind === "sca") {
        s == null || s({
          authRequestId: v.authRequestId,
          command: "anx.ai-agents.elevations.respond"
        });
        return;
      }
      if (v.kind === "error") {
        l(v.message);
        return;
      }
      a(e.filter((S) => S.elevationId !== x)), await Si(n, {
        callId: g.callId,
        conversationId: g.conversationId ?? r,
        decision: N
      });
    } catch (v) {
      l(v instanceof Error ? v.message : String(v));
    } finally {
      u(null);
    }
  }, b = async (g) => {
    if (!y.length) return;
    m(!0), l(null);
    const N = [...e], x = [], v = /* @__PURE__ */ new Set();
    let S;
    try {
      for (const A of y) {
        const W = String(A.elevationId || "").trim();
        if (!W) continue;
        const z = await Ni(t, W, g);
        if (z.kind === "sca") {
          s == null || s({
            authRequestId: z.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (z.kind === "error") {
          x.push(`${A.pack || W}: ${z.message}`);
          continue;
        }
        const j = N.findIndex((P) => P.elevationId === W);
        j >= 0 && N.splice(j, 1);
        const k = String(A.callId || "").trim();
        k && (v.add(k), S = S ?? A.conversationId);
      }
      a(N), x.length && l(x[0]);
      for (const A of v)
        await Si(n, {
          callId: A,
          conversationId: S ?? r,
          decision: g
        });
    } catch (A) {
      l(A instanceof Error ? A.message : String(A));
    } finally {
      m(!1);
    }
  }, p = h || c != null, w = e.length > 1;
  return /* @__PURE__ */ d("div", { className: "nexus-chat__elevation-dock", role: "region", "aria-label": "Permission elevation", children: [
    /* @__PURE__ */ i("div", { className: "nexus-chat__elevation-head", children: /* @__PURE__ */ i("strong", { children: w ? `Permissions needed (${e.length})` : "Permission needed" }) }),
    w && y.length > 1 ? /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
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
      const N = String(g.elevationId || ""), x = wi(g), v = Jm(g), S = c === N || h;
      return /* @__PURE__ */ d("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__elevation-item-head", children: [
          g.pack ? /* @__PURE__ */ i("span", { className: "nexus-chat__elevation-pack", children: g.pack }) : null,
          /* @__PURE__ */ i("p", { className: "nexus-chat__elevation-reason", children: g.reason || g.message || "This action needs your approval before the agent can continue." })
        ] }),
        v.length ? /* @__PURE__ */ i("ul", { className: "nexus-chat__elevation-commands", children: v.map((A) => /* @__PURE__ */ i("li", { children: /* @__PURE__ */ i("code", { children: A }) }, A)) }) : null,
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
              disabled: S,
              onClick: () => void _(g, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: S,
              onClick: () => void _(g, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: S,
              onClick: () => void _(g, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: S,
              onClick: () => void _(g, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        x ? null : /* @__PURE__ */ d("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ i("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, N || v[0] || g.pack || "elevation");
    }) }),
    o ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: Xm(o) }) : null
  ] });
}
function _g({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  onResponded: a,
  onSca: s
}) {
  return /* @__PURE__ */ i(
    bl,
    {
      prompts: [e],
      client: t,
      chat: n,
      conversationId: r,
      onChange: (o) => {
        o.length || a();
      },
      onSca: s
    }
  );
}
function Xm(e) {
  return e === "COMMAND_NOT_ALLOWED" || e.includes("COMMAND_NOT_ALLOWED") ? "This app cannot record that decision yet." : /OAuth2 app grant|APP_COMMAND_FORBIDDEN/i.test(e) ? "Sign in again so this app can approve agent permissions." : e;
}
function Ai({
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
function Qm(e) {
  var r;
  const t = String(e.elevationId || "").trim();
  if (!t) return null;
  const n = (e.commandNames || []).filter(
    (a) => typeof a == "string" && a.trim().length > 0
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
function vl(e) {
  if (!Array.isArray(e) || !e.length) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (String(r.status || "").toLowerCase() !== "pending") continue;
    const a = Qm(r);
    !(a != null && a.elevationId) || n.has(a.elevationId) || (n.add(a.elevationId), t.push(a));
  }
  return t;
}
function xg(e) {
  return vl(e)[0] || null;
}
function Ti(e, t = {}) {
  const n = Array.isArray(e) ? e : [], r = t.conversationId || null, a = t.callId || null;
  return n.map((s) => ({
    ...s,
    conversationId: s.conversationId ?? r,
    callId: s.callId ?? a
  }));
}
function Zm(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  if (t.ok === !1) return [];
  const n = t.responseObject ?? t.data;
  return Array.isArray(n) ? n : [];
}
function Ei(e, t) {
  if (!t) return [...e];
  const n = String(t.elevationId || "").trim();
  if (!n) return [...e];
  const r = { ...t, elevationId: n }, a = e.findIndex((o) => o.elevationId === n);
  if (a < 0) return [...e, r];
  const s = [...e];
  return s[a] = { ...s[a], ...r }, s;
}
function Ig(e, t) {
  const n = String(t || "").trim();
  return n ? e.filter((r) => r.elevationId !== n) : [...e];
}
function Mi(e) {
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
const Ri = ma("nexus-chat-react");
function Pi(e) {
  if (!e || typeof e != "object") return [];
  const t = e, n = t.responseObject ?? t.data ?? t;
  if (Array.isArray(n)) return n;
  if (n && typeof n == "object") {
    const r = n.items || n.assets;
    if (Array.isArray(r)) return r;
  }
  return [];
}
function ep(e) {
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
function tp({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: a }) {
  var $;
  const [s, o] = I([]), [l, c] = I("me"), [u, h] = I({ v: 1 }), [m, y] = I([]), [_, b] = I(null), [p, w] = I(null), [g, N] = I(null), [x, v] = I(!1), [S, A] = I(null), W = _e(
    () => [{ kind: "me", id: "me", label: "Me" }, ...s],
    [s]
  ), z = ae(async () => {
    if (n != null && n.send)
      try {
        const T = await n.send("anx.ai-agents.virtual-employees.list", {}), O = Pi(T);
        o(
          O.map((V) => {
            if (!V || typeof V != "object") return null;
            const K = V, oe = String(K.id || K._id || K.virtualEmployeeId || "");
            if (!oe) return null;
            const J = String(K.displayName || K.name || oe);
            return { kind: "agent", id: oe, label: J };
          }).filter((V) => !!V)
        );
      } catch {
        o([]);
      }
  }, [n]), j = ae(async () => {
    if (n != null && n.send) {
      b(null);
      try {
        const T = await n.send("anx.inference.avatar-assets.list", {}), O = Pi(T).map(ep).filter((K) => !!K), V = a || null;
        y(
          O.filter(
            (K) => K.visibility === "public" && K.validationStatus === "verified" ? !0 : V != null && K.ownerId === V
          )
        );
      } catch (T) {
        b(
          T instanceof Error ? T.message : "Avatar catalog unavailable (commands may not be deployed yet)."
        ), y([]);
      }
    }
  }, [n, a]);
  if (q(() => {
    e && (z(), j());
  }, [e, z, j]), q(() => {
    const T = Ri.get(l) || { v: 1 };
    h(sr(T, { v: 1 })), w(null), N(null);
  }, [l]), !e) return null;
  const k = (T) => {
    h((O) => sr(O, { ...T, v: 1 }));
  }, P = async () => {
    if (u.vrmUrl && String(u.vrmUrl).startsWith("blob:")) {
      w("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    if (u.gestureManifestUrl && String(u.gestureManifestUrl).startsWith("blob:")) {
      w("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    v(!0), w(null), N(null);
    const T = { ...u, v: 1 };
    Ri.set(l, T);
    const O = ro(T);
    try {
      if (!(n != null && n.send)) {
        N("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const V = await n.send("anx.users.profile.update", {
          profile: O,
          ...O
        });
        if ((V == null ? void 0 : V.ok) === !1) {
          w(V.message || "Profile update failed");
          return;
        }
      } else {
        const V = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: O.presence,
          vrmUrl: O.vrmUrl,
          avatar3dUrl: O.avatar3dUrl,
          publicProfile: O
        });
        if ((V == null ? void 0 : V.ok) === !1) {
          w(V.message || "Agent update failed");
          return;
        }
      }
      N("Saved");
    } catch (V) {
      w(V instanceof Error ? V.message : String(V));
    } finally {
      v(!1);
    }
  }, R = async (T) => {
    if (!(!T || !(n != null && n.send))) {
      A(null), v(!0);
      try {
        const O = await T.arrayBuffer(), V = new Uint8Array(O);
        let K = "";
        for (let xe = 0; xe < V.length; xe += 1) K += String.fromCharCode(V[xe]);
        const oe = btoa(K), J = T.name.toLowerCase(), le = J.endsWith(".vrma") ? "vrma" : J.endsWith(".vrm") ? "vrm" : void 0, ie = await n.send("anx.inference.avatar-assets.upload", {
          filename: T.name,
          mimeType: T.type || "application/octet-stream",
          dataBase64: oe,
          visibility: "private",
          license: "owner",
          ...le ? { kind: le } : {}
        });
        if ((ie == null ? void 0 : ie.ok) === !1) {
          A(ie.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const fe = ie.responseObject || ie.data, ve = fe && typeof fe.id == "string" ? fe.id : null;
        if (ve) {
          const xe = Mi({
            id: ve,
            url: fe == null ? void 0 : fe.url,
            kind: (fe == null ? void 0 : fe.kind) || le,
            validationStatus: (fe == null ? void 0 : fe.validationStatus) || "pending_admin"
          });
          xe ? k(xe) : A("Upload did not return a catalog URL.");
        } else
          A("Upload did not return a catalog asset id.");
        await j();
      } catch (O) {
        A(
          O instanceof Error ? O.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        v(!1);
      }
    }
  }, D = async (T, O) => {
    if (!(!(n != null && n.send) || !r)) {
      v(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: T,
          validationStatus: O
        }), await j();
      } catch (V) {
        b(V instanceof Error ? V.message : "set-validation failed");
      } finally {
        v(!1);
      }
    }
  };
  return /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ d(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__config-sheet",
      role: "dialog",
      "aria-label": "Chat config",
      onClick: (T) => T.stopPropagation(),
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
              onChange: (T) => c(T.target.value),
              children: W.map((T) => /* @__PURE__ */ i("option", { value: T.id, children: T.label }, T.id))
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
              onChange: (T) => {
                const O = T.target.value || null;
                if (O != null && O.startsWith("blob:")) {
                  A("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                k({
                  vrmUrl: O,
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
              onChange: (T) => {
                const O = T.target.value || null;
                if (O != null && O.startsWith("blob:")) {
                  A("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                k({
                  gestureManifestUrl: O,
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
              onChange: (T) => k({ defaultMood: T.target.value || null })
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
              onChange: (T) => k({ voiceId: T.target.value || null, fishVoiceId: T.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ d("label", { className: "nexus-chat__config-field nexus-chat__config-check", children: [
          /* @__PURE__ */ i(
            "input",
            {
              type: "checkbox",
              checked: (($ = u.settings) == null ? void 0 : $.lip_sync_enabled) !== !1,
              onChange: (T) => k({ settings: { ...u.settings, lip_sync_enabled: T.target.checked } })
            }
          ),
          "Lip-sync enabled"
        ] }),
        /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
          /* @__PURE__ */ i("h4", { children: "Avatar catalog" }),
          _ ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: _ }) : null,
          /* @__PURE__ */ i(
            "input",
            {
              type: "file",
              accept: ".vrm,.vrma,model/*,*/*",
              disabled: x || !n,
              onChange: (T) => {
                var O;
                return void R(((O = T.target.files) == null ? void 0 : O[0]) || null);
              }
            }
          ),
          S ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: S }) : null,
          /* @__PURE__ */ i("ul", { className: "nexus-chat__asset-list", children: m.map((T) => {
            var O, V;
            return /* @__PURE__ */ d("li", { children: [
              /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !T.url || T.url.startsWith("blob:"),
                  onClick: () => {
                    const K = Mi(T);
                    K && k(K);
                  },
                  children: "Use"
                }
              ),
              Xu(T) && T.url && !T.url.startsWith("blob:") ? /* @__PURE__ */ i(
                Mt,
                {
                  src: T.url,
                  assetId: T.id,
                  alt: "",
                  className: "nexus-chat__asset-thumb",
                  style: { width: 40, height: 40, objectFit: "cover", borderRadius: 6 }
                }
              ) : null,
              /* @__PURE__ */ d("div", { children: [
                /* @__PURE__ */ d("div", { children: [
                  T.kind || "asset",
                  " · ",
                  T.validationStatus || "—",
                  " · ",
                  T.visibility || "—"
                ] }),
                /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
                  "owner ",
                  T.ownerId || "—",
                  " · license ",
                  T.license || "—"
                ] }),
                /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
                  "clamav: ",
                  ((O = T.details) == null ? void 0 : O.clamav) == null ? "—" : JSON.stringify(T.details.clamav)
                ] }),
                /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
                  "aiReview: ",
                  ((V = T.details) == null ? void 0 : V.aiReview) == null ? "null" : JSON.stringify(T.details.aiReview)
                ] })
              ] }),
              r ? /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
                /* @__PURE__ */ i(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: x,
                    onClick: () => void D(T.id, "verified"),
                    children: "Verify"
                  }
                ),
                /* @__PURE__ */ i(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: x,
                    onClick: () => void D(T.id, "rejected"),
                    children: "Reject"
                  }
                )
              ] }) : null
            ] }, T.id);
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
function np({
  conversationId: e,
  title: t,
  store: n = It
}) {
  const r = fr(e, n), a = r.speaking, s = r.autoVoice;
  if (!s && !a) return null;
  const o = a ? "Agent is speaking — click to stop" : s ? "Auto voice is on — click to turn off" : "Auto voice is off — click to turn on";
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: `nexus-chat__voice-icon${a ? " is-speaking" : ""}${s ? " is-on" : ""}`,
      title: t ?? o,
      "aria-label": o,
      "aria-pressed": s,
      onClick: (l) => {
        if (l.stopPropagation(), a) {
          n.cancelSpeech(e);
          return;
        }
        n.setAutoVoice(e, !s);
      },
      children: /* @__PURE__ */ i("span", { "aria-hidden": !0, children: a ? "🔊" : s ? "🔉" : "🔇" })
    }
  );
}
const rp = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function ap(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const Li = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function sp(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function Ui(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return Wo(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const _l = "anx-chat-session-list:latest-only";
function ip(e = !1) {
  try {
    const t = localStorage.getItem(_l);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function op(e) {
  try {
    localStorage.setItem(_l, e ? "1" : "0");
  } catch {
  }
}
function $i(e) {
  const [t, n] = I("all"), [r, a] = I(""), [s, o] = I(!1), [l, c] = I(!1), [u, h] = I(() => ip(!1)), [m, y] = I({}), [_, b] = I(null), p = G(null), g = e.identities.filter((k) => !e.hiddenKeys.includes(k.key)).length > 1, N = _e(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), x = (k) => {
    if (!k) return null;
    const P = e.identities.find((R) => R.orgId === k);
    return (P == null ? void 0 : P.label) || null;
  }, v = _e(() => {
    const k = Li.find((P) => P.id === t);
    return k ? `Filter: ${k.label}` : "Filter";
  }, [t]), { rows: S, nestedByParent: A } = _e(() => {
    const k = r.trim().toLowerCase(), { parents: P, children: R } = Xh(e.rows), D = /* @__PURE__ */ new Map();
    for (const T of P) {
      const O = Jh(T, e.rows, {
        parentFocused: T.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      O.length && D.set(T.conversationId, O);
    }
    let $ = [...P, ...R].filter((T) => qh(T, t)).filter((T) => !k || `${T.title} ${T.summary} ${T.agentName || ""}`.toLowerCase().includes(k) ? !0 : ln(T) ? !1 : (D.get(T.conversationId) || []).some(
      (V) => `${V.title} ${V.summary}`.toLowerCase().includes(k)
    )).sort((T, O) => O.updatedAt - T.updatedAt);
    return u && ($ = Qh($, { isActive: (T) => T.id === e.activeRowId })), { rows: $, nestedByParent: D };
  }, [e.rows, e.activeRowId, t, r, u]), W = () => {
    o(!1), c(!1), b(null);
  };
  q(() => {
    const k = (P) => {
      const R = p.current;
      R && P.target instanceof Node && R.contains(P.target) || (W(), y((D) => Object.values(D).some(Boolean) ? {} : D));
    };
    return document.addEventListener("pointerdown", k, !0), () => document.removeEventListener("pointerdown", k, !0);
  }, []);
  const z = () => {
    h((k) => (op(!k), !k));
  }, j = (k, P) => {
    P.preventDefault(), P.stopPropagation(), o(!1), c(!1), b({ row: k, x: P.clientX || 0, y: P.clientY || 0 });
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__inbox", ref: p, children: [
    /* @__PURE__ */ d("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ d("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ i("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ i(Wd, { className: "nexus-chat__session-search-icon", size: 14 }),
        /* @__PURE__ */ i(
          "input",
          {
            value: r,
            type: "search",
            onChange: (k) => a(k.target.value),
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
            className: `nexus-chat__session-icon-btn${s || t !== "all" ? " is-active" : ""}`,
            title: v,
            "aria-label": v,
            "aria-haspopup": "listbox",
            "aria-expanded": s,
            onClick: (k) => {
              k.stopPropagation(), c(!1), o((P) => !P);
            },
            children: /* @__PURE__ */ i(jd, { size: 14 })
          }
        ),
        s ? /* @__PURE__ */ i("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: Li.map((k) => /* @__PURE__ */ i(
          "li",
          {
            role: "option",
            "aria-selected": t === k.id,
            className: `nexus-chat__session-dropdown-item${t === k.id ? " is-active" : ""}`,
            onClick: (P) => {
              P.stopPropagation(), n(k.id), o(!1);
            },
            children: k.label
          },
          k.id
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
            onClick: (k) => {
              k.stopPropagation(), o(!1), c((P) => !P);
            },
            children: /* @__PURE__ */ i(qd, { size: 15 })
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
                  onClick: (k) => {
                    var P;
                    k.stopPropagation(), c(!1), (P = e.onNewConversation) == null || P.call(e, "new-agent");
                  },
                  children: "Message agent"
                }
              ),
              /* @__PURE__ */ i(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (k) => {
                    var P;
                    k.stopPropagation(), c(!1), (P = e.onNewConversation) == null || P.call(e, "new-dm");
                  },
                  children: "Direct message"
                }
              ),
              /* @__PURE__ */ i(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (k) => {
                    var P;
                    k.stopPropagation(), c(!1), (P = e.onNewConversation) == null || P.call(e, "new-group");
                  },
                  children: "New group"
                }
              )
            ]
          }
        ) : null
      ] })
    ] }),
    e.identities.length > 1 ? /* @__PURE__ */ i("div", { className: "nexus-chat__identity-row", role: "toolbar", "aria-label": "Identities", children: e.identities.map((k) => {
      const P = e.hiddenKeys.includes(k.key), R = ef(k, e.identityStatus), D = Wo(R), $ = sp(k);
      return /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${k.orgId ? "" : " nexus-chat__identity-chip--private"}${P ? " is-hidden" : ""}${D ? " is-error" : ""}`,
          title: Ui(k, P, R),
          "aria-label": Ui(k, P, R),
          "aria-pressed": !P,
          onClick: (T) => {
            T.stopPropagation(), e.onToggleIdentity(k.key);
          },
          children: $ ? /* @__PURE__ */ i(
            Mt,
            {
              src: $,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ i("span", { className: "nexus-chat__identity-initials", children: en(k.label) })
            }
          ) : /* @__PURE__ */ i("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ i("span", { className: "nexus-chat__identity-initials", children: en(k.label) }) })
        },
        k.key
      );
    }) }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__session-quickbar", children: [
      /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          className: `nexus-chat__session-archive${e.archivedActive ? " is-active" : ""}`,
          onClick: (k) => {
            var P;
            k.stopPropagation(), (P = e.onOpenArchived) == null || P.call(e);
          },
          children: [
            /* @__PURE__ */ i(Hd, { size: 12 }),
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
          onClick: (k) => {
            k.stopPropagation(), z();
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
      e.loading && !S.length ? [0, 1, 2, 3].map((k) => /* @__PURE__ */ i("div", { className: "nexus-chat__skeleton" }, k)) : null,
      !e.loading && !S.length ? /* @__PURE__ */ i("p", { className: "nexus-chat__empty", children: "No conversations yet. Start a chat with an agent." }) : null,
      S.map((k) => {
        var V;
        const P = ha(k, e.highlightAgentId), R = Yh(k, x(k.orgId)), D = Vh(k, e.activityConnectionStatus || "disconnected"), $ = A.get(k.conversationId) || [], T = !!m[k.conversationId], O = $.filter((K) => K.streaming).length;
        return /* @__PURE__ */ d(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === k.id ? " is-active" : ""}${P ? " nexus-chat__session-row--highlight" : ""}${T ? " is-nest-open" : ""}`,
            "aria-current": P ? "true" : void 0,
            onClick: () => e.onOpen(k),
            onContextMenu: (K) => j(k, K),
            children: [
              /* @__PURE__ */ d("span", { className: "nexus-chat__session-stack", children: [
                ia(k, g) ? /* @__PURE__ */ i(
                  Mt,
                  {
                    src: ia(k, g) || "",
                    alt: ((V = k.ownerAttribution) == null ? void 0 : V.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ d("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ i("span", { className: "nexus-chat__session-face", children: k.avatarUrl ? /* @__PURE__ */ i(
                    Mt,
                    {
                      src: k.avatarUrl,
                      alt: "",
                      fallback: en(k.avatarName || k.title)
                    }
                  ) : /* @__PURE__ */ i("span", { className: "nexus-chat__session-initials", children: en(k.avatarName || k.title) }) }),
                  /* @__PURE__ */ i(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${D}`,
                      title: Gh(D),
                      "aria-hidden": "true"
                    }
                  ),
                  k.kind === "agent" ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--ai", children: "AI" }) : k.kind === "group" || k.kind === "room" ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--group", children: "G" }) : null
                ] })
              ] }),
              /* @__PURE__ */ d("span", { className: "nexus-chat__session-body", children: [
                /* @__PURE__ */ d("span", { className: "nexus-chat__session-top", children: [
                  /* @__PURE__ */ i("span", { className: "nexus-chat__session-title", children: k.title }),
                  N.has(k.conversationId) ? /* @__PURE__ */ i(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--approval",
                      title: "Tool run awaiting approval",
                      children: "Approval"
                    }
                  ) : null,
                  k.streaming ? /* @__PURE__ */ i(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--streaming",
                      title: "Generating",
                      children: "…"
                    }
                  ) : null,
                  k.backgroundSubAgentCompleted && !$.length ? /* @__PURE__ */ i(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--done",
                      title: "Background subagent finished",
                      children: "Done"
                    }
                  ) : null,
                  k.unreadCount > 0 ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-unread", children: k.unreadCount }) : null,
                  /* @__PURE__ */ i(np, { conversationId: k.conversationId, title: `Voice: ${k.title}` })
                ] }),
                $.length || k.activeSubAgentCount || k.summary || R ? /* @__PURE__ */ d("span", { className: "nexus-chat__session-subtitle", children: [
                  $.length ? /* @__PURE__ */ d(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${O ? " is-live" : ""}${T ? " is-open" : ""}`,
                      "aria-expanded": T,
                      title: O ? `${O} running · click to ${T ? "collapse" : "expand"}` : `Subagents · click to ${T ? "collapse" : "expand"}`,
                      onClick: (K) => {
                        K.stopPropagation(), y((oe) => oe[k.conversationId] ? {} : { [k.conversationId]: !0 });
                      },
                      children: [
                        O ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-label", children: O && O === $.length ? O === 1 ? "1 subagent" : `${O} subagents` : O ? `${O}/${$.length} subagents` : $.length === 1 ? "1 subagent" : `${$.length} subagents` }),
                        /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: T ? "▾" : "▸" })
                      ]
                    }
                  ) : k.activeSubAgentCount ? /* @__PURE__ */ d("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ i("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-label", children: k.activeSubAgentCount === 1 ? "1 subagent" : `${k.activeSubAgentCount} subagents` })
                  ] }) : k.summary ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-subtitle-text", children: k.summary }) : null,
                  R && !$.length && !k.activeSubAgentCount ? /* @__PURE__ */ i("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${R.tone}`, children: R.text }) : null
                ] }) : null,
                T && $.length ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest", role: "list", onClick: (K) => K.stopPropagation(), children: $.map((K) => /* @__PURE__ */ d(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${K.id === e.activeRowId ? " is-active" : ""}${K.streaming ? " is-live" : ""}`,
                    title: K.title,
                    onClick: (oe) => {
                      oe.stopPropagation(), e.onOpen(K);
                    },
                    children: [
                      /* @__PURE__ */ i(
                        "span",
                        {
                          className: `nexus-chat__session-nest-dot${K.streaming ? " is-live" : " is-done"}`,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-name", children: K.title }),
                      K.streaming ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-meta", children: "live" }) : K.unreadCount ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-meta is-unread", children: K.unreadCount }) : null
                    ]
                  },
                  K.id
                )) }) : null
              ] }),
              /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__session-kebab",
                  title: "Actions",
                  "aria-label": `Actions for ${k.title}`,
                  onClick: (K) => j(k, K),
                  children: /* @__PURE__ */ i(zd, { size: 14 })
                }
              )
            ]
          },
          k.id
        );
      })
    ] }),
    _ ? /* @__PURE__ */ i(
      "div",
      {
        className: "nexus-chat__session-menu-root",
        role: "presentation",
        onClick: () => b(null),
        onContextMenu: (k) => {
          k.preventDefault(), b(null);
        },
        children: /* @__PURE__ */ i(
          "ul",
          {
            className: "nexus-chat__session-context",
            role: "menu",
            style: { top: _.y, left: _.x },
            children: ap(_.row).map((k) => /* @__PURE__ */ i(
              "li",
              {
                role: "menuitem",
                onClick: (P) => {
                  var R;
                  P.stopPropagation(), b(null), (R = e.onRowAction) == null || R.call(e, k, _.row);
                },
                children: rp[k]
              },
              k
            ))
          }
        )
      }
    ) : null
  ] });
}
function Bi(e) {
  return !e || e.type !== "agent" ? !1 : !!(e.scope === "org" || e.orgId);
}
function lp(e, t) {
  const n = Array.isArray(e) ? e.filter(Boolean) : [];
  return t === "agent" ? n.filter((r) => r.type === "agent" || r.type === "asset_agent") : n.filter((r) => r.type === "user");
}
function cp(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => String(r.name || "").toLowerCase().includes(n)) : e;
}
function Di(e) {
  return e.filter((t) => t.contacts.length);
}
function up(e, t, n = "general") {
  if (t !== "agent")
    return [{ id: "people", label: null, contacts: e }];
  const r = e.filter((u) => u.type === "agent"), a = e.filter((u) => u.type === "asset_agent"), s = r.filter((u) => !Bi(u)), o = r.filter((u) => Bi(u)), l = a.filter((u) => u.relation !== "operator"), c = a.filter((u) => u.relation === "operator");
  return Di(n === "assets" ? [
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ] : [
    { id: "own_agents", label: "Own agents", contacts: s },
    { id: "org_agents", label: "Org agents", contacts: o },
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ]);
}
function dp(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const r of e) {
    const a = String((r == null ? void 0 : r.id) || "").trim();
    !a || t.has(a) || (t.add(a), n.push(r));
  }
  return n;
}
function Oi(e) {
  return e === "agent" ? "Message agent" : "Direct message";
}
function Fi(e, t) {
  return e !== "agent" ? "Search people…" : t === "assets" ? "Search assets…" : "Search agents and assets…";
}
function hp(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : "No agents found";
}
function ji(e) {
  const [t, n] = I(""), [r, a] = I(""), [s, o] = I("general"), [l, c] = I(!1);
  q(() => {
    e.open && (n(""), a(""), o("general"), c(!1));
  }, [e.open]), q(() => {
    if (!e.open) return;
    const y = (_) => {
      _.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", y), () => document.removeEventListener("keydown", y);
  }, [e.open, e.onClose]);
  const u = _e(() => {
    const y = cp(dp(lp(e.contacts, e.mode)), t);
    return up(y, e.mode, s);
  }, [e.contacts, e.mode, s, t]), h = _e(
    () => u.reduce((y, _) => y + _.contacts.length, 0),
    [u]
  ), m = _e(
    () => new Set((e.resumableContactIds || []).map((y) => String(y || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  return e.open ? /* @__PURE__ */ d("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": Oi(e.mode), children: [
    /* @__PURE__ */ i("div", { className: "nexus-chat__picker-backdrop", onClick: e.onClose }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ d("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ i("strong", { children: Oi(e.mode) }),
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
              onChange: (y) => a(y.target.value)
            }
          )
        ] }) : null,
        e.mode === "agent" ? /* @__PURE__ */ d("div", { className: "nexus-chat__picker-tabs", role: "tablist", children: [
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": s === "general",
              className: `nexus-chat__picker-tab${s === "general" ? " is-active" : ""}`,
              onClick: () => o("general"),
              children: "General"
            }
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": s === "assets",
              className: `nexus-chat__picker-tab${s === "assets" ? " is-active" : ""}`,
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
            placeholder: Fi(e.mode, s),
            "aria-label": Fi(e.mode, s),
            onChange: (y) => n(y.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ i("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ d("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          u.map((y) => /* @__PURE__ */ d("li", { className: "nexus-chat__picker-group", children: [
            y.label ? /* @__PURE__ */ i("div", { className: "nexus-chat__picker-group-label", children: y.label }) : null,
            /* @__PURE__ */ i("ul", { className: "nexus-chat__picker-group-list", children: y.contacts.map((_) => /* @__PURE__ */ i("li", { children: /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                role: "option",
                "aria-selected": "false",
                className: "nexus-chat__picker-row",
                disabled: e.saving,
                onClick: () => e.onSelect({
                  contact: _,
                  name: r.trim(),
                  // Agent mode is always a fresh thread; DM mode honors
                  // the "Start a new conversation" checkbox.
                  forceNew: e.mode === "agent" ? !0 : l
                }),
                children: [
                  /* @__PURE__ */ i("span", { className: "nexus-chat__picker-avatar", children: _.avatarUrl ? /* @__PURE__ */ i(
                    Mt,
                    {
                      src: _.avatarUrl,
                      alt: "",
                      fallback: en(_.name)
                    }
                  ) : en(_.name) }),
                  /* @__PURE__ */ i("span", { className: "nexus-chat__picker-name", children: _.name }),
                  e.mode === "dm" && m.has(String(_.id || "").trim()) ? /* @__PURE__ */ i("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
                  _.type === "asset_agent" ? /* @__PURE__ */ i("span", { className: "nexus-chat__picker-tag", children: "Asset" }) : null
                ]
              }
            ) }, _.id)) })
          ] }, y.id)),
          h ? null : /* @__PURE__ */ i("li", { className: "nexus-chat__picker-empty", children: hp(e.mode, s) })
        ] })
      ] })
    ] })
  ] }) : null;
}
function Ea(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function fp(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: Ea(t, n) };
  }).filter((t) => t.id);
}
function mp(e) {
  return (e || []).filter((t) => t && t.type === "asset_agent").map((t) => {
    const n = String(t.assetId || ""), r = String(t.assetAgentKey || "");
    return {
      key: `asset_agent:${n}:${r}`,
      type: "asset_agent",
      id: n,
      assetAgentKey: r,
      label: Ea(t, r || n)
    };
  }).filter((t) => t.id && t.assetAgentKey);
}
function pp(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: Ea(t, t.id) })).filter((t) => t.id);
}
const hr = 30 * 24 * 3600, gp = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(hr), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function yp(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : hr;
}
function bp(e) {
  const [t, n] = I(""), [r, a] = I([]), [s, o] = I([]), [l, c] = I([]), [u, h] = I(String(hr));
  q(() => {
    e.open && (n(""), a([]), o([]), c([]), h(String(hr)));
  }, [e.open]), q(() => {
    if (!e.open) return;
    const g = (N) => {
      N.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", g), () => document.removeEventListener("keydown", g);
  }, [e.open, e.onCancel]);
  const m = _e(() => fp(e.contacts), [e.contacts]), y = _e(() => mp(e.contacts), [e.contacts]), _ = _e(() => pp(e.contacts), [e.contacts]), b = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const p = (g, N, x) => {
    N(g.includes(x) ? g.filter((v) => v !== x) : [...g, x]);
  }, w = () => {
    if (!b) return;
    const g = [
      ...r.map((x) => m.find((v) => v.key === x)).filter((x) => !!x).map((x) => ({ type: "agent", id: x.id, displayName: x.label })),
      ...s.map((x) => y.find((v) => v.key === x)).filter((x) => !!x).map((x) => ({
        type: "asset_agent",
        id: x.id,
        assetAgentKey: x.assetAgentKey,
        displayName: x.label
      }))
    ], N = l.map((x) => _.find((v) => v.key === x)).filter((x) => !!x).map((x) => ({ type: "user", id: x.id, displayName: x.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: g,
      participants: N,
      messageTtlSeconds: yp(u),
      createInviteForHumans: N.length > 0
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
      ] }) : /* @__PURE__ */ d(cn, { children: [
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
                g.key === "Enter" && (g.preventDefault(), w());
              }
            }
          )
        ] }),
        m.length ? /* @__PURE__ */ d("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ i("legend", { children: "Agents" }),
          /* @__PURE__ */ i("div", { className: "nexus-chat__picker-checklist", children: m.map((g) => /* @__PURE__ */ d("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ i(
              "input",
              {
                type: "checkbox",
                checked: r.includes(g.key),
                onChange: () => p(r, a, g.key)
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
                checked: s.includes(g.key),
                onChange: () => p(s, o, g.key)
              }
            ),
            /* @__PURE__ */ i("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        _.length ? /* @__PURE__ */ d("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ i("legend", { children: "People" }),
          /* @__PURE__ */ i("div", { className: "nexus-chat__picker-checklist", children: _.map((g) => /* @__PURE__ */ d("label", { className: "nexus-chat__picker-check", children: [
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
          /* @__PURE__ */ i("select", { value: u, onChange: (g) => h(g.target.value), children: gp.map((g) => /* @__PURE__ */ i("option", { value: g.value, children: g.label }, g.value)) })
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
              onClick: w,
              children: e.saving ? "Creating…" : "Create"
            }
          )
        ] })
      ] }) })
    ] })
  ] });
}
async function vp(e, t, n) {
  if (t.type === "asset_agent") {
    const { roomId: a } = await e.createRoom({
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
    return e.rehydrateTurns([], { roomId: a, detachStream: !0 }), await e.streamInit({ roomId: a }), { conversationId: null, roomId: a };
  }
  const { conversationId: r } = await kn(e, t.id, t, { forceNew: !0 });
  return { conversationId: r, roomId: null };
}
const xl = 25;
async function _p(e, t) {
  const n = String(t.id || "").trim();
  if (!n) return null;
  let r;
  try {
    r = await e.listRooms();
  } catch {
    return null;
  }
  const a = String(t.name || "").trim().toLowerCase(), s = r.filter((o) => String(o.type || "") === "dm").filter((o) => a ? (Array.isArray(o.participantNames) ? o.participantNames : []).some((c) => String(c || "").trim().toLowerCase() === a) : !0).slice(0, xl);
  for (const o of s)
    try {
      const l = await e.getRoom(o.id);
      if (((l == null ? void 0 : l.participants) || []).some(
        (u) => String((u == null ? void 0 : u.id) || "").trim() === n
      )) return o.id;
    } catch {
    }
  return null;
}
async function xp(e) {
  let t;
  try {
    t = await e.listRooms();
  } catch {
    return [];
  }
  const n = t.filter((a) => String(a.type || "") === "dm").slice(0, xl), r = /* @__PURE__ */ new Set();
  for (const a of n)
    try {
      const s = await e.getRoom(a.id);
      for (const o of (s == null ? void 0 : s.participants) || []) {
        if ((o == null ? void 0 : o.type) !== "user") continue;
        const l = String(o.id || "").trim();
        l && r.add(l);
      }
    } catch {
    }
  return Array.from(r);
}
async function Ip(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const s = await _p(e, t);
    if (s)
      return r && await e.updateRoom({ roomId: s, name: r }).catch(() => {
      }), e.rehydrateTurns([], { roomId: s, detachStream: !0 }), await e.streamInit({ roomId: s }), { roomId: s, resumed: !0 };
  }
  const { roomId: a } = await e.createRoom({
    title: r,
    type: "dm",
    participants: [{ type: "user", id: t.id, displayName: t.name }]
  });
  return r && await e.updateRoom({ roomId: a, name: r }).catch(() => {
  }), e.rehydrateTurns([], { roomId: a, detachStream: !0 }), await e.streamInit({ roomId: a }), { roomId: a, resumed: !1 };
}
async function Cp(e, t) {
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
const kp = 0.125, wp = -2, Np = 3, Il = "anx-chat-text-scale-delta";
function nn(e) {
  return Number.isFinite(e) ? Math.max(wp, Math.min(Np, Math.round(e))) : 0;
}
function Sp(e) {
  return 1 + nn(e) * kp;
}
function Ap(e, t = "14px") {
  const n = nn(e);
  return n === 0 ? null : `calc(${t} * ${Sp(n)})`;
}
function Tp(e = 0) {
  try {
    const t = localStorage.getItem(Il);
    return t == null ? nn(e) : nn(Number(t));
  } catch {
    return nn(e);
  }
}
function Ep(e) {
  try {
    localStorage.setItem(Il, String(nn(e)));
  } catch {
  }
}
function Mp(e, t) {
  if (!e) return;
  const n = Ap(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function Rp(e) {
  var l, c;
  const t = !!((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) != null && c.trim()), n = au({
    conversationList: e.conversationList,
    lockedAgent: e.lockedAgent
  }), r = n === "sidebar", a = e.contacts === !0 && r, s = e.groups === !0 && r && !t;
  return {
    showContactsSidebar: a,
    showContactsTab: a,
    showRoomsTab: s,
    showNewDm: a && !t,
    showContactSheet: a && !t,
    showSidebar: a || s,
    conversationList: n,
    showConversationList: n === "drawer" || a || s,
    showConversationDrawer: n === "drawer",
    highlightAgentId: su(e.highlightAgentId)
  };
}
function qi({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const a = iu({ runs: e, ledger: t });
  return a.items.length ? /* @__PURE__ */ d(
    "div",
    {
      className: n,
      "data-nexus-surface": "working-on",
      role: "region",
      "aria-label": "Working on",
      style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", fontSize: 12 },
      children: [
        /* @__PURE__ */ i("span", { style: { color: "var(--nx-chat-muted)" }, children: a.headline }),
        a.items.map((s) => /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: `nexus-chat__chip${s.needsUser ? " nexus-chat__chip--warn" : ""}`,
            title: s.status,
            onClick: r ? () => r({ id: s.id, kind: s.kind }) : void 0,
            style: { padding: "1px 8px", cursor: r ? "pointer" : "default" },
            children: [
              s.kind === "run" ? "⏳ " : "• ",
              s.label
            ]
          },
          `${s.kind}:${s.id}`
        ))
      ]
    }
  ) : /* @__PURE__ */ i("div", { className: n, "data-nexus-surface": "working-on", hidden: !0 });
}
function Wi({
  className: e,
  compact: t,
  ...n
}) {
  const r = ao(n);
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
        r.sections.map((a) => /* @__PURE__ */ d("div", { style: { marginBottom: 6 }, children: [
          /* @__PURE__ */ d("div", { style: { fontSize: 12, opacity: 0.7 }, children: [
            a.label,
            a.masked ? " (masked)" : ""
          ] }),
          /* @__PURE__ */ i("div", { style: { display: "flex", flexWrap: "wrap", gap: 4 }, children: a.items.map((s, o) => /* @__PURE__ */ i(
            "span",
            {
              className: "nexus-chat__chip",
              style: { padding: "1px 6px" },
              children: s
            },
            `${a.key}:${o}`
          )) })
        ] }, a.key)),
        /* @__PURE__ */ d("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 6 }, children: [
          "Approvals: ",
          r.approvalMode === "auto" ? "automatic" : "ask me per command"
        ] })
      ]
    }
  );
}
function Pp(e) {
  var r, a, s;
  const t = (a = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && a.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? cu(t, e.contactName) : ((s = e.contactName) == null ? void 0 : s.trim()) || "Nexus Chat",
    avatarUrl: lu((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: ou({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function Lp(e) {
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
const zi = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], Up = {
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
function $p(e) {
  const t = Up[e];
  return t || e.replace(/_/g, " ").replace(/\b\w/g, (n) => n.toUpperCase());
}
function Hi(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? null : e;
}
function Ki(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function Cl(e) {
  const t = Hi(e.snapshot), r = (Array.isArray(t == null ? void 0 : t.categories) ? t.categories : []).map((h) => Hi(h)).filter((h) => !!h).map((h) => ({
    category: String(h.category || "other"),
    tokens: Ki(h.tokens) ?? 0,
    pct: Ki(h.pct) ?? 0
  })).filter((h) => h.tokens > 0 || h.pct > 0);
  let a = 25;
  const s = r.map((h, m) => {
    const y = Math.max(0, Math.min(100, Math.round(h.pct))), _ = {
      category: h.category,
      label: $p(h.category),
      pct: y,
      color: zi[m % zi.length] || "#aaaaaa",
      offset: a
    };
    return a -= y, _;
  }), o = uu({
    snapshot: t ?? null,
    tokensUsed: e.tokensUsed ?? null,
    maxContextTokens: e.maxContextTokens ?? null
  }), l = o.pct, c = o.label, u = (t == null ? void 0 : t.measured) !== !1 && Array.isArray(t == null ? void 0 : t.categories);
  return { pct: l, tokenLabel: c, slices: s, measured: u };
}
function da({ model: e }) {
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
function Bp({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, a] = I(!1), [s, o] = I(!1), [l, c] = I(null), u = e == null ? void 0 : e.usage, h = n ?? (e == null ? void 0 : e.conversationId) ?? null, m = !!(h && !(e != null && e.roomId) && (t != null && t.compactConversation)), y = Cl({
    snapshot: u == null ? void 0 : u.contextSnapshot,
    tokensUsed: u == null ? void 0 : u.tokensUsed,
    maxContextTokens: u == null ? void 0 : u.maxContextTokens
  }), _ = pa(u), b = () => {
    !h || !t || (o(!0), c(null), t.compactConversation({ conversationId: h }).catch((p) => c(p instanceof Error ? p.message : "Compact failed")).finally(() => o(!1)));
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
        onClick: () => a(!0),
        children: /* @__PURE__ */ i(tn, { usage: u, compact: !0 })
      }
    ),
    r ? /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-backdrop", onClick: () => a(!1), role: "presentation", children: /* @__PURE__ */ d(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (p) => p.stopPropagation(),
        children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ i("strong", { children: "Context" }),
            /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => a(!1), children: "×" })
          ] }),
          /* @__PURE__ */ i(da, { model: y }),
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
          _.hasAny ? /* @__PURE__ */ i("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ i(tn, { usage: u }) }) : null,
          m ? /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: s,
              onClick: b,
              children: s ? "Compacting…" : "Compact"
            }
          ) }) : null,
          l ? /* @__PURE__ */ i("p", { className: "nexus-chat__error", children: l }) : null
        ]
      }
    ) }) : null
  ] });
}
function kl({
  levels: e,
  value: t,
  onChange: n
}) {
  if (e && !e.length) return null;
  const r = _o(e), a = xo(t, e), s = Math.max(0, r.indexOf(a));
  return /* @__PURE__ */ d("div", { className: "nexus-chat__reasoning", children: [
    /* @__PURE__ */ d("div", { className: "nexus-chat__reasoning-head", children: [
      /* @__PURE__ */ i("span", { children: "Reasoning" }),
      /* @__PURE__ */ i("span", { "data-nexus-reasoning": "", children: nr(a) })
    ] }),
    /* @__PURE__ */ i(
      "input",
      {
        type: "range",
        min: 0,
        max: Math.max(0, r.length - 1),
        step: 1,
        value: s,
        "aria-label": "Reasoning effort",
        "aria-valuemin": 0,
        "aria-valuemax": Math.max(0, r.length - 1),
        "aria-valuenow": s,
        "aria-valuetext": nr(a),
        "data-nexus-reasoning": "",
        onChange: (o) => {
          const l = r[Number(o.target.value)];
          l && n(l);
        }
      }
    ),
    /* @__PURE__ */ i("div", { className: "nexus-chat__reasoning-stops", children: r.map((o) => /* @__PURE__ */ i("span", { className: o === a ? "is-active" : void 0, children: nr(o) }, o)) })
  ] });
}
const Vi = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function Zr(e) {
  const t = e.trim();
  if (!t || Vi.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || Vi.test(r) ? null : r;
}
function Dp(e) {
  const t = Zr(e.label || "");
  if (t) return t;
  const n = Zr(e.externalModelId || "");
  return n || Zr(e.id || "");
}
function Op(e) {
  const t = _r(xr(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function Fp(e) {
  if (!e) return null;
  const t = {
    name: Dp(e),
    author: Op(e),
    price: Aa(e),
    intel: Ta(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function jp(e, t, n) {
  const r = String(t || "").trim();
  if (r) {
    const s = e.find((o) => o.id === r || o.modelRef === r);
    if (s) return s;
  }
  const a = String(n || "").trim().toLowerCase();
  return a && e.find((s) => {
    const o = [s.id, s.modelRef, s.externalModelId, s.label].map((l) => String(l || "").trim().toLowerCase()).filter(Boolean);
    return o.includes(a) ? !0 : o.some((l) => l.endsWith(`/${a}`) || a.endsWith(`/${l}`));
  }) || null;
}
function qp(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function Wp(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function zp({
  panel: e,
  models: t,
  modelsLoading: n,
  selectedModelId: r,
  onSelectModel: a,
  reasoningLevels: s,
  reasoningEffort: o,
  onReasoningEffort: l,
  unavailable: c,
  nexusLogin: u,
  variant: h = "bar",
  effectiveModel: m = null,
  modelsError: y = null,
  chat: _ = null,
  conversationId: b = null
}) {
  const [p, w] = I(!1), [g, N] = I(!1), [x, v] = I(null), S = e == null ? void 0 : e.usage, A = b ?? (e == null ? void 0 : e.conversationId) ?? null, W = !!(A && !(e != null && e.roomId) && (_ != null && _.compactConversation)), z = () => {
    !A || !_ || (N(!0), v(null), _.compactConversation({ conversationId: A }).catch(($) => v($ instanceof Error ? $.message : "Compact failed")).finally(() => N(!1)));
  }, j = Cl({
    snapshot: S == null ? void 0 : S.contextSnapshot,
    tokensUsed: S == null ? void 0 : S.tokensUsed,
    maxContextTokens: S == null ? void 0 : S.maxContextTokens
  }), k = t.length ? Fp(m ?? null) : null, P = Wp(j), R = pa(S), D = qp({
    modelsError: y,
    modelCount: t.length,
    loading: n
  });
  return h === "advanced" ? /* @__PURE__ */ d("details", { className: "nexus-chat__advanced", open: void 0, children: [
    /* @__PURE__ */ i("summary", { children: "Advanced" }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__advanced-body", children: [
      c ? u : null,
      /* @__PURE__ */ i("div", { "data-nexus-model": "", children: /* @__PURE__ */ i(
        ur,
        {
          models: t,
          value: r,
          loading: n,
          onChange: a
        }
      ) }),
      /* @__PURE__ */ i(
        kl,
        {
          levels: s,
          value: o,
          onChange: l
        }
      ),
      D ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", role: y ? "alert" : void 0, children: D }) : null,
      k ? /* @__PURE__ */ d("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        k.name ? /* @__PURE__ */ i("strong", { children: k.name }) : null,
        k.author ? /* @__PURE__ */ i("span", { children: k.author }) : null,
        k.price ? /* @__PURE__ */ i("span", { title: "Catalog price", children: k.price }) : null,
        k.intel ? /* @__PURE__ */ i("span", { title: "Intelligence score", children: k.intel }) : null
      ] }) : null,
      P ? /* @__PURE__ */ d("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ i(da, { model: j }),
        j.slices.length ? /* @__PURE__ */ i("ul", { className: "nexus-chat__donut-legend", children: j.slices.map(($) => /* @__PURE__ */ d("li", { children: [
          /* @__PURE__ */ d("span", { children: [
            /* @__PURE__ */ i("span", { className: "nexus-chat__donut-dot", style: { background: $.color } }),
            $.label
          ] }),
          /* @__PURE__ */ d("span", { children: [
            $.pct,
            "%"
          ] })
        ] }, $.category)) }) : j.tokenLabel && j.tokenLabel !== "—" ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: j.tokenLabel }) : null
      ] }) : null,
      R.hasAny ? /* @__PURE__ */ i("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ i(tn, { usage: S }) }) : null
    ] })
  ] }) : c ? u ? /* @__PURE__ */ i("div", { className: "nexus-chat__usage", "data-nexus-surface": "nexus-login", children: u }) : null : /* @__PURE__ */ d("div", { className: "nexus-chat__usage", children: [
    /* @__PURE__ */ i("div", { "data-nexus-model": "", children: /* @__PURE__ */ i(ur, { models: t, value: r, loading: n, onChange: a }) }),
    /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__usage-bars-btn",
        "data-nexus-context": "",
        title: "Context usage and prompt-cache hit rate",
        onClick: () => w(!0),
        children: /* @__PURE__ */ i(tn, { usage: S, compact: !0 })
      }
    ),
    p ? /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-backdrop", onClick: () => w(!1), role: "presentation", children: /* @__PURE__ */ d(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: ($) => $.stopPropagation(),
        children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ i("strong", { children: "Context" }),
            /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => w(!1), children: "×" })
          ] }),
          /* @__PURE__ */ i(da, { model: j }),
          j.slices.length ? /* @__PURE__ */ i("ul", { className: "nexus-chat__donut-legend", children: j.slices.map(($) => /* @__PURE__ */ d("li", { children: [
            /* @__PURE__ */ d("span", { children: [
              /* @__PURE__ */ i("span", { className: "nexus-chat__donut-dot", style: { background: $.color } }),
              $.label
            ] }),
            /* @__PURE__ */ d("span", { children: [
              $.pct,
              "%"
            ] })
          ] }, $.category)) }) : /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: j.tokenLabel }),
          /* @__PURE__ */ i(tn, { usage: S }),
          W ? /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ i(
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
function Hp(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function Kp(e) {
  var l, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((u) => u.token && !t.has(u.key)), r = ((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) == null ? void 0 : c.trim()) || "", a = e.status || "active", s = [], o = [];
  return await Promise.all(
    n.map(async (u) => {
      try {
        const h = Hp(
          await e.send(u, "anx.communicate.conversations.list", { limit: 50, status: a })
        ), m = Fh(h, ["conversations", "items", "rows"]);
        for (const y of m) {
          if (!y || typeof y != "object") continue;
          const _ = qo(y, {
            key: u.key,
            label: u.label,
            logo: Zh(u),
            orgId: u.orgId
          });
          _ && (r && !zo([_], r).length || o.push(_));
        }
      } catch (h) {
        s.push(`${u.label}: ${h instanceof Error ? h.message : "Could not load conversations"}`);
      }
    })
  ), { rows: Ko(o), errors: s };
}
function Vp(e) {
  return async (t, n, r) => {
    var a;
    return (a = e.updateAuth) == null || a.call(e, {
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
function Gp(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  return t.data && typeof t.data == "object" ? t.data : t.responseObject && typeof t.responseObject == "object" ? t.responseObject : t;
}
function Gi(e) {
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
function Yp(e) {
  return Array.isArray(e.messages) ? e.messages : Array.isArray(e.turns) ? e.turns : [];
}
async function Yi(e) {
  const { chat: t, client: n, conversationId: r } = e;
  if (typeof t.loadThreadHistory == "function")
    try {
      const s = await t.loadThreadHistory(r, { limit: e.limit });
      if (s.fetched > 0 || s.fromCache)
        return {
          turnCount: s.fetched,
          via: s.fromCache ? "cache" : "list",
          fromCache: s.fromCache
        };
    } catch {
    }
  let a = [];
  try {
    a = await t.listMessages(r, {
      limit: e.limit ?? 20
    }) || [];
  } catch {
    a = [];
  }
  if (a.length)
    return t.rehydrateTurns(Gi(a), { conversationId: r, detachStream: !0 }), { turnCount: a.length, via: "list" };
  if (n && e.expectsContent)
    try {
      const s = await n.send("anx.communicate.conversations.get", { conversationId: r });
      if (!(s && typeof s == "object" && "ok" in s && s.ok === !1)) {
        const l = Yp(Gp(s));
        if (l.length)
          return t.rehydrateTurns(Gi(l), { conversationId: r, detachStream: !0 }), { turnCount: l.length, via: "get" };
      }
    } catch {
    }
  return t.rehydrateTurns([], { conversationId: r, detachStream: !0 }), { turnCount: 0, via: "none" };
}
function Ji(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = t.details && typeof t.details == "object" ? t.details : {}, r = typeof t.grantId == "string" && t.grantId || typeof n.grantId == "string" && n.grantId || null, s = (t.resource && typeof t.resource == "object" ? t.resource : n.resource) || {}, o = Array.isArray(t.parents) ? t.parents : Array.isArray(n.parents) ? n.parents : [], l = [
    {
      kind: String(s.kind || "unknown"),
      id: String(s.id || ""),
      label: String(s.name || s.id || "This resource"),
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
const Jp = [];
function Xp({
  chat: e,
  createOptions: t,
  client: n,
  theme: r,
  slots: a,
  features: s,
  collapsed: o,
  className: l,
  layout: c = "app",
  onPostToHost: u,
  onInboxEvent: h,
  locale: m,
  isAdmin: y,
  currentUserId: _,
  identities: b = Jp,
  agentTarget: p = null,
  lockedAgent: w = null,
  highlightAgentId: g = null,
  conversationList: N,
  pageContext: x = null,
  tools: v,
  clientTools: S = null,
  pageTools: A = null,
  dataAccessTransport: W = "command",
  openQuestion: z = null,
  activePlan: j = null,
  onQuestionAnswered: k,
  voiceInterruptPolicy: P = "skip_current",
  voiceIdleTimeoutMs: R,
  speakFallback: D = null,
  chunkingConfig: $ = null,
  onError: T,
  displayName: O,
  avatarUrl: V,
  fallbackTransport: K = null,
  nexusUnavailable: oe = !1,
  nexusLogin: J = null,
  modelPickerFilter: le,
  permissionSummary: ie = null,
  workingOnLedger: fe,
  onChatReady: ve,
  grantUrl: xe,
  onOpenVoiceSettings: ne,
  voiceCostMinor: kt = null,
  voiceCostCurrency: Rt = null
}) {
  var ps, gs, ys, bs, vs, _s, xs, Is, Cs, ks, ws, Ns, Ss;
  const ot = G(null), vt = G(T), Te = G(() => {
  });
  vt.current = T;
  const Re = G(ve);
  Re.current = ve;
  const Ze = G(null), Ie = G(""), we = _e(
    () => Au(s),
    [
      s == null ? void 0 : s.contacts,
      s == null ? void 0 : s.groups,
      s == null ? void 0 : s.aiGroups,
      s == null ? void 0 : s.userDatabases,
      s == null ? void 0 : s.modelPicker,
      s == null ? void 0 : s.modelPricing,
      s == null ? void 0 : s.publicEdgeBadges,
      s == null ? void 0 : s.agentContextDetails,
      s == null ? void 0 : s.agentApprovals,
      s == null ? void 0 : s.encryptionModes,
      s == null ? void 0 : s.spendLimits,
      s == null ? void 0 : s.calls,
      s == null ? void 0 : s.adminPanels
    ]
  ), Yt = G(K);
  Yt.current = K;
  const pt = G(v);
  pt.current = v;
  const wt = G(S);
  wt.current = S;
  const et = G(A);
  et.current = A;
  const Pe = G(le);
  Pe.current = le;
  const Ne = _e(() => {
    const f = w ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!f) return null;
    const C = V !== void 0 ? V || void 0 : f.avatarUrl;
    return du({
      ...f,
      displayName: O || f.displayName,
      avatarUrl: C
    });
  }, [
    w == null ? void 0 : w.virtualEmployeeId,
    w == null ? void 0 : w.displayName,
    w == null ? void 0 : w.avatarUrl,
    (ps = t == null ? void 0 : t.lockedAgent) == null ? void 0 : ps.virtualEmployeeId,
    (gs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : gs.displayName,
    (ys = t == null ? void 0 : t.lockedAgent) == null ? void 0 : ys.avatarUrl,
    e,
    O,
    V
  ]), ce = _e(
    () => Rp({
      contacts: we.contacts,
      groups: we.groups,
      lockedAgent: Ne,
      conversationList: N,
      highlightAgentId: g
    }),
    [we.contacts, we.groups, Ne, N, g]
  ), je = G({}), Le = G({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), F = _e(() => {
    var E, Z;
    if (e) return e;
    const f = n || (t == null ? void 0 : t.client);
    if (!f)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const C = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (U) => {
        var X, ee, pe, Se;
        (ee = (X = t == null ? void 0 : t.hooks) == null ? void 0 : X.onScaRequired) == null || ee.call(X, U), (Se = (pe = je.current).onScaRequired) == null || Se.call(pe, U);
      },
      onDataAccessApproval: (U) => {
        var X, ee, pe, Se;
        (ee = (X = t == null ? void 0 : t.hooks) == null ? void 0 : X.onDataAccessApproval) == null || ee.call(X, U), (Se = (pe = je.current).onDataAccessApproval) == null || Se.call(pe, U);
      },
      onPermissionElevationRequired: (U) => {
        var X, ee, pe, Se;
        (ee = (X = t == null ? void 0 : t.hooks) == null ? void 0 : X.onPermissionElevationRequired) == null || ee.call(X, U), (Se = (pe = je.current).onPermissionElevationRequired) == null || Se.call(pe, U);
      },
      onClientToolRequest: async (U) => {
        var X, ee, pe, Se;
        await ((ee = (X = t == null ? void 0 : t.hooks) == null ? void 0 : X.onClientToolRequest) == null ? void 0 : ee.call(X, U)), await ((Se = (pe = je.current).onClientToolRequest) == null ? void 0 : Se.call(pe, U));
      },
      onPendingPause: (U) => {
        var X, ee, pe, Se;
        (ee = (X = t == null ? void 0 : t.hooks) == null ? void 0 : X.onPendingPause) == null || ee.call(X, U), (Se = (pe = je.current).onPendingPause) == null || Se.call(pe, U);
      },
      onModeChanged: (U) => {
        var X, ee, pe, Se;
        (ee = (X = t == null ? void 0 : t.hooks) == null ? void 0 : X.onModeChanged) == null || ee.call(X, U), (Se = (pe = je.current).onModeChanged) == null || Se.call(pe, U);
      },
      onError: (U) => {
        var Se, Zt, Yn;
        (Zt = (Se = t == null ? void 0 : t.hooks) == null ? void 0 : Se.onError) == null || Zt.call(Se, U);
        const X = Lp(U), ee = Le.current, pe = Iu({
          current: ee.sessionError,
          message: X.message,
          code: X.code,
          presence: ee.presence,
          nexusReplyDelivered: ee.nexusReplyDelivered
        });
        ee.sessionError = pe, Te.current(pe), (Yn = vt.current) == null || Yn.call(vt, X);
      }
    };
    return hu({
      ...t,
      client: f,
      hooks: C,
      features: { ...t == null ? void 0 : t.features, ...Tu(we) },
      lockedAgent: Ne ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: K,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (E = pt.current) != null && E.length ? pt.current : t == null ? void 0 : t.tools,
      clientTools: (Z = wt.current) != null && Z.length ? wt.current : t == null ? void 0 : t.clientTools,
      pageTools: et.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, we, Ne, K]);
  q(() => {
    F.setHostPageContext(x ?? null);
  }, [F, x]), q(() => {
    var f;
    (f = Re.current) == null || f.call(Re, F);
  }, [F]), q(() => {
    Yu(F, et.current ?? null);
  }, [F, A]), q(() => {
    Vu(F, pt.current);
  }, [F, v]), q(() => {
    Gu(F, wt.current);
  }, [F, S]);
  const te = n || (t == null ? void 0 : t.client), tt = G(F);
  tt.current = F;
  const qe = G(te);
  qe.current = te;
  const ye = G(null), [Ft, Nt] = I(fu());
  q(() => {
    if (!te || !p) return;
    let f = !1;
    return mu(te).resolve(p).then((E) => {
      f || Nt((Z) => pu(Z, E.data));
    }).catch((E) => {
      const Z = E && typeof E == "object" && "code" in E ? String(E.code) : "", U = E && typeof E == "object" && "httpStatus" in E ? Number(E.httpStatus) : void 0, X = E && typeof E == "object" && "switchOffer" in E ? E.switchOffer : null;
      f || Nt((ee) => gu(ee, { httpStatus: U, code: Z, switchOffer: X }));
    }), () => {
      f = !0;
    };
  }, [te, p]);
  const { state: ue, panel: B } = Mu(F), Ge = ue.pendingPause ?? null, [lt, ge] = I("none"), [Ye, St] = I(!1), [$e, ct] = I(!1), [Pt, _t] = I(!1), [gt, nt] = I(!1), [At, We] = I(null), [M, H] = I(null), [Y, he] = I([]), [me, Ae] = I(null), [Ue, ze] = I("chat"), [rt, ut] = I(!1), [He, dt] = I(m || "en"), [ht, Sn] = I(r), [Ir, jt] = I([]), [un, Je] = I(null), [dn, Jt] = I([]), [hn, qt] = I(!1), [Xt, L] = I([]), [Q, de] = I(null), [se, Xe] = I(null), [Ke, Be] = I(!1), [yt, Nl] = I(() => Tp(0)), [Lt, Cr] = I("background"), [Sl, Ma] = I(!1), [Ee, kr] = I([]), Ra = G([]);
  Ra.current = Ee;
  const [wr, An] = I(null), [Al, Nr] = I(null), [Tl, Tn] = I([]), [fn, Sr] = I(!1), [Qe, Ut] = I(null);
  q(() => {
    if (!Qe || Ee.some((C) => C.id === Qe)) return;
    const f = Ee.find((C) => C.modelRef === Qe);
    f && Ut(f.id);
  }, [Ee, Qe]);
  const [Pa, En] = I("xhigh"), [La, Ua] = I([]), [$a, Mn] = I(null), [El, Rn] = I(null), [Ml, Ba] = I(!1), [Rl, Pn] = I(null), [Pl, Ar] = I(!1), [Ll, Da] = I(!1), [Ln, Tr] = I(!1), [mn, Qt] = I(!1), [xt, Oa] = I(null), [Fa, Ul] = I(!0), [Un, $n] = I(null), [Bn, Dn] = I(null), [ja, pn] = I([]), [qa, $l] = I(
    null
  ), [gn, Wa] = I(null);
  Te.current = Wa;
  const za = ae((f) => {
    if (Ze.current = f, !f || !Ie.current) return;
    const C = Ie.current;
    Ie.current = "", f(C);
  }, []), Ha = ae((f) => {
    const C = Ze.current;
    if (C) {
      C(f);
      return;
    }
    Ie.current = uo(Ie.current, f);
  }, []), Wt = (B == null ? void 0 : B.contactId) || ue.selectedAgentId, zt = _e(() => {
    const f = Ho(dn, ue.contacts);
    return ce.conversationList !== "drawer" || !Ne ? f : zo(f, Ne.virtualEmployeeId);
  }, [dn, ue.contacts, ce.conversationList, Ne]), Ve = zt.find((f) => f.id === Q) || null, Ka = _e(() => {
    var U;
    const f = /* @__PURE__ */ new Set(), C = (U = B == null ? void 0 : B.turns) != null && U.length ? B.turns : ue.turns;
    for (const X of C)
      for (const ee of X.toolEvents || [])
        if (ee.status === "needs_approval") {
          const pe = String(X.conversationId || "");
          pe && f.add(pe);
        }
    const E = (B == null ? void 0 : B.conversationId) || ue.conversationId || "";
    return f.size || !E ? Array.from(f) : C.some(
      (X) => (X.toolEvents || []).some((ee) => ee.status === "needs_approval")
    ) ? [E] : [];
  }, [B == null ? void 0 : B.turns, B == null ? void 0 : B.conversationId, ue.turns, ue.conversationId]), On = _n(ue.contacts, Wt || (Ve == null ? void 0 : Ve.contactId) || "") || null, Ce = On || (Ve ? {
    id: Ve.contactId || Ve.conversationId,
    name: Ve.title,
    type: Ve.kind === "agent" ? "agent" : Ve.kind === "human" ? "user" : "group",
    avatarUrl: Ve.avatarUrl,
    agentId: Ve.kind === "agent" ? Ve.contactId : null
  } : null), Va = _n(ue.contacts, me || "") || null, re = (B == null ? void 0 : B.conversationId) || ue.conversationId, Ga = (((bs = B == null ? void 0 : B.usage) == null ? void 0 : bs.displayCostMinor) ?? ((vs = B == null ? void 0 : B.usage) == null ? void 0 : vs.costCents) ?? 0) + (kt ?? 0), Ya = Ga > 0 ? Qo(
    Ga,
    ((_s = B == null ? void 0 : B.usage) == null ? void 0 : _s.displayCurrency) ?? Rt ?? null
  ) : null, Fn = fr(re), jn = Fn.autoVoice, Ja = _e(() => {
    const f = re || "", C = f && zt.find((E) => E.conversationId === f) || (Ve && (!f || Ve.conversationId === f) ? Ve : null);
    return C != null && C.ownerAttribution ? ia(C, !1) : null;
  }, [Ve, re, zt]), ft = ue.history, Xa = ae(() => {
    F.loadOlderHistory({ conversationId: re || void 0 });
  }, [F, re]), yn = _e(() => {
    if (!se) return null;
    const f = !!se.contactId;
    return {
      id: se.contactId || se.conversationId || "",
      name: se.title,
      type: se.roomId ? "group" : f ? "agent" : "user",
      avatarUrl: se.avatarUrl,
      agentId: null
    };
  }, [se]), Er = _e(() => {
    if (!se) return !1;
    const f = (B == null ? void 0 : B.conversationId) || ue.conversationId || "", C = (B == null ? void 0 : B.roomId) || "";
    return !f && !C ? !1 : !!(se.conversationId && se.conversationId === f || se.roomId && se.roomId === C);
  }, [B == null ? void 0 : B.conversationId, B == null ? void 0 : B.roomId, se, ue.conversationId]), Ht = Er ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...yn, avatarUrl: (yn == null ? void 0 : yn.avatarUrl) || (Ce == null ? void 0 : Ce.avatarUrl) || null }
  ) : Ce || yn;
  q(() => {
    if (!se) return;
    const f = (B == null ? void 0 : B.conversationId) || ue.conversationId || "", C = (B == null ? void 0 : B.roomId) || "";
    !f && !C || Er || se.roomId && !f || se.conversationId && !C || Xe(null);
  }, [B == null ? void 0 : B.conversationId, B == null ? void 0 : B.roomId, Er, se, ue.conversationId]);
  const Qa = _e(() => {
    var f;
    return Q || (re ? ((f = zt.find((C) => C.conversationId === re)) == null ? void 0 : f.id) ?? null : null);
  }, [Q, re, zt]), De = Pp({
    lockedAgent: Ne,
    contactName: O || (Ht == null ? void 0 : Ht.name),
    contactSelected: !!Ht,
    serverAvatarUrl: Ht == null ? void 0 : Ht.avatarUrl,
    hostAvatarUrl: V,
    fallback: oe
  }), $t = _e(() => {
    const f = Ee.find((C) => C.id === Qe);
    return f ? yu(
      f.externalModelId || f.id,
      f.category,
      f.capabilities
    ) ?? [] : null;
  }, [Ee, Qe]), qn = _e(
    () => bu((B == null ? void 0 : B.turns) || ue.turns),
    [B == null ? void 0 : B.turns, ue.turns]
  ), Wn = _e(
    () => ie ? ao(ie) : null,
    [ie]
  ), zn = _e(
    () => $t && !$t.length ? null : xo(Pa, $t),
    [Pa, $t]
  ), Za = _e(
    () => Cm(Qe, Ee),
    [Qe, Ee]
  ), Mr = !!(B != null && B.streaming || ue.streaming), es = G(null);
  es.current = re ?? null;
  const ts = G(null);
  q(() => {
    let f = F.getState().streaming;
    return F.subscribe(() => {
      const C = F.getState();
      f && !C.streaming && (ts.current = {
        conversationId: C.conversationId ?? null,
        at: Date.now()
      }), f = C.streaming;
    });
  }, [F]);
  const Bl = ae(
    (f) => {
      var Ts, Es;
      const C = (f == null ? void 0 : f.data) || {}, E = typeof C.conversationId == "string" ? C.conversationId : "";
      if (!E) return;
      const Z = typeof C.unreadDelta == "number" ? C.unreadDelta : 0, U = typeof C.kind == "string" ? C.kind : "", X = !!Z || U === "message" || U === "new_message", ee = tt.current.getState(), pe = ee.turns[ee.turns.length - 1], Se = !!(pe && pe.role === "assistant" && (pe.text || "").trim()), Zt = ts.current, Yn = Se && (ee.streaming || !!(Zt && Zt.conversationId === E && Date.now() - Zt.at < 1e4));
      if (typeof C.generationInProgress == "boolean" || U === "generation") {
        const Vt = C.generationInProgress === !0;
        if (Jt(
          (Gt) => Gt.map(
            (vn) => vn.conversationId === E ? { ...vn, streaming: Vt, updatedAt: Date.now() } : vn
          )
        ), !X) {
          Vt || (Ts = ye.current) == null || Ts.call(ye), h == null || h(f);
          return;
        }
      }
      if (!X) return;
      const As = typeof C.preview == "string" ? C.preview : "";
      Jt(
        (Vt) => Vt.map(
          (Gt) => Gt.conversationId === E ? {
            ...Gt,
            unreadCount: Math.max(0, (Gt.unreadCount || 0) + (Z || 0)),
            ...As ? { summary: As } : {},
            updatedAt: Date.now()
          } : Gt
        )
      );
      const Kl = es.current === E, Vl = typeof document > "u" || document.visibilityState === "visible";
      if (Kl && Vl) {
        const Vt = typeof C.messageId == "string" ? C.messageId : null;
        !(Vt ? tt.current.getState().turns.some((vn) => vn.id === Vt) : !1) && !Yn && Yi({
          chat: tt.current,
          client: qe.current,
          conversationId: E,
          expectsContent: !0
        });
      } else
        (Es = ye.current) == null || Es.call(ye);
      h == null || h(f);
    },
    [F, te, h]
  ), ke = Ru({
    chat: F,
    client: te,
    conversationId: re,
    contactId: Wt,
    contactStatus: On == null ? void 0 : On.contactStatus,
    streaming: Mr,
    nexusUnavailable: oe,
    fallbackTransport: K,
    onInboxEvent: Bl
  });
  Le.current = {
    presence: ke.presence,
    nexusReplyDelivered: ke.nexusReplyDelivered,
    sessionError: gn
  }, q(() => {
    ke.presence !== "online" && !ke.nexusReplyDelivered || Wa((f) => f && vu(f) ? null : f);
  }, [ke.nexusReplyDelivered, ke.presence]);
  const Kt = ae(
    (f) => {
      $l(f), u == null || u({
        type: "scaRequired",
        authRequestId: f.authRequestId,
        command: f.command
      });
    },
    [u]
  );
  q(() => {
    je.current.onScaRequired = Kt, je.current.onDataAccessApproval = (f) => {
      const C = Ji(f);
      C && Dn(C);
    }, je.current.onPermissionElevationRequired = (f) => {
      pn(
        (C) => Ei(
          C,
          Ti([f], {
            conversationId: re,
            callId: (f == null ? void 0 : f.callId) ?? null
          })[0] ?? f
        )
      );
    }, je.current.onClientToolRequest = async (f) => {
      $n(f);
    };
  }, [Kt, re]), q(() => {
    pn([]);
  }, [re]), q(() => {
    if (!De.mountGrants || !(te != null && te.send) || !re) return;
    let f = !1;
    return (async () => {
      try {
        const [C, E] = await Promise.all([
          te.send("anx.ai-agents.elevations.list", {
            conversationId: re,
            status: ["pending"]
          }),
          te.send("anx.communicate.conversations.get", { conversationId: re }).catch(() => null)
        ]);
        if (f) return;
        const Z = vl(Zm(C)), U = E && typeof E == "object" ? E.responseObject ?? E.data ?? E : null, X = U && typeof U == "object" ? (() => {
          const ee = U, pe = typeof ee.pendingClientToolCallId == "string" ? ee.pendingClientToolCallId : "", Se = ee.pendingPause && typeof ee.pendingPause.callId == "string" ? ee.pendingPause.callId : "";
          return pe || Se;
        })() : "";
        pn(
          Ti(Z, {
            conversationId: re,
            callId: X || null
          })
        );
      } catch {
      }
    })(), () => {
      f = !0;
    };
  }, [De.mountGrants, te, re]), q(() => {
    if (!(t != null && t.hooks)) return;
    const f = t.hooks, C = { ...f };
    return f.onScaRequired = (E) => {
      var Z;
      (Z = C.onScaRequired) == null || Z.call(C, E), Kt(E);
    }, f.onDataAccessApproval = (E) => {
      var U;
      (U = C.onDataAccessApproval) == null || U.call(C, E);
      const Z = Ji(E);
      Z && Dn(Z);
    }, f.onPermissionElevationRequired = (E) => {
      var Z;
      (Z = C.onPermissionElevationRequired) == null || Z.call(C, E), pn((U) => Ei(U, E));
    }, f.onClientToolRequest = async (E) => {
      var Z;
      await ((Z = C.onClientToolRequest) == null ? void 0 : Z.call(C, E)), $n(E);
    }, () => {
      Object.assign(f, C);
    };
  }, [t, Kt]), q(() => {
    ot.current && Nu(ot.current, ht || {});
  }, [ht]), q(() => {
    Mp(ot.current, yt);
  }, [yt]);
  const ns = ae(() => {
    re && It.setAutoVoice(re, !jn);
  }, [re, jn]), rs = ae((f) => {
    Nl((C) => {
      const E = Math.max(-2, Math.min(3, f));
      return E === C ? C : (Ep(E), E);
    });
  }, []), at = ae(async () => {
    if (!ce.showConversationList) return;
    const f = ce.conversationList === "drawer" ? Ne : null;
    Je(null);
    const C = !!(b.length && te);
    try {
      await F.loadContacts();
    } catch (E) {
      if (Je(E instanceof Error ? E.message : "Could not load contacts"), !C) return;
    }
    if (C) {
      qt(!0);
      try {
        const E = await Kp({
          identities: b,
          hiddenKeys: Xt,
          lockedAgent: f,
          status: Ke ? "archived" : "active",
          send: Vp(te)
        });
        Jt(E.rows), E.errors.length && !E.rows.length ? Je(E.errors.join(" ")) : E.errors.length && Je(E.errors[0]);
      } catch (E) {
        Je(E instanceof Error ? E.message : "Could not load conversations");
      } finally {
        qt(!1);
      }
      return;
    }
    qt(!0);
    try {
      try {
        const E = await F.listConversations({
          status: Ke ? "archived" : "active",
          limit: 100
        });
        jt(f ? Ps(E, f) : E), Jt(
          af(
            f ? Ps(E, f) : E,
            F.getState().contacts
          )
        );
      } catch (E) {
        jt([]), Jt([]), Je(E instanceof Error ? E.message : "Could not load conversations");
      }
    } finally {
      qt(!1);
    }
  }, [F, ce.showConversationList, ce.conversationList, te, b, Xt, Ne == null ? void 0 : Ne.virtualEmployeeId, Ke]);
  ye.current = at, q(() => {
    ce.conversationList === "drawer" && !mn || at();
  }, [at, ce.conversationList, mn]), q(() => {
    !ce.showContactsTab && ce.showRoomsTab && ge("rooms"), !ce.showContactsTab && !ce.showRoomsTab && ge("none");
  }, [ce.showContactsTab, ce.showRoomsTab]);
  const as = ae(
    async (f) => {
      if (Ne && !ha(
        {
          virtualEmployeeId: f.virtualEmployeeId,
          agentId: f.agentId,
          contactId: f.contactId,
          id: f.contactId
        },
        Ne.virtualEmployeeId
      ))
        return;
      ce.showConversationDrawer && Qt(!1);
      const C = b.find((ee) => ee.key === f.identityKey), E = te;
      C && (E != null && E.updateAuth) && E.updateAuth({
        identity: {
          token: C.token,
          userId: C.userId,
          orgId: C.orgId,
          role: C.role,
          deviceId: C.deviceId
        }
      }), de(f.id), ce.showConversationDrawer && Qt(!1);
      const Z = tf(
        f,
        (ee) => _n(F.getState().contacts, ee)
      );
      Xe({
        title: f.title,
        avatarUrl: f.avatarUrl,
        contactId: Z ?? f.contactId ?? null,
        conversationId: f.conversationId || null,
        roomId: f.roomId
      });
      const U = f.lastModelId ?? null, X = U ? Ee.find((ee) => ee.id === U || ee.modelRef === U) : null;
      if (Ut((X == null ? void 0 : X.id) ?? U), f.roomId && !f.conversationId) {
        F.rehydrateTurns([], { roomId: f.roomId, detachStream: !0 });
        try {
          await F.streamInit({ roomId: f.roomId });
        } catch (ee) {
          Je(ee instanceof Error ? ee.message : "Could not open the room");
        }
        return;
      }
      if (!(!f.conversationId || !te))
        try {
          await Yi({
            chat: F,
            client: te,
            conversationId: f.conversationId,
            expectsContent: f.messageCount > 0 || !!f.summary
          }), await F.streamInit({ conversationId: f.conversationId, contactId: Z });
        } catch (ee) {
          Je(ee instanceof Error ? ee.message : "Could not open conversation");
        }
    },
    [F, ce.showConversationDrawer, te, b, Ne, Ee]
  ), Hn = ae(
    async (f, C) => {
      const E = await F.resetConversation(f, C || void 0);
      F.rehydrateTurns([], { conversationId: E.conversationId, detachStream: !0 }), await F.streamInit({ conversationId: E.conversationId, contactId: f.id }), F.observeSubAgents({ conversationId: E.conversationId });
    },
    [F]
  ), ss = ae(
    async (f, C) => {
      Je(null);
      const E = te, Z = b.find((U) => U.key === C.identityKey);
      Z && (E != null && E.updateAuth) && E.updateAuth({
        identity: {
          token: Z.token,
          userId: Z.userId,
          orgId: Z.orgId,
          role: Z.role,
          deviceId: Z.deviceId
        }
      });
      try {
        if (f === "rename") {
          const X = (window.prompt("Rename conversation", C.title) || "").trim();
          if (!X || X === C.title) return;
          C.kind === "group" || C.kind === "room" ? await F.updateRoom({ roomId: C.conversationId, name: X }) : te && await te.send("anx.communicate.conversations.update", {
            conversationId: C.conversationId,
            title: X
          });
        } else if (f === "archive")
          await F.archiveConversation(C.conversationId);
        else if (f === "delete")
          await F.deleteConversation(C.conversationId);
        else if (f === "reset") {
          const U = _n(F.getState().contacts, C.contactId || "");
          U && await Hn(U, C.conversationId);
        } else f === "leave_group" && await F.leaveRoom({ roomId: C.conversationId, action: "leave" });
        await at();
      } catch (U) {
        Je(U instanceof Error ? U.message : "The action failed");
      }
    },
    [F, te, b, at, Hn]
  ), is = ae(
    (f) => {
      if (We(null), H(null), f === "new-group") {
        if (!ce.showRoomsTab) return;
        _t(!0);
        return;
      }
      if (ce.showContactsTab) {
        if (f === "new-agent") {
          St(!0);
          return;
        }
        ct(!0), xp(F).then(he).catch(() => he([]));
      }
    },
    [F, ce.showContactsTab, ce.showRoomsTab]
  ), Dl = ae(
    async (f) => {
      nt(!0), We(null);
      try {
        await vp(F, f.contact, { title: f.name }), St(!1), de(null), await at();
      } catch (C) {
        We(C instanceof Error ? C.message : "Could not start the conversation");
      } finally {
        nt(!1);
      }
    },
    [F, at]
  ), Ol = ae(
    async (f) => {
      nt(!0), We(null);
      try {
        await Ip(F, f.contact, {
          title: f.name,
          forceNew: f.forceNew
        }), ct(!1), de(null), await at();
      } catch (C) {
        We(C instanceof Error ? C.message : "Could not start the direct message");
      } finally {
        nt(!1);
      }
    },
    [F, at]
  ), Fl = ae(
    async (f) => {
      nt(!0), We(null);
      try {
        const { roomId: C, inviteCode: E } = await Cp(F, f);
        de(null), await at(), E ? H({ token: E, expiresAt: "" }) : _t(!1);
      } catch (C) {
        We(C instanceof Error ? C.message : "Could not create the room");
      } finally {
        nt(!1);
      }
    },
    [F, at]
  );
  q(() => {
    const f = window.localStorage, C = Fs(f);
    C != null && Tr(C), Oa(Cd(f));
    let E = !1;
    return Ed().then((Z) => {
      E || Ul(Z);
    }), () => {
      E = !0;
    };
  }, []), q(() => {
    const f = !!(re || Wt || Q), C = window.matchMedia("(max-width: 720px)").matches;
    xd({
      stored: Fs(window.localStorage),
      narrow: C,
      threadOpen: f
    }) === !0 && Tr(!0);
  }, [Wt, Q, re]), q(() => {
    if (oe) {
      kr([]), An(null), Nr(null), Tn([]), Sr(!1);
      return;
    }
    let f = !1;
    Sr(!0), An(null);
    const C = (Ce == null ? void 0 : Ce.virtualEmployeeId) || void 0;
    return (te ? Im(te, { employeeId: C }) : F.listAvailableModels().then(
      (Z) => Z.models.map((U) => ({
        id: U.id,
        modelRef: U.modelRef,
        label: U.displayName,
        externalModelId: U.externalModelId || void 0,
        providerId: U.providerId,
        intelligenceIndex: U.intelligenceIndex,
        inputPerM: null,
        outputPerM: null,
        cachedPerM: null,
        cachedPerMSource: null,
        costCurrency: null,
        chatPriceCreditsPerMillion: U.chatPriceCreditsPerMillion,
        preferredHostingType: U.preferredHostingType || void 0,
        availableHostingTypes: U.availableHostingTypes || [],
        visionSupported: U.visionSupported,
        capabilities: U.capabilities,
        category: U.category,
        dataPolicyBadges: U.dataPolicyBadges
      }))
    )).then((Z) => {
      var pe;
      if (f) return;
      const U = Pe.current, X = U ? Z.filter(U) : Z;
      kr(X), An(null), Nr(((pe = Z.defaultModelId) == null ? void 0 : pe.trim()) || null);
    }).catch((Z) => {
      if (!f) {
        kr([]), Nr(null);
        const U = Z instanceof Error ? Z.message.trim() : "";
        An(U || "Models could not be loaded.");
      }
    }).finally(() => {
      f || Sr(!1);
    }), () => {
      f = !0;
    };
  }, [F, te, Ce == null ? void 0 : Ce.virtualEmployeeId, oe]), q(() => {
    if (!te || oe) {
      Tn([]);
      return;
    }
    let f = !1;
    return _u(te, "stt").then((C) => {
      f || Tn(
        C.map((E) => {
          var Z;
          return {
            id: E.id,
            label: E.displayName,
            externalModelId: E.externalModelId || void 0,
            capabilities: (Z = E.capabilities) != null && Z.length ? E.capabilities : ["stt"],
            category: "stt",
            modalityTransport: E.modalityTransport
          };
        })
      );
    }).catch((C) => {
      console.warn("anx.chat.stt models failed", C instanceof Error ? C.message : C), f || Tn([]);
    }), () => {
      f = !0;
    };
  }, [te, oe]), q(() => {
    oe || F.observeSubAgents({ conversationId: re || null });
  }, [F, re, oe]);
  const Rr = ae(async () => {
    var f, C, E, Z;
    if (!(te != null && te.send) || !re) {
      Rn(null);
      return;
    }
    Ba(!0), Pn(null);
    try {
      const U = await te.send("anx.workspace.list", {
        conversationId: re
      });
      if ((U == null ? void 0 : U.ok) === !1) {
        Pn(U.message || "Failed to list workspace"), Rn(null);
        return;
      }
      const X = ((f = U == null ? void 0 : U.data) == null ? void 0 : f.items) || ((C = U == null ? void 0 : U.data) == null ? void 0 : C.workspaces) || ((E = U == null ? void 0 : U.responseObject) == null ? void 0 : E.items) || ((Z = U == null ? void 0 : U.responseObject) == null ? void 0 : Z.workspaces) || [];
      Rn(Array.isArray(X) && X[0] ? X[0] : null);
    } catch (U) {
      Pn(U instanceof Error ? U.message : String(U)), Rn(null);
    } finally {
      Ba(!1);
    }
  }, [te, re]);
  q(() => {
    Rr();
  }, [Rr]), q(() => {
    if (!u) return;
    const f = ue.contacts.reduce((C, E) => C + (E.unreadCount || 0), 0);
    u({ type: "unread", count: f });
  }, [u, ue.contacts]), q(() => {
    if (!u) return;
    let f = null;
    return f = co({
      postToHost: u,
      onFromHost: (C) => {
        var E, Z;
        if (C.type === "theme" && Sn(C.theme), C.type === "locale" && dt(C.locale), C.type === "route" && (ze(C.route === "scene" ? "scene" : "chat"), C.route === "scene" && ut(!0)), C.type === "appRoute" && F.setAppRouteContext(C.context), C.type === "wakeUnlock" && ((E = F.setWakeUnlocked) == null || E.call(F, C.unlocked)), C.type === "openContact" && C.contactId) {
          if (Ne && C.contactId !== Ne.virtualEmployeeId) return;
          kn(F, C.contactId).then((U) => {
            const X = U.lastModelId ?? null, ee = X ? Ra.current.find((pe) => pe.id === X || pe.modelRef === X) : null;
            Ut((ee == null ? void 0 : ee.id) ?? X);
          });
        }
        if (C.type === "prefillComposer") {
          const U = (Z = C.contactId) == null ? void 0 : Z.trim(), X = Ne && U && U !== Ne.virtualEmployeeId ? { ...C, contactId: void 0 } : C;
          Ku({
            chat: F,
            message: X,
            ensureChatRoute: () => ze("chat"),
            applyDraft: Ha
          });
        }
      }
    }), () => f == null ? void 0 : f.dispose();
  }, [Ha, F, Ne, u]);
  const bn = ae((f) => {
    const C = `${f.id}:${f.name}`;
    Ua((E) => E.some((Z) => Z.tabId === C) ? E : [...E, { ...f, tabId: C }]), Mn(C);
  }, []), os = ae((f) => {
    Ua((C) => {
      const E = C.filter((Z) => Z.tabId !== f);
      return Mn((Z) => {
        var U;
        return Z !== f ? Z : ((U = E[E.length - 1]) == null ? void 0 : U.tabId) || null;
      }), E;
    });
  }, []), jl = ae(async () => {
    Ce && await Hn(Ce, re);
  }, [Ce, re, Hn]), ls = Ee.find((f) => f.id === Qe) || null, ql = jp(Ee, Qe, Al), Oe = vd({
    prefs: xt,
    phoneAvailable: Fa,
    models: [...Ee, ...Tl],
    directSupported: Os(ls),
    preferWorkload: (xt == null ? void 0 : xt.method) !== "phone"
  }), cs = xu(Oe.sttModel), Kn = fa(Ee), Vn = (f) => {
    Oa(f), kd(window.localStorage, f);
  }, Wl = () => {
    Tr((f) => {
      const C = !f;
      return _d(window.localStorage, C), C;
    });
  }, us = a == null ? void 0 : a.header, ds = a == null ? void 0 : a.headerActions, hs = a == null ? void 0 : a.empty, zl = we.adminPanels && Ue === "admin", Pr = (xs = B == null ? void 0 : B.turns) != null && xs.length ? B.turns : ue.turns, fs = ce.showConversationDrawer && mn && !o ? /* @__PURE__ */ i("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => Qt(!1), children: /* @__PURE__ */ d(
    "aside",
    {
      className: "nexus-chat__past-dialog",
      role: "dialog",
      "aria-label": "Past conversations",
      onClick: (f) => f.stopPropagation(),
      children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__past-dialog-head", children: [
          /* @__PURE__ */ i("strong", { children: "Past conversations" }),
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => Qt(!1), children: "Close" })
        ] }),
        /* @__PURE__ */ i(
          $i,
          {
            identities: b,
            hiddenKeys: Xt,
            rows: zt,
            loading: hn,
            error: un,
            activeRowId: Qa,
            activityConnectionStatus: ke.presence,
            pendingApprovalConversationIds: Ka,
            archivedActive: Ke,
            onToggleIdentity: (f) => L(
              (C) => C.includes(f) ? C.filter((E) => E !== f) : [...C, f]
            ),
            onOpen: (f) => void as(f),
            onRetry: () => void at(),
            onOpenArchived: () => Be((f) => !f),
            onNewConversation: is,
            onRowAction: (f, C) => void ss(f, C)
          }
        )
      ]
    }
  ) }) : null, ms = De.mountGrants && ja.length ? /* @__PURE__ */ i(
    bl,
    {
      prompts: ja,
      client: te,
      chat: F,
      conversationId: re,
      onChange: pn,
      onSca: Kt
    }
  ) : null;
  if (c === "column")
    return /* @__PURE__ */ d(
      "div",
      {
        ref: ot,
        className: `nexus-chat nexus-chat--column${l ? ` ${l}` : ""}`,
        lang: He,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__column-bar", children: [
            ce.showConversationDrawer ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__past",
                "aria-label": "Past conversations",
                "aria-expanded": mn,
                onClick: () => Qt((f) => !f),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ i("span", {}),
            /* @__PURE__ */ i(Bp, { panel: B, chat: F, conversationId: re })
          ] }),
          fs,
          /* @__PURE__ */ d("div", { className: "nexus-chat__column-thread", children: [
            qn.length || fe && fe.length ? /* @__PURE__ */ i(qi, { runs: qn, ledger: fe }) : null,
            Wn && !Ls(Wn) ? /* @__PURE__ */ d("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ i("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ i(Wi, { ...ie || {} })
            ] }) : null,
            gn ? /* @__PURE__ */ i("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ i("span", { children: gn }) }) : null,
            De.mountGrants ? /* @__PURE__ */ d("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ i(Ai, { info: qa }),
              Un ? /* @__PURE__ */ i(
                xi,
                {
                  request: Un,
                  chat: F,
                  onResolved: () => $n(null)
                }
              ) : null,
              Bn ? /* @__PURE__ */ i(
                ki,
                {
                  prompt: Bn,
                  client: te,
                  dataAccessTransport: W,
                  conversationId: re,
                  chat: F,
                  onResponded: () => Dn(null),
                  onSca: Kt
                }
              ) : null,
              Ge ? /* @__PURE__ */ i(
                yi,
                {
                  card: Ge,
                  chat: F,
                  onResolved: () => {
                  }
                }
              ) : null,
              z ? /* @__PURE__ */ i(
                vi,
                {
                  question: z,
                  chat: F,
                  conversationId: re,
                  onAnswered: k
                }
              ) : null
            ] }) : null,
            j ? /* @__PURE__ */ i(_i, { plan: bi(j) }) : null,
            De.mountApprovals ? /* @__PURE__ */ i(ti, { chat: F, turns: Pr }) : null,
            De.mountSubagents ? /* @__PURE__ */ i(ai, { chat: F, client: te, turns: Pr }) : null,
            /* @__PURE__ */ d("div", { className: "nexus-chat__thread-row", children: [
              De.mountToolTimeline ? /* @__PURE__ */ i("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ i(
                ir,
                {
                  turns: Pr,
                  streaming: (B == null ? void 0 : B.streaming) || ue.streaming,
                  empty: "",
                  chat: F,
                  conversationId: re,
                  onOpenFile: bn,
                  historyHasMore: ft == null ? void 0 : ft.hasMore,
                  historyLoadingMore: ft == null ? void 0 : ft.loadingMore,
                  onLoadOlder: Xa
                }
              ),
              /* @__PURE__ */ i(
                gi,
                {
                  tabs: La,
                  activeTabId: $a,
                  onSelectTab: Mn,
                  onCloseTab: os
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__model-row", children: [
            we.modelPicker ? /* @__PURE__ */ i(
              ur,
              {
                models: Ee,
                value: Qe,
                loading: fn,
                onChange: Ut
              }
            ) : null,
            /* @__PURE__ */ i(
              kl,
              {
                levels: $t,
                value: zn,
                onChange: En
              }
            ),
            Ya ? /* @__PURE__ */ i(
              "span",
              {
                className: "nexus-chat__model-row-cost",
                title: "Conversation cost (LLM + speech)",
                children: Ya
              }
            ) : null
          ] }),
          wr ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", role: "alert", children: wr }) : null,
          p ? /* @__PURE__ */ i(
            Xs,
            {
              gate: Ft,
              onSelectFunding: (f) => Nt((C) => Us(C, f))
            }
          ) : null,
          ms,
          /* @__PURE__ */ i(
            Vs,
            {
              chat: F,
              contacts: ue.contacts,
              conversationId: re,
              contactId: Wt,
              streaming: Mr,
              slots: a,
              sendQueue: ke.queue,
              threadKey: ke.threadKey,
              queueBannerText: ke.bannerText,
              queueCount: ke.queueCount,
              bypassFallback: ke.bypassFallback,
              onFlushQueue: ke.retry,
              onCancelQueue: ke.cancel,
              onQueued: ke.noteQueued,
              onNexusReply: ke.noteNexusReply,
              onTransportFailure: ke.noteTransportFailure,
              models: Ee,
              modelsLoading: fn,
              selectedModelId: Qe,
              onSelectModel: Ut,
              modelOverride: Za,
              reasoningEffort: zn,
              reasoningLevels: $t,
              onReasoningEffort: En,
              showModelPicker: !1,
              autoVoice: jn,
              onToggleAutoVoice: ns,
              ttsEnabled: we.tts,
              idleTimeoutMs: R,
              speakFallback: D,
              chunkingConfig: $ ?? void 0,
              voiceInterruptPolicy: P,
              textScaleDelta: yt,
              onTextScaleDelta: rs,
              dictationEnabled: we.dictation,
              dictationMethod: Oe.method,
              sttModelId: ((Is = Oe.sttModel) == null ? void 0 : Is.id) || ((Cs = Oe.sttModel) == null ? void 0 : Cs.modelRef) || null,
              sttLive: cs,
              grantMissing: !!oe,
              dictationNote: Oe.note,
              commandClient: te,
              onOpenFile: bn,
              hideCompact: !0,
              callsEnabled: we.calls,
              onRegisterDraftSetter: za
            }
          )
        ]
      }
    );
  const Lr = we.voice && (rt || Ue === "scene"), Hl = !!(o || Ue === "scene"), Gn = !o && Ue !== "scene";
  return /* @__PURE__ */ d(
    "div",
    {
      ref: ot,
      className: `nexus-chat${o ? " nexus-chat--collapsed" : ""}${l ? ` ${l}` : ""}`,
      lang: He,
      children: [
        /* @__PURE__ */ i("div", { className: "nexus-chat__header", children: us ? /* @__PURE__ */ i(us, { chat: F, locale: He }) : /* @__PURE__ */ d(cn, { children: [
          ce.showConversationDrawer ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Past conversations",
              "aria-expanded": mn,
              onClick: () => Qt((f) => !f),
              children: "Past conversations"
            }
          ) : null,
          ce.showSidebar ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": Ln ? "Show conversations" : "Hide conversations",
              "aria-expanded": !Ln,
              onClick: Wl,
              children: Ln ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ d("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ d("span", { className: "nexus-chat__session-stack", children: [
              Ja ? /* @__PURE__ */ i(
                Mt,
                {
                  src: Ja,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              De.avatarUrl ? /* @__PURE__ */ i(
                Mt,
                {
                  src: De.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ i("span", { children: De.title }),
            Wn && !Ls(Wn) ? /* @__PURE__ */ i(Wi, { ...ie || {}, compact: !0 }) : null
          ] }),
          Ce ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                ut(!0), Cr("background");
              },
              children: "Call"
            }
          ) : null,
          ds ? /* @__PURE__ */ i(ds, { chat: F, contact: Ce }) : null,
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => Ma(!0), children: "Config" }),
          we.adminPanels ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => ze((f) => f === "admin" ? "chat" : "admin"),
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
        (ks = ue.permissionDenied) != null && ks.length ? /* @__PURE__ */ d("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ d("span", { children: [
            "This app is missing",
            " ",
            ue.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          xe ? /* @__PURE__ */ i("a", { href: xe, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        zl ? /* @__PURE__ */ i(jf, {}) : /* @__PURE__ */ d("div", { className: "nexus-chat__shell", children: [
          ce.showSidebar && !o && !Ln ? /* @__PURE__ */ d("aside", { className: "nexus-chat__sidebar", children: [
            ce.showContactsTab || ce.showRoomsTab ? /* @__PURE__ */ d("div", { className: "nexus-chat__tabs", children: [
              ce.showContactsTab ? /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${lt === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": lt === "contacts",
                  onClick: () => ge((f) => f === "contacts" ? "none" : "contacts"),
                  children: "Contacts"
                }
              ) : null,
              ce.showRoomsTab ? /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${lt === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": lt === "rooms",
                  onClick: () => ge((f) => f === "rooms" ? "none" : "rooms"),
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ i(
              $i,
              {
                identities: b,
                hiddenKeys: Xt,
                rows: zt,
                loading: hn,
                error: un,
                activeRowId: Qa,
                highlightAgentId: ce.highlightAgentId,
                activityConnectionStatus: ke.presence,
                pendingApprovalConversationIds: Ka,
                archivedActive: Ke,
                onToggleIdentity: (f) => L(
                  (C) => C.includes(f) ? C.filter((E) => E !== f) : [...C, f]
                ),
                onOpen: (f) => void as(f),
                onRetry: () => void at(),
                onOpenArchived: () => Be((f) => !f),
                onNewConversation: is,
                onRowAction: (f, C) => void ss(f, C)
              }
            ),
            lt === "contacts" && ce.showNewDm ? /* @__PURE__ */ i("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ i(
              Zu,
              {
                chat: F,
                contacts: ue.contacts,
                conversationRows: Ir,
                activeContactId: Wt,
                highlightAgentId: ce.highlightAgentId,
                slots: a,
                onActionSheet: ce.showContactSheet ? (f) => Ae(f) : void 0
              }
            ) }) : null,
            lt === "rooms" && ce.showRoomsTab ? /* @__PURE__ */ i("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ i(_f, { chat: F }) }) : null
          ] }) : null,
          fs,
          /* @__PURE__ */ d("main", { className: "nexus-chat__main", children: [
            rt && Lt === "background" ? (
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
                /* @__PURE__ */ i("span", { children: De.title }),
                [
                  ["background", "Background"],
                  ["transcript", "Transcript"],
                  ["avatar", "Avatar"]
                ].map(([f, C]) => /* @__PURE__ */ i(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Lt === f ? " is-on" : ""}`,
                    "aria-pressed": Lt === f,
                    "aria-label": C,
                    title: C,
                    onClick: () => Cr(f),
                    children: C
                  },
                  f
                ))
              ] })
            ) : null,
            gn ? /* @__PURE__ */ i("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ i("span", { children: gn }) }) : null,
            De.mountGrants ? /* @__PURE__ */ d("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ i(Ai, { info: qa }),
              Un ? /* @__PURE__ */ i(
                xi,
                {
                  request: Un,
                  chat: F,
                  onResolved: () => $n(null)
                }
              ) : null,
              Bn ? /* @__PURE__ */ i(
                ki,
                {
                  prompt: Bn,
                  client: te,
                  dataAccessTransport: W,
                  conversationId: re,
                  chat: F,
                  onResponded: () => Dn(null),
                  onSca: Kt
                }
              ) : null,
              Ge ? /* @__PURE__ */ i(
                yi,
                {
                  card: Ge,
                  chat: F,
                  onResolved: () => {
                  }
                }
              ) : null,
              z ? /* @__PURE__ */ i(
                vi,
                {
                  question: z,
                  chat: F,
                  conversationId: re,
                  onAnswered: k
                }
              ) : null
            ] }) : null,
            j ? /* @__PURE__ */ i(_i, { plan: bi(j) }) : null,
            De.mountApprovals ? /* @__PURE__ */ i(ti, { chat: F, turns: (B == null ? void 0 : B.turns) || ue.turns }) : null,
            qn.length || fe && fe.length ? /* @__PURE__ */ i(qi, { runs: qn, ledger: fe }) : null,
            De.mountSubagents ? /* @__PURE__ */ i(
              ai,
              {
                chat: F,
                client: te,
                turns: (B == null ? void 0 : B.turns) || ue.turns
              }
            ) : null,
            /* @__PURE__ */ d("div", { className: "nexus-chat__thread-row", children: [
              De.mountToolTimeline ? /* @__PURE__ */ i("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              Lr ? /* @__PURE__ */ i("div", { style: Lt === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ i(
                vf,
                {
                  chat: F,
                  client: te,
                  contact: Ce,
                  conversationId: re,
                  turns: (B == null ? void 0 : B.turns) || [],
                  streaming: (B == null ? void 0 : B.streaming) || ue.streaming,
                  collapsed: Hl,
                  view: Lt,
                  autoStart: !0,
                  autoSpeak: Lt !== "background",
                  ttsEnabled: we.tts,
                  idleTimeoutMs: R,
                  speakFallback: D,
                  chunkingConfig: $ ?? void 0,
                  vrmEnabled: we.companionVrm,
                  onView: Cr,
                  onVoiceActive: (f) => u == null ? void 0 : u({ type: "voiceActive", active: f }),
                  onVoiceState: (f) => u == null ? void 0 : u({
                    type: "voiceState",
                    active: f.active,
                    muted: f.muted,
                    status: f.status,
                    title: De.title,
                    avatarUrl: (Ce == null ? void 0 : Ce.avatarUrl) || null,
                    errorMessage: f.errorMessage,
                    contactId: (Ce == null ? void 0 : Ce.id) ?? null,
                    agentId: (Ce == null ? void 0 : Ce.agentId) ?? (Ce == null ? void 0 : Ce.virtualEmployeeId) ?? null
                  })
                }
              ) }) : null,
              Lt === "background" || !Lr ? /* @__PURE__ */ i(
                ir,
                {
                  turns: (B == null ? void 0 : B.turns) || ue.turns,
                  streaming: (B == null ? void 0 : B.streaming) || ue.streaming,
                  empty: hs ? /* @__PURE__ */ i(hs, {}) : De.empty,
                  chat: F,
                  conversationId: re,
                  onOpenFile: bn,
                  historyHasMore: ft == null ? void 0 : ft.hasMore,
                  historyLoadingMore: ft == null ? void 0 : ft.loadingMore,
                  onLoadOlder: Xa,
                  speakingTurnId: Fn.turnId,
                  autoVoice: Fn.autoVoice,
                  onCancelSpeak: () => {
                    re && It.cancelSpeech(re);
                  },
                  onToggleAutoVoice: () => {
                    re && It.setAutoVoice(re, !Fn.autoVoice);
                  },
                  onOpenVoiceSettings: ne
                }
              ) : null,
              /* @__PURE__ */ i(
                gi,
                {
                  tabs: La,
                  activeTabId: $a,
                  onSelectTab: Mn,
                  onCloseTab: os
                }
              )
            ] }),
            Gn && p ? /* @__PURE__ */ i(
              Xs,
              {
                gate: Ft,
                onSelectFunding: (f) => Nt((C) => Us(C, f))
              }
            ) : null,
            Gn ? /* @__PURE__ */ i(
              zp,
              {
                panel: B,
                models: we.modelPicker ? Ee : [],
                modelsLoading: fn,
                selectedModelId: Qe,
                onSelectModel: Ut,
                reasoningLevels: $t,
                reasoningEffort: zn,
                onReasoningEffort: En,
                unavailable: oe,
                nexusLogin: J,
                effectiveModel: ql,
                modelsError: wr,
                chat: F,
                conversationId: re
              }
            ) : null,
            Gn ? ms : null,
            Gn ? /* @__PURE__ */ i(
              Vs,
              {
                chat: F,
                contacts: ue.contacts,
                conversationId: re,
                contactId: Wt,
                streaming: Mr,
                slots: a,
                sendQueue: ke.queue,
                threadKey: ke.threadKey,
                queueBannerText: ke.bannerText,
                queueCount: ke.queueCount,
                bypassFallback: ke.bypassFallback,
                onFlushQueue: ke.retry,
                onCancelQueue: ke.cancel,
                onQueued: ke.noteQueued,
                onNexusReply: ke.noteNexusReply,
                onTransportFailure: ke.noteTransportFailure,
                models: Ee,
                modelsLoading: fn,
                selectedModelId: Qe,
                onSelectModel: Ut,
                modelOverride: Za,
                reasoningEffort: zn,
                reasoningLevels: $t,
                onReasoningEffort: En,
                showModelPicker: wd(),
                autoVoice: jn,
                onToggleAutoVoice: ns,
                ttsEnabled: we.tts,
                idleTimeoutMs: R,
                speakFallback: D,
                chunkingConfig: $ ?? void 0,
                autoSpeak: Lt === "background" || !Lr,
                voiceInterruptPolicy: P,
                textScaleDelta: yt,
                onTextScaleDelta: rs,
                dictationEnabled: we.dictation,
                dictationMethod: Oe.method,
                sttModelId: ((ws = Oe.sttModel) == null ? void 0 : ws.id) || ((Ns = Oe.sttModel) == null ? void 0 : Ns.modelRef) || null,
                sttLive: cs,
                grantMissing: !!oe,
                dictationNote: Oe.note,
                commandClient: te,
                onOpenFile: bn,
                hideCompact: !0,
                callsEnabled: we.calls,
                onRegisterDraftSetter: za
              }
            ) : null
          ] })
        ] }),
        ce.showContactSheet && Va ? /* @__PURE__ */ i(
          sf,
          {
            contact: Va,
            chat: F,
            client: te,
            onClose: () => Ae(null)
          }
        ) : null,
        /* @__PURE__ */ i(
          zm,
          {
            open: Pl,
            client: te,
            conversationId: re,
            workspace: El,
            loading: Ml,
            error: Rl,
            onClose: () => Ar(!1),
            onChanged: () => void Rr(),
            onError: (f) => Pn(f),
            onOpenItem: (f) => bn({
              id: f.fileId || f.id,
              name: f.label || f.fileId || f.id,
              mimeType: f.mimeType,
              url: f.url || f.previewUrl || f.downloadUrl,
              downloadUrl: f.downloadUrl || f.url
            }),
            onUpload: () => {
              Ar(!1);
            }
          }
        ),
        Sl ? /* @__PURE__ */ d("div", { className: "nexus-chat__sheet", role: "dialog", "aria-label": "Chat options", children: [
          /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-handle" }),
          /* @__PURE__ */ d("fieldset", { className: "nexus-chat__dictation", children: [
            /* @__PURE__ */ i("legend", { children: "Voice input" }),
            /* @__PURE__ */ d("label", { children: [
              /* @__PURE__ */ i(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: Oe.method === "phone",
                  disabled: !Fa,
                  onChange: () => Vn({ method: "phone", sttModelId: (xt == null ? void 0 : xt.sttModelId) || null })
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
                  checked: Oe.method === "model",
                  disabled: !Kn.length,
                  onChange: () => {
                    var f, C;
                    return Vn({
                      method: "model",
                      sttModelId: ((f = Oe.sttModel) == null ? void 0 : f.id) || ((C = Kn[0]) == null ? void 0 : C.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            Oe.method === "model" && Kn.length ? /* @__PURE__ */ i(
              "select",
              {
                "aria-label": "Speech model",
                value: ((Ss = Oe.sttModel) == null ? void 0 : Ss.id) || "",
                onChange: (f) => Vn({ method: "model", sttModelId: f.target.value || null }),
                children: Kn.map((f) => /* @__PURE__ */ i("option", { value: f.id || f.modelRef, children: f.label || f.id }, f.id || f.modelRef))
              }
            ) : null,
            /* @__PURE__ */ d("label", { children: [
              /* @__PURE__ */ i(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: Oe.method === "direct",
                  disabled: !Os(ls),
                  onChange: () => Vn({ method: "direct", sttModelId: (xt == null ? void 0 : xt.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            Oe.note ? /* @__PURE__ */ i("p", { className: "nexus-chat__hint", children: Oe.note }) : null
          ] }),
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => Da(!0), children: "Avatar config" }),
          Ce ? /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => void jl(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => Ar(!0), children: "Workspace" }),
          we.modelPicker ? /* @__PURE__ */ i(
            ur,
            {
              models: Ee,
              value: Qe,
              loading: fn,
              onChange: Ut
            }
          ) : null,
          /* @__PURE__ */ i(
            Ff,
            {
              panel: B,
              chat: F,
              client: te,
              conversationId: re,
              voiceCostMinor: kt,
              voiceCostCurrency: Rt
            }
          ),
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => Ma(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ i(
          tp,
          {
            open: Ll,
            onClose: () => Da(!1),
            client: te,
            isAdmin: y,
            currentUserId: _
          }
        ),
        /* @__PURE__ */ i(
          ji,
          {
            open: Ye,
            mode: "agent",
            contacts: ue.contacts,
            allowName: !0,
            saving: gt,
            error: At,
            onClose: () => St(!1),
            onSelect: (f) => void Dl(f)
          }
        ),
        /* @__PURE__ */ i(
          ji,
          {
            open: $e,
            mode: "dm",
            contacts: ue.contacts,
            allowName: !0,
            resumableContactIds: Y,
            saving: gt,
            error: At,
            onClose: () => ct(!1),
            onSelect: (f) => void Ol(f)
          }
        ),
        /* @__PURE__ */ i(
          bp,
          {
            open: Pt,
            contacts: ue.contacts,
            saving: gt,
            error: At,
            inviteToken: M == null ? void 0 : M.token,
            inviteExpiresAt: M == null ? void 0 : M.expiresAt,
            onCancel: () => {
              _t(!1), H(null), We(null);
            },
            onDone: () => {
              _t(!1), H(null);
            },
            onSubmit: (f) => void Fl(f)
          }
        )
      ]
    }
  );
}
const Tt = {
  width: 760,
  height: 700,
  minWidth: 360,
  minHeight: 420,
  maxWidthRatio: 0.94,
  maxHeightRatio: 0.9,
  splitRatio: 0.5
};
function st(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function wl(e, t, n, r, a, s) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const o = st(e, n, window.innerWidth * a), l = st(t, r, window.innerHeight * s);
  return {
    x: Math.max(8, window.innerWidth - o - 20),
    y: Math.max(8, window.innerHeight - l - 84),
    width: o,
    height: l
  };
}
function Qp(e, t, n, r, a) {
  const s = wl(Tt.width, Tt.height, t, n, r, a);
  if (!e) return s;
  const o = st(Number(e.width) || s.width, t, typeof window > "u" ? s.width : window.innerWidth * r), l = st(Number(e.height) || s.height, n, typeof window > "u" ? s.height : window.innerHeight * a), c = st(Number(e.x) || s.x, 8, typeof window > "u" ? s.x : Math.max(8, window.innerWidth - o - 8)), u = st(Number(e.y) || s.y, 8, typeof window > "u" ? s.y : Math.max(8, window.innerHeight - l - 8));
  return { x: c, y: u, width: o, height: l };
}
function Cg({
  title: e = "Nexus chat",
  storageKey: t = "nexus-chat-widget-shell-v1",
  defaultMode: n = "floating",
  defaultWidth: r = Tt.width,
  defaultHeight: a = Tt.height,
  minWidth: s = Tt.minWidth,
  minHeight: o = Tt.minHeight,
  maxWidthRatio: l = Tt.maxWidthRatio,
  maxHeightRatio: c = Tt.maxHeightRatio,
  splitRatio: u = Tt.splitRatio,
  onModeChange: h,
  ...m
}) {
  const [y, _] = I(!1), [b, p] = I(n), [w, g] = I(
    () => wl(r, a, s, o, l, c)
  ), [N, x] = I(() => st(u, 0.22, 0.7)), [v, S] = I(null), A = G(null);
  q(() => {
    try {
      const k = localStorage.getItem(t);
      if (!k) return;
      const P = JSON.parse(k);
      (P.mode === "floating" || P.mode === "split") && p(P.mode), P.layout && g(Qp(P.layout, s, o, l, c)), typeof P.splitRatio == "number" && x(st(P.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, s, o, l, c]), q(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: b, layout: w, splitRatio: N }));
    } catch {
    }
  }, [t, b, w, N]);
  const W = ae(
    (k) => {
      p(k), h == null || h(k);
    },
    [h]
  ), z = ae(
    (k, P) => {
      P.preventDefault(), A.current = {
        startX: P.clientX,
        startY: P.clientY,
        startLayout: w,
        startRatio: N
      }, S(k);
    },
    [w, N]
  );
  q(() => {
    if (!v) return;
    const k = (R) => {
      const D = A.current;
      if (!D || typeof window > "u") return;
      const $ = R.clientX - D.startX, T = R.clientY - D.startY;
      v === "move" ? g((O) => ({
        ...O,
        x: st(D.startLayout.x + $, 8, Math.max(8, window.innerWidth - O.width - 8)),
        y: st(D.startLayout.y + T, 8, Math.max(8, window.innerHeight - O.height - 8))
      })) : v === "resize" ? g((O) => ({
        ...O,
        width: st(D.startLayout.width + $, s, window.innerWidth * l),
        height: st(D.startLayout.height + T, o, window.innerHeight * c)
      })) : v === "split" && x(st(D.startRatio - $ / window.innerWidth, 0.22, 0.7));
    }, P = () => S(null);
    return window.addEventListener("pointermove", k), window.addEventListener("pointerup", P), () => {
      window.removeEventListener("pointermove", k), window.removeEventListener("pointerup", P);
    };
  }, [v, s, o, l, c]);
  const j = _e(
    () => b === "split" ? { width: `${N * 100}%` } : { left: w.x, top: w.y, width: w.width, height: w.height },
    [b, N, w]
  );
  return /* @__PURE__ */ d("div", { className: "nexus-chat-widget-shell", "data-mode": b, children: [
    /* @__PURE__ */ i(
      "button",
      {
        className: "nexus-chat-widget-shell__fab",
        type: "button",
        title: y ? "Close Nexus chat" : "Nexus chat",
        onClick: () => _((k) => !k),
        children: y ? "×" : "💬"
      }
    ),
    y ? /* @__PURE__ */ d(
      "div",
      {
        className: `nexus-chat-widget-shell__panel nexus-chat-widget-shell__panel--${b}`,
        style: j,
        children: [
          /* @__PURE__ */ d(
            "div",
            {
              className: "nexus-chat-widget-shell__bar",
              onPointerDown: (k) => {
                b === "floating" && z("move", k);
              },
              children: [
                /* @__PURE__ */ i("strong", { children: e }),
                /* @__PURE__ */ i(
                  "button",
                  {
                    type: "button",
                    title: b === "split" ? "Float the chat" : "Split screen",
                    onClick: () => W(b === "split" ? "floating" : "split"),
                    children: b === "split" ? "Float" : "Split"
                  }
                ),
                /* @__PURE__ */ i("button", { type: "button", title: "Close", onClick: () => _(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ i("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ i(Xp, { ...m }) }),
          b === "floating" ? /* @__PURE__ */ i(
            "div",
            {
              className: "nexus-chat-widget-shell__resize",
              title: "Resize",
              onPointerDown: (k) => z("resize", k)
            }
          ) : /* @__PURE__ */ i(
            "div",
            {
              className: "nexus-chat-widget-shell__split-handle",
              title: "Resize split",
              onPointerDown: (k) => z("split", k)
            }
          )
        ]
      }
    ) : null
  ] });
}
async function Zp(e) {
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
async function kg() {
  return !!await Zp({});
}
const Xi = ma("nexus-chat-react");
function wg({ subjectId: e, initial: t, onSave: n }) {
  var l;
  const r = _e(
    () => sr(Xi.get(e), t || { v: 1 }),
    [e, t]
  ), [a, s] = I(r), o = (c) => {
    s((u) => sr(u, { ...c, v: 1 }));
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__admin", style: { padding: 12, display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ i("h3", { style: { margin: 0 }, children: "Avatar presence" }),
    /* @__PURE__ */ d("label", { children: [
      "VRM URL",
      /* @__PURE__ */ i(
        "input",
        {
          className: "nexus-chat__input",
          value: a.vrmUrl || "",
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
          value: a.gestureManifestUrl || "",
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
          value: a.defaultMood || "",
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
          value: a.voiceId || a.fishVoiceId || "",
          onChange: (c) => o({ voiceId: c.target.value || null, fishVoiceId: c.target.value || null })
        }
      )
    ] }),
    /* @__PURE__ */ d("label", { style: { display: "flex", gap: 8, alignItems: "center" }, children: [
      /* @__PURE__ */ i(
        "input",
        {
          type: "checkbox",
          checked: ((l = a.settings) == null ? void 0 : l.lip_sync_enabled) !== !1,
          onChange: (c) => o({ settings: { ...a.settings, lip_sync_enabled: c.target.checked } })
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
          const c = { ...a, v: 1 };
          Xi.set(e, c), n == null || n(c, ro(c));
        },
        children: "Save presence"
      }
    ),
    /* @__PURE__ */ i("p", { style: { fontSize: 12, color: "var(--nx-chat-muted)", margin: 0 }, children: "Persists locally and emits a profile patch (`presence` + `vrmUrl` / `avatar3dUrl`) for existing update commands. Portal ClusterEditor reads the same fields." })
  ] });
}
function eg(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function Ng({
  items: e,
  loading: t,
  error: n,
  onOpenPopup: r,
  onOpenItem: a,
  onRemoveItem: s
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
        onClick: () => a(o),
        children: [
          /* @__PURE__ */ i("span", { "aria-hidden": !0, children: eg(o) }),
          /* @__PURE__ */ i("span", { className: "nexus-chat__workspace-name", children: o.label || o.fileId || o.id }),
          /* @__PURE__ */ i(
            "span",
            {
              className: "nexus-chat__workspace-remove",
              role: "button",
              tabIndex: 0,
              onClick: (l) => {
                l.stopPropagation(), s(o);
              },
              onKeyDown: (l) => {
                (l.key === "Enter" || l.key === " ") && (l.preventDefault(), l.stopPropagation(), s(o));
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
function tr() {
  return `chat-cache-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
const tg = 15e3;
function Sg(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((s) => {
    const o = t.get(s.requestId);
    o && (t.delete(s.requestId), clearTimeout(o.timer), o.resolve(s));
  }), r = (s) => new Promise((o) => {
    const l = setTimeout(() => {
      t.has(s.requestId) && (t.delete(s.requestId), o({ type: "chatCacheResult", requestId: s.requestId, ok: !1 }));
    }, tg);
    t.set(s.requestId, { resolve: o, timer: l });
    try {
      e.send(s);
    } catch {
      clearTimeout(l), t.delete(s.requestId), o({ type: "chatCacheResult", requestId: s.requestId, ok: !1 });
    }
  });
  return {
    async get(s) {
      const o = await r({ type: "chatCacheRequest", requestId: tr(), op: "get", key: s });
      return o.ok && typeof o.value == "string" ? o.value : null;
    },
    async set(s, o) {
      await r({ type: "chatCacheRequest", requestId: tr(), op: "set", key: s, value: o });
    },
    async delete(s) {
      await r({ type: "chatCacheRequest", requestId: tr(), op: "delete", key: s });
    },
    async keys() {
      const s = await r({ type: "chatCacheRequest", requestId: tr(), op: "keys" });
      return s.ok && Array.isArray(s.keys) ? s.keys : [];
    },
    dispose() {
      n();
      for (const [, s] of t) clearTimeout(s.timer);
      t.clear();
    }
  };
}
const Qi = [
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
function Ag(e) {
  const t = () => {
    var r;
    return ((r = e.getScreen()) == null ? void 0 : r.tools) || [];
  }, n = new Set(Qi.map((r) => r.name));
  return {
    schemas() {
      const r = /* @__PURE__ */ new Map();
      for (const a of [...Qi, ...t()])
        r.set(a.name, a);
      return [...r.values()];
    },
    canExecute(r) {
      return n.has(r) ? !0 : t().some((a) => a.name === r) && typeof e.runHostTool == "function";
    },
    async execute(r, a) {
      if (r === "anx.page.search") return ng(e.getSitemap(), a);
      if (r === "anx.page.understand") return ag(e.getScreen());
      if (r === "anx.page.navigate") {
        const s = String(a.path || "").trim();
        return s ? e.navigate ? (await e.navigate(s), { ok: !0, path: s, navigated: !0 }) : { ok: !1, error: "navigation is not available in this host" } : { ok: !1, error: "path is required" };
      }
      return e.runHostTool ? e.runHostTool(r, a || {}) : { ok: !1, error: `Unknown page tool: ${r}` };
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
function ng(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((s) => ({ page: s, score: rg(s, n) })).filter((s) => s.score > 0).sort((s, o) => o.score - s.score).slice(0, r).map((s) => s.page) } : { ok: !1, hits: [] };
}
function rg(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), a = (e.summary || "").toLowerCase();
  let s = 0;
  return (n === t || r === t) && (s += 100), n.includes(t) && (s += 40), r.includes(t) && (s += 25), a.includes(t) && (s += 10), s;
}
function ag(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function Tg() {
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
function Eg(e) {
  const t = e.fetchFn || fetch;
  let n = { ...e.identity }, r = e.apiBaseUrl.replace(/\/$/, "");
  return {
    async send(a, s) {
      const o = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `req_${Date.now()}_${Math.random().toString(36).slice(2)}`, l = {
        command: a,
        requestId: o,
        payload: s || {},
        identity: {
          userId: n.userId || void 0,
          orgId: n.orgId || void 0,
          role: n.role || void 0,
          deviceId: n.deviceId || void 0,
          token: n.token
        },
        responseExpected: !0,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }, c = sg() ? await og(l) : await ig(t, r, n.token, l), u = Number(c.responseCode ?? c.status ?? 0), h = c.responseObject ?? c.data ?? c;
      return {
        ok: u >= 200 && u < 300,
        data: h,
        responseCode: u,
        responseObject: h,
        message: typeof c.message == "string" ? c.message : void 0,
        authorizationRequired: !!c.authorizationRequired,
        authRequestId: c.authRequestId
      };
    },
    updateAuth(a) {
      a.apiBaseUrl && (r = a.apiBaseUrl.replace(/\/$/, "")), a.identity && (n = { ...n, ...a.identity });
    },
    ...e.fetchAudio ? { fetchAudio: e.fetchAudio } : {}
  };
}
function sg() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function ig(e, t, n, r) {
  const a = await e(`${t}/command`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${n}`
    },
    body: JSON.stringify(r)
  }), s = await a.json().catch(() => ({}));
  return s.responseCode == null && (s.responseCode = a.status), s;
}
function og(e) {
  const t = String(e.requestId || "");
  return new Promise((n, r) => {
    var o;
    const a = window.setTimeout(() => {
      window.removeEventListener("message", s), r(new Error("Chat command timed out"));
    }, 2e4), s = (l) => {
      const c = l.data;
      !c || c.type !== "commandResult" || c.requestId !== t || (window.clearTimeout(a), window.removeEventListener("message", s), c.error ? r(new Error(c.error)) : n(c.json || {}));
    };
    window.addEventListener("message", s), (o = window.ReactNativeWebView) == null || o.postMessage(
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
  jf as AdminRoutes,
  ti as ApprovalsStrip,
  vi as AskUserChoiceWidget,
  ed as CHAT_MARKDOWN_ROOT_CLASS,
  Mt as CachedAvatarImage,
  od as CheckBackCard,
  xi as ClientToolGrantCard,
  Vs as Composer,
  tp as ConfigSheet,
  sf as ContactActionSheet,
  Zu as ContactList,
  Pg as DEFAULT_FEATURES,
  Su as DEFAULT_REACT_FEATURES,
  ku as DEFAULT_THEME,
  ki as DataAccessPromptCard,
  ld as ExplainActionChip,
  Jo as FALLBACK_VOICE_VRM,
  gi as FileViewer,
  Xs as FundingQuickSelect,
  Oh as GuestContinue,
  Qi as HOST_GENERIC_PAGE_TOOLS,
  Pu as HOST_PREFILL_TEXT_MAX,
  km as HTML_PURIFY_CONFIG,
  wm as HTML_VIEWER_CSP,
  ur as ModelPicker,
  ci as ModelPickerRow,
  Xp as NexusChatApp,
  Cg as NexusChatWidgetShell,
  Me as PREVIEW_KIND,
  yi as PendingPauseCardView,
  _g as PermissionElevationCard,
  bl as PermissionElevationDock,
  Wi as PermissionSummaryCard,
  _i as PlanCardView,
  cd as PrecedentUsedChip,
  wg as PresenceStudio,
  _f as RoomsPanel,
  Ai as ScaRequiredBanner,
  Ff as SpendChip,
  ai as SubAgentsStrip,
  ir as ThreadView,
  ud as ToolTimelineRow,
  bg as UNTITLED_CONVERSATION_LABEL,
  tn as UsageBars,
  np as VoiceActivityIcon,
  Lg as VoiceActivityStore,
  df as VoiceAvatarCanvas,
  vf as VoiceLayout,
  hf as WAKE_NOT_AUTH_COPY,
  yf as WakeMicIndicator,
  qi as WorkingOnStrip,
  zm as WorkspacePopup,
  Ng as WorkspaceStrip,
  Gu as applyClientToolsProps,
  Yu as applyPageToolsProp,
  Nu as applyThemeToElement,
  Vu as applyToolsProps,
  Bd as blobToInlineAudio,
  Cm as buildModelOverride,
  Ug as buildPermissionSummary,
  $g as buildWorkingOnSummary,
  Of as contextUsagePercent,
  jo as conversationTitleOf,
  Tu as coreFeaturesFromReact,
  Jd as createAutoSpeakQueue,
  co as createHostBridge,
  Ag as createHostPageTools,
  Bg as createNexusChat,
  Dg as createPresenceStore,
  Eg as createRegionCommandClient,
  Tg as createSendQueue,
  Og as createVoiceModeState,
  Sg as createWebViewChatCacheAdapter,
  Bm as detectPreviewKind,
  ju as drainStashedHostMessages,
  of as embodimentLipSyncEnabled,
  Fg as explainHasReason,
  jg as explainInputFromRun,
  qg as explainLastAction,
  Wg as findChatContact,
  si as formatContextTokensLabel,
  cl as hostingBadges,
  Ii as isDataAccessAppForbidden,
  Xu as isPictureCatalogAsset,
  pg as listenWindowMessages,
  oo as loadConversationHistory,
  Im as loadPickerModels,
  Zp as loadWakeEngine,
  zg as maskAudience,
  vm as mergeEntitledModelsForPicker,
  Hg as mergeParticipantPresenceV1,
  dm as mergePickerModels,
  Au as mergeReactFeatures,
  Kg as modeLabel,
  Am as normalizeSheetView,
  Kd as normalizeVoiceInterruptPolicy,
  kn as openContactThread,
  Uu as parseHostMessage,
  Vg as parseModeChangedEvent,
  Gg as parseParticipantPresenceV1,
  Yg as parsePendingPauseCard,
  Jg as parsePlanCard,
  Xg as parsePlanPointer,
  Qg as parseUserChoiceQuestion,
  xg as pendingElevationPrompt,
  vl as pendingElevationPrompts,
  Zg as permissionSummaryIsEmpty,
  Ci as planDataAccessResponse,
  bi as planFromPointer,
  ey as planProgressLabel,
  Yo as playAssistantEmbodiment,
  Qs as playSessionRoutine,
  vg as policyBadges,
  gg as readAutoVoice,
  Vo as readEmbodimentProfile,
  ty as readPresenceFromProfile,
  gf as readWakeWordConfig,
  Ig as removeElevationPrompt,
  nd as renderChatMarkdown,
  Sm as renderMarkdown,
  Go as resolveEmbodimentFace,
  _r as resolveModelProvider,
  ua as sanitizeHtml,
  wa as sanitizeProviderIconUrl,
  Gd as shouldClearQueueOnSend,
  Vd as shouldStopOnSend,
  Ju as sortContactsForList,
  Co as spokenTurnKey,
  $d as startMicCapture,
  Fu as stashHostMessage,
  wf as subAgentChipLabel,
  ny as summarizeArgs,
  kf as summarizeSubAgentChip,
  wu as themeToCssVars,
  cf as unplayedAssistantTurns,
  Zm as unwrapElevationList,
  Ei as upsertElevationPrompt,
  Mu as useChatPanel,
  io as useChatState,
  Eu as useCompanionState,
  ry as useModeTransition,
  fr as useVoiceActivity,
  ay as voiceActivityStore,
  kg as wakeEngineAvailable,
  mf as wakeIndicatorFacts,
  ff as wakeIndicatorView,
  pf as wakeToggleVisible,
  Ti as withElevationResumeBinding,
  sy as workingOnRunsFromTurns,
  Cf as worstSubAgentStatus,
  pi as wrapSanitizedHtmlDocument,
  yg as writeAutoVoice,
  iy as writePresenceIntoProfilePatch
};
//# sourceMappingURL=index.mjs.map
