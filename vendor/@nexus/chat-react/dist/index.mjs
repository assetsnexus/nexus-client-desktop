import { jsxs as d, jsx as s, Fragment as Ht } from "react/jsx-runtime";
import { useRef as G, useMemo as ge, useCallback as ie, useState as I, useEffect as z, useSyncExternalStore as Co, useLayoutEffect as ko, useId as Ac } from "react";
import { findChatContact as Tn, DEFAULT_FEATURES as Tc, createOutgoingSendQueue as Mc, createOutgoingQueueMetrics as Ec, StreamEndpointResolver as Rc, subscribeConversationActivity as Pc, sessionListPresence as Lc, outgoingThreadKey as Uc, fallbackTransportSelected as $c, shouldHoldOutgoingForNexus as Bc, outgoingQueueBannerText as Dc, reduceReachLatch as sr, flushOutgoingMessages as Oc, shouldAutoFlushOutgoing as jc, voiceActivityStore as Ct, buildContactThreadIndex as Fc, conversationHighlightsAgent as Na, partitionTimelineRuns as qc, selectPromotedCheckBackRun as Hc, parseScheduleCheckBackResult as Wc, isCheckBackOverdue as Js, isScheduleCheckBackTool as No, isCheckBackWaiting as zc, checkBackRemainingMs as Vc, isCheckBackTriggerSettledError as Kc, formatCheckBackCountdown as Gc, explainLastAction as Yc, parsePrecedentUse as Jc, parseMediaImages as Xc, presentToolRunRow as Qc, explainHasReason as Zc, explainInputFromRun as eu, isVoiceBubble as tu, isPostedFromVoice as nu, filterSttModelsForPicker as wa, modelHasSttCapability as Xs, DictationFailure as Rt, micFailureCode as ru, DEFAULT_SPEECH_CHUNKING_CONFIG as au, hashContent as su, splitSpeechChunks as iu, nextSpeechChunk as ou, getContactTts as lu, listAudioModels as wo, listTtsVoices as cu, setContactTts as uu, clearContactTts as Qs, createAndPollTts as du, playAudioUrl as hu, parseMentions as fu, isRetryableOutgoingFailure as mu, latestUnsentUserTurnId as gu, decideDictationCapture as Kr, createLiveSttSession as pu, connectLiveSttWebSocket as yu, transcribeOrNull as bu, transcriptionFailureCode as vu, uploadOptsForChatFileDestination as _u, fundingQuickSelectModel as xu, guestContinuePresentation as Iu, UNTITLED_CONVERSATION_LABEL as Cu, resolveConversationLabel as So, ownerMarkUrl as ku, parseOwnerAttribution as Nu, conversationPartnerNameOf as wu, createPresenceStore as Sa, createVoiceModeState as Su, readPresenceFromProfile as Au, createSpeakTurnController as Tu, collectSubAgentRuns as Mu, visibleSubAgentStripRuns as Eu, isActiveSubAgentStripStatus as Ru, messageAgentRun as Pu, getAgentRun as Lu, cancelAgentRun as Uu, resumeAgentRun as $u, pauseAgentRun as Bu, usageBarModel as Aa, HOSTING_BADGE_LABELS as Du, DATA_POLICY_BADGE_LABELS as Gr, modelPriceSymbols as Ou, chatModelPriceLevel as ju, isChatAgentPickerModel as Fu, modeLabel as Mn, planProgressLabel as qu, mergeParticipantPresenceV1 as gr, writePresenceIntoProfilePatch as Ao, resolveConversationListMode as Hu, parseHighlightAgentId as Wu, buildWorkingOnSummary as zu, buildPermissionSummary as To, threadEmptyLabel as Vu, resolveDisplayAvatar as Ku, lockedAgentVisibleName as Gu, contextUsageModel as Yu, parseLockedAgent as Ju, createNexusChat as Xu, initialFundingGate as Qu, createAgentAccessClient as Zu, applyAccessDecision as ed, applyTurnFailure as td, MemoryChatCacheAdapter as nd, resolveReasoningEffortLevels as rd, workingOnRunsFromTurns as ad, isUnreachableLabel as sd, filterConversationsForLockedAgent as Zs, modelSupportsSttStream as id, permissionSummaryIsEmpty as ei, selectFunding as ti, sessionErrorAfterFailure as od } from "@nexus/chat-core";
import { DEFAULT_FEATURES as Fy, VoiceActivityStore as qy, buildPermissionSummary as Hy, buildWorkingOnSummary as Wy, createNexusChat as zy, createPresenceStore as Vy, createVoiceModeState as Ky, explainHasReason as Gy, explainInputFromRun as Yy, explainLastAction as Jy, findChatContact as Xy, maskAudience as Qy, mergeParticipantPresenceV1 as Zy, modeLabel as eb, parseModeChangedEvent as tb, parseParticipantPresenceV1 as nb, parsePendingPauseCard as rb, parsePlanCard as ab, parsePlanPointer as sb, parseUserChoiceQuestion as ib, permissionSummaryIsEmpty as ob, planProgressLabel as lb, readPresenceFromProfile as cb, summarizeArgs as ub, useModeTransition as db, voiceActivityStore as hb, workingOnRunsFromTurns as fb, writePresenceIntoProfilePatch as mb } from "@nexus/chat-core";
import { registerNativeHomeWidgets as ld, registerHomeWidgets as cd, resolveHomeLayout as ud, homeCacheKey as dd, readCachedHomeWidget as hd, runHomeWidget as fd, writeCachedHomeWidget as md, homeCacheFromAdapter as ni } from "@nexus/chat-home";
import { shouldPersistAssetUrl as ri, fetchCachedPictureObjectUrl as gd } from "@nexus/character-kit/asset-cache";
import { marked as Ta } from "marked";
import Mo from "dompurify";
var Eo = {
  bg: "#0f1117",
  surface: "#1a1d27",
  text: "#e8eaef",
  muted: "#8b919e",
  accent: "#5b8def",
  border: "#2a2f3d",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
}, pd = {
  bg: "#f6f8fb",
  surface: "#ffffff",
  text: "#0f172a",
  muted: "#64748b",
  accent: "#2563eb",
  border: "#dbe2ea",
  fontFamily: "'Open Sans Variable', 'Open Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
function Ma(e) {
  return {
    colorBg: e.bg,
    colorSurface: e.surface,
    colorText: e.text,
    colorMuted: e.muted,
    colorAccent: e.accent,
    colorBorder: e.border,
    fontFamily: e.fontFamily,
    fontSize: "14px",
    radius: "10px",
    density: "comfortable"
  };
}
const yd = Ma(Eo), bd = Ma(Eo), vd = Ma(pd), _d = {
  light: vd,
  dark: bd
};
function xd(e) {
  return _d[e === "light" ? "light" : "dark"];
}
const ai = {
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
function Id(e = {}) {
  const t = { ...yd, ...e }, n = {};
  for (const r of Object.keys(ai)) {
    const a = t[r];
    a != null && a !== "" && (n[ai[r]] = String(a));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function Ro(e, t = {}) {
  const n = Id(t);
  for (const [r, a] of Object.entries(n))
    e.style.setProperty(r, a);
}
function Iy(e, t) {
  Ro(e, xd(t));
}
async function Wt(e, t, n, r) {
  const a = n || Tn(e.getState().contacts, t) || { id: t };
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
          const h = await e.listMessages(c, { limit: 50 });
          e.rehydrateTurns(
            h.map((m) => ({
              id: m.id,
              role: String(m.role || "assistant"),
              content: String(m.content ?? m.text ?? ""),
              toolCalls: Array.isArray(m.toolCalls) ? m.toolCalls : void 0,
              attachments: m.attachments,
              createdAt: m.createdAt || null,
              senderId: m.senderId || null,
              senderName: m.senderName || null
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
  const i = e.getState(), o = i.panels[i.activePanelIndex];
  return { conversationId: (o == null ? void 0 : o.conversationId) || i.conversationId };
}
async function Po(e, t, n) {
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
  const r = await e.send("anx.communicate.conversations.get", { conversationId: n }), a = r && typeof r == "object" && "data" in r ? r.data : r, i = Array.isArray(a == null ? void 0 : a.messages) ? a.messages : Array.isArray(a == null ? void 0 : a.turns) ? a.turns : [];
  t.rehydrateTurns(
    i.map((o) => ({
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
const Cd = {
  "home.title": "Home",
  "home.refresh": "Refresh",
  "home.retry": "Retry",
  "home.loading": "Loading…",
  "home.empty": "Nothing here yet.",
  "home.install": "Install app",
  "home.grant": "Grant access",
  "home.notifications.title": "Notifications",
  "home.apps.title": "Apps",
  "home.apps.chat": "Chat",
  "home.apps.open": "Open",
  "home.work.title": "Work",
  "home.work.tasks": "Tasks",
  "home.work.notes": "Notes",
  "home.work.crm": "CRM activity",
  "home.recentFiles.title": "Recent files",
  "home.actions.title": "Needs action"
};
function kd(e, t) {
  if (!e) return;
  const n = Date.parse(e);
  if (Number.isNaN(n)) return;
  const r = n - Date.now(), a = Math.abs(r), i = [
    ["year", 365 * 24 * 36e5],
    ["month", 30 * 24 * 36e5],
    ["day", 24 * 36e5],
    ["hour", 36e5],
    ["minute", 6e4]
  ];
  for (const [o, l] of i)
    if (a >= l)
      try {
        return new Intl.RelativeTimeFormat(t || void 0, { numeric: "auto" }).format(
          Math.round(r / l),
          o
        );
      } catch {
        return;
      }
}
function Nd(e) {
  return Array.isArray(e) ? e.filter((t) => t && typeof t == "object") : [];
}
function Ue(e) {
  return typeof e == "string" && e.trim() ? e : void 0;
}
function wd({
  chat: e,
  client: t,
  identity: n,
  cache: r,
  layout: a,
  widgets: i,
  enableNativeWidgets: o = !0,
  refreshToken: l = 0,
  locale: c,
  t: h,
  onOpenAgent: m,
  onOpenUrl: u,
  onInstallApp: y,
  onGrant: x,
  onError: b
}) {
  const g = G(h);
  g.current = h;
  const w = G(u);
  w.current = u;
  const p = G(m);
  p.current = m;
  const N = G(b);
  N.current = b;
  const _ = ge(
    () => ({
      key: n.key,
      userId: n.userId,
      orgId: n.orgId,
      locale: n.locale
    }),
    [n.key, n.userId, n.orgId, n.locale]
  ), v = ie(
    (T) => g.current ? g.current(T) : Cd[T] ?? T,
    []
  ), [k, A] = I({}), [F, V] = I([]), U = G(0), S = JSON.stringify(a ?? {});
  z(() => {
    o && ld(), i != null && i.length && cd(i), V(ud(a));
  }, [S, i, o]);
  const L = ge(
    () => ({
      command: { send: (T, W) => t.send(T, W) },
      cache: r,
      identity: _,
      locale: c,
      t: v,
      openConversation: (T) => {
        p.current ? p.current(T) : e && Wt(e, T);
      },
      openUrl: (T) => {
        var W;
        return (W = w.current) == null ? void 0 : W.call(w, T);
      },
      now: () => Date.now()
    }),
    [t, r, _, c, v, e]
  ), R = ie(
    async (T, W) => {
      const q = U.current;
      A((re) => {
        var pe;
        return {
          ...re,
          [T.id]: { variant: W, result: ((pe = re[T.id]) == null ? void 0 : pe.result) ?? null, loading: !0 }
        };
      });
      const le = dd(T.id, _.key, W), K = await hd(r, le);
      if (q !== U.current) return;
      K && A((re) => ({ ...re, [T.id]: { variant: W, result: K, loading: !0 } }));
      const ne = await fd(T, L, { variant: W });
      q === U.current && (await md(r, le, ne), A((re) => ({ ...re, [T.id]: { variant: W, result: ne, loading: !1 } })));
    },
    [r, L, _.key]
  ), D = ie(() => {
    var T, W;
    U.current += 1;
    for (const q of F) {
      const le = q.defaultVariant || ((W = (T = q.variants) == null ? void 0 : T[0]) == null ? void 0 : W.id);
      R(q, le).catch((K) => {
        var ne;
        (ne = N.current) == null || ne.call(N, K instanceof Error ? K.message : String(K));
      });
    }
  }, [F, R]);
  z(() => (D(), () => {
    U.current += 1;
  }), [D, l]);
  const $ = ie(
    (T, W) => {
      U.current += 1, R(T, W.id).catch(
        (q) => {
          var le;
          return (le = N.current) == null ? void 0 : le.call(N, q instanceof Error ? q.message : String(q));
        }
      );
    },
    [R]
  ), M = ie(
    (T) => {
      (p.current ? Promise.resolve(p.current(T)) : e ? Wt(e, T) : Promise.resolve()).catch(
        (q) => {
          var le;
          return (le = N.current) == null ? void 0 : le.call(N, q instanceof Error ? q.message : String(q));
        }
      );
    },
    [e]
  );
  return F.length ? /* @__PURE__ */ d("div", { className: "nexus-chat-home", children: [
    /* @__PURE__ */ d("div", { className: "nexus-chat-home__head", children: [
      /* @__PURE__ */ s("h2", { children: v("home.title") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: D, children: v("home.refresh") })
    ] }),
    /* @__PURE__ */ s("div", { className: "nexus-chat-home__grid", children: F.map((T) => {
      var le, K, ne;
      const W = k[T.id], q = (W == null ? void 0 : W.variant) || T.defaultVariant || ((K = (le = T.variants) == null ? void 0 : le[0]) == null ? void 0 : K.id);
      return /* @__PURE__ */ d("section", { className: "nexus-chat-home__card", "aria-label": v(T.titleKey), children: [
        /* @__PURE__ */ d("header", { className: "nexus-chat-home__card-head", children: [
          /* @__PURE__ */ s("h3", { children: v(T.titleKey) }),
          (ne = T.variants) != null && ne.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__variants", role: "tablist", children: T.variants.map((re) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": re.id === q,
              className: `nexus-chat-home__variant${re.id === q ? " is-on" : ""}`,
              onClick: () => $(T, re),
              children: v(re.titleKey)
            },
            re.id
          )) }) : null
        ] }),
        /* @__PURE__ */ s(
          Sd,
          {
            widgetId: T.id,
            state: W,
            label: v,
            locale: c,
            openAgent: M,
            onOpenUrl: u,
            onInstallApp: y,
            onGrant: x,
            onRetry: () => void R(T, q)
          }
        )
      ] }, T.id);
    }) })
  ] }) : null;
}
function Sd({
  widgetId: e,
  state: t,
  label: n,
  locale: r,
  openAgent: a,
  onOpenUrl: i,
  onInstallApp: o,
  onGrant: l,
  onRetry: c
}) {
  var u;
  if (!(t != null && t.result))
    return /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.loading") });
  const { result: h } = t;
  if (h.status === "permission" && h.gap) {
    const y = h.gap;
    return /* @__PURE__ */ d("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: y.message }),
      y.kind === "install_app" ? /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => o == null ? void 0 : o(y.clientId),
          disabled: !o,
          children: n("home.install")
        }
      ) : /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => l == null ? void 0 : l(y),
          disabled: !l,
          children: n("home.grant")
        }
      )
    ] });
  }
  if (h.status === "error")
    return /* @__PURE__ */ d("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: ((u = h.error) == null ? void 0 : u.message) || n("home.empty") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: c, children: n("home.retry") })
    ] });
  if (h.status === "empty")
    return /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.empty") });
  const m = Nd(h.data);
  return e === "apps" ? /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: m.map((y, x) => {
    const b = Ue(y.clientId) || String(x), g = Array.isArray(y.agents) ? y.agents : [], w = g.length ? Ue(g[0].id) : void 0, p = Ue(y.homepageUrl);
    return /* @__PURE__ */ d("li", { className: "nexus-chat-home__app", children: [
      Ue(y.logoUrl) ? /* @__PURE__ */ s("img", { className: "nexus-chat-home__logo", src: String(y.logoUrl), alt: "" }) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__logo nexus-chat-home__logo--fallback" }),
      /* @__PURE__ */ d("div", { className: "nexus-chat-home__app-body", children: [
        /* @__PURE__ */ s("strong", { children: Ue(y.name) }),
        Ue(y.tagline) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(y.tagline) }) : null
      ] }),
      /* @__PURE__ */ d("div", { className: "nexus-chat-home__app-actions", children: [
        w ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            onClick: () => a(w),
            children: n("home.apps.chat")
          }
        ) : null,
        p ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            onClick: () => i == null ? void 0 : i(p),
            disabled: !i,
            children: n("home.apps.open")
          }
        ) : null
      ] })
    ] }, b);
  }) }) : /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: m.map((y, x) => {
    const b = Ue(y.id) || Ue(y.clientId) || String(x), g = Ue(y.title) || Ue(y.name) || Ue(y.leadTitle) || b, w = Ue(y.subtitle) || Ue(y.body) || Ue(y.tagline), p = kd(
      Ue(y.updatedAt) || Ue(y.createdAt) || Ue(y.dueAt),
      r
    ), N = Ue(y.deepLink) || Ue(y.openPath);
    return /* @__PURE__ */ d("li", { className: "nexus-chat-home__row", children: [
      /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          className: "nexus-chat-home__row-main",
          onClick: () => N && (i == null ? void 0 : i(N)),
          disabled: !N || !i,
          children: [
            /* @__PURE__ */ s("strong", { children: g }),
            w ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: w }) : null
          ]
        }
      ),
      /* @__PURE__ */ d("div", { className: "nexus-chat-home__row-meta", children: [
        Ue(y.status) ? /* @__PURE__ */ s("span", { children: String(y.status) }) : null,
        p ? /* @__PURE__ */ s("span", { children: p }) : null
      ] })
    ] }, b);
  }) });
}
const Ad = {
  ...Tc,
  adminPanels: !1,
  homeDashboard: !0
};
function Td(e) {
  return { ...Ad, ...e || {} };
}
function Md(e) {
  const { adminPanels: t, homeDashboard: n, ...r } = e;
  return r;
}
function Lo(e) {
  return Co(
    (t) => e.subscribe(t),
    () => e.getState(),
    () => e.getState()
  );
}
function Ed(e) {
  return Co(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function Rd(e) {
  const t = Lo(e), n = t.panels[t.activePanelIndex] || null;
  return { state: t, panel: n };
}
const Yr = {
  info: (e, t) => {
    console.info(e, t);
  },
  warn: (e, t) => {
    console.warn(e, t);
  }
};
function Pd(e) {
  var K;
  const t = G(null);
  t.current || (t.current = Mc());
  const n = t.current, r = G(Ec({ logger: Yr })), [a, i] = I(0), [o, l] = I("disconnected"), [c, h] = I(!1), [m, u] = I(!1), y = G(!1), x = G(!1), b = () => i((ne) => ne + 1), {
    chat: g,
    client: w,
    conversationId: p,
    contactId: N,
    contactStatus: _,
    streaming: v,
    nexusUnavailable: k,
    fallbackTransport: A
  } = e;
  z(() => (h(g.hasLiveStream()), g.subscribe(() => {
    h(g.hasLiveStream());
  })), [g]);
  const F = G(e.onInboxEvent);
  F.current = e.onInboxEvent, z(() => {
    if (!(w != null && w.send)) return;
    const ne = new Rc();
    return Pc({
      client: w,
      streamResolver: ne,
      isLiveConnected: () => {
        try {
          return g.hasLiveStream();
        } catch {
          return !1;
        }
      },
      // Was a no-op, so a background agent message (self-wake / reminder) never
      // reached the host: the sidebar badge stayed stale and an open thread
      // stayed blank until the user clicked the conversation again.
      onEvent: (re) => {
        var pe;
        return (pe = F.current) == null ? void 0 : pe.call(F, re);
      },
      onConnectionStatus: (re) => l(re)
    });
  }, [g, w]);
  const V = Lc({
    contactStatus: _,
    activityConnectionStatus: o,
    liveStreamConnected: c
  }), U = Uc({ conversationId: p, contactId: N }), S = k || $c(A), L = Bc({
    hostUnavailable: S,
    presence: V,
    nexusReplyDelivered: m
  }), R = n.listForThread(U), D = Dc({
    count: R.length,
    lastError: (K = R[0]) == null ? void 0 : K.lastError,
    presence: V,
    nexusReplyDelivered: m
  }), $ = ie(() => {
    u((ne) => sr(ne, { type: "nexus_reply" })), y.current = !1;
  }, []), M = ie(() => {
    let ne = !1;
    try {
      ne = g.hasLiveStream();
    } catch {
      ne = !1;
    }
    u((re) => sr(re, { type: "transport_failure", liveStreamConnected: ne }));
  }, [g]), T = ie(
    async (ne) => {
      if (x.current) return;
      const re = n.listForThread(U);
      if (re.length) {
        x.current = !0;
        try {
          if (await Oc({
            items: re,
            reason: ne,
            threadKey: U,
            metrics: r.current,
            logger: Yr,
            shouldSend: (ye) => n.list().some((he) => he.id === ye.id),
            send: async (ye) => {
              const he = await g.sendMessage(ye.text, {
                conversationId: p || void 0,
                contactId: N || void 0,
                attachments: ye.attachmentRefs,
                ...ye.modelOverride ? { modelOverride: ye.modelOverride } : {},
                ...ye.reasoningEffort ? { reasoningEffort: ye.reasoningEffort } : {},
                bypassFallback: !0
              });
              return he.ok && he.transport !== "fallback" && u((oe) => sr(oe, { type: "nexus_reply" })), he;
            },
            onSent: (ye) => n.remove(ye.id),
            onFailed: (ye, he) => n.markError(ye.id, he)
          }) === "failed") {
            let ye = !1;
            try {
              ye = g.hasLiveStream();
            } catch {
              ye = !1;
            }
            u(
              (he) => sr(he, { type: "transport_failure", liveStreamConnected: ye })
            );
          }
        } finally {
          x.current = !1, b();
        }
      }
    },
    [g, N, p, n, U]
  );
  z(() => {
    if (!(V === "online" || m)) {
      y.current = !1;
      return;
    }
    jc({
      pending: n.listForThread(U).length,
      streaming: v,
      presence: V,
      nexusReplyDelivered: m,
      flushAttempted: y.current
    }) && (y.current = !0, T("auto"));
  }, [T, m, V, n, a, v, U]);
  const W = ie(() => {
    y.current = !0, T("manual");
  }, [T]), q = ie(() => {
    const ne = n.cancelThread(U);
    if (!ne.length) {
      Yr.warn("outgoing_queue_cancel_empty", { threadKey: U });
      return;
    }
    const re = ne.map((pe) => pe.localTurnId).filter((pe) => !!pe);
    re.length && g.discardLocalUnsentTurns(re), r.current.record("cancelled", ne.length), b();
  }, [g, n, U]), le = ie(() => {
    r.current.record("enqueued"), b();
  }, []);
  return {
    queue: n,
    revision: a,
    queueCount: R.length,
    bannerText: D,
    // Holding for Nexus is the only reason to skip the host fallback.
    // A missing grant does not. The queue flush retries Nexus on its own.
    bypassFallback: L,
    presence: V,
    nexusReplyDelivered: m,
    threadKey: U,
    retry: W,
    cancel: q,
    noteNexusReply: $,
    noteTransportFailure: M,
    noteQueued: le
  };
}
function Cr(e, t = Ct) {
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
  return z(() => e ? (r(t.getState(e)), t.subscribe((i) => {
    i.conversationId === e && r(t.getState(e));
  })) : void 0, [e, t]), n;
}
const Ld = 4e3;
function yt(e) {
  return !!e && typeof e == "object";
}
function Ud(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (!yt(n) || typeof n.token != "string" || !n.token) continue;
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
function $d(e) {
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return null;
    }
  if (!yt(t) || typeof t.type != "string") return null;
  switch (t.type) {
    case "auth":
      if (typeof t.token != "string") return null;
      const n = Ud(t.identities);
      return {
        type: "auth",
        token: t.token,
        identity: yt(t.identity) ? t.identity : {},
        apiBaseUrl: typeof t.apiBaseUrl == "string" ? t.apiBaseUrl : void 0,
        ...n ? { identities: n } : {}
      };
    case "voiceCommand":
      return t.action !== "mute" && t.action !== "hangup" && t.action !== "expand" ? null : { type: "voiceCommand", action: t.action };
    case "theme":
      return { type: "theme", theme: yt(t.theme) ? t.theme : {} };
    case "locale":
      return { type: "locale", locale: String(t.locale || "en") };
    case "route":
      return {
        type: "route",
        route: t.route === "scene" ? "scene" : "chat",
        params: yt(t.params) ? t.params : void 0
      };
    case "appRoute":
      return {
        type: "appRoute",
        context: yt(t.context) ? t.context : null
      };
    case "wakeUnlock":
      return { type: "wakeUnlock", unlocked: t.unlocked !== !1 };
    case "openContact":
      return { type: "openContact", contactId: String(t.contactId || "") };
    case "pageSitemap":
      return { type: "pageSitemap", pages: Bd(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: Od(t.screen) };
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
      return jd(t);
    default:
      return null;
  }
}
function Bd(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!yt(n)) continue;
    const r = typeof n.path == "string" ? n.path.trim() : "";
    r && t.push({
      path: r,
      title: typeof n.title == "string" ? n.title : r,
      ...typeof n.summary == "string" ? { summary: n.summary } : {}
    });
  }
  return t;
}
function Dd(e) {
  if (!yt(e)) return null;
  const t = typeof e.name == "string" ? e.name.trim() : "";
  if (!t) return null;
  const n = yt(e.parameters) ? e.parameters : null;
  return {
    name: t,
    description: typeof e.description == "string" ? e.description : void 0,
    ...n ? {
      parameters: {
        type: typeof n.type == "string" ? n.type : "object",
        properties: yt(n.properties) ? n.properties : {},
        ...Array.isArray(n.required) ? { required: n.required.map(String) } : {}
      }
    } : {}
  };
}
function Od(e) {
  if (!yt(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(Dd).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function jd(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, Ld);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let Uo = [];
function Ea() {
  return typeof window > "u" ? Uo : window.__ANX_PENDING_HOST_MSGS || [];
}
function Ra(e) {
  if (typeof window > "u") {
    Uo = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function Fd(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = Ea();
  Ra([...t.filter((n) => n.type !== e.type), e]);
}
function qd() {
  const e = Ea();
  return Ra(e.filter((t) => t.type === "prefillComposer")), e;
}
function Hd(e) {
  Ra(Ea().filter((t) => t.type !== e));
}
function $o(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = $d(n.data);
    r && (Fd(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of qd())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function Cy(e, t) {
  const n = $o({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const Wd = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function zd(e, t) {
  var a;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && Wd.has(r.contactType) ? r.contactId : ((a = e.selectedAgentId) == null ? void 0 : a.trim()) || "";
}
function Vd(e, t) {
  var a;
  const n = zd(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function Kd(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = Vd(n, e.message.contactId);
    t = !!r, r && Wt(e.chat, r).catch((a) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: a instanceof Error ? a.message : String(a)
      });
    });
  } finally {
    Hd("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function Gd(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function Yd(e, t) {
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
function Jd(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function Xd(e, t) {
  if (t != null && t.length) {
    const n = Fc(e, t), r = new Map(n.map((a, i) => [a.contactId, i]));
    return [...e].sort(
      (a, i) => (r.get(a.id) ?? 999) - (r.get(i.id) ?? 999)
    );
  }
  return [...e].sort((n, r) => {
    const a = n.unreadCount || 0, i = r.unreadCount || 0;
    return i !== a ? i - a : n.name.localeCompare(r.name, void 0, { sensitivity: "base" });
  });
}
function Pt({
  src: e,
  assetId: t,
  alt: n = "",
  className: r,
  style: a,
  fallback: i = null
}) {
  const [o, l] = I(!1), [c, h] = I(() => e ? ri(e) ? null : e : null);
  return z(() => {
    if (l(!1), !e) {
      h(null);
      return;
    }
    if (!ri(e)) {
      h(e);
      return;
    }
    let m = !1, u = null;
    return h(null), gd(e, { assetId: t }).then((y) => {
      if (m) {
        URL.revokeObjectURL(y);
        return;
      }
      u = y, h(y);
    }).catch(() => {
      m || h(e);
    }), () => {
      m = !0, u && URL.revokeObjectURL(u);
    };
  }, [e, t]), !c || o ? /* @__PURE__ */ s(Ht, { children: i }) : /* @__PURE__ */ s("img", { src: c, alt: n, className: r, style: a, onError: () => l(!0) });
}
function Qd(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function Zd({
  contact: e,
  active: t,
  highlighted: n,
  onOpen: r,
  onContext: a,
  onLongPress: i
}) {
  var h, m;
  const o = ((m = (h = e.name) == null ? void 0 : h.slice(0, 1)) == null ? void 0 : m.toUpperCase()) || "?", l = G(null), c = () => {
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
        c(), l.current = setTimeout(i, 550);
      },
      onTouchEnd: c,
      onTouchMove: c,
      onTouchCancel: c,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__avatar", children: e.avatarUrl ? /* @__PURE__ */ s(Pt, { src: e.avatarUrl, alt: "", fallback: o }) : o }),
        /* @__PURE__ */ d("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: e.name }),
          /* @__PURE__ */ s("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: e.type })
        ] }),
        (e.unreadCount || 0) > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__badge", children: e.unreadCount }) : null
      ]
    }
  );
}
function eh({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: a,
  slots: i,
  onActionSheet: o
}) {
  const l = Xd(t, n), c = i == null ? void 0 : i.contactRow, h = async (m) => {
    await Wt(e, m.id, m);
  };
  return /* @__PURE__ */ s("div", { className: "nexus-chat__list", role: "list", children: l.map((m) => {
    const u = m.id === r;
    return c ? /* @__PURE__ */ s("div", { role: "listitem", children: /* @__PURE__ */ s(
      c,
      {
        contact: m,
        active: u,
        onOpen: () => void h(m)
      }
    ) }, m.id) : /* @__PURE__ */ s(
      Zd,
      {
        contact: m,
        active: u,
        highlighted: Na(
          {
            virtualEmployeeId: m.virtualEmployeeId,
            agentId: m.agentId,
            contactId: m.id,
            id: m.id
          },
          a
        ),
        onOpen: () => void h(m),
        onContext: (y) => {
          y.preventDefault(), o == null || o(m.id);
        },
        onLongPress: () => o == null ? void 0 : o(m.id)
      },
      m.id
    );
  }) });
}
Ta.setOptions({ gfm: !0, breaks: !0 });
const th = "nexus-chat-markdown";
function nh(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var a;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (a = n.parentNode) == null || a.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function rh(e) {
  const t = Ta.parse(String(e || ""), { async: !1 }), n = Mo.sanitize(t, { USE_PROFILES: { html: !0 } });
  return nh(n);
}
function ah(e) {
  return e === "error" || e === "reverted";
}
function sh(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function ih(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return Hc(t);
}
function oh(e) {
  const t = e.runs, n = t.filter((o) => ah(o.status)).length, r = sh(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: a, plain: i } = qc(t);
  if (!e.expanded) {
    const o = e.streaming, l = [...t].reverse().find((h) => h.status === "running") ?? t[t.length - 1], c = l && "tool" in l && l.tool || "a tool";
    return {
      mode: o ? "working" : "summary",
      items: a.map((h) => ({ run: h, fadeLevel: 0 })),
      hiddenCount: i.length,
      errorCount: n,
      summary: o ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: o ? null : ih(t)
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
function lh({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = Wc(e.result), [a, i] = I(Date.now()), [o, l] = I(!1), [c, h] = I(null), [m, u] = I(!1);
  if (z(() => {
    if (!r || r.wakeUp) return;
    const w = window.setInterval(() => i(Date.now()), 250);
    return () => window.clearInterval(w);
  }, [r]), z(() => {
    !r || r.wakeUp || m || !t || Js(r, a) && (u(!0), g());
  }, [r, a, t, m]), !No(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ s("span", { children: "Check-back complete" }) });
  const y = zc(r, a), x = Vc(r, a), b = Js(r, a);
  async function g() {
    if (!(!t || o)) {
      l(!0), h(null);
      try {
        await n.triggerCheckBack(t);
      } catch (w) {
        Kc(w) ? h(null) : h(w instanceof Error ? w.message : String(w));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ d("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ d("div", { children: [
      /* @__PURE__ */ s("strong", { children: "Check-back" }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ s("div", { children: y && !b ? Gc(x / 1e3) : b ? "Due now" : "—" })
    ] }),
    t ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn",
        disabled: o,
        onClick: () => void g(),
        children: o ? "Triggering…" : "Resume now"
      }
    ) : null,
    c ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: c }) : null
  ] });
}
function ch({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, i] = I(!1), o = t ?? a, l = Yc(r);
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
              const h = !o;
              n ? n(h) : i(h);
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
              /* @__PURE__ */ s("span", { style: { display: "block" }, children: l.why }),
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
function uh({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = Jc(e.result), [a, i] = I(""), [o, l] = I(!1), [c, h] = I(!1), [m, u] = I(!1), [y, x] = I(null);
  if (!r) return null;
  const b = async () => {
    if (!(c || m)) {
      h(!0), x(null);
      try {
        const g = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: a.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!g.ok) {
          x(g.message || "Could not mark as not applicable");
          return;
        }
        u(!0), l(!1);
      } catch (g) {
        x(g instanceof Error ? g.message : String(g));
      } finally {
        h(!1);
      }
    }
  };
  return /* @__PURE__ */ d("span", { className: "nexus-precedent-chip", style: { display: "inline-flex", flexDirection: "column", gap: 4 }, children: [
    /* @__PURE__ */ d("span", { className: "nexus-precedent-chip__row", style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
      /* @__PURE__ */ d("span", { className: "nexus-chat__chip nexus-precedent-chip__label", title: r.summary || void 0, children: [
        "Precedent used",
        r.summary ? `: ${r.summary}` : ""
      ] }),
      m ? /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: "Flagged as not applicable" }) : /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-precedent-chip__action",
          "aria-expanded": o,
          disabled: c,
          onClick: () => l((g) => !g),
          children: "Not applicable"
        }
      )
    ] }),
    o && !m ? /* @__PURE__ */ d("span", { style: { display: "inline-flex", gap: 4 }, children: [
      /* @__PURE__ */ s(
        "input",
        {
          className: "nexus-precedent-chip__reason",
          type: "text",
          placeholder: "Why did it not fit? (optional)",
          "aria-label": "Why the precedent did not apply",
          value: a,
          disabled: c,
          onChange: (g) => i(g.target.value),
          onKeyDown: (g) => {
            g.key === "Enter" && b();
          }
        }
      ),
      /* @__PURE__ */ s(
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
    y ? /* @__PURE__ */ s("span", { className: "nexus-chat__error", children: y }) : null
  ] });
}
function si(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function dh({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [i, o] = I(() => si(a));
  z(() => {
    si(a) && o(!0);
  }, [a]);
  const l = a === "error" || a === "mode_blocked" || a === "reverted" ? "nexus-chat__tool-row--error" : a === "needs_approval" ? "nexus-chat__tool-row--approval" : "";
  if (t && No(e.tool))
    return /* @__PURE__ */ d("div", { className: `nexus-chat__tool-row ${l}`.trim(), children: [
      /* @__PURE__ */ s("strong", { children: e.label || e.tool }),
      /* @__PURE__ */ d("span", { children: [
        " · ",
        a
      ] }),
      /* @__PURE__ */ s(lh, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = Xc(e.result), h = Qc(e), m = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
  return /* @__PURE__ */ d("div", { className: `nexus-chat__tool-row ${l}${i ? " nexus-chat__tool-row--open" : ""}`.trim(), children: [
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: "nexus-chat__tool-head",
        "aria-expanded": i,
        onClick: () => o((u) => !u),
        children: [
          /* @__PURE__ */ s("strong", { children: h.name }),
          h.server ? /* @__PURE__ */ s("span", { className: "nexus-chat__tool-server", children: h.server }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat__tool-status", children: h.status }),
          /* @__PURE__ */ s("span", { className: "nexus-chat__tool-chev", "aria-hidden": "true", children: i ? "▾" : "▸" })
        ]
      }
    ),
    Zc(e) ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(ch, { ...eu(e) }) }) : null,
    t ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(uh, { run: e, chat: t, conversationId: n }) }) : null,
    c.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__media-strip", role: "list", children: c.map((u) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__media-thumb",
        title: u.label,
        onClick: () => r == null ? void 0 : r({
          id: u.fileId || `img-${u.index}-${u.imageUrl}`,
          name: u.label || `Image ${u.index}`,
          mimeType: "image/*",
          url: u.imageUrl
        }),
        children: /* @__PURE__ */ s("img", { src: u.imageUrl, alt: u.label })
      },
      `${u.index}-${u.imageUrl}`
    )) }) : null,
    h.files.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: h.files.map((u, y) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => r == null ? void 0 : r({
          id: u.fileId || `file-${u.label}-${y}`,
          name: u.label,
          mimeType: u.mimeType,
          url: u.presignedUrl,
          downloadUrl: u.presignedUrl
        }),
        children: u.label
      },
      `${u.fileId || u.label}-${y}`
    )) }) : null,
    i ? /* @__PURE__ */ d("div", { className: "nexus-chat__tool-details", children: [
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null,
      h.resultText ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: h.resultText }) : null,
      m ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: m }) : null
    ] }) : null
  ] });
}
function hh({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: a
}) {
  const [i, o] = I(!1), l = oh({
    runs: e,
    streaming: !!t,
    expanded: i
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
              /* @__PURE__ */ s("span", { children: l.summary }),
              /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "▸" })
            ]
          }
        ) : null : /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__tool-expand",
            "aria-expanded": !0,
            onClick: () => o(!1),
            children: l.summary
          }
        ),
        l.items.map(({ run: c, fadeLevel: h }) => /* @__PURE__ */ s(
          "div",
          {
            className: `nexus-chat__tool-timeline-item${h === 1 ? " nexus-chat__tool-timeline-item--fade-1" : ""}${h === 2 ? " nexus-chat__tool-timeline-item--fade-2" : ""}`,
            children: /* @__PURE__ */ s(
              dh,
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
const fh = 80, mh = 48;
function gh(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function ph(e, t) {
  const n = gh(e), r = "mimeType" in e && e.mimeType || null;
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
function pr({
  turns: e,
  streaming: t,
  empty: n,
  chat: r,
  conversationId: a,
  onOpenFile: i,
  historyHasMore: o,
  historyLoadingMore: l,
  onLoadOlder: c,
  speakingTurnId: h,
  autoVoice: m,
  onCancelSpeak: u,
  onToggleAutoVoice: y,
  onOpenVoiceSettings: x,
  chunkHighlight: b = !0
}) {
  const g = G(null), w = Cr(a ?? null), p = G(!0), N = G(a ?? null), _ = G(null), v = G(!1);
  if (ko(() => {
    const A = g.current;
    if (!A) return;
    const F = N.current !== (a ?? null);
    N.current = a ?? null;
    const V = _.current;
    if (!F && V) {
      const U = A.scrollHeight - V.height;
      U > 0 && (A.scrollTop += U), _.current = null, p.current = !1;
      return;
    }
    (F || p.current) && (A.scrollTop = A.scrollHeight, p.current = !0);
  }, [e, t, a]), z(() => {
    l || (v.current = !1);
  }, [l]), z(() => {
    if (!g.current || !t || !p.current) return;
    let F = 0;
    const V = () => {
      g.current && p.current && (g.current.scrollTop = g.current.scrollHeight, F = requestAnimationFrame(V));
    };
    return F = requestAnimationFrame(V), () => cancelAnimationFrame(F);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const k = () => {
    if (!c || !o || l || v.current) return;
    const A = g.current;
    v.current = !0, _.current = A ? { count: e.length, height: A.scrollHeight } : null, c();
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ref: g,
      className: "nexus-chat__thread",
      role: "log",
      "aria-live": "polite",
      onScroll: () => {
        const A = g.current;
        A && (p.current = A.scrollHeight - A.scrollTop - A.clientHeight <= fh, A.scrollTop <= mh && k());
      },
      children: [
        l ? /* @__PURE__ */ s("div", { className: "nexus-chat__load-older", style: { textAlign: "center", fontSize: 11, color: "var(--nx-chat-muted)" }, children: "Loading older messages…" }) : o && c ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__load-older nexus-chat__chip nexus-chat__chip--clickable",
            onClick: k,
            children: "Load older messages"
          }
        ) : null,
        e.map((A) => {
          var R;
          const F = A.role === "user", V = !F && t && A === e[e.length - 1] && !((R = A.text) != null && R.trim()), U = tu(A), S = nu(A), L = A.id === h;
          return /* @__PURE__ */ d(
            "div",
            {
              "data-turn-id": A.id,
              className: `nexus-chat__turn nexus-chat__turn--${F ? "user" : "assistant"}${V ? " nexus-chat__turn--streaming" : ""}${U ? " nexus-chat__turn--voice" : ""}${S ? " nexus-chat__turn--chat-only" : ""}${L ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": U ? "voice" : S ? "chat_only" : void 0,
              style: L ? { position: "relative" } : void 0,
              children: [
                L ? /* @__PURE__ */ d("div", { className: "nexus-chat__speaking-controls", children: [
                  /* @__PURE__ */ s("button", { type: "button", onClick: u, title: "Stop speaking", "aria-label": "Stop speaking", children: "⏹" }),
                  /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      onClick: y,
                      title: m ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-label": m ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-pressed": m ? "true" : "false",
                      children: m ? "🔊" : "🔇"
                    }
                  ),
                  x ? /* @__PURE__ */ s("button", { type: "button", onClick: x, title: "Voice settings", "aria-label": "Voice settings", children: "⚙️" }) : null
                ] }) : null,
                A.senderName || U ? /* @__PURE__ */ d("div", { style: { fontSize: 11, color: "var(--nx-chat-muted)", marginBottom: 4 }, children: [
                  U ? /* @__PURE__ */ s("span", { title: "Spoken in a call", children: "🎙 " }) : null,
                  A.senderName
                ] }) : null,
                S ? /* @__PURE__ */ s(
                  "div",
                  {
                    className: "nexus-chat__posted-from-voice",
                    style: { fontSize: 10, fontStyle: "italic", color: "var(--nx-chat-muted)", marginBottom: 2 },
                    children: "posted from voice"
                  }
                ) : null,
                A.pending ? /* @__PURE__ */ s("div", { style: { fontSize: 11, fontStyle: "italic", color: "var(--nx-chat-muted)", marginTop: 2 }, children: "transcribing…" }) : null,
                A.compaction ? /* @__PURE__ */ d("div", { className: "nexus-chat__compaction", children: [
                  "Compacted",
                  A.compaction.beforeTokens != null || A.compaction.afterTokens != null ? ` · ${A.compaction.beforeTokens ?? "?"} → ${A.compaction.afterTokens ?? "?"} tok` : "",
                  A.compaction.summary ? ` — ${A.compaction.summary}` : ""
                ] }) : null,
                A.text ? /* @__PURE__ */ s(
                  "div",
                  {
                    className: th,
                    dangerouslySetInnerHTML: { __html: rh(A.text) }
                  }
                ) : null,
                (A.attachments || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: (A.attachments || []).map((D, $) => {
                  const M = ph(D, $);
                  return /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__chip nexus-chat__chip--clickable",
                      onClick: () => i == null ? void 0 : i(M),
                      children: M.name
                    },
                    `${A.id}-att-${$}`
                  );
                }) }) : null,
                (A.cards || []).map((D, $) => /* @__PURE__ */ d("article", { className: "nexus-chat__fallback-card", "data-nexus-card": D.kind || "card", children: [
                  D.title ? /* @__PURE__ */ s("strong", { children: D.title }) : null,
                  D.body ? /* @__PURE__ */ s("p", { children: D.body }) : null
                ] }, D.id || `${A.id}-card-${$}`)),
                /* @__PURE__ */ s(
                  hh,
                  {
                    runs: A.toolEvents || [],
                    streaming: !!(t && A === e[e.length - 1] && !F),
                    chat: r,
                    conversationId: a,
                    onOpenFile: i
                  }
                ),
                L && b && w.chunk ? /* @__PURE__ */ s("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
                  length: Math.max(w.chunk.total, w.chunk.index + 1)
                }).map((D, $) => /* @__PURE__ */ s(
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
function Bo(e, t) {
  const n = t.trim();
  return n ? e.trim() ? /\s$/.test(e) ? `${e}${n}` : `${e} ${n}` : n : e;
}
const Do = "anx.chat.dictation", Oo = "anx.chat.listCollapsed", yh = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function bh(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function jo(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function ii(e) {
  return e ? bh(e).some((r) => yh.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function vh(e) {
  const t = wa(e || []);
  return t.find((r) => jo(r).includes("whisper")) || t[0] || null;
}
function _h(e) {
  var o, l;
  const t = e.models || [], n = wa(t), r = ((o = e.prefs) == null ? void 0 : o.sttModelId) || "", a = n.find((c) => c.id === r || c.modelRef === r) || vh(n), i = ((l = e.prefs) == null ? void 0 : l.method) || "phone";
  if (i === "direct") {
    if (e.directSupported) return { method: "direct", sttModel: a, note: null };
    if (e.phoneAvailable)
      return {
        method: "phone",
        sttModel: a,
        note: "This model does not take audio. Using the phone microphone."
      };
  }
  if (i === "model")
    return a && Xs(a) ? { method: "model", sttModel: a, note: null } : {
      method: "phone",
      sttModel: null,
      note: e.phoneAvailable ? "No speech model is on this subscription. Using the phone microphone." : "No speech model is on this subscription."
    };
  if (e.preferWorkload && a && Xs(a))
    return { method: "model", sttModel: a, note: null };
  if (e.phoneAvailable) return { method: "phone", sttModel: a, note: null };
  if (a) {
    const c = jo(a).includes("whisper");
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
function oi(e) {
  try {
    const t = e.getItem(Oo);
    if (t === "1") return !0;
    if (t === "0") return !1;
  } catch {
  }
  return null;
}
function xh(e, t) {
  try {
    e.setItem(Oo, t ? "1" : "0");
  } catch {
  }
}
function Ih(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function Ch(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function li(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function kh(e) {
  try {
    const t = e.getItem(Do);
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
function Nh(e, t) {
  try {
    e.setItem(Do, JSON.stringify(t));
  } catch {
  }
}
function wh() {
  return !1;
}
const Fo = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function Sh(e, t) {
  return ("filename" in e && typeof e.filename == "string" ? e.filename.trim() : "") || `Attachment ${t + 1}`;
}
function ci(e, t) {
  var i;
  const n = t == null ? void 0 : t.trim();
  if (!n) return null;
  const r = e.find((o) => o.id === n);
  if (!r || r.type !== "agent" && r.type !== "asset_agent") return null;
  const a = (r.agentId || r.id).trim();
  return a ? { agentId: a, virtualEmployeeId: ((i = r.virtualEmployeeId) == null ? void 0 : i.trim()) || null } : null;
}
function Ah(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && Fo.has(n.status)))
      return n;
  }
  return null;
}
function Th(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function Mh(e, t) {
  var l, c, h, m, u, y, x;
  const n = Ah(e), r = !!(t != null && t.callSid && t.status && !Fo.has(t.status)), a = n == null ? void 0 : n.dialIn, i = ((l = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : l.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, o = ((h = a == null ? void 0 : a.accessCode) == null ? void 0 : h.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((m = n == null ? void 0 : n.toMasked) == null ? void 0 : m.trim()) || null,
    dialIn: i || o ? { phone: i, accessCode: o } : null,
    error: n ? ((u = n.errorMessage) == null ? void 0 : u.trim()) || ((y = t == null ? void 0 : t.errorMessage) == null ? void 0 : y.trim()) || null : ((x = t == null ? void 0 : t.errorMessage) == null ? void 0 : x.trim()) || Th(e)
  };
}
function kr() {
  return window;
}
function fa() {
  if (typeof window > "u") return !1;
  const e = kr();
  return !!(e.SpeechRecognition || e.webkitSpeechRecognition);
}
function qo() {
  var e;
  return typeof window > "u" ? !1 : typeof ((e = kr().ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
function Nr(e) {
  var n;
  const t = (n = kr().ReactNativeWebView) == null ? void 0 : n.postMessage;
  t && t(JSON.stringify(e));
}
function Ho(e) {
  if (typeof e == "string")
    try {
      const t = JSON.parse(e);
      return t && typeof t == "object" ? t : null;
    } catch {
      return null;
    }
  return e && typeof e == "object" ? e : null;
}
function Eh(e = 1500) {
  return fa() ? Promise.resolve(!0) : qo() ? new Promise((t) => {
    let n = !1;
    const r = (o) => {
      n || (n = !0, window.removeEventListener("message", a), clearTimeout(i), t(o));
    }, a = (o) => {
      const l = Ho(o.data);
      (l == null ? void 0 : l.type) === "speechAvailability" && r(l.available === !0);
    }, i = setTimeout(() => r(!1), e);
    window.addEventListener("message", a), Nr({ type: "speechProbe" });
  }) : Promise.resolve(!1);
}
function Rh(e) {
  const t = kr(), n = t.SpeechRecognition || t.webkitSpeechRecognition;
  if (!n) throw new Error("Speech recognition is not available on this device.");
  const r = new n();
  r.lang = e || "en-US", r.continuous = !0, r.interimResults = !0;
  let a = "", i = null;
  return r.onresult = (o) => {
    var h, m;
    const l = [], c = o.results;
    if (c) {
      for (let u = 0; u < c.length; u++) {
        const y = (m = (h = c[u]) == null ? void 0 : h[0]) == null ? void 0 : m.transcript;
        y && l.push(y);
      }
      l.length && (a = l.join(" ").trim());
    }
  }, r.onerror = (o) => {
    o != null && o.error && o.error !== "aborted" && (i = o.error), o != null && o.error && o.error !== "aborted" && o.error !== "no-speech" && console.warn("anx.chat.dictation web speech error", o.error);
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
    error: () => i
  };
}
function Ph(e) {
  return new Promise((t, n) => {
    let r = !1;
    const a = (l, c) => {
      r || (r = !0, window.removeEventListener("message", i), clearTimeout(o), l ? n(l) : t(c));
    }, i = (l) => {
      const c = Ho(l.data);
      if (!(!c || c.type !== "speechResult" || c.requestId !== e)) {
        if (typeof c.error == "string" && c.error) {
          a(new Error(c.error), "");
          return;
        }
        a(null, typeof c.text == "string" ? c.text : "");
      }
    }, o = setTimeout(() => a(new Error("Speech recognition timed out."), ""), 2e4);
    window.addEventListener("message", i), Nr({ type: "speechStart", requestId: e });
  });
}
function Lh(e) {
  Nr({ type: "speechStop", requestId: e });
}
function ui(e) {
  Nr({ type: "speechCancel", requestId: e });
}
function Uh() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function $h(e) {
  const t = e.now ?? (() => Date.now()), { recorder: n, releaseStream: r, mimeType: a } = e, i = [], o = t();
  let l = () => {
  }, c = () => {
  };
  const h = new Promise((b, g) => {
    l = b, c = g;
  });
  let m = !1, u = !1;
  const y = (b) => {
    m || (m = !0, r(), b ? c(b) : l(new Blob(i, { type: n.mimeType || a })));
  };
  n.ondataavailable = (b) => {
    b.data.size && i.push(b.data), e.onChunk && b.data.size && b.data.arrayBuffer().then((g) => {
      var w;
      return (w = e.onChunk) == null ? void 0 : w.call(e, g);
    }).catch(() => {
    });
  }, n.onerror = () => y(new Error("Recording failed.")), n.onstop = () => y();
  const x = () => {
    if (!(u || m))
      if (u = !0, n.state !== "inactive")
        try {
          n.stop();
        } catch {
          y();
        }
      else
        y();
  };
  return {
    stop: () => (x(), h),
    cancel: x,
    elapsedMs: () => Math.max(0, t() - o)
  };
}
async function Bh(e) {
  var i;
  if (typeof navigator > "u" || !((i = navigator.mediaDevices) != null && i.getUserMedia))
    throw new Rt("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new Rt("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (o) {
    throw new Rt(ru(o));
  }
  const n = Uh(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), a = $h({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((o) => o.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), a;
}
async function Dh(e, t) {
  const n = await new Promise((r, a) => {
    const i = new FileReader();
    i.onerror = () => a(i.error || new Error("Could not read the recording.")), i.onload = () => {
      const o = String(i.result || ""), l = o.indexOf(",");
      r(l >= 0 ? o.slice(l + 1) : o);
    }, i.readAsDataURL(e);
  });
  return {
    kind: "inline",
    mimeType: e.type || "audio/webm",
    dataBase64: n,
    byteLength: e.size,
    filename: t
  };
}
function ot(e, t) {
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
function Oh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ot(t, e), children: /* @__PURE__ */ s("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function Wo({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ot(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ s("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ s("path", { d: "M12 18v3.5" })
  ] });
}
function zo({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ot(t, e), children: /* @__PURE__ */ s("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function ma({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ot(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ s("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ s("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function Vo({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ot(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ s("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function di({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ot(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M12 20V4" }),
    /* @__PURE__ */ s("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function jh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ot(t, e), children: /* @__PURE__ */ s("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function Fh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ot(t, e), children: /* @__PURE__ */ s("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function qh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ot(t, e), children: /* @__PURE__ */ s("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function Hh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ot(t, e), children: /* @__PURE__ */ s("path", { d: "M12 5v14M5 12h14" }) });
}
function Wh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ot(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ s("path", { d: "m16 16 4 4" })
  ] });
}
function zh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ot(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function Vh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ d("svg", { ...ot(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "3", y: "4.5", width: "18", height: "4.5", rx: "1.2" }),
    /* @__PURE__ */ s("path", { d: "M5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18.5V9" }),
    /* @__PURE__ */ s("path", { d: "M10 13h4" })
  ] });
}
const hi = ["low", "high", "xhigh"];
function Ko(e) {
  if (!(e != null && e.length)) return [...hi];
  const t = hi.filter((n) => e.includes(n));
  return t.length ? [...t] : [...e];
}
function hr(e) {
  return e === "xhigh" ? "xHigh" : e === "none" ? "None" : e.charAt(0).toUpperCase() + e.slice(1);
}
function Go(e, t) {
  const n = Ko(t);
  return e && n.includes(e) ? e : n[n.length - 1];
}
function Kh(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function Gh(e) {
  return e !== "off";
}
function Yh(e) {
  return e === "clear_queue";
}
const Jr = {
  speaking: !1,
  text: null,
  turnId: null,
  agentId: null,
  audioUrl: null,
  chunk: null
};
function Jh(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function Xh(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let a = { ...Jr }, i = !1, o = !1;
  const l = (b) => b ?? "__default__", c = (b) => {
    const g = { ...a, ...b };
    g.speaking === a.speaking && g.text === a.text && g.turnId === a.turnId && g.agentId === a.agentId && g.audioUrl === a.audioUrl && Jh(g.chunk, a.chunk) || (a = g, r.forEach((w) => {
      try {
        w(a);
      } catch {
      }
    }));
  };
  function h(b) {
    const g = l(b);
    let w = t.get(g);
    return w || (w = e.createController(b), t.set(g, w)), w;
  }
  function m(b, g) {
    return b.chunk ? { ...b.chunk, status: g } : null;
  }
  async function u() {
    var b, g;
    if (!i) {
      i = !0;
      try {
        for (; n.length > 0 && !o; ) {
          const w = n.shift();
          c({
            speaking: !0,
            text: w.text,
            turnId: w.turnId,
            agentId: w.agentId,
            chunk: m(w, "playing")
          });
          try {
            const p = h(w.agentId);
            if (w.prepared && typeof p.playPrepared == "function") {
              const N = await w.prepared;
              N ? (c({ audioUrl: N.audioUrl }), await p.playPrepared(N.audioUrl)) : (await p.speak(w.text, { forceRecreate: !0 }), c({ audioUrl: ((b = p.getState) == null ? void 0 : b.call(p).audioUrl) ?? null }));
            } else
              await p.speak(w.text, { forceRecreate: !0 }), c({ audioUrl: ((g = p.getState) == null ? void 0 : g.call(p).audioUrl) ?? null });
          } catch (p) {
            console.warn("[chat] auto-speak chunk failed", p);
          }
          w.chunk && c({ chunk: m(w, "done") });
        }
      } finally {
        i = !1, n.length === 0 && c({ ...Jr });
      }
    }
  }
  const y = () => {
    for (const b of t.values())
      try {
        b.cancel();
      } catch {
      }
  }, x = () => {
    var b;
    for (const g of n)
      try {
        (b = g.prepareAbort) == null || b.abort();
      } catch {
      }
  };
  return {
    speak(b, g, w = null, p = null) {
      var A;
      const N = String(b || "").trim();
      if (!N) return;
      o = !1;
      const _ = l(g);
      if (!(!!w && n.some((F) => l(F.agentId) === _ && F.turnId === w))) {
        for (let F = n.length - 1; F >= 0; F -= 1)
          if (l(n[F].agentId) === _) {
            try {
              (A = n[F].prepareAbort) == null || A.abort();
            } catch {
            }
            n.splice(F, 1);
          }
      }
      const k = { text: N, agentId: g, turnId: w, chunk: p };
      if (e.parallel !== !1) {
        const F = h(g);
        if (typeof F.prepare == "function") {
          const V = typeof AbortController < "u" ? new AbortController() : void 0;
          k.prepareAbort = V, k.prepared = F.prepare(N, { signal: V == null ? void 0 : V.signal }).catch(() => null);
        }
      }
      n.push(k), u();
    },
    interrupt() {
      var g;
      const b = Kh(((g = e.getInterruptPolicy) == null ? void 0 : g.call(e)) ?? "skip_current");
      Gh(b) && (y(), Yh(b) && (x(), n.length = 0));
    },
    cancel() {
      o = !0, x(), n.length = 0, y(), c({ ...Jr });
    },
    reset() {
      this.cancel(), t.clear();
    },
    isBusy() {
      return i || n.length > 0;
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
const Yo = "anx-chat-auto-voice";
function ky(e = !1) {
  try {
    const t = localStorage.getItem(Yo);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function Ny(e) {
  try {
    localStorage.setItem(Yo, e ? "1" : "0");
  } catch {
  }
}
function Jo(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function Qh(e) {
  const t = e.trim();
  let n = 5381;
  for (let r = 0; r < t.length; r += 1)
    n = (n << 5) + n + t.charCodeAt(r) | 0;
  return `${t.length}:${n}`;
}
function Xo(e) {
  const {
    conversationId: t,
    agentId: n,
    createController: r,
    getInterruptPolicy: a,
    turns: i,
    streaming: o,
    autoVoice: l,
    enabled: c = !0,
    chunkingConfig: h = au,
    idleTimeoutMs: m = 15 * 60 * 1e3,
    store: u = Ct
  } = e, y = G(r);
  y.current = r;
  const x = G(a);
  x.current = a;
  const b = G(n);
  b.current = n;
  const g = G(t);
  g.current = t;
  const w = G(h);
  w.current = h;
  const p = G(null);
  p.current === null && (p.current = Xh({
    createController: (L) => y.current(L),
    getInterruptPolicy: () => {
      var L;
      return ((L = x.current) == null ? void 0 : L.call(x)) ?? "skip_current";
    },
    parallel: w.current.parallel
  }));
  const N = p.current, [_, v] = I(() => N.getState());
  z(() => N.subscribe((R) => {
    v(R);
    const D = g.current;
    D && (R.speaking && R.text ? u.speakingStart(D, R.turnId ?? "", R.text, {
      agentId: R.agentId,
      source: "auto",
      chunk: R.chunk,
      audioUrl: R.audioUrl
    }) : u.speakingEnd(D, { source: "auto" }), R.chunk && u.chunkProgress(D, R.chunk, R.audioUrl));
  }), [N, u]), z(() => t ? u.subscribe((R) => {
    if (R.conversationId === t) {
      if (R.type === "cancel-speech") {
        N.cancel();
        return;
      }
      R.type === "auto-voice-toggle" && !R.enabled && N.cancel();
    }
  }) : void 0, [t, N, u]), z(() => {
    l || N.cancel();
  }, [l, N]);
  const k = G(/* @__PURE__ */ new Map()), A = G(/* @__PURE__ */ new Map());
  z(() => {
    var ne;
    if (!l || !c) return;
    const L = i[i.length - 1];
    if (!L || L.role !== "assistant" || !((ne = L.text) != null && ne.trim())) return;
    const R = L.text.trim(), D = Jo(L), $ = g.current, M = Qh(R);
    if (!o && $ && u.isSpoken($, M)) return;
    const T = i.lastIndexOf(L), W = [...i.slice(0, T)].reverse().find((re) => re.role === "user");
    if ($ && W && !u.isLocalUserTurn($, su(W.text || ""))) {
      u.markSpoken($, M);
      return;
    }
    if ($ && u.isStandby(m)) {
      u.markSpoken($, M);
      return;
    }
    let q = k.current.get(D) ?? 0;
    const le = iu(R, w.current).length;
    let K = A.current.get(D) ?? 0;
    for (; ; ) {
      const re = ou(R, q, o, w.current);
      if (!re) break;
      q = re.to, k.current.set(D, q);
      const pe = K;
      if (K += 1, A.current.set(D, K), re.skip) {
        $ && u.chunkProgress($, {
          index: pe,
          total: le,
          from: re.from,
          to: re.to,
          status: "done"
        });
        continue;
      }
      N.speak(re.text, b.current, L.id ?? null, {
        index: pe,
        total: le,
        from: re.from,
        to: re.to
      });
    }
    !o && q >= R.length && $ && u.markSpoken($, M);
  }, [l, c, o, i, N, u, m]);
  const [F, V] = I(() => l && u.isStandby(m));
  z(() => {
    var M;
    const L = () => V(l && u.isStandby(m));
    L();
    const R = u.getLastLocalActivityAt();
    if (R == null) return;
    const D = Math.max(0, R + m - Date.now()), $ = setTimeout(L, D + 1e3);
    return (M = $.unref) == null || M.call($), () => clearTimeout($);
  }, [u, m, i, o, l]);
  const U = ie(() => {
    N.cancel();
  }, [N]), S = ie(() => {
    N.interrupt();
  }, [N]);
  return {
    queue: N,
    speaking: _.speaking,
    speakingText: _.text,
    speakingTurnId: _.turnId,
    cancel: U,
    interrupt: S,
    standby: F
  };
}
const Zh = "Hi, this is how I sound.";
function ir(e) {
  return e instanceof Error ? e.message : String(e ?? "");
}
function Qo({
  open: e,
  onClose: t,
  client: n,
  agentId: r,
  virtualAgentId: a = null,
  agentName: i = null,
  fallbackModelId: o = null,
  fallbackVoiceId: l = null,
  fallbackVoiceSampleRef: c = null,
  fallbackVoiceSampleTranscript: h = null,
  onChanged: m
}) {
  const [u, y] = I(null), [x, b] = I([]), [g, w] = I([]), [p, N] = I(!1), [_, v] = I(null), [k, A] = I(""), [F, V] = I(""), [U, S] = I(!1), [L, R] = I(!1), [D, $] = I(null), [M, T] = I(null), W = G(null), q = ie(() => {
    const X = W.current;
    if (X) {
      try {
        X.pause(), X.src = "";
      } catch {
      }
      W.current = null;
    }
  }, []);
  z(() => {
    if (!e) return;
    let X = !1;
    return N(!0), v(null), $(null), T(null), (async () => {
      try {
        const [ke, Ie] = await Promise.all([
          r ? lu(n, { agentId: r, virtualAgentId: a }).catch(() => null) : Promise.resolve(null),
          wo(n, "tts").catch(() => [])
        ]);
        if (X) return;
        y(ke), b(Ie), A((ke == null ? void 0 : ke.ttsModelId) ?? ""), V((ke == null ? void 0 : ke.ttsVoicePreset) ?? "");
      } catch (ke) {
        X || v(ir(ke) || "Could not load voice settings.");
      } finally {
        X || N(!1);
      }
    })(), () => {
      X = !0;
    };
  }, [e, n, r, a]), z(() => {
    if (!e) return;
    const X = k || (u == null ? void 0 : u.effectiveTtsModelId) || o || "";
    if (!n || !X) {
      w([]);
      return;
    }
    let ke = !1;
    return cu(n, { modelId: X }).then((Ie) => {
      ke || w(Ie.voices);
    }).catch(() => {
      ke || w([]);
    }), () => {
      ke = !0;
    };
  }, [e, n, k, u == null ? void 0 : u.effectiveTtsModelId, o]), z(() => q, [q, k]);
  const le = (u == null ? void 0 : u.canAdjust) !== !1 && !!r, K = !!(u != null && u.ttsModelId), ne = ge(
    () => {
      var X;
      return k || (u == null ? void 0 : u.effectiveTtsModelId) || o || ((X = x.find((ke) => ke.runnable !== !1)) == null ? void 0 : X.id) || "";
    },
    [k, u == null ? void 0 : u.effectiveTtsModelId, o, x]
  ), re = ge(
    () => F || (k ? "" : u == null ? void 0 : u.effectiveVoicePreset) || (k ? "" : l) || "",
    [F, k, u == null ? void 0 : u.effectiveVoicePreset, l]
  ), pe = ge(() => {
    const X = g.map((Ie) => ({ id: Ie.id, title: Ie.title || Ie.id })), ke = F.trim();
    return ke && !X.some((Ie) => Ie.id === ke) && X.unshift({ id: ke, title: `${ke} (custom)` }), X;
  }, [g, F]), ye = ie(async () => {
    if (!(!n || !r)) {
      S(!0), $(null), T(null);
      try {
        const X = k ? await uu(n, {
          agentId: r,
          ttsModelId: k,
          ttsVoicePreset: F.trim() || null,
          virtualAgentId: a
        }) : await Qs(n, { agentId: r, virtualAgentId: a });
        y(X), A((X == null ? void 0 : X.ttsModelId) ?? ""), V((X == null ? void 0 : X.ttsVoicePreset) ?? ""), T(k ? "Voice saved." : "Reset to the agent default."), m == null || m();
      } catch (X) {
        $(ir(X) || "Could not save voice settings.");
      } finally {
        S(!1);
      }
    }
  }, [n, r, a, k, F, m]), he = ie(async () => {
    if (!(!n || !r)) {
      S(!0), $(null), T(null);
      try {
        const X = await Qs(n, { agentId: r, virtualAgentId: a });
        y(X), A(""), V(""), T("Reset to the agent default."), m == null || m();
      } catch (X) {
        $(ir(X) || "Could not reset voice settings.");
      } finally {
        S(!1);
      }
    }
  }, [n, r, a, m]), oe = ie(async () => {
    if (!(!n || !ne)) {
      q(), R(!0), $(null), T(null);
      try {
        const X = await du(
          n,
          {
            model: ne,
            text: Zh,
            voice: re || void 0,
            voiceSampleRef: k ? void 0 : c ?? void 0,
            voiceSampleTranscript: k ? void 0 : h ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!X.ok) {
          $(X.errorMessage || "The voice test failed.");
          return;
        }
        W.current = await hu(X.audioUrl);
      } catch (X) {
        $(ir(X) || "The voice test failed.");
      } finally {
        R(!1);
      }
    }
  }, [
    n,
    ne,
    re,
    k,
    c,
    h,
    q
  ]);
  if (!e) return null;
  const tt = x.find((X) => X.id === ne) ?? null, nt = (tt == null ? void 0 : tt.displayName) || ne || "—";
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ d(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__context-panel nexus-chat__tts-dialog",
      role: "dialog",
      "aria-label": "Voice settings",
      onClick: (X) => X.stopPropagation(),
      children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ s("strong", { children: i ? `Voice · ${i}` : "Voice settings" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: t, "aria-label": "Close", children: "×" })
        ] }),
        p ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading voice settings…" }) : null,
        _ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: _ }) : null,
        p ? null : /* @__PURE__ */ d(Ht, { children: [
          /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: K ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
              nt,
              re ? ` · ${re}` : ""
            ] }),
            !K && (u != null && u.effectiveTtsModelId) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
            !(u != null && u.effectiveTtsModelId) && !o ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "No model pinned; the subscription's first TTS model is used." }) : null
          ] }),
          le ? /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Override for this agent" }),
            /* @__PURE__ */ d("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ s("span", { children: "Model" }),
              /* @__PURE__ */ d(
                "select",
                {
                  className: "nexus-chat__select",
                  value: k,
                  disabled: U || !n,
                  onChange: (X) => {
                    A(X.target.value), V("");
                  },
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Use agent default" }),
                    x.map((X) => /* @__PURE__ */ s("option", { value: X.id, children: X.displayName || X.id }, X.id))
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ d("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ s("span", { children: "Voice" }),
              /* @__PURE__ */ d(
                "select",
                {
                  className: "nexus-chat__select",
                  value: F,
                  disabled: U || !n || !ne,
                  onChange: (X) => V(X.target.value),
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Model default" }),
                    pe.map((X) => /* @__PURE__ */ s("option", { value: X.id, children: X.title }, X.id))
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ d("div", { className: "nexus-chat__tts-actions", children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn nexus-chat__btn--primary",
                  disabled: U || !n,
                  onClick: () => void ye(),
                  children: U ? "Saving…" : "Save"
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: U || !n || !K,
                  onClick: () => void he(),
                  children: "Reset"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ s("section", { className: "nexus-chat__context-section", children: /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "This is your agent's profile default. Change it in the agent profile." }) }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__tts-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: L || !n || !ne,
              onClick: () => void oe(),
              children: L ? "Testing…" : "Test voice"
            }
          ) }),
          D ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: D }) : null,
          M ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: M }) : null
        ] })
      ]
    }
  ) });
}
function fi(e) {
  return e instanceof Error ? e.message : e == null ? "" : String(e);
}
function mi({
  chat: e,
  contacts: t,
  conversationId: n,
  contactId: r,
  streaming: a,
  slots: i,
  sendQueue: o,
  threadKey: l,
  queueBannerText: c = "",
  queueCount: h = 0,
  bypassFallback: m = !1,
  onFlushQueue: u,
  onCancelQueue: y,
  onQueued: x,
  onNexusReply: b,
  onTransportFailure: g,
  modelOverride: w,
  reasoningEffort: p = null,
  reasoningLevels: N = null,
  onReasoningEffort: _,
  autoVoice: v = !1,
  onToggleAutoVoice: k,
  autoSpeak: A = !0,
  ttsEnabled: F = !0,
  idleTimeoutMs: V,
  speakFallback: U = null,
  chunkingConfig: S,
  voiceInterruptPolicy: L = "skip_current",
  textScaleDelta: R = 0,
  onTextScaleDelta: D,
  dictationEnabled: $ = !0,
  dictationMethod: M = "phone",
  sttModelId: T = null,
  sttLive: W = !1,
  grantMissing: q = !1,
  dictationNote: le = null,
  commandClient: K,
  onOpenFile: ne,
  callsEnabled: re = !0,
  onRegisterDraftSetter: pe
}) {
  var Gt, gt, Yt;
  const [ye, he] = I(""), [oe, tt] = I([]), [nt, X] = I(null), [ke, Ie] = I(null), [Ke, Xe] = I("idle"), Se = G(null), ft = G(null), Nt = G(null), wt = G({
    agentId: null,
    virtualEmployeeId: null
  }), St = G(L);
  St.current = L;
  const rt = G(null), Pe = G(null), Ae = G(null);
  z(() => {
    if (pe)
      return pe((P) => {
        he((Y) => Bo(Y, P));
      }), () => pe(null);
  }, [pe]), z(() => {
    const P = Nt.current;
    P && (P.style.height = "auto", P.style.height = `${Math.min(P.scrollHeight, 160)}px`);
  }, [ye]);
  const Vt = ge(() => {
    if (nt == null) return [];
    const P = nt.toLowerCase();
    return t.filter((Y) => Y.name.toLowerCase().includes(P)).slice(0, 8);
  }, [t, nt]), bt = (P) => {
    const Y = P.match(/@([^\s@[]*)$/);
    X(Y ? Y[1] : null);
  }, Le = ie(async (P = !1) => {
    var at;
    const Y = ye.trim();
    if (!Y && !oe.length) return;
    const fe = fu(Y).cleanText || Y, me = (Ze, dt, Ve) => {
      o.enqueue({
        threadKey: l,
        text: fe,
        attachmentRefs: oe,
        modelOverride: w || void 0,
        reasoningEffort: p,
        localTurnId: Ve,
        hold: Ze,
        ...dt ? { lastError: dt } : {}
      }) && (Ve && e.discardLocalUnsentTurns([Ve]), he(""), tt([]), x == null || x());
    };
    if (a && !P) {
      me("streaming");
      return;
    }
    let Te;
    try {
      v && ((at = rt.current) == null || at.interrupt()), Te = await e.sendMessage(fe, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: oe.length ? oe : void 0,
        ...w ? { modelOverride: w } : {},
        ...p ? { reasoningEffort: p } : {},
        ...m ? { bypassFallback: !0 } : {},
        ...v ? { voiceMode: !0 } : {},
        ...P ? { deliveryMode: "steer" } : {}
      });
    } catch (Ze) {
      Te = { ok: !1, code: "exception", message: Ze instanceof Error ? Ze.message : "Nexus could not be reached. Try again shortly." };
    }
    if (Te.ok) {
      he(""), tt([]), Te.transport !== "fallback" && (b == null || b());
      return;
    }
    if (!mu({ code: Te.code, message: Te.message })) return;
    const Fe = Te.localTurnId || gu(e.getState().turns);
    me("unreachable", Te.message, Fe), g == null || g();
  }, [
    m,
    e,
    r,
    n,
    w,
    b,
    x,
    g,
    oe,
    p,
    o,
    a,
    ye,
    l
  ]), Lt = async (P) => {
    if (!(P != null && P.length)) return;
    Ie(null);
    const Y = _u("conversation", {
      conversationId: n || void 0
    }), J = [];
    for (const fe of Array.from(P))
      try {
        const me = await e.uploadAttachment(fe, Y);
        me != null && me.descriptor && J.push(me.descriptor);
      } catch (me) {
        Ie(me instanceof Error ? me.message : String(me));
      }
    tt((fe) => [...fe, ...J]), Se.current && (Se.current.value = "");
  }, Ut = (P) => {
    const Y = `@[${P.name}](${P.id}) `;
    he((J) => J.replace(/@([^\s@[]*)$/, Y)), X(null);
  }, Ce = ie((P) => {
    const Y = P.trim();
    Y && he((J) => J ? `${J} ${Y}` : Y);
  }, []), ce = ie(async () => {
    if (!Pe.current) {
      if (q) {
        Ie("Sign in with Nexus to chat.");
        return;
      }
      Ae.current = null, Ie(null), Xe("recording");
      try {
        if (M === "phone" && (fa() || qo()))
          if (fa()) {
            const Y = Rh(typeof navigator < "u" ? navigator.language : "en-US");
            Pe.current = {
              cancel: () => Y.abort(),
              finish: async (J) => {
                if (!J) {
                  Y.abort();
                  return;
                }
                const fe = Y.stop();
                Ce(fe);
                const me = Kr({
                  liveText: fe,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: Y.error()
                });
                if (me.action === "fail") throw new Rt(me.code);
              }
            };
          } else {
            const Y = `stt_${Date.now()}`, J = Ph(Y);
            J.catch((fe) => {
              console.warn("anx.chat.dictation native speech ended", fe);
            }), Pe.current = {
              cancel: () => ui(Y),
              finish: async (fe) => {
                if (!fe) {
                  ui(Y);
                  return;
                }
                Lh(Y);
                const me = await J;
                Ce(me);
                const Te = Kr({
                  liveText: me,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1
                });
                if (Te.action === "fail") throw new Rt(Te.code);
              }
            };
          }
        else {
          if (M === "phone")
            throw new Rt("speech-unavailable", { message: le });
          {
            let Y = "", J = null;
            if (W && K && T && M !== "direct") {
              const me = await pu(K, { modelId: T }), Te = Array.isArray(me.endpoints) ? me.endpoints[0] : null;
              me.token && Te && (J = yu({
                wsUrl: Te,
                token: me.token,
                modelId: me.modelId || T,
                onPartial: (Fe) => {
                  Y = Fe;
                },
                onFinal: (Fe) => {
                  Y = `${Y} ${Fe}`.trim();
                }
              }));
            }
            const fe = await Bh({
              onChunk: J ? (me) => J == null ? void 0 : J.send(me) : void 0
            });
            Pe.current = {
              cancel: () => {
                fe.cancel(), J == null || J.close();
              },
              finish: async (me) => {
                var dt;
                if (!me) {
                  fe.cancel(), J == null || J.close();
                  return;
                }
                const Te = fe.elapsedMs(), Fe = await fe.stop();
                J == null || J.close();
                const at = Kr({
                  liveText: Y,
                  blobBytes: Fe.size,
                  captureMs: Te,
                  rail: M === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(K && T)
                });
                if (at.action === "fail")
                  throw new Rt(
                    at.code,
                    at.code === "no-speech-model" ? { message: le } : {}
                  );
                if (at.action === "insert") {
                  Ce(at.text);
                  return;
                }
                if (at.action === "send-audio") {
                  const Ve = await Dh(Fe, "voice-message.webm"), qe = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [Ve],
                    ...w ? { modelOverride: w } : {},
                    ...p ? { reasoningEffort: p } : {},
                    bypassFallback: !0
                  });
                  if (!qe.ok) throw new Error(qe.message || "Could not send the recording.");
                  return;
                }
                Xe("working");
                let Ze;
                try {
                  Ze = await bu(K, {
                    modelId: T,
                    audioBlob: Fe
                  });
                } catch (Ve) {
                  const qe = fi(Ve);
                  throw console.warn("anx.chat.dictation transcribe failed", qe), new Rt(vu(Ve));
                }
                if (!((dt = Ze.text) != null && dt.trim())) throw new Rt("no-transcript");
                Ce(Ze.text);
              }
            };
          }
        }
        const P = Ae.current;
        if (P && Pe.current) {
          const Y = Pe.current;
          Pe.current = null, await Y.finish(P === "commit"), Xe("idle");
        }
      } catch (P) {
        Pe.current = null, Xe("idle");
        const Y = fi(P) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", Y), Ie(Y);
      }
    }
  }, [
    Ce,
    e,
    K,
    r,
    n,
    M,
    le,
    q,
    w,
    p,
    W,
    T
  ]), be = ie(async (P) => {
    const Y = Pe.current;
    if (Pe.current = null, !Y) {
      Ae.current = P ? "commit" : "cancel", Xe("idle");
      return;
    }
    Xe(P ? "working" : "idle");
    try {
      await Y.finish(P);
    } catch (J) {
      const fe = J instanceof Error ? J.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", fe), Ie(fe);
    } finally {
      Xe("idle");
    }
  }, []), Kt = (P) => {
    if (P.button === 0) {
      P.preventDefault();
      try {
        P.currentTarget.setPointerCapture(P.pointerId);
      } catch {
      }
      ce();
    }
  }, H = (P) => {
    if (Ke !== "recording" && Ke !== "cancel") return;
    const Y = P.currentTarget.getBoundingClientRect(), J = li(Y, P.clientX, P.clientY);
    Xe(J ? "cancel" : "recording");
  }, ae = (P) => {
    const Y = P.currentTarget.getBoundingClientRect(), J = li(Y, P.clientX, P.clientY);
    be(Ch({ leftTarget: J }) === "commit");
  }, At = Lo(e), [$t, Ge] = I(!1), [ct, Tt] = I(!1), Q = Mh(At.calls, e.getVoiceSurface()), B = ci(t, r);
  wt.current = {
    agentId: (B == null ? void 0 : B.agentId) ?? r ?? null,
    virtualEmployeeId: (B == null ? void 0 : B.virtualEmployeeId) ?? null
  };
  const vt = G(U);
  vt.current = U;
  const Ee = Xo({
    conversationId: n ?? null,
    agentId: (B == null ? void 0 : B.agentId) ?? r ?? null,
    createController: (P) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const Y = wt.current, J = vt.current;
      return e.createSpeakTurn({
        agentId: P,
        virtualAgentId: (Y == null ? void 0 : Y.virtualEmployeeId) ?? null,
        fallbackModelId: (J == null ? void 0 : J.modelId) ?? null,
        fallbackVoiceId: (J == null ? void 0 : J.voiceId) ?? null,
        fallbackVoiceSampleRef: (J == null ? void 0 : J.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (J == null ? void 0 : J.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => St.current,
    turns: At.turns,
    streaming: !!a,
    autoVoice: v,
    enabled: A,
    idleTimeoutMs: V,
    chunkingConfig: S
  });
  rt.current = Ee;
  const Qe = ie(
    async (P) => {
      if (Ge(!1), !re) return;
      const Y = ci(t, r);
      if (!Y) {
        const J = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), Ie(J);
        return;
      }
      Ie(null);
      try {
        P === "browser" ? await e.startBrowserCall({
          agentId: Y.agentId,
          conversationId: n || void 0,
          virtualAgentId: Y.virtualEmployeeId
        }) : P === "phone" ? await e.createOutboundCall({
          agentId: Y.agentId,
          conversationId: n || void 0,
          virtualAgentId: Y.virtualEmployeeId
        }) : await e.prepareInboundCall(Y.agentId);
      } catch (J) {
        const fe = J instanceof Error ? J.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: P, message: fe }), Ie(fe);
      }
    },
    [re, e, r, t, n]
  ), _t = ie(async () => {
    Ge(!1);
    const P = Q.agentId, Y = Q.callSid;
    if (!(!P || !Y)) {
      Ie(null);
      try {
        await e.endCall({ agentId: P, callSid: Y });
      } catch (J) {
        const fe = J instanceof Error ? J.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: fe }), Ie(fe);
      }
    }
  }, [Q.agentId, Q.callSid, e]), xt = {
    attachments: {
      pending: oe.map((P, Y) => ({ name: Sh(P, Y) })),
      pick: () => {
        var P;
        return (P = Se.current) == null ? void 0 : P.click();
      },
      remove: (P) => tt((Y) => Y.filter((J, fe) => fe !== P))
    },
    dictation: {
      phase: Ke,
      note: le,
      onPointerDown: Kt,
      onPointerMove: H,
      onPointerUp: ae,
      onPointerCancel: () => void be(!1)
    },
    call: {
      supported: !!(re && B),
      active: Q.active,
      status: Q.status,
      toMasked: Q.toMasked,
      dialIn: Q.dialIn,
      start: Qe,
      end: _t
    },
    error: ke || Q.error
  }, mt = h > 0 ? /* @__PURE__ */ d("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ s("span", { children: c || `${h} queued message${h > 1 ? "s" : ""}` }),
    /* @__PURE__ */ d("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => u == null ? void 0 : u(), children: "Retry" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => y == null ? void 0 : y(), children: "Cancel" })
    ] })
  ] }) : null, ut = /* @__PURE__ */ s(
    "input",
    {
      ref: Se,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (P) => void Lt(P.target.files)
    }
  );
  if (i != null && i.composer) {
    const P = i.composer;
    return /* @__PURE__ */ d("div", { className: "nexus-chat__composer", children: [
      mt,
      /* @__PURE__ */ s(
        P,
        {
          chat: e,
          text: ye,
          setText: he,
          send: Le,
          streaming: a,
          controls: xt
        }
      ),
      ut
    ] });
  }
  return /* @__PURE__ */ d("div", { className: "nexus-chat__composer", children: [
    mt,
    oe.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: oe.map((P, Y) => {
      const J = P.filename || "attachment", fe = P.kind === "entity" ? P.previewUrl || P.url || P.downloadUrl || null : P.kind === "inline" ? `data:${P.mimeType};base64,${P.dataBase64}` : null;
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => ne == null ? void 0 : ne({
            id: P.kind === "entity" ? P.ref : `pending-${Y}`,
            name: J,
            mimeType: "mimeType" in P ? P.mimeType : null,
            url: fe
          }),
          children: J
        },
        Y
      );
    }) }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__composer-wrap", children: [
      Vt.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__mention-menu", role: "listbox", children: Vt.map((P) => /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          className: "nexus-chat__mention-item",
          onClick: () => Ut(P),
          children: [
            "@",
            P.name
          ]
        },
        P.id
      )) }) : null,
      Ke === "recording" || Ke === "cancel" ? /* @__PURE__ */ s("div", { className: "nexus-chat__record", role: "status", children: Ke === "cancel" ? "Release to cancel" : "Recording… release to insert, slide off to cancel" }) : null,
      /* @__PURE__ */ d("div", { className: "nexus-chat__composer-box", children: [
        /* @__PURE__ */ s(
          "textarea",
          {
            ref: Nt,
            className: "nexus-chat__input",
            value: ye,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (P) => {
              he(P.target.value), bt(P.target.value);
            },
            onKeyDown: (P) => {
              P.key === "Enter" && !P.shiftKey && (P.preventDefault(), Le(P.metaKey || P.ctrlKey));
            }
          }
        ),
        /* @__PURE__ */ d("div", { className: "nexus-chat__composer-bar", children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__composer-bar-left", children: [
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                onClick: () => {
                  var P;
                  return (P = Se.current) == null ? void 0 : P.click();
                },
                "aria-label": "Attach files",
                title: "Attach files",
                children: /* @__PURE__ */ s(Oh, {})
              }
            ),
            $ ? /* @__PURE__ */ s(
              "button",
              {
                ref: ft,
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__hold${Ke === "recording" ? " nexus-chat__hold--recording" : ""}${Ke === "cancel" ? " nexus-chat__hold--cancel" : ""}`,
                "aria-label": "Hold to talk",
                title: Ke === "recording" ? "Recording… release to insert" : "Hold to talk",
                disabled: Ke === "working",
                onPointerDown: Kt,
                onPointerMove: H,
                onPointerUp: ae,
                onPointerCancel: () => void be(!1),
                onContextMenu: (P) => P.preventDefault(),
                children: /* @__PURE__ */ s(Wo, {})
              }
            ) : null,
            re ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${Q.active ? " is-on" : ""}`,
                "aria-label": Q.active ? "End call" : "Call",
                title: Q.active ? "End call" : "Call",
                "aria-expanded": $t,
                disabled: !xt.call.supported && !Q.active,
                onClick: () => {
                  if (Q.active) {
                    _t();
                    return;
                  }
                  Ge((P) => !P);
                },
                children: /* @__PURE__ */ s(zo, {})
              }
            ) : null,
            F ? /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${v ? " is-on" : ""}${Ee.speaking ? " is-speaking" : ""}${v && Ee.standby ? " is-standby" : ""}`,
                "aria-pressed": v ? "true" : "false",
                "aria-label": `Auto voice: ${v ? "on" : "off"}`,
                title: v ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  v && Ee.cancel(), k == null || k();
                },
                children: [
                  /* @__PURE__ */ s(ma, {}),
                  /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
                ]
              }
            ) : null,
            F ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                "aria-label": "Voice settings",
                title: "Voice settings",
                onClick: () => Tt(!0),
                children: /* @__PURE__ */ s(Vo, {})
              }
            ) : null,
            D ? /* @__PURE__ */ d(Ht, { children: [
              /* @__PURE__ */ s(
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
              /* @__PURE__ */ s(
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
            N && N.length && _ ? /* @__PURE__ */ s(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: p ?? "",
                onChange: (P) => _(P.target.value),
                children: N.map((P) => /* @__PURE__ */ s("option", { value: P, children: hr(P) }, P))
              }
            ) : null,
            n && a ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                "aria-label": "Stop generating",
                title: "Stop generating",
                onClick: () => {
                  Ie(null), e.cancelConversation({ conversationId: n }).catch((P) => Ie(P instanceof Error ? P.message : String(P)));
                },
                children: /* @__PURE__ */ s(Fh, {})
              }
            ) : null,
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": a ? "Queue message" : "Send message",
                title: a ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !ye.trim() && !oe.length,
                onClick: () => void Le(),
                children: a ? /* @__PURE__ */ s(jh, {}) : /* @__PURE__ */ s(di, {})
              }
            ),
            a && (ye.trim() || oe.length) ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void Le(!0),
                children: /* @__PURE__ */ s(di, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (Gt = Q.dialIn) != null && Gt.phone || (gt = Q.dialIn) != null && gt.accessCode ? /* @__PURE__ */ d("div", { className: "nexus-chat__call-detail", role: "status", children: [
        Q.dialIn.phone ? `Dial ${Q.dialIn.phone}` : "Dial in",
        Q.dialIn.accessCode ? ` · code ${Q.dialIn.accessCode}` : ""
      ] }) : null,
      Q.active && Q.toMasked ? /* @__PURE__ */ s("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${Q.toMasked}` }) : null,
      $t && re ? /* @__PURE__ */ d("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void Qe("browser"), children: "Browser call" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void Qe("phone"), children: "Call my phone" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void Qe("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    ke || Q.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: ke || Q.error }) : null,
    /* @__PURE__ */ s(
      Qo,
      {
        open: ct,
        onClose: () => Tt(!1),
        client: K ?? null,
        agentId: (B == null ? void 0 : B.agentId) ?? r ?? null,
        virtualAgentId: (B == null ? void 0 : B.virtualEmployeeId) ?? null,
        agentName: ((Yt = t.find((P) => P.id === r)) == null ? void 0 : Yt.name) ?? null,
        fallbackModelId: (U == null ? void 0 : U.modelId) ?? null,
        fallbackVoiceId: (U == null ? void 0 : U.voiceId) ?? null,
        fallbackVoiceSampleRef: (U == null ? void 0 : U.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (U == null ? void 0 : U.voiceSampleTranscript) ?? null
      }
    ),
    ut
  ] });
}
var Pn = {}, ef = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, Zo = {}, lt = {};
let Pa;
const tf = [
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
lt.getSymbolSize = function(t) {
  if (!t) throw new Error('"version" cannot be null or undefined');
  if (t < 1 || t > 40) throw new Error('"version" should be in range from 1 to 40');
  return t * 4 + 17;
};
lt.getSymbolTotalCodewords = function(t) {
  return tf[t];
};
lt.getBCHDigit = function(e) {
  let t = 0;
  for (; e !== 0; )
    t++, e >>>= 1;
  return t;
};
lt.setToSJISFunction = function(t) {
  if (typeof t != "function")
    throw new Error('"toSJISFunc" is not a valid function.');
  Pa = t;
};
lt.isKanjiModeEnabled = function() {
  return typeof Pa < "u";
};
lt.toSJIS = function(t) {
  return Pa(t);
};
var wr = {};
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
})(wr);
function el() {
  this.buffer = [], this.length = 0;
}
el.prototype = {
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
var nf = el;
function Ln(e) {
  if (!e || e < 1)
    throw new Error("BitMatrix size must be defined and greater than 0");
  this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e);
}
Ln.prototype.set = function(e, t, n, r) {
  const a = e * this.size + t;
  this.data[a] = n, r && (this.reservedBit[a] = !0);
};
Ln.prototype.get = function(e, t) {
  return this.data[e * this.size + t];
};
Ln.prototype.xor = function(e, t, n) {
  this.data[e * this.size + t] ^= n;
};
Ln.prototype.isReserved = function(e, t) {
  return this.reservedBit[e * this.size + t];
};
var rf = Ln, tl = {};
(function(e) {
  const t = lt.getSymbolSize;
  e.getRowColCoords = function(r) {
    if (r === 1) return [];
    const a = Math.floor(r / 7) + 2, i = t(r), o = i === 145 ? 26 : Math.ceil((i - 13) / (2 * a - 2)) * 2, l = [i - 7];
    for (let c = 1; c < a - 1; c++)
      l[c] = l[c - 1] - o;
    return l.push(6), l.reverse();
  }, e.getPositions = function(r) {
    const a = [], i = e.getRowColCoords(r), o = i.length;
    for (let l = 0; l < o; l++)
      for (let c = 0; c < o; c++)
        l === 0 && c === 0 || // top-left
        l === 0 && c === o - 1 || // bottom-left
        l === o - 1 && c === 0 || a.push([i[l], i[c]]);
    return a;
  };
})(tl);
var nl = {};
const af = lt.getSymbolSize, gi = 7;
nl.getPositions = function(t) {
  const n = af(t);
  return [
    // top-left
    [0, 0],
    // top-right
    [n - gi, 0],
    // bottom-left
    [0, n - gi]
  ];
};
var rl = {};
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
    const i = a.size;
    let o = 0, l = 0, c = 0, h = null, m = null;
    for (let u = 0; u < i; u++) {
      l = c = 0, h = m = null;
      for (let y = 0; y < i; y++) {
        let x = a.get(u, y);
        x === h ? l++ : (l >= 5 && (o += t.N1 + (l - 5)), h = x, l = 1), x = a.get(y, u), x === m ? c++ : (c >= 5 && (o += t.N1 + (c - 5)), m = x, c = 1);
      }
      l >= 5 && (o += t.N1 + (l - 5)), c >= 5 && (o += t.N1 + (c - 5));
    }
    return o;
  }, e.getPenaltyN2 = function(a) {
    const i = a.size;
    let o = 0;
    for (let l = 0; l < i - 1; l++)
      for (let c = 0; c < i - 1; c++) {
        const h = a.get(l, c) + a.get(l, c + 1) + a.get(l + 1, c) + a.get(l + 1, c + 1);
        (h === 4 || h === 0) && o++;
      }
    return o * t.N2;
  }, e.getPenaltyN3 = function(a) {
    const i = a.size;
    let o = 0, l = 0, c = 0;
    for (let h = 0; h < i; h++) {
      l = c = 0;
      for (let m = 0; m < i; m++)
        l = l << 1 & 2047 | a.get(h, m), m >= 10 && (l === 1488 || l === 93) && o++, c = c << 1 & 2047 | a.get(m, h), m >= 10 && (c === 1488 || c === 93) && o++;
    }
    return o * t.N3;
  }, e.getPenaltyN4 = function(a) {
    let i = 0;
    const o = a.data.length;
    for (let c = 0; c < o; c++) i += a.data[c];
    return Math.abs(Math.ceil(i * 100 / o / 5) - 10) * t.N4;
  };
  function n(r, a, i) {
    switch (r) {
      case e.Patterns.PATTERN000:
        return (a + i) % 2 === 0;
      case e.Patterns.PATTERN001:
        return a % 2 === 0;
      case e.Patterns.PATTERN010:
        return i % 3 === 0;
      case e.Patterns.PATTERN011:
        return (a + i) % 3 === 0;
      case e.Patterns.PATTERN100:
        return (Math.floor(a / 2) + Math.floor(i / 3)) % 2 === 0;
      case e.Patterns.PATTERN101:
        return a * i % 2 + a * i % 3 === 0;
      case e.Patterns.PATTERN110:
        return (a * i % 2 + a * i % 3) % 2 === 0;
      case e.Patterns.PATTERN111:
        return (a * i % 3 + (a + i) % 2) % 2 === 0;
      default:
        throw new Error("bad maskPattern:" + r);
    }
  }
  e.applyMask = function(a, i) {
    const o = i.size;
    for (let l = 0; l < o; l++)
      for (let c = 0; c < o; c++)
        i.isReserved(c, l) || i.xor(c, l, n(a, c, l));
  }, e.getBestMask = function(a, i) {
    const o = Object.keys(e.Patterns).length;
    let l = 0, c = 1 / 0;
    for (let h = 0; h < o; h++) {
      i(h), e.applyMask(h, a);
      const m = e.getPenaltyN1(a) + e.getPenaltyN2(a) + e.getPenaltyN3(a) + e.getPenaltyN4(a);
      e.applyMask(h, a), m < c && (c = m, l = h);
    }
    return l;
  };
})(rl);
var Sr = {};
const qt = wr, or = [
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
], lr = [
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
Sr.getBlocksCount = function(t, n) {
  switch (n) {
    case qt.L:
      return or[(t - 1) * 4 + 0];
    case qt.M:
      return or[(t - 1) * 4 + 1];
    case qt.Q:
      return or[(t - 1) * 4 + 2];
    case qt.H:
      return or[(t - 1) * 4 + 3];
    default:
      return;
  }
};
Sr.getTotalCodewordsCount = function(t, n) {
  switch (n) {
    case qt.L:
      return lr[(t - 1) * 4 + 0];
    case qt.M:
      return lr[(t - 1) * 4 + 1];
    case qt.Q:
      return lr[(t - 1) * 4 + 2];
    case qt.H:
      return lr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
var al = {}, Ar = {};
const En = new Uint8Array(512), yr = new Uint8Array(256);
(function() {
  let t = 1;
  for (let n = 0; n < 255; n++)
    En[n] = t, yr[t] = n, t <<= 1, t & 256 && (t ^= 285);
  for (let n = 255; n < 512; n++)
    En[n] = En[n - 255];
})();
Ar.log = function(t) {
  if (t < 1) throw new Error("log(" + t + ")");
  return yr[t];
};
Ar.exp = function(t) {
  return En[t];
};
Ar.mul = function(t, n) {
  return t === 0 || n === 0 ? 0 : En[yr[t] + yr[n]];
};
(function(e) {
  const t = Ar;
  e.mul = function(r, a) {
    const i = new Uint8Array(r.length + a.length - 1);
    for (let o = 0; o < r.length; o++)
      for (let l = 0; l < a.length; l++)
        i[o + l] ^= t.mul(r[o], a[l]);
    return i;
  }, e.mod = function(r, a) {
    let i = new Uint8Array(r);
    for (; i.length - a.length >= 0; ) {
      const o = i[0];
      for (let c = 0; c < a.length; c++)
        i[c] ^= t.mul(a[c], o);
      let l = 0;
      for (; l < i.length && i[l] === 0; ) l++;
      i = i.slice(l);
    }
    return i;
  }, e.generateECPolynomial = function(r) {
    let a = new Uint8Array([1]);
    for (let i = 0; i < r; i++)
      a = e.mul(a, new Uint8Array([1, t.exp(i)]));
    return a;
  };
})(al);
const sl = al;
function La(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
La.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = sl.generateECPolynomial(this.degree);
};
La.prototype.encode = function(t) {
  if (!this.genPoly)
    throw new Error("Encoder not initialized");
  const n = new Uint8Array(t.length + this.degree);
  n.set(t);
  const r = sl.mod(n, this.genPoly), a = this.degree - r.length;
  if (a > 0) {
    const i = new Uint8Array(this.degree);
    return i.set(r, a), i;
  }
  return r;
};
var sf = La, il = {}, zt = {}, Ua = {};
Ua.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var kt = {};
const ol = "[0-9]+", of = "[A-Z $%*+\\-./:]+";
let Rn = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
Rn = Rn.replace(/u/g, "\\u");
const lf = "(?:(?![A-Z0-9 $%*+\\-./:]|" + Rn + `)(?:.|[\r
]))+`;
kt.KANJI = new RegExp(Rn, "g");
kt.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
kt.BYTE = new RegExp(lf, "g");
kt.NUMERIC = new RegExp(ol, "g");
kt.ALPHANUMERIC = new RegExp(of, "g");
const cf = new RegExp("^" + Rn + "$"), uf = new RegExp("^" + ol + "$"), df = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
kt.testKanji = function(t) {
  return cf.test(t);
};
kt.testNumeric = function(t) {
  return uf.test(t);
};
kt.testAlphanumeric = function(t) {
  return df.test(t);
};
(function(e) {
  const t = Ua, n = kt;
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
  }, e.getCharCountIndicator = function(i, o) {
    if (!i.ccBits) throw new Error("Invalid mode: " + i);
    if (!t.isValid(o))
      throw new Error("Invalid version: " + o);
    return o >= 1 && o < 10 ? i.ccBits[0] : o < 27 ? i.ccBits[1] : i.ccBits[2];
  }, e.getBestModeForData = function(i) {
    return n.testNumeric(i) ? e.NUMERIC : n.testAlphanumeric(i) ? e.ALPHANUMERIC : n.testKanji(i) ? e.KANJI : e.BYTE;
  }, e.toString = function(i) {
    if (i && i.id) return i.id;
    throw new Error("Invalid mode");
  }, e.isValid = function(i) {
    return i && i.bit && i.ccBits;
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
  e.from = function(i, o) {
    if (e.isValid(i))
      return i;
    try {
      return r(i);
    } catch {
      return o;
    }
  };
})(zt);
(function(e) {
  const t = lt, n = Sr, r = wr, a = zt, i = Ua, o = 7973, l = t.getBCHDigit(o);
  function c(y, x, b) {
    for (let g = 1; g <= 40; g++)
      if (x <= e.getCapacity(g, b, y))
        return g;
  }
  function h(y, x) {
    return a.getCharCountIndicator(y, x) + 4;
  }
  function m(y, x) {
    let b = 0;
    return y.forEach(function(g) {
      const w = h(g.mode, x);
      b += w + g.getBitsLength();
    }), b;
  }
  function u(y, x) {
    for (let b = 1; b <= 40; b++)
      if (m(y, b) <= e.getCapacity(b, x, a.MIXED))
        return b;
  }
  e.from = function(x, b) {
    return i.isValid(x) ? parseInt(x, 10) : b;
  }, e.getCapacity = function(x, b, g) {
    if (!i.isValid(x))
      throw new Error("Invalid QR Code version");
    typeof g > "u" && (g = a.BYTE);
    const w = t.getSymbolTotalCodewords(x), p = n.getTotalCodewordsCount(x, b), N = (w - p) * 8;
    if (g === a.MIXED) return N;
    const _ = N - h(g, x);
    switch (g) {
      case a.NUMERIC:
        return Math.floor(_ / 10 * 3);
      case a.ALPHANUMERIC:
        return Math.floor(_ / 11 * 2);
      case a.KANJI:
        return Math.floor(_ / 13);
      case a.BYTE:
      default:
        return Math.floor(_ / 8);
    }
  }, e.getBestVersionForData = function(x, b) {
    let g;
    const w = r.from(b, r.M);
    if (Array.isArray(x)) {
      if (x.length > 1)
        return u(x, w);
      if (x.length === 0)
        return 1;
      g = x[0];
    } else
      g = x;
    return c(g.mode, g.getLength(), w);
  }, e.getEncodedBits = function(x) {
    if (!i.isValid(x) || x < 7)
      throw new Error("Invalid QR Code version");
    let b = x << 12;
    for (; t.getBCHDigit(b) - l >= 0; )
      b ^= o << t.getBCHDigit(b) - l;
    return x << 12 | b;
  };
})(il);
var ll = {};
const ga = lt, cl = 1335, hf = 21522, pi = ga.getBCHDigit(cl);
ll.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; ga.getBCHDigit(a) - pi >= 0; )
    a ^= cl << ga.getBCHDigit(a) - pi;
  return (r << 10 | a) ^ hf;
};
var ul = {};
const ff = zt;
function fn(e) {
  this.mode = ff.NUMERIC, this.data = e.toString();
}
fn.getBitsLength = function(t) {
  return 10 * Math.floor(t / 3) + (t % 3 ? t % 3 * 3 + 1 : 0);
};
fn.prototype.getLength = function() {
  return this.data.length;
};
fn.prototype.getBitsLength = function() {
  return fn.getBitsLength(this.data.length);
};
fn.prototype.write = function(t) {
  let n, r, a;
  for (n = 0; n + 3 <= this.data.length; n += 3)
    r = this.data.substr(n, 3), a = parseInt(r, 10), t.put(a, 10);
  const i = this.data.length - n;
  i > 0 && (r = this.data.substr(n), a = parseInt(r, 10), t.put(a, i * 3 + 1));
};
var mf = fn;
const gf = zt, Xr = [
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
function mn(e) {
  this.mode = gf.ALPHANUMERIC, this.data = e;
}
mn.getBitsLength = function(t) {
  return 11 * Math.floor(t / 2) + 6 * (t % 2);
};
mn.prototype.getLength = function() {
  return this.data.length;
};
mn.prototype.getBitsLength = function() {
  return mn.getBitsLength(this.data.length);
};
mn.prototype.write = function(t) {
  let n;
  for (n = 0; n + 2 <= this.data.length; n += 2) {
    let r = Xr.indexOf(this.data[n]) * 45;
    r += Xr.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(Xr.indexOf(this.data[n]), 6);
};
var pf = mn;
const yf = zt;
function gn(e) {
  this.mode = yf.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
}
gn.getBitsLength = function(t) {
  return t * 8;
};
gn.prototype.getLength = function() {
  return this.data.length;
};
gn.prototype.getBitsLength = function() {
  return gn.getBitsLength(this.data.length);
};
gn.prototype.write = function(e) {
  for (let t = 0, n = this.data.length; t < n; t++)
    e.put(this.data[t], 8);
};
var bf = gn;
const vf = zt, _f = lt;
function pn(e) {
  this.mode = vf.KANJI, this.data = e;
}
pn.getBitsLength = function(t) {
  return t * 13;
};
pn.prototype.getLength = function() {
  return this.data.length;
};
pn.prototype.getBitsLength = function() {
  return pn.getBitsLength(this.data.length);
};
pn.prototype.write = function(e) {
  let t;
  for (t = 0; t < this.data.length; t++) {
    let n = _f.toSJIS(this.data[t]);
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
var xf = pn, dl = { exports: {} };
(function(e) {
  var t = {
    single_source_shortest_paths: function(n, r, a) {
      var i = {}, o = {};
      o[r] = 0;
      var l = t.PriorityQueue.make();
      l.push(r, 0);
      for (var c, h, m, u, y, x, b, g, w; !l.empty(); ) {
        c = l.pop(), h = c.value, u = c.cost, y = n[h] || {};
        for (m in y)
          y.hasOwnProperty(m) && (x = y[m], b = u + x, g = o[m], w = typeof o[m] > "u", (w || g > b) && (o[m] = b, l.push(m, b), i[m] = h));
      }
      if (typeof a < "u" && typeof o[a] > "u") {
        var p = ["Could not find a path from ", r, " to ", a, "."].join("");
        throw new Error(p);
      }
      return i;
    },
    extract_shortest_path_from_predecessor_list: function(n, r) {
      for (var a = [], i = r; i; )
        a.push(i), n[i], i = n[i];
      return a.reverse(), a;
    },
    find_path: function(n, r, a) {
      var i = t.single_source_shortest_paths(n, r, a);
      return t.extract_shortest_path_from_predecessor_list(
        i,
        a
      );
    },
    /**
     * A very naive priority queue implementation.
     */
    PriorityQueue: {
      make: function(n) {
        var r = t.PriorityQueue, a = {}, i;
        n = n || {};
        for (i in r)
          r.hasOwnProperty(i) && (a[i] = r[i]);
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
})(dl);
var If = dl.exports;
(function(e) {
  const t = zt, n = mf, r = pf, a = bf, i = xf, o = kt, l = lt, c = If;
  function h(p) {
    return unescape(encodeURIComponent(p)).length;
  }
  function m(p, N, _) {
    const v = [];
    let k;
    for (; (k = p.exec(_)) !== null; )
      v.push({
        data: k[0],
        index: k.index,
        mode: N,
        length: k[0].length
      });
    return v;
  }
  function u(p) {
    const N = m(o.NUMERIC, t.NUMERIC, p), _ = m(o.ALPHANUMERIC, t.ALPHANUMERIC, p);
    let v, k;
    return l.isKanjiModeEnabled() ? (v = m(o.BYTE, t.BYTE, p), k = m(o.KANJI, t.KANJI, p)) : (v = m(o.BYTE_KANJI, t.BYTE, p), k = []), N.concat(_, v, k).sort(function(F, V) {
      return F.index - V.index;
    }).map(function(F) {
      return {
        data: F.data,
        mode: F.mode,
        length: F.length
      };
    });
  }
  function y(p, N) {
    switch (N) {
      case t.NUMERIC:
        return n.getBitsLength(p);
      case t.ALPHANUMERIC:
        return r.getBitsLength(p);
      case t.KANJI:
        return i.getBitsLength(p);
      case t.BYTE:
        return a.getBitsLength(p);
    }
  }
  function x(p) {
    return p.reduce(function(N, _) {
      const v = N.length - 1 >= 0 ? N[N.length - 1] : null;
      return v && v.mode === _.mode ? (N[N.length - 1].data += _.data, N) : (N.push(_), N);
    }, []);
  }
  function b(p) {
    const N = [];
    for (let _ = 0; _ < p.length; _++) {
      const v = p[_];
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
            { data: v.data, mode: t.BYTE, length: h(v.data) }
          ]);
          break;
        case t.BYTE:
          N.push([
            { data: v.data, mode: t.BYTE, length: h(v.data) }
          ]);
      }
    }
    return N;
  }
  function g(p, N) {
    const _ = {}, v = { start: {} };
    let k = ["start"];
    for (let A = 0; A < p.length; A++) {
      const F = p[A], V = [];
      for (let U = 0; U < F.length; U++) {
        const S = F[U], L = "" + A + U;
        V.push(L), _[L] = { node: S, lastCount: 0 }, v[L] = {};
        for (let R = 0; R < k.length; R++) {
          const D = k[R];
          _[D] && _[D].node.mode === S.mode ? (v[D][L] = y(_[D].lastCount + S.length, S.mode) - y(_[D].lastCount, S.mode), _[D].lastCount += S.length) : (_[D] && (_[D].lastCount = S.length), v[D][L] = y(S.length, S.mode) + 4 + t.getCharCountIndicator(S.mode, N));
        }
      }
      k = V;
    }
    for (let A = 0; A < k.length; A++)
      v[k[A]].end = 0;
    return { map: v, table: _ };
  }
  function w(p, N) {
    let _;
    const v = t.getBestModeForData(p);
    if (_ = t.from(N, v), _ !== t.BYTE && _.bit < v.bit)
      throw new Error('"' + p + '" cannot be encoded with mode ' + t.toString(_) + `.
 Suggested mode is: ` + t.toString(v));
    switch (_ === t.KANJI && !l.isKanjiModeEnabled() && (_ = t.BYTE), _) {
      case t.NUMERIC:
        return new n(p);
      case t.ALPHANUMERIC:
        return new r(p);
      case t.KANJI:
        return new i(p);
      case t.BYTE:
        return new a(p);
    }
  }
  e.fromArray = function(N) {
    return N.reduce(function(_, v) {
      return typeof v == "string" ? _.push(w(v, null)) : v.data && _.push(w(v.data, v.mode)), _;
    }, []);
  }, e.fromString = function(N, _) {
    const v = u(N, l.isKanjiModeEnabled()), k = b(v), A = g(k, _), F = c.find_path(A.map, "start", "end"), V = [];
    for (let U = 1; U < F.length - 1; U++)
      V.push(A.table[F[U]].node);
    return e.fromArray(x(V));
  }, e.rawSplit = function(N) {
    return e.fromArray(
      u(N, l.isKanjiModeEnabled())
    );
  };
})(ul);
const Tr = lt, Qr = wr, Cf = nf, kf = rf, Nf = tl, wf = nl, pa = rl, ya = Sr, Sf = sf, br = il, Af = ll, Tf = zt, Zr = ul;
function Mf(e, t) {
  const n = e.size, r = wf.getPositions(t);
  for (let a = 0; a < r.length; a++) {
    const i = r[a][0], o = r[a][1];
    for (let l = -1; l <= 7; l++)
      if (!(i + l <= -1 || n <= i + l))
        for (let c = -1; c <= 7; c++)
          o + c <= -1 || n <= o + c || (l >= 0 && l <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && c >= 2 && c <= 4 ? e.set(i + l, o + c, !0, !0) : e.set(i + l, o + c, !1, !0));
  }
}
function Ef(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function Rf(e, t) {
  const n = Nf.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const a = n[r][0], i = n[r][1];
    for (let o = -2; o <= 2; o++)
      for (let l = -2; l <= 2; l++)
        o === -2 || o === 2 || l === -2 || l === 2 || o === 0 && l === 0 ? e.set(a + o, i + l, !0, !0) : e.set(a + o, i + l, !1, !0);
  }
}
function Pf(e, t) {
  const n = e.size, r = br.getEncodedBits(t);
  let a, i, o;
  for (let l = 0; l < 18; l++)
    a = Math.floor(l / 3), i = l % 3 + n - 8 - 3, o = (r >> l & 1) === 1, e.set(a, i, o, !0), e.set(i, a, o, !0);
}
function ea(e, t, n) {
  const r = e.size, a = Af.getEncodedBits(t, n);
  let i, o;
  for (i = 0; i < 15; i++)
    o = (a >> i & 1) === 1, i < 6 ? e.set(i, 8, o, !0) : i < 8 ? e.set(i + 1, 8, o, !0) : e.set(r - 15 + i, 8, o, !0), i < 8 ? e.set(8, r - i - 1, o, !0) : i < 9 ? e.set(8, 15 - i - 1 + 1, o, !0) : e.set(8, 15 - i - 1, o, !0);
  e.set(r - 8, 8, 1, !0);
}
function Lf(e, t) {
  const n = e.size;
  let r = -1, a = n - 1, i = 7, o = 0;
  for (let l = n - 1; l > 0; l -= 2)
    for (l === 6 && l--; ; ) {
      for (let c = 0; c < 2; c++)
        if (!e.isReserved(a, l - c)) {
          let h = !1;
          o < t.length && (h = (t[o] >>> i & 1) === 1), e.set(a, l - c, h), i--, i === -1 && (o++, i = 7);
        }
      if (a += r, a < 0 || n <= a) {
        a -= r, r = -r;
        break;
      }
    }
}
function Uf(e, t, n) {
  const r = new Cf();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), Tf.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const a = Tr.getSymbolTotalCodewords(e), i = ya.getTotalCodewordsCount(e, t), o = (a - i) * 8;
  for (r.getLengthInBits() + 4 <= o && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const l = (o - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return $f(r, e, t);
}
function $f(e, t, n) {
  const r = Tr.getSymbolTotalCodewords(t), a = ya.getTotalCodewordsCount(t, n), i = r - a, o = ya.getBlocksCount(t, n), l = r % o, c = o - l, h = Math.floor(r / o), m = Math.floor(i / o), u = m + 1, y = h - m, x = new Sf(y);
  let b = 0;
  const g = new Array(o), w = new Array(o);
  let p = 0;
  const N = new Uint8Array(e.buffer);
  for (let F = 0; F < o; F++) {
    const V = F < c ? m : u;
    g[F] = N.slice(b, b + V), w[F] = x.encode(g[F]), b += V, p = Math.max(p, V);
  }
  const _ = new Uint8Array(r);
  let v = 0, k, A;
  for (k = 0; k < p; k++)
    for (A = 0; A < o; A++)
      k < g[A].length && (_[v++] = g[A][k]);
  for (k = 0; k < y; k++)
    for (A = 0; A < o; A++)
      _[v++] = w[A][k];
  return _;
}
function Bf(e, t, n, r) {
  let a;
  if (Array.isArray(e))
    a = Zr.fromArray(e);
  else if (typeof e == "string") {
    let h = t;
    if (!h) {
      const m = Zr.rawSplit(e);
      h = br.getBestVersionForData(m, n);
    }
    a = Zr.fromString(e, h || 40);
  } else
    throw new Error("Invalid data");
  const i = br.getBestVersionForData(a, n);
  if (!i)
    throw new Error("The amount of data is too big to be stored in a QR Code");
  if (!t)
    t = i;
  else if (t < i)
    throw new Error(
      `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + i + `.
`
    );
  const o = Uf(t, n, a), l = Tr.getSymbolSize(t), c = new kf(l);
  return Mf(c, t), Ef(c), Rf(c, t), ea(c, n, 0), t >= 7 && Pf(c, t), Lf(c, o), isNaN(r) && (r = pa.getBestMask(
    c,
    ea.bind(null, c, n)
  )), pa.applyMask(r, c), ea(c, n, r), {
    modules: c,
    version: t,
    errorCorrectionLevel: n,
    maskPattern: r,
    segments: a
  };
}
Zo.create = function(t, n) {
  if (typeof t > "u" || t === "")
    throw new Error("No input text");
  let r = Qr.M, a, i;
  return typeof n < "u" && (r = Qr.from(n.errorCorrectionLevel, Qr.M), a = br.from(n.version), i = pa.from(n.maskPattern), n.toSJISFunc && Tr.setToSJISFunction(n.toSJISFunc)), Bf(t, a, r, i);
};
var hl = {}, $a = {};
(function(e) {
  function t(n) {
    if (typeof n == "number" && (n = n.toString()), typeof n != "string")
      throw new Error("Color should be defined as hex string");
    let r = n.slice().replace("#", "").split("");
    if (r.length < 3 || r.length === 5 || r.length > 8)
      throw new Error("Invalid hex color: " + n);
    (r.length === 3 || r.length === 4) && (r = Array.prototype.concat.apply([], r.map(function(i) {
      return [i, i];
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
    const a = typeof r.margin > "u" || r.margin === null || r.margin < 0 ? 4 : r.margin, i = r.width && r.width >= 21 ? r.width : void 0, o = r.scale || 4;
    return {
      width: i,
      scale: i ? 4 : o,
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
    const i = e.getScale(r, a);
    return Math.floor((r + a.margin * 2) * i);
  }, e.qrToImageData = function(r, a, i) {
    const o = a.modules.size, l = a.modules.data, c = e.getScale(o, i), h = Math.floor((o + i.margin * 2) * c), m = i.margin * c, u = [i.color.light, i.color.dark];
    for (let y = 0; y < h; y++)
      for (let x = 0; x < h; x++) {
        let b = (y * h + x) * 4, g = i.color.light;
        if (y >= m && x >= m && y < h - m && x < h - m) {
          const w = Math.floor((y - m) / c), p = Math.floor((x - m) / c);
          g = u[l[w * o + p] ? 1 : 0];
        }
        r[b++] = g.r, r[b++] = g.g, r[b++] = g.b, r[b] = g.a;
      }
  };
})($a);
(function(e) {
  const t = $a;
  function n(a, i, o) {
    a.clearRect(0, 0, i.width, i.height), i.style || (i.style = {}), i.height = o, i.width = o, i.style.height = o + "px", i.style.width = o + "px";
  }
  function r() {
    try {
      return document.createElement("canvas");
    } catch {
      throw new Error("You need to specify a canvas element");
    }
  }
  e.render = function(i, o, l) {
    let c = l, h = o;
    typeof c > "u" && (!o || !o.getContext) && (c = o, o = void 0), o || (h = r()), c = t.getOptions(c);
    const m = t.getImageWidth(i.modules.size, c), u = h.getContext("2d"), y = u.createImageData(m, m);
    return t.qrToImageData(y.data, i, c), n(u, h, m), u.putImageData(y, 0, 0), h;
  }, e.renderToDataURL = function(i, o, l) {
    let c = l;
    typeof c > "u" && (!o || !o.getContext) && (c = o, o = void 0), c || (c = {});
    const h = e.render(i, o, c), m = c.type || "image/png", u = c.rendererOpts || {};
    return h.toDataURL(m, u.quality);
  };
})(hl);
var fl = {};
const Df = $a;
function yi(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function ta(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function Of(e, t, n) {
  let r = "", a = 0, i = !1, o = 0;
  for (let l = 0; l < e.length; l++) {
    const c = Math.floor(l % t), h = Math.floor(l / t);
    !c && !i && (i = !0), e[l] ? (o++, l > 0 && c > 0 && e[l - 1] || (r += i ? ta("M", c + n, 0.5 + h + n) : ta("m", a, 0), a = 0, i = !1), c + 1 < t && e[l + 1] || (r += ta("h", o), o = 0)) : a++;
  }
  return r;
}
fl.render = function(t, n, r) {
  const a = Df.getOptions(n), i = t.modules.size, o = t.modules.data, l = i + a.margin * 2, c = a.color.light.a ? "<path " + yi(a.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", h = "<path " + yi(a.color.dark, "stroke") + ' d="' + Of(o, i, a.margin) + '"/>', m = 'viewBox="0 0 ' + l + " " + l + '"', y = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + m + ' shape-rendering="crispEdges">' + c + h + `</svg>
`;
  return typeof r == "function" && r(null, y), y;
};
const jf = ef, ba = Zo, ml = hl, Ff = fl;
function Ba(e, t, n, r, a) {
  const i = [].slice.call(arguments, 1), o = i.length, l = typeof i[o - 1] == "function";
  if (!l && !jf())
    throw new Error("Callback required as last argument");
  if (l) {
    if (o < 2)
      throw new Error("Too few arguments provided");
    o === 2 ? (a = n, n = t, t = r = void 0) : o === 3 && (t.getContext && typeof a > "u" ? (a = r, r = void 0) : (a = r, r = n, n = t, t = void 0));
  } else {
    if (o < 1)
      throw new Error("Too few arguments provided");
    return o === 1 ? (n = t, t = r = void 0) : o === 2 && !t.getContext && (r = n, n = t, t = void 0), new Promise(function(c, h) {
      try {
        const m = ba.create(n, r);
        c(e(m, t, r));
      } catch (m) {
        h(m);
      }
    });
  }
  try {
    const c = ba.create(n, r);
    a(null, e(c, t, r));
  } catch (c) {
    a(c);
  }
}
Pn.create = ba.create;
Pn.toCanvas = Ba.bind(null, ml.render);
Pn.toDataURL = Ba.bind(null, ml.renderToDataURL);
Pn.toString = Ba.bind(null, function(e, t, n) {
  return Ff.render(e, n);
});
function qf({ presentation: e }) {
  const [t, n] = I(""), r = e.kind === "qr" ? e.url : "";
  return z(() => {
    let a = !1;
    if (n(""), !!r)
      return Pn.toDataURL(r, { margin: 1, width: 240, errorCorrectionLevel: "M" }).then((i) => {
        a || n(i);
      }).catch((i) => {
        console.warn("[GuestContinue] QR code failed", i instanceof Error ? i.message : i);
      }), () => {
        a = !0;
      };
  }, [r]), e.kind === "none" ? null : e.kind === "link" ? /* @__PURE__ */ s("a", { href: e.url, children: "Log in to continue this chat" }) : /* @__PURE__ */ d("div", { children: [
    t ? /* @__PURE__ */ s("img", { src: t, width: 240, height: 240, alt: "QR code that opens the login page so this chat can continue" }) : /* @__PURE__ */ s("p", { children: "Preparing the login code…" }),
    /* @__PURE__ */ s("p", { children: "Scan to log in and continue this chat" })
  ] });
}
function bi({
  gate: e,
  currencyExponent: t = 2,
  busy: n = !1,
  onSelectFunding: r,
  onRenew: a,
  onByok: i,
  surface: o = "browser"
}) {
  const l = xu(e, t), [c, h] = I(""), m = Iu({
    outcome: e.phase === "login_required" ? "login_required" : "chat",
    loginUrl: e.loginUrl,
    surface: o
  });
  if (!l.visible && e.phase !== "denied" && e.phase !== "login_required") return null;
  const u = e.decision && e.decision.mode === "caller_required" ? e.decision.options.ownerResale : null;
  return /* @__PURE__ */ d("section", { className: "nexus-funding-quick", role: "dialog", "aria-label": "How this chat is paid", children: [
    l.meter ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__meter", children: l.meter }) : null,
    l.switchMessage ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__switch", children: l.switchMessage }) : null,
    e.phase === "denied" ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__switch", children: e.reason || "This agent is not available." }) : null,
    l.marginLabel ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__meter", children: l.marginLabel }) : null,
    l.modalityGaps.map((y) => /* @__PURE__ */ s("p", { className: "nexus-funding-quick__gap", children: y }, y)),
    /* @__PURE__ */ d("div", { className: "nexus-funding-quick__actions", children: [
      l.showByo ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: () => r == null ? void 0 : r("byo"), children: "Use my subscription" }) : null,
      l.showByo && i ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: i, children: "Add my own key" }) : null,
      l.showResale ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: () => r == null ? void 0 : r("owner_resale"), children: "Buy a pass" }) : null,
      e.phase === "open" && e.reason === "expired" && a ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: a, children: "Renew" }) : null
    ] }),
    l.showResale && u ? /* @__PURE__ */ d("label", { className: "nexus-funding-quick__pass", children: [
      "Pass amount (",
      u.minPassMinor,
      u.maxPassMinor != null ? `–${u.maxPassMinor}` : "",
      ")",
      /* @__PURE__ */ s(
        "input",
        {
          inputMode: "numeric",
          value: c,
          onChange: (y) => h(y.target.value),
          "aria-label": "Pass amount"
        }
      )
    ] }) : null,
    l.resalePrices.map((y) => /* @__PURE__ */ s("p", { className: "nexus-funding-quick__gap", children: y.label }, y.modality)),
    /* @__PURE__ */ s(qf, { presentation: m })
  ] });
}
function na(e) {
  return e && typeof e == "object" ? e : null;
}
function Hf(e, t) {
  if (Array.isArray(e)) return e;
  const n = na(e);
  if (!n) return [];
  for (const a of t)
    if (Array.isArray(n[a])) return n[a];
  const r = na(n.data) || na(n.responseObject);
  if (!r) return [];
  for (const a of t)
    if (Array.isArray(r[a])) return r[a];
  return [];
}
function Wf(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function zf(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function ze(e, t) {
  for (const n of t) {
    const r = e[n];
    if (typeof r == "string" && r.trim()) return r.trim();
  }
  return "";
}
function Vf(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const wy = Cu, Kf = wu;
function gl(e) {
  return So(e);
}
function Gf(e, t) {
  const n = ze(e, [
    "oneLineSummary",
    "lastMessagePreview",
    "summary",
    "lastMessage",
    "preview",
    "lastText"
  ]);
  return n && n !== t ? n : "";
}
function cn(e) {
  var n;
  const t = e.trim().split(/\s+/).filter(Boolean);
  return t.length >= 2 ? (t[0][0] + t[1][0]).toUpperCase() : ((n = t[0]) == null ? void 0 : n.slice(0, 2).toUpperCase()) || "?";
}
function pl(e, t) {
  const n = ze(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = Wf(e), a = gl(e), i = ze(e, ["parentConversationId"]) || null, o = ze(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: Nu(e.ownerAttribution),
    orgId: ze(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: ze(e, ["roomId"]) || null,
    contactId: ze(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: ze(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: ze(e, ["agentId"]) || null,
    title: a,
    summary: Gf(e, a),
    messageCount: ra(e, ["messageCount"]),
    avatarUrl: sm(e),
    avatarName: ze(e, ["agentName"]) || Kf(e) || a,
    agentName: ze(e, ["agentName"]) || null,
    kind: r,
    scope: ze(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: Vf(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: ra(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: ra(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: i,
    conversationRole: o === "primary" || o === "subagent" || o === "agent_run" || o === "notifications" ? o : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: Yf(e.assetPresence),
    lastModelId: ze(e, ["lastModelId"]) || null,
    lastPreferredHostingType: ze(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: ze(e, ["lastReasoningEffort"]) || null
  };
}
function ra(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function Yf(e) {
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
function Jf(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function Xf(e) {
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
function Qf(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function yn(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function Zf(e, t, n = {}) {
  return t.filter(
    (a) => yn(a) && a.parentConversationId === e.conversationId
  ).filter((a) => a.streaming || a.id === n.activeRowId ? !0 : n.parentFocused ? !1 : a.unreadCount > 0).sort((a, i) => Number(i.streaming) - Number(a.streaming) || i.updatedAt - a.updatedAt);
}
function em(e) {
  const t = new Set(
    e.filter((a) => !yn(a) && a.conversationId).map((a) => a.conversationId)
  ), n = [], r = [];
  for (const a of e) {
    if (!yn(a)) {
      n.push(a);
      continue;
    }
    a.parentConversationId && t.has(a.parentConversationId) || a.streaming && r.push(a);
  }
  return { parents: n, children: r };
}
function tm(e, t = {}) {
  const n = (i) => i.kind === "room" || i.kind === "group" ? null : (i.contactId || i.virtualEmployeeId || i.agentId || "").trim() || null, r = /* @__PURE__ */ new Map();
  e.forEach((i, o) => {
    var h;
    if (yn(i) || i.pinned || (h = t.isActive) != null && h.call(t, i)) return;
    const l = n(i);
    if (!l) return;
    const c = r.get(l);
    (c == null || i.updatedAt > e[c].updatedAt) && r.set(l, o);
  });
  const a = new Set(r.values());
  return e.filter((i, o) => {
    var c;
    return !n(i) || yn(i) || i.pinned || (c = t.isActive) != null && c.call(t, i) ? !0 : a.has(o);
  });
}
function va(e, t) {
  return ku({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function nm(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function rm(e, t) {
  const n = t == null ? void 0 : t[e.key];
  return n === "expired" || n === "error" ? n : e.expired ? "expired" : e.status === "error" ? "error" : e.status === "expired" ? "expired" : "ok";
}
function yl(e) {
  return e === "expired" || e === "error";
}
function bl(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => [r.virtualEmployeeId, r.agentId, r.contactId].map((i) => (i || "").trim()).filter(Boolean).includes(n)) : [];
}
function am(e, t) {
  const n = [e.contactId, e.virtualEmployeeId, e.agentId].map((r) => (r || "").trim()).filter(Boolean);
  for (const r of n) {
    const a = t(r), i = a != null && a.id ? String(a.id).trim() : "";
    if (i) return i;
  }
  return n[0];
}
function aa(e, t) {
  const n = e[t];
  return n && typeof n == "object" && !Array.isArray(n) ? n : null;
}
function sm(e) {
  const t = ze(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = aa(e, "agent") || aa(e, "virtualEmployee") || aa(e, "contact");
  return n && ze(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
}
function vl(e, t) {
  return e.map((n) => {
    const r = t.find((l) => {
      const c = [l.id, l.virtualEmployeeId, l.agentId].map((m) => (m || "").trim()).filter(Boolean);
      return [n.contactId, n.virtualEmployeeId, n.agentId].map((m) => (m || "").trim()).filter(Boolean).some((m) => c.includes(m));
    }), a = typeof (r == null ? void 0 : r.avatarUrl) == "string" ? r.avatarUrl.trim() : "", i = typeof n.avatarUrl == "string" ? n.avatarUrl.trim() : "", o = a || i || null;
    return o === n.avatarUrl ? n : { ...n, avatarUrl: o };
  });
}
function _l(e) {
  return [...e].sort((t, n) => n.updatedAt - t.updatedAt || t.title.localeCompare(n.title));
}
const im = "__single__";
function om(e, t = [], n = {}) {
  const r = [];
  for (const a of e) {
    const i = pl(a, {
      key: im,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    i && r.push(i);
  }
  return _l(vl(r, t));
}
function lm({ contact: e, chat: t, client: n, onClose: r }) {
  var m, u, y;
  const [a, i] = I([]), [o, l] = I(!1);
  if (z(() => {
    e && (async () => {
      try {
        if (typeof t.history == "function") {
          const w = await t.history(e, { includeArchived: !0 });
          i(
            w.map((p) => ({
              conversationId: p.conversationId,
              displayTitle: p.displayTitle,
              title: p.title,
              agentName: p.agentName,
              lastActivityAt: p.lastActivityAt,
              status: p.status
            }))
          );
          return;
        }
        if (!n) return;
        const x = await n.send("anx.communicate.conversations.list", {
          contactId: e.id,
          limit: 20
        }), b = x && typeof x == "object" && "data" in x ? x.data : x, g = Array.isArray(b == null ? void 0 : b.items) ? b.items : Array.isArray(b == null ? void 0 : b.conversations) ? b.conversations : [];
        i(g);
      } catch {
        i([]);
      }
    })();
  }, [t, n, e]), !e) return null;
  const c = ((m = a.find((x) => String(x.status || "active").toLowerCase() !== "archived")) == null ? void 0 : m.conversationId) || ((u = a[0]) == null ? void 0 : u.conversationId), h = ((y = t.getState().panels[t.getState().activePanelIndex]) == null ? void 0 : y.conversationId) || t.getState().conversationId;
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: r, role: "presentation", children: /* @__PURE__ */ d(
    "div",
    {
      className: "nexus-chat__sheet",
      onClick: (x) => x.stopPropagation(),
      role: "dialog",
      "aria-label": "Contact actions",
      children: [
        /* @__PURE__ */ s("strong", { children: e.name }),
        /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted)", fontSize: 12 }, children: e.type }),
        o ? /* @__PURE__ */ s(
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
        a.length ? /* @__PURE__ */ s("ul", { style: { margin: "12px 0", paddingLeft: 18, fontSize: 13 }, children: a.map((x) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            style: { marginBottom: 4 },
            onClick: () => {
              n ? Po(n, t, x.conversationId).then(r) : t.listMessages(x.conversationId).then((b) => {
                t.rehydrateTurns(
                  b.map((g) => ({
                    id: g.id,
                    role: String(g.role || "assistant"),
                    content: String(g.content ?? g.text ?? "")
                  })),
                  { conversationId: x.conversationId, detachStream: !0 }
                ), r();
              });
            },
            children: [
              "Open ",
              gl(x),
              x.status && x.status !== "active" ? ` (${x.status})` : ""
            ]
          }
        ) }, x.conversationId)) }) : /* @__PURE__ */ s("p", { style: { fontSize: 13, color: "var(--nx-chat-muted)" }, children: "No conversation history loaded." }),
        /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l((x) => !x), children: "Details" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => void Wt(t, e.id, e).then(r),
              children: "Open latest"
            }
          ),
          /* @__PURE__ */ s(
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
          /* @__PURE__ */ s(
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
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => void t.resetConversation(e, h || c || null).then(async (x) => {
                t.rehydrateTurns([], { conversationId: x.conversationId, detachStream: !0 }), await t.streamInit({ conversationId: x.conversationId, contactId: e.id }), r();
              }),
              children: "Reset thread"
            }
          ),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: r, children: "Close" })
        ] })
      ]
    }
  ) });
}
function fr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function xl(e) {
  if (!e) return null;
  const t = e.embodiment;
  if (fr(t)) return t;
  if (t === null) return null;
  const n = e.settings;
  return fr(n) && fr(n.embodiment) ? n.embodiment : null;
}
function cm(e) {
  if (fr(e))
    return typeof e.lipSyncEnabled == "boolean" ? e.lipSyncEnabled : void 0;
}
function Il(e, t = "owner") {
  const n = e == null ? void 0 : e.embodimentFace;
  return n === "public" || n === "owner" ? n : t;
}
function Cl(e, t, n = {}) {
  if (!e || !t || !t.trim()) return !1;
  const r = n.enabled !== !1;
  return e.playEmbodimentInlineTags ? (e.playEmbodimentInlineTags(t, { enabled: r, source: "chat", face: n.face }), !0) : e.playInlineTags ? (e.playInlineTags(t, { enabled: r, source: "chat" }), !0) : !1;
}
function vi(e, t, n = {}) {
  return e != null && e.playEmbodimentRoutine ? (e.playEmbodimentRoutine(t, { source: "session", face: n.face }), !0) : !1;
}
function _i(e, t) {
  if (!(e != null && e.setMood)) return !1;
  const n = typeof t == "string" ? t.trim() : "";
  return n ? (e.setMood(n, "agent", "emotion"), !0) : !1;
}
function um(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, a = t.now ?? (() => Date.now());
  let i = null, o, l = null, c = Number.NEGATIVE_INFINITY;
  const h = (m) => {
    _i(e, m), i = m;
  };
  return (m) => {
    var b, g, w;
    if (!e || !m) return;
    const u = typeof m.presenceMood == "string" ? m.presenceMood.trim() : "";
    u && u !== i && h(u);
    const y = m.lastReactionBeat;
    y != null && y.cue && (l == null || y.seq > l) && (Cl(e, y.cue, { face: n, enabled: !0 }), l = y.seq, y.mood && y.mood !== i && h(y.mood), (b = t.onBeatPlayed) == null || b.call(t, y.seq));
    const x = m.phase;
    if (x !== o) {
      if (x === "listening") {
        const p = a();
        p - c >= r && (c = p, (g = e.playEmbodimentRoutine) == null || g.call(e, "onListen", { source: "companion", face: n }));
      } else if (x === "thinking")
        (w = e.playEmbodimentRoutine) == null || w.call(e, "onThink", { source: "companion", face: n });
      else if (o === "thinking" || o === "speaking") {
        const p = u || (m.defaultMood ?? "");
        p && (_i(e, p), i = p);
      }
      o = x;
    }
  };
}
function dm(e, t) {
  const n = [];
  return e.forEach((r, a) => {
    if (r.role !== "assistant") return;
    const i = typeof r.text == "string" ? r.text : "";
    if (!i.trim()) return;
    const o = r.id != null ? String(r.id) : `idx:${a}:${i.length}`;
    t.has(o) || (t.add(o), n.push({ key: o, text: i }));
  }), n;
}
const kl = "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm";
function hm(e, t) {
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
  }, r = xl(e);
  return {
    vrmUrl: n.vrmUrl || kl,
    gestureManifestUrl: n.gestureManifestUrl || void 0,
    mood: n.mood || "neutral",
    clothes: n.clothes,
    lipSyncEnabled: n.lipSyncEnabled !== !1,
    embodiment: r ?? n.embodiment ?? null,
    validationStatus: n.validationStatus ?? e.vrmValidationStatus ?? null
  };
}
function fm({
  presence: e,
  playbackStream: t,
  audioContext: n,
  className: r,
  style: a,
  sceneMode: i = !1,
  onHostReady: o
}) {
  var _;
  const [l, c] = I(null), [h, m] = I(null), [u, y] = I(null), x = o, b = ie(
    (v) => {
      y(v), x == null || x(v);
    },
    [x]
  );
  if (z(() => {
    let v = !1;
    return import(
      /* webpackChunkName: "nexus-character-react" */
      "@nexus/character-react"
    ).then((k) => {
      v || c(k);
    }).catch((k) => {
      v || m(k instanceof Error ? k.message : "Failed to load avatar module");
    }), () => {
      v = !0;
    };
  }, []), z(() => {
    var A;
    if (!u) return;
    if (!(cm(xl(e)) === !1 ? !1 : ((A = e == null ? void 0 : e.settings) == null ? void 0 : A.lip_sync_enabled) !== !1) || !t) {
      u.stopLipSync();
      return;
    }
    (async () => {
      var F;
      try {
        n && await ((F = u.ensureLipSync) == null ? void 0 : F.call(u, n)), await u.speakWithLipSync(t, n || void 0);
      } catch {
      }
    })();
  }, [u, t, n, (_ = e == null ? void 0 : e.settings) == null ? void 0 : _.lip_sync_enabled]), h)
    return /* @__PURE__ */ d("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: [
      "Avatar unavailable: ",
      h
    ] });
  if (!l)
    return /* @__PURE__ */ s("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: "Loading 3D avatar…" });
  const g = hm(
    e,
    l.presenceToCompanionProps
  ), w = {
    width: "100%",
    height: "100%",
    minHeight: 220,
    ...a
  }, p = l.CompanionSceneCanvas;
  if (i && p)
    return /* @__PURE__ */ s(
      p,
      {
        presence: e,
        className: r,
        style: w,
        onHostReady: b
      }
    );
  const N = l.CompanionCanvas;
  return /* @__PURE__ */ s(
    N,
    {
      vrmUrl: (g == null ? void 0 : g.vrmUrl) ?? kl,
      gestureManifestUrl: g == null ? void 0 : g.gestureManifestUrl,
      mood: (g == null ? void 0 : g.mood) ?? "neutral",
      clothes: g == null ? void 0 : g.clothes,
      lipSyncEnabled: (g == null ? void 0 : g.lipSyncEnabled) !== !1,
      embodiment: (g == null ? void 0 : g.embodiment) ?? null,
      embodimentFace: Il(e),
      validationStatus: (g == null ? void 0 : g.validationStatus) ?? null,
      className: r,
      style: w,
      onHostReady: b
    }
  );
}
const mm = "The wake word only opens a voice session. It never signs you in and never approves anything.", xi = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function gm(e) {
  var o, l;
  if (!e)
    return {
      state: "off",
      label: xi.off,
      detail: "",
      live: !1,
      pulse: !1,
      canToggle: !1,
      unavailable: !1
    };
  const t = e.state, n = t === "unavailable", r = t === "wake_listening" && e.listening && e.micActive, a = ((o = e.phrase) == null ? void 0 : o.trim()) || "", i = ((l = e.message) == null ? void 0 : l.trim()) || (n ? "Wake-word detection is not available on this device." : t === "wake_listening" && a ? `Say “${a}” to start a call.` : t === "suspended" ? "Wake is paused while the surface is closed or the device is locked." : t === "active" ? "Wake is paused during the call." : "");
  return {
    state: t,
    label: xi[t],
    detail: i,
    live: r,
    pulse: r || t === "opening",
    canToggle: !n,
    unavailable: n
  };
}
function pm(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function ym(e) {
  return !!e && e.state !== "unavailable";
}
function bm(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function vm({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: a
}) {
  const [i, o] = I(!1), [l, c] = I(!1), h = gm(e);
  if (!e) return null;
  const m = async () => {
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
      "data-wake-state": h.state,
      "data-wake-live": h.live ? "true" : "false",
      style: { position: "relative", display: "inline-flex", alignItems: "center", gap: 6 },
      children: [
        /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: "nexus-chat__chip nexus-chat__chip--clickable nexus-chat__wake-chip",
            "aria-label": `Wake word: ${h.label}`,
            "aria-pressed": e.optedIn,
            "aria-expanded": i,
            title: h.detail || h.label,
            onClick: () => o((u) => !u),
            children: [
              /* @__PURE__ */ s(
                "span",
                {
                  "aria-hidden": !0,
                  className: `nexus-chat__wake-dot${h.pulse ? " nexus-chat__wake-dot--pulse" : ""}`,
                  style: {
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    display: "inline-block",
                    background: h.live ? "var(--nx-chat-accent, #3fb950)" : (h.unavailable, "var(--nx-chat-muted, #8b949e)"),
                    opacity: h.live ? 1 : 0.6
                  }
                }
              ),
              /* @__PURE__ */ s("span", { "aria-hidden": !0, children: "🎙" }),
              a ? null : /* @__PURE__ */ s("span", { children: h.label })
            ]
          }
        ),
        i ? /* @__PURE__ */ d(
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
              /* @__PURE__ */ s("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: pm(e).map((u) => /* @__PURE__ */ d("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: u.label }),
                /* @__PURE__ */ s("span", { children: u.value })
              ] }, u.label)) }),
              h.detail ? /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: h.detail }) : null,
              /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: mm }),
              ym(e) ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__btn${e.optedIn ? "" : " nexus-chat__btn--primary"}`,
                  disabled: l,
                  onClick: () => void m(),
                  children: e.optedIn ? "Turn off listening" : "Listen for wake word"
                }
              ) : /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: "Wake word is not available here." })
            ]
          }
        ) : null
      ]
    }
  );
}
const _m = Sa("nexus-chat-react");
function xm({
  chat: e,
  contact: t,
  turns: n,
  streaming: r,
  collapsed: a,
  client: i,
  avatarSlot: o,
  speakFallback: l = null,
  onOpenVoiceSettings: c,
  autoVoice: h = !1,
  onToggleAutoVoice: m,
  autoSpeak: u = !0,
  ttsEnabled: y = !0,
  idleTimeoutMs: x,
  chunkingConfig: b,
  vrmEnabled: g = !0,
  mirrorPlayback: w = !1,
  voiceInterruptPolicy: p = "skip_current",
  presence: N,
  onPlaybackStream: _,
  onVoiceActive: v,
  view: k,
  onView: A,
  onVoiceState: F,
  onSpeakState: V,
  conversationId: U,
  autoStart: S,
  sceneMode: L = !1,
  onAvatarHost: R,
  splitAxis: D = "vertical",
  initialLayout: $ = "split",
  hideWakeIndicator: M = !1,
  captureEnabled: T = !0
}) {
  const W = Cr(U ?? null), q = U ? W.autoVoice : h, le = ie(() => {
    if (U) {
      Ct.setAutoVoice(U, !q);
      return;
    }
    m == null || m();
  }, [U, q, m]), K = ge(
    () => Su({ layout: $, splitRatio: 0.45 }),
    [$]
  ), [ne, re] = I(K.get()), [pe, ye] = I(
    $ === "transcript" ? "transcript" : "avatar"
  ), he = G(!1), [oe, tt] = I(() => e.getVoiceSurface()), [nt, X] = I(null), [ke, Ie] = I(null);
  z(() => K.subscribe(re), [K]), z(
    () => e.subscribe(() => {
      tt(e.getVoiceSurface());
    }),
    [e]
  );
  const [Ke, Xe] = I(null);
  z(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const O = e.subscribeWakeState(Xe);
    return Xe(e.getWakeState()), O;
  }, [e]), z(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), z(() => {
    const O = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(O);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const Se = N || (t ? _m.get(t.id) || Au(t) : null);
  z(() => {
    if (typeof e.configureWake != "function") return;
    const O = bm(Se);
    e.configureWake(O ?? null);
  }, [e, Se == null ? void 0 : Se.wakeWord]);
  const ft = G(null), Nt = G(/* @__PURE__ */ new Set()), [wt, St] = I(0), rt = Il(Se), Pe = G(
    null
  ), Ae = ie(
    (O) => {
      ft.current = O, Pe.current = O ? um(O, { face: rt }) : null, St((te) => te + 1), R == null || R(O);
    },
    [R, rt]
  );
  z(() => {
    const O = ft.current;
    if (!O) return;
    const te = dm(n, Nt.current);
    for (const de of te)
      Cl(O, de.text, { face: rt, profile: Se == null ? void 0 : Se.embodiment });
  }, [n, wt, rt, Se == null ? void 0 : Se.embodiment]);
  const Vt = Ed(e);
  z(() => {
    var O;
    (O = Pe.current) == null || O.call(Pe, Vt);
  }, [Vt, wt]), z(() => {
    var O;
    (O = e.setCompanionDefaultMood) == null || O.call(e, (Se == null ? void 0 : Se.defaultMood) ?? null);
  }, [e, Se == null ? void 0 : Se.defaultMood]);
  const bt = G(!1);
  z(() => {
    const O = ft.current;
    if (!O) return;
    const te = oe.status === "live" || oe.status === "connecting";
    te && !bt.current ? vi(O, "greeting", { face: rt }) : !te && bt.current && vi(O, "farewell", { face: rt }), bt.current = te;
  }, [oe.status, wt, rt]);
  const Le = ie(
    (O, te) => {
      X(O), Ie(te.audioContext ?? null), _ == null || _(O, te);
    },
    [_]
  ), Lt = G(Le);
  Lt.current = Le;
  const Ut = G("");
  Ut.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", z(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((O, te) => {
        Le(O, {
          agentId: te.agentId,
          conversationId: te.conversationId,
          source: "webrtc"
        });
      });
  }, [e, Le]);
  const [Ce, ce] = I(null), [be, Kt] = I({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [H, ae] = I(!1), [At, $t] = I(null), Ge = G(null), ct = G(null), Tt = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  z(() => {
    const O = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      ct.current = null;
      return;
    }
    const te = e.createSpeakTurn({
      agentId: O,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (xe, je) => {
        Le(xe, {
          agentId: O,
          conversationId: e.getState().conversationId,
          audioContext: je,
          source: "tts"
        });
      }
    });
    ct.current = te;
    const de = te.subscribe(Kt);
    return () => {
      de(), te.dispose(), ct.current === te && (ct.current = null);
    };
  }, [e, Tt, Le]);
  const Q = be.phase === "processing" || be.phase === "playing";
  z(() => {
    be.phase === "playing" || be.phase === "processing" || Ge.current !== null && (Ge.current = null, $t(null));
  }, [be.phase]);
  const B = G({
    agentId: null,
    ve: null
  });
  B.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const vt = G(p);
  vt.current = p;
  const Ee = Xo({
    conversationId: U ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (O) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const te = B.current;
      return e.createSpeakTurn({
        agentId: O,
        virtualAgentId: (te == null ? void 0 : te.ve) ?? null,
        fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
        fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
        fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
        // Auto-spoken replies must drive the avatar's lip-sync too — the
        // manual Speak button already did, but the auto-voice path did not.
        // Scope to the bound agent so a second agent's stream cannot animate
        // this avatar.
        onPlaybackStream: (de, xe) => {
          const je = Ut.current;
          je && O && O !== je || Lt.current(de, {
            agentId: O ?? je,
            conversationId: e.getState().conversationId,
            audioContext: xe,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => vt.current,
    turns: n,
    streaming: !!r,
    autoVoice: q,
    enabled: u,
    idleTimeoutMs: x,
    chunkingConfig: b
  }), Qe = G(null);
  z(() => {
    const O = [...n].reverse().find((de) => de.role === "user"), te = O ? Jo({ ...O, role: "user" }) : null;
    if (te && te !== Qe.current) {
      const de = Qe.current !== null;
      Qe.current = te, de && Ee.interrupt();
    }
  }, [n, Ee]);
  const _t = ie(async () => {
    var de;
    if (!T) {
      ce("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      ce("Open an agent conversation before starting a call.");
      return;
    }
    ce(null);
    const O = t.agentId || t.id, te = e.getState().conversationId;
    v == null || v(!0), K.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: O,
        conversationId: te,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const xe = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      xe && Le(xe, { agentId: O, conversationId: te, source: "webrtc" });
    } catch {
      ce("The call could not start. Speaking the last reply instead."), v == null || v(!1), K.set({ active: !1 });
      const xe = [...n].reverse().find((st) => {
        var $e;
        return st.role === "assistant" && (($e = st.text) == null ? void 0 : $e.trim());
      }), je = ((de = xe == null ? void 0 : xe.text) == null ? void 0 : de.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: O,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: ($e, pt) => {
          Le($e, {
            agentId: O,
            conversationId: te,
            audioContext: pt,
            source: "tts"
          }), v == null || v(!!$e), K.set({ active: !!$e });
        }
      }).speak(je) : i && Tu({
        client: i,
        agentId: O,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: ($e, pt) => {
          Le($e, {
            agentId: O,
            conversationId: te,
            audioContext: pt,
            source: "tts"
          });
        }
      }).speak(je);
    }
  }, [e, i, t, Le, v, n, K, T]), xt = G(!1);
  z(() => {
    !S || xt.current || T && (xt.current = !0, _t());
  }, [S, _t, T]), z(() => {
    if (T) return;
    const O = oe.callSid;
    if (!O) return;
    const te = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    te && e.endCall({ agentId: te, callSid: O });
  }, [T, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, oe.callSid]), z(() => {
    const O = (te) => {
      const de = te.data;
      if (!(!de || de.type !== "voiceCommand") && (de.action === "mute" && e.toggleMute(), de.action === "expand" && (A == null || A("transcript")), de.action === "hangup")) {
        const xe = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        oe.callSid && e.endCall({ agentId: xe, callSid: oe.callSid }), v == null || v(!1), A == null || A("background");
      }
    };
    return window.addEventListener("message", O), () => window.removeEventListener("message", O);
  }, [e, t, A, v, oe.callSid]);
  const mt = G(F);
  mt.current = F;
  const ut = G(v);
  ut.current = v;
  const Gt = G(null);
  z(() => {
    var st, $e;
    const O = oe.status === "live" || oe.status === "connecting", te = Ce || oe.errorMessage || null, de = !!oe.muted, xe = `${O}|${de}|${oe.status}|${te ?? ""}`;
    xe !== Gt.current && (Gt.current = xe, (st = mt.current) == null || st.call(mt, { active: O, muted: de, status: oe.status, errorMessage: te }), ($e = ut.current) == null || $e.call(ut, O)), K.get().active !== O && K.set({ active: O });
  }, [Ce, oe.errorMessage, oe.muted, oe.status, K]);
  const gt = G(V);
  gt.current = V;
  const Yt = G(null), P = be.phase === "playing" || be.phase === "processing", Y = P || Ee.speaking, J = P ? be.text : Ee.speakingText, fe = P ? At : Ee.speakingTurnId, me = P ? be.phase : Ee.speaking ? "playing" : "idle";
  z(() => {
    if (!w || !U || Y) return;
    const O = W.audioUrl;
    if (!O) return;
    let te = !1, de = null, xe = null;
    return (async () => {
      try {
        const je = globalThis, st = je.AudioContext ?? je.webkitAudioContext;
        if (!st) return;
        xe = new st(), de = new Audio(O), de.muted = !0;
        const $e = xe.createMediaElementSource(de), pt = xe.createMediaStreamDestination();
        if ($e.connect(pt), $e.connect(xe.destination), await de.play(), te) return;
        X(pt.stream), Ie(xe);
      } catch {
      }
    })(), () => {
      te = !0;
      try {
        de == null || de.pause();
      } catch {
      }
      try {
        xe == null || xe.close();
      } catch {
      }
      X(null), Ie(null);
    };
  }, [w, U, Y, W.audioUrl]), z(() => {
    var te;
    const O = `${Y}|${me}|${J ?? ""}|${fe ?? ""}`;
    O !== Yt.current && (Yt.current = O, (te = gt.current) == null || te.call(gt, {
      speaking: Y,
      text: J,
      turnId: fe,
      phase: me
    }), U && (P && fe ? Ct.speakingStart(U, fe, be.text ?? "", {
      agentId: Ut.current || null,
      source: "manual"
    }) : P || Ct.speakingEnd(U, { source: "manual" })));
  }, [Y, me, J, fe, U, P, be.text]), z(() => U ? Ct.subscribe((te) => {
    var de;
    te.type !== "cancel-speech" || te.conversationId !== U || (de = ct.current) == null || de.cancel();
  }) : void 0, [U]), z(() => {
    const O = (de) => {
      if (!he.current) return;
      const xe = D === "horizontal" ? Math.min(75, Math.max(25, de.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, de.clientY / window.innerHeight * 100));
      K.set({ splitRatio: xe / 100, layout: "split" });
    }, te = () => {
      he.current = !1;
    };
    return window.addEventListener("mousemove", O), window.addEventListener("mouseup", te), () => {
      window.removeEventListener("mousemove", O), window.removeEventListener("mouseup", te);
    };
  }, [K, D]);
  const Te = (O) => K.set({ layout: O }), Fe = k ?? pe, at = (O) => {
    ye(O), A == null || A(O), O === "transcript" ? Te("transcript") : O === "avatar" ? Te("avatar") : A || Te("avatar");
  }, Ze = ne.layout === "avatar" || ne.layout === "split", dt = /* @__PURE__ */ s("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: o || (g && Ze ? /* @__PURE__ */ s(
    fm,
    {
      presence: Se,
      playbackStream: nt,
      audioContext: ke,
      sceneMode: L,
      onHostReady: Ae
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ s(
    Pt,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), Ve = oe.status === "live" || oe.status === "paused" || oe.status === "connecting", qe = [...n].reverse().find((O) => {
    var te;
    return O.role === "assistant" && ((te = O.text) == null ? void 0 : te.trim());
  }), bn = typeof e.createSpeakTurn == "function", rn = !!(qe != null && qe.text) && bn, Bt = be.phase === "needs_setup" ? {
    message: be.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : be.phase === "error" ? { message: be.errorMessage || "Voice playback failed.", cta: null } : null, vn = /* @__PURE__ */ s(
    "div",
    {
      className: `nexus-chat__voice-status${Bt ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: Bt ? /* @__PURE__ */ d(Ht, { children: [
        /* @__PURE__ */ s("span", { children: Bt.message }),
        Bt.cta === "setup" ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__icon-btn nexus-chat__icon-btn--label",
            style: { marginLeft: 8 },
            onClick: () => c == null ? void 0 : c(),
            children: "Set up voice"
          }
        ) : null
      ] }) : Ce || oe.errorMessage || `Status: ${oe.status}`
    }
  ), Jt = /* @__PURE__ */ d("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !M && Ke ? /* @__PURE__ */ s(
      vm,
      {
        snapshot: Ke,
        onOptIn: () => {
          var O;
          (O = e.optInWake) == null || O.call(e);
        },
        onOptOut: () => {
          var O;
          return (O = e.optOutWake) == null ? void 0 : O.call(e);
        }
      }
    ) : null,
    [
      ["background", "Background"],
      ["transcript", "Transcript"],
      ["avatar", "Avatar"]
    ].map(([O, te]) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Fe === O ? " is-on" : ""}`,
        "aria-pressed": Fe === O,
        title: te,
        onClick: () => at(O),
        children: te
      },
      O
    )),
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: oe.status === "live" || oe.status === "connecting",
        title: T ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void _t(),
        children: [
          /* @__PURE__ */ s(zo, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: oe.status === "live" ? "Connected" : oe.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    y ? /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${be.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !rn && !Q,
        "aria-pressed": be.phase === "playing",
        title: Q ? "Stop speaking" : be.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const O = ct.current;
          if (Q) {
            O == null || O.cancel(), ce(null);
            return;
          }
          if (!(qe != null && qe.text) || !O) {
            ce(
              bn ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          ce(null), Ge.current = qe.id, $t(qe.id), O.speak(qe.text);
        },
        children: [
          /* @__PURE__ */ s(ma, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: be.phase === "playing" ? "Stop" : be.phase === "processing" ? "Preparing…" : be.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    y ? /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${q ? " is-on" : ""}${Ee.speaking ? " is-speaking" : ""}${q && Ee.standby ? " is-standby" : ""}`,
        "aria-pressed": q,
        title: q ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          q && Ee.cancel(), le();
        },
        children: [
          /* @__PURE__ */ s(ma, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
        ]
      }
    ) : null,
    y ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn",
        "aria-label": "Voice settings",
        title: "Voice settings",
        onClick: () => ae(!0),
        children: /* @__PURE__ */ s(Vo, {})
      }
    ) : null,
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${oe.muted ? " is-on" : ""}`,
        "aria-disabled": !Ve,
        "aria-pressed": !!oe.muted,
        title: oe.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!Ve) {
            ce("No live call to mute.");
            return;
          }
          ce(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ s(Wo, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: oe.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${oe.paused ? " is-on" : ""}`,
        "aria-disabled": !Ve,
        "aria-pressed": !!oe.paused,
        title: oe.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!Ve) {
            ce("No live call to pause.");
            return;
          }
          ce(null), e.pauseOrResumeCall();
        },
        children: oe.paused ? "Resume" : "Pause"
      }
    ),
    oe.callSid ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
        title: "End call",
        onClick: () => void e.endCall({ agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", callSid: oe.callSid }),
        children: "End"
      }
    ) : null,
    /* @__PURE__ */ s(
      Qo,
      {
        open: H,
        onClose: () => ae(!1),
        client: i ?? null,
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
        oe.status
      ] }),
      Ze ? /* @__PURE__ */ s("div", { style: { width: "100%", height: 160 }, children: dt }) : null,
      Jt
    ] });
  const Mt = J ?? W.text, an = (Y || W.speaking) && Mt ? /* @__PURE__ */ s("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: Mt }) : null, Un = {
    speakingTurnId: fe,
    autoVoice: q,
    onCancelSpeak: () => {
      var O;
      (O = ct.current) == null || O.cancel(), Ee.cancel();
    },
    onToggleAutoVoice: le,
    onOpenVoiceSettings: c
  };
  if (ne.layout === "avatar")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ d("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      dt,
      an,
      Jt,
      vn
    ] }) });
  if (ne.layout === "transcript")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ d("div", { className: "nexus-chat__voice-pane", children: [
      Jt,
      /* @__PURE__ */ s(pr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...Un })
    ] }) });
  const Rr = Math.round(ne.splitRatio * 100);
  return /* @__PURE__ */ d(
    "div",
    {
      className: `nexus-chat__voice${D === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${Rr}%` },
      children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          dt,
          an,
          Jt,
          vn
        ] }),
        /* @__PURE__ */ s(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              he.current = !0;
            },
            "aria-hidden": !0
          }
        ),
        /* @__PURE__ */ s("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ s(pr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...Un }) })
      ]
    }
  );
}
function Im({ chat: e }) {
  var N;
  const [t, n] = I([]), [r, a] = I(null), [i, o] = I(""), [l, c] = I(""), [h, m] = I(""), [u, y] = I(""), [x, b] = I(null), g = ie(async () => {
    const _ = await e.listRooms();
    n(_);
  }, [e]);
  z(() => {
    g();
  }, [g]);
  const w = async () => {
    const { roomId: _ } = await e.createRoom({
      title: i.trim() || "New room",
      type: "group"
    });
    o(""), await g();
    const v = await e.getRoom(_);
    a(v);
  }, p = async (_) => {
    const v = await e.getRoom(_.id);
    a(v), await e.streamInit({ roomId: _.id });
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__list", style: { padding: 8 }, children: [
    /* @__PURE__ */ d("div", { style: { display: "flex", gap: 6, marginBottom: 8 }, children: [
      /* @__PURE__ */ s(
        "input",
        {
          className: "nexus-chat__input",
          style: { minHeight: 36 },
          placeholder: "Room title",
          value: i,
          onChange: (_) => o(_.target.value)
        }
      ),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: () => void w(), children: "Create" })
    ] }),
    t.map((_) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__contact",
        onClick: () => void p(_),
        children: /* @__PURE__ */ d("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: So(_) }),
          /* @__PURE__ */ d("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: [
            _.type || "group",
            " · ",
            _.participantCount ?? "?",
            " members"
          ] })
        ] })
      },
      _.id
    )),
    r ? /* @__PURE__ */ d("div", { style: { marginTop: 12, fontSize: 13, borderTop: "1px solid var(--nx-chat-border)", paddingTop: 12 }, children: [
      /* @__PURE__ */ s("strong", { children: r.title }),
      /* @__PURE__ */ d("div", { style: { marginTop: 6, color: "var(--nx-chat-muted)" }, children: [
        ((N = r.participants) == null ? void 0 : N.length) ?? 0,
        " participants ·",
        " ",
        r.encryptionMode || "encryption n/a"
      ] }),
      /* @__PURE__ */ d("div", { style: { display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            onClick: () => void e.createRoomInvite({ roomId: r.id }).then((_) => c(_.inviteCode)),
            children: "Invite"
          }
        ),
        /* @__PURE__ */ s(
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
        /* @__PURE__ */ s(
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
        /* @__PURE__ */ s("code", { children: l })
      ] }) : null,
      /* @__PURE__ */ d("div", { style: { display: "flex", gap: 6, marginTop: 8 }, children: [
        /* @__PURE__ */ s(
          "input",
          {
            className: "nexus-chat__input",
            style: { minHeight: 32 },
            placeholder: "Message room…",
            value: u,
            onChange: (_) => y(_.target.value)
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const _ = u.trim();
              _ && e.sendMessage(_, { roomId: r.id }).then((v) => {
                v.ok ? (y(""), b(null)) : b(v.message || "Send failed");
              }).catch((v) => {
                b(v instanceof Error ? v.message : "Send failed");
              });
            },
            children: "Send"
          }
        )
      ] }),
      x ? /* @__PURE__ */ s("div", { style: { marginTop: 6, color: "#e55353", fontSize: 12 }, children: x }) : null,
      /* @__PURE__ */ d("div", { style: { display: "flex", gap: 6, marginTop: 8 }, children: [
        /* @__PURE__ */ s(
          "input",
          {
            className: "nexus-chat__input",
            style: { minHeight: 32 },
            placeholder: "TTL seconds",
            value: h,
            onChange: (_) => m(_.target.value)
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            onClick: () => void e.setRoomRetention({
              roomId: r.id,
              messageTtlSeconds: h ? Number(h) : null
            }),
            children: "Retention"
          }
        )
      ] })
    ] }) : null
  ] });
}
function Cm(e) {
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
function Ii({ chat: e, turns: t }) {
  const n = Cm(t), [r, a] = I(null);
  if (!n.length && !r)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "approvals", hidden: !0 });
  const i = async (o, l) => {
    a(null);
    try {
      await o() || a(`${l} failed (SCA may be required — check the banner).`);
    } catch (c) {
      a(c instanceof Error ? c.message : String(c));
    }
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__strip", "data-nexus-surface": "approvals", role: "region", "aria-label": "Pending approvals", children: [
    n.map((o) => /* @__PURE__ */ d("div", { className: "nexus-chat__chip nexus-chat__chip--warn", children: [
      /* @__PURE__ */ s("span", { children: o.label }),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          style: { marginLeft: 6, padding: "2px 6px" },
          onClick: () => void i(
            () => e.approveTool({ approvalId: o.approvalId, callId: o.callId }),
            "Approve"
          ),
          children: "Approve"
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          style: { marginLeft: 4, padding: "2px 6px" },
          onClick: () => void i(
            () => e.revertTool({ approvalId: o.approvalId, callId: o.callId }),
            "Reject"
          ),
          children: "Reject"
        }
      )
    ] }, o.approvalId)),
    r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : null
  ] });
}
const km = {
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
function Ci(e) {
  return km[String(e || "").toLowerCase()] ?? 30;
}
function Nm(e) {
  if (!e.length) return "idle";
  let t = e[0], n = Ci(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const a = e[r], i = Ci(a.status);
    i > n && (t = a, n = i);
  }
  return t.status || "running";
}
function wm(e, t) {
  const n = Mu(e), r = Eu(n, t);
  if (!r.length) return null;
  const a = Nm(r);
  return {
    count: r.length,
    worstStatus: a,
    runs: r,
    hasError: r.some((i) => !!i.error) || ["error", "failed", "timeout"].includes(String(a).toLowerCase())
  };
}
function Sm(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const a = e.runs[0], i = (r = a == null ? void 0 : a.name) == null ? void 0 : r.trim();
    if (i) return `${i} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const Am = "#1a1d27", Nl = "#e8eaef", Tm = "#2a2f3d", Mm = 2e3, Em = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function Rm(e, t) {
  return e === !0 && t > 0;
}
function Pm(e, t) {
  const n = String(e.status || "").toLowerCase(), r = Ru(n), a = n === "paused", i = n === "awaiting_approval", o = t.hasClient && !!(e.runId && String(e.runId).trim()), l = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: o && r && !a && !i,
    resume: o && a,
    cancel: o && r,
    openChat: l || o,
    steer: o && r
  };
}
function Lm(e, t = Mm) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function mr(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function sa(e) {
  return `rgb(${mr(e.r)}, ${mr(e.g)}, ${mr(e.b)})`;
}
function Ft(e) {
  return Number.parseInt(e, 16);
}
function cr(e) {
  const t = String(e || "").trim().toLowerCase();
  if (!t) return null;
  if (t === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
  const n = t.match(/^#([0-9a-f]{3,8})$/);
  if (n) {
    const a = n[1];
    if (a.length === 3 || a.length === 4) {
      const i = Ft(a[0] + a[0]), o = Ft(a[1] + a[1]), l = Ft(a[2] + a[2]), c = a.length === 4 ? Ft(a[3] + a[3]) / 255 : 1;
      return { r: i, g: o, b: l, a: c };
    }
    return a.length === 6 || a.length === 8 ? {
      r: Ft(a.slice(0, 2)),
      g: Ft(a.slice(2, 4)),
      b: Ft(a.slice(4, 6)),
      a: a.length === 8 ? Ft(a.slice(6, 8)) / 255 : 1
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
function Um(e) {
  const t = (n) => {
    const r = mr(n) / 255;
    return r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * t(e.r) + 0.7152 * t(e.g) + 0.0722 * t(e.b);
}
function ki(e, t) {
  const n = e.a + t.a * (1 - e.a);
  if (n <= 0) return { r: t.r, g: t.g, b: t.b, a: 1 };
  const r = (a, i) => (a * e.a + i * t.a * (1 - e.a)) / n;
  return { r: r(e.r, t.r), g: r(e.g, t.g), b: r(e.b, t.b), a: 1 };
}
function $m(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function Bm(e) {
  return Um(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function Dm(e) {
  const t = cr(e.text) ?? cr(Nl), n = cr(e.surface), r = cr(e.border), a = n && n.a >= 0.92 ? { ...n, a: 1 } : Bm(t), i = n ? ki(n, a) : a, o = r && r.a >= 0.2 ? ki(r, i) : $m({ ...t }, i, 0.35);
  return {
    backgroundColor: sa(i),
    color: sa({ ...t }),
    borderColor: sa(o)
  };
}
function Om(e) {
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
  const r = t.defaultView, a = r ? r.getComputedStyle(n) : null, i = {
    surface: (a == null ? void 0 : a.backgroundColor) || Am,
    text: (a == null ? void 0 : a.color) || Nl,
    border: (a == null ? void 0 : a.borderTopColor) || Tm
  };
  return n.remove(), i;
}
function jm({
  run: e,
  busy: t,
  controls: n,
  onPause: r,
  onResume: a,
  onCancel: i,
  onOpen: o,
  onSteer: l
}) {
  var x, b, g;
  const [c, h] = I("steer"), [m, u] = I(""), y = m.trim().length > 0 && !t;
  return /* @__PURE__ */ d("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ d("div", { children: [
      /* @__PURE__ */ s("strong", { children: ((x = e.name) == null ? void 0 : x.trim()) || e.mission }),
      (b = e.name) != null && b.trim() && ((g = e.description) != null && g.trim()) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.description }) : null,
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.status }),
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null
    ] }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__subagents-actions", children: [
      n.openChat ? /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: t,
          onClick: o,
          children: "View chat"
        }
      ) : null,
      n.pause ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: r, children: "Pause" }) : null,
      n.resume ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: "Resume" }) : null,
      n.cancel ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: i, children: "Cancel" }) : null
    ] }),
    n.steer ? /* @__PURE__ */ d(
      "form",
      {
        className: "nexus-chat__subagents-steer",
        onSubmit: (w) => {
          w.preventDefault(), y && l(m, c).then((p) => {
            p && u("");
          });
        },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: Em.map((w) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: `nexus-chat__btn${c === w.value ? " nexus-chat__btn--primary" : ""}`,
              "aria-pressed": c === w.value,
              title: w.hint,
              disabled: t,
              onClick: () => h(w.value),
              children: w.label
            },
            w.value
          )) }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__subagents-compose", children: [
            /* @__PURE__ */ s(
              "input",
              {
                className: "nexus-chat__subagents-input",
                type: "text",
                value: m,
                maxLength: 2e3,
                placeholder: "Message the sub-agent…",
                "aria-label": "Message the sub-agent",
                disabled: t,
                onChange: (w) => u(w.target.value)
              }
            ),
            /* @__PURE__ */ s("button", { type: "submit", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: !y, children: "Send" })
          ] })
        ]
      }
    ) : null
  ] });
}
function ia(e) {
  return e instanceof Error ? e.message : String(e);
}
function Ni({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, a] = I(!1), [i, o] = I(null), [l, c] = I(null), h = G(null), m = G(null), u = Ac(), y = wm(n), x = (y == null ? void 0 : y.runs.length) ?? 0, b = Rm(r, x);
  if (ko(() => {
    const N = m.current, _ = h.current;
    if (!b || !N || !_) return;
    const v = Dm(Om(_));
    N.style.backgroundColor = v.backgroundColor, N.style.backgroundImage = "none", N.style.color = v.color, N.style.borderColor = v.borderColor;
  }, [b, x]), z(() => {
    if (!b) return;
    const N = (v) => {
      v.key === "Escape" && a(!1);
    }, _ = (v) => {
      const k = h.current;
      !k || k.contains(v.target) || a(!1);
    };
    return document.addEventListener("keydown", N), document.addEventListener("pointerdown", _), () => {
      document.removeEventListener("keydown", N), document.removeEventListener("pointerdown", _);
    };
  }, [b]), !y)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const g = async (N, _) => {
    if (!(!t || !_.runId)) {
      c(_.id), o(null);
      try {
        await N(t, { runId: _.runId, workloadId: _.runId });
      } catch (v) {
        o(ia(v));
      } finally {
        c(null);
      }
    }
  }, w = async (N) => {
    c(N.id), o(null);
    try {
      let _ = N.linkedConversationId || null;
      if (!_ && t && N.runId && (_ = (await Lu(t, { runId: N.runId, workloadId: N.runId })).linkedConversationId || null), !_) {
        o("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await Po(t, e, _);
      else {
        const v = await e.listMessages(_);
        e.rehydrateTurns(
          v.map((k) => ({
            id: k.id,
            role: String(k.role || "assistant"),
            content: String(k.content ?? k.text ?? "")
          })),
          { conversationId: _, detachStream: !0 }
        );
      }
      a(!1);
    } catch (_) {
      o(ia(_));
    } finally {
      c(null);
    }
  }, p = async (N, _, v) => {
    if (!t || !N.runId) return !1;
    const k = Lm(_);
    if (!k.ok)
      return o(k.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(N.id), o(null);
    try {
      return await Pu(t, {
        runId: N.runId,
        workloadId: N.runId,
        text: k.text,
        delivery: v
      }), !0;
    } catch (A) {
      return o(ia(A)), !1;
    } finally {
      c(null);
    }
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ref: h,
      className: `nexus-chat__subagents${b ? " nexus-chat__subagents--open" : ""}`,
      "data-nexus-surface": "subagents",
      "data-open": b ? "true" : "false",
      role: "region",
      "aria-label": "Sub-agents",
      children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: `nexus-chat__chip nexus-chat__chip--clickable${y.hasError ? " nexus-chat__chip--warn" : ""}`,
            "aria-expanded": b,
            "aria-controls": u,
            onClick: (N) => {
              N.preventDefault(), N.stopPropagation(), a((_) => !_);
            },
            children: Sm(y)
          }
        ),
        b ? /* @__PURE__ */ d(
          "div",
          {
            ref: m,
            id: u,
            className: "nexus-chat__subagents-overlay",
            role: "dialog",
            "aria-label": "Sub-agent details",
            children: [
              y.runs.map((N) => {
                const _ = Pm(N, { hasClient: !!t });
                return /* @__PURE__ */ s(
                  jm,
                  {
                    run: N,
                    busy: l === N.id,
                    controls: _,
                    onPause: () => void g(Bu, N),
                    onResume: () => void g($u, N),
                    onCancel: () => void g(Uu, N),
                    onOpen: () => void w(N),
                    onSteer: (v, k) => p(N, v, k)
                  },
                  N.id
                );
              }),
              i ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: i }) : null,
              /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => a(!1), children: "Close" })
            ]
          }
        ) : null
      ]
    }
  );
}
function Fm(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null || r == null ? null : Math.min(100, Math.max(0, Math.round(n / r * 100)));
}
function wi(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null && r == null ? "—" : r == null ? n != null && n > 0 ? `${n} tok` : "—" : `${n ?? 0} / ${r} tok`;
}
function dn({
  usage: e,
  compact: t = !1,
  title: n = "Context usage and prompt-cache hit rate"
}) {
  const r = Aa(e);
  return r.hasAny ? /* @__PURE__ */ d("span", { className: "nexus-chat__usage-bars", "data-nexus-usage-bars": "", title: n, children: [
    r.contextPct != null ? /* @__PURE__ */ d("span", { className: "nexus-chat__usage-bar", "data-nexus-usage-bar": "context", children: [
      /* @__PURE__ */ s("span", { className: "nexus-chat__usage-bar-label", children: "Context" }),
      /* @__PURE__ */ s(
        "span",
        {
          className: "nexus-chat__usage-bar-track",
          role: "progressbar",
          "aria-label": "Context window used",
          "aria-valuenow": r.contextPct,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          children: /* @__PURE__ */ s(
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
      t ? null : /* @__PURE__ */ s("span", { className: "nexus-chat__usage-bar-hint", children: r.contextLabel })
    ] }) : null,
    r.cachePct != null ? /* @__PURE__ */ d("span", { className: "nexus-chat__usage-bar", "data-nexus-usage-bar": "cache", children: [
      /* @__PURE__ */ s("span", { className: "nexus-chat__usage-bar-label", children: "Cache" }),
      /* @__PURE__ */ s(
        "span",
        {
          className: "nexus-chat__usage-bar-track",
          role: "progressbar",
          "aria-label": "Prompt cache hit rate",
          "aria-valuenow": r.cachePct,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          children: /* @__PURE__ */ s(
            "span",
            {
              className: "nexus-chat__usage-bar-fill nexus-chat__usage-bar-fill--cache",
              "data-nexus-usage-fill": "cache",
              style: { width: `${r.cachePct}%` }
            }
          )
        }
      ),
      /* @__PURE__ */ s("span", { className: "nexus-chat__usage-bar-value", children: r.cacheLabel })
    ] }) : null
  ] }) : r.contextLabel === "—" ? null : /* @__PURE__ */ s("span", { className: "nexus-chat__usage-bars", "data-nexus-usage-bars": "", title: n, children: /* @__PURE__ */ s("span", { className: "nexus-chat__usage-bar nexus-chat__usage-bar--text", children: r.contextLabel }) });
}
function wl(e, t) {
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
function qm({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: a,
  voiceCostCurrency: i
}) {
  const [o, l] = I(!1), [c, h] = I(null), [m, u] = I(!1), [y, x] = I(null), [b, g] = I([]), [w, p] = I(!1), [N, _] = I(null), [v, k] = I(null), [A, F] = I(!1), V = e == null ? void 0 : e.usage, U = e == null ? void 0 : e.credits, S = e == null ? void 0 : e.spendLimits, L = V == null ? void 0 : V.tokensUsed, R = V == null ? void 0 : V.maxContextTokens, D = Fm(L, R), $ = [];
  D != null && $.push(`${D}%`), $.push(wi(L, R));
  const T = ((V == null ? void 0 : V.displayCostMinor) ?? (V == null ? void 0 : V.costCents) ?? null ?? 0) + (a ?? 0);
  T > 0 && $.push(wl(T, (V == null ? void 0 : V.displayCurrency) ?? i ?? null)), (U == null ? void 0 : U.availableCents) != null && $.push(`bal ${(U.availableCents / 100).toFixed(2)}`), S != null && S.reached && $.push("limit reached");
  const W = r || (e == null ? void 0 : e.conversationId) || null, q = ie(async () => {
    if (!(!(n != null && n.send) || !W)) {
      u(!0), x(null);
      try {
        const K = await n.send("anx.communicate.conversations.context-details", {
          conversationId: W
        });
        h((K == null ? void 0 : K.responseObject) || (K == null ? void 0 : K.data) || null);
      } catch (K) {
        x(K instanceof Error ? K.message : "Failed to load context details");
      } finally {
        u(!1);
      }
    }
  }, [n, W]), le = ie(async () => {
    if (!(n != null && n.send) || !W) {
      g([]);
      return;
    }
    p(!0);
    try {
      const K = await n.send("anx.ai-agents.elevations.list", {
        conversationId: W,
        status: ["active", "pending"]
      }), ne = (K == null ? void 0 : K.responseObject) || (K == null ? void 0 : K.data) || [];
      g(Array.isArray(ne) ? ne : []);
    } catch {
      g([]);
    } finally {
      p(!1);
    }
  }, [n, W]);
  return z(() => {
    o && (q(), le());
  }, [o, q, le]), !e || !$.length ? null : /* @__PURE__ */ d(Ht, { children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => l(!0),
        title: "Context & cost",
        children: $.join(" · ")
      }
    ) }),
    o ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => l(!1), role: "presentation", children: /* @__PURE__ */ d(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context details",
        onClick: (K) => K.stopPropagation(),
        children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l(!1), children: "×" })
          ] }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__context-pct", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-pct-value", children: D == null ? "—" : `${D}%` }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: wi(L, R) }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(dn, { usage: V }) })
          ] }),
          m ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          y ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: y }) : null,
          c != null && c.toolCatalog ? /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Tool catalog" }),
            /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
              "Active packs: ",
              (c.toolCatalog.activePacks || []).length
            ] }),
            (c.toolCatalog.activePacks || []).map((K) => /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
              K.name,
              K.toolCount != null ? ` · ${K.toolCount} tools` : ""
            ] }, K.name))
          ] }) : null,
          c != null && c.memory ? /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Memory" }),
            /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
              c.memory.injectedTokens || 0,
              " / ",
              c.memory.budgetTokens ?? "∞",
              " tok"
            ] })
          ] }) : null,
          /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Active permissions" }),
            w ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading…" }) : null,
            !w && !b.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "None" }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-list", children: b.map((K) => /* @__PURE__ */ d("li", { children: [
              /* @__PURE__ */ d("span", { children: [
                (K.packs || []).join(", ") || "commands",
                " · ",
                K.status || "—"
              ] }),
              K.status === "active" ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: N === K.elevationId,
                  onClick: () => {
                    n != null && n.send && (_(K.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: K.elevationId }).then(() => le()).catch(
                      (ne) => x(ne instanceof Error ? ne.message : "Revoke failed")
                    ).finally(() => _(null)));
                  },
                  children: "Revoke"
                }
              ) : null
            ] }, K.elevationId)) })
          ] }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-actions", children: [
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__btn--primary",
                disabled: !W || A,
                onClick: () => {
                  W && (F(!0), k(null), t.compactConversation({ conversationId: W }).then(() => {
                    q();
                  }).catch((K) => {
                    k(K instanceof Error ? K.message : "Compact failed");
                  }).finally(() => F(!1)));
                },
                children: A ? "Compacting…" : "Compact"
              }
            ),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: m,
                onClick: () => {
                  q(), le();
                },
                children: "Refresh context"
              }
            )
          ] }),
          v ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: v }) : null
        ]
      }
    ) }) : null
  ] });
}
const oa = [
  { id: "brain", title: "Brain" },
  { id: "memory", title: "Memory" },
  { id: "automations", title: "Automations" },
  { id: "cost", title: "Cost" },
  { id: "proxy-key", title: "Proxy key" }
];
function Hm() {
  const [e, t] = I("brain"), n = oa.find((r) => r.id === e) || oa[0];
  return /* @__PURE__ */ d("div", { style: { display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }, children: [
    /* @__PURE__ */ s("nav", { className: "nexus-chat__admin-nav", "aria-label": "Admin", children: oa.map((r) => /* @__PURE__ */ s(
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
      /* @__PURE__ */ s("h2", { style: { marginTop: 0 }, children: n.title }),
      /* @__PURE__ */ d("p", { style: { color: "var(--nx-chat-muted)" }, children: [
        "Placeholder admin surface for ",
        n.title,
        ". Wire portal commands here when embedding in management UI."
      ] })
    ] })
  ] });
}
function Wm(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function Sl(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function Da(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function Al(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function Tl(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function Oa(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const zm = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function _e(e, t) {
  return `${zm}/${e}/${t}`;
}
function Ml(e) {
  return {
    deepseek: { label: "DeepSeek", color: "#4d6bfe", iconUrl: _e(e, "deepseek.png") },
    openai: { label: "OpenAI", color: "#10a37f", iconUrl: _e(e, "openai.png") },
    gpt: { label: "OpenAI", color: "#10a37f", iconUrl: _e(e, "openai.png") },
    anthropic: { label: "Anthropic", color: "#d4a27f", iconUrl: _e(e, "anthropic.png") },
    claude: { label: "Anthropic", color: "#d4a27f", iconUrl: _e(e, "claude.png") },
    google: { label: "Google", color: "#4285f4", iconUrl: _e(e, "gemini-color.png") },
    gemini: { label: "Google", color: "#4285f4", iconUrl: _e(e, "gemini-color.png") },
    "meta-llama": { label: "Meta", color: "#0668e1", iconUrl: _e(e, "meta-color.png") },
    meta: { label: "Meta", color: "#0668e1", iconUrl: _e(e, "meta-color.png") },
    llama: { label: "Meta", color: "#0668e1", iconUrl: _e(e, "meta-color.png") },
    mistralai: { label: "Mistral", color: "#ff7000", iconUrl: _e(e, "mistral.png") },
    mistral: { label: "Mistral", color: "#ff7000", iconUrl: _e(e, "mistral.png") },
    qwen: { label: "Qwen", color: "#615ced", iconUrl: _e(e, "qwen-color.png") },
    alibaba: { label: "Qwen", color: "#615ced", iconUrl: _e(e, "qwen-color.png") },
    xai: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: _e(e, "xai.png") },
    grok: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: _e(e, "grok.png") },
    cohere: { label: "Cohere", color: "#39594d", iconUrl: _e(e, "cohere-color.png") },
    perplexity: { label: "Perplexity", color: "#22b8cd", iconUrl: _e(e, "perplexity-color.png") },
    moonshot: { label: "Moonshot", color: "#161616", iconUrl: _e(e, "moonshot.png") },
    moonshotai: { label: "Moonshot", color: "#161616", iconUrl: _e(e, "moonshot.png") },
    amazon: { label: "Amazon", color: "#ff9900", iconUrl: _e(e, "aws.png") },
    aws: { label: "Amazon", color: "#ff9900", iconUrl: _e(e, "aws.png") },
    bedrock: { label: "Amazon", color: "#ff9900", iconUrl: _e(e, "bedrock.png") },
    azure: { label: "Azure", color: "#0078d4", iconUrl: _e(e, "azure.png") },
    azureai: { label: "Azure", color: "#0078d4", iconUrl: _e(e, "azureai.png") },
    microsoft: { label: "Microsoft", color: "#00a4ef", iconUrl: _e(e, "microsoft.png") },
    together: { label: "Together", color: "#0f6fff", iconUrl: _e(e, "together.png") },
    togethercomputer: { label: "Together", color: "#0f6fff", iconUrl: _e(e, "together.png") },
    fireworks: { label: "Fireworks", color: "#5019c5", iconUrl: _e(e, "fireworks.png") },
    "fireworks-ai": { label: "Fireworks", color: "#5019c5", iconUrl: _e(e, "fireworks.png") },
    huggingface: { label: "Hugging Face", color: "#ffd21e", iconUrl: _e(e, "huggingface.png") },
    nvidia: { label: "NVIDIA", color: "#76b900", iconUrl: _e(e, "nvidia-color.png") },
    openrouter: { label: "OpenRouter", color: "#6566f1", iconUrl: _e(e, "openrouter.png") }
  };
}
const Vm = Ml("dark"), Km = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function El(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function Si(e) {
  const t = El(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function Gm(e, t) {
  const n = El(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function Ym(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function Mr(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? Vm : Ml("light"), r = Oa(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), i = a && !Km.has(a) ? a : "";
  if (r) {
    const c = i || Si(e.modelId) || "model";
    return {
      prefix: c,
      label: i || c,
      color: "#8a96a3",
      iconUrl: r
    };
  }
  const o = i || Si(e.modelId);
  if (!o) return { prefix: "", label: "Model", color: "#8a96a3" };
  const l = n[o];
  return l ? { prefix: o, ...l } : { prefix: o, label: o, color: Ym(o) };
}
const Rl = "nexus-chat-model-recent", Pl = 5;
function _a() {
  try {
    const e = localStorage.getItem(Rl);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, Pl) : [];
  } catch {
    return [];
  }
}
function Jm(e) {
  const t = e.trim();
  if (!t) return _a();
  const n = [t, ..._a().filter((r) => r !== t)].slice(0, Pl);
  try {
    localStorage.setItem(Rl, JSON.stringify(n));
  } catch {
  }
  return n;
}
const Ll = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), Xm = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, Qm = /^\d{10,}-[a-z0-9]+$/i;
function vr(e) {
  const t = String(e ?? "").trim();
  return !!t && (Xm.test(t) || Qm.test(t));
}
function Er(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !Ll.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: Oa(e.iconUrl)
  };
}
const Zm = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function Ai(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function eg(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = Zm.exec(n);
  if (!r) return n;
  const a = r[2].trim();
  if (!a) return n;
  const i = Ai(r[1]);
  return !i || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map(Ai).filter(Boolean).includes(i) ? n : a;
}
function ja(e) {
  const t = String(e.label ?? "").trim(), n = t && !vr(t) ? t : "", r = Gm(e.externalModelId || e.id), a = n || (vr(r) ? "" : r), i = Mr(Er(e));
  return eg(a, i) || a;
}
function tg(e) {
  const t = String(e.externalModelId ?? "").trim();
  if (t) {
    if (t.includes("/")) return t;
    const r = String(e.providerId ?? "").trim().toLowerCase();
    return r && !Ll.has(r) ? `${r}/${t}` : t;
  }
  const n = String(e.id ?? "").trim().replace(/^static:/i, "").trim();
  return !n || n.includes("::") || vr(n) ? null : n;
}
function Ul(e) {
  const t = String(e.label ?? "").trim(), n = t && !vr(t) ? t : ja(e), r = tg(e), a = [];
  return n && a.push(n), r && r !== n && a.push(r), a.length ? a.join(`
`) : null;
}
function Fa(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function qa(e) {
  const t = Fa(e);
  if (t != null) {
    const a = Al(t);
    return a === "—" ? null : a === "free" ? "free" : `${a}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = Ou(ju(n));
  return r && r !== "–" ? r : Tl(n) || null;
}
function $l(e) {
  const t = [], n = (r, a, i) => {
    if (typeof i != "number" || !Number.isFinite(i)) return;
    const o = Al(i);
    if (o === "—") return;
    const l = o === "free" ? "free" : `${o}/M`;
    t.push({ key: r, label: a, text: l, tone: Da(i), value: i });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function Ha(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = Wm(e);
  return t === "—" ? null : t;
}
const Ti = {
  public_cloud: "Public cloud",
  managed_cloud: "Managed cloud",
  private_cloud: "Private cloud",
  edge_processing: "Edge"
};
function Bl(e, t) {
  const n = Array.isArray(e) ? e.map((a) => String(a)) : [];
  return [...new Set(n)].filter((a) => a in Ti).map((a) => {
    const i = Du[a] || a, o = Ti[a], l = !!(t != null && t.preferred && t.preferred === a);
    return {
      key: a,
      short: i,
      icon: a === "edge_processing" ? "☀" : void 0,
      label: l ? `${o} (preferred)` : o,
      preferred: l
    };
  });
}
function Sy(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in Gr).map((r) => ({
    key: r,
    short: Gr[r].short,
    label: Gr[r].label
  }));
}
function la(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function ng(e) {
  const t = e.costCurrency || "USD", n = [], r = la(e.inputPerM, t), a = la(e.outputPerM, t), i = la(e.cachedPerM, t);
  if (r && n.push(`In: ${r}`), a && n.push(`Out: ${a}`), i) {
    const c = e.cachedPerMSource === "derived";
    n.push(`Cached: ${i}${c ? " (est. 10% of input)" : ""}`);
  }
  const o = e.chatPriceCreditsPerMillion, l = Tl(o);
  return l && n.push(`Billing: ${l}`), {
    lines: n,
    hasUsd: !!(r || a || i),
    hasCredits: !!l
  };
}
function Dl(e) {
  const { lines: t } = ng(e);
  return t.length ? t.join(`
`) : null;
}
function _r({ models: e, value: t, loading: n, disabled: r, onChange: a }) {
  const i = G(null), [o, l] = I(!1), [c, h] = I(""), [m, u] = I({ left: 0, top: 0, width: 520 }), [y, x] = I(
    () => typeof localStorage > "u" ? [] : _a()
  ), b = ge(() => {
    const R = /* @__PURE__ */ new Map();
    for (const D of e) R.set(D.id, D);
    return R;
  }, [e]), g = ge(() => {
    const R = [];
    for (const D of y) {
      const $ = b.get(D);
      $ && R.push($);
    }
    return R.slice(0, 5);
  }, [y, b]), w = ge(() => {
    const R = c.trim().toLowerCase();
    return R ? e.filter((D) => `${D.id} ${D.label} ${D.externalModelId || ""} ${D.providerId || ""}`.toLowerCase().includes(R)) : e;
  }, [e, c]), p = t && b.get(t) || null, N = ie(() => {
    const R = i.current;
    if (!R) return;
    const D = R.getBoundingClientRect(), $ = Math.max(280, window.innerWidth - 16), M = Math.max(480, Math.round(D.width + 300)), T = Math.min(680, M, $);
    let W = D.right - T;
    W = Math.max(8, Math.min(W, window.innerWidth - T - 8));
    let q = D.bottom + 4;
    const le = 420;
    q + le > window.innerHeight - 8 && (q = Math.max(8, D.top - le - 4)), u({ left: W, top: q, width: T });
  }, []);
  z(() => {
    if (!o) return;
    N();
    function R($) {
      $.key === "Escape" && l(!1);
    }
    function D($) {
      var T;
      const M = document.getElementById("nexus-chat-model-menu");
      (T = i.current) != null && T.contains($.target) || M != null && M.contains($.target) || l(!1);
    }
    return window.addEventListener("keydown", R), window.addEventListener("mousedown", D), window.addEventListener("resize", N), () => {
      window.removeEventListener("keydown", R), window.removeEventListener("mousedown", D), window.removeEventListener("resize", N);
    };
  }, [o, N]);
  function _(R) {
    R && x(Jm(R)), a(R), l(!1), h("");
  }
  const v = n ? "Loading…" : e.length ? p ? ja(p) : "Agent default" : "No LLM catalog", k = p ? Mr(Er(p)) : null, A = p ? $l(p) : [], F = p && !A.length ? qa(p) : null, V = p ? Ha(p.intelligenceIndex) : null, U = p ? Ul(p) : null, S = p ? Dl(p) : null, L = p ? Bl(p.availableHostingTypes, { preferred: p.preferredHostingType }) : [];
  return /* @__PURE__ */ d("div", { className: "nexus-chat-model-picker", ref: i, children: [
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
          k ? /* @__PURE__ */ s(Ol, { provider: k }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-trigger-label", children: v }),
          A.length || F || V || L.length ? /* @__PURE__ */ d("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            L.length ? /* @__PURE__ */ s(jl, { badges: L }) : null,
            A.length || F ? /* @__PURE__ */ d("span", { className: "nexus-chat-model-price-col", title: S || "Catalog price", children: [
              A.map((R) => /* @__PURE__ */ d("span", { className: `nexus-chat-model-price ${R.tone}`, children: [
                /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: R.label }),
                " ",
                R.text
              ] }, R.key)),
              !A.length && F ? /* @__PURE__ */ s(
                "span",
                {
                  className: `nexus-chat-model-price ${Da(
                    (p ? Fa(p) : null) ?? (p == null ? void 0 : p.chatPriceCreditsPerMillion)
                  )}`,
                  children: F
                }
              ) : null
            ] }) : null,
            V ? /* @__PURE__ */ s("span", { className: `nexus-chat-model-intel ${Sl(p == null ? void 0 : p.intelligenceIndex)}`, title: "Intelligence score", children: V }) : null
          ] }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-caret", "aria-hidden": "true", children: "▾" })
        ]
      }
    ),
    o ? /* @__PURE__ */ d(
      "div",
      {
        id: "nexus-chat-model-menu",
        className: "nexus-chat-model-picker-menu",
        role: "listbox",
        style: { left: m.left, top: m.top, width: m.width },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat-model-picker-toolbar", children: /* @__PURE__ */ s(
            "input",
            {
              autoFocus: !0,
              type: "search",
              placeholder: "Filter models…",
              value: c,
              onChange: (R) => h(R.target.value)
            }
          ) }),
          g.length && !c.trim() ? /* @__PURE__ */ d("div", { className: "nexus-chat-model-picker-recent", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat-model-picker-section-label", children: "Recent" }),
            g.map((R) => /* @__PURE__ */ s(
              Mi,
              {
                model: R,
                active: R.id === t,
                onSelect: () => _(R.id)
              },
              `recent-${R.id}`
            ))
          ] }) : null,
          /* @__PURE__ */ d("div", { className: "nexus-chat-model-picker-list", children: [
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                role: "option",
                "aria-selected": !t,
                className: `nexus-chat-model-picker-row${t ? "" : " active"}`,
                onClick: () => _(null),
                children: /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-name", children: /* @__PURE__ */ s("strong", { children: "Agent default" }) })
              }
            ),
            w.map((R) => /* @__PURE__ */ s(Mi, { model: R, active: R.id === t, onSelect: () => _(R.id) }, R.id)),
            w.length ? null : /* @__PURE__ */ s("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function Ol({
  provider: e
}) {
  const [t, n] = I(!1), r = e.prefix ? `${e.label} (${e.prefix})` : e.label;
  if (e.iconUrl && !t)
    return /* @__PURE__ */ s(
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
  return /* @__PURE__ */ s(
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
function jl({ badges: e }) {
  return e.length ? /* @__PURE__ */ s("span", { className: "nexus-chat-model-hosting", role: "group", "aria-label": "Available hosting types", children: e.map((t) => /* @__PURE__ */ d(
    "span",
    {
      className: `nexus-chat-model-hosting-pill hosting-${t.key.replace(/_cloud$|_processing$/, "")}${t.preferred ? " is-preferred" : ""}`,
      title: t.label,
      "aria-label": t.label,
      children: [
        t.icon ? /* @__PURE__ */ s("span", { className: "nexus-chat-model-hosting-icon", "aria-hidden": "true", children: t.icon }) : null,
        t.short
      ]
    },
    t.key
  )) }) : null;
}
function Mi({
  model: e,
  active: t,
  onSelect: n
}) {
  const r = Mr(Er(e)), a = ja(e), i = Ul(e), o = $l(e), l = o.length ? null : qa(e), c = Ha(e.intelligenceIndex), h = Dl(e), m = Bl(e.availableHostingTypes, {
    preferred: e.preferredHostingType
  });
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      role: "option",
      "aria-selected": t,
      className: `nexus-chat-model-picker-row${t ? " active" : ""}`,
      title: i || void 0,
      "aria-label": i || void 0,
      onClick: n,
      children: [
        /* @__PURE__ */ d("span", { className: "nexus-chat-model-picker-name", children: [
          /* @__PURE__ */ s(Ol, { provider: r }),
          /* @__PURE__ */ s("strong", { children: a })
        ] }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-hosting", children: /* @__PURE__ */ s(jl, { badges: m }) }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-intel", children: c ? /* @__PURE__ */ s(
          "span",
          {
            className: `nexus-chat-model-intel ${Sl(e.intelligenceIndex)}`,
            title: "Intelligence score",
            children: c
          }
        ) : /* @__PURE__ */ s("span", { className: "nexus-chat-model-col-empty", title: "No intelligence score", children: "—" }) }),
        /* @__PURE__ */ d("span", { className: "nexus-chat-model-col nexus-chat-model-col-price", title: h || "Catalog price", children: [
          o.map((u) => /* @__PURE__ */ d("span", { className: `nexus-chat-model-price ${u.tone}`, children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: u.label }),
            " ",
            u.text
          ] }, u.key)),
          !o.length && l ? /* @__PURE__ */ s(
            "span",
            {
              className: `nexus-chat-model-price ${Da(Fa(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: l
            }
          ) : null
        ] })
      ]
    }
  );
}
const rg = 1e5, ag = 0.1;
function sg(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function ig(e) {
  const t = String(e || "").trim().toLowerCase().replace(/[^a-z_]/g, "");
  return t === "cache_read" || t === "token_in_cache_read" || t === "token_cache_read" || t === "cached_input" || t === "input_cache_read";
}
function xr(e) {
  const t = [e.costPricing, e.suggestedCostPricing], n = [];
  for (const r of t)
    if (Array.isArray(r))
      for (const a of r) a && typeof a == "object" && n.push(a);
    else r && typeof r == "object" && n.push(r);
  return n;
}
function Fl(e) {
  return typeof e != "number" || !Number.isFinite(e) ? null : e / rg * 1e6;
}
function xa(e, t) {
  const n = t === "input" ? "token_in" : "token_out";
  for (const a of xr(e)) {
    const i = t === "input" ? a.inputUsdPerMillion ?? a.input_per_m ?? a.inputPerMillion : a.outputUsdPerMillion ?? a.output_per_m ?? a.outputPerMillion;
    if (typeof i == "number" && Number.isFinite(i)) return i;
  }
  const r = t === "input" ? e.inputUsdPerMillion ?? e.input_per_m : e.outputUsdPerMillion ?? e.output_per_m;
  if (typeof r == "number" && Number.isFinite(r)) return r;
  for (const a of xr(e)) {
    if (sg(a.unit) !== n) continue;
    const i = Fl(a.unitPriceMillicents);
    if (i != null) return i;
  }
  return null;
}
function og(e) {
  const t = xr(e);
  for (const r of t) {
    if (!ig(r.unit)) continue;
    const a = Fl(r.unitPriceMillicents);
    if (a != null) return a;
    const i = r.cachedUsdPerMillion ?? r.cached_per_m ?? r.cacheReadUsdPerMillion ?? r.cache_read_per_m;
    if (typeof i == "number" && Number.isFinite(i)) return i;
  }
  for (const r of t) {
    const a = r.cachedUsdPerMillion ?? r.cached_per_m ?? r.cacheReadUsdPerMillion ?? r.cache_read_per_m;
    if (typeof a == "number" && Number.isFinite(a)) return a;
  }
  const n = e.cachedUsdPerMillion ?? e.cached_per_m;
  return typeof n == "number" && Number.isFinite(n) ? n : null;
}
function lg(e) {
  const t = og(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = xa(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * ag, source: "derived" };
}
function cg(e) {
  for (const t of xr(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function ug(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const dg = [
  "public_cloud",
  "managed_cloud",
  "private_cloud",
  "edge_processing"
], Ei = {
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
function Ia(e) {
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(dg), r = [];
  for (const a of t) {
    const i = String(a ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), o = Ei[i] || Ei[i.replace(/_cloud$/, "")];
    o && n.has(o) && !r.includes(o) && r.push(o);
  }
  return r;
}
function hg(e) {
  const t = Ia(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : Ia(e.preferredHostingType);
}
function ql(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((o) => String(o)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, a = Ia(
    e.preferredHostingType || e.hostingType
  )[0], i = lg(e);
  return {
    id: t,
    modelRef: typeof e.modelRef == "string" ? e.modelRef : void 0,
    label: String(e.catalogDisplayName || e.displayName || e.name || e.label || t),
    externalModelId: e.externalModelId != null ? String(e.externalModelId) : void 0,
    providerId: e.providerId != null ? String(e.providerId) : null,
    // http(s) URLs only — a `data:`/base64 payload is dropped here so it can
    // never ride into a picker list (and the row falls back to the letter badge).
    iconUrl: Oa(
      typeof e.iconUrl == "string" ? e.iconUrl : typeof e.providerIconUrl == "string" ? e.providerIconUrl : typeof e.logoUrl == "string" ? e.logoUrl : null
    ),
    intelligenceIndex: ug(e),
    inputPerM: xa(e, "input"),
    outputPerM: xa(e, "output"),
    cachedPerM: i.cachedPerM,
    cachedPerMSource: i.source,
    costCurrency: cg(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: a,
    availableHostingTypes: hg(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((o) => String(o)) : void 0
  };
}
function fg(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of [...t, ...e]) {
    const a = ql(r);
    if (!a) continue;
    const i = n.get(a.id);
    if (!i) {
      n.set(a.id, a);
      continue;
    }
    n.set(a.id, {
      ...i,
      ...a,
      intelligenceIndex: a.intelligenceIndex ?? i.intelligenceIndex,
      inputPerM: a.inputPerM ?? i.inputPerM,
      outputPerM: a.outputPerM ?? i.outputPerM,
      // An explicit catalog cache row outranks a value derived from input.
      cachedPerM: a.cachedPerMSource === "catalog" ? a.cachedPerM : a.cachedPerM ?? i.cachedPerM,
      cachedPerMSource: a.cachedPerMSource === "catalog" ? "catalog" : a.cachedPerMSource ?? i.cachedPerMSource,
      costCurrency: a.costCurrency || i.costCurrency,
      availableHostingTypes: Hl(
        i.availableHostingTypes,
        a.availableHostingTypes
      ),
      preferredHostingType: a.preferredHostingType || i.preferredHostingType,
      iconUrl: a.iconUrl || i.iconUrl,
      providerId: a.providerId || i.providerId,
      dataPolicyBadges: Wl(i.dataPolicyBadges, a.dataPolicyBadges)
    });
  }
  return [...n.values()].filter(
    (r) => Fu({
      capabilities: r.capabilities,
      category: r.category,
      externalModelId: r.externalModelId
    })
  );
}
function Hl(e, t) {
  const n = [...e];
  for (const r of t) n.includes(r) || n.push(r);
  return n;
}
function Wl(e, t) {
  const n = [];
  for (const r of [...e ?? [], ...t ?? []])
    r && !n.includes(r) && n.push(r);
  return n.length ? n : void 0;
}
const mg = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), Ri = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function zl(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), a = [t, n, r].filter(Boolean), i = [];
  for (const o of a)
    i.push(o), !o.startsWith("~") && !o.startsWith("openrouter/") && i.push(`openrouter/${o}`);
  return [...new Set(i)];
}
function gg(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), a = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", i = /* @__PURE__ */ new Set();
  for (const o of [n, a, r, t]) {
    for (const c of zl(o)) i.add(c);
    const l = String(o || "").trim();
    l && i.add(l);
  }
  return i;
}
function pg(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of [
      n.id,
      n.modelRef,
      n.externalModelId,
      String(n.modelRef || "").replace(/^static:/, ""),
      ...zl(n.externalModelId)
    ]) {
      const a = String(r || "").trim();
      a && !t.has(a) && t.set(a, n);
      const i = a.toLowerCase();
      i && !t.has(i) && t.set(i, n);
    }
  return t;
}
function yg(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function bg(e, t) {
  const n = String(
    e.inferenceCatalogModelId || (t == null ? void 0 : t.id) || e.catalogModelId || ""
  ).trim();
  if (n) return n;
  const r = String(e.externalModelId || (t == null ? void 0 : t.externalModelId) || "").trim();
  if (r) return r.replace(/^~/u, "").replace(/^openrouter\//iu, "");
  const a = String(e.modelKey || "").trim();
  if (a) return a;
  const i = String(e.id || e._id || e.modelId || "").trim();
  return (i.startsWith("private::") || i.startsWith("reseller::")) && i.split("::").slice(2).join("::") || i;
}
function vg(e) {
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
function _g(e, t) {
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
    availableHostingTypes: Hl(
      e.availableHostingTypes,
      t.availableHostingTypes
    ),
    dataPolicyBadges: Wl(e.dataPolicyBadges, t.dataPolicyBadges)
  };
}
function xg(e) {
  var i;
  const t = vg(e.entitlementsPayload || {}), n = fg(e.availableRows || [], e.catalogRows || []), r = pg(n), a = /* @__PURE__ */ new Map();
  for (const o of t) {
    const l = String(o.id || o._id || o.modelId || "").trim();
    if (!l) continue;
    const c = o.subscriptionId ? String(o.subscriptionId) : "", h = String(o.source || "").trim(), m = Array.isArray(o.routes) && o.routes.length > 0;
    if (!c && !m || h && !mg.has(h) && !l.startsWith("private::") && !l.startsWith("reseller::") && !m)
      continue;
    const u = yg(r, gg(o)), y = bg(o, u);
    if (!y) continue;
    const x = (u != null && u.id && Ri.test(String(u.id)) ? String(u.id) : null) || (o.inferenceCatalogModelId && Ri.test(String(o.inferenceCatalogModelId)) ? String(o.inferenceCatalogModelId) : null), b = x || (u == null ? void 0 : u.id) || y, g = x || (u != null && u.id ? u.id : b.startsWith("static:") ? b : `static:${b}`), w = Array.isArray(o.routes) ? o.routes : [], p = (i = w.find((v) => Array.isArray(v.pricing) && v.pricing.length)) == null ? void 0 : i.pricing, N = w.map((v) => v.hostingType || v.preferredHostingType).find((v) => typeof v == "string" && v), _ = ql({
      ...o,
      id: b,
      modelRef: g,
      displayName: (u == null ? void 0 : u.label) || o.name || o.displayName || y,
      name: (u == null ? void 0 : u.label) || o.name || o.displayName || y,
      category: o.category || (u == null ? void 0 : u.category) || "chat",
      capabilities: o.capabilities || (u == null ? void 0 : u.capabilities),
      externalModelId: o.externalModelId || (u == null ? void 0 : u.externalModelId) || y,
      preferredHostingType: o.preferredHostingType || N || (u == null ? void 0 : u.preferredHostingType),
      availableHostingTypes: o.availableHostingTypes || (u == null ? void 0 : u.availableHostingTypes),
      hostingType: o.hostingType || N || (u == null ? void 0 : u.preferredHostingType),
      dataPolicyBadges: o.dataPolicyBadges || (u == null ? void 0 : u.dataPolicyBadges),
      intelligenceIndex: o.intelligenceIndex ?? (u == null ? void 0 : u.intelligenceIndex),
      iconUrl: u == null ? void 0 : u.iconUrl,
      providerId: o.providerId || (u == null ? void 0 : u.providerId),
      providerIconUrl: u == null ? void 0 : u.iconUrl,
      costPricing: o.costPricing || p,
      suggestedCostPricing: o.suggestedCostPricing,
      chatPriceCreditsPerMillion: o.chatPriceCreditsPerMillion ?? (u == null ? void 0 : u.chatPriceCreditsPerMillion),
      visionSupported: o.visionSupported === !0 || (u == null ? void 0 : u.visionSupported) === !0,
      subscriptionId: c || void 0
    });
    _ && (_.modelRef = g, u ? a.set(b, _g(_, { ...u, id: b, modelRef: g })) : a.set(b, { ..._, id: b, modelRef: g }));
  }
  return [...a.values()];
}
function ur(e) {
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
function Pi(e) {
  return !(!e || typeof e != "object" || "ok" in e && e.ok === !1);
}
function Li(e) {
  return !e || typeof e != "object" ? !0 : e.ok !== !0;
}
function Ig(e) {
  if (e && typeof e == "object") {
    const t = e;
    if (typeof t.message == "string" && t.message.trim()) return t.message;
    if (typeof t.error == "string" && t.error.trim()) return t.error;
  }
  return "entitlements.list failed";
}
function Ui(e) {
  return Array.isArray(e.models) ? e.models : Array.isArray(e.items) ? e.items : [];
}
function Cg(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function kg(e, t) {
  const n = typeof (t == null ? void 0 : t.employeeId) == "string" ? t.employeeId.trim() : "", [r, a] = await Promise.all([
    e.send("anx.inference.models.available", {}),
    e.send("anx.inference.models.list", { publishedOnly: !1 })
  ]);
  let i = await e.send(
    "anx.ai-agents.entitlements.list",
    n ? { employeeId: n } : {}
  );
  if (n) {
    const y = ur(i);
    (Li(i) || !Cg(y)) && (i = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (Li(i))
    throw new Error(Ig(i));
  const o = Pi(r) ? Ui(ur(r)) : [], l = Pi(a) ? Ui(ur(a)) : [], c = ur(i), h = xg({
    availableRows: o,
    catalogRows: l,
    entitlementsPayload: c
  }), m = c.defaultModel ?? c.defaultModelId, u = typeof m == "string" && m.trim() ? m.trim() : null;
  return Object.assign(h, { defaultModelId: u });
}
function Ng(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((h) => h.id === n || h.modelRef === n), a = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, i = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, o = String(i).replace(/^static:/i, "");
  let l;
  a.test(o) ? l = o : String(i).startsWith("static:") ? l = String(i) : l = `static:${o}`;
  const c = { modelId: l };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const wg = Object.freeze({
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
}), Sg = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function Ag(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function Ca(e, t) {
  const n = Ag(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, wg) || "");
}
function $i(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${Sg}"></head><body>${t}</body></html>`;
}
function Tg(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return Ca(typeof n == "string" ? n : "", t.purify);
}
function Mg(e = {}) {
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
const Oe = Object.freeze({
  TEXT: "text",
  MARKDOWN: "markdown",
  HTML: "html",
  PDF: "pdf",
  IMAGE: "image",
  OFFICE_WORD: "office-word",
  OFFICE_SHEET: "office-sheet",
  OFFICE_SLIDE: "office-slide",
  OTHER: "other"
}), Eg = /^image\//, Rg = /^application\/pdf$/, Pg = /^(text\/html|application\/xhtml\+xml)$/, Lg = /^(text\/markdown|text\/x-markdown)$/, Ug = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, $g = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), Bg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), Dg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function Og(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return Eg.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? Oe.IMAGE : Rg.test(n) || /\.pdf$/i.test(r) ? Oe.PDF : Pg.test(n) || /\.html?$/i.test(r) ? Oe.HTML : Lg.test(n) || /\.md$/i.test(r) ? Oe.MARKDOWN : $g.has(n) || /\.(docx|doc|odt)$/i.test(r) ? Oe.OFFICE_WORD : Bg.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? Oe.TEXT : Oe.OFFICE_SHEET : Dg.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? Oe.OFFICE_SLIDE : Ug.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? Oe.TEXT : Oe.OTHER;
}
const ca = 2e5;
function jg(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function Fg(e) {
  const n = await (await import("./jszip.min-DN0gYE6Q.js").then((l) => l.j)).default.loadAsync(e), r = Object.keys(n.files).filter((l) => /^ppt\/slides\/slide\d+\.xml$/i.test(l)).sort((l, c) => {
    var u, y;
    const h = Number(((u = l.match(/slide(\d+)/i)) == null ? void 0 : u[1]) || 0), m = Number(((y = c.match(/slide(\d+)/i)) == null ? void 0 : y[1]) || 0);
    return h - m;
  }), a = [], i = Object.keys(n.files).filter((l) => l.startsWith("ppt/media/"));
  for (const l of i.slice(0, 12)) {
    const c = await n.file(l).async("blob");
    (c.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|emf|wmf)$/i.test(l)) && (/\.(png|jpe?g|gif|webp)$/i.test(l) || c.type.startsWith("image/")) && a.push(URL.createObjectURL(c));
  }
  const o = [];
  for (let l = 0; l < r.length; l += 1) {
    const c = r[l], h = await n.file(c).async("string"), m = jg(h);
    o.push({ index: l + 1, text: m, images: l === 0 ? a : [] });
  }
  return o;
}
async function qg(e, t) {
  const n = Og(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
  if (!r && n !== Oe.OTHER)
    return { kind: "other", downloadUrl: null, message: "No URL available for this file." };
  if (n === Oe.IMAGE && r)
    return { kind: "image", objectUrl: r };
  if (n === Oe.PDF && r)
    return { kind: "pdf", objectUrl: r };
  if (!r)
    return { kind: "other", downloadUrl: null, message: "No preview available." };
  const a = await fetch(r);
  if (!a.ok)
    throw new Error(`Failed to fetch file (${a.status})`);
  const i = await a.arrayBuffer();
  if (n === Oe.TEXT)
    return { kind: "text", text: new TextDecoder().decode(i).slice(0, ca) };
  if (n === Oe.MARKDOWN) {
    const o = new TextDecoder().decode(i).slice(0, ca);
    return { kind: "markdown", html: Tg(o, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === Oe.HTML) {
    const o = new TextDecoder().decode(i).slice(0, ca), l = Ca(o, t.purify);
    return { kind: "html", srcdoc: $i(l) };
  }
  if (n === Oe.OFFICE_WORD) {
    const o = await import("./index-aTRBWGVt.js").then((m) => m.i), c = await (o.default || o).convertToHtml({ arrayBuffer: i }), h = Ca((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: $i(h) };
  }
  if (n === Oe.OFFICE_SHEET) {
    const o = await import("./xlsx-sGWAEn_t.js"), l = o.read(i, { type: "array", cellDates: !0 }), c = l.SheetNames || [], h = c[0], m = h ? l.Sheets[h] : null, u = m ? o.utils.sheet_to_json(m, { header: 1, defval: "" }) : [], y = Mg({
      sheetName: h || "Sheet",
      rows: u,
      sheets: c.map((x) => ({ name: x }))
    });
    return {
      kind: "office-sheet",
      sheetName: y.sheetName,
      rows: y.rows,
      sheets: c
    };
  }
  if (n === Oe.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await Fg(i), downloadUrl: r };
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
function Hg(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function Wg({ preview: e, name: t }) {
  return e.kind === "image" ? /* @__PURE__ */ s("img", { className: "nexus-chat__viewer-img", src: e.objectUrl, alt: t }) : e.kind === "text" ? /* @__PURE__ */ s("pre", { className: "nexus-chat__viewer-pre", children: e.text }) : e.kind === "markdown" ? /* @__PURE__ */ s(
    "div",
    {
      className: "nexus-chat-markdown nexus-chat__viewer-md",
      dangerouslySetInnerHTML: { __html: e.html }
    }
  ) : e.kind === "html" || e.kind === "office-word" ? /* @__PURE__ */ s(
    "iframe",
    {
      className: "nexus-chat__viewer-iframe",
      title: t,
      sandbox: "",
      srcDoc: e.srcdoc
    }
  ) : e.kind === "office-sheet" ? /* @__PURE__ */ d("div", { className: "nexus-chat__viewer-sheet", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-sheet-name", children: e.sheetName }),
    /* @__PURE__ */ s("table", { children: /* @__PURE__ */ s("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ s("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((a, i) => /* @__PURE__ */ s("td", { children: Hg(a) }, i)) }, r)) }) })
  ] }) : e.kind === "office-slide" ? /* @__PURE__ */ d("div", { className: "nexus-chat__viewer-slides", children: [
    e.slides.map((n) => /* @__PURE__ */ d("div", { className: "nexus-chat__viewer-slide", children: [
      /* @__PURE__ */ d("strong", { children: [
        "Slide ",
        n.index
      ] }),
      n.text ? /* @__PURE__ */ s("p", { children: n.text }) : null,
      n.images.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__media-strip", children: n.images.map((r, a) => /* @__PURE__ */ s("img", { src: r, alt: `Slide ${n.index} image ${a + 1}` }, a)) }) : null
    ] }, n.index)),
    e.downloadUrl ? /* @__PURE__ */ s("a", { className: "nexus-chat__btn", href: e.downloadUrl, download: t, children: "Download" }) : null
  ] }) : e.kind === "pdf" ? /* @__PURE__ */ s("iframe", { className: "nexus-chat__viewer-iframe", title: t, src: e.objectUrl }) : /* @__PURE__ */ d("div", { className: "nexus-chat__viewer-other", children: [
    /* @__PURE__ */ s("p", { children: e.message }),
    e.downloadUrl ? /* @__PURE__ */ s("a", { className: "nexus-chat__btn", href: e.downloadUrl, download: t, children: "Download" }) : null
  ] });
}
function zg({ file: e }) {
  const [t, n] = I(null), [r, a] = I(null), [i, o] = I(!0);
  return z(() => {
    let l = !1;
    return o(!0), a(null), n(null), qg(e, {
      purify: Mo,
      parseMarkdown: (c) => Ta.parse(String(c || ""), { async: !1 })
    }).then((c) => {
      l || n(c);
    }).catch((c) => {
      l || a(c instanceof Error ? c.message : String(c));
    }).finally(() => {
      l || o(!1);
    }), () => {
      l = !0;
    };
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), i ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ s(Wg, { preview: t, name: e.name }) : null;
}
function Bi({ tabs: e, activeTabId: t, onSelectTab: n, onCloseTab: r }) {
  if (!e.length) return null;
  const a = e.find((i) => i.tabId === t) || e[0];
  return /* @__PURE__ */ d("aside", { className: "nexus-chat__viewer", "aria-label": "File viewer", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-tabs", children: e.map((i) => /* @__PURE__ */ d(
      "div",
      {
        className: `nexus-chat__viewer-tab${i.tabId === a.tabId ? " nexus-chat__viewer-tab--active" : ""}`,
        children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__viewer-tab-btn", onClick: () => n(i.tabId), children: i.name }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__viewer-tab-close",
              "aria-label": `Close ${i.name}`,
              onClick: () => r(i.tabId),
              children: "×"
            }
          )
        ]
      },
      i.tabId
    )) }),
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ s(zg, { file: a }, a.tabId) })
  ] });
}
function ua(e, t) {
  if (!e) return t;
  const n = e.error;
  return typeof e.message == "string" && e.message || (n == null ? void 0 : n.message) || t;
}
function Vg({
  open: e,
  client: t,
  conversationId: n,
  workspace: r,
  loading: a,
  busy: i,
  error: o,
  onClose: l,
  onChanged: c,
  onError: h,
  onOpenItem: m,
  onUpload: u
}) {
  if (!e) return null;
  const y = async () => {
    if (!(t != null && t.send)) return;
    if (r) {
      c();
      return;
    }
    const g = await t.send("anx.workspace.create", {
      name: "Chat workspace",
      conversationId: n || void 0
    });
    if ((g == null ? void 0 : g.ok) === !1) {
      h(ua(g, "Failed to create workspace"));
      return;
    }
    c();
  }, x = async (g) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const w = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: g.id
    });
    if ((w == null ? void 0 : w.ok) === !1) {
      h(ua(w, "Failed to remove item"));
      return;
    }
    c();
  }, b = async () => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const g = await t.send("anx.workspace.unlink", {
      workspaceId: r.id,
      conversationId: n || void 0
    });
    if ((g == null ? void 0 : g.ok) === !1) {
      h(ua(g, "Failed to unlink workspace"));
      return;
    }
    c();
  };
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: l, role: "presentation", children: /* @__PURE__ */ d(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__workspace-popup",
      role: "dialog",
      "aria-label": "Workspace",
      onClick: (g) => g.stopPropagation(),
      children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ s("strong", { children: "Workspace" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: l, children: "×" })
        ] }),
        a ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading…" }) : null,
        o ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: o }) : null,
        !a && !r ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "No workspace linked to this conversation." }) : null,
        r ? /* @__PURE__ */ d("div", { children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__workspace-popup-head", children: [
            /* @__PURE__ */ d("div", { children: [
              /* @__PURE__ */ s("div", { children: r.name || "Chat workspace" }),
              /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
                (r.items || []).length,
                " item",
                (r.items || []).length === 1 ? "" : "s"
              ] })
            ] }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: i, onClick: () => void b(), children: "Unlink" })
          ] }),
          /* @__PURE__ */ s("ul", { className: "nexus-chat__workspace-list", children: (r.items || []).map((g) => /* @__PURE__ */ d("li", { children: [
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => m(g), children: g.label || g.fileId || g.id }),
            /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: g.mimeType || "—" }),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: i,
                onClick: () => void x(g),
                children: "Remove"
              }
            )
          ] }, g.id)) })
        ] }) : null,
        /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: i, onClick: u, children: "Upload" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: i,
              onClick: () => void y(),
              children: r ? "Refresh" : "Create workspace"
            }
          )
        ] })
      ]
    }
  ) });
}
function Di({
  card: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = I(null), [i, o] = I(!1), l = async (c) => {
    o(!0), a(null);
    try {
      const h = await c();
      if (!h.ok) {
        a(h.message || "Failed to resume");
        return;
      }
      n();
    } catch (h) {
      a(h instanceof Error ? h.message : String(h));
    } finally {
      o(!1);
    }
  };
  return e.kind === "approval" ? /* @__PURE__ */ s(
    Kg,
    {
      card: e,
      busy: i,
      error: r,
      onApprove: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ s(
    Yg,
    {
      card: e,
      busy: i,
      error: r,
      onAllow: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ s(
    Gg,
    {
      card: e,
      busy: i,
      error: r,
      onApprove: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ s(
    Jg,
    {
      card: e,
      busy: i,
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
function Kg({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onContinueAgent: a,
  onDeny: i
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Plan-mode write approval", children: [
    /* @__PURE__ */ s("strong", { children: "Approval needed" }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
      /* @__PURE__ */ s("code", { children: e.command }),
      e.mutationClass ? ` · ${e.mutationClass}` : "",
      e.mode ? ` · ${Mn(e.mode)} mode` : ""
    ] }),
    /* @__PURE__ */ s("pre", { className: "nexus-chat__viewer-pre nexus-chat__grant-args", children: JSON.stringify(e.preview ?? e.arguments, null, 2) }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: "Approve" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: "Continue in Agent mode" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: i, children: "Decline" })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function Gg({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDecline: a
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Mode switch request", children: [
    /* @__PURE__ */ s("strong", { children: "Switch mode?" }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
      Mn(e.from),
      " → ",
      Mn(e.to)
    ] }),
    e.reason ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.reason }) : null,
    e.planRef ? /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
      "Plan: ",
      e.planRef
    ] }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ d("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: [
        "Switch to ",
        Mn(e.to)
      ] }),
      /* @__PURE__ */ d("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: [
        "Stay in ",
        Mn(e.from)
      ] })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function Yg({
  card: e,
  busy: t,
  error: n,
  onAllow: r,
  onDeny: a
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Organisation consent", children: [
    /* @__PURE__ */ s("strong", { children: "Use this organisation in this chat?" }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
      e.agentName ? `${e.agentName} would use ` : "",
      e.orgName || "this linked organisation",
      " here."
    ] }),
    e.reason ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.reason }) : null,
    /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Only this chat is affected. Access still follows your org permissions." }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: "Use in this chat" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: "Not now" })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function Jg({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDeny: a
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Client tool approval", children: [
    /* @__PURE__ */ s("strong", { children: "Client tool needs approval" }),
    /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.name }),
    /* @__PURE__ */ s("pre", { className: "nexus-chat__viewer-pre nexus-chat__grant-args", children: JSON.stringify(e.arguments, null, 2) }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: "Run" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: "Deny" })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
const Xg = [
  { id: "user", label: "Just me" },
  { id: "org", label: "My organization" },
  { id: "agent", label: "This agent" }
];
function Oi(e) {
  return {
    title: e.title || "Active plan",
    status: e.status,
    todos: e.todos
  };
}
function ji({
  question: e,
  chat: t,
  conversationId: n,
  onAnswered: r
}) {
  const [a, i] = I([]), [o, l] = I(""), [c, h] = I(!1), [m, u] = I(null), [y, x] = I(e.rememberDecision === !0), [b, g] = I("user"), [w, p] = I(""), N = (k) => {
    i((A) => e.multiSelect ? A.includes(k) ? A.filter((F) => F !== k) : [...A, k] : A.includes(k) ? [] : [k]);
  }, _ = a.length > 0 || o.trim().length > 0, v = async () => {
    if (_) {
      h(!0), u(null);
      try {
        const k = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: o.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: y, scope: b, why: w.trim() || null } } : {}
        });
        if (k && typeof k == "object" && "ok" in k && k.ok === !1) {
          u(k.message || "Failed to send answer");
          return;
        }
        r == null || r();
      } catch (k) {
        u(k instanceof Error ? k.message : String(k));
      } finally {
        h(!1);
      }
    }
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card nexus-ask-choice", role: "region", "aria-label": "Agent question", children: [
    /* @__PURE__ */ s("strong", { children: e.question }),
    e.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.summary }) : null,
    /* @__PURE__ */ s("div", { className: "nexus-ask-choice__options", children: e.options.map((k) => /* @__PURE__ */ d("label", { className: "nexus-ask-choice__option", children: [
      /* @__PURE__ */ s(
        "input",
        {
          type: e.multiSelect ? "checkbox" : "radio",
          name: `ask-${e.questionId}`,
          checked: a.includes(k.id),
          disabled: c,
          onChange: () => N(k.id)
        }
      ),
      " ",
      k.label,
      k.recommended ? /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: " (recommended)" }) : null,
      k.description ? /* @__PURE__ */ d("span", { className: "nexus-chat__muted", children: [
        " — ",
        k.description
      ] }) : null
    ] }, k.id)) }),
    /* @__PURE__ */ s(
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
        /* @__PURE__ */ s(
          "input",
          {
            type: "checkbox",
            checked: y,
            disabled: c,
            onChange: (k) => x(k.target.checked)
          }
        ),
        " ",
        "Remember this decision"
      ] }),
      y ? /* @__PURE__ */ d("div", { className: "nexus-ask-choice__persist-details", children: [
        /* @__PURE__ */ d("label", { className: "nexus-ask-choice__persist-scope", children: [
          "Store it for:",
          " ",
          /* @__PURE__ */ s(
            "select",
            {
              value: b,
              disabled: c,
              onChange: (k) => g(k.target.value),
              children: Xg.map((k) => /* @__PURE__ */ s("option", { value: k.id, children: k.label }, k.id))
            }
          )
        ] }),
        /* @__PURE__ */ s(
          "input",
          {
            className: "nexus-ask-choice__persist-why",
            type: "text",
            placeholder: "Why? (optional context for the decision)",
            "aria-label": "Why remember this decision",
            value: w,
            disabled: c,
            onChange: (k) => p(k.target.value)
          }
        )
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ s("div", { className: "nexus-chat__grant-actions", children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__btn--primary",
        disabled: c || !_,
        onClick: () => void v(),
        children: "Send"
      }
    ) }),
    m ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: m }) : null
  ] });
}
function Fi({
  plan: e
}) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__plan-card", role: "region", "aria-label": "Active plan", children: [
    /* @__PURE__ */ d("div", { className: "nexus-chat__plan-head", children: [
      /* @__PURE__ */ s("strong", { children: e.title }),
      /* @__PURE__ */ d("span", { className: "nexus-chat__muted", children: [
        e.status || "active",
        " · ",
        qu(e.todos).label
      ] })
    ] }),
    e.description ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.description }) : null,
    /* @__PURE__ */ s("ul", { className: "nexus-chat__plan-todos", children: e.todos.map((t) => /* @__PURE__ */ d("li", { className: `nexus-chat__plan-todo nexus-chat__plan-todo--${t.status}`, children: [
      t.status === "done" ? "✓" : t.status === "cancelled" ? "✕" : t.status === "in_progress" ? "▸" : "○",
      " ",
      t.text
    ] }, t.index)) })
  ] });
}
function qi({
  request: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = I(null), [i, o] = I(!1), l = async (c) => {
    o(!0), a(null);
    try {
      if (c) {
        const m = await t.approveClientTool({
          callId: e.callId,
          conversationId: e.conversationId || void 0
        });
        if (m.ok) {
          n();
          return;
        }
        if (m.code !== "NO_CLIENT_TOOL_HANDLER" && m.code !== "NO_PAUSED_CLIENT_TOOL") {
          a(m.message || "Failed to run client tool");
          return;
        }
      }
      const h = await t.resumeClientTool({
        callId: e.callId,
        conversationId: e.conversationId || void 0,
        result: c ? { ok: !0, granted: !0, name: e.name, arguments: e.arguments } : { ok: !1, granted: !1, error: "User denied client tool" }
      });
      if (!h.ok) {
        a(h.message || "Failed to resume client tool");
        return;
      }
      n();
    } catch (h) {
      a(h instanceof Error ? h.message : String(h));
    } finally {
      o(!1);
    }
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Client tool grant", children: [
    /* @__PURE__ */ s("strong", { children: "Client tool request" }),
    /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.name }),
    /* @__PURE__ */ s("pre", { className: "nexus-chat__viewer-pre nexus-chat__grant-args", children: JSON.stringify(e.arguments, null, 2) }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: i,
          onClick: () => void l(!0),
          children: "Grant"
        }
      ),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: i, onClick: () => void l(!1), children: "Deny" })
    ] }),
    r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : null
  ] });
}
function Hi(e) {
  var a, i;
  if (!e || typeof e != "object") return !1;
  const t = e;
  if ([t.code, t.kind, (a = t.error) == null ? void 0 : a.code, ...(t.errorObjects || []).map((o) => o == null ? void 0 : o.code)].some((o) => o === "APP_ACCESS_FORBIDDEN" || o === "APP_COMMAND_FORBIDDEN")) return !0;
  const r = [t.message, (i = t.error) == null ? void 0 : i.message, ...(t.errorObjects || []).map((o) => o == null ? void 0 : o.message)].filter(Boolean).join(" ");
  return /APP_ACCESS_FORBIDDEN|not available to app identities|OAuth2 app grant/i.test(r);
}
function Wi(e) {
  const { grantId: t, decision: n, selectedScope: r = null, transport: a = "command" } = e, i = n !== "deny_once" && r ? { scope: r } : {};
  return a === "client-tool-result" ? {
    command: "anx.communicate.client-tool.result",
    payload: { result: { approved: n === "allow_once" || n === "allow_always", decision: n, grantId: t, ...i } }
  } : {
    command: "anx.security.data-access.respond",
    payload: { grantId: t, decision: n, ...i }
  };
}
function zi({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  dataAccessTransport: a = "command",
  onResponded: i,
  onSca: o
}) {
  var g;
  const [l, c] = I(null), [h, m] = I(!1), [u, y] = I(
    (g = e.scopeChoices) != null && g[0] ? `${e.scopeChoices[0].kind}:${e.scopeChoices[0].id}` : ""
  ), x = async (w, p) => {
    var k;
    const _ = Wi({
      grantId: e.grantId,
      decision: w,
      selectedScope: p,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const A = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: _
      });
      if (A.ok) {
        i();
        return;
      }
      c(A.message || "Failed to record decision");
      return;
    }
    const v = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: _
    }));
    if (v && v.ok === !1) {
      c(((k = v.error) == null ? void 0 : k.message) || v.message || "Failed to record decision");
      return;
    }
    i();
  }, b = async (w) => {
    var _;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    m(!0), c(null);
    const p = (e.scopeChoices || []).find((v) => `${v.kind}:${v.id}` === u), N = p && !p.isLeaf ? { kind: p.kind, id: p.id } : null;
    try {
      if (a === "client-tool-result") {
        await x(w, N);
        return;
      }
      if (!(t != null && t.send)) {
        i();
        return;
      }
      const v = Wi({
        grantId: e.grantId,
        decision: w,
        selectedScope: N,
        transport: "command"
      }), k = await t.send(v.command, v.payload);
      if ((k == null ? void 0 : k.kind) === "sca_required" || (k == null ? void 0 : k.responseCode) === 202) {
        o == null || o({
          authRequestId: k.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((k == null ? void 0 : k.ok) === !1) {
        if (Hi(k)) {
          await x(w, N);
          return;
        }
        c(((_ = k.error) == null ? void 0 : _.message) || k.message || "Failed to record decision");
        return;
      }
      i();
    } catch (v) {
      if (Hi(v))
        try {
          await x(
            w,
            p && !p.isLeaf ? { kind: p.kind, id: p.id } : null
          );
          return;
        } catch (k) {
          c(k instanceof Error ? k.message : String(k));
          return;
        }
      c(v instanceof Error ? v.message : String(v));
    } finally {
      m(!1);
    }
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Data access approval", children: [
    /* @__PURE__ */ s("strong", { children: "Data access required" }),
    /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.message }),
    (e.scopeChoices || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__grant-scopes", children: (e.scopeChoices || []).map((w) => {
      const p = `${w.kind}:${w.id}`;
      return /* @__PURE__ */ d("label", { children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "radio",
            name: "data-access-scope",
            checked: u === p,
            onChange: () => y(p)
          }
        ),
        " ",
        w.label
      ] }, p);
    }) }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: h, onClick: () => void b("allow_once"), children: "Once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: h, onClick: () => void b("allow_always"), children: "Always" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: h, onClick: () => void b("deny_once"), children: "Deny once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: h, onClick: () => void b("deny_always"), children: "Never" })
    ] }),
    l ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: l }) : null
  ] });
}
function Qg(e) {
  return [...e.commandNames || [], ...e.command ? [e.command] : []].filter((t, n, r) => t.trim() && r.indexOf(t) === n).slice(0, 6);
}
function Vi(e) {
  return !!(e.requiredOnboardingType && !e.onboardingSatisfied);
}
async function Ki(e, t, n) {
  var i, o, l, c, h, m, u;
  if (!(e != null && e.send)) return { kind: "ok" };
  const r = await e.send("anx.ai-agents.elevations.respond", {
    elevationId: t,
    decision: n
  });
  if ((r == null ? void 0 : r.kind) === "sca_required" || (r == null ? void 0 : r.responseCode) === 202)
    return { kind: "sca", authRequestId: r.authRequestId ?? null };
  if (!((r == null ? void 0 : r.ok) === !0 || (r == null ? void 0 : r.kind) === "ok" || (r == null ? void 0 : r.responseCode) === 200 || ((i = r == null ? void 0 : r.response) == null ? void 0 : i.responseCode) === 200)) {
    const y = ((o = r == null ? void 0 : r.error) == null ? void 0 : o.message) || ((c = (l = r == null ? void 0 : r.errorObjects) == null ? void 0 : l[0]) == null ? void 0 : c.message) || ((u = (m = (h = r == null ? void 0 : r.response) == null ? void 0 : h.errorObjects) == null ? void 0 : m[0]) == null ? void 0 : u.message) || (r == null ? void 0 : r.message) || "Failed to record decision";
    return n !== "deny" && /in status 'active'/.test(y) ? { kind: "ok" } : { kind: "error", message: y };
  }
  return { kind: "ok" };
}
async function Gi(e, t) {
  const n = String(t.callId || "").trim();
  return !(e != null && e.resumeClientTool) || !n ? { ok: !0 } : e.resumeClientTool({
    callId: n,
    conversationId: t.conversationId || void 0,
    result: { approved: t.decision !== "deny", decision: t.decision }
  });
}
function Vl({
  prompts: e,
  client: t,
  chat: n,
  conversationId: r,
  onChange: a,
  onSca: i
}) {
  const [o, l] = I(null), [c, h] = I(null), [m, u] = I(!1);
  if (!e.length) return null;
  const y = e.filter((p) => p.elevationId && !Vi(p)), x = async (p, N) => {
    const _ = String(p.elevationId || "").trim();
    if (!_) {
      l("Missing elevationId");
      return;
    }
    h(_), l(null);
    try {
      const v = await Ki(t, _, N);
      if (v.kind === "sca") {
        i == null || i({
          authRequestId: v.authRequestId,
          command: "anx.ai-agents.elevations.respond"
        });
        return;
      }
      if (v.kind === "error") {
        l(v.message);
        return;
      }
      a(e.filter((k) => k.elevationId !== _)), await Gi(n, {
        callId: p.callId,
        conversationId: p.conversationId ?? r,
        decision: N
      });
    } catch (v) {
      l(v instanceof Error ? v.message : String(v));
    } finally {
      h(null);
    }
  }, b = async (p) => {
    if (!y.length) return;
    u(!0), l(null);
    const N = [...e], _ = [], v = /* @__PURE__ */ new Set();
    let k;
    try {
      for (const A of y) {
        const F = String(A.elevationId || "").trim();
        if (!F) continue;
        const V = await Ki(t, F, p);
        if (V.kind === "sca") {
          i == null || i({
            authRequestId: V.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (V.kind === "error") {
          _.push(`${A.pack || F}: ${V.message}`);
          continue;
        }
        const U = N.findIndex((L) => L.elevationId === F);
        U >= 0 && N.splice(U, 1);
        const S = String(A.callId || "").trim();
        S && (v.add(S), k = k ?? A.conversationId);
      }
      a(N), _.length && l(_[0]);
      for (const A of v)
        await Gi(n, {
          callId: A,
          conversationId: k ?? r,
          decision: p
        });
    } catch (A) {
      l(A instanceof Error ? A.message : String(A));
    } finally {
      u(!1);
    }
  }, g = m || c != null, w = e.length > 1;
  return /* @__PURE__ */ d("div", { className: "nexus-chat__elevation-dock", role: "region", "aria-label": "Permission elevation", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__elevation-head", children: /* @__PURE__ */ s("strong", { children: w ? `Permissions needed (${e.length})` : "Permission needed" }) }),
    w && y.length > 1 ? /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          disabled: g,
          onClick: () => void b("deny"),
          children: "Deny all"
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: g,
          onClick: () => void b("allow_session"),
          children: "Allow all for conversation"
        }
      )
    ] }) : null,
    /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-items", children: e.map((p) => {
      const N = String(p.elevationId || ""), _ = Vi(p), v = Qg(p), k = c === N || m;
      return /* @__PURE__ */ d("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__elevation-item-head", children: [
          p.pack ? /* @__PURE__ */ s("span", { className: "nexus-chat__elevation-pack", children: p.pack }) : null,
          /* @__PURE__ */ s("p", { className: "nexus-chat__elevation-reason", children: p.reason || p.message || "This action needs your approval before the agent can continue." })
        ] }),
        v.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-commands", children: v.map((A) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ s("code", { children: A }) }, A)) }) : null,
        _ ? /* @__PURE__ */ d("div", { className: "nexus-chat__error", children: [
          "Complete ",
          p.requiredOnboardingType,
          " onboarding before granting this permission."
        ] }) : /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: k,
              onClick: () => void x(p, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: k,
              onClick: () => void x(p, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: k,
              onClick: () => void x(p, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: k,
              onClick: () => void x(p, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        _ ? null : /* @__PURE__ */ d("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ s("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, N || v[0] || p.pack || "elevation");
    }) }),
    o ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: Zg(o) }) : null
  ] });
}
function Ay({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  onResponded: a,
  onSca: i
}) {
  return /* @__PURE__ */ s(
    Vl,
    {
      prompts: [e],
      client: t,
      chat: n,
      conversationId: r,
      onChange: (o) => {
        o.length || a();
      },
      onSca: i
    }
  );
}
function Zg(e) {
  return e === "COMMAND_NOT_ALLOWED" || e.includes("COMMAND_NOT_ALLOWED") ? "This app cannot record that decision yet." : /OAuth2 app grant|APP_COMMAND_FORBIDDEN/i.test(e) ? "Sign in again so this app can approve agent permissions." : e;
}
function Yi({
  info: e
}) {
  return e ? /* @__PURE__ */ d("div", { className: "nexus-chat__sca-banner", role: "status", children: [
    /* @__PURE__ */ s("strong", { children: "Approve in the ANX app" }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
      "Strong customer authentication is required for ",
      /* @__PURE__ */ s("code", { children: e.command }),
      e.authRequestId ? ` (${e.authRequestId})` : "",
      ". This is not a success — complete SCA, then retry."
    ] })
  ] }) : null;
}
function ep(e) {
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
function Kl(e) {
  if (!Array.isArray(e) || !e.length) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (String(r.status || "").toLowerCase() !== "pending") continue;
    const a = ep(r);
    !(a != null && a.elevationId) || n.has(a.elevationId) || (n.add(a.elevationId), t.push(a));
  }
  return t;
}
function Ty(e) {
  return Kl(e)[0] || null;
}
function Ji(e, t = {}) {
  const n = Array.isArray(e) ? e : [], r = t.conversationId || null, a = t.callId || null;
  return n.map((i) => ({
    ...i,
    conversationId: i.conversationId ?? r,
    callId: i.callId ?? a
  }));
}
function tp(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  if (t.ok === !1) return [];
  const n = t.responseObject ?? t.data;
  return Array.isArray(n) ? n : [];
}
function Xi(e, t) {
  if (!t) return [...e];
  const n = String(t.elevationId || "").trim();
  if (!n) return [...e];
  const r = { ...t, elevationId: n }, a = e.findIndex((o) => o.elevationId === n);
  if (a < 0) return [...e, r];
  const i = [...e];
  return i[a] = { ...i[a], ...r }, i;
}
function My(e, t) {
  const n = String(t || "").trim();
  return n ? e.filter((r) => r.elevationId !== n) : [...e];
}
function Qi(e) {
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
const Zi = Sa("nexus-chat-react");
function eo(e) {
  if (!e || typeof e != "object") return [];
  const t = e, n = t.responseObject ?? t.data ?? t;
  if (Array.isArray(n)) return n;
  if (n && typeof n == "object") {
    const r = n.items || n.assets;
    if (Array.isArray(r)) return r;
  }
  return [];
}
function np(e) {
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
function rp({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: a }) {
  var $;
  const [i, o] = I([]), [l, c] = I("me"), [h, m] = I({ v: 1 }), [u, y] = I([]), [x, b] = I(null), [g, w] = I(null), [p, N] = I(null), [_, v] = I(!1), [k, A] = I(null), F = ge(
    () => [{ kind: "me", id: "me", label: "Me" }, ...i],
    [i]
  ), V = ie(async () => {
    if (n != null && n.send)
      try {
        const M = await n.send("anx.ai-agents.virtual-employees.list", {}), T = eo(M);
        o(
          T.map((W) => {
            if (!W || typeof W != "object") return null;
            const q = W, le = String(q.id || q._id || q.virtualEmployeeId || "");
            if (!le) return null;
            const K = String(q.displayName || q.name || le);
            return { kind: "agent", id: le, label: K };
          }).filter((W) => !!W)
        );
      } catch {
        o([]);
      }
  }, [n]), U = ie(async () => {
    if (n != null && n.send) {
      b(null);
      try {
        const M = await n.send("anx.inference.avatar-assets.list", {}), T = eo(M).map(np).filter((q) => !!q), W = a || null;
        y(
          T.filter(
            (q) => q.visibility === "public" && q.validationStatus === "verified" ? !0 : W != null && q.ownerId === W
          )
        );
      } catch (M) {
        b(
          M instanceof Error ? M.message : "Avatar catalog unavailable (commands may not be deployed yet)."
        ), y([]);
      }
    }
  }, [n, a]);
  if (z(() => {
    e && (V(), U());
  }, [e, V, U]), z(() => {
    const M = Zi.get(l) || { v: 1 };
    m(gr(M, { v: 1 })), w(null), N(null);
  }, [l]), !e) return null;
  const S = (M) => {
    m((T) => gr(T, { ...M, v: 1 }));
  }, L = async () => {
    if (h.vrmUrl && String(h.vrmUrl).startsWith("blob:")) {
      w("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    if (h.gestureManifestUrl && String(h.gestureManifestUrl).startsWith("blob:")) {
      w("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    v(!0), w(null), N(null);
    const M = { ...h, v: 1 };
    Zi.set(l, M);
    const T = Ao(M);
    try {
      if (!(n != null && n.send)) {
        N("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const W = await n.send("anx.users.profile.update", {
          profile: T,
          ...T
        });
        if ((W == null ? void 0 : W.ok) === !1) {
          w(W.message || "Profile update failed");
          return;
        }
      } else {
        const W = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: T.presence,
          vrmUrl: T.vrmUrl,
          avatar3dUrl: T.avatar3dUrl,
          publicProfile: T
        });
        if ((W == null ? void 0 : W.ok) === !1) {
          w(W.message || "Agent update failed");
          return;
        }
      }
      N("Saved");
    } catch (W) {
      w(W instanceof Error ? W.message : String(W));
    } finally {
      v(!1);
    }
  }, R = async (M) => {
    if (!(!M || !(n != null && n.send))) {
      A(null), v(!0);
      try {
        const T = await M.arrayBuffer(), W = new Uint8Array(T);
        let q = "";
        for (let he = 0; he < W.length; he += 1) q += String.fromCharCode(W[he]);
        const le = btoa(q), K = M.name.toLowerCase(), ne = K.endsWith(".vrma") ? "vrma" : K.endsWith(".vrm") ? "vrm" : void 0, re = await n.send("anx.inference.avatar-assets.upload", {
          filename: M.name,
          mimeType: M.type || "application/octet-stream",
          dataBase64: le,
          visibility: "private",
          license: "owner",
          ...ne ? { kind: ne } : {}
        });
        if ((re == null ? void 0 : re.ok) === !1) {
          A(re.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const pe = re.responseObject || re.data, ye = pe && typeof pe.id == "string" ? pe.id : null;
        if (ye) {
          const he = Qi({
            id: ye,
            url: pe == null ? void 0 : pe.url,
            kind: (pe == null ? void 0 : pe.kind) || ne,
            validationStatus: (pe == null ? void 0 : pe.validationStatus) || "pending_admin"
          });
          he ? S(he) : A("Upload did not return a catalog URL.");
        } else
          A("Upload did not return a catalog asset id.");
        await U();
      } catch (T) {
        A(
          T instanceof Error ? T.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        v(!1);
      }
    }
  }, D = async (M, T) => {
    if (!(!(n != null && n.send) || !r)) {
      v(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: M,
          validationStatus: T
        }), await U();
      } catch (W) {
        b(W instanceof Error ? W.message : "set-validation failed");
      } finally {
        v(!1);
      }
    }
  };
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ d(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__config-sheet",
      role: "dialog",
      "aria-label": "Chat config",
      onClick: (M) => M.stopPropagation(),
      children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ s("strong", { children: "Config" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: t, children: "×" })
        ] }),
        /* @__PURE__ */ d("label", { className: "nexus-chat__config-field", children: [
          "Subject",
          /* @__PURE__ */ s(
            "select",
            {
              className: "nexus-chat__input",
              value: l,
              onChange: (M) => c(M.target.value),
              children: F.map((M) => /* @__PURE__ */ s("option", { value: M.id, children: M.label }, M.id))
            }
          )
        ] }),
        /* @__PURE__ */ d("label", { className: "nexus-chat__config-field", children: [
          "VRM URL",
          /* @__PURE__ */ s(
            "input",
            {
              className: "nexus-chat__input",
              value: h.vrmUrl || "",
              onChange: (M) => {
                const T = M.target.value || null;
                if (T != null && T.startsWith("blob:")) {
                  A("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                S({
                  vrmUrl: T,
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
          /* @__PURE__ */ s(
            "input",
            {
              className: "nexus-chat__input",
              value: h.gestureManifestUrl || "",
              onChange: (M) => {
                const T = M.target.value || null;
                if (T != null && T.startsWith("blob:")) {
                  A("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                S({
                  gestureManifestUrl: T,
                  gestureManifestAssetId: null,
                  gestureManifestValidationStatus: null
                });
              }
            }
          )
        ] }),
        /* @__PURE__ */ d("label", { className: "nexus-chat__config-field", children: [
          "Default mood",
          /* @__PURE__ */ s(
            "input",
            {
              className: "nexus-chat__input",
              value: h.defaultMood || "",
              onChange: (M) => S({ defaultMood: M.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ d("label", { className: "nexus-chat__config-field", children: [
          "Voice id",
          /* @__PURE__ */ s(
            "input",
            {
              className: "nexus-chat__input",
              value: h.voiceId || h.fishVoiceId || "",
              onChange: (M) => S({ voiceId: M.target.value || null, fishVoiceId: M.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ d("label", { className: "nexus-chat__config-field nexus-chat__config-check", children: [
          /* @__PURE__ */ s(
            "input",
            {
              type: "checkbox",
              checked: (($ = h.settings) == null ? void 0 : $.lip_sync_enabled) !== !1,
              onChange: (M) => S({ settings: { ...h.settings, lip_sync_enabled: M.target.checked } })
            }
          ),
          "Lip-sync enabled"
        ] }),
        /* @__PURE__ */ d("section", { className: "nexus-chat__context-section", children: [
          /* @__PURE__ */ s("h4", { children: "Avatar catalog" }),
          x ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: x }) : null,
          /* @__PURE__ */ s(
            "input",
            {
              type: "file",
              accept: ".vrm,.vrma,model/*,*/*",
              disabled: _ || !n,
              onChange: (M) => {
                var T;
                return void R(((T = M.target.files) == null ? void 0 : T[0]) || null);
              }
            }
          ),
          k ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: k }) : null,
          /* @__PURE__ */ s("ul", { className: "nexus-chat__asset-list", children: u.map((M) => {
            var T, W;
            return /* @__PURE__ */ d("li", { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !M.url || M.url.startsWith("blob:"),
                  onClick: () => {
                    const q = Qi(M);
                    q && S(q);
                  },
                  children: "Use"
                }
              ),
              Qd(M) && M.url && !M.url.startsWith("blob:") ? /* @__PURE__ */ s(
                Pt,
                {
                  src: M.url,
                  assetId: M.id,
                  alt: "",
                  className: "nexus-chat__asset-thumb",
                  style: { width: 40, height: 40, objectFit: "cover", borderRadius: 6 }
                }
              ) : null,
              /* @__PURE__ */ d("div", { children: [
                /* @__PURE__ */ d("div", { children: [
                  M.kind || "asset",
                  " · ",
                  M.validationStatus || "—",
                  " · ",
                  M.visibility || "—"
                ] }),
                /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
                  "owner ",
                  M.ownerId || "—",
                  " · license ",
                  M.license || "—"
                ] }),
                /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
                  "clamav: ",
                  ((T = M.details) == null ? void 0 : T.clamav) == null ? "—" : JSON.stringify(M.details.clamav)
                ] }),
                /* @__PURE__ */ d("div", { className: "nexus-chat__muted", children: [
                  "aiReview: ",
                  ((W = M.details) == null ? void 0 : W.aiReview) == null ? "null" : JSON.stringify(M.details.aiReview)
                ] })
              ] }),
              r ? /* @__PURE__ */ d("div", { className: "nexus-chat__grant-actions", children: [
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: _,
                    onClick: () => void D(M.id, "verified"),
                    children: "Verify"
                  }
                ),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: _,
                    onClick: () => void D(M.id, "rejected"),
                    children: "Reject"
                  }
                )
              ] }) : null
            ] }, M.id);
          }) })
        ] }),
        /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            disabled: _,
            onClick: () => void L(),
            children: "Save presence"
          }
        ) }),
        g ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: g }) : null,
        p ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: p }) : null
      ]
    }
  ) });
}
function ap({
  conversationId: e,
  title: t,
  store: n = Ct
}) {
  const r = Cr(e, n), a = r.speaking, i = r.autoVoice;
  if (!i && !a) return null;
  const o = a ? "Agent is speaking — click to stop" : i ? "Auto voice is on — click to turn off" : "Auto voice is off — click to turn on";
  return /* @__PURE__ */ s(
    "button",
    {
      type: "button",
      className: `nexus-chat__voice-icon${a ? " is-speaking" : ""}${i ? " is-on" : ""}`,
      title: t ?? o,
      "aria-label": o,
      "aria-pressed": i,
      onClick: (l) => {
        if (l.stopPropagation(), a) {
          n.cancelSpeech(e);
          return;
        }
        n.setAutoVoice(e, !i);
      },
      children: /* @__PURE__ */ s("span", { "aria-hidden": !0, children: a ? "🔊" : i ? "🔉" : "🔇" })
    }
  );
}
const sp = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function ip(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const to = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function op(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function no(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return yl(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const Gl = "anx-chat-session-list:latest-only";
function lp(e = !1) {
  try {
    const t = localStorage.getItem(Gl);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function cp(e) {
  try {
    localStorage.setItem(Gl, e ? "1" : "0");
  } catch {
  }
}
function ro(e) {
  const [t, n] = I("all"), [r, a] = I(""), [i, o] = I(!1), [l, c] = I(!1), [h, m] = I(() => lp(!1)), [u, y] = I({}), [x, b] = I(null), g = G(null), p = e.identities.filter((S) => !e.hiddenKeys.includes(S.key)).length > 1, N = ge(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), _ = (S) => {
    if (!S) return null;
    const L = e.identities.find((R) => R.orgId === S);
    return (L == null ? void 0 : L.label) || null;
  }, v = ge(() => {
    const S = to.find((L) => L.id === t);
    return S ? `Filter: ${S.label}` : "Filter";
  }, [t]), { rows: k, nestedByParent: A } = ge(() => {
    const S = r.trim().toLowerCase(), { parents: L, children: R } = em(e.rows), D = /* @__PURE__ */ new Map();
    for (const M of L) {
      const T = Zf(M, e.rows, {
        parentFocused: M.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      T.length && D.set(M.conversationId, T);
    }
    let $ = [...L, ...R].filter((M) => zf(M, t)).filter((M) => !S || `${M.title} ${M.summary} ${M.agentName || ""}`.toLowerCase().includes(S) ? !0 : yn(M) ? !1 : (D.get(M.conversationId) || []).some(
      (W) => `${W.title} ${W.summary}`.toLowerCase().includes(S)
    )).sort((M, T) => T.updatedAt - M.updatedAt);
    return h && ($ = tm($, { isActive: (M) => M.id === e.activeRowId })), { rows: $, nestedByParent: D };
  }, [e.rows, e.activeRowId, t, r, h]), F = () => {
    o(!1), c(!1), b(null);
  };
  z(() => {
    const S = (L) => {
      const R = g.current;
      R && L.target instanceof Node && R.contains(L.target) || (F(), y((D) => Object.values(D).some(Boolean) ? {} : D));
    };
    return document.addEventListener("pointerdown", S, !0), () => document.removeEventListener("pointerdown", S, !0);
  }, []);
  const V = () => {
    m((S) => (cp(!S), !S));
  }, U = (S, L) => {
    L.preventDefault(), L.stopPropagation(), o(!1), c(!1), b({ row: S, x: L.clientX || 0, y: L.clientY || 0 });
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__inbox", ref: g, children: [
    /* @__PURE__ */ d("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ d("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ s("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ s(Wh, { className: "nexus-chat__session-search-icon", size: 14 }),
        /* @__PURE__ */ s(
          "input",
          {
            value: r,
            type: "search",
            onChange: (S) => a(S.target.value),
            placeholder: "Search…",
            "aria-label": "Search conversations"
          }
        )
      ] }),
      /* @__PURE__ */ d("div", { className: "nexus-chat__session-menu", children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: `nexus-chat__session-icon-btn${i || t !== "all" ? " is-active" : ""}`,
            title: v,
            "aria-label": v,
            "aria-haspopup": "listbox",
            "aria-expanded": i,
            onClick: (S) => {
              S.stopPropagation(), c(!1), o((L) => !L);
            },
            children: /* @__PURE__ */ s(qh, { size: 14 })
          }
        ),
        i ? /* @__PURE__ */ s("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: to.map((S) => /* @__PURE__ */ s(
          "li",
          {
            role: "option",
            "aria-selected": t === S.id,
            className: `nexus-chat__session-dropdown-item${t === S.id ? " is-active" : ""}`,
            onClick: (L) => {
              L.stopPropagation(), n(S.id), o(!1);
            },
            children: S.label
          },
          S.id
        )) }) : null
      ] }),
      /* @__PURE__ */ d("div", { className: "nexus-chat__session-menu", children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__session-icon-btn nexus-chat__session-icon-btn--primary",
            title: "New conversation",
            "aria-label": "New conversation",
            "aria-haspopup": "menu",
            "aria-expanded": l,
            onClick: (S) => {
              S.stopPropagation(), o(!1), c((L) => !L);
            },
            children: /* @__PURE__ */ s(Hh, { size: 15 })
          }
        ),
        l ? /* @__PURE__ */ d(
          "ul",
          {
            className: "nexus-chat__session-dropdown nexus-chat__session-dropdown--end",
            role: "menu",
            "aria-label": "New conversation",
            children: [
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (S) => {
                    var L;
                    S.stopPropagation(), c(!1), (L = e.onNewConversation) == null || L.call(e, "new-agent");
                  },
                  children: "Message agent"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (S) => {
                    var L;
                    S.stopPropagation(), c(!1), (L = e.onNewConversation) == null || L.call(e, "new-dm");
                  },
                  children: "Direct message"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (S) => {
                    var L;
                    S.stopPropagation(), c(!1), (L = e.onNewConversation) == null || L.call(e, "new-group");
                  },
                  children: "New group"
                }
              )
            ]
          }
        ) : null
      ] })
    ] }),
    e.identities.length > 1 ? /* @__PURE__ */ s("div", { className: "nexus-chat__identity-row", role: "toolbar", "aria-label": "Identities", children: e.identities.map((S) => {
      const L = e.hiddenKeys.includes(S.key), R = rm(S, e.identityStatus), D = yl(R), $ = op(S);
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${S.orgId ? "" : " nexus-chat__identity-chip--private"}${L ? " is-hidden" : ""}${D ? " is-error" : ""}`,
          title: no(S, L, R),
          "aria-label": no(S, L, R),
          "aria-pressed": !L,
          onClick: (M) => {
            M.stopPropagation(), e.onToggleIdentity(S.key);
          },
          children: $ ? /* @__PURE__ */ s(
            Pt,
            {
              src: $,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: cn(S.label) })
            }
          ) : /* @__PURE__ */ s("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: cn(S.label) }) })
        },
        S.key
      );
    }) }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__session-quickbar", children: [
      /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          className: `nexus-chat__session-archive${e.archivedActive ? " is-active" : ""}`,
          onClick: (S) => {
            var L;
            S.stopPropagation(), (L = e.onOpenArchived) == null || L.call(e);
          },
          children: [
            /* @__PURE__ */ s(Vh, { size: 12 }),
            /* @__PURE__ */ s("span", { children: "Archive" })
          ]
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__session-latest${h ? " is-active" : ""}`,
          "aria-pressed": h,
          title: h ? "Showing the latest conversation per contact" : "Showing all conversations",
          onClick: (S) => {
            S.stopPropagation(), V();
          },
          children: "Latest"
        }
      )
    ] }),
    e.error ? /* @__PURE__ */ d("div", { className: "nexus-chat__banner", role: "alert", children: [
      /* @__PURE__ */ s("span", { children: e.error }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: e.onRetry, children: "Retry" })
    ] }) : null,
    /* @__PURE__ */ d("div", { className: "nexus-chat__inbox-list", role: "list", children: [
      e.loading && !k.length ? [0, 1, 2, 3].map((S) => /* @__PURE__ */ s("div", { className: "nexus-chat__skeleton" }, S)) : null,
      !e.loading && !k.length ? /* @__PURE__ */ s("p", { className: "nexus-chat__empty", children: "No conversations yet. Start a chat with an agent." }) : null,
      k.map((S) => {
        var W;
        const L = Na(S, e.highlightAgentId), R = Qf(S, _(S.orgId)), D = Jf(S, e.activityConnectionStatus || "disconnected"), $ = A.get(S.conversationId) || [], M = !!u[S.conversationId], T = $.filter((q) => q.streaming).length;
        return /* @__PURE__ */ d(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === S.id ? " is-active" : ""}${L ? " nexus-chat__session-row--highlight" : ""}${M ? " is-nest-open" : ""}`,
            "aria-current": L ? "true" : void 0,
            onClick: () => e.onOpen(S),
            onContextMenu: (q) => U(S, q),
            children: [
              /* @__PURE__ */ d("span", { className: "nexus-chat__session-stack", children: [
                va(S, p) ? /* @__PURE__ */ s(
                  Pt,
                  {
                    src: va(S, p) || "",
                    alt: ((W = S.ownerAttribution) == null ? void 0 : W.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ d("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-face", children: S.avatarUrl ? /* @__PURE__ */ s(
                    Pt,
                    {
                      src: S.avatarUrl,
                      alt: "",
                      fallback: cn(S.avatarName || S.title)
                    }
                  ) : /* @__PURE__ */ s("span", { className: "nexus-chat__session-initials", children: cn(S.avatarName || S.title) }) }),
                  /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${D}`,
                      title: Xf(D),
                      "aria-hidden": "true"
                    }
                  ),
                  S.kind === "agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--ai", children: "AI" }) : S.kind === "group" || S.kind === "room" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--group", children: "G" }) : null
                ] })
              ] }),
              /* @__PURE__ */ d("span", { className: "nexus-chat__session-body", children: [
                /* @__PURE__ */ d("span", { className: "nexus-chat__session-top", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-title", children: S.title }),
                  N.has(S.conversationId) ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--approval",
                      title: "Tool run awaiting approval",
                      children: "Approval"
                    }
                  ) : null,
                  S.streaming ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--streaming",
                      title: "Generating",
                      children: "…"
                    }
                  ) : null,
                  S.backgroundSubAgentCompleted && !$.length ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--done",
                      title: "Background subagent finished",
                      children: "Done"
                    }
                  ) : null,
                  S.unreadCount > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-unread", children: S.unreadCount }) : null,
                  /* @__PURE__ */ s(ap, { conversationId: S.conversationId, title: `Voice: ${S.title}` })
                ] }),
                $.length || S.activeSubAgentCount || S.summary || R ? /* @__PURE__ */ d("span", { className: "nexus-chat__session-subtitle", children: [
                  $.length ? /* @__PURE__ */ d(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${T ? " is-live" : ""}${M ? " is-open" : ""}`,
                      "aria-expanded": M,
                      title: T ? `${T} running · click to ${M ? "collapse" : "expand"}` : `Subagents · click to ${M ? "collapse" : "expand"}`,
                      onClick: (q) => {
                        q.stopPropagation(), y((le) => le[S.conversationId] ? {} : { [S.conversationId]: !0 });
                      },
                      children: [
                        T ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: T && T === $.length ? T === 1 ? "1 subagent" : `${T} subagents` : T ? `${T}/${$.length} subagents` : $.length === 1 ? "1 subagent" : `${$.length} subagents` }),
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: M ? "▾" : "▸" })
                      ]
                    }
                  ) : S.activeSubAgentCount ? /* @__PURE__ */ d("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: S.activeSubAgentCount === 1 ? "1 subagent" : `${S.activeSubAgentCount} subagents` })
                  ] }) : S.summary ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-subtitle-text", children: S.summary }) : null,
                  R && !$.length && !S.activeSubAgentCount ? /* @__PURE__ */ s("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${R.tone}`, children: R.text }) : null
                ] }) : null,
                M && $.length ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest", role: "list", onClick: (q) => q.stopPropagation(), children: $.map((q) => /* @__PURE__ */ d(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${q.id === e.activeRowId ? " is-active" : ""}${q.streaming ? " is-live" : ""}`,
                    title: q.title,
                    onClick: (le) => {
                      le.stopPropagation(), e.onOpen(q);
                    },
                    children: [
                      /* @__PURE__ */ s(
                        "span",
                        {
                          className: `nexus-chat__session-nest-dot${q.streaming ? " is-live" : " is-done"}`,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-name", children: q.title }),
                      q.streaming ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-meta", children: "live" }) : q.unreadCount ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-meta is-unread", children: q.unreadCount }) : null
                    ]
                  },
                  q.id
                )) }) : null
              ] }),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__session-kebab",
                  title: "Actions",
                  "aria-label": `Actions for ${S.title}`,
                  onClick: (q) => U(S, q),
                  children: /* @__PURE__ */ s(zh, { size: 14 })
                }
              )
            ]
          },
          S.id
        );
      })
    ] }),
    x ? /* @__PURE__ */ s(
      "div",
      {
        className: "nexus-chat__session-menu-root",
        role: "presentation",
        onClick: () => b(null),
        onContextMenu: (S) => {
          S.preventDefault(), b(null);
        },
        children: /* @__PURE__ */ s(
          "ul",
          {
            className: "nexus-chat__session-context",
            role: "menu",
            style: { top: x.y, left: x.x },
            children: ip(x.row).map((S) => /* @__PURE__ */ s(
              "li",
              {
                role: "menuitem",
                onClick: (L) => {
                  var R;
                  L.stopPropagation(), b(null), (R = e.onRowAction) == null || R.call(e, S, x.row);
                },
                children: sp[S]
              },
              S
            ))
          }
        )
      }
    ) : null
  ] });
}
function ao(e) {
  return !e || e.type !== "agent" ? !1 : !!(e.scope === "org" || e.orgId);
}
function up(e, t) {
  const n = Array.isArray(e) ? e.filter(Boolean) : [];
  return t === "agent" ? n.filter((r) => r.type === "agent" || r.type === "asset_agent") : n.filter((r) => r.type === "user");
}
function so(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => String(r.name || "").toLowerCase().includes(n)) : e;
}
function io(e) {
  return e.filter((t) => t.contacts.length);
}
function dp(e, t, n = "general") {
  if (t !== "agent")
    return [{ id: "people", label: null, contacts: e }];
  const r = e.filter((h) => h.type === "agent"), a = e.filter((h) => h.type === "asset_agent"), i = r.filter((h) => !ao(h)), o = r.filter((h) => ao(h)), l = a.filter((h) => h.relation !== "operator"), c = a.filter((h) => h.relation === "operator");
  return io(n === "assets" ? [
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ] : [
    { id: "own_agents", label: "Own agents", contacts: i },
    { id: "org_agents", label: "Org agents", contacts: o },
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ]);
}
function hp(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const r of e) {
    const a = String((r == null ? void 0 : r.id) || "").trim();
    !a || t.has(a) || (t.add(a), n.push(r));
  }
  return n;
}
function un(e) {
  return typeof e == "string" ? e.trim() : "";
}
function fp(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of [e.id, e.virtualEmployeeId, e.agentId, e.assetId]) {
    const r = un(n);
    r && t.add(r);
  }
  for (const n of e.aliases || []) {
    const r = un(n);
    r && t.add(r);
  }
  return Array.from(t);
}
function mp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const l of e.grants) {
    const c = un(l == null ? void 0 : l.clientId);
    if (!c) continue;
    const h = un(l.clientName) || c;
    t.has(c) || t.set(c, h);
  }
  const n = /* @__PURE__ */ new Map();
  for (const l of e.contacts)
    if (!(l.type !== "agent" && l.type !== "asset_agent"))
      for (const c of fp(l))
        n.has(c) || n.set(c, l);
  const r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const l of e.installs) {
    if ((l == null ? void 0 : l.enabled) === !1) continue;
    const c = un(l == null ? void 0 : l.oauthClientId);
    if (!c) continue;
    const h = l.target && typeof l.target == "object" ? l.target : {}, m = un(h.veId);
    if (!m) continue;
    const u = n.get(m);
    if (!u) continue;
    let y = r.get(c);
    y || (y = [], r.set(c, y), a.set(c, /* @__PURE__ */ new Set()));
    const x = String(u.id || "").trim();
    !x || a.get(c).has(x) || (a.get(c).add(x), y.push(u));
  }
  const i = [], o = /* @__PURE__ */ new Set([...t.keys(), ...r.keys()]);
  for (const l of o)
    i.push({
      clientId: l,
      label: t.get(l) || l,
      agents: r.get(l) || []
    });
  return i.sort((l, c) => !!l.agents.length != !!c.agents.length ? l.agents.length ? -1 : 1 : l.label.localeCompare(c.label)), i;
}
function gp(e) {
  return e.filter((t) => t.agents.length > 0).map((t) => ({ id: `app:${t.clientId}`, label: t.label, contacts: t.agents }));
}
function oo(e, t = Date.now()) {
  const n = Math.max(0, t - (Number.isFinite(e) ? e : t)), r = Math.floor(n / 6e4);
  if (r < 1) return "just now";
  if (r < 60) return `${r}m ago`;
  const a = Math.floor(r / 60);
  if (a < 24) return `${a}h ago`;
  const i = Math.floor(a / 24);
  if (i < 7) return `${i}d ago`;
  const o = Math.floor(i / 7);
  if (o < 5) return `${o}w ago`;
  const l = Math.floor(i / 30);
  return l < 12 ? `${l}mo ago` : `${Math.floor(i / 365)}y ago`;
}
function lo(e) {
  return e === "agent" ? "Message agent" : "Direct message";
}
function co(e, t) {
  return e !== "agent" ? "Search people…" : t === "assets" ? "Search assets…" : t === "apps" ? "Search app agents…" : "Search agents and assets…";
}
function pp(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : t === "apps" ? "No app agents found" : "No agents found";
}
function yp(e) {
  return String(e.id || "").trim();
}
function uo(e) {
  const [t, n] = I(""), [r, a] = I(""), [i, o] = I("general"), [l, c] = I(!1);
  z(() => {
    e.open && (n(""), a(""), o("general"), c(!1));
  }, [e.open]), z(() => {
    if (!e.open) return;
    const b = (g) => {
      g.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", b), () => document.removeEventListener("keydown", b);
  }, [e.open, e.onClose]);
  const h = ge(() => {
    if (e.mode === "agent" && i === "apps")
      return gp(e.apps || []).map((g) => ({
        ...g,
        contacts: so(g.contacts, t)
      }));
    const b = so(
      hp(up(e.contacts, e.mode)),
      t
    );
    return dp(b, e.mode, i);
  }, [e.contacts, e.mode, e.apps, i, t]), m = ge(
    () => h.reduce((b, g) => b + g.contacts.length, 0),
    [h]
  ), u = ge(
    () => new Set((e.resumableContactIds || []).map((b) => String(b || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  if (!e.open) return null;
  const y = e.mode === "agent", x = (b) => e.onSelect({
    contact: b,
    name: r.trim(),
    forceNew: y ? !0 : l
  });
  return /* @__PURE__ */ d("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": lo(e.mode), children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__picker-backdrop", onClick: e.onClose }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ d("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ s("strong", { children: lo(e.mode) }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__picker-close", "aria-label": "Close", onClick: e.onClose, children: "×" })
      ] }),
      /* @__PURE__ */ d("div", { className: "nexus-chat__picker-body", children: [
        e.allowName ? /* @__PURE__ */ d("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ s("span", { children: "Name (optional)" }),
          /* @__PURE__ */ s(
            "input",
            {
              type: "text",
              value: r,
              maxLength: 200,
              autoComplete: "off",
              placeholder: "Name this conversation",
              onChange: (b) => a(b.target.value)
            }
          )
        ] }) : null,
        y ? /* @__PURE__ */ d("div", { className: "nexus-chat__picker-tabs", role: "tablist", children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": i === "general",
              className: `nexus-chat__picker-tab${i === "general" ? " is-active" : ""}`,
              onClick: () => o("general"),
              children: "General"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": i === "assets",
              className: `nexus-chat__picker-tab${i === "assets" ? " is-active" : ""}`,
              onClick: () => o("assets"),
              children: "Assets"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": i === "apps",
              className: `nexus-chat__picker-tab${i === "apps" ? " is-active" : ""}`,
              onClick: () => o("apps"),
              children: "Apps"
            }
          )
        ] }) : null,
        e.mode === "dm" ? /* @__PURE__ */ d("label", { className: "nexus-chat__picker-check", children: [
          /* @__PURE__ */ s(
            "input",
            {
              type: "checkbox",
              checked: l,
              onChange: (b) => c(b.target.checked)
            }
          ),
          /* @__PURE__ */ s("span", { children: "Start a new conversation" })
        ] }) : null,
        /* @__PURE__ */ s(
          "input",
          {
            type: "search",
            className: "nexus-chat__picker-search",
            value: t,
            placeholder: co(e.mode, i),
            "aria-label": co(e.mode, i),
            onChange: (b) => n(b.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ d("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          h.map((b) => /* @__PURE__ */ d("li", { className: "nexus-chat__picker-group", children: [
            b.label ? /* @__PURE__ */ s("div", { className: "nexus-chat__picker-group-label", children: b.label }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__picker-group-list", children: b.contacts.map((g) => {
              var N;
              const w = yp(g), p = y ? (N = e.lastByContactId) == null ? void 0 : N[w] : void 0;
              return /* @__PURE__ */ d("li", { className: "nexus-chat__picker-item", children: [
                /* @__PURE__ */ d(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": "false",
                    className: "nexus-chat__picker-row",
                    disabled: e.saving,
                    onClick: () => x(g),
                    children: [
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-avatar", children: g.avatarUrl ? /* @__PURE__ */ s(
                        Pt,
                        {
                          src: g.avatarUrl,
                          alt: "",
                          fallback: cn(g.name)
                        }
                      ) : cn(g.name) }),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-name", children: g.name }),
                      e.mode === "dm" && u.has(w) ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
                      g.type === "asset_agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Asset" }) : null
                    ]
                  }
                ),
                y ? /* @__PURE__ */ d("div", { className: "nexus-chat__picker-row-actions", children: [
                  p && e.onOpenLast ? /* @__PURE__ */ d(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__picker-row-action",
                      disabled: e.saving,
                      title: `Open the last conversation (${oo(p.updatedAt)})`,
                      onClick: () => {
                        var _;
                        return (_ = e.onOpenLast) == null ? void 0 : _.call(e, g);
                      },
                      children: [
                        "Open last · ",
                        oo(p.updatedAt)
                      ]
                    }
                  ) : null,
                  /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__picker-row-action",
                      disabled: e.saving,
                      title: "Start a new conversation",
                      onClick: () => x(g),
                      children: "New Chat"
                    }
                  )
                ] }) : null
              ] }, g.id);
            }) })
          ] }, b.id)),
          m ? null : /* @__PURE__ */ s("li", { className: "nexus-chat__picker-empty", children: pp(e.mode, i) })
        ] })
      ] })
    ] })
  ] });
}
function da(e, t) {
  if (!e || typeof e != "object") return [];
  const n = e;
  if (n.ok === !1) return [];
  const r = n.data && typeof n.data == "object" ? n.data : n.responseObject && typeof n.responseObject == "object" ? n.responseObject : n;
  for (const a of t) {
    const i = r[a];
    if (Array.isArray(i))
      return i.filter((o) => !!o && typeof o == "object");
  }
  return [];
}
async function bp(e, t) {
  const n = (o, l) => e.send(o, l).catch(() => null), [r, a, i] = await Promise.all([
    n("anx.oauth2.grants.list", { limit: 100 }),
    n("anx.oauth2.org.grants.list", { limit: 100 }),
    n("anx.ai-agents.app-installs.list", {})
  ]);
  return mp({
    grants: [...da(r, ["items", "grants"]), ...da(a, ["items", "grants"])],
    installs: da(i, ["installs"]),
    contacts: t
  });
}
function Wa(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function vp(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: Wa(t, n) };
  }).filter((t) => t.id);
}
function _p(e) {
  return (e || []).filter((t) => t && t.type === "asset_agent").map((t) => {
    const n = String(t.assetId || ""), r = String(t.assetAgentKey || "");
    return {
      key: `asset_agent:${n}:${r}`,
      type: "asset_agent",
      id: n,
      assetAgentKey: r,
      label: Wa(t, r || n)
    };
  }).filter((t) => t.id && t.assetAgentKey);
}
function xp(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: Wa(t, t.id) })).filter((t) => t.id);
}
const Ir = 30 * 24 * 3600, Ip = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(Ir), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function Cp(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : Ir;
}
function kp(e) {
  const [t, n] = I(""), [r, a] = I([]), [i, o] = I([]), [l, c] = I([]), [h, m] = I(String(Ir));
  z(() => {
    e.open && (n(""), a([]), o([]), c([]), m(String(Ir)));
  }, [e.open]), z(() => {
    if (!e.open) return;
    const p = (N) => {
      N.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", p), () => document.removeEventListener("keydown", p);
  }, [e.open, e.onCancel]);
  const u = ge(() => vp(e.contacts), [e.contacts]), y = ge(() => _p(e.contacts), [e.contacts]), x = ge(() => xp(e.contacts), [e.contacts]), b = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const g = (p, N, _) => {
    N(p.includes(_) ? p.filter((v) => v !== _) : [...p, _]);
  }, w = () => {
    if (!b) return;
    const p = [
      ...r.map((_) => u.find((v) => v.key === _)).filter((_) => !!_).map((_) => ({ type: "agent", id: _.id, displayName: _.label })),
      ...i.map((_) => y.find((v) => v.key === _)).filter((_) => !!_).map((_) => ({
        type: "asset_agent",
        id: _.id,
        assetAgentKey: _.assetAgentKey,
        displayName: _.label
      }))
    ], N = l.map((_) => x.find((v) => v.key === _)).filter((_) => !!_).map((_) => ({ type: "user", id: _.id, displayName: _.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: p,
      participants: N,
      messageTtlSeconds: Cp(h),
      createInviteForHumans: N.length > 0
    });
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": "New group", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__picker-backdrop", onClick: e.onCancel }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ d("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ s("strong", { children: "New group" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__picker-close", "aria-label": "Close", onClick: e.onCancel, children: "×" })
      ] }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__picker-body", children: e.inviteToken ? /* @__PURE__ */ d("div", { className: "nexus-chat__picker-invite", children: [
        /* @__PURE__ */ s("p", { children: /* @__PURE__ */ s("strong", { children: "Room ready — invite code" }) }),
        /* @__PURE__ */ s("code", { children: e.inviteToken }),
        e.inviteExpiresAt ? /* @__PURE__ */ d("p", { className: "nexus-chat__picker-hint", children: [
          "Expires ",
          e.inviteExpiresAt
        ] }) : null,
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: e.onDone, children: "Done" })
      ] }) : /* @__PURE__ */ d(Ht, { children: [
        /* @__PURE__ */ s("p", { className: "nexus-chat__picker-hint", children: "Create a group conversation and add agents, assets, and people." }),
        /* @__PURE__ */ d("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ s("span", { children: "Room name" }),
          /* @__PURE__ */ s(
            "input",
            {
              type: "text",
              value: t,
              maxLength: 200,
              autoComplete: "off",
              onChange: (p) => n(p.target.value),
              onKeyDown: (p) => {
                p.key === "Enter" && (p.preventDefault(), w());
              }
            }
          )
        ] }),
        u.length ? /* @__PURE__ */ d("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: u.map((p) => /* @__PURE__ */ d("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: r.includes(p.key),
                onChange: () => g(r, a, p.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: p.label })
          ] }, p.key)) })
        ] }) : null,
        y.length ? /* @__PURE__ */ d("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Asset agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: y.map((p) => /* @__PURE__ */ d("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: i.includes(p.key),
                onChange: () => g(i, o, p.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: p.label })
          ] }, p.key)) })
        ] }) : null,
        x.length ? /* @__PURE__ */ d("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "People" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: x.map((p) => /* @__PURE__ */ d("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: l.includes(p.key),
                onChange: () => g(l, c, p.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: p.label })
          ] }, p.key)) })
        ] }) : null,
        /* @__PURE__ */ d("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ s("span", { children: "Message retention" }),
          /* @__PURE__ */ s("select", { value: h, onChange: (p) => m(p.target.value), children: Ip.map((p) => /* @__PURE__ */ s("option", { value: p.value, children: p.label }, p.value)) })
        ] }),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ d("div", { className: "nexus-chat__picker-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: e.saving, onClick: e.onCancel, children: "Cancel" }),
          /* @__PURE__ */ s(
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
async function Np(e, t, n) {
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
  const { conversationId: r } = await Wt(e, t.id, t, { forceNew: !0 });
  return { conversationId: r, roomId: null };
}
const Yl = 25;
async function wp(e, t) {
  const n = String(t.id || "").trim();
  if (!n) return null;
  let r;
  try {
    r = await e.listRooms();
  } catch {
    return null;
  }
  const a = String(t.name || "").trim().toLowerCase(), i = r.filter((o) => String(o.type || "") === "dm").filter((o) => a ? (Array.isArray(o.participantNames) ? o.participantNames : []).some((c) => String(c || "").trim().toLowerCase() === a) : !0).slice(0, Yl);
  for (const o of i)
    try {
      const l = await e.getRoom(o.id);
      if (((l == null ? void 0 : l.participants) || []).some(
        (h) => String((h == null ? void 0 : h.id) || "").trim() === n
      )) return o.id;
    } catch {
    }
  return null;
}
async function Sp(e) {
  let t;
  try {
    t = await e.listRooms();
  } catch {
    return [];
  }
  const n = t.filter((a) => String(a.type || "") === "dm").slice(0, Yl), r = /* @__PURE__ */ new Set();
  for (const a of n)
    try {
      const i = await e.getRoom(a.id);
      for (const o of (i == null ? void 0 : i.participants) || []) {
        if ((o == null ? void 0 : o.type) !== "user") continue;
        const l = String(o.id || "").trim();
        l && r.add(l);
      }
    } catch {
    }
  return Array.from(r);
}
async function Ap(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const i = await wp(e, t);
    if (i)
      return r && await e.updateRoom({ roomId: i, name: r }).catch(() => {
      }), e.rehydrateTurns([], { roomId: i, detachStream: !0 }), await e.streamInit({ roomId: i }), { roomId: i, resumed: !0 };
  }
  const { roomId: a } = await e.createRoom({
    title: r,
    type: "dm",
    participants: [{ type: "user", id: t.id, displayName: t.name }]
  });
  return r && await e.updateRoom({ roomId: a, name: r }).catch(() => {
  }), e.rehydrateTurns([], { roomId: a, detachStream: !0 }), await e.streamInit({ roomId: a }), { roomId: a, resumed: !1 };
}
async function Tp(e, t) {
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
const Mp = 0.125, Ep = -2, Rp = 3, Jl = "anx-chat-text-scale-delta";
function hn(e) {
  return Number.isFinite(e) ? Math.max(Ep, Math.min(Rp, Math.round(e))) : 0;
}
function Pp(e) {
  return 1 + hn(e) * Mp;
}
function Lp(e, t = "14px") {
  const n = hn(e);
  return n === 0 ? null : `calc(${t} * ${Pp(n)})`;
}
function Up(e = 0) {
  try {
    const t = localStorage.getItem(Jl);
    return t == null ? hn(e) : hn(Number(t));
  } catch {
    return hn(e);
  }
}
function $p(e) {
  try {
    localStorage.setItem(Jl, String(hn(e)));
  } catch {
  }
}
function Bp(e, t) {
  if (!e) return;
  const n = Lp(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function Dp(e) {
  var l, c;
  const t = !!((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) != null && c.trim()), n = Hu({
    conversationList: e.conversationList,
    lockedAgent: e.lockedAgent
  }), r = n === "sidebar", a = e.contacts === !0 && r, i = e.groups === !0 && r && !t;
  return {
    showContactsSidebar: a,
    showContactsTab: a,
    showRoomsTab: i,
    showNewDm: a && !t,
    showContactSheet: a && !t,
    showSidebar: a || i,
    conversationList: n,
    showConversationList: n === "drawer" || a || i,
    showConversationDrawer: n === "drawer",
    highlightAgentId: Wu(e.highlightAgentId)
  };
}
function ho({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const a = zu({ runs: e, ledger: t });
  return a.items.length ? /* @__PURE__ */ d(
    "div",
    {
      className: n,
      "data-nexus-surface": "working-on",
      role: "region",
      "aria-label": "Working on",
      style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", fontSize: 12 },
      children: [
        /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted)" }, children: a.headline }),
        a.items.map((i) => /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: `nexus-chat__chip${i.needsUser ? " nexus-chat__chip--warn" : ""}`,
            title: i.status,
            onClick: r ? () => r({ id: i.id, kind: i.kind }) : void 0,
            style: { padding: "1px 8px", cursor: r ? "pointer" : "default" },
            children: [
              i.kind === "run" ? "⏳ " : "• ",
              i.label
            ]
          },
          `${i.kind}:${i.id}`
        ))
      ]
    }
  ) : /* @__PURE__ */ s("div", { className: n, "data-nexus-surface": "working-on", hidden: !0 });
}
function fo({
  className: e,
  compact: t,
  ...n
}) {
  const r = To(n);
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
        /* @__PURE__ */ s("span", { "aria-hidden": !0, children: "🔐" }),
        /* @__PURE__ */ s("span", { children: r.headline })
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
        /* @__PURE__ */ s("div", { style: { fontWeight: 600, marginBottom: 6 }, children: "What this agent can do" }),
        /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted)", marginBottom: 8 }, children: r.headline }),
        r.sections.map((a) => /* @__PURE__ */ d("div", { style: { marginBottom: 6 }, children: [
          /* @__PURE__ */ d("div", { style: { fontSize: 12, opacity: 0.7 }, children: [
            a.label,
            a.masked ? " (masked)" : ""
          ] }),
          /* @__PURE__ */ s("div", { style: { display: "flex", flexWrap: "wrap", gap: 4 }, children: a.items.map((i, o) => /* @__PURE__ */ s(
            "span",
            {
              className: "nexus-chat__chip",
              style: { padding: "1px 6px" },
              children: i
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
function Op(e) {
  var r, a, i;
  const t = (a = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && a.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? Gu(t, e.contactName) : ((i = e.contactName) == null ? void 0 : i.trim()) || "Nexus Chat",
    avatarUrl: Ku((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: Vu({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function jp(e) {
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
const mo = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], Fp = {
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
function qp(e) {
  const t = Fp[e];
  return t || e.replace(/_/g, " ").replace(/\b\w/g, (n) => n.toUpperCase());
}
function go(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? null : e;
}
function po(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function Xl(e) {
  const t = go(e.snapshot), r = (Array.isArray(t == null ? void 0 : t.categories) ? t.categories : []).map((m) => go(m)).filter((m) => !!m).map((m) => ({
    category: String(m.category || "other"),
    tokens: po(m.tokens) ?? 0,
    pct: po(m.pct) ?? 0
  })).filter((m) => m.tokens > 0 || m.pct > 0);
  let a = 25;
  const i = r.map((m, u) => {
    const y = Math.max(0, Math.min(100, Math.round(m.pct))), x = {
      category: m.category,
      label: qp(m.category),
      pct: y,
      color: mo[u % mo.length] || "#aaaaaa",
      offset: a
    };
    return a -= y, x;
  }), o = Yu({
    snapshot: t ?? null,
    tokensUsed: e.tokensUsed ?? null,
    maxContextTokens: e.maxContextTokens ?? null
  }), l = o.pct, c = o.label, h = (t == null ? void 0 : t.measured) !== !1 && Array.isArray(t == null ? void 0 : t.categories);
  return { pct: l, tokenLabel: c, slices: i, measured: h };
}
function ka({ model: e }) {
  return /* @__PURE__ */ d("div", { className: "nexus-chat__donut-wrap", children: [
    /* @__PURE__ */ d("svg", { viewBox: "0 0 42 42", className: "nexus-chat__donut", "aria-hidden": "true", children: [
      /* @__PURE__ */ s("circle", { className: "nexus-chat__donut-ring", cx: "21", cy: "21", r: "15.915" }),
      e.measured ? e.slices.map((t) => /* @__PURE__ */ s(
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
      /* @__PURE__ */ s("div", { className: "nexus-chat__donut-pct", children: e.pct == null ? "" : `${e.pct}%` }),
      e.tokenLabel && e.tokenLabel !== "—" ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.tokenLabel }) : null
    ] }),
    e.measured ? null : /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Context lanes are not measured for this thread yet." })
  ] });
}
function Hp({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, a] = I(!1), [i, o] = I(!1), [l, c] = I(null), h = e == null ? void 0 : e.usage, m = n ?? (e == null ? void 0 : e.conversationId) ?? null, u = !!(m && !(e != null && e.roomId) && (t != null && t.compactConversation)), y = Xl({
    snapshot: h == null ? void 0 : h.contextSnapshot,
    tokensUsed: h == null ? void 0 : h.tokensUsed,
    maxContextTokens: h == null ? void 0 : h.maxContextTokens
  }), x = Aa(h), b = () => {
    !m || !t || (o(!0), c(null), t.compactConversation({ conversationId: m }).catch((g) => c(g instanceof Error ? g.message : "Compact failed")).finally(() => o(!1)));
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__column-meters", children: [
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__meter",
        "data-nexus-context": "",
        "aria-label": `Context ${y.pct == null ? "—" : `${y.pct}%`}`,
        title: "Context usage and prompt-cache hit rate",
        onClick: () => a(!0),
        children: /* @__PURE__ */ s(dn, { usage: h, compact: !0 })
      }
    ),
    r ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => a(!1), role: "presentation", children: /* @__PURE__ */ d(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (g) => g.stopPropagation(),
        children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => a(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(ka, { model: y }),
          y.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: y.slices.map((g) => /* @__PURE__ */ d("li", { children: [
            /* @__PURE__ */ d("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: g.color } }),
              g.label
            ] }),
            /* @__PURE__ */ d("span", { children: [
              g.pct,
              "%"
            ] })
          ] }, g.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: y.tokenLabel }),
          x.hasAny ? /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(dn, { usage: h }) }) : null,
          u ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: i,
              onClick: b,
              children: i ? "Compacting…" : "Compact"
            }
          ) }) : null,
          l ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: l }) : null
        ]
      }
    ) }) : null
  ] });
}
function Ql({
  levels: e,
  value: t,
  onChange: n
}) {
  if (e && !e.length) return null;
  const r = Ko(e), a = Go(t, e), i = Math.max(0, r.indexOf(a));
  return /* @__PURE__ */ d("div", { className: "nexus-chat__reasoning", children: [
    /* @__PURE__ */ d("div", { className: "nexus-chat__reasoning-head", children: [
      /* @__PURE__ */ s("span", { children: "Reasoning" }),
      /* @__PURE__ */ s("span", { "data-nexus-reasoning": "", children: hr(a) })
    ] }),
    /* @__PURE__ */ s(
      "input",
      {
        type: "range",
        min: 0,
        max: Math.max(0, r.length - 1),
        step: 1,
        value: i,
        "aria-label": "Reasoning effort",
        "aria-valuemin": 0,
        "aria-valuemax": Math.max(0, r.length - 1),
        "aria-valuenow": i,
        "aria-valuetext": hr(a),
        "data-nexus-reasoning": "",
        onChange: (o) => {
          const l = r[Number(o.target.value)];
          l && n(l);
        }
      }
    ),
    /* @__PURE__ */ s("div", { className: "nexus-chat__reasoning-stops", children: r.map((o) => /* @__PURE__ */ s("span", { className: o === a ? "is-active" : void 0, children: hr(o) }, o)) })
  ] });
}
const yo = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function ha(e) {
  const t = e.trim();
  if (!t || yo.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || yo.test(r) ? null : r;
}
function Wp(e) {
  const t = ha(e.label || "");
  if (t) return t;
  const n = ha(e.externalModelId || "");
  return n || ha(e.id || "");
}
function zp(e) {
  const t = Mr(Er(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function Vp(e) {
  if (!e) return null;
  const t = {
    name: Wp(e),
    author: zp(e),
    price: qa(e),
    intel: Ha(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function Kp(e, t, n) {
  const r = String(t || "").trim();
  if (r) {
    const i = e.find((o) => o.id === r || o.modelRef === r);
    if (i) return i;
  }
  const a = String(n || "").trim().toLowerCase();
  return a && e.find((i) => {
    const o = [i.id, i.modelRef, i.externalModelId, i.label].map((l) => String(l || "").trim().toLowerCase()).filter(Boolean);
    return o.includes(a) ? !0 : o.some((l) => l.endsWith(`/${a}`) || a.endsWith(`/${l}`));
  }) || null;
}
function Gp(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function Yp(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function Jp({
  panel: e,
  models: t,
  modelsLoading: n,
  selectedModelId: r,
  onSelectModel: a,
  reasoningLevels: i,
  reasoningEffort: o,
  onReasoningEffort: l,
  unavailable: c,
  nexusLogin: h,
  variant: m = "bar",
  effectiveModel: u = null,
  modelsError: y = null,
  chat: x = null,
  conversationId: b = null
}) {
  const [g, w] = I(!1), [p, N] = I(!1), [_, v] = I(null), k = e == null ? void 0 : e.usage, A = b ?? (e == null ? void 0 : e.conversationId) ?? null, F = !!(A && !(e != null && e.roomId) && (x != null && x.compactConversation)), V = () => {
    !A || !x || (N(!0), v(null), x.compactConversation({ conversationId: A }).catch(($) => v($ instanceof Error ? $.message : "Compact failed")).finally(() => N(!1)));
  }, U = Xl({
    snapshot: k == null ? void 0 : k.contextSnapshot,
    tokensUsed: k == null ? void 0 : k.tokensUsed,
    maxContextTokens: k == null ? void 0 : k.maxContextTokens
  }), S = t.length ? Vp(u ?? null) : null, L = Yp(U), R = Aa(k), D = Gp({
    modelsError: y,
    modelCount: t.length,
    loading: n
  });
  return m === "advanced" ? /* @__PURE__ */ d("details", { className: "nexus-chat__advanced", open: void 0, children: [
    /* @__PURE__ */ s("summary", { children: "Advanced" }),
    /* @__PURE__ */ d("div", { className: "nexus-chat__advanced-body", children: [
      c ? h : null,
      /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(
        _r,
        {
          models: t,
          value: r,
          loading: n,
          onChange: a
        }
      ) }),
      /* @__PURE__ */ s(
        Ql,
        {
          levels: i,
          value: o,
          onChange: l
        }
      ),
      D ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: y ? "alert" : void 0, children: D }) : null,
      S ? /* @__PURE__ */ d("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        S.name ? /* @__PURE__ */ s("strong", { children: S.name }) : null,
        S.author ? /* @__PURE__ */ s("span", { children: S.author }) : null,
        S.price ? /* @__PURE__ */ s("span", { title: "Catalog price", children: S.price }) : null,
        S.intel ? /* @__PURE__ */ s("span", { title: "Intelligence score", children: S.intel }) : null
      ] }) : null,
      L ? /* @__PURE__ */ d("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ s(ka, { model: U }),
        U.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: U.slices.map(($) => /* @__PURE__ */ d("li", { children: [
          /* @__PURE__ */ d("span", { children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: $.color } }),
            $.label
          ] }),
          /* @__PURE__ */ d("span", { children: [
            $.pct,
            "%"
          ] })
        ] }, $.category)) }) : U.tokenLabel && U.tokenLabel !== "—" ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: U.tokenLabel }) : null
      ] }) : null,
      R.hasAny ? /* @__PURE__ */ s("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ s(dn, { usage: k }) }) : null
    ] })
  ] }) : c ? h ? /* @__PURE__ */ s("div", { className: "nexus-chat__usage", "data-nexus-surface": "nexus-login", children: h }) : null : /* @__PURE__ */ d("div", { className: "nexus-chat__usage", children: [
    /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(_r, { models: t, value: r, loading: n, onChange: a }) }),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__usage-bars-btn",
        "data-nexus-context": "",
        title: "Context usage and prompt-cache hit rate",
        onClick: () => w(!0),
        children: /* @__PURE__ */ s(dn, { usage: k, compact: !0 })
      }
    ),
    g ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => w(!1), role: "presentation", children: /* @__PURE__ */ d(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: ($) => $.stopPropagation(),
        children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => w(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(ka, { model: U }),
          U.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: U.slices.map(($) => /* @__PURE__ */ d("li", { children: [
            /* @__PURE__ */ d("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: $.color } }),
              $.label
            ] }),
            /* @__PURE__ */ d("span", { children: [
              $.pct,
              "%"
            ] })
          ] }, $.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: U.tokenLabel }),
          /* @__PURE__ */ s(dn, { usage: k }),
          F ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: p,
              onClick: V,
              children: p ? "Compacting…" : "Compact"
            }
          ) }) : null,
          _ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: _ }) : null
        ]
      }
    ) }) : null
  ] });
}
function Xp(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function Qp(e) {
  var l, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((h) => h.token && !t.has(h.key)), r = ((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) == null ? void 0 : c.trim()) || "", a = e.status || "active", i = [], o = [];
  return await Promise.all(
    n.map(async (h) => {
      try {
        const m = Xp(
          await e.send(h, "anx.communicate.conversations.list", { limit: 50, status: a })
        ), u = Hf(m, ["conversations", "items", "rows"]);
        for (const y of u) {
          if (!y || typeof y != "object") continue;
          const x = pl(y, {
            key: h.key,
            label: h.label,
            logo: nm(h),
            orgId: h.orgId
          });
          x && (r && !bl([x], r).length || o.push(x));
        }
      } catch (m) {
        i.push(`${h.label}: ${m instanceof Error ? m.message : "Could not load conversations"}`);
      }
    })
  ), { rows: _l(o), errors: i };
}
function Zp(e) {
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
function ey(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  return t.data && typeof t.data == "object" ? t.data : t.responseObject && typeof t.responseObject == "object" ? t.responseObject : t;
}
function bo(e) {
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
function ty(e) {
  return Array.isArray(e.messages) ? e.messages : Array.isArray(e.turns) ? e.turns : [];
}
async function vo(e) {
  const { chat: t, client: n, conversationId: r } = e;
  if (typeof t.loadThreadHistory == "function")
    try {
      const i = await t.loadThreadHistory(r, { limit: e.limit });
      if (i.fetched > 0 || i.fromCache)
        return {
          turnCount: i.fetched,
          via: i.fromCache ? "cache" : "list",
          fromCache: i.fromCache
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
    return t.rehydrateTurns(bo(a), { conversationId: r, detachStream: !0 }), { turnCount: a.length, via: "list" };
  if (n && e.expectsContent)
    try {
      const i = await n.send("anx.communicate.conversations.get", { conversationId: r });
      if (!(i && typeof i == "object" && "ok" in i && i.ok === !1)) {
        const l = ty(ey(i));
        if (l.length)
          return t.rehydrateTurns(bo(l), { conversationId: r, detachStream: !0 }), { turnCount: l.length, via: "get" };
      }
    } catch {
    }
  return t.rehydrateTurns([], { conversationId: r, detachStream: !0 }), { turnCount: 0, via: "none" };
}
function _o(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = t.details && typeof t.details == "object" ? t.details : {}, r = typeof t.grantId == "string" && t.grantId || typeof n.grantId == "string" && n.grantId || null, i = (t.resource && typeof t.resource == "object" ? t.resource : n.resource) || {}, o = Array.isArray(t.parents) ? t.parents : Array.isArray(n.parents) ? n.parents : [], l = [
    {
      kind: String(i.kind || "unknown"),
      id: String(i.id || ""),
      label: String(i.name || i.id || "This resource"),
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
const ny = [];
function ry({
  chat: e,
  createOptions: t,
  client: n,
  theme: r,
  slots: a,
  homeLayout: i,
  homeWidgets: o,
  homeCache: l,
  onHomeOpenUrl: c,
  onHomeInstallApp: h,
  onHomeGrant: m,
  features: u,
  collapsed: y,
  className: x,
  layout: b = "app",
  onPostToHost: g,
  onInboxEvent: w,
  locale: p,
  isAdmin: N,
  currentUserId: _,
  identities: v = ny,
  agentTarget: k = null,
  lockedAgent: A = null,
  highlightAgentId: F = null,
  conversationList: V,
  pageContext: U = null,
  tools: S,
  clientTools: L = null,
  pageTools: R = null,
  dataAccessTransport: D = "command",
  openQuestion: $ = null,
  activePlan: M = null,
  onQuestionAnswered: T,
  voiceInterruptPolicy: W = "skip_current",
  voiceIdleTimeoutMs: q,
  speakFallback: le = null,
  chunkingConfig: K = null,
  onError: ne,
  displayName: re,
  avatarUrl: pe,
  fallbackTransport: ye = null,
  nexusUnavailable: he = !1,
  nexusLogin: oe = null,
  modelPickerFilter: tt,
  permissionSummary: nt = null,
  workingOnLedger: X,
  onChatReady: ke,
  grantUrl: Ie,
  onOpenVoiceSettings: Ke,
  voiceCostMinor: Xe = null,
  voiceCostCurrency: Se = null
}) {
  var Ls, Us, $s, Bs, Ds, Os, js, Fs, qs, Hs, Ws, zs, Vs;
  const ft = G(null), Nt = G(ne), wt = G(() => {
  });
  Nt.current = ne;
  const St = G(ke);
  St.current = ke;
  const rt = G(null), Pe = G(""), Ae = ge(
    () => Td(u),
    [
      u == null ? void 0 : u.contacts,
      u == null ? void 0 : u.groups,
      u == null ? void 0 : u.aiGroups,
      u == null ? void 0 : u.userDatabases,
      u == null ? void 0 : u.modelPicker,
      u == null ? void 0 : u.modelPricing,
      u == null ? void 0 : u.publicEdgeBadges,
      u == null ? void 0 : u.agentContextDetails,
      u == null ? void 0 : u.agentApprovals,
      u == null ? void 0 : u.encryptionModes,
      u == null ? void 0 : u.spendLimits,
      u == null ? void 0 : u.calls,
      u == null ? void 0 : u.adminPanels
    ]
  ), Vt = G(ye);
  Vt.current = ye;
  const bt = G(S);
  bt.current = S;
  const Le = G(L);
  Le.current = L;
  const Lt = G(R);
  Lt.current = R;
  const Ut = G(tt);
  Ut.current = tt;
  const Ce = ge(() => {
    const f = A ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!f) return null;
    const C = pe !== void 0 ? pe || void 0 : f.avatarUrl;
    return Ju({
      ...f,
      displayName: re || f.displayName,
      avatarUrl: C
    });
  }, [
    A == null ? void 0 : A.virtualEmployeeId,
    A == null ? void 0 : A.displayName,
    A == null ? void 0 : A.avatarUrl,
    (Ls = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Ls.virtualEmployeeId,
    (Us = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Us.displayName,
    ($s = t == null ? void 0 : t.lockedAgent) == null ? void 0 : $s.avatarUrl,
    e,
    re,
    pe
  ]), ce = ge(
    () => Dp({
      contacts: Ae.contacts,
      groups: Ae.groups,
      lockedAgent: Ce,
      conversationList: V,
      highlightAgentId: F
    }),
    [Ae.contacts, Ae.groups, Ce, V, F]
  ), be = G({}), Kt = G({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), H = ge(() => {
    var E, ee;
    if (e) return e;
    const f = n || (t == null ? void 0 : t.client);
    if (!f)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const C = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (j) => {
        var Z, se, ve, Me;
        (se = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onScaRequired) == null || se.call(Z, j), (Me = (ve = be.current).onScaRequired) == null || Me.call(ve, j);
      },
      onDataAccessApproval: (j) => {
        var Z, se, ve, Me;
        (se = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onDataAccessApproval) == null || se.call(Z, j), (Me = (ve = be.current).onDataAccessApproval) == null || Me.call(ve, j);
      },
      onPermissionElevationRequired: (j) => {
        var Z, se, ve, Me;
        (se = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onPermissionElevationRequired) == null || se.call(Z, j), (Me = (ve = be.current).onPermissionElevationRequired) == null || Me.call(ve, j);
      },
      onClientToolRequest: async (j) => {
        var Z, se, ve, Me;
        await ((se = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onClientToolRequest) == null ? void 0 : se.call(Z, j)), await ((Me = (ve = be.current).onClientToolRequest) == null ? void 0 : Me.call(ve, j));
      },
      onPendingPause: (j) => {
        var Z, se, ve, Me;
        (se = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onPendingPause) == null || se.call(Z, j), (Me = (ve = be.current).onPendingPause) == null || Me.call(ve, j);
      },
      onModeChanged: (j) => {
        var Z, se, ve, Me;
        (se = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onModeChanged) == null || se.call(Z, j), (Me = (ve = be.current).onModeChanged) == null || Me.call(ve, j);
      },
      onError: (j) => {
        var Me, ln, ar;
        (ln = (Me = t == null ? void 0 : t.hooks) == null ? void 0 : Me.onError) == null || ln.call(Me, j);
        const Z = jp(j), se = Kt.current, ve = od({
          current: se.sessionError,
          message: Z.message,
          code: Z.code,
          presence: se.presence,
          nexusReplyDelivered: se.nexusReplyDelivered
        });
        se.sessionError = ve, wt.current(ve), (ar = Nt.current) == null || ar.call(Nt, Z);
      }
    };
    return Xu({
      ...t,
      client: f,
      hooks: C,
      features: { ...t == null ? void 0 : t.features, ...Md(Ae) },
      lockedAgent: Ce ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: ye,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (E = bt.current) != null && E.length ? bt.current : t == null ? void 0 : t.tools,
      clientTools: (ee = Le.current) != null && ee.length ? Le.current : t == null ? void 0 : t.clientTools,
      pageTools: Lt.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, Ae, Ce, ye]);
  z(() => {
    H.setHostPageContext(U ?? null);
  }, [H, U]), z(() => {
    var f;
    (f = St.current) == null || f.call(St, H);
  }, [H]), z(() => {
    Jd(H, Lt.current ?? null);
  }, [H, R]), z(() => {
    Gd(H, bt.current);
  }, [H, S]), z(() => {
    Yd(H, Le.current);
  }, [H, L]);
  const ae = n || (t == null ? void 0 : t.client), At = G(H);
  At.current = H;
  const $t = G(ae);
  $t.current = ae;
  const Ge = G(null), [ct, Tt] = I(Qu());
  z(() => {
    if (!ae || !k) return;
    let f = !1;
    return Zu(ae).resolve(k).then((E) => {
      f || Tt((ee) => ed(ee, E.data));
    }).catch((E) => {
      const ee = E && typeof E == "object" && "code" in E ? String(E.code) : "", j = E && typeof E == "object" && "httpStatus" in E ? Number(E.httpStatus) : void 0, Z = E && typeof E == "object" && "switchOffer" in E ? E.switchOffer : null;
      f || Tt((se) => td(se, { httpStatus: j, code: ee, switchOffer: Z }));
    }), () => {
      f = !0;
    };
  }, [ae, k]);
  const { state: Q, panel: B } = Rd(H), vt = Q.pendingPause ?? null, [Ee, Qe] = I("none"), [_t, xt] = I(!1), [mt, ut] = I(!1), [Gt, gt] = I(!1), [Yt, P] = I(!1), [Y, J] = I(!1), [fe, me] = I(null), [Te, Fe] = I(null), [at, Ze] = I([]), [dt, Ve] = I([]), [qe, bn] = I(null), [rn, Bt] = I("chat"), [vn, Jt] = I(!1), [Mt, za] = I(p || "en"), [an, Un] = I(r), [Rr, O] = I([]), [te, de] = I(null), [xe, je] = I([]), [st, $e] = I(!1), [pt, Va] = I([]), [sn, _n] = I(null), [Be, Ka] = I(null), [xn, Ga] = I(!1), [$n, ec] = I(() => Up(0)), [Dt, Pr] = I("background"), [tc, Ya] = I(!1), [De, Lr] = I([]), Ja = G([]);
  Ja.current = De;
  const [Ur, Bn] = I(null), [nc, $r] = I(null), [rc, Dn] = I([]), [In, Br] = I(!1), [Ye, Ot] = I(null);
  z(() => {
    if (!Ye || De.some((C) => C.id === Ye)) return;
    const f = De.find((C) => C.modelRef === Ye);
    f && Ot(f.id);
  }, [De, Ye]);
  const [Xa, On] = I("xhigh"), [Qa, Za] = I([]), [es, jn] = I(null), [ac, Fn] = I(null), [sc, ts] = I(!1), [ic, qn] = I(null), [oc, Dr] = I(!1), [lc, ns] = I(!1), [Hn, Or] = I(!1), [Cn, on] = I(!1), [It, rs] = I(null), [as, cc] = I(!0), [Wn, zn] = I(null), [Vn, Kn] = I(null), [ss, kn] = I([]), [is, uc] = I(
    null
  ), [Nn, os] = I(null);
  wt.current = os;
  const ls = ie((f) => {
    if (rt.current = f, !f || !Pe.current) return;
    const C = Pe.current;
    Pe.current = "", f(C);
  }, []), cs = ie((f) => {
    const C = rt.current;
    if (C) {
      C(f);
      return;
    }
    Pe.current = Bo(Pe.current, f);
  }, []), Xt = (B == null ? void 0 : B.contactId) || Q.selectedAgentId, Qt = ge(() => {
    const f = vl(xe, Q.contacts);
    return ce.conversationList !== "drawer" || !Ce ? f : bl(f, Ce.virtualEmployeeId);
  }, [xe, Q.contacts, ce.conversationList, Ce]), Re = Qt.find((f) => f.id === sn) || null, us = ge(() => {
    var j;
    const f = /* @__PURE__ */ new Set(), C = (j = B == null ? void 0 : B.turns) != null && j.length ? B.turns : Q.turns;
    for (const Z of C)
      for (const se of Z.toolEvents || [])
        if (se.status === "needs_approval") {
          const ve = String(Z.conversationId || "");
          ve && f.add(ve);
        }
    const E = (B == null ? void 0 : B.conversationId) || Q.conversationId || "";
    return f.size || !E ? Array.from(f) : C.some(
      (Z) => (Z.toolEvents || []).some((se) => se.status === "needs_approval")
    ) ? [E] : [];
  }, [B == null ? void 0 : B.turns, B == null ? void 0 : B.conversationId, Q.turns, Q.conversationId]), Gn = Tn(Q.contacts, Xt || (Re == null ? void 0 : Re.contactId) || "") || null, Ne = Gn || (Re ? {
    id: Re.contactId || Re.conversationId,
    name: Re.title,
    type: Re.kind === "agent" ? "agent" : Re.kind === "human" ? "user" : "group",
    avatarUrl: Re.avatarUrl,
    agentId: Re.kind === "agent" ? Re.contactId : null
  } : null), ds = Tn(Q.contacts, qe || "") || null, ue = (B == null ? void 0 : B.conversationId) || Q.conversationId, jr = Ae.homeDashboard !== !1 && b !== "column", dc = jr && !y && (_t || !ue && !Be), Fr = G(null), hc = ge(() => l || (t != null && t.cacheAdapter ? ni(t.cacheAdapter) : (Fr.current || (Fr.current = ni(new nd())), Fr.current)), [l, t == null ? void 0 : t.cacheAdapter]), et = ge(() => v.find((f) => f.key === (Re == null ? void 0 : Re.identityKey)) || v.find((f) => f.token) || null, [v, Re == null ? void 0 : Re.identityKey]), fc = ge(
    () => {
      const f = (et == null ? void 0 : et.userId) || _ || void 0, C = (et == null ? void 0 : et.orgId) || void 0;
      return {
        key: `${f || "anon"}:${C || "personal"}`,
        userId: f,
        orgId: C,
        locale: Mt
      };
    },
    [et, _, Mt]
  ), mc = ge(() => {
    const f = ae;
    return {
      async send(C, E, ee) {
        if (!f) throw new Error("The chat client is not connected");
        return et && f.updateAuth && f.updateAuth({
          identity: {
            token: et.token,
            userId: et.userId,
            orgId: et.orgId,
            role: et.role,
            deviceId: et.deviceId
          }
        }), f.send(C, E, ee);
      }
    };
  }, [ae, et]), hs = (((Bs = B == null ? void 0 : B.usage) == null ? void 0 : Bs.displayCostMinor) ?? ((Ds = B == null ? void 0 : B.usage) == null ? void 0 : Ds.costCents) ?? 0) + (Xe ?? 0), fs = hs > 0 ? wl(
    hs,
    ((Os = B == null ? void 0 : B.usage) == null ? void 0 : Os.displayCurrency) ?? Se ?? null
  ) : null, Yn = Cr(ue), Jn = Yn.autoVoice, ms = ge(() => {
    const f = ue || "", C = f && Qt.find((E) => E.conversationId === f) || (Re && (!f || Re.conversationId === f) ? Re : null);
    return C != null && C.ownerAttribution ? va(C, !1) : null;
  }, [Re, ue, Qt]), ht = Q.history, gs = ie(() => {
    H.loadOlderHistory({ conversationId: ue || void 0 });
  }, [H, ue]), wn = ge(() => {
    if (!Be) return null;
    const f = !!Be.contactId;
    return {
      id: Be.contactId || Be.conversationId || "",
      name: Be.title,
      type: Be.roomId ? "group" : f ? "agent" : "user",
      avatarUrl: Be.avatarUrl,
      agentId: null
    };
  }, [Be]), qr = ge(() => {
    if (!Be) return !1;
    const f = (B == null ? void 0 : B.conversationId) || Q.conversationId || "", C = (B == null ? void 0 : B.roomId) || "";
    return !f && !C ? !1 : !!(Be.conversationId && Be.conversationId === f || Be.roomId && Be.roomId === C);
  }, [B == null ? void 0 : B.conversationId, B == null ? void 0 : B.roomId, Be, Q.conversationId]), Zt = qr ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...wn, avatarUrl: (wn == null ? void 0 : wn.avatarUrl) || (Ne == null ? void 0 : Ne.avatarUrl) || null }
  ) : Ne || wn;
  z(() => {
    if (!Be) return;
    const f = (B == null ? void 0 : B.conversationId) || Q.conversationId || "", C = (B == null ? void 0 : B.roomId) || "";
    !f && !C || qr || Be.roomId && !f || Be.conversationId && !C || Ka(null);
  }, [B == null ? void 0 : B.conversationId, B == null ? void 0 : B.roomId, qr, Be, Q.conversationId]);
  const ps = ge(() => {
    var f;
    return sn || (ue ? ((f = Qt.find((C) => C.conversationId === ue)) == null ? void 0 : f.id) ?? null : null);
  }, [sn, ue, Qt]), He = Op({
    lockedAgent: Ce,
    contactName: re || (Zt == null ? void 0 : Zt.name),
    contactSelected: !!Zt,
    serverAvatarUrl: Zt == null ? void 0 : Zt.avatarUrl,
    hostAvatarUrl: pe,
    fallback: he
  }), jt = ge(() => {
    const f = De.find((C) => C.id === Ye);
    return f ? rd(
      f.externalModelId || f.id,
      f.category,
      f.capabilities
    ) ?? [] : null;
  }, [De, Ye]), Xn = ge(
    () => ad((B == null ? void 0 : B.turns) || Q.turns),
    [B == null ? void 0 : B.turns, Q.turns]
  ), Qn = ge(
    () => nt ? To(nt) : null,
    [nt]
  ), Zn = ge(
    () => jt && !jt.length ? null : Go(Xa, jt),
    [Xa, jt]
  ), ys = ge(
    () => Ng(Ye, De),
    [Ye, De]
  ), Hr = !!(B != null && B.streaming || Q.streaming), bs = G(null);
  bs.current = ue ?? null;
  const vs = G(null);
  z(() => {
    let f = H.getState().streaming;
    return H.subscribe(() => {
      const C = H.getState();
      f && !C.streaming && (vs.current = {
        conversationId: C.conversationId ?? null,
        at: Date.now()
      }), f = C.streaming;
    });
  }, [H]);
  const gc = ie(
    (f) => {
      var Gs, Ys;
      const C = (f == null ? void 0 : f.data) || {}, E = typeof C.conversationId == "string" ? C.conversationId : "";
      if (!E) return;
      const ee = typeof C.unreadDelta == "number" ? C.unreadDelta : 0, j = typeof C.kind == "string" ? C.kind : "", Z = !!ee || j === "message" || j === "new_message", se = At.current.getState(), ve = se.turns[se.turns.length - 1], Me = !!(ve && ve.role === "assistant" && (ve.text || "").trim()), ln = vs.current, ar = Me && (se.streaming || !!(ln && ln.conversationId === E && Date.now() - ln.at < 1e4));
      if (typeof C.generationInProgress == "boolean" || j === "generation") {
        const tn = C.generationInProgress === !0;
        if (je(
          (nn) => nn.map(
            (An) => An.conversationId === E ? { ...An, streaming: tn, updatedAt: Date.now() } : An
          )
        ), !Z) {
          tn || (Gs = Ge.current) == null || Gs.call(Ge), w == null || w(f);
          return;
        }
      }
      if (!Z) return;
      const Ks = typeof C.preview == "string" ? C.preview : "";
      je(
        (tn) => tn.map(
          (nn) => nn.conversationId === E ? {
            ...nn,
            unreadCount: Math.max(0, (nn.unreadCount || 0) + (ee || 0)),
            ...Ks ? { summary: Ks } : {},
            updatedAt: Date.now()
          } : nn
        )
      );
      const wc = bs.current === E, Sc = typeof document > "u" || document.visibilityState === "visible";
      if (wc && Sc) {
        const tn = typeof C.messageId == "string" ? C.messageId : null;
        !(tn ? At.current.getState().turns.some((An) => An.id === tn) : !1) && !ar && vo({
          chat: At.current,
          client: $t.current,
          conversationId: E,
          expectsContent: !0
        });
      } else
        (Ys = Ge.current) == null || Ys.call(Ge);
      w == null || w(f);
    },
    [H, ae, w]
  ), we = Pd({
    chat: H,
    client: ae,
    conversationId: ue,
    contactId: Xt,
    contactStatus: Gn == null ? void 0 : Gn.contactStatus,
    streaming: Hr,
    nexusUnavailable: he,
    fallbackTransport: ye,
    onInboxEvent: gc
  });
  Kt.current = {
    presence: we.presence,
    nexusReplyDelivered: we.nexusReplyDelivered,
    sessionError: Nn
  }, z(() => {
    we.presence !== "online" && !we.nexusReplyDelivered || os((f) => f && sd(f) ? null : f);
  }, [we.nexusReplyDelivered, we.presence]);
  const en = ie(
    (f) => {
      uc(f), g == null || g({
        type: "scaRequired",
        authRequestId: f.authRequestId,
        command: f.command
      });
    },
    [g]
  );
  z(() => {
    be.current.onScaRequired = en, be.current.onDataAccessApproval = (f) => {
      const C = _o(f);
      C && Kn(C);
    }, be.current.onPermissionElevationRequired = (f) => {
      kn(
        (C) => Xi(
          C,
          Ji([f], {
            conversationId: ue,
            callId: (f == null ? void 0 : f.callId) ?? null
          })[0] ?? f
        )
      );
    }, be.current.onClientToolRequest = async (f) => {
      zn(f);
    };
  }, [en, ue]), z(() => {
    kn([]);
  }, [ue]), z(() => {
    if (!He.mountGrants || !(ae != null && ae.send) || !ue) return;
    let f = !1;
    return (async () => {
      try {
        const [C, E] = await Promise.all([
          ae.send("anx.ai-agents.elevations.list", {
            conversationId: ue,
            status: ["pending"]
          }),
          ae.send("anx.communicate.conversations.get", { conversationId: ue }).catch(() => null)
        ]);
        if (f) return;
        const ee = Kl(tp(C)), j = E && typeof E == "object" ? E.responseObject ?? E.data ?? E : null, Z = j && typeof j == "object" ? (() => {
          const se = j, ve = typeof se.pendingClientToolCallId == "string" ? se.pendingClientToolCallId : "", Me = se.pendingPause && typeof se.pendingPause.callId == "string" ? se.pendingPause.callId : "";
          return ve || Me;
        })() : "";
        kn(
          Ji(ee, {
            conversationId: ue,
            callId: Z || null
          })
        );
      } catch {
      }
    })(), () => {
      f = !0;
    };
  }, [He.mountGrants, ae, ue]), z(() => {
    if (!(t != null && t.hooks)) return;
    const f = t.hooks, C = { ...f };
    return f.onScaRequired = (E) => {
      var ee;
      (ee = C.onScaRequired) == null || ee.call(C, E), en(E);
    }, f.onDataAccessApproval = (E) => {
      var j;
      (j = C.onDataAccessApproval) == null || j.call(C, E);
      const ee = _o(E);
      ee && Kn(ee);
    }, f.onPermissionElevationRequired = (E) => {
      var ee;
      (ee = C.onPermissionElevationRequired) == null || ee.call(C, E), kn((j) => Xi(j, E));
    }, f.onClientToolRequest = async (E) => {
      var ee;
      await ((ee = C.onClientToolRequest) == null ? void 0 : ee.call(C, E)), zn(E);
    }, () => {
      Object.assign(f, C);
    };
  }, [t, en]), z(() => {
    ft.current && an && Ro(ft.current, an);
  }, [an]), z(() => {
    Bp(ft.current, $n);
  }, [$n]);
  const _s = ie(() => {
    ue && Ct.setAutoVoice(ue, !Jn);
  }, [ue, Jn]), xs = ie((f) => {
    ec((C) => {
      const E = Math.max(-2, Math.min(3, f));
      return E === C ? C : ($p(E), E);
    });
  }, []), Je = ie(async () => {
    if (!ce.showConversationList) return;
    const f = ce.conversationList === "drawer" ? Ce : null;
    de(null);
    const C = !!(v.length && ae);
    try {
      await H.loadContacts();
    } catch (E) {
      if (de(E instanceof Error ? E.message : "Could not load contacts"), !C) return;
    }
    if (C) {
      $e(!0);
      try {
        const E = await Qp({
          identities: v,
          hiddenKeys: pt,
          lockedAgent: f,
          status: xn ? "archived" : "active",
          send: Zp(ae)
        });
        je(E.rows), E.errors.length && !E.rows.length ? de(E.errors.join(" ")) : E.errors.length && de(E.errors[0]);
      } catch (E) {
        de(E instanceof Error ? E.message : "Could not load conversations");
      } finally {
        $e(!1);
      }
      return;
    }
    $e(!0);
    try {
      try {
        const E = await H.listConversations({
          status: xn ? "archived" : "active",
          limit: 100
        });
        O(f ? Zs(E, f) : E), je(
          om(
            f ? Zs(E, f) : E,
            H.getState().contacts
          )
        );
      } catch (E) {
        O([]), je([]), de(E instanceof Error ? E.message : "Could not load conversations");
      }
    } finally {
      $e(!1);
    }
  }, [H, ce.showConversationList, ce.conversationList, ae, v, pt, Ce == null ? void 0 : Ce.virtualEmployeeId, xn]);
  Ge.current = Je, z(() => {
    ce.conversationList === "drawer" && !Cn || Je();
  }, [Je, ce.conversationList, Cn]), z(() => {
    !ce.showContactsTab && ce.showRoomsTab && Qe("rooms"), !ce.showContactsTab && !ce.showRoomsTab && Qe("none");
  }, [ce.showContactsTab, ce.showRoomsTab]);
  const Is = ie(
    async (f) => {
      if (xt(!1), Ce && !Na(
        {
          virtualEmployeeId: f.virtualEmployeeId,
          agentId: f.agentId,
          contactId: f.contactId,
          id: f.contactId
        },
        Ce.virtualEmployeeId
      ))
        return;
      ce.showConversationDrawer && on(!1);
      const C = v.find((se) => se.key === f.identityKey), E = ae;
      C && (E != null && E.updateAuth) && E.updateAuth({
        identity: {
          token: C.token,
          userId: C.userId,
          orgId: C.orgId,
          role: C.role,
          deviceId: C.deviceId
        }
      }), _n(f.id), ce.showConversationDrawer && on(!1);
      const ee = am(
        f,
        (se) => Tn(H.getState().contacts, se)
      );
      Ka({
        title: f.title,
        avatarUrl: f.avatarUrl,
        contactId: ee ?? f.contactId ?? null,
        conversationId: f.conversationId || null,
        roomId: f.roomId
      });
      const j = f.lastModelId ?? null, Z = j ? De.find((se) => se.id === j || se.modelRef === j) : null;
      if (Ot((Z == null ? void 0 : Z.id) ?? j), f.roomId && !f.conversationId) {
        H.rehydrateTurns([], { roomId: f.roomId, detachStream: !0 });
        try {
          await H.streamInit({ roomId: f.roomId });
        } catch (se) {
          de(se instanceof Error ? se.message : "Could not open the room");
        }
        return;
      }
      if (!(!f.conversationId || !ae))
        try {
          await vo({
            chat: H,
            client: ae,
            conversationId: f.conversationId,
            expectsContent: f.messageCount > 0 || !!f.summary
          }), await H.streamInit({ conversationId: f.conversationId, contactId: ee });
        } catch (se) {
          de(se instanceof Error ? se.message : "Could not open conversation");
        }
    },
    [H, ce.showConversationDrawer, ae, v, Ce, De]
  ), er = ie(
    async (f, C) => {
      const E = await H.resetConversation(f, C || void 0);
      H.rehydrateTurns([], { conversationId: E.conversationId, detachStream: !0 }), await H.streamInit({ conversationId: E.conversationId, contactId: f.id }), H.observeSubAgents({ conversationId: E.conversationId });
    },
    [H]
  ), Cs = ie(
    async (f, C) => {
      de(null);
      const E = ae, ee = v.find((j) => j.key === C.identityKey);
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
        if (f === "rename") {
          const Z = (window.prompt("Rename conversation", C.title) || "").trim();
          if (!Z || Z === C.title) return;
          C.kind === "group" || C.kind === "room" ? await H.updateRoom({ roomId: C.conversationId, name: Z }) : ae && await ae.send("anx.communicate.conversations.update", {
            conversationId: C.conversationId,
            title: Z
          });
        } else if (f === "archive")
          await H.archiveConversation(C.conversationId);
        else if (f === "delete")
          await H.deleteConversation(C.conversationId);
        else if (f === "reset") {
          const j = Tn(H.getState().contacts, C.contactId || "");
          j && await er(j, C.conversationId);
        } else f === "leave_group" && await H.leaveRoom({ roomId: C.conversationId, action: "leave" });
        await Je();
      } catch (j) {
        de(j instanceof Error ? j.message : "The action failed");
      }
    },
    [H, ae, v, Je, er]
  ), ks = ie(
    (f) => {
      if (me(null), Fe(null), f === "new-group") {
        if (!ce.showRoomsTab) return;
        P(!0);
        return;
      }
      if (ce.showContactsTab) {
        if (f === "new-agent") {
          ut(!0);
          return;
        }
        gt(!0), Sp(H).then(Ze).catch(() => Ze([]));
      }
    },
    [H, ce.showContactsTab, ce.showRoomsTab]
  ), pc = ie(
    async (f) => {
      J(!0), me(null);
      try {
        await Np(H, f.contact, { title: f.name }), ut(!1), _n(null), await Je();
      } catch (C) {
        me(C instanceof Error ? C.message : "Could not start the conversation");
      } finally {
        J(!1);
      }
    },
    [H, Je]
  ), Ns = G(Q.contacts);
  Ns.current = Q.contacts, z(() => {
    if (!mt || !ae) return;
    let f = !1;
    return bp(ae, Ns.current).then((C) => {
      f || Ve(C);
    }).catch(() => {
      f || Ve([]);
    }), () => {
      f = !0;
    };
  }, [mt, ae]);
  const yc = ge(() => {
    const f = {};
    for (const C of xe) {
      const E = String(C.contactId || "").trim();
      if (!E || !C.conversationId) continue;
      const ee = f[E];
      (!ee || C.updatedAt > ee.updatedAt) && (f[E] = { conversationId: C.conversationId, updatedAt: C.updatedAt });
    }
    return f;
  }, [xe]), bc = ie(
    async (f) => {
      J(!0), me(null);
      try {
        await Wt(H, f.id, f, { forceNew: !1 }), ut(!1), _n(null), await Je();
      } catch (C) {
        me(C instanceof Error ? C.message : "Could not open the conversation");
      } finally {
        J(!1);
      }
    },
    [H, Je]
  ), vc = ie(
    async (f) => {
      J(!0), me(null);
      try {
        await Ap(H, f.contact, {
          title: f.name,
          forceNew: f.forceNew
        }), gt(!1), _n(null), await Je();
      } catch (C) {
        me(C instanceof Error ? C.message : "Could not start the direct message");
      } finally {
        J(!1);
      }
    },
    [H, Je]
  ), _c = ie(
    async (f) => {
      J(!0), me(null);
      try {
        const { roomId: C, inviteCode: E } = await Tp(H, f);
        _n(null), await Je(), E ? Fe({ token: E, expiresAt: "" }) : P(!1);
      } catch (C) {
        me(C instanceof Error ? C.message : "Could not create the room");
      } finally {
        J(!1);
      }
    },
    [H, Je]
  );
  z(() => {
    const f = window.localStorage, C = oi(f);
    C != null && Or(C), rs(kh(f));
    let E = !1;
    return Eh().then((ee) => {
      E || cc(ee);
    }), () => {
      E = !0;
    };
  }, []), z(() => {
    const f = !!(ue || Xt || sn), C = window.matchMedia("(max-width: 720px)").matches;
    Ih({
      stored: oi(window.localStorage),
      narrow: C,
      threadOpen: f
    }) === !0 && Or(!0);
  }, [Xt, sn, ue]), z(() => {
    if (he) {
      Lr([]), Bn(null), $r(null), Dn([]), Br(!1);
      return;
    }
    let f = !1;
    Br(!0), Bn(null);
    const C = (Ne == null ? void 0 : Ne.virtualEmployeeId) || void 0;
    return (ae ? kg(ae, { employeeId: C }) : H.listAvailableModels().then(
      (ee) => ee.models.map((j) => ({
        id: j.id,
        modelRef: j.modelRef,
        label: j.displayName,
        externalModelId: j.externalModelId || void 0,
        providerId: j.providerId,
        intelligenceIndex: j.intelligenceIndex,
        inputPerM: null,
        outputPerM: null,
        cachedPerM: null,
        cachedPerMSource: null,
        costCurrency: null,
        chatPriceCreditsPerMillion: j.chatPriceCreditsPerMillion,
        preferredHostingType: j.preferredHostingType || void 0,
        availableHostingTypes: j.availableHostingTypes || [],
        visionSupported: j.visionSupported,
        capabilities: j.capabilities,
        category: j.category,
        dataPolicyBadges: j.dataPolicyBadges
      }))
    )).then((ee) => {
      var ve;
      if (f) return;
      const j = Ut.current, Z = j ? ee.filter(j) : ee;
      Lr(Z), Bn(null), $r(((ve = ee.defaultModelId) == null ? void 0 : ve.trim()) || null);
    }).catch((ee) => {
      if (!f) {
        Lr([]), $r(null);
        const j = ee instanceof Error ? ee.message.trim() : "";
        Bn(j || "Models could not be loaded.");
      }
    }).finally(() => {
      f || Br(!1);
    }), () => {
      f = !0;
    };
  }, [H, ae, Ne == null ? void 0 : Ne.virtualEmployeeId, he]), z(() => {
    if (!ae || he) {
      Dn([]);
      return;
    }
    let f = !1;
    return wo(ae, "stt").then((C) => {
      f || Dn(
        C.map((E) => {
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
    }).catch((C) => {
      console.warn("anx.chat.stt models failed", C instanceof Error ? C.message : C), f || Dn([]);
    }), () => {
      f = !0;
    };
  }, [ae, he]), z(() => {
    he || H.observeSubAgents({ conversationId: ue || null });
  }, [H, ue, he]);
  const Wr = ie(async () => {
    var f, C, E, ee;
    if (!(ae != null && ae.send) || !ue) {
      Fn(null);
      return;
    }
    ts(!0), qn(null);
    try {
      const j = await ae.send("anx.workspace.list", {
        conversationId: ue
      });
      if ((j == null ? void 0 : j.ok) === !1) {
        qn(j.message || "Failed to list workspace"), Fn(null);
        return;
      }
      const Z = ((f = j == null ? void 0 : j.data) == null ? void 0 : f.items) || ((C = j == null ? void 0 : j.data) == null ? void 0 : C.workspaces) || ((E = j == null ? void 0 : j.responseObject) == null ? void 0 : E.items) || ((ee = j == null ? void 0 : j.responseObject) == null ? void 0 : ee.workspaces) || [];
      Fn(Array.isArray(Z) && Z[0] ? Z[0] : null);
    } catch (j) {
      qn(j instanceof Error ? j.message : String(j)), Fn(null);
    } finally {
      ts(!1);
    }
  }, [ae, ue]);
  z(() => {
    Wr();
  }, [Wr]), z(() => {
    if (!g) return;
    const f = Q.contacts.reduce((C, E) => C + (E.unreadCount || 0), 0);
    g({ type: "unread", count: f });
  }, [g, Q.contacts]), z(() => {
    if (!g) return;
    let f = null;
    return f = $o({
      postToHost: g,
      onFromHost: (C) => {
        var E, ee;
        if (C.type === "theme" && Un(C.theme), C.type === "locale" && za(C.locale), C.type === "route" && (Bt(C.route === "scene" ? "scene" : "chat"), C.route === "scene" && Jt(!0)), C.type === "appRoute" && H.setAppRouteContext(C.context), C.type === "wakeUnlock" && ((E = H.setWakeUnlocked) == null || E.call(H, C.unlocked)), C.type === "openContact" && C.contactId) {
          if (Ce && C.contactId !== Ce.virtualEmployeeId) return;
          Wt(H, C.contactId).then((j) => {
            const Z = j.lastModelId ?? null, se = Z ? Ja.current.find((ve) => ve.id === Z || ve.modelRef === Z) : null;
            Ot((se == null ? void 0 : se.id) ?? Z);
          });
        }
        if (C.type === "prefillComposer") {
          const j = (ee = C.contactId) == null ? void 0 : ee.trim(), Z = Ce && j && j !== Ce.virtualEmployeeId ? { ...C, contactId: void 0 } : C;
          Kd({
            chat: H,
            message: Z,
            ensureChatRoute: () => Bt("chat"),
            applyDraft: cs
          });
        }
      }
    }), () => f == null ? void 0 : f.dispose();
  }, [cs, H, Ce, g]);
  const Sn = ie((f) => {
    const C = `${f.id}:${f.name}`;
    Za((E) => E.some((ee) => ee.tabId === C) ? E : [...E, { ...f, tabId: C }]), jn(C);
  }, []), ws = ie((f) => {
    Za((C) => {
      const E = C.filter((ee) => ee.tabId !== f);
      return jn((ee) => {
        var j;
        return ee !== f ? ee : ((j = E[E.length - 1]) == null ? void 0 : j.tabId) || null;
      }), E;
    });
  }, []), xc = ie(async () => {
    Ne && await er(Ne, ue);
  }, [Ne, ue, er]), Ss = De.find((f) => f.id === Ye) || null, Ic = Kp(De, Ye, nc), We = _h({
    prefs: It,
    phoneAvailable: as,
    models: [...De, ...rc],
    directSupported: ii(Ss),
    preferWorkload: (It == null ? void 0 : It.method) !== "phone"
  }), As = id(We.sttModel), tr = wa(De), nr = (f) => {
    rs(f), Nh(window.localStorage, f);
  }, Cc = () => {
    Or((f) => {
      const C = !f;
      return xh(window.localStorage, C), C;
    });
  }, Ts = a == null ? void 0 : a.header, Ms = a == null ? void 0 : a.headerActions, Es = a == null ? void 0 : a.empty, kc = Ae.adminPanels && rn === "admin", zr = (js = B == null ? void 0 : B.turns) != null && js.length ? B.turns : Q.turns, Rs = ce.showConversationDrawer && Cn && !y ? /* @__PURE__ */ s("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => on(!1), children: /* @__PURE__ */ d(
    "aside",
    {
      className: "nexus-chat__past-dialog",
      role: "dialog",
      "aria-label": "Past conversations",
      onClick: (f) => f.stopPropagation(),
      children: [
        /* @__PURE__ */ d("div", { className: "nexus-chat__past-dialog-head", children: [
          /* @__PURE__ */ s("strong", { children: "Past conversations" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => on(!1), children: "Close" })
        ] }),
        /* @__PURE__ */ s(
          ro,
          {
            identities: v,
            hiddenKeys: pt,
            rows: Qt,
            loading: st,
            error: te,
            activeRowId: ps,
            activityConnectionStatus: we.presence,
            pendingApprovalConversationIds: us,
            archivedActive: xn,
            onToggleIdentity: (f) => Va(
              (C) => C.includes(f) ? C.filter((E) => E !== f) : [...C, f]
            ),
            onOpen: (f) => void Is(f),
            onRetry: () => void Je(),
            onOpenArchived: () => Ga((f) => !f),
            onNewConversation: ks,
            onRowAction: (f, C) => void Cs(f, C)
          }
        )
      ]
    }
  ) }) : null, Ps = He.mountGrants && ss.length ? /* @__PURE__ */ s(
    Vl,
    {
      prompts: ss,
      client: ae,
      chat: H,
      conversationId: ue,
      onChange: kn,
      onSca: en
    }
  ) : null;
  if (b === "column")
    return /* @__PURE__ */ d(
      "div",
      {
        ref: ft,
        className: `nexus-chat nexus-chat--column${x ? ` ${x}` : ""}`,
        lang: Mt,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ d("div", { className: "nexus-chat__column-bar", children: [
            ce.showConversationDrawer ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__past",
                "aria-label": "Past conversations",
                "aria-expanded": Cn,
                onClick: () => on((f) => !f),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ s("span", {}),
            /* @__PURE__ */ s(Hp, { panel: B, chat: H, conversationId: ue })
          ] }),
          Rs,
          /* @__PURE__ */ d("div", { className: "nexus-chat__column-thread", children: [
            Xn.length || X && X.length ? /* @__PURE__ */ s(ho, { runs: Xn, ledger: X }) : null,
            Qn && !ei(Qn) ? /* @__PURE__ */ d("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ s("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ s(fo, { ...nt || {} })
            ] }) : null,
            Nn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Nn }) }) : null,
            He.mountGrants ? /* @__PURE__ */ d("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ s(Yi, { info: is }),
              Wn ? /* @__PURE__ */ s(
                qi,
                {
                  request: Wn,
                  chat: H,
                  onResolved: () => zn(null)
                }
              ) : null,
              Vn ? /* @__PURE__ */ s(
                zi,
                {
                  prompt: Vn,
                  client: ae,
                  dataAccessTransport: D,
                  conversationId: ue,
                  chat: H,
                  onResponded: () => Kn(null),
                  onSca: en
                }
              ) : null,
              vt ? /* @__PURE__ */ s(
                Di,
                {
                  card: vt,
                  chat: H,
                  onResolved: () => {
                  }
                }
              ) : null,
              $ ? /* @__PURE__ */ s(
                ji,
                {
                  question: $,
                  chat: H,
                  conversationId: ue,
                  onAnswered: T
                }
              ) : null
            ] }) : null,
            M ? /* @__PURE__ */ s(Fi, { plan: Oi(M) }) : null,
            He.mountApprovals ? /* @__PURE__ */ s(Ii, { chat: H, turns: zr }) : null,
            He.mountSubagents ? /* @__PURE__ */ s(Ni, { chat: H, client: ae, turns: zr }) : null,
            /* @__PURE__ */ d("div", { className: "nexus-chat__thread-row", children: [
              He.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ s(
                pr,
                {
                  turns: zr,
                  streaming: (B == null ? void 0 : B.streaming) || Q.streaming,
                  empty: "",
                  chat: H,
                  conversationId: ue,
                  onOpenFile: Sn,
                  historyHasMore: ht == null ? void 0 : ht.hasMore,
                  historyLoadingMore: ht == null ? void 0 : ht.loadingMore,
                  onLoadOlder: gs
                }
              ),
              /* @__PURE__ */ s(
                Bi,
                {
                  tabs: Qa,
                  activeTabId: es,
                  onSelectTab: jn,
                  onCloseTab: ws
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ d("div", { className: "nexus-chat__model-row", children: [
            Ae.modelPicker ? /* @__PURE__ */ s(
              _r,
              {
                models: De,
                value: Ye,
                loading: In,
                onChange: Ot
              }
            ) : null,
            /* @__PURE__ */ s(
              Ql,
              {
                levels: jt,
                value: Zn,
                onChange: On
              }
            ),
            fs ? /* @__PURE__ */ s(
              "span",
              {
                className: "nexus-chat__model-row-cost",
                title: "Conversation cost (LLM + speech)",
                children: fs
              }
            ) : null
          ] }),
          Ur ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: "alert", children: Ur }) : null,
          k ? /* @__PURE__ */ s(
            bi,
            {
              gate: ct,
              onSelectFunding: (f) => Tt((C) => ti(C, f))
            }
          ) : null,
          Ps,
          /* @__PURE__ */ s(
            mi,
            {
              chat: H,
              contacts: Q.contacts,
              conversationId: ue,
              contactId: Xt,
              streaming: Hr,
              slots: a,
              sendQueue: we.queue,
              threadKey: we.threadKey,
              queueBannerText: we.bannerText,
              queueCount: we.queueCount,
              bypassFallback: we.bypassFallback,
              onFlushQueue: we.retry,
              onCancelQueue: we.cancel,
              onQueued: we.noteQueued,
              onNexusReply: we.noteNexusReply,
              onTransportFailure: we.noteTransportFailure,
              models: De,
              modelsLoading: In,
              selectedModelId: Ye,
              onSelectModel: Ot,
              modelOverride: ys,
              reasoningEffort: Zn,
              reasoningLevels: jt,
              onReasoningEffort: On,
              showModelPicker: !1,
              autoVoice: Jn,
              onToggleAutoVoice: _s,
              ttsEnabled: Ae.tts,
              idleTimeoutMs: q,
              speakFallback: le,
              chunkingConfig: K ?? void 0,
              voiceInterruptPolicy: W,
              textScaleDelta: $n,
              onTextScaleDelta: xs,
              dictationEnabled: Ae.dictation,
              dictationMethod: We.method,
              sttModelId: ((Fs = We.sttModel) == null ? void 0 : Fs.id) || ((qs = We.sttModel) == null ? void 0 : qs.modelRef) || null,
              sttLive: As,
              grantMissing: !!he,
              dictationNote: We.note,
              commandClient: ae,
              onOpenFile: Sn,
              hideCompact: !0,
              callsEnabled: Ae.calls,
              onRegisterDraftSetter: ls
            }
          )
        ]
      }
    );
  const Vr = Ae.voice && (vn || rn === "scene"), Nc = !!(y || rn === "scene"), rr = !y && rn !== "scene";
  return /* @__PURE__ */ d(
    "div",
    {
      ref: ft,
      className: `nexus-chat${y ? " nexus-chat--collapsed" : ""}${x ? ` ${x}` : ""}`,
      lang: Mt,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__header", children: Ts ? /* @__PURE__ */ s(Ts, { chat: H, locale: Mt }) : /* @__PURE__ */ d(Ht, { children: [
          ce.showConversationDrawer ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Past conversations",
              "aria-expanded": Cn,
              onClick: () => on((f) => !f),
              children: "Past conversations"
            }
          ) : null,
          ce.showSidebar ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": Hn ? "Show conversations" : "Hide conversations",
              "aria-expanded": !Hn,
              onClick: Cc,
              children: Hn ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ d("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ d("span", { className: "nexus-chat__session-stack", children: [
              ms ? /* @__PURE__ */ s(
                Pt,
                {
                  src: ms,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              He.avatarUrl ? /* @__PURE__ */ s(
                Pt,
                {
                  src: He.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ s("span", { children: He.title }),
            Qn && !ei(Qn) ? /* @__PURE__ */ s(fo, { ...nt || {}, compact: !0 }) : null
          ] }),
          Ne ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                Jt(!0), Pr("background");
              },
              children: "Call"
            }
          ) : null,
          Ms ? /* @__PURE__ */ s(Ms, { chat: H, contact: Ne }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => Ya(!0), children: "Config" }),
          Ae.adminPanels ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => Bt((f) => f === "admin" ? "chat" : "admin"),
              children: "Admin"
            }
          ) : null,
          g ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => g({ type: "minimize" }),
              children: "−"
            }
          ) : null
        ] }) }),
        (Hs = Q.permissionDenied) != null && Hs.length ? /* @__PURE__ */ d("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ d("span", { children: [
            "This app is missing",
            " ",
            Q.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          Ie ? /* @__PURE__ */ s("a", { href: Ie, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        kc ? /* @__PURE__ */ s(Hm, {}) : /* @__PURE__ */ d("div", { className: "nexus-chat__shell", children: [
          ce.showSidebar && !y && !Hn ? /* @__PURE__ */ d("aside", { className: "nexus-chat__sidebar", children: [
            jr || ce.showContactsTab || ce.showRoomsTab ? /* @__PURE__ */ d("div", { className: "nexus-chat__tabs", children: [
              jr ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab nexus-chat__tab--home${_t ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": _t,
                  "aria-label": "Home",
                  title: "Home",
                  onClick: () => {
                    xt(!0), Qe("none");
                  },
                  children: /* @__PURE__ */ d(
                    "svg",
                    {
                      width: "14",
                      height: "14",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      "aria-hidden": "true",
                      children: [
                        /* @__PURE__ */ s("path", { d: "M3 10.5 12 3l9 7.5" }),
                        /* @__PURE__ */ s("path", { d: "M5 9.5V21h14V9.5" })
                      ]
                    }
                  )
                }
              ) : null,
              ce.showContactsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${Ee === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": Ee === "contacts",
                  onClick: () => {
                    xt(!1), Qe((f) => f === "contacts" ? "none" : "contacts");
                  },
                  children: "Contacts"
                }
              ) : null,
              ce.showRoomsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${Ee === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": Ee === "rooms",
                  onClick: () => {
                    xt(!1), Qe((f) => f === "rooms" ? "none" : "rooms");
                  },
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ s(
              ro,
              {
                identities: v,
                hiddenKeys: pt,
                rows: Qt,
                loading: st,
                error: te,
                activeRowId: ps,
                highlightAgentId: ce.highlightAgentId,
                activityConnectionStatus: we.presence,
                pendingApprovalConversationIds: us,
                archivedActive: xn,
                onToggleIdentity: (f) => Va(
                  (C) => C.includes(f) ? C.filter((E) => E !== f) : [...C, f]
                ),
                onOpen: (f) => void Is(f),
                onRetry: () => void Je(),
                onOpenArchived: () => Ga((f) => !f),
                onNewConversation: ks,
                onRowAction: (f, C) => void Cs(f, C)
              }
            ),
            Ee === "contacts" && ce.showNewDm ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ s(
              eh,
              {
                chat: H,
                contacts: Q.contacts,
                conversationRows: Rr,
                activeContactId: Xt,
                highlightAgentId: ce.highlightAgentId,
                slots: a,
                onActionSheet: ce.showContactSheet ? (f) => bn(f) : void 0
              }
            ) }) : null,
            Ee === "rooms" && ce.showRoomsTab ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ s(Im, { chat: H }) }) : null
          ] }) : null,
          Rs,
          /* @__PURE__ */ d("main", { className: "nexus-chat__main", children: [
            vn && Dt === "background" ? (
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
                /* @__PURE__ */ s("span", { children: He.title }),
                [
                  ["background", "Background"],
                  ["transcript", "Transcript"],
                  ["avatar", "Avatar"]
                ].map(([f, C]) => /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Dt === f ? " is-on" : ""}`,
                    "aria-pressed": Dt === f,
                    "aria-label": C,
                    title: C,
                    onClick: () => Pr(f),
                    children: C
                  },
                  f
                ))
              ] })
            ) : null,
            Nn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Nn }) }) : null,
            dc ? /* @__PURE__ */ s(
              wd,
              {
                chat: H,
                client: mc,
                identity: fc,
                cache: hc,
                layout: i,
                widgets: o,
                locale: Mt,
                onOpenUrl: c,
                onInstallApp: h,
                onGrant: m,
                onError: (f) => de(f)
              }
            ) : /* @__PURE__ */ d(Ht, { children: [
              He.mountGrants ? /* @__PURE__ */ d("div", { "data-nexus-surface": "grants", children: [
                /* @__PURE__ */ s(Yi, { info: is }),
                Wn ? /* @__PURE__ */ s(
                  qi,
                  {
                    request: Wn,
                    chat: H,
                    onResolved: () => zn(null)
                  }
                ) : null,
                Vn ? /* @__PURE__ */ s(
                  zi,
                  {
                    prompt: Vn,
                    client: ae,
                    dataAccessTransport: D,
                    conversationId: ue,
                    chat: H,
                    onResponded: () => Kn(null),
                    onSca: en
                  }
                ) : null,
                vt ? /* @__PURE__ */ s(
                  Di,
                  {
                    card: vt,
                    chat: H,
                    onResolved: () => {
                    }
                  }
                ) : null,
                $ ? /* @__PURE__ */ s(
                  ji,
                  {
                    question: $,
                    chat: H,
                    conversationId: ue,
                    onAnswered: T
                  }
                ) : null
              ] }) : null,
              M ? /* @__PURE__ */ s(Fi, { plan: Oi(M) }) : null,
              He.mountApprovals ? /* @__PURE__ */ s(Ii, { chat: H, turns: (B == null ? void 0 : B.turns) || Q.turns }) : null,
              Xn.length || X && X.length ? /* @__PURE__ */ s(ho, { runs: Xn, ledger: X }) : null,
              He.mountSubagents ? /* @__PURE__ */ s(
                Ni,
                {
                  chat: H,
                  client: ae,
                  turns: (B == null ? void 0 : B.turns) || Q.turns
                }
              ) : null,
              /* @__PURE__ */ d("div", { className: "nexus-chat__thread-row", children: [
                He.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
                Vr ? /* @__PURE__ */ s("div", { style: Dt === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ s(
                  xm,
                  {
                    chat: H,
                    client: ae,
                    contact: Ne,
                    conversationId: ue,
                    turns: (B == null ? void 0 : B.turns) || [],
                    streaming: (B == null ? void 0 : B.streaming) || Q.streaming,
                    collapsed: Nc,
                    view: Dt,
                    autoStart: !0,
                    autoSpeak: Dt !== "background",
                    ttsEnabled: Ae.tts,
                    idleTimeoutMs: q,
                    speakFallback: le,
                    chunkingConfig: K ?? void 0,
                    vrmEnabled: Ae.companionVrm,
                    onView: Pr,
                    onVoiceActive: (f) => g == null ? void 0 : g({ type: "voiceActive", active: f }),
                    onVoiceState: (f) => g == null ? void 0 : g({
                      type: "voiceState",
                      active: f.active,
                      muted: f.muted,
                      status: f.status,
                      title: He.title,
                      avatarUrl: (Ne == null ? void 0 : Ne.avatarUrl) || null,
                      errorMessage: f.errorMessage,
                      contactId: (Ne == null ? void 0 : Ne.id) ?? null,
                      agentId: (Ne == null ? void 0 : Ne.agentId) ?? (Ne == null ? void 0 : Ne.virtualEmployeeId) ?? null
                    })
                  }
                ) }) : null,
                Dt === "background" || !Vr ? /* @__PURE__ */ s(
                  pr,
                  {
                    turns: (B == null ? void 0 : B.turns) || Q.turns,
                    streaming: (B == null ? void 0 : B.streaming) || Q.streaming,
                    empty: Es ? /* @__PURE__ */ s(Es, {}) : He.empty,
                    chat: H,
                    conversationId: ue,
                    onOpenFile: Sn,
                    historyHasMore: ht == null ? void 0 : ht.hasMore,
                    historyLoadingMore: ht == null ? void 0 : ht.loadingMore,
                    onLoadOlder: gs,
                    speakingTurnId: Yn.turnId,
                    autoVoice: Yn.autoVoice,
                    onCancelSpeak: () => {
                      ue && Ct.cancelSpeech(ue);
                    },
                    onToggleAutoVoice: () => {
                      ue && Ct.setAutoVoice(ue, !Yn.autoVoice);
                    },
                    onOpenVoiceSettings: Ke
                  }
                ) : null,
                /* @__PURE__ */ s(
                  Bi,
                  {
                    tabs: Qa,
                    activeTabId: es,
                    onSelectTab: jn,
                    onCloseTab: ws
                  }
                )
              ] }),
              rr && k ? /* @__PURE__ */ s(
                bi,
                {
                  gate: ct,
                  onSelectFunding: (f) => Tt((C) => ti(C, f))
                }
              ) : null,
              rr ? /* @__PURE__ */ s(
                Jp,
                {
                  panel: B,
                  models: Ae.modelPicker ? De : [],
                  modelsLoading: In,
                  selectedModelId: Ye,
                  onSelectModel: Ot,
                  reasoningLevels: jt,
                  reasoningEffort: Zn,
                  onReasoningEffort: On,
                  unavailable: he,
                  nexusLogin: oe,
                  effectiveModel: Ic,
                  modelsError: Ur,
                  chat: H,
                  conversationId: ue
                }
              ) : null,
              rr ? Ps : null,
              rr ? /* @__PURE__ */ s(
                mi,
                {
                  chat: H,
                  contacts: Q.contacts,
                  conversationId: ue,
                  contactId: Xt,
                  streaming: Hr,
                  slots: a,
                  sendQueue: we.queue,
                  threadKey: we.threadKey,
                  queueBannerText: we.bannerText,
                  queueCount: we.queueCount,
                  bypassFallback: we.bypassFallback,
                  onFlushQueue: we.retry,
                  onCancelQueue: we.cancel,
                  onQueued: we.noteQueued,
                  onNexusReply: we.noteNexusReply,
                  onTransportFailure: we.noteTransportFailure,
                  models: De,
                  modelsLoading: In,
                  selectedModelId: Ye,
                  onSelectModel: Ot,
                  modelOverride: ys,
                  reasoningEffort: Zn,
                  reasoningLevels: jt,
                  onReasoningEffort: On,
                  showModelPicker: wh(),
                  autoVoice: Jn,
                  onToggleAutoVoice: _s,
                  ttsEnabled: Ae.tts,
                  idleTimeoutMs: q,
                  speakFallback: le,
                  chunkingConfig: K ?? void 0,
                  autoSpeak: Dt === "background" || !Vr,
                  voiceInterruptPolicy: W,
                  textScaleDelta: $n,
                  onTextScaleDelta: xs,
                  dictationEnabled: Ae.dictation,
                  dictationMethod: We.method,
                  sttModelId: ((Ws = We.sttModel) == null ? void 0 : Ws.id) || ((zs = We.sttModel) == null ? void 0 : zs.modelRef) || null,
                  sttLive: As,
                  grantMissing: !!he,
                  dictationNote: We.note,
                  commandClient: ae,
                  onOpenFile: Sn,
                  hideCompact: !0,
                  callsEnabled: Ae.calls,
                  onRegisterDraftSetter: ls
                }
              ) : null
            ] })
          ] })
        ] }),
        ce.showContactSheet && ds ? /* @__PURE__ */ s(
          lm,
          {
            contact: ds,
            chat: H,
            client: ae,
            onClose: () => bn(null)
          }
        ) : null,
        /* @__PURE__ */ s(
          Vg,
          {
            open: oc,
            client: ae,
            conversationId: ue,
            workspace: ac,
            loading: sc,
            error: ic,
            onClose: () => Dr(!1),
            onChanged: () => void Wr(),
            onError: (f) => qn(f),
            onOpenItem: (f) => Sn({
              id: f.fileId || f.id,
              name: f.label || f.fileId || f.id,
              mimeType: f.mimeType,
              url: f.url || f.previewUrl || f.downloadUrl,
              downloadUrl: f.downloadUrl || f.url
            }),
            onUpload: () => {
              Dr(!1);
            }
          }
        ),
        tc ? /* @__PURE__ */ d("div", { className: "nexus-chat__sheet", role: "dialog", "aria-label": "Chat options", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-handle" }),
          /* @__PURE__ */ d("fieldset", { className: "nexus-chat__dictation", children: [
            /* @__PURE__ */ s("legend", { children: "Voice input" }),
            /* @__PURE__ */ d("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: We.method === "phone",
                  disabled: !as,
                  onChange: () => nr({ method: "phone", sttModelId: (It == null ? void 0 : It.sttModelId) || null })
                }
              ),
              "Phone"
            ] }),
            /* @__PURE__ */ d("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: We.method === "model",
                  disabled: !tr.length,
                  onChange: () => {
                    var f, C;
                    return nr({
                      method: "model",
                      sttModelId: ((f = We.sttModel) == null ? void 0 : f.id) || ((C = tr[0]) == null ? void 0 : C.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            We.method === "model" && tr.length ? /* @__PURE__ */ s(
              "select",
              {
                "aria-label": "Speech model",
                value: ((Vs = We.sttModel) == null ? void 0 : Vs.id) || "",
                onChange: (f) => nr({ method: "model", sttModelId: f.target.value || null }),
                children: tr.map((f) => /* @__PURE__ */ s("option", { value: f.id || f.modelRef, children: f.label || f.id }, f.id || f.modelRef))
              }
            ) : null,
            /* @__PURE__ */ d("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: We.method === "direct",
                  disabled: !ii(Ss),
                  onChange: () => nr({ method: "direct", sttModelId: (It == null ? void 0 : It.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            We.note ? /* @__PURE__ */ s("p", { className: "nexus-chat__hint", children: We.note }) : null
          ] }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => ns(!0), children: "Avatar config" }),
          Ne ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => void xc(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => Dr(!0), children: "Workspace" }),
          Ae.modelPicker ? /* @__PURE__ */ s(
            _r,
            {
              models: De,
              value: Ye,
              loading: In,
              onChange: Ot
            }
          ) : null,
          /* @__PURE__ */ s(
            qm,
            {
              panel: B,
              chat: H,
              client: ae,
              conversationId: ue,
              voiceCostMinor: Xe,
              voiceCostCurrency: Se
            }
          ),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => Ya(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ s(
          rp,
          {
            open: lc,
            onClose: () => ns(!1),
            client: ae,
            isAdmin: N,
            currentUserId: _
          }
        ),
        /* @__PURE__ */ s(
          uo,
          {
            open: mt,
            mode: "agent",
            contacts: Q.contacts,
            allowName: !0,
            apps: dt,
            lastByContactId: yc,
            onOpenLast: (f) => void bc(f),
            saving: Y,
            error: fe,
            onClose: () => ut(!1),
            onSelect: (f) => void pc(f)
          }
        ),
        /* @__PURE__ */ s(
          uo,
          {
            open: Gt,
            mode: "dm",
            contacts: Q.contacts,
            allowName: !0,
            resumableContactIds: at,
            saving: Y,
            error: fe,
            onClose: () => gt(!1),
            onSelect: (f) => void vc(f)
          }
        ),
        /* @__PURE__ */ s(
          kp,
          {
            open: Yt,
            contacts: Q.contacts,
            saving: Y,
            error: fe,
            inviteToken: Te == null ? void 0 : Te.token,
            inviteExpiresAt: Te == null ? void 0 : Te.expiresAt,
            onCancel: () => {
              P(!1), Fe(null), me(null);
            },
            onDone: () => {
              P(!1), Fe(null);
            },
            onSubmit: (f) => void _c(f)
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
function it(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function Zl(e, t, n, r, a, i) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const o = it(e, n, window.innerWidth * a), l = it(t, r, window.innerHeight * i);
  return {
    x: Math.max(8, window.innerWidth - o - 20),
    y: Math.max(8, window.innerHeight - l - 84),
    width: o,
    height: l
  };
}
function ay(e, t, n, r, a) {
  const i = Zl(Et.width, Et.height, t, n, r, a);
  if (!e) return i;
  const o = it(Number(e.width) || i.width, t, typeof window > "u" ? i.width : window.innerWidth * r), l = it(Number(e.height) || i.height, n, typeof window > "u" ? i.height : window.innerHeight * a), c = it(Number(e.x) || i.x, 8, typeof window > "u" ? i.x : Math.max(8, window.innerWidth - o - 8)), h = it(Number(e.y) || i.y, 8, typeof window > "u" ? i.y : Math.max(8, window.innerHeight - l - 8));
  return { x: c, y: h, width: o, height: l };
}
function Ey({
  title: e = "Nexus chat",
  storageKey: t = "nexus-chat-widget-shell-v1",
  defaultMode: n = "floating",
  defaultWidth: r = Et.width,
  defaultHeight: a = Et.height,
  minWidth: i = Et.minWidth,
  minHeight: o = Et.minHeight,
  maxWidthRatio: l = Et.maxWidthRatio,
  maxHeightRatio: c = Et.maxHeightRatio,
  splitRatio: h = Et.splitRatio,
  onModeChange: m,
  ...u
}) {
  const [y, x] = I(!1), [b, g] = I(n), [w, p] = I(
    () => Zl(r, a, i, o, l, c)
  ), [N, _] = I(() => it(h, 0.22, 0.7)), [v, k] = I(null), A = G(null);
  z(() => {
    try {
      const S = localStorage.getItem(t);
      if (!S) return;
      const L = JSON.parse(S);
      (L.mode === "floating" || L.mode === "split") && g(L.mode), L.layout && p(ay(L.layout, i, o, l, c)), typeof L.splitRatio == "number" && _(it(L.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, i, o, l, c]), z(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: b, layout: w, splitRatio: N }));
    } catch {
    }
  }, [t, b, w, N]);
  const F = ie(
    (S) => {
      g(S), m == null || m(S);
    },
    [m]
  ), V = ie(
    (S, L) => {
      L.preventDefault(), A.current = {
        startX: L.clientX,
        startY: L.clientY,
        startLayout: w,
        startRatio: N
      }, k(S);
    },
    [w, N]
  );
  z(() => {
    if (!v) return;
    const S = (R) => {
      const D = A.current;
      if (!D || typeof window > "u") return;
      const $ = R.clientX - D.startX, M = R.clientY - D.startY;
      v === "move" ? p((T) => ({
        ...T,
        x: it(D.startLayout.x + $, 8, Math.max(8, window.innerWidth - T.width - 8)),
        y: it(D.startLayout.y + M, 8, Math.max(8, window.innerHeight - T.height - 8))
      })) : v === "resize" ? p((T) => ({
        ...T,
        width: it(D.startLayout.width + $, i, window.innerWidth * l),
        height: it(D.startLayout.height + M, o, window.innerHeight * c)
      })) : v === "split" && _(it(D.startRatio - $ / window.innerWidth, 0.22, 0.7));
    }, L = () => k(null);
    return window.addEventListener("pointermove", S), window.addEventListener("pointerup", L), () => {
      window.removeEventListener("pointermove", S), window.removeEventListener("pointerup", L);
    };
  }, [v, i, o, l, c]);
  const U = ge(
    () => b === "split" ? { width: `${N * 100}%` } : { left: w.x, top: w.y, width: w.width, height: w.height },
    [b, N, w]
  );
  return /* @__PURE__ */ d("div", { className: "nexus-chat-widget-shell", "data-mode": b, children: [
    /* @__PURE__ */ s(
      "button",
      {
        className: "nexus-chat-widget-shell__fab",
        type: "button",
        title: y ? "Close Nexus chat" : "Nexus chat",
        onClick: () => x((S) => !S),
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
              onPointerDown: (S) => {
                b === "floating" && V("move", S);
              },
              children: [
                /* @__PURE__ */ s("strong", { children: e }),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    title: b === "split" ? "Float the chat" : "Split screen",
                    onClick: () => F(b === "split" ? "floating" : "split"),
                    children: b === "split" ? "Float" : "Split"
                  }
                ),
                /* @__PURE__ */ s("button", { type: "button", title: "Close", onClick: () => x(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ s("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ s(ry, { ...u }) }),
          b === "floating" ? /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__resize",
              title: "Resize",
              onPointerDown: (S) => V("resize", S)
            }
          ) : /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__split-handle",
              title: "Resize split",
              onPointerDown: (S) => V("split", S)
            }
          )
        ]
      }
    ) : null
  ] });
}
async function sy(e) {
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
async function Ry() {
  return !!await sy({});
}
const xo = Sa("nexus-chat-react");
function Py({ subjectId: e, initial: t, onSave: n }) {
  var l;
  const r = ge(
    () => gr(xo.get(e), t || { v: 1 }),
    [e, t]
  ), [a, i] = I(r), o = (c) => {
    i((h) => gr(h, { ...c, v: 1 }));
  };
  return /* @__PURE__ */ d("div", { className: "nexus-chat__admin", style: { padding: 12, display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ s("h3", { style: { margin: 0 }, children: "Avatar presence" }),
    /* @__PURE__ */ d("label", { children: [
      "VRM URL",
      /* @__PURE__ */ s(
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
      /* @__PURE__ */ s(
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
      /* @__PURE__ */ s(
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
      /* @__PURE__ */ s(
        "input",
        {
          className: "nexus-chat__input",
          value: a.voiceId || a.fishVoiceId || "",
          onChange: (c) => o({ voiceId: c.target.value || null, fishVoiceId: c.target.value || null })
        }
      )
    ] }),
    /* @__PURE__ */ d("label", { style: { display: "flex", gap: 8, alignItems: "center" }, children: [
      /* @__PURE__ */ s(
        "input",
        {
          type: "checkbox",
          checked: ((l = a.settings) == null ? void 0 : l.lip_sync_enabled) !== !1,
          onChange: (c) => o({ settings: { ...a.settings, lip_sync_enabled: c.target.checked } })
        }
      ),
      "Lip-sync enabled"
    ] }),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__btn--primary",
        onClick: () => {
          const c = { ...a, v: 1 };
          xo.set(e, c), n == null || n(c, Ao(c));
        },
        children: "Save presence"
      }
    ),
    /* @__PURE__ */ s("p", { style: { fontSize: 12, color: "var(--nx-chat-muted)", margin: 0 }, children: "Persists locally and emits a profile patch (`presence` + `vrmUrl` / `avatar3dUrl`) for existing update commands. Portal ClusterEditor reads the same fields." })
  ] });
}
function iy(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function Ly({
  items: e,
  loading: t,
  error: n,
  onOpenPopup: r,
  onOpenItem: a,
  onRemoveItem: i
}) {
  return !e.length && !t && !n ? null : /* @__PURE__ */ d("div", { className: "nexus-chat__workspace-strip", role: "region", "aria-label": "Workspace", children: [
    /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__workspace-label", onClick: r, children: "Workspace" }),
    t ? /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: "…" }) : null,
    n ? /* @__PURE__ */ s("span", { className: "nexus-chat__error", children: n }) : null,
    e.map((o) => /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__workspace-chip",
        title: o.label || o.fileId || o.id,
        onClick: () => a(o),
        children: [
          /* @__PURE__ */ s("span", { "aria-hidden": !0, children: iy(o) }),
          /* @__PURE__ */ s("span", { className: "nexus-chat__workspace-name", children: o.label || o.fileId || o.id }),
          /* @__PURE__ */ s(
            "span",
            {
              className: "nexus-chat__workspace-remove",
              role: "button",
              tabIndex: 0,
              onClick: (l) => {
                l.stopPropagation(), i(o);
              },
              onKeyDown: (l) => {
                (l.key === "Enter" || l.key === " ") && (l.preventDefault(), l.stopPropagation(), i(o));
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
function dr() {
  return `chat-cache-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
const oy = 15e3;
function Uy(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((i) => {
    const o = t.get(i.requestId);
    o && (t.delete(i.requestId), clearTimeout(o.timer), o.resolve(i));
  }), r = (i) => new Promise((o) => {
    const l = setTimeout(() => {
      t.has(i.requestId) && (t.delete(i.requestId), o({ type: "chatCacheResult", requestId: i.requestId, ok: !1 }));
    }, oy);
    t.set(i.requestId, { resolve: o, timer: l });
    try {
      e.send(i);
    } catch {
      clearTimeout(l), t.delete(i.requestId), o({ type: "chatCacheResult", requestId: i.requestId, ok: !1 });
    }
  });
  return {
    async get(i) {
      const o = await r({ type: "chatCacheRequest", requestId: dr(), op: "get", key: i });
      return o.ok && typeof o.value == "string" ? o.value : null;
    },
    async set(i, o) {
      await r({ type: "chatCacheRequest", requestId: dr(), op: "set", key: i, value: o });
    },
    async delete(i) {
      await r({ type: "chatCacheRequest", requestId: dr(), op: "delete", key: i });
    },
    async keys() {
      const i = await r({ type: "chatCacheRequest", requestId: dr(), op: "keys" });
      return i.ok && Array.isArray(i.keys) ? i.keys : [];
    },
    dispose() {
      n();
      for (const [, i] of t) clearTimeout(i.timer);
      t.clear();
    }
  };
}
const Io = [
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
function $y(e) {
  const t = () => {
    var r;
    return ((r = e.getScreen()) == null ? void 0 : r.tools) || [];
  }, n = new Set(Io.map((r) => r.name));
  return {
    schemas() {
      const r = /* @__PURE__ */ new Map();
      for (const a of [...Io, ...t()])
        r.set(a.name, a);
      return [...r.values()];
    },
    canExecute(r) {
      return n.has(r) ? !0 : t().some((a) => a.name === r) && typeof e.runHostTool == "function";
    },
    async execute(r, a) {
      if (r === "anx.page.search") return ly(e.getSitemap(), a);
      if (r === "anx.page.understand") return uy(e.getScreen());
      if (r === "anx.page.navigate") {
        const i = String(a.path || "").trim();
        return i ? e.navigate ? (await e.navigate(i), { ok: !0, path: i, navigated: !0 }) : { ok: !1, error: "navigation is not available in this host" } : { ok: !1, error: "path is required" };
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
function ly(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((i) => ({ page: i, score: cy(i, n) })).filter((i) => i.score > 0).sort((i, o) => o.score - i.score).slice(0, r).map((i) => i.page) } : { ok: !1, hits: [] };
}
function cy(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), a = (e.summary || "").toLowerCase();
  let i = 0;
  return (n === t || r === t) && (i += 100), n.includes(t) && (i += 40), r.includes(t) && (i += 25), a.includes(t) && (i += 10), i;
}
function uy(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function By() {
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
function Dy(e) {
  const t = e.fetchFn || fetch;
  let n = { ...e.identity }, r = e.apiBaseUrl.replace(/\/$/, "");
  return {
    async send(a, i) {
      const o = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `req_${Date.now()}_${Math.random().toString(36).slice(2)}`, l = {
        command: a,
        requestId: o,
        payload: i || {},
        identity: {
          userId: n.userId || void 0,
          orgId: n.orgId || void 0,
          role: n.role || void 0,
          deviceId: n.deviceId || void 0,
          token: n.token
        },
        responseExpected: !0,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }, c = dy() ? await fy(l) : await hy(t, r, n.token, l), h = Number(c.responseCode ?? c.status ?? 0), m = c.responseObject ?? c.data ?? c;
      return {
        ok: h >= 200 && h < 300,
        data: m,
        responseCode: h,
        responseObject: m,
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
function dy() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function hy(e, t, n, r) {
  const a = await e(`${t}/command`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${n}`
    },
    body: JSON.stringify(r)
  }), i = await a.json().catch(() => ({}));
  return i.responseCode == null && (i.responseCode = a.status), i;
}
function fy(e) {
  const t = String(e.requestId || "");
  return new Promise((n, r) => {
    var o;
    const a = window.setTimeout(() => {
      window.removeEventListener("message", i), r(new Error("Chat command timed out"));
    }, 2e4), i = (l) => {
      const c = l.data;
      !c || c.type !== "commandResult" || c.requestId !== t || (window.clearTimeout(a), window.removeEventListener("message", i), c.error ? r(new Error(c.error)) : n(c.json || {}));
    };
    window.addEventListener("message", i), (o = window.ReactNativeWebView) == null || o.postMessage(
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
  Hm as AdminRoutes,
  Ii as ApprovalsStrip,
  ji as AskUserChoiceWidget,
  th as CHAT_MARKDOWN_ROOT_CLASS,
  Pt as CachedAvatarImage,
  wd as ChatHome,
  lh as CheckBackCard,
  qi as ClientToolGrantCard,
  mi as Composer,
  rp as ConfigSheet,
  lm as ContactActionSheet,
  eh as ContactList,
  bd as DARK_THEME,
  Fy as DEFAULT_FEATURES,
  Ad as DEFAULT_REACT_FEATURES,
  yd as DEFAULT_THEME,
  zi as DataAccessPromptCard,
  ch as ExplainActionChip,
  kl as FALLBACK_VOICE_VRM,
  Bi as FileViewer,
  bi as FundingQuickSelect,
  qf as GuestContinue,
  Io as HOST_GENERIC_PAGE_TOOLS,
  Ld as HOST_PREFILL_TEXT_MAX,
  wg as HTML_PURIFY_CONFIG,
  Sg as HTML_VIEWER_CSP,
  vd as LIGHT_THEME,
  _r as ModelPicker,
  Mi as ModelPickerRow,
  _d as NEXUS_THEME_PRESETS,
  ry as NexusChatApp,
  Ey as NexusChatWidgetShell,
  Oe as PREVIEW_KIND,
  Di as PendingPauseCardView,
  Ay as PermissionElevationCard,
  Vl as PermissionElevationDock,
  fo as PermissionSummaryCard,
  Fi as PlanCardView,
  uh as PrecedentUsedChip,
  Py as PresenceStudio,
  Im as RoomsPanel,
  Yi as ScaRequiredBanner,
  qm as SpendChip,
  Ni as SubAgentsStrip,
  Zh as TTS_DIALOG_TEST_PHRASE,
  pr as ThreadView,
  dh as ToolTimelineRow,
  Qo as TtsSettingsDialog,
  wy as UNTITLED_CONVERSATION_LABEL,
  dn as UsageBars,
  ap as VoiceActivityIcon,
  qy as VoiceActivityStore,
  fm as VoiceAvatarCanvas,
  xm as VoiceLayout,
  mm as WAKE_NOT_AUTH_COPY,
  vm as WakeMicIndicator,
  ho as WorkingOnStrip,
  Vg as WorkspacePopup,
  Ly as WorkspaceStrip,
  Yd as applyClientToolsProps,
  Jd as applyPageToolsProp,
  Iy as applyThemePresetToElement,
  Ro as applyThemeToElement,
  Gd as applyToolsProps,
  Dh as blobToInlineAudio,
  Ng as buildModelOverride,
  Hy as buildPermissionSummary,
  Wy as buildWorkingOnSummary,
  Fm as contextUsagePercent,
  gl as conversationTitleOf,
  Md as coreFeaturesFromReact,
  Xh as createAutoSpeakQueue,
  $o as createHostBridge,
  $y as createHostPageTools,
  zy as createNexusChat,
  Vy as createPresenceStore,
  Dy as createRegionCommandClient,
  By as createSendQueue,
  Ky as createVoiceModeState,
  Uy as createWebViewChatCacheAdapter,
  Og as detectPreviewKind,
  qd as drainStashedHostMessages,
  cm as embodimentLipSyncEnabled,
  Gy as explainHasReason,
  Yy as explainInputFromRun,
  Jy as explainLastAction,
  Xy as findChatContact,
  wi as formatContextTokensLabel,
  Bl as hostingBadges,
  Hi as isDataAccessAppForbidden,
  Qd as isPictureCatalogAsset,
  Cy as listenWindowMessages,
  Po as loadConversationHistory,
  kg as loadPickerModels,
  sy as loadWakeEngine,
  Qy as maskAudience,
  xg as mergeEntitledModelsForPicker,
  Zy as mergeParticipantPresenceV1,
  fg as mergePickerModels,
  Td as mergeReactFeatures,
  eb as modeLabel,
  Mg as normalizeSheetView,
  Kh as normalizeVoiceInterruptPolicy,
  Wt as openContactThread,
  $d as parseHostMessage,
  tb as parseModeChangedEvent,
  nb as parseParticipantPresenceV1,
  rb as parsePendingPauseCard,
  ab as parsePlanCard,
  sb as parsePlanPointer,
  ib as parseUserChoiceQuestion,
  Ty as pendingElevationPrompt,
  Kl as pendingElevationPrompts,
  ob as permissionSummaryIsEmpty,
  Wi as planDataAccessResponse,
  Oi as planFromPointer,
  lb as planProgressLabel,
  Cl as playAssistantEmbodiment,
  vi as playSessionRoutine,
  Sy as policyBadges,
  ky as readAutoVoice,
  xl as readEmbodimentProfile,
  cb as readPresenceFromProfile,
  bm as readWakeWordConfig,
  My as removeElevationPrompt,
  rh as renderChatMarkdown,
  Tg as renderMarkdown,
  Il as resolveEmbodimentFace,
  Mr as resolveModelProvider,
  xd as resolveThemePreset,
  Ca as sanitizeHtml,
  Oa as sanitizeProviderIconUrl,
  Yh as shouldClearQueueOnSend,
  Gh as shouldStopOnSend,
  Xd as sortContactsForList,
  Jo as spokenTurnKey,
  Bh as startMicCapture,
  Fd as stashHostMessage,
  Sm as subAgentChipLabel,
  ub as summarizeArgs,
  wm as summarizeSubAgentChip,
  Id as themeToCssVars,
  dm as unplayedAssistantTurns,
  tp as unwrapElevationList,
  Xi as upsertElevationPrompt,
  Rd as useChatPanel,
  Lo as useChatState,
  Ed as useCompanionState,
  db as useModeTransition,
  Cr as useVoiceActivity,
  hb as voiceActivityStore,
  Ry as wakeEngineAvailable,
  pm as wakeIndicatorFacts,
  gm as wakeIndicatorView,
  ym as wakeToggleVisible,
  Ji as withElevationResumeBinding,
  fb as workingOnRunsFromTurns,
  Nm as worstSubAgentStatus,
  $i as wrapSanitizedHtmlDocument,
  Ny as writeAutoVoice,
  mb as writePresenceIntoProfilePatch
};
