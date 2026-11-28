import { jsx as i, Fragment as Qt, jsxs as d } from "react/jsx-runtime";
import { useSyncExternalStore as lo, useRef as Y, useState as I, useEffect as W, useCallback as ae, useLayoutEffect as co, useMemo as pe, useId as uc } from "react";
import { DEFAULT_FEATURES as dc, createOutgoingSendQueue as hc, createOutgoingQueueMetrics as fc, StreamEndpointResolver as mc, subscribeConversationActivity as pc, sessionListPresence as gc, outgoingThreadKey as yc, fallbackTransportSelected as bc, shouldHoldOutgoingForNexus as vc, outgoingQueueBannerText as _c, reduceReachLatch as Zn, flushOutgoingMessages as xc, shouldAutoFlushOutgoing as Ic, voiceActivityStore as Nt, findChatContact as kn, buildContactThreadIndex as Cc, conversationHighlightsAgent as ya, partitionTimelineRuns as kc, selectPromotedCheckBackRun as wc, parseScheduleCheckBackResult as Nc, isCheckBackOverdue as Bs, isScheduleCheckBackTool as uo, isCheckBackWaiting as Sc, checkBackRemainingMs as Tc, isCheckBackTriggerSettledError as Ac, formatCheckBackCountdown as Mc, explainLastAction as Ec, parsePrecedentUse as Rc, parseMediaImages as Pc, presentToolRunRow as Lc, explainHasReason as Uc, explainInputFromRun as $c, isVoiceBubble as Bc, isPostedFromVoice as Dc, filterSttModelsForPicker as ba, modelHasSttCapability as Ds, DictationFailure as Rt, micFailureCode as Oc, DEFAULT_SPEECH_CHUNKING_CONFIG as jc, hashContent as Fc, splitSpeechChunks as qc, nextSpeechChunk as Wc, getContactTts as Hc, listAudioModels as ho, listTtsVoices as zc, setContactTts as Vc, clearContactTts as Os, createAndPollTts as Kc, playAudioUrl as Gc, parseMentions as Yc, isRetryableOutgoingFailure as Jc, latestUnsentUserTurnId as Xc, decideDictationCapture as Or, createLiveSttSession as Qc, connectLiveSttWebSocket as Zc, transcribeOrNull as eu, transcriptionFailureCode as tu, uploadOptsForChatFileDestination as nu, fundingQuickSelectModel as ru, guestContinuePresentation as au, UNTITLED_CONVERSATION_LABEL as su, resolveConversationLabel as fo, ownerMarkUrl as iu, parseOwnerAttribution as ou, conversationPartnerNameOf as lu, createPresenceStore as va, createVoiceModeState as cu, readPresenceFromProfile as uu, createSpeakTurnController as du, collectSubAgentRuns as hu, visibleSubAgentStripRuns as fu, isActiveSubAgentStripStatus as mu, messageAgentRun as pu, getAgentRun as gu, cancelAgentRun as yu, resumeAgentRun as bu, pauseAgentRun as vu, usageBarModel as _a, HOSTING_BADGE_LABELS as _u, DATA_POLICY_BADGE_LABELS as jr, modelPriceSymbols as xu, chatModelPriceLevel as Iu, isChatAgentPickerModel as Cu, modeLabel as wn, planProgressLabel as ku, mergeParticipantPresenceV1 as cr, writePresenceIntoProfilePatch as mo, resolveConversationListMode as wu, parseHighlightAgentId as Nu, buildWorkingOnSummary as Su, buildPermissionSummary as po, threadEmptyLabel as Tu, resolveDisplayAvatar as Au, lockedAgentVisibleName as Mu, contextUsageModel as Eu, parseLockedAgent as Ru, createNexusChat as Pu, initialFundingGate as Lu, createAgentAccessClient as Uu, applyAccessDecision as $u, applyTurnFailure as Bu, resolveReasoningEffortLevels as Du, workingOnRunsFromTurns as Ou, isUnreachableLabel as ju, filterConversationsForLockedAgent as js, modelSupportsSttStream as Fu, permissionSummaryIsEmpty as Fs, selectFunding as qs, sessionErrorAfterFailure as qu } from "@nexus/chat-core";
import { DEFAULT_FEATURES as oy, VoiceActivityStore as ly, buildPermissionSummary as cy, buildWorkingOnSummary as uy, createNexusChat as dy, createPresenceStore as hy, createVoiceModeState as fy, explainHasReason as my, explainInputFromRun as py, explainLastAction as gy, findChatContact as yy, maskAudience as by, mergeParticipantPresenceV1 as vy, modeLabel as _y, parseModeChangedEvent as xy, parseParticipantPresenceV1 as Iy, parsePendingPauseCard as Cy, parsePlanCard as ky, parsePlanPointer as wy, parseUserChoiceQuestion as Ny, permissionSummaryIsEmpty as Sy, planProgressLabel as Ty, readPresenceFromProfile as Ay, summarizeArgs as My, useModeTransition as Ey, voiceActivityStore as Ry, workingOnRunsFromTurns as Py, writePresenceIntoProfilePatch as Ly } from "@nexus/chat-core";
import { shouldPersistAssetUrl as Ws, fetchCachedPictureObjectUrl as Wu } from "@nexus/character-kit/asset-cache";
import { marked as xa } from "marked";
import go from "dompurify";
const yo = {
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
}, Hu = { ...yo }, zu = {
  colorBg: "#f6f8fb",
  colorSurface: "#ffffff",
  colorText: "#0f172a",
  colorMuted: "#64748b",
  colorAccent: "#2563eb",
  colorBorder: "#dbe2ea",
  fontFamily: "'Open Sans Variable', 'Open Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
  fontSize: "14px",
  radius: "10px",
  density: "comfortable"
}, Vu = {
  light: zu,
  dark: Hu
};
function Ku(e) {
  return Vu[e === "light" ? "light" : "dark"];
}
const Hs = {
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
function Gu(e = {}) {
  const t = { ...yo, ...e }, n = {};
  for (const r of Object.keys(Hs)) {
    const a = t[r];
    a != null && a !== "" && (n[Hs[r]] = String(a));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function bo(e, t = {}) {
  const n = Gu(t);
  for (const [r, a] of Object.entries(n))
    e.style.setProperty(r, a);
}
function qg(e, t) {
  bo(e, Ku(t));
}
const Yu = {
  ...dc,
  adminPanels: !1
};
function Ju(e) {
  return { ...Yu, ...e || {} };
}
function Xu(e) {
  const { adminPanels: t, ...n } = e;
  return n;
}
function vo(e) {
  return lo(
    (t) => e.subscribe(t),
    () => e.getState(),
    () => e.getState()
  );
}
function Qu(e) {
  return lo(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function Zu(e) {
  const t = vo(e), n = t.panels[t.activePanelIndex] || null;
  return { state: t, panel: n };
}
const Fr = {
  info: (e, t) => {
    console.info(e, t);
  },
  warn: (e, t) => {
    console.warn(e, t);
  }
};
function ed(e) {
  var G;
  const t = Y(null);
  t.current || (t.current = hc());
  const n = t.current, r = Y(fc({ logger: Fr })), [a, s] = I(0), [o, l] = I("disconnected"), [c, u] = I(!1), [f, h] = I(!1), b = Y(!1), x = Y(!1), y = () => s((se) => se + 1), {
    chat: p,
    client: N,
    conversationId: g,
    contactId: S,
    contactStatus: v,
    streaming: _,
    nexusUnavailable: k,
    fallbackTransport: T
  } = e;
  W(() => (u(p.hasLiveStream()), p.subscribe(() => {
    u(p.hasLiveStream());
  })), [p]);
  const q = Y(e.onInboxEvent);
  q.current = e.onInboxEvent, W(() => {
    if (!(N != null && N.send)) return;
    const se = new mc();
    return pc({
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
        var me;
        return (me = q.current) == null ? void 0 : me.call(q, ie);
      },
      onConnectionStatus: (ie) => l(ie)
    });
  }, [p, N]);
  const H = gc({
    contactStatus: v,
    activityConnectionStatus: o,
    liveStreamConnected: c
  }), U = yc({ conversationId: g, contactId: S }), w = k || bc(T), P = vc({
    hostUnavailable: w,
    presence: H,
    nexusReplyDelivered: f
  }), R = n.listForThread(U), O = _c({
    count: R.length,
    lastError: (G = R[0]) == null ? void 0 : G.lastError,
    presence: H,
    nexusReplyDelivered: f
  }), L = ae(() => {
    h((se) => Zn(se, { type: "nexus_reply" })), b.current = !1;
  }, []), A = ae(() => {
    let se = !1;
    try {
      se = p.hasLiveStream();
    } catch {
      se = !1;
    }
    h((ie) => Zn(ie, { type: "transport_failure", liveStreamConnected: se }));
  }, [p]), $ = ae(
    async (se) => {
      if (x.current) return;
      const ie = n.listForThread(U);
      if (ie.length) {
        x.current = !0;
        try {
          if (await xc({
            items: ie,
            reason: se,
            threadKey: U,
            metrics: r.current,
            logger: Fr,
            shouldSend: (ye) => n.list().some((_e) => _e.id === ye.id),
            send: async (ye) => {
              const _e = await p.sendMessage(ye.text, {
                conversationId: g || void 0,
                contactId: S || void 0,
                attachments: ye.attachmentRefs,
                ...ye.modelOverride ? { modelOverride: ye.modelOverride } : {},
                ...ye.reasoningEffort ? { reasoningEffort: ye.reasoningEffort } : {},
                bypassFallback: !0
              });
              return _e.ok && _e.transport !== "fallback" && h((re) => Zn(re, { type: "nexus_reply" })), _e;
            },
            onSent: (ye) => n.remove(ye.id),
            onFailed: (ye, _e) => n.markError(ye.id, _e)
          }) === "failed") {
            let ye = !1;
            try {
              ye = p.hasLiveStream();
            } catch {
              ye = !1;
            }
            h(
              (_e) => Zn(_e, { type: "transport_failure", liveStreamConnected: ye })
            );
          }
        } finally {
          x.current = !1, y();
        }
      }
    },
    [p, S, g, n, U]
  );
  W(() => {
    if (!(H === "online" || f)) {
      b.current = !1;
      return;
    }
    Ic({
      pending: n.listForThread(U).length,
      streaming: _,
      presence: H,
      nexusReplyDelivered: f,
      flushAttempted: b.current
    }) && (b.current = !0, $("auto"));
  }, [$, f, H, n, a, _, U]);
  const K = ae(() => {
    b.current = !0, $("manual");
  }, [$]), z = ae(() => {
    const se = n.cancelThread(U);
    if (!se.length) {
      Fr.warn("outgoing_queue_cancel_empty", { threadKey: U });
      return;
    }
    const ie = se.map((me) => me.localTurnId).filter((me) => !!me);
    ie.length && p.discardLocalUnsentTurns(ie), r.current.record("cancelled", se.length), y();
  }, [p, n, U]), ce = ae(() => {
    r.current.record("enqueued"), y();
  }, []);
  return {
    queue: n,
    revision: a,
    queueCount: R.length,
    bannerText: O,
    // Holding for Nexus is the only reason to skip the host fallback.
    // A missing grant does not. The queue flush retries Nexus on its own.
    bypassFallback: P,
    presence: H,
    nexusReplyDelivered: f,
    threadKey: U,
    retry: K,
    cancel: z,
    noteNexusReply: L,
    noteTransportFailure: A,
    noteQueued: ce
  };
}
function yr(e, t = Nt) {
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
  return W(() => e ? (r(t.getState(e)), t.subscribe((s) => {
    s.conversationId === e && r(t.getState(e));
  })) : void 0, [e, t]), n;
}
async function cn(e, t, n, r) {
  const a = n || kn(e.getState().contacts, t) || { id: t };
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
async function _o(e, t, n) {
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
const td = 4e3;
function xt(e) {
  return !!e && typeof e == "object";
}
function nd(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (!xt(n) || typeof n.token != "string" || !n.token) continue;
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
function rd(e) {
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
      const n = nd(t.identities);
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
      return { type: "pageSitemap", pages: ad(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: id(t.screen) };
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
      return od(t);
    default:
      return null;
  }
}
function ad(e) {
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
function sd(e) {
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
function id(e) {
  if (!xt(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(sd).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function od(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, td);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let xo = [];
function Ia() {
  return typeof window > "u" ? xo : window.__ANX_PENDING_HOST_MSGS || [];
}
function Ca(e) {
  if (typeof window > "u") {
    xo = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function ld(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = Ia();
  Ca([...t.filter((n) => n.type !== e.type), e]);
}
function cd() {
  const e = Ia();
  return Ca(e.filter((t) => t.type === "prefillComposer")), e;
}
function ud(e) {
  Ca(Ia().filter((t) => t.type !== e));
}
function Io(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = rd(n.data);
    r && (ld(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of cd())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function Wg(e, t) {
  const n = Io({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const dd = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function hd(e, t) {
  var a;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && dd.has(r.contactType) ? r.contactId : ((a = e.selectedAgentId) == null ? void 0 : a.trim()) || "";
}
function fd(e, t) {
  var a;
  const n = hd(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function md(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = fd(n, e.message.contactId);
    t = !!r, r && cn(e.chat, r).catch((a) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: a instanceof Error ? a.message : String(a)
      });
    });
  } finally {
    ud("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function pd(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function gd(e, t) {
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
function yd(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function bd(e, t) {
  if (t != null && t.length) {
    const n = Cc(e, t), r = new Map(n.map((a, s) => [a.contactId, s]));
    return [...e].sort(
      (a, s) => (r.get(a.id) ?? 999) - (r.get(s.id) ?? 999)
    );
  }
  return [...e].sort((n, r) => {
    const a = n.unreadCount || 0, s = r.unreadCount || 0;
    return s !== a ? s - a : n.name.localeCompare(r.name, void 0, { sensitivity: "base" });
  });
}
function Pt({
  src: e,
  assetId: t,
  alt: n = "",
  className: r,
  style: a,
  fallback: s = null
}) {
  const [o, l] = I(!1), [c, u] = I(() => e ? Ws(e) ? null : e : null);
  return W(() => {
    if (l(!1), !e) {
      u(null);
      return;
    }
    if (!Ws(e)) {
      u(e);
      return;
    }
    let f = !1, h = null;
    return u(null), Wu(e, { assetId: t }).then((b) => {
      if (f) {
        URL.revokeObjectURL(b);
        return;
      }
      h = b, u(b);
    }).catch(() => {
      f || u(e);
    }), () => {
      f = !0, h && URL.revokeObjectURL(h);
    };
  }, [e, t]), !c || o ? /* @__PURE__ */ i(Qt, { children: s }) : /* @__PURE__ */ i("img", { src: c, alt: n, className: r, style: a, onError: () => l(!0) });
}
function vd(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function _d({
  contact: e,
  active: t,
  highlighted: n,
  onOpen: r,
  onContext: a,
  onLongPress: s
}) {
  var u, f;
  const o = ((f = (u = e.name) == null ? void 0 : u.slice(0, 1)) == null ? void 0 : f.toUpperCase()) || "?", l = Y(null), c = () => {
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
        /* @__PURE__ */ i("div", { className: "nexus-chat__avatar", children: e.avatarUrl ? /* @__PURE__ */ i(Pt, { src: e.avatarUrl, alt: "", fallback: o }) : o }),
        /* @__PURE__ */ d("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ i("div", { className: "nexus-chat__contact-name", children: e.name }),
          /* @__PURE__ */ i("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: e.type })
        ] }),
        (e.unreadCount || 0) > 0 ? /* @__PURE__ */ i("span", { className: "nexus-chat__badge", children: e.unreadCount }) : null
      ]
    }
  );
}
function xd({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: a,
  slots: s,
  onActionSheet: o
}) {
  const l = bd(t, n), c = s == null ? void 0 : s.contactRow, u = async (f) => {
    await cn(e, f.id, f);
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
      _d,
      {
        contact: f,
        active: h,
        highlighted: ya(
          {
            virtualEmployeeId: f.virtualEmployeeId,
            agentId: f.agentId,
            contactId: f.id,
            id: f.id
          },
          a
        ),
        onOpen: () => void u(f),
        onContext: (b) => {
          b.preventDefault(), o == null || o(f.id);
        },
        onLongPress: () => o == null ? void 0 : o(f.id)
      },
      f.id
    );
  }) });
}
xa.setOptions({ gfm: !0, breaks: !0 });
const Id = "nexus-chat-markdown";
function Cd(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var a;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (a = n.parentNode) == null || a.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function kd(e) {
  const t = xa.parse(String(e || ""), { async: !1 }), n = go.sanitize(t, { USE_PROFILES: { html: !0 } });
  return Cd(n);
}
function wd(e) {
  return e === "error" || e === "reverted";
}
function Nd(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function Sd(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return wc(t);
}
function Td(e) {
  const t = e.runs, n = t.filter((o) => wd(o.status)).length, r = Nd(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: a, plain: s } = kc(t);
  if (!e.expanded) {
    const o = e.streaming, l = [...t].reverse().find((u) => u.status === "running") ?? t[t.length - 1], c = l && "tool" in l && l.tool || "a tool";
    return {
      mode: o ? "working" : "summary",
      items: a.map((u) => ({ run: u, fadeLevel: 0 })),
      hiddenCount: s.length,
      errorCount: n,
      summary: o ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: o ? null : Sd(t)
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
function Ad({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = Nc(e.result), [a, s] = I(Date.now()), [o, l] = I(!1), [c, u] = I(null), [f, h] = I(!1);
  if (W(() => {
    if (!r || r.wakeUp) return;
    const N = window.setInterval(() => s(Date.now()), 250);
    return () => window.clearInterval(N);
  }, [r]), W(() => {
    !r || r.wakeUp || f || !t || Bs(r, a) && (h(!0), p());
  }, [r, a, t, f]), !uo(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ i("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ i("span", { children: "Check-back complete" }) });
  const b = Sc(r, a), x = Tc(r, a), y = Bs(r, a);
  async function p() {
    if (!(!t || o)) {
      l(!0), u(null);
      try {
        await n.triggerCheckBack(t);
      } catch (N) {
        Ac(N) ? u(null) : u(N instanceof Error ? N.message : String(N));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ d("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ d("div", { children: [
      /* @__PURE__ */ i("strong", { children: "Check-back" }),
      /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ i("div", { children: b && !y ? Mc(x / 1e3) : y ? "Due now" : "—" })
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
function Md({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, s] = I(!1), o = t ?? a, l = Ec(r);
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
function Ed({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = Rc(e.result), [a, s] = I(""), [o, l] = I(!1), [c, u] = I(!1), [f, h] = I(!1), [b, x] = I(null);
  if (!r) return null;
  const y = async () => {
    if (!(c || f)) {
      u(!0), x(null);
      try {
        const p = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: a.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!p.ok) {
          x(p.message || "Could not mark as not applicable");
          return;
        }
        h(!0), l(!1);
      } catch (p) {
        x(p instanceof Error ? p.message : String(p));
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
          value: a,
          disabled: c,
          onChange: (p) => s(p.target.value),
          onKeyDown: (p) => {
            p.key === "Enter" && y();
          }
        }
      ),
      /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: c,
          onClick: () => void y(),
          children: "Send"
        }
      )
    ] }) : null,
    b ? /* @__PURE__ */ i("span", { className: "nexus-chat__error", children: b }) : null
  ] });
}
function zs(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function Rd({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [s, o] = I(() => zs(a));
  W(() => {
    zs(a) && o(!0);
  }, [a]);
  const l = a === "error" || a === "mode_blocked" || a === "reverted" ? "nexus-chat__tool-row--error" : a === "needs_approval" ? "nexus-chat__tool-row--approval" : "";
  if (t && uo(e.tool))
    return /* @__PURE__ */ d("div", { className: `nexus-chat__tool-row ${l}`.trim(), children: [
      /* @__PURE__ */ i("strong", { children: e.label || e.tool }),
      /* @__PURE__ */ d("span", { children: [
        " · ",
        a
      ] }),
      /* @__PURE__ */ i(Ad, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = Pc(e.result), u = Lc(e), f = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
  return /* @__PURE__ */ d("div", { className: `nexus-chat__tool-row ${l}${s ? " nexus-chat__tool-row--open" : ""}`.trim(), children: [
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: "nexus-chat__tool-head",
        "aria-expanded": s,
        onClick: () => o((h) => !h),
        children: [
          /* @__PURE__ */ i("strong", { children: u.name }),
          u.server ? /* @__PURE__ */ i("span", { className: "nexus-chat__tool-server", children: u.server }) : null,
          /* @__PURE__ */ i("span", { className: "nexus-chat__tool-status", children: u.status }),
          /* @__PURE__ */ i("span", { className: "nexus-chat__tool-chev", "aria-hidden": "true", children: s ? "▾" : "▸" })
        ]
      }
    ),
    Uc(e) ? /* @__PURE__ */ i("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ i(Md, { ...$c(e) }) }) : null,
    t ? /* @__PURE__ */ i("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ i(Ed, { run: e, chat: t, conversationId: n }) }) : null,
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
    u.files.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__file-chips", children: u.files.map((h, b) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => r == null ? void 0 : r({
          id: h.fileId || `file-${h.label}-${b}`,
          name: h.label,
          mimeType: h.mimeType,
          url: h.presignedUrl,
          downloadUrl: h.presignedUrl
        }),
        children: h.label
      },
      `${h.fileId || h.label}-${b}`
    )) }) : null,
    s ? /* @__PURE__ */ d("div", { className: "nexus-chat__tool-details", children: [
      e.error ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: e.error }) : null,
      u.resultText ? /* @__PURE__ */ i("pre", { className: "nexus-chat__tool-result", children: u.resultText }) : null,
      f ? /* @__PURE__ */ i("pre", { className: "nexus-chat__tool-result", children: f }) : null
    ] }) : null
  ] });
}
function Pd({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: a
}) {
  const [s, o] = I(!1), l = Td({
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
              Rd,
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
const Ld = 80, Ud = 48;
function $d(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function Bd(e, t) {
  const n = $d(e), r = "mimeType" in e && e.mimeType || null;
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
function ur({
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
  autoVoice: f,
  onCancelSpeak: h,
  onToggleAutoVoice: b,
  onOpenVoiceSettings: x,
  chunkHighlight: y = !0
}) {
  const p = Y(null), N = yr(a ?? null), g = Y(!0), S = Y(a ?? null), v = Y(null), _ = Y(!1);
  if (co(() => {
    const T = p.current;
    if (!T) return;
    const q = S.current !== (a ?? null);
    S.current = a ?? null;
    const H = v.current;
    if (!q && H) {
      const U = T.scrollHeight - H.height;
      U > 0 && (T.scrollTop += U), v.current = null, g.current = !1;
      return;
    }
    (q || g.current) && (T.scrollTop = T.scrollHeight, g.current = !0);
  }, [e, t, a]), W(() => {
    l || (_.current = !1);
  }, [l]), W(() => {
    if (!p.current || !t || !g.current) return;
    let q = 0;
    const H = () => {
      p.current && g.current && (p.current.scrollTop = p.current.scrollHeight, q = requestAnimationFrame(H));
    };
    return q = requestAnimationFrame(H), () => cancelAnimationFrame(q);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ i("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const k = () => {
    if (!c || !o || l || _.current) return;
    const T = p.current;
    _.current = !0, v.current = T ? { count: e.length, height: T.scrollHeight } : null, c();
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
        T && (g.current = T.scrollHeight - T.scrollTop - T.clientHeight <= Ld, T.scrollTop <= Ud && k());
      },
      children: [
        l ? /* @__PURE__ */ i("div", { className: "nexus-chat__load-older", style: { textAlign: "center", fontSize: 11, color: "var(--nx-chat-muted)" }, children: "Loading older messages…" }) : o && c ? /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__load-older nexus-chat__chip nexus-chat__chip--clickable",
            onClick: k,
            children: "Load older messages"
          }
        ) : null,
        e.map((T) => {
          var R;
          const q = T.role === "user", H = !q && t && T === e[e.length - 1] && !((R = T.text) != null && R.trim()), U = Bc(T), w = Dc(T), P = T.id === u;
          return /* @__PURE__ */ d(
            "div",
            {
              "data-turn-id": T.id,
              className: `nexus-chat__turn nexus-chat__turn--${q ? "user" : "assistant"}${H ? " nexus-chat__turn--streaming" : ""}${U ? " nexus-chat__turn--voice" : ""}${w ? " nexus-chat__turn--chat-only" : ""}${P ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": U ? "voice" : w ? "chat_only" : void 0,
              style: P ? { position: "relative" } : void 0,
              children: [
                P ? /* @__PURE__ */ d("div", { className: "nexus-chat__speaking-controls", children: [
                  /* @__PURE__ */ i("button", { type: "button", onClick: h, title: "Stop speaking", "aria-label": "Stop speaking", children: "⏹" }),
                  /* @__PURE__ */ i(
                    "button",
                    {
                      type: "button",
                      onClick: b,
                      title: f ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-label": f ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-pressed": f ? "true" : "false",
                      children: f ? "🔊" : "🔇"
                    }
                  ),
                  x ? /* @__PURE__ */ i("button", { type: "button", onClick: x, title: "Voice settings", "aria-label": "Voice settings", children: "⚙️" }) : null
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
                    className: Id,
                    dangerouslySetInnerHTML: { __html: kd(T.text) }
                  }
                ) : null,
                (T.attachments || []).length ? /* @__PURE__ */ i("div", { className: "nexus-chat__file-chips", children: (T.attachments || []).map((O, L) => {
                  const A = Bd(O, L);
                  return /* @__PURE__ */ i(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__chip nexus-chat__chip--clickable",
                      onClick: () => s == null ? void 0 : s(A),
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
                  Pd,
                  {
                    runs: T.toolEvents || [],
                    streaming: !!(t && T === e[e.length - 1] && !q),
                    chat: r,
                    conversationId: a,
                    onOpenFile: s
                  }
                ),
                P && y && N.chunk ? /* @__PURE__ */ i("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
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
function Co(e, t) {
  const n = t.trim();
  return n ? e.trim() ? /\s$/.test(e) ? `${e}${n}` : `${e} ${n}` : n : e;
}
const ko = "anx.chat.dictation", wo = "anx.chat.listCollapsed", Dd = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function Od(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function No(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function Vs(e) {
  return e ? Od(e).some((r) => Dd.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function jd(e) {
  const t = ba(e || []);
  return t.find((r) => No(r).includes("whisper")) || t[0] || null;
}
function Fd(e) {
  var o, l;
  const t = e.models || [], n = ba(t), r = ((o = e.prefs) == null ? void 0 : o.sttModelId) || "", a = n.find((c) => c.id === r || c.modelRef === r) || jd(n), s = ((l = e.prefs) == null ? void 0 : l.method) || "phone";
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
    return a && Ds(a) ? { method: "model", sttModel: a, note: null } : {
      method: "phone",
      sttModel: null,
      note: e.phoneAvailable ? "No speech model is on this subscription. Using the phone microphone." : "No speech model is on this subscription."
    };
  if (e.preferWorkload && a && Ds(a))
    return { method: "model", sttModel: a, note: null };
  if (e.phoneAvailable) return { method: "phone", sttModel: a, note: null };
  if (a) {
    const c = No(a).includes("whisper");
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
function Ks(e) {
  try {
    const t = e.getItem(wo);
    if (t === "1") return !0;
    if (t === "0") return !1;
  } catch {
  }
  return null;
}
function qd(e, t) {
  try {
    e.setItem(wo, t ? "1" : "0");
  } catch {
  }
}
function Wd(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function Hd(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function Gs(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function zd(e) {
  try {
    const t = e.getItem(ko);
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
function Vd(e, t) {
  try {
    e.setItem(ko, JSON.stringify(t));
  } catch {
  }
}
function Kd() {
  return !1;
}
const So = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function Gd(e, t) {
  return ("filename" in e && typeof e.filename == "string" ? e.filename.trim() : "") || `Attachment ${t + 1}`;
}
function Ys(e, t) {
  var s;
  const n = t == null ? void 0 : t.trim();
  if (!n) return null;
  const r = e.find((o) => o.id === n);
  if (!r || r.type !== "agent" && r.type !== "asset_agent") return null;
  const a = (r.agentId || r.id).trim();
  return a ? { agentId: a, virtualEmployeeId: ((s = r.virtualEmployeeId) == null ? void 0 : s.trim()) || null } : null;
}
function Yd(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && So.has(n.status)))
      return n;
  }
  return null;
}
function Jd(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function Xd(e, t) {
  var l, c, u, f, h, b, x;
  const n = Yd(e), r = !!(t != null && t.callSid && t.status && !So.has(t.status)), a = n == null ? void 0 : n.dialIn, s = ((l = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : l.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, o = ((u = a == null ? void 0 : a.accessCode) == null ? void 0 : u.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((f = n == null ? void 0 : n.toMasked) == null ? void 0 : f.trim()) || null,
    dialIn: s || o ? { phone: s, accessCode: o } : null,
    error: n ? ((h = n.errorMessage) == null ? void 0 : h.trim()) || ((b = t == null ? void 0 : t.errorMessage) == null ? void 0 : b.trim()) || null : ((x = t == null ? void 0 : t.errorMessage) == null ? void 0 : x.trim()) || Jd(e)
  };
}
function br() {
  return window;
}
function sa() {
  if (typeof window > "u") return !1;
  const e = br();
  return !!(e.SpeechRecognition || e.webkitSpeechRecognition);
}
function To() {
  var e;
  return typeof window > "u" ? !1 : typeof ((e = br().ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
function vr(e) {
  var n;
  const t = (n = br().ReactNativeWebView) == null ? void 0 : n.postMessage;
  t && t(JSON.stringify(e));
}
function Ao(e) {
  if (typeof e == "string")
    try {
      const t = JSON.parse(e);
      return t && typeof t == "object" ? t : null;
    } catch {
      return null;
    }
  return e && typeof e == "object" ? e : null;
}
function Qd(e = 1500) {
  return sa() ? Promise.resolve(!0) : To() ? new Promise((t) => {
    let n = !1;
    const r = (o) => {
      n || (n = !0, window.removeEventListener("message", a), clearTimeout(s), t(o));
    }, a = (o) => {
      const l = Ao(o.data);
      (l == null ? void 0 : l.type) === "speechAvailability" && r(l.available === !0);
    }, s = setTimeout(() => r(!1), e);
    window.addEventListener("message", a), vr({ type: "speechProbe" });
  }) : Promise.resolve(!1);
}
function Zd(e) {
  const t = br(), n = t.SpeechRecognition || t.webkitSpeechRecognition;
  if (!n) throw new Error("Speech recognition is not available on this device.");
  const r = new n();
  r.lang = e || "en-US", r.continuous = !0, r.interimResults = !0;
  let a = "", s = null;
  return r.onresult = (o) => {
    var u, f;
    const l = [], c = o.results;
    if (c) {
      for (let h = 0; h < c.length; h++) {
        const b = (f = (u = c[h]) == null ? void 0 : u[0]) == null ? void 0 : f.transcript;
        b && l.push(b);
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
function eh(e) {
  return new Promise((t, n) => {
    let r = !1;
    const a = (l, c) => {
      r || (r = !0, window.removeEventListener("message", s), clearTimeout(o), l ? n(l) : t(c));
    }, s = (l) => {
      const c = Ao(l.data);
      if (!(!c || c.type !== "speechResult" || c.requestId !== e)) {
        if (typeof c.error == "string" && c.error) {
          a(new Error(c.error), "");
          return;
        }
        a(null, typeof c.text == "string" ? c.text : "");
      }
    }, o = setTimeout(() => a(new Error("Speech recognition timed out."), ""), 2e4);
    window.addEventListener("message", s), vr({ type: "speechStart", requestId: e });
  });
}
function th(e) {
  vr({ type: "speechStop", requestId: e });
}
function Js(e) {
  vr({ type: "speechCancel", requestId: e });
}
function nh() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function rh(e) {
  const t = e.now ?? (() => Date.now()), { recorder: n, releaseStream: r, mimeType: a } = e, s = [], o = t();
  let l = () => {
  }, c = () => {
  };
  const u = new Promise((y, p) => {
    l = y, c = p;
  });
  let f = !1, h = !1;
  const b = (y) => {
    f || (f = !0, r(), y ? c(y) : l(new Blob(s, { type: n.mimeType || a })));
  };
  n.ondataavailable = (y) => {
    y.data.size && s.push(y.data), e.onChunk && y.data.size && y.data.arrayBuffer().then((p) => {
      var N;
      return (N = e.onChunk) == null ? void 0 : N.call(e, p);
    }).catch(() => {
    });
  }, n.onerror = () => b(new Error("Recording failed.")), n.onstop = () => b();
  const x = () => {
    if (!(h || f))
      if (h = !0, n.state !== "inactive")
        try {
          n.stop();
        } catch {
          b();
        }
      else
        b();
  };
  return {
    stop: () => (x(), u),
    cancel: x,
    elapsedMs: () => Math.max(0, t() - o)
  };
}
async function ah(e) {
  var s;
  if (typeof navigator > "u" || !((s = navigator.mediaDevices) != null && s.getUserMedia))
    throw new Rt("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new Rt("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (o) {
    throw new Rt(Oc(o));
  }
  const n = nh(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), a = rh({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((o) => o.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), a;
}
async function sh(e, t) {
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
function ih({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...ft(t, e), children: /* @__PURE__ */ i("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function Mo({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ i("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ i("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ i("path", { d: "M12 18v3.5" })
  ] });
}
function Eo({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...ft(t, e), children: /* @__PURE__ */ i("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function ia({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ i("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ i("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ i("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function Ro({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ i("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ i("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function Xs({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ i("path", { d: "M12 20V4" }),
    /* @__PURE__ */ i("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function oh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...ft(t, e), children: /* @__PURE__ */ i("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function lh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...ft(t, e), children: /* @__PURE__ */ i("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function ch({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...ft(t, e), children: /* @__PURE__ */ i("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function uh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ i("svg", { ...ft(t, e), children: /* @__PURE__ */ i("path", { d: "M12 5v14M5 12h14" }) });
}
function dh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ i("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ i("path", { d: "m16 16 4 4" })
  ] });
}
function hh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ft(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ i("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ i("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ i("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function fh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ i("rect", { x: "3", y: "4.5", width: "18", height: "4.5", rx: "1.2" }),
    /* @__PURE__ */ i("path", { d: "M5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18.5V9" }),
    /* @__PURE__ */ i("path", { d: "M10 13h4" })
  ] });
}
const Qs = ["low", "high", "xhigh"];
function Po(e) {
  if (!(e != null && e.length)) return [...Qs];
  const t = Qs.filter((n) => e.includes(n));
  return t.length ? [...t] : [...e];
}
function ir(e) {
  return e === "xhigh" ? "xHigh" : e === "none" ? "None" : e.charAt(0).toUpperCase() + e.slice(1);
}
function Lo(e, t) {
  const n = Po(t);
  return e && n.includes(e) ? e : n[n.length - 1];
}
function mh(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function ph(e) {
  return e !== "off";
}
function gh(e) {
  return e === "clear_queue";
}
const qr = {
  speaking: !1,
  text: null,
  turnId: null,
  agentId: null,
  audioUrl: null,
  chunk: null
};
function yh(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function bh(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let a = { ...qr }, s = !1, o = !1;
  const l = (y) => y ?? "__default__", c = (y) => {
    const p = { ...a, ...y };
    p.speaking === a.speaking && p.text === a.text && p.turnId === a.turnId && p.agentId === a.agentId && p.audioUrl === a.audioUrl && yh(p.chunk, a.chunk) || (a = p, r.forEach((N) => {
      try {
        N(a);
      } catch {
      }
    }));
  };
  function u(y) {
    const p = l(y);
    let N = t.get(p);
    return N || (N = e.createController(y), t.set(p, N)), N;
  }
  function f(y, p) {
    return y.chunk ? { ...y.chunk, status: p } : null;
  }
  async function h() {
    var y, p;
    if (!s) {
      s = !0;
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
              S ? (c({ audioUrl: S.audioUrl }), await g.playPrepared(S.audioUrl)) : (await g.speak(N.text, { forceRecreate: !0 }), c({ audioUrl: ((y = g.getState) == null ? void 0 : y.call(g).audioUrl) ?? null }));
            } else
              await g.speak(N.text, { forceRecreate: !0 }), c({ audioUrl: ((p = g.getState) == null ? void 0 : p.call(g).audioUrl) ?? null });
          } catch (g) {
            console.warn("[chat] auto-speak chunk failed", g);
          }
          N.chunk && c({ chunk: f(N, "done") });
        }
      } finally {
        s = !1, n.length === 0 && c({ ...qr });
      }
    }
  }
  const b = () => {
    for (const y of t.values())
      try {
        y.cancel();
      } catch {
      }
  }, x = () => {
    var y;
    for (const p of n)
      try {
        (y = p.prepareAbort) == null || y.abort();
      } catch {
      }
  };
  return {
    speak(y, p, N = null, g = null) {
      var T;
      const S = String(y || "").trim();
      if (!S) return;
      o = !1;
      const v = l(p);
      if (!(!!N && n.some((q) => l(q.agentId) === v && q.turnId === N))) {
        for (let q = n.length - 1; q >= 0; q -= 1)
          if (l(n[q].agentId) === v) {
            try {
              (T = n[q].prepareAbort) == null || T.abort();
            } catch {
            }
            n.splice(q, 1);
          }
      }
      const k = { text: S, agentId: p, turnId: N, chunk: g };
      if (e.parallel !== !1) {
        const q = u(p);
        if (typeof q.prepare == "function") {
          const H = typeof AbortController < "u" ? new AbortController() : void 0;
          k.prepareAbort = H, k.prepared = q.prepare(S, { signal: H == null ? void 0 : H.signal }).catch(() => null);
        }
      }
      n.push(k), h();
    },
    interrupt() {
      var p;
      const y = mh(((p = e.getInterruptPolicy) == null ? void 0 : p.call(e)) ?? "skip_current");
      ph(y) && (b(), gh(y) && (x(), n.length = 0));
    },
    cancel() {
      o = !0, x(), n.length = 0, b(), c({ ...qr });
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
    subscribe(y) {
      return r.add(y), y(a), () => {
        r.delete(y);
      };
    }
  };
}
const Uo = "anx-chat-auto-voice";
function Hg(e = !1) {
  try {
    const t = localStorage.getItem(Uo);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function zg(e) {
  try {
    localStorage.setItem(Uo, e ? "1" : "0");
  } catch {
  }
}
function $o(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function vh(e) {
  const t = e.trim();
  let n = 5381;
  for (let r = 0; r < t.length; r += 1)
    n = (n << 5) + n + t.charCodeAt(r) | 0;
  return `${t.length}:${n}`;
}
function Bo(e) {
  const {
    conversationId: t,
    agentId: n,
    createController: r,
    getInterruptPolicy: a,
    turns: s,
    streaming: o,
    autoVoice: l,
    enabled: c = !0,
    chunkingConfig: u = jc,
    idleTimeoutMs: f = 15 * 60 * 1e3,
    store: h = Nt
  } = e, b = Y(r);
  b.current = r;
  const x = Y(a);
  x.current = a;
  const y = Y(n);
  y.current = n;
  const p = Y(t);
  p.current = t;
  const N = Y(u);
  N.current = u;
  const g = Y(null);
  g.current === null && (g.current = bh({
    createController: (P) => b.current(P),
    getInterruptPolicy: () => {
      var P;
      return ((P = x.current) == null ? void 0 : P.call(x)) ?? "skip_current";
    },
    parallel: N.current.parallel
  }));
  const S = g.current, [v, _] = I(() => S.getState());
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
  const k = Y(/* @__PURE__ */ new Map()), T = Y(/* @__PURE__ */ new Map());
  W(() => {
    var se;
    if (!l || !c) return;
    const P = s[s.length - 1];
    if (!P || P.role !== "assistant" || !((se = P.text) != null && se.trim())) return;
    const R = P.text.trim(), O = $o(P), L = p.current, A = vh(R);
    if (!o && L && h.isSpoken(L, A)) return;
    const $ = s.lastIndexOf(P), K = [...s.slice(0, $)].reverse().find((ie) => ie.role === "user");
    if (L && K && !h.isLocalUserTurn(L, Fc(K.text || ""))) {
      h.markSpoken(L, A);
      return;
    }
    if (L && h.isStandby(f)) {
      h.markSpoken(L, A);
      return;
    }
    let z = k.current.get(O) ?? 0;
    const ce = qc(R, N.current).length;
    let G = T.current.get(O) ?? 0;
    for (; ; ) {
      const ie = Wc(R, z, o, N.current);
      if (!ie) break;
      z = ie.to, k.current.set(O, z);
      const me = G;
      if (G += 1, T.current.set(O, G), ie.skip) {
        L && h.chunkProgress(L, {
          index: me,
          total: ce,
          from: ie.from,
          to: ie.to,
          status: "done"
        });
        continue;
      }
      S.speak(ie.text, y.current, P.id ?? null, {
        index: me,
        total: ce,
        from: ie.from,
        to: ie.to
      });
    }
    !o && z >= R.length && L && h.markSpoken(L, A);
  }, [l, c, o, s, S, h, f]);
  const [q, H] = I(() => l && h.isStandby(f));
  W(() => {
    var A;
    const P = () => H(l && h.isStandby(f));
    P();
    const R = h.getLastLocalActivityAt();
    if (R == null) return;
    const O = Math.max(0, R + f - Date.now()), L = setTimeout(P, O + 1e3);
    return (A = L.unref) == null || A.call(L), () => clearTimeout(L);
  }, [h, f, s, o, l]);
  const U = ae(() => {
    S.cancel();
  }, [S]), w = ae(() => {
    S.interrupt();
  }, [S]);
  return {
    queue: S,
    speaking: v.speaking,
    speakingText: v.text,
    speakingTurnId: v.turnId,
    cancel: U,
    interrupt: w,
    standby: q
  };
}
const _h = "Hi, this is how I sound.";
function er(e) {
  return e instanceof Error ? e.message : String(e ?? "");
}
function Do({
  open: e,
  onClose: t,
  client: n,
  agentId: r,
  virtualAgentId: a = null,
  agentName: s = null,
  fallbackModelId: o = null,
  fallbackVoiceId: l = null,
  fallbackVoiceSampleRef: c = null,
  fallbackVoiceSampleTranscript: u = null,
  onChanged: f
}) {
  const [h, b] = I(null), [x, y] = I([]), [p, N] = I([]), [g, S] = I(!1), [v, _] = I(null), [k, T] = I(""), [q, H] = I(""), [U, w] = I(!1), [P, R] = I(!1), [O, L] = I(null), [A, $] = I(null), K = Y(null), z = ae(() => {
    const J = K.current;
    if (J) {
      try {
        J.pause(), J.src = "";
      } catch {
      }
      K.current = null;
    }
  }, []);
  W(() => {
    if (!e) return;
    let J = !1;
    return S(!0), _(null), L(null), $(null), (async () => {
      try {
        const [Ce, ke] = await Promise.all([
          r ? Hc(n, { agentId: r, virtualAgentId: a }).catch(() => null) : Promise.resolve(null),
          ho(n, "tts").catch(() => [])
        ]);
        if (J) return;
        b(Ce), y(ke), T((Ce == null ? void 0 : Ce.ttsModelId) ?? ""), H((Ce == null ? void 0 : Ce.ttsVoicePreset) ?? "");
      } catch (Ce) {
        J || _(er(Ce) || "Could not load voice settings.");
      } finally {
        J || S(!1);
      }
    })(), () => {
      J = !0;
    };
  }, [e, n, r, a]), W(() => {
    if (!e) return;
    const J = k || (h == null ? void 0 : h.effectiveTtsModelId) || o || "";
    if (!n || !J) {
      N([]);
      return;
    }
    let Ce = !1;
    return zc(n, { modelId: J }).then((ke) => {
      Ce || N(ke.voices);
    }).catch(() => {
      Ce || N([]);
    }), () => {
      Ce = !0;
    };
  }, [e, n, k, h == null ? void 0 : h.effectiveTtsModelId, o]), W(() => z, [z, k]);
  const ce = (h == null ? void 0 : h.canAdjust) !== !1 && !!r, G = !!(h != null && h.ttsModelId), se = pe(
    () => {
      var J;
      return k || (h == null ? void 0 : h.effectiveTtsModelId) || o || ((J = x.find((Ce) => Ce.runnable !== !1)) == null ? void 0 : J.id) || "";
    },
    [k, h == null ? void 0 : h.effectiveTtsModelId, o, x]
  ), ie = pe(
    () => q || (k ? "" : h == null ? void 0 : h.effectiveVoicePreset) || (k ? "" : l) || "",
    [q, k, h == null ? void 0 : h.effectiveVoicePreset, l]
  ), me = pe(() => {
    const J = p.map((ke) => ({ id: ke.id, title: ke.title || ke.id })), Ce = q.trim();
    return Ce && !J.some((ke) => ke.id === Ce) && J.unshift({ id: Ce, title: `${Ce} (custom)` }), J;
  }, [p, q]), ye = ae(async () => {
    if (!(!n || !r)) {
      w(!0), L(null), $(null);
      try {
        const J = k ? await Vc(n, {
          agentId: r,
          ttsModelId: k,
          ttsVoicePreset: q.trim() || null,
          virtualAgentId: a
        }) : await Os(n, { agentId: r, virtualAgentId: a });
        b(J), T((J == null ? void 0 : J.ttsModelId) ?? ""), H((J == null ? void 0 : J.ttsVoicePreset) ?? ""), $(k ? "Voice saved." : "Reset to the agent default."), f == null || f();
      } catch (J) {
        L(er(J) || "Could not save voice settings.");
      } finally {
        w(!1);
      }
    }
  }, [n, r, a, k, q, f]), _e = ae(async () => {
    if (!(!n || !r)) {
      w(!0), L(null), $(null);
      try {
        const J = await Os(n, { agentId: r, virtualAgentId: a });
        b(J), T(""), H(""), $("Reset to the agent default."), f == null || f();
      } catch (J) {
        L(er(J) || "Could not reset voice settings.");
      } finally {
        w(!1);
      }
    }
  }, [n, r, a, f]), re = ae(async () => {
    if (!(!n || !se)) {
      z(), R(!0), L(null), $(null);
      try {
        const J = await Kc(
          n,
          {
            model: se,
            text: _h,
            voice: ie || void 0,
            voiceSampleRef: k ? void 0 : c ?? void 0,
            voiceSampleTranscript: k ? void 0 : u ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!J.ok) {
          L(J.errorMessage || "The voice test failed.");
          return;
        }
        K.current = await Gc(J.audioUrl);
      } catch (J) {
        L(er(J) || "The voice test failed.");
      } finally {
        R(!1);
      }
    }
  }, [
    n,
    se,
    ie,
    k,
    c,
    u,
    z
  ]);
  if (!e) return null;
  const ut = x.find((J) => J.id === se) ?? null, It = (ut == null ? void 0 : ut.displayName) || se || "—";
  return /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ d(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__context-panel nexus-chat__tts-dialog",
      role: "dialog",
      "aria-label": "Voice settings",
      onClick: (J) => J.stopPropagation(),
      children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ i("strong", { children: s ? `Voice · ${s}` : "Voice settings" }),
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: t, "aria-label": "Close", children: "×" })
        ] }),
        g ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: "Loading voice settings…" }) : null,
        v ? /* @__PURE__ */ i("p", { className: "nexus-chat__error", children: v }) : null,
        g ? null : /* @__PURE__ */ d(Qt, { children: [
          /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ i("h4", { children: G ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
              It,
              ie ? ` · ${ie}` : ""
            ] }),
            !G && (h != null && h.effectiveTtsModelId) ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
            !(h != null && h.effectiveTtsModelId) && !o ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: "No model pinned; the subscription's first TTS model is used." }) : null
          ] }),
          ce ? /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ i("h4", { children: "Override for this agent" }),
            /* @__PURE__ */ d("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ i("span", { children: "Model" }),
              /* @__PURE__ */ d(
                "select",
                {
                  className: "nexus-chat__select",
                  value: k,
                  disabled: U || !n,
                  onChange: (J) => {
                    T(J.target.value), H("");
                  },
                  children: [
                    /* @__PURE__ */ i("option", { value: "", children: "Use agent default" }),
                    x.map((J) => /* @__PURE__ */ i("option", { value: J.id, children: J.displayName || J.id }, J.id))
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
                  onChange: (J) => H(J.target.value),
                  children: [
                    /* @__PURE__ */ i("option", { value: "", children: "Model default" }),
                    me.map((J) => /* @__PURE__ */ i("option", { value: J.id, children: J.title }, J.id))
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
                  disabled: U || !n || !G,
                  onClick: () => void _e(),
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
              onClick: () => void re(),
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
function Zs(e) {
  return e instanceof Error ? e.message : e == null ? "" : String(e);
}
function ei({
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
  bypassFallback: f = !1,
  onFlushQueue: h,
  onCancelQueue: b,
  onQueued: x,
  onNexusReply: y,
  onTransportFailure: p,
  modelOverride: N,
  reasoningEffort: g = null,
  reasoningLevels: S = null,
  onReasoningEffort: v,
  autoVoice: _ = !1,
  onToggleAutoVoice: k,
  autoSpeak: T = !0,
  ttsEnabled: q = !0,
  idleTimeoutMs: H,
  speakFallback: U = null,
  chunkingConfig: w,
  voiceInterruptPolicy: P = "skip_current",
  textScaleDelta: R = 0,
  onTextScaleDelta: O,
  dictationEnabled: L = !0,
  dictationMethod: A = "phone",
  sttModelId: $ = null,
  sttLive: K = !1,
  grantMissing: z = !1,
  dictationNote: ce = null,
  commandClient: G,
  onOpenFile: se,
  callsEnabled: ie = !0,
  onRegisterDraftSetter: me
}) {
  var pt, gt, qt;
  const [ye, _e] = I(""), [re, ut] = I([]), [It, J] = I(null), [Ce, ke] = I(null), [Ue, tt] = I("idle"), we = Y(null), Te = Y(null), Zt = Y(null), bt = Y({
    agentId: null,
    virtualEmployeeId: null
  }), Tt = Y(P);
  Tt.current = P;
  const nt = Y(null), $e = Y(null), Ae = Y(null);
  W(() => {
    if (me)
      return me((E) => {
        _e((V) => Co(V, E));
      }), () => me(null);
  }, [me]), W(() => {
    const E = Zt.current;
    E && (E.style.height = "auto", E.style.height = `${Math.min(E.scrollHeight, 160)}px`);
  }, [ye]);
  const de = pe(() => {
    if (It == null) return [];
    const E = It.toLowerCase();
    return t.filter((V) => V.name.toLowerCase().includes(E)).slice(0, 8);
  }, [t, It]), ze = (E) => {
    const V = E.match(/@([^\s@[]*)$/);
    J(V ? V[1] : null);
  }, Be = ae(async (E = !1) => {
    var ot;
    const V = ye.trim();
    if (!V && !re.length) return;
    const fe = Yc(V).cleanText || V, ve = (lt, ct, Je) => {
      o.enqueue({
        threadKey: l,
        text: fe,
        attachmentRefs: re,
        modelOverride: N || void 0,
        reasoningEffort: g,
        localTurnId: Je,
        hold: lt,
        ...ct ? { lastError: ct } : {}
      }) && (Je && e.discardLocalUnsentTurns([Je]), _e(""), ut([]), x == null || x());
    };
    if (a && !E) {
      ve("streaming");
      return;
    }
    let Ee;
    try {
      _ && ((ot = nt.current) == null || ot.interrupt()), Ee = await e.sendMessage(fe, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: re.length ? re : void 0,
        ...N ? { modelOverride: N } : {},
        ...g ? { reasoningEffort: g } : {},
        ...f ? { bypassFallback: !0 } : {},
        ..._ ? { voiceMode: !0 } : {},
        ...E ? { deliveryMode: "steer" } : {}
      });
    } catch (lt) {
      Ee = { ok: !1, code: "exception", message: lt instanceof Error ? lt.message : "Nexus could not be reached. Try again shortly." };
    }
    if (Ee.ok) {
      _e(""), ut([]), Ee.transport !== "fallback" && (y == null || y());
      return;
    }
    if (!Jc({ code: Ee.code, message: Ee.message })) return;
    const Ke = Ee.localTurnId || Xc(e.getState().turns);
    ve("unreachable", Ee.message, Ke), p == null || p();
  }, [
    f,
    e,
    r,
    n,
    N,
    y,
    x,
    p,
    re,
    g,
    o,
    a,
    ye,
    l
  ]), j = async (E) => {
    if (!(E != null && E.length)) return;
    ke(null);
    const V = nu("conversation", {
      conversationId: n || void 0
    }), X = [];
    for (const fe of Array.from(E))
      try {
        const ve = await e.uploadAttachment(fe, V);
        ve != null && ve.descriptor && X.push(ve.descriptor);
      } catch (ve) {
        ke(ve instanceof Error ? ve.message : String(ve));
      }
    ut((fe) => [...fe, ...X]), we.current && (we.current.value = "");
  }, te = (E) => {
    const V = `@[${E.name}](${E.id}) `;
    _e((X) => X.replace(/@([^\s@[]*)$/, V)), J(null);
  }, rt = ae((E) => {
    const V = E.trim();
    V && _e((X) => X ? `${X} ${V}` : V);
  }, []), Ve = ae(async () => {
    if (!$e.current) {
      if (z) {
        ke("Sign in with Nexus to chat.");
        return;
      }
      Ae.current = null, ke(null), tt("recording");
      try {
        if (A === "phone" && (sa() || To()))
          if (sa()) {
            const V = Zd(typeof navigator < "u" ? navigator.language : "en-US");
            $e.current = {
              cancel: () => V.abort(),
              finish: async (X) => {
                if (!X) {
                  V.abort();
                  return;
                }
                const fe = V.stop();
                rt(fe);
                const ve = Or({
                  liveText: fe,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: V.error()
                });
                if (ve.action === "fail") throw new Rt(ve.code);
              }
            };
          } else {
            const V = `stt_${Date.now()}`, X = eh(V);
            X.catch((fe) => {
              console.warn("anx.chat.dictation native speech ended", fe);
            }), $e.current = {
              cancel: () => Js(V),
              finish: async (fe) => {
                if (!fe) {
                  Js(V);
                  return;
                }
                th(V);
                const ve = await X;
                rt(ve);
                const Ee = Or({
                  liveText: ve,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1
                });
                if (Ee.action === "fail") throw new Rt(Ee.code);
              }
            };
          }
        else {
          if (A === "phone")
            throw new Rt("speech-unavailable", { message: ce });
          {
            let V = "", X = null;
            if (K && G && $ && A !== "direct") {
              const ve = await Qc(G, { modelId: $ }), Ee = Array.isArray(ve.endpoints) ? ve.endpoints[0] : null;
              ve.token && Ee && (X = Zc({
                wsUrl: Ee,
                token: ve.token,
                modelId: ve.modelId || $,
                onPartial: (Ke) => {
                  V = Ke;
                },
                onFinal: (Ke) => {
                  V = `${V} ${Ke}`.trim();
                }
              }));
            }
            const fe = await ah({
              onChunk: X ? (ve) => X == null ? void 0 : X.send(ve) : void 0
            });
            $e.current = {
              cancel: () => {
                fe.cancel(), X == null || X.close();
              },
              finish: async (ve) => {
                var ct;
                if (!ve) {
                  fe.cancel(), X == null || X.close();
                  return;
                }
                const Ee = fe.elapsedMs(), Ke = await fe.stop();
                X == null || X.close();
                const ot = Or({
                  liveText: V,
                  blobBytes: Ke.size,
                  captureMs: Ee,
                  rail: A === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(G && $)
                });
                if (ot.action === "fail")
                  throw new Rt(
                    ot.code,
                    ot.code === "no-speech-model" ? { message: ce } : {}
                  );
                if (ot.action === "insert") {
                  rt(ot.text);
                  return;
                }
                if (ot.action === "send-audio") {
                  const Je = await sh(Ke, "voice-message.webm"), Oe = await e.sendMessage("Voice message", {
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
                tt("working");
                let lt;
                try {
                  lt = await eu(G, {
                    modelId: $,
                    audioBlob: Ke
                  });
                } catch (Je) {
                  const Oe = Zs(Je);
                  throw console.warn("anx.chat.dictation transcribe failed", Oe), new Rt(tu(Je));
                }
                if (!((ct = lt.text) != null && ct.trim())) throw new Rt("no-transcript");
                rt(lt.text);
              }
            };
          }
        }
        const E = Ae.current;
        if (E && $e.current) {
          const V = $e.current;
          $e.current = null, await V.finish(E === "commit"), tt("idle");
        }
      } catch (E) {
        $e.current = null, tt("idle");
        const V = Zs(E) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", V), ke(V);
      }
    }
  }, [
    rt,
    e,
    G,
    r,
    n,
    A,
    ce,
    z,
    N,
    g,
    K,
    $
  ]), xe = ae(async (E) => {
    const V = $e.current;
    if ($e.current = null, !V) {
      Ae.current = E ? "commit" : "cancel", tt("idle");
      return;
    }
    tt(E ? "working" : "idle");
    try {
      await V.finish(E);
    } catch (X) {
      const fe = X instanceof Error ? X.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", fe), ke(fe);
    } finally {
      tt("idle");
    }
  }, []), Ft = (E) => {
    if (E.button === 0) {
      E.preventDefault();
      try {
        E.currentTarget.setPointerCapture(E.pointerId);
      } catch {
      }
      Ve();
    }
  }, At = (E) => {
    if (Ue !== "recording" && Ue !== "cancel") return;
    const V = E.currentTarget.getBoundingClientRect(), X = Gs(V, E.clientX, E.clientY);
    tt(X ? "cancel" : "recording");
  }, ue = (E) => {
    const V = E.currentTarget.getBoundingClientRect(), X = Gs(V, E.clientX, E.clientY);
    xe(Hd({ leftTarget: X }) === "commit");
  }, F = vo(e), [Ct, at] = I(!1), [st, Lt] = I(!1), be = Xd(F.calls, e.getVoiceSurface()), Re = Ys(t, r);
  bt.current = {
    agentId: (Re == null ? void 0 : Re.agentId) ?? r ?? null,
    virtualEmployeeId: (Re == null ? void 0 : Re.virtualEmployeeId) ?? null
  };
  const Mt = Y(U);
  Mt.current = U;
  const je = Bo({
    conversationId: n ?? null,
    agentId: (Re == null ? void 0 : Re.agentId) ?? r ?? null,
    createController: (E) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const V = bt.current, X = Mt.current;
      return e.createSpeakTurn({
        agentId: E,
        virtualAgentId: (V == null ? void 0 : V.virtualEmployeeId) ?? null,
        fallbackModelId: (X == null ? void 0 : X.modelId) ?? null,
        fallbackVoiceId: (X == null ? void 0 : X.voiceId) ?? null,
        fallbackVoiceSampleRef: (X == null ? void 0 : X.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (X == null ? void 0 : X.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => Tt.current,
    turns: F.turns,
    streaming: !!a,
    autoVoice: _,
    enabled: T,
    idleTimeoutMs: H,
    chunkingConfig: w
  });
  nt.current = je;
  const dt = ae(
    async (E) => {
      if (at(!1), !ie) return;
      const V = Ys(t, r);
      if (!V) {
        const X = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), ke(X);
        return;
      }
      ke(null);
      try {
        E === "browser" ? await e.startBrowserCall({
          agentId: V.agentId,
          conversationId: n || void 0,
          virtualAgentId: V.virtualEmployeeId
        }) : E === "phone" ? await e.createOutboundCall({
          agentId: V.agentId,
          conversationId: n || void 0,
          virtualAgentId: V.virtualEmployeeId
        }) : await e.prepareInboundCall(V.agentId);
      } catch (X) {
        const fe = X instanceof Error ? X.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: E, message: fe }), ke(fe);
      }
    },
    [ie, e, r, t, n]
  ), kt = ae(async () => {
    at(!1);
    const E = be.agentId, V = be.callSid;
    if (!(!E || !V)) {
      ke(null);
      try {
        await e.endCall({ agentId: E, callSid: V });
      } catch (X) {
        const fe = X instanceof Error ? X.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: fe }), ke(fe);
      }
    }
  }, [be.agentId, be.callSid, e]), it = {
    attachments: {
      pending: re.map((E, V) => ({ name: Gd(E, V) })),
      pick: () => {
        var E;
        return (E = we.current) == null ? void 0 : E.click();
      },
      remove: (E) => ut((V) => V.filter((X, fe) => fe !== E))
    },
    dictation: {
      phase: Ue,
      note: ce,
      onPointerDown: Ft,
      onPointerMove: At,
      onPointerUp: ue,
      onPointerCancel: () => void xe(!1)
    },
    call: {
      supported: !!(ie && Re),
      active: be.active,
      status: be.status,
      toMasked: be.toMasked,
      dialIn: be.dialIn,
      start: dt,
      end: kt
    },
    error: Ce || be.error
  }, vt = u > 0 ? /* @__PURE__ */ d("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ i("span", { children: c || `${u} queued message${u > 1 ? "s" : ""}` }),
    /* @__PURE__ */ d("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => h == null ? void 0 : h(), children: "Retry" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => b == null ? void 0 : b(), children: "Cancel" })
    ] })
  ] }) : null, De = /* @__PURE__ */ i(
    "input",
    {
      ref: we,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (E) => void j(E.target.files)
    }
  );
  if (s != null && s.composer) {
    const E = s.composer;
    return /* @__PURE__ */ d("div", { className: "nexus-chat__composer", children: [
      vt,
      /* @__PURE__ */ i(
        E,
        {
          chat: e,
          text: ye,
          setText: _e,
          send: Be,
          streaming: a,
          controls: it
        }
      ),
      De
    ] });
  }
  return /* @__PURE__ */ d("div", { className: "nexus-chat__composer", children: [
    vt,
    re.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__strip", children: re.map((E, V) => {
      const X = E.filename || "attachment", fe = E.kind === "entity" ? E.previewUrl || E.url || E.downloadUrl || null : E.kind === "inline" ? `data:${E.mimeType};base64,${E.dataBase64}` : null;
      return /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => se == null ? void 0 : se({
            id: E.kind === "entity" ? E.ref : `pending-${V}`,
            name: X,
            mimeType: "mimeType" in E ? E.mimeType : null,
            url: fe
          }),
          children: X
        },
        V
      );
    }) }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__composer-wrap", children: [
      de.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__mention-menu", role: "listbox", children: de.map((E) => /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          className: "nexus-chat__mention-item",
          onClick: () => te(E),
          children: [
            "@",
            E.name
          ]
        },
        E.id
      )) }) : null,
      Ue === "recording" || Ue === "cancel" ? /* @__PURE__ */ i("div", { className: "nexus-chat__record", role: "status", children: Ue === "cancel" ? "Release to cancel" : "Recording… release to insert, slide off to cancel" }) : null,
      /* @__PURE__ */ d("div", { className: "nexus-chat__composer-box", children: [
        /* @__PURE__ */ i(
          "textarea",
          {
            ref: Zt,
            className: "nexus-chat__input",
            value: ye,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (E) => {
              _e(E.target.value), ze(E.target.value);
            },
            onKeyDown: (E) => {
              E.key === "Enter" && !E.shiftKey && (E.preventDefault(), Be(E.metaKey || E.ctrlKey));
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
                  var E;
                  return (E = we.current) == null ? void 0 : E.click();
                },
                "aria-label": "Attach files",
                title: "Attach files",
                children: /* @__PURE__ */ i(ih, {})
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
                onPointerMove: At,
                onPointerUp: ue,
                onPointerCancel: () => void xe(!1),
                onContextMenu: (E) => E.preventDefault(),
                children: /* @__PURE__ */ i(Mo, {})
              }
            ) : null,
            ie ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${be.active ? " is-on" : ""}`,
                "aria-label": be.active ? "End call" : "Call",
                title: be.active ? "End call" : "Call",
                "aria-expanded": Ct,
                disabled: !it.call.supported && !be.active,
                onClick: () => {
                  if (be.active) {
                    kt();
                    return;
                  }
                  at((E) => !E);
                },
                children: /* @__PURE__ */ i(Eo, {})
              }
            ) : null,
            q ? /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${_ ? " is-on" : ""}${je.speaking ? " is-speaking" : ""}${_ && je.standby ? " is-standby" : ""}`,
                "aria-pressed": _ ? "true" : "false",
                "aria-label": `Auto voice: ${_ ? "on" : "off"}`,
                title: _ ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  _ && je.cancel(), k == null || k();
                },
                children: [
                  /* @__PURE__ */ i(ia, {}),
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
                onClick: () => Lt(!0),
                children: /* @__PURE__ */ i(Ro, {})
              }
            ) : null,
            O ? /* @__PURE__ */ d(Qt, { children: [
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
            S && S.length && v ? /* @__PURE__ */ i(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: g ?? "",
                onChange: (E) => v(E.target.value),
                children: S.map((E) => /* @__PURE__ */ i("option", { value: E, children: ir(E) }, E))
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
                  ke(null), e.cancelConversation({ conversationId: n }).catch((E) => ke(E instanceof Error ? E.message : String(E)));
                },
                children: /* @__PURE__ */ i(lh, {})
              }
            ) : null,
            /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": a ? "Queue message" : "Send message",
                title: a ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !ye.trim() && !re.length,
                onClick: () => void Be(),
                children: a ? /* @__PURE__ */ i(oh, {}) : /* @__PURE__ */ i(Xs, {})
              }
            ),
            a && (ye.trim() || re.length) ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void Be(!0),
                children: /* @__PURE__ */ i(Xs, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (pt = be.dialIn) != null && pt.phone || (gt = be.dialIn) != null && gt.accessCode ? /* @__PURE__ */ d("div", { className: "nexus-chat__call-detail", role: "status", children: [
        be.dialIn.phone ? `Dial ${be.dialIn.phone}` : "Dial in",
        be.dialIn.accessCode ? ` · code ${be.dialIn.accessCode}` : ""
      ] }) : null,
      be.active && be.toMasked ? /* @__PURE__ */ i("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${be.toMasked}` }) : null,
      Ct && ie ? /* @__PURE__ */ d("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void dt("browser"), children: "Browser call" }),
        /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void dt("phone"), children: "Call my phone" }),
        /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void dt("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    Ce || be.error ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: Ce || be.error }) : null,
    /* @__PURE__ */ i(
      Do,
      {
        open: st,
        onClose: () => Lt(!1),
        client: G ?? null,
        agentId: (Re == null ? void 0 : Re.agentId) ?? r ?? null,
        virtualAgentId: (Re == null ? void 0 : Re.virtualEmployeeId) ?? null,
        agentName: ((qt = t.find((E) => E.id === r)) == null ? void 0 : qt.name) ?? null,
        fallbackModelId: (U == null ? void 0 : U.modelId) ?? null,
        fallbackVoiceId: (U == null ? void 0 : U.voiceId) ?? null,
        fallbackVoiceSampleRef: (U == null ? void 0 : U.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (U == null ? void 0 : U.voiceSampleTranscript) ?? null
      }
    ),
    De
  ] });
}
var Tn = {}, xh = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, Oo = {}, mt = {};
let ka;
const Ih = [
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
  return Ih[t];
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
  ka = t;
};
mt.isKanjiModeEnabled = function() {
  return typeof ka < "u";
};
mt.toSJIS = function(t) {
  return ka(t);
};
var _r = {};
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
})(_r);
function jo() {
  this.buffer = [], this.length = 0;
}
jo.prototype = {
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
var Ch = jo;
function An(e) {
  if (!e || e < 1)
    throw new Error("BitMatrix size must be defined and greater than 0");
  this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e);
}
An.prototype.set = function(e, t, n, r) {
  const a = e * this.size + t;
  this.data[a] = n, r && (this.reservedBit[a] = !0);
};
An.prototype.get = function(e, t) {
  return this.data[e * this.size + t];
};
An.prototype.xor = function(e, t, n) {
  this.data[e * this.size + t] ^= n;
};
An.prototype.isReserved = function(e, t) {
  return this.reservedBit[e * this.size + t];
};
var kh = An, Fo = {};
(function(e) {
  const t = mt.getSymbolSize;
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
})(Fo);
var qo = {};
const wh = mt.getSymbolSize, ti = 7;
qo.getPositions = function(t) {
  const n = wh(t);
  return [
    // top-left
    [0, 0],
    // top-right
    [n - ti, 0],
    // bottom-left
    [0, n - ti]
  ];
};
var Wo = {};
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
    let o = 0, l = 0, c = 0, u = null, f = null;
    for (let h = 0; h < s; h++) {
      l = c = 0, u = f = null;
      for (let b = 0; b < s; b++) {
        let x = a.get(h, b);
        x === u ? l++ : (l >= 5 && (o += t.N1 + (l - 5)), u = x, l = 1), x = a.get(b, h), x === f ? c++ : (c >= 5 && (o += t.N1 + (c - 5)), f = x, c = 1);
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
      for (let f = 0; f < s; f++)
        l = l << 1 & 2047 | a.get(u, f), f >= 10 && (l === 1488 || l === 93) && o++, c = c << 1 & 2047 | a.get(f, u), f >= 10 && (c === 1488 || c === 93) && o++;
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
      const f = e.getPenaltyN1(a) + e.getPenaltyN2(a) + e.getPenaltyN3(a) + e.getPenaltyN4(a);
      e.applyMask(u, a), f < c && (c = f, l = u);
    }
    return l;
  };
})(Wo);
var xr = {};
const Ot = _r, tr = [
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
], nr = [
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
xr.getBlocksCount = function(t, n) {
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
xr.getTotalCodewordsCount = function(t, n) {
  switch (n) {
    case Ot.L:
      return nr[(t - 1) * 4 + 0];
    case Ot.M:
      return nr[(t - 1) * 4 + 1];
    case Ot.Q:
      return nr[(t - 1) * 4 + 2];
    case Ot.H:
      return nr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
var Ho = {}, Ir = {};
const Nn = new Uint8Array(512), dr = new Uint8Array(256);
(function() {
  let t = 1;
  for (let n = 0; n < 255; n++)
    Nn[n] = t, dr[t] = n, t <<= 1, t & 256 && (t ^= 285);
  for (let n = 255; n < 512; n++)
    Nn[n] = Nn[n - 255];
})();
Ir.log = function(t) {
  if (t < 1) throw new Error("log(" + t + ")");
  return dr[t];
};
Ir.exp = function(t) {
  return Nn[t];
};
Ir.mul = function(t, n) {
  return t === 0 || n === 0 ? 0 : Nn[dr[t] + dr[n]];
};
(function(e) {
  const t = Ir;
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
})(Ho);
const zo = Ho;
function wa(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
wa.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = zo.generateECPolynomial(this.degree);
};
wa.prototype.encode = function(t) {
  if (!this.genPoly)
    throw new Error("Encoder not initialized");
  const n = new Uint8Array(t.length + this.degree);
  n.set(t);
  const r = zo.mod(n, this.genPoly), a = this.degree - r.length;
  if (a > 0) {
    const s = new Uint8Array(this.degree);
    return s.set(r, a), s;
  }
  return r;
};
var Nh = wa, Vo = {}, jt = {}, Na = {};
Na.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var St = {};
const Ko = "[0-9]+", Sh = "[A-Z $%*+\\-./:]+";
let Sn = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
Sn = Sn.replace(/u/g, "\\u");
const Th = "(?:(?![A-Z0-9 $%*+\\-./:]|" + Sn + `)(?:.|[\r
]))+`;
St.KANJI = new RegExp(Sn, "g");
St.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
St.BYTE = new RegExp(Th, "g");
St.NUMERIC = new RegExp(Ko, "g");
St.ALPHANUMERIC = new RegExp(Sh, "g");
const Ah = new RegExp("^" + Sn + "$"), Mh = new RegExp("^" + Ko + "$"), Eh = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
St.testKanji = function(t) {
  return Ah.test(t);
};
St.testNumeric = function(t) {
  return Mh.test(t);
};
St.testAlphanumeric = function(t) {
  return Eh.test(t);
};
(function(e) {
  const t = Na, n = St;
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
})(jt);
(function(e) {
  const t = mt, n = xr, r = _r, a = jt, s = Na, o = 7973, l = t.getBCHDigit(o);
  function c(b, x, y) {
    for (let p = 1; p <= 40; p++)
      if (x <= e.getCapacity(p, y, b))
        return p;
  }
  function u(b, x) {
    return a.getCharCountIndicator(b, x) + 4;
  }
  function f(b, x) {
    let y = 0;
    return b.forEach(function(p) {
      const N = u(p.mode, x);
      y += N + p.getBitsLength();
    }), y;
  }
  function h(b, x) {
    for (let y = 1; y <= 40; y++)
      if (f(b, y) <= e.getCapacity(y, x, a.MIXED))
        return y;
  }
  e.from = function(x, y) {
    return s.isValid(x) ? parseInt(x, 10) : y;
  }, e.getCapacity = function(x, y, p) {
    if (!s.isValid(x))
      throw new Error("Invalid QR Code version");
    typeof p > "u" && (p = a.BYTE);
    const N = t.getSymbolTotalCodewords(x), g = n.getTotalCodewordsCount(x, y), S = (N - g) * 8;
    if (p === a.MIXED) return S;
    const v = S - u(p, x);
    switch (p) {
      case a.NUMERIC:
        return Math.floor(v / 10 * 3);
      case a.ALPHANUMERIC:
        return Math.floor(v / 11 * 2);
      case a.KANJI:
        return Math.floor(v / 13);
      case a.BYTE:
      default:
        return Math.floor(v / 8);
    }
  }, e.getBestVersionForData = function(x, y) {
    let p;
    const N = r.from(y, r.M);
    if (Array.isArray(x)) {
      if (x.length > 1)
        return h(x, N);
      if (x.length === 0)
        return 1;
      p = x[0];
    } else
      p = x;
    return c(p.mode, p.getLength(), N);
  }, e.getEncodedBits = function(x) {
    if (!s.isValid(x) || x < 7)
      throw new Error("Invalid QR Code version");
    let y = x << 12;
    for (; t.getBCHDigit(y) - l >= 0; )
      y ^= o << t.getBCHDigit(y) - l;
    return x << 12 | y;
  };
})(Vo);
var Go = {};
const oa = mt, Yo = 1335, Rh = 21522, ni = oa.getBCHDigit(Yo);
Go.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; oa.getBCHDigit(a) - ni >= 0; )
    a ^= Yo << oa.getBCHDigit(a) - ni;
  return (r << 10 | a) ^ Rh;
};
var Jo = {};
const Ph = jt;
function un(e) {
  this.mode = Ph.NUMERIC, this.data = e.toString();
}
un.getBitsLength = function(t) {
  return 10 * Math.floor(t / 3) + (t % 3 ? t % 3 * 3 + 1 : 0);
};
un.prototype.getLength = function() {
  return this.data.length;
};
un.prototype.getBitsLength = function() {
  return un.getBitsLength(this.data.length);
};
un.prototype.write = function(t) {
  let n, r, a;
  for (n = 0; n + 3 <= this.data.length; n += 3)
    r = this.data.substr(n, 3), a = parseInt(r, 10), t.put(a, 10);
  const s = this.data.length - n;
  s > 0 && (r = this.data.substr(n), a = parseInt(r, 10), t.put(a, s * 3 + 1));
};
var Lh = un;
const Uh = jt, Wr = [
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
function dn(e) {
  this.mode = Uh.ALPHANUMERIC, this.data = e;
}
dn.getBitsLength = function(t) {
  return 11 * Math.floor(t / 2) + 6 * (t % 2);
};
dn.prototype.getLength = function() {
  return this.data.length;
};
dn.prototype.getBitsLength = function() {
  return dn.getBitsLength(this.data.length);
};
dn.prototype.write = function(t) {
  let n;
  for (n = 0; n + 2 <= this.data.length; n += 2) {
    let r = Wr.indexOf(this.data[n]) * 45;
    r += Wr.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(Wr.indexOf(this.data[n]), 6);
};
var $h = dn;
const Bh = jt;
function hn(e) {
  this.mode = Bh.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
}
hn.getBitsLength = function(t) {
  return t * 8;
};
hn.prototype.getLength = function() {
  return this.data.length;
};
hn.prototype.getBitsLength = function() {
  return hn.getBitsLength(this.data.length);
};
hn.prototype.write = function(e) {
  for (let t = 0, n = this.data.length; t < n; t++)
    e.put(this.data[t], 8);
};
var Dh = hn;
const Oh = jt, jh = mt;
function fn(e) {
  this.mode = Oh.KANJI, this.data = e;
}
fn.getBitsLength = function(t) {
  return t * 13;
};
fn.prototype.getLength = function() {
  return this.data.length;
};
fn.prototype.getBitsLength = function() {
  return fn.getBitsLength(this.data.length);
};
fn.prototype.write = function(e) {
  let t;
  for (t = 0; t < this.data.length; t++) {
    let n = jh.toSJIS(this.data[t]);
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
var Fh = fn, Xo = { exports: {} };
(function(e) {
  var t = {
    single_source_shortest_paths: function(n, r, a) {
      var s = {}, o = {};
      o[r] = 0;
      var l = t.PriorityQueue.make();
      l.push(r, 0);
      for (var c, u, f, h, b, x, y, p, N; !l.empty(); ) {
        c = l.pop(), u = c.value, h = c.cost, b = n[u] || {};
        for (f in b)
          b.hasOwnProperty(f) && (x = b[f], y = h + x, p = o[f], N = typeof o[f] > "u", (N || p > y) && (o[f] = y, l.push(f, y), s[f] = u));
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
})(Xo);
var qh = Xo.exports;
(function(e) {
  const t = jt, n = Lh, r = $h, a = Dh, s = Fh, o = St, l = mt, c = qh;
  function u(g) {
    return unescape(encodeURIComponent(g)).length;
  }
  function f(g, S, v) {
    const _ = [];
    let k;
    for (; (k = g.exec(v)) !== null; )
      _.push({
        data: k[0],
        index: k.index,
        mode: S,
        length: k[0].length
      });
    return _;
  }
  function h(g) {
    const S = f(o.NUMERIC, t.NUMERIC, g), v = f(o.ALPHANUMERIC, t.ALPHANUMERIC, g);
    let _, k;
    return l.isKanjiModeEnabled() ? (_ = f(o.BYTE, t.BYTE, g), k = f(o.KANJI, t.KANJI, g)) : (_ = f(o.BYTE_KANJI, t.BYTE, g), k = []), S.concat(v, _, k).sort(function(q, H) {
      return q.index - H.index;
    }).map(function(q) {
      return {
        data: q.data,
        mode: q.mode,
        length: q.length
      };
    });
  }
  function b(g, S) {
    switch (S) {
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
  function x(g) {
    return g.reduce(function(S, v) {
      const _ = S.length - 1 >= 0 ? S[S.length - 1] : null;
      return _ && _.mode === v.mode ? (S[S.length - 1].data += v.data, S) : (S.push(v), S);
    }, []);
  }
  function y(g) {
    const S = [];
    for (let v = 0; v < g.length; v++) {
      const _ = g[v];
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
    const v = {}, _ = { start: {} };
    let k = ["start"];
    for (let T = 0; T < g.length; T++) {
      const q = g[T], H = [];
      for (let U = 0; U < q.length; U++) {
        const w = q[U], P = "" + T + U;
        H.push(P), v[P] = { node: w, lastCount: 0 }, _[P] = {};
        for (let R = 0; R < k.length; R++) {
          const O = k[R];
          v[O] && v[O].node.mode === w.mode ? (_[O][P] = b(v[O].lastCount + w.length, w.mode) - b(v[O].lastCount, w.mode), v[O].lastCount += w.length) : (v[O] && (v[O].lastCount = w.length), _[O][P] = b(w.length, w.mode) + 4 + t.getCharCountIndicator(w.mode, S));
        }
      }
      k = H;
    }
    for (let T = 0; T < k.length; T++)
      _[k[T]].end = 0;
    return { map: _, table: v };
  }
  function N(g, S) {
    let v;
    const _ = t.getBestModeForData(g);
    if (v = t.from(S, _), v !== t.BYTE && v.bit < _.bit)
      throw new Error('"' + g + '" cannot be encoded with mode ' + t.toString(v) + `.
 Suggested mode is: ` + t.toString(_));
    switch (v === t.KANJI && !l.isKanjiModeEnabled() && (v = t.BYTE), v) {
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
  e.fromArray = function(S) {
    return S.reduce(function(v, _) {
      return typeof _ == "string" ? v.push(N(_, null)) : _.data && v.push(N(_.data, _.mode)), v;
    }, []);
  }, e.fromString = function(S, v) {
    const _ = h(S, l.isKanjiModeEnabled()), k = y(_), T = p(k, v), q = c.find_path(T.map, "start", "end"), H = [];
    for (let U = 1; U < q.length - 1; U++)
      H.push(T.table[q[U]].node);
    return e.fromArray(x(H));
  }, e.rawSplit = function(S) {
    return e.fromArray(
      h(S, l.isKanjiModeEnabled())
    );
  };
})(Jo);
const Cr = mt, Hr = _r, Wh = Ch, Hh = kh, zh = Fo, Vh = qo, la = Wo, ca = xr, Kh = Nh, hr = Vo, Gh = Go, Yh = jt, zr = Jo;
function Jh(e, t) {
  const n = e.size, r = Vh.getPositions(t);
  for (let a = 0; a < r.length; a++) {
    const s = r[a][0], o = r[a][1];
    for (let l = -1; l <= 7; l++)
      if (!(s + l <= -1 || n <= s + l))
        for (let c = -1; c <= 7; c++)
          o + c <= -1 || n <= o + c || (l >= 0 && l <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && c >= 2 && c <= 4 ? e.set(s + l, o + c, !0, !0) : e.set(s + l, o + c, !1, !0));
  }
}
function Xh(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function Qh(e, t) {
  const n = zh.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const a = n[r][0], s = n[r][1];
    for (let o = -2; o <= 2; o++)
      for (let l = -2; l <= 2; l++)
        o === -2 || o === 2 || l === -2 || l === 2 || o === 0 && l === 0 ? e.set(a + o, s + l, !0, !0) : e.set(a + o, s + l, !1, !0);
  }
}
function Zh(e, t) {
  const n = e.size, r = hr.getEncodedBits(t);
  let a, s, o;
  for (let l = 0; l < 18; l++)
    a = Math.floor(l / 3), s = l % 3 + n - 8 - 3, o = (r >> l & 1) === 1, e.set(a, s, o, !0), e.set(s, a, o, !0);
}
function Vr(e, t, n) {
  const r = e.size, a = Gh.getEncodedBits(t, n);
  let s, o;
  for (s = 0; s < 15; s++)
    o = (a >> s & 1) === 1, s < 6 ? e.set(s, 8, o, !0) : s < 8 ? e.set(s + 1, 8, o, !0) : e.set(r - 15 + s, 8, o, !0), s < 8 ? e.set(8, r - s - 1, o, !0) : s < 9 ? e.set(8, 15 - s - 1 + 1, o, !0) : e.set(8, 15 - s - 1, o, !0);
  e.set(r - 8, 8, 1, !0);
}
function ef(e, t) {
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
function tf(e, t, n) {
  const r = new Wh();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), Yh.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const a = Cr.getSymbolTotalCodewords(e), s = ca.getTotalCodewordsCount(e, t), o = (a - s) * 8;
  for (r.getLengthInBits() + 4 <= o && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const l = (o - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return nf(r, e, t);
}
function nf(e, t, n) {
  const r = Cr.getSymbolTotalCodewords(t), a = ca.getTotalCodewordsCount(t, n), s = r - a, o = ca.getBlocksCount(t, n), l = r % o, c = o - l, u = Math.floor(r / o), f = Math.floor(s / o), h = f + 1, b = u - f, x = new Kh(b);
  let y = 0;
  const p = new Array(o), N = new Array(o);
  let g = 0;
  const S = new Uint8Array(e.buffer);
  for (let q = 0; q < o; q++) {
    const H = q < c ? f : h;
    p[q] = S.slice(y, y + H), N[q] = x.encode(p[q]), y += H, g = Math.max(g, H);
  }
  const v = new Uint8Array(r);
  let _ = 0, k, T;
  for (k = 0; k < g; k++)
    for (T = 0; T < o; T++)
      k < p[T].length && (v[_++] = p[T][k]);
  for (k = 0; k < b; k++)
    for (T = 0; T < o; T++)
      v[_++] = N[T][k];
  return v;
}
function rf(e, t, n, r) {
  let a;
  if (Array.isArray(e))
    a = zr.fromArray(e);
  else if (typeof e == "string") {
    let u = t;
    if (!u) {
      const f = zr.rawSplit(e);
      u = hr.getBestVersionForData(f, n);
    }
    a = zr.fromString(e, u || 40);
  } else
    throw new Error("Invalid data");
  const s = hr.getBestVersionForData(a, n);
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
  const o = tf(t, n, a), l = Cr.getSymbolSize(t), c = new Hh(l);
  return Jh(c, t), Xh(c), Qh(c, t), Vr(c, n, 0), t >= 7 && Zh(c, t), ef(c, o), isNaN(r) && (r = la.getBestMask(
    c,
    Vr.bind(null, c, n)
  )), la.applyMask(r, c), Vr(c, n, r), {
    modules: c,
    version: t,
    errorCorrectionLevel: n,
    maskPattern: r,
    segments: a
  };
}
Oo.create = function(t, n) {
  if (typeof t > "u" || t === "")
    throw new Error("No input text");
  let r = Hr.M, a, s;
  return typeof n < "u" && (r = Hr.from(n.errorCorrectionLevel, Hr.M), a = hr.from(n.version), s = la.from(n.maskPattern), n.toSJISFunc && Cr.setToSJISFunction(n.toSJISFunc)), rf(t, a, r, s);
};
var Qo = {}, Sa = {};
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
    const o = a.modules.size, l = a.modules.data, c = e.getScale(o, s), u = Math.floor((o + s.margin * 2) * c), f = s.margin * c, h = [s.color.light, s.color.dark];
    for (let b = 0; b < u; b++)
      for (let x = 0; x < u; x++) {
        let y = (b * u + x) * 4, p = s.color.light;
        if (b >= f && x >= f && b < u - f && x < u - f) {
          const N = Math.floor((b - f) / c), g = Math.floor((x - f) / c);
          p = h[l[N * o + g] ? 1 : 0];
        }
        r[y++] = p.r, r[y++] = p.g, r[y++] = p.b, r[y] = p.a;
      }
  };
})(Sa);
(function(e) {
  const t = Sa;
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
    const f = t.getImageWidth(s.modules.size, c), h = u.getContext("2d"), b = h.createImageData(f, f);
    return t.qrToImageData(b.data, s, c), n(h, u, f), h.putImageData(b, 0, 0), u;
  }, e.renderToDataURL = function(s, o, l) {
    let c = l;
    typeof c > "u" && (!o || !o.getContext) && (c = o, o = void 0), c || (c = {});
    const u = e.render(s, o, c), f = c.type || "image/png", h = c.rendererOpts || {};
    return u.toDataURL(f, h.quality);
  };
})(Qo);
var Zo = {};
const af = Sa;
function ri(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function Kr(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function sf(e, t, n) {
  let r = "", a = 0, s = !1, o = 0;
  for (let l = 0; l < e.length; l++) {
    const c = Math.floor(l % t), u = Math.floor(l / t);
    !c && !s && (s = !0), e[l] ? (o++, l > 0 && c > 0 && e[l - 1] || (r += s ? Kr("M", c + n, 0.5 + u + n) : Kr("m", a, 0), a = 0, s = !1), c + 1 < t && e[l + 1] || (r += Kr("h", o), o = 0)) : a++;
  }
  return r;
}
Zo.render = function(t, n, r) {
  const a = af.getOptions(n), s = t.modules.size, o = t.modules.data, l = s + a.margin * 2, c = a.color.light.a ? "<path " + ri(a.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", u = "<path " + ri(a.color.dark, "stroke") + ' d="' + sf(o, s, a.margin) + '"/>', f = 'viewBox="0 0 ' + l + " " + l + '"', b = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + f + ' shape-rendering="crispEdges">' + c + u + `</svg>
`;
  return typeof r == "function" && r(null, b), b;
};
const of = xh, ua = Oo, el = Qo, lf = Zo;
function Ta(e, t, n, r, a) {
  const s = [].slice.call(arguments, 1), o = s.length, l = typeof s[o - 1] == "function";
  if (!l && !of())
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
        const f = ua.create(n, r);
        c(e(f, t, r));
      } catch (f) {
        u(f);
      }
    });
  }
  try {
    const c = ua.create(n, r);
    a(null, e(c, t, r));
  } catch (c) {
    a(c);
  }
}
Tn.create = ua.create;
Tn.toCanvas = Ta.bind(null, el.render);
Tn.toDataURL = Ta.bind(null, el.renderToDataURL);
Tn.toString = Ta.bind(null, function(e, t, n) {
  return lf.render(e, n);
});
function cf({ presentation: e }) {
  const [t, n] = I(""), r = e.kind === "qr" ? e.url : "";
  return W(() => {
    let a = !1;
    if (n(""), !!r)
      return Tn.toDataURL(r, { margin: 1, width: 240, errorCorrectionLevel: "M" }).then((s) => {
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
function ai({
  gate: e,
  currencyExponent: t = 2,
  busy: n = !1,
  onSelectFunding: r,
  onRenew: a,
  onByok: s,
  surface: o = "browser"
}) {
  const l = ru(e, t), [c, u] = I(""), f = au({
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
    l.modalityGaps.map((b) => /* @__PURE__ */ i("p", { className: "nexus-funding-quick__gap", children: b }, b)),
    /* @__PURE__ */ d("div", { className: "nexus-funding-quick__actions", children: [
      l.showByo ? /* @__PURE__ */ i("button", { type: "button", disabled: n, onClick: () => r == null ? void 0 : r("byo"), children: "Use my subscription" }) : null,
      l.showByo && s ? /* @__PURE__ */ i("button", { type: "button", disabled: n, onClick: s, children: "Add my own key" }) : null,
      l.showResale ? /* @__PURE__ */ i("button", { type: "button", disabled: n, onClick: () => r == null ? void 0 : r("owner_resale"), children: "Buy a pass" }) : null,
      e.phase === "open" && e.reason === "expired" && a ? /* @__PURE__ */ i("button", { type: "button", disabled: n, onClick: a, children: "Renew" }) : null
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
          onChange: (b) => u(b.target.value),
          "aria-label": "Pass amount"
        }
      )
    ] }) : null,
    l.resalePrices.map((b) => /* @__PURE__ */ i("p", { className: "nexus-funding-quick__gap", children: b.label }, b.modality)),
    /* @__PURE__ */ i(cf, { presentation: f })
  ] });
}
function Gr(e) {
  return e && typeof e == "object" ? e : null;
}
function uf(e, t) {
  if (Array.isArray(e)) return e;
  const n = Gr(e);
  if (!n) return [];
  for (const a of t)
    if (Array.isArray(n[a])) return n[a];
  const r = Gr(n.data) || Gr(n.responseObject);
  if (!r) return [];
  for (const a of t)
    if (Array.isArray(r[a])) return r[a];
  return [];
}
function df(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function hf(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function He(e, t) {
  for (const n of t) {
    const r = e[n];
    if (typeof r == "string" && r.trim()) return r.trim();
  }
  return "";
}
function ff(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const Vg = su, mf = lu;
function tl(e) {
  return fo(e);
}
function pf(e, t) {
  const n = He(e, [
    "oneLineSummary",
    "lastMessagePreview",
    "summary",
    "lastMessage",
    "preview",
    "lastText"
  ]);
  return n && n !== t ? n : "";
}
function an(e) {
  var n;
  const t = e.trim().split(/\s+/).filter(Boolean);
  return t.length >= 2 ? (t[0][0] + t[1][0]).toUpperCase() : ((n = t[0]) == null ? void 0 : n.slice(0, 2).toUpperCase()) || "?";
}
function nl(e, t) {
  const n = He(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = df(e), a = tl(e), s = He(e, ["parentConversationId"]) || null, o = He(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: ou(e.ownerAttribution),
    orgId: He(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: He(e, ["roomId"]) || null,
    contactId: He(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: He(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: He(e, ["agentId"]) || null,
    title: a,
    summary: pf(e, a),
    messageCount: Yr(e, ["messageCount"]),
    avatarUrl: Nf(e),
    avatarName: He(e, ["agentName"]) || mf(e) || a,
    agentName: He(e, ["agentName"]) || null,
    kind: r,
    scope: He(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: ff(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: Yr(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: Yr(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: s,
    conversationRole: o === "primary" || o === "subagent" || o === "agent_run" || o === "notifications" ? o : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: gf(e.assetPresence),
    lastModelId: He(e, ["lastModelId"]) || null,
    lastPreferredHostingType: He(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: He(e, ["lastReasoningEffort"]) || null
  };
}
function Yr(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function gf(e) {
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
function yf(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function bf(e) {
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
function vf(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function mn(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function _f(e, t, n = {}) {
  return t.filter(
    (a) => mn(a) && a.parentConversationId === e.conversationId
  ).filter((a) => a.streaming || a.id === n.activeRowId ? !0 : n.parentFocused ? !1 : a.unreadCount > 0).sort((a, s) => Number(s.streaming) - Number(a.streaming) || s.updatedAt - a.updatedAt);
}
function xf(e) {
  const t = new Set(
    e.filter((a) => !mn(a) && a.conversationId).map((a) => a.conversationId)
  ), n = [], r = [];
  for (const a of e) {
    if (!mn(a)) {
      n.push(a);
      continue;
    }
    a.parentConversationId && t.has(a.parentConversationId) || a.streaming && r.push(a);
  }
  return { parents: n, children: r };
}
function If(e, t = {}) {
  const n = (s) => s.kind === "room" || s.kind === "group" ? null : (s.contactId || s.virtualEmployeeId || s.agentId || "").trim() || null, r = /* @__PURE__ */ new Map();
  e.forEach((s, o) => {
    var u;
    if (mn(s) || s.pinned || (u = t.isActive) != null && u.call(t, s)) return;
    const l = n(s);
    if (!l) return;
    const c = r.get(l);
    (c == null || s.updatedAt > e[c].updatedAt) && r.set(l, o);
  });
  const a = new Set(r.values());
  return e.filter((s, o) => {
    var c;
    return !n(s) || mn(s) || s.pinned || (c = t.isActive) != null && c.call(t, s) ? !0 : a.has(o);
  });
}
function da(e, t) {
  return iu({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function Cf(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function kf(e, t) {
  const n = t == null ? void 0 : t[e.key];
  return n === "expired" || n === "error" ? n : e.expired ? "expired" : e.status === "error" ? "error" : e.status === "expired" ? "expired" : "ok";
}
function rl(e) {
  return e === "expired" || e === "error";
}
function al(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => [r.virtualEmployeeId, r.agentId, r.contactId].map((s) => (s || "").trim()).filter(Boolean).includes(n)) : [];
}
function wf(e, t) {
  const n = [e.contactId, e.virtualEmployeeId, e.agentId].map((r) => (r || "").trim()).filter(Boolean);
  for (const r of n) {
    const a = t(r), s = a != null && a.id ? String(a.id).trim() : "";
    if (s) return s;
  }
  return n[0];
}
function Jr(e, t) {
  const n = e[t];
  return n && typeof n == "object" && !Array.isArray(n) ? n : null;
}
function Nf(e) {
  const t = He(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = Jr(e, "agent") || Jr(e, "virtualEmployee") || Jr(e, "contact");
  return n && He(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
}
function sl(e, t) {
  return e.map((n) => {
    const r = t.find((l) => {
      const c = [l.id, l.virtualEmployeeId, l.agentId].map((f) => (f || "").trim()).filter(Boolean);
      return [n.contactId, n.virtualEmployeeId, n.agentId].map((f) => (f || "").trim()).filter(Boolean).some((f) => c.includes(f));
    }), a = typeof (r == null ? void 0 : r.avatarUrl) == "string" ? r.avatarUrl.trim() : "", s = typeof n.avatarUrl == "string" ? n.avatarUrl.trim() : "", o = a || s || null;
    return o === n.avatarUrl ? n : { ...n, avatarUrl: o };
  });
}
function il(e) {
  return [...e].sort((t, n) => n.updatedAt - t.updatedAt || t.title.localeCompare(n.title));
}
const Sf = "__single__";
function Tf(e, t = [], n = {}) {
  const r = [];
  for (const a of e) {
    const s = nl(a, {
      key: Sf,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    s && r.push(s);
  }
  return il(sl(r, t));
}
function Af({ contact: e, chat: t, client: n, onClose: r }) {
  var f, h, b;
  const [a, s] = I([]), [o, l] = I(!1);
  if (W(() => {
    e && (async () => {
      try {
        if (typeof t.history == "function") {
          const N = await t.history(e, { includeArchived: !0 });
          s(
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
        const x = await n.send("anx.communicate.conversations.list", {
          contactId: e.id,
          limit: 20
        }), y = x && typeof x == "object" && "data" in x ? x.data : x, p = Array.isArray(y == null ? void 0 : y.items) ? y.items : Array.isArray(y == null ? void 0 : y.conversations) ? y.conversations : [];
        s(p);
      } catch {
        s([]);
      }
    })();
  }, [t, n, e]), !e) return null;
  const c = ((f = a.find((x) => String(x.status || "active").toLowerCase() !== "archived")) == null ? void 0 : f.conversationId) || ((h = a[0]) == null ? void 0 : h.conversationId), u = ((b = t.getState().panels[t.getState().activePanelIndex]) == null ? void 0 : b.conversationId) || t.getState().conversationId;
  return /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-backdrop", onClick: r, role: "presentation", children: /* @__PURE__ */ d(
    "div",
    {
      className: "nexus-chat__sheet",
      onClick: (x) => x.stopPropagation(),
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
        a.length ? /* @__PURE__ */ i("ul", { style: { margin: "12px 0", paddingLeft: 18, fontSize: 13 }, children: a.map((x) => /* @__PURE__ */ i("li", { children: /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            style: { marginBottom: 4 },
            onClick: () => {
              n ? _o(n, t, x.conversationId).then(r) : t.listMessages(x.conversationId).then((y) => {
                t.rehydrateTurns(
                  y.map((p) => ({
                    id: p.id,
                    role: String(p.role || "assistant"),
                    content: String(p.content ?? p.text ?? "")
                  })),
                  { conversationId: x.conversationId, detachStream: !0 }
                ), r();
              });
            },
            children: [
              "Open ",
              tl(x),
              x.status && x.status !== "active" ? ` (${x.status})` : ""
            ]
          }
        ) }, x.conversationId)) }) : /* @__PURE__ */ i("p", { style: { fontSize: 13, color: "var(--nx-chat-muted)" }, children: "No conversation history loaded." }),
        /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => l((x) => !x), children: "Details" }),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => void cn(t, e.id, e).then(r),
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
              onClick: () => void t.resetConversation(e, u || c || null).then(async (x) => {
                t.rehydrateTurns([], { conversationId: x.conversationId, detachStream: !0 }), await t.streamInit({ conversationId: x.conversationId, contactId: e.id }), r();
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
function or(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function ol(e) {
  if (!e) return null;
  const t = e.embodiment;
  if (or(t)) return t;
  if (t === null) return null;
  const n = e.settings;
  return or(n) && or(n.embodiment) ? n.embodiment : null;
}
function Mf(e) {
  if (or(e))
    return typeof e.lipSyncEnabled == "boolean" ? e.lipSyncEnabled : void 0;
}
function ll(e, t = "owner") {
  const n = e == null ? void 0 : e.embodimentFace;
  return n === "public" || n === "owner" ? n : t;
}
function cl(e, t, n = {}) {
  if (!e || !t || !t.trim()) return !1;
  const r = n.enabled !== !1;
  return e.playEmbodimentInlineTags ? (e.playEmbodimentInlineTags(t, { enabled: r, source: "chat", face: n.face }), !0) : e.playInlineTags ? (e.playInlineTags(t, { enabled: r, source: "chat" }), !0) : !1;
}
function si(e, t, n = {}) {
  return e != null && e.playEmbodimentRoutine ? (e.playEmbodimentRoutine(t, { source: "session", face: n.face }), !0) : !1;
}
function ii(e, t) {
  if (!(e != null && e.setMood)) return !1;
  const n = typeof t == "string" ? t.trim() : "";
  return n ? (e.setMood(n, "agent", "emotion"), !0) : !1;
}
function Ef(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, a = t.now ?? (() => Date.now());
  let s = null, o, l = null, c = Number.NEGATIVE_INFINITY;
  const u = (f) => {
    ii(e, f), s = f;
  };
  return (f) => {
    var y, p, N;
    if (!e || !f) return;
    const h = typeof f.presenceMood == "string" ? f.presenceMood.trim() : "";
    h && h !== s && u(h);
    const b = f.lastReactionBeat;
    b != null && b.cue && (l == null || b.seq > l) && (cl(e, b.cue, { face: n, enabled: !0 }), l = b.seq, b.mood && b.mood !== s && u(b.mood), (y = t.onBeatPlayed) == null || y.call(t, b.seq));
    const x = f.phase;
    if (x !== o) {
      if (x === "listening") {
        const g = a();
        g - c >= r && (c = g, (p = e.playEmbodimentRoutine) == null || p.call(e, "onListen", { source: "companion", face: n }));
      } else if (x === "thinking")
        (N = e.playEmbodimentRoutine) == null || N.call(e, "onThink", { source: "companion", face: n });
      else if (o === "thinking" || o === "speaking") {
        const g = h || (f.defaultMood ?? "");
        g && (ii(e, g), s = g);
      }
      o = x;
    }
  };
}
function Rf(e, t) {
  const n = [];
  return e.forEach((r, a) => {
    if (r.role !== "assistant") return;
    const s = typeof r.text == "string" ? r.text : "";
    if (!s.trim()) return;
    const o = r.id != null ? String(r.id) : `idx:${a}:${s.length}`;
    t.has(o) || (t.add(o), n.push({ key: o, text: s }));
  }), n;
}
const ul = "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm";
function Pf(e, t) {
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
  }, r = ol(e);
  return {
    vrmUrl: n.vrmUrl || ul,
    gestureManifestUrl: n.gestureManifestUrl || void 0,
    mood: n.mood || "neutral",
    clothes: n.clothes,
    lipSyncEnabled: n.lipSyncEnabled !== !1,
    embodiment: r ?? n.embodiment ?? null,
    validationStatus: n.validationStatus ?? e.vrmValidationStatus ?? null
  };
}
function Lf({
  presence: e,
  playbackStream: t,
  audioContext: n,
  className: r,
  style: a,
  sceneMode: s = !1,
  onHostReady: o
}) {
  var v;
  const [l, c] = I(null), [u, f] = I(null), [h, b] = I(null), x = o, y = ae(
    (_) => {
      b(_), x == null || x(_);
    },
    [x]
  );
  if (W(() => {
    let _ = !1;
    return import(
      /* webpackChunkName: "nexus-character-react" */
      "@nexus/character-react"
    ).then((k) => {
      _ || c(k);
    }).catch((k) => {
      _ || f(k instanceof Error ? k.message : "Failed to load avatar module");
    }), () => {
      _ = !0;
    };
  }, []), W(() => {
    var T;
    if (!h) return;
    if (!(Mf(ol(e)) === !1 ? !1 : ((T = e == null ? void 0 : e.settings) == null ? void 0 : T.lip_sync_enabled) !== !1) || !t) {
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
  }, [h, t, n, (v = e == null ? void 0 : e.settings) == null ? void 0 : v.lip_sync_enabled]), u)
    return /* @__PURE__ */ d("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: [
      "Avatar unavailable: ",
      u
    ] });
  if (!l)
    return /* @__PURE__ */ i("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: "Loading 3D avatar…" });
  const p = Pf(
    e,
    l.presenceToCompanionProps
  ), N = {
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
        style: N,
        onHostReady: y
      }
    );
  const S = l.CompanionCanvas;
  return /* @__PURE__ */ i(
    S,
    {
      vrmUrl: (p == null ? void 0 : p.vrmUrl) ?? ul,
      gestureManifestUrl: p == null ? void 0 : p.gestureManifestUrl,
      mood: (p == null ? void 0 : p.mood) ?? "neutral",
      clothes: p == null ? void 0 : p.clothes,
      lipSyncEnabled: (p == null ? void 0 : p.lipSyncEnabled) !== !1,
      embodiment: (p == null ? void 0 : p.embodiment) ?? null,
      embodimentFace: ll(e),
      validationStatus: (p == null ? void 0 : p.validationStatus) ?? null,
      className: r,
      style: N,
      onHostReady: y
    }
  );
}
const Uf = "The wake word only opens a voice session. It never signs you in and never approves anything.", oi = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function $f(e) {
  var o, l;
  if (!e)
    return {
      state: "off",
      label: oi.off,
      detail: "",
      live: !1,
      pulse: !1,
      canToggle: !1,
      unavailable: !1
    };
  const t = e.state, n = t === "unavailable", r = t === "wake_listening" && e.listening && e.micActive, a = ((o = e.phrase) == null ? void 0 : o.trim()) || "", s = ((l = e.message) == null ? void 0 : l.trim()) || (n ? "Wake-word detection is not available on this device." : t === "wake_listening" && a ? `Say “${a}” to start a call.` : t === "suspended" ? "Wake is paused while the surface is closed or the device is locked." : t === "active" ? "Wake is paused during the call." : "");
  return {
    state: t,
    label: oi[t],
    detail: s,
    live: r,
    pulse: r || t === "opening",
    canToggle: !n,
    unavailable: n
  };
}
function Bf(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function Df(e) {
  return !!e && e.state !== "unavailable";
}
function Of(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function jf({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: a
}) {
  const [s, o] = I(!1), [l, c] = I(!1), u = $f(e);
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
            "aria-expanded": s,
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
              /* @__PURE__ */ i("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: Bf(e).map((h) => /* @__PURE__ */ d("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ i("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: h.label }),
                /* @__PURE__ */ i("span", { children: h.value })
              ] }, h.label)) }),
              u.detail ? /* @__PURE__ */ i("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: u.detail }) : null,
              /* @__PURE__ */ i("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: Uf }),
              Df(e) ? /* @__PURE__ */ i(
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
const Ff = va("nexus-chat-react");
function qf({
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
  onToggleAutoVoice: f,
  autoSpeak: h = !0,
  ttsEnabled: b = !0,
  idleTimeoutMs: x,
  chunkingConfig: y,
  vrmEnabled: p = !0,
  mirrorPlayback: N = !1,
  voiceInterruptPolicy: g = "skip_current",
  presence: S,
  onPlaybackStream: v,
  onVoiceActive: _,
  view: k,
  onView: T,
  onVoiceState: q,
  onSpeakState: H,
  conversationId: U,
  autoStart: w,
  sceneMode: P = !1,
  onAvatarHost: R,
  splitAxis: O = "vertical",
  initialLayout: L = "split",
  hideWakeIndicator: A = !1,
  captureEnabled: $ = !0
}) {
  const K = yr(U ?? null), z = U ? K.autoVoice : u, ce = ae(() => {
    if (U) {
      Nt.setAutoVoice(U, !z);
      return;
    }
    f == null || f();
  }, [U, z, f]), G = pe(
    () => cu({ layout: L, splitRatio: 0.45 }),
    [L]
  ), [se, ie] = I(G.get()), [me, ye] = I(
    L === "transcript" ? "transcript" : "avatar"
  ), _e = Y(!1), [re, ut] = I(() => e.getVoiceSurface()), [It, J] = I(null), [Ce, ke] = I(null);
  W(() => G.subscribe(ie), [G]), W(
    () => e.subscribe(() => {
      ut(e.getVoiceSurface());
    }),
    [e]
  );
  const [Ue, tt] = I(null);
  W(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const B = e.subscribeWakeState(tt);
    return tt(e.getWakeState()), B;
  }, [e]), W(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), W(() => {
    const B = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(B);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const we = S || (t ? Ff.get(t.id) || uu(t) : null);
  W(() => {
    if (typeof e.configureWake != "function") return;
    const B = Of(we);
    e.configureWake(B ?? null);
  }, [e, we == null ? void 0 : we.wakeWord]);
  const Te = Y(null), Zt = Y(/* @__PURE__ */ new Set()), [bt, Tt] = I(0), nt = ll(we), $e = Y(
    null
  ), Ae = ae(
    (B) => {
      Te.current = B, $e.current = B ? Ef(B, { face: nt }) : null, Tt((Z) => Z + 1), R == null || R(B);
    },
    [R, nt]
  );
  W(() => {
    const B = Te.current;
    if (!B) return;
    const Z = Rf(n, Zt.current);
    for (const he of Z)
      cl(B, he.text, { face: nt, profile: we == null ? void 0 : we.embodiment });
  }, [n, bt, nt, we == null ? void 0 : we.embodiment]);
  const de = Qu(e);
  W(() => {
    var B;
    (B = $e.current) == null || B.call($e, de);
  }, [de, bt]), W(() => {
    var B;
    (B = e.setCompanionDefaultMood) == null || B.call(e, (we == null ? void 0 : we.defaultMood) ?? null);
  }, [e, we == null ? void 0 : we.defaultMood]);
  const ze = Y(!1);
  W(() => {
    const B = Te.current;
    if (!B) return;
    const Z = re.status === "live" || re.status === "connecting";
    Z && !ze.current ? si(B, "greeting", { face: nt }) : !Z && ze.current && si(B, "farewell", { face: nt }), ze.current = Z;
  }, [re.status, bt, nt]);
  const Be = ae(
    (B, Z) => {
      J(B), ke(Z.audioContext ?? null), v == null || v(B, Z);
    },
    [v]
  ), j = Y(Be);
  j.current = Be;
  const te = Y("");
  te.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", W(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((B, Z) => {
        Be(B, {
          agentId: Z.agentId,
          conversationId: Z.conversationId,
          source: "webrtc"
        });
      });
  }, [e, Be]);
  const [rt, Ve] = I(null), [xe, Ft] = I({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [At, ue] = I(!1), [F, Ct] = I(null), at = Y(null), st = Y(null), Lt = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  W(() => {
    const B = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      st.current = null;
      return;
    }
    const Z = e.createSpeakTurn({
      agentId: B,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (le, Qe) => {
        Be(le, {
          agentId: B,
          conversationId: e.getState().conversationId,
          audioContext: Qe,
          source: "tts"
        });
      }
    });
    st.current = Z;
    const he = Z.subscribe(Ft);
    return () => {
      he(), Z.dispose(), st.current === Z && (st.current = null);
    };
  }, [e, Lt, Be]);
  const be = xe.phase === "processing" || xe.phase === "playing";
  W(() => {
    xe.phase === "playing" || xe.phase === "processing" || at.current !== null && (at.current = null, Ct(null));
  }, [xe.phase]);
  const Re = Y({
    agentId: null,
    ve: null
  });
  Re.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const Mt = Y(g);
  Mt.current = g;
  const je = Bo({
    conversationId: U ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (B) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const Z = Re.current;
      return e.createSpeakTurn({
        agentId: B,
        virtualAgentId: (Z == null ? void 0 : Z.ve) ?? null,
        fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
        fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
        fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
        // Auto-spoken replies must drive the avatar's lip-sync too — the
        // manual Speak button already did, but the auto-voice path did not.
        // Scope to the bound agent so a second agent's stream cannot animate
        // this avatar.
        onPlaybackStream: (he, le) => {
          const Qe = te.current;
          Qe && B && B !== Qe || j.current(he, {
            agentId: B ?? Qe,
            conversationId: e.getState().conversationId,
            audioContext: le,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => Mt.current,
    turns: n,
    streaming: !!r,
    autoVoice: z,
    enabled: h,
    idleTimeoutMs: x,
    chunkingConfig: y
  }), dt = Y(null);
  W(() => {
    const B = [...n].reverse().find((he) => he.role === "user"), Z = B ? $o({ ...B, role: "user" }) : null;
    if (Z && Z !== dt.current) {
      const he = dt.current !== null;
      dt.current = Z, he && je.interrupt();
    }
  }, [n, je]);
  const kt = ae(async () => {
    var he;
    if (!$) {
      Ve("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      Ve("Open an agent conversation before starting a call.");
      return;
    }
    Ve(null);
    const B = t.agentId || t.id, Z = e.getState().conversationId;
    _ == null || _(!0), G.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: B,
        conversationId: Z,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const le = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      le && Be(le, { agentId: B, conversationId: Z, source: "webrtc" });
    } catch {
      Ve("The call could not start. Speaking the last reply instead."), _ == null || _(!1), G.set({ active: !1 });
      const le = [...n].reverse().find((Ge) => {
        var Fe;
        return Ge.role === "assistant" && ((Fe = Ge.text) == null ? void 0 : Fe.trim());
      }), Qe = ((he = le == null ? void 0 : le.text) == null ? void 0 : he.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: B,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Fe, _t) => {
          Be(Fe, {
            agentId: B,
            conversationId: Z,
            audioContext: _t,
            source: "tts"
          }), _ == null || _(!!Fe), G.set({ active: !!Fe });
        }
      }).speak(Qe) : s && du({
        client: s,
        agentId: B,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Fe, _t) => {
          Be(Fe, {
            agentId: B,
            conversationId: Z,
            audioContext: _t,
            source: "tts"
          });
        }
      }).speak(Qe);
    }
  }, [e, s, t, Be, _, n, G, $]), it = Y(!1);
  W(() => {
    !w || it.current || $ && (it.current = !0, kt());
  }, [w, kt, $]), W(() => {
    if ($) return;
    const B = re.callSid;
    if (!B) return;
    const Z = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    Z && e.endCall({ agentId: Z, callSid: B });
  }, [$, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, re.callSid]), W(() => {
    const B = (Z) => {
      const he = Z.data;
      if (!(!he || he.type !== "voiceCommand") && (he.action === "mute" && e.toggleMute(), he.action === "expand" && (T == null || T("transcript")), he.action === "hangup")) {
        const le = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        re.callSid && e.endCall({ agentId: le, callSid: re.callSid }), _ == null || _(!1), T == null || T("background");
      }
    };
    return window.addEventListener("message", B), () => window.removeEventListener("message", B);
  }, [e, t, T, _, re.callSid]);
  const vt = Y(q);
  vt.current = q;
  const De = Y(_);
  De.current = _;
  const pt = Y(null);
  W(() => {
    var Ge, Fe;
    const B = re.status === "live" || re.status === "connecting", Z = rt || re.errorMessage || null, he = !!re.muted, le = `${B}|${he}|${re.status}|${Z ?? ""}`;
    le !== pt.current && (pt.current = le, (Ge = vt.current) == null || Ge.call(vt, { active: B, muted: he, status: re.status, errorMessage: Z }), (Fe = De.current) == null || Fe.call(De, B)), G.get().active !== B && G.set({ active: B });
  }, [rt, re.errorMessage, re.muted, re.status, G]);
  const gt = Y(H);
  gt.current = H;
  const qt = Y(null), E = xe.phase === "playing" || xe.phase === "processing", V = E || je.speaking, X = E ? xe.text : je.speakingText, fe = E ? F : je.speakingTurnId, ve = E ? xe.phase : je.speaking ? "playing" : "idle";
  W(() => {
    if (!N || !U || V) return;
    const B = K.audioUrl;
    if (!B) return;
    let Z = !1, he = null, le = null;
    return (async () => {
      try {
        const Qe = globalThis, Ge = Qe.AudioContext ?? Qe.webkitAudioContext;
        if (!Ge) return;
        le = new Ge(), he = new Audio(B), he.muted = !0;
        const Fe = le.createMediaElementSource(he), _t = le.createMediaStreamDestination();
        if (Fe.connect(_t), Fe.connect(le.destination), await he.play(), Z) return;
        J(_t.stream), ke(le);
      } catch {
      }
    })(), () => {
      Z = !0;
      try {
        he == null || he.pause();
      } catch {
      }
      try {
        le == null || le.close();
      } catch {
      }
      J(null), ke(null);
    };
  }, [N, U, V, K.audioUrl]), W(() => {
    var Z;
    const B = `${V}|${ve}|${X ?? ""}|${fe ?? ""}`;
    B !== qt.current && (qt.current = B, (Z = gt.current) == null || Z.call(gt, {
      speaking: V,
      text: X,
      turnId: fe,
      phase: ve
    }), U && (E && fe ? Nt.speakingStart(U, fe, xe.text ?? "", {
      agentId: te.current || null,
      source: "manual"
    }) : E || Nt.speakingEnd(U, { source: "manual" })));
  }, [V, ve, X, fe, U, E, xe.text]), W(() => U ? Nt.subscribe((Z) => {
    var he;
    Z.type !== "cancel-speech" || Z.conversationId !== U || (he = st.current) == null || he.cancel();
  }) : void 0, [U]), W(() => {
    const B = (he) => {
      if (!_e.current) return;
      const le = O === "horizontal" ? Math.min(75, Math.max(25, he.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, he.clientY / window.innerHeight * 100));
      G.set({ splitRatio: le / 100, layout: "split" });
    }, Z = () => {
      _e.current = !1;
    };
    return window.addEventListener("mousemove", B), window.addEventListener("mouseup", Z), () => {
      window.removeEventListener("mousemove", B), window.removeEventListener("mouseup", Z);
    };
  }, [G, O]);
  const Ee = (B) => G.set({ layout: B }), Ke = k ?? me, ot = (B) => {
    ye(B), T == null || T(B), B === "transcript" ? Ee("transcript") : B === "avatar" ? Ee("avatar") : T || Ee("avatar");
  }, lt = se.layout === "avatar" || se.layout === "split", ct = /* @__PURE__ */ i("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: o || (p && lt ? /* @__PURE__ */ i(
    Lf,
    {
      presence: we,
      playbackStream: It,
      audioContext: Ce,
      sceneMode: P,
      onHostReady: Ae
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ i(
    Pt,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), Je = re.status === "live" || re.status === "paused" || re.status === "connecting", Oe = [...n].reverse().find((B) => {
    var Z;
    return B.role === "assistant" && ((Z = B.text) == null ? void 0 : Z.trim());
  }), Mn = typeof e.createSpeakTurn == "function", Nr = !!(Oe != null && Oe.text) && Mn, Wt = xe.phase === "needs_setup" ? {
    message: xe.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : xe.phase === "error" ? { message: xe.errorMessage || "Voice playback failed.", cta: null } : null, pn = /* @__PURE__ */ i(
    "div",
    {
      className: `nexus-chat__voice-status${Wt ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: Wt ? /* @__PURE__ */ d(Qt, { children: [
        /* @__PURE__ */ i("span", { children: Wt.message }),
        Wt.cta === "setup" ? /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__icon-btn nexus-chat__icon-btn--label",
            style: { marginLeft: 8 },
            onClick: () => c == null ? void 0 : c(),
            children: "Set up voice"
          }
        ) : null
      ] }) : rt || re.errorMessage || `Status: ${re.status}`
    }
  ), Xe = /* @__PURE__ */ d("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !A && Ue ? /* @__PURE__ */ i(
      jf,
      {
        snapshot: Ue,
        onOptIn: () => {
          var B;
          (B = e.optInWake) == null || B.call(e);
        },
        onOptOut: () => {
          var B;
          return (B = e.optOutWake) == null ? void 0 : B.call(e);
        }
      }
    ) : null,
    [
      ["background", "Background"],
      ["transcript", "Transcript"],
      ["avatar", "Avatar"]
    ].map(([B, Z]) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Ke === B ? " is-on" : ""}`,
        "aria-pressed": Ke === B,
        title: Z,
        onClick: () => ot(B),
        children: Z
      },
      B
    )),
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: re.status === "live" || re.status === "connecting",
        title: $ ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void kt(),
        children: [
          /* @__PURE__ */ i(Eo, {}),
          /* @__PURE__ */ i("span", { className: "nexus-chat__icon-btn-label", children: re.status === "live" ? "Connected" : re.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    b ? /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${xe.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !Nr && !be,
        "aria-pressed": xe.phase === "playing",
        title: be ? "Stop speaking" : xe.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const B = st.current;
          if (be) {
            B == null || B.cancel(), Ve(null);
            return;
          }
          if (!(Oe != null && Oe.text) || !B) {
            Ve(
              Mn ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          Ve(null), at.current = Oe.id, Ct(Oe.id), B.speak(Oe.text);
        },
        children: [
          /* @__PURE__ */ i(ia, {}),
          /* @__PURE__ */ i("span", { className: "nexus-chat__icon-btn-label", children: xe.phase === "playing" ? "Stop" : xe.phase === "processing" ? "Preparing…" : xe.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    b ? /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${z ? " is-on" : ""}${je.speaking ? " is-speaking" : ""}${z && je.standby ? " is-standby" : ""}`,
        "aria-pressed": z,
        title: z ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          z && je.cancel(), ce();
        },
        children: [
          /* @__PURE__ */ i(ia, {}),
          /* @__PURE__ */ i("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
        ]
      }
    ) : null,
    b ? /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn",
        "aria-label": "Voice settings",
        title: "Voice settings",
        onClick: () => ue(!0),
        children: /* @__PURE__ */ i(Ro, {})
      }
    ) : null,
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${re.muted ? " is-on" : ""}`,
        "aria-disabled": !Je,
        "aria-pressed": !!re.muted,
        title: re.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!Je) {
            Ve("No live call to mute.");
            return;
          }
          Ve(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ i(Mo, {}),
          /* @__PURE__ */ i("span", { className: "nexus-chat__icon-btn-label", children: re.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${re.paused ? " is-on" : ""}`,
        "aria-disabled": !Je,
        "aria-pressed": !!re.paused,
        title: re.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!Je) {
            Ve("No live call to pause.");
            return;
          }
          Ve(null), e.pauseOrResumeCall();
        },
        children: re.paused ? "Resume" : "Pause"
      }
    ),
    re.callSid ? /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
        title: "End call",
        onClick: () => void e.endCall({ agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", callSid: re.callSid }),
        children: "End"
      }
    ) : null,
    /* @__PURE__ */ i(
      Do,
      {
        open: At,
        onClose: () => ue(!1),
        client: s ?? null,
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
  if (a)
    return /* @__PURE__ */ d("div", { className: "nexus-chat__header", style: { flexWrap: "wrap" }, children: [
      /* @__PURE__ */ d("span", { children: [
        "Voice · ",
        re.status
      ] }),
      lt ? /* @__PURE__ */ i("div", { style: { width: "100%", height: 160 }, children: ct }) : null,
      Xe
    ] });
  const Ht = X ?? K.text, gn = (V || K.speaking) && Ht ? /* @__PURE__ */ i("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: Ht }) : null, zt = {
    speakingTurnId: fe,
    autoVoice: z,
    onCancelSpeak: () => {
      var B;
      (B = st.current) == null || B.cancel(), je.cancel();
    },
    onToggleAutoVoice: ce,
    onOpenVoiceSettings: c
  };
  if (se.layout === "avatar")
    return /* @__PURE__ */ i("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ d("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      ct,
      gn,
      Xe,
      pn
    ] }) });
  if (se.layout === "transcript")
    return /* @__PURE__ */ i("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ d("div", { className: "nexus-chat__voice-pane", children: [
      Xe,
      /* @__PURE__ */ i(ur, { turns: n, streaming: r, empty: "Transcript will appear here.", ...zt })
    ] }) });
  const tn = Math.round(se.splitRatio * 100);
  return /* @__PURE__ */ d(
    "div",
    {
      className: `nexus-chat__voice${O === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${tn}%` },
      children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          ct,
          gn,
          Xe,
          pn
        ] }),
        /* @__PURE__ */ i(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              _e.current = !0;
            },
            "aria-hidden": !0
          }
        ),
        /* @__PURE__ */ i("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ i(ur, { turns: n, streaming: r, empty: "Transcript will appear here.", ...zt }) })
      ]
    }
  );
}
function Wf({ chat: e }) {
  var S;
  const [t, n] = I([]), [r, a] = I(null), [s, o] = I(""), [l, c] = I(""), [u, f] = I(""), [h, b] = I(""), [x, y] = I(null), p = ae(async () => {
    const v = await e.listRooms();
    n(v);
  }, [e]);
  W(() => {
    p();
  }, [p]);
  const N = async () => {
    const { roomId: v } = await e.createRoom({
      title: s.trim() || "New room",
      type: "group"
    });
    o(""), await p();
    const _ = await e.getRoom(v);
    a(_);
  }, g = async (v) => {
    const _ = await e.getRoom(v.id);
    a(_), await e.streamInit({ roomId: v.id });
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
          onChange: (v) => o(v.target.value)
        }
      ),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: () => void N(), children: "Create" })
    ] }),
    t.map((v) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__contact",
        onClick: () => void g(v),
        children: /* @__PURE__ */ d("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ i("div", { className: "nexus-chat__contact-name", children: fo(v) }),
          /* @__PURE__ */ d("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: [
            v.type || "group",
            " · ",
            v.participantCount ?? "?",
            " members"
          ] })
        ] })
      },
      v.id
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
            onClick: () => void e.createRoomInvite({ roomId: r.id }).then((v) => c(v.inviteCode)),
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
            onChange: (v) => b(v.target.value)
          }
        ),
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const v = h.trim();
              v && e.sendMessage(v, { roomId: r.id }).then((_) => {
                _.ok ? (b(""), y(null)) : y(_.message || "Send failed");
              }).catch((_) => {
                y(_ instanceof Error ? _.message : "Send failed");
              });
            },
            children: "Send"
          }
        )
      ] }),
      x ? /* @__PURE__ */ i("div", { style: { marginTop: 6, color: "#e55353", fontSize: 12 }, children: x }) : null,
      /* @__PURE__ */ d("div", { style: { display: "flex", gap: 6, marginTop: 8 }, children: [
        /* @__PURE__ */ i(
          "input",
          {
            className: "nexus-chat__input",
            style: { minHeight: 32 },
            placeholder: "TTL seconds",
            value: u,
            onChange: (v) => f(v.target.value)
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
function Hf(e) {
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
function li({ chat: e, turns: t }) {
  const n = Hf(t), [r, a] = I(null);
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
const zf = {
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
function ci(e) {
  return zf[String(e || "").toLowerCase()] ?? 30;
}
function Vf(e) {
  if (!e.length) return "idle";
  let t = e[0], n = ci(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const a = e[r], s = ci(a.status);
    s > n && (t = a, n = s);
  }
  return t.status || "running";
}
function Kf(e, t) {
  const n = hu(e), r = fu(n, t);
  if (!r.length) return null;
  const a = Vf(r);
  return {
    count: r.length,
    worstStatus: a,
    runs: r,
    hasError: r.some((s) => !!s.error) || ["error", "failed", "timeout"].includes(String(a).toLowerCase())
  };
}
function Gf(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const a = e.runs[0], s = (r = a == null ? void 0 : a.name) == null ? void 0 : r.trim();
    if (s) return `${s} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const Yf = "#1a1d27", dl = "#e8eaef", Jf = "#2a2f3d", Xf = 2e3, Qf = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function Zf(e, t) {
  return e === !0 && t > 0;
}
function em(e, t) {
  const n = String(e.status || "").toLowerCase(), r = mu(n), a = n === "paused", s = n === "awaiting_approval", o = t.hasClient && !!(e.runId && String(e.runId).trim()), l = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: o && r && !a && !s,
    resume: o && a,
    cancel: o && r,
    openChat: l || o,
    steer: o && r
  };
}
function tm(e, t = Xf) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function lr(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function Xr(e) {
  return `rgb(${lr(e.r)}, ${lr(e.g)}, ${lr(e.b)})`;
}
function Dt(e) {
  return Number.parseInt(e, 16);
}
function rr(e) {
  const t = String(e || "").trim().toLowerCase();
  if (!t) return null;
  if (t === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
  const n = t.match(/^#([0-9a-f]{3,8})$/);
  if (n) {
    const a = n[1];
    if (a.length === 3 || a.length === 4) {
      const s = Dt(a[0] + a[0]), o = Dt(a[1] + a[1]), l = Dt(a[2] + a[2]), c = a.length === 4 ? Dt(a[3] + a[3]) / 255 : 1;
      return { r: s, g: o, b: l, a: c };
    }
    return a.length === 6 || a.length === 8 ? {
      r: Dt(a.slice(0, 2)),
      g: Dt(a.slice(2, 4)),
      b: Dt(a.slice(4, 6)),
      a: a.length === 8 ? Dt(a.slice(6, 8)) / 255 : 1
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
function nm(e) {
  const t = (n) => {
    const r = lr(n) / 255;
    return r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * t(e.r) + 0.7152 * t(e.g) + 0.0722 * t(e.b);
}
function ui(e, t) {
  const n = e.a + t.a * (1 - e.a);
  if (n <= 0) return { r: t.r, g: t.g, b: t.b, a: 1 };
  const r = (a, s) => (a * e.a + s * t.a * (1 - e.a)) / n;
  return { r: r(e.r, t.r), g: r(e.g, t.g), b: r(e.b, t.b), a: 1 };
}
function rm(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function am(e) {
  return nm(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function sm(e) {
  const t = rr(e.text) ?? rr(dl), n = rr(e.surface), r = rr(e.border), a = n && n.a >= 0.92 ? { ...n, a: 1 } : am(t), s = n ? ui(n, a) : a, o = r && r.a >= 0.2 ? ui(r, s) : rm({ ...t }, s, 0.35);
  return {
    backgroundColor: Xr(s),
    color: Xr({ ...t }),
    borderColor: Xr(o)
  };
}
function im(e) {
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
    surface: (a == null ? void 0 : a.backgroundColor) || Yf,
    text: (a == null ? void 0 : a.color) || dl,
    border: (a == null ? void 0 : a.borderTopColor) || Jf
  };
  return n.remove(), s;
}
function om({
  run: e,
  busy: t,
  controls: n,
  onPause: r,
  onResume: a,
  onCancel: s,
  onOpen: o,
  onSteer: l
}) {
  var x, y, p;
  const [c, u] = I("steer"), [f, h] = I(""), b = f.trim().length > 0 && !t;
  return /* @__PURE__ */ d("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ d("div", { children: [
      /* @__PURE__ */ i("strong", { children: ((x = e.name) == null ? void 0 : x.trim()) || e.mission }),
      (y = e.name) != null && y.trim() && ((p = e.description) != null && p.trim()) ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: e.description }) : null,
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
        onSubmit: (N) => {
          N.preventDefault(), b && l(f, c).then((g) => {
            g && h("");
          });
        },
        children: [
          /* @__PURE__ */ i("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: Qf.map((N) => /* @__PURE__ */ i(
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
            /* @__PURE__ */ i("button", { type: "submit", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: !b, children: "Send" })
          ] })
        ]
      }
    ) : null
  ] });
}
function Qr(e) {
  return e instanceof Error ? e.message : String(e);
}
function di({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, a] = I(!1), [s, o] = I(null), [l, c] = I(null), u = Y(null), f = Y(null), h = uc(), b = Kf(n), x = (b == null ? void 0 : b.runs.length) ?? 0, y = Zf(r, x);
  if (co(() => {
    const S = f.current, v = u.current;
    if (!y || !S || !v) return;
    const _ = sm(im(v));
    S.style.backgroundColor = _.backgroundColor, S.style.backgroundImage = "none", S.style.color = _.color, S.style.borderColor = _.borderColor;
  }, [y, x]), W(() => {
    if (!y) return;
    const S = (_) => {
      _.key === "Escape" && a(!1);
    }, v = (_) => {
      const k = u.current;
      !k || k.contains(_.target) || a(!1);
    };
    return document.addEventListener("keydown", S), document.addEventListener("pointerdown", v), () => {
      document.removeEventListener("keydown", S), document.removeEventListener("pointerdown", v);
    };
  }, [y]), !b)
    return /* @__PURE__ */ i("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const p = async (S, v) => {
    if (!(!t || !v.runId)) {
      c(v.id), o(null);
      try {
        await S(t, { runId: v.runId, workloadId: v.runId });
      } catch (_) {
        o(Qr(_));
      } finally {
        c(null);
      }
    }
  }, N = async (S) => {
    c(S.id), o(null);
    try {
      let v = S.linkedConversationId || null;
      if (!v && t && S.runId && (v = (await gu(t, { runId: S.runId, workloadId: S.runId })).linkedConversationId || null), !v) {
        o("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await _o(t, e, v);
      else {
        const _ = await e.listMessages(v);
        e.rehydrateTurns(
          _.map((k) => ({
            id: k.id,
            role: String(k.role || "assistant"),
            content: String(k.content ?? k.text ?? "")
          })),
          { conversationId: v, detachStream: !0 }
        );
      }
      a(!1);
    } catch (v) {
      o(Qr(v));
    } finally {
      c(null);
    }
  }, g = async (S, v, _) => {
    if (!t || !S.runId) return !1;
    const k = tm(v);
    if (!k.ok)
      return o(k.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(S.id), o(null);
    try {
      return await pu(t, {
        runId: S.runId,
        workloadId: S.runId,
        text: k.text,
        delivery: _
      }), !0;
    } catch (T) {
      return o(Qr(T)), !1;
    } finally {
      c(null);
    }
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ref: u,
      className: `nexus-chat__subagents${y ? " nexus-chat__subagents--open" : ""}`,
      "data-nexus-surface": "subagents",
      "data-open": y ? "true" : "false",
      role: "region",
      "aria-label": "Sub-agents",
      children: [
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: `nexus-chat__chip nexus-chat__chip--clickable${b.hasError ? " nexus-chat__chip--warn" : ""}`,
            "aria-expanded": y,
            "aria-controls": h,
            onClick: (S) => {
              S.preventDefault(), S.stopPropagation(), a((v) => !v);
            },
            children: Gf(b)
          }
        ),
        y ? /* @__PURE__ */ d(
          "div",
          {
            ref: f,
            id: h,
            className: "nexus-chat__subagents-overlay",
            role: "dialog",
            "aria-label": "Sub-agent details",
            children: [
              b.runs.map((S) => {
                const v = em(S, { hasClient: !!t });
                return /* @__PURE__ */ i(
                  om,
                  {
                    run: S,
                    busy: l === S.id,
                    controls: v,
                    onPause: () => void p(vu, S),
                    onResume: () => void p(bu, S),
                    onCancel: () => void p(yu, S),
                    onOpen: () => void N(S),
                    onSteer: (_, k) => g(S, _, k)
                  },
                  S.id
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
function lm(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null || r == null ? null : Math.min(100, Math.max(0, Math.round(n / r * 100)));
}
function hi(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null && r == null ? "—" : r == null ? n != null && n > 0 ? `${n} tok` : "—" : `${n ?? 0} / ${r} tok`;
}
function on({
  usage: e,
  compact: t = !1,
  title: n = "Context usage and prompt-cache hit rate"
}) {
  const r = _a(e);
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
function hl(e, t) {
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
function cm({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: a,
  voiceCostCurrency: s
}) {
  const [o, l] = I(!1), [c, u] = I(null), [f, h] = I(!1), [b, x] = I(null), [y, p] = I([]), [N, g] = I(!1), [S, v] = I(null), [_, k] = I(null), [T, q] = I(!1), H = e == null ? void 0 : e.usage, U = e == null ? void 0 : e.credits, w = e == null ? void 0 : e.spendLimits, P = H == null ? void 0 : H.tokensUsed, R = H == null ? void 0 : H.maxContextTokens, O = lm(P, R), L = [];
  O != null && L.push(`${O}%`), L.push(hi(P, R));
  const $ = ((H == null ? void 0 : H.displayCostMinor) ?? (H == null ? void 0 : H.costCents) ?? null ?? 0) + (a ?? 0);
  $ > 0 && L.push(hl($, (H == null ? void 0 : H.displayCurrency) ?? s ?? null)), (U == null ? void 0 : U.availableCents) != null && L.push(`bal ${(U.availableCents / 100).toFixed(2)}`), w != null && w.reached && L.push("limit reached");
  const K = r || (e == null ? void 0 : e.conversationId) || null, z = ae(async () => {
    if (!(!(n != null && n.send) || !K)) {
      h(!0), x(null);
      try {
        const G = await n.send("anx.communicate.conversations.context-details", {
          conversationId: K
        });
        u((G == null ? void 0 : G.responseObject) || (G == null ? void 0 : G.data) || null);
      } catch (G) {
        x(G instanceof Error ? G.message : "Failed to load context details");
      } finally {
        h(!1);
      }
    }
  }, [n, K]), ce = ae(async () => {
    if (!(n != null && n.send) || !K) {
      p([]);
      return;
    }
    g(!0);
    try {
      const G = await n.send("anx.ai-agents.elevations.list", {
        conversationId: K,
        status: ["active", "pending"]
      }), se = (G == null ? void 0 : G.responseObject) || (G == null ? void 0 : G.data) || [];
      p(Array.isArray(se) ? se : []);
    } catch {
      p([]);
    } finally {
      g(!1);
    }
  }, [n, K]);
  return W(() => {
    o && (z(), ce());
  }, [o, z, ce]), !e || !L.length ? null : /* @__PURE__ */ d(Qt, { children: [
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
        onClick: (G) => G.stopPropagation(),
        children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ i("strong", { children: "Context" }),
            /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => l(!1), children: "×" })
          ] }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__context-pct", children: [
            /* @__PURE__ */ i("div", { className: "nexus-chat__context-pct-value", children: O == null ? "—" : `${O}%` }),
            /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: hi(P, R) }),
            /* @__PURE__ */ i("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ i(on, { usage: H }) })
          ] }),
          f ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          b ? /* @__PURE__ */ i("p", { className: "nexus-chat__error", children: b }) : null,
          c != null && c.toolCatalog ? /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ i("h4", { children: "Tool catalog" }),
            /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
              "Active packs: ",
              (c.toolCatalog.activePacks || []).length
            ] }),
            (c.toolCatalog.activePacks || []).map((G) => /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
              G.name,
              G.toolCount != null ? ` · ${G.toolCount} tools` : ""
            ] }, G.name))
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
            !N && !y.length ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: "None" }) : null,
            /* @__PURE__ */ i("ul", { className: "nexus-chat__elevation-list", children: y.map((G) => /* @__PURE__ */ d("li", { children: [
              /* @__PURE__ */ d("span", { children: [
                (G.packs || []).join(", ") || "commands",
                " · ",
                G.status || "—"
              ] }),
              G.status === "active" ? /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: S === G.elevationId,
                  onClick: () => {
                    n != null && n.send && (v(G.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: G.elevationId }).then(() => ce()).catch(
                      (se) => x(se instanceof Error ? se.message : "Revoke failed")
                    ).finally(() => v(null)));
                  },
                  children: "Revoke"
                }
              ) : null
            ] }, G.elevationId)) })
          ] }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-actions", children: [
            /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__btn--primary",
                disabled: !K || T,
                onClick: () => {
                  K && (q(!0), k(null), t.compactConversation({ conversationId: K }).then(() => {
                    z();
                  }).catch((G) => {
                    k(G instanceof Error ? G.message : "Compact failed");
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
                  z(), ce();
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
const Zr = [
  { id: "brain", title: "Brain" },
  { id: "memory", title: "Memory" },
  { id: "automations", title: "Automations" },
  { id: "cost", title: "Cost" },
  { id: "proxy-key", title: "Proxy key" }
];
function um() {
  const [e, t] = I("brain"), n = Zr.find((r) => r.id === e) || Zr[0];
  return /* @__PURE__ */ d("div", { style: { display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }, children: [
    /* @__PURE__ */ i("nav", { className: "nexus-chat__admin-nav", "aria-label": "Admin", children: Zr.map((r) => /* @__PURE__ */ i(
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
function dm(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function fl(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function Aa(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function ml(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function pl(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function Ma(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const hm = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function Ie(e, t) {
  return `${hm}/${e}/${t}`;
}
function gl(e) {
  return {
    deepseek: { label: "DeepSeek", color: "#4d6bfe", iconUrl: Ie(e, "deepseek.png") },
    openai: { label: "OpenAI", color: "#10a37f", iconUrl: Ie(e, "openai.png") },
    gpt: { label: "OpenAI", color: "#10a37f", iconUrl: Ie(e, "openai.png") },
    anthropic: { label: "Anthropic", color: "#d4a27f", iconUrl: Ie(e, "anthropic.png") },
    claude: { label: "Anthropic", color: "#d4a27f", iconUrl: Ie(e, "claude.png") },
    google: { label: "Google", color: "#4285f4", iconUrl: Ie(e, "gemini-color.png") },
    gemini: { label: "Google", color: "#4285f4", iconUrl: Ie(e, "gemini-color.png") },
    "meta-llama": { label: "Meta", color: "#0668e1", iconUrl: Ie(e, "meta-color.png") },
    meta: { label: "Meta", color: "#0668e1", iconUrl: Ie(e, "meta-color.png") },
    llama: { label: "Meta", color: "#0668e1", iconUrl: Ie(e, "meta-color.png") },
    mistralai: { label: "Mistral", color: "#ff7000", iconUrl: Ie(e, "mistral.png") },
    mistral: { label: "Mistral", color: "#ff7000", iconUrl: Ie(e, "mistral.png") },
    qwen: { label: "Qwen", color: "#615ced", iconUrl: Ie(e, "qwen-color.png") },
    alibaba: { label: "Qwen", color: "#615ced", iconUrl: Ie(e, "qwen-color.png") },
    xai: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: Ie(e, "xai.png") },
    grok: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: Ie(e, "grok.png") },
    cohere: { label: "Cohere", color: "#39594d", iconUrl: Ie(e, "cohere-color.png") },
    perplexity: { label: "Perplexity", color: "#22b8cd", iconUrl: Ie(e, "perplexity-color.png") },
    moonshot: { label: "Moonshot", color: "#161616", iconUrl: Ie(e, "moonshot.png") },
    moonshotai: { label: "Moonshot", color: "#161616", iconUrl: Ie(e, "moonshot.png") },
    amazon: { label: "Amazon", color: "#ff9900", iconUrl: Ie(e, "aws.png") },
    aws: { label: "Amazon", color: "#ff9900", iconUrl: Ie(e, "aws.png") },
    bedrock: { label: "Amazon", color: "#ff9900", iconUrl: Ie(e, "bedrock.png") },
    azure: { label: "Azure", color: "#0078d4", iconUrl: Ie(e, "azure.png") },
    azureai: { label: "Azure", color: "#0078d4", iconUrl: Ie(e, "azureai.png") },
    microsoft: { label: "Microsoft", color: "#00a4ef", iconUrl: Ie(e, "microsoft.png") },
    together: { label: "Together", color: "#0f6fff", iconUrl: Ie(e, "together.png") },
    togethercomputer: { label: "Together", color: "#0f6fff", iconUrl: Ie(e, "together.png") },
    fireworks: { label: "Fireworks", color: "#5019c5", iconUrl: Ie(e, "fireworks.png") },
    "fireworks-ai": { label: "Fireworks", color: "#5019c5", iconUrl: Ie(e, "fireworks.png") },
    huggingface: { label: "Hugging Face", color: "#ffd21e", iconUrl: Ie(e, "huggingface.png") },
    nvidia: { label: "NVIDIA", color: "#76b900", iconUrl: Ie(e, "nvidia-color.png") },
    openrouter: { label: "OpenRouter", color: "#6566f1", iconUrl: Ie(e, "openrouter.png") }
  };
}
const fm = gl("dark"), mm = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function yl(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function fi(e) {
  const t = yl(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function pm(e, t) {
  const n = yl(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function gm(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function kr(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? fm : gl("light"), r = Ma(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), s = a && !mm.has(a) ? a : "";
  if (r) {
    const c = s || fi(e.modelId) || "model";
    return {
      prefix: c,
      label: s || c,
      color: "#8a96a3",
      iconUrl: r
    };
  }
  const o = s || fi(e.modelId);
  if (!o) return { prefix: "", label: "Model", color: "#8a96a3" };
  const l = n[o];
  return l ? { prefix: o, ...l } : { prefix: o, label: o, color: gm(o) };
}
const bl = "nexus-chat-model-recent", vl = 5;
function ha() {
  try {
    const e = localStorage.getItem(bl);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, vl) : [];
  } catch {
    return [];
  }
}
function ym(e) {
  const t = e.trim();
  if (!t) return ha();
  const n = [t, ...ha().filter((r) => r !== t)].slice(0, vl);
  try {
    localStorage.setItem(bl, JSON.stringify(n));
  } catch {
  }
  return n;
}
const _l = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), bm = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, vm = /^\d{10,}-[a-z0-9]+$/i;
function fr(e) {
  const t = String(e ?? "").trim();
  return !!t && (bm.test(t) || vm.test(t));
}
function wr(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !_l.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: Ma(e.iconUrl)
  };
}
const _m = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function mi(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function xm(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = _m.exec(n);
  if (!r) return n;
  const a = r[2].trim();
  if (!a) return n;
  const s = mi(r[1]);
  return !s || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map(mi).filter(Boolean).includes(s) ? n : a;
}
function Ea(e) {
  const t = String(e.label ?? "").trim(), n = t && !fr(t) ? t : "", r = pm(e.externalModelId || e.id), a = n || (fr(r) ? "" : r), s = kr(wr(e));
  return xm(a, s) || a;
}
function Im(e) {
  const t = String(e.externalModelId ?? "").trim();
  if (t) {
    if (t.includes("/")) return t;
    const r = String(e.providerId ?? "").trim().toLowerCase();
    return r && !_l.has(r) ? `${r}/${t}` : t;
  }
  const n = String(e.id ?? "").trim().replace(/^static:/i, "").trim();
  return !n || n.includes("::") || fr(n) ? null : n;
}
function xl(e) {
  const t = String(e.label ?? "").trim(), n = t && !fr(t) ? t : Ea(e), r = Im(e), a = [];
  return n && a.push(n), r && r !== n && a.push(r), a.length ? a.join(`
`) : null;
}
function Ra(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function Pa(e) {
  const t = Ra(e);
  if (t != null) {
    const a = ml(t);
    return a === "—" ? null : a === "free" ? "free" : `${a}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = xu(Iu(n));
  return r && r !== "–" ? r : pl(n) || null;
}
function Il(e) {
  const t = [], n = (r, a, s) => {
    if (typeof s != "number" || !Number.isFinite(s)) return;
    const o = ml(s);
    if (o === "—") return;
    const l = o === "free" ? "free" : `${o}/M`;
    t.push({ key: r, label: a, text: l, tone: Aa(s), value: s });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function La(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = dm(e);
  return t === "—" ? null : t;
}
const pi = {
  public_cloud: "Public cloud",
  managed_cloud: "Managed cloud",
  private_cloud: "Private cloud",
  edge_processing: "Edge"
};
function Cl(e, t) {
  const n = Array.isArray(e) ? e.map((a) => String(a)) : [];
  return [...new Set(n)].filter((a) => a in pi).map((a) => {
    const s = _u[a] || a, o = pi[a], l = !!(t != null && t.preferred && t.preferred === a);
    return {
      key: a,
      short: s,
      icon: a === "edge_processing" ? "☀" : void 0,
      label: l ? `${o} (preferred)` : o,
      preferred: l
    };
  });
}
function Kg(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in jr).map((r) => ({
    key: r,
    short: jr[r].short,
    label: jr[r].label
  }));
}
function ea(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function Cm(e) {
  const t = e.costCurrency || "USD", n = [], r = ea(e.inputPerM, t), a = ea(e.outputPerM, t), s = ea(e.cachedPerM, t);
  if (r && n.push(`In: ${r}`), a && n.push(`Out: ${a}`), s) {
    const c = e.cachedPerMSource === "derived";
    n.push(`Cached: ${s}${c ? " (est. 10% of input)" : ""}`);
  }
  const o = e.chatPriceCreditsPerMillion, l = pl(o);
  return l && n.push(`Billing: ${l}`), {
    lines: n,
    hasUsd: !!(r || a || s),
    hasCredits: !!l
  };
}
function kl(e) {
  const { lines: t } = Cm(e);
  return t.length ? t.join(`
`) : null;
}
function mr({ models: e, value: t, loading: n, disabled: r, onChange: a }) {
  const s = Y(null), [o, l] = I(!1), [c, u] = I(""), [f, h] = I({ left: 0, top: 0, width: 520 }), [b, x] = I(
    () => typeof localStorage > "u" ? [] : ha()
  ), y = pe(() => {
    const R = /* @__PURE__ */ new Map();
    for (const O of e) R.set(O.id, O);
    return R;
  }, [e]), p = pe(() => {
    const R = [];
    for (const O of b) {
      const L = y.get(O);
      L && R.push(L);
    }
    return R.slice(0, 5);
  }, [b, y]), N = pe(() => {
    const R = c.trim().toLowerCase();
    return R ? e.filter((O) => `${O.id} ${O.label} ${O.externalModelId || ""} ${O.providerId || ""}`.toLowerCase().includes(R)) : e;
  }, [e, c]), g = t && y.get(t) || null, S = ae(() => {
    const R = s.current;
    if (!R) return;
    const O = R.getBoundingClientRect(), L = Math.max(280, window.innerWidth - 16), A = Math.max(480, Math.round(O.width + 300)), $ = Math.min(680, A, L);
    let K = O.right - $;
    K = Math.max(8, Math.min(K, window.innerWidth - $ - 8));
    let z = O.bottom + 4;
    const ce = 420;
    z + ce > window.innerHeight - 8 && (z = Math.max(8, O.top - ce - 4)), h({ left: K, top: z, width: $ });
  }, []);
  W(() => {
    if (!o) return;
    S();
    function R(L) {
      L.key === "Escape" && l(!1);
    }
    function O(L) {
      var $;
      const A = document.getElementById("nexus-chat-model-menu");
      ($ = s.current) != null && $.contains(L.target) || A != null && A.contains(L.target) || l(!1);
    }
    return window.addEventListener("keydown", R), window.addEventListener("mousedown", O), window.addEventListener("resize", S), () => {
      window.removeEventListener("keydown", R), window.removeEventListener("mousedown", O), window.removeEventListener("resize", S);
    };
  }, [o, S]);
  function v(R) {
    R && x(ym(R)), a(R), l(!1), u("");
  }
  const _ = n ? "Loading…" : e.length ? g ? Ea(g) : "Agent default" : "No LLM catalog", k = g ? kr(wr(g)) : null, T = g ? Il(g) : [], q = g && !T.length ? Pa(g) : null, H = g ? La(g.intelligenceIndex) : null, U = g ? xl(g) : null, w = g ? kl(g) : null, P = g ? Cl(g.availableHostingTypes, { preferred: g.preferredHostingType }) : [];
  return /* @__PURE__ */ d("div", { className: "nexus-chat-model-picker", ref: s, children: [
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
          k ? /* @__PURE__ */ i(wl, { provider: k }) : null,
          /* @__PURE__ */ i("span", { className: "nexus-chat-model-picker-trigger-label", children: _ }),
          T.length || q || H || P.length ? /* @__PURE__ */ d("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            P.length ? /* @__PURE__ */ i(Nl, { badges: P }) : null,
            T.length || q ? /* @__PURE__ */ d("span", { className: "nexus-chat-model-price-col", title: w || "Catalog price", children: [
              T.map((R) => /* @__PURE__ */ d("span", { className: `nexus-chat-model-price ${R.tone}`, children: [
                /* @__PURE__ */ i("span", { className: "nexus-chat-model-price-label", children: R.label }),
                " ",
                R.text
              ] }, R.key)),
              !T.length && q ? /* @__PURE__ */ i(
                "span",
                {
                  className: `nexus-chat-model-price ${Aa(
                    (g ? Ra(g) : null) ?? (g == null ? void 0 : g.chatPriceCreditsPerMillion)
                  )}`,
                  children: q
                }
              ) : null
            ] }) : null,
            H ? /* @__PURE__ */ i("span", { className: `nexus-chat-model-intel ${fl(g == null ? void 0 : g.intelligenceIndex)}`, title: "Intelligence score", children: H }) : null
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
              gi,
              {
                model: R,
                active: R.id === t,
                onSelect: () => v(R.id)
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
                onClick: () => v(null),
                children: /* @__PURE__ */ i("span", { className: "nexus-chat-model-picker-name", children: /* @__PURE__ */ i("strong", { children: "Agent default" }) })
              }
            ),
            N.map((R) => /* @__PURE__ */ i(gi, { model: R, active: R.id === t, onSelect: () => v(R.id) }, R.id)),
            N.length ? null : /* @__PURE__ */ i("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function wl({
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
function Nl({ badges: e }) {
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
function gi({
  model: e,
  active: t,
  onSelect: n
}) {
  const r = kr(wr(e)), a = Ea(e), s = xl(e), o = Il(e), l = o.length ? null : Pa(e), c = La(e.intelligenceIndex), u = kl(e), f = Cl(e.availableHostingTypes, {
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
          /* @__PURE__ */ i(wl, { provider: r }),
          /* @__PURE__ */ i("strong", { children: a })
        ] }),
        /* @__PURE__ */ i("span", { className: "nexus-chat-model-col nexus-chat-model-col-hosting", children: /* @__PURE__ */ i(Nl, { badges: f }) }),
        /* @__PURE__ */ i("span", { className: "nexus-chat-model-col nexus-chat-model-col-intel", children: c ? /* @__PURE__ */ i(
          "span",
          {
            className: `nexus-chat-model-intel ${fl(e.intelligenceIndex)}`,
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
              className: `nexus-chat-model-price ${Aa(Ra(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: l
            }
          ) : null
        ] })
      ]
    }
  );
}
const km = 1e5, wm = 0.1;
function Nm(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function Sm(e) {
  const t = String(e || "").trim().toLowerCase().replace(/[^a-z_]/g, "");
  return t === "cache_read" || t === "token_in_cache_read" || t === "token_cache_read" || t === "cached_input" || t === "input_cache_read";
}
function pr(e) {
  const t = [e.costPricing, e.suggestedCostPricing], n = [];
  for (const r of t)
    if (Array.isArray(r))
      for (const a of r) a && typeof a == "object" && n.push(a);
    else r && typeof r == "object" && n.push(r);
  return n;
}
function Sl(e) {
  return typeof e != "number" || !Number.isFinite(e) ? null : e / km * 1e6;
}
function fa(e, t) {
  const n = t === "input" ? "token_in" : "token_out";
  for (const a of pr(e)) {
    const s = t === "input" ? a.inputUsdPerMillion ?? a.input_per_m ?? a.inputPerMillion : a.outputUsdPerMillion ?? a.output_per_m ?? a.outputPerMillion;
    if (typeof s == "number" && Number.isFinite(s)) return s;
  }
  const r = t === "input" ? e.inputUsdPerMillion ?? e.input_per_m : e.outputUsdPerMillion ?? e.output_per_m;
  if (typeof r == "number" && Number.isFinite(r)) return r;
  for (const a of pr(e)) {
    if (Nm(a.unit) !== n) continue;
    const s = Sl(a.unitPriceMillicents);
    if (s != null) return s;
  }
  return null;
}
function Tm(e) {
  const t = pr(e);
  for (const r of t) {
    if (!Sm(r.unit)) continue;
    const a = Sl(r.unitPriceMillicents);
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
function Am(e) {
  const t = Tm(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = fa(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * wm, source: "derived" };
}
function Mm(e) {
  for (const t of pr(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function Em(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const Rm = [
  "public_cloud",
  "managed_cloud",
  "private_cloud",
  "edge_processing"
], yi = {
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
function ma(e) {
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(Rm), r = [];
  for (const a of t) {
    const s = String(a ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), o = yi[s] || yi[s.replace(/_cloud$/, "")];
    o && n.has(o) && !r.includes(o) && r.push(o);
  }
  return r;
}
function Pm(e) {
  const t = ma(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : ma(e.preferredHostingType);
}
function Tl(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((o) => String(o)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, a = ma(
    e.preferredHostingType || e.hostingType
  )[0], s = Am(e);
  return {
    id: t,
    modelRef: typeof e.modelRef == "string" ? e.modelRef : void 0,
    label: String(e.catalogDisplayName || e.displayName || e.name || e.label || t),
    externalModelId: e.externalModelId != null ? String(e.externalModelId) : void 0,
    providerId: e.providerId != null ? String(e.providerId) : null,
    // http(s) URLs only — a `data:`/base64 payload is dropped here so it can
    // never ride into a picker list (and the row falls back to the letter badge).
    iconUrl: Ma(
      typeof e.iconUrl == "string" ? e.iconUrl : typeof e.providerIconUrl == "string" ? e.providerIconUrl : typeof e.logoUrl == "string" ? e.logoUrl : null
    ),
    intelligenceIndex: Em(e),
    inputPerM: fa(e, "input"),
    outputPerM: fa(e, "output"),
    cachedPerM: s.cachedPerM,
    cachedPerMSource: s.source,
    costCurrency: Mm(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: a,
    availableHostingTypes: Pm(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((o) => String(o)) : void 0
  };
}
function Lm(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of [...t, ...e]) {
    const a = Tl(r);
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
      availableHostingTypes: Al(
        s.availableHostingTypes,
        a.availableHostingTypes
      ),
      preferredHostingType: a.preferredHostingType || s.preferredHostingType,
      iconUrl: a.iconUrl || s.iconUrl,
      providerId: a.providerId || s.providerId,
      dataPolicyBadges: Ml(s.dataPolicyBadges, a.dataPolicyBadges)
    });
  }
  return [...n.values()].filter(
    (r) => Cu({
      capabilities: r.capabilities,
      category: r.category,
      externalModelId: r.externalModelId
    })
  );
}
function Al(e, t) {
  const n = [...e];
  for (const r of t) n.includes(r) || n.push(r);
  return n;
}
function Ml(e, t) {
  const n = [];
  for (const r of [...e ?? [], ...t ?? []])
    r && !n.includes(r) && n.push(r);
  return n.length ? n : void 0;
}
const Um = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), bi = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function El(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), a = [t, n, r].filter(Boolean), s = [];
  for (const o of a)
    s.push(o), !o.startsWith("~") && !o.startsWith("openrouter/") && s.push(`openrouter/${o}`);
  return [...new Set(s)];
}
function $m(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), a = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", s = /* @__PURE__ */ new Set();
  for (const o of [n, a, r, t]) {
    for (const c of El(o)) s.add(c);
    const l = String(o || "").trim();
    l && s.add(l);
  }
  return s;
}
function Bm(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of [
      n.id,
      n.modelRef,
      n.externalModelId,
      String(n.modelRef || "").replace(/^static:/, ""),
      ...El(n.externalModelId)
    ]) {
      const a = String(r || "").trim();
      a && !t.has(a) && t.set(a, n);
      const s = a.toLowerCase();
      s && !t.has(s) && t.set(s, n);
    }
  return t;
}
function Dm(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function Om(e, t) {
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
function jm(e) {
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
function Fm(e, t) {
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
    availableHostingTypes: Al(
      e.availableHostingTypes,
      t.availableHostingTypes
    ),
    dataPolicyBadges: Ml(e.dataPolicyBadges, t.dataPolicyBadges)
  };
}
function qm(e) {
  var s;
  const t = jm(e.entitlementsPayload || {}), n = Lm(e.availableRows || [], e.catalogRows || []), r = Bm(n), a = /* @__PURE__ */ new Map();
  for (const o of t) {
    const l = String(o.id || o._id || o.modelId || "").trim();
    if (!l) continue;
    const c = o.subscriptionId ? String(o.subscriptionId) : "", u = String(o.source || "").trim(), f = Array.isArray(o.routes) && o.routes.length > 0;
    if (!c && !f || u && !Um.has(u) && !l.startsWith("private::") && !l.startsWith("reseller::") && !f)
      continue;
    const h = Dm(r, $m(o)), b = Om(o, h);
    if (!b) continue;
    const x = (h != null && h.id && bi.test(String(h.id)) ? String(h.id) : null) || (o.inferenceCatalogModelId && bi.test(String(o.inferenceCatalogModelId)) ? String(o.inferenceCatalogModelId) : null), y = x || (h == null ? void 0 : h.id) || b, p = x || (h != null && h.id ? h.id : y.startsWith("static:") ? y : `static:${y}`), N = Array.isArray(o.routes) ? o.routes : [], g = (s = N.find((_) => Array.isArray(_.pricing) && _.pricing.length)) == null ? void 0 : s.pricing, S = N.map((_) => _.hostingType || _.preferredHostingType).find((_) => typeof _ == "string" && _), v = Tl({
      ...o,
      id: y,
      modelRef: p,
      displayName: (h == null ? void 0 : h.label) || o.name || o.displayName || b,
      name: (h == null ? void 0 : h.label) || o.name || o.displayName || b,
      category: o.category || (h == null ? void 0 : h.category) || "chat",
      capabilities: o.capabilities || (h == null ? void 0 : h.capabilities),
      externalModelId: o.externalModelId || (h == null ? void 0 : h.externalModelId) || b,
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
    v && (v.modelRef = p, h ? a.set(y, Fm(v, { ...h, id: y, modelRef: p })) : a.set(y, { ...v, id: y, modelRef: p }));
  }
  return [...a.values()];
}
function ar(e) {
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
function vi(e) {
  return !(!e || typeof e != "object" || "ok" in e && e.ok === !1);
}
function _i(e) {
  return !e || typeof e != "object" ? !0 : e.ok !== !0;
}
function Wm(e) {
  if (e && typeof e == "object") {
    const t = e;
    if (typeof t.message == "string" && t.message.trim()) return t.message;
    if (typeof t.error == "string" && t.error.trim()) return t.error;
  }
  return "entitlements.list failed";
}
function xi(e) {
  return Array.isArray(e.models) ? e.models : Array.isArray(e.items) ? e.items : [];
}
function Hm(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function zm(e, t) {
  const n = typeof (t == null ? void 0 : t.employeeId) == "string" ? t.employeeId.trim() : "", [r, a] = await Promise.all([
    e.send("anx.inference.models.available", {}),
    e.send("anx.inference.models.list", { publishedOnly: !1 })
  ]);
  let s = await e.send(
    "anx.ai-agents.entitlements.list",
    n ? { employeeId: n } : {}
  );
  if (n) {
    const b = ar(s);
    (_i(s) || !Hm(b)) && (s = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (_i(s))
    throw new Error(Wm(s));
  const o = vi(r) ? xi(ar(r)) : [], l = vi(a) ? xi(ar(a)) : [], c = ar(s), u = qm({
    availableRows: o,
    catalogRows: l,
    entitlementsPayload: c
  }), f = c.defaultModel ?? c.defaultModelId, h = typeof f == "string" && f.trim() ? f.trim() : null;
  return Object.assign(u, { defaultModelId: h });
}
function Vm(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((u) => u.id === n || u.modelRef === n), a = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, s = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, o = String(s).replace(/^static:/i, "");
  let l;
  a.test(o) ? l = o : String(s).startsWith("static:") ? l = String(s) : l = `static:${o}`;
  const c = { modelId: l };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const Km = Object.freeze({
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
}), Gm = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function Ym(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function pa(e, t) {
  const n = Ym(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, Km) || "");
}
function Ii(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${Gm}"></head><body>${t}</body></html>`;
}
function Jm(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return pa(typeof n == "string" ? n : "", t.purify);
}
function Xm(e = {}) {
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
}), Qm = /^image\//, Zm = /^application\/pdf$/, ep = /^(text\/html|application\/xhtml\+xml)$/, tp = /^(text\/markdown|text\/x-markdown)$/, np = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, rp = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), ap = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), sp = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function ip(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return Qm.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? Le.IMAGE : Zm.test(n) || /\.pdf$/i.test(r) ? Le.PDF : ep.test(n) || /\.html?$/i.test(r) ? Le.HTML : tp.test(n) || /\.md$/i.test(r) ? Le.MARKDOWN : rp.has(n) || /\.(docx|doc|odt)$/i.test(r) ? Le.OFFICE_WORD : ap.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? Le.TEXT : Le.OFFICE_SHEET : sp.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? Le.OFFICE_SLIDE : np.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? Le.TEXT : Le.OTHER;
}
const ta = 2e5;
function op(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function lp(e) {
  const n = await (await import("./jszip.min-DN0gYE6Q.js").then((l) => l.j)).default.loadAsync(e), r = Object.keys(n.files).filter((l) => /^ppt\/slides\/slide\d+\.xml$/i.test(l)).sort((l, c) => {
    var h, b;
    const u = Number(((h = l.match(/slide(\d+)/i)) == null ? void 0 : h[1]) || 0), f = Number(((b = c.match(/slide(\d+)/i)) == null ? void 0 : b[1]) || 0);
    return u - f;
  }), a = [], s = Object.keys(n.files).filter((l) => l.startsWith("ppt/media/"));
  for (const l of s.slice(0, 12)) {
    const c = await n.file(l).async("blob");
    (c.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|emf|wmf)$/i.test(l)) && (/\.(png|jpe?g|gif|webp)$/i.test(l) || c.type.startsWith("image/")) && a.push(URL.createObjectURL(c));
  }
  const o = [];
  for (let l = 0; l < r.length; l += 1) {
    const c = r[l], u = await n.file(c).async("string"), f = op(u);
    o.push({ index: l + 1, text: f, images: l === 0 ? a : [] });
  }
  return o;
}
async function cp(e, t) {
  const n = ip(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
  if (!r && n !== Le.OTHER)
    return { kind: "other", downloadUrl: null, message: "No URL available for this file." };
  if (n === Le.IMAGE && r)
    return { kind: "image", objectUrl: r };
  if (n === Le.PDF && r)
    return { kind: "pdf", objectUrl: r };
  if (!r)
    return { kind: "other", downloadUrl: null, message: "No preview available." };
  const a = await fetch(r);
  if (!a.ok)
    throw new Error(`Failed to fetch file (${a.status})`);
  const s = await a.arrayBuffer();
  if (n === Le.TEXT)
    return { kind: "text", text: new TextDecoder().decode(s).slice(0, ta) };
  if (n === Le.MARKDOWN) {
    const o = new TextDecoder().decode(s).slice(0, ta);
    return { kind: "markdown", html: Jm(o, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === Le.HTML) {
    const o = new TextDecoder().decode(s).slice(0, ta), l = pa(o, t.purify);
    return { kind: "html", srcdoc: Ii(l) };
  }
  if (n === Le.OFFICE_WORD) {
    const o = await import("./index-aTRBWGVt.js").then((f) => f.i), c = await (o.default || o).convertToHtml({ arrayBuffer: s }), u = pa((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: Ii(u) };
  }
  if (n === Le.OFFICE_SHEET) {
    const o = await import("./xlsx-sGWAEn_t.js"), l = o.read(s, { type: "array", cellDates: !0 }), c = l.SheetNames || [], u = c[0], f = u ? l.Sheets[u] : null, h = f ? o.utils.sheet_to_json(f, { header: 1, defval: "" }) : [], b = Xm({
      sheetName: u || "Sheet",
      rows: h,
      sheets: c.map((x) => ({ name: x }))
    });
    return {
      kind: "office-sheet",
      sheetName: b.sheetName,
      rows: b.rows,
      sheets: c
    };
  }
  if (n === Le.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await lp(s), downloadUrl: r };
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
function up(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function dp({ preview: e, name: t }) {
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
    /* @__PURE__ */ i("table", { children: /* @__PURE__ */ i("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ i("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((a, s) => /* @__PURE__ */ i("td", { children: up(a) }, s)) }, r)) }) })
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
function hp({ file: e }) {
  const [t, n] = I(null), [r, a] = I(null), [s, o] = I(!0);
  return W(() => {
    let l = !1;
    return o(!0), a(null), n(null), cp(e, {
      purify: go,
      parseMarkdown: (c) => xa.parse(String(c || ""), { async: !1 })
    }).then((c) => {
      l || n(c);
    }).catch((c) => {
      l || a(c instanceof Error ? c.message : String(c));
    }).finally(() => {
      l || o(!1);
    }), () => {
      l = !0;
    };
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), s ? /* @__PURE__ */ i("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ i(dp, { preview: t, name: e.name }) : null;
}
function Ci({ tabs: e, activeTabId: t, onSelectTab: n, onCloseTab: r }) {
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
    /* @__PURE__ */ i("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ i(hp, { file: a }, a.tabId) })
  ] });
}
function na(e, t) {
  if (!e) return t;
  const n = e.error;
  return typeof e.message == "string" && e.message || (n == null ? void 0 : n.message) || t;
}
function fp({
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
  onOpenItem: f,
  onUpload: h
}) {
  if (!e) return null;
  const b = async () => {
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
      u(na(p, "Failed to create workspace"));
      return;
    }
    c();
  }, x = async (p) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const N = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: p.id
    });
    if ((N == null ? void 0 : N.ok) === !1) {
      u(na(N, "Failed to remove item"));
      return;
    }
    c();
  }, y = async () => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const p = await t.send("anx.workspace.unlink", {
      workspaceId: r.id,
      conversationId: n || void 0
    });
    if ((p == null ? void 0 : p.ok) === !1) {
      u(na(p, "Failed to unlink workspace"));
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
            /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: s, onClick: () => void y(), children: "Unlink" })
          ] }),
          /* @__PURE__ */ i("ul", { className: "nexus-chat__workspace-list", children: (r.items || []).map((p) => /* @__PURE__ */ d("li", { children: [
            /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => f(p), children: p.label || p.fileId || p.id }),
            /* @__PURE__ */ i("span", { className: "nexus-chat__muted", children: p.mimeType || "—" }),
            /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: s,
                onClick: () => void x(p),
                children: "Remove"
              }
            )
          ] }, p.id)) })
        ] }) : null,
        /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: s, onClick: h, children: "Upload" }),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: s,
              onClick: () => void b(),
              children: r ? "Refresh" : "Create workspace"
            }
          )
        ] })
      ]
    }
  ) });
}
function ki({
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
    mp,
    {
      card: e,
      busy: s,
      error: r,
      onApprove: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ i(
    gp,
    {
      card: e,
      busy: s,
      error: r,
      onAllow: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ i(
    pp,
    {
      card: e,
      busy: s,
      error: r,
      onApprove: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ i(
    yp,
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
function mp({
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
      e.mode ? ` · ${wn(e.mode)} mode` : ""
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
function pp({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDecline: a
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Mode switch request", children: [
    /* @__PURE__ */ i("strong", { children: "Switch mode?" }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
      wn(e.from),
      " → ",
      wn(e.to)
    ] }),
    e.reason ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: e.reason }) : null,
    e.planRef ? /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
      "Plan: ",
      e.planRef
    ] }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ d("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: [
        "Switch to ",
        wn(e.to)
      ] }),
      /* @__PURE__ */ d("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: [
        "Stay in ",
        wn(e.from)
      ] })
    ] }),
    n ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function gp({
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
function yp({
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
const bp = [
  { id: "user", label: "Just me" },
  { id: "org", label: "My organization" },
  { id: "agent", label: "This agent" }
];
function wi(e) {
  return {
    title: e.title || "Active plan",
    status: e.status,
    todos: e.todos
  };
}
function Ni({
  question: e,
  chat: t,
  conversationId: n,
  onAnswered: r
}) {
  const [a, s] = I([]), [o, l] = I(""), [c, u] = I(!1), [f, h] = I(null), [b, x] = I(e.rememberDecision === !0), [y, p] = I("user"), [N, g] = I(""), S = (k) => {
    s((T) => e.multiSelect ? T.includes(k) ? T.filter((q) => q !== k) : [...T, k] : T.includes(k) ? [] : [k]);
  }, v = a.length > 0 || o.trim().length > 0, _ = async () => {
    if (v) {
      u(!0), h(null);
      try {
        const k = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: o.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: b, scope: y, why: N.trim() || null } } : {}
        });
        if (k && typeof k == "object" && "ok" in k && k.ok === !1) {
          h(k.message || "Failed to send answer");
          return;
        }
        r == null || r();
      } catch (k) {
        h(k instanceof Error ? k.message : String(k));
      } finally {
        u(!1);
      }
    }
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card nexus-ask-choice", role: "region", "aria-label": "Agent question", children: [
    /* @__PURE__ */ i("strong", { children: e.question }),
    e.summary ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: e.summary }) : null,
    /* @__PURE__ */ i("div", { className: "nexus-ask-choice__options", children: e.options.map((k) => /* @__PURE__ */ d("label", { className: "nexus-ask-choice__option", children: [
      /* @__PURE__ */ i(
        "input",
        {
          type: e.multiSelect ? "checkbox" : "radio",
          name: `ask-${e.questionId}`,
          checked: a.includes(k.id),
          disabled: c,
          onChange: () => S(k.id)
        }
      ),
      " ",
      k.label,
      k.recommended ? /* @__PURE__ */ i("span", { className: "nexus-chat__muted", children: " (recommended)" }) : null,
      k.description ? /* @__PURE__ */ d("span", { className: "nexus-chat__muted", children: [
        " — ",
        k.description
      ] }) : null
    ] }, k.id)) }),
    /* @__PURE__ */ i(
      "input",
      {
        className: "nexus-ask-choice__custom",
        type: "text",
        placeholder: "Or type your own answer…",
        "aria-label": "Type your own answer",
        value: o,
        disabled: c,
        onChange: (k) => l(k.target.value)
      }
    ),
    e.rememberDecision ? /* @__PURE__ */ d("div", { className: "nexus-ask-choice__persist", role: "group", "aria-label": "Remember this decision", children: [
      /* @__PURE__ */ d("label", { className: "nexus-ask-choice__persist-toggle", children: [
        /* @__PURE__ */ i(
          "input",
          {
            type: "checkbox",
            checked: b,
            disabled: c,
            onChange: (k) => x(k.target.checked)
          }
        ),
        " ",
        "Remember this decision"
      ] }),
      b ? /* @__PURE__ */ d("div", { className: "nexus-ask-choice__persist-details", children: [
        /* @__PURE__ */ d("label", { className: "nexus-ask-choice__persist-scope", children: [
          "Store it for:",
          " ",
          /* @__PURE__ */ i(
            "select",
            {
              value: y,
              disabled: c,
              onChange: (k) => p(k.target.value),
              children: bp.map((k) => /* @__PURE__ */ i("option", { value: k.id, children: k.label }, k.id))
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
            onChange: (k) => g(k.target.value)
          }
        )
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ i("div", { className: "nexus-chat__grant-actions", children: /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__btn--primary",
        disabled: c || !v,
        onClick: () => void _(),
        children: "Send"
      }
    ) }),
    f ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: f }) : null
  ] });
}
function Si({
  plan: e
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__plan-card", role: "region", "aria-label": "Active plan", children: [
    /* @__PURE__ */ d("div", { className: "nexus-chat__plan-head", children: [
      /* @__PURE__ */ i("strong", { children: e.title }),
      /* @__PURE__ */ d("span", { className: "nexus-chat__muted", children: [
        e.status || "active",
        " · ",
        ku(e.todos).label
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
function Ti({
  request: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = I(null), [s, o] = I(!1), l = async (c) => {
    o(!0), a(null);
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
          a(f.message || "Failed to run client tool");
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
function Ai(e) {
  var a, s;
  if (!e || typeof e != "object") return !1;
  const t = e;
  if ([t.code, t.kind, (a = t.error) == null ? void 0 : a.code, ...(t.errorObjects || []).map((o) => o == null ? void 0 : o.code)].some((o) => o === "APP_ACCESS_FORBIDDEN" || o === "APP_COMMAND_FORBIDDEN")) return !0;
  const r = [t.message, (s = t.error) == null ? void 0 : s.message, ...(t.errorObjects || []).map((o) => o == null ? void 0 : o.message)].filter(Boolean).join(" ");
  return /APP_ACCESS_FORBIDDEN|not available to app identities|OAuth2 app grant/i.test(r);
}
function Mi(e) {
  const { grantId: t, decision: n, selectedScope: r = null, transport: a = "command" } = e, s = n !== "deny_once" && r ? { scope: r } : {};
  return a === "client-tool-result" ? {
    command: "anx.communicate.client-tool.result",
    payload: { result: { approved: n === "allow_once" || n === "allow_always", decision: n, grantId: t, ...s } }
  } : {
    command: "anx.security.data-access.respond",
    payload: { grantId: t, decision: n, ...s }
  };
}
function Ei({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  dataAccessTransport: a = "command",
  onResponded: s,
  onSca: o
}) {
  var p;
  const [l, c] = I(null), [u, f] = I(!1), [h, b] = I(
    (p = e.scopeChoices) != null && p[0] ? `${e.scopeChoices[0].kind}:${e.scopeChoices[0].id}` : ""
  ), x = async (N, g) => {
    var k;
    const v = Mi({
      grantId: e.grantId,
      decision: N,
      selectedScope: g,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const T = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: v
      });
      if (T.ok) {
        s();
        return;
      }
      c(T.message || "Failed to record decision");
      return;
    }
    const _ = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: v
    }));
    if (_ && _.ok === !1) {
      c(((k = _.error) == null ? void 0 : k.message) || _.message || "Failed to record decision");
      return;
    }
    s();
  }, y = async (N) => {
    var v;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    f(!0), c(null);
    const g = (e.scopeChoices || []).find((_) => `${_.kind}:${_.id}` === h), S = g && !g.isLeaf ? { kind: g.kind, id: g.id } : null;
    try {
      if (a === "client-tool-result") {
        await x(N, S);
        return;
      }
      if (!(t != null && t.send)) {
        s();
        return;
      }
      const _ = Mi({
        grantId: e.grantId,
        decision: N,
        selectedScope: S,
        transport: "command"
      }), k = await t.send(_.command, _.payload);
      if ((k == null ? void 0 : k.kind) === "sca_required" || (k == null ? void 0 : k.responseCode) === 202) {
        o == null || o({
          authRequestId: k.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((k == null ? void 0 : k.ok) === !1) {
        if (Ai(k)) {
          await x(N, S);
          return;
        }
        c(((v = k.error) == null ? void 0 : v.message) || k.message || "Failed to record decision");
        return;
      }
      s();
    } catch (_) {
      if (Ai(_))
        try {
          await x(
            N,
            g && !g.isLeaf ? { kind: g.kind, id: g.id } : null
          );
          return;
        } catch (k) {
          c(k instanceof Error ? k.message : String(k));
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
            onChange: () => b(g)
          }
        ),
        " ",
        N.label
      ] }, g);
    }) }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: u, onClick: () => void y("allow_once"), children: "Once" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: u, onClick: () => void y("allow_always"), children: "Always" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: u, onClick: () => void y("deny_once"), children: "Deny once" }),
      /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: u, onClick: () => void y("deny_always"), children: "Never" })
    ] }),
    l ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: l }) : null
  ] });
}
function vp(e) {
  return [...e.commandNames || [], ...e.command ? [e.command] : []].filter((t, n, r) => t.trim() && r.indexOf(t) === n).slice(0, 6);
}
function Ri(e) {
  return !!(e.requiredOnboardingType && !e.onboardingSatisfied);
}
async function Pi(e, t, n) {
  var s, o, l, c, u, f, h;
  if (!(e != null && e.send)) return { kind: "ok" };
  const r = await e.send("anx.ai-agents.elevations.respond", {
    elevationId: t,
    decision: n
  });
  if ((r == null ? void 0 : r.kind) === "sca_required" || (r == null ? void 0 : r.responseCode) === 202)
    return { kind: "sca", authRequestId: r.authRequestId ?? null };
  if (!((r == null ? void 0 : r.ok) === !0 || (r == null ? void 0 : r.kind) === "ok" || (r == null ? void 0 : r.responseCode) === 200 || ((s = r == null ? void 0 : r.response) == null ? void 0 : s.responseCode) === 200)) {
    const b = ((o = r == null ? void 0 : r.error) == null ? void 0 : o.message) || ((c = (l = r == null ? void 0 : r.errorObjects) == null ? void 0 : l[0]) == null ? void 0 : c.message) || ((h = (f = (u = r == null ? void 0 : r.response) == null ? void 0 : u.errorObjects) == null ? void 0 : f[0]) == null ? void 0 : h.message) || (r == null ? void 0 : r.message) || "Failed to record decision";
    return n !== "deny" && /in status 'active'/.test(b) ? { kind: "ok" } : { kind: "error", message: b };
  }
  return { kind: "ok" };
}
async function Li(e, t) {
  const n = String(t.callId || "").trim();
  return !(e != null && e.resumeClientTool) || !n ? { ok: !0 } : e.resumeClientTool({
    callId: n,
    conversationId: t.conversationId || void 0,
    result: { approved: t.decision !== "deny", decision: t.decision }
  });
}
function Rl({
  prompts: e,
  client: t,
  chat: n,
  conversationId: r,
  onChange: a,
  onSca: s
}) {
  const [o, l] = I(null), [c, u] = I(null), [f, h] = I(!1);
  if (!e.length) return null;
  const b = e.filter((g) => g.elevationId && !Ri(g)), x = async (g, S) => {
    const v = String(g.elevationId || "").trim();
    if (!v) {
      l("Missing elevationId");
      return;
    }
    u(v), l(null);
    try {
      const _ = await Pi(t, v, S);
      if (_.kind === "sca") {
        s == null || s({
          authRequestId: _.authRequestId,
          command: "anx.ai-agents.elevations.respond"
        });
        return;
      }
      if (_.kind === "error") {
        l(_.message);
        return;
      }
      a(e.filter((k) => k.elevationId !== v)), await Li(n, {
        callId: g.callId,
        conversationId: g.conversationId ?? r,
        decision: S
      });
    } catch (_) {
      l(_ instanceof Error ? _.message : String(_));
    } finally {
      u(null);
    }
  }, y = async (g) => {
    if (!b.length) return;
    h(!0), l(null);
    const S = [...e], v = [], _ = /* @__PURE__ */ new Set();
    let k;
    try {
      for (const T of b) {
        const q = String(T.elevationId || "").trim();
        if (!q) continue;
        const H = await Pi(t, q, g);
        if (H.kind === "sca") {
          s == null || s({
            authRequestId: H.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (H.kind === "error") {
          v.push(`${T.pack || q}: ${H.message}`);
          continue;
        }
        const U = S.findIndex((P) => P.elevationId === q);
        U >= 0 && S.splice(U, 1);
        const w = String(T.callId || "").trim();
        w && (_.add(w), k = k ?? T.conversationId);
      }
      a(S), v.length && l(v[0]);
      for (const T of _)
        await Li(n, {
          callId: T,
          conversationId: k ?? r,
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
    N && b.length > 1 ? /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
      /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          disabled: p,
          onClick: () => void y("deny"),
          children: "Deny all"
        }
      ),
      /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: p,
          onClick: () => void y("allow_session"),
          children: "Allow all for conversation"
        }
      )
    ] }) : null,
    /* @__PURE__ */ i("ul", { className: "nexus-chat__elevation-items", children: e.map((g) => {
      const S = String(g.elevationId || ""), v = Ri(g), _ = vp(g), k = c === S || f;
      return /* @__PURE__ */ d("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__elevation-item-head", children: [
          g.pack ? /* @__PURE__ */ i("span", { className: "nexus-chat__elevation-pack", children: g.pack }) : null,
          /* @__PURE__ */ i("p", { className: "nexus-chat__elevation-reason", children: g.reason || g.message || "This action needs your approval before the agent can continue." })
        ] }),
        _.length ? /* @__PURE__ */ i("ul", { className: "nexus-chat__elevation-commands", children: _.map((T) => /* @__PURE__ */ i("li", { children: /* @__PURE__ */ i("code", { children: T }) }, T)) }) : null,
        v ? /* @__PURE__ */ d("div", { className: "nexus-chat__error", children: [
          "Complete ",
          g.requiredOnboardingType,
          " onboarding before granting this permission."
        ] }) : /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: k,
              onClick: () => void x(g, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: k,
              onClick: () => void x(g, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: k,
              onClick: () => void x(g, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: k,
              onClick: () => void x(g, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        v ? null : /* @__PURE__ */ d("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ i("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, S || _[0] || g.pack || "elevation");
    }) }),
    o ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: _p(o) }) : null
  ] });
}
function Gg({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  onResponded: a,
  onSca: s
}) {
  return /* @__PURE__ */ i(
    Rl,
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
function _p(e) {
  return e === "COMMAND_NOT_ALLOWED" || e.includes("COMMAND_NOT_ALLOWED") ? "This app cannot record that decision yet." : /OAuth2 app grant|APP_COMMAND_FORBIDDEN/i.test(e) ? "Sign in again so this app can approve agent permissions." : e;
}
function Ui({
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
function xp(e) {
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
function Pl(e) {
  if (!Array.isArray(e) || !e.length) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (String(r.status || "").toLowerCase() !== "pending") continue;
    const a = xp(r);
    !(a != null && a.elevationId) || n.has(a.elevationId) || (n.add(a.elevationId), t.push(a));
  }
  return t;
}
function Yg(e) {
  return Pl(e)[0] || null;
}
function $i(e, t = {}) {
  const n = Array.isArray(e) ? e : [], r = t.conversationId || null, a = t.callId || null;
  return n.map((s) => ({
    ...s,
    conversationId: s.conversationId ?? r,
    callId: s.callId ?? a
  }));
}
function Ip(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  if (t.ok === !1) return [];
  const n = t.responseObject ?? t.data;
  return Array.isArray(n) ? n : [];
}
function Bi(e, t) {
  if (!t) return [...e];
  const n = String(t.elevationId || "").trim();
  if (!n) return [...e];
  const r = { ...t, elevationId: n }, a = e.findIndex((o) => o.elevationId === n);
  if (a < 0) return [...e, r];
  const s = [...e];
  return s[a] = { ...s[a], ...r }, s;
}
function Jg(e, t) {
  const n = String(t || "").trim();
  return n ? e.filter((r) => r.elevationId !== n) : [...e];
}
function Di(e) {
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
const Oi = va("nexus-chat-react");
function ji(e) {
  if (!e || typeof e != "object") return [];
  const t = e, n = t.responseObject ?? t.data ?? t;
  if (Array.isArray(n)) return n;
  if (n && typeof n == "object") {
    const r = n.items || n.assets;
    if (Array.isArray(r)) return r;
  }
  return [];
}
function Cp(e) {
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
function kp({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: a }) {
  var L;
  const [s, o] = I([]), [l, c] = I("me"), [u, f] = I({ v: 1 }), [h, b] = I([]), [x, y] = I(null), [p, N] = I(null), [g, S] = I(null), [v, _] = I(!1), [k, T] = I(null), q = pe(
    () => [{ kind: "me", id: "me", label: "Me" }, ...s],
    [s]
  ), H = ae(async () => {
    if (n != null && n.send)
      try {
        const A = await n.send("anx.ai-agents.virtual-employees.list", {}), $ = ji(A);
        o(
          $.map((K) => {
            if (!K || typeof K != "object") return null;
            const z = K, ce = String(z.id || z._id || z.virtualEmployeeId || "");
            if (!ce) return null;
            const G = String(z.displayName || z.name || ce);
            return { kind: "agent", id: ce, label: G };
          }).filter((K) => !!K)
        );
      } catch {
        o([]);
      }
  }, [n]), U = ae(async () => {
    if (n != null && n.send) {
      y(null);
      try {
        const A = await n.send("anx.inference.avatar-assets.list", {}), $ = ji(A).map(Cp).filter((z) => !!z), K = a || null;
        b(
          $.filter(
            (z) => z.visibility === "public" && z.validationStatus === "verified" ? !0 : K != null && z.ownerId === K
          )
        );
      } catch (A) {
        y(
          A instanceof Error ? A.message : "Avatar catalog unavailable (commands may not be deployed yet)."
        ), b([]);
      }
    }
  }, [n, a]);
  if (W(() => {
    e && (H(), U());
  }, [e, H, U]), W(() => {
    const A = Oi.get(l) || { v: 1 };
    f(cr(A, { v: 1 })), N(null), S(null);
  }, [l]), !e) return null;
  const w = (A) => {
    f(($) => cr($, { ...A, v: 1 }));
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
    Oi.set(l, A);
    const $ = mo(A);
    try {
      if (!(n != null && n.send)) {
        S("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const K = await n.send("anx.users.profile.update", {
          profile: $,
          ...$
        });
        if ((K == null ? void 0 : K.ok) === !1) {
          N(K.message || "Profile update failed");
          return;
        }
      } else {
        const K = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: $.presence,
          vrmUrl: $.vrmUrl,
          avatar3dUrl: $.avatar3dUrl,
          publicProfile: $
        });
        if ((K == null ? void 0 : K.ok) === !1) {
          N(K.message || "Agent update failed");
          return;
        }
      }
      S("Saved");
    } catch (K) {
      N(K instanceof Error ? K.message : String(K));
    } finally {
      _(!1);
    }
  }, R = async (A) => {
    if (!(!A || !(n != null && n.send))) {
      T(null), _(!0);
      try {
        const $ = await A.arrayBuffer(), K = new Uint8Array($);
        let z = "";
        for (let _e = 0; _e < K.length; _e += 1) z += String.fromCharCode(K[_e]);
        const ce = btoa(z), G = A.name.toLowerCase(), se = G.endsWith(".vrma") ? "vrma" : G.endsWith(".vrm") ? "vrm" : void 0, ie = await n.send("anx.inference.avatar-assets.upload", {
          filename: A.name,
          mimeType: A.type || "application/octet-stream",
          dataBase64: ce,
          visibility: "private",
          license: "owner",
          ...se ? { kind: se } : {}
        });
        if ((ie == null ? void 0 : ie.ok) === !1) {
          T(ie.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const me = ie.responseObject || ie.data, ye = me && typeof me.id == "string" ? me.id : null;
        if (ye) {
          const _e = Di({
            id: ye,
            url: me == null ? void 0 : me.url,
            kind: (me == null ? void 0 : me.kind) || se,
            validationStatus: (me == null ? void 0 : me.validationStatus) || "pending_admin"
          });
          _e ? w(_e) : T("Upload did not return a catalog URL.");
        } else
          T("Upload did not return a catalog asset id.");
        await U();
      } catch ($) {
        T(
          $ instanceof Error ? $.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        _(!1);
      }
    }
  }, O = async (A, $) => {
    if (!(!(n != null && n.send) || !r)) {
      _(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: A,
          validationStatus: $
        }), await U();
      } catch (K) {
        y(K instanceof Error ? K.message : "set-validation failed");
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
                const $ = A.target.value || null;
                if ($ != null && $.startsWith("blob:")) {
                  T("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                w({
                  vrmUrl: $,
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
                const $ = A.target.value || null;
                if ($ != null && $.startsWith("blob:")) {
                  T("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                w({
                  gestureManifestUrl: $,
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
          x ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: x }) : null,
          /* @__PURE__ */ i(
            "input",
            {
              type: "file",
              accept: ".vrm,.vrma,model/*,*/*",
              disabled: v || !n,
              onChange: (A) => {
                var $;
                return void R((($ = A.target.files) == null ? void 0 : $[0]) || null);
              }
            }
          ),
          k ? /* @__PURE__ */ i("div", { className: "nexus-chat__error", children: k }) : null,
          /* @__PURE__ */ i("ul", { className: "nexus-chat__asset-list", children: h.map((A) => {
            var $, K;
            return /* @__PURE__ */ d("li", { children: [
              /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !A.url || A.url.startsWith("blob:"),
                  onClick: () => {
                    const z = Di(A);
                    z && w(z);
                  },
                  children: "Use"
                }
              ),
              vd(A) && A.url && !A.url.startsWith("blob:") ? /* @__PURE__ */ i(
                Pt,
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
                  (($ = A.details) == null ? void 0 : $.clamav) == null ? "—" : JSON.stringify(A.details.clamav)
                ] }),
                /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
                  "aiReview: ",
                  ((K = A.details) == null ? void 0 : K.aiReview) == null ? "null" : JSON.stringify(A.details.aiReview)
                ] })
              ] }),
              r ? /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
                /* @__PURE__ */ i(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: v,
                    onClick: () => void O(A.id, "verified"),
                    children: "Verify"
                  }
                ),
                /* @__PURE__ */ i(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: v,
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
            disabled: v,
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
function wp({
  conversationId: e,
  title: t,
  store: n = Nt
}) {
  const r = yr(e, n), a = r.speaking, s = r.autoVoice;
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
const Np = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function Sp(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const Fi = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function Tp(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function qi(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return rl(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const Ll = "anx-chat-session-list:latest-only";
function Ap(e = !1) {
  try {
    const t = localStorage.getItem(Ll);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function Mp(e) {
  try {
    localStorage.setItem(Ll, e ? "1" : "0");
  } catch {
  }
}
function Wi(e) {
  const [t, n] = I("all"), [r, a] = I(""), [s, o] = I(!1), [l, c] = I(!1), [u, f] = I(() => Ap(!1)), [h, b] = I({}), [x, y] = I(null), p = Y(null), g = e.identities.filter((w) => !e.hiddenKeys.includes(w.key)).length > 1, S = pe(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), v = (w) => {
    if (!w) return null;
    const P = e.identities.find((R) => R.orgId === w);
    return (P == null ? void 0 : P.label) || null;
  }, _ = pe(() => {
    const w = Fi.find((P) => P.id === t);
    return w ? `Filter: ${w.label}` : "Filter";
  }, [t]), { rows: k, nestedByParent: T } = pe(() => {
    const w = r.trim().toLowerCase(), { parents: P, children: R } = xf(e.rows), O = /* @__PURE__ */ new Map();
    for (const A of P) {
      const $ = _f(A, e.rows, {
        parentFocused: A.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      $.length && O.set(A.conversationId, $);
    }
    let L = [...P, ...R].filter((A) => hf(A, t)).filter((A) => !w || `${A.title} ${A.summary} ${A.agentName || ""}`.toLowerCase().includes(w) ? !0 : mn(A) ? !1 : (O.get(A.conversationId) || []).some(
      (K) => `${K.title} ${K.summary}`.toLowerCase().includes(w)
    )).sort((A, $) => $.updatedAt - A.updatedAt);
    return u && (L = If(L, { isActive: (A) => A.id === e.activeRowId })), { rows: L, nestedByParent: O };
  }, [e.rows, e.activeRowId, t, r, u]), q = () => {
    o(!1), c(!1), y(null);
  };
  W(() => {
    const w = (P) => {
      const R = p.current;
      R && P.target instanceof Node && R.contains(P.target) || (q(), b((O) => Object.values(O).some(Boolean) ? {} : O));
    };
    return document.addEventListener("pointerdown", w, !0), () => document.removeEventListener("pointerdown", w, !0);
  }, []);
  const H = () => {
    f((w) => (Mp(!w), !w));
  }, U = (w, P) => {
    P.preventDefault(), P.stopPropagation(), o(!1), c(!1), y({ row: w, x: P.clientX || 0, y: P.clientY || 0 });
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__inbox", ref: p, children: [
    /* @__PURE__ */ d("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ d("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ i("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ i(dh, { className: "nexus-chat__session-search-icon", size: 14 }),
        /* @__PURE__ */ i(
          "input",
          {
            value: r,
            type: "search",
            onChange: (w) => a(w.target.value),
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
            title: _,
            "aria-label": _,
            "aria-haspopup": "listbox",
            "aria-expanded": s,
            onClick: (w) => {
              w.stopPropagation(), c(!1), o((P) => !P);
            },
            children: /* @__PURE__ */ i(ch, { size: 14 })
          }
        ),
        s ? /* @__PURE__ */ i("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: Fi.map((w) => /* @__PURE__ */ i(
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
            children: /* @__PURE__ */ i(uh, { size: 15 })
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
      const P = e.hiddenKeys.includes(w.key), R = kf(w, e.identityStatus), O = rl(R), L = Tp(w);
      return /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${w.orgId ? "" : " nexus-chat__identity-chip--private"}${P ? " is-hidden" : ""}${O ? " is-error" : ""}`,
          title: qi(w, P, R),
          "aria-label": qi(w, P, R),
          "aria-pressed": !P,
          onClick: (A) => {
            A.stopPropagation(), e.onToggleIdentity(w.key);
          },
          children: L ? /* @__PURE__ */ i(
            Pt,
            {
              src: L,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ i("span", { className: "nexus-chat__identity-initials", children: an(w.label) })
            }
          ) : /* @__PURE__ */ i("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ i("span", { className: "nexus-chat__identity-initials", children: an(w.label) }) })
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
            /* @__PURE__ */ i(fh, { size: 12 }),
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
            w.stopPropagation(), H();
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
      e.loading && !k.length ? [0, 1, 2, 3].map((w) => /* @__PURE__ */ i("div", { className: "nexus-chat__skeleton" }, w)) : null,
      !e.loading && !k.length ? /* @__PURE__ */ i("p", { className: "nexus-chat__empty", children: "No conversations yet. Start a chat with an agent." }) : null,
      k.map((w) => {
        var K;
        const P = ya(w, e.highlightAgentId), R = vf(w, v(w.orgId)), O = yf(w, e.activityConnectionStatus || "disconnected"), L = T.get(w.conversationId) || [], A = !!h[w.conversationId], $ = L.filter((z) => z.streaming).length;
        return /* @__PURE__ */ d(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === w.id ? " is-active" : ""}${P ? " nexus-chat__session-row--highlight" : ""}${A ? " is-nest-open" : ""}`,
            "aria-current": P ? "true" : void 0,
            onClick: () => e.onOpen(w),
            onContextMenu: (z) => U(w, z),
            children: [
              /* @__PURE__ */ d("span", { className: "nexus-chat__session-stack", children: [
                da(w, g) ? /* @__PURE__ */ i(
                  Pt,
                  {
                    src: da(w, g) || "",
                    alt: ((K = w.ownerAttribution) == null ? void 0 : K.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ d("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ i("span", { className: "nexus-chat__session-face", children: w.avatarUrl ? /* @__PURE__ */ i(
                    Pt,
                    {
                      src: w.avatarUrl,
                      alt: "",
                      fallback: an(w.avatarName || w.title)
                    }
                  ) : /* @__PURE__ */ i("span", { className: "nexus-chat__session-initials", children: an(w.avatarName || w.title) }) }),
                  /* @__PURE__ */ i(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${O}`,
                      title: bf(O),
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
                  /* @__PURE__ */ i(wp, { conversationId: w.conversationId, title: `Voice: ${w.title}` })
                ] }),
                L.length || w.activeSubAgentCount || w.summary || R ? /* @__PURE__ */ d("span", { className: "nexus-chat__session-subtitle", children: [
                  L.length ? /* @__PURE__ */ d(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${$ ? " is-live" : ""}${A ? " is-open" : ""}`,
                      "aria-expanded": A,
                      title: $ ? `${$} running · click to ${A ? "collapse" : "expand"}` : `Subagents · click to ${A ? "collapse" : "expand"}`,
                      onClick: (z) => {
                        z.stopPropagation(), b((ce) => ce[w.conversationId] ? {} : { [w.conversationId]: !0 });
                      },
                      children: [
                        $ ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-label", children: $ && $ === L.length ? $ === 1 ? "1 subagent" : `${$} subagents` : $ ? `${$}/${L.length} subagents` : L.length === 1 ? "1 subagent" : `${L.length} subagents` }),
                        /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: A ? "▾" : "▸" })
                      ]
                    }
                  ) : w.activeSubAgentCount ? /* @__PURE__ */ d("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ i("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-label", children: w.activeSubAgentCount === 1 ? "1 subagent" : `${w.activeSubAgentCount} subagents` })
                  ] }) : w.summary ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-subtitle-text", children: w.summary }) : null,
                  R && !L.length && !w.activeSubAgentCount ? /* @__PURE__ */ i("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${R.tone}`, children: R.text }) : null
                ] }) : null,
                A && L.length ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest", role: "list", onClick: (z) => z.stopPropagation(), children: L.map((z) => /* @__PURE__ */ d(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${z.id === e.activeRowId ? " is-active" : ""}${z.streaming ? " is-live" : ""}`,
                    title: z.title,
                    onClick: (ce) => {
                      ce.stopPropagation(), e.onOpen(z);
                    },
                    children: [
                      /* @__PURE__ */ i(
                        "span",
                        {
                          className: `nexus-chat__session-nest-dot${z.streaming ? " is-live" : " is-done"}`,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-name", children: z.title }),
                      z.streaming ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-meta", children: "live" }) : z.unreadCount ? /* @__PURE__ */ i("span", { className: "nexus-chat__session-nest-meta is-unread", children: z.unreadCount }) : null
                    ]
                  },
                  z.id
                )) }) : null
              ] }),
              /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__session-kebab",
                  title: "Actions",
                  "aria-label": `Actions for ${w.title}`,
                  onClick: (z) => U(w, z),
                  children: /* @__PURE__ */ i(hh, { size: 14 })
                }
              )
            ]
          },
          w.id
        );
      })
    ] }),
    x ? /* @__PURE__ */ i(
      "div",
      {
        className: "nexus-chat__session-menu-root",
        role: "presentation",
        onClick: () => y(null),
        onContextMenu: (w) => {
          w.preventDefault(), y(null);
        },
        children: /* @__PURE__ */ i(
          "ul",
          {
            className: "nexus-chat__session-context",
            role: "menu",
            style: { top: x.y, left: x.x },
            children: Sp(x.row).map((w) => /* @__PURE__ */ i(
              "li",
              {
                role: "menuitem",
                onClick: (P) => {
                  var R;
                  P.stopPropagation(), y(null), (R = e.onRowAction) == null || R.call(e, w, x.row);
                },
                children: Np[w]
              },
              w
            ))
          }
        )
      }
    ) : null
  ] });
}
function Hi(e) {
  return !e || e.type !== "agent" ? !1 : !!(e.scope === "org" || e.orgId);
}
function Ep(e, t) {
  const n = Array.isArray(e) ? e.filter(Boolean) : [];
  return t === "agent" ? n.filter((r) => r.type === "agent" || r.type === "asset_agent") : n.filter((r) => r.type === "user");
}
function zi(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => String(r.name || "").toLowerCase().includes(n)) : e;
}
function Vi(e) {
  return e.filter((t) => t.contacts.length);
}
function Rp(e, t, n = "general") {
  if (t !== "agent")
    return [{ id: "people", label: null, contacts: e }];
  const r = e.filter((u) => u.type === "agent"), a = e.filter((u) => u.type === "asset_agent"), s = r.filter((u) => !Hi(u)), o = r.filter((u) => Hi(u)), l = a.filter((u) => u.relation !== "operator"), c = a.filter((u) => u.relation === "operator");
  return Vi(n === "assets" ? [
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ] : [
    { id: "own_agents", label: "Own agents", contacts: s },
    { id: "org_agents", label: "Org agents", contacts: o },
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ]);
}
function Pp(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const r of e) {
    const a = String((r == null ? void 0 : r.id) || "").trim();
    !a || t.has(a) || (t.add(a), n.push(r));
  }
  return n;
}
function sn(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Lp(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of [e.id, e.virtualEmployeeId, e.agentId, e.assetId]) {
    const r = sn(n);
    r && t.add(r);
  }
  for (const n of e.aliases || []) {
    const r = sn(n);
    r && t.add(r);
  }
  return Array.from(t);
}
function Up(e) {
  const t = /* @__PURE__ */ new Map();
  for (const l of e.grants) {
    const c = sn(l == null ? void 0 : l.clientId);
    if (!c) continue;
    const u = sn(l.clientName) || c;
    t.has(c) || t.set(c, u);
  }
  const n = /* @__PURE__ */ new Map();
  for (const l of e.contacts)
    if (!(l.type !== "agent" && l.type !== "asset_agent"))
      for (const c of Lp(l))
        n.has(c) || n.set(c, l);
  const r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const l of e.installs) {
    if ((l == null ? void 0 : l.enabled) === !1) continue;
    const c = sn(l == null ? void 0 : l.oauthClientId);
    if (!c) continue;
    const u = l.target && typeof l.target == "object" ? l.target : {}, f = sn(u.veId);
    if (!f) continue;
    const h = n.get(f);
    if (!h) continue;
    let b = r.get(c);
    b || (b = [], r.set(c, b), a.set(c, /* @__PURE__ */ new Set()));
    const x = String(h.id || "").trim();
    !x || a.get(c).has(x) || (a.get(c).add(x), b.push(h));
  }
  const s = [], o = /* @__PURE__ */ new Set([...t.keys(), ...r.keys()]);
  for (const l of o)
    s.push({
      clientId: l,
      label: t.get(l) || l,
      agents: r.get(l) || []
    });
  return s.sort((l, c) => !!l.agents.length != !!c.agents.length ? l.agents.length ? -1 : 1 : l.label.localeCompare(c.label)), s;
}
function $p(e) {
  return e.filter((t) => t.agents.length > 0).map((t) => ({ id: `app:${t.clientId}`, label: t.label, contacts: t.agents }));
}
function Ki(e, t = Date.now()) {
  const n = Math.max(0, t - (Number.isFinite(e) ? e : t)), r = Math.floor(n / 6e4);
  if (r < 1) return "just now";
  if (r < 60) return `${r}m ago`;
  const a = Math.floor(r / 60);
  if (a < 24) return `${a}h ago`;
  const s = Math.floor(a / 24);
  if (s < 7) return `${s}d ago`;
  const o = Math.floor(s / 7);
  if (o < 5) return `${o}w ago`;
  const l = Math.floor(s / 30);
  return l < 12 ? `${l}mo ago` : `${Math.floor(s / 365)}y ago`;
}
function Gi(e) {
  return e === "agent" ? "Message agent" : "Direct message";
}
function Yi(e, t) {
  return e !== "agent" ? "Search people…" : t === "assets" ? "Search assets…" : t === "apps" ? "Search app agents…" : "Search agents and assets…";
}
function Bp(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : t === "apps" ? "No app agents found" : "No agents found";
}
function Dp(e) {
  return String(e.id || "").trim();
}
function Ji(e) {
  const [t, n] = I(""), [r, a] = I(""), [s, o] = I("general"), [l, c] = I(!1);
  W(() => {
    e.open && (n(""), a(""), o("general"), c(!1));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const y = (p) => {
      p.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", y), () => document.removeEventListener("keydown", y);
  }, [e.open, e.onClose]);
  const u = pe(() => {
    if (e.mode === "agent" && s === "apps")
      return $p(e.apps || []).map((p) => ({
        ...p,
        contacts: zi(p.contacts, t)
      }));
    const y = zi(
      Pp(Ep(e.contacts, e.mode)),
      t
    );
    return Rp(y, e.mode, s);
  }, [e.contacts, e.mode, e.apps, s, t]), f = pe(
    () => u.reduce((y, p) => y + p.contacts.length, 0),
    [u]
  ), h = pe(
    () => new Set((e.resumableContactIds || []).map((y) => String(y || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  if (!e.open) return null;
  const b = e.mode === "agent", x = (y) => e.onSelect({
    contact: y,
    name: r.trim(),
    forceNew: b ? !0 : l
  });
  return /* @__PURE__ */ d("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": Gi(e.mode), children: [
    /* @__PURE__ */ i("div", { className: "nexus-chat__picker-backdrop", onClick: e.onClose }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ d("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ i("strong", { children: Gi(e.mode) }),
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
        b ? /* @__PURE__ */ d("div", { className: "nexus-chat__picker-tabs", role: "tablist", children: [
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
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": s === "apps",
              className: `nexus-chat__picker-tab${s === "apps" ? " is-active" : ""}`,
              onClick: () => o("apps"),
              children: "Apps"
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
            placeholder: Yi(e.mode, s),
            "aria-label": Yi(e.mode, s),
            onChange: (y) => n(y.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ i("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ d("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          u.map((y) => /* @__PURE__ */ d("li", { className: "nexus-chat__picker-group", children: [
            y.label ? /* @__PURE__ */ i("div", { className: "nexus-chat__picker-group-label", children: y.label }) : null,
            /* @__PURE__ */ i("ul", { className: "nexus-chat__picker-group-list", children: y.contacts.map((p) => {
              var S;
              const N = Dp(p), g = b ? (S = e.lastByContactId) == null ? void 0 : S[N] : void 0;
              return /* @__PURE__ */ d("li", { className: "nexus-chat__picker-item", children: [
                /* @__PURE__ */ d(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": "false",
                    className: "nexus-chat__picker-row",
                    disabled: e.saving,
                    onClick: () => x(p),
                    children: [
                      /* @__PURE__ */ i("span", { className: "nexus-chat__picker-avatar", children: p.avatarUrl ? /* @__PURE__ */ i(
                        Pt,
                        {
                          src: p.avatarUrl,
                          alt: "",
                          fallback: an(p.name)
                        }
                      ) : an(p.name) }),
                      /* @__PURE__ */ i("span", { className: "nexus-chat__picker-name", children: p.name }),
                      e.mode === "dm" && h.has(N) ? /* @__PURE__ */ i("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
                      p.type === "asset_agent" ? /* @__PURE__ */ i("span", { className: "nexus-chat__picker-tag", children: "Asset" }) : null
                    ]
                  }
                ),
                b ? /* @__PURE__ */ d("div", { className: "nexus-chat__picker-row-actions", children: [
                  g && e.onOpenLast ? /* @__PURE__ */ d(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__picker-row-action",
                      disabled: e.saving,
                      title: `Open the last conversation (${Ki(g.updatedAt)})`,
                      onClick: () => {
                        var v;
                        return (v = e.onOpenLast) == null ? void 0 : v.call(e, p);
                      },
                      children: [
                        "Open last · ",
                        Ki(g.updatedAt)
                      ]
                    }
                  ) : null,
                  /* @__PURE__ */ i(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__picker-row-action",
                      disabled: e.saving,
                      title: "Start a new conversation",
                      onClick: () => x(p),
                      children: "New Chat"
                    }
                  )
                ] }) : null
              ] }, p.id);
            }) })
          ] }, y.id)),
          f ? null : /* @__PURE__ */ i("li", { className: "nexus-chat__picker-empty", children: Bp(e.mode, s) })
        ] })
      ] })
    ] })
  ] });
}
function ra(e, t) {
  if (!e || typeof e != "object") return [];
  const n = e;
  if (n.ok === !1) return [];
  const r = n.data && typeof n.data == "object" ? n.data : n.responseObject && typeof n.responseObject == "object" ? n.responseObject : n;
  for (const a of t) {
    const s = r[a];
    if (Array.isArray(s))
      return s.filter((o) => !!o && typeof o == "object");
  }
  return [];
}
async function Op(e, t) {
  const n = (o, l) => e.send(o, l).catch(() => null), [r, a, s] = await Promise.all([
    n("anx.oauth2.grants.list", { limit: 100 }),
    n("anx.oauth2.org.grants.list", { limit: 100 }),
    n("anx.ai-agents.app-installs.list", {})
  ]);
  return Up({
    grants: [...ra(r, ["items", "grants"]), ...ra(a, ["items", "grants"])],
    installs: ra(s, ["installs"]),
    contacts: t
  });
}
function Ua(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function jp(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: Ua(t, n) };
  }).filter((t) => t.id);
}
function Fp(e) {
  return (e || []).filter((t) => t && t.type === "asset_agent").map((t) => {
    const n = String(t.assetId || ""), r = String(t.assetAgentKey || "");
    return {
      key: `asset_agent:${n}:${r}`,
      type: "asset_agent",
      id: n,
      assetAgentKey: r,
      label: Ua(t, r || n)
    };
  }).filter((t) => t.id && t.assetAgentKey);
}
function qp(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: Ua(t, t.id) })).filter((t) => t.id);
}
const gr = 30 * 24 * 3600, Wp = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(gr), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function Hp(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : gr;
}
function zp(e) {
  const [t, n] = I(""), [r, a] = I([]), [s, o] = I([]), [l, c] = I([]), [u, f] = I(String(gr));
  W(() => {
    e.open && (n(""), a([]), o([]), c([]), f(String(gr)));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const g = (S) => {
      S.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", g), () => document.removeEventListener("keydown", g);
  }, [e.open, e.onCancel]);
  const h = pe(() => jp(e.contacts), [e.contacts]), b = pe(() => Fp(e.contacts), [e.contacts]), x = pe(() => qp(e.contacts), [e.contacts]), y = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const p = (g, S, v) => {
    S(g.includes(v) ? g.filter((_) => _ !== v) : [...g, v]);
  }, N = () => {
    if (!y) return;
    const g = [
      ...r.map((v) => h.find((_) => _.key === v)).filter((v) => !!v).map((v) => ({ type: "agent", id: v.id, displayName: v.label })),
      ...s.map((v) => b.find((_) => _.key === v)).filter((v) => !!v).map((v) => ({
        type: "asset_agent",
        id: v.id,
        assetAgentKey: v.assetAgentKey,
        displayName: v.label
      }))
    ], S = l.map((v) => x.find((_) => _.key === v)).filter((v) => !!v).map((v) => ({ type: "user", id: v.id, displayName: v.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: g,
      participants: S,
      messageTtlSeconds: Hp(u),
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
      ] }) : /* @__PURE__ */ d(Qt, { children: [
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
                onChange: () => p(r, a, g.key)
              }
            ),
            /* @__PURE__ */ i("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        b.length ? /* @__PURE__ */ d("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ i("legend", { children: "Asset agents" }),
          /* @__PURE__ */ i("div", { className: "nexus-chat__picker-checklist", children: b.map((g) => /* @__PURE__ */ d("label", { className: "nexus-chat__picker-check", children: [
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
        x.length ? /* @__PURE__ */ d("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ i("legend", { children: "People" }),
          /* @__PURE__ */ i("div", { className: "nexus-chat__picker-checklist", children: x.map((g) => /* @__PURE__ */ d("label", { className: "nexus-chat__picker-check", children: [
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
          /* @__PURE__ */ i("select", { value: u, onChange: (g) => f(g.target.value), children: Wp.map((g) => /* @__PURE__ */ i("option", { value: g.value, children: g.label }, g.value)) })
        ] }),
        e.error ? /* @__PURE__ */ i("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ d("div", { className: "nexus-chat__picker-actions", children: [
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", disabled: e.saving, onClick: e.onCancel, children: "Cancel" }),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: !y,
              onClick: N,
              children: e.saving ? "Creating…" : "Create"
            }
          )
        ] })
      ] }) })
    ] })
  ] });
}
async function Vp(e, t, n) {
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
  const { conversationId: r } = await cn(e, t.id, t, { forceNew: !0 });
  return { conversationId: r, roomId: null };
}
const Ul = 25;
async function Kp(e, t) {
  const n = String(t.id || "").trim();
  if (!n) return null;
  let r;
  try {
    r = await e.listRooms();
  } catch {
    return null;
  }
  const a = String(t.name || "").trim().toLowerCase(), s = r.filter((o) => String(o.type || "") === "dm").filter((o) => a ? (Array.isArray(o.participantNames) ? o.participantNames : []).some((c) => String(c || "").trim().toLowerCase() === a) : !0).slice(0, Ul);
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
async function Gp(e) {
  let t;
  try {
    t = await e.listRooms();
  } catch {
    return [];
  }
  const n = t.filter((a) => String(a.type || "") === "dm").slice(0, Ul), r = /* @__PURE__ */ new Set();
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
async function Yp(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const s = await Kp(e, t);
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
async function Jp(e, t) {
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
const Xp = 0.125, Qp = -2, Zp = 3, $l = "anx-chat-text-scale-delta";
function ln(e) {
  return Number.isFinite(e) ? Math.max(Qp, Math.min(Zp, Math.round(e))) : 0;
}
function eg(e) {
  return 1 + ln(e) * Xp;
}
function tg(e, t = "14px") {
  const n = ln(e);
  return n === 0 ? null : `calc(${t} * ${eg(n)})`;
}
function ng(e = 0) {
  try {
    const t = localStorage.getItem($l);
    return t == null ? ln(e) : ln(Number(t));
  } catch {
    return ln(e);
  }
}
function rg(e) {
  try {
    localStorage.setItem($l, String(ln(e)));
  } catch {
  }
}
function ag(e, t) {
  if (!e) return;
  const n = tg(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function sg(e) {
  var l, c;
  const t = !!((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) != null && c.trim()), n = wu({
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
    highlightAgentId: Nu(e.highlightAgentId)
  };
}
function Xi({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const a = Su({ runs: e, ledger: t });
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
function Qi({
  className: e,
  compact: t,
  ...n
}) {
  const r = po(n);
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
function ig(e) {
  var r, a, s;
  const t = (a = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && a.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? Mu(t, e.contactName) : ((s = e.contactName) == null ? void 0 : s.trim()) || "Nexus Chat",
    avatarUrl: Au((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: Tu({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function og(e) {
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
const Zi = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], lg = {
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
function cg(e) {
  const t = lg[e];
  return t || e.replace(/_/g, " ").replace(/\b\w/g, (n) => n.toUpperCase());
}
function eo(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? null : e;
}
function to(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function Bl(e) {
  const t = eo(e.snapshot), r = (Array.isArray(t == null ? void 0 : t.categories) ? t.categories : []).map((f) => eo(f)).filter((f) => !!f).map((f) => ({
    category: String(f.category || "other"),
    tokens: to(f.tokens) ?? 0,
    pct: to(f.pct) ?? 0
  })).filter((f) => f.tokens > 0 || f.pct > 0);
  let a = 25;
  const s = r.map((f, h) => {
    const b = Math.max(0, Math.min(100, Math.round(f.pct))), x = {
      category: f.category,
      label: cg(f.category),
      pct: b,
      color: Zi[h % Zi.length] || "#aaaaaa",
      offset: a
    };
    return a -= b, x;
  }), o = Eu({
    snapshot: t ?? null,
    tokensUsed: e.tokensUsed ?? null,
    maxContextTokens: e.maxContextTokens ?? null
  }), l = o.pct, c = o.label, u = (t == null ? void 0 : t.measured) !== !1 && Array.isArray(t == null ? void 0 : t.categories);
  return { pct: l, tokenLabel: c, slices: s, measured: u };
}
function ga({ model: e }) {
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
function ug({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, a] = I(!1), [s, o] = I(!1), [l, c] = I(null), u = e == null ? void 0 : e.usage, f = n ?? (e == null ? void 0 : e.conversationId) ?? null, h = !!(f && !(e != null && e.roomId) && (t != null && t.compactConversation)), b = Bl({
    snapshot: u == null ? void 0 : u.contextSnapshot,
    tokensUsed: u == null ? void 0 : u.tokensUsed,
    maxContextTokens: u == null ? void 0 : u.maxContextTokens
  }), x = _a(u), y = () => {
    !f || !t || (o(!0), c(null), t.compactConversation({ conversationId: f }).catch((p) => c(p instanceof Error ? p.message : "Compact failed")).finally(() => o(!1)));
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__column-meters", children: [
    /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__meter",
        "data-nexus-context": "",
        "aria-label": `Context ${b.pct == null ? "—" : `${b.pct}%`}`,
        title: "Context usage and prompt-cache hit rate",
        onClick: () => a(!0),
        children: /* @__PURE__ */ i(on, { usage: u, compact: !0 })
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
          /* @__PURE__ */ i(ga, { model: b }),
          b.slices.length ? /* @__PURE__ */ i("ul", { className: "nexus-chat__donut-legend", children: b.slices.map((p) => /* @__PURE__ */ d("li", { children: [
            /* @__PURE__ */ d("span", { children: [
              /* @__PURE__ */ i("span", { className: "nexus-chat__donut-dot", style: { background: p.color } }),
              p.label
            ] }),
            /* @__PURE__ */ d("span", { children: [
              p.pct,
              "%"
            ] })
          ] }, p.category)) }) : /* @__PURE__ */ i("p", { className: "nexus-chat__muted", children: b.tokenLabel }),
          x.hasAny ? /* @__PURE__ */ i("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ i(on, { usage: u }) }) : null,
          h ? /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: s,
              onClick: y,
              children: s ? "Compacting…" : "Compact"
            }
          ) }) : null,
          l ? /* @__PURE__ */ i("p", { className: "nexus-chat__error", children: l }) : null
        ]
      }
    ) }) : null
  ] });
}
function Dl({
  levels: e,
  value: t,
  onChange: n
}) {
  if (e && !e.length) return null;
  const r = Po(e), a = Lo(t, e), s = Math.max(0, r.indexOf(a));
  return /* @__PURE__ */ d("div", { className: "nexus-chat__reasoning", children: [
    /* @__PURE__ */ d("div", { className: "nexus-chat__reasoning-head", children: [
      /* @__PURE__ */ i("span", { children: "Reasoning" }),
      /* @__PURE__ */ i("span", { "data-nexus-reasoning": "", children: ir(a) })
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
        "aria-valuetext": ir(a),
        "data-nexus-reasoning": "",
        onChange: (o) => {
          const l = r[Number(o.target.value)];
          l && n(l);
        }
      }
    ),
    /* @__PURE__ */ i("div", { className: "nexus-chat__reasoning-stops", children: r.map((o) => /* @__PURE__ */ i("span", { className: o === a ? "is-active" : void 0, children: ir(o) }, o)) })
  ] });
}
const no = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function aa(e) {
  const t = e.trim();
  if (!t || no.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || no.test(r) ? null : r;
}
function dg(e) {
  const t = aa(e.label || "");
  if (t) return t;
  const n = aa(e.externalModelId || "");
  return n || aa(e.id || "");
}
function hg(e) {
  const t = kr(wr(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function fg(e) {
  if (!e) return null;
  const t = {
    name: dg(e),
    author: hg(e),
    price: Pa(e),
    intel: La(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function mg(e, t, n) {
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
function pg(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function gg(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function yg({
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
  variant: f = "bar",
  effectiveModel: h = null,
  modelsError: b = null,
  chat: x = null,
  conversationId: y = null
}) {
  const [p, N] = I(!1), [g, S] = I(!1), [v, _] = I(null), k = e == null ? void 0 : e.usage, T = y ?? (e == null ? void 0 : e.conversationId) ?? null, q = !!(T && !(e != null && e.roomId) && (x != null && x.compactConversation)), H = () => {
    !T || !x || (S(!0), _(null), x.compactConversation({ conversationId: T }).catch((L) => _(L instanceof Error ? L.message : "Compact failed")).finally(() => S(!1)));
  }, U = Bl({
    snapshot: k == null ? void 0 : k.contextSnapshot,
    tokensUsed: k == null ? void 0 : k.tokensUsed,
    maxContextTokens: k == null ? void 0 : k.maxContextTokens
  }), w = t.length ? fg(h ?? null) : null, P = gg(U), R = _a(k), O = pg({
    modelsError: b,
    modelCount: t.length,
    loading: n
  });
  return f === "advanced" ? /* @__PURE__ */ d("details", { className: "nexus-chat__advanced", open: void 0, children: [
    /* @__PURE__ */ i("summary", { children: "Advanced" }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__advanced-body", children: [
      c ? u : null,
      /* @__PURE__ */ i("div", { "data-nexus-model": "", children: /* @__PURE__ */ i(
        mr,
        {
          models: t,
          value: r,
          loading: n,
          onChange: a
        }
      ) }),
      /* @__PURE__ */ i(
        Dl,
        {
          levels: s,
          value: o,
          onChange: l
        }
      ),
      O ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", role: b ? "alert" : void 0, children: O }) : null,
      w ? /* @__PURE__ */ d("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        w.name ? /* @__PURE__ */ i("strong", { children: w.name }) : null,
        w.author ? /* @__PURE__ */ i("span", { children: w.author }) : null,
        w.price ? /* @__PURE__ */ i("span", { title: "Catalog price", children: w.price }) : null,
        w.intel ? /* @__PURE__ */ i("span", { title: "Intelligence score", children: w.intel }) : null
      ] }) : null,
      P ? /* @__PURE__ */ d("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ i(ga, { model: U }),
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
      R.hasAny ? /* @__PURE__ */ i("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ i(on, { usage: k }) }) : null
    ] })
  ] }) : c ? u ? /* @__PURE__ */ i("div", { className: "nexus-chat__usage", "data-nexus-surface": "nexus-login", children: u }) : null : /* @__PURE__ */ d("div", { className: "nexus-chat__usage", children: [
    /* @__PURE__ */ i("div", { "data-nexus-model": "", children: /* @__PURE__ */ i(mr, { models: t, value: r, loading: n, onChange: a }) }),
    /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__usage-bars-btn",
        "data-nexus-context": "",
        title: "Context usage and prompt-cache hit rate",
        onClick: () => N(!0),
        children: /* @__PURE__ */ i(on, { usage: k, compact: !0 })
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
          /* @__PURE__ */ i(ga, { model: U }),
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
          /* @__PURE__ */ i(on, { usage: k }),
          q ? /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: g,
              onClick: H,
              children: g ? "Compacting…" : "Compact"
            }
          ) }) : null,
          v ? /* @__PURE__ */ i("p", { className: "nexus-chat__error", children: v }) : null
        ]
      }
    ) }) : null
  ] });
}
function bg(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function vg(e) {
  var l, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((u) => u.token && !t.has(u.key)), r = ((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) == null ? void 0 : c.trim()) || "", a = e.status || "active", s = [], o = [];
  return await Promise.all(
    n.map(async (u) => {
      try {
        const f = bg(
          await e.send(u, "anx.communicate.conversations.list", { limit: 50, status: a })
        ), h = uf(f, ["conversations", "items", "rows"]);
        for (const b of h) {
          if (!b || typeof b != "object") continue;
          const x = nl(b, {
            key: u.key,
            label: u.label,
            logo: Cf(u),
            orgId: u.orgId
          });
          x && (r && !al([x], r).length || o.push(x));
        }
      } catch (f) {
        s.push(`${u.label}: ${f instanceof Error ? f.message : "Could not load conversations"}`);
      }
    })
  ), { rows: il(o), errors: s };
}
function _g(e) {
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
function xg(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  return t.data && typeof t.data == "object" ? t.data : t.responseObject && typeof t.responseObject == "object" ? t.responseObject : t;
}
function ro(e) {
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
function Ig(e) {
  return Array.isArray(e.messages) ? e.messages : Array.isArray(e.turns) ? e.turns : [];
}
async function ao(e) {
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
    return t.rehydrateTurns(ro(a), { conversationId: r, detachStream: !0 }), { turnCount: a.length, via: "list" };
  if (n && e.expectsContent)
    try {
      const s = await n.send("anx.communicate.conversations.get", { conversationId: r });
      if (!(s && typeof s == "object" && "ok" in s && s.ok === !1)) {
        const l = Ig(xg(s));
        if (l.length)
          return t.rehydrateTurns(ro(l), { conversationId: r, detachStream: !0 }), { turnCount: l.length, via: "get" };
      }
    } catch {
    }
  return t.rehydrateTurns([], { conversationId: r, detachStream: !0 }), { turnCount: 0, via: "none" };
}
function so(e) {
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
const Cg = [];
function kg({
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
  onInboxEvent: f,
  locale: h,
  isAdmin: b,
  currentUserId: x,
  identities: y = Cg,
  agentTarget: p = null,
  lockedAgent: N = null,
  highlightAgentId: g = null,
  conversationList: S,
  pageContext: v = null,
  tools: _,
  clientTools: k = null,
  pageTools: T = null,
  dataAccessTransport: q = "command",
  openQuestion: H = null,
  activePlan: U = null,
  onQuestionAnswered: w,
  voiceInterruptPolicy: P = "skip_current",
  voiceIdleTimeoutMs: R,
  speakFallback: O = null,
  chunkingConfig: L = null,
  onError: A,
  displayName: $,
  avatarUrl: K,
  fallbackTransport: z = null,
  nexusUnavailable: ce = !1,
  nexusLogin: G = null,
  modelPickerFilter: se,
  permissionSummary: ie = null,
  workingOnLedger: me,
  onChatReady: ye,
  grantUrl: _e,
  onOpenVoiceSettings: re,
  voiceCostMinor: ut = null,
  voiceCostCurrency: It = null
}) {
  var xs, Is, Cs, ks, ws, Ns, Ss, Ts, As, Ms, Es, Rs, Ps;
  const J = Y(null), Ce = Y(A), ke = Y(() => {
  });
  Ce.current = A;
  const Ue = Y(ye);
  Ue.current = ye;
  const tt = Y(null), we = Y(""), Te = pe(
    () => Ju(s),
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
  ), Zt = Y(z);
  Zt.current = z;
  const bt = Y(_);
  bt.current = _;
  const Tt = Y(k);
  Tt.current = k;
  const nt = Y(T);
  nt.current = T;
  const $e = Y(se);
  $e.current = se;
  const Ae = pe(() => {
    const m = N ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!m) return null;
    const C = K !== void 0 ? K || void 0 : m.avatarUrl;
    return Ru({
      ...m,
      displayName: $ || m.displayName,
      avatarUrl: C
    });
  }, [
    N == null ? void 0 : N.virtualEmployeeId,
    N == null ? void 0 : N.displayName,
    N == null ? void 0 : N.avatarUrl,
    (xs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : xs.virtualEmployeeId,
    (Is = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Is.displayName,
    (Cs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Cs.avatarUrl,
    e,
    $,
    K
  ]), de = pe(
    () => sg({
      contacts: Te.contacts,
      groups: Te.groups,
      lockedAgent: Ae,
      conversationList: S,
      highlightAgentId: g
    }),
    [Te.contacts, Te.groups, Ae, S, g]
  ), ze = Y({}), Be = Y({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), j = pe(() => {
    var M, ee;
    if (e) return e;
    const m = n || (t == null ? void 0 : t.client);
    if (!m)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const C = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (D) => {
        var Q, ne, ge, Me;
        (ne = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onScaRequired) == null || ne.call(Q, D), (Me = (ge = ze.current).onScaRequired) == null || Me.call(ge, D);
      },
      onDataAccessApproval: (D) => {
        var Q, ne, ge, Me;
        (ne = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onDataAccessApproval) == null || ne.call(Q, D), (Me = (ge = ze.current).onDataAccessApproval) == null || Me.call(ge, D);
      },
      onPermissionElevationRequired: (D) => {
        var Q, ne, ge, Me;
        (ne = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onPermissionElevationRequired) == null || ne.call(Q, D), (Me = (ge = ze.current).onPermissionElevationRequired) == null || Me.call(ge, D);
      },
      onClientToolRequest: async (D) => {
        var Q, ne, ge, Me;
        await ((ne = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onClientToolRequest) == null ? void 0 : ne.call(Q, D)), await ((Me = (ge = ze.current).onClientToolRequest) == null ? void 0 : Me.call(ge, D));
      },
      onPendingPause: (D) => {
        var Q, ne, ge, Me;
        (ne = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onPendingPause) == null || ne.call(Q, D), (Me = (ge = ze.current).onPendingPause) == null || Me.call(ge, D);
      },
      onModeChanged: (D) => {
        var Q, ne, ge, Me;
        (ne = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onModeChanged) == null || ne.call(Q, D), (Me = (ge = ze.current).onModeChanged) == null || Me.call(ge, D);
      },
      onError: (D) => {
        var Me, rn, Qn;
        (rn = (Me = t == null ? void 0 : t.hooks) == null ? void 0 : Me.onError) == null || rn.call(Me, D);
        const Q = og(D), ne = Be.current, ge = qu({
          current: ne.sessionError,
          message: Q.message,
          code: Q.code,
          presence: ne.presence,
          nexusReplyDelivered: ne.nexusReplyDelivered
        });
        ne.sessionError = ge, ke.current(ge), (Qn = Ce.current) == null || Qn.call(Ce, Q);
      }
    };
    return Pu({
      ...t,
      client: m,
      hooks: C,
      features: { ...t == null ? void 0 : t.features, ...Xu(Te) },
      lockedAgent: Ae ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: z,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (M = bt.current) != null && M.length ? bt.current : t == null ? void 0 : t.tools,
      clientTools: (ee = Tt.current) != null && ee.length ? Tt.current : t == null ? void 0 : t.clientTools,
      pageTools: nt.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, Te, Ae, z]);
  W(() => {
    j.setHostPageContext(v ?? null);
  }, [j, v]), W(() => {
    var m;
    (m = Ue.current) == null || m.call(Ue, j);
  }, [j]), W(() => {
    yd(j, nt.current ?? null);
  }, [j, T]), W(() => {
    pd(j, bt.current);
  }, [j, _]), W(() => {
    gd(j, Tt.current);
  }, [j, k]);
  const te = n || (t == null ? void 0 : t.client), rt = Y(j);
  rt.current = j;
  const Ve = Y(te);
  Ve.current = te;
  const xe = Y(null), [Ft, At] = I(Lu());
  W(() => {
    if (!te || !p) return;
    let m = !1;
    return Uu(te).resolve(p).then((M) => {
      m || At((ee) => $u(ee, M.data));
    }).catch((M) => {
      const ee = M && typeof M == "object" && "code" in M ? String(M.code) : "", D = M && typeof M == "object" && "httpStatus" in M ? Number(M.httpStatus) : void 0, Q = M && typeof M == "object" && "switchOffer" in M ? M.switchOffer : null;
      m || At((ne) => Bu(ne, { httpStatus: D, code: ee, switchOffer: Q }));
    }), () => {
      m = !0;
    };
  }, [te, p]);
  const { state: ue, panel: F } = Zu(j), Ct = ue.pendingPause ?? null, [at, st] = I("none"), [Lt, be] = I(!1), [Re, Mt] = I(!1), [je, dt] = I(!1), [kt, it] = I(!1), [vt, De] = I(null), [pt, gt] = I(null), [qt, E] = I([]), [V, X] = I([]), [fe, ve] = I(null), [Ee, Ke] = I("chat"), [ot, lt] = I(!1), [ct, Je] = I(h || "en"), [Oe, Mn] = I(r), [Nr, Wt] = I([]), [pn, Xe] = I(null), [Ht, en] = I([]), [gn, zt] = I(!1), [tn, B] = I([]), [Z, he] = I(null), [le, Qe] = I(null), [Ge, Fe] = I(!1), [_t, jl] = I(() => ng(0)), [Ut, Sr] = I("background"), [Fl, $a] = I(!1), [Pe, Tr] = I([]), Ba = Y([]);
  Ba.current = Pe;
  const [Ar, En] = I(null), [ql, Mr] = I(null), [Wl, Rn] = I([]), [yn, Er] = I(!1), [Ze, $t] = I(null);
  W(() => {
    if (!Ze || Pe.some((C) => C.id === Ze)) return;
    const m = Pe.find((C) => C.modelRef === Ze);
    m && $t(m.id);
  }, [Pe, Ze]);
  const [Da, Pn] = I("xhigh"), [Oa, ja] = I([]), [Fa, Ln] = I(null), [Hl, Un] = I(null), [zl, qa] = I(!1), [Vl, $n] = I(null), [Kl, Rr] = I(!1), [Gl, Wa] = I(!1), [Bn, Pr] = I(!1), [bn, nn] = I(!1), [wt, Ha] = I(null), [za, Yl] = I(!0), [Dn, On] = I(null), [jn, Fn] = I(null), [Va, vn] = I([]), [Ka, Jl] = I(
    null
  ), [_n, Ga] = I(null);
  ke.current = Ga;
  const Ya = ae((m) => {
    if (tt.current = m, !m || !we.current) return;
    const C = we.current;
    we.current = "", m(C);
  }, []), Ja = ae((m) => {
    const C = tt.current;
    if (C) {
      C(m);
      return;
    }
    we.current = Co(we.current, m);
  }, []), Vt = (F == null ? void 0 : F.contactId) || ue.selectedAgentId, Kt = pe(() => {
    const m = sl(Ht, ue.contacts);
    return de.conversationList !== "drawer" || !Ae ? m : al(m, Ae.virtualEmployeeId);
  }, [Ht, ue.contacts, de.conversationList, Ae]), Ye = Kt.find((m) => m.id === Z) || null, Xa = pe(() => {
    var D;
    const m = /* @__PURE__ */ new Set(), C = (D = F == null ? void 0 : F.turns) != null && D.length ? F.turns : ue.turns;
    for (const Q of C)
      for (const ne of Q.toolEvents || [])
        if (ne.status === "needs_approval") {
          const ge = String(Q.conversationId || "");
          ge && m.add(ge);
        }
    const M = (F == null ? void 0 : F.conversationId) || ue.conversationId || "";
    return m.size || !M ? Array.from(m) : C.some(
      (Q) => (Q.toolEvents || []).some((ne) => ne.status === "needs_approval")
    ) ? [M] : [];
  }, [F == null ? void 0 : F.turns, F == null ? void 0 : F.conversationId, ue.turns, ue.conversationId]), qn = kn(ue.contacts, Vt || (Ye == null ? void 0 : Ye.contactId) || "") || null, Ne = qn || (Ye ? {
    id: Ye.contactId || Ye.conversationId,
    name: Ye.title,
    type: Ye.kind === "agent" ? "agent" : Ye.kind === "human" ? "user" : "group",
    avatarUrl: Ye.avatarUrl,
    agentId: Ye.kind === "agent" ? Ye.contactId : null
  } : null), Qa = kn(ue.contacts, fe || "") || null, oe = (F == null ? void 0 : F.conversationId) || ue.conversationId, Za = (((ks = F == null ? void 0 : F.usage) == null ? void 0 : ks.displayCostMinor) ?? ((ws = F == null ? void 0 : F.usage) == null ? void 0 : ws.costCents) ?? 0) + (ut ?? 0), es = Za > 0 ? hl(
    Za,
    ((Ns = F == null ? void 0 : F.usage) == null ? void 0 : Ns.displayCurrency) ?? It ?? null
  ) : null, Wn = yr(oe), Hn = Wn.autoVoice, ts = pe(() => {
    const m = oe || "", C = m && Kt.find((M) => M.conversationId === m) || (Ye && (!m || Ye.conversationId === m) ? Ye : null);
    return C != null && C.ownerAttribution ? da(C, !1) : null;
  }, [Ye, oe, Kt]), yt = ue.history, ns = ae(() => {
    j.loadOlderHistory({ conversationId: oe || void 0 });
  }, [j, oe]), xn = pe(() => {
    if (!le) return null;
    const m = !!le.contactId;
    return {
      id: le.contactId || le.conversationId || "",
      name: le.title,
      type: le.roomId ? "group" : m ? "agent" : "user",
      avatarUrl: le.avatarUrl,
      agentId: null
    };
  }, [le]), Lr = pe(() => {
    if (!le) return !1;
    const m = (F == null ? void 0 : F.conversationId) || ue.conversationId || "", C = (F == null ? void 0 : F.roomId) || "";
    return !m && !C ? !1 : !!(le.conversationId && le.conversationId === m || le.roomId && le.roomId === C);
  }, [F == null ? void 0 : F.conversationId, F == null ? void 0 : F.roomId, le, ue.conversationId]), Gt = Lr ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...xn, avatarUrl: (xn == null ? void 0 : xn.avatarUrl) || (Ne == null ? void 0 : Ne.avatarUrl) || null }
  ) : Ne || xn;
  W(() => {
    if (!le) return;
    const m = (F == null ? void 0 : F.conversationId) || ue.conversationId || "", C = (F == null ? void 0 : F.roomId) || "";
    !m && !C || Lr || le.roomId && !m || le.conversationId && !C || Qe(null);
  }, [F == null ? void 0 : F.conversationId, F == null ? void 0 : F.roomId, Lr, le, ue.conversationId]);
  const rs = pe(() => {
    var m;
    return Z || (oe ? ((m = Kt.find((C) => C.conversationId === oe)) == null ? void 0 : m.id) ?? null : null);
  }, [Z, oe, Kt]), qe = ig({
    lockedAgent: Ae,
    contactName: $ || (Gt == null ? void 0 : Gt.name),
    contactSelected: !!Gt,
    serverAvatarUrl: Gt == null ? void 0 : Gt.avatarUrl,
    hostAvatarUrl: K,
    fallback: ce
  }), Bt = pe(() => {
    const m = Pe.find((C) => C.id === Ze);
    return m ? Du(
      m.externalModelId || m.id,
      m.category,
      m.capabilities
    ) ?? [] : null;
  }, [Pe, Ze]), zn = pe(
    () => Ou((F == null ? void 0 : F.turns) || ue.turns),
    [F == null ? void 0 : F.turns, ue.turns]
  ), Vn = pe(
    () => ie ? po(ie) : null,
    [ie]
  ), Kn = pe(
    () => Bt && !Bt.length ? null : Lo(Da, Bt),
    [Da, Bt]
  ), as = pe(
    () => Vm(Ze, Pe),
    [Ze, Pe]
  ), Ur = !!(F != null && F.streaming || ue.streaming), ss = Y(null);
  ss.current = oe ?? null;
  const is = Y(null);
  W(() => {
    let m = j.getState().streaming;
    return j.subscribe(() => {
      const C = j.getState();
      m && !C.streaming && (is.current = {
        conversationId: C.conversationId ?? null,
        at: Date.now()
      }), m = C.streaming;
    });
  }, [j]);
  const Xl = ae(
    (m) => {
      var Us, $s;
      const C = (m == null ? void 0 : m.data) || {}, M = typeof C.conversationId == "string" ? C.conversationId : "";
      if (!M) return;
      const ee = typeof C.unreadDelta == "number" ? C.unreadDelta : 0, D = typeof C.kind == "string" ? C.kind : "", Q = !!ee || D === "message" || D === "new_message", ne = rt.current.getState(), ge = ne.turns[ne.turns.length - 1], Me = !!(ge && ge.role === "assistant" && (ge.text || "").trim()), rn = is.current, Qn = Me && (ne.streaming || !!(rn && rn.conversationId === M && Date.now() - rn.at < 1e4));
      if (typeof C.generationInProgress == "boolean" || D === "generation") {
        const Jt = C.generationInProgress === !0;
        if (en(
          (Xt) => Xt.map(
            (Cn) => Cn.conversationId === M ? { ...Cn, streaming: Jt, updatedAt: Date.now() } : Cn
          )
        ), !Q) {
          Jt || (Us = xe.current) == null || Us.call(xe), f == null || f(m);
          return;
        }
      }
      if (!Q) return;
      const Ls = typeof C.preview == "string" ? C.preview : "";
      en(
        (Jt) => Jt.map(
          (Xt) => Xt.conversationId === M ? {
            ...Xt,
            unreadCount: Math.max(0, (Xt.unreadCount || 0) + (ee || 0)),
            ...Ls ? { summary: Ls } : {},
            updatedAt: Date.now()
          } : Xt
        )
      );
      const lc = ss.current === M, cc = typeof document > "u" || document.visibilityState === "visible";
      if (lc && cc) {
        const Jt = typeof C.messageId == "string" ? C.messageId : null;
        !(Jt ? rt.current.getState().turns.some((Cn) => Cn.id === Jt) : !1) && !Qn && ao({
          chat: rt.current,
          client: Ve.current,
          conversationId: M,
          expectsContent: !0
        });
      } else
        ($s = xe.current) == null || $s.call(xe);
      f == null || f(m);
    },
    [j, te, f]
  ), Se = ed({
    chat: j,
    client: te,
    conversationId: oe,
    contactId: Vt,
    contactStatus: qn == null ? void 0 : qn.contactStatus,
    streaming: Ur,
    nexusUnavailable: ce,
    fallbackTransport: z,
    onInboxEvent: Xl
  });
  Be.current = {
    presence: Se.presence,
    nexusReplyDelivered: Se.nexusReplyDelivered,
    sessionError: _n
  }, W(() => {
    Se.presence !== "online" && !Se.nexusReplyDelivered || Ga((m) => m && ju(m) ? null : m);
  }, [Se.nexusReplyDelivered, Se.presence]);
  const Yt = ae(
    (m) => {
      Jl(m), u == null || u({
        type: "scaRequired",
        authRequestId: m.authRequestId,
        command: m.command
      });
    },
    [u]
  );
  W(() => {
    ze.current.onScaRequired = Yt, ze.current.onDataAccessApproval = (m) => {
      const C = so(m);
      C && Fn(C);
    }, ze.current.onPermissionElevationRequired = (m) => {
      vn(
        (C) => Bi(
          C,
          $i([m], {
            conversationId: oe,
            callId: (m == null ? void 0 : m.callId) ?? null
          })[0] ?? m
        )
      );
    }, ze.current.onClientToolRequest = async (m) => {
      On(m);
    };
  }, [Yt, oe]), W(() => {
    vn([]);
  }, [oe]), W(() => {
    if (!qe.mountGrants || !(te != null && te.send) || !oe) return;
    let m = !1;
    return (async () => {
      try {
        const [C, M] = await Promise.all([
          te.send("anx.ai-agents.elevations.list", {
            conversationId: oe,
            status: ["pending"]
          }),
          te.send("anx.communicate.conversations.get", { conversationId: oe }).catch(() => null)
        ]);
        if (m) return;
        const ee = Pl(Ip(C)), D = M && typeof M == "object" ? M.responseObject ?? M.data ?? M : null, Q = D && typeof D == "object" ? (() => {
          const ne = D, ge = typeof ne.pendingClientToolCallId == "string" ? ne.pendingClientToolCallId : "", Me = ne.pendingPause && typeof ne.pendingPause.callId == "string" ? ne.pendingPause.callId : "";
          return ge || Me;
        })() : "";
        vn(
          $i(ee, {
            conversationId: oe,
            callId: Q || null
          })
        );
      } catch {
      }
    })(), () => {
      m = !0;
    };
  }, [qe.mountGrants, te, oe]), W(() => {
    if (!(t != null && t.hooks)) return;
    const m = t.hooks, C = { ...m };
    return m.onScaRequired = (M) => {
      var ee;
      (ee = C.onScaRequired) == null || ee.call(C, M), Yt(M);
    }, m.onDataAccessApproval = (M) => {
      var D;
      (D = C.onDataAccessApproval) == null || D.call(C, M);
      const ee = so(M);
      ee && Fn(ee);
    }, m.onPermissionElevationRequired = (M) => {
      var ee;
      (ee = C.onPermissionElevationRequired) == null || ee.call(C, M), vn((D) => Bi(D, M));
    }, m.onClientToolRequest = async (M) => {
      var ee;
      await ((ee = C.onClientToolRequest) == null ? void 0 : ee.call(C, M)), On(M);
    }, () => {
      Object.assign(m, C);
    };
  }, [t, Yt]), W(() => {
    J.current && bo(J.current, Oe || {});
  }, [Oe]), W(() => {
    ag(J.current, _t);
  }, [_t]);
  const os = ae(() => {
    oe && Nt.setAutoVoice(oe, !Hn);
  }, [oe, Hn]), ls = ae((m) => {
    jl((C) => {
      const M = Math.max(-2, Math.min(3, m));
      return M === C ? C : (rg(M), M);
    });
  }, []), et = ae(async () => {
    if (!de.showConversationList) return;
    const m = de.conversationList === "drawer" ? Ae : null;
    Xe(null);
    const C = !!(y.length && te);
    try {
      await j.loadContacts();
    } catch (M) {
      if (Xe(M instanceof Error ? M.message : "Could not load contacts"), !C) return;
    }
    if (C) {
      zt(!0);
      try {
        const M = await vg({
          identities: y,
          hiddenKeys: tn,
          lockedAgent: m,
          status: Ge ? "archived" : "active",
          send: _g(te)
        });
        en(M.rows), M.errors.length && !M.rows.length ? Xe(M.errors.join(" ")) : M.errors.length && Xe(M.errors[0]);
      } catch (M) {
        Xe(M instanceof Error ? M.message : "Could not load conversations");
      } finally {
        zt(!1);
      }
      return;
    }
    zt(!0);
    try {
      try {
        const M = await j.listConversations({
          status: Ge ? "archived" : "active",
          limit: 100
        });
        Wt(m ? js(M, m) : M), en(
          Tf(
            m ? js(M, m) : M,
            j.getState().contacts
          )
        );
      } catch (M) {
        Wt([]), en([]), Xe(M instanceof Error ? M.message : "Could not load conversations");
      }
    } finally {
      zt(!1);
    }
  }, [j, de.showConversationList, de.conversationList, te, y, tn, Ae == null ? void 0 : Ae.virtualEmployeeId, Ge]);
  xe.current = et, W(() => {
    de.conversationList === "drawer" && !bn || et();
  }, [et, de.conversationList, bn]), W(() => {
    !de.showContactsTab && de.showRoomsTab && st("rooms"), !de.showContactsTab && !de.showRoomsTab && st("none");
  }, [de.showContactsTab, de.showRoomsTab]);
  const cs = ae(
    async (m) => {
      if (Ae && !ya(
        {
          virtualEmployeeId: m.virtualEmployeeId,
          agentId: m.agentId,
          contactId: m.contactId,
          id: m.contactId
        },
        Ae.virtualEmployeeId
      ))
        return;
      de.showConversationDrawer && nn(!1);
      const C = y.find((ne) => ne.key === m.identityKey), M = te;
      C && (M != null && M.updateAuth) && M.updateAuth({
        identity: {
          token: C.token,
          userId: C.userId,
          orgId: C.orgId,
          role: C.role,
          deviceId: C.deviceId
        }
      }), he(m.id), de.showConversationDrawer && nn(!1);
      const ee = wf(
        m,
        (ne) => kn(j.getState().contacts, ne)
      );
      Qe({
        title: m.title,
        avatarUrl: m.avatarUrl,
        contactId: ee ?? m.contactId ?? null,
        conversationId: m.conversationId || null,
        roomId: m.roomId
      });
      const D = m.lastModelId ?? null, Q = D ? Pe.find((ne) => ne.id === D || ne.modelRef === D) : null;
      if ($t((Q == null ? void 0 : Q.id) ?? D), m.roomId && !m.conversationId) {
        j.rehydrateTurns([], { roomId: m.roomId, detachStream: !0 });
        try {
          await j.streamInit({ roomId: m.roomId });
        } catch (ne) {
          Xe(ne instanceof Error ? ne.message : "Could not open the room");
        }
        return;
      }
      if (!(!m.conversationId || !te))
        try {
          await ao({
            chat: j,
            client: te,
            conversationId: m.conversationId,
            expectsContent: m.messageCount > 0 || !!m.summary
          }), await j.streamInit({ conversationId: m.conversationId, contactId: ee });
        } catch (ne) {
          Xe(ne instanceof Error ? ne.message : "Could not open conversation");
        }
    },
    [j, de.showConversationDrawer, te, y, Ae, Pe]
  ), Gn = ae(
    async (m, C) => {
      const M = await j.resetConversation(m, C || void 0);
      j.rehydrateTurns([], { conversationId: M.conversationId, detachStream: !0 }), await j.streamInit({ conversationId: M.conversationId, contactId: m.id }), j.observeSubAgents({ conversationId: M.conversationId });
    },
    [j]
  ), us = ae(
    async (m, C) => {
      Xe(null);
      const M = te, ee = y.find((D) => D.key === C.identityKey);
      ee && (M != null && M.updateAuth) && M.updateAuth({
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
          const Q = (window.prompt("Rename conversation", C.title) || "").trim();
          if (!Q || Q === C.title) return;
          C.kind === "group" || C.kind === "room" ? await j.updateRoom({ roomId: C.conversationId, name: Q }) : te && await te.send("anx.communicate.conversations.update", {
            conversationId: C.conversationId,
            title: Q
          });
        } else if (m === "archive")
          await j.archiveConversation(C.conversationId);
        else if (m === "delete")
          await j.deleteConversation(C.conversationId);
        else if (m === "reset") {
          const D = kn(j.getState().contacts, C.contactId || "");
          D && await Gn(D, C.conversationId);
        } else m === "leave_group" && await j.leaveRoom({ roomId: C.conversationId, action: "leave" });
        await et();
      } catch (D) {
        Xe(D instanceof Error ? D.message : "The action failed");
      }
    },
    [j, te, y, et, Gn]
  ), ds = ae(
    (m) => {
      if (De(null), gt(null), m === "new-group") {
        if (!de.showRoomsTab) return;
        dt(!0);
        return;
      }
      if (de.showContactsTab) {
        if (m === "new-agent") {
          be(!0);
          return;
        }
        Mt(!0), Gp(j).then(E).catch(() => E([]));
      }
    },
    [j, de.showContactsTab, de.showRoomsTab]
  ), Ql = ae(
    async (m) => {
      it(!0), De(null);
      try {
        await Vp(j, m.contact, { title: m.name }), be(!1), he(null), await et();
      } catch (C) {
        De(C instanceof Error ? C.message : "Could not start the conversation");
      } finally {
        it(!1);
      }
    },
    [j, et]
  ), hs = Y(ue.contacts);
  hs.current = ue.contacts, W(() => {
    if (!Lt || !te) return;
    let m = !1;
    return Op(te, hs.current).then((C) => {
      m || X(C);
    }).catch(() => {
      m || X([]);
    }), () => {
      m = !0;
    };
  }, [Lt, te]);
  const Zl = pe(() => {
    const m = {};
    for (const C of Ht) {
      const M = String(C.contactId || "").trim();
      if (!M || !C.conversationId) continue;
      const ee = m[M];
      (!ee || C.updatedAt > ee.updatedAt) && (m[M] = { conversationId: C.conversationId, updatedAt: C.updatedAt });
    }
    return m;
  }, [Ht]), ec = ae(
    async (m) => {
      it(!0), De(null);
      try {
        await cn(j, m.id, m, { forceNew: !1 }), be(!1), he(null), await et();
      } catch (C) {
        De(C instanceof Error ? C.message : "Could not open the conversation");
      } finally {
        it(!1);
      }
    },
    [j, et]
  ), tc = ae(
    async (m) => {
      it(!0), De(null);
      try {
        await Yp(j, m.contact, {
          title: m.name,
          forceNew: m.forceNew
        }), Mt(!1), he(null), await et();
      } catch (C) {
        De(C instanceof Error ? C.message : "Could not start the direct message");
      } finally {
        it(!1);
      }
    },
    [j, et]
  ), nc = ae(
    async (m) => {
      it(!0), De(null);
      try {
        const { roomId: C, inviteCode: M } = await Jp(j, m);
        he(null), await et(), M ? gt({ token: M, expiresAt: "" }) : dt(!1);
      } catch (C) {
        De(C instanceof Error ? C.message : "Could not create the room");
      } finally {
        it(!1);
      }
    },
    [j, et]
  );
  W(() => {
    const m = window.localStorage, C = Ks(m);
    C != null && Pr(C), Ha(zd(m));
    let M = !1;
    return Qd().then((ee) => {
      M || Yl(ee);
    }), () => {
      M = !0;
    };
  }, []), W(() => {
    const m = !!(oe || Vt || Z), C = window.matchMedia("(max-width: 720px)").matches;
    Wd({
      stored: Ks(window.localStorage),
      narrow: C,
      threadOpen: m
    }) === !0 && Pr(!0);
  }, [Vt, Z, oe]), W(() => {
    if (ce) {
      Tr([]), En(null), Mr(null), Rn([]), Er(!1);
      return;
    }
    let m = !1;
    Er(!0), En(null);
    const C = (Ne == null ? void 0 : Ne.virtualEmployeeId) || void 0;
    return (te ? zm(te, { employeeId: C }) : j.listAvailableModels().then(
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
      var ge;
      if (m) return;
      const D = $e.current, Q = D ? ee.filter(D) : ee;
      Tr(Q), En(null), Mr(((ge = ee.defaultModelId) == null ? void 0 : ge.trim()) || null);
    }).catch((ee) => {
      if (!m) {
        Tr([]), Mr(null);
        const D = ee instanceof Error ? ee.message.trim() : "";
        En(D || "Models could not be loaded.");
      }
    }).finally(() => {
      m || Er(!1);
    }), () => {
      m = !0;
    };
  }, [j, te, Ne == null ? void 0 : Ne.virtualEmployeeId, ce]), W(() => {
    if (!te || ce) {
      Rn([]);
      return;
    }
    let m = !1;
    return ho(te, "stt").then((C) => {
      m || Rn(
        C.map((M) => {
          var ee;
          return {
            id: M.id,
            label: M.displayName,
            externalModelId: M.externalModelId || void 0,
            capabilities: (ee = M.capabilities) != null && ee.length ? M.capabilities : ["stt"],
            category: "stt",
            modalityTransport: M.modalityTransport
          };
        })
      );
    }).catch((C) => {
      console.warn("anx.chat.stt models failed", C instanceof Error ? C.message : C), m || Rn([]);
    }), () => {
      m = !0;
    };
  }, [te, ce]), W(() => {
    ce || j.observeSubAgents({ conversationId: oe || null });
  }, [j, oe, ce]);
  const $r = ae(async () => {
    var m, C, M, ee;
    if (!(te != null && te.send) || !oe) {
      Un(null);
      return;
    }
    qa(!0), $n(null);
    try {
      const D = await te.send("anx.workspace.list", {
        conversationId: oe
      });
      if ((D == null ? void 0 : D.ok) === !1) {
        $n(D.message || "Failed to list workspace"), Un(null);
        return;
      }
      const Q = ((m = D == null ? void 0 : D.data) == null ? void 0 : m.items) || ((C = D == null ? void 0 : D.data) == null ? void 0 : C.workspaces) || ((M = D == null ? void 0 : D.responseObject) == null ? void 0 : M.items) || ((ee = D == null ? void 0 : D.responseObject) == null ? void 0 : ee.workspaces) || [];
      Un(Array.isArray(Q) && Q[0] ? Q[0] : null);
    } catch (D) {
      $n(D instanceof Error ? D.message : String(D)), Un(null);
    } finally {
      qa(!1);
    }
  }, [te, oe]);
  W(() => {
    $r();
  }, [$r]), W(() => {
    if (!u) return;
    const m = ue.contacts.reduce((C, M) => C + (M.unreadCount || 0), 0);
    u({ type: "unread", count: m });
  }, [u, ue.contacts]), W(() => {
    if (!u) return;
    let m = null;
    return m = Io({
      postToHost: u,
      onFromHost: (C) => {
        var M, ee;
        if (C.type === "theme" && Mn(C.theme), C.type === "locale" && Je(C.locale), C.type === "route" && (Ke(C.route === "scene" ? "scene" : "chat"), C.route === "scene" && lt(!0)), C.type === "appRoute" && j.setAppRouteContext(C.context), C.type === "wakeUnlock" && ((M = j.setWakeUnlocked) == null || M.call(j, C.unlocked)), C.type === "openContact" && C.contactId) {
          if (Ae && C.contactId !== Ae.virtualEmployeeId) return;
          cn(j, C.contactId).then((D) => {
            const Q = D.lastModelId ?? null, ne = Q ? Ba.current.find((ge) => ge.id === Q || ge.modelRef === Q) : null;
            $t((ne == null ? void 0 : ne.id) ?? Q);
          });
        }
        if (C.type === "prefillComposer") {
          const D = (ee = C.contactId) == null ? void 0 : ee.trim(), Q = Ae && D && D !== Ae.virtualEmployeeId ? { ...C, contactId: void 0 } : C;
          md({
            chat: j,
            message: Q,
            ensureChatRoute: () => Ke("chat"),
            applyDraft: Ja
          });
        }
      }
    }), () => m == null ? void 0 : m.dispose();
  }, [Ja, j, Ae, u]);
  const In = ae((m) => {
    const C = `${m.id}:${m.name}`;
    ja((M) => M.some((ee) => ee.tabId === C) ? M : [...M, { ...m, tabId: C }]), Ln(C);
  }, []), fs = ae((m) => {
    ja((C) => {
      const M = C.filter((ee) => ee.tabId !== m);
      return Ln((ee) => {
        var D;
        return ee !== m ? ee : ((D = M[M.length - 1]) == null ? void 0 : D.tabId) || null;
      }), M;
    });
  }, []), rc = ae(async () => {
    Ne && await Gn(Ne, oe);
  }, [Ne, oe, Gn]), ms = Pe.find((m) => m.id === Ze) || null, ac = mg(Pe, Ze, ql), We = Fd({
    prefs: wt,
    phoneAvailable: za,
    models: [...Pe, ...Wl],
    directSupported: Vs(ms),
    preferWorkload: (wt == null ? void 0 : wt.method) !== "phone"
  }), ps = Fu(We.sttModel), Yn = ba(Pe), Jn = (m) => {
    Ha(m), Vd(window.localStorage, m);
  }, sc = () => {
    Pr((m) => {
      const C = !m;
      return qd(window.localStorage, C), C;
    });
  }, gs = a == null ? void 0 : a.header, ys = a == null ? void 0 : a.headerActions, bs = a == null ? void 0 : a.empty, ic = Te.adminPanels && Ee === "admin", Br = (Ss = F == null ? void 0 : F.turns) != null && Ss.length ? F.turns : ue.turns, vs = de.showConversationDrawer && bn && !o ? /* @__PURE__ */ i("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => nn(!1), children: /* @__PURE__ */ d(
    "aside",
    {
      className: "nexus-chat__past-dialog",
      role: "dialog",
      "aria-label": "Past conversations",
      onClick: (m) => m.stopPropagation(),
      children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__past-dialog-head", children: [
          /* @__PURE__ */ i("strong", { children: "Past conversations" }),
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => nn(!1), children: "Close" })
        ] }),
        /* @__PURE__ */ i(
          Wi,
          {
            identities: y,
            hiddenKeys: tn,
            rows: Kt,
            loading: gn,
            error: pn,
            activeRowId: rs,
            activityConnectionStatus: Se.presence,
            pendingApprovalConversationIds: Xa,
            archivedActive: Ge,
            onToggleIdentity: (m) => B(
              (C) => C.includes(m) ? C.filter((M) => M !== m) : [...C, m]
            ),
            onOpen: (m) => void cs(m),
            onRetry: () => void et(),
            onOpenArchived: () => Fe((m) => !m),
            onNewConversation: ds,
            onRowAction: (m, C) => void us(m, C)
          }
        )
      ]
    }
  ) }) : null, _s = qe.mountGrants && Va.length ? /* @__PURE__ */ i(
    Rl,
    {
      prompts: Va,
      client: te,
      chat: j,
      conversationId: oe,
      onChange: vn,
      onSca: Yt
    }
  ) : null;
  if (c === "column")
    return /* @__PURE__ */ d(
      "div",
      {
        ref: J,
        className: `nexus-chat nexus-chat--column${l ? ` ${l}` : ""}`,
        lang: ct,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__column-bar", children: [
            de.showConversationDrawer ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__past",
                "aria-label": "Past conversations",
                "aria-expanded": bn,
                onClick: () => nn((m) => !m),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ i("span", {}),
            /* @__PURE__ */ i(ug, { panel: F, chat: j, conversationId: oe })
          ] }),
          vs,
          /* @__PURE__ */ d("div", { className: "nexus-chat__column-thread", children: [
            zn.length || me && me.length ? /* @__PURE__ */ i(Xi, { runs: zn, ledger: me }) : null,
            Vn && !Fs(Vn) ? /* @__PURE__ */ d("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ i("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ i(Qi, { ...ie || {} })
            ] }) : null,
            _n ? /* @__PURE__ */ i("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ i("span", { children: _n }) }) : null,
            qe.mountGrants ? /* @__PURE__ */ d("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ i(Ui, { info: Ka }),
              Dn ? /* @__PURE__ */ i(
                Ti,
                {
                  request: Dn,
                  chat: j,
                  onResolved: () => On(null)
                }
              ) : null,
              jn ? /* @__PURE__ */ i(
                Ei,
                {
                  prompt: jn,
                  client: te,
                  dataAccessTransport: q,
                  conversationId: oe,
                  chat: j,
                  onResponded: () => Fn(null),
                  onSca: Yt
                }
              ) : null,
              Ct ? /* @__PURE__ */ i(
                ki,
                {
                  card: Ct,
                  chat: j,
                  onResolved: () => {
                  }
                }
              ) : null,
              H ? /* @__PURE__ */ i(
                Ni,
                {
                  question: H,
                  chat: j,
                  conversationId: oe,
                  onAnswered: w
                }
              ) : null
            ] }) : null,
            U ? /* @__PURE__ */ i(Si, { plan: wi(U) }) : null,
            qe.mountApprovals ? /* @__PURE__ */ i(li, { chat: j, turns: Br }) : null,
            qe.mountSubagents ? /* @__PURE__ */ i(di, { chat: j, client: te, turns: Br }) : null,
            /* @__PURE__ */ d("div", { className: "nexus-chat__thread-row", children: [
              qe.mountToolTimeline ? /* @__PURE__ */ i("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ i(
                ur,
                {
                  turns: Br,
                  streaming: (F == null ? void 0 : F.streaming) || ue.streaming,
                  empty: "",
                  chat: j,
                  conversationId: oe,
                  onOpenFile: In,
                  historyHasMore: yt == null ? void 0 : yt.hasMore,
                  historyLoadingMore: yt == null ? void 0 : yt.loadingMore,
                  onLoadOlder: ns
                }
              ),
              /* @__PURE__ */ i(
                Ci,
                {
                  tabs: Oa,
                  activeTabId: Fa,
                  onSelectTab: Ln,
                  onCloseTab: fs
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__model-row", children: [
            Te.modelPicker ? /* @__PURE__ */ i(
              mr,
              {
                models: Pe,
                value: Ze,
                loading: yn,
                onChange: $t
              }
            ) : null,
            /* @__PURE__ */ i(
              Dl,
              {
                levels: Bt,
                value: Kn,
                onChange: Pn
              }
            ),
            es ? /* @__PURE__ */ i(
              "span",
              {
                className: "nexus-chat__model-row-cost",
                title: "Conversation cost (LLM + speech)",
                children: es
              }
            ) : null
          ] }),
          Ar ? /* @__PURE__ */ i("p", { className: "nexus-chat__muted", role: "alert", children: Ar }) : null,
          p ? /* @__PURE__ */ i(
            ai,
            {
              gate: Ft,
              onSelectFunding: (m) => At((C) => qs(C, m))
            }
          ) : null,
          _s,
          /* @__PURE__ */ i(
            ei,
            {
              chat: j,
              contacts: ue.contacts,
              conversationId: oe,
              contactId: Vt,
              streaming: Ur,
              slots: a,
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
              modelsLoading: yn,
              selectedModelId: Ze,
              onSelectModel: $t,
              modelOverride: as,
              reasoningEffort: Kn,
              reasoningLevels: Bt,
              onReasoningEffort: Pn,
              showModelPicker: !1,
              autoVoice: Hn,
              onToggleAutoVoice: os,
              ttsEnabled: Te.tts,
              idleTimeoutMs: R,
              speakFallback: O,
              chunkingConfig: L ?? void 0,
              voiceInterruptPolicy: P,
              textScaleDelta: _t,
              onTextScaleDelta: ls,
              dictationEnabled: Te.dictation,
              dictationMethod: We.method,
              sttModelId: ((Ts = We.sttModel) == null ? void 0 : Ts.id) || ((As = We.sttModel) == null ? void 0 : As.modelRef) || null,
              sttLive: ps,
              grantMissing: !!ce,
              dictationNote: We.note,
              commandClient: te,
              onOpenFile: In,
              hideCompact: !0,
              callsEnabled: Te.calls,
              onRegisterDraftSetter: Ya
            }
          )
        ]
      }
    );
  const Dr = Te.voice && (ot || Ee === "scene"), oc = !!(o || Ee === "scene"), Xn = !o && Ee !== "scene";
  return /* @__PURE__ */ d(
    "div",
    {
      ref: J,
      className: `nexus-chat${o ? " nexus-chat--collapsed" : ""}${l ? ` ${l}` : ""}`,
      lang: ct,
      children: [
        /* @__PURE__ */ i("div", { className: "nexus-chat__header", children: gs ? /* @__PURE__ */ i(gs, { chat: j, locale: ct }) : /* @__PURE__ */ d(Qt, { children: [
          de.showConversationDrawer ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Past conversations",
              "aria-expanded": bn,
              onClick: () => nn((m) => !m),
              children: "Past conversations"
            }
          ) : null,
          de.showSidebar ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": Bn ? "Show conversations" : "Hide conversations",
              "aria-expanded": !Bn,
              onClick: sc,
              children: Bn ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ d("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ d("span", { className: "nexus-chat__session-stack", children: [
              ts ? /* @__PURE__ */ i(
                Pt,
                {
                  src: ts,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              qe.avatarUrl ? /* @__PURE__ */ i(
                Pt,
                {
                  src: qe.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ i("span", { children: qe.title }),
            Vn && !Fs(Vn) ? /* @__PURE__ */ i(Qi, { ...ie || {}, compact: !0 }) : null
          ] }),
          Ne ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                lt(!0), Sr("background");
              },
              children: "Call"
            }
          ) : null,
          ys ? /* @__PURE__ */ i(ys, { chat: j, contact: Ne }) : null,
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => $a(!0), children: "Config" }),
          Te.adminPanels ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => Ke((m) => m === "admin" ? "chat" : "admin"),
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
        (Ms = ue.permissionDenied) != null && Ms.length ? /* @__PURE__ */ d("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ d("span", { children: [
            "This app is missing",
            " ",
            ue.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          _e ? /* @__PURE__ */ i("a", { href: _e, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        ic ? /* @__PURE__ */ i(um, {}) : /* @__PURE__ */ d("div", { className: "nexus-chat__shell", children: [
          de.showSidebar && !o && !Bn ? /* @__PURE__ */ d("aside", { className: "nexus-chat__sidebar", children: [
            de.showContactsTab || de.showRoomsTab ? /* @__PURE__ */ d("div", { className: "nexus-chat__tabs", children: [
              de.showContactsTab ? /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${at === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": at === "contacts",
                  onClick: () => st((m) => m === "contacts" ? "none" : "contacts"),
                  children: "Contacts"
                }
              ) : null,
              de.showRoomsTab ? /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${at === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": at === "rooms",
                  onClick: () => st((m) => m === "rooms" ? "none" : "rooms"),
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ i(
              Wi,
              {
                identities: y,
                hiddenKeys: tn,
                rows: Kt,
                loading: gn,
                error: pn,
                activeRowId: rs,
                highlightAgentId: de.highlightAgentId,
                activityConnectionStatus: Se.presence,
                pendingApprovalConversationIds: Xa,
                archivedActive: Ge,
                onToggleIdentity: (m) => B(
                  (C) => C.includes(m) ? C.filter((M) => M !== m) : [...C, m]
                ),
                onOpen: (m) => void cs(m),
                onRetry: () => void et(),
                onOpenArchived: () => Fe((m) => !m),
                onNewConversation: ds,
                onRowAction: (m, C) => void us(m, C)
              }
            ),
            at === "contacts" && de.showNewDm ? /* @__PURE__ */ i("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ i(
              xd,
              {
                chat: j,
                contacts: ue.contacts,
                conversationRows: Nr,
                activeContactId: Vt,
                highlightAgentId: de.highlightAgentId,
                slots: a,
                onActionSheet: de.showContactSheet ? (m) => ve(m) : void 0
              }
            ) }) : null,
            at === "rooms" && de.showRoomsTab ? /* @__PURE__ */ i("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ i(Wf, { chat: j }) }) : null
          ] }) : null,
          vs,
          /* @__PURE__ */ d("main", { className: "nexus-chat__main", children: [
            ot && Ut === "background" ? (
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
                /* @__PURE__ */ i("span", { children: qe.title }),
                [
                  ["background", "Background"],
                  ["transcript", "Transcript"],
                  ["avatar", "Avatar"]
                ].map(([m, C]) => /* @__PURE__ */ i(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Ut === m ? " is-on" : ""}`,
                    "aria-pressed": Ut === m,
                    "aria-label": C,
                    title: C,
                    onClick: () => Sr(m),
                    children: C
                  },
                  m
                ))
              ] })
            ) : null,
            _n ? /* @__PURE__ */ i("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ i("span", { children: _n }) }) : null,
            qe.mountGrants ? /* @__PURE__ */ d("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ i(Ui, { info: Ka }),
              Dn ? /* @__PURE__ */ i(
                Ti,
                {
                  request: Dn,
                  chat: j,
                  onResolved: () => On(null)
                }
              ) : null,
              jn ? /* @__PURE__ */ i(
                Ei,
                {
                  prompt: jn,
                  client: te,
                  dataAccessTransport: q,
                  conversationId: oe,
                  chat: j,
                  onResponded: () => Fn(null),
                  onSca: Yt
                }
              ) : null,
              Ct ? /* @__PURE__ */ i(
                ki,
                {
                  card: Ct,
                  chat: j,
                  onResolved: () => {
                  }
                }
              ) : null,
              H ? /* @__PURE__ */ i(
                Ni,
                {
                  question: H,
                  chat: j,
                  conversationId: oe,
                  onAnswered: w
                }
              ) : null
            ] }) : null,
            U ? /* @__PURE__ */ i(Si, { plan: wi(U) }) : null,
            qe.mountApprovals ? /* @__PURE__ */ i(li, { chat: j, turns: (F == null ? void 0 : F.turns) || ue.turns }) : null,
            zn.length || me && me.length ? /* @__PURE__ */ i(Xi, { runs: zn, ledger: me }) : null,
            qe.mountSubagents ? /* @__PURE__ */ i(
              di,
              {
                chat: j,
                client: te,
                turns: (F == null ? void 0 : F.turns) || ue.turns
              }
            ) : null,
            /* @__PURE__ */ d("div", { className: "nexus-chat__thread-row", children: [
              qe.mountToolTimeline ? /* @__PURE__ */ i("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              Dr ? /* @__PURE__ */ i("div", { style: Ut === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ i(
                qf,
                {
                  chat: j,
                  client: te,
                  contact: Ne,
                  conversationId: oe,
                  turns: (F == null ? void 0 : F.turns) || [],
                  streaming: (F == null ? void 0 : F.streaming) || ue.streaming,
                  collapsed: oc,
                  view: Ut,
                  autoStart: !0,
                  autoSpeak: Ut !== "background",
                  ttsEnabled: Te.tts,
                  idleTimeoutMs: R,
                  speakFallback: O,
                  chunkingConfig: L ?? void 0,
                  vrmEnabled: Te.companionVrm,
                  onView: Sr,
                  onVoiceActive: (m) => u == null ? void 0 : u({ type: "voiceActive", active: m }),
                  onVoiceState: (m) => u == null ? void 0 : u({
                    type: "voiceState",
                    active: m.active,
                    muted: m.muted,
                    status: m.status,
                    title: qe.title,
                    avatarUrl: (Ne == null ? void 0 : Ne.avatarUrl) || null,
                    errorMessage: m.errorMessage,
                    contactId: (Ne == null ? void 0 : Ne.id) ?? null,
                    agentId: (Ne == null ? void 0 : Ne.agentId) ?? (Ne == null ? void 0 : Ne.virtualEmployeeId) ?? null
                  })
                }
              ) }) : null,
              Ut === "background" || !Dr ? /* @__PURE__ */ i(
                ur,
                {
                  turns: (F == null ? void 0 : F.turns) || ue.turns,
                  streaming: (F == null ? void 0 : F.streaming) || ue.streaming,
                  empty: bs ? /* @__PURE__ */ i(bs, {}) : qe.empty,
                  chat: j,
                  conversationId: oe,
                  onOpenFile: In,
                  historyHasMore: yt == null ? void 0 : yt.hasMore,
                  historyLoadingMore: yt == null ? void 0 : yt.loadingMore,
                  onLoadOlder: ns,
                  speakingTurnId: Wn.turnId,
                  autoVoice: Wn.autoVoice,
                  onCancelSpeak: () => {
                    oe && Nt.cancelSpeech(oe);
                  },
                  onToggleAutoVoice: () => {
                    oe && Nt.setAutoVoice(oe, !Wn.autoVoice);
                  },
                  onOpenVoiceSettings: re
                }
              ) : null,
              /* @__PURE__ */ i(
                Ci,
                {
                  tabs: Oa,
                  activeTabId: Fa,
                  onSelectTab: Ln,
                  onCloseTab: fs
                }
              )
            ] }),
            Xn && p ? /* @__PURE__ */ i(
              ai,
              {
                gate: Ft,
                onSelectFunding: (m) => At((C) => qs(C, m))
              }
            ) : null,
            Xn ? /* @__PURE__ */ i(
              yg,
              {
                panel: F,
                models: Te.modelPicker ? Pe : [],
                modelsLoading: yn,
                selectedModelId: Ze,
                onSelectModel: $t,
                reasoningLevels: Bt,
                reasoningEffort: Kn,
                onReasoningEffort: Pn,
                unavailable: ce,
                nexusLogin: G,
                effectiveModel: ac,
                modelsError: Ar,
                chat: j,
                conversationId: oe
              }
            ) : null,
            Xn ? _s : null,
            Xn ? /* @__PURE__ */ i(
              ei,
              {
                chat: j,
                contacts: ue.contacts,
                conversationId: oe,
                contactId: Vt,
                streaming: Ur,
                slots: a,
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
                modelsLoading: yn,
                selectedModelId: Ze,
                onSelectModel: $t,
                modelOverride: as,
                reasoningEffort: Kn,
                reasoningLevels: Bt,
                onReasoningEffort: Pn,
                showModelPicker: Kd(),
                autoVoice: Hn,
                onToggleAutoVoice: os,
                ttsEnabled: Te.tts,
                idleTimeoutMs: R,
                speakFallback: O,
                chunkingConfig: L ?? void 0,
                autoSpeak: Ut === "background" || !Dr,
                voiceInterruptPolicy: P,
                textScaleDelta: _t,
                onTextScaleDelta: ls,
                dictationEnabled: Te.dictation,
                dictationMethod: We.method,
                sttModelId: ((Es = We.sttModel) == null ? void 0 : Es.id) || ((Rs = We.sttModel) == null ? void 0 : Rs.modelRef) || null,
                sttLive: ps,
                grantMissing: !!ce,
                dictationNote: We.note,
                commandClient: te,
                onOpenFile: In,
                hideCompact: !0,
                callsEnabled: Te.calls,
                onRegisterDraftSetter: Ya
              }
            ) : null
          ] })
        ] }),
        de.showContactSheet && Qa ? /* @__PURE__ */ i(
          Af,
          {
            contact: Qa,
            chat: j,
            client: te,
            onClose: () => ve(null)
          }
        ) : null,
        /* @__PURE__ */ i(
          fp,
          {
            open: Kl,
            client: te,
            conversationId: oe,
            workspace: Hl,
            loading: zl,
            error: Vl,
            onClose: () => Rr(!1),
            onChanged: () => void $r(),
            onError: (m) => $n(m),
            onOpenItem: (m) => In({
              id: m.fileId || m.id,
              name: m.label || m.fileId || m.id,
              mimeType: m.mimeType,
              url: m.url || m.previewUrl || m.downloadUrl,
              downloadUrl: m.downloadUrl || m.url
            }),
            onUpload: () => {
              Rr(!1);
            }
          }
        ),
        Fl ? /* @__PURE__ */ d("div", { className: "nexus-chat__sheet", role: "dialog", "aria-label": "Chat options", children: [
          /* @__PURE__ */ i("div", { className: "nexus-chat__sheet-handle" }),
          /* @__PURE__ */ d("fieldset", { className: "nexus-chat__dictation", children: [
            /* @__PURE__ */ i("legend", { children: "Voice input" }),
            /* @__PURE__ */ d("label", { children: [
              /* @__PURE__ */ i(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: We.method === "phone",
                  disabled: !za,
                  onChange: () => Jn({ method: "phone", sttModelId: (wt == null ? void 0 : wt.sttModelId) || null })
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
                  checked: We.method === "model",
                  disabled: !Yn.length,
                  onChange: () => {
                    var m, C;
                    return Jn({
                      method: "model",
                      sttModelId: ((m = We.sttModel) == null ? void 0 : m.id) || ((C = Yn[0]) == null ? void 0 : C.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            We.method === "model" && Yn.length ? /* @__PURE__ */ i(
              "select",
              {
                "aria-label": "Speech model",
                value: ((Ps = We.sttModel) == null ? void 0 : Ps.id) || "",
                onChange: (m) => Jn({ method: "model", sttModelId: m.target.value || null }),
                children: Yn.map((m) => /* @__PURE__ */ i("option", { value: m.id || m.modelRef, children: m.label || m.id }, m.id || m.modelRef))
              }
            ) : null,
            /* @__PURE__ */ d("label", { children: [
              /* @__PURE__ */ i(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: We.method === "direct",
                  disabled: !Vs(ms),
                  onChange: () => Jn({ method: "direct", sttModelId: (wt == null ? void 0 : wt.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            We.note ? /* @__PURE__ */ i("p", { className: "nexus-chat__hint", children: We.note }) : null
          ] }),
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => Wa(!0), children: "Avatar config" }),
          Ne ? /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => void rc(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => Rr(!0), children: "Workspace" }),
          Te.modelPicker ? /* @__PURE__ */ i(
            mr,
            {
              models: Pe,
              value: Ze,
              loading: yn,
              onChange: $t
            }
          ) : null,
          /* @__PURE__ */ i(
            cm,
            {
              panel: F,
              chat: j,
              client: te,
              conversationId: oe,
              voiceCostMinor: ut,
              voiceCostCurrency: It
            }
          ),
          /* @__PURE__ */ i("button", { type: "button", className: "nexus-chat__btn", onClick: () => $a(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ i(
          kp,
          {
            open: Gl,
            onClose: () => Wa(!1),
            client: te,
            isAdmin: b,
            currentUserId: x
          }
        ),
        /* @__PURE__ */ i(
          Ji,
          {
            open: Lt,
            mode: "agent",
            contacts: ue.contacts,
            allowName: !0,
            apps: V,
            lastByContactId: Zl,
            onOpenLast: (m) => void ec(m),
            saving: kt,
            error: vt,
            onClose: () => be(!1),
            onSelect: (m) => void Ql(m)
          }
        ),
        /* @__PURE__ */ i(
          Ji,
          {
            open: Re,
            mode: "dm",
            contacts: ue.contacts,
            allowName: !0,
            resumableContactIds: qt,
            saving: kt,
            error: vt,
            onClose: () => Mt(!1),
            onSelect: (m) => void tc(m)
          }
        ),
        /* @__PURE__ */ i(
          zp,
          {
            open: je,
            contacts: ue.contacts,
            saving: kt,
            error: vt,
            inviteToken: pt == null ? void 0 : pt.token,
            inviteExpiresAt: pt == null ? void 0 : pt.expiresAt,
            onCancel: () => {
              dt(!1), gt(null), De(null);
            },
            onDone: () => {
              dt(!1), gt(null);
            },
            onSubmit: (m) => void nc(m)
          }
        )
      ]
    }
  );
}
const Et = {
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
function Ol(e, t, n, r, a, s) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const o = ht(e, n, window.innerWidth * a), l = ht(t, r, window.innerHeight * s);
  return {
    x: Math.max(8, window.innerWidth - o - 20),
    y: Math.max(8, window.innerHeight - l - 84),
    width: o,
    height: l
  };
}
function wg(e, t, n, r, a) {
  const s = Ol(Et.width, Et.height, t, n, r, a);
  if (!e) return s;
  const o = ht(Number(e.width) || s.width, t, typeof window > "u" ? s.width : window.innerWidth * r), l = ht(Number(e.height) || s.height, n, typeof window > "u" ? s.height : window.innerHeight * a), c = ht(Number(e.x) || s.x, 8, typeof window > "u" ? s.x : Math.max(8, window.innerWidth - o - 8)), u = ht(Number(e.y) || s.y, 8, typeof window > "u" ? s.y : Math.max(8, window.innerHeight - l - 8));
  return { x: c, y: u, width: o, height: l };
}
function Xg({
  title: e = "Nexus chat",
  storageKey: t = "nexus-chat-widget-shell-v1",
  defaultMode: n = "floating",
  defaultWidth: r = Et.width,
  defaultHeight: a = Et.height,
  minWidth: s = Et.minWidth,
  minHeight: o = Et.minHeight,
  maxWidthRatio: l = Et.maxWidthRatio,
  maxHeightRatio: c = Et.maxHeightRatio,
  splitRatio: u = Et.splitRatio,
  onModeChange: f,
  ...h
}) {
  const [b, x] = I(!1), [y, p] = I(n), [N, g] = I(
    () => Ol(r, a, s, o, l, c)
  ), [S, v] = I(() => ht(u, 0.22, 0.7)), [_, k] = I(null), T = Y(null);
  W(() => {
    try {
      const w = localStorage.getItem(t);
      if (!w) return;
      const P = JSON.parse(w);
      (P.mode === "floating" || P.mode === "split") && p(P.mode), P.layout && g(wg(P.layout, s, o, l, c)), typeof P.splitRatio == "number" && v(ht(P.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, s, o, l, c]), W(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: y, layout: N, splitRatio: S }));
    } catch {
    }
  }, [t, y, N, S]);
  const q = ae(
    (w) => {
      p(w), f == null || f(w);
    },
    [f]
  ), H = ae(
    (w, P) => {
      P.preventDefault(), T.current = {
        startX: P.clientX,
        startY: P.clientY,
        startLayout: N,
        startRatio: S
      }, k(w);
    },
    [N, S]
  );
  W(() => {
    if (!_) return;
    const w = (R) => {
      const O = T.current;
      if (!O || typeof window > "u") return;
      const L = R.clientX - O.startX, A = R.clientY - O.startY;
      _ === "move" ? g(($) => ({
        ...$,
        x: ht(O.startLayout.x + L, 8, Math.max(8, window.innerWidth - $.width - 8)),
        y: ht(O.startLayout.y + A, 8, Math.max(8, window.innerHeight - $.height - 8))
      })) : _ === "resize" ? g(($) => ({
        ...$,
        width: ht(O.startLayout.width + L, s, window.innerWidth * l),
        height: ht(O.startLayout.height + A, o, window.innerHeight * c)
      })) : _ === "split" && v(ht(O.startRatio - L / window.innerWidth, 0.22, 0.7));
    }, P = () => k(null);
    return window.addEventListener("pointermove", w), window.addEventListener("pointerup", P), () => {
      window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", P);
    };
  }, [_, s, o, l, c]);
  const U = pe(
    () => y === "split" ? { width: `${S * 100}%` } : { left: N.x, top: N.y, width: N.width, height: N.height },
    [y, S, N]
  );
  return /* @__PURE__ */ d("div", { className: "nexus-chat-widget-shell", "data-mode": y, children: [
    /* @__PURE__ */ i(
      "button",
      {
        className: "nexus-chat-widget-shell__fab",
        type: "button",
        title: b ? "Close Nexus chat" : "Nexus chat",
        onClick: () => x((w) => !w),
        children: b ? "×" : "💬"
      }
    ),
    b ? /* @__PURE__ */ d(
      "div",
      {
        className: `nexus-chat-widget-shell__panel nexus-chat-widget-shell__panel--${y}`,
        style: U,
        children: [
          /* @__PURE__ */ d(
            "div",
            {
              className: "nexus-chat-widget-shell__bar",
              onPointerDown: (w) => {
                y === "floating" && H("move", w);
              },
              children: [
                /* @__PURE__ */ i("strong", { children: e }),
                /* @__PURE__ */ i(
                  "button",
                  {
                    type: "button",
                    title: y === "split" ? "Float the chat" : "Split screen",
                    onClick: () => q(y === "split" ? "floating" : "split"),
                    children: y === "split" ? "Float" : "Split"
                  }
                ),
                /* @__PURE__ */ i("button", { type: "button", title: "Close", onClick: () => x(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ i("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ i(kg, { ...h }) }),
          y === "floating" ? /* @__PURE__ */ i(
            "div",
            {
              className: "nexus-chat-widget-shell__resize",
              title: "Resize",
              onPointerDown: (w) => H("resize", w)
            }
          ) : /* @__PURE__ */ i(
            "div",
            {
              className: "nexus-chat-widget-shell__split-handle",
              title: "Resize split",
              onPointerDown: (w) => H("split", w)
            }
          )
        ]
      }
    ) : null
  ] });
}
async function Ng(e) {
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
async function Qg() {
  return !!await Ng({});
}
const io = va("nexus-chat-react");
function Zg({ subjectId: e, initial: t, onSave: n }) {
  var l;
  const r = pe(
    () => cr(io.get(e), t || { v: 1 }),
    [e, t]
  ), [a, s] = I(r), o = (c) => {
    s((u) => cr(u, { ...c, v: 1 }));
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
          io.set(e, c), n == null || n(c, mo(c));
        },
        children: "Save presence"
      }
    ),
    /* @__PURE__ */ i("p", { style: { fontSize: 12, color: "var(--nx-chat-muted)", margin: 0 }, children: "Persists locally and emits a profile patch (`presence` + `vrmUrl` / `avatar3dUrl`) for existing update commands. Portal ClusterEditor reads the same fields." })
  ] });
}
function Sg(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function ey({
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
          /* @__PURE__ */ i("span", { "aria-hidden": !0, children: Sg(o) }),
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
function sr() {
  return `chat-cache-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
const Tg = 15e3;
function ty(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((s) => {
    const o = t.get(s.requestId);
    o && (t.delete(s.requestId), clearTimeout(o.timer), o.resolve(s));
  }), r = (s) => new Promise((o) => {
    const l = setTimeout(() => {
      t.has(s.requestId) && (t.delete(s.requestId), o({ type: "chatCacheResult", requestId: s.requestId, ok: !1 }));
    }, Tg);
    t.set(s.requestId, { resolve: o, timer: l });
    try {
      e.send(s);
    } catch {
      clearTimeout(l), t.delete(s.requestId), o({ type: "chatCacheResult", requestId: s.requestId, ok: !1 });
    }
  });
  return {
    async get(s) {
      const o = await r({ type: "chatCacheRequest", requestId: sr(), op: "get", key: s });
      return o.ok && typeof o.value == "string" ? o.value : null;
    },
    async set(s, o) {
      await r({ type: "chatCacheRequest", requestId: sr(), op: "set", key: s, value: o });
    },
    async delete(s) {
      await r({ type: "chatCacheRequest", requestId: sr(), op: "delete", key: s });
    },
    async keys() {
      const s = await r({ type: "chatCacheRequest", requestId: sr(), op: "keys" });
      return s.ok && Array.isArray(s.keys) ? s.keys : [];
    },
    dispose() {
      n();
      for (const [, s] of t) clearTimeout(s.timer);
      t.clear();
    }
  };
}
const oo = [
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
function ny(e) {
  const t = () => {
    var r;
    return ((r = e.getScreen()) == null ? void 0 : r.tools) || [];
  }, n = new Set(oo.map((r) => r.name));
  return {
    schemas() {
      const r = /* @__PURE__ */ new Map();
      for (const a of [...oo, ...t()])
        r.set(a.name, a);
      return [...r.values()];
    },
    canExecute(r) {
      return n.has(r) ? !0 : t().some((a) => a.name === r) && typeof e.runHostTool == "function";
    },
    async execute(r, a) {
      if (r === "anx.page.search") return Ag(e.getSitemap(), a);
      if (r === "anx.page.understand") return Eg(e.getScreen());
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
function Ag(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((s) => ({ page: s, score: Mg(s, n) })).filter((s) => s.score > 0).sort((s, o) => o.score - s.score).slice(0, r).map((s) => s.page) } : { ok: !1, hits: [] };
}
function Mg(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), a = (e.summary || "").toLowerCase();
  let s = 0;
  return (n === t || r === t) && (s += 100), n.includes(t) && (s += 40), r.includes(t) && (s += 25), a.includes(t) && (s += 10), s;
}
function Eg(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function ry() {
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
function ay(e) {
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
      }, c = Rg() ? await Lg(l) : await Pg(t, r, n.token, l), u = Number(c.responseCode ?? c.status ?? 0), f = c.responseObject ?? c.data ?? c;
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
    updateAuth(a) {
      a.apiBaseUrl && (r = a.apiBaseUrl.replace(/\/$/, "")), a.identity && (n = { ...n, ...a.identity });
    },
    ...e.fetchAudio ? { fetchAudio: e.fetchAudio } : {}
  };
}
function Rg() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function Pg(e, t, n, r) {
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
function Lg(e) {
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
  um as AdminRoutes,
  li as ApprovalsStrip,
  Ni as AskUserChoiceWidget,
  Id as CHAT_MARKDOWN_ROOT_CLASS,
  Pt as CachedAvatarImage,
  Ad as CheckBackCard,
  Ti as ClientToolGrantCard,
  ei as Composer,
  kp as ConfigSheet,
  Af as ContactActionSheet,
  xd as ContactList,
  Hu as DARK_THEME,
  oy as DEFAULT_FEATURES,
  Yu as DEFAULT_REACT_FEATURES,
  yo as DEFAULT_THEME,
  Ei as DataAccessPromptCard,
  Md as ExplainActionChip,
  ul as FALLBACK_VOICE_VRM,
  Ci as FileViewer,
  ai as FundingQuickSelect,
  cf as GuestContinue,
  oo as HOST_GENERIC_PAGE_TOOLS,
  td as HOST_PREFILL_TEXT_MAX,
  Km as HTML_PURIFY_CONFIG,
  Gm as HTML_VIEWER_CSP,
  zu as LIGHT_THEME,
  mr as ModelPicker,
  gi as ModelPickerRow,
  Vu as NEXUS_THEME_PRESETS,
  kg as NexusChatApp,
  Xg as NexusChatWidgetShell,
  Le as PREVIEW_KIND,
  ki as PendingPauseCardView,
  Gg as PermissionElevationCard,
  Rl as PermissionElevationDock,
  Qi as PermissionSummaryCard,
  Si as PlanCardView,
  Ed as PrecedentUsedChip,
  Zg as PresenceStudio,
  Wf as RoomsPanel,
  Ui as ScaRequiredBanner,
  cm as SpendChip,
  di as SubAgentsStrip,
  _h as TTS_DIALOG_TEST_PHRASE,
  ur as ThreadView,
  Rd as ToolTimelineRow,
  Do as TtsSettingsDialog,
  Vg as UNTITLED_CONVERSATION_LABEL,
  on as UsageBars,
  wp as VoiceActivityIcon,
  ly as VoiceActivityStore,
  Lf as VoiceAvatarCanvas,
  qf as VoiceLayout,
  Uf as WAKE_NOT_AUTH_COPY,
  jf as WakeMicIndicator,
  Xi as WorkingOnStrip,
  fp as WorkspacePopup,
  ey as WorkspaceStrip,
  gd as applyClientToolsProps,
  yd as applyPageToolsProp,
  qg as applyThemePresetToElement,
  bo as applyThemeToElement,
  pd as applyToolsProps,
  sh as blobToInlineAudio,
  Vm as buildModelOverride,
  cy as buildPermissionSummary,
  uy as buildWorkingOnSummary,
  lm as contextUsagePercent,
  tl as conversationTitleOf,
  Xu as coreFeaturesFromReact,
  bh as createAutoSpeakQueue,
  Io as createHostBridge,
  ny as createHostPageTools,
  dy as createNexusChat,
  hy as createPresenceStore,
  ay as createRegionCommandClient,
  ry as createSendQueue,
  fy as createVoiceModeState,
  ty as createWebViewChatCacheAdapter,
  ip as detectPreviewKind,
  cd as drainStashedHostMessages,
  Mf as embodimentLipSyncEnabled,
  my as explainHasReason,
  py as explainInputFromRun,
  gy as explainLastAction,
  yy as findChatContact,
  hi as formatContextTokensLabel,
  Cl as hostingBadges,
  Ai as isDataAccessAppForbidden,
  vd as isPictureCatalogAsset,
  Wg as listenWindowMessages,
  _o as loadConversationHistory,
  zm as loadPickerModels,
  Ng as loadWakeEngine,
  by as maskAudience,
  qm as mergeEntitledModelsForPicker,
  vy as mergeParticipantPresenceV1,
  Lm as mergePickerModels,
  Ju as mergeReactFeatures,
  _y as modeLabel,
  Xm as normalizeSheetView,
  mh as normalizeVoiceInterruptPolicy,
  cn as openContactThread,
  rd as parseHostMessage,
  xy as parseModeChangedEvent,
  Iy as parseParticipantPresenceV1,
  Cy as parsePendingPauseCard,
  ky as parsePlanCard,
  wy as parsePlanPointer,
  Ny as parseUserChoiceQuestion,
  Yg as pendingElevationPrompt,
  Pl as pendingElevationPrompts,
  Sy as permissionSummaryIsEmpty,
  Mi as planDataAccessResponse,
  wi as planFromPointer,
  Ty as planProgressLabel,
  cl as playAssistantEmbodiment,
  si as playSessionRoutine,
  Kg as policyBadges,
  Hg as readAutoVoice,
  ol as readEmbodimentProfile,
  Ay as readPresenceFromProfile,
  Of as readWakeWordConfig,
  Jg as removeElevationPrompt,
  kd as renderChatMarkdown,
  Jm as renderMarkdown,
  ll as resolveEmbodimentFace,
  kr as resolveModelProvider,
  Ku as resolveThemePreset,
  pa as sanitizeHtml,
  Ma as sanitizeProviderIconUrl,
  gh as shouldClearQueueOnSend,
  ph as shouldStopOnSend,
  bd as sortContactsForList,
  $o as spokenTurnKey,
  ah as startMicCapture,
  ld as stashHostMessage,
  Gf as subAgentChipLabel,
  My as summarizeArgs,
  Kf as summarizeSubAgentChip,
  Gu as themeToCssVars,
  Rf as unplayedAssistantTurns,
  Ip as unwrapElevationList,
  Bi as upsertElevationPrompt,
  Zu as useChatPanel,
  vo as useChatState,
  Qu as useCompanionState,
  Ey as useModeTransition,
  yr as useVoiceActivity,
  Ry as voiceActivityStore,
  Qg as wakeEngineAvailable,
  Bf as wakeIndicatorFacts,
  $f as wakeIndicatorView,
  Df as wakeToggleVisible,
  $i as withElevationResumeBinding,
  Py as workingOnRunsFromTurns,
  Vf as worstSubAgentStatus,
  Ii as wrapSanitizedHtmlDocument,
  zg as writeAutoVoice,
  Ly as writePresenceIntoProfilePatch
};
