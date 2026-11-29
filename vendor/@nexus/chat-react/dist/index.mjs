import { jsxs as u, jsx as s, Fragment as vt } from "react/jsx-runtime";
import { Component as Wc, useRef as V, useMemo as he, useCallback as se, useState as N, useEffect as z, useSyncExternalStore as Bi, useLayoutEffect as Di, useId as zc } from "react";
import { findChatContact as Pn, DEFAULT_FEATURES as Vc, createOutgoingSendQueue as Kc, createOutgoingQueueMetrics as Gc, StreamEndpointResolver as Yc, subscribeConversationActivity as Jc, sessionListPresence as Xc, outgoingThreadKey as Qc, fallbackTransportSelected as Zc, shouldHoldOutgoingForNexus as eu, outgoingQueueBannerText as tu, reduceReachLatch as mr, flushOutgoingMessages as nu, shouldAutoFlushOutgoing as ru, voiceActivityStore as Rt, buildContactThreadIndex as au, conversationHighlightsAgent as Pa, partitionTimelineRuns as su, selectPromotedCheckBackRun as ou, parseScheduleCheckBackResult as iu, isCheckBackOverdue as lo, isScheduleCheckBackTool as Oi, isCheckBackWaiting as lu, checkBackRemainingMs as cu, isCheckBackTriggerSettledError as uu, formatCheckBackCountdown as du, explainLastAction as hu, parsePrecedentUse as fu, parseMediaImages as mu, presentToolRunRow as pu, explainHasReason as gu, explainInputFromRun as yu, isVoiceBubble as bu, isPostedFromVoice as vu, filterSttModelsForPicker as La, modelHasSttCapability as co, DictationFailure as Dt, micFailureCode as _u, DEFAULT_SPEECH_CHUNKING_CONFIG as xu, hashContent as Iu, splitSpeechChunks as Cu, nextSpeechChunk as ku, getContactTts as Nu, listAudioModels as Fi, listTtsVoices as wu, setContactTts as Su, clearContactTts as uo, createAndPollTts as Au, playAudioUrl as Tu, parseMentions as Mu, isRetryableOutgoingFailure as Eu, latestUnsentUserTurnId as Ru, decideDictationCapture as ta, createLiveSttSession as Pu, connectLiveSttWebSocket as Lu, transcribeOrNull as Uu, transcriptionFailureCode as $u, uploadOptsForChatFileDestination as Bu, fundingQuickSelectModel as Du, guestContinuePresentation as Ou, UNTITLED_CONVERSATION_LABEL as Fu, resolveConversationLabel as ji, ownerMarkUrl as ju, parseOwnerAttribution as qu, conversationPartnerNameOf as Hu, createPresenceStore as Ua, createVoiceModeState as Wu, readPresenceFromProfile as zu, createSpeakTurnController as Vu, collectSubAgentRuns as Ku, visibleSubAgentStripRuns as Gu, isActiveSubAgentStripStatus as Yu, messageAgentRun as Ju, getAgentRun as Xu, cancelAgentRun as Qu, resumeAgentRun as Zu, pauseAgentRun as ed, usageBarModel as $a, HOSTING_BADGE_LABELS as td, DATA_POLICY_BADGE_LABELS as na, modelPriceSymbols as nd, chatModelPriceLevel as rd, isChatAgentPickerModel as ad, modeLabel as Ln, planProgressLabel as sd, mergeParticipantPresenceV1 as kr, writePresenceIntoProfilePatch as qi, resolveConversationListMode as od, parseHighlightAgentId as id, buildWorkingOnSummary as ld, buildPermissionSummary as Hi, threadEmptyLabel as cd, resolveDisplayAvatar as ud, lockedAgentVisibleName as dd, contextUsageModel as hd, parseLockedAgent as fd, createNexusChat as md, initialFundingGate as pd, createAgentAccessClient as gd, applyAccessDecision as yd, applyTurnFailure as bd, MemoryChatCacheAdapter as vd, resolveReasoningEffortLevels as _d, workingOnRunsFromTurns as xd, isUnreachableLabel as Id, filterConversationsForLockedAgent as ho, modelSupportsSttStream as Cd, permissionSummaryIsEmpty as fo, selectFunding as mo, sessionErrorAfterFailure as kd } from "@nexus/chat-core";
import { DEFAULT_FEATURES as sb, VoiceActivityStore as ob, buildPermissionSummary as ib, buildWorkingOnSummary as lb, createNexusChat as cb, createPresenceStore as ub, createVoiceModeState as db, explainHasReason as hb, explainInputFromRun as fb, explainLastAction as mb, findChatContact as pb, maskAudience as gb, mergeParticipantPresenceV1 as yb, modeLabel as bb, parseModeChangedEvent as vb, parseParticipantPresenceV1 as _b, parsePendingPauseCard as xb, parsePlanCard as Ib, parsePlanPointer as Cb, parseUserChoiceQuestion as kb, permissionSummaryIsEmpty as Nb, planProgressLabel as wb, readPresenceFromProfile as Sb, summarizeArgs as Ab, useModeTransition as Tb, voiceActivityStore as Mb, workingOnRunsFromTurns as Eb, writePresenceIntoProfilePatch as Rb } from "@nexus/chat-core";
import { registerNativeHomeWidgets as Nd, registerHomeWidgets as wd, resolveHomeLayout as Sd, homeCacheKey as Ad, readCachedHomeWidget as Td, runHomeWidget as Md, writeCachedHomeWidget as Ed, homeCacheFromAdapter as po } from "@nexus/chat-home";
import { shouldPersistAssetUrl as go, fetchCachedPictureObjectUrl as Rd } from "@nexus/character-kit/asset-cache";
import { marked as Ba } from "marked";
import Wi from "dompurify";
var zi = {
  bg: "#0f1117",
  surface: "#1a1d27",
  text: "#e8eaef",
  muted: "#8b919e",
  accent: "#5b8def",
  border: "#2a2f3d",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
}, Pd = {
  bg: "#f6f8fb",
  surface: "#ffffff",
  text: "#0f172a",
  muted: "#64748b",
  accent: "#2563eb",
  border: "#dbe2ea",
  fontFamily: "'Open Sans Variable', 'Open Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
function Da(e) {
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
const Ld = Da(zi), Ud = Da(zi), $d = Da(Pd), Bd = {
  light: $d,
  dark: Ud
};
function Dd(e) {
  return Bd[e === "light" ? "light" : "dark"];
}
const yo = {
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
function Od(e = {}) {
  const t = { ...Ld, ...e }, n = {};
  for (const r of Object.keys(yo)) {
    const a = t[r];
    a != null && a !== "" && (n[yo[r]] = String(a));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function Vi(e, t = {}) {
  const n = Od(t);
  for (const [r, a] of Object.entries(n))
    e.style.setProperty(r, a);
}
function Fy(e, t) {
  Vi(e, Dd(t));
}
async function Yt(e, t, n, r) {
  const a = n || Pn(e.getState().contacts, t) || { id: t };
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
          const d = await e.listMessages(c, { limit: 50 });
          e.rehydrateTurns(
            d.map((m) => ({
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
  const o = e.getState(), i = o.panels[o.activePanelIndex];
  return { conversationId: (i == null ? void 0 : i.conversationId) || o.conversationId };
}
async function Ki(e, t, n) {
  if (typeof t.listMessages == "function") {
    const i = await t.listMessages(n, { limit: 80 });
    t.rehydrateTurns(
      i.map((l) => ({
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
  const r = await e.send("anx.communicate.conversations.get", { conversationId: n }), a = r && typeof r == "object" && "data" in r ? r.data : r, o = Array.isArray(a == null ? void 0 : a.messages) ? a.messages : Array.isArray(a == null ? void 0 : a.turns) ? a.turns : [];
  t.rehydrateTurns(
    o.map((i) => ({
      id: i.id,
      role: String(i.role || "assistant"),
      content: String(i.content ?? i.text ?? ""),
      toolCalls: Array.isArray(i.toolCalls) ? i.toolCalls : void 0,
      attachments: i.attachments,
      createdAt: i.createdAt || null,
      senderId: i.senderId || null,
      senderName: i.senderName || null
    })),
    { conversationId: n, detachStream: !0 }
  ), typeof (a == null ? void 0 : a.usage) == "object" && t.applyUsage(a.usage);
}
class Fd extends Wc {
  constructor() {
    super(...arguments), this.state = { error: null };
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  componentDidCatch(t, n) {
    console.error("[nexus] applet render failed", this.props.label ?? "", t, n.componentStack);
  }
  render() {
    return this.state.error ? /* @__PURE__ */ u("div", { className: "nexus-chat-applet-error", role: "alert", children: [
      /* @__PURE__ */ s("strong", { children: this.props.label ? `${this.props.label} failed to load` : "This applet failed to load" }),
      /* @__PURE__ */ s("span", { children: this.state.error.message }),
      /* @__PURE__ */ s("button", { type: "button", onClick: () => this.setState({ error: null }), children: "Try again" })
    ] }) : this.props.children;
  }
}
const jd = {
  "home.title": "Home",
  "home.refresh": "Refresh",
  "home.retry": "Retry",
  "home.loading": "Loading…",
  "home.empty": "Nothing here yet.",
  "home.showAll": "Show all",
  "home.install": "Install app",
  "home.grant": "Grant access",
  "home.notifications.title": "Notifications",
  "home.notifications.markRead": "Mark read",
  "home.notifications.unread": "unread",
  "home.notifications.important": "important",
  "home.notifications.on": "On",
  "home.notifications.off": "Off",
  "home.notifications.configure": "Notification settings",
  "home.apps.title": "Apps",
  "home.apps.chat": "Chat",
  "home.apps.open": "Open",
  "home.work.title": "Work",
  "home.work.tasks": "Tasks",
  "home.work.notes": "Notes",
  "home.work.crm": "CRM activity",
  "home.recentFiles.title": "Recent files",
  "home.recentFiles.storage": "Storage",
  "home.recentFiles.workspace": "Workspace",
  "home.recentFiles.dataRoom": "Data room",
  "home.actions.title": "Needs action"
};
function bo(e, t) {
  if (!e) return;
  const n = Date.parse(e);
  if (Number.isNaN(n)) return;
  const r = n - Date.now(), a = Math.abs(r), o = [
    ["year", 365 * 24 * 36e5],
    ["month", 30 * 24 * 36e5],
    ["day", 24 * 36e5],
    ["hour", 36e5],
    ["minute", 6e4]
  ];
  for (const [i, l] of o)
    if (a >= l)
      try {
        return new Intl.RelativeTimeFormat(t || void 0, { numeric: "auto" }).format(
          Math.round(r / l),
          i
        );
      } catch {
        return;
      }
}
function qd(e) {
  return Array.isArray(e) ? e.filter((t) => t && typeof t == "object") : [];
}
function ve(e) {
  return typeof e == "string" && e.trim() ? e : void 0;
}
function Hd(e) {
  return Array.isArray(e) ? e.map((t) => ve(t)).filter((t) => !!t) : [];
}
function vo(e) {
  const t = (e ?? "").trim().split(/\s+/).filter(Boolean);
  if (!t.length) return "?";
  const n = t[0][0] ?? "", r = t.length > 1 ? t[t.length - 1][0] ?? "" : "";
  return `${n}${r}`.toUpperCase() || "?";
}
function Wd({
  chat: e,
  client: t,
  identity: n,
  cache: r,
  identities: a,
  sendAs: o,
  publicFilesBaseUrl: i,
  portalBaseUrl: l,
  layout: c,
  applets: d,
  widgets: m,
  enableNativeWidgets: f = !0,
  refreshToken: v = 0,
  locale: k,
  t: _,
  onOpenAgent: y,
  onOpenUrl: w,
  onOpenFile: g,
  onOpenWidget: S,
  onActionPerformed: I,
  notificationsEnabled: p,
  onToggleNotifications: b,
  onConfigureNotifications: A,
  onInstallApp: O,
  onGrant: j,
  onError: E
}) {
  const C = V(_);
  C.current = _;
  const R = V(w);
  R.current = w;
  const L = V(y);
  L.current = y;
  const $ = V(g);
  $.current = g;
  const M = V(E);
  M.current = E;
  const T = V(I);
  T.current = I;
  const D = V(o);
  D.current = o;
  const Y = (a ?? []).map((W) => `${W.key}:${W.kind}:${W.orgId ?? ""}`).join("|"), G = he(() => {
    if (a != null && a.length)
      return a.map((W) => ({ ...W }));
  }, [Y]), ue = G != null && G.length ? G.map((W) => W.key).sort().join(",") : n.key, ne = he(
    () => ({
      key: n.key,
      userId: n.userId,
      orgId: n.orgId,
      locale: n.locale
    }),
    [n.key, n.userId, n.orgId, n.locale]
  ), J = se(
    (W) => C.current ? C.current(W) : jd[W] ?? W,
    []
  ), [ie, pe] = N({}), [fe, xe] = N([]), Pe = V(0), le = JSON.stringify(c ?? {});
  z(() => {
    f && Nd();
    const W = [...d ?? [], ...m ?? []];
    W.length && wd(W), xe(Sd(c));
  }, [le, d, m, f]);
  const nt = he(
    () => ({
      command: { send: (W, ye) => t.send(W, ye) },
      cache: r,
      identity: ne,
      identities: G,
      publicFilesBaseUrl: i,
      portalBaseUrl: l,
      locale: k,
      t: J,
      openConversation: (W) => {
        L.current ? L.current(W) : e && Yt(e, W);
      },
      openUrl: (W) => {
        var ye;
        return (ye = R.current) == null ? void 0 : ye.call(R, W);
      },
      sendAs: (W, ye, Ce) => D.current ? D.current(W, ye, Ce) : t.send(ye, Ce),
      now: () => Date.now()
    }),
    [t, r, ne, G, i, l, k, J, e]
  ), Q = se(
    async (W, ye) => {
      const Ce = Pe.current;
      pe((Te) => {
        var _t;
        return {
          ...Te,
          [W.id]: { variant: ye, result: ((_t = Te[W.id]) == null ? void 0 : _t.result) ?? null, loading: !0 }
        };
      });
      const Le = Ad(W.id, ue, ye), De = await Td(r, Le);
      if (Ce !== Pe.current) return;
      De && pe((Te) => ({ ...Te, [W.id]: { variant: ye, result: De, loading: !0 } }));
      const ke = await Md(W, nt, { variant: ye });
      Ce === Pe.current && (await Ed(r, Le, ke), pe((Te) => ({ ...Te, [W.id]: { variant: ye, result: ke, loading: !1 } })));
    },
    [r, nt, ue]
  ), _e = se(() => {
    var W, ye;
    Pe.current += 1;
    for (const Ce of fe) {
      const Le = Ce.defaultVariant || ((ye = (W = Ce.variants) == null ? void 0 : W[0]) == null ? void 0 : ye.id);
      Q(Ce, Le).catch((De) => {
        var ke;
        (ke = M.current) == null || ke.call(M, De instanceof Error ? De.message : String(De));
      });
    }
  }, [fe, Q]);
  z(() => (_e(), () => {
    Pe.current += 1;
  }), [_e, v]);
  const Ae = se(
    (W, ye) => {
      Pe.current += 1, Q(W, ye.id).catch(
        (Ce) => {
          var Le;
          return (Le = M.current) == null ? void 0 : Le.call(M, Ce instanceof Error ? Ce.message : String(Ce));
        }
      );
    },
    [Q]
  ), je = se(
    (W) => {
      (L.current ? Promise.resolve(L.current(W)) : e ? Yt(e, W) : Promise.resolve()).catch(
        (Ce) => {
          var Le;
          return (Le = M.current) == null ? void 0 : Le.call(M, Ce instanceof Error ? Ce.message : String(Ce));
        }
      );
    },
    [e]
  ), Ve = se((W) => {
    var ye;
    if ($.current) {
      $.current(W);
      return;
    }
    W.openPath && ((ye = R.current) == null || ye.call(R, W.openPath));
  }, []), rt = se(
    async (W, ye, Ce, Le) => {
      var De, ke;
      try {
        await Ce.perform(nt, Le), (De = T.current) == null || De.call(T, W.id, Ce.id);
      } catch (Te) {
        (ke = M.current) == null || ke.call(M, Te instanceof Error ? Te.message : String(Te));
      }
      await Q(W, ye);
    },
    [nt, Q]
  );
  return fe.length ? /* @__PURE__ */ u("div", { className: "nexus-chat-home", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat-home__head", children: [
      /* @__PURE__ */ s("h2", { children: J("home.title") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: _e, children: J("home.refresh") })
    ] }),
    /* @__PURE__ */ s("div", { className: "nexus-chat-home__grid", children: fe.map((W) => {
      var Le, De, ke;
      const ye = ie[W.id], Ce = (ye == null ? void 0 : ye.variant) || W.defaultVariant || ((De = (Le = W.variants) == null ? void 0 : Le[0]) == null ? void 0 : De.id);
      return /* @__PURE__ */ s(Fd, { label: J(W.titleKey), children: /* @__PURE__ */ u("section", { className: "nexus-chat-home__card", "aria-label": J(W.titleKey), children: [
        /* @__PURE__ */ u("header", { className: "nexus-chat-home__card-head", children: [
          /* @__PURE__ */ s("h3", { children: J(W.titleKey) }),
          W.id === "notifications" ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__card-actions", children: [
            typeof p == "boolean" ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                role: "switch",
                "aria-checked": p,
                className: `nexus-chat-home__switch${p ? " is-on" : ""}`,
                title: J("home.notifications.configure"),
                onClick: () => b == null ? void 0 : b(!p),
                disabled: !b,
                children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat-home__switch-knob", "aria-hidden": "true" }),
                  /* @__PURE__ */ s("span", { children: J(
                    p ? "home.notifications.on" : "home.notifications.off"
                  ) })
                ]
              }
            ) : null,
            A ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__iconbtn",
                title: J("home.notifications.configure"),
                "aria-label": J("home.notifications.configure"),
                onClick: A,
                children: /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "⚙" })
              }
            ) : null
          ] }) : null,
          (ke = W.variants) != null && ke.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__variants", role: "tablist", children: W.variants.map((Te) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": Te.id === Ce,
              className: `nexus-chat-home__variant${Te.id === Ce ? " is-on" : ""}`,
              onClick: () => Ae(W, Te),
              children: J(Te.titleKey)
            },
            Te.id
          )) }) : null
        ] }),
        /* @__PURE__ */ s(
          zd,
          {
            def: W,
            state: ye,
            label: J,
            locale: k,
            openAgent: je,
            openFile: Ve,
            onOpenUrl: w,
            onInstallApp: O,
            onGrant: j,
            onOpenWidget: S,
            onAction: (Te, _t) => void rt(W, Ce, Te, _t),
            onRetry: () => void Q(W, Ce)
          }
        )
      ] }) }, W.id);
    }) })
  ] }) : null;
}
function zd({
  def: e,
  state: t,
  label: n,
  locale: r,
  openAgent: a,
  openFile: o,
  onOpenUrl: i,
  onInstallApp: l,
  onGrant: c,
  onOpenWidget: d,
  onAction: m,
  onRetry: f
}) {
  var I;
  if (!(t != null && t.result))
    return /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.loading") });
  const { result: v } = t;
  if (v.status === "permission" && v.gap) {
    const p = v.gap;
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: p.message }),
      p.kind === "install_app" ? /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => l == null ? void 0 : l(p.clientId),
          disabled: !l,
          children: n("home.install")
        }
      ) : /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => c == null ? void 0 : c(p),
          disabled: !c,
          children: n("home.grant")
        }
      )
    ] });
  }
  if (v.status === "error")
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: ((I = v.error) == null ? void 0 : I.message) || n("home.empty") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: f, children: n("home.retry") })
    ] });
  const k = qd(v.data), _ = (p) => {
    var b;
    return ((b = e.itemActions) == null ? void 0 : b.call(e, p)) ?? [];
  }, y = v.stats ?? [], w = v.total !== void 0 && v.total > k.length && !!d, g = y.length || w ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__footer", children: [
    y.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__stats", children: y.map((p) => /* @__PURE__ */ u(
      "span",
      {
        className: `nexus-chat-home__stat nexus-chat-home__stat--${p.tone ?? "muted"}`,
        children: [
          /* @__PURE__ */ s("strong", { children: p.value }),
          " ",
          n(p.labelKey)
        ]
      },
      p.id
    )) }) : null,
    w ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat-home__showall",
        onClick: () => d == null ? void 0 : d(e.id),
        children: n("home.showAll")
      }
    ) : null
  ] }) : null;
  if (v.status === "empty")
    return /* @__PURE__ */ u(vt, { children: [
      /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.empty") }),
      g
    ] });
  if (e.id === "notifications")
    return /* @__PURE__ */ u(vt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: k.map((p, b) => {
        const A = ve(p.id) || String(b), O = p.read === !0, j = ve(p.priority), E = ve(p.sourceLabel), C = ve(p.body), R = bo(ve(p.createdAt), r), L = Hd(p.tags), $ = _(p).find((M) => M.id === "mark-read");
        return /* @__PURE__ */ u(
          "li",
          {
            className: `nexus-chat-home__notif${O ? "" : " is-unread"}`,
            children: [
              ve(p.avatarUrl) ? /* @__PURE__ */ s(
                "img",
                {
                  className: "nexus-chat-home__avatar",
                  src: String(p.avatarUrl),
                  alt: ""
                }
              ) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: vo(E || ve(p.title)) }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-copy", children: [
                /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-title", children: [
                  j ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat-home__priority nexus-chat-home__priority--${j.toLowerCase()}`,
                      children: j
                    }
                  ) : null,
                  /* @__PURE__ */ s("strong", { children: ve(p.title) })
                ] }),
                E ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: E }) : null,
                C ? /* @__PURE__ */ s("p", { className: "nexus-chat-home__clamp", children: C }) : null,
                L.length ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__tags", children: L.slice(0, 3).map((M) => /* @__PURE__ */ s("span", { className: "nexus-chat-home__tag", children: M }, M)) }) : null
              ] }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
                ve(p.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(p.identityLabel) }) : null,
                R ? /* @__PURE__ */ s("span", { children: R }) : null,
                !O && $ ? /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat-home__linkbtn",
                    onClick: () => m($, p),
                    children: n($.titleKey)
                  }
                ) : null
              ] })
            ]
          },
          A
        );
      }) }),
      g
    ] });
  if (e.id === "apps")
    return /* @__PURE__ */ u(vt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: k.map((p, b) => {
        const A = ve(p.clientId) || String(b), O = ve(p.name), j = Array.isArray(p.agents) ? p.agents : [], E = j.length ? ve(j[0].id) : void 0, C = ve(p.homepageUrl), R = ve(p.logoUrl);
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__app", children: [
          R ? /* @__PURE__ */ s("img", { className: "nexus-chat-home__logo", src: R, alt: "" }) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__logo nexus-chat-home__logo--fallback", children: vo(O) }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-body", children: [
            /* @__PURE__ */ s("strong", { children: O }),
            ve(p.tagline) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(p.tagline) }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-actions", children: [
            E ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => a(E),
                children: n("home.apps.chat")
              }
            ) : null,
            C ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => i == null ? void 0 : i(C),
                disabled: !i,
                children: n("home.apps.open")
              }
            ) : null
          ] })
        ] }, A);
      }) }),
      g
    ] });
  const S = e.id === "recent-files";
  return /* @__PURE__ */ u(vt, { children: [
    /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: k.map((p, b) => {
      const A = ve(p.id) || ve(p.clientId) || String(b), O = ve(p.title) || ve(p.name) || ve(p.leadTitle) || A, j = ve(p.subtitle) || ve(p.body) || ve(p.tagline), E = bo(
        ve(p.updatedAt) || ve(p.createdAt) || ve(p.dueAt),
        r
      ), C = ve(p.deepLink) || ve(p.openPath), R = ve(p.source), L = S ? ve(p.sourceName) || n(R === "data_room" ? "home.recentFiles.dataRoom" : R === "workspace" ? "home.recentFiles.workspace" : "home.recentFiles.storage") : void 0, $ = _(p);
      return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat-home__row-main",
            onClick: () => {
              if (S) {
                const T = ve(p.url);
                o({
                  id: A,
                  name: ve(p.name) || O,
                  mimeType: ve(p.contentType),
                  url: T,
                  downloadUrl: T,
                  openPath: ve(p.openPath)
                });
                return;
              }
              C && (i == null || i(C));
            },
            disabled: !C && !S,
            children: [
              /* @__PURE__ */ s("strong", { children: O }),
              L ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__source", children: L }) : null,
              j ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: j }) : null
            ]
          }
        ),
        /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
          ve(p.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(p.identityLabel) }) : null,
          ve(p.status) ? /* @__PURE__ */ s("span", { children: String(p.status) }) : null,
          E ? /* @__PURE__ */ s("span", { children: E }) : null,
          $.map((T) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__linkbtn",
              onClick: () => m(T, p),
              children: n(T.titleKey)
            },
            T.id
          ))
        ] })
      ] }, A);
    }) }),
    g
  ] });
}
const Vd = {
  ...Vc,
  adminPanels: !1,
  homeDashboard: !0
};
function Kd(e) {
  return { ...Vd, ...e || {} };
}
function Gd(e) {
  const { adminPanels: t, homeDashboard: n, ...r } = e;
  return r;
}
function Gi(e) {
  return Bi(
    (t) => e.subscribe(t),
    () => e.getState(),
    () => e.getState()
  );
}
function Yd(e) {
  return Bi(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function Jd(e) {
  const t = Gi(e), n = t.panels[t.activePanelIndex] || null;
  return { state: t, panel: n };
}
const ra = {
  info: (e, t) => {
    console.info(e, t);
  },
  warn: (e, t) => {
    console.warn(e, t);
  }
};
function Xd(e) {
  var ne;
  const t = V(null);
  t.current || (t.current = Kc());
  const n = t.current, r = V(Gc({ logger: ra })), [a, o] = N(0), [i, l] = N("disconnected"), [c, d] = N(!1), [m, f] = N(!1), v = V(!1), k = V(!1), _ = () => o((J) => J + 1), {
    chat: y,
    client: w,
    conversationId: g,
    contactId: S,
    contactStatus: I,
    streaming: p,
    nexusUnavailable: b,
    fallbackTransport: A
  } = e;
  z(() => (d(y.hasLiveStream()), y.subscribe(() => {
    d(y.hasLiveStream());
  })), [y]);
  const O = V(e.onInboxEvent);
  O.current = e.onInboxEvent, z(() => {
    if (!(w != null && w.send)) return;
    const J = new Yc();
    return Jc({
      client: w,
      streamResolver: J,
      isLiveConnected: () => {
        try {
          return y.hasLiveStream();
        } catch {
          return !1;
        }
      },
      // Was a no-op, so a background agent message (self-wake / reminder) never
      // reached the host: the sidebar badge stayed stale and an open thread
      // stayed blank until the user clicked the conversation again.
      onEvent: (ie) => {
        var pe;
        return (pe = O.current) == null ? void 0 : pe.call(O, ie);
      },
      onConnectionStatus: (ie) => l(ie)
    });
  }, [y, w]);
  const j = Xc({
    contactStatus: I,
    activityConnectionStatus: i,
    liveStreamConnected: c
  }), E = Qc({ conversationId: g, contactId: S }), C = b || Zc(A), R = eu({
    hostUnavailable: C,
    presence: j,
    nexusReplyDelivered: m
  }), L = n.listForThread(E), $ = tu({
    count: L.length,
    lastError: (ne = L[0]) == null ? void 0 : ne.lastError,
    presence: j,
    nexusReplyDelivered: m
  }), M = se(() => {
    f((J) => mr(J, { type: "nexus_reply" })), v.current = !1;
  }, []), T = se(() => {
    let J = !1;
    try {
      J = y.hasLiveStream();
    } catch {
      J = !1;
    }
    f((ie) => mr(ie, { type: "transport_failure", liveStreamConnected: J }));
  }, [y]), D = se(
    async (J) => {
      if (k.current) return;
      const ie = n.listForThread(E);
      if (ie.length) {
        k.current = !0;
        try {
          if (await nu({
            items: ie,
            reason: J,
            threadKey: E,
            metrics: r.current,
            logger: ra,
            shouldSend: (fe) => n.list().some((xe) => xe.id === fe.id),
            send: async (fe) => {
              const xe = await y.sendMessage(fe.text, {
                conversationId: g || void 0,
                contactId: S || void 0,
                attachments: fe.attachmentRefs,
                ...fe.modelOverride ? { modelOverride: fe.modelOverride } : {},
                ...fe.reasoningEffort ? { reasoningEffort: fe.reasoningEffort } : {},
                bypassFallback: !0
              });
              return xe.ok && xe.transport !== "fallback" && f((Pe) => mr(Pe, { type: "nexus_reply" })), xe;
            },
            onSent: (fe) => n.remove(fe.id),
            onFailed: (fe, xe) => n.markError(fe.id, xe)
          }) === "failed") {
            let fe = !1;
            try {
              fe = y.hasLiveStream();
            } catch {
              fe = !1;
            }
            f(
              (xe) => mr(xe, { type: "transport_failure", liveStreamConnected: fe })
            );
          }
        } finally {
          k.current = !1, _();
        }
      }
    },
    [y, S, g, n, E]
  );
  z(() => {
    if (!(j === "online" || m)) {
      v.current = !1;
      return;
    }
    ru({
      pending: n.listForThread(E).length,
      streaming: p,
      presence: j,
      nexusReplyDelivered: m,
      flushAttempted: v.current
    }) && (v.current = !0, D("auto"));
  }, [D, m, j, n, a, p, E]);
  const Y = se(() => {
    v.current = !0, D("manual");
  }, [D]), G = se(() => {
    const J = n.cancelThread(E);
    if (!J.length) {
      ra.warn("outgoing_queue_cancel_empty", { threadKey: E });
      return;
    }
    const ie = J.map((pe) => pe.localTurnId).filter((pe) => !!pe);
    ie.length && y.discardLocalUnsentTurns(ie), r.current.record("cancelled", J.length), _();
  }, [y, n, E]), ue = se(() => {
    r.current.record("enqueued"), _();
  }, []);
  return {
    queue: n,
    revision: a,
    queueCount: L.length,
    bannerText: $,
    // Holding for Nexus is the only reason to skip the host fallback.
    // A missing grant does not. The queue flush retries Nexus on its own.
    bypassFallback: R,
    presence: j,
    nexusReplyDelivered: m,
    threadKey: E,
    retry: Y,
    cancel: G,
    noteNexusReply: M,
    noteTransportFailure: T,
    noteQueued: ue
  };
}
function Rr(e, t = Rt) {
  const [n, r] = N(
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
  return z(() => e ? (r(t.getState(e)), t.subscribe((o) => {
    o.conversationId === e && r(t.getState(e));
  })) : void 0, [e, t]), n;
}
const Qd = 4e3;
function wt(e) {
  return !!e && typeof e == "object";
}
function Zd(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (!wt(n) || typeof n.token != "string" || !n.token) continue;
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
function eh(e) {
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return null;
    }
  if (!wt(t) || typeof t.type != "string") return null;
  switch (t.type) {
    case "auth":
      if (typeof t.token != "string") return null;
      const n = Zd(t.identities);
      return {
        type: "auth",
        token: t.token,
        identity: wt(t.identity) ? t.identity : {},
        apiBaseUrl: typeof t.apiBaseUrl == "string" ? t.apiBaseUrl : void 0,
        ...n ? { identities: n } : {}
      };
    case "voiceCommand":
      return t.action !== "mute" && t.action !== "hangup" && t.action !== "expand" ? null : { type: "voiceCommand", action: t.action };
    case "theme":
      return { type: "theme", theme: wt(t.theme) ? t.theme : {} };
    case "locale":
      return { type: "locale", locale: String(t.locale || "en") };
    case "route":
      return {
        type: "route",
        route: t.route === "scene" ? "scene" : "chat",
        params: wt(t.params) ? t.params : void 0
      };
    case "appRoute":
      return {
        type: "appRoute",
        context: wt(t.context) ? t.context : null
      };
    case "wakeUnlock":
      return { type: "wakeUnlock", unlocked: t.unlocked !== !1 };
    case "openContact":
      return { type: "openContact", contactId: String(t.contactId || "") };
    case "pageSitemap":
      return { type: "pageSitemap", pages: th(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: rh(t.screen) };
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
      return ah(t);
    default:
      return null;
  }
}
function th(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!wt(n)) continue;
    const r = typeof n.path == "string" ? n.path.trim() : "";
    r && t.push({
      path: r,
      title: typeof n.title == "string" ? n.title : r,
      ...typeof n.summary == "string" ? { summary: n.summary } : {}
    });
  }
  return t;
}
function nh(e) {
  if (!wt(e)) return null;
  const t = typeof e.name == "string" ? e.name.trim() : "";
  if (!t) return null;
  const n = wt(e.parameters) ? e.parameters : null;
  return {
    name: t,
    description: typeof e.description == "string" ? e.description : void 0,
    ...n ? {
      parameters: {
        type: typeof n.type == "string" ? n.type : "object",
        properties: wt(n.properties) ? n.properties : {},
        ...Array.isArray(n.required) ? { required: n.required.map(String) } : {}
      }
    } : {}
  };
}
function rh(e) {
  if (!wt(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(nh).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function ah(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, Qd);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let Yi = [];
function Oa() {
  return typeof window > "u" ? Yi : window.__ANX_PENDING_HOST_MSGS || [];
}
function Fa(e) {
  if (typeof window > "u") {
    Yi = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function sh(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = Oa();
  Fa([...t.filter((n) => n.type !== e.type), e]);
}
function oh() {
  const e = Oa();
  return Fa(e.filter((t) => t.type === "prefillComposer")), e;
}
function ih(e) {
  Fa(Oa().filter((t) => t.type !== e));
}
function Ji(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = eh(n.data);
    r && (sh(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of oh())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function jy(e, t) {
  const n = Ji({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const lh = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function ch(e, t) {
  var a;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && lh.has(r.contactType) ? r.contactId : ((a = e.selectedAgentId) == null ? void 0 : a.trim()) || "";
}
function uh(e, t) {
  var a;
  const n = ch(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function dh(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = uh(n, e.message.contactId);
    t = !!r, r && Yt(e.chat, r).catch((a) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: a instanceof Error ? a.message : String(a)
      });
    });
  } finally {
    ih("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function hh(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function fh(e, t) {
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
function mh(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function ph(e, t) {
  if (t != null && t.length) {
    const n = au(e, t), r = new Map(n.map((a, o) => [a.contactId, o]));
    return [...e].sort(
      (a, o) => (r.get(a.id) ?? 999) - (r.get(o.id) ?? 999)
    );
  }
  return [...e].sort((n, r) => {
    const a = n.unreadCount || 0, o = r.unreadCount || 0;
    return o !== a ? o - a : n.name.localeCompare(r.name, void 0, { sensitivity: "base" });
  });
}
function Ot({
  src: e,
  assetId: t,
  alt: n = "",
  className: r,
  style: a,
  fallback: o = null
}) {
  const [i, l] = N(!1), [c, d] = N(() => e ? go(e) ? null : e : null);
  return z(() => {
    if (l(!1), !e) {
      d(null);
      return;
    }
    if (!go(e)) {
      d(e);
      return;
    }
    let m = !1, f = null;
    return d(null), Rd(e, { assetId: t }).then((v) => {
      if (m) {
        URL.revokeObjectURL(v);
        return;
      }
      f = v, d(v);
    }).catch(() => {
      m || d(e);
    }), () => {
      m = !0, f && URL.revokeObjectURL(f);
    };
  }, [e, t]), !c || i ? /* @__PURE__ */ s(vt, { children: o }) : /* @__PURE__ */ s("img", { src: c, alt: n, className: r, style: a, onError: () => l(!0) });
}
function gh(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function yh({
  contact: e,
  active: t,
  highlighted: n,
  onOpen: r,
  onContext: a,
  onLongPress: o
}) {
  var d, m;
  const i = ((m = (d = e.name) == null ? void 0 : d.slice(0, 1)) == null ? void 0 : m.toUpperCase()) || "?", l = V(null), c = () => {
    l.current && (clearTimeout(l.current), l.current = null);
  };
  return /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: `nexus-chat__contact${t ? " nexus-chat__contact--active" : ""}${n ? " nexus-chat__contact--highlight" : ""}`,
      "aria-current": n ? "true" : void 0,
      onClick: r,
      onContextMenu: a,
      onTouchStart: () => {
        c(), l.current = setTimeout(o, 550);
      },
      onTouchEnd: c,
      onTouchMove: c,
      onTouchCancel: c,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__avatar", children: e.avatarUrl ? /* @__PURE__ */ s(Ot, { src: e.avatarUrl, alt: "", fallback: i }) : i }),
        /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: e.name }),
          /* @__PURE__ */ s("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: e.type })
        ] }),
        (e.unreadCount || 0) > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__badge", children: e.unreadCount }) : null
      ]
    }
  );
}
function bh({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: a,
  slots: o,
  onActionSheet: i
}) {
  const l = ph(t, n), c = o == null ? void 0 : o.contactRow, d = async (m) => {
    await Yt(e, m.id, m);
  };
  return /* @__PURE__ */ s("div", { className: "nexus-chat__list", role: "list", children: l.map((m) => {
    const f = m.id === r;
    return c ? /* @__PURE__ */ s("div", { role: "listitem", children: /* @__PURE__ */ s(
      c,
      {
        contact: m,
        active: f,
        onOpen: () => void d(m)
      }
    ) }, m.id) : /* @__PURE__ */ s(
      yh,
      {
        contact: m,
        active: f,
        highlighted: Pa(
          {
            virtualEmployeeId: m.virtualEmployeeId,
            agentId: m.agentId,
            contactId: m.id,
            id: m.id
          },
          a
        ),
        onOpen: () => void d(m),
        onContext: (v) => {
          v.preventDefault(), i == null || i(m.id);
        },
        onLongPress: () => i == null ? void 0 : i(m.id)
      },
      m.id
    );
  }) });
}
Ba.setOptions({ gfm: !0, breaks: !0 });
const vh = "nexus-chat-markdown";
function _h(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var a;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (a = n.parentNode) == null || a.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function xh(e) {
  const t = Ba.parse(String(e || ""), { async: !1 }), n = Wi.sanitize(t, { USE_PROFILES: { html: !0 } });
  return _h(n);
}
function Ih(e) {
  return e === "error" || e === "reverted";
}
function Ch(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function kh(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return ou(t);
}
function Nh(e) {
  const t = e.runs, n = t.filter((i) => Ih(i.status)).length, r = Ch(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: a, plain: o } = su(t);
  if (!e.expanded) {
    const i = e.streaming, l = [...t].reverse().find((d) => d.status === "running") ?? t[t.length - 1], c = l && "tool" in l && l.tool || "a tool";
    return {
      mode: i ? "working" : "summary",
      items: a.map((d) => ({ run: d, fadeLevel: 0 })),
      hiddenCount: o.length,
      errorCount: n,
      summary: i ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: i ? null : kh(t)
    };
  }
  return {
    mode: "full",
    items: t.map((i) => ({ run: i, fadeLevel: 0 })),
    hiddenCount: 0,
    errorCount: n,
    summary: r,
    promotedCheckBack: null
  };
}
function wh({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = iu(e.result), [a, o] = N(Date.now()), [i, l] = N(!1), [c, d] = N(null), [m, f] = N(!1);
  if (z(() => {
    if (!r || r.wakeUp) return;
    const w = window.setInterval(() => o(Date.now()), 250);
    return () => window.clearInterval(w);
  }, [r]), z(() => {
    !r || r.wakeUp || m || !t || lo(r, a) && (f(!0), y());
  }, [r, a, t, m]), !Oi(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ s("span", { children: "Check-back complete" }) });
  const v = lu(r, a), k = cu(r, a), _ = lo(r, a);
  async function y() {
    if (!(!t || i)) {
      l(!0), d(null);
      try {
        await n.triggerCheckBack(t);
      } catch (w) {
        uu(w) ? d(null) : d(w instanceof Error ? w.message : String(w));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: "Check-back" }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ s("div", { children: v && !_ ? du(k / 1e3) : _ ? "Due now" : "—" })
    ] }),
    t ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn",
        disabled: i,
        onClick: () => void y(),
        children: i ? "Triggering…" : "Resume now"
      }
    ) : null,
    c ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: c }) : null
  ] });
}
function Sh({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, o] = N(!1), i = t ?? a, l = hu(r);
  return /* @__PURE__ */ u(
    "span",
    {
      className: e,
      "data-nexus-surface": "explain-action",
      style: { display: "inline-flex", flexDirection: "column", gap: 4 },
      children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat__chip",
            "aria-expanded": i,
            title: "Why did the agent do this?",
            onClick: () => {
              const d = !i;
              n ? n(d) : o(d);
            },
            style: { padding: "1px 8px", cursor: "pointer" },
            children: [
              "Why? ",
              l.needsApproval ? "⚠︎ " : "",
              l.title
            ]
          }
        ),
        i ? /* @__PURE__ */ u(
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
              l.argSummary ? /* @__PURE__ */ u("span", { style: { display: "block", opacity: 0.75 }, children: [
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
function Ah({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = fu(e.result), [a, o] = N(""), [i, l] = N(!1), [c, d] = N(!1), [m, f] = N(!1), [v, k] = N(null);
  if (!r) return null;
  const _ = async () => {
    if (!(c || m)) {
      d(!0), k(null);
      try {
        const y = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: a.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!y.ok) {
          k(y.message || "Could not mark as not applicable");
          return;
        }
        f(!0), l(!1);
      } catch (y) {
        k(y instanceof Error ? y.message : String(y));
      } finally {
        d(!1);
      }
    }
  };
  return /* @__PURE__ */ u("span", { className: "nexus-precedent-chip", style: { display: "inline-flex", flexDirection: "column", gap: 4 }, children: [
    /* @__PURE__ */ u("span", { className: "nexus-precedent-chip__row", style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
      /* @__PURE__ */ u("span", { className: "nexus-chat__chip nexus-precedent-chip__label", title: r.summary || void 0, children: [
        "Precedent used",
        r.summary ? `: ${r.summary}` : ""
      ] }),
      m ? /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: "Flagged as not applicable" }) : /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-precedent-chip__action",
          "aria-expanded": i,
          disabled: c,
          onClick: () => l((y) => !y),
          children: "Not applicable"
        }
      )
    ] }),
    i && !m ? /* @__PURE__ */ u("span", { style: { display: "inline-flex", gap: 4 }, children: [
      /* @__PURE__ */ s(
        "input",
        {
          className: "nexus-precedent-chip__reason",
          type: "text",
          placeholder: "Why did it not fit? (optional)",
          "aria-label": "Why the precedent did not apply",
          value: a,
          disabled: c,
          onChange: (y) => o(y.target.value),
          onKeyDown: (y) => {
            y.key === "Enter" && _();
          }
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: c,
          onClick: () => void _(),
          children: "Send"
        }
      )
    ] }) : null,
    v ? /* @__PURE__ */ s("span", { className: "nexus-chat__error", children: v }) : null
  ] });
}
function _o(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function Th({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [o, i] = N(() => _o(a));
  z(() => {
    _o(a) && i(!0);
  }, [a]);
  const l = a === "error" || a === "mode_blocked" || a === "reverted" ? "nexus-chat__tool-row--error" : a === "needs_approval" ? "nexus-chat__tool-row--approval" : "";
  if (t && Oi(e.tool))
    return /* @__PURE__ */ u("div", { className: `nexus-chat__tool-row ${l}`.trim(), children: [
      /* @__PURE__ */ s("strong", { children: e.label || e.tool }),
      /* @__PURE__ */ u("span", { children: [
        " · ",
        a
      ] }),
      /* @__PURE__ */ s(wh, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = mu(e.result), d = pu(e), m = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
  return /* @__PURE__ */ u("div", { className: `nexus-chat__tool-row ${l}${o ? " nexus-chat__tool-row--open" : ""}`.trim(), children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__tool-head",
        "aria-expanded": o,
        onClick: () => i((f) => !f),
        children: [
          /* @__PURE__ */ s("strong", { children: d.name }),
          d.server ? /* @__PURE__ */ s("span", { className: "nexus-chat__tool-server", children: d.server }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat__tool-status", children: d.status }),
          /* @__PURE__ */ s("span", { className: "nexus-chat__tool-chev", "aria-hidden": "true", children: o ? "▾" : "▸" })
        ]
      }
    ),
    gu(e) ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(Sh, { ...yu(e) }) }) : null,
    t ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(Ah, { run: e, chat: t, conversationId: n }) }) : null,
    c.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__media-strip", role: "list", children: c.map((f) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__media-thumb",
        title: f.label,
        onClick: () => r == null ? void 0 : r({
          id: f.fileId || `img-${f.index}-${f.imageUrl}`,
          name: f.label || `Image ${f.index}`,
          mimeType: "image/*",
          url: f.imageUrl
        }),
        children: /* @__PURE__ */ s("img", { src: f.imageUrl, alt: f.label })
      },
      `${f.index}-${f.imageUrl}`
    )) }) : null,
    d.files.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: d.files.map((f, v) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => r == null ? void 0 : r({
          id: f.fileId || `file-${f.label}-${v}`,
          name: f.label,
          mimeType: f.mimeType,
          url: f.presignedUrl,
          downloadUrl: f.presignedUrl
        }),
        children: f.label
      },
      `${f.fileId || f.label}-${v}`
    )) }) : null,
    o ? /* @__PURE__ */ u("div", { className: "nexus-chat__tool-details", children: [
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null,
      d.resultText ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: d.resultText }) : null,
      m ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: m }) : null
    ] }) : null
  ] });
}
function Mh({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: a
}) {
  const [o, i] = N(!1), l = Nh({
    runs: e,
    streaming: !!t,
    expanded: o
  });
  return l.mode === "empty" ? null : /* @__PURE__ */ u(
    "div",
    {
      className: `nexus-chat__tool-timeline${l.mode === "summary" || l.mode === "working" ? " nexus-chat__tool-timeline--summary" : ""}`,
      "data-nexus-tool-timeline": l.mode,
      children: [
        l.mode === "summary" || l.mode === "working" ? l.hiddenCount > 0 || l.mode === "working" ? /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: `nexus-chat__tool-summary${l.errorCount > 0 ? " nexus-chat__tool-summary--errors" : ""}`,
            "aria-expanded": !1,
            title: "Show tool calls",
            onClick: () => i(!0),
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
            onClick: () => i(!1),
            children: l.summary
          }
        ),
        l.items.map(({ run: c, fadeLevel: d }) => /* @__PURE__ */ s(
          "div",
          {
            className: `nexus-chat__tool-timeline-item${d === 1 ? " nexus-chat__tool-timeline-item--fade-1" : ""}${d === 2 ? " nexus-chat__tool-timeline-item--fade-2" : ""}`,
            children: /* @__PURE__ */ s(
              Th,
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
const Eh = 80, Rh = 48;
function Ph(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function Lh(e, t) {
  const n = Ph(e), r = "mimeType" in e && e.mimeType || null;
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
function Nr({
  turns: e,
  streaming: t,
  empty: n,
  chat: r,
  conversationId: a,
  onOpenFile: o,
  historyHasMore: i,
  historyLoadingMore: l,
  onLoadOlder: c,
  speakingTurnId: d,
  autoVoice: m,
  onCancelSpeak: f,
  onToggleAutoVoice: v,
  onOpenVoiceSettings: k,
  chunkHighlight: _ = !0
}) {
  const y = V(null), w = Rr(a ?? null), g = V(!0), S = V(a ?? null), I = V(null), p = V(!1);
  if (Di(() => {
    const A = y.current;
    if (!A) return;
    const O = S.current !== (a ?? null);
    S.current = a ?? null;
    const j = I.current;
    if (!O && j) {
      const E = A.scrollHeight - j.height;
      E > 0 && (A.scrollTop += E), I.current = null, g.current = !1;
      return;
    }
    (O || g.current) && (A.scrollTop = A.scrollHeight, g.current = !0);
  }, [e, t, a]), z(() => {
    l || (p.current = !1);
  }, [l]), z(() => {
    if (!y.current || !t || !g.current) return;
    let O = 0;
    const j = () => {
      y.current && g.current && (y.current.scrollTop = y.current.scrollHeight, O = requestAnimationFrame(j));
    };
    return O = requestAnimationFrame(j), () => cancelAnimationFrame(O);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const b = () => {
    if (!c || !i || l || p.current) return;
    const A = y.current;
    p.current = !0, I.current = A ? { count: e.length, height: A.scrollHeight } : null, c();
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: y,
      className: "nexus-chat__thread",
      role: "log",
      "aria-live": "polite",
      onScroll: () => {
        const A = y.current;
        A && (g.current = A.scrollHeight - A.scrollTop - A.clientHeight <= Eh, A.scrollTop <= Rh && b());
      },
      children: [
        l ? /* @__PURE__ */ s("div", { className: "nexus-chat__load-older", style: { textAlign: "center", fontSize: 11, color: "var(--nx-chat-muted)" }, children: "Loading older messages…" }) : i && c ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__load-older nexus-chat__chip nexus-chat__chip--clickable",
            onClick: b,
            children: "Load older messages"
          }
        ) : null,
        e.map((A) => {
          var L;
          const O = A.role === "user", j = !O && t && A === e[e.length - 1] && !((L = A.text) != null && L.trim()), E = bu(A), C = vu(A), R = A.id === d;
          return /* @__PURE__ */ u(
            "div",
            {
              "data-turn-id": A.id,
              className: `nexus-chat__turn nexus-chat__turn--${O ? "user" : "assistant"}${j ? " nexus-chat__turn--streaming" : ""}${E ? " nexus-chat__turn--voice" : ""}${C ? " nexus-chat__turn--chat-only" : ""}${R ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": E ? "voice" : C ? "chat_only" : void 0,
              style: R ? { position: "relative" } : void 0,
              children: [
                R ? /* @__PURE__ */ u("div", { className: "nexus-chat__speaking-controls", children: [
                  /* @__PURE__ */ s("button", { type: "button", onClick: f, title: "Stop speaking", "aria-label": "Stop speaking", children: "⏹" }),
                  /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      onClick: v,
                      title: m ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-label": m ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-pressed": m ? "true" : "false",
                      children: m ? "🔊" : "🔇"
                    }
                  ),
                  k ? /* @__PURE__ */ s("button", { type: "button", onClick: k, title: "Voice settings", "aria-label": "Voice settings", children: "⚙️" }) : null
                ] }) : null,
                A.senderName || E ? /* @__PURE__ */ u("div", { style: { fontSize: 11, color: "var(--nx-chat-muted)", marginBottom: 4 }, children: [
                  E ? /* @__PURE__ */ s("span", { title: "Spoken in a call", children: "🎙 " }) : null,
                  A.senderName
                ] }) : null,
                C ? /* @__PURE__ */ s(
                  "div",
                  {
                    className: "nexus-chat__posted-from-voice",
                    style: { fontSize: 10, fontStyle: "italic", color: "var(--nx-chat-muted)", marginBottom: 2 },
                    children: "posted from voice"
                  }
                ) : null,
                A.pending ? /* @__PURE__ */ s("div", { style: { fontSize: 11, fontStyle: "italic", color: "var(--nx-chat-muted)", marginTop: 2 }, children: "transcribing…" }) : null,
                A.compaction ? /* @__PURE__ */ u("div", { className: "nexus-chat__compaction", children: [
                  "Compacted",
                  A.compaction.beforeTokens != null || A.compaction.afterTokens != null ? ` · ${A.compaction.beforeTokens ?? "?"} → ${A.compaction.afterTokens ?? "?"} tok` : "",
                  A.compaction.summary ? ` — ${A.compaction.summary}` : ""
                ] }) : null,
                A.text ? /* @__PURE__ */ s(
                  "div",
                  {
                    className: vh,
                    dangerouslySetInnerHTML: { __html: xh(A.text) }
                  }
                ) : null,
                (A.attachments || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: (A.attachments || []).map(($, M) => {
                  const T = Lh($, M);
                  return /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__chip nexus-chat__chip--clickable",
                      onClick: () => o == null ? void 0 : o(T),
                      children: T.name
                    },
                    `${A.id}-att-${M}`
                  );
                }) }) : null,
                (A.cards || []).map(($, M) => /* @__PURE__ */ u("article", { className: "nexus-chat__fallback-card", "data-nexus-card": $.kind || "card", children: [
                  $.title ? /* @__PURE__ */ s("strong", { children: $.title }) : null,
                  $.body ? /* @__PURE__ */ s("p", { children: $.body }) : null
                ] }, $.id || `${A.id}-card-${M}`)),
                /* @__PURE__ */ s(
                  Mh,
                  {
                    runs: A.toolEvents || [],
                    streaming: !!(t && A === e[e.length - 1] && !O),
                    chat: r,
                    conversationId: a,
                    onOpenFile: o
                  }
                ),
                R && _ && w.chunk ? /* @__PURE__ */ s("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
                  length: Math.max(w.chunk.total, w.chunk.index + 1)
                }).map(($, M) => /* @__PURE__ */ s(
                  "span",
                  {
                    className: `nexus-chat__chunk-dot${M < w.chunk.index ? " is-done" : M === w.chunk.index ? " is-playing" : " is-queued"}`
                  },
                  M
                )) }) : null,
                A.deliveryStatus === "failed" && A.deliveryError ? /* @__PURE__ */ u("div", { style: { color: "#e55353", fontSize: 12, marginTop: 6 }, children: [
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
function Xi(e, t) {
  const n = t.trim();
  return n ? e.trim() ? /\s$/.test(e) ? `${e}${n}` : `${e} ${n}` : n : e;
}
const Qi = "anx.chat.dictation", Zi = "anx.chat.listCollapsed", Uh = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function $h(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function el(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function xo(e) {
  return e ? $h(e).some((r) => Uh.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function Bh(e) {
  const t = La(e || []);
  return t.find((r) => el(r).includes("whisper")) || t[0] || null;
}
function Dh(e) {
  var i, l;
  const t = e.models || [], n = La(t), r = ((i = e.prefs) == null ? void 0 : i.sttModelId) || "", a = n.find((c) => c.id === r || c.modelRef === r) || Bh(n), o = ((l = e.prefs) == null ? void 0 : l.method) || "phone";
  if (o === "direct") {
    if (e.directSupported) return { method: "direct", sttModel: a, note: null };
    if (e.phoneAvailable)
      return {
        method: "phone",
        sttModel: a,
        note: "This model does not take audio. Using the phone microphone."
      };
  }
  if (o === "model")
    return a && co(a) ? { method: "model", sttModel: a, note: null } : {
      method: "phone",
      sttModel: null,
      note: e.phoneAvailable ? "No speech model is on this subscription. Using the phone microphone." : "No speech model is on this subscription."
    };
  if (e.preferWorkload && a && co(a))
    return { method: "model", sttModel: a, note: null };
  if (e.phoneAvailable) return { method: "phone", sttModel: a, note: null };
  if (a) {
    const c = el(a).includes("whisper");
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
function Io(e) {
  try {
    const t = e.getItem(Zi);
    if (t === "1") return !0;
    if (t === "0") return !1;
  } catch {
  }
  return null;
}
function Oh(e, t) {
  try {
    e.setItem(Zi, t ? "1" : "0");
  } catch {
  }
}
function Fh(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function jh(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function Co(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function qh(e) {
  try {
    const t = e.getItem(Qi);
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
function Hh(e, t) {
  try {
    e.setItem(Qi, JSON.stringify(t));
  } catch {
  }
}
function Wh() {
  return !1;
}
const tl = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function zh(e, t) {
  return ("filename" in e && typeof e.filename == "string" ? e.filename.trim() : "") || `Attachment ${t + 1}`;
}
function ko(e, t) {
  var o;
  const n = t == null ? void 0 : t.trim();
  if (!n) return null;
  const r = e.find((i) => i.id === n);
  if (!r || r.type !== "agent" && r.type !== "asset_agent") return null;
  const a = (r.agentId || r.id).trim();
  return a ? { agentId: a, virtualEmployeeId: ((o = r.virtualEmployeeId) == null ? void 0 : o.trim()) || null } : null;
}
function Vh(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && tl.has(n.status)))
      return n;
  }
  return null;
}
function Kh(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function Gh(e, t) {
  var l, c, d, m, f, v, k;
  const n = Vh(e), r = !!(t != null && t.callSid && t.status && !tl.has(t.status)), a = n == null ? void 0 : n.dialIn, o = ((l = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : l.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, i = ((d = a == null ? void 0 : a.accessCode) == null ? void 0 : d.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((m = n == null ? void 0 : n.toMasked) == null ? void 0 : m.trim()) || null,
    dialIn: o || i ? { phone: o, accessCode: i } : null,
    error: n ? ((f = n.errorMessage) == null ? void 0 : f.trim()) || ((v = t == null ? void 0 : t.errorMessage) == null ? void 0 : v.trim()) || null : ((k = t == null ? void 0 : t.errorMessage) == null ? void 0 : k.trim()) || Kh(e)
  };
}
function Pr() {
  return window;
}
function xa() {
  if (typeof window > "u") return !1;
  const e = Pr();
  return !!(e.SpeechRecognition || e.webkitSpeechRecognition);
}
function nl() {
  var e;
  return typeof window > "u" ? !1 : typeof ((e = Pr().ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
function Lr(e) {
  var n;
  const t = (n = Pr().ReactNativeWebView) == null ? void 0 : n.postMessage;
  t && t(JSON.stringify(e));
}
function rl(e) {
  if (typeof e == "string")
    try {
      const t = JSON.parse(e);
      return t && typeof t == "object" ? t : null;
    } catch {
      return null;
    }
  return e && typeof e == "object" ? e : null;
}
function Yh(e = 1500) {
  return xa() ? Promise.resolve(!0) : nl() ? new Promise((t) => {
    let n = !1;
    const r = (i) => {
      n || (n = !0, window.removeEventListener("message", a), clearTimeout(o), t(i));
    }, a = (i) => {
      const l = rl(i.data);
      (l == null ? void 0 : l.type) === "speechAvailability" && r(l.available === !0);
    }, o = setTimeout(() => r(!1), e);
    window.addEventListener("message", a), Lr({ type: "speechProbe" });
  }) : Promise.resolve(!1);
}
function Jh(e) {
  const t = Pr(), n = t.SpeechRecognition || t.webkitSpeechRecognition;
  if (!n) throw new Error("Speech recognition is not available on this device.");
  const r = new n();
  r.lang = e || "en-US", r.continuous = !0, r.interimResults = !0;
  let a = "", o = null;
  return r.onresult = (i) => {
    var d, m;
    const l = [], c = i.results;
    if (c) {
      for (let f = 0; f < c.length; f++) {
        const v = (m = (d = c[f]) == null ? void 0 : d[0]) == null ? void 0 : m.transcript;
        v && l.push(v);
      }
      l.length && (a = l.join(" ").trim());
    }
  }, r.onerror = (i) => {
    i != null && i.error && i.error !== "aborted" && (o = i.error), i != null && i.error && i.error !== "aborted" && i.error !== "no-speech" && console.warn("anx.chat.dictation web speech error", i.error);
  }, r.start(), {
    stop: () => {
      try {
        r.stop();
      } catch (i) {
        console.warn("anx.chat.dictation web speech stop failed", i);
      }
      return a;
    },
    abort: () => {
      try {
        r.abort();
      } catch {
      }
    },
    error: () => o
  };
}
function Xh(e) {
  return new Promise((t, n) => {
    let r = !1;
    const a = (l, c) => {
      r || (r = !0, window.removeEventListener("message", o), clearTimeout(i), l ? n(l) : t(c));
    }, o = (l) => {
      const c = rl(l.data);
      if (!(!c || c.type !== "speechResult" || c.requestId !== e)) {
        if (typeof c.error == "string" && c.error) {
          a(new Error(c.error), "");
          return;
        }
        a(null, typeof c.text == "string" ? c.text : "");
      }
    }, i = setTimeout(() => a(new Error("Speech recognition timed out."), ""), 2e4);
    window.addEventListener("message", o), Lr({ type: "speechStart", requestId: e });
  });
}
function Qh(e) {
  Lr({ type: "speechStop", requestId: e });
}
function No(e) {
  Lr({ type: "speechCancel", requestId: e });
}
function Zh() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function ef(e) {
  const t = e.now ?? (() => Date.now()), { recorder: n, releaseStream: r, mimeType: a } = e, o = [], i = t();
  let l = () => {
  }, c = () => {
  };
  const d = new Promise((_, y) => {
    l = _, c = y;
  });
  let m = !1, f = !1;
  const v = (_) => {
    m || (m = !0, r(), _ ? c(_) : l(new Blob(o, { type: n.mimeType || a })));
  };
  n.ondataavailable = (_) => {
    _.data.size && o.push(_.data), e.onChunk && _.data.size && _.data.arrayBuffer().then((y) => {
      var w;
      return (w = e.onChunk) == null ? void 0 : w.call(e, y);
    }).catch(() => {
    });
  }, n.onerror = () => v(new Error("Recording failed.")), n.onstop = () => v();
  const k = () => {
    if (!(f || m))
      if (f = !0, n.state !== "inactive")
        try {
          n.stop();
        } catch {
          v();
        }
      else
        v();
  };
  return {
    stop: () => (k(), d),
    cancel: k,
    elapsedMs: () => Math.max(0, t() - i)
  };
}
async function tf(e) {
  var o;
  if (typeof navigator > "u" || !((o = navigator.mediaDevices) != null && o.getUserMedia))
    throw new Dt("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new Dt("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (i) {
    throw new Dt(_u(i));
  }
  const n = Zh(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), a = ef({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((i) => i.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), a;
}
async function nf(e, t) {
  const n = await new Promise((r, a) => {
    const o = new FileReader();
    o.onerror = () => a(o.error || new Error("Could not read the recording.")), o.onload = () => {
      const i = String(o.result || ""), l = i.indexOf(",");
      r(l >= 0 ? i.slice(l + 1) : i);
    }, o.readAsDataURL(e);
  });
  return {
    kind: "inline",
    mimeType: e.type || "audio/webm",
    dataBase64: n,
    byteLength: e.size,
    filename: t
  };
}
function ht(e, t) {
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
function rf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ht(t, e), children: /* @__PURE__ */ s("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function al({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...ht(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ s("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ s("path", { d: "M12 18v3.5" })
  ] });
}
function sl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ht(t, e), children: /* @__PURE__ */ s("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function Ia({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...ht(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ s("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ s("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function ol({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...ht(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ s("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function wo({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...ht(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M12 20V4" }),
    /* @__PURE__ */ s("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function af({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ht(t, e), children: /* @__PURE__ */ s("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function sf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ht(t, e), children: /* @__PURE__ */ s("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function of({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ht(t, e), children: /* @__PURE__ */ s("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function lf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ht(t, e), children: /* @__PURE__ */ s("path", { d: "M12 5v14M5 12h14" }) });
}
function cf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...ht(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ s("path", { d: "m16 16 4 4" })
  ] });
}
function uf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...ht(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function df({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...ht(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "3", y: "4.5", width: "18", height: "4.5", rx: "1.2" }),
    /* @__PURE__ */ s("path", { d: "M5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18.5V9" }),
    /* @__PURE__ */ s("path", { d: "M10 13h4" })
  ] });
}
const So = ["low", "high", "xhigh"];
function il(e) {
  if (!(e != null && e.length)) return [...So];
  const t = So.filter((n) => e.includes(n));
  return t.length ? [...t] : [...e];
}
function xr(e) {
  return e === "xhigh" ? "xHigh" : e === "none" ? "None" : e.charAt(0).toUpperCase() + e.slice(1);
}
function ll(e, t) {
  const n = il(t);
  return e && n.includes(e) ? e : n[n.length - 1];
}
function hf(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function ff(e) {
  return e !== "off";
}
function mf(e) {
  return e === "clear_queue";
}
const aa = {
  speaking: !1,
  text: null,
  turnId: null,
  agentId: null,
  audioUrl: null,
  chunk: null
};
function pf(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function gf(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let a = { ...aa }, o = !1, i = !1;
  const l = (_) => _ ?? "__default__", c = (_) => {
    const y = { ...a, ..._ };
    y.speaking === a.speaking && y.text === a.text && y.turnId === a.turnId && y.agentId === a.agentId && y.audioUrl === a.audioUrl && pf(y.chunk, a.chunk) || (a = y, r.forEach((w) => {
      try {
        w(a);
      } catch {
      }
    }));
  };
  function d(_) {
    const y = l(_);
    let w = t.get(y);
    return w || (w = e.createController(_), t.set(y, w)), w;
  }
  function m(_, y) {
    return _.chunk ? { ..._.chunk, status: y } : null;
  }
  async function f() {
    var _, y;
    if (!o) {
      o = !0;
      try {
        for (; n.length > 0 && !i; ) {
          const w = n.shift();
          c({
            speaking: !0,
            text: w.text,
            turnId: w.turnId,
            agentId: w.agentId,
            chunk: m(w, "playing")
          });
          try {
            const g = d(w.agentId);
            if (w.prepared && typeof g.playPrepared == "function") {
              const S = await w.prepared;
              S ? (c({ audioUrl: S.audioUrl }), await g.playPrepared(S.audioUrl)) : (await g.speak(w.text, { forceRecreate: !0 }), c({ audioUrl: ((_ = g.getState) == null ? void 0 : _.call(g).audioUrl) ?? null }));
            } else
              await g.speak(w.text, { forceRecreate: !0 }), c({ audioUrl: ((y = g.getState) == null ? void 0 : y.call(g).audioUrl) ?? null });
          } catch (g) {
            console.warn("[chat] auto-speak chunk failed", g);
          }
          w.chunk && c({ chunk: m(w, "done") });
        }
      } finally {
        o = !1, n.length === 0 && c({ ...aa });
      }
    }
  }
  const v = () => {
    for (const _ of t.values())
      try {
        _.cancel();
      } catch {
      }
  }, k = () => {
    var _;
    for (const y of n)
      try {
        (_ = y.prepareAbort) == null || _.abort();
      } catch {
      }
  };
  return {
    speak(_, y, w = null, g = null) {
      var A;
      const S = String(_ || "").trim();
      if (!S) return;
      i = !1;
      const I = l(y);
      if (!(!!w && n.some((O) => l(O.agentId) === I && O.turnId === w))) {
        for (let O = n.length - 1; O >= 0; O -= 1)
          if (l(n[O].agentId) === I) {
            try {
              (A = n[O].prepareAbort) == null || A.abort();
            } catch {
            }
            n.splice(O, 1);
          }
      }
      const b = { text: S, agentId: y, turnId: w, chunk: g };
      if (e.parallel !== !1) {
        const O = d(y);
        if (typeof O.prepare == "function") {
          const j = typeof AbortController < "u" ? new AbortController() : void 0;
          b.prepareAbort = j, b.prepared = O.prepare(S, { signal: j == null ? void 0 : j.signal }).catch(() => null);
        }
      }
      n.push(b), f();
    },
    interrupt() {
      var y;
      const _ = hf(((y = e.getInterruptPolicy) == null ? void 0 : y.call(e)) ?? "skip_current");
      ff(_) && (v(), mf(_) && (k(), n.length = 0));
    },
    cancel() {
      i = !0, k(), n.length = 0, v(), c({ ...aa });
    },
    reset() {
      this.cancel(), t.clear();
    },
    isBusy() {
      return o || n.length > 0;
    },
    getState() {
      return a;
    },
    subscribe(_) {
      return r.add(_), _(a), () => {
        r.delete(_);
      };
    }
  };
}
const cl = "anx-chat-auto-voice";
function qy(e = !1) {
  try {
    const t = localStorage.getItem(cl);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function Hy(e) {
  try {
    localStorage.setItem(cl, e ? "1" : "0");
  } catch {
  }
}
function ul(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function yf(e) {
  const t = e.trim();
  let n = 5381;
  for (let r = 0; r < t.length; r += 1)
    n = (n << 5) + n + t.charCodeAt(r) | 0;
  return `${t.length}:${n}`;
}
function dl(e) {
  const {
    conversationId: t,
    agentId: n,
    createController: r,
    getInterruptPolicy: a,
    turns: o,
    streaming: i,
    autoVoice: l,
    enabled: c = !0,
    chunkingConfig: d = xu,
    idleTimeoutMs: m = 15 * 60 * 1e3,
    store: f = Rt
  } = e, v = V(r);
  v.current = r;
  const k = V(a);
  k.current = a;
  const _ = V(n);
  _.current = n;
  const y = V(t);
  y.current = t;
  const w = V(d);
  w.current = d;
  const g = V(null);
  g.current === null && (g.current = gf({
    createController: (R) => v.current(R),
    getInterruptPolicy: () => {
      var R;
      return ((R = k.current) == null ? void 0 : R.call(k)) ?? "skip_current";
    },
    parallel: w.current.parallel
  }));
  const S = g.current, [I, p] = N(() => S.getState());
  z(() => S.subscribe((L) => {
    p(L);
    const $ = y.current;
    $ && (L.speaking && L.text ? f.speakingStart($, L.turnId ?? "", L.text, {
      agentId: L.agentId,
      source: "auto",
      chunk: L.chunk,
      audioUrl: L.audioUrl
    }) : f.speakingEnd($, { source: "auto" }), L.chunk && f.chunkProgress($, L.chunk, L.audioUrl));
  }), [S, f]), z(() => t ? f.subscribe((L) => {
    if (L.conversationId === t) {
      if (L.type === "cancel-speech") {
        S.cancel();
        return;
      }
      L.type === "auto-voice-toggle" && !L.enabled && S.cancel();
    }
  }) : void 0, [t, S, f]), z(() => {
    l || S.cancel();
  }, [l, S]);
  const b = V(/* @__PURE__ */ new Map()), A = V(/* @__PURE__ */ new Map());
  z(() => {
    var J;
    if (!l || !c) return;
    const R = o[o.length - 1];
    if (!R || R.role !== "assistant" || !((J = R.text) != null && J.trim())) return;
    const L = R.text.trim(), $ = ul(R), M = y.current, T = yf(L);
    if (!i && M && f.isSpoken(M, T)) return;
    const D = o.lastIndexOf(R), Y = [...o.slice(0, D)].reverse().find((ie) => ie.role === "user");
    if (M && Y && !f.isLocalUserTurn(M, Iu(Y.text || ""))) {
      f.markSpoken(M, T);
      return;
    }
    if (M && f.isStandby(m)) {
      f.markSpoken(M, T);
      return;
    }
    let G = b.current.get($) ?? 0;
    const ue = Cu(L, w.current).length;
    let ne = A.current.get($) ?? 0;
    for (; ; ) {
      const ie = ku(L, G, i, w.current);
      if (!ie) break;
      G = ie.to, b.current.set($, G);
      const pe = ne;
      if (ne += 1, A.current.set($, ne), ie.skip) {
        M && f.chunkProgress(M, {
          index: pe,
          total: ue,
          from: ie.from,
          to: ie.to,
          status: "done"
        });
        continue;
      }
      S.speak(ie.text, _.current, R.id ?? null, {
        index: pe,
        total: ue,
        from: ie.from,
        to: ie.to
      });
    }
    !i && G >= L.length && M && f.markSpoken(M, T);
  }, [l, c, i, o, S, f, m]);
  const [O, j] = N(() => l && f.isStandby(m));
  z(() => {
    var T;
    const R = () => j(l && f.isStandby(m));
    R();
    const L = f.getLastLocalActivityAt();
    if (L == null) return;
    const $ = Math.max(0, L + m - Date.now()), M = setTimeout(R, $ + 1e3);
    return (T = M.unref) == null || T.call(M), () => clearTimeout(M);
  }, [f, m, o, i, l]);
  const E = se(() => {
    S.cancel();
  }, [S]), C = se(() => {
    S.interrupt();
  }, [S]);
  return {
    queue: S,
    speaking: I.speaking,
    speakingText: I.text,
    speakingTurnId: I.turnId,
    cancel: E,
    interrupt: C,
    standby: O
  };
}
const bf = "Hi, this is how I sound.";
function pr(e) {
  return e instanceof Error ? e.message : String(e ?? "");
}
function hl({
  open: e,
  onClose: t,
  client: n,
  agentId: r,
  virtualAgentId: a = null,
  agentName: o = null,
  fallbackModelId: i = null,
  fallbackVoiceId: l = null,
  fallbackVoiceSampleRef: c = null,
  fallbackVoiceSampleTranscript: d = null,
  onChanged: m
}) {
  const [f, v] = N(null), [k, _] = N([]), [y, w] = N([]), [g, S] = N(!1), [I, p] = N(null), [b, A] = N(""), [O, j] = N(""), [E, C] = N(!1), [R, L] = N(!1), [$, M] = N(null), [T, D] = N(null), Y = V(null), G = se(() => {
    const Q = Y.current;
    if (Q) {
      try {
        Q.pause(), Q.src = "";
      } catch {
      }
      Y.current = null;
    }
  }, []);
  z(() => {
    if (!e) return;
    let Q = !1;
    return S(!0), p(null), M(null), D(null), (async () => {
      try {
        const [_e, Ae] = await Promise.all([
          r ? Nu(n, { agentId: r, virtualAgentId: a }).catch(() => null) : Promise.resolve(null),
          Fi(n, "tts").catch(() => [])
        ]);
        if (Q) return;
        v(_e), _(Ae), A((_e == null ? void 0 : _e.ttsModelId) ?? ""), j((_e == null ? void 0 : _e.ttsVoicePreset) ?? "");
      } catch (_e) {
        Q || p(pr(_e) || "Could not load voice settings.");
      } finally {
        Q || S(!1);
      }
    })(), () => {
      Q = !0;
    };
  }, [e, n, r, a]), z(() => {
    if (!e) return;
    const Q = b || (f == null ? void 0 : f.effectiveTtsModelId) || i || "";
    if (!n || !Q) {
      w([]);
      return;
    }
    let _e = !1;
    return wu(n, { modelId: Q }).then((Ae) => {
      _e || w(Ae.voices);
    }).catch(() => {
      _e || w([]);
    }), () => {
      _e = !0;
    };
  }, [e, n, b, f == null ? void 0 : f.effectiveTtsModelId, i]), z(() => G, [G, b]);
  const ue = (f == null ? void 0 : f.canAdjust) !== !1 && !!r, ne = !!(f != null && f.ttsModelId), J = he(
    () => {
      var Q;
      return b || (f == null ? void 0 : f.effectiveTtsModelId) || i || ((Q = k.find((_e) => _e.runnable !== !1)) == null ? void 0 : Q.id) || "";
    },
    [b, f == null ? void 0 : f.effectiveTtsModelId, i, k]
  ), ie = he(
    () => O || (b ? "" : f == null ? void 0 : f.effectiveVoicePreset) || (b ? "" : l) || "",
    [O, b, f == null ? void 0 : f.effectiveVoicePreset, l]
  ), pe = he(() => {
    const Q = y.map((Ae) => ({ id: Ae.id, title: Ae.title || Ae.id })), _e = O.trim();
    return _e && !Q.some((Ae) => Ae.id === _e) && Q.unshift({ id: _e, title: `${_e} (custom)` }), Q;
  }, [y, O]), fe = se(async () => {
    if (!(!n || !r)) {
      C(!0), M(null), D(null);
      try {
        const Q = b ? await Su(n, {
          agentId: r,
          ttsModelId: b,
          ttsVoicePreset: O.trim() || null,
          virtualAgentId: a
        }) : await uo(n, { agentId: r, virtualAgentId: a });
        v(Q), A((Q == null ? void 0 : Q.ttsModelId) ?? ""), j((Q == null ? void 0 : Q.ttsVoicePreset) ?? ""), D(b ? "Voice saved." : "Reset to the agent default."), m == null || m();
      } catch (Q) {
        M(pr(Q) || "Could not save voice settings.");
      } finally {
        C(!1);
      }
    }
  }, [n, r, a, b, O, m]), xe = se(async () => {
    if (!(!n || !r)) {
      C(!0), M(null), D(null);
      try {
        const Q = await uo(n, { agentId: r, virtualAgentId: a });
        v(Q), A(""), j(""), D("Reset to the agent default."), m == null || m();
      } catch (Q) {
        M(pr(Q) || "Could not reset voice settings.");
      } finally {
        C(!1);
      }
    }
  }, [n, r, a, m]), Pe = se(async () => {
    if (!(!n || !J)) {
      G(), L(!0), M(null), D(null);
      try {
        const Q = await Au(
          n,
          {
            model: J,
            text: bf,
            voice: ie || void 0,
            voiceSampleRef: b ? void 0 : c ?? void 0,
            voiceSampleTranscript: b ? void 0 : d ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!Q.ok) {
          M(Q.errorMessage || "The voice test failed.");
          return;
        }
        Y.current = await Tu(Q.audioUrl);
      } catch (Q) {
        M(pr(Q) || "The voice test failed.");
      } finally {
        L(!1);
      }
    }
  }, [
    n,
    J,
    ie,
    b,
    c,
    d,
    G
  ]);
  if (!e) return null;
  const le = k.find((Q) => Q.id === J) ?? null, nt = (le == null ? void 0 : le.displayName) || J || "—";
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__context-panel nexus-chat__tts-dialog",
      role: "dialog",
      "aria-label": "Voice settings",
      onClick: (Q) => Q.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ s("strong", { children: o ? `Voice · ${o}` : "Voice settings" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: t, "aria-label": "Close", children: "×" })
        ] }),
        g ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading voice settings…" }) : null,
        I ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: I }) : null,
        g ? null : /* @__PURE__ */ u(vt, { children: [
          /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: ne ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              nt,
              ie ? ` · ${ie}` : ""
            ] }),
            !ne && (f != null && f.effectiveTtsModelId) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
            !(f != null && f.effectiveTtsModelId) && !i ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "No model pinned; the subscription's first TTS model is used." }) : null
          ] }),
          ue ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Override for this agent" }),
            /* @__PURE__ */ u("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ s("span", { children: "Model" }),
              /* @__PURE__ */ u(
                "select",
                {
                  className: "nexus-chat__select",
                  value: b,
                  disabled: E || !n,
                  onChange: (Q) => {
                    A(Q.target.value), j("");
                  },
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Use agent default" }),
                    k.map((Q) => /* @__PURE__ */ s("option", { value: Q.id, children: Q.displayName || Q.id }, Q.id))
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ u("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ s("span", { children: "Voice" }),
              /* @__PURE__ */ u(
                "select",
                {
                  className: "nexus-chat__select",
                  value: O,
                  disabled: E || !n || !J,
                  onChange: (Q) => j(Q.target.value),
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Model default" }),
                    pe.map((Q) => /* @__PURE__ */ s("option", { value: Q.id, children: Q.title }, Q.id))
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__tts-actions", children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn nexus-chat__btn--primary",
                  disabled: E || !n,
                  onClick: () => void fe(),
                  children: E ? "Saving…" : "Save"
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: E || !n || !ne,
                  onClick: () => void xe(),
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
              disabled: R || !n || !J,
              onClick: () => void Pe(),
              children: R ? "Testing…" : "Test voice"
            }
          ) }),
          $ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: $ }) : null,
          T ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: T }) : null
        ] })
      ]
    }
  ) });
}
function Ao(e) {
  return e instanceof Error ? e.message : e == null ? "" : String(e);
}
function To({
  chat: e,
  contacts: t,
  conversationId: n,
  contactId: r,
  streaming: a,
  slots: o,
  sendQueue: i,
  threadKey: l,
  queueBannerText: c = "",
  queueCount: d = 0,
  bypassFallback: m = !1,
  onFlushQueue: f,
  onCancelQueue: v,
  onQueued: k,
  onNexusReply: _,
  onTransportFailure: y,
  modelOverride: w,
  reasoningEffort: g = null,
  reasoningLevels: S = null,
  onReasoningEffort: I,
  autoVoice: p = !1,
  onToggleAutoVoice: b,
  autoSpeak: A = !0,
  ttsEnabled: O = !0,
  idleTimeoutMs: j,
  speakFallback: E = null,
  chunkingConfig: C,
  voiceInterruptPolicy: R = "skip_current",
  textScaleDelta: L = 0,
  onTextScaleDelta: $,
  dictationEnabled: M = !0,
  dictationMethod: T = "phone",
  sttModelId: D = null,
  sttLive: Y = !1,
  grantMissing: G = !1,
  dictationNote: ue = null,
  commandClient: ne,
  onOpenFile: J,
  callsEnabled: ie = !0,
  onRegisterDraftSetter: pe
}) {
  var pt, de, H;
  const [fe, xe] = N(""), [Pe, le] = N([]), [nt, Q] = N(null), [_e, Ae] = N(null), [je, Ve] = N("idle"), rt = V(null), W = V(null), ye = V(null), Ce = V({
    agentId: null,
    virtualEmployeeId: null
  }), Le = V(R);
  Le.current = R;
  const De = V(null), ke = V(null), Te = V(null);
  z(() => {
    if (pe)
      return pe((U) => {
        xe((K) => Xi(K, U));
      }), () => pe(null);
  }, [pe]), z(() => {
    const U = ye.current;
    U && (U.style.height = "auto", U.style.height = `${Math.min(U.scrollHeight, 160)}px`);
  }, [fe]);
  const _t = he(() => {
    if (nt == null) return [];
    const U = nt.toLowerCase();
    return t.filter((K) => K.name.toLowerCase().includes(U)).slice(0, 8);
  }, [t, nt]), Xt = (U) => {
    const K = U.match(/@([^\s@[]*)$/);
    Q(K ? K[1] : null);
  }, xt = se(async (U = !1) => {
    var ot;
    const K = fe.trim();
    if (!K && !Pe.length) return;
    const me = Mu(K).cleanText || K, ge = (it, Ct, Qe) => {
      i.enqueue({
        threadKey: l,
        text: me,
        attachmentRefs: Pe,
        modelOverride: w || void 0,
        reasoningEffort: g,
        localTurnId: Qe,
        hold: it,
        ...Ct ? { lastError: Ct } : {}
      }) && (Qe && e.discardLocalUnsentTurns([Qe]), xe(""), le([]), k == null || k());
    };
    if (a && !U) {
      ge("streaming");
      return;
    }
    let Oe;
    try {
      p && ((ot = De.current) == null || ot.interrupt()), Oe = await e.sendMessage(me, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: Pe.length ? Pe : void 0,
        ...w ? { modelOverride: w } : {},
        ...g ? { reasoningEffort: g } : {},
        ...m ? { bypassFallback: !0 } : {},
        ...p ? { voiceMode: !0 } : {},
        ...U ? { deliveryMode: "steer" } : {}
      });
    } catch (it) {
      Oe = { ok: !1, code: "exception", message: it instanceof Error ? it.message : "Nexus could not be reached. Try again shortly." };
    }
    if (Oe.ok) {
      xe(""), le([]), Oe.transport !== "fallback" && (_ == null || _());
      return;
    }
    if (!Eu({ code: Oe.code, message: Oe.message })) return;
    const Ye = Oe.localTurnId || Ru(e.getState().turns);
    ge("unreachable", Oe.message, Ye), y == null || y();
  }, [
    m,
    e,
    r,
    n,
    w,
    _,
    k,
    y,
    Pe,
    g,
    i,
    a,
    fe,
    l
  ]), Ke = async (U) => {
    if (!(U != null && U.length)) return;
    Ae(null);
    const K = Bu("conversation", {
      conversationId: n || void 0
    }), X = [];
    for (const me of Array.from(U))
      try {
        const ge = await e.uploadAttachment(me, K);
        ge != null && ge.descriptor && X.push(ge.descriptor);
      } catch (ge) {
        Ae(ge instanceof Error ? ge.message : String(ge));
      }
    le((me) => [...me, ...X]), rt.current && (rt.current.value = "");
  }, Lt = (U) => {
    const K = `@[${U.name}](${U.id}) `;
    xe((X) => X.replace(/@([^\s@[]*)$/, K)), Q(null);
  }, mt = se((U) => {
    const K = U.trim();
    K && xe((X) => X ? `${X} ${K}` : K);
  }, []), St = se(async () => {
    if (!ke.current) {
      if (G) {
        Ae("Sign in with Nexus to chat.");
        return;
      }
      Te.current = null, Ae(null), Ve("recording");
      try {
        if (T === "phone" && (xa() || nl()))
          if (xa()) {
            const K = Jh(typeof navigator < "u" ? navigator.language : "en-US");
            ke.current = {
              cancel: () => K.abort(),
              finish: async (X) => {
                if (!X) {
                  K.abort();
                  return;
                }
                const me = K.stop();
                mt(me);
                const ge = ta({
                  liveText: me,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: K.error()
                });
                if (ge.action === "fail") throw new Dt(ge.code);
              }
            };
          } else {
            const K = `stt_${Date.now()}`, X = Xh(K);
            X.catch((me) => {
              console.warn("anx.chat.dictation native speech ended", me);
            }), ke.current = {
              cancel: () => No(K),
              finish: async (me) => {
                if (!me) {
                  No(K);
                  return;
                }
                Qh(K);
                const ge = await X;
                mt(ge);
                const Oe = ta({
                  liveText: ge,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1
                });
                if (Oe.action === "fail") throw new Dt(Oe.code);
              }
            };
          }
        else {
          if (T === "phone")
            throw new Dt("speech-unavailable", { message: ue });
          {
            let K = "", X = null;
            if (Y && ne && D && T !== "direct") {
              const ge = await Pu(ne, { modelId: D }), Oe = Array.isArray(ge.endpoints) ? ge.endpoints[0] : null;
              ge.token && Oe && (X = Lu({
                wsUrl: Oe,
                token: ge.token,
                modelId: ge.modelId || D,
                onPartial: (Ye) => {
                  K = Ye;
                },
                onFinal: (Ye) => {
                  K = `${K} ${Ye}`.trim();
                }
              }));
            }
            const me = await tf({
              onChunk: X ? (ge) => X == null ? void 0 : X.send(ge) : void 0
            });
            ke.current = {
              cancel: () => {
                me.cancel(), X == null || X.close();
              },
              finish: async (ge) => {
                var Ct;
                if (!ge) {
                  me.cancel(), X == null || X.close();
                  return;
                }
                const Oe = me.elapsedMs(), Ye = await me.stop();
                X == null || X.close();
                const ot = ta({
                  liveText: K,
                  blobBytes: Ye.size,
                  captureMs: Oe,
                  rail: T === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(ne && D)
                });
                if (ot.action === "fail")
                  throw new Dt(
                    ot.code,
                    ot.code === "no-speech-model" ? { message: ue } : {}
                  );
                if (ot.action === "insert") {
                  mt(ot.text);
                  return;
                }
                if (ot.action === "send-audio") {
                  const Qe = await nf(Ye, "voice-message.webm"), lt = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [Qe],
                    ...w ? { modelOverride: w } : {},
                    ...g ? { reasoningEffort: g } : {},
                    bypassFallback: !0
                  });
                  if (!lt.ok) throw new Error(lt.message || "Could not send the recording.");
                  return;
                }
                Ve("working");
                let it;
                try {
                  it = await Uu(ne, {
                    modelId: D,
                    audioBlob: Ye
                  });
                } catch (Qe) {
                  const lt = Ao(Qe);
                  throw console.warn("anx.chat.dictation transcribe failed", lt), new Dt($u(Qe));
                }
                if (!((Ct = it.text) != null && Ct.trim())) throw new Dt("no-transcript");
                mt(it.text);
              }
            };
          }
        }
        const U = Te.current;
        if (U && ke.current) {
          const K = ke.current;
          ke.current = null, await K.finish(U === "commit"), Ve("idle");
        }
      } catch (U) {
        ke.current = null, Ve("idle");
        const K = Ao(U) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", K), Ae(K);
      }
    }
  }, [
    mt,
    e,
    ne,
    r,
    n,
    T,
    ue,
    G,
    w,
    g,
    Y,
    D
  ]), Ge = se(async (U) => {
    const K = ke.current;
    if (ke.current = null, !K) {
      Te.current = U ? "commit" : "cancel", Ve("idle");
      return;
    }
    Ve(U ? "working" : "idle");
    try {
      await K.finish(U);
    } catch (X) {
      const me = X instanceof Error ? X.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", me), Ae(me);
    } finally {
      Ve("idle");
    }
  }, []), Me = (U) => {
    if (U.button === 0) {
      U.preventDefault();
      try {
        U.currentTarget.setPointerCapture(U.pointerId);
      } catch {
      }
      St();
    }
  }, $e = (U) => {
    if (je !== "recording" && je !== "cancel") return;
    const K = U.currentTarget.getBoundingClientRect(), X = Co(K, U.clientX, U.clientY);
    Ve(X ? "cancel" : "recording");
  }, on = (U) => {
    const K = U.currentTarget.getBoundingClientRect(), X = Co(K, U.clientX, U.clientY);
    Ge(jh({ leftTarget: X }) === "commit");
  }, At = Gi(e), [Ut, Tt] = N(!1), [Ft, we] = N(!1), re = Gh(At.calls, e.getVoiceSurface()), Se = ko(t, r);
  Ce.current = {
    agentId: (Se == null ? void 0 : Se.agentId) ?? r ?? null,
    virtualEmployeeId: (Se == null ? void 0 : Se.virtualEmployeeId) ?? null
  };
  const jt = V(E);
  jt.current = E;
  const q = dl({
    conversationId: n ?? null,
    agentId: (Se == null ? void 0 : Se.agentId) ?? r ?? null,
    createController: (U) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const K = Ce.current, X = jt.current;
      return e.createSpeakTurn({
        agentId: U,
        virtualAgentId: (K == null ? void 0 : K.virtualEmployeeId) ?? null,
        fallbackModelId: (X == null ? void 0 : X.modelId) ?? null,
        fallbackVoiceId: (X == null ? void 0 : X.voiceId) ?? null,
        fallbackVoiceSampleRef: (X == null ? void 0 : X.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (X == null ? void 0 : X.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => Le.current,
    turns: At.turns,
    streaming: !!a,
    autoVoice: p,
    enabled: A,
    idleTimeoutMs: j,
    chunkingConfig: C
  });
  De.current = q;
  const ee = se(
    async (U) => {
      if (Tt(!1), !ie) return;
      const K = ko(t, r);
      if (!K) {
        const X = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), Ae(X);
        return;
      }
      Ae(null);
      try {
        U === "browser" ? await e.startBrowserCall({
          agentId: K.agentId,
          conversationId: n || void 0,
          virtualAgentId: K.virtualEmployeeId
        }) : U === "phone" ? await e.createOutboundCall({
          agentId: K.agentId,
          conversationId: n || void 0,
          virtualAgentId: K.virtualEmployeeId
        }) : await e.prepareInboundCall(K.agentId);
      } catch (X) {
        const me = X instanceof Error ? X.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: U, message: me }), Ae(me);
      }
    },
    [ie, e, r, t, n]
  ), It = se(async () => {
    Tt(!1);
    const U = re.agentId, K = re.callSid;
    if (!(!U || !K)) {
      Ae(null);
      try {
        await e.endCall({ agentId: U, callSid: K });
      } catch (X) {
        const me = X instanceof Error ? X.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: me }), Ae(me);
      }
    }
  }, [re.agentId, re.callSid, e]), $t = {
    attachments: {
      pending: Pe.map((U, K) => ({ name: zh(U, K) })),
      pick: () => {
        var U;
        return (U = rt.current) == null ? void 0 : U.click();
      },
      remove: (U) => le((K) => K.filter((X, me) => me !== U))
    },
    dictation: {
      phase: je,
      note: ue,
      onPointerDown: Me,
      onPointerMove: $e,
      onPointerUp: on,
      onPointerCancel: () => void Ge(!1)
    },
    call: {
      supported: !!(ie && Se),
      active: re.active,
      status: re.status,
      toMasked: re.toMasked,
      dialIn: re.dialIn,
      start: ee,
      end: It
    },
    error: _e || re.error
  }, ut = d > 0 ? /* @__PURE__ */ u("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ s("span", { children: c || `${d} queued message${d > 1 ? "s" : ""}` }),
    /* @__PURE__ */ u("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => f == null ? void 0 : f(), children: "Retry" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => v == null ? void 0 : v(), children: "Cancel" })
    ] })
  ] }) : null, Mt = /* @__PURE__ */ s(
    "input",
    {
      ref: rt,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (U) => void Ke(U.target.files)
    }
  );
  if (o != null && o.composer) {
    const U = o.composer;
    return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
      ut,
      /* @__PURE__ */ s(
        U,
        {
          chat: e,
          text: fe,
          setText: xe,
          send: xt,
          streaming: a,
          controls: $t
        }
      ),
      Mt
    ] });
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
    ut,
    Pe.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: Pe.map((U, K) => {
      const X = U.filename || "attachment", me = U.kind === "entity" ? U.previewUrl || U.url || U.downloadUrl || null : U.kind === "inline" ? `data:${U.mimeType};base64,${U.dataBase64}` : null;
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => J == null ? void 0 : J({
            id: U.kind === "entity" ? U.ref : `pending-${K}`,
            name: X,
            mimeType: "mimeType" in U ? U.mimeType : null,
            url: me
          }),
          children: X
        },
        K
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__composer-wrap", children: [
      _t.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__mention-menu", role: "listbox", children: _t.map((U) => /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: "nexus-chat__mention-item",
          onClick: () => Lt(U),
          children: [
            "@",
            U.name
          ]
        },
        U.id
      )) }) : null,
      je === "recording" || je === "cancel" ? /* @__PURE__ */ s("div", { className: "nexus-chat__record", role: "status", children: je === "cancel" ? "Release to cancel" : "Recording… release to insert, slide off to cancel" }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat__composer-box", children: [
        /* @__PURE__ */ s(
          "textarea",
          {
            ref: ye,
            className: "nexus-chat__input",
            value: fe,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (U) => {
              xe(U.target.value), Xt(U.target.value);
            },
            onKeyDown: (U) => {
              U.key === "Enter" && !U.shiftKey && (U.preventDefault(), xt(U.metaKey || U.ctrlKey));
            }
          }
        ),
        /* @__PURE__ */ u("div", { className: "nexus-chat__composer-bar", children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__composer-bar-left", children: [
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                onClick: () => {
                  var U;
                  return (U = rt.current) == null ? void 0 : U.click();
                },
                "aria-label": "Attach files",
                title: "Attach files",
                children: /* @__PURE__ */ s(rf, {})
              }
            ),
            M ? /* @__PURE__ */ s(
              "button",
              {
                ref: W,
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__hold${je === "recording" ? " nexus-chat__hold--recording" : ""}${je === "cancel" ? " nexus-chat__hold--cancel" : ""}`,
                "aria-label": "Hold to talk",
                title: je === "recording" ? "Recording… release to insert" : "Hold to talk",
                disabled: je === "working",
                onPointerDown: Me,
                onPointerMove: $e,
                onPointerUp: on,
                onPointerCancel: () => void Ge(!1),
                onContextMenu: (U) => U.preventDefault(),
                children: /* @__PURE__ */ s(al, {})
              }
            ) : null,
            ie ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${re.active ? " is-on" : ""}`,
                "aria-label": re.active ? "End call" : "Call",
                title: re.active ? "End call" : "Call",
                "aria-expanded": Ut,
                disabled: !$t.call.supported && !re.active,
                onClick: () => {
                  if (re.active) {
                    It();
                    return;
                  }
                  Tt((U) => !U);
                },
                children: /* @__PURE__ */ s(sl, {})
              }
            ) : null,
            O ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${p ? " is-on" : ""}${q.speaking ? " is-speaking" : ""}${p && q.standby ? " is-standby" : ""}`,
                "aria-pressed": p ? "true" : "false",
                "aria-label": `Auto voice: ${p ? "on" : "off"}`,
                title: p ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  p && q.cancel(), b == null || b();
                },
                children: [
                  /* @__PURE__ */ s(Ia, {}),
                  /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
                ]
              }
            ) : null,
            O ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                "aria-label": "Voice settings",
                title: "Voice settings",
                onClick: () => we(!0),
                children: /* @__PURE__ */ s(ol, {})
              }
            ) : null,
            $ ? /* @__PURE__ */ u(vt, { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
                  "aria-label": "Decrease chat text size",
                  title: "Decrease chat text size",
                  onClick: () => $(Math.max(-2, L - 1)),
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
                  onClick: () => $(Math.min(3, L + 1)),
                  children: "+A"
                }
              )
            ] }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__composer-bar-right", children: [
            S && S.length && I ? /* @__PURE__ */ s(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: g ?? "",
                onChange: (U) => I(U.target.value),
                children: S.map((U) => /* @__PURE__ */ s("option", { value: U, children: xr(U) }, U))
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
                  Ae(null), e.cancelConversation({ conversationId: n }).catch((U) => Ae(U instanceof Error ? U.message : String(U)));
                },
                children: /* @__PURE__ */ s(sf, {})
              }
            ) : null,
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": a ? "Queue message" : "Send message",
                title: a ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !fe.trim() && !Pe.length,
                onClick: () => void xt(),
                children: a ? /* @__PURE__ */ s(af, {}) : /* @__PURE__ */ s(wo, {})
              }
            ),
            a && (fe.trim() || Pe.length) ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void xt(!0),
                children: /* @__PURE__ */ s(wo, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (pt = re.dialIn) != null && pt.phone || (de = re.dialIn) != null && de.accessCode ? /* @__PURE__ */ u("div", { className: "nexus-chat__call-detail", role: "status", children: [
        re.dialIn.phone ? `Dial ${re.dialIn.phone}` : "Dial in",
        re.dialIn.accessCode ? ` · code ${re.dialIn.accessCode}` : ""
      ] }) : null,
      re.active && re.toMasked ? /* @__PURE__ */ s("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${re.toMasked}` }) : null,
      Ut && ie ? /* @__PURE__ */ u("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void ee("browser"), children: "Browser call" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void ee("phone"), children: "Call my phone" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void ee("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    _e || re.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: _e || re.error }) : null,
    /* @__PURE__ */ s(
      hl,
      {
        open: Ft,
        onClose: () => we(!1),
        client: ne ?? null,
        agentId: (Se == null ? void 0 : Se.agentId) ?? r ?? null,
        virtualAgentId: (Se == null ? void 0 : Se.virtualEmployeeId) ?? null,
        agentName: ((H = t.find((U) => U.id === r)) == null ? void 0 : H.name) ?? null,
        fallbackModelId: (E == null ? void 0 : E.modelId) ?? null,
        fallbackVoiceId: (E == null ? void 0 : E.voiceId) ?? null,
        fallbackVoiceSampleRef: (E == null ? void 0 : E.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (E == null ? void 0 : E.voiceSampleTranscript) ?? null
      }
    ),
    Mt
  ] });
}
var Bn = {}, vf = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, fl = {}, ft = {};
let ja;
const _f = [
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
ft.getSymbolSize = function(t) {
  if (!t) throw new Error('"version" cannot be null or undefined');
  if (t < 1 || t > 40) throw new Error('"version" should be in range from 1 to 40');
  return t * 4 + 17;
};
ft.getSymbolTotalCodewords = function(t) {
  return _f[t];
};
ft.getBCHDigit = function(e) {
  let t = 0;
  for (; e !== 0; )
    t++, e >>>= 1;
  return t;
};
ft.setToSJISFunction = function(t) {
  if (typeof t != "function")
    throw new Error('"toSJISFunc" is not a valid function.');
  ja = t;
};
ft.isKanjiModeEnabled = function() {
  return typeof ja < "u";
};
ft.toSJIS = function(t) {
  return ja(t);
};
var Ur = {};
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
})(Ur);
function ml() {
  this.buffer = [], this.length = 0;
}
ml.prototype = {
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
var xf = ml;
function Dn(e) {
  if (!e || e < 1)
    throw new Error("BitMatrix size must be defined and greater than 0");
  this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e);
}
Dn.prototype.set = function(e, t, n, r) {
  const a = e * this.size + t;
  this.data[a] = n, r && (this.reservedBit[a] = !0);
};
Dn.prototype.get = function(e, t) {
  return this.data[e * this.size + t];
};
Dn.prototype.xor = function(e, t, n) {
  this.data[e * this.size + t] ^= n;
};
Dn.prototype.isReserved = function(e, t) {
  return this.reservedBit[e * this.size + t];
};
var If = Dn, pl = {};
(function(e) {
  const t = ft.getSymbolSize;
  e.getRowColCoords = function(r) {
    if (r === 1) return [];
    const a = Math.floor(r / 7) + 2, o = t(r), i = o === 145 ? 26 : Math.ceil((o - 13) / (2 * a - 2)) * 2, l = [o - 7];
    for (let c = 1; c < a - 1; c++)
      l[c] = l[c - 1] - i;
    return l.push(6), l.reverse();
  }, e.getPositions = function(r) {
    const a = [], o = e.getRowColCoords(r), i = o.length;
    for (let l = 0; l < i; l++)
      for (let c = 0; c < i; c++)
        l === 0 && c === 0 || // top-left
        l === 0 && c === i - 1 || // bottom-left
        l === i - 1 && c === 0 || a.push([o[l], o[c]]);
    return a;
  };
})(pl);
var gl = {};
const Cf = ft.getSymbolSize, Mo = 7;
gl.getPositions = function(t) {
  const n = Cf(t);
  return [
    // top-left
    [0, 0],
    // top-right
    [n - Mo, 0],
    // bottom-left
    [0, n - Mo]
  ];
};
var yl = {};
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
    const o = a.size;
    let i = 0, l = 0, c = 0, d = null, m = null;
    for (let f = 0; f < o; f++) {
      l = c = 0, d = m = null;
      for (let v = 0; v < o; v++) {
        let k = a.get(f, v);
        k === d ? l++ : (l >= 5 && (i += t.N1 + (l - 5)), d = k, l = 1), k = a.get(v, f), k === m ? c++ : (c >= 5 && (i += t.N1 + (c - 5)), m = k, c = 1);
      }
      l >= 5 && (i += t.N1 + (l - 5)), c >= 5 && (i += t.N1 + (c - 5));
    }
    return i;
  }, e.getPenaltyN2 = function(a) {
    const o = a.size;
    let i = 0;
    for (let l = 0; l < o - 1; l++)
      for (let c = 0; c < o - 1; c++) {
        const d = a.get(l, c) + a.get(l, c + 1) + a.get(l + 1, c) + a.get(l + 1, c + 1);
        (d === 4 || d === 0) && i++;
      }
    return i * t.N2;
  }, e.getPenaltyN3 = function(a) {
    const o = a.size;
    let i = 0, l = 0, c = 0;
    for (let d = 0; d < o; d++) {
      l = c = 0;
      for (let m = 0; m < o; m++)
        l = l << 1 & 2047 | a.get(d, m), m >= 10 && (l === 1488 || l === 93) && i++, c = c << 1 & 2047 | a.get(m, d), m >= 10 && (c === 1488 || c === 93) && i++;
    }
    return i * t.N3;
  }, e.getPenaltyN4 = function(a) {
    let o = 0;
    const i = a.data.length;
    for (let c = 0; c < i; c++) o += a.data[c];
    return Math.abs(Math.ceil(o * 100 / i / 5) - 10) * t.N4;
  };
  function n(r, a, o) {
    switch (r) {
      case e.Patterns.PATTERN000:
        return (a + o) % 2 === 0;
      case e.Patterns.PATTERN001:
        return a % 2 === 0;
      case e.Patterns.PATTERN010:
        return o % 3 === 0;
      case e.Patterns.PATTERN011:
        return (a + o) % 3 === 0;
      case e.Patterns.PATTERN100:
        return (Math.floor(a / 2) + Math.floor(o / 3)) % 2 === 0;
      case e.Patterns.PATTERN101:
        return a * o % 2 + a * o % 3 === 0;
      case e.Patterns.PATTERN110:
        return (a * o % 2 + a * o % 3) % 2 === 0;
      case e.Patterns.PATTERN111:
        return (a * o % 3 + (a + o) % 2) % 2 === 0;
      default:
        throw new Error("bad maskPattern:" + r);
    }
  }
  e.applyMask = function(a, o) {
    const i = o.size;
    for (let l = 0; l < i; l++)
      for (let c = 0; c < i; c++)
        o.isReserved(c, l) || o.xor(c, l, n(a, c, l));
  }, e.getBestMask = function(a, o) {
    const i = Object.keys(e.Patterns).length;
    let l = 0, c = 1 / 0;
    for (let d = 0; d < i; d++) {
      o(d), e.applyMask(d, a);
      const m = e.getPenaltyN1(a) + e.getPenaltyN2(a) + e.getPenaltyN3(a) + e.getPenaltyN4(a);
      e.applyMask(d, a), m < c && (c = m, l = d);
    }
    return l;
  };
})(yl);
var $r = {};
const Gt = Ur, gr = [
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
], yr = [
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
$r.getBlocksCount = function(t, n) {
  switch (n) {
    case Gt.L:
      return gr[(t - 1) * 4 + 0];
    case Gt.M:
      return gr[(t - 1) * 4 + 1];
    case Gt.Q:
      return gr[(t - 1) * 4 + 2];
    case Gt.H:
      return gr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
$r.getTotalCodewordsCount = function(t, n) {
  switch (n) {
    case Gt.L:
      return yr[(t - 1) * 4 + 0];
    case Gt.M:
      return yr[(t - 1) * 4 + 1];
    case Gt.Q:
      return yr[(t - 1) * 4 + 2];
    case Gt.H:
      return yr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
var bl = {}, Br = {};
const Un = new Uint8Array(512), wr = new Uint8Array(256);
(function() {
  let t = 1;
  for (let n = 0; n < 255; n++)
    Un[n] = t, wr[t] = n, t <<= 1, t & 256 && (t ^= 285);
  for (let n = 255; n < 512; n++)
    Un[n] = Un[n - 255];
})();
Br.log = function(t) {
  if (t < 1) throw new Error("log(" + t + ")");
  return wr[t];
};
Br.exp = function(t) {
  return Un[t];
};
Br.mul = function(t, n) {
  return t === 0 || n === 0 ? 0 : Un[wr[t] + wr[n]];
};
(function(e) {
  const t = Br;
  e.mul = function(r, a) {
    const o = new Uint8Array(r.length + a.length - 1);
    for (let i = 0; i < r.length; i++)
      for (let l = 0; l < a.length; l++)
        o[i + l] ^= t.mul(r[i], a[l]);
    return o;
  }, e.mod = function(r, a) {
    let o = new Uint8Array(r);
    for (; o.length - a.length >= 0; ) {
      const i = o[0];
      for (let c = 0; c < a.length; c++)
        o[c] ^= t.mul(a[c], i);
      let l = 0;
      for (; l < o.length && o[l] === 0; ) l++;
      o = o.slice(l);
    }
    return o;
  }, e.generateECPolynomial = function(r) {
    let a = new Uint8Array([1]);
    for (let o = 0; o < r; o++)
      a = e.mul(a, new Uint8Array([1, t.exp(o)]));
    return a;
  };
})(bl);
const vl = bl;
function qa(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
qa.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = vl.generateECPolynomial(this.degree);
};
qa.prototype.encode = function(t) {
  if (!this.genPoly)
    throw new Error("Encoder not initialized");
  const n = new Uint8Array(t.length + this.degree);
  n.set(t);
  const r = vl.mod(n, this.genPoly), a = this.degree - r.length;
  if (a > 0) {
    const o = new Uint8Array(this.degree);
    return o.set(r, a), o;
  }
  return r;
};
var kf = qa, _l = {}, Jt = {}, Ha = {};
Ha.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var Pt = {};
const xl = "[0-9]+", Nf = "[A-Z $%*+\\-./:]+";
let $n = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
$n = $n.replace(/u/g, "\\u");
const wf = "(?:(?![A-Z0-9 $%*+\\-./:]|" + $n + `)(?:.|[\r
]))+`;
Pt.KANJI = new RegExp($n, "g");
Pt.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
Pt.BYTE = new RegExp(wf, "g");
Pt.NUMERIC = new RegExp(xl, "g");
Pt.ALPHANUMERIC = new RegExp(Nf, "g");
const Sf = new RegExp("^" + $n + "$"), Af = new RegExp("^" + xl + "$"), Tf = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
Pt.testKanji = function(t) {
  return Sf.test(t);
};
Pt.testNumeric = function(t) {
  return Af.test(t);
};
Pt.testAlphanumeric = function(t) {
  return Tf.test(t);
};
(function(e) {
  const t = Ha, n = Pt;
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
  }, e.getCharCountIndicator = function(o, i) {
    if (!o.ccBits) throw new Error("Invalid mode: " + o);
    if (!t.isValid(i))
      throw new Error("Invalid version: " + i);
    return i >= 1 && i < 10 ? o.ccBits[0] : i < 27 ? o.ccBits[1] : o.ccBits[2];
  }, e.getBestModeForData = function(o) {
    return n.testNumeric(o) ? e.NUMERIC : n.testAlphanumeric(o) ? e.ALPHANUMERIC : n.testKanji(o) ? e.KANJI : e.BYTE;
  }, e.toString = function(o) {
    if (o && o.id) return o.id;
    throw new Error("Invalid mode");
  }, e.isValid = function(o) {
    return o && o.bit && o.ccBits;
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
  e.from = function(o, i) {
    if (e.isValid(o))
      return o;
    try {
      return r(o);
    } catch {
      return i;
    }
  };
})(Jt);
(function(e) {
  const t = ft, n = $r, r = Ur, a = Jt, o = Ha, i = 7973, l = t.getBCHDigit(i);
  function c(v, k, _) {
    for (let y = 1; y <= 40; y++)
      if (k <= e.getCapacity(y, _, v))
        return y;
  }
  function d(v, k) {
    return a.getCharCountIndicator(v, k) + 4;
  }
  function m(v, k) {
    let _ = 0;
    return v.forEach(function(y) {
      const w = d(y.mode, k);
      _ += w + y.getBitsLength();
    }), _;
  }
  function f(v, k) {
    for (let _ = 1; _ <= 40; _++)
      if (m(v, _) <= e.getCapacity(_, k, a.MIXED))
        return _;
  }
  e.from = function(k, _) {
    return o.isValid(k) ? parseInt(k, 10) : _;
  }, e.getCapacity = function(k, _, y) {
    if (!o.isValid(k))
      throw new Error("Invalid QR Code version");
    typeof y > "u" && (y = a.BYTE);
    const w = t.getSymbolTotalCodewords(k), g = n.getTotalCodewordsCount(k, _), S = (w - g) * 8;
    if (y === a.MIXED) return S;
    const I = S - d(y, k);
    switch (y) {
      case a.NUMERIC:
        return Math.floor(I / 10 * 3);
      case a.ALPHANUMERIC:
        return Math.floor(I / 11 * 2);
      case a.KANJI:
        return Math.floor(I / 13);
      case a.BYTE:
      default:
        return Math.floor(I / 8);
    }
  }, e.getBestVersionForData = function(k, _) {
    let y;
    const w = r.from(_, r.M);
    if (Array.isArray(k)) {
      if (k.length > 1)
        return f(k, w);
      if (k.length === 0)
        return 1;
      y = k[0];
    } else
      y = k;
    return c(y.mode, y.getLength(), w);
  }, e.getEncodedBits = function(k) {
    if (!o.isValid(k) || k < 7)
      throw new Error("Invalid QR Code version");
    let _ = k << 12;
    for (; t.getBCHDigit(_) - l >= 0; )
      _ ^= i << t.getBCHDigit(_) - l;
    return k << 12 | _;
  };
})(_l);
var Il = {};
const Ca = ft, Cl = 1335, Mf = 21522, Eo = Ca.getBCHDigit(Cl);
Il.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; Ca.getBCHDigit(a) - Eo >= 0; )
    a ^= Cl << Ca.getBCHDigit(a) - Eo;
  return (r << 10 | a) ^ Mf;
};
var kl = {};
const Ef = Jt;
function yn(e) {
  this.mode = Ef.NUMERIC, this.data = e.toString();
}
yn.getBitsLength = function(t) {
  return 10 * Math.floor(t / 3) + (t % 3 ? t % 3 * 3 + 1 : 0);
};
yn.prototype.getLength = function() {
  return this.data.length;
};
yn.prototype.getBitsLength = function() {
  return yn.getBitsLength(this.data.length);
};
yn.prototype.write = function(t) {
  let n, r, a;
  for (n = 0; n + 3 <= this.data.length; n += 3)
    r = this.data.substr(n, 3), a = parseInt(r, 10), t.put(a, 10);
  const o = this.data.length - n;
  o > 0 && (r = this.data.substr(n), a = parseInt(r, 10), t.put(a, o * 3 + 1));
};
var Rf = yn;
const Pf = Jt, sa = [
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
function bn(e) {
  this.mode = Pf.ALPHANUMERIC, this.data = e;
}
bn.getBitsLength = function(t) {
  return 11 * Math.floor(t / 2) + 6 * (t % 2);
};
bn.prototype.getLength = function() {
  return this.data.length;
};
bn.prototype.getBitsLength = function() {
  return bn.getBitsLength(this.data.length);
};
bn.prototype.write = function(t) {
  let n;
  for (n = 0; n + 2 <= this.data.length; n += 2) {
    let r = sa.indexOf(this.data[n]) * 45;
    r += sa.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(sa.indexOf(this.data[n]), 6);
};
var Lf = bn;
const Uf = Jt;
function vn(e) {
  this.mode = Uf.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
}
vn.getBitsLength = function(t) {
  return t * 8;
};
vn.prototype.getLength = function() {
  return this.data.length;
};
vn.prototype.getBitsLength = function() {
  return vn.getBitsLength(this.data.length);
};
vn.prototype.write = function(e) {
  for (let t = 0, n = this.data.length; t < n; t++)
    e.put(this.data[t], 8);
};
var $f = vn;
const Bf = Jt, Df = ft;
function _n(e) {
  this.mode = Bf.KANJI, this.data = e;
}
_n.getBitsLength = function(t) {
  return t * 13;
};
_n.prototype.getLength = function() {
  return this.data.length;
};
_n.prototype.getBitsLength = function() {
  return _n.getBitsLength(this.data.length);
};
_n.prototype.write = function(e) {
  let t;
  for (t = 0; t < this.data.length; t++) {
    let n = Df.toSJIS(this.data[t]);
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
var Of = _n, Nl = { exports: {} };
(function(e) {
  var t = {
    single_source_shortest_paths: function(n, r, a) {
      var o = {}, i = {};
      i[r] = 0;
      var l = t.PriorityQueue.make();
      l.push(r, 0);
      for (var c, d, m, f, v, k, _, y, w; !l.empty(); ) {
        c = l.pop(), d = c.value, f = c.cost, v = n[d] || {};
        for (m in v)
          v.hasOwnProperty(m) && (k = v[m], _ = f + k, y = i[m], w = typeof i[m] > "u", (w || y > _) && (i[m] = _, l.push(m, _), o[m] = d));
      }
      if (typeof a < "u" && typeof i[a] > "u") {
        var g = ["Could not find a path from ", r, " to ", a, "."].join("");
        throw new Error(g);
      }
      return o;
    },
    extract_shortest_path_from_predecessor_list: function(n, r) {
      for (var a = [], o = r; o; )
        a.push(o), n[o], o = n[o];
      return a.reverse(), a;
    },
    find_path: function(n, r, a) {
      var o = t.single_source_shortest_paths(n, r, a);
      return t.extract_shortest_path_from_predecessor_list(
        o,
        a
      );
    },
    /**
     * A very naive priority queue implementation.
     */
    PriorityQueue: {
      make: function(n) {
        var r = t.PriorityQueue, a = {}, o;
        n = n || {};
        for (o in r)
          r.hasOwnProperty(o) && (a[o] = r[o]);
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
})(Nl);
var Ff = Nl.exports;
(function(e) {
  const t = Jt, n = Rf, r = Lf, a = $f, o = Of, i = Pt, l = ft, c = Ff;
  function d(g) {
    return unescape(encodeURIComponent(g)).length;
  }
  function m(g, S, I) {
    const p = [];
    let b;
    for (; (b = g.exec(I)) !== null; )
      p.push({
        data: b[0],
        index: b.index,
        mode: S,
        length: b[0].length
      });
    return p;
  }
  function f(g) {
    const S = m(i.NUMERIC, t.NUMERIC, g), I = m(i.ALPHANUMERIC, t.ALPHANUMERIC, g);
    let p, b;
    return l.isKanjiModeEnabled() ? (p = m(i.BYTE, t.BYTE, g), b = m(i.KANJI, t.KANJI, g)) : (p = m(i.BYTE_KANJI, t.BYTE, g), b = []), S.concat(I, p, b).sort(function(O, j) {
      return O.index - j.index;
    }).map(function(O) {
      return {
        data: O.data,
        mode: O.mode,
        length: O.length
      };
    });
  }
  function v(g, S) {
    switch (S) {
      case t.NUMERIC:
        return n.getBitsLength(g);
      case t.ALPHANUMERIC:
        return r.getBitsLength(g);
      case t.KANJI:
        return o.getBitsLength(g);
      case t.BYTE:
        return a.getBitsLength(g);
    }
  }
  function k(g) {
    return g.reduce(function(S, I) {
      const p = S.length - 1 >= 0 ? S[S.length - 1] : null;
      return p && p.mode === I.mode ? (S[S.length - 1].data += I.data, S) : (S.push(I), S);
    }, []);
  }
  function _(g) {
    const S = [];
    for (let I = 0; I < g.length; I++) {
      const p = g[I];
      switch (p.mode) {
        case t.NUMERIC:
          S.push([
            p,
            { data: p.data, mode: t.ALPHANUMERIC, length: p.length },
            { data: p.data, mode: t.BYTE, length: p.length }
          ]);
          break;
        case t.ALPHANUMERIC:
          S.push([
            p,
            { data: p.data, mode: t.BYTE, length: p.length }
          ]);
          break;
        case t.KANJI:
          S.push([
            p,
            { data: p.data, mode: t.BYTE, length: d(p.data) }
          ]);
          break;
        case t.BYTE:
          S.push([
            { data: p.data, mode: t.BYTE, length: d(p.data) }
          ]);
      }
    }
    return S;
  }
  function y(g, S) {
    const I = {}, p = { start: {} };
    let b = ["start"];
    for (let A = 0; A < g.length; A++) {
      const O = g[A], j = [];
      for (let E = 0; E < O.length; E++) {
        const C = O[E], R = "" + A + E;
        j.push(R), I[R] = { node: C, lastCount: 0 }, p[R] = {};
        for (let L = 0; L < b.length; L++) {
          const $ = b[L];
          I[$] && I[$].node.mode === C.mode ? (p[$][R] = v(I[$].lastCount + C.length, C.mode) - v(I[$].lastCount, C.mode), I[$].lastCount += C.length) : (I[$] && (I[$].lastCount = C.length), p[$][R] = v(C.length, C.mode) + 4 + t.getCharCountIndicator(C.mode, S));
        }
      }
      b = j;
    }
    for (let A = 0; A < b.length; A++)
      p[b[A]].end = 0;
    return { map: p, table: I };
  }
  function w(g, S) {
    let I;
    const p = t.getBestModeForData(g);
    if (I = t.from(S, p), I !== t.BYTE && I.bit < p.bit)
      throw new Error('"' + g + '" cannot be encoded with mode ' + t.toString(I) + `.
 Suggested mode is: ` + t.toString(p));
    switch (I === t.KANJI && !l.isKanjiModeEnabled() && (I = t.BYTE), I) {
      case t.NUMERIC:
        return new n(g);
      case t.ALPHANUMERIC:
        return new r(g);
      case t.KANJI:
        return new o(g);
      case t.BYTE:
        return new a(g);
    }
  }
  e.fromArray = function(S) {
    return S.reduce(function(I, p) {
      return typeof p == "string" ? I.push(w(p, null)) : p.data && I.push(w(p.data, p.mode)), I;
    }, []);
  }, e.fromString = function(S, I) {
    const p = f(S, l.isKanjiModeEnabled()), b = _(p), A = y(b, I), O = c.find_path(A.map, "start", "end"), j = [];
    for (let E = 1; E < O.length - 1; E++)
      j.push(A.table[O[E]].node);
    return e.fromArray(k(j));
  }, e.rawSplit = function(S) {
    return e.fromArray(
      f(S, l.isKanjiModeEnabled())
    );
  };
})(kl);
const Dr = ft, oa = Ur, jf = xf, qf = If, Hf = pl, Wf = gl, ka = yl, Na = $r, zf = kf, Sr = _l, Vf = Il, Kf = Jt, ia = kl;
function Gf(e, t) {
  const n = e.size, r = Wf.getPositions(t);
  for (let a = 0; a < r.length; a++) {
    const o = r[a][0], i = r[a][1];
    for (let l = -1; l <= 7; l++)
      if (!(o + l <= -1 || n <= o + l))
        for (let c = -1; c <= 7; c++)
          i + c <= -1 || n <= i + c || (l >= 0 && l <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && c >= 2 && c <= 4 ? e.set(o + l, i + c, !0, !0) : e.set(o + l, i + c, !1, !0));
  }
}
function Yf(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function Jf(e, t) {
  const n = Hf.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const a = n[r][0], o = n[r][1];
    for (let i = -2; i <= 2; i++)
      for (let l = -2; l <= 2; l++)
        i === -2 || i === 2 || l === -2 || l === 2 || i === 0 && l === 0 ? e.set(a + i, o + l, !0, !0) : e.set(a + i, o + l, !1, !0);
  }
}
function Xf(e, t) {
  const n = e.size, r = Sr.getEncodedBits(t);
  let a, o, i;
  for (let l = 0; l < 18; l++)
    a = Math.floor(l / 3), o = l % 3 + n - 8 - 3, i = (r >> l & 1) === 1, e.set(a, o, i, !0), e.set(o, a, i, !0);
}
function la(e, t, n) {
  const r = e.size, a = Vf.getEncodedBits(t, n);
  let o, i;
  for (o = 0; o < 15; o++)
    i = (a >> o & 1) === 1, o < 6 ? e.set(o, 8, i, !0) : o < 8 ? e.set(o + 1, 8, i, !0) : e.set(r - 15 + o, 8, i, !0), o < 8 ? e.set(8, r - o - 1, i, !0) : o < 9 ? e.set(8, 15 - o - 1 + 1, i, !0) : e.set(8, 15 - o - 1, i, !0);
  e.set(r - 8, 8, 1, !0);
}
function Qf(e, t) {
  const n = e.size;
  let r = -1, a = n - 1, o = 7, i = 0;
  for (let l = n - 1; l > 0; l -= 2)
    for (l === 6 && l--; ; ) {
      for (let c = 0; c < 2; c++)
        if (!e.isReserved(a, l - c)) {
          let d = !1;
          i < t.length && (d = (t[i] >>> o & 1) === 1), e.set(a, l - c, d), o--, o === -1 && (i++, o = 7);
        }
      if (a += r, a < 0 || n <= a) {
        a -= r, r = -r;
        break;
      }
    }
}
function Zf(e, t, n) {
  const r = new jf();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), Kf.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const a = Dr.getSymbolTotalCodewords(e), o = Na.getTotalCodewordsCount(e, t), i = (a - o) * 8;
  for (r.getLengthInBits() + 4 <= i && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const l = (i - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return em(r, e, t);
}
function em(e, t, n) {
  const r = Dr.getSymbolTotalCodewords(t), a = Na.getTotalCodewordsCount(t, n), o = r - a, i = Na.getBlocksCount(t, n), l = r % i, c = i - l, d = Math.floor(r / i), m = Math.floor(o / i), f = m + 1, v = d - m, k = new zf(v);
  let _ = 0;
  const y = new Array(i), w = new Array(i);
  let g = 0;
  const S = new Uint8Array(e.buffer);
  for (let O = 0; O < i; O++) {
    const j = O < c ? m : f;
    y[O] = S.slice(_, _ + j), w[O] = k.encode(y[O]), _ += j, g = Math.max(g, j);
  }
  const I = new Uint8Array(r);
  let p = 0, b, A;
  for (b = 0; b < g; b++)
    for (A = 0; A < i; A++)
      b < y[A].length && (I[p++] = y[A][b]);
  for (b = 0; b < v; b++)
    for (A = 0; A < i; A++)
      I[p++] = w[A][b];
  return I;
}
function tm(e, t, n, r) {
  let a;
  if (Array.isArray(e))
    a = ia.fromArray(e);
  else if (typeof e == "string") {
    let d = t;
    if (!d) {
      const m = ia.rawSplit(e);
      d = Sr.getBestVersionForData(m, n);
    }
    a = ia.fromString(e, d || 40);
  } else
    throw new Error("Invalid data");
  const o = Sr.getBestVersionForData(a, n);
  if (!o)
    throw new Error("The amount of data is too big to be stored in a QR Code");
  if (!t)
    t = o;
  else if (t < o)
    throw new Error(
      `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + o + `.
`
    );
  const i = Zf(t, n, a), l = Dr.getSymbolSize(t), c = new qf(l);
  return Gf(c, t), Yf(c), Jf(c, t), la(c, n, 0), t >= 7 && Xf(c, t), Qf(c, i), isNaN(r) && (r = ka.getBestMask(
    c,
    la.bind(null, c, n)
  )), ka.applyMask(r, c), la(c, n, r), {
    modules: c,
    version: t,
    errorCorrectionLevel: n,
    maskPattern: r,
    segments: a
  };
}
fl.create = function(t, n) {
  if (typeof t > "u" || t === "")
    throw new Error("No input text");
  let r = oa.M, a, o;
  return typeof n < "u" && (r = oa.from(n.errorCorrectionLevel, oa.M), a = Sr.from(n.version), o = ka.from(n.maskPattern), n.toSJISFunc && Dr.setToSJISFunction(n.toSJISFunc)), tm(t, a, r, o);
};
var wl = {}, Wa = {};
(function(e) {
  function t(n) {
    if (typeof n == "number" && (n = n.toString()), typeof n != "string")
      throw new Error("Color should be defined as hex string");
    let r = n.slice().replace("#", "").split("");
    if (r.length < 3 || r.length === 5 || r.length > 8)
      throw new Error("Invalid hex color: " + n);
    (r.length === 3 || r.length === 4) && (r = Array.prototype.concat.apply([], r.map(function(o) {
      return [o, o];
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
    const a = typeof r.margin > "u" || r.margin === null || r.margin < 0 ? 4 : r.margin, o = r.width && r.width >= 21 ? r.width : void 0, i = r.scale || 4;
    return {
      width: o,
      scale: o ? 4 : i,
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
    const o = e.getScale(r, a);
    return Math.floor((r + a.margin * 2) * o);
  }, e.qrToImageData = function(r, a, o) {
    const i = a.modules.size, l = a.modules.data, c = e.getScale(i, o), d = Math.floor((i + o.margin * 2) * c), m = o.margin * c, f = [o.color.light, o.color.dark];
    for (let v = 0; v < d; v++)
      for (let k = 0; k < d; k++) {
        let _ = (v * d + k) * 4, y = o.color.light;
        if (v >= m && k >= m && v < d - m && k < d - m) {
          const w = Math.floor((v - m) / c), g = Math.floor((k - m) / c);
          y = f[l[w * i + g] ? 1 : 0];
        }
        r[_++] = y.r, r[_++] = y.g, r[_++] = y.b, r[_] = y.a;
      }
  };
})(Wa);
(function(e) {
  const t = Wa;
  function n(a, o, i) {
    a.clearRect(0, 0, o.width, o.height), o.style || (o.style = {}), o.height = i, o.width = i, o.style.height = i + "px", o.style.width = i + "px";
  }
  function r() {
    try {
      return document.createElement("canvas");
    } catch {
      throw new Error("You need to specify a canvas element");
    }
  }
  e.render = function(o, i, l) {
    let c = l, d = i;
    typeof c > "u" && (!i || !i.getContext) && (c = i, i = void 0), i || (d = r()), c = t.getOptions(c);
    const m = t.getImageWidth(o.modules.size, c), f = d.getContext("2d"), v = f.createImageData(m, m);
    return t.qrToImageData(v.data, o, c), n(f, d, m), f.putImageData(v, 0, 0), d;
  }, e.renderToDataURL = function(o, i, l) {
    let c = l;
    typeof c > "u" && (!i || !i.getContext) && (c = i, i = void 0), c || (c = {});
    const d = e.render(o, i, c), m = c.type || "image/png", f = c.rendererOpts || {};
    return d.toDataURL(m, f.quality);
  };
})(wl);
var Sl = {};
const nm = Wa;
function Ro(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function ca(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function rm(e, t, n) {
  let r = "", a = 0, o = !1, i = 0;
  for (let l = 0; l < e.length; l++) {
    const c = Math.floor(l % t), d = Math.floor(l / t);
    !c && !o && (o = !0), e[l] ? (i++, l > 0 && c > 0 && e[l - 1] || (r += o ? ca("M", c + n, 0.5 + d + n) : ca("m", a, 0), a = 0, o = !1), c + 1 < t && e[l + 1] || (r += ca("h", i), i = 0)) : a++;
  }
  return r;
}
Sl.render = function(t, n, r) {
  const a = nm.getOptions(n), o = t.modules.size, i = t.modules.data, l = o + a.margin * 2, c = a.color.light.a ? "<path " + Ro(a.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", d = "<path " + Ro(a.color.dark, "stroke") + ' d="' + rm(i, o, a.margin) + '"/>', m = 'viewBox="0 0 ' + l + " " + l + '"', v = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + m + ' shape-rendering="crispEdges">' + c + d + `</svg>
`;
  return typeof r == "function" && r(null, v), v;
};
const am = vf, wa = fl, Al = wl, sm = Sl;
function za(e, t, n, r, a) {
  const o = [].slice.call(arguments, 1), i = o.length, l = typeof o[i - 1] == "function";
  if (!l && !am())
    throw new Error("Callback required as last argument");
  if (l) {
    if (i < 2)
      throw new Error("Too few arguments provided");
    i === 2 ? (a = n, n = t, t = r = void 0) : i === 3 && (t.getContext && typeof a > "u" ? (a = r, r = void 0) : (a = r, r = n, n = t, t = void 0));
  } else {
    if (i < 1)
      throw new Error("Too few arguments provided");
    return i === 1 ? (n = t, t = r = void 0) : i === 2 && !t.getContext && (r = n, n = t, t = void 0), new Promise(function(c, d) {
      try {
        const m = wa.create(n, r);
        c(e(m, t, r));
      } catch (m) {
        d(m);
      }
    });
  }
  try {
    const c = wa.create(n, r);
    a(null, e(c, t, r));
  } catch (c) {
    a(c);
  }
}
Bn.create = wa.create;
Bn.toCanvas = za.bind(null, Al.render);
Bn.toDataURL = za.bind(null, Al.renderToDataURL);
Bn.toString = za.bind(null, function(e, t, n) {
  return sm.render(e, n);
});
function om({ presentation: e }) {
  const [t, n] = N(""), r = e.kind === "qr" ? e.url : "";
  return z(() => {
    let a = !1;
    if (n(""), !!r)
      return Bn.toDataURL(r, { margin: 1, width: 240, errorCorrectionLevel: "M" }).then((o) => {
        a || n(o);
      }).catch((o) => {
        console.warn("[GuestContinue] QR code failed", o instanceof Error ? o.message : o);
      }), () => {
        a = !0;
      };
  }, [r]), e.kind === "none" ? null : e.kind === "link" ? /* @__PURE__ */ s("a", { href: e.url, children: "Log in to continue this chat" }) : /* @__PURE__ */ u("div", { children: [
    t ? /* @__PURE__ */ s("img", { src: t, width: 240, height: 240, alt: "QR code that opens the login page so this chat can continue" }) : /* @__PURE__ */ s("p", { children: "Preparing the login code…" }),
    /* @__PURE__ */ s("p", { children: "Scan to log in and continue this chat" })
  ] });
}
function Po({
  gate: e,
  currencyExponent: t = 2,
  busy: n = !1,
  onSelectFunding: r,
  onRenew: a,
  onByok: o,
  surface: i = "browser"
}) {
  const l = Du(e, t), [c, d] = N(""), m = Ou({
    outcome: e.phase === "login_required" ? "login_required" : "chat",
    loginUrl: e.loginUrl,
    surface: i
  });
  if (!l.visible && e.phase !== "denied" && e.phase !== "login_required") return null;
  const f = e.decision && e.decision.mode === "caller_required" ? e.decision.options.ownerResale : null;
  return /* @__PURE__ */ u("section", { className: "nexus-funding-quick", role: "dialog", "aria-label": "How this chat is paid", children: [
    l.meter ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__meter", children: l.meter }) : null,
    l.switchMessage ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__switch", children: l.switchMessage }) : null,
    e.phase === "denied" ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__switch", children: e.reason || "This agent is not available." }) : null,
    l.marginLabel ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__meter", children: l.marginLabel }) : null,
    l.modalityGaps.map((v) => /* @__PURE__ */ s("p", { className: "nexus-funding-quick__gap", children: v }, v)),
    /* @__PURE__ */ u("div", { className: "nexus-funding-quick__actions", children: [
      l.showByo ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: () => r == null ? void 0 : r("byo"), children: "Use my subscription" }) : null,
      l.showByo && o ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: o, children: "Add my own key" }) : null,
      l.showResale ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: () => r == null ? void 0 : r("owner_resale"), children: "Buy a pass" }) : null,
      e.phase === "open" && e.reason === "expired" && a ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: a, children: "Renew" }) : null
    ] }),
    l.showResale && f ? /* @__PURE__ */ u("label", { className: "nexus-funding-quick__pass", children: [
      "Pass amount (",
      f.minPassMinor,
      f.maxPassMinor != null ? `–${f.maxPassMinor}` : "",
      ")",
      /* @__PURE__ */ s(
        "input",
        {
          inputMode: "numeric",
          value: c,
          onChange: (v) => d(v.target.value),
          "aria-label": "Pass amount"
        }
      )
    ] }) : null,
    l.resalePrices.map((v) => /* @__PURE__ */ s("p", { className: "nexus-funding-quick__gap", children: v.label }, v.modality)),
    /* @__PURE__ */ s(om, { presentation: m })
  ] });
}
function ua(e) {
  return e && typeof e == "object" ? e : null;
}
function im(e, t) {
  if (Array.isArray(e)) return e;
  const n = ua(e);
  if (!n) return [];
  for (const a of t)
    if (Array.isArray(n[a])) return n[a];
  const r = ua(n.data) || ua(n.responseObject);
  if (!r) return [];
  for (const a of t)
    if (Array.isArray(r[a])) return r[a];
  return [];
}
function lm(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function cm(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function tt(e, t) {
  for (const n of t) {
    const r = e[n];
    if (typeof r == "string" && r.trim()) return r.trim();
  }
  return "";
}
function um(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const Wy = Fu, dm = Hu;
function Tl(e) {
  return ji(e);
}
function hm(e, t) {
  const n = tt(e, [
    "oneLineSummary",
    "lastMessagePreview",
    "summary",
    "lastMessage",
    "preview",
    "lastText"
  ]);
  return n && n !== t ? n : "";
}
function fn(e) {
  var n;
  const t = e.trim().split(/\s+/).filter(Boolean);
  return t.length >= 2 ? (t[0][0] + t[1][0]).toUpperCase() : ((n = t[0]) == null ? void 0 : n.slice(0, 2).toUpperCase()) || "?";
}
function Ml(e, t) {
  const n = tt(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = lm(e), a = Tl(e), o = tt(e, ["parentConversationId"]) || null, i = tt(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: qu(e.ownerAttribution),
    orgId: tt(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: tt(e, ["roomId"]) || null,
    contactId: tt(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: tt(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: tt(e, ["agentId"]) || null,
    title: a,
    summary: hm(e, a),
    messageCount: da(e, ["messageCount"]),
    avatarUrl: Cm(e),
    avatarName: tt(e, ["agentName"]) || dm(e) || a,
    agentName: tt(e, ["agentName"]) || null,
    kind: r,
    scope: tt(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: um(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: da(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: da(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: o,
    conversationRole: i === "primary" || i === "subagent" || i === "agent_run" || i === "notifications" ? i : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: fm(e.assetPresence),
    lastModelId: tt(e, ["lastModelId"]) || null,
    lastPreferredHostingType: tt(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: tt(e, ["lastReasoningEffort"]) || null
  };
}
function da(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function fm(e) {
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
function mm(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function pm(e) {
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
function gm(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function xn(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function ym(e, t, n = {}) {
  return t.filter(
    (a) => xn(a) && a.parentConversationId === e.conversationId
  ).filter((a) => a.streaming || a.id === n.activeRowId ? !0 : n.parentFocused ? !1 : a.unreadCount > 0).sort((a, o) => Number(o.streaming) - Number(a.streaming) || o.updatedAt - a.updatedAt);
}
function bm(e) {
  const t = new Set(
    e.filter((a) => !xn(a) && a.conversationId).map((a) => a.conversationId)
  ), n = [], r = [];
  for (const a of e) {
    if (!xn(a)) {
      n.push(a);
      continue;
    }
    a.parentConversationId && t.has(a.parentConversationId) || a.streaming && r.push(a);
  }
  return { parents: n, children: r };
}
function vm(e, t = {}) {
  const n = (o) => o.kind === "room" || o.kind === "group" ? null : (o.contactId || o.virtualEmployeeId || o.agentId || "").trim() || null, r = /* @__PURE__ */ new Map();
  e.forEach((o, i) => {
    var d;
    if (xn(o) || o.pinned || (d = t.isActive) != null && d.call(t, o)) return;
    const l = n(o);
    if (!l) return;
    const c = r.get(l);
    (c == null || o.updatedAt > e[c].updatedAt) && r.set(l, i);
  });
  const a = new Set(r.values());
  return e.filter((o, i) => {
    var c;
    return !n(o) || xn(o) || o.pinned || (c = t.isActive) != null && c.call(t, o) ? !0 : a.has(i);
  });
}
function Sa(e, t) {
  return ju({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function _m(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function xm(e, t) {
  const n = t == null ? void 0 : t[e.key];
  return n === "expired" || n === "error" ? n : e.expired ? "expired" : e.status === "error" ? "error" : e.status === "expired" ? "expired" : "ok";
}
function El(e) {
  return e === "expired" || e === "error";
}
function Rl(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => [r.virtualEmployeeId, r.agentId, r.contactId].map((o) => (o || "").trim()).filter(Boolean).includes(n)) : [];
}
function Im(e, t) {
  const n = [e.contactId, e.virtualEmployeeId, e.agentId].map((r) => (r || "").trim()).filter(Boolean);
  for (const r of n) {
    const a = t(r), o = a != null && a.id ? String(a.id).trim() : "";
    if (o) return o;
  }
  return n[0];
}
function ha(e, t) {
  const n = e[t];
  return n && typeof n == "object" && !Array.isArray(n) ? n : null;
}
function Cm(e) {
  const t = tt(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = ha(e, "agent") || ha(e, "virtualEmployee") || ha(e, "contact");
  return n && tt(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
}
function Pl(e, t) {
  return e.map((n) => {
    const r = t.find((l) => {
      const c = [l.id, l.virtualEmployeeId, l.agentId].map((m) => (m || "").trim()).filter(Boolean);
      return [n.contactId, n.virtualEmployeeId, n.agentId].map((m) => (m || "").trim()).filter(Boolean).some((m) => c.includes(m));
    }), a = typeof (r == null ? void 0 : r.avatarUrl) == "string" ? r.avatarUrl.trim() : "", o = typeof n.avatarUrl == "string" ? n.avatarUrl.trim() : "", i = a || o || null;
    return i === n.avatarUrl ? n : { ...n, avatarUrl: i };
  });
}
function Ll(e) {
  return [...e].sort((t, n) => n.updatedAt - t.updatedAt || t.title.localeCompare(n.title));
}
const km = "__single__";
function Nm(e, t = [], n = {}) {
  const r = [];
  for (const a of e) {
    const o = Ml(a, {
      key: km,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    o && r.push(o);
  }
  return Ll(Pl(r, t));
}
function wm({ contact: e, chat: t, client: n, onClose: r }) {
  var m, f, v;
  const [a, o] = N([]), [i, l] = N(!1);
  if (z(() => {
    e && (async () => {
      try {
        if (typeof t.history == "function") {
          const w = await t.history(e, { includeArchived: !0 });
          o(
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
        const k = await n.send("anx.communicate.conversations.list", {
          contactId: e.id,
          limit: 20
        }), _ = k && typeof k == "object" && "data" in k ? k.data : k, y = Array.isArray(_ == null ? void 0 : _.items) ? _.items : Array.isArray(_ == null ? void 0 : _.conversations) ? _.conversations : [];
        o(y);
      } catch {
        o([]);
      }
    })();
  }, [t, n, e]), !e) return null;
  const c = ((m = a.find((k) => String(k.status || "active").toLowerCase() !== "archived")) == null ? void 0 : m.conversationId) || ((f = a[0]) == null ? void 0 : f.conversationId), d = ((v = t.getState().panels[t.getState().activePanelIndex]) == null ? void 0 : v.conversationId) || t.getState().conversationId;
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: r, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet",
      onClick: (k) => k.stopPropagation(),
      role: "dialog",
      "aria-label": "Contact actions",
      children: [
        /* @__PURE__ */ s("strong", { children: e.name }),
        /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted)", fontSize: 12 }, children: e.type }),
        i ? /* @__PURE__ */ s(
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
        a.length ? /* @__PURE__ */ s("ul", { style: { margin: "12px 0", paddingLeft: 18, fontSize: 13 }, children: a.map((k) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            style: { marginBottom: 4 },
            onClick: () => {
              n ? Ki(n, t, k.conversationId).then(r) : t.listMessages(k.conversationId).then((_) => {
                t.rehydrateTurns(
                  _.map((y) => ({
                    id: y.id,
                    role: String(y.role || "assistant"),
                    content: String(y.content ?? y.text ?? "")
                  })),
                  { conversationId: k.conversationId, detachStream: !0 }
                ), r();
              });
            },
            children: [
              "Open ",
              Tl(k),
              k.status && k.status !== "active" ? ` (${k.status})` : ""
            ]
          }
        ) }, k.conversationId)) }) : /* @__PURE__ */ s("p", { style: { fontSize: 13, color: "var(--nx-chat-muted)" }, children: "No conversation history loaded." }),
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l((k) => !k), children: "Details" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => void Yt(t, e.id, e).then(r),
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
              onClick: () => void t.resetConversation(e, d || c || null).then(async (k) => {
                t.rehydrateTurns([], { conversationId: k.conversationId, detachStream: !0 }), await t.streamInit({ conversationId: k.conversationId, contactId: e.id }), r();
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
function Ir(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ul(e) {
  if (!e) return null;
  const t = e.embodiment;
  if (Ir(t)) return t;
  if (t === null) return null;
  const n = e.settings;
  return Ir(n) && Ir(n.embodiment) ? n.embodiment : null;
}
function Sm(e) {
  if (Ir(e))
    return typeof e.lipSyncEnabled == "boolean" ? e.lipSyncEnabled : void 0;
}
function $l(e, t = "owner") {
  const n = e == null ? void 0 : e.embodimentFace;
  return n === "public" || n === "owner" ? n : t;
}
function Bl(e, t, n = {}) {
  if (!e || !t || !t.trim()) return !1;
  const r = n.enabled !== !1;
  return e.playEmbodimentInlineTags ? (e.playEmbodimentInlineTags(t, { enabled: r, source: "chat", face: n.face }), !0) : e.playInlineTags ? (e.playInlineTags(t, { enabled: r, source: "chat" }), !0) : !1;
}
function Lo(e, t, n = {}) {
  return e != null && e.playEmbodimentRoutine ? (e.playEmbodimentRoutine(t, { source: "session", face: n.face }), !0) : !1;
}
function Uo(e, t) {
  if (!(e != null && e.setMood)) return !1;
  const n = typeof t == "string" ? t.trim() : "";
  return n ? (e.setMood(n, "agent", "emotion"), !0) : !1;
}
function Am(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, a = t.now ?? (() => Date.now());
  let o = null, i, l = null, c = Number.NEGATIVE_INFINITY;
  const d = (m) => {
    Uo(e, m), o = m;
  };
  return (m) => {
    var _, y, w;
    if (!e || !m) return;
    const f = typeof m.presenceMood == "string" ? m.presenceMood.trim() : "";
    f && f !== o && d(f);
    const v = m.lastReactionBeat;
    v != null && v.cue && (l == null || v.seq > l) && (Bl(e, v.cue, { face: n, enabled: !0 }), l = v.seq, v.mood && v.mood !== o && d(v.mood), (_ = t.onBeatPlayed) == null || _.call(t, v.seq));
    const k = m.phase;
    if (k !== i) {
      if (k === "listening") {
        const g = a();
        g - c >= r && (c = g, (y = e.playEmbodimentRoutine) == null || y.call(e, "onListen", { source: "companion", face: n }));
      } else if (k === "thinking")
        (w = e.playEmbodimentRoutine) == null || w.call(e, "onThink", { source: "companion", face: n });
      else if (i === "thinking" || i === "speaking") {
        const g = f || (m.defaultMood ?? "");
        g && (Uo(e, g), o = g);
      }
      i = k;
    }
  };
}
function Tm(e, t) {
  const n = [];
  return e.forEach((r, a) => {
    if (r.role !== "assistant") return;
    const o = typeof r.text == "string" ? r.text : "";
    if (!o.trim()) return;
    const i = r.id != null ? String(r.id) : `idx:${a}:${o.length}`;
    t.has(i) || (t.add(i), n.push({ key: i, text: o }));
  }), n;
}
const Dl = "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm";
function Mm(e, t) {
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
  }, r = Ul(e);
  return {
    vrmUrl: n.vrmUrl || Dl,
    gestureManifestUrl: n.gestureManifestUrl || void 0,
    mood: n.mood || "neutral",
    clothes: n.clothes,
    lipSyncEnabled: n.lipSyncEnabled !== !1,
    embodiment: r ?? n.embodiment ?? null,
    validationStatus: n.validationStatus ?? e.vrmValidationStatus ?? null
  };
}
function Em({
  presence: e,
  playbackStream: t,
  audioContext: n,
  className: r,
  style: a,
  sceneMode: o = !1,
  theme: i,
  onHostReady: l
}) {
  var p;
  const [c, d] = N(null), [m, f] = N(null), [v, k] = N(null), _ = l, y = se(
    (b) => {
      k(b), _ == null || _(b);
    },
    [_]
  );
  if (z(() => {
    let b = !1;
    return import(
      /* webpackChunkName: "nexus-character-react" */
      "@nexus/character-react"
    ).then((A) => {
      b || d(A);
    }).catch((A) => {
      b || f(A instanceof Error ? A.message : "Failed to load avatar module");
    }), () => {
      b = !0;
    };
  }, []), z(() => {
    var O;
    if (!v) return;
    if (!(Sm(Ul(e)) === !1 ? !1 : ((O = e == null ? void 0 : e.settings) == null ? void 0 : O.lip_sync_enabled) !== !1) || !t) {
      v.stopLipSync();
      return;
    }
    (async () => {
      var j;
      try {
        n && await ((j = v.ensureLipSync) == null ? void 0 : j.call(v, n)), await v.speakWithLipSync(t, n || void 0);
      } catch {
      }
    })();
  }, [v, t, n, (p = e == null ? void 0 : e.settings) == null ? void 0 : p.lip_sync_enabled]), m)
    return /* @__PURE__ */ u("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: [
      "Avatar unavailable: ",
      m
    ] });
  if (!c)
    return /* @__PURE__ */ s("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: "Loading 3D avatar…" });
  const w = Mm(
    e,
    c.presenceToCompanionProps
  ), g = {
    width: "100%",
    height: "100%",
    minHeight: 220,
    ...a
  }, S = c.CompanionSceneCanvas;
  if (o && S)
    return /* @__PURE__ */ s(
      S,
      {
        presence: e,
        className: r,
        style: g,
        theme: i,
        onHostReady: y
      }
    );
  const I = c.CompanionCanvas;
  return /* @__PURE__ */ s(
    I,
    {
      vrmUrl: (w == null ? void 0 : w.vrmUrl) ?? Dl,
      gestureManifestUrl: w == null ? void 0 : w.gestureManifestUrl,
      mood: (w == null ? void 0 : w.mood) ?? "neutral",
      clothes: w == null ? void 0 : w.clothes,
      lipSyncEnabled: (w == null ? void 0 : w.lipSyncEnabled) !== !1,
      embodiment: (w == null ? void 0 : w.embodiment) ?? null,
      embodimentFace: $l(e),
      validationStatus: (w == null ? void 0 : w.validationStatus) ?? null,
      className: r,
      style: g,
      theme: i,
      onHostReady: y
    }
  );
}
const Rm = "The wake word only opens a voice session. It never signs you in and never approves anything.", $o = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function Pm(e) {
  var i, l;
  if (!e)
    return {
      state: "off",
      label: $o.off,
      detail: "",
      live: !1,
      pulse: !1,
      canToggle: !1,
      unavailable: !1
    };
  const t = e.state, n = t === "unavailable", r = t === "wake_listening" && e.listening && e.micActive, a = ((i = e.phrase) == null ? void 0 : i.trim()) || "", o = ((l = e.message) == null ? void 0 : l.trim()) || (n ? "Wake-word detection is not available on this device." : t === "wake_listening" && a ? `Say “${a}” to start a call.` : t === "suspended" ? "Wake is paused while the surface is closed or the device is locked." : t === "active" ? "Wake is paused during the call." : "");
  return {
    state: t,
    label: $o[t],
    detail: o,
    live: r,
    pulse: r || t === "opening",
    canToggle: !n,
    unavailable: n
  };
}
function Lm(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function Um(e) {
  return !!e && e.state !== "unavailable";
}
function $m(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function Bm({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: a
}) {
  const [o, i] = N(!1), [l, c] = N(!1), d = Pm(e);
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
  return /* @__PURE__ */ u(
    "div",
    {
      className: `nexus-chat__wake${r ? ` ${r}` : ""}`,
      "data-nexus-surface": "wake-mic",
      "data-wake-state": d.state,
      "data-wake-live": d.live ? "true" : "false",
      style: { position: "relative", display: "inline-flex", alignItems: "center", gap: 6 },
      children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat__chip nexus-chat__chip--clickable nexus-chat__wake-chip",
            "aria-label": `Wake word: ${d.label}`,
            "aria-pressed": e.optedIn,
            "aria-expanded": o,
            title: d.detail || d.label,
            onClick: () => i((f) => !f),
            children: [
              /* @__PURE__ */ s(
                "span",
                {
                  "aria-hidden": !0,
                  className: `nexus-chat__wake-dot${d.pulse ? " nexus-chat__wake-dot--pulse" : ""}`,
                  style: {
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    display: "inline-block",
                    background: d.live ? "var(--nx-chat-accent, #3fb950)" : (d.unavailable, "var(--nx-chat-muted, #8b949e)"),
                    opacity: d.live ? 1 : 0.6
                  }
                }
              ),
              /* @__PURE__ */ s("span", { "aria-hidden": !0, children: "🎙" }),
              a ? null : /* @__PURE__ */ s("span", { children: d.label })
            ]
          }
        ),
        o ? /* @__PURE__ */ u(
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
              /* @__PURE__ */ s("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: Lm(e).map((f) => /* @__PURE__ */ u("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: f.label }),
                /* @__PURE__ */ s("span", { children: f.value })
              ] }, f.label)) }),
              d.detail ? /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: d.detail }) : null,
              /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: Rm }),
              Um(e) ? /* @__PURE__ */ s(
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
const Dm = Ua("nexus-chat-react");
function Om({
  chat: e,
  contact: t,
  turns: n,
  streaming: r,
  collapsed: a,
  client: o,
  avatarSlot: i,
  speakFallback: l = null,
  onOpenVoiceSettings: c,
  autoVoice: d = !1,
  onToggleAutoVoice: m,
  autoSpeak: f = !0,
  ttsEnabled: v = !0,
  idleTimeoutMs: k,
  chunkingConfig: _,
  vrmEnabled: y = !0,
  mirrorPlayback: w = !1,
  voiceInterruptPolicy: g = "skip_current",
  presence: S,
  onPlaybackStream: I,
  onVoiceActive: p,
  view: b,
  onView: A,
  onVoiceState: O,
  onSpeakState: j,
  conversationId: E,
  autoStart: C,
  sceneMode: R = !1,
  theme: L,
  onAvatarHost: $,
  splitAxis: M = "vertical",
  initialLayout: T = "split",
  hideWakeIndicator: D = !1,
  captureEnabled: Y = !0
}) {
  const G = Rr(E ?? null), ue = E ? G.autoVoice : d, ne = se(() => {
    if (E) {
      Rt.setAutoVoice(E, !ue);
      return;
    }
    m == null || m();
  }, [E, ue, m]), J = he(
    () => Wu({ layout: T, splitRatio: 0.45 }),
    [T]
  ), [ie, pe] = N(J.get()), [fe, xe] = N(
    T === "transcript" ? "transcript" : "avatar"
  ), Pe = V(!1), [le, nt] = N(() => e.getVoiceSurface()), [Q, _e] = N(null), [Ae, je] = N(null);
  z(() => J.subscribe(pe), [J]), z(
    () => e.subscribe(() => {
      nt(e.getVoiceSurface());
    }),
    [e]
  );
  const [Ve, rt] = N(null);
  z(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const F = e.subscribeWakeState(rt);
    return rt(e.getWakeState()), F;
  }, [e]), z(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), z(() => {
    const F = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(F);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const W = S || (t ? Dm.get(t.id) || zu(t) : null);
  z(() => {
    if (typeof e.configureWake != "function") return;
    const F = $m(W);
    e.configureWake(F ?? null);
  }, [e, W == null ? void 0 : W.wakeWord]);
  const ye = V(null), Ce = V(/* @__PURE__ */ new Set()), [Le, De] = N(0), ke = $l(W), Te = V(
    null
  ), _t = se(
    (F) => {
      ye.current = F, Te.current = F ? Am(F, { face: ke }) : null, De((ae) => ae + 1), $ == null || $(F);
    },
    [$, ke]
  );
  z(() => {
    const F = ye.current;
    if (!F) return;
    const ae = Tm(n, Ce.current);
    for (const be of ae)
      Bl(F, be.text, { face: ke, profile: W == null ? void 0 : W.embodiment });
  }, [n, Le, ke, W == null ? void 0 : W.embodiment]);
  const Xt = Yd(e);
  z(() => {
    var F;
    (F = Te.current) == null || F.call(Te, Xt);
  }, [Xt, Le]), z(() => {
    var F;
    (F = e.setCompanionDefaultMood) == null || F.call(e, (W == null ? void 0 : W.defaultMood) ?? null);
  }, [e, W == null ? void 0 : W.defaultMood]);
  const xt = V(!1);
  z(() => {
    const F = ye.current;
    if (!F) return;
    const ae = le.status === "live" || le.status === "connecting";
    ae && !xt.current ? Lo(F, "greeting", { face: ke }) : !ae && xt.current && Lo(F, "farewell", { face: ke }), xt.current = ae;
  }, [le.status, Le, ke]);
  const Ke = se(
    (F, ae) => {
      _e(F), je(ae.audioContext ?? null), I == null || I(F, ae);
    },
    [I]
  ), Lt = V(Ke);
  Lt.current = Ke;
  const mt = V("");
  mt.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", z(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((F, ae) => {
        Ke(F, {
          agentId: ae.agentId,
          conversationId: ae.conversationId,
          source: "webrtc"
        });
      });
  }, [e, Ke]);
  const [St, Ge] = N(null), [Me, $e] = N({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [on, At] = N(!1), [Ut, Tt] = N(null), Ft = V(null), we = V(null), re = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  z(() => {
    const F = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      we.current = null;
      return;
    }
    const ae = e.createSpeakTurn({
      agentId: F,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (Ee, qe) => {
        Ke(Ee, {
          agentId: F,
          conversationId: e.getState().conversationId,
          audioContext: qe,
          source: "tts"
        });
      }
    });
    we.current = ae;
    const be = ae.subscribe($e);
    return () => {
      be(), ae.dispose(), we.current === ae && (we.current = null);
    };
  }, [e, re, Ke]);
  const Se = Me.phase === "processing" || Me.phase === "playing";
  z(() => {
    Me.phase === "playing" || Me.phase === "processing" || Ft.current !== null && (Ft.current = null, Tt(null));
  }, [Me.phase]);
  const jt = V({
    agentId: null,
    ve: null
  });
  jt.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const q = V(g);
  q.current = g;
  const ee = dl({
    conversationId: E ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (F) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const ae = jt.current;
      return e.createSpeakTurn({
        agentId: F,
        virtualAgentId: (ae == null ? void 0 : ae.ve) ?? null,
        fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
        fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
        fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
        // Auto-spoken replies must drive the avatar's lip-sync too — the
        // manual Speak button already did, but the auto-voice path did not.
        // Scope to the bound agent so a second agent's stream cannot animate
        // this avatar.
        onPlaybackStream: (be, Ee) => {
          const qe = mt.current;
          qe && F && F !== qe || Lt.current(be, {
            agentId: F ?? qe,
            conversationId: e.getState().conversationId,
            audioContext: Ee,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => q.current,
    turns: n,
    streaming: !!r,
    autoVoice: ue,
    enabled: f,
    idleTimeoutMs: k,
    chunkingConfig: _
  }), It = V(null);
  z(() => {
    const F = [...n].reverse().find((be) => be.role === "user"), ae = F ? ul({ ...F, role: "user" }) : null;
    if (ae && ae !== It.current) {
      const be = It.current !== null;
      It.current = ae, be && ee.interrupt();
    }
  }, [n, ee]);
  const $t = se(async () => {
    var be;
    if (!Y) {
      Ge("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      Ge("Open an agent conversation before starting a call.");
      return;
    }
    Ge(null);
    const F = t.agentId || t.id, ae = e.getState().conversationId;
    p == null || p(!0), J.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: F,
        conversationId: ae,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const Ee = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      Ee && Ke(Ee, { agentId: F, conversationId: ae, source: "webrtc" });
    } catch {
      Ge("The call could not start. Speaking the last reply instead."), p == null || p(!1), J.set({ active: !1 });
      const Ee = [...n].reverse().find((yt) => {
        var Xe;
        return yt.role === "assistant" && ((Xe = yt.text) == null ? void 0 : Xe.trim());
      }), qe = ((be = Ee == null ? void 0 : Ee.text) == null ? void 0 : be.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: F,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Xe, qt) => {
          Ke(Xe, {
            agentId: F,
            conversationId: ae,
            audioContext: qt,
            source: "tts"
          }), p == null || p(!!Xe), J.set({ active: !!Xe });
        }
      }).speak(qe) : o && Vu({
        client: o,
        agentId: F,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Xe, qt) => {
          Ke(Xe, {
            agentId: F,
            conversationId: ae,
            audioContext: qt,
            source: "tts"
          });
        }
      }).speak(qe);
    }
  }, [e, o, t, Ke, p, n, J, Y]), ut = V(!1);
  z(() => {
    !C || ut.current || Y && (ut.current = !0, $t());
  }, [C, $t, Y]), z(() => {
    if (Y) return;
    const F = le.callSid;
    if (!F) return;
    const ae = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    ae && e.endCall({ agentId: ae, callSid: F });
  }, [Y, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, le.callSid]), z(() => {
    const F = (ae) => {
      const be = ae.data;
      if (!(!be || be.type !== "voiceCommand") && (be.action === "mute" && e.toggleMute(), be.action === "expand" && (A == null || A("transcript")), be.action === "hangup")) {
        const Ee = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        le.callSid && e.endCall({ agentId: Ee, callSid: le.callSid }), p == null || p(!1), A == null || A("background");
      }
    };
    return window.addEventListener("message", F), () => window.removeEventListener("message", F);
  }, [e, t, A, p, le.callSid]);
  const Mt = V(O);
  Mt.current = O;
  const pt = V(p);
  pt.current = p;
  const de = V(null);
  z(() => {
    var yt, Xe;
    const F = le.status === "live" || le.status === "connecting", ae = St || le.errorMessage || null, be = !!le.muted, Ee = `${F}|${be}|${le.status}|${ae ?? ""}`;
    Ee !== de.current && (de.current = Ee, (yt = Mt.current) == null || yt.call(Mt, { active: F, muted: be, status: le.status, errorMessage: ae }), (Xe = pt.current) == null || Xe.call(pt, F)), J.get().active !== F && J.set({ active: F });
  }, [St, le.errorMessage, le.muted, le.status, J]);
  const H = V(j);
  H.current = j;
  const U = V(null), K = Me.phase === "playing" || Me.phase === "processing", X = K || ee.speaking, me = K ? Me.text : ee.speakingText, ge = K ? Ut : ee.speakingTurnId, Oe = K ? Me.phase : ee.speaking ? "playing" : "idle";
  z(() => {
    if (!w || !E || X) return;
    const F = G.audioUrl;
    if (!F) return;
    let ae = !1, be = null, Ee = null;
    return (async () => {
      try {
        const qe = globalThis, yt = qe.AudioContext ?? qe.webkitAudioContext;
        if (!yt) return;
        Ee = new yt(), be = new Audio(F), be.muted = !0;
        const Xe = Ee.createMediaElementSource(be), qt = Ee.createMediaStreamDestination();
        if (Xe.connect(qt), Xe.connect(Ee.destination), await be.play(), ae) return;
        _e(qt.stream), je(Ee);
      } catch {
      }
    })(), () => {
      ae = !0;
      try {
        be == null || be.pause();
      } catch {
      }
      try {
        Ee == null || Ee.close();
      } catch {
      }
      _e(null), je(null);
    };
  }, [w, E, X, G.audioUrl]), z(() => {
    var ae;
    const F = `${X}|${Oe}|${me ?? ""}|${ge ?? ""}`;
    F !== U.current && (U.current = F, (ae = H.current) == null || ae.call(H, {
      speaking: X,
      text: me,
      turnId: ge,
      phase: Oe
    }), E && (K && ge ? Rt.speakingStart(E, ge, Me.text ?? "", {
      agentId: mt.current || null,
      source: "manual"
    }) : K || Rt.speakingEnd(E, { source: "manual" })));
  }, [X, Oe, me, ge, E, K, Me.text]), z(() => E ? Rt.subscribe((ae) => {
    var be;
    ae.type !== "cancel-speech" || ae.conversationId !== E || (be = we.current) == null || be.cancel();
  }) : void 0, [E]), z(() => {
    const F = (be) => {
      if (!Pe.current) return;
      const Ee = M === "horizontal" ? Math.min(75, Math.max(25, be.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, be.clientY / window.innerHeight * 100));
      J.set({ splitRatio: Ee / 100, layout: "split" });
    }, ae = () => {
      Pe.current = !1;
    };
    return window.addEventListener("mousemove", F), window.addEventListener("mouseup", ae), () => {
      window.removeEventListener("mousemove", F), window.removeEventListener("mouseup", ae);
    };
  }, [J, M]);
  const Ye = (F) => J.set({ layout: F }), ot = b ?? fe, it = (F) => {
    xe(F), A == null || A(F), F === "transcript" ? Ye("transcript") : F === "avatar" ? Ye("avatar") : A || Ye("avatar");
  }, Ct = ie.layout === "avatar" || ie.layout === "split", Qe = /* @__PURE__ */ s("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: i || (y && Ct ? /* @__PURE__ */ s(
    Em,
    {
      presence: W,
      playbackStream: Q,
      audioContext: Ae,
      sceneMode: R,
      theme: L,
      onHostReady: _t
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ s(
    Ot,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), lt = le.status === "live" || le.status === "paused" || le.status === "connecting", Je = [...n].reverse().find((F) => {
    var ae;
    return F.role === "assistant" && ((ae = F.text) == null ? void 0 : ae.trim());
  }), ln = typeof e.createSpeakTurn == "function", gt = !!(Je != null && Je.text) && ln, kt = Me.phase === "needs_setup" ? {
    message: Me.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : Me.phase === "error" ? { message: Me.errorMessage || "Voice playback failed.", cta: null } : null, Qt = /* @__PURE__ */ s(
    "div",
    {
      className: `nexus-chat__voice-status${kt ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: kt ? /* @__PURE__ */ u(vt, { children: [
        /* @__PURE__ */ s("span", { children: kt.message }),
        kt.cta === "setup" ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__icon-btn nexus-chat__icon-btn--label",
            style: { marginLeft: 8 },
            onClick: () => c == null ? void 0 : c(),
            children: "Set up voice"
          }
        ) : null
      ] }) : St || le.errorMessage || `Status: ${le.status}`
    }
  ), cn = /* @__PURE__ */ u("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !D && Ve ? /* @__PURE__ */ s(
      Bm,
      {
        snapshot: Ve,
        onOptIn: () => {
          var F;
          (F = e.optInWake) == null || F.call(e);
        },
        onOptOut: () => {
          var F;
          return (F = e.optOutWake) == null ? void 0 : F.call(e);
        }
      }
    ) : null,
    [
      ["background", "Background"],
      ["transcript", "Transcript"],
      ["avatar", "Avatar"]
    ].map(([F, ae]) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${ot === F ? " is-on" : ""}`,
        "aria-pressed": ot === F,
        title: ae,
        onClick: () => it(F),
        children: ae
      },
      F
    )),
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: le.status === "live" || le.status === "connecting",
        title: Y ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void $t(),
        children: [
          /* @__PURE__ */ s(sl, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: le.status === "live" ? "Connected" : le.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    v ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${Me.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !gt && !Se,
        "aria-pressed": Me.phase === "playing",
        title: Se ? "Stop speaking" : Me.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const F = we.current;
          if (Se) {
            F == null || F.cancel(), Ge(null);
            return;
          }
          if (!(Je != null && Je.text) || !F) {
            Ge(
              ln ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          Ge(null), Ft.current = Je.id, Tt(Je.id), F.speak(Je.text);
        },
        children: [
          /* @__PURE__ */ s(Ia, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: Me.phase === "playing" ? "Stop" : Me.phase === "processing" ? "Preparing…" : Me.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    v ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${ue ? " is-on" : ""}${ee.speaking ? " is-speaking" : ""}${ue && ee.standby ? " is-standby" : ""}`,
        "aria-pressed": ue,
        title: ue ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          ue && ee.cancel(), ne();
        },
        children: [
          /* @__PURE__ */ s(Ia, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
        ]
      }
    ) : null,
    v ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn",
        "aria-label": "Voice settings",
        title: "Voice settings",
        onClick: () => At(!0),
        children: /* @__PURE__ */ s(ol, {})
      }
    ) : null,
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${le.muted ? " is-on" : ""}`,
        "aria-disabled": !lt,
        "aria-pressed": !!le.muted,
        title: le.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!lt) {
            Ge("No live call to mute.");
            return;
          }
          Ge(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ s(al, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: le.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${le.paused ? " is-on" : ""}`,
        "aria-disabled": !lt,
        "aria-pressed": !!le.paused,
        title: le.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!lt) {
            Ge("No live call to pause.");
            return;
          }
          Ge(null), e.pauseOrResumeCall();
        },
        children: le.paused ? "Resume" : "Pause"
      }
    ),
    le.callSid ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
        title: "End call",
        onClick: () => void e.endCall({ agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", callSid: le.callSid }),
        children: "End"
      }
    ) : null,
    /* @__PURE__ */ s(
      hl,
      {
        open: on,
        onClose: () => At(!1),
        client: o ?? null,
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
    return /* @__PURE__ */ u("div", { className: "nexus-chat__header", style: { flexWrap: "wrap" }, children: [
      /* @__PURE__ */ u("span", { children: [
        "Voice · ",
        le.status
      ] }),
      Ct ? /* @__PURE__ */ s("div", { style: { width: "100%", height: 160 }, children: Qe }) : null,
      cn
    ] });
  const In = me ?? G.text, Cn = (X || G.speaking) && In ? /* @__PURE__ */ s("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: In }) : null, On = {
    speakingTurnId: ge,
    autoVoice: ue,
    onCancelSpeak: () => {
      var F;
      (F = we.current) == null || F.cancel(), ee.cancel();
    },
    onToggleAutoVoice: ne,
    onOpenVoiceSettings: c
  };
  if (ie.layout === "avatar")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      Qe,
      Cn,
      cn,
      Qt
    ] }) });
  if (ie.layout === "transcript")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", children: [
      cn,
      /* @__PURE__ */ s(Nr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...On })
    ] }) });
  const Fn = Math.round(ie.splitRatio * 100);
  return /* @__PURE__ */ u(
    "div",
    {
      className: `nexus-chat__voice${M === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${Fn}%` },
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          Qe,
          Cn,
          cn,
          Qt
        ] }),
        /* @__PURE__ */ s(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              Pe.current = !0;
            },
            "aria-hidden": !0
          }
        ),
        /* @__PURE__ */ s("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ s(Nr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...On }) })
      ]
    }
  );
}
function Fm({ chat: e }) {
  var S;
  const [t, n] = N([]), [r, a] = N(null), [o, i] = N(""), [l, c] = N(""), [d, m] = N(""), [f, v] = N(""), [k, _] = N(null), y = se(async () => {
    const I = await e.listRooms();
    n(I);
  }, [e]);
  z(() => {
    y();
  }, [y]);
  const w = async () => {
    const { roomId: I } = await e.createRoom({
      title: o.trim() || "New room",
      type: "group"
    });
    i(""), await y();
    const p = await e.getRoom(I);
    a(p);
  }, g = async (I) => {
    const p = await e.getRoom(I.id);
    a(p), await e.streamInit({ roomId: I.id });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__list", style: { padding: 8 }, children: [
    /* @__PURE__ */ u("div", { style: { display: "flex", gap: 6, marginBottom: 8 }, children: [
      /* @__PURE__ */ s(
        "input",
        {
          className: "nexus-chat__input",
          style: { minHeight: 36 },
          placeholder: "Room title",
          value: o,
          onChange: (I) => i(I.target.value)
        }
      ),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: () => void w(), children: "Create" })
    ] }),
    t.map((I) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__contact",
        onClick: () => void g(I),
        children: /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: ji(I) }),
          /* @__PURE__ */ u("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: [
            I.type || "group",
            " · ",
            I.participantCount ?? "?",
            " members"
          ] })
        ] })
      },
      I.id
    )),
    r ? /* @__PURE__ */ u("div", { style: { marginTop: 12, fontSize: 13, borderTop: "1px solid var(--nx-chat-border)", paddingTop: 12 }, children: [
      /* @__PURE__ */ s("strong", { children: r.title }),
      /* @__PURE__ */ u("div", { style: { marginTop: 6, color: "var(--nx-chat-muted)" }, children: [
        ((S = r.participants) == null ? void 0 : S.length) ?? 0,
        " participants ·",
        " ",
        r.encryptionMode || "encryption n/a"
      ] }),
      /* @__PURE__ */ u("div", { style: { display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            onClick: () => void e.createRoomInvite({ roomId: r.id }).then((I) => c(I.inviteCode)),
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
      l ? /* @__PURE__ */ u("div", { style: { marginTop: 6 }, children: [
        "Invite code: ",
        /* @__PURE__ */ s("code", { children: l })
      ] }) : null,
      /* @__PURE__ */ u("div", { style: { display: "flex", gap: 6, marginTop: 8 }, children: [
        /* @__PURE__ */ s(
          "input",
          {
            className: "nexus-chat__input",
            style: { minHeight: 32 },
            placeholder: "Message room…",
            value: f,
            onChange: (I) => v(I.target.value)
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const I = f.trim();
              I && e.sendMessage(I, { roomId: r.id }).then((p) => {
                p.ok ? (v(""), _(null)) : _(p.message || "Send failed");
              }).catch((p) => {
                _(p instanceof Error ? p.message : "Send failed");
              });
            },
            children: "Send"
          }
        )
      ] }),
      k ? /* @__PURE__ */ s("div", { style: { marginTop: 6, color: "#e55353", fontSize: 12 }, children: k }) : null,
      /* @__PURE__ */ u("div", { style: { display: "flex", gap: 6, marginTop: 8 }, children: [
        /* @__PURE__ */ s(
          "input",
          {
            className: "nexus-chat__input",
            style: { minHeight: 32 },
            placeholder: "TTL seconds",
            value: d,
            onChange: (I) => m(I.target.value)
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            onClick: () => void e.setRoomRetention({
              roomId: r.id,
              messageTtlSeconds: d ? Number(d) : null
            }),
            children: "Retention"
          }
        )
      ] })
    ] }) : null
  ] });
}
function jm(e) {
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
function Bo({ chat: e, turns: t }) {
  const n = jm(t), [r, a] = N(null);
  if (!n.length && !r)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "approvals", hidden: !0 });
  const o = async (i, l) => {
    a(null);
    try {
      await i() || a(`${l} failed (SCA may be required — check the banner).`);
    } catch (c) {
      a(c instanceof Error ? c.message : String(c));
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__strip", "data-nexus-surface": "approvals", role: "region", "aria-label": "Pending approvals", children: [
    n.map((i) => /* @__PURE__ */ u("div", { className: "nexus-chat__chip nexus-chat__chip--warn", children: [
      /* @__PURE__ */ s("span", { children: i.label }),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          style: { marginLeft: 6, padding: "2px 6px" },
          onClick: () => void o(
            () => e.approveTool({ approvalId: i.approvalId, callId: i.callId }),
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
          onClick: () => void o(
            () => e.revertTool({ approvalId: i.approvalId, callId: i.callId }),
            "Reject"
          ),
          children: "Reject"
        }
      )
    ] }, i.approvalId)),
    r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : null
  ] });
}
const qm = {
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
function Do(e) {
  return qm[String(e || "").toLowerCase()] ?? 30;
}
function Hm(e) {
  if (!e.length) return "idle";
  let t = e[0], n = Do(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const a = e[r], o = Do(a.status);
    o > n && (t = a, n = o);
  }
  return t.status || "running";
}
function Wm(e, t) {
  const n = Ku(e), r = Gu(n, t);
  if (!r.length) return null;
  const a = Hm(r);
  return {
    count: r.length,
    worstStatus: a,
    runs: r,
    hasError: r.some((o) => !!o.error) || ["error", "failed", "timeout"].includes(String(a).toLowerCase())
  };
}
function zm(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const a = e.runs[0], o = (r = a == null ? void 0 : a.name) == null ? void 0 : r.trim();
    if (o) return `${o} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const Vm = "#1a1d27", Ol = "#e8eaef", Km = "#2a2f3d", Gm = 2e3, Ym = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function Jm(e, t) {
  return e === !0 && t > 0;
}
function Xm(e, t) {
  const n = String(e.status || "").toLowerCase(), r = Yu(n), a = n === "paused", o = n === "awaiting_approval", i = t.hasClient && !!(e.runId && String(e.runId).trim()), l = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: i && r && !a && !o,
    resume: i && a,
    cancel: i && r,
    openChat: l || i,
    steer: i && r
  };
}
function Qm(e, t = Gm) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function Cr(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function fa(e) {
  return `rgb(${Cr(e.r)}, ${Cr(e.g)}, ${Cr(e.b)})`;
}
function Kt(e) {
  return Number.parseInt(e, 16);
}
function br(e) {
  const t = String(e || "").trim().toLowerCase();
  if (!t) return null;
  if (t === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
  const n = t.match(/^#([0-9a-f]{3,8})$/);
  if (n) {
    const a = n[1];
    if (a.length === 3 || a.length === 4) {
      const o = Kt(a[0] + a[0]), i = Kt(a[1] + a[1]), l = Kt(a[2] + a[2]), c = a.length === 4 ? Kt(a[3] + a[3]) / 255 : 1;
      return { r: o, g: i, b: l, a: c };
    }
    return a.length === 6 || a.length === 8 ? {
      r: Kt(a.slice(0, 2)),
      g: Kt(a.slice(2, 4)),
      b: Kt(a.slice(4, 6)),
      a: a.length === 8 ? Kt(a.slice(6, 8)) / 255 : 1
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
function Zm(e) {
  const t = (n) => {
    const r = Cr(n) / 255;
    return r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * t(e.r) + 0.7152 * t(e.g) + 0.0722 * t(e.b);
}
function Oo(e, t) {
  const n = e.a + t.a * (1 - e.a);
  if (n <= 0) return { r: t.r, g: t.g, b: t.b, a: 1 };
  const r = (a, o) => (a * e.a + o * t.a * (1 - e.a)) / n;
  return { r: r(e.r, t.r), g: r(e.g, t.g), b: r(e.b, t.b), a: 1 };
}
function ep(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function tp(e) {
  return Zm(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function np(e) {
  const t = br(e.text) ?? br(Ol), n = br(e.surface), r = br(e.border), a = n && n.a >= 0.92 ? { ...n, a: 1 } : tp(t), o = n ? Oo(n, a) : a, i = r && r.a >= 0.2 ? Oo(r, o) : ep({ ...t }, o, 0.35);
  return {
    backgroundColor: fa(o),
    color: fa({ ...t }),
    borderColor: fa(i)
  };
}
function rp(e) {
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
  const r = t.defaultView, a = r ? r.getComputedStyle(n) : null, o = {
    surface: (a == null ? void 0 : a.backgroundColor) || Vm,
    text: (a == null ? void 0 : a.color) || Ol,
    border: (a == null ? void 0 : a.borderTopColor) || Km
  };
  return n.remove(), o;
}
function ap({
  run: e,
  busy: t,
  controls: n,
  onPause: r,
  onResume: a,
  onCancel: o,
  onOpen: i,
  onSteer: l
}) {
  var k, _, y;
  const [c, d] = N("steer"), [m, f] = N(""), v = m.trim().length > 0 && !t;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: ((k = e.name) == null ? void 0 : k.trim()) || e.mission }),
      (_ = e.name) != null && _.trim() && ((y = e.description) != null && y.trim()) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.description }) : null,
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.status }),
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null
    ] }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-actions", children: [
      n.openChat ? /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: t,
          onClick: i,
          children: "View chat"
        }
      ) : null,
      n.pause ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: r, children: "Pause" }) : null,
      n.resume ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: "Resume" }) : null,
      n.cancel ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: o, children: "Cancel" }) : null
    ] }),
    n.steer ? /* @__PURE__ */ u(
      "form",
      {
        className: "nexus-chat__subagents-steer",
        onSubmit: (w) => {
          w.preventDefault(), v && l(m, c).then((g) => {
            g && f("");
          });
        },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: Ym.map((w) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: `nexus-chat__btn${c === w.value ? " nexus-chat__btn--primary" : ""}`,
              "aria-pressed": c === w.value,
              title: w.hint,
              disabled: t,
              onClick: () => d(w.value),
              children: w.label
            },
            w.value
          )) }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-compose", children: [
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
                onChange: (w) => f(w.target.value)
              }
            ),
            /* @__PURE__ */ s("button", { type: "submit", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: !v, children: "Send" })
          ] })
        ]
      }
    ) : null
  ] });
}
function ma(e) {
  return e instanceof Error ? e.message : String(e);
}
function Fo({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, a] = N(!1), [o, i] = N(null), [l, c] = N(null), d = V(null), m = V(null), f = zc(), v = Wm(n), k = (v == null ? void 0 : v.runs.length) ?? 0, _ = Jm(r, k);
  if (Di(() => {
    const S = m.current, I = d.current;
    if (!_ || !S || !I) return;
    const p = np(rp(I));
    S.style.backgroundColor = p.backgroundColor, S.style.backgroundImage = "none", S.style.color = p.color, S.style.borderColor = p.borderColor;
  }, [_, k]), z(() => {
    if (!_) return;
    const S = (p) => {
      p.key === "Escape" && a(!1);
    }, I = (p) => {
      const b = d.current;
      !b || b.contains(p.target) || a(!1);
    };
    return document.addEventListener("keydown", S), document.addEventListener("pointerdown", I), () => {
      document.removeEventListener("keydown", S), document.removeEventListener("pointerdown", I);
    };
  }, [_]), !v)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const y = async (S, I) => {
    if (!(!t || !I.runId)) {
      c(I.id), i(null);
      try {
        await S(t, { runId: I.runId, workloadId: I.runId });
      } catch (p) {
        i(ma(p));
      } finally {
        c(null);
      }
    }
  }, w = async (S) => {
    c(S.id), i(null);
    try {
      let I = S.linkedConversationId || null;
      if (!I && t && S.runId && (I = (await Xu(t, { runId: S.runId, workloadId: S.runId })).linkedConversationId || null), !I) {
        i("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await Ki(t, e, I);
      else {
        const p = await e.listMessages(I);
        e.rehydrateTurns(
          p.map((b) => ({
            id: b.id,
            role: String(b.role || "assistant"),
            content: String(b.content ?? b.text ?? "")
          })),
          { conversationId: I, detachStream: !0 }
        );
      }
      a(!1);
    } catch (I) {
      i(ma(I));
    } finally {
      c(null);
    }
  }, g = async (S, I, p) => {
    if (!t || !S.runId) return !1;
    const b = Qm(I);
    if (!b.ok)
      return i(b.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(S.id), i(null);
    try {
      return await Ju(t, {
        runId: S.runId,
        workloadId: S.runId,
        text: b.text,
        delivery: p
      }), !0;
    } catch (A) {
      return i(ma(A)), !1;
    } finally {
      c(null);
    }
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      className: `nexus-chat__subagents${_ ? " nexus-chat__subagents--open" : ""}`,
      "data-nexus-surface": "subagents",
      "data-open": _ ? "true" : "false",
      role: "region",
      "aria-label": "Sub-agents",
      children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: `nexus-chat__chip nexus-chat__chip--clickable${v.hasError ? " nexus-chat__chip--warn" : ""}`,
            "aria-expanded": _,
            "aria-controls": f,
            onClick: (S) => {
              S.preventDefault(), S.stopPropagation(), a((I) => !I);
            },
            children: zm(v)
          }
        ),
        _ ? /* @__PURE__ */ u(
          "div",
          {
            ref: m,
            id: f,
            className: "nexus-chat__subagents-overlay",
            role: "dialog",
            "aria-label": "Sub-agent details",
            children: [
              v.runs.map((S) => {
                const I = Xm(S, { hasClient: !!t });
                return /* @__PURE__ */ s(
                  ap,
                  {
                    run: S,
                    busy: l === S.id,
                    controls: I,
                    onPause: () => void y(ed, S),
                    onResume: () => void y(Zu, S),
                    onCancel: () => void y(Qu, S),
                    onOpen: () => void w(S),
                    onSteer: (p, b) => g(S, p, b)
                  },
                  S.id
                );
              }),
              o ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: o }) : null,
              /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => a(!1), children: "Close" })
            ]
          }
        ) : null
      ]
    }
  );
}
function sp(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null || r == null ? null : Math.min(100, Math.max(0, Math.round(n / r * 100)));
}
function jo(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null && r == null ? "—" : r == null ? n != null && n > 0 ? `${n} tok` : "—" : `${n ?? 0} / ${r} tok`;
}
function pn({
  usage: e,
  compact: t = !1,
  title: n = "Context usage and prompt-cache hit rate"
}) {
  const r = $a(e);
  return r.hasAny ? /* @__PURE__ */ u("span", { className: "nexus-chat__usage-bars", "data-nexus-usage-bars": "", title: n, children: [
    r.contextPct != null ? /* @__PURE__ */ u("span", { className: "nexus-chat__usage-bar", "data-nexus-usage-bar": "context", children: [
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
      /* @__PURE__ */ u("span", { className: "nexus-chat__usage-bar-value", children: [
        r.contextPct,
        "%"
      ] }),
      t ? null : /* @__PURE__ */ s("span", { className: "nexus-chat__usage-bar-hint", children: r.contextLabel })
    ] }) : null,
    r.cachePct != null ? /* @__PURE__ */ u("span", { className: "nexus-chat__usage-bar", "data-nexus-usage-bar": "cache", children: [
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
function Fl(e, t) {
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
function op({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: a,
  voiceCostCurrency: o
}) {
  const [i, l] = N(!1), [c, d] = N(null), [m, f] = N(!1), [v, k] = N(null), [_, y] = N([]), [w, g] = N(!1), [S, I] = N(null), [p, b] = N(null), [A, O] = N(!1), j = e == null ? void 0 : e.usage, E = e == null ? void 0 : e.credits, C = e == null ? void 0 : e.spendLimits, R = j == null ? void 0 : j.tokensUsed, L = j == null ? void 0 : j.maxContextTokens, $ = sp(R, L), M = [];
  $ != null && M.push(`${$}%`), M.push(jo(R, L));
  const D = ((j == null ? void 0 : j.displayCostMinor) ?? (j == null ? void 0 : j.costCents) ?? null ?? 0) + (a ?? 0);
  D > 0 && M.push(Fl(D, (j == null ? void 0 : j.displayCurrency) ?? o ?? null)), (E == null ? void 0 : E.availableCents) != null && M.push(`bal ${(E.availableCents / 100).toFixed(2)}`), C != null && C.reached && M.push("limit reached");
  const Y = r || (e == null ? void 0 : e.conversationId) || null, G = se(async () => {
    if (!(!(n != null && n.send) || !Y)) {
      f(!0), k(null);
      try {
        const ne = await n.send("anx.communicate.conversations.context-details", {
          conversationId: Y
        });
        d((ne == null ? void 0 : ne.responseObject) || (ne == null ? void 0 : ne.data) || null);
      } catch (ne) {
        k(ne instanceof Error ? ne.message : "Failed to load context details");
      } finally {
        f(!1);
      }
    }
  }, [n, Y]), ue = se(async () => {
    if (!(n != null && n.send) || !Y) {
      y([]);
      return;
    }
    g(!0);
    try {
      const ne = await n.send("anx.ai-agents.elevations.list", {
        conversationId: Y,
        status: ["active", "pending"]
      }), J = (ne == null ? void 0 : ne.responseObject) || (ne == null ? void 0 : ne.data) || [];
      y(Array.isArray(J) ? J : []);
    } catch {
      y([]);
    } finally {
      g(!1);
    }
  }, [n, Y]);
  return z(() => {
    i && (G(), ue());
  }, [i, G, ue]), !e || !M.length ? null : /* @__PURE__ */ u(vt, { children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => l(!0),
        title: "Context & cost",
        children: M.join(" · ")
      }
    ) }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => l(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context details",
        onClick: (ne) => ne.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l(!1), children: "×" })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__context-pct", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-pct-value", children: $ == null ? "—" : `${$}%` }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: jo(R, L) }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(pn, { usage: j }) })
          ] }),
          m ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          v ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: v }) : null,
          c != null && c.toolCatalog ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Tool catalog" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              "Active packs: ",
              (c.toolCatalog.activePacks || []).length
            ] }),
            (c.toolCatalog.activePacks || []).map((ne) => /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              ne.name,
              ne.toolCount != null ? ` · ${ne.toolCount} tools` : ""
            ] }, ne.name))
          ] }) : null,
          c != null && c.memory ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Memory" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              c.memory.injectedTokens || 0,
              " / ",
              c.memory.budgetTokens ?? "∞",
              " tok"
            ] })
          ] }) : null,
          /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Active permissions" }),
            w ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading…" }) : null,
            !w && !_.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "None" }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-list", children: _.map((ne) => /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ u("span", { children: [
                (ne.packs || []).join(", ") || "commands",
                " · ",
                ne.status || "—"
              ] }),
              ne.status === "active" ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: S === ne.elevationId,
                  onClick: () => {
                    n != null && n.send && (I(ne.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: ne.elevationId }).then(() => ue()).catch(
                      (J) => k(J instanceof Error ? J.message : "Revoke failed")
                    ).finally(() => I(null)));
                  },
                  children: "Revoke"
                }
              ) : null
            ] }, ne.elevationId)) })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__btn--primary",
                disabled: !Y || A,
                onClick: () => {
                  Y && (O(!0), b(null), t.compactConversation({ conversationId: Y }).then(() => {
                    G();
                  }).catch((ne) => {
                    b(ne instanceof Error ? ne.message : "Compact failed");
                  }).finally(() => O(!1)));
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
                  G(), ue();
                },
                children: "Refresh context"
              }
            )
          ] }),
          p ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: p }) : null
        ]
      }
    ) }) : null
  ] });
}
const pa = [
  { id: "brain", title: "Brain" },
  { id: "memory", title: "Memory" },
  { id: "automations", title: "Automations" },
  { id: "cost", title: "Cost" },
  { id: "proxy-key", title: "Proxy key" }
];
function ip() {
  const [e, t] = N("brain"), n = pa.find((r) => r.id === e) || pa[0];
  return /* @__PURE__ */ u("div", { style: { display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }, children: [
    /* @__PURE__ */ s("nav", { className: "nexus-chat__admin-nav", "aria-label": "Admin", children: pa.map((r) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__btn${r.id === e ? " nexus-chat__btn--primary" : ""}`,
        onClick: () => t(r.id),
        children: r.title
      },
      r.id
    )) }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__admin-page", children: [
      /* @__PURE__ */ s("h2", { style: { marginTop: 0 }, children: n.title }),
      /* @__PURE__ */ u("p", { style: { color: "var(--nx-chat-muted)" }, children: [
        "Placeholder admin surface for ",
        n.title,
        ". Wire portal commands here when embedding in management UI."
      ] })
    ] })
  ] });
}
function lp(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function jl(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function Va(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function ql(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function Hl(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function Ka(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const cp = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function Ne(e, t) {
  return `${cp}/${e}/${t}`;
}
function Wl(e) {
  return {
    deepseek: { label: "DeepSeek", color: "#4d6bfe", iconUrl: Ne(e, "deepseek.png") },
    openai: { label: "OpenAI", color: "#10a37f", iconUrl: Ne(e, "openai.png") },
    gpt: { label: "OpenAI", color: "#10a37f", iconUrl: Ne(e, "openai.png") },
    anthropic: { label: "Anthropic", color: "#d4a27f", iconUrl: Ne(e, "anthropic.png") },
    claude: { label: "Anthropic", color: "#d4a27f", iconUrl: Ne(e, "claude.png") },
    google: { label: "Google", color: "#4285f4", iconUrl: Ne(e, "gemini-color.png") },
    gemini: { label: "Google", color: "#4285f4", iconUrl: Ne(e, "gemini-color.png") },
    "meta-llama": { label: "Meta", color: "#0668e1", iconUrl: Ne(e, "meta-color.png") },
    meta: { label: "Meta", color: "#0668e1", iconUrl: Ne(e, "meta-color.png") },
    llama: { label: "Meta", color: "#0668e1", iconUrl: Ne(e, "meta-color.png") },
    mistralai: { label: "Mistral", color: "#ff7000", iconUrl: Ne(e, "mistral.png") },
    mistral: { label: "Mistral", color: "#ff7000", iconUrl: Ne(e, "mistral.png") },
    qwen: { label: "Qwen", color: "#615ced", iconUrl: Ne(e, "qwen-color.png") },
    alibaba: { label: "Qwen", color: "#615ced", iconUrl: Ne(e, "qwen-color.png") },
    xai: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: Ne(e, "xai.png") },
    grok: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: Ne(e, "grok.png") },
    cohere: { label: "Cohere", color: "#39594d", iconUrl: Ne(e, "cohere-color.png") },
    perplexity: { label: "Perplexity", color: "#22b8cd", iconUrl: Ne(e, "perplexity-color.png") },
    moonshot: { label: "Moonshot", color: "#161616", iconUrl: Ne(e, "moonshot.png") },
    moonshotai: { label: "Moonshot", color: "#161616", iconUrl: Ne(e, "moonshot.png") },
    amazon: { label: "Amazon", color: "#ff9900", iconUrl: Ne(e, "aws.png") },
    aws: { label: "Amazon", color: "#ff9900", iconUrl: Ne(e, "aws.png") },
    bedrock: { label: "Amazon", color: "#ff9900", iconUrl: Ne(e, "bedrock.png") },
    azure: { label: "Azure", color: "#0078d4", iconUrl: Ne(e, "azure.png") },
    azureai: { label: "Azure", color: "#0078d4", iconUrl: Ne(e, "azureai.png") },
    microsoft: { label: "Microsoft", color: "#00a4ef", iconUrl: Ne(e, "microsoft.png") },
    together: { label: "Together", color: "#0f6fff", iconUrl: Ne(e, "together.png") },
    togethercomputer: { label: "Together", color: "#0f6fff", iconUrl: Ne(e, "together.png") },
    fireworks: { label: "Fireworks", color: "#5019c5", iconUrl: Ne(e, "fireworks.png") },
    "fireworks-ai": { label: "Fireworks", color: "#5019c5", iconUrl: Ne(e, "fireworks.png") },
    huggingface: { label: "Hugging Face", color: "#ffd21e", iconUrl: Ne(e, "huggingface.png") },
    nvidia: { label: "NVIDIA", color: "#76b900", iconUrl: Ne(e, "nvidia-color.png") },
    openrouter: { label: "OpenRouter", color: "#6566f1", iconUrl: Ne(e, "openrouter.png") }
  };
}
const up = Wl("dark"), dp = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function zl(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function qo(e) {
  const t = zl(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function hp(e, t) {
  const n = zl(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function fp(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function Or(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? up : Wl("light"), r = Ka(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), o = a && !dp.has(a) ? a : "";
  if (r) {
    const c = o || qo(e.modelId) || "model";
    return {
      prefix: c,
      label: o || c,
      color: "#8a96a3",
      iconUrl: r
    };
  }
  const i = o || qo(e.modelId);
  if (!i) return { prefix: "", label: "Model", color: "#8a96a3" };
  const l = n[i];
  return l ? { prefix: i, ...l } : { prefix: i, label: i, color: fp(i) };
}
const Vl = "nexus-chat-model-recent", Kl = 5;
function Aa() {
  try {
    const e = localStorage.getItem(Vl);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, Kl) : [];
  } catch {
    return [];
  }
}
function mp(e) {
  const t = e.trim();
  if (!t) return Aa();
  const n = [t, ...Aa().filter((r) => r !== t)].slice(0, Kl);
  try {
    localStorage.setItem(Vl, JSON.stringify(n));
  } catch {
  }
  return n;
}
const Gl = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), pp = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, gp = /^\d{10,}-[a-z0-9]+$/i;
function Ar(e) {
  const t = String(e ?? "").trim();
  return !!t && (pp.test(t) || gp.test(t));
}
function Fr(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !Gl.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: Ka(e.iconUrl)
  };
}
const yp = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function Ho(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function bp(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = yp.exec(n);
  if (!r) return n;
  const a = r[2].trim();
  if (!a) return n;
  const o = Ho(r[1]);
  return !o || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map(Ho).filter(Boolean).includes(o) ? n : a;
}
function Ga(e) {
  const t = String(e.label ?? "").trim(), n = t && !Ar(t) ? t : "", r = hp(e.externalModelId || e.id), a = n || (Ar(r) ? "" : r), o = Or(Fr(e));
  return bp(a, o) || a;
}
function vp(e) {
  const t = String(e.externalModelId ?? "").trim();
  if (t) {
    if (t.includes("/")) return t;
    const r = String(e.providerId ?? "").trim().toLowerCase();
    return r && !Gl.has(r) ? `${r}/${t}` : t;
  }
  const n = String(e.id ?? "").trim().replace(/^static:/i, "").trim();
  return !n || n.includes("::") || Ar(n) ? null : n;
}
function Yl(e) {
  const t = String(e.label ?? "").trim(), n = t && !Ar(t) ? t : Ga(e), r = vp(e), a = [];
  return n && a.push(n), r && r !== n && a.push(r), a.length ? a.join(`
`) : null;
}
function Ya(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function Ja(e) {
  const t = Ya(e);
  if (t != null) {
    const a = ql(t);
    return a === "—" ? null : a === "free" ? "free" : `${a}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = nd(rd(n));
  return r && r !== "–" ? r : Hl(n) || null;
}
function Jl(e) {
  const t = [], n = (r, a, o) => {
    if (typeof o != "number" || !Number.isFinite(o)) return;
    const i = ql(o);
    if (i === "—") return;
    const l = i === "free" ? "free" : `${i}/M`;
    t.push({ key: r, label: a, text: l, tone: Va(o), value: o });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function Xa(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = lp(e);
  return t === "—" ? null : t;
}
const Wo = {
  public_cloud: "Public cloud",
  managed_cloud: "Managed cloud",
  private_cloud: "Private cloud",
  edge_processing: "Edge"
};
function Xl(e, t) {
  const n = Array.isArray(e) ? e.map((a) => String(a)) : [];
  return [...new Set(n)].filter((a) => a in Wo).map((a) => {
    const o = td[a] || a, i = Wo[a], l = !!(t != null && t.preferred && t.preferred === a);
    return {
      key: a,
      short: o,
      icon: a === "edge_processing" ? "☀" : void 0,
      label: l ? `${i} (preferred)` : i,
      preferred: l
    };
  });
}
function zy(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in na).map((r) => ({
    key: r,
    short: na[r].short,
    label: na[r].label
  }));
}
function ga(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function _p(e) {
  const t = e.costCurrency || "USD", n = [], r = ga(e.inputPerM, t), a = ga(e.outputPerM, t), o = ga(e.cachedPerM, t);
  if (r && n.push(`In: ${r}`), a && n.push(`Out: ${a}`), o) {
    const c = e.cachedPerMSource === "derived";
    n.push(`Cached: ${o}${c ? " (est. 10% of input)" : ""}`);
  }
  const i = e.chatPriceCreditsPerMillion, l = Hl(i);
  return l && n.push(`Billing: ${l}`), {
    lines: n,
    hasUsd: !!(r || a || o),
    hasCredits: !!l
  };
}
function Ql(e) {
  const { lines: t } = _p(e);
  return t.length ? t.join(`
`) : null;
}
function Tr({ models: e, value: t, loading: n, disabled: r, onChange: a }) {
  const o = V(null), [i, l] = N(!1), [c, d] = N(""), [m, f] = N({ left: 0, top: 0, width: 520 }), [v, k] = N(
    () => typeof localStorage > "u" ? [] : Aa()
  ), _ = he(() => {
    const L = /* @__PURE__ */ new Map();
    for (const $ of e) L.set($.id, $);
    return L;
  }, [e]), y = he(() => {
    const L = [];
    for (const $ of v) {
      const M = _.get($);
      M && L.push(M);
    }
    return L.slice(0, 5);
  }, [v, _]), w = he(() => {
    const L = c.trim().toLowerCase();
    return L ? e.filter(($) => `${$.id} ${$.label} ${$.externalModelId || ""} ${$.providerId || ""}`.toLowerCase().includes(L)) : e;
  }, [e, c]), g = t && _.get(t) || null, S = se(() => {
    const L = o.current;
    if (!L) return;
    const $ = L.getBoundingClientRect(), M = Math.max(280, window.innerWidth - 16), T = Math.max(480, Math.round($.width + 300)), D = Math.min(680, T, M);
    let Y = $.right - D;
    Y = Math.max(8, Math.min(Y, window.innerWidth - D - 8));
    let G = $.bottom + 4;
    const ue = 420;
    G + ue > window.innerHeight - 8 && (G = Math.max(8, $.top - ue - 4)), f({ left: Y, top: G, width: D });
  }, []);
  z(() => {
    if (!i) return;
    S();
    function L(M) {
      M.key === "Escape" && l(!1);
    }
    function $(M) {
      var D;
      const T = document.getElementById("nexus-chat-model-menu");
      (D = o.current) != null && D.contains(M.target) || T != null && T.contains(M.target) || l(!1);
    }
    return window.addEventListener("keydown", L), window.addEventListener("mousedown", $), window.addEventListener("resize", S), () => {
      window.removeEventListener("keydown", L), window.removeEventListener("mousedown", $), window.removeEventListener("resize", S);
    };
  }, [i, S]);
  function I(L) {
    L && k(mp(L)), a(L), l(!1), d("");
  }
  const p = n ? "Loading…" : e.length ? g ? Ga(g) : "Agent default" : "No LLM catalog", b = g ? Or(Fr(g)) : null, A = g ? Jl(g) : [], O = g && !A.length ? Ja(g) : null, j = g ? Xa(g.intelligenceIndex) : null, E = g ? Yl(g) : null, C = g ? Ql(g) : null, R = g ? Xl(g.availableHostingTypes, { preferred: g.preferredHostingType }) : [];
  return /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker", ref: o, children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat-model-picker-trigger",
        disabled: r || n || !e.length,
        "aria-haspopup": "listbox",
        "aria-expanded": i,
        title: E || void 0,
        "aria-label": E || void 0,
        onClick: () => {
          r || n || !e.length || l((L) => !L);
        },
        children: [
          b ? /* @__PURE__ */ s(Zl, { provider: b }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-trigger-label", children: p }),
          A.length || O || j || R.length ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            R.length ? /* @__PURE__ */ s(ec, { badges: R }) : null,
            A.length || O ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-price-col", title: C || "Catalog price", children: [
              A.map((L) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${L.tone}`, children: [
                /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: L.label }),
                " ",
                L.text
              ] }, L.key)),
              !A.length && O ? /* @__PURE__ */ s(
                "span",
                {
                  className: `nexus-chat-model-price ${Va(
                    (g ? Ya(g) : null) ?? (g == null ? void 0 : g.chatPriceCreditsPerMillion)
                  )}`,
                  children: O
                }
              ) : null
            ] }) : null,
            j ? /* @__PURE__ */ s("span", { className: `nexus-chat-model-intel ${jl(g == null ? void 0 : g.intelligenceIndex)}`, title: "Intelligence score", children: j }) : null
          ] }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-caret", "aria-hidden": "true", children: "▾" })
        ]
      }
    ),
    i ? /* @__PURE__ */ u(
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
              onChange: (L) => d(L.target.value)
            }
          ) }),
          y.length && !c.trim() ? /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker-recent", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat-model-picker-section-label", children: "Recent" }),
            y.map((L) => /* @__PURE__ */ s(
              zo,
              {
                model: L,
                active: L.id === t,
                onSelect: () => I(L.id)
              },
              `recent-${L.id}`
            ))
          ] }) : null,
          /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker-list", children: [
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                role: "option",
                "aria-selected": !t,
                className: `nexus-chat-model-picker-row${t ? "" : " active"}`,
                onClick: () => I(null),
                children: /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-name", children: /* @__PURE__ */ s("strong", { children: "Agent default" }) })
              }
            ),
            w.map((L) => /* @__PURE__ */ s(zo, { model: L, active: L.id === t, onSelect: () => I(L.id) }, L.id)),
            w.length ? null : /* @__PURE__ */ s("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function Zl({
  provider: e
}) {
  const [t, n] = N(!1), r = e.prefix ? `${e.label} (${e.prefix})` : e.label;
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
function ec({ badges: e }) {
  return e.length ? /* @__PURE__ */ s("span", { className: "nexus-chat-model-hosting", role: "group", "aria-label": "Available hosting types", children: e.map((t) => /* @__PURE__ */ u(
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
function zo({
  model: e,
  active: t,
  onSelect: n
}) {
  const r = Or(Fr(e)), a = Ga(e), o = Yl(e), i = Jl(e), l = i.length ? null : Ja(e), c = Xa(e.intelligenceIndex), d = Ql(e), m = Xl(e.availableHostingTypes, {
    preferred: e.preferredHostingType
  });
  return /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      role: "option",
      "aria-selected": t,
      className: `nexus-chat-model-picker-row${t ? " active" : ""}`,
      title: o || void 0,
      "aria-label": o || void 0,
      onClick: n,
      children: [
        /* @__PURE__ */ u("span", { className: "nexus-chat-model-picker-name", children: [
          /* @__PURE__ */ s(Zl, { provider: r }),
          /* @__PURE__ */ s("strong", { children: a })
        ] }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-hosting", children: /* @__PURE__ */ s(ec, { badges: m }) }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-intel", children: c ? /* @__PURE__ */ s(
          "span",
          {
            className: `nexus-chat-model-intel ${jl(e.intelligenceIndex)}`,
            title: "Intelligence score",
            children: c
          }
        ) : /* @__PURE__ */ s("span", { className: "nexus-chat-model-col-empty", title: "No intelligence score", children: "—" }) }),
        /* @__PURE__ */ u("span", { className: "nexus-chat-model-col nexus-chat-model-col-price", title: d || "Catalog price", children: [
          i.map((f) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${f.tone}`, children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: f.label }),
            " ",
            f.text
          ] }, f.key)),
          !i.length && l ? /* @__PURE__ */ s(
            "span",
            {
              className: `nexus-chat-model-price ${Va(Ya(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: l
            }
          ) : null
        ] })
      ]
    }
  );
}
const xp = 1e5, Ip = 0.1;
function Cp(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function kp(e) {
  const t = String(e || "").trim().toLowerCase().replace(/[^a-z_]/g, "");
  return t === "cache_read" || t === "token_in_cache_read" || t === "token_cache_read" || t === "cached_input" || t === "input_cache_read";
}
function Mr(e) {
  const t = [e.costPricing, e.suggestedCostPricing], n = [];
  for (const r of t)
    if (Array.isArray(r))
      for (const a of r) a && typeof a == "object" && n.push(a);
    else r && typeof r == "object" && n.push(r);
  return n;
}
function tc(e) {
  return typeof e != "number" || !Number.isFinite(e) ? null : e / xp * 1e6;
}
function Ta(e, t) {
  const n = t === "input" ? "token_in" : "token_out";
  for (const a of Mr(e)) {
    const o = t === "input" ? a.inputUsdPerMillion ?? a.input_per_m ?? a.inputPerMillion : a.outputUsdPerMillion ?? a.output_per_m ?? a.outputPerMillion;
    if (typeof o == "number" && Number.isFinite(o)) return o;
  }
  const r = t === "input" ? e.inputUsdPerMillion ?? e.input_per_m : e.outputUsdPerMillion ?? e.output_per_m;
  if (typeof r == "number" && Number.isFinite(r)) return r;
  for (const a of Mr(e)) {
    if (Cp(a.unit) !== n) continue;
    const o = tc(a.unitPriceMillicents);
    if (o != null) return o;
  }
  return null;
}
function Np(e) {
  const t = Mr(e);
  for (const r of t) {
    if (!kp(r.unit)) continue;
    const a = tc(r.unitPriceMillicents);
    if (a != null) return a;
    const o = r.cachedUsdPerMillion ?? r.cached_per_m ?? r.cacheReadUsdPerMillion ?? r.cache_read_per_m;
    if (typeof o == "number" && Number.isFinite(o)) return o;
  }
  for (const r of t) {
    const a = r.cachedUsdPerMillion ?? r.cached_per_m ?? r.cacheReadUsdPerMillion ?? r.cache_read_per_m;
    if (typeof a == "number" && Number.isFinite(a)) return a;
  }
  const n = e.cachedUsdPerMillion ?? e.cached_per_m;
  return typeof n == "number" && Number.isFinite(n) ? n : null;
}
function wp(e) {
  const t = Np(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = Ta(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * Ip, source: "derived" };
}
function Sp(e) {
  for (const t of Mr(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function Ap(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const Tp = [
  "public_cloud",
  "managed_cloud",
  "private_cloud",
  "edge_processing"
], Vo = {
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
function Ma(e) {
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(Tp), r = [];
  for (const a of t) {
    const o = String(a ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), i = Vo[o] || Vo[o.replace(/_cloud$/, "")];
    i && n.has(i) && !r.includes(i) && r.push(i);
  }
  return r;
}
function Mp(e) {
  const t = Ma(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : Ma(e.preferredHostingType);
}
function nc(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((i) => String(i)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, a = Ma(
    e.preferredHostingType || e.hostingType
  )[0], o = wp(e);
  return {
    id: t,
    modelRef: typeof e.modelRef == "string" ? e.modelRef : void 0,
    label: String(e.catalogDisplayName || e.displayName || e.name || e.label || t),
    externalModelId: e.externalModelId != null ? String(e.externalModelId) : void 0,
    providerId: e.providerId != null ? String(e.providerId) : null,
    // http(s) URLs only — a `data:`/base64 payload is dropped here so it can
    // never ride into a picker list (and the row falls back to the letter badge).
    iconUrl: Ka(
      typeof e.iconUrl == "string" ? e.iconUrl : typeof e.providerIconUrl == "string" ? e.providerIconUrl : typeof e.logoUrl == "string" ? e.logoUrl : null
    ),
    intelligenceIndex: Ap(e),
    inputPerM: Ta(e, "input"),
    outputPerM: Ta(e, "output"),
    cachedPerM: o.cachedPerM,
    cachedPerMSource: o.source,
    costCurrency: Sp(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: a,
    availableHostingTypes: Mp(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((i) => String(i)) : void 0
  };
}
function Ep(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of [...t, ...e]) {
    const a = nc(r);
    if (!a) continue;
    const o = n.get(a.id);
    if (!o) {
      n.set(a.id, a);
      continue;
    }
    n.set(a.id, {
      ...o,
      ...a,
      intelligenceIndex: a.intelligenceIndex ?? o.intelligenceIndex,
      inputPerM: a.inputPerM ?? o.inputPerM,
      outputPerM: a.outputPerM ?? o.outputPerM,
      // An explicit catalog cache row outranks a value derived from input.
      cachedPerM: a.cachedPerMSource === "catalog" ? a.cachedPerM : a.cachedPerM ?? o.cachedPerM,
      cachedPerMSource: a.cachedPerMSource === "catalog" ? "catalog" : a.cachedPerMSource ?? o.cachedPerMSource,
      costCurrency: a.costCurrency || o.costCurrency,
      availableHostingTypes: rc(
        o.availableHostingTypes,
        a.availableHostingTypes
      ),
      preferredHostingType: a.preferredHostingType || o.preferredHostingType,
      iconUrl: a.iconUrl || o.iconUrl,
      providerId: a.providerId || o.providerId,
      dataPolicyBadges: ac(o.dataPolicyBadges, a.dataPolicyBadges)
    });
  }
  return [...n.values()].filter(
    (r) => ad({
      capabilities: r.capabilities,
      category: r.category,
      externalModelId: r.externalModelId
    })
  );
}
function rc(e, t) {
  const n = [...e];
  for (const r of t) n.includes(r) || n.push(r);
  return n;
}
function ac(e, t) {
  const n = [];
  for (const r of [...e ?? [], ...t ?? []])
    r && !n.includes(r) && n.push(r);
  return n.length ? n : void 0;
}
const Rp = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), Ko = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function sc(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), a = [t, n, r].filter(Boolean), o = [];
  for (const i of a)
    o.push(i), !i.startsWith("~") && !i.startsWith("openrouter/") && o.push(`openrouter/${i}`);
  return [...new Set(o)];
}
function Pp(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), a = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", o = /* @__PURE__ */ new Set();
  for (const i of [n, a, r, t]) {
    for (const c of sc(i)) o.add(c);
    const l = String(i || "").trim();
    l && o.add(l);
  }
  return o;
}
function Lp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of [
      n.id,
      n.modelRef,
      n.externalModelId,
      String(n.modelRef || "").replace(/^static:/, ""),
      ...sc(n.externalModelId)
    ]) {
      const a = String(r || "").trim();
      a && !t.has(a) && t.set(a, n);
      const o = a.toLowerCase();
      o && !t.has(o) && t.set(o, n);
    }
  return t;
}
function Up(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function $p(e, t) {
  const n = String(
    e.inferenceCatalogModelId || (t == null ? void 0 : t.id) || e.catalogModelId || ""
  ).trim();
  if (n) return n;
  const r = String(e.externalModelId || (t == null ? void 0 : t.externalModelId) || "").trim();
  if (r) return r.replace(/^~/u, "").replace(/^openrouter\//iu, "");
  const a = String(e.modelKey || "").trim();
  if (a) return a;
  const o = String(e.id || e._id || e.modelId || "").trim();
  return (o.startsWith("private::") || o.startsWith("reseller::")) && o.split("::").slice(2).join("::") || o;
}
function Bp(e) {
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
function Dp(e, t) {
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
    availableHostingTypes: rc(
      e.availableHostingTypes,
      t.availableHostingTypes
    ),
    dataPolicyBadges: ac(e.dataPolicyBadges, t.dataPolicyBadges)
  };
}
function Op(e) {
  var o;
  const t = Bp(e.entitlementsPayload || {}), n = Ep(e.availableRows || [], e.catalogRows || []), r = Lp(n), a = /* @__PURE__ */ new Map();
  for (const i of t) {
    const l = String(i.id || i._id || i.modelId || "").trim();
    if (!l) continue;
    const c = i.subscriptionId ? String(i.subscriptionId) : "", d = String(i.source || "").trim(), m = Array.isArray(i.routes) && i.routes.length > 0;
    if (!c && !m || d && !Rp.has(d) && !l.startsWith("private::") && !l.startsWith("reseller::") && !m)
      continue;
    const f = Up(r, Pp(i)), v = $p(i, f);
    if (!v) continue;
    const k = (f != null && f.id && Ko.test(String(f.id)) ? String(f.id) : null) || (i.inferenceCatalogModelId && Ko.test(String(i.inferenceCatalogModelId)) ? String(i.inferenceCatalogModelId) : null), _ = k || (f == null ? void 0 : f.id) || v, y = k || (f != null && f.id ? f.id : _.startsWith("static:") ? _ : `static:${_}`), w = Array.isArray(i.routes) ? i.routes : [], g = (o = w.find((p) => Array.isArray(p.pricing) && p.pricing.length)) == null ? void 0 : o.pricing, S = w.map((p) => p.hostingType || p.preferredHostingType).find((p) => typeof p == "string" && p), I = nc({
      ...i,
      id: _,
      modelRef: y,
      displayName: (f == null ? void 0 : f.label) || i.name || i.displayName || v,
      name: (f == null ? void 0 : f.label) || i.name || i.displayName || v,
      category: i.category || (f == null ? void 0 : f.category) || "chat",
      capabilities: i.capabilities || (f == null ? void 0 : f.capabilities),
      externalModelId: i.externalModelId || (f == null ? void 0 : f.externalModelId) || v,
      preferredHostingType: i.preferredHostingType || S || (f == null ? void 0 : f.preferredHostingType),
      availableHostingTypes: i.availableHostingTypes || (f == null ? void 0 : f.availableHostingTypes),
      hostingType: i.hostingType || S || (f == null ? void 0 : f.preferredHostingType),
      dataPolicyBadges: i.dataPolicyBadges || (f == null ? void 0 : f.dataPolicyBadges),
      intelligenceIndex: i.intelligenceIndex ?? (f == null ? void 0 : f.intelligenceIndex),
      iconUrl: f == null ? void 0 : f.iconUrl,
      providerId: i.providerId || (f == null ? void 0 : f.providerId),
      providerIconUrl: f == null ? void 0 : f.iconUrl,
      costPricing: i.costPricing || g,
      suggestedCostPricing: i.suggestedCostPricing,
      chatPriceCreditsPerMillion: i.chatPriceCreditsPerMillion ?? (f == null ? void 0 : f.chatPriceCreditsPerMillion),
      visionSupported: i.visionSupported === !0 || (f == null ? void 0 : f.visionSupported) === !0,
      subscriptionId: c || void 0
    });
    I && (I.modelRef = y, f ? a.set(_, Dp(I, { ...f, id: _, modelRef: y })) : a.set(_, { ...I, id: _, modelRef: y }));
  }
  return [...a.values()];
}
function vr(e) {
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
function Go(e) {
  return !(!e || typeof e != "object" || "ok" in e && e.ok === !1);
}
function Yo(e) {
  return !e || typeof e != "object" ? !0 : e.ok !== !0;
}
function Fp(e) {
  if (e && typeof e == "object") {
    const t = e;
    if (typeof t.message == "string" && t.message.trim()) return t.message;
    if (typeof t.error == "string" && t.error.trim()) return t.error;
  }
  return "entitlements.list failed";
}
function Jo(e) {
  return Array.isArray(e.models) ? e.models : Array.isArray(e.items) ? e.items : [];
}
function jp(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function qp(e, t) {
  const n = typeof (t == null ? void 0 : t.employeeId) == "string" ? t.employeeId.trim() : "", [r, a] = await Promise.all([
    e.send("anx.inference.models.available", {}),
    e.send("anx.inference.models.list", { publishedOnly: !1 })
  ]);
  let o = await e.send(
    "anx.ai-agents.entitlements.list",
    n ? { employeeId: n } : {}
  );
  if (n) {
    const v = vr(o);
    (Yo(o) || !jp(v)) && (o = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (Yo(o))
    throw new Error(Fp(o));
  const i = Go(r) ? Jo(vr(r)) : [], l = Go(a) ? Jo(vr(a)) : [], c = vr(o), d = Op({
    availableRows: i,
    catalogRows: l,
    entitlementsPayload: c
  }), m = c.defaultModel ?? c.defaultModelId, f = typeof m == "string" && m.trim() ? m.trim() : null;
  return Object.assign(d, { defaultModelId: f });
}
function Hp(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((d) => d.id === n || d.modelRef === n), a = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, o = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, i = String(o).replace(/^static:/i, "");
  let l;
  a.test(i) ? l = i : String(o).startsWith("static:") ? l = String(o) : l = `static:${i}`;
  const c = { modelId: l };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const Wp = Object.freeze({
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
}), zp = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function Vp(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function Ea(e, t) {
  const n = Vp(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, Wp) || "");
}
function Xo(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${zp}"></head><body>${t}</body></html>`;
}
function Kp(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return Ea(typeof n == "string" ? n : "", t.purify);
}
function Gp(e = {}) {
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
const ze = Object.freeze({
  TEXT: "text",
  MARKDOWN: "markdown",
  HTML: "html",
  PDF: "pdf",
  IMAGE: "image",
  OFFICE_WORD: "office-word",
  OFFICE_SHEET: "office-sheet",
  OFFICE_SLIDE: "office-slide",
  OTHER: "other"
}), Yp = /^image\//, Jp = /^application\/pdf$/, Xp = /^(text\/html|application\/xhtml\+xml)$/, Qp = /^(text\/markdown|text\/x-markdown)$/, Zp = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, eg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), tg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), ng = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function rg(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return Yp.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? ze.IMAGE : Jp.test(n) || /\.pdf$/i.test(r) ? ze.PDF : Xp.test(n) || /\.html?$/i.test(r) ? ze.HTML : Qp.test(n) || /\.md$/i.test(r) ? ze.MARKDOWN : eg.has(n) || /\.(docx|doc|odt)$/i.test(r) ? ze.OFFICE_WORD : tg.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? ze.TEXT : ze.OFFICE_SHEET : ng.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? ze.OFFICE_SLIDE : Zp.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? ze.TEXT : ze.OTHER;
}
const ya = 2e5;
function ag(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function sg(e) {
  const n = await (await import("./jszip.min-DN0gYE6Q.js").then((l) => l.j)).default.loadAsync(e), r = Object.keys(n.files).filter((l) => /^ppt\/slides\/slide\d+\.xml$/i.test(l)).sort((l, c) => {
    var f, v;
    const d = Number(((f = l.match(/slide(\d+)/i)) == null ? void 0 : f[1]) || 0), m = Number(((v = c.match(/slide(\d+)/i)) == null ? void 0 : v[1]) || 0);
    return d - m;
  }), a = [], o = Object.keys(n.files).filter((l) => l.startsWith("ppt/media/"));
  for (const l of o.slice(0, 12)) {
    const c = await n.file(l).async("blob");
    (c.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|emf|wmf)$/i.test(l)) && (/\.(png|jpe?g|gif|webp)$/i.test(l) || c.type.startsWith("image/")) && a.push(URL.createObjectURL(c));
  }
  const i = [];
  for (let l = 0; l < r.length; l += 1) {
    const c = r[l], d = await n.file(c).async("string"), m = ag(d);
    i.push({ index: l + 1, text: m, images: l === 0 ? a : [] });
  }
  return i;
}
async function og(e, t) {
  const n = rg(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
  if (!r && n !== ze.OTHER)
    return { kind: "other", downloadUrl: null, message: "No URL available for this file." };
  if (n === ze.IMAGE && r)
    return { kind: "image", objectUrl: r };
  if (n === ze.PDF && r)
    return { kind: "pdf", objectUrl: r };
  if (!r)
    return { kind: "other", downloadUrl: null, message: "No preview available." };
  const a = await fetch(r);
  if (!a.ok)
    throw new Error(`Failed to fetch file (${a.status})`);
  const o = await a.arrayBuffer();
  if (n === ze.TEXT)
    return { kind: "text", text: new TextDecoder().decode(o).slice(0, ya) };
  if (n === ze.MARKDOWN) {
    const i = new TextDecoder().decode(o).slice(0, ya);
    return { kind: "markdown", html: Kp(i, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === ze.HTML) {
    const i = new TextDecoder().decode(o).slice(0, ya), l = Ea(i, t.purify);
    return { kind: "html", srcdoc: Xo(l) };
  }
  if (n === ze.OFFICE_WORD) {
    const i = await import("./index-aTRBWGVt.js").then((m) => m.i), c = await (i.default || i).convertToHtml({ arrayBuffer: o }), d = Ea((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: Xo(d) };
  }
  if (n === ze.OFFICE_SHEET) {
    const i = await import("./xlsx-sGWAEn_t.js"), l = i.read(o, { type: "array", cellDates: !0 }), c = l.SheetNames || [], d = c[0], m = d ? l.Sheets[d] : null, f = m ? i.utils.sheet_to_json(m, { header: 1, defval: "" }) : [], v = Gp({
      sheetName: d || "Sheet",
      rows: f,
      sheets: c.map((k) => ({ name: k }))
    });
    return {
      kind: "office-sheet",
      sheetName: v.sheetName,
      rows: v.rows,
      sheets: c
    };
  }
  if (n === ze.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await sg(o), downloadUrl: r };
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
function ig(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function lg({ preview: e, name: t }) {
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
  ) : e.kind === "office-sheet" ? /* @__PURE__ */ u("div", { className: "nexus-chat__viewer-sheet", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-sheet-name", children: e.sheetName }),
    /* @__PURE__ */ s("table", { children: /* @__PURE__ */ s("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ s("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((a, o) => /* @__PURE__ */ s("td", { children: ig(a) }, o)) }, r)) }) })
  ] }) : e.kind === "office-slide" ? /* @__PURE__ */ u("div", { className: "nexus-chat__viewer-slides", children: [
    e.slides.map((n) => /* @__PURE__ */ u("div", { className: "nexus-chat__viewer-slide", children: [
      /* @__PURE__ */ u("strong", { children: [
        "Slide ",
        n.index
      ] }),
      n.text ? /* @__PURE__ */ s("p", { children: n.text }) : null,
      n.images.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__media-strip", children: n.images.map((r, a) => /* @__PURE__ */ s("img", { src: r, alt: `Slide ${n.index} image ${a + 1}` }, a)) }) : null
    ] }, n.index)),
    e.downloadUrl ? /* @__PURE__ */ s("a", { className: "nexus-chat__btn", href: e.downloadUrl, download: t, children: "Download" }) : null
  ] }) : e.kind === "pdf" ? /* @__PURE__ */ s("iframe", { className: "nexus-chat__viewer-iframe", title: t, src: e.objectUrl }) : /* @__PURE__ */ u("div", { className: "nexus-chat__viewer-other", children: [
    /* @__PURE__ */ s("p", { children: e.message }),
    e.downloadUrl ? /* @__PURE__ */ s("a", { className: "nexus-chat__btn", href: e.downloadUrl, download: t, children: "Download" }) : null
  ] });
}
function cg({ file: e }) {
  const [t, n] = N(null), [r, a] = N(null), [o, i] = N(!0);
  return z(() => {
    let l = !1;
    return i(!0), a(null), n(null), og(e, {
      purify: Wi,
      parseMarkdown: (c) => Ba.parse(String(c || ""), { async: !1 })
    }).then((c) => {
      l || n(c);
    }).catch((c) => {
      l || a(c instanceof Error ? c.message : String(c));
    }).finally(() => {
      l || i(!1);
    }), () => {
      l = !0;
    };
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), o ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ s(lg, { preview: t, name: e.name }) : null;
}
function Qo({ tabs: e, activeTabId: t, onSelectTab: n, onCloseTab: r }) {
  if (!e.length) return null;
  const a = e.find((o) => o.tabId === t) || e[0];
  return /* @__PURE__ */ u("aside", { className: "nexus-chat__viewer", "aria-label": "File viewer", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-tabs", children: e.map((o) => /* @__PURE__ */ u(
      "div",
      {
        className: `nexus-chat__viewer-tab${o.tabId === a.tabId ? " nexus-chat__viewer-tab--active" : ""}`,
        children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__viewer-tab-btn", onClick: () => n(o.tabId), children: o.name }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__viewer-tab-close",
              "aria-label": `Close ${o.name}`,
              onClick: () => r(o.tabId),
              children: "×"
            }
          )
        ]
      },
      o.tabId
    )) }),
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ s(cg, { file: a }, a.tabId) })
  ] });
}
function ba(e, t) {
  if (!e) return t;
  const n = e.error;
  return typeof e.message == "string" && e.message || (n == null ? void 0 : n.message) || t;
}
function ug({
  open: e,
  client: t,
  conversationId: n,
  workspace: r,
  loading: a,
  busy: o,
  error: i,
  onClose: l,
  onChanged: c,
  onError: d,
  onOpenItem: m,
  onUpload: f
}) {
  if (!e) return null;
  const v = async () => {
    if (!(t != null && t.send)) return;
    if (r) {
      c();
      return;
    }
    const y = await t.send("anx.workspace.create", {
      name: "Chat workspace",
      conversationId: n || void 0
    });
    if ((y == null ? void 0 : y.ok) === !1) {
      d(ba(y, "Failed to create workspace"));
      return;
    }
    c();
  }, k = async (y) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const w = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: y.id
    });
    if ((w == null ? void 0 : w.ok) === !1) {
      d(ba(w, "Failed to remove item"));
      return;
    }
    c();
  }, _ = async () => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const y = await t.send("anx.workspace.unlink", {
      workspaceId: r.id,
      conversationId: n || void 0
    });
    if ((y == null ? void 0 : y.ok) === !1) {
      d(ba(y, "Failed to unlink workspace"));
      return;
    }
    c();
  };
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: l, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__workspace-popup",
      role: "dialog",
      "aria-label": "Workspace",
      onClick: (y) => y.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ s("strong", { children: "Workspace" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: l, children: "×" })
        ] }),
        a ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading…" }) : null,
        i ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: i }) : null,
        !a && !r ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "No workspace linked to this conversation." }) : null,
        r ? /* @__PURE__ */ u("div", { children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__workspace-popup-head", children: [
            /* @__PURE__ */ u("div", { children: [
              /* @__PURE__ */ s("div", { children: r.name || "Chat workspace" }),
              /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                (r.items || []).length,
                " item",
                (r.items || []).length === 1 ? "" : "s"
              ] })
            ] }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: () => void _(), children: "Unlink" })
          ] }),
          /* @__PURE__ */ s("ul", { className: "nexus-chat__workspace-list", children: (r.items || []).map((y) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => m(y), children: y.label || y.fileId || y.id }),
            /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: y.mimeType || "—" }),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: o,
                onClick: () => void k(y),
                children: "Remove"
              }
            )
          ] }, y.id)) })
        ] }) : null,
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: f, children: "Upload" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: o,
              onClick: () => void v(),
              children: r ? "Refresh" : "Create workspace"
            }
          )
        ] })
      ]
    }
  ) });
}
function Zo({
  card: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = N(null), [o, i] = N(!1), l = async (c) => {
    i(!0), a(null);
    try {
      const d = await c();
      if (!d.ok) {
        a(d.message || "Failed to resume");
        return;
      }
      n();
    } catch (d) {
      a(d instanceof Error ? d.message : String(d));
    } finally {
      i(!1);
    }
  };
  return e.kind === "approval" ? /* @__PURE__ */ s(
    dg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ s(
    fg,
    {
      card: e,
      busy: o,
      error: r,
      onAllow: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ s(
    hg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ s(
    mg,
    {
      card: e,
      busy: o,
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
function dg({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onContinueAgent: a,
  onDeny: o
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Plan-mode write approval", children: [
    /* @__PURE__ */ s("strong", { children: "Approval needed" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      /* @__PURE__ */ s("code", { children: e.command }),
      e.mutationClass ? ` · ${e.mutationClass}` : "",
      e.mode ? ` · ${Ln(e.mode)} mode` : ""
    ] }),
    /* @__PURE__ */ s("pre", { className: "nexus-chat__viewer-pre nexus-chat__grant-args", children: JSON.stringify(e.preview ?? e.arguments, null, 2) }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: "Approve" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: "Continue in Agent mode" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: o, children: "Decline" })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function hg({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDecline: a
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Mode switch request", children: [
    /* @__PURE__ */ s("strong", { children: "Switch mode?" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      Ln(e.from),
      " → ",
      Ln(e.to)
    ] }),
    e.reason ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.reason }) : null,
    e.planRef ? /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      "Plan: ",
      e.planRef
    ] }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: [
        "Switch to ",
        Ln(e.to)
      ] }),
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: [
        "Stay in ",
        Ln(e.from)
      ] })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function fg({
  card: e,
  busy: t,
  error: n,
  onAllow: r,
  onDeny: a
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Organisation consent", children: [
    /* @__PURE__ */ s("strong", { children: "Use this organisation in this chat?" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      e.agentName ? `${e.agentName} would use ` : "",
      e.orgName || "this linked organisation",
      " here."
    ] }),
    e.reason ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.reason }) : null,
    /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Only this chat is affected. Access still follows your org permissions." }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: "Use in this chat" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: "Not now" })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function mg({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDeny: a
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Client tool approval", children: [
    /* @__PURE__ */ s("strong", { children: "Client tool needs approval" }),
    /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.name }),
    /* @__PURE__ */ s("pre", { className: "nexus-chat__viewer-pre nexus-chat__grant-args", children: JSON.stringify(e.arguments, null, 2) }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: "Run" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: "Deny" })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
const pg = [
  { id: "user", label: "Just me" },
  { id: "org", label: "My organization" },
  { id: "agent", label: "This agent" }
];
function ei(e) {
  return {
    title: e.title || "Active plan",
    status: e.status,
    todos: e.todos
  };
}
function ti({
  question: e,
  chat: t,
  conversationId: n,
  onAnswered: r
}) {
  const [a, o] = N([]), [i, l] = N(""), [c, d] = N(!1), [m, f] = N(null), [v, k] = N(e.rememberDecision === !0), [_, y] = N("user"), [w, g] = N(""), S = (b) => {
    o((A) => e.multiSelect ? A.includes(b) ? A.filter((O) => O !== b) : [...A, b] : A.includes(b) ? [] : [b]);
  }, I = a.length > 0 || i.trim().length > 0, p = async () => {
    if (I) {
      d(!0), f(null);
      try {
        const b = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: i.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: v, scope: _, why: w.trim() || null } } : {}
        });
        if (b && typeof b == "object" && "ok" in b && b.ok === !1) {
          f(b.message || "Failed to send answer");
          return;
        }
        r == null || r();
      } catch (b) {
        f(b instanceof Error ? b.message : String(b));
      } finally {
        d(!1);
      }
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card nexus-ask-choice", role: "region", "aria-label": "Agent question", children: [
    /* @__PURE__ */ s("strong", { children: e.question }),
    e.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.summary }) : null,
    /* @__PURE__ */ s("div", { className: "nexus-ask-choice__options", children: e.options.map((b) => /* @__PURE__ */ u("label", { className: "nexus-ask-choice__option", children: [
      /* @__PURE__ */ s(
        "input",
        {
          type: e.multiSelect ? "checkbox" : "radio",
          name: `ask-${e.questionId}`,
          checked: a.includes(b.id),
          disabled: c,
          onChange: () => S(b.id)
        }
      ),
      " ",
      b.label,
      b.recommended ? /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: " (recommended)" }) : null,
      b.description ? /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        " — ",
        b.description
      ] }) : null
    ] }, b.id)) }),
    /* @__PURE__ */ s(
      "input",
      {
        className: "nexus-ask-choice__custom",
        type: "text",
        placeholder: "Or type your own answer…",
        "aria-label": "Type your own answer",
        value: i,
        disabled: c,
        onChange: (b) => l(b.target.value)
      }
    ),
    e.rememberDecision ? /* @__PURE__ */ u("div", { className: "nexus-ask-choice__persist", role: "group", "aria-label": "Remember this decision", children: [
      /* @__PURE__ */ u("label", { className: "nexus-ask-choice__persist-toggle", children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "checkbox",
            checked: v,
            disabled: c,
            onChange: (b) => k(b.target.checked)
          }
        ),
        " ",
        "Remember this decision"
      ] }),
      v ? /* @__PURE__ */ u("div", { className: "nexus-ask-choice__persist-details", children: [
        /* @__PURE__ */ u("label", { className: "nexus-ask-choice__persist-scope", children: [
          "Store it for:",
          " ",
          /* @__PURE__ */ s(
            "select",
            {
              value: _,
              disabled: c,
              onChange: (b) => y(b.target.value),
              children: pg.map((b) => /* @__PURE__ */ s("option", { value: b.id, children: b.label }, b.id))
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
            onChange: (b) => g(b.target.value)
          }
        )
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ s("div", { className: "nexus-chat__grant-actions", children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__btn--primary",
        disabled: c || !I,
        onClick: () => void p(),
        children: "Send"
      }
    ) }),
    m ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: m }) : null
  ] });
}
function ni({
  plan: e
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__plan-card", role: "region", "aria-label": "Active plan", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__plan-head", children: [
      /* @__PURE__ */ s("strong", { children: e.title }),
      /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        e.status || "active",
        " · ",
        sd(e.todos).label
      ] })
    ] }),
    e.description ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.description }) : null,
    /* @__PURE__ */ s("ul", { className: "nexus-chat__plan-todos", children: e.todos.map((t) => /* @__PURE__ */ u("li", { className: `nexus-chat__plan-todo nexus-chat__plan-todo--${t.status}`, children: [
      t.status === "done" ? "✓" : t.status === "cancelled" ? "✕" : t.status === "in_progress" ? "▸" : "○",
      " ",
      t.text
    ] }, t.index)) })
  ] });
}
function ri({
  request: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = N(null), [o, i] = N(!1), l = async (c) => {
    i(!0), a(null);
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
      const d = await t.resumeClientTool({
        callId: e.callId,
        conversationId: e.conversationId || void 0,
        result: c ? { ok: !0, granted: !0, name: e.name, arguments: e.arguments } : { ok: !1, granted: !1, error: "User denied client tool" }
      });
      if (!d.ok) {
        a(d.message || "Failed to resume client tool");
        return;
      }
      n();
    } catch (d) {
      a(d instanceof Error ? d.message : String(d));
    } finally {
      i(!1);
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Client tool grant", children: [
    /* @__PURE__ */ s("strong", { children: "Client tool request" }),
    /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.name }),
    /* @__PURE__ */ s("pre", { className: "nexus-chat__viewer-pre nexus-chat__grant-args", children: JSON.stringify(e.arguments, null, 2) }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: o,
          onClick: () => void l(!0),
          children: "Grant"
        }
      ),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: () => void l(!1), children: "Deny" })
    ] }),
    r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : null
  ] });
}
function ai(e) {
  var a, o;
  if (!e || typeof e != "object") return !1;
  const t = e;
  if ([t.code, t.kind, (a = t.error) == null ? void 0 : a.code, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.code)].some((i) => i === "APP_ACCESS_FORBIDDEN" || i === "APP_COMMAND_FORBIDDEN")) return !0;
  const r = [t.message, (o = t.error) == null ? void 0 : o.message, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.message)].filter(Boolean).join(" ");
  return /APP_ACCESS_FORBIDDEN|not available to app identities|OAuth2 app grant/i.test(r);
}
function si(e) {
  const { grantId: t, decision: n, selectedScope: r = null, transport: a = "command" } = e, o = n !== "deny_once" && r ? { scope: r } : {};
  return a === "client-tool-result" ? {
    command: "anx.communicate.client-tool.result",
    payload: { result: { approved: n === "allow_once" || n === "allow_always", decision: n, grantId: t, ...o } }
  } : {
    command: "anx.security.data-access.respond",
    payload: { grantId: t, decision: n, ...o }
  };
}
function oi({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  dataAccessTransport: a = "command",
  onResponded: o,
  onSca: i
}) {
  var y;
  const [l, c] = N(null), [d, m] = N(!1), [f, v] = N(
    (y = e.scopeChoices) != null && y[0] ? `${e.scopeChoices[0].kind}:${e.scopeChoices[0].id}` : ""
  ), k = async (w, g) => {
    var b;
    const I = si({
      grantId: e.grantId,
      decision: w,
      selectedScope: g,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const A = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: I
      });
      if (A.ok) {
        o();
        return;
      }
      c(A.message || "Failed to record decision");
      return;
    }
    const p = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: I
    }));
    if (p && p.ok === !1) {
      c(((b = p.error) == null ? void 0 : b.message) || p.message || "Failed to record decision");
      return;
    }
    o();
  }, _ = async (w) => {
    var I;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    m(!0), c(null);
    const g = (e.scopeChoices || []).find((p) => `${p.kind}:${p.id}` === f), S = g && !g.isLeaf ? { kind: g.kind, id: g.id } : null;
    try {
      if (a === "client-tool-result") {
        await k(w, S);
        return;
      }
      if (!(t != null && t.send)) {
        o();
        return;
      }
      const p = si({
        grantId: e.grantId,
        decision: w,
        selectedScope: S,
        transport: "command"
      }), b = await t.send(p.command, p.payload);
      if ((b == null ? void 0 : b.kind) === "sca_required" || (b == null ? void 0 : b.responseCode) === 202) {
        i == null || i({
          authRequestId: b.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((b == null ? void 0 : b.ok) === !1) {
        if (ai(b)) {
          await k(w, S);
          return;
        }
        c(((I = b.error) == null ? void 0 : I.message) || b.message || "Failed to record decision");
        return;
      }
      o();
    } catch (p) {
      if (ai(p))
        try {
          await k(
            w,
            g && !g.isLeaf ? { kind: g.kind, id: g.id } : null
          );
          return;
        } catch (b) {
          c(b instanceof Error ? b.message : String(b));
          return;
        }
      c(p instanceof Error ? p.message : String(p));
    } finally {
      m(!1);
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Data access approval", children: [
    /* @__PURE__ */ s("strong", { children: "Data access required" }),
    /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.message }),
    (e.scopeChoices || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__grant-scopes", children: (e.scopeChoices || []).map((w) => {
      const g = `${w.kind}:${w.id}`;
      return /* @__PURE__ */ u("label", { children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "radio",
            name: "data-access-scope",
            checked: f === g,
            onChange: () => v(g)
          }
        ),
        " ",
        w.label
      ] }, g);
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void _("allow_once"), children: "Once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void _("allow_always"), children: "Always" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void _("deny_once"), children: "Deny once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void _("deny_always"), children: "Never" })
    ] }),
    l ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: l }) : null
  ] });
}
function gg(e) {
  return [...e.commandNames || [], ...e.command ? [e.command] : []].filter((t, n, r) => t.trim() && r.indexOf(t) === n).slice(0, 6);
}
function ii(e) {
  return !!(e.requiredOnboardingType && !e.onboardingSatisfied);
}
async function li(e, t, n) {
  var o, i, l, c, d, m, f;
  if (!(e != null && e.send)) return { kind: "ok" };
  const r = await e.send("anx.ai-agents.elevations.respond", {
    elevationId: t,
    decision: n
  });
  if ((r == null ? void 0 : r.kind) === "sca_required" || (r == null ? void 0 : r.responseCode) === 202)
    return { kind: "sca", authRequestId: r.authRequestId ?? null };
  if (!((r == null ? void 0 : r.ok) === !0 || (r == null ? void 0 : r.kind) === "ok" || (r == null ? void 0 : r.responseCode) === 200 || ((o = r == null ? void 0 : r.response) == null ? void 0 : o.responseCode) === 200)) {
    const v = ((i = r == null ? void 0 : r.error) == null ? void 0 : i.message) || ((c = (l = r == null ? void 0 : r.errorObjects) == null ? void 0 : l[0]) == null ? void 0 : c.message) || ((f = (m = (d = r == null ? void 0 : r.response) == null ? void 0 : d.errorObjects) == null ? void 0 : m[0]) == null ? void 0 : f.message) || (r == null ? void 0 : r.message) || "Failed to record decision";
    return n !== "deny" && /in status 'active'/.test(v) ? { kind: "ok" } : { kind: "error", message: v };
  }
  return { kind: "ok" };
}
async function ci(e, t) {
  const n = String(t.callId || "").trim();
  return !(e != null && e.resumeClientTool) || !n ? { ok: !0 } : e.resumeClientTool({
    callId: n,
    conversationId: t.conversationId || void 0,
    result: { approved: t.decision !== "deny", decision: t.decision }
  });
}
function oc({
  prompts: e,
  client: t,
  chat: n,
  conversationId: r,
  onChange: a,
  onSca: o
}) {
  const [i, l] = N(null), [c, d] = N(null), [m, f] = N(!1);
  if (!e.length) return null;
  const v = e.filter((g) => g.elevationId && !ii(g)), k = async (g, S) => {
    const I = String(g.elevationId || "").trim();
    if (!I) {
      l("Missing elevationId");
      return;
    }
    d(I), l(null);
    try {
      const p = await li(t, I, S);
      if (p.kind === "sca") {
        o == null || o({
          authRequestId: p.authRequestId,
          command: "anx.ai-agents.elevations.respond"
        });
        return;
      }
      if (p.kind === "error") {
        l(p.message);
        return;
      }
      a(e.filter((b) => b.elevationId !== I)), await ci(n, {
        callId: g.callId,
        conversationId: g.conversationId ?? r,
        decision: S
      });
    } catch (p) {
      l(p instanceof Error ? p.message : String(p));
    } finally {
      d(null);
    }
  }, _ = async (g) => {
    if (!v.length) return;
    f(!0), l(null);
    const S = [...e], I = [], p = /* @__PURE__ */ new Set();
    let b;
    try {
      for (const A of v) {
        const O = String(A.elevationId || "").trim();
        if (!O) continue;
        const j = await li(t, O, g);
        if (j.kind === "sca") {
          o == null || o({
            authRequestId: j.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (j.kind === "error") {
          I.push(`${A.pack || O}: ${j.message}`);
          continue;
        }
        const E = S.findIndex((R) => R.elevationId === O);
        E >= 0 && S.splice(E, 1);
        const C = String(A.callId || "").trim();
        C && (p.add(C), b = b ?? A.conversationId);
      }
      a(S), I.length && l(I[0]);
      for (const A of p)
        await ci(n, {
          callId: A,
          conversationId: b ?? r,
          decision: g
        });
    } catch (A) {
      l(A instanceof Error ? A.message : String(A));
    } finally {
      f(!1);
    }
  }, y = m || c != null, w = e.length > 1;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-dock", role: "region", "aria-label": "Permission elevation", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__elevation-head", children: /* @__PURE__ */ s("strong", { children: w ? `Permissions needed (${e.length})` : "Permission needed" }) }),
    w && v.length > 1 ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          disabled: y,
          onClick: () => void _("deny"),
          children: "Deny all"
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: y,
          onClick: () => void _("allow_session"),
          children: "Allow all for conversation"
        }
      )
    ] }) : null,
    /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-items", children: e.map((g) => {
      const S = String(g.elevationId || ""), I = ii(g), p = gg(g), b = c === S || m;
      return /* @__PURE__ */ u("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-item-head", children: [
          g.pack ? /* @__PURE__ */ s("span", { className: "nexus-chat__elevation-pack", children: g.pack }) : null,
          /* @__PURE__ */ s("p", { className: "nexus-chat__elevation-reason", children: g.reason || g.message || "This action needs your approval before the agent can continue." })
        ] }),
        p.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-commands", children: p.map((A) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ s("code", { children: A }) }, A)) }) : null,
        I ? /* @__PURE__ */ u("div", { className: "nexus-chat__error", children: [
          "Complete ",
          g.requiredOnboardingType,
          " onboarding before granting this permission."
        ] }) : /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: b,
              onClick: () => void k(g, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: b,
              onClick: () => void k(g, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: b,
              onClick: () => void k(g, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: b,
              onClick: () => void k(g, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        I ? null : /* @__PURE__ */ u("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ s("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, S || p[0] || g.pack || "elevation");
    }) }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: yg(i) }) : null
  ] });
}
function Vy({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  onResponded: a,
  onSca: o
}) {
  return /* @__PURE__ */ s(
    oc,
    {
      prompts: [e],
      client: t,
      chat: n,
      conversationId: r,
      onChange: (i) => {
        i.length || a();
      },
      onSca: o
    }
  );
}
function yg(e) {
  return e === "COMMAND_NOT_ALLOWED" || e.includes("COMMAND_NOT_ALLOWED") ? "This app cannot record that decision yet." : /OAuth2 app grant|APP_COMMAND_FORBIDDEN/i.test(e) ? "Sign in again so this app can approve agent permissions." : e;
}
function ui({
  info: e
}) {
  return e ? /* @__PURE__ */ u("div", { className: "nexus-chat__sca-banner", role: "status", children: [
    /* @__PURE__ */ s("strong", { children: "Approve in the ANX app" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      "Strong customer authentication is required for ",
      /* @__PURE__ */ s("code", { children: e.command }),
      e.authRequestId ? ` (${e.authRequestId})` : "",
      ". This is not a success — complete SCA, then retry."
    ] })
  ] }) : null;
}
function bg(e) {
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
function ic(e) {
  if (!Array.isArray(e) || !e.length) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (String(r.status || "").toLowerCase() !== "pending") continue;
    const a = bg(r);
    !(a != null && a.elevationId) || n.has(a.elevationId) || (n.add(a.elevationId), t.push(a));
  }
  return t;
}
function Ky(e) {
  return ic(e)[0] || null;
}
function di(e, t = {}) {
  const n = Array.isArray(e) ? e : [], r = t.conversationId || null, a = t.callId || null;
  return n.map((o) => ({
    ...o,
    conversationId: o.conversationId ?? r,
    callId: o.callId ?? a
  }));
}
function vg(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  if (t.ok === !1) return [];
  const n = t.responseObject ?? t.data;
  return Array.isArray(n) ? n : [];
}
function hi(e, t) {
  if (!t) return [...e];
  const n = String(t.elevationId || "").trim();
  if (!n) return [...e];
  const r = { ...t, elevationId: n }, a = e.findIndex((i) => i.elevationId === n);
  if (a < 0) return [...e, r];
  const o = [...e];
  return o[a] = { ...o[a], ...r }, o;
}
function Gy(e, t) {
  const n = String(t || "").trim();
  return n ? e.filter((r) => r.elevationId !== n) : [...e];
}
function fi(e) {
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
const mi = Ua("nexus-chat-react");
function pi(e) {
  if (!e || typeof e != "object") return [];
  const t = e, n = t.responseObject ?? t.data ?? t;
  if (Array.isArray(n)) return n;
  if (n && typeof n == "object") {
    const r = n.items || n.assets;
    if (Array.isArray(r)) return r;
  }
  return [];
}
function _g(e) {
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
function xg({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: a }) {
  var M;
  const [o, i] = N([]), [l, c] = N("me"), [d, m] = N({ v: 1 }), [f, v] = N([]), [k, _] = N(null), [y, w] = N(null), [g, S] = N(null), [I, p] = N(!1), [b, A] = N(null), O = he(
    () => [{ kind: "me", id: "me", label: "Me" }, ...o],
    [o]
  ), j = se(async () => {
    if (n != null && n.send)
      try {
        const T = await n.send("anx.ai-agents.virtual-employees.list", {}), D = pi(T);
        i(
          D.map((Y) => {
            if (!Y || typeof Y != "object") return null;
            const G = Y, ue = String(G.id || G._id || G.virtualEmployeeId || "");
            if (!ue) return null;
            const ne = String(G.displayName || G.name || ue);
            return { kind: "agent", id: ue, label: ne };
          }).filter((Y) => !!Y)
        );
      } catch {
        i([]);
      }
  }, [n]), E = se(async () => {
    if (n != null && n.send) {
      _(null);
      try {
        const T = await n.send("anx.inference.avatar-assets.list", {}), D = pi(T).map(_g).filter((G) => !!G), Y = a || null;
        v(
          D.filter(
            (G) => G.visibility === "public" && G.validationStatus === "verified" ? !0 : Y != null && G.ownerId === Y
          )
        );
      } catch (T) {
        _(
          T instanceof Error ? T.message : "Avatar catalog unavailable (commands may not be deployed yet)."
        ), v([]);
      }
    }
  }, [n, a]);
  if (z(() => {
    e && (j(), E());
  }, [e, j, E]), z(() => {
    const T = mi.get(l) || { v: 1 };
    m(kr(T, { v: 1 })), w(null), S(null);
  }, [l]), !e) return null;
  const C = (T) => {
    m((D) => kr(D, { ...T, v: 1 }));
  }, R = async () => {
    if (d.vrmUrl && String(d.vrmUrl).startsWith("blob:")) {
      w("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    if (d.gestureManifestUrl && String(d.gestureManifestUrl).startsWith("blob:")) {
      w("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    p(!0), w(null), S(null);
    const T = { ...d, v: 1 };
    mi.set(l, T);
    const D = qi(T);
    try {
      if (!(n != null && n.send)) {
        S("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const Y = await n.send("anx.users.profile.update", {
          profile: D,
          ...D
        });
        if ((Y == null ? void 0 : Y.ok) === !1) {
          w(Y.message || "Profile update failed");
          return;
        }
      } else {
        const Y = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: D.presence,
          vrmUrl: D.vrmUrl,
          avatar3dUrl: D.avatar3dUrl,
          publicProfile: D
        });
        if ((Y == null ? void 0 : Y.ok) === !1) {
          w(Y.message || "Agent update failed");
          return;
        }
      }
      S("Saved");
    } catch (Y) {
      w(Y instanceof Error ? Y.message : String(Y));
    } finally {
      p(!1);
    }
  }, L = async (T) => {
    if (!(!T || !(n != null && n.send))) {
      A(null), p(!0);
      try {
        const D = await T.arrayBuffer(), Y = new Uint8Array(D);
        let G = "";
        for (let xe = 0; xe < Y.length; xe += 1) G += String.fromCharCode(Y[xe]);
        const ue = btoa(G), ne = T.name.toLowerCase(), J = ne.endsWith(".vrma") ? "vrma" : ne.endsWith(".vrm") ? "vrm" : void 0, ie = await n.send("anx.inference.avatar-assets.upload", {
          filename: T.name,
          mimeType: T.type || "application/octet-stream",
          dataBase64: ue,
          visibility: "private",
          license: "owner",
          ...J ? { kind: J } : {}
        });
        if ((ie == null ? void 0 : ie.ok) === !1) {
          A(ie.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const pe = ie.responseObject || ie.data, fe = pe && typeof pe.id == "string" ? pe.id : null;
        if (fe) {
          const xe = fi({
            id: fe,
            url: pe == null ? void 0 : pe.url,
            kind: (pe == null ? void 0 : pe.kind) || J,
            validationStatus: (pe == null ? void 0 : pe.validationStatus) || "pending_admin"
          });
          xe ? C(xe) : A("Upload did not return a catalog URL.");
        } else
          A("Upload did not return a catalog asset id.");
        await E();
      } catch (D) {
        A(
          D instanceof Error ? D.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        p(!1);
      }
    }
  }, $ = async (T, D) => {
    if (!(!(n != null && n.send) || !r)) {
      p(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: T,
          validationStatus: D
        }), await E();
      } catch (Y) {
        _(Y instanceof Error ? Y.message : "set-validation failed");
      } finally {
        p(!1);
      }
    }
  };
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__config-sheet",
      role: "dialog",
      "aria-label": "Chat config",
      onClick: (T) => T.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ s("strong", { children: "Config" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: t, children: "×" })
        ] }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__config-field", children: [
          "Subject",
          /* @__PURE__ */ s(
            "select",
            {
              className: "nexus-chat__input",
              value: l,
              onChange: (T) => c(T.target.value),
              children: O.map((T) => /* @__PURE__ */ s("option", { value: T.id, children: T.label }, T.id))
            }
          )
        ] }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__config-field", children: [
          "VRM URL",
          /* @__PURE__ */ s(
            "input",
            {
              className: "nexus-chat__input",
              value: d.vrmUrl || "",
              onChange: (T) => {
                const D = T.target.value || null;
                if (D != null && D.startsWith("blob:")) {
                  A("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                C({
                  vrmUrl: D,
                  vrmAssetId: null,
                  vrmValidationStatus: null
                });
              },
              placeholder: "https://… (no blob:)"
            }
          )
        ] }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__config-field", children: [
          "Gesture manifest URL",
          /* @__PURE__ */ s(
            "input",
            {
              className: "nexus-chat__input",
              value: d.gestureManifestUrl || "",
              onChange: (T) => {
                const D = T.target.value || null;
                if (D != null && D.startsWith("blob:")) {
                  A("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                C({
                  gestureManifestUrl: D,
                  gestureManifestAssetId: null,
                  gestureManifestValidationStatus: null
                });
              }
            }
          )
        ] }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__config-field", children: [
          "Default mood",
          /* @__PURE__ */ s(
            "input",
            {
              className: "nexus-chat__input",
              value: d.defaultMood || "",
              onChange: (T) => C({ defaultMood: T.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__config-field", children: [
          "Voice id",
          /* @__PURE__ */ s(
            "input",
            {
              className: "nexus-chat__input",
              value: d.voiceId || d.fishVoiceId || "",
              onChange: (T) => C({ voiceId: T.target.value || null, fishVoiceId: T.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__config-field nexus-chat__config-check", children: [
          /* @__PURE__ */ s(
            "input",
            {
              type: "checkbox",
              checked: ((M = d.settings) == null ? void 0 : M.lip_sync_enabled) !== !1,
              onChange: (T) => C({ settings: { ...d.settings, lip_sync_enabled: T.target.checked } })
            }
          ),
          "Lip-sync enabled"
        ] }),
        /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
          /* @__PURE__ */ s("h4", { children: "Avatar catalog" }),
          k ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: k }) : null,
          /* @__PURE__ */ s(
            "input",
            {
              type: "file",
              accept: ".vrm,.vrma,model/*,*/*",
              disabled: I || !n,
              onChange: (T) => {
                var D;
                return void L(((D = T.target.files) == null ? void 0 : D[0]) || null);
              }
            }
          ),
          b ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: b }) : null,
          /* @__PURE__ */ s("ul", { className: "nexus-chat__asset-list", children: f.map((T) => {
            var D, Y;
            return /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !T.url || T.url.startsWith("blob:"),
                  onClick: () => {
                    const G = fi(T);
                    G && C(G);
                  },
                  children: "Use"
                }
              ),
              gh(T) && T.url && !T.url.startsWith("blob:") ? /* @__PURE__ */ s(
                Ot,
                {
                  src: T.url,
                  assetId: T.id,
                  alt: "",
                  className: "nexus-chat__asset-thumb",
                  style: { width: 40, height: 40, objectFit: "cover", borderRadius: 6 }
                }
              ) : null,
              /* @__PURE__ */ u("div", { children: [
                /* @__PURE__ */ u("div", { children: [
                  T.kind || "asset",
                  " · ",
                  T.validationStatus || "—",
                  " · ",
                  T.visibility || "—"
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "owner ",
                  T.ownerId || "—",
                  " · license ",
                  T.license || "—"
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "clamav: ",
                  ((D = T.details) == null ? void 0 : D.clamav) == null ? "—" : JSON.stringify(T.details.clamav)
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "aiReview: ",
                  ((Y = T.details) == null ? void 0 : Y.aiReview) == null ? "null" : JSON.stringify(T.details.aiReview)
                ] })
              ] }),
              r ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: I,
                    onClick: () => void $(T.id, "verified"),
                    children: "Verify"
                  }
                ),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: I,
                    onClick: () => void $(T.id, "rejected"),
                    children: "Reject"
                  }
                )
              ] }) : null
            ] }, T.id);
          }) })
        ] }),
        /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            disabled: I,
            onClick: () => void R(),
            children: "Save presence"
          }
        ) }),
        y ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: y }) : null,
        g ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: g }) : null
      ]
    }
  ) });
}
function Ig({
  conversationId: e,
  title: t,
  store: n = Rt
}) {
  const r = Rr(e, n), a = r.speaking, o = r.autoVoice;
  if (!o && !a) return null;
  const i = a ? "Agent is speaking — click to stop" : o ? "Auto voice is on — click to turn off" : "Auto voice is off — click to turn on";
  return /* @__PURE__ */ s(
    "button",
    {
      type: "button",
      className: `nexus-chat__voice-icon${a ? " is-speaking" : ""}${o ? " is-on" : ""}`,
      title: t ?? i,
      "aria-label": i,
      "aria-pressed": o,
      onClick: (l) => {
        if (l.stopPropagation(), a) {
          n.cancelSpeech(e);
          return;
        }
        n.setAutoVoice(e, !o);
      },
      children: /* @__PURE__ */ s("span", { "aria-hidden": !0, children: a ? "🔊" : o ? "🔉" : "🔇" })
    }
  );
}
const Cg = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function kg(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const gi = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function Ng(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function yi(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return El(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const lc = "anx-chat-session-list:latest-only";
function wg(e = !1) {
  try {
    const t = localStorage.getItem(lc);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function Sg(e) {
  try {
    localStorage.setItem(lc, e ? "1" : "0");
  } catch {
  }
}
function bi(e) {
  const [t, n] = N("all"), [r, a] = N(""), [o, i] = N(!1), [l, c] = N(!1), [d, m] = N(() => wg(!1)), [f, v] = N({}), [k, _] = N(null), y = V(null), g = e.identities.filter((C) => !e.hiddenKeys.includes(C.key)).length > 1, S = he(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), I = (C) => {
    if (!C) return null;
    const R = e.identities.find((L) => L.orgId === C);
    return (R == null ? void 0 : R.label) || null;
  }, p = he(() => {
    const C = gi.find((R) => R.id === t);
    return C ? `Filter: ${C.label}` : "Filter";
  }, [t]), { rows: b, nestedByParent: A } = he(() => {
    const C = r.trim().toLowerCase(), { parents: R, children: L } = bm(e.rows), $ = /* @__PURE__ */ new Map();
    for (const T of R) {
      const D = ym(T, e.rows, {
        parentFocused: T.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      D.length && $.set(T.conversationId, D);
    }
    let M = [...R, ...L].filter((T) => cm(T, t)).filter((T) => !C || `${T.title} ${T.summary} ${T.agentName || ""}`.toLowerCase().includes(C) ? !0 : xn(T) ? !1 : ($.get(T.conversationId) || []).some(
      (Y) => `${Y.title} ${Y.summary}`.toLowerCase().includes(C)
    )).sort((T, D) => D.updatedAt - T.updatedAt);
    return d && (M = vm(M, { isActive: (T) => T.id === e.activeRowId })), { rows: M, nestedByParent: $ };
  }, [e.rows, e.activeRowId, t, r, d]), O = () => {
    i(!1), c(!1), _(null);
  };
  z(() => {
    const C = (R) => {
      const L = y.current;
      L && R.target instanceof Node && L.contains(R.target) || (O(), v(($) => Object.values($).some(Boolean) ? {} : $));
    };
    return document.addEventListener("pointerdown", C, !0), () => document.removeEventListener("pointerdown", C, !0);
  }, []);
  const j = () => {
    m((C) => (Sg(!C), !C));
  }, E = (C, R) => {
    R.preventDefault(), R.stopPropagation(), i(!1), c(!1), _({ row: C, x: R.clientX || 0, y: R.clientY || 0 });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__inbox", ref: y, children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ u("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ s("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ s(cf, { className: "nexus-chat__session-search-icon", size: 14 }),
        /* @__PURE__ */ s(
          "input",
          {
            value: r,
            type: "search",
            onChange: (C) => a(C.target.value),
            placeholder: "Search…",
            "aria-label": "Search conversations"
          }
        )
      ] }),
      /* @__PURE__ */ u("div", { className: "nexus-chat__session-menu", children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: `nexus-chat__session-icon-btn${o || t !== "all" ? " is-active" : ""}`,
            title: p,
            "aria-label": p,
            "aria-haspopup": "listbox",
            "aria-expanded": o,
            onClick: (C) => {
              C.stopPropagation(), c(!1), i((R) => !R);
            },
            children: /* @__PURE__ */ s(of, { size: 14 })
          }
        ),
        o ? /* @__PURE__ */ s("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: gi.map((C) => /* @__PURE__ */ s(
          "li",
          {
            role: "option",
            "aria-selected": t === C.id,
            className: `nexus-chat__session-dropdown-item${t === C.id ? " is-active" : ""}`,
            onClick: (R) => {
              R.stopPropagation(), n(C.id), i(!1);
            },
            children: C.label
          },
          C.id
        )) }) : null
      ] }),
      /* @__PURE__ */ u("div", { className: "nexus-chat__session-menu", children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__session-icon-btn nexus-chat__session-icon-btn--primary",
            title: "New conversation",
            "aria-label": "New conversation",
            "aria-haspopup": "menu",
            "aria-expanded": l,
            onClick: (C) => {
              C.stopPropagation(), i(!1), c((R) => !R);
            },
            children: /* @__PURE__ */ s(lf, { size: 15 })
          }
        ),
        l ? /* @__PURE__ */ u(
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
                  onClick: (C) => {
                    var R;
                    C.stopPropagation(), c(!1), (R = e.onNewConversation) == null || R.call(e, "new-agent");
                  },
                  children: "Message agent"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (C) => {
                    var R;
                    C.stopPropagation(), c(!1), (R = e.onNewConversation) == null || R.call(e, "new-dm");
                  },
                  children: "Direct message"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (C) => {
                    var R;
                    C.stopPropagation(), c(!1), (R = e.onNewConversation) == null || R.call(e, "new-group");
                  },
                  children: "New group"
                }
              )
            ]
          }
        ) : null
      ] })
    ] }),
    e.identities.length > 1 ? /* @__PURE__ */ s("div", { className: "nexus-chat__identity-row", role: "toolbar", "aria-label": "Identities", children: e.identities.map((C) => {
      const R = e.hiddenKeys.includes(C.key), L = xm(C, e.identityStatus), $ = El(L), M = Ng(C);
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${C.orgId ? "" : " nexus-chat__identity-chip--private"}${R ? " is-hidden" : ""}${$ ? " is-error" : ""}`,
          title: yi(C, R, L),
          "aria-label": yi(C, R, L),
          "aria-pressed": !R,
          onClick: (T) => {
            T.stopPropagation(), e.onToggleIdentity(C.key);
          },
          children: M ? /* @__PURE__ */ s(
            Ot,
            {
              src: M,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: fn(C.label) })
            }
          ) : /* @__PURE__ */ s("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: fn(C.label) }) })
        },
        C.key
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-quickbar", children: [
      /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: `nexus-chat__session-archive${e.archivedActive ? " is-active" : ""}`,
          onClick: (C) => {
            var R;
            C.stopPropagation(), (R = e.onOpenArchived) == null || R.call(e);
          },
          children: [
            /* @__PURE__ */ s(df, { size: 12 }),
            /* @__PURE__ */ s("span", { children: "Archive" })
          ]
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__session-latest${d ? " is-active" : ""}`,
          "aria-pressed": d,
          title: d ? "Showing the latest conversation per contact" : "Showing all conversations",
          onClick: (C) => {
            C.stopPropagation(), j();
          },
          children: "Latest"
        }
      )
    ] }),
    e.error ? /* @__PURE__ */ u("div", { className: "nexus-chat__banner", role: "alert", children: [
      /* @__PURE__ */ s("span", { children: e.error }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: e.onRetry, children: "Retry" })
    ] }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__inbox-list", role: "list", children: [
      e.loading && !b.length ? [0, 1, 2, 3].map((C) => /* @__PURE__ */ s("div", { className: "nexus-chat__skeleton" }, C)) : null,
      !e.loading && !b.length ? /* @__PURE__ */ s("p", { className: "nexus-chat__empty", children: "No conversations yet. Start a chat with an agent." }) : null,
      b.map((C) => {
        var Y;
        const R = Pa(C, e.highlightAgentId), L = gm(C, I(C.orgId)), $ = mm(C, e.activityConnectionStatus || "disconnected"), M = A.get(C.conversationId) || [], T = !!f[C.conversationId], D = M.filter((G) => G.streaming).length;
        return /* @__PURE__ */ u(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === C.id ? " is-active" : ""}${R ? " nexus-chat__session-row--highlight" : ""}${T ? " is-nest-open" : ""}`,
            "aria-current": R ? "true" : void 0,
            onClick: () => e.onOpen(C),
            onContextMenu: (G) => E(C, G),
            children: [
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
                Sa(C, g) ? /* @__PURE__ */ s(
                  Ot,
                  {
                    src: Sa(C, g) || "",
                    alt: ((Y = C.ownerAttribution) == null ? void 0 : Y.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-face", children: C.avatarUrl ? /* @__PURE__ */ s(
                    Ot,
                    {
                      src: C.avatarUrl,
                      alt: "",
                      fallback: fn(C.avatarName || C.title)
                    }
                  ) : /* @__PURE__ */ s("span", { className: "nexus-chat__session-initials", children: fn(C.avatarName || C.title) }) }),
                  /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${$}`,
                      title: pm($),
                      "aria-hidden": "true"
                    }
                  ),
                  C.kind === "agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--ai", children: "AI" }) : C.kind === "group" || C.kind === "room" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--group", children: "G" }) : null
                ] })
              ] }),
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-body", children: [
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-top", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-title", children: C.title }),
                  S.has(C.conversationId) ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--approval",
                      title: "Tool run awaiting approval",
                      children: "Approval"
                    }
                  ) : null,
                  C.streaming ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--streaming",
                      title: "Generating",
                      children: "…"
                    }
                  ) : null,
                  C.backgroundSubAgentCompleted && !M.length ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--done",
                      title: "Background subagent finished",
                      children: "Done"
                    }
                  ) : null,
                  C.unreadCount > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-unread", children: C.unreadCount }) : null,
                  /* @__PURE__ */ s(Ig, { conversationId: C.conversationId, title: `Voice: ${C.title}` })
                ] }),
                M.length || C.activeSubAgentCount || C.summary || L ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-subtitle", children: [
                  M.length ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${D ? " is-live" : ""}${T ? " is-open" : ""}`,
                      "aria-expanded": T,
                      title: D ? `${D} running · click to ${T ? "collapse" : "expand"}` : `Subagents · click to ${T ? "collapse" : "expand"}`,
                      onClick: (G) => {
                        G.stopPropagation(), v((ue) => ue[C.conversationId] ? {} : { [C.conversationId]: !0 });
                      },
                      children: [
                        D ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: D && D === M.length ? D === 1 ? "1 subagent" : `${D} subagents` : D ? `${D}/${M.length} subagents` : M.length === 1 ? "1 subagent" : `${M.length} subagents` }),
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: T ? "▾" : "▸" })
                      ]
                    }
                  ) : C.activeSubAgentCount ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: C.activeSubAgentCount === 1 ? "1 subagent" : `${C.activeSubAgentCount} subagents` })
                  ] }) : C.summary ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-subtitle-text", children: C.summary }) : null,
                  L && !M.length && !C.activeSubAgentCount ? /* @__PURE__ */ s("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${L.tone}`, children: L.text }) : null
                ] }) : null,
                T && M.length ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest", role: "list", onClick: (G) => G.stopPropagation(), children: M.map((G) => /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${G.id === e.activeRowId ? " is-active" : ""}${G.streaming ? " is-live" : ""}`,
                    title: G.title,
                    onClick: (ue) => {
                      ue.stopPropagation(), e.onOpen(G);
                    },
                    children: [
                      /* @__PURE__ */ s(
                        "span",
                        {
                          className: `nexus-chat__session-nest-dot${G.streaming ? " is-live" : " is-done"}`,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-name", children: G.title }),
                      G.streaming ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-meta", children: "live" }) : G.unreadCount ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-meta is-unread", children: G.unreadCount }) : null
                    ]
                  },
                  G.id
                )) }) : null
              ] }),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__session-kebab",
                  title: "Actions",
                  "aria-label": `Actions for ${C.title}`,
                  onClick: (G) => E(C, G),
                  children: /* @__PURE__ */ s(uf, { size: 14 })
                }
              )
            ]
          },
          C.id
        );
      })
    ] }),
    k ? /* @__PURE__ */ s(
      "div",
      {
        className: "nexus-chat__session-menu-root",
        role: "presentation",
        onClick: () => _(null),
        onContextMenu: (C) => {
          C.preventDefault(), _(null);
        },
        children: /* @__PURE__ */ s(
          "ul",
          {
            className: "nexus-chat__session-context",
            role: "menu",
            style: { top: k.y, left: k.x },
            children: kg(k.row).map((C) => /* @__PURE__ */ s(
              "li",
              {
                role: "menuitem",
                onClick: (R) => {
                  var L;
                  R.stopPropagation(), _(null), (L = e.onRowAction) == null || L.call(e, C, k.row);
                },
                children: Cg[C]
              },
              C
            ))
          }
        )
      }
    ) : null
  ] });
}
function vi(e) {
  return !e || e.type !== "agent" ? !1 : !!(e.scope === "org" || e.orgId);
}
function Ag(e, t) {
  const n = Array.isArray(e) ? e.filter(Boolean) : [];
  return t === "agent" ? n.filter((r) => r.type === "agent" || r.type === "asset_agent") : n.filter((r) => r.type === "user");
}
function _i(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => String(r.name || "").toLowerCase().includes(n)) : e;
}
function xi(e) {
  return e.filter((t) => t.contacts.length);
}
function Tg(e, t, n = "general") {
  if (t !== "agent")
    return [{ id: "people", label: null, contacts: e }];
  const r = e.filter((d) => d.type === "agent"), a = e.filter((d) => d.type === "asset_agent"), o = r.filter((d) => !vi(d)), i = r.filter((d) => vi(d)), l = a.filter((d) => d.relation !== "operator"), c = a.filter((d) => d.relation === "operator");
  return xi(n === "assets" ? [
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ] : [
    { id: "own_agents", label: "Own agents", contacts: o },
    { id: "org_agents", label: "Org agents", contacts: i },
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ]);
}
function Mg(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const r of e) {
    const a = String((r == null ? void 0 : r.id) || "").trim();
    !a || t.has(a) || (t.add(a), n.push(r));
  }
  return n;
}
function mn(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Eg(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of [e.id, e.virtualEmployeeId, e.agentId, e.assetId]) {
    const r = mn(n);
    r && t.add(r);
  }
  for (const n of e.aliases || []) {
    const r = mn(n);
    r && t.add(r);
  }
  return Array.from(t);
}
function Rg(e) {
  const t = /* @__PURE__ */ new Map();
  for (const l of e.grants) {
    const c = mn(l == null ? void 0 : l.clientId);
    if (!c) continue;
    const d = mn(l.clientName) || c;
    t.has(c) || t.set(c, d);
  }
  const n = /* @__PURE__ */ new Map();
  for (const l of e.contacts)
    if (!(l.type !== "agent" && l.type !== "asset_agent"))
      for (const c of Eg(l))
        n.has(c) || n.set(c, l);
  const r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const l of e.installs) {
    if ((l == null ? void 0 : l.enabled) === !1) continue;
    const c = mn(l == null ? void 0 : l.oauthClientId);
    if (!c) continue;
    const d = l.target && typeof l.target == "object" ? l.target : {}, m = mn(d.veId);
    if (!m) continue;
    const f = n.get(m);
    if (!f) continue;
    let v = r.get(c);
    v || (v = [], r.set(c, v), a.set(c, /* @__PURE__ */ new Set()));
    const k = String(f.id || "").trim();
    !k || a.get(c).has(k) || (a.get(c).add(k), v.push(f));
  }
  const o = [], i = /* @__PURE__ */ new Set([...t.keys(), ...r.keys()]);
  for (const l of i)
    o.push({
      clientId: l,
      label: t.get(l) || l,
      agents: r.get(l) || []
    });
  return o.sort((l, c) => !!l.agents.length != !!c.agents.length ? l.agents.length ? -1 : 1 : l.label.localeCompare(c.label)), o;
}
function Pg(e) {
  return e.filter((t) => t.agents.length > 0).map((t) => ({ id: `app:${t.clientId}`, label: t.label, contacts: t.agents }));
}
function Ii(e, t = Date.now()) {
  const n = Math.max(0, t - (Number.isFinite(e) ? e : t)), r = Math.floor(n / 6e4);
  if (r < 1) return "just now";
  if (r < 60) return `${r}m ago`;
  const a = Math.floor(r / 60);
  if (a < 24) return `${a}h ago`;
  const o = Math.floor(a / 24);
  if (o < 7) return `${o}d ago`;
  const i = Math.floor(o / 7);
  if (i < 5) return `${i}w ago`;
  const l = Math.floor(o / 30);
  return l < 12 ? `${l}mo ago` : `${Math.floor(o / 365)}y ago`;
}
function Ci(e) {
  return e === "agent" ? "Message agent" : "Direct message";
}
function ki(e, t) {
  return e !== "agent" ? "Search people…" : t === "assets" ? "Search assets…" : t === "apps" ? "Search app agents…" : "Search agents and assets…";
}
function Lg(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : t === "apps" ? "No app agents found" : "No agents found";
}
function Ug(e) {
  return String(e.id || "").trim();
}
function Ni(e) {
  const [t, n] = N(""), [r, a] = N(""), [o, i] = N("general"), [l, c] = N(!1);
  z(() => {
    e.open && (n(""), a(""), i("general"), c(!1));
  }, [e.open]), z(() => {
    if (!e.open) return;
    const _ = (y) => {
      y.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", _), () => document.removeEventListener("keydown", _);
  }, [e.open, e.onClose]);
  const d = he(() => {
    if (e.mode === "agent" && o === "apps")
      return Pg(e.apps || []).map((y) => ({
        ...y,
        contacts: _i(y.contacts, t)
      }));
    const _ = _i(
      Mg(Ag(e.contacts, e.mode)),
      t
    );
    return Tg(_, e.mode, o);
  }, [e.contacts, e.mode, e.apps, o, t]), m = he(
    () => d.reduce((_, y) => _ + y.contacts.length, 0),
    [d]
  ), f = he(
    () => new Set((e.resumableContactIds || []).map((_) => String(_ || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  if (!e.open) return null;
  const v = e.mode === "agent", k = (_) => e.onSelect({
    contact: _,
    name: r.trim(),
    forceNew: v ? !0 : l
  });
  return /* @__PURE__ */ u("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": Ci(e.mode), children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__picker-backdrop", onClick: e.onClose }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ u("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ s("strong", { children: Ci(e.mode) }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__picker-close", "aria-label": "Close", onClick: e.onClose, children: "×" })
      ] }),
      /* @__PURE__ */ u("div", { className: "nexus-chat__picker-body", children: [
        e.allowName ? /* @__PURE__ */ u("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ s("span", { children: "Name (optional)" }),
          /* @__PURE__ */ s(
            "input",
            {
              type: "text",
              value: r,
              maxLength: 200,
              autoComplete: "off",
              placeholder: "Name this conversation",
              onChange: (_) => a(_.target.value)
            }
          )
        ] }) : null,
        v ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-tabs", role: "tablist", children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": o === "general",
              className: `nexus-chat__picker-tab${o === "general" ? " is-active" : ""}`,
              onClick: () => i("general"),
              children: "General"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": o === "assets",
              className: `nexus-chat__picker-tab${o === "assets" ? " is-active" : ""}`,
              onClick: () => i("assets"),
              children: "Assets"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": o === "apps",
              className: `nexus-chat__picker-tab${o === "apps" ? " is-active" : ""}`,
              onClick: () => i("apps"),
              children: "Apps"
            }
          )
        ] }) : null,
        e.mode === "dm" ? /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
          /* @__PURE__ */ s(
            "input",
            {
              type: "checkbox",
              checked: l,
              onChange: (_) => c(_.target.checked)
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
            placeholder: ki(e.mode, o),
            "aria-label": ki(e.mode, o),
            onChange: (_) => n(_.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          d.map((_) => /* @__PURE__ */ u("li", { className: "nexus-chat__picker-group", children: [
            _.label ? /* @__PURE__ */ s("div", { className: "nexus-chat__picker-group-label", children: _.label }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__picker-group-list", children: _.contacts.map((y) => {
              var S;
              const w = Ug(y), g = v ? (S = e.lastByContactId) == null ? void 0 : S[w] : void 0;
              return /* @__PURE__ */ u("li", { className: "nexus-chat__picker-item", children: [
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": "false",
                    className: "nexus-chat__picker-row",
                    disabled: e.saving,
                    onClick: () => k(y),
                    children: [
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-avatar", children: y.avatarUrl ? /* @__PURE__ */ s(
                        Ot,
                        {
                          src: y.avatarUrl,
                          alt: "",
                          fallback: fn(y.name)
                        }
                      ) : fn(y.name) }),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-name", children: y.name }),
                      e.mode === "dm" && f.has(w) ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
                      y.type === "asset_agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Asset" }) : null
                    ]
                  }
                ),
                v ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-row-actions", children: [
                  g && e.onOpenLast ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__picker-row-action",
                      disabled: e.saving,
                      title: `Open the last conversation (${Ii(g.updatedAt)})`,
                      onClick: () => {
                        var I;
                        return (I = e.onOpenLast) == null ? void 0 : I.call(e, y);
                      },
                      children: [
                        "Open last · ",
                        Ii(g.updatedAt)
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
                      onClick: () => k(y),
                      children: "New Chat"
                    }
                  )
                ] }) : null
              ] }, y.id);
            }) })
          ] }, _.id)),
          m ? null : /* @__PURE__ */ s("li", { className: "nexus-chat__picker-empty", children: Lg(e.mode, o) })
        ] })
      ] })
    ] })
  ] });
}
function va(e, t) {
  if (!e || typeof e != "object") return [];
  const n = e;
  if (n.ok === !1) return [];
  const r = n.data && typeof n.data == "object" ? n.data : n.responseObject && typeof n.responseObject == "object" ? n.responseObject : n;
  for (const a of t) {
    const o = r[a];
    if (Array.isArray(o))
      return o.filter((i) => !!i && typeof i == "object");
  }
  return [];
}
async function $g(e, t) {
  const n = (i, l) => e.send(i, l).catch(() => null), [r, a, o] = await Promise.all([
    n("anx.oauth2.grants.list", { limit: 100 }),
    n("anx.oauth2.org.grants.list", { limit: 100 }),
    n("anx.ai-agents.app-installs.list", {})
  ]);
  return Rg({
    grants: [...va(r, ["items", "grants"]), ...va(a, ["items", "grants"])],
    installs: va(o, ["installs"]),
    contacts: t
  });
}
function Qa(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function Bg(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: Qa(t, n) };
  }).filter((t) => t.id);
}
function Dg(e) {
  return (e || []).filter((t) => t && t.type === "asset_agent").map((t) => {
    const n = String(t.assetId || ""), r = String(t.assetAgentKey || "");
    return {
      key: `asset_agent:${n}:${r}`,
      type: "asset_agent",
      id: n,
      assetAgentKey: r,
      label: Qa(t, r || n)
    };
  }).filter((t) => t.id && t.assetAgentKey);
}
function Og(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: Qa(t, t.id) })).filter((t) => t.id);
}
const Er = 30 * 24 * 3600, Fg = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(Er), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function jg(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : Er;
}
function qg(e) {
  const [t, n] = N(""), [r, a] = N([]), [o, i] = N([]), [l, c] = N([]), [d, m] = N(String(Er));
  z(() => {
    e.open && (n(""), a([]), i([]), c([]), m(String(Er)));
  }, [e.open]), z(() => {
    if (!e.open) return;
    const g = (S) => {
      S.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", g), () => document.removeEventListener("keydown", g);
  }, [e.open, e.onCancel]);
  const f = he(() => Bg(e.contacts), [e.contacts]), v = he(() => Dg(e.contacts), [e.contacts]), k = he(() => Og(e.contacts), [e.contacts]), _ = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const y = (g, S, I) => {
    S(g.includes(I) ? g.filter((p) => p !== I) : [...g, I]);
  }, w = () => {
    if (!_) return;
    const g = [
      ...r.map((I) => f.find((p) => p.key === I)).filter((I) => !!I).map((I) => ({ type: "agent", id: I.id, displayName: I.label })),
      ...o.map((I) => v.find((p) => p.key === I)).filter((I) => !!I).map((I) => ({
        type: "asset_agent",
        id: I.id,
        assetAgentKey: I.assetAgentKey,
        displayName: I.label
      }))
    ], S = l.map((I) => k.find((p) => p.key === I)).filter((I) => !!I).map((I) => ({ type: "user", id: I.id, displayName: I.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: g,
      participants: S,
      messageTtlSeconds: jg(d),
      createInviteForHumans: S.length > 0
    });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": "New group", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__picker-backdrop", onClick: e.onCancel }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ u("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ s("strong", { children: "New group" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__picker-close", "aria-label": "Close", onClick: e.onCancel, children: "×" })
      ] }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__picker-body", children: e.inviteToken ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-invite", children: [
        /* @__PURE__ */ s("p", { children: /* @__PURE__ */ s("strong", { children: "Room ready — invite code" }) }),
        /* @__PURE__ */ s("code", { children: e.inviteToken }),
        e.inviteExpiresAt ? /* @__PURE__ */ u("p", { className: "nexus-chat__picker-hint", children: [
          "Expires ",
          e.inviteExpiresAt
        ] }) : null,
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: e.onDone, children: "Done" })
      ] }) : /* @__PURE__ */ u(vt, { children: [
        /* @__PURE__ */ s("p", { className: "nexus-chat__picker-hint", children: "Create a group conversation and add agents, assets, and people." }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ s("span", { children: "Room name" }),
          /* @__PURE__ */ s(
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
        f.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: f.map((g) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: r.includes(g.key),
                onChange: () => y(r, a, g.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        v.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Asset agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: v.map((g) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: o.includes(g.key),
                onChange: () => y(o, i, g.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        k.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "People" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: k.map((g) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: l.includes(g.key),
                onChange: () => y(l, c, g.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        /* @__PURE__ */ u("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ s("span", { children: "Message retention" }),
          /* @__PURE__ */ s("select", { value: d, onChange: (g) => m(g.target.value), children: Fg.map((g) => /* @__PURE__ */ s("option", { value: g.value, children: g.label }, g.value)) })
        ] }),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("div", { className: "nexus-chat__picker-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: e.saving, onClick: e.onCancel, children: "Cancel" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: !_,
              onClick: w,
              children: e.saving ? "Creating…" : "Create"
            }
          )
        ] })
      ] }) })
    ] })
  ] });
}
async function Hg(e, t, n) {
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
  const { conversationId: r } = await Yt(e, t.id, t, { forceNew: !0 });
  return { conversationId: r, roomId: null };
}
const cc = 25;
async function Wg(e, t) {
  const n = String(t.id || "").trim();
  if (!n) return null;
  let r;
  try {
    r = await e.listRooms();
  } catch {
    return null;
  }
  const a = String(t.name || "").trim().toLowerCase(), o = r.filter((i) => String(i.type || "") === "dm").filter((i) => a ? (Array.isArray(i.participantNames) ? i.participantNames : []).some((c) => String(c || "").trim().toLowerCase() === a) : !0).slice(0, cc);
  for (const i of o)
    try {
      const l = await e.getRoom(i.id);
      if (((l == null ? void 0 : l.participants) || []).some(
        (d) => String((d == null ? void 0 : d.id) || "").trim() === n
      )) return i.id;
    } catch {
    }
  return null;
}
async function zg(e) {
  let t;
  try {
    t = await e.listRooms();
  } catch {
    return [];
  }
  const n = t.filter((a) => String(a.type || "") === "dm").slice(0, cc), r = /* @__PURE__ */ new Set();
  for (const a of n)
    try {
      const o = await e.getRoom(a.id);
      for (const i of (o == null ? void 0 : o.participants) || []) {
        if ((i == null ? void 0 : i.type) !== "user") continue;
        const l = String(i.id || "").trim();
        l && r.add(l);
      }
    } catch {
    }
  return Array.from(r);
}
async function Vg(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const o = await Wg(e, t);
    if (o)
      return r && await e.updateRoom({ roomId: o, name: r }).catch(() => {
      }), e.rehydrateTurns([], { roomId: o, detachStream: !0 }), await e.streamInit({ roomId: o }), { roomId: o, resumed: !0 };
  }
  const { roomId: a } = await e.createRoom({
    title: r,
    type: "dm",
    participants: [{ type: "user", id: t.id, displayName: t.name }]
  });
  return r && await e.updateRoom({ roomId: a, name: r }).catch(() => {
  }), e.rehydrateTurns([], { roomId: a, detachStream: !0 }), await e.streamInit({ roomId: a }), { roomId: a, resumed: !1 };
}
async function Kg(e, t) {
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
const Gg = 0.125, Yg = -2, Jg = 3, uc = "anx-chat-text-scale-delta";
function gn(e) {
  return Number.isFinite(e) ? Math.max(Yg, Math.min(Jg, Math.round(e))) : 0;
}
function Xg(e) {
  return 1 + gn(e) * Gg;
}
function Qg(e, t = "14px") {
  const n = gn(e);
  return n === 0 ? null : `calc(${t} * ${Xg(n)})`;
}
function Zg(e = 0) {
  try {
    const t = localStorage.getItem(uc);
    return t == null ? gn(e) : gn(Number(t));
  } catch {
    return gn(e);
  }
}
function ey(e) {
  try {
    localStorage.setItem(uc, String(gn(e)));
  } catch {
  }
}
function ty(e, t) {
  if (!e) return;
  const n = Qg(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function ny(e) {
  var l, c;
  const t = !!((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) != null && c.trim()), n = od({
    conversationList: e.conversationList,
    lockedAgent: e.lockedAgent
  }), r = n === "sidebar", a = e.contacts === !0 && r, o = e.groups === !0 && r && !t;
  return {
    showContactsSidebar: a,
    showContactsTab: a,
    showRoomsTab: o,
    showNewDm: a && !t,
    showContactSheet: a && !t,
    showSidebar: a || o,
    conversationList: n,
    showConversationList: n === "drawer" || a || o,
    showConversationDrawer: n === "drawer",
    highlightAgentId: id(e.highlightAgentId)
  };
}
function wi({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const a = ld({ runs: e, ledger: t });
  return a.items.length ? /* @__PURE__ */ u(
    "div",
    {
      className: n,
      "data-nexus-surface": "working-on",
      role: "region",
      "aria-label": "Working on",
      style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", fontSize: 12 },
      children: [
        /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted)" }, children: a.headline }),
        a.items.map((o) => /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: `nexus-chat__chip${o.needsUser ? " nexus-chat__chip--warn" : ""}`,
            title: o.status,
            onClick: r ? () => r({ id: o.id, kind: o.kind }) : void 0,
            style: { padding: "1px 8px", cursor: r ? "pointer" : "default" },
            children: [
              o.kind === "run" ? "⏳ " : "• ",
              o.label
            ]
          },
          `${o.kind}:${o.id}`
        ))
      ]
    }
  ) : /* @__PURE__ */ s("div", { className: n, "data-nexus-surface": "working-on", hidden: !0 });
}
function Si({
  className: e,
  compact: t,
  ...n
}) {
  const r = Hi(n);
  return t ? /* @__PURE__ */ u(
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
  ) : /* @__PURE__ */ u(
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
        r.sections.map((a) => /* @__PURE__ */ u("div", { style: { marginBottom: 6 }, children: [
          /* @__PURE__ */ u("div", { style: { fontSize: 12, opacity: 0.7 }, children: [
            a.label,
            a.masked ? " (masked)" : ""
          ] }),
          /* @__PURE__ */ s("div", { style: { display: "flex", flexWrap: "wrap", gap: 4 }, children: a.items.map((o, i) => /* @__PURE__ */ s(
            "span",
            {
              className: "nexus-chat__chip",
              style: { padding: "1px 6px" },
              children: o
            },
            `${a.key}:${i}`
          )) })
        ] }, a.key)),
        /* @__PURE__ */ u("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 6 }, children: [
          "Approvals: ",
          r.approvalMode === "auto" ? "automatic" : "ask me per command"
        ] })
      ]
    }
  );
}
function ry(e) {
  var r, a, o;
  const t = (a = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && a.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? dd(t, e.contactName) : ((o = e.contactName) == null ? void 0 : o.trim()) || "Nexus Chat",
    avatarUrl: ud((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: cd({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function ay(e) {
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
const Ai = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], sy = {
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
function oy(e) {
  const t = sy[e];
  return t || e.replace(/_/g, " ").replace(/\b\w/g, (n) => n.toUpperCase());
}
function Ti(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? null : e;
}
function Mi(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function dc(e) {
  const t = Ti(e.snapshot), r = (Array.isArray(t == null ? void 0 : t.categories) ? t.categories : []).map((m) => Ti(m)).filter((m) => !!m).map((m) => ({
    category: String(m.category || "other"),
    tokens: Mi(m.tokens) ?? 0,
    pct: Mi(m.pct) ?? 0
  })).filter((m) => m.tokens > 0 || m.pct > 0);
  let a = 25;
  const o = r.map((m, f) => {
    const v = Math.max(0, Math.min(100, Math.round(m.pct))), k = {
      category: m.category,
      label: oy(m.category),
      pct: v,
      color: Ai[f % Ai.length] || "#aaaaaa",
      offset: a
    };
    return a -= v, k;
  }), i = hd({
    snapshot: t ?? null,
    tokensUsed: e.tokensUsed ?? null,
    maxContextTokens: e.maxContextTokens ?? null
  }), l = i.pct, c = i.label, d = (t == null ? void 0 : t.measured) !== !1 && Array.isArray(t == null ? void 0 : t.categories);
  return { pct: l, tokenLabel: c, slices: o, measured: d };
}
function Ra({ model: e }) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__donut-wrap", children: [
    /* @__PURE__ */ u("svg", { viewBox: "0 0 42 42", className: "nexus-chat__donut", "aria-hidden": "true", children: [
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
    /* @__PURE__ */ u("div", { className: "nexus-chat__donut-center", children: [
      /* @__PURE__ */ s("div", { className: "nexus-chat__donut-pct", children: e.pct == null ? "" : `${e.pct}%` }),
      e.tokenLabel && e.tokenLabel !== "—" ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.tokenLabel }) : null
    ] }),
    e.measured ? null : /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Context lanes are not measured for this thread yet." })
  ] });
}
function iy({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, a] = N(!1), [o, i] = N(!1), [l, c] = N(null), d = e == null ? void 0 : e.usage, m = n ?? (e == null ? void 0 : e.conversationId) ?? null, f = !!(m && !(e != null && e.roomId) && (t != null && t.compactConversation)), v = dc({
    snapshot: d == null ? void 0 : d.contextSnapshot,
    tokensUsed: d == null ? void 0 : d.tokensUsed,
    maxContextTokens: d == null ? void 0 : d.maxContextTokens
  }), k = $a(d), _ = () => {
    !m || !t || (i(!0), c(null), t.compactConversation({ conversationId: m }).catch((y) => c(y instanceof Error ? y.message : "Compact failed")).finally(() => i(!1)));
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__column-meters", children: [
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__meter",
        "data-nexus-context": "",
        "aria-label": `Context ${v.pct == null ? "—" : `${v.pct}%`}`,
        title: "Context usage and prompt-cache hit rate",
        onClick: () => a(!0),
        children: /* @__PURE__ */ s(pn, { usage: d, compact: !0 })
      }
    ),
    r ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => a(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (y) => y.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => a(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Ra, { model: v }),
          v.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: v.slices.map((y) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: y.color } }),
              y.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              y.pct,
              "%"
            ] })
          ] }, y.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: v.tokenLabel }),
          k.hasAny ? /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(pn, { usage: d }) }) : null,
          f ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: o,
              onClick: _,
              children: o ? "Compacting…" : "Compact"
            }
          ) }) : null,
          l ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: l }) : null
        ]
      }
    ) }) : null
  ] });
}
function hc({
  levels: e,
  value: t,
  onChange: n
}) {
  if (e && !e.length) return null;
  const r = il(e), a = ll(t, e), o = Math.max(0, r.indexOf(a));
  return /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning-head", children: [
      /* @__PURE__ */ s("span", { children: "Reasoning" }),
      /* @__PURE__ */ s("span", { "data-nexus-reasoning": "", children: xr(a) })
    ] }),
    /* @__PURE__ */ s(
      "input",
      {
        type: "range",
        min: 0,
        max: Math.max(0, r.length - 1),
        step: 1,
        value: o,
        "aria-label": "Reasoning effort",
        "aria-valuemin": 0,
        "aria-valuemax": Math.max(0, r.length - 1),
        "aria-valuenow": o,
        "aria-valuetext": xr(a),
        "data-nexus-reasoning": "",
        onChange: (i) => {
          const l = r[Number(i.target.value)];
          l && n(l);
        }
      }
    ),
    /* @__PURE__ */ s("div", { className: "nexus-chat__reasoning-stops", children: r.map((i) => /* @__PURE__ */ s("span", { className: i === a ? "is-active" : void 0, children: xr(i) }, i)) })
  ] });
}
const Ei = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function _a(e) {
  const t = e.trim();
  if (!t || Ei.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || Ei.test(r) ? null : r;
}
function ly(e) {
  const t = _a(e.label || "");
  if (t) return t;
  const n = _a(e.externalModelId || "");
  return n || _a(e.id || "");
}
function cy(e) {
  const t = Or(Fr(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function uy(e) {
  if (!e) return null;
  const t = {
    name: ly(e),
    author: cy(e),
    price: Ja(e),
    intel: Xa(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function dy(e, t, n) {
  const r = String(t || "").trim();
  if (r) {
    const o = e.find((i) => i.id === r || i.modelRef === r);
    if (o) return o;
  }
  const a = String(n || "").trim().toLowerCase();
  return a && e.find((o) => {
    const i = [o.id, o.modelRef, o.externalModelId, o.label].map((l) => String(l || "").trim().toLowerCase()).filter(Boolean);
    return i.includes(a) ? !0 : i.some((l) => l.endsWith(`/${a}`) || a.endsWith(`/${l}`));
  }) || null;
}
function hy(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function fy(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function my({
  panel: e,
  models: t,
  modelsLoading: n,
  selectedModelId: r,
  onSelectModel: a,
  reasoningLevels: o,
  reasoningEffort: i,
  onReasoningEffort: l,
  unavailable: c,
  nexusLogin: d,
  variant: m = "bar",
  effectiveModel: f = null,
  modelsError: v = null,
  chat: k = null,
  conversationId: _ = null
}) {
  const [y, w] = N(!1), [g, S] = N(!1), [I, p] = N(null), b = e == null ? void 0 : e.usage, A = _ ?? (e == null ? void 0 : e.conversationId) ?? null, O = !!(A && !(e != null && e.roomId) && (k != null && k.compactConversation)), j = () => {
    !A || !k || (S(!0), p(null), k.compactConversation({ conversationId: A }).catch((M) => p(M instanceof Error ? M.message : "Compact failed")).finally(() => S(!1)));
  }, E = dc({
    snapshot: b == null ? void 0 : b.contextSnapshot,
    tokensUsed: b == null ? void 0 : b.tokensUsed,
    maxContextTokens: b == null ? void 0 : b.maxContextTokens
  }), C = t.length ? uy(f ?? null) : null, R = fy(E), L = $a(b), $ = hy({
    modelsError: v,
    modelCount: t.length,
    loading: n
  });
  return m === "advanced" ? /* @__PURE__ */ u("details", { className: "nexus-chat__advanced", open: void 0, children: [
    /* @__PURE__ */ s("summary", { children: "Advanced" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__advanced-body", children: [
      c ? d : null,
      /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(
        Tr,
        {
          models: t,
          value: r,
          loading: n,
          onChange: a
        }
      ) }),
      /* @__PURE__ */ s(
        hc,
        {
          levels: o,
          value: i,
          onChange: l
        }
      ),
      $ ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: v ? "alert" : void 0, children: $ }) : null,
      C ? /* @__PURE__ */ u("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        C.name ? /* @__PURE__ */ s("strong", { children: C.name }) : null,
        C.author ? /* @__PURE__ */ s("span", { children: C.author }) : null,
        C.price ? /* @__PURE__ */ s("span", { title: "Catalog price", children: C.price }) : null,
        C.intel ? /* @__PURE__ */ s("span", { title: "Intelligence score", children: C.intel }) : null
      ] }) : null,
      R ? /* @__PURE__ */ u("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ s(Ra, { model: E }),
        E.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: E.slices.map((M) => /* @__PURE__ */ u("li", { children: [
          /* @__PURE__ */ u("span", { children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: M.color } }),
            M.label
          ] }),
          /* @__PURE__ */ u("span", { children: [
            M.pct,
            "%"
          ] })
        ] }, M.category)) }) : E.tokenLabel && E.tokenLabel !== "—" ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: E.tokenLabel }) : null
      ] }) : null,
      L.hasAny ? /* @__PURE__ */ s("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ s(pn, { usage: b }) }) : null
    ] })
  ] }) : c ? d ? /* @__PURE__ */ s("div", { className: "nexus-chat__usage", "data-nexus-surface": "nexus-login", children: d }) : null : /* @__PURE__ */ u("div", { className: "nexus-chat__usage", children: [
    /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(Tr, { models: t, value: r, loading: n, onChange: a }) }),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__usage-bars-btn",
        "data-nexus-context": "",
        title: "Context usage and prompt-cache hit rate",
        onClick: () => w(!0),
        children: /* @__PURE__ */ s(pn, { usage: b, compact: !0 })
      }
    ),
    y ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => w(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (M) => M.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => w(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Ra, { model: E }),
          E.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: E.slices.map((M) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: M.color } }),
              M.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              M.pct,
              "%"
            ] })
          ] }, M.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: E.tokenLabel }),
          /* @__PURE__ */ s(pn, { usage: b }),
          O ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: g,
              onClick: j,
              children: g ? "Compacting…" : "Compact"
            }
          ) }) : null,
          I ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: I }) : null
        ]
      }
    ) }) : null
  ] });
}
function py(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function gy(e) {
  var l, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((d) => d.token && !t.has(d.key)), r = ((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) == null ? void 0 : c.trim()) || "", a = e.status || "active", o = [], i = [];
  return await Promise.all(
    n.map(async (d) => {
      try {
        const m = py(
          await e.send(d, "anx.communicate.conversations.list", { limit: 50, status: a })
        ), f = im(m, ["conversations", "items", "rows"]);
        for (const v of f) {
          if (!v || typeof v != "object") continue;
          const k = Ml(v, {
            key: d.key,
            label: d.label,
            logo: _m(d),
            orgId: d.orgId
          });
          k && (r && !Rl([k], r).length || i.push(k));
        }
      } catch (m) {
        o.push(`${d.label}: ${m instanceof Error ? m.message : "Could not load conversations"}`);
      }
    })
  ), { rows: Ll(i), errors: o };
}
function yy(e) {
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
function by(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  return t.data && typeof t.data == "object" ? t.data : t.responseObject && typeof t.responseObject == "object" ? t.responseObject : t;
}
function Ri(e) {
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
function vy(e) {
  return Array.isArray(e.messages) ? e.messages : Array.isArray(e.turns) ? e.turns : [];
}
async function Pi(e) {
  const { chat: t, client: n, conversationId: r } = e;
  if (typeof t.loadThreadHistory == "function")
    try {
      const o = await t.loadThreadHistory(r, { limit: e.limit });
      if (o.fetched > 0 || o.fromCache)
        return {
          turnCount: o.fetched,
          via: o.fromCache ? "cache" : "list",
          fromCache: o.fromCache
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
    return t.rehydrateTurns(Ri(a), { conversationId: r, detachStream: !0 }), { turnCount: a.length, via: "list" };
  if (n && e.expectsContent)
    try {
      const o = await n.send("anx.communicate.conversations.get", { conversationId: r });
      if (!(o && typeof o == "object" && "ok" in o && o.ok === !1)) {
        const l = vy(by(o));
        if (l.length)
          return t.rehydrateTurns(Ri(l), { conversationId: r, detachStream: !0 }), { turnCount: l.length, via: "get" };
      }
    } catch {
    }
  return t.rehydrateTurns([], { conversationId: r, detachStream: !0 }), { turnCount: 0, via: "none" };
}
function Li(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = t.details && typeof t.details == "object" ? t.details : {}, r = typeof t.grantId == "string" && t.grantId || typeof n.grantId == "string" && n.grantId || null, o = (t.resource && typeof t.resource == "object" ? t.resource : n.resource) || {}, i = Array.isArray(t.parents) ? t.parents : Array.isArray(n.parents) ? n.parents : [], l = [
    {
      kind: String(o.kind || "unknown"),
      id: String(o.id || ""),
      label: String(o.name || o.id || "This resource"),
      isLeaf: !0
    },
    ...i.filter((c) => !!c && typeof c == "object").map((c) => ({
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
const _y = [];
function xy({
  chat: e,
  createOptions: t,
  client: n,
  theme: r,
  themeMode: a,
  slots: o,
  homeLayout: i,
  homeApplets: l,
  homeWidgets: c,
  homeCache: d,
  homePublicFilesBaseUrl: m,
  homePortalBaseUrl: f,
  notificationsEnabled: v,
  onToggleNotifications: k,
  onConfigureNotifications: _,
  onHomeOpenUrl: y,
  onHomeOpenWidget: w,
  onHomeActionPerformed: g,
  openFileRequest: S,
  onHomeInstallApp: I,
  onHomeGrant: p,
  features: b,
  collapsed: A,
  className: O,
  layout: j = "app",
  onPostToHost: E,
  onInboxEvent: C,
  locale: R,
  isAdmin: L,
  currentUserId: $,
  identities: M = _y,
  agentTarget: T = null,
  lockedAgent: D = null,
  highlightAgentId: Y = null,
  conversationList: G,
  pageContext: ue = null,
  tools: ne,
  clientTools: J = null,
  pageTools: ie = null,
  dataAccessTransport: pe = "command",
  openQuestion: fe = null,
  activePlan: xe = null,
  onQuestionAnswered: Pe,
  voiceInterruptPolicy: le = "skip_current",
  voiceIdleTimeoutMs: nt,
  speakFallback: Q = null,
  chunkingConfig: _e = null,
  onError: Ae,
  displayName: je,
  avatarUrl: Ve,
  fallbackTransport: rt = null,
  nexusUnavailable: W = !1,
  nexusLogin: ye = null,
  modelPickerFilter: Ce,
  permissionSummary: Le = null,
  workingOnLedger: De,
  onChatReady: ke,
  grantUrl: Te,
  onOpenVoiceSettings: _t,
  voiceCostMinor: Xt = null,
  voiceCostCurrency: xt = null
}) {
  var Vs, Ks, Gs, Ys, Js, Xs, Qs, Zs, eo, to, no, ro, ao;
  const Ke = V(null), Lt = V(Ae), mt = V(() => {
  });
  Lt.current = Ae;
  const St = V(ke);
  St.current = ke;
  const Ge = V(null), Me = V(""), $e = he(
    () => Kd(b),
    [
      b == null ? void 0 : b.contacts,
      b == null ? void 0 : b.groups,
      b == null ? void 0 : b.aiGroups,
      b == null ? void 0 : b.userDatabases,
      b == null ? void 0 : b.modelPicker,
      b == null ? void 0 : b.modelPricing,
      b == null ? void 0 : b.publicEdgeBadges,
      b == null ? void 0 : b.agentContextDetails,
      b == null ? void 0 : b.agentApprovals,
      b == null ? void 0 : b.encryptionModes,
      b == null ? void 0 : b.spendLimits,
      b == null ? void 0 : b.calls,
      b == null ? void 0 : b.adminPanels
    ]
  ), on = V(rt);
  on.current = rt;
  const At = V(ne);
  At.current = ne;
  const Ut = V(J);
  Ut.current = J;
  const Tt = V(ie);
  Tt.current = ie;
  const Ft = V(Ce);
  Ft.current = Ce;
  const we = he(() => {
    const h = D ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!h) return null;
    const x = Ve !== void 0 ? Ve || void 0 : h.avatarUrl;
    return fd({
      ...h,
      displayName: je || h.displayName,
      avatarUrl: x
    });
  }, [
    D == null ? void 0 : D.virtualEmployeeId,
    D == null ? void 0 : D.displayName,
    D == null ? void 0 : D.avatarUrl,
    (Vs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Vs.virtualEmployeeId,
    (Ks = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Ks.displayName,
    (Gs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Gs.avatarUrl,
    e,
    je,
    Ve
  ]), re = he(
    () => ny({
      contacts: $e.contacts,
      groups: $e.groups,
      lockedAgent: we,
      conversationList: G,
      highlightAgentId: Y
    }),
    [$e.contacts, $e.groups, we, G, Y]
  ), Se = V({}), jt = V({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), q = he(() => {
    var P, Z;
    if (e) return e;
    const h = n || (t == null ? void 0 : t.client);
    if (!h)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const x = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (B) => {
        var te, oe, Ie, Be;
        (oe = (te = t == null ? void 0 : t.hooks) == null ? void 0 : te.onScaRequired) == null || oe.call(te, B), (Be = (Ie = Se.current).onScaRequired) == null || Be.call(Ie, B);
      },
      onDataAccessApproval: (B) => {
        var te, oe, Ie, Be;
        (oe = (te = t == null ? void 0 : t.hooks) == null ? void 0 : te.onDataAccessApproval) == null || oe.call(te, B), (Be = (Ie = Se.current).onDataAccessApproval) == null || Be.call(Ie, B);
      },
      onPermissionElevationRequired: (B) => {
        var te, oe, Ie, Be;
        (oe = (te = t == null ? void 0 : t.hooks) == null ? void 0 : te.onPermissionElevationRequired) == null || oe.call(te, B), (Be = (Ie = Se.current).onPermissionElevationRequired) == null || Be.call(Ie, B);
      },
      onClientToolRequest: async (B) => {
        var te, oe, Ie, Be;
        await ((oe = (te = t == null ? void 0 : t.hooks) == null ? void 0 : te.onClientToolRequest) == null ? void 0 : oe.call(te, B)), await ((Be = (Ie = Se.current).onClientToolRequest) == null ? void 0 : Be.call(Ie, B));
      },
      onPendingPause: (B) => {
        var te, oe, Ie, Be;
        (oe = (te = t == null ? void 0 : t.hooks) == null ? void 0 : te.onPendingPause) == null || oe.call(te, B), (Be = (Ie = Se.current).onPendingPause) == null || Be.call(Ie, B);
      },
      onModeChanged: (B) => {
        var te, oe, Ie, Be;
        (oe = (te = t == null ? void 0 : t.hooks) == null ? void 0 : te.onModeChanged) == null || oe.call(te, B), (Be = (Ie = Se.current).onModeChanged) == null || Be.call(Ie, B);
      },
      onError: (B) => {
        var Be, hn, fr;
        (hn = (Be = t == null ? void 0 : t.hooks) == null ? void 0 : Be.onError) == null || hn.call(Be, B);
        const te = ay(B), oe = jt.current, Ie = kd({
          current: oe.sessionError,
          message: te.message,
          code: te.code,
          presence: oe.presence,
          nexusReplyDelivered: oe.nexusReplyDelivered
        });
        oe.sessionError = Ie, mt.current(Ie), (fr = Lt.current) == null || fr.call(Lt, te);
      }
    };
    return md({
      ...t,
      client: h,
      hooks: x,
      features: { ...t == null ? void 0 : t.features, ...Gd($e) },
      lockedAgent: we ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: rt,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (P = At.current) != null && P.length ? At.current : t == null ? void 0 : t.tools,
      clientTools: (Z = Ut.current) != null && Z.length ? Ut.current : t == null ? void 0 : t.clientTools,
      pageTools: Tt.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, $e, we, rt]);
  z(() => {
    q.setHostPageContext(ue ?? null);
  }, [q, ue]), z(() => {
    var h;
    (h = St.current) == null || h.call(St, q);
  }, [q]), z(() => {
    mh(q, Tt.current ?? null);
  }, [q, ie]), z(() => {
    hh(q, At.current);
  }, [q, ne]), z(() => {
    fh(q, Ut.current);
  }, [q, J]);
  const ee = n || (t == null ? void 0 : t.client), It = V(q);
  It.current = q;
  const $t = V(ee);
  $t.current = ee;
  const ut = V(null), [Mt, pt] = N(pd());
  z(() => {
    if (!ee || !T) return;
    let h = !1;
    return gd(ee).resolve(T).then((P) => {
      h || pt((Z) => yd(Z, P.data));
    }).catch((P) => {
      const Z = P && typeof P == "object" && "code" in P ? String(P.code) : "", B = P && typeof P == "object" && "httpStatus" in P ? Number(P.httpStatus) : void 0, te = P && typeof P == "object" && "switchOffer" in P ? P.switchOffer : null;
      h || pt((oe) => bd(oe, { httpStatus: B, code: Z, switchOffer: te }));
    }), () => {
      h = !0;
    };
  }, [ee, T]);
  const { state: de, panel: H } = Jd(q), U = de.pendingPause ?? null, [K, X] = N("none"), [me, ge] = N(!1), [Oe, Ye] = N(!1), [ot, it] = N(!1), [Ct, Qe] = N(!1), [lt, Je] = N(!1), [ln, gt] = N(null), [kt, Qt] = N(null), [cn, In] = N([]), [Za, Cn] = N([]), [On, Fn] = N(null), [F, ae] = N("chat"), [be, Ee] = N(!1), [qe, yt] = N(R || "en"), [Xe, qt] = N(r), [mc, es] = N([]), [ts, Nt] = N(null), [jn, kn] = N([]), [ns, qn] = N(!1), [Hn, rs] = N([]), [un, Nn] = N(null), [He, as] = N(null), [wn, ss] = N(!1), [Wn, pc] = N(() => Zg(0)), [Ht, jr] = N("background"), [gc, os] = N(!1), [We, qr] = N([]), is = V([]);
  is.current = We;
  const [Hr, zn] = N(null), [yc, Wr] = N(null), [bc, Vn] = N([]), [Sn, zr] = N(!1), [at, Wt] = N(null);
  z(() => {
    if (!at || We.some((x) => x.id === at)) return;
    const h = We.find((x) => x.modelRef === at);
    h && Wt(h.id);
  }, [We, at]);
  const [ls, Kn] = N("xhigh"), [cs, us] = N([]), [ds, Gn] = N(null), [vc, Yn] = N(null), [_c, hs] = N(!1), [xc, Jn] = N(null), [Ic, Vr] = N(!1), [Cc, fs] = N(!1), [Xn, Kr] = N(!1), [An, dn] = N(!1), [Et, ms] = N(null), [ps, kc] = N(!0), [Qn, Zn] = N(null), [er, tr] = N(null), [gs, Tn] = N([]), [ys, Nc] = N(
    null
  ), [Mn, bs] = N(null);
  mt.current = bs;
  const vs = se((h) => {
    if (Ge.current = h, !h || !Me.current) return;
    const x = Me.current;
    Me.current = "", h(x);
  }, []), _s = se((h) => {
    const x = Ge.current;
    if (x) {
      x(h);
      return;
    }
    Me.current = Xi(Me.current, h);
  }, []), Zt = (H == null ? void 0 : H.contactId) || de.selectedAgentId, en = he(() => {
    const h = Pl(jn, de.contacts);
    return re.conversationList !== "drawer" || !we ? h : Rl(h, we.virtualEmployeeId);
  }, [jn, de.contacts, re.conversationList, we]), Fe = en.find((h) => h.id === un) || null, xs = he(() => {
    var B;
    const h = /* @__PURE__ */ new Set(), x = (B = H == null ? void 0 : H.turns) != null && B.length ? H.turns : de.turns;
    for (const te of x)
      for (const oe of te.toolEvents || [])
        if (oe.status === "needs_approval") {
          const Ie = String(te.conversationId || "");
          Ie && h.add(Ie);
        }
    const P = (H == null ? void 0 : H.conversationId) || de.conversationId || "";
    return h.size || !P ? Array.from(h) : x.some(
      (te) => (te.toolEvents || []).some((oe) => oe.status === "needs_approval")
    ) ? [P] : [];
  }, [H == null ? void 0 : H.turns, H == null ? void 0 : H.conversationId, de.turns, de.conversationId]), nr = Pn(de.contacts, Zt || (Fe == null ? void 0 : Fe.contactId) || "") || null, Re = nr || (Fe ? {
    id: Fe.contactId || Fe.conversationId,
    name: Fe.title,
    type: Fe.kind === "agent" ? "agent" : Fe.kind === "human" ? "user" : "group",
    avatarUrl: Fe.avatarUrl,
    agentId: Fe.kind === "agent" ? Fe.contactId : null
  } : null), Is = Pn(de.contacts, On || "") || null, ce = (H == null ? void 0 : H.conversationId) || de.conversationId, Gr = $e.homeDashboard !== !1 && j !== "column", wc = Gr && !A && (me || !ce && !He), Yr = V(null), Sc = he(() => d || (t != null && t.cacheAdapter ? po(t.cacheAdapter) : (Yr.current || (Yr.current = po(new vd())), Yr.current)), [d, t == null ? void 0 : t.cacheAdapter]), ct = he(() => M.find((h) => h.key === (Fe == null ? void 0 : Fe.identityKey)) || M.find((h) => h.token) || null, [M, Fe == null ? void 0 : Fe.identityKey]), tn = he(
    () => {
      const h = (ct == null ? void 0 : ct.userId) || $ || void 0, x = (ct == null ? void 0 : ct.orgId) || void 0;
      return {
        key: `${h || "anon"}:${x || "personal"}`,
        userId: h,
        orgId: x,
        locale: qe
      };
    },
    [ct, $, qe]
  ), Ac = he(() => {
    const h = M.filter((x) => !!x.token).map((x) => ({
      key: x.key,
      label: x.label,
      userId: x.userId,
      orgId: x.orgId ?? void 0,
      role: x.role ?? void 0,
      kind: x.orgId ? "org" : "private"
    }));
    return h.length ? h : [
      {
        key: tn.key,
        label: tn.orgId ? "Organisation" : "Private",
        userId: tn.userId,
        orgId: tn.orgId,
        kind: tn.orgId ? "org" : "private"
      }
    ];
  }, [M, tn]), Tc = se(
    async (h, x, P) => {
      const Z = ee;
      if (!Z) throw new Error("The chat client is not connected");
      const B = M.find((te) => te.key === h);
      return B && Z.updateAuth && Z.updateAuth({
        identity: {
          token: B.token,
          userId: B.userId,
          orgId: B.orgId,
          role: B.role,
          deviceId: B.deviceId
        }
      }), Z.send(x, P);
    },
    [ee, M]
  ), Mc = he(() => {
    const h = ee;
    return {
      async send(x, P, Z) {
        if (!h) throw new Error("The chat client is not connected");
        return ct && h.updateAuth && h.updateAuth({
          identity: {
            token: ct.token,
            userId: ct.userId,
            orgId: ct.orgId,
            role: ct.role,
            deviceId: ct.deviceId
          }
        }), h.send(x, P, Z);
      }
    };
  }, [ee, ct]), Cs = (((Ys = H == null ? void 0 : H.usage) == null ? void 0 : Ys.displayCostMinor) ?? ((Js = H == null ? void 0 : H.usage) == null ? void 0 : Js.costCents) ?? 0) + (Xt ?? 0), ks = Cs > 0 ? Fl(
    Cs,
    ((Xs = H == null ? void 0 : H.usage) == null ? void 0 : Xs.displayCurrency) ?? xt ?? null
  ) : null, rr = Rr(ce), ar = rr.autoVoice, Ns = he(() => {
    const h = ce || "", x = h && en.find((P) => P.conversationId === h) || (Fe && (!h || Fe.conversationId === h) ? Fe : null);
    return x != null && x.ownerAttribution ? Sa(x, !1) : null;
  }, [Fe, ce, en]), bt = de.history, ws = se(() => {
    q.loadOlderHistory({ conversationId: ce || void 0 });
  }, [q, ce]), En = he(() => {
    if (!He) return null;
    const h = !!He.contactId;
    return {
      id: He.contactId || He.conversationId || "",
      name: He.title,
      type: He.roomId ? "group" : h ? "agent" : "user",
      avatarUrl: He.avatarUrl,
      agentId: null
    };
  }, [He]), Jr = he(() => {
    if (!He) return !1;
    const h = (H == null ? void 0 : H.conversationId) || de.conversationId || "", x = (H == null ? void 0 : H.roomId) || "";
    return !h && !x ? !1 : !!(He.conversationId && He.conversationId === h || He.roomId && He.roomId === x);
  }, [H == null ? void 0 : H.conversationId, H == null ? void 0 : H.roomId, He, de.conversationId]), nn = Jr ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...En, avatarUrl: (En == null ? void 0 : En.avatarUrl) || (Re == null ? void 0 : Re.avatarUrl) || null }
  ) : Re || En;
  z(() => {
    if (!He) return;
    const h = (H == null ? void 0 : H.conversationId) || de.conversationId || "", x = (H == null ? void 0 : H.roomId) || "";
    !h && !x || Jr || He.roomId && !h || He.conversationId && !x || as(null);
  }, [H == null ? void 0 : H.conversationId, H == null ? void 0 : H.roomId, Jr, He, de.conversationId]);
  const Ss = he(() => {
    var h;
    return un || (ce ? ((h = en.find((x) => x.conversationId === ce)) == null ? void 0 : h.id) ?? null : null);
  }, [un, ce, en]), Ze = ry({
    lockedAgent: we,
    contactName: je || (nn == null ? void 0 : nn.name),
    contactSelected: !!nn,
    serverAvatarUrl: nn == null ? void 0 : nn.avatarUrl,
    hostAvatarUrl: Ve,
    fallback: W
  }), zt = he(() => {
    const h = We.find((x) => x.id === at);
    return h ? _d(
      h.externalModelId || h.id,
      h.category,
      h.capabilities
    ) ?? [] : null;
  }, [We, at]), sr = he(
    () => xd((H == null ? void 0 : H.turns) || de.turns),
    [H == null ? void 0 : H.turns, de.turns]
  ), or = he(
    () => Le ? Hi(Le) : null,
    [Le]
  ), ir = he(
    () => zt && !zt.length ? null : ll(ls, zt),
    [ls, zt]
  ), As = he(
    () => Hp(at, We),
    [at, We]
  ), Xr = !!(H != null && H.streaming || de.streaming), Ts = V(null);
  Ts.current = ce ?? null;
  const Ms = V(null);
  z(() => {
    let h = q.getState().streaming;
    return q.subscribe(() => {
      const x = q.getState();
      h && !x.streaming && (Ms.current = {
        conversationId: x.conversationId ?? null,
        at: Date.now()
      }), h = x.streaming;
    });
  }, [q]);
  const Ec = se(
    (h) => {
      var oo, io;
      const x = (h == null ? void 0 : h.data) || {}, P = typeof x.conversationId == "string" ? x.conversationId : "";
      if (!P) return;
      const Z = typeof x.unreadDelta == "number" ? x.unreadDelta : 0, B = typeof x.kind == "string" ? x.kind : "", te = !!Z || B === "message" || B === "new_message", oe = It.current.getState(), Ie = oe.turns[oe.turns.length - 1], Be = !!(Ie && Ie.role === "assistant" && (Ie.text || "").trim()), hn = Ms.current, fr = Be && (oe.streaming || !!(hn && hn.conversationId === P && Date.now() - hn.at < 1e4));
      if (typeof x.generationInProgress == "boolean" || B === "generation") {
        const an = x.generationInProgress === !0;
        if (kn(
          (sn) => sn.map(
            (Rn) => Rn.conversationId === P ? { ...Rn, streaming: an, updatedAt: Date.now() } : Rn
          )
        ), !te) {
          an || (oo = ut.current) == null || oo.call(ut), C == null || C(h);
          return;
        }
      }
      if (!te) return;
      const so = typeof x.preview == "string" ? x.preview : "";
      kn(
        (an) => an.map(
          (sn) => sn.conversationId === P ? {
            ...sn,
            unreadCount: Math.max(0, (sn.unreadCount || 0) + (Z || 0)),
            ...so ? { summary: so } : {},
            updatedAt: Date.now()
          } : sn
        )
      );
      const qc = Ts.current === P, Hc = typeof document > "u" || document.visibilityState === "visible";
      if (qc && Hc) {
        const an = typeof x.messageId == "string" ? x.messageId : null;
        !(an ? It.current.getState().turns.some((Rn) => Rn.id === an) : !1) && !fr && Pi({
          chat: It.current,
          client: $t.current,
          conversationId: P,
          expectsContent: !0
        });
      } else
        (io = ut.current) == null || io.call(ut);
      C == null || C(h);
    },
    [q, ee, C]
  ), Ue = Xd({
    chat: q,
    client: ee,
    conversationId: ce,
    contactId: Zt,
    contactStatus: nr == null ? void 0 : nr.contactStatus,
    streaming: Xr,
    nexusUnavailable: W,
    fallbackTransport: rt,
    onInboxEvent: Ec
  });
  jt.current = {
    presence: Ue.presence,
    nexusReplyDelivered: Ue.nexusReplyDelivered,
    sessionError: Mn
  }, z(() => {
    Ue.presence !== "online" && !Ue.nexusReplyDelivered || bs((h) => h && Id(h) ? null : h);
  }, [Ue.nexusReplyDelivered, Ue.presence]);
  const rn = se(
    (h) => {
      Nc(h), E == null || E({
        type: "scaRequired",
        authRequestId: h.authRequestId,
        command: h.command
      });
    },
    [E]
  );
  z(() => {
    Se.current.onScaRequired = rn, Se.current.onDataAccessApproval = (h) => {
      const x = Li(h);
      x && tr(x);
    }, Se.current.onPermissionElevationRequired = (h) => {
      Tn(
        (x) => hi(
          x,
          di([h], {
            conversationId: ce,
            callId: (h == null ? void 0 : h.callId) ?? null
          })[0] ?? h
        )
      );
    }, Se.current.onClientToolRequest = async (h) => {
      Zn(h);
    };
  }, [rn, ce]), z(() => {
    Tn([]);
  }, [ce]), z(() => {
    if (!Ze.mountGrants || !(ee != null && ee.send) || !ce) return;
    let h = !1;
    return (async () => {
      try {
        const [x, P] = await Promise.all([
          ee.send("anx.ai-agents.elevations.list", {
            conversationId: ce,
            status: ["pending"]
          }),
          ee.send("anx.communicate.conversations.get", { conversationId: ce }).catch(() => null)
        ]);
        if (h) return;
        const Z = ic(vg(x)), B = P && typeof P == "object" ? P.responseObject ?? P.data ?? P : null, te = B && typeof B == "object" ? (() => {
          const oe = B, Ie = typeof oe.pendingClientToolCallId == "string" ? oe.pendingClientToolCallId : "", Be = oe.pendingPause && typeof oe.pendingPause.callId == "string" ? oe.pendingPause.callId : "";
          return Ie || Be;
        })() : "";
        Tn(
          di(Z, {
            conversationId: ce,
            callId: te || null
          })
        );
      } catch {
      }
    })(), () => {
      h = !0;
    };
  }, [Ze.mountGrants, ee, ce]), z(() => {
    if (!(t != null && t.hooks)) return;
    const h = t.hooks, x = { ...h };
    return h.onScaRequired = (P) => {
      var Z;
      (Z = x.onScaRequired) == null || Z.call(x, P), rn(P);
    }, h.onDataAccessApproval = (P) => {
      var B;
      (B = x.onDataAccessApproval) == null || B.call(x, P);
      const Z = Li(P);
      Z && tr(Z);
    }, h.onPermissionElevationRequired = (P) => {
      var Z;
      (Z = x.onPermissionElevationRequired) == null || Z.call(x, P), Tn((B) => hi(B, P));
    }, h.onClientToolRequest = async (P) => {
      var Z;
      await ((Z = x.onClientToolRequest) == null ? void 0 : Z.call(x, P)), Zn(P);
    }, () => {
      Object.assign(h, x);
    };
  }, [t, rn]), z(() => {
    Ke.current && Xe && Vi(Ke.current, Xe);
  }, [Xe]), z(() => {
    ty(Ke.current, Wn);
  }, [Wn]);
  const Es = se(() => {
    ce && Rt.setAutoVoice(ce, !ar);
  }, [ce, ar]), Rs = se((h) => {
    pc((x) => {
      const P = Math.max(-2, Math.min(3, h));
      return P === x ? x : (ey(P), P);
    });
  }, []), st = se(async () => {
    if (!re.showConversationList) return;
    const h = re.conversationList === "drawer" ? we : null;
    Nt(null);
    const x = !!(M.length && ee);
    try {
      await q.loadContacts();
    } catch (P) {
      if (Nt(P instanceof Error ? P.message : "Could not load contacts"), !x) return;
    }
    if (x) {
      qn(!0);
      try {
        const P = await gy({
          identities: M,
          hiddenKeys: Hn,
          lockedAgent: h,
          status: wn ? "archived" : "active",
          send: yy(ee)
        });
        kn(P.rows), P.errors.length && !P.rows.length ? Nt(P.errors.join(" ")) : P.errors.length && Nt(P.errors[0]);
      } catch (P) {
        Nt(P instanceof Error ? P.message : "Could not load conversations");
      } finally {
        qn(!1);
      }
      return;
    }
    qn(!0);
    try {
      try {
        const P = await q.listConversations({
          status: wn ? "archived" : "active",
          limit: 100
        });
        es(h ? ho(P, h) : P), kn(
          Nm(
            h ? ho(P, h) : P,
            q.getState().contacts
          )
        );
      } catch (P) {
        es([]), kn([]), Nt(P instanceof Error ? P.message : "Could not load conversations");
      }
    } finally {
      qn(!1);
    }
  }, [q, re.showConversationList, re.conversationList, ee, M, Hn, we == null ? void 0 : we.virtualEmployeeId, wn]);
  ut.current = st, z(() => {
    re.conversationList === "drawer" && !An || st();
  }, [st, re.conversationList, An]), z(() => {
    !re.showContactsTab && re.showRoomsTab && X("rooms"), !re.showContactsTab && !re.showRoomsTab && X("none");
  }, [re.showContactsTab, re.showRoomsTab]);
  const Ps = se(
    async (h) => {
      if (ge(!1), we && !Pa(
        {
          virtualEmployeeId: h.virtualEmployeeId,
          agentId: h.agentId,
          contactId: h.contactId,
          id: h.contactId
        },
        we.virtualEmployeeId
      ))
        return;
      re.showConversationDrawer && dn(!1);
      const x = M.find((oe) => oe.key === h.identityKey), P = ee;
      x && (P != null && P.updateAuth) && P.updateAuth({
        identity: {
          token: x.token,
          userId: x.userId,
          orgId: x.orgId,
          role: x.role,
          deviceId: x.deviceId
        }
      }), Nn(h.id), re.showConversationDrawer && dn(!1);
      const Z = Im(
        h,
        (oe) => Pn(q.getState().contacts, oe)
      );
      as({
        title: h.title,
        avatarUrl: h.avatarUrl,
        contactId: Z ?? h.contactId ?? null,
        conversationId: h.conversationId || null,
        roomId: h.roomId
      });
      const B = h.lastModelId ?? null, te = B ? We.find((oe) => oe.id === B || oe.modelRef === B) : null;
      if (Wt((te == null ? void 0 : te.id) ?? B), h.roomId && !h.conversationId) {
        q.rehydrateTurns([], { roomId: h.roomId, detachStream: !0 });
        try {
          await q.streamInit({ roomId: h.roomId });
        } catch (oe) {
          Nt(oe instanceof Error ? oe.message : "Could not open the room");
        }
        return;
      }
      if (!(!h.conversationId || !ee))
        try {
          await Pi({
            chat: q,
            client: ee,
            conversationId: h.conversationId,
            expectsContent: h.messageCount > 0 || !!h.summary
          }), await q.streamInit({ conversationId: h.conversationId, contactId: Z });
        } catch (oe) {
          Nt(oe instanceof Error ? oe.message : "Could not open conversation");
        }
    },
    [q, re.showConversationDrawer, ee, M, we, We]
  ), lr = se(
    async (h, x) => {
      const P = await q.resetConversation(h, x || void 0);
      q.rehydrateTurns([], { conversationId: P.conversationId, detachStream: !0 }), await q.streamInit({ conversationId: P.conversationId, contactId: h.id }), q.observeSubAgents({ conversationId: P.conversationId });
    },
    [q]
  ), Ls = se(
    async (h, x) => {
      Nt(null);
      const P = ee, Z = M.find((B) => B.key === x.identityKey);
      Z && (P != null && P.updateAuth) && P.updateAuth({
        identity: {
          token: Z.token,
          userId: Z.userId,
          orgId: Z.orgId,
          role: Z.role,
          deviceId: Z.deviceId
        }
      });
      try {
        if (h === "rename") {
          const te = (window.prompt("Rename conversation", x.title) || "").trim();
          if (!te || te === x.title) return;
          x.kind === "group" || x.kind === "room" ? await q.updateRoom({ roomId: x.conversationId, name: te }) : ee && await ee.send("anx.communicate.conversations.update", {
            conversationId: x.conversationId,
            title: te
          });
        } else if (h === "archive")
          await q.archiveConversation(x.conversationId);
        else if (h === "delete")
          await q.deleteConversation(x.conversationId);
        else if (h === "reset") {
          const B = Pn(q.getState().contacts, x.contactId || "");
          B && await lr(B, x.conversationId);
        } else h === "leave_group" && await q.leaveRoom({ roomId: x.conversationId, action: "leave" });
        await st();
      } catch (B) {
        Nt(B instanceof Error ? B.message : "The action failed");
      }
    },
    [q, ee, M, st, lr]
  ), Us = se(
    (h) => {
      if (gt(null), Qt(null), h === "new-group") {
        if (!re.showRoomsTab) return;
        Qe(!0);
        return;
      }
      if (re.showContactsTab) {
        if (h === "new-agent") {
          Ye(!0);
          return;
        }
        it(!0), zg(q).then(In).catch(() => In([]));
      }
    },
    [q, re.showContactsTab, re.showRoomsTab]
  ), Rc = se(
    async (h) => {
      Je(!0), gt(null);
      try {
        await Hg(q, h.contact, { title: h.name }), Ye(!1), Nn(null), await st();
      } catch (x) {
        gt(x instanceof Error ? x.message : "Could not start the conversation");
      } finally {
        Je(!1);
      }
    },
    [q, st]
  ), $s = V(de.contacts);
  $s.current = de.contacts, z(() => {
    if (!Oe || !ee) return;
    let h = !1;
    return $g(ee, $s.current).then((x) => {
      h || Cn(x);
    }).catch(() => {
      h || Cn([]);
    }), () => {
      h = !0;
    };
  }, [Oe, ee]);
  const Pc = he(() => {
    const h = {};
    for (const x of jn) {
      const P = String(x.contactId || "").trim();
      if (!P || !x.conversationId) continue;
      const Z = h[P];
      (!Z || x.updatedAt > Z.updatedAt) && (h[P] = { conversationId: x.conversationId, updatedAt: x.updatedAt });
    }
    return h;
  }, [jn]), Lc = se(
    async (h) => {
      Je(!0), gt(null);
      try {
        await Yt(q, h.id, h, { forceNew: !1 }), Ye(!1), Nn(null), await st();
      } catch (x) {
        gt(x instanceof Error ? x.message : "Could not open the conversation");
      } finally {
        Je(!1);
      }
    },
    [q, st]
  ), Uc = se(
    async (h) => {
      Je(!0), gt(null);
      try {
        await Vg(q, h.contact, {
          title: h.name,
          forceNew: h.forceNew
        }), it(!1), Nn(null), await st();
      } catch (x) {
        gt(x instanceof Error ? x.message : "Could not start the direct message");
      } finally {
        Je(!1);
      }
    },
    [q, st]
  ), $c = se(
    async (h) => {
      Je(!0), gt(null);
      try {
        const { roomId: x, inviteCode: P } = await Kg(q, h);
        Nn(null), await st(), P ? Qt({ token: P, expiresAt: "" }) : Qe(!1);
      } catch (x) {
        gt(x instanceof Error ? x.message : "Could not create the room");
      } finally {
        Je(!1);
      }
    },
    [q, st]
  );
  z(() => {
    const h = window.localStorage, x = Io(h);
    x != null && Kr(x), ms(qh(h));
    let P = !1;
    return Yh().then((Z) => {
      P || kc(Z);
    }), () => {
      P = !0;
    };
  }, []), z(() => {
    const h = !!(ce || Zt || un), x = window.matchMedia("(max-width: 720px)").matches;
    Fh({
      stored: Io(window.localStorage),
      narrow: x,
      threadOpen: h
    }) === !0 && Kr(!0);
  }, [Zt, un, ce]), z(() => {
    if (W) {
      qr([]), zn(null), Wr(null), Vn([]), zr(!1);
      return;
    }
    let h = !1;
    zr(!0), zn(null);
    const x = (Re == null ? void 0 : Re.virtualEmployeeId) || void 0;
    return (ee ? qp(ee, { employeeId: x }) : q.listAvailableModels().then(
      (Z) => Z.models.map((B) => ({
        id: B.id,
        modelRef: B.modelRef,
        label: B.displayName,
        externalModelId: B.externalModelId || void 0,
        providerId: B.providerId,
        intelligenceIndex: B.intelligenceIndex,
        inputPerM: null,
        outputPerM: null,
        cachedPerM: null,
        cachedPerMSource: null,
        costCurrency: null,
        chatPriceCreditsPerMillion: B.chatPriceCreditsPerMillion,
        preferredHostingType: B.preferredHostingType || void 0,
        availableHostingTypes: B.availableHostingTypes || [],
        visionSupported: B.visionSupported,
        capabilities: B.capabilities,
        category: B.category,
        dataPolicyBadges: B.dataPolicyBadges
      }))
    )).then((Z) => {
      var Ie;
      if (h) return;
      const B = Ft.current, te = B ? Z.filter(B) : Z;
      qr(te), zn(null), Wr(((Ie = Z.defaultModelId) == null ? void 0 : Ie.trim()) || null);
    }).catch((Z) => {
      if (!h) {
        qr([]), Wr(null);
        const B = Z instanceof Error ? Z.message.trim() : "";
        zn(B || "Models could not be loaded.");
      }
    }).finally(() => {
      h || zr(!1);
    }), () => {
      h = !0;
    };
  }, [q, ee, Re == null ? void 0 : Re.virtualEmployeeId, W]), z(() => {
    if (!ee || W) {
      Vn([]);
      return;
    }
    let h = !1;
    return Fi(ee, "stt").then((x) => {
      h || Vn(
        x.map((P) => {
          var Z;
          return {
            id: P.id,
            label: P.displayName,
            externalModelId: P.externalModelId || void 0,
            capabilities: (Z = P.capabilities) != null && Z.length ? P.capabilities : ["stt"],
            category: "stt",
            modalityTransport: P.modalityTransport
          };
        })
      );
    }).catch((x) => {
      console.warn("anx.chat.stt models failed", x instanceof Error ? x.message : x), h || Vn([]);
    }), () => {
      h = !0;
    };
  }, [ee, W]), z(() => {
    W || q.observeSubAgents({ conversationId: ce || null });
  }, [q, ce, W]);
  const Qr = se(async () => {
    var h, x, P, Z;
    if (!(ee != null && ee.send) || !ce) {
      Yn(null);
      return;
    }
    hs(!0), Jn(null);
    try {
      const B = await ee.send("anx.workspace.list", {
        conversationId: ce
      });
      if ((B == null ? void 0 : B.ok) === !1) {
        Jn(B.message || "Failed to list workspace"), Yn(null);
        return;
      }
      const te = ((h = B == null ? void 0 : B.data) == null ? void 0 : h.items) || ((x = B == null ? void 0 : B.data) == null ? void 0 : x.workspaces) || ((P = B == null ? void 0 : B.responseObject) == null ? void 0 : P.items) || ((Z = B == null ? void 0 : B.responseObject) == null ? void 0 : Z.workspaces) || [];
      Yn(Array.isArray(te) && te[0] ? te[0] : null);
    } catch (B) {
      Jn(B instanceof Error ? B.message : String(B)), Yn(null);
    } finally {
      hs(!1);
    }
  }, [ee, ce]);
  z(() => {
    Qr();
  }, [Qr]), z(() => {
    if (!E) return;
    const h = de.contacts.reduce((x, P) => x + (P.unreadCount || 0), 0);
    E({ type: "unread", count: h });
  }, [E, de.contacts]), z(() => {
    if (!E) return;
    let h = null;
    return h = Ji({
      postToHost: E,
      onFromHost: (x) => {
        var P, Z;
        if (x.type === "theme" && qt(x.theme), x.type === "locale" && yt(x.locale), x.type === "route" && (ae(x.route === "scene" ? "scene" : "chat"), x.route === "scene" && Ee(!0)), x.type === "appRoute" && q.setAppRouteContext(x.context), x.type === "wakeUnlock" && ((P = q.setWakeUnlocked) == null || P.call(q, x.unlocked)), x.type === "openContact" && x.contactId) {
          if (we && x.contactId !== we.virtualEmployeeId) return;
          Yt(q, x.contactId).then((B) => {
            const te = B.lastModelId ?? null, oe = te ? is.current.find((Ie) => Ie.id === te || Ie.modelRef === te) : null;
            Wt((oe == null ? void 0 : oe.id) ?? te);
          });
        }
        if (x.type === "prefillComposer") {
          const B = (Z = x.contactId) == null ? void 0 : Z.trim(), te = we && B && B !== we.virtualEmployeeId ? { ...x, contactId: void 0 } : x;
          dh({
            chat: q,
            message: te,
            ensureChatRoute: () => ae("chat"),
            applyDraft: _s
          });
        }
      }
    }), () => h == null ? void 0 : h.dispose();
  }, [_s, q, we, E]);
  const Vt = se((h) => {
    const x = `${h.id}:${h.name}`;
    us((P) => P.some((Z) => Z.tabId === x) ? P : [...P, { ...h, tabId: x }]), Gn(x);
  }, []), cr = (S == null ? void 0 : S.token) ?? 0, Bs = V(0);
  z(() => {
    !S || !cr || Bs.current !== cr && (Bs.current = cr, Vt(S.file));
  }, [S, cr, Vt]);
  const Ds = se((h) => {
    us((x) => {
      const P = x.filter((Z) => Z.tabId !== h);
      return Gn((Z) => {
        var B;
        return Z !== h ? Z : ((B = P[P.length - 1]) == null ? void 0 : B.tabId) || null;
      }), P;
    });
  }, []), Bc = se(async () => {
    Re && await lr(Re, ce);
  }, [Re, ce, lr]), Os = We.find((h) => h.id === at) || null, Dc = dy(We, at, yc), et = Dh({
    prefs: Et,
    phoneAvailable: ps,
    models: [...We, ...bc],
    directSupported: xo(Os),
    preferWorkload: (Et == null ? void 0 : Et.method) !== "phone"
  }), Fs = Cd(et.sttModel), ur = La(We), dr = (h) => {
    ms(h), Hh(window.localStorage, h);
  }, Oc = () => {
    Kr((h) => {
      const x = !h;
      return Oh(window.localStorage, x), x;
    });
  }, js = o == null ? void 0 : o.header, qs = o == null ? void 0 : o.headerActions, Hs = o == null ? void 0 : o.empty, Fc = $e.adminPanels && F === "admin", Zr = (Qs = H == null ? void 0 : H.turns) != null && Qs.length ? H.turns : de.turns, Ws = re.showConversationDrawer && An && !A ? /* @__PURE__ */ s("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => dn(!1), children: /* @__PURE__ */ u(
    "aside",
    {
      className: "nexus-chat__past-dialog",
      role: "dialog",
      "aria-label": "Past conversations",
      onClick: (h) => h.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__past-dialog-head", children: [
          /* @__PURE__ */ s("strong", { children: "Past conversations" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => dn(!1), children: "Close" })
        ] }),
        /* @__PURE__ */ s(
          bi,
          {
            identities: M,
            hiddenKeys: Hn,
            rows: en,
            loading: ns,
            error: ts,
            activeRowId: Ss,
            activityConnectionStatus: Ue.presence,
            pendingApprovalConversationIds: xs,
            archivedActive: wn,
            onToggleIdentity: (h) => rs(
              (x) => x.includes(h) ? x.filter((P) => P !== h) : [...x, h]
            ),
            onOpen: (h) => void Ps(h),
            onRetry: () => void st(),
            onOpenArchived: () => ss((h) => !h),
            onNewConversation: Us,
            onRowAction: (h, x) => void Ls(h, x)
          }
        )
      ]
    }
  ) }) : null, zs = Ze.mountGrants && gs.length ? /* @__PURE__ */ s(
    oc,
    {
      prompts: gs,
      client: ee,
      chat: q,
      conversationId: ce,
      onChange: Tn,
      onSca: rn
    }
  ) : null;
  if (j === "column")
    return /* @__PURE__ */ u(
      "div",
      {
        ref: Ke,
        className: `nexus-chat nexus-chat--column${O ? ` ${O}` : ""}`,
        lang: qe,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-bar", children: [
            re.showConversationDrawer ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__past",
                "aria-label": "Past conversations",
                "aria-expanded": An,
                onClick: () => dn((h) => !h),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ s("span", {}),
            /* @__PURE__ */ s(iy, { panel: H, chat: q, conversationId: ce })
          ] }),
          Ws,
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-thread", children: [
            sr.length || De && De.length ? /* @__PURE__ */ s(wi, { runs: sr, ledger: De }) : null,
            or && !fo(or) ? /* @__PURE__ */ u("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ s("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ s(Si, { ...Le || {} })
            ] }) : null,
            Mn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Mn }) }) : null,
            Ze.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ s(ui, { info: ys }),
              Qn ? /* @__PURE__ */ s(
                ri,
                {
                  request: Qn,
                  chat: q,
                  onResolved: () => Zn(null)
                }
              ) : null,
              er ? /* @__PURE__ */ s(
                oi,
                {
                  prompt: er,
                  client: ee,
                  dataAccessTransport: pe,
                  conversationId: ce,
                  chat: q,
                  onResponded: () => tr(null),
                  onSca: rn
                }
              ) : null,
              U ? /* @__PURE__ */ s(
                Zo,
                {
                  card: U,
                  chat: q,
                  onResolved: () => {
                  }
                }
              ) : null,
              fe ? /* @__PURE__ */ s(
                ti,
                {
                  question: fe,
                  chat: q,
                  conversationId: ce,
                  onAnswered: Pe
                }
              ) : null
            ] }) : null,
            xe ? /* @__PURE__ */ s(ni, { plan: ei(xe) }) : null,
            Ze.mountApprovals ? /* @__PURE__ */ s(Bo, { chat: q, turns: Zr }) : null,
            Ze.mountSubagents ? /* @__PURE__ */ s(Fo, { chat: q, client: ee, turns: Zr }) : null,
            /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
              Ze.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ s(
                Nr,
                {
                  turns: Zr,
                  streaming: (H == null ? void 0 : H.streaming) || de.streaming,
                  empty: "",
                  chat: q,
                  conversationId: ce,
                  onOpenFile: Vt,
                  historyHasMore: bt == null ? void 0 : bt.hasMore,
                  historyLoadingMore: bt == null ? void 0 : bt.loadingMore,
                  onLoadOlder: ws
                }
              ),
              /* @__PURE__ */ s(
                Qo,
                {
                  tabs: cs,
                  activeTabId: ds,
                  onSelectTab: Gn,
                  onCloseTab: Ds
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__model-row", children: [
            $e.modelPicker ? /* @__PURE__ */ s(
              Tr,
              {
                models: We,
                value: at,
                loading: Sn,
                onChange: Wt
              }
            ) : null,
            /* @__PURE__ */ s(
              hc,
              {
                levels: zt,
                value: ir,
                onChange: Kn
              }
            ),
            ks ? /* @__PURE__ */ s(
              "span",
              {
                className: "nexus-chat__model-row-cost",
                title: "Conversation cost (LLM + speech)",
                children: ks
              }
            ) : null
          ] }),
          Hr ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: "alert", children: Hr }) : null,
          T ? /* @__PURE__ */ s(
            Po,
            {
              gate: Mt,
              onSelectFunding: (h) => pt((x) => mo(x, h))
            }
          ) : null,
          zs,
          /* @__PURE__ */ s(
            To,
            {
              chat: q,
              contacts: de.contacts,
              conversationId: ce,
              contactId: Zt,
              streaming: Xr,
              slots: o,
              sendQueue: Ue.queue,
              threadKey: Ue.threadKey,
              queueBannerText: Ue.bannerText,
              queueCount: Ue.queueCount,
              bypassFallback: Ue.bypassFallback,
              onFlushQueue: Ue.retry,
              onCancelQueue: Ue.cancel,
              onQueued: Ue.noteQueued,
              onNexusReply: Ue.noteNexusReply,
              onTransportFailure: Ue.noteTransportFailure,
              models: We,
              modelsLoading: Sn,
              selectedModelId: at,
              onSelectModel: Wt,
              modelOverride: As,
              reasoningEffort: ir,
              reasoningLevels: zt,
              onReasoningEffort: Kn,
              showModelPicker: !1,
              autoVoice: ar,
              onToggleAutoVoice: Es,
              ttsEnabled: $e.tts,
              idleTimeoutMs: nt,
              speakFallback: Q,
              chunkingConfig: _e ?? void 0,
              voiceInterruptPolicy: le,
              textScaleDelta: Wn,
              onTextScaleDelta: Rs,
              dictationEnabled: $e.dictation,
              dictationMethod: et.method,
              sttModelId: ((Zs = et.sttModel) == null ? void 0 : Zs.id) || ((eo = et.sttModel) == null ? void 0 : eo.modelRef) || null,
              sttLive: Fs,
              grantMissing: !!W,
              dictationNote: et.note,
              commandClient: ee,
              onOpenFile: Vt,
              hideCompact: !0,
              callsEnabled: $e.calls,
              onRegisterDraftSetter: vs
            }
          )
        ]
      }
    );
  const ea = $e.voice && (be || F === "scene"), jc = !!(A || F === "scene"), hr = !A && F !== "scene";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: Ke,
      className: `nexus-chat${A ? " nexus-chat--collapsed" : ""}${O ? ` ${O}` : ""}`,
      lang: qe,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__header", children: js ? /* @__PURE__ */ s(js, { chat: q, locale: qe }) : /* @__PURE__ */ u(vt, { children: [
          re.showConversationDrawer ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Past conversations",
              "aria-expanded": An,
              onClick: () => dn((h) => !h),
              children: "Past conversations"
            }
          ) : null,
          re.showSidebar ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": Xn ? "Show conversations" : "Hide conversations",
              "aria-expanded": !Xn,
              onClick: Oc,
              children: Xn ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ u("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
              Ns ? /* @__PURE__ */ s(
                Ot,
                {
                  src: Ns,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              Ze.avatarUrl ? /* @__PURE__ */ s(
                Ot,
                {
                  src: Ze.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ s("span", { children: Ze.title }),
            or && !fo(or) ? /* @__PURE__ */ s(Si, { ...Le || {}, compact: !0 }) : null
          ] }),
          Re ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                Ee(!0), jr("background");
              },
              children: "Call"
            }
          ) : null,
          qs ? /* @__PURE__ */ s(qs, { chat: q, contact: Re }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => os(!0), children: "Config" }),
          $e.adminPanels ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => ae((h) => h === "admin" ? "chat" : "admin"),
              children: "Admin"
            }
          ) : null,
          E ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => E({ type: "minimize" }),
              children: "−"
            }
          ) : null
        ] }) }),
        (to = de.permissionDenied) != null && to.length ? /* @__PURE__ */ u("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ u("span", { children: [
            "This app is missing",
            " ",
            de.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          Te ? /* @__PURE__ */ s("a", { href: Te, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        Fc ? /* @__PURE__ */ s(ip, {}) : /* @__PURE__ */ u("div", { className: "nexus-chat__shell", children: [
          re.showSidebar && !A && !Xn ? /* @__PURE__ */ u("aside", { className: "nexus-chat__sidebar", children: [
            Gr || re.showContactsTab || re.showRoomsTab ? /* @__PURE__ */ u("div", { className: "nexus-chat__tabs", children: [
              Gr ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab nexus-chat__tab--home${me ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": me,
                  "aria-label": "Home",
                  title: "Home",
                  onClick: () => {
                    ge(!0), X("none");
                  },
                  children: /* @__PURE__ */ u(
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
              re.showContactsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${K === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": K === "contacts",
                  onClick: () => {
                    ge(!1), X((h) => h === "contacts" ? "none" : "contacts");
                  },
                  children: "Contacts"
                }
              ) : null,
              re.showRoomsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${K === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": K === "rooms",
                  onClick: () => {
                    ge(!1), X((h) => h === "rooms" ? "none" : "rooms");
                  },
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ s(
              bi,
              {
                identities: M,
                hiddenKeys: Hn,
                rows: en,
                loading: ns,
                error: ts,
                activeRowId: Ss,
                highlightAgentId: re.highlightAgentId,
                activityConnectionStatus: Ue.presence,
                pendingApprovalConversationIds: xs,
                archivedActive: wn,
                onToggleIdentity: (h) => rs(
                  (x) => x.includes(h) ? x.filter((P) => P !== h) : [...x, h]
                ),
                onOpen: (h) => void Ps(h),
                onRetry: () => void st(),
                onOpenArchived: () => ss((h) => !h),
                onNewConversation: Us,
                onRowAction: (h, x) => void Ls(h, x)
              }
            ),
            K === "contacts" && re.showNewDm ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ s(
              bh,
              {
                chat: q,
                contacts: de.contacts,
                conversationRows: mc,
                activeContactId: Zt,
                highlightAgentId: re.highlightAgentId,
                slots: o,
                onActionSheet: re.showContactSheet ? (h) => Fn(h) : void 0
              }
            ) }) : null,
            K === "rooms" && re.showRoomsTab ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ s(Fm, { chat: q }) }) : null
          ] }) : null,
          Ws,
          /* @__PURE__ */ u("main", { className: "nexus-chat__main", children: [
            be && Ht === "background" ? (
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
              /* @__PURE__ */ u("div", { className: "nexus-chat__callbar", role: "group", "aria-label": "Call controls", children: [
                /* @__PURE__ */ s("span", { children: Ze.title }),
                [
                  ["background", "Background"],
                  ["transcript", "Transcript"],
                  ["avatar", "Avatar"]
                ].map(([h, x]) => /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Ht === h ? " is-on" : ""}`,
                    "aria-pressed": Ht === h,
                    "aria-label": x,
                    title: x,
                    onClick: () => jr(h),
                    children: x
                  },
                  h
                ))
              ] })
            ) : null,
            Mn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Mn }) }) : null,
            wc ? /* @__PURE__ */ s(
              Wd,
              {
                chat: q,
                client: Mc,
                identity: tn,
                identities: Ac,
                sendAs: Tc,
                cache: Sc,
                publicFilesBaseUrl: m ?? (t == null ? void 0 : t.publicFilesBaseUrl) ?? void 0,
                portalBaseUrl: f,
                notificationsEnabled: v,
                onToggleNotifications: k,
                onConfigureNotifications: _,
                layout: i,
                applets: l,
                widgets: c,
                locale: qe,
                onOpenUrl: y,
                onOpenFile: Vt,
                onOpenWidget: w,
                onActionPerformed: g,
                onInstallApp: I,
                onGrant: p,
                onError: (h) => Nt(h)
              }
            ) : /* @__PURE__ */ u(vt, { children: [
              Ze.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
                /* @__PURE__ */ s(ui, { info: ys }),
                Qn ? /* @__PURE__ */ s(
                  ri,
                  {
                    request: Qn,
                    chat: q,
                    onResolved: () => Zn(null)
                  }
                ) : null,
                er ? /* @__PURE__ */ s(
                  oi,
                  {
                    prompt: er,
                    client: ee,
                    dataAccessTransport: pe,
                    conversationId: ce,
                    chat: q,
                    onResponded: () => tr(null),
                    onSca: rn
                  }
                ) : null,
                U ? /* @__PURE__ */ s(
                  Zo,
                  {
                    card: U,
                    chat: q,
                    onResolved: () => {
                    }
                  }
                ) : null,
                fe ? /* @__PURE__ */ s(
                  ti,
                  {
                    question: fe,
                    chat: q,
                    conversationId: ce,
                    onAnswered: Pe
                  }
                ) : null
              ] }) : null,
              xe ? /* @__PURE__ */ s(ni, { plan: ei(xe) }) : null,
              Ze.mountApprovals ? /* @__PURE__ */ s(Bo, { chat: q, turns: (H == null ? void 0 : H.turns) || de.turns }) : null,
              sr.length || De && De.length ? /* @__PURE__ */ s(wi, { runs: sr, ledger: De }) : null,
              Ze.mountSubagents ? /* @__PURE__ */ s(
                Fo,
                {
                  chat: q,
                  client: ee,
                  turns: (H == null ? void 0 : H.turns) || de.turns
                }
              ) : null,
              /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
                Ze.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
                ea ? /* @__PURE__ */ s("div", { style: Ht === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ s(
                  Om,
                  {
                    chat: q,
                    client: ee,
                    contact: Re,
                    conversationId: ce,
                    theme: a,
                    turns: (H == null ? void 0 : H.turns) || [],
                    streaming: (H == null ? void 0 : H.streaming) || de.streaming,
                    collapsed: jc,
                    view: Ht,
                    autoStart: !0,
                    autoSpeak: Ht !== "background",
                    ttsEnabled: $e.tts,
                    idleTimeoutMs: nt,
                    speakFallback: Q,
                    chunkingConfig: _e ?? void 0,
                    vrmEnabled: $e.companionVrm,
                    onView: jr,
                    onVoiceActive: (h) => E == null ? void 0 : E({ type: "voiceActive", active: h }),
                    onVoiceState: (h) => E == null ? void 0 : E({
                      type: "voiceState",
                      active: h.active,
                      muted: h.muted,
                      status: h.status,
                      title: Ze.title,
                      avatarUrl: (Re == null ? void 0 : Re.avatarUrl) || null,
                      errorMessage: h.errorMessage,
                      contactId: (Re == null ? void 0 : Re.id) ?? null,
                      agentId: (Re == null ? void 0 : Re.agentId) ?? (Re == null ? void 0 : Re.virtualEmployeeId) ?? null
                    })
                  }
                ) }) : null,
                Ht === "background" || !ea ? /* @__PURE__ */ s(
                  Nr,
                  {
                    turns: (H == null ? void 0 : H.turns) || de.turns,
                    streaming: (H == null ? void 0 : H.streaming) || de.streaming,
                    empty: Hs ? /* @__PURE__ */ s(Hs, {}) : Ze.empty,
                    chat: q,
                    conversationId: ce,
                    onOpenFile: Vt,
                    historyHasMore: bt == null ? void 0 : bt.hasMore,
                    historyLoadingMore: bt == null ? void 0 : bt.loadingMore,
                    onLoadOlder: ws,
                    speakingTurnId: rr.turnId,
                    autoVoice: rr.autoVoice,
                    onCancelSpeak: () => {
                      ce && Rt.cancelSpeech(ce);
                    },
                    onToggleAutoVoice: () => {
                      ce && Rt.setAutoVoice(ce, !rr.autoVoice);
                    },
                    onOpenVoiceSettings: _t
                  }
                ) : null,
                /* @__PURE__ */ s(
                  Qo,
                  {
                    tabs: cs,
                    activeTabId: ds,
                    onSelectTab: Gn,
                    onCloseTab: Ds
                  }
                )
              ] }),
              hr && T ? /* @__PURE__ */ s(
                Po,
                {
                  gate: Mt,
                  onSelectFunding: (h) => pt((x) => mo(x, h))
                }
              ) : null,
              hr ? /* @__PURE__ */ s(
                my,
                {
                  panel: H,
                  models: $e.modelPicker ? We : [],
                  modelsLoading: Sn,
                  selectedModelId: at,
                  onSelectModel: Wt,
                  reasoningLevels: zt,
                  reasoningEffort: ir,
                  onReasoningEffort: Kn,
                  unavailable: W,
                  nexusLogin: ye,
                  effectiveModel: Dc,
                  modelsError: Hr,
                  chat: q,
                  conversationId: ce
                }
              ) : null,
              hr ? zs : null,
              hr ? /* @__PURE__ */ s(
                To,
                {
                  chat: q,
                  contacts: de.contacts,
                  conversationId: ce,
                  contactId: Zt,
                  streaming: Xr,
                  slots: o,
                  sendQueue: Ue.queue,
                  threadKey: Ue.threadKey,
                  queueBannerText: Ue.bannerText,
                  queueCount: Ue.queueCount,
                  bypassFallback: Ue.bypassFallback,
                  onFlushQueue: Ue.retry,
                  onCancelQueue: Ue.cancel,
                  onQueued: Ue.noteQueued,
                  onNexusReply: Ue.noteNexusReply,
                  onTransportFailure: Ue.noteTransportFailure,
                  models: We,
                  modelsLoading: Sn,
                  selectedModelId: at,
                  onSelectModel: Wt,
                  modelOverride: As,
                  reasoningEffort: ir,
                  reasoningLevels: zt,
                  onReasoningEffort: Kn,
                  showModelPicker: Wh(),
                  autoVoice: ar,
                  onToggleAutoVoice: Es,
                  ttsEnabled: $e.tts,
                  idleTimeoutMs: nt,
                  speakFallback: Q,
                  chunkingConfig: _e ?? void 0,
                  autoSpeak: Ht === "background" || !ea,
                  voiceInterruptPolicy: le,
                  textScaleDelta: Wn,
                  onTextScaleDelta: Rs,
                  dictationEnabled: $e.dictation,
                  dictationMethod: et.method,
                  sttModelId: ((no = et.sttModel) == null ? void 0 : no.id) || ((ro = et.sttModel) == null ? void 0 : ro.modelRef) || null,
                  sttLive: Fs,
                  grantMissing: !!W,
                  dictationNote: et.note,
                  commandClient: ee,
                  onOpenFile: Vt,
                  hideCompact: !0,
                  callsEnabled: $e.calls,
                  onRegisterDraftSetter: vs
                }
              ) : null
            ] })
          ] })
        ] }),
        re.showContactSheet && Is ? /* @__PURE__ */ s(
          wm,
          {
            contact: Is,
            chat: q,
            client: ee,
            onClose: () => Fn(null)
          }
        ) : null,
        /* @__PURE__ */ s(
          ug,
          {
            open: Ic,
            client: ee,
            conversationId: ce,
            workspace: vc,
            loading: _c,
            error: xc,
            onClose: () => Vr(!1),
            onChanged: () => void Qr(),
            onError: (h) => Jn(h),
            onOpenItem: (h) => Vt({
              id: h.fileId || h.id,
              name: h.label || h.fileId || h.id,
              mimeType: h.mimeType,
              url: h.url || h.previewUrl || h.downloadUrl,
              downloadUrl: h.downloadUrl || h.url
            }),
            onUpload: () => {
              Vr(!1);
            }
          }
        ),
        gc ? /* @__PURE__ */ u("div", { className: "nexus-chat__sheet", role: "dialog", "aria-label": "Chat options", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-handle" }),
          /* @__PURE__ */ u("fieldset", { className: "nexus-chat__dictation", children: [
            /* @__PURE__ */ s("legend", { children: "Voice input" }),
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: et.method === "phone",
                  disabled: !ps,
                  onChange: () => dr({ method: "phone", sttModelId: (Et == null ? void 0 : Et.sttModelId) || null })
                }
              ),
              "Phone"
            ] }),
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: et.method === "model",
                  disabled: !ur.length,
                  onChange: () => {
                    var h, x;
                    return dr({
                      method: "model",
                      sttModelId: ((h = et.sttModel) == null ? void 0 : h.id) || ((x = ur[0]) == null ? void 0 : x.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            et.method === "model" && ur.length ? /* @__PURE__ */ s(
              "select",
              {
                "aria-label": "Speech model",
                value: ((ao = et.sttModel) == null ? void 0 : ao.id) || "",
                onChange: (h) => dr({ method: "model", sttModelId: h.target.value || null }),
                children: ur.map((h) => /* @__PURE__ */ s("option", { value: h.id || h.modelRef, children: h.label || h.id }, h.id || h.modelRef))
              }
            ) : null,
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: et.method === "direct",
                  disabled: !xo(Os),
                  onChange: () => dr({ method: "direct", sttModelId: (Et == null ? void 0 : Et.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            et.note ? /* @__PURE__ */ s("p", { className: "nexus-chat__hint", children: et.note }) : null
          ] }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => fs(!0), children: "Avatar config" }),
          Re ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => void Bc(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => Vr(!0), children: "Workspace" }),
          $e.modelPicker ? /* @__PURE__ */ s(
            Tr,
            {
              models: We,
              value: at,
              loading: Sn,
              onChange: Wt
            }
          ) : null,
          /* @__PURE__ */ s(
            op,
            {
              panel: H,
              chat: q,
              client: ee,
              conversationId: ce,
              voiceCostMinor: Xt,
              voiceCostCurrency: xt
            }
          ),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => os(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ s(
          xg,
          {
            open: Cc,
            onClose: () => fs(!1),
            client: ee,
            isAdmin: L,
            currentUserId: $
          }
        ),
        /* @__PURE__ */ s(
          Ni,
          {
            open: Oe,
            mode: "agent",
            contacts: de.contacts,
            allowName: !0,
            apps: Za,
            lastByContactId: Pc,
            onOpenLast: (h) => void Lc(h),
            saving: lt,
            error: ln,
            onClose: () => Ye(!1),
            onSelect: (h) => void Rc(h)
          }
        ),
        /* @__PURE__ */ s(
          Ni,
          {
            open: ot,
            mode: "dm",
            contacts: de.contacts,
            allowName: !0,
            resumableContactIds: cn,
            saving: lt,
            error: ln,
            onClose: () => it(!1),
            onSelect: (h) => void Uc(h)
          }
        ),
        /* @__PURE__ */ s(
          qg,
          {
            open: Ct,
            contacts: de.contacts,
            saving: lt,
            error: ln,
            inviteToken: kt == null ? void 0 : kt.token,
            inviteExpiresAt: kt == null ? void 0 : kt.expiresAt,
            onCancel: () => {
              Qe(!1), Qt(null), gt(null);
            },
            onDone: () => {
              Qe(!1), Qt(null);
            },
            onSubmit: (h) => void $c(h)
          }
        )
      ]
    }
  );
}
const Bt = {
  width: 760,
  height: 700,
  minWidth: 360,
  minHeight: 420,
  maxWidthRatio: 0.94,
  maxHeightRatio: 0.9,
  splitRatio: 0.5
};
function dt(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function fc(e, t, n, r, a, o) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const i = dt(e, n, window.innerWidth * a), l = dt(t, r, window.innerHeight * o);
  return {
    x: Math.max(8, window.innerWidth - i - 20),
    y: Math.max(8, window.innerHeight - l - 84),
    width: i,
    height: l
  };
}
function Iy(e, t, n, r, a) {
  const o = fc(Bt.width, Bt.height, t, n, r, a);
  if (!e) return o;
  const i = dt(Number(e.width) || o.width, t, typeof window > "u" ? o.width : window.innerWidth * r), l = dt(Number(e.height) || o.height, n, typeof window > "u" ? o.height : window.innerHeight * a), c = dt(Number(e.x) || o.x, 8, typeof window > "u" ? o.x : Math.max(8, window.innerWidth - i - 8)), d = dt(Number(e.y) || o.y, 8, typeof window > "u" ? o.y : Math.max(8, window.innerHeight - l - 8));
  return { x: c, y: d, width: i, height: l };
}
function Yy({
  title: e = "Nexus chat",
  storageKey: t = "nexus-chat-widget-shell-v1",
  defaultMode: n = "floating",
  defaultWidth: r = Bt.width,
  defaultHeight: a = Bt.height,
  minWidth: o = Bt.minWidth,
  minHeight: i = Bt.minHeight,
  maxWidthRatio: l = Bt.maxWidthRatio,
  maxHeightRatio: c = Bt.maxHeightRatio,
  splitRatio: d = Bt.splitRatio,
  onModeChange: m,
  ...f
}) {
  const [v, k] = N(!1), [_, y] = N(n), [w, g] = N(
    () => fc(r, a, o, i, l, c)
  ), [S, I] = N(() => dt(d, 0.22, 0.7)), [p, b] = N(null), A = V(null);
  z(() => {
    try {
      const C = localStorage.getItem(t);
      if (!C) return;
      const R = JSON.parse(C);
      (R.mode === "floating" || R.mode === "split") && y(R.mode), R.layout && g(Iy(R.layout, o, i, l, c)), typeof R.splitRatio == "number" && I(dt(R.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, o, i, l, c]), z(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: _, layout: w, splitRatio: S }));
    } catch {
    }
  }, [t, _, w, S]);
  const O = se(
    (C) => {
      y(C), m == null || m(C);
    },
    [m]
  ), j = se(
    (C, R) => {
      R.preventDefault(), A.current = {
        startX: R.clientX,
        startY: R.clientY,
        startLayout: w,
        startRatio: S
      }, b(C);
    },
    [w, S]
  );
  z(() => {
    if (!p) return;
    const C = (L) => {
      const $ = A.current;
      if (!$ || typeof window > "u") return;
      const M = L.clientX - $.startX, T = L.clientY - $.startY;
      p === "move" ? g((D) => ({
        ...D,
        x: dt($.startLayout.x + M, 8, Math.max(8, window.innerWidth - D.width - 8)),
        y: dt($.startLayout.y + T, 8, Math.max(8, window.innerHeight - D.height - 8))
      })) : p === "resize" ? g((D) => ({
        ...D,
        width: dt($.startLayout.width + M, o, window.innerWidth * l),
        height: dt($.startLayout.height + T, i, window.innerHeight * c)
      })) : p === "split" && I(dt($.startRatio - M / window.innerWidth, 0.22, 0.7));
    }, R = () => b(null);
    return window.addEventListener("pointermove", C), window.addEventListener("pointerup", R), () => {
      window.removeEventListener("pointermove", C), window.removeEventListener("pointerup", R);
    };
  }, [p, o, i, l, c]);
  const E = he(
    () => _ === "split" ? { width: `${S * 100}%` } : { left: w.x, top: w.y, width: w.width, height: w.height },
    [_, S, w]
  );
  return /* @__PURE__ */ u("div", { className: "nexus-chat-widget-shell", "data-mode": _, children: [
    /* @__PURE__ */ s(
      "button",
      {
        className: "nexus-chat-widget-shell__fab",
        type: "button",
        title: v ? "Close Nexus chat" : "Nexus chat",
        onClick: () => k((C) => !C),
        children: v ? "×" : "💬"
      }
    ),
    v ? /* @__PURE__ */ u(
      "div",
      {
        className: `nexus-chat-widget-shell__panel nexus-chat-widget-shell__panel--${_}`,
        style: E,
        children: [
          /* @__PURE__ */ u(
            "div",
            {
              className: "nexus-chat-widget-shell__bar",
              onPointerDown: (C) => {
                _ === "floating" && j("move", C);
              },
              children: [
                /* @__PURE__ */ s("strong", { children: e }),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    title: _ === "split" ? "Float the chat" : "Split screen",
                    onClick: () => O(_ === "split" ? "floating" : "split"),
                    children: _ === "split" ? "Float" : "Split"
                  }
                ),
                /* @__PURE__ */ s("button", { type: "button", title: "Close", onClick: () => k(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ s("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ s(xy, { ...f }) }),
          _ === "floating" ? /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__resize",
              title: "Resize",
              onPointerDown: (C) => j("resize", C)
            }
          ) : /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__split-handle",
              title: "Resize split",
              onPointerDown: (C) => j("split", C)
            }
          )
        ]
      }
    ) : null
  ] });
}
async function Cy(e) {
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
async function Jy() {
  return !!await Cy({});
}
const Ui = Ua("nexus-chat-react");
function Xy({ subjectId: e, initial: t, onSave: n }) {
  var l;
  const r = he(
    () => kr(Ui.get(e), t || { v: 1 }),
    [e, t]
  ), [a, o] = N(r), i = (c) => {
    o((d) => kr(d, { ...c, v: 1 }));
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__admin", style: { padding: 12, display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ s("h3", { style: { margin: 0 }, children: "Avatar presence" }),
    /* @__PURE__ */ u("label", { children: [
      "VRM URL",
      /* @__PURE__ */ s(
        "input",
        {
          className: "nexus-chat__input",
          value: a.vrmUrl || "",
          onChange: (c) => i({ vrmUrl: c.target.value || null })
        }
      )
    ] }),
    /* @__PURE__ */ u("label", { children: [
      "Gesture manifest URL",
      /* @__PURE__ */ s(
        "input",
        {
          className: "nexus-chat__input",
          value: a.gestureManifestUrl || "",
          onChange: (c) => i({ gestureManifestUrl: c.target.value || null })
        }
      )
    ] }),
    /* @__PURE__ */ u("label", { children: [
      "Default mood",
      /* @__PURE__ */ s(
        "input",
        {
          className: "nexus-chat__input",
          value: a.defaultMood || "",
          onChange: (c) => i({ defaultMood: c.target.value || null })
        }
      )
    ] }),
    /* @__PURE__ */ u("label", { children: [
      "Voice id",
      /* @__PURE__ */ s(
        "input",
        {
          className: "nexus-chat__input",
          value: a.voiceId || a.fishVoiceId || "",
          onChange: (c) => i({ voiceId: c.target.value || null, fishVoiceId: c.target.value || null })
        }
      )
    ] }),
    /* @__PURE__ */ u("label", { style: { display: "flex", gap: 8, alignItems: "center" }, children: [
      /* @__PURE__ */ s(
        "input",
        {
          type: "checkbox",
          checked: ((l = a.settings) == null ? void 0 : l.lip_sync_enabled) !== !1,
          onChange: (c) => i({ settings: { ...a.settings, lip_sync_enabled: c.target.checked } })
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
          Ui.set(e, c), n == null || n(c, qi(c));
        },
        children: "Save presence"
      }
    ),
    /* @__PURE__ */ s("p", { style: { fontSize: 12, color: "var(--nx-chat-muted)", margin: 0 }, children: "Persists locally and emits a profile patch (`presence` + `vrmUrl` / `avatar3dUrl`) for existing update commands. Portal ClusterEditor reads the same fields." })
  ] });
}
function ky(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function Qy({
  items: e,
  loading: t,
  error: n,
  onOpenPopup: r,
  onOpenItem: a,
  onRemoveItem: o
}) {
  return !e.length && !t && !n ? null : /* @__PURE__ */ u("div", { className: "nexus-chat__workspace-strip", role: "region", "aria-label": "Workspace", children: [
    /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__workspace-label", onClick: r, children: "Workspace" }),
    t ? /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: "…" }) : null,
    n ? /* @__PURE__ */ s("span", { className: "nexus-chat__error", children: n }) : null,
    e.map((i) => /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__workspace-chip",
        title: i.label || i.fileId || i.id,
        onClick: () => a(i),
        children: [
          /* @__PURE__ */ s("span", { "aria-hidden": !0, children: ky(i) }),
          /* @__PURE__ */ s("span", { className: "nexus-chat__workspace-name", children: i.label || i.fileId || i.id }),
          /* @__PURE__ */ s(
            "span",
            {
              className: "nexus-chat__workspace-remove",
              role: "button",
              tabIndex: 0,
              onClick: (l) => {
                l.stopPropagation(), o(i);
              },
              onKeyDown: (l) => {
                (l.key === "Enter" || l.key === " ") && (l.preventDefault(), l.stopPropagation(), o(i));
              },
              children: "×"
            }
          )
        ]
      },
      i.id
    ))
  ] });
}
function _r() {
  return `chat-cache-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
const Ny = 15e3;
function Zy(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((o) => {
    const i = t.get(o.requestId);
    i && (t.delete(o.requestId), clearTimeout(i.timer), i.resolve(o));
  }), r = (o) => new Promise((i) => {
    const l = setTimeout(() => {
      t.has(o.requestId) && (t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 }));
    }, Ny);
    t.set(o.requestId, { resolve: i, timer: l });
    try {
      e.send(o);
    } catch {
      clearTimeout(l), t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 });
    }
  });
  return {
    async get(o) {
      const i = await r({ type: "chatCacheRequest", requestId: _r(), op: "get", key: o });
      return i.ok && typeof i.value == "string" ? i.value : null;
    },
    async set(o, i) {
      await r({ type: "chatCacheRequest", requestId: _r(), op: "set", key: o, value: i });
    },
    async delete(o) {
      await r({ type: "chatCacheRequest", requestId: _r(), op: "delete", key: o });
    },
    async keys() {
      const o = await r({ type: "chatCacheRequest", requestId: _r(), op: "keys" });
      return o.ok && Array.isArray(o.keys) ? o.keys : [];
    },
    dispose() {
      n();
      for (const [, o] of t) clearTimeout(o.timer);
      t.clear();
    }
  };
}
const $i = [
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
function eb(e) {
  const t = () => {
    var r;
    return ((r = e.getScreen()) == null ? void 0 : r.tools) || [];
  }, n = new Set($i.map((r) => r.name));
  return {
    schemas() {
      const r = /* @__PURE__ */ new Map();
      for (const a of [...$i, ...t()])
        r.set(a.name, a);
      return [...r.values()];
    },
    canExecute(r) {
      return n.has(r) ? !0 : t().some((a) => a.name === r) && typeof e.runHostTool == "function";
    },
    async execute(r, a) {
      if (r === "anx.page.search") return wy(e.getSitemap(), a);
      if (r === "anx.page.understand") return Ay(e.getScreen());
      if (r === "anx.page.navigate") {
        const o = String(a.path || "").trim();
        return o ? e.navigate ? (await e.navigate(o), { ok: !0, path: o, navigated: !0 }) : { ok: !1, error: "navigation is not available in this host" } : { ok: !1, error: "path is required" };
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
function wy(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((o) => ({ page: o, score: Sy(o, n) })).filter((o) => o.score > 0).sort((o, i) => i.score - o.score).slice(0, r).map((o) => o.page) } : { ok: !1, hits: [] };
}
function Sy(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), a = (e.summary || "").toLowerCase();
  let o = 0;
  return (n === t || r === t) && (o += 100), n.includes(t) && (o += 40), r.includes(t) && (o += 25), a.includes(t) && (o += 10), o;
}
function Ay(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function tb() {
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
function nb(e) {
  const t = e.fetchFn || fetch;
  let n = { ...e.identity }, r = e.apiBaseUrl.replace(/\/$/, "");
  return {
    async send(a, o) {
      const i = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `req_${Date.now()}_${Math.random().toString(36).slice(2)}`, l = {
        command: a,
        requestId: i,
        payload: o || {},
        identity: {
          userId: n.userId || void 0,
          orgId: n.orgId || void 0,
          role: n.role || void 0,
          deviceId: n.deviceId || void 0,
          token: n.token
        },
        responseExpected: !0,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }, c = Ty() ? await Ey(l) : await My(t, r, n.token, l), d = Number(c.responseCode ?? c.status ?? 0), m = c.responseObject ?? c.data ?? c;
      return {
        ok: d >= 200 && d < 300,
        data: m,
        responseCode: d,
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
function Ty() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function My(e, t, n, r) {
  const a = await e(`${t}/command`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${n}`
    },
    body: JSON.stringify(r)
  }), o = await a.json().catch(() => ({}));
  return o.responseCode == null && (o.responseCode = a.status), o;
}
function Ey(e) {
  const t = String(e.requestId || "");
  return new Promise((n, r) => {
    var i;
    const a = window.setTimeout(() => {
      window.removeEventListener("message", o), r(new Error("Chat command timed out"));
    }, 2e4), o = (l) => {
      const c = l.data;
      !c || c.type !== "commandResult" || c.requestId !== t || (window.clearTimeout(a), window.removeEventListener("message", o), c.error ? r(new Error(c.error)) : n(c.json || {}));
    };
    window.addEventListener("message", o), (i = window.ReactNativeWebView) == null || i.postMessage(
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
  ip as AdminRoutes,
  Bo as ApprovalsStrip,
  ti as AskUserChoiceWidget,
  vh as CHAT_MARKDOWN_ROOT_CLASS,
  Ot as CachedAvatarImage,
  Wd as ChatHome,
  wh as CheckBackCard,
  ri as ClientToolGrantCard,
  To as Composer,
  xg as ConfigSheet,
  wm as ContactActionSheet,
  bh as ContactList,
  Ud as DARK_THEME,
  sb as DEFAULT_FEATURES,
  Vd as DEFAULT_REACT_FEATURES,
  Ld as DEFAULT_THEME,
  oi as DataAccessPromptCard,
  Sh as ExplainActionChip,
  Dl as FALLBACK_VOICE_VRM,
  Qo as FileViewer,
  Po as FundingQuickSelect,
  om as GuestContinue,
  $i as HOST_GENERIC_PAGE_TOOLS,
  Qd as HOST_PREFILL_TEXT_MAX,
  Wp as HTML_PURIFY_CONFIG,
  zp as HTML_VIEWER_CSP,
  $d as LIGHT_THEME,
  Tr as ModelPicker,
  zo as ModelPickerRow,
  Bd as NEXUS_THEME_PRESETS,
  xy as NexusChatApp,
  Yy as NexusChatWidgetShell,
  ze as PREVIEW_KIND,
  Zo as PendingPauseCardView,
  Vy as PermissionElevationCard,
  oc as PermissionElevationDock,
  Si as PermissionSummaryCard,
  ni as PlanCardView,
  Ah as PrecedentUsedChip,
  Xy as PresenceStudio,
  Fm as RoomsPanel,
  ui as ScaRequiredBanner,
  op as SpendChip,
  Fo as SubAgentsStrip,
  bf as TTS_DIALOG_TEST_PHRASE,
  Nr as ThreadView,
  Th as ToolTimelineRow,
  hl as TtsSettingsDialog,
  Wy as UNTITLED_CONVERSATION_LABEL,
  pn as UsageBars,
  Ig as VoiceActivityIcon,
  ob as VoiceActivityStore,
  Em as VoiceAvatarCanvas,
  Om as VoiceLayout,
  Rm as WAKE_NOT_AUTH_COPY,
  Bm as WakeMicIndicator,
  wi as WorkingOnStrip,
  ug as WorkspacePopup,
  Qy as WorkspaceStrip,
  fh as applyClientToolsProps,
  mh as applyPageToolsProp,
  Fy as applyThemePresetToElement,
  Vi as applyThemeToElement,
  hh as applyToolsProps,
  nf as blobToInlineAudio,
  Hp as buildModelOverride,
  ib as buildPermissionSummary,
  lb as buildWorkingOnSummary,
  sp as contextUsagePercent,
  Tl as conversationTitleOf,
  Gd as coreFeaturesFromReact,
  gf as createAutoSpeakQueue,
  Ji as createHostBridge,
  eb as createHostPageTools,
  cb as createNexusChat,
  ub as createPresenceStore,
  nb as createRegionCommandClient,
  tb as createSendQueue,
  db as createVoiceModeState,
  Zy as createWebViewChatCacheAdapter,
  rg as detectPreviewKind,
  oh as drainStashedHostMessages,
  Sm as embodimentLipSyncEnabled,
  hb as explainHasReason,
  fb as explainInputFromRun,
  mb as explainLastAction,
  pb as findChatContact,
  jo as formatContextTokensLabel,
  Xl as hostingBadges,
  ai as isDataAccessAppForbidden,
  gh as isPictureCatalogAsset,
  jy as listenWindowMessages,
  Ki as loadConversationHistory,
  qp as loadPickerModels,
  Cy as loadWakeEngine,
  gb as maskAudience,
  Op as mergeEntitledModelsForPicker,
  yb as mergeParticipantPresenceV1,
  Ep as mergePickerModels,
  Kd as mergeReactFeatures,
  bb as modeLabel,
  Gp as normalizeSheetView,
  hf as normalizeVoiceInterruptPolicy,
  Yt as openContactThread,
  eh as parseHostMessage,
  vb as parseModeChangedEvent,
  _b as parseParticipantPresenceV1,
  xb as parsePendingPauseCard,
  Ib as parsePlanCard,
  Cb as parsePlanPointer,
  kb as parseUserChoiceQuestion,
  Ky as pendingElevationPrompt,
  ic as pendingElevationPrompts,
  Nb as permissionSummaryIsEmpty,
  si as planDataAccessResponse,
  ei as planFromPointer,
  wb as planProgressLabel,
  Bl as playAssistantEmbodiment,
  Lo as playSessionRoutine,
  zy as policyBadges,
  qy as readAutoVoice,
  Ul as readEmbodimentProfile,
  Sb as readPresenceFromProfile,
  $m as readWakeWordConfig,
  Gy as removeElevationPrompt,
  xh as renderChatMarkdown,
  Kp as renderMarkdown,
  $l as resolveEmbodimentFace,
  Or as resolveModelProvider,
  Dd as resolveThemePreset,
  Ea as sanitizeHtml,
  Ka as sanitizeProviderIconUrl,
  mf as shouldClearQueueOnSend,
  ff as shouldStopOnSend,
  ph as sortContactsForList,
  ul as spokenTurnKey,
  tf as startMicCapture,
  sh as stashHostMessage,
  zm as subAgentChipLabel,
  Ab as summarizeArgs,
  Wm as summarizeSubAgentChip,
  Od as themeToCssVars,
  Tm as unplayedAssistantTurns,
  vg as unwrapElevationList,
  hi as upsertElevationPrompt,
  Jd as useChatPanel,
  Gi as useChatState,
  Yd as useCompanionState,
  Tb as useModeTransition,
  Rr as useVoiceActivity,
  Mb as voiceActivityStore,
  Jy as wakeEngineAvailable,
  Lm as wakeIndicatorFacts,
  Pm as wakeIndicatorView,
  Um as wakeToggleVisible,
  di as withElevationResumeBinding,
  Eb as workingOnRunsFromTurns,
  Hm as worstSubAgentStatus,
  Xo as wrapSanitizedHtmlDocument,
  Hy as writeAutoVoice,
  Rb as writePresenceIntoProfilePatch
};
