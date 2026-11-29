import { jsxs as u, jsx as s, Fragment as It } from "react/jsx-runtime";
import { Component as Hc, useRef as V, useMemo as ue, useCallback as se, useState as k, useEffect as W, useSyncExternalStore as $i, useLayoutEffect as Bi, useId as Wc } from "react";
import { findChatContact as Rn, DEFAULT_FEATURES as zc, createOutgoingSendQueue as Vc, createOutgoingQueueMetrics as Kc, StreamEndpointResolver as Gc, subscribeConversationActivity as Yc, sessionListPresence as Jc, outgoingThreadKey as Xc, fallbackTransportSelected as Qc, shouldHoldOutgoingForNexus as Zc, outgoingQueueBannerText as eu, reduceReachLatch as fr, flushOutgoingMessages as tu, shouldAutoFlushOutgoing as nu, voiceActivityStore as Et, buildContactThreadIndex as ru, conversationHighlightsAgent as Ra, partitionTimelineRuns as au, selectPromotedCheckBackRun as su, parseScheduleCheckBackResult as ou, isCheckBackOverdue as io, isScheduleCheckBackTool as Di, isCheckBackWaiting as iu, checkBackRemainingMs as lu, isCheckBackTriggerSettledError as cu, formatCheckBackCountdown as uu, explainLastAction as du, parsePrecedentUse as hu, parseMediaImages as fu, presentToolRunRow as mu, explainHasReason as pu, explainInputFromRun as gu, isVoiceBubble as yu, isPostedFromVoice as bu, filterSttModelsForPicker as Pa, modelHasSttCapability as lo, DictationFailure as Dt, micFailureCode as vu, DEFAULT_SPEECH_CHUNKING_CONFIG as _u, hashContent as xu, splitSpeechChunks as Iu, nextSpeechChunk as Cu, getContactTts as ku, listAudioModels as Oi, listTtsVoices as Nu, setContactTts as wu, clearContactTts as co, createAndPollTts as Su, playAudioUrl as Au, parseMentions as Tu, isRetryableOutgoingFailure as Mu, latestUnsentUserTurnId as Eu, decideDictationCapture as ea, createLiveSttSession as Ru, connectLiveSttWebSocket as Pu, transcribeOrNull as Lu, transcriptionFailureCode as Uu, uploadOptsForChatFileDestination as $u, fundingQuickSelectModel as Bu, guestContinuePresentation as Du, UNTITLED_CONVERSATION_LABEL as Ou, resolveConversationLabel as Fi, ownerMarkUrl as Fu, parseOwnerAttribution as ju, conversationPartnerNameOf as qu, createPresenceStore as La, createVoiceModeState as Hu, readPresenceFromProfile as Wu, createSpeakTurnController as zu, collectSubAgentRuns as Vu, visibleSubAgentStripRuns as Ku, isActiveSubAgentStripStatus as Gu, messageAgentRun as Yu, getAgentRun as Ju, cancelAgentRun as Xu, resumeAgentRun as Qu, pauseAgentRun as Zu, usageBarModel as Ua, HOSTING_BADGE_LABELS as ed, DATA_POLICY_BADGE_LABELS as ta, modelPriceSymbols as td, chatModelPriceLevel as nd, isChatAgentPickerModel as rd, modeLabel as Pn, planProgressLabel as ad, mergeParticipantPresenceV1 as Cr, writePresenceIntoProfilePatch as ji, resolveConversationListMode as sd, parseHighlightAgentId as od, buildWorkingOnSummary as id, buildPermissionSummary as qi, threadEmptyLabel as ld, resolveDisplayAvatar as cd, lockedAgentVisibleName as ud, contextUsageModel as dd, parseLockedAgent as hd, createNexusChat as fd, initialFundingGate as md, createAgentAccessClient as pd, applyAccessDecision as gd, applyTurnFailure as yd, MemoryChatCacheAdapter as bd, resolveReasoningEffortLevels as vd, workingOnRunsFromTurns as _d, isUnreachableLabel as xd, filterConversationsForLockedAgent as uo, modelSupportsSttStream as Id, permissionSummaryIsEmpty as ho, selectFunding as fo, sessionErrorAfterFailure as Cd } from "@nexus/chat-core";
import { DEFAULT_FEATURES as ab, VoiceActivityStore as sb, buildPermissionSummary as ob, buildWorkingOnSummary as ib, createNexusChat as lb, createPresenceStore as cb, createVoiceModeState as ub, explainHasReason as db, explainInputFromRun as hb, explainLastAction as fb, findChatContact as mb, maskAudience as pb, mergeParticipantPresenceV1 as gb, modeLabel as yb, parseModeChangedEvent as bb, parseParticipantPresenceV1 as vb, parsePendingPauseCard as _b, parsePlanCard as xb, parsePlanPointer as Ib, parseUserChoiceQuestion as Cb, permissionSummaryIsEmpty as kb, planProgressLabel as Nb, readPresenceFromProfile as wb, summarizeArgs as Sb, useModeTransition as Ab, voiceActivityStore as Tb, workingOnRunsFromTurns as Mb, writePresenceIntoProfilePatch as Eb } from "@nexus/chat-core";
import { registerNativeHomeWidgets as kd, registerHomeWidgets as Nd, resolveHomeLayout as wd, homeCacheKey as Sd, readCachedHomeWidget as Ad, runHomeWidget as Td, writeCachedHomeWidget as Md, homeCacheFromAdapter as mo } from "@nexus/chat-home";
import { shouldPersistAssetUrl as po, fetchCachedPictureObjectUrl as Ed } from "@nexus/character-kit/asset-cache";
import { marked as $a } from "marked";
import Hi from "dompurify";
var Wi = {
  bg: "#0f1117",
  surface: "#1a1d27",
  text: "#e8eaef",
  muted: "#8b919e",
  accent: "#5b8def",
  border: "#2a2f3d",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
}, Rd = {
  bg: "#f6f8fb",
  surface: "#ffffff",
  text: "#0f172a",
  muted: "#64748b",
  accent: "#2563eb",
  border: "#dbe2ea",
  fontFamily: "'Open Sans Variable', 'Open Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
function Ba(e) {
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
const Pd = Ba(Wi), Ld = Ba(Wi), Ud = Ba(Rd), $d = {
  light: Ud,
  dark: Ld
};
function Bd(e) {
  return $d[e === "light" ? "light" : "dark"];
}
const go = {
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
function Dd(e = {}) {
  const t = { ...Pd, ...e }, n = {};
  for (const r of Object.keys(go)) {
    const a = t[r];
    a != null && a !== "" && (n[go[r]] = String(a));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function zi(e, t = {}) {
  const n = Dd(t);
  for (const [r, a] of Object.entries(n))
    e.style.setProperty(r, a);
}
function Oy(e, t) {
  zi(e, Bd(t));
}
async function Yt(e, t, n, r) {
  const a = n || Rn(e.getState().contacts, t) || { id: t };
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
            d.map((p) => ({
              id: p.id,
              role: String(p.role || "assistant"),
              content: String(p.content ?? p.text ?? ""),
              toolCalls: Array.isArray(p.toolCalls) ? p.toolCalls : void 0,
              attachments: p.attachments,
              createdAt: p.createdAt || null,
              senderId: p.senderId || null,
              senderName: p.senderName || null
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
async function Vi(e, t, n) {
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
class Od extends Hc {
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
const Fd = {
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
function yo(e, t) {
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
function jd(e) {
  return Array.isArray(e) ? e.filter((t) => t && typeof t == "object") : [];
}
function xe(e) {
  return typeof e == "string" && e.trim() ? e : void 0;
}
function qd(e) {
  return Array.isArray(e) ? e.map((t) => xe(t)).filter((t) => !!t) : [];
}
function bo(e) {
  const t = (e ?? "").trim().split(/\s+/).filter(Boolean);
  if (!t.length) return "?";
  const n = t[0][0] ?? "", r = t.length > 1 ? t[t.length - 1][0] ?? "" : "";
  return `${n}${r}`.toUpperCase() || "?";
}
function Hd({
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
  widgets: p,
  enableNativeWidgets: m = !0,
  refreshToken: b = 0,
  locale: I,
  t: v,
  onOpenAgent: g,
  onOpenUrl: S,
  onOpenFile: y,
  onOpenWidget: w,
  onActionPerformed: _,
  notificationsEnabled: h,
  onToggleNotifications: C,
  onConfigureNotifications: A,
  onInstallApp: j,
  onGrant: B,
  onError: $
}) {
  const N = V(v);
  N.current = v;
  const M = V(S);
  M.current = S;
  const E = V(g);
  E.current = g;
  const U = V(y);
  U.current = y;
  const P = V($);
  P.current = $;
  const T = V(_);
  T.current = _;
  const O = V(o);
  O.current = o;
  const Y = (a ?? []).map((te) => `${te.key}:${te.kind}:${te.orgId ?? ""}`).join("|"), z = ue(() => {
    if (a != null && a.length)
      return a.map((te) => ({ ...te }));
  }, [Y]), ge = z != null && z.length ? z.map((te) => te.key).sort().join(",") : n.key, G = ue(
    () => ({
      key: n.key,
      userId: n.userId,
      orgId: n.orgId,
      locale: n.locale
    }),
    [n.key, n.userId, n.orgId, n.locale]
  ), ne = se(
    (te) => N.current ? N.current(te) : Fd[te] ?? te,
    []
  ), [le, he] = k({}), [fe, Ie] = k([]), re = V(0), tt = JSON.stringify(c ?? {});
  W(() => {
    m && kd();
    const te = [...d ?? [], ...p ?? []];
    te.length && Nd(te), Ie(wd(c));
  }, [tt, d, p, m]);
  const nt = ue(
    () => ({
      command: { send: (te, _e) => t.send(te, _e) },
      cache: r,
      identity: G,
      identities: z,
      publicFilesBaseUrl: i,
      portalBaseUrl: l,
      locale: I,
      t: ne,
      openConversation: (te) => {
        E.current ? E.current(te) : e && Yt(e, te);
      },
      openUrl: (te) => {
        var _e;
        return (_e = M.current) == null ? void 0 : _e.call(M, te);
      },
      sendAs: (te, _e, be) => O.current ? O.current(te, _e, be) : t.send(_e, be),
      now: () => Date.now()
    }),
    [t, r, G, z, i, l, I, ne, e]
  ), J = se(
    async (te, _e) => {
      const be = re.current;
      he(($e) => {
        var dt;
        return {
          ...$e,
          [te.id]: { variant: _e, result: ((dt = $e[te.id]) == null ? void 0 : dt.result) ?? null, loading: !0 }
        };
      });
      const Le = Sd(te.id, ge, _e), Ue = await Ad(r, Le);
      if (be !== re.current) return;
      Ue && he(($e) => ({ ...$e, [te.id]: { variant: _e, result: Ue, loading: !0 } }));
      const Te = await Td(te, nt, { variant: _e });
      be === re.current && (await Md(r, Le, Te), he(($e) => ({ ...$e, [te.id]: { variant: _e, result: Te, loading: !1 } })));
    },
    [r, nt, ge]
  ), Ne = se(() => {
    var te, _e;
    re.current += 1;
    for (const be of fe) {
      const Le = be.defaultVariant || ((_e = (te = be.variants) == null ? void 0 : te[0]) == null ? void 0 : _e.id);
      J(be, Le).catch((Ue) => {
        var Te;
        (Te = P.current) == null || Te.call(P, Ue instanceof Error ? Ue.message : String(Ue));
      });
    }
  }, [fe, J]);
  W(() => (Ne(), () => {
    re.current += 1;
  }), [Ne, b]);
  const we = se(
    (te, _e) => {
      re.current += 1, J(te, _e.id).catch(
        (be) => {
          var Le;
          return (Le = P.current) == null ? void 0 : Le.call(P, be instanceof Error ? be.message : String(be));
        }
      );
    },
    [J]
  ), We = se(
    (te) => {
      (E.current ? Promise.resolve(E.current(te)) : e ? Yt(e, te) : Promise.resolve()).catch(
        (be) => {
          var Le;
          return (Le = P.current) == null ? void 0 : Le.call(P, be instanceof Error ? be.message : String(be));
        }
      );
    },
    [e]
  ), ze = se((te) => {
    var _e;
    if (U.current) {
      U.current(te);
      return;
    }
    te.openPath && ((_e = M.current) == null || _e.call(M, te.openPath));
  }, []), ye = se(
    async (te, _e, be, Le) => {
      var Ue, Te;
      try {
        await be.perform(nt, Le), (Ue = T.current) == null || Ue.call(T, te.id, be.id);
      } catch ($e) {
        (Te = P.current) == null || Te.call(P, $e instanceof Error ? $e.message : String($e));
      }
      await J(te, _e);
    },
    [nt, J]
  );
  return fe.length ? /* @__PURE__ */ u("div", { className: "nexus-chat-home", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat-home__head", children: [
      /* @__PURE__ */ s("h2", { children: ne("home.title") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: Ne, children: ne("home.refresh") })
    ] }),
    /* @__PURE__ */ s("div", { className: "nexus-chat-home__grid", children: fe.map((te) => {
      var Le, Ue, Te;
      const _e = le[te.id], be = (_e == null ? void 0 : _e.variant) || te.defaultVariant || ((Ue = (Le = te.variants) == null ? void 0 : Le[0]) == null ? void 0 : Ue.id);
      return /* @__PURE__ */ s(Od, { label: ne(te.titleKey), children: /* @__PURE__ */ u("section", { className: "nexus-chat-home__card", "aria-label": ne(te.titleKey), children: [
        /* @__PURE__ */ u("header", { className: "nexus-chat-home__card-head", children: [
          /* @__PURE__ */ s("h3", { children: ne(te.titleKey) }),
          te.id === "notifications" ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__card-actions", children: [
            typeof h == "boolean" ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                role: "switch",
                "aria-checked": h,
                className: `nexus-chat-home__switch${h ? " is-on" : ""}`,
                title: ne("home.notifications.configure"),
                onClick: () => C == null ? void 0 : C(!h),
                disabled: !C,
                children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat-home__switch-knob", "aria-hidden": "true" }),
                  /* @__PURE__ */ s("span", { children: ne(
                    h ? "home.notifications.on" : "home.notifications.off"
                  ) })
                ]
              }
            ) : null,
            A ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__iconbtn",
                title: ne("home.notifications.configure"),
                "aria-label": ne("home.notifications.configure"),
                onClick: A,
                children: /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "⚙" })
              }
            ) : null
          ] }) : null,
          (Te = te.variants) != null && Te.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__variants", role: "tablist", children: te.variants.map(($e) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": $e.id === be,
              className: `nexus-chat-home__variant${$e.id === be ? " is-on" : ""}`,
              onClick: () => we(te, $e),
              children: ne($e.titleKey)
            },
            $e.id
          )) }) : null
        ] }),
        /* @__PURE__ */ s(
          Wd,
          {
            def: te,
            state: _e,
            label: ne,
            locale: I,
            openAgent: We,
            openFile: ze,
            onOpenUrl: S,
            onInstallApp: j,
            onGrant: B,
            onOpenWidget: w,
            onAction: ($e, dt) => void ye(te, be, $e, dt),
            onRetry: () => void J(te, be)
          }
        )
      ] }) }, te.id);
    }) })
  ] }) : null;
}
function Wd({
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
  onAction: p,
  onRetry: m
}) {
  var _;
  if (!(t != null && t.result))
    return /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.loading") });
  const { result: b } = t;
  if (b.status === "permission" && b.gap) {
    const h = b.gap;
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: h.message }),
      h.kind === "install_app" ? /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => l == null ? void 0 : l(h.clientId),
          disabled: !l,
          children: n("home.install")
        }
      ) : /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => c == null ? void 0 : c(h),
          disabled: !c,
          children: n("home.grant")
        }
      )
    ] });
  }
  if (b.status === "error")
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: ((_ = b.error) == null ? void 0 : _.message) || n("home.empty") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: m, children: n("home.retry") })
    ] });
  const I = jd(b.data), v = (h) => {
    var C;
    return ((C = e.itemActions) == null ? void 0 : C.call(e, h)) ?? [];
  }, g = b.stats ?? [], S = b.total !== void 0 && b.total > I.length && !!d, y = g.length || S ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__footer", children: [
    g.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__stats", children: g.map((h) => /* @__PURE__ */ u(
      "span",
      {
        className: `nexus-chat-home__stat nexus-chat-home__stat--${h.tone ?? "muted"}`,
        children: [
          /* @__PURE__ */ s("strong", { children: h.value }),
          " ",
          n(h.labelKey)
        ]
      },
      h.id
    )) }) : null,
    S ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat-home__showall",
        onClick: () => d == null ? void 0 : d(e.id),
        children: n("home.showAll")
      }
    ) : null
  ] }) : null;
  if (b.status === "empty")
    return /* @__PURE__ */ u(It, { children: [
      /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.empty") }),
      y
    ] });
  if (e.id === "notifications")
    return /* @__PURE__ */ u(It, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: I.map((h, C) => {
        const A = xe(h.id) || String(C), j = h.read === !0, B = xe(h.priority), $ = xe(h.sourceLabel), N = xe(h.body), M = yo(xe(h.createdAt), r), E = qd(h.tags), U = v(h).find((P) => P.id === "mark-read");
        return /* @__PURE__ */ u(
          "li",
          {
            className: `nexus-chat-home__notif${j ? "" : " is-unread"}`,
            children: [
              xe(h.avatarUrl) ? /* @__PURE__ */ s(
                "img",
                {
                  className: "nexus-chat-home__avatar",
                  src: String(h.avatarUrl),
                  alt: ""
                }
              ) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: bo($ || xe(h.title)) }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-copy", children: [
                /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-title", children: [
                  B ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat-home__priority nexus-chat-home__priority--${B.toLowerCase()}`,
                      children: B
                    }
                  ) : null,
                  /* @__PURE__ */ s("strong", { children: xe(h.title) })
                ] }),
                $ ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: $ }) : null,
                N ? /* @__PURE__ */ s("p", { className: "nexus-chat-home__clamp", children: N }) : null,
                E.length ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__tags", children: E.slice(0, 3).map((P) => /* @__PURE__ */ s("span", { className: "nexus-chat-home__tag", children: P }, P)) }) : null
              ] }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
                xe(h.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(h.identityLabel) }) : null,
                M ? /* @__PURE__ */ s("span", { children: M }) : null,
                !j && U ? /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat-home__linkbtn",
                    onClick: () => p(U, h),
                    children: n(U.titleKey)
                  }
                ) : null
              ] })
            ]
          },
          A
        );
      }) }),
      y
    ] });
  if (e.id === "apps")
    return /* @__PURE__ */ u(It, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: I.map((h, C) => {
        const A = xe(h.clientId) || String(C), j = xe(h.name), B = Array.isArray(h.agents) ? h.agents : [], $ = B.length ? xe(B[0].id) : void 0, N = xe(h.homepageUrl), M = xe(h.logoUrl);
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__app", children: [
          M ? /* @__PURE__ */ s("img", { className: "nexus-chat-home__logo", src: M, alt: "" }) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__logo nexus-chat-home__logo--fallback", children: bo(j) }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-body", children: [
            /* @__PURE__ */ s("strong", { children: j }),
            xe(h.tagline) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(h.tagline) }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-actions", children: [
            $ ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => a($),
                children: n("home.apps.chat")
              }
            ) : null,
            N ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => i == null ? void 0 : i(N),
                disabled: !i,
                children: n("home.apps.open")
              }
            ) : null
          ] })
        ] }, A);
      }) }),
      y
    ] });
  const w = e.id === "recent-files";
  return /* @__PURE__ */ u(It, { children: [
    /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: I.map((h, C) => {
      const A = xe(h.id) || xe(h.clientId) || String(C), j = xe(h.title) || xe(h.name) || xe(h.leadTitle) || A, B = xe(h.subtitle) || xe(h.body) || xe(h.tagline), $ = yo(
        xe(h.updatedAt) || xe(h.createdAt) || xe(h.dueAt),
        r
      ), N = xe(h.deepLink) || xe(h.openPath), M = xe(h.source), E = w ? xe(h.sourceName) || n(M === "data_room" ? "home.recentFiles.dataRoom" : M === "workspace" ? "home.recentFiles.workspace" : "home.recentFiles.storage") : void 0, U = v(h);
      return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat-home__row-main",
            onClick: () => {
              if (w) {
                const T = xe(h.url);
                o({
                  id: A,
                  name: xe(h.name) || j,
                  mimeType: xe(h.contentType),
                  url: T,
                  downloadUrl: T,
                  openPath: xe(h.openPath)
                });
                return;
              }
              N && (i == null || i(N));
            },
            disabled: !N && !w,
            children: [
              /* @__PURE__ */ s("strong", { children: j }),
              E ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__source", children: E }) : null,
              B ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: B }) : null
            ]
          }
        ),
        /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
          xe(h.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(h.identityLabel) }) : null,
          xe(h.status) ? /* @__PURE__ */ s("span", { children: String(h.status) }) : null,
          $ ? /* @__PURE__ */ s("span", { children: $ }) : null,
          U.map((T) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__linkbtn",
              onClick: () => p(T, h),
              children: n(T.titleKey)
            },
            T.id
          ))
        ] })
      ] }, A);
    }) }),
    y
  ] });
}
const zd = {
  ...zc,
  adminPanels: !1,
  homeDashboard: !0
};
function Vd(e) {
  return { ...zd, ...e || {} };
}
function Kd(e) {
  const { adminPanels: t, homeDashboard: n, ...r } = e;
  return r;
}
function Ki(e) {
  return $i(
    (t) => e.subscribe(t),
    () => e.getState(),
    () => e.getState()
  );
}
function Gd(e) {
  return $i(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function Yd(e) {
  const t = Ki(e), n = t.panels[t.activePanelIndex] || null;
  return { state: t, panel: n };
}
const na = {
  info: (e, t) => {
    console.info(e, t);
  },
  warn: (e, t) => {
    console.warn(e, t);
  }
};
function Jd(e) {
  var G;
  const t = V(null);
  t.current || (t.current = Vc());
  const n = t.current, r = V(Kc({ logger: na })), [a, o] = k(0), [i, l] = k("disconnected"), [c, d] = k(!1), [p, m] = k(!1), b = V(!1), I = V(!1), v = () => o((ne) => ne + 1), {
    chat: g,
    client: S,
    conversationId: y,
    contactId: w,
    contactStatus: _,
    streaming: h,
    nexusUnavailable: C,
    fallbackTransport: A
  } = e;
  W(() => (d(g.hasLiveStream()), g.subscribe(() => {
    d(g.hasLiveStream());
  })), [g]);
  const j = V(e.onInboxEvent);
  j.current = e.onInboxEvent, W(() => {
    if (!(S != null && S.send)) return;
    const ne = new Gc();
    return Yc({
      client: S,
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
      onEvent: (le) => {
        var he;
        return (he = j.current) == null ? void 0 : he.call(j, le);
      },
      onConnectionStatus: (le) => l(le)
    });
  }, [g, S]);
  const B = Jc({
    contactStatus: _,
    activityConnectionStatus: i,
    liveStreamConnected: c
  }), $ = Xc({ conversationId: y, contactId: w }), N = C || Qc(A), M = Zc({
    hostUnavailable: N,
    presence: B,
    nexusReplyDelivered: p
  }), E = n.listForThread($), U = eu({
    count: E.length,
    lastError: (G = E[0]) == null ? void 0 : G.lastError,
    presence: B,
    nexusReplyDelivered: p
  }), P = se(() => {
    m((ne) => fr(ne, { type: "nexus_reply" })), b.current = !1;
  }, []), T = se(() => {
    let ne = !1;
    try {
      ne = g.hasLiveStream();
    } catch {
      ne = !1;
    }
    m((le) => fr(le, { type: "transport_failure", liveStreamConnected: ne }));
  }, [g]), O = se(
    async (ne) => {
      if (I.current) return;
      const le = n.listForThread($);
      if (le.length) {
        I.current = !0;
        try {
          if (await tu({
            items: le,
            reason: ne,
            threadKey: $,
            metrics: r.current,
            logger: na,
            shouldSend: (fe) => n.list().some((Ie) => Ie.id === fe.id),
            send: async (fe) => {
              const Ie = await g.sendMessage(fe.text, {
                conversationId: y || void 0,
                contactId: w || void 0,
                attachments: fe.attachmentRefs,
                ...fe.modelOverride ? { modelOverride: fe.modelOverride } : {},
                ...fe.reasoningEffort ? { reasoningEffort: fe.reasoningEffort } : {},
                bypassFallback: !0
              });
              return Ie.ok && Ie.transport !== "fallback" && m((re) => fr(re, { type: "nexus_reply" })), Ie;
            },
            onSent: (fe) => n.remove(fe.id),
            onFailed: (fe, Ie) => n.markError(fe.id, Ie)
          }) === "failed") {
            let fe = !1;
            try {
              fe = g.hasLiveStream();
            } catch {
              fe = !1;
            }
            m(
              (Ie) => fr(Ie, { type: "transport_failure", liveStreamConnected: fe })
            );
          }
        } finally {
          I.current = !1, v();
        }
      }
    },
    [g, w, y, n, $]
  );
  W(() => {
    if (!(B === "online" || p)) {
      b.current = !1;
      return;
    }
    nu({
      pending: n.listForThread($).length,
      streaming: h,
      presence: B,
      nexusReplyDelivered: p,
      flushAttempted: b.current
    }) && (b.current = !0, O("auto"));
  }, [O, p, B, n, a, h, $]);
  const Y = se(() => {
    b.current = !0, O("manual");
  }, [O]), z = se(() => {
    const ne = n.cancelThread($);
    if (!ne.length) {
      na.warn("outgoing_queue_cancel_empty", { threadKey: $ });
      return;
    }
    const le = ne.map((he) => he.localTurnId).filter((he) => !!he);
    le.length && g.discardLocalUnsentTurns(le), r.current.record("cancelled", ne.length), v();
  }, [g, n, $]), ge = se(() => {
    r.current.record("enqueued"), v();
  }, []);
  return {
    queue: n,
    revision: a,
    queueCount: E.length,
    bannerText: U,
    // Holding for Nexus is the only reason to skip the host fallback.
    // A missing grant does not. The queue flush retries Nexus on its own.
    bypassFallback: M,
    presence: B,
    nexusReplyDelivered: p,
    threadKey: $,
    retry: Y,
    cancel: z,
    noteNexusReply: P,
    noteTransportFailure: T,
    noteQueued: ge
  };
}
function Er(e, t = Et) {
  const [n, r] = k(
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
  return W(() => e ? (r(t.getState(e)), t.subscribe((o) => {
    o.conversationId === e && r(t.getState(e));
  })) : void 0, [e, t]), n;
}
const Xd = 4e3;
function Nt(e) {
  return !!e && typeof e == "object";
}
function Qd(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (!Nt(n) || typeof n.token != "string" || !n.token) continue;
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
function Zd(e) {
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return null;
    }
  if (!Nt(t) || typeof t.type != "string") return null;
  switch (t.type) {
    case "auth":
      if (typeof t.token != "string") return null;
      const n = Qd(t.identities);
      return {
        type: "auth",
        token: t.token,
        identity: Nt(t.identity) ? t.identity : {},
        apiBaseUrl: typeof t.apiBaseUrl == "string" ? t.apiBaseUrl : void 0,
        ...n ? { identities: n } : {}
      };
    case "voiceCommand":
      return t.action !== "mute" && t.action !== "hangup" && t.action !== "expand" ? null : { type: "voiceCommand", action: t.action };
    case "theme":
      return { type: "theme", theme: Nt(t.theme) ? t.theme : {} };
    case "locale":
      return { type: "locale", locale: String(t.locale || "en") };
    case "route":
      return {
        type: "route",
        route: t.route === "scene" ? "scene" : "chat",
        params: Nt(t.params) ? t.params : void 0
      };
    case "appRoute":
      return {
        type: "appRoute",
        context: Nt(t.context) ? t.context : null
      };
    case "wakeUnlock":
      return { type: "wakeUnlock", unlocked: t.unlocked !== !1 };
    case "openContact":
      return { type: "openContact", contactId: String(t.contactId || "") };
    case "pageSitemap":
      return { type: "pageSitemap", pages: eh(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: nh(t.screen) };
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
      return rh(t);
    default:
      return null;
  }
}
function eh(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!Nt(n)) continue;
    const r = typeof n.path == "string" ? n.path.trim() : "";
    r && t.push({
      path: r,
      title: typeof n.title == "string" ? n.title : r,
      ...typeof n.summary == "string" ? { summary: n.summary } : {}
    });
  }
  return t;
}
function th(e) {
  if (!Nt(e)) return null;
  const t = typeof e.name == "string" ? e.name.trim() : "";
  if (!t) return null;
  const n = Nt(e.parameters) ? e.parameters : null;
  return {
    name: t,
    description: typeof e.description == "string" ? e.description : void 0,
    ...n ? {
      parameters: {
        type: typeof n.type == "string" ? n.type : "object",
        properties: Nt(n.properties) ? n.properties : {},
        ...Array.isArray(n.required) ? { required: n.required.map(String) } : {}
      }
    } : {}
  };
}
function nh(e) {
  if (!Nt(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(th).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function rh(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, Xd);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let Gi = [];
function Da() {
  return typeof window > "u" ? Gi : window.__ANX_PENDING_HOST_MSGS || [];
}
function Oa(e) {
  if (typeof window > "u") {
    Gi = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function ah(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = Da();
  Oa([...t.filter((n) => n.type !== e.type), e]);
}
function sh() {
  const e = Da();
  return Oa(e.filter((t) => t.type === "prefillComposer")), e;
}
function oh(e) {
  Oa(Da().filter((t) => t.type !== e));
}
function Yi(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = Zd(n.data);
    r && (ah(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of sh())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function Fy(e, t) {
  const n = Yi({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const ih = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function lh(e, t) {
  var a;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && ih.has(r.contactType) ? r.contactId : ((a = e.selectedAgentId) == null ? void 0 : a.trim()) || "";
}
function ch(e, t) {
  var a;
  const n = lh(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function uh(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = ch(n, e.message.contactId);
    t = !!r, r && Yt(e.chat, r).catch((a) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: a instanceof Error ? a.message : String(a)
      });
    });
  } finally {
    oh("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function dh(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function hh(e, t) {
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
function fh(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function mh(e, t) {
  if (t != null && t.length) {
    const n = ru(e, t), r = new Map(n.map((a, o) => [a.contactId, o]));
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
  const [i, l] = k(!1), [c, d] = k(() => e ? po(e) ? null : e : null);
  return W(() => {
    if (l(!1), !e) {
      d(null);
      return;
    }
    if (!po(e)) {
      d(e);
      return;
    }
    let p = !1, m = null;
    return d(null), Ed(e, { assetId: t }).then((b) => {
      if (p) {
        URL.revokeObjectURL(b);
        return;
      }
      m = b, d(b);
    }).catch(() => {
      p || d(e);
    }), () => {
      p = !0, m && URL.revokeObjectURL(m);
    };
  }, [e, t]), !c || i ? /* @__PURE__ */ s(It, { children: o }) : /* @__PURE__ */ s("img", { src: c, alt: n, className: r, style: a, onError: () => l(!0) });
}
function ph(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function gh({
  contact: e,
  active: t,
  highlighted: n,
  onOpen: r,
  onContext: a,
  onLongPress: o
}) {
  var d, p;
  const i = ((p = (d = e.name) == null ? void 0 : d.slice(0, 1)) == null ? void 0 : p.toUpperCase()) || "?", l = V(null), c = () => {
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
function yh({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: a,
  slots: o,
  onActionSheet: i
}) {
  const l = mh(t, n), c = o == null ? void 0 : o.contactRow, d = async (p) => {
    await Yt(e, p.id, p);
  };
  return /* @__PURE__ */ s("div", { className: "nexus-chat__list", role: "list", children: l.map((p) => {
    const m = p.id === r;
    return c ? /* @__PURE__ */ s("div", { role: "listitem", children: /* @__PURE__ */ s(
      c,
      {
        contact: p,
        active: m,
        onOpen: () => void d(p)
      }
    ) }, p.id) : /* @__PURE__ */ s(
      gh,
      {
        contact: p,
        active: m,
        highlighted: Ra(
          {
            virtualEmployeeId: p.virtualEmployeeId,
            agentId: p.agentId,
            contactId: p.id,
            id: p.id
          },
          a
        ),
        onOpen: () => void d(p),
        onContext: (b) => {
          b.preventDefault(), i == null || i(p.id);
        },
        onLongPress: () => i == null ? void 0 : i(p.id)
      },
      p.id
    );
  }) });
}
$a.setOptions({ gfm: !0, breaks: !0 });
const bh = "nexus-chat-markdown";
function vh(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var a;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (a = n.parentNode) == null || a.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function _h(e) {
  const t = $a.parse(String(e || ""), { async: !1 }), n = Hi.sanitize(t, { USE_PROFILES: { html: !0 } });
  return vh(n);
}
function xh(e) {
  return e === "error" || e === "reverted";
}
function Ih(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function Ch(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return su(t);
}
function kh(e) {
  const t = e.runs, n = t.filter((i) => xh(i.status)).length, r = Ih(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: a, plain: o } = au(t);
  if (!e.expanded) {
    const i = e.streaming, l = [...t].reverse().find((d) => d.status === "running") ?? t[t.length - 1], c = l && "tool" in l && l.tool || "a tool";
    return {
      mode: i ? "working" : "summary",
      items: a.map((d) => ({ run: d, fadeLevel: 0 })),
      hiddenCount: o.length,
      errorCount: n,
      summary: i ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: i ? null : Ch(t)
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
function Nh({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = ou(e.result), [a, o] = k(Date.now()), [i, l] = k(!1), [c, d] = k(null), [p, m] = k(!1);
  if (W(() => {
    if (!r || r.wakeUp) return;
    const S = window.setInterval(() => o(Date.now()), 250);
    return () => window.clearInterval(S);
  }, [r]), W(() => {
    !r || r.wakeUp || p || !t || io(r, a) && (m(!0), g());
  }, [r, a, t, p]), !Di(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ s("span", { children: "Check-back complete" }) });
  const b = iu(r, a), I = lu(r, a), v = io(r, a);
  async function g() {
    if (!(!t || i)) {
      l(!0), d(null);
      try {
        await n.triggerCheckBack(t);
      } catch (S) {
        cu(S) ? d(null) : d(S instanceof Error ? S.message : String(S));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: "Check-back" }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ s("div", { children: b && !v ? uu(I / 1e3) : v ? "Due now" : "—" })
    ] }),
    t ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn",
        disabled: i,
        onClick: () => void g(),
        children: i ? "Triggering…" : "Resume now"
      }
    ) : null,
    c ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: c }) : null
  ] });
}
function wh({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, o] = k(!1), i = t ?? a, l = du(r);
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
function Sh({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = hu(e.result), [a, o] = k(""), [i, l] = k(!1), [c, d] = k(!1), [p, m] = k(!1), [b, I] = k(null);
  if (!r) return null;
  const v = async () => {
    if (!(c || p)) {
      d(!0), I(null);
      try {
        const g = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: a.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!g.ok) {
          I(g.message || "Could not mark as not applicable");
          return;
        }
        m(!0), l(!1);
      } catch (g) {
        I(g instanceof Error ? g.message : String(g));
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
      p ? /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: "Flagged as not applicable" }) : /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-precedent-chip__action",
          "aria-expanded": i,
          disabled: c,
          onClick: () => l((g) => !g),
          children: "Not applicable"
        }
      )
    ] }),
    i && !p ? /* @__PURE__ */ u("span", { style: { display: "inline-flex", gap: 4 }, children: [
      /* @__PURE__ */ s(
        "input",
        {
          className: "nexus-precedent-chip__reason",
          type: "text",
          placeholder: "Why did it not fit? (optional)",
          "aria-label": "Why the precedent did not apply",
          value: a,
          disabled: c,
          onChange: (g) => o(g.target.value),
          onKeyDown: (g) => {
            g.key === "Enter" && v();
          }
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: c,
          onClick: () => void v(),
          children: "Send"
        }
      )
    ] }) : null,
    b ? /* @__PURE__ */ s("span", { className: "nexus-chat__error", children: b }) : null
  ] });
}
function vo(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function Ah({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [o, i] = k(() => vo(a));
  W(() => {
    vo(a) && i(!0);
  }, [a]);
  const l = a === "error" || a === "mode_blocked" || a === "reverted" ? "nexus-chat__tool-row--error" : a === "needs_approval" ? "nexus-chat__tool-row--approval" : "";
  if (t && Di(e.tool))
    return /* @__PURE__ */ u("div", { className: `nexus-chat__tool-row ${l}`.trim(), children: [
      /* @__PURE__ */ s("strong", { children: e.label || e.tool }),
      /* @__PURE__ */ u("span", { children: [
        " · ",
        a
      ] }),
      /* @__PURE__ */ s(Nh, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = fu(e.result), d = mu(e), p = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
  return /* @__PURE__ */ u("div", { className: `nexus-chat__tool-row ${l}${o ? " nexus-chat__tool-row--open" : ""}`.trim(), children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__tool-head",
        "aria-expanded": o,
        onClick: () => i((m) => !m),
        children: [
          /* @__PURE__ */ s("strong", { children: d.name }),
          d.server ? /* @__PURE__ */ s("span", { className: "nexus-chat__tool-server", children: d.server }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat__tool-status", children: d.status }),
          /* @__PURE__ */ s("span", { className: "nexus-chat__tool-chev", "aria-hidden": "true", children: o ? "▾" : "▸" })
        ]
      }
    ),
    pu(e) ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(wh, { ...gu(e) }) }) : null,
    t ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(Sh, { run: e, chat: t, conversationId: n }) }) : null,
    c.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__media-strip", role: "list", children: c.map((m) => /* @__PURE__ */ s(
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
        children: /* @__PURE__ */ s("img", { src: m.imageUrl, alt: m.label })
      },
      `${m.index}-${m.imageUrl}`
    )) }) : null,
    d.files.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: d.files.map((m, b) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => r == null ? void 0 : r({
          id: m.fileId || `file-${m.label}-${b}`,
          name: m.label,
          mimeType: m.mimeType,
          url: m.presignedUrl,
          downloadUrl: m.presignedUrl
        }),
        children: m.label
      },
      `${m.fileId || m.label}-${b}`
    )) }) : null,
    o ? /* @__PURE__ */ u("div", { className: "nexus-chat__tool-details", children: [
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null,
      d.resultText ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: d.resultText }) : null,
      p ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: p }) : null
    ] }) : null
  ] });
}
function Th({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: a
}) {
  const [o, i] = k(!1), l = kh({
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
              Ah,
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
const Mh = 80, Eh = 48;
function Rh(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function Ph(e, t) {
  const n = Rh(e), r = "mimeType" in e && e.mimeType || null;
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
function kr({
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
  autoVoice: p,
  onCancelSpeak: m,
  onToggleAutoVoice: b,
  onOpenVoiceSettings: I,
  chunkHighlight: v = !0
}) {
  const g = V(null), S = Er(a ?? null), y = V(!0), w = V(a ?? null), _ = V(null), h = V(!1);
  if (Bi(() => {
    const A = g.current;
    if (!A) return;
    const j = w.current !== (a ?? null);
    w.current = a ?? null;
    const B = _.current;
    if (!j && B) {
      const $ = A.scrollHeight - B.height;
      $ > 0 && (A.scrollTop += $), _.current = null, y.current = !1;
      return;
    }
    (j || y.current) && (A.scrollTop = A.scrollHeight, y.current = !0);
  }, [e, t, a]), W(() => {
    l || (h.current = !1);
  }, [l]), W(() => {
    if (!g.current || !t || !y.current) return;
    let j = 0;
    const B = () => {
      g.current && y.current && (g.current.scrollTop = g.current.scrollHeight, j = requestAnimationFrame(B));
    };
    return j = requestAnimationFrame(B), () => cancelAnimationFrame(j);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const C = () => {
    if (!c || !i || l || h.current) return;
    const A = g.current;
    h.current = !0, _.current = A ? { count: e.length, height: A.scrollHeight } : null, c();
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: g,
      className: "nexus-chat__thread",
      role: "log",
      "aria-live": "polite",
      onScroll: () => {
        const A = g.current;
        A && (y.current = A.scrollHeight - A.scrollTop - A.clientHeight <= Mh, A.scrollTop <= Eh && C());
      },
      children: [
        l ? /* @__PURE__ */ s("div", { className: "nexus-chat__load-older", style: { textAlign: "center", fontSize: 11, color: "var(--nx-chat-muted)" }, children: "Loading older messages…" }) : i && c ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__load-older nexus-chat__chip nexus-chat__chip--clickable",
            onClick: C,
            children: "Load older messages"
          }
        ) : null,
        e.map((A) => {
          var E;
          const j = A.role === "user", B = !j && t && A === e[e.length - 1] && !((E = A.text) != null && E.trim()), $ = yu(A), N = bu(A), M = A.id === d;
          return /* @__PURE__ */ u(
            "div",
            {
              "data-turn-id": A.id,
              className: `nexus-chat__turn nexus-chat__turn--${j ? "user" : "assistant"}${B ? " nexus-chat__turn--streaming" : ""}${$ ? " nexus-chat__turn--voice" : ""}${N ? " nexus-chat__turn--chat-only" : ""}${M ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": $ ? "voice" : N ? "chat_only" : void 0,
              style: M ? { position: "relative" } : void 0,
              children: [
                M ? /* @__PURE__ */ u("div", { className: "nexus-chat__speaking-controls", children: [
                  /* @__PURE__ */ s("button", { type: "button", onClick: m, title: "Stop speaking", "aria-label": "Stop speaking", children: "⏹" }),
                  /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      onClick: b,
                      title: p ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-label": p ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-pressed": p ? "true" : "false",
                      children: p ? "🔊" : "🔇"
                    }
                  ),
                  I ? /* @__PURE__ */ s("button", { type: "button", onClick: I, title: "Voice settings", "aria-label": "Voice settings", children: "⚙️" }) : null
                ] }) : null,
                A.senderName || $ ? /* @__PURE__ */ u("div", { style: { fontSize: 11, color: "var(--nx-chat-muted)", marginBottom: 4 }, children: [
                  $ ? /* @__PURE__ */ s("span", { title: "Spoken in a call", children: "🎙 " }) : null,
                  A.senderName
                ] }) : null,
                N ? /* @__PURE__ */ s(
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
                    className: bh,
                    dangerouslySetInnerHTML: { __html: _h(A.text) }
                  }
                ) : null,
                (A.attachments || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: (A.attachments || []).map((U, P) => {
                  const T = Ph(U, P);
                  return /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__chip nexus-chat__chip--clickable",
                      onClick: () => o == null ? void 0 : o(T),
                      children: T.name
                    },
                    `${A.id}-att-${P}`
                  );
                }) }) : null,
                (A.cards || []).map((U, P) => /* @__PURE__ */ u("article", { className: "nexus-chat__fallback-card", "data-nexus-card": U.kind || "card", children: [
                  U.title ? /* @__PURE__ */ s("strong", { children: U.title }) : null,
                  U.body ? /* @__PURE__ */ s("p", { children: U.body }) : null
                ] }, U.id || `${A.id}-card-${P}`)),
                /* @__PURE__ */ s(
                  Th,
                  {
                    runs: A.toolEvents || [],
                    streaming: !!(t && A === e[e.length - 1] && !j),
                    chat: r,
                    conversationId: a,
                    onOpenFile: o
                  }
                ),
                M && v && S.chunk ? /* @__PURE__ */ s("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
                  length: Math.max(S.chunk.total, S.chunk.index + 1)
                }).map((U, P) => /* @__PURE__ */ s(
                  "span",
                  {
                    className: `nexus-chat__chunk-dot${P < S.chunk.index ? " is-done" : P === S.chunk.index ? " is-playing" : " is-queued"}`
                  },
                  P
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
function Ji(e, t) {
  const n = t.trim();
  return n ? e.trim() ? /\s$/.test(e) ? `${e}${n}` : `${e} ${n}` : n : e;
}
const Xi = "anx.chat.dictation", Qi = "anx.chat.listCollapsed", Lh = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function Uh(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function Zi(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function _o(e) {
  return e ? Uh(e).some((r) => Lh.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function $h(e) {
  const t = Pa(e || []);
  return t.find((r) => Zi(r).includes("whisper")) || t[0] || null;
}
function Bh(e) {
  var i, l;
  const t = e.models || [], n = Pa(t), r = ((i = e.prefs) == null ? void 0 : i.sttModelId) || "", a = n.find((c) => c.id === r || c.modelRef === r) || $h(n), o = ((l = e.prefs) == null ? void 0 : l.method) || "phone";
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
    return a && lo(a) ? { method: "model", sttModel: a, note: null } : {
      method: "phone",
      sttModel: null,
      note: e.phoneAvailable ? "No speech model is on this subscription. Using the phone microphone." : "No speech model is on this subscription."
    };
  if (e.preferWorkload && a && lo(a))
    return { method: "model", sttModel: a, note: null };
  if (e.phoneAvailable) return { method: "phone", sttModel: a, note: null };
  if (a) {
    const c = Zi(a).includes("whisper");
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
function xo(e) {
  try {
    const t = e.getItem(Qi);
    if (t === "1") return !0;
    if (t === "0") return !1;
  } catch {
  }
  return null;
}
function Dh(e, t) {
  try {
    e.setItem(Qi, t ? "1" : "0");
  } catch {
  }
}
function Oh(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function Fh(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function Io(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function jh(e) {
  try {
    const t = e.getItem(Xi);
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
function qh(e, t) {
  try {
    e.setItem(Xi, JSON.stringify(t));
  } catch {
  }
}
function Hh() {
  return !1;
}
const el = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function Wh(e, t) {
  return ("filename" in e && typeof e.filename == "string" ? e.filename.trim() : "") || `Attachment ${t + 1}`;
}
function Co(e, t) {
  var o;
  const n = t == null ? void 0 : t.trim();
  if (!n) return null;
  const r = e.find((i) => i.id === n);
  if (!r || r.type !== "agent" && r.type !== "asset_agent") return null;
  const a = (r.agentId || r.id).trim();
  return a ? { agentId: a, virtualEmployeeId: ((o = r.virtualEmployeeId) == null ? void 0 : o.trim()) || null } : null;
}
function zh(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && el.has(n.status)))
      return n;
  }
  return null;
}
function Vh(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function Kh(e, t) {
  var l, c, d, p, m, b, I;
  const n = zh(e), r = !!(t != null && t.callSid && t.status && !el.has(t.status)), a = n == null ? void 0 : n.dialIn, o = ((l = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : l.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, i = ((d = a == null ? void 0 : a.accessCode) == null ? void 0 : d.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((p = n == null ? void 0 : n.toMasked) == null ? void 0 : p.trim()) || null,
    dialIn: o || i ? { phone: o, accessCode: i } : null,
    error: n ? ((m = n.errorMessage) == null ? void 0 : m.trim()) || ((b = t == null ? void 0 : t.errorMessage) == null ? void 0 : b.trim()) || null : ((I = t == null ? void 0 : t.errorMessage) == null ? void 0 : I.trim()) || Vh(e)
  };
}
function Rr() {
  return window;
}
function _a() {
  if (typeof window > "u") return !1;
  const e = Rr();
  return !!(e.SpeechRecognition || e.webkitSpeechRecognition);
}
function tl() {
  var e;
  return typeof window > "u" ? !1 : typeof ((e = Rr().ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
function Pr(e) {
  var n;
  const t = (n = Rr().ReactNativeWebView) == null ? void 0 : n.postMessage;
  t && t(JSON.stringify(e));
}
function nl(e) {
  if (typeof e == "string")
    try {
      const t = JSON.parse(e);
      return t && typeof t == "object" ? t : null;
    } catch {
      return null;
    }
  return e && typeof e == "object" ? e : null;
}
function Gh(e = 1500) {
  return _a() ? Promise.resolve(!0) : tl() ? new Promise((t) => {
    let n = !1;
    const r = (i) => {
      n || (n = !0, window.removeEventListener("message", a), clearTimeout(o), t(i));
    }, a = (i) => {
      const l = nl(i.data);
      (l == null ? void 0 : l.type) === "speechAvailability" && r(l.available === !0);
    }, o = setTimeout(() => r(!1), e);
    window.addEventListener("message", a), Pr({ type: "speechProbe" });
  }) : Promise.resolve(!1);
}
function Yh(e) {
  const t = Rr(), n = t.SpeechRecognition || t.webkitSpeechRecognition;
  if (!n) throw new Error("Speech recognition is not available on this device.");
  const r = new n();
  r.lang = e || "en-US", r.continuous = !0, r.interimResults = !0;
  let a = "", o = null;
  return r.onresult = (i) => {
    var d, p;
    const l = [], c = i.results;
    if (c) {
      for (let m = 0; m < c.length; m++) {
        const b = (p = (d = c[m]) == null ? void 0 : d[0]) == null ? void 0 : p.transcript;
        b && l.push(b);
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
function Jh(e) {
  return new Promise((t, n) => {
    let r = !1;
    const a = (l, c) => {
      r || (r = !0, window.removeEventListener("message", o), clearTimeout(i), l ? n(l) : t(c));
    }, o = (l) => {
      const c = nl(l.data);
      if (!(!c || c.type !== "speechResult" || c.requestId !== e)) {
        if (typeof c.error == "string" && c.error) {
          a(new Error(c.error), "");
          return;
        }
        a(null, typeof c.text == "string" ? c.text : "");
      }
    }, i = setTimeout(() => a(new Error("Speech recognition timed out."), ""), 2e4);
    window.addEventListener("message", o), Pr({ type: "speechStart", requestId: e });
  });
}
function Xh(e) {
  Pr({ type: "speechStop", requestId: e });
}
function ko(e) {
  Pr({ type: "speechCancel", requestId: e });
}
function Qh() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function Zh(e) {
  const t = e.now ?? (() => Date.now()), { recorder: n, releaseStream: r, mimeType: a } = e, o = [], i = t();
  let l = () => {
  }, c = () => {
  };
  const d = new Promise((v, g) => {
    l = v, c = g;
  });
  let p = !1, m = !1;
  const b = (v) => {
    p || (p = !0, r(), v ? c(v) : l(new Blob(o, { type: n.mimeType || a })));
  };
  n.ondataavailable = (v) => {
    v.data.size && o.push(v.data), e.onChunk && v.data.size && v.data.arrayBuffer().then((g) => {
      var S;
      return (S = e.onChunk) == null ? void 0 : S.call(e, g);
    }).catch(() => {
    });
  }, n.onerror = () => b(new Error("Recording failed.")), n.onstop = () => b();
  const I = () => {
    if (!(m || p))
      if (m = !0, n.state !== "inactive")
        try {
          n.stop();
        } catch {
          b();
        }
      else
        b();
  };
  return {
    stop: () => (I(), d),
    cancel: I,
    elapsedMs: () => Math.max(0, t() - i)
  };
}
async function ef(e) {
  var o;
  if (typeof navigator > "u" || !((o = navigator.mediaDevices) != null && o.getUserMedia))
    throw new Dt("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new Dt("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (i) {
    throw new Dt(vu(i));
  }
  const n = Qh(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), a = Zh({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((i) => i.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), a;
}
async function tf(e, t) {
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
function gt(e, t) {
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
function nf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...gt(t, e), children: /* @__PURE__ */ s("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function rl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...gt(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ s("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ s("path", { d: "M12 18v3.5" })
  ] });
}
function al({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...gt(t, e), children: /* @__PURE__ */ s("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function xa({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...gt(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ s("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ s("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function sl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...gt(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ s("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function No({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...gt(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M12 20V4" }),
    /* @__PURE__ */ s("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function rf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...gt(t, e), children: /* @__PURE__ */ s("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function af({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...gt(t, e), children: /* @__PURE__ */ s("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function sf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...gt(t, e), children: /* @__PURE__ */ s("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function of({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...gt(t, e), children: /* @__PURE__ */ s("path", { d: "M12 5v14M5 12h14" }) });
}
function lf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...gt(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ s("path", { d: "m16 16 4 4" })
  ] });
}
function cf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...gt(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function uf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...gt(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "3", y: "4.5", width: "18", height: "4.5", rx: "1.2" }),
    /* @__PURE__ */ s("path", { d: "M5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18.5V9" }),
    /* @__PURE__ */ s("path", { d: "M10 13h4" })
  ] });
}
const wo = ["low", "high", "xhigh"];
function ol(e) {
  if (!(e != null && e.length)) return [...wo];
  const t = wo.filter((n) => e.includes(n));
  return t.length ? [...t] : [...e];
}
function _r(e) {
  return e === "xhigh" ? "xHigh" : e === "none" ? "None" : e.charAt(0).toUpperCase() + e.slice(1);
}
function il(e, t) {
  const n = ol(t);
  return e && n.includes(e) ? e : n[n.length - 1];
}
function df(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function hf(e) {
  return e !== "off";
}
function ff(e) {
  return e === "clear_queue";
}
const ra = {
  speaking: !1,
  text: null,
  turnId: null,
  agentId: null,
  audioUrl: null,
  chunk: null
};
function mf(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function pf(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let a = { ...ra }, o = !1, i = !1;
  const l = (v) => v ?? "__default__", c = (v) => {
    const g = { ...a, ...v };
    g.speaking === a.speaking && g.text === a.text && g.turnId === a.turnId && g.agentId === a.agentId && g.audioUrl === a.audioUrl && mf(g.chunk, a.chunk) || (a = g, r.forEach((S) => {
      try {
        S(a);
      } catch {
      }
    }));
  };
  function d(v) {
    const g = l(v);
    let S = t.get(g);
    return S || (S = e.createController(v), t.set(g, S)), S;
  }
  function p(v, g) {
    return v.chunk ? { ...v.chunk, status: g } : null;
  }
  async function m() {
    var v, g;
    if (!o) {
      o = !0;
      try {
        for (; n.length > 0 && !i; ) {
          const S = n.shift();
          c({
            speaking: !0,
            text: S.text,
            turnId: S.turnId,
            agentId: S.agentId,
            chunk: p(S, "playing")
          });
          try {
            const y = d(S.agentId);
            if (S.prepared && typeof y.playPrepared == "function") {
              const w = await S.prepared;
              w ? (c({ audioUrl: w.audioUrl }), await y.playPrepared(w.audioUrl)) : (await y.speak(S.text, { forceRecreate: !0 }), c({ audioUrl: ((v = y.getState) == null ? void 0 : v.call(y).audioUrl) ?? null }));
            } else
              await y.speak(S.text, { forceRecreate: !0 }), c({ audioUrl: ((g = y.getState) == null ? void 0 : g.call(y).audioUrl) ?? null });
          } catch (y) {
            console.warn("[chat] auto-speak chunk failed", y);
          }
          S.chunk && c({ chunk: p(S, "done") });
        }
      } finally {
        o = !1, n.length === 0 && c({ ...ra });
      }
    }
  }
  const b = () => {
    for (const v of t.values())
      try {
        v.cancel();
      } catch {
      }
  }, I = () => {
    var v;
    for (const g of n)
      try {
        (v = g.prepareAbort) == null || v.abort();
      } catch {
      }
  };
  return {
    speak(v, g, S = null, y = null) {
      var A;
      const w = String(v || "").trim();
      if (!w) return;
      i = !1;
      const _ = l(g);
      if (!(!!S && n.some((j) => l(j.agentId) === _ && j.turnId === S))) {
        for (let j = n.length - 1; j >= 0; j -= 1)
          if (l(n[j].agentId) === _) {
            try {
              (A = n[j].prepareAbort) == null || A.abort();
            } catch {
            }
            n.splice(j, 1);
          }
      }
      const C = { text: w, agentId: g, turnId: S, chunk: y };
      if (e.parallel !== !1) {
        const j = d(g);
        if (typeof j.prepare == "function") {
          const B = typeof AbortController < "u" ? new AbortController() : void 0;
          C.prepareAbort = B, C.prepared = j.prepare(w, { signal: B == null ? void 0 : B.signal }).catch(() => null);
        }
      }
      n.push(C), m();
    },
    interrupt() {
      var g;
      const v = df(((g = e.getInterruptPolicy) == null ? void 0 : g.call(e)) ?? "skip_current");
      hf(v) && (b(), ff(v) && (I(), n.length = 0));
    },
    cancel() {
      i = !0, I(), n.length = 0, b(), c({ ...ra });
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
    subscribe(v) {
      return r.add(v), v(a), () => {
        r.delete(v);
      };
    }
  };
}
const ll = "anx-chat-auto-voice";
function jy(e = !1) {
  try {
    const t = localStorage.getItem(ll);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function qy(e) {
  try {
    localStorage.setItem(ll, e ? "1" : "0");
  } catch {
  }
}
function cl(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function gf(e) {
  const t = e.trim();
  let n = 5381;
  for (let r = 0; r < t.length; r += 1)
    n = (n << 5) + n + t.charCodeAt(r) | 0;
  return `${t.length}:${n}`;
}
function ul(e) {
  const {
    conversationId: t,
    agentId: n,
    createController: r,
    getInterruptPolicy: a,
    turns: o,
    streaming: i,
    autoVoice: l,
    enabled: c = !0,
    chunkingConfig: d = _u,
    idleTimeoutMs: p = 15 * 60 * 1e3,
    store: m = Et
  } = e, b = V(r);
  b.current = r;
  const I = V(a);
  I.current = a;
  const v = V(n);
  v.current = n;
  const g = V(t);
  g.current = t;
  const S = V(d);
  S.current = d;
  const y = V(null);
  y.current === null && (y.current = pf({
    createController: (M) => b.current(M),
    getInterruptPolicy: () => {
      var M;
      return ((M = I.current) == null ? void 0 : M.call(I)) ?? "skip_current";
    },
    parallel: S.current.parallel
  }));
  const w = y.current, [_, h] = k(() => w.getState());
  W(() => w.subscribe((E) => {
    h(E);
    const U = g.current;
    U && (E.speaking && E.text ? m.speakingStart(U, E.turnId ?? "", E.text, {
      agentId: E.agentId,
      source: "auto",
      chunk: E.chunk,
      audioUrl: E.audioUrl
    }) : m.speakingEnd(U, { source: "auto" }), E.chunk && m.chunkProgress(U, E.chunk, E.audioUrl));
  }), [w, m]), W(() => t ? m.subscribe((E) => {
    if (E.conversationId === t) {
      if (E.type === "cancel-speech") {
        w.cancel();
        return;
      }
      E.type === "auto-voice-toggle" && !E.enabled && w.cancel();
    }
  }) : void 0, [t, w, m]), W(() => {
    l || w.cancel();
  }, [l, w]);
  const C = V(/* @__PURE__ */ new Map()), A = V(/* @__PURE__ */ new Map());
  W(() => {
    var ne;
    if (!l || !c) return;
    const M = o[o.length - 1];
    if (!M || M.role !== "assistant" || !((ne = M.text) != null && ne.trim())) return;
    const E = M.text.trim(), U = cl(M), P = g.current, T = gf(E);
    if (!i && P && m.isSpoken(P, T)) return;
    const O = o.lastIndexOf(M), Y = [...o.slice(0, O)].reverse().find((le) => le.role === "user");
    if (P && Y && !m.isLocalUserTurn(P, xu(Y.text || ""))) {
      m.markSpoken(P, T);
      return;
    }
    if (P && m.isStandby(p)) {
      m.markSpoken(P, T);
      return;
    }
    let z = C.current.get(U) ?? 0;
    const ge = Iu(E, S.current).length;
    let G = A.current.get(U) ?? 0;
    for (; ; ) {
      const le = Cu(E, z, i, S.current);
      if (!le) break;
      z = le.to, C.current.set(U, z);
      const he = G;
      if (G += 1, A.current.set(U, G), le.skip) {
        P && m.chunkProgress(P, {
          index: he,
          total: ge,
          from: le.from,
          to: le.to,
          status: "done"
        });
        continue;
      }
      w.speak(le.text, v.current, M.id ?? null, {
        index: he,
        total: ge,
        from: le.from,
        to: le.to
      });
    }
    !i && z >= E.length && P && m.markSpoken(P, T);
  }, [l, c, i, o, w, m, p]);
  const [j, B] = k(() => l && m.isStandby(p));
  W(() => {
    var T;
    const M = () => B(l && m.isStandby(p));
    M();
    const E = m.getLastLocalActivityAt();
    if (E == null) return;
    const U = Math.max(0, E + p - Date.now()), P = setTimeout(M, U + 1e3);
    return (T = P.unref) == null || T.call(P), () => clearTimeout(P);
  }, [m, p, o, i, l]);
  const $ = se(() => {
    w.cancel();
  }, [w]), N = se(() => {
    w.interrupt();
  }, [w]);
  return {
    queue: w,
    speaking: _.speaking,
    speakingText: _.text,
    speakingTurnId: _.turnId,
    cancel: $,
    interrupt: N,
    standby: j
  };
}
const yf = "Hi, this is how I sound.";
function mr(e) {
  return e instanceof Error ? e.message : String(e ?? "");
}
function dl({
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
  onChanged: p
}) {
  const [m, b] = k(null), [I, v] = k([]), [g, S] = k([]), [y, w] = k(!1), [_, h] = k(null), [C, A] = k(""), [j, B] = k(""), [$, N] = k(!1), [M, E] = k(!1), [U, P] = k(null), [T, O] = k(null), Y = V(null), z = se(() => {
    const J = Y.current;
    if (J) {
      try {
        J.pause(), J.src = "";
      } catch {
      }
      Y.current = null;
    }
  }, []);
  W(() => {
    if (!e) return;
    let J = !1;
    return w(!0), h(null), P(null), O(null), (async () => {
      try {
        const [Ne, we] = await Promise.all([
          r ? ku(n, { agentId: r, virtualAgentId: a }).catch(() => null) : Promise.resolve(null),
          Oi(n, "tts").catch(() => [])
        ]);
        if (J) return;
        b(Ne), v(we), A((Ne == null ? void 0 : Ne.ttsModelId) ?? ""), B((Ne == null ? void 0 : Ne.ttsVoicePreset) ?? "");
      } catch (Ne) {
        J || h(mr(Ne) || "Could not load voice settings.");
      } finally {
        J || w(!1);
      }
    })(), () => {
      J = !0;
    };
  }, [e, n, r, a]), W(() => {
    if (!e) return;
    const J = C || (m == null ? void 0 : m.effectiveTtsModelId) || i || "";
    if (!n || !J) {
      S([]);
      return;
    }
    let Ne = !1;
    return Nu(n, { modelId: J }).then((we) => {
      Ne || S(we.voices);
    }).catch(() => {
      Ne || S([]);
    }), () => {
      Ne = !0;
    };
  }, [e, n, C, m == null ? void 0 : m.effectiveTtsModelId, i]), W(() => z, [z, C]);
  const ge = (m == null ? void 0 : m.canAdjust) !== !1 && !!r, G = !!(m != null && m.ttsModelId), ne = ue(
    () => {
      var J;
      return C || (m == null ? void 0 : m.effectiveTtsModelId) || i || ((J = I.find((Ne) => Ne.runnable !== !1)) == null ? void 0 : J.id) || "";
    },
    [C, m == null ? void 0 : m.effectiveTtsModelId, i, I]
  ), le = ue(
    () => j || (C ? "" : m == null ? void 0 : m.effectiveVoicePreset) || (C ? "" : l) || "",
    [j, C, m == null ? void 0 : m.effectiveVoicePreset, l]
  ), he = ue(() => {
    const J = g.map((we) => ({ id: we.id, title: we.title || we.id })), Ne = j.trim();
    return Ne && !J.some((we) => we.id === Ne) && J.unshift({ id: Ne, title: `${Ne} (custom)` }), J;
  }, [g, j]), fe = se(async () => {
    if (!(!n || !r)) {
      N(!0), P(null), O(null);
      try {
        const J = C ? await wu(n, {
          agentId: r,
          ttsModelId: C,
          ttsVoicePreset: j.trim() || null,
          virtualAgentId: a
        }) : await co(n, { agentId: r, virtualAgentId: a });
        b(J), A((J == null ? void 0 : J.ttsModelId) ?? ""), B((J == null ? void 0 : J.ttsVoicePreset) ?? ""), O(C ? "Voice saved." : "Reset to the agent default."), p == null || p();
      } catch (J) {
        P(mr(J) || "Could not save voice settings.");
      } finally {
        N(!1);
      }
    }
  }, [n, r, a, C, j, p]), Ie = se(async () => {
    if (!(!n || !r)) {
      N(!0), P(null), O(null);
      try {
        const J = await co(n, { agentId: r, virtualAgentId: a });
        b(J), A(""), B(""), O("Reset to the agent default."), p == null || p();
      } catch (J) {
        P(mr(J) || "Could not reset voice settings.");
      } finally {
        N(!1);
      }
    }
  }, [n, r, a, p]), re = se(async () => {
    if (!(!n || !ne)) {
      z(), E(!0), P(null), O(null);
      try {
        const J = await Su(
          n,
          {
            model: ne,
            text: yf,
            voice: le || void 0,
            voiceSampleRef: C ? void 0 : c ?? void 0,
            voiceSampleTranscript: C ? void 0 : d ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!J.ok) {
          P(J.errorMessage || "The voice test failed.");
          return;
        }
        Y.current = await Au(J.audioUrl);
      } catch (J) {
        P(mr(J) || "The voice test failed.");
      } finally {
        E(!1);
      }
    }
  }, [
    n,
    ne,
    le,
    C,
    c,
    d,
    z
  ]);
  if (!e) return null;
  const tt = I.find((J) => J.id === ne) ?? null, nt = (tt == null ? void 0 : tt.displayName) || ne || "—";
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__context-panel nexus-chat__tts-dialog",
      role: "dialog",
      "aria-label": "Voice settings",
      onClick: (J) => J.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ s("strong", { children: o ? `Voice · ${o}` : "Voice settings" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: t, "aria-label": "Close", children: "×" })
        ] }),
        y ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading voice settings…" }) : null,
        _ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: _ }) : null,
        y ? null : /* @__PURE__ */ u(It, { children: [
          /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: G ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              nt,
              le ? ` · ${le}` : ""
            ] }),
            !G && (m != null && m.effectiveTtsModelId) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
            !(m != null && m.effectiveTtsModelId) && !i ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "No model pinned; the subscription's first TTS model is used." }) : null
          ] }),
          ge ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Override for this agent" }),
            /* @__PURE__ */ u("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ s("span", { children: "Model" }),
              /* @__PURE__ */ u(
                "select",
                {
                  className: "nexus-chat__select",
                  value: C,
                  disabled: $ || !n,
                  onChange: (J) => {
                    A(J.target.value), B("");
                  },
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Use agent default" }),
                    I.map((J) => /* @__PURE__ */ s("option", { value: J.id, children: J.displayName || J.id }, J.id))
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
                  value: j,
                  disabled: $ || !n || !ne,
                  onChange: (J) => B(J.target.value),
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Model default" }),
                    he.map((J) => /* @__PURE__ */ s("option", { value: J.id, children: J.title }, J.id))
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
                  disabled: $ || !n,
                  onClick: () => void fe(),
                  children: $ ? "Saving…" : "Save"
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: $ || !n || !G,
                  onClick: () => void Ie(),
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
              disabled: M || !n || !ne,
              onClick: () => void re(),
              children: M ? "Testing…" : "Test voice"
            }
          ) }),
          U ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: U }) : null,
          T ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: T }) : null
        ] })
      ]
    }
  ) });
}
function So(e) {
  return e instanceof Error ? e.message : e == null ? "" : String(e);
}
function Ao({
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
  bypassFallback: p = !1,
  onFlushQueue: m,
  onCancelQueue: b,
  onQueued: I,
  onNexusReply: v,
  onTransportFailure: g,
  modelOverride: S,
  reasoningEffort: y = null,
  reasoningLevels: w = null,
  onReasoningEffort: _,
  autoVoice: h = !1,
  onToggleAutoVoice: C,
  autoSpeak: A = !0,
  ttsEnabled: j = !0,
  idleTimeoutMs: B,
  speakFallback: $ = null,
  chunkingConfig: N,
  voiceInterruptPolicy: M = "skip_current",
  textScaleDelta: E = 0,
  onTextScaleDelta: U,
  dictationEnabled: P = !0,
  dictationMethod: T = "phone",
  sttModelId: O = null,
  sttLive: Y = !1,
  grantMissing: z = !1,
  dictationNote: ge = null,
  commandClient: G,
  onOpenFile: ne,
  callsEnabled: le = !0,
  onRegisterDraftSetter: he
}) {
  var ce, q, Tt;
  const [fe, Ie] = k(""), [re, tt] = k([]), [nt, J] = k(null), [Ne, we] = k(null), [We, ze] = k("idle"), ye = V(null), te = V(null), _e = V(null), be = V({
    agentId: null,
    virtualEmployeeId: null
  }), Le = V(M);
  Le.current = M;
  const Ue = V(null), Te = V(null), $e = V(null);
  W(() => {
    if (he)
      return he((L) => {
        Ie((K) => Ji(K, L));
      }), () => he(null);
  }, [he]), W(() => {
    const L = _e.current;
    L && (L.style.height = "auto", L.style.height = `${Math.min(L.scrollHeight, 160)}px`);
  }, [fe]);
  const dt = ue(() => {
    if (nt == null) return [];
    const L = nt.toLowerCase();
    return t.filter((K) => K.name.toLowerCase().includes(L)).slice(0, 8);
  }, [t, nt]), Ft = (L) => {
    const K = L.match(/@([^\s@[]*)$/);
    J(K ? K[1] : null);
  }, He = se(async (L = !1) => {
    var at;
    const K = fe.trim();
    if (!K && !re.length) return;
    const de = Tu(K).cleanText || K, Ce = (mt, st, Xe) => {
      i.enqueue({
        threadKey: l,
        text: de,
        attachmentRefs: re,
        modelOverride: S || void 0,
        reasoningEffort: y,
        localTurnId: Xe,
        hold: mt,
        ...st ? { lastError: st } : {}
      }) && (Xe && e.discardLocalUnsentTurns([Xe]), Ie(""), tt([]), I == null || I());
    };
    if (a && !L) {
      Ce("streaming");
      return;
    }
    let Oe;
    try {
      h && ((at = Ue.current) == null || at.interrupt()), Oe = await e.sendMessage(de, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: re.length ? re : void 0,
        ...S ? { modelOverride: S } : {},
        ...y ? { reasoningEffort: y } : {},
        ...p ? { bypassFallback: !0 } : {},
        ...h ? { voiceMode: !0 } : {},
        ...L ? { deliveryMode: "steer" } : {}
      });
    } catch (mt) {
      Oe = { ok: !1, code: "exception", message: mt instanceof Error ? mt.message : "Nexus could not be reached. Try again shortly." };
    }
    if (Oe.ok) {
      Ie(""), tt([]), Oe.transport !== "fallback" && (v == null || v());
      return;
    }
    if (!Mu({ code: Oe.code, message: Oe.message })) return;
    const ct = Oe.localTurnId || Eu(e.getState().turns);
    Ce("unreachable", Oe.message, ct), g == null || g();
  }, [
    p,
    e,
    r,
    n,
    S,
    v,
    I,
    g,
    re,
    y,
    i,
    a,
    fe,
    l
  ]), Pt = async (L) => {
    if (!(L != null && L.length)) return;
    we(null);
    const K = $u("conversation", {
      conversationId: n || void 0
    }), Z = [];
    for (const de of Array.from(L))
      try {
        const Ce = await e.uploadAttachment(de, K);
        Ce != null && Ce.descriptor && Z.push(Ce.descriptor);
      } catch (Ce) {
        we(Ce instanceof Error ? Ce.message : String(Ce));
      }
    tt((de) => [...de, ...Z]), ye.current && (ye.current.value = "");
  }, jt = (L) => {
    const K = `@[${L.name}](${L.id}) `;
    Ie((Z) => Z.replace(/@([^\s@[]*)$/, K)), J(null);
  }, lt = se((L) => {
    const K = L.trim();
    K && Ie((Z) => Z ? `${Z} ${K}` : K);
  }, []), rt = se(async () => {
    if (!Te.current) {
      if (z) {
        we("Sign in with Nexus to chat.");
        return;
      }
      $e.current = null, we(null), ze("recording");
      try {
        if (T === "phone" && (_a() || tl()))
          if (_a()) {
            const K = Yh(typeof navigator < "u" ? navigator.language : "en-US");
            Te.current = {
              cancel: () => K.abort(),
              finish: async (Z) => {
                if (!Z) {
                  K.abort();
                  return;
                }
                const de = K.stop();
                lt(de);
                const Ce = ea({
                  liveText: de,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: K.error()
                });
                if (Ce.action === "fail") throw new Dt(Ce.code);
              }
            };
          } else {
            const K = `stt_${Date.now()}`, Z = Jh(K);
            Z.catch((de) => {
              console.warn("anx.chat.dictation native speech ended", de);
            }), Te.current = {
              cancel: () => ko(K),
              finish: async (de) => {
                if (!de) {
                  ko(K);
                  return;
                }
                Xh(K);
                const Ce = await Z;
                lt(Ce);
                const Oe = ea({
                  liveText: Ce,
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
            throw new Dt("speech-unavailable", { message: ge });
          {
            let K = "", Z = null;
            if (Y && G && O && T !== "direct") {
              const Ce = await Ru(G, { modelId: O }), Oe = Array.isArray(Ce.endpoints) ? Ce.endpoints[0] : null;
              Ce.token && Oe && (Z = Pu({
                wsUrl: Oe,
                token: Ce.token,
                modelId: Ce.modelId || O,
                onPartial: (ct) => {
                  K = ct;
                },
                onFinal: (ct) => {
                  K = `${K} ${ct}`.trim();
                }
              }));
            }
            const de = await ef({
              onChunk: Z ? (Ce) => Z == null ? void 0 : Z.send(Ce) : void 0
            });
            Te.current = {
              cancel: () => {
                de.cancel(), Z == null || Z.close();
              },
              finish: async (Ce) => {
                var st;
                if (!Ce) {
                  de.cancel(), Z == null || Z.close();
                  return;
                }
                const Oe = de.elapsedMs(), ct = await de.stop();
                Z == null || Z.close();
                const at = ea({
                  liveText: K,
                  blobBytes: ct.size,
                  captureMs: Oe,
                  rail: T === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(G && O)
                });
                if (at.action === "fail")
                  throw new Dt(
                    at.code,
                    at.code === "no-speech-model" ? { message: ge } : {}
                  );
                if (at.action === "insert") {
                  lt(at.text);
                  return;
                }
                if (at.action === "send-audio") {
                  const Xe = await tf(ct, "voice-message.webm"), Fe = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [Xe],
                    ...S ? { modelOverride: S } : {},
                    ...y ? { reasoningEffort: y } : {},
                    bypassFallback: !0
                  });
                  if (!Fe.ok) throw new Error(Fe.message || "Could not send the recording.");
                  return;
                }
                ze("working");
                let mt;
                try {
                  mt = await Lu(G, {
                    modelId: O,
                    audioBlob: ct
                  });
                } catch (Xe) {
                  const Fe = So(Xe);
                  throw console.warn("anx.chat.dictation transcribe failed", Fe), new Dt(Uu(Xe));
                }
                if (!((st = mt.text) != null && st.trim())) throw new Dt("no-transcript");
                lt(mt.text);
              }
            };
          }
        }
        const L = $e.current;
        if (L && Te.current) {
          const K = Te.current;
          Te.current = null, await K.finish(L === "commit"), ze("idle");
        }
      } catch (L) {
        Te.current = null, ze("idle");
        const K = So(L) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", K), we(K);
      }
    }
  }, [
    lt,
    e,
    G,
    r,
    n,
    T,
    ge,
    z,
    S,
    y,
    Y,
    O
  ]), Ae = se(async (L) => {
    const K = Te.current;
    if (Te.current = null, !K) {
      $e.current = L ? "commit" : "cancel", ze("idle");
      return;
    }
    ze(L ? "working" : "idle");
    try {
      await K.finish(L);
    } catch (Z) {
      const de = Z instanceof Error ? Z.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", de), we(de);
    } finally {
      ze("idle");
    }
  }, []), Be = (L) => {
    if (L.button === 0) {
      L.preventDefault();
      try {
        L.currentTarget.setPointerCapture(L.pointerId);
      } catch {
      }
      rt();
    }
  }, sn = (L) => {
    if (We !== "recording" && We !== "cancel") return;
    const K = L.currentTarget.getBoundingClientRect(), Z = Io(K, L.clientX, L.clientY);
    ze(Z ? "cancel" : "recording");
  }, wt = (L) => {
    const K = L.currentTarget.getBoundingClientRect(), Z = Io(K, L.clientX, L.clientY);
    Ae(Fh({ leftTarget: Z }) === "commit");
  }, Lt = Ki(e), [Ut, St] = k(!1), [Me, me] = k(!1), pe = Kh(Lt.calls, e.getVoiceSurface()), je = Co(t, r);
  be.current = {
    agentId: (je == null ? void 0 : je.agentId) ?? r ?? null,
    virtualEmployeeId: (je == null ? void 0 : je.virtualEmployeeId) ?? null
  };
  const H = V($);
  H.current = $;
  const Q = ul({
    conversationId: n ?? null,
    agentId: (je == null ? void 0 : je.agentId) ?? r ?? null,
    createController: (L) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const K = be.current, Z = H.current;
      return e.createSpeakTurn({
        agentId: L,
        virtualAgentId: (K == null ? void 0 : K.virtualEmployeeId) ?? null,
        fallbackModelId: (Z == null ? void 0 : Z.modelId) ?? null,
        fallbackVoiceId: (Z == null ? void 0 : Z.voiceId) ?? null,
        fallbackVoiceSampleRef: (Z == null ? void 0 : Z.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (Z == null ? void 0 : Z.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => Le.current,
    turns: Lt.turns,
    streaming: !!a,
    autoVoice: h,
    enabled: A,
    idleTimeoutMs: B,
    chunkingConfig: N
  });
  Ue.current = Q;
  const ht = se(
    async (L) => {
      if (St(!1), !le) return;
      const K = Co(t, r);
      if (!K) {
        const Z = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), we(Z);
        return;
      }
      we(null);
      try {
        L === "browser" ? await e.startBrowserCall({
          agentId: K.agentId,
          conversationId: n || void 0,
          virtualAgentId: K.virtualEmployeeId
        }) : L === "phone" ? await e.createOutboundCall({
          agentId: K.agentId,
          conversationId: n || void 0,
          virtualAgentId: K.virtualEmployeeId
        }) : await e.prepareInboundCall(K.agentId);
      } catch (Z) {
        const de = Z instanceof Error ? Z.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: L, message: de }), we(de);
      }
    },
    [le, e, r, t, n]
  ), $t = se(async () => {
    St(!1);
    const L = pe.agentId, K = pe.callSid;
    if (!(!L || !K)) {
      we(null);
      try {
        await e.endCall({ agentId: L, callSid: K });
      } catch (Z) {
        const de = Z instanceof Error ? Z.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: de }), we(de);
      }
    }
  }, [pe.agentId, pe.callSid, e]), ft = {
    attachments: {
      pending: re.map((L, K) => ({ name: Wh(L, K) })),
      pick: () => {
        var L;
        return (L = ye.current) == null ? void 0 : L.click();
      },
      remove: (L) => tt((K) => K.filter((Z, de) => de !== L))
    },
    dictation: {
      phase: We,
      note: ge,
      onPointerDown: Be,
      onPointerMove: sn,
      onPointerUp: wt,
      onPointerCancel: () => void Ae(!1)
    },
    call: {
      supported: !!(le && je),
      active: pe.active,
      status: pe.status,
      toMasked: pe.toMasked,
      dialIn: pe.dialIn,
      start: ht,
      end: $t
    },
    error: Ne || pe.error
  }, At = d > 0 ? /* @__PURE__ */ u("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ s("span", { children: c || `${d} queued message${d > 1 ? "s" : ""}` }),
    /* @__PURE__ */ u("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => m == null ? void 0 : m(), children: "Retry" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => b == null ? void 0 : b(), children: "Cancel" })
    ] })
  ] }) : null, bt = /* @__PURE__ */ s(
    "input",
    {
      ref: ye,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (L) => void Pt(L.target.files)
    }
  );
  if (o != null && o.composer) {
    const L = o.composer;
    return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
      At,
      /* @__PURE__ */ s(
        L,
        {
          chat: e,
          text: fe,
          setText: Ie,
          send: He,
          streaming: a,
          controls: ft
        }
      ),
      bt
    ] });
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
    At,
    re.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: re.map((L, K) => {
      const Z = L.filename || "attachment", de = L.kind === "entity" ? L.previewUrl || L.url || L.downloadUrl || null : L.kind === "inline" ? `data:${L.mimeType};base64,${L.dataBase64}` : null;
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => ne == null ? void 0 : ne({
            id: L.kind === "entity" ? L.ref : `pending-${K}`,
            name: Z,
            mimeType: "mimeType" in L ? L.mimeType : null,
            url: de
          }),
          children: Z
        },
        K
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__composer-wrap", children: [
      dt.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__mention-menu", role: "listbox", children: dt.map((L) => /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: "nexus-chat__mention-item",
          onClick: () => jt(L),
          children: [
            "@",
            L.name
          ]
        },
        L.id
      )) }) : null,
      We === "recording" || We === "cancel" ? /* @__PURE__ */ s("div", { className: "nexus-chat__record", role: "status", children: We === "cancel" ? "Release to cancel" : "Recording… release to insert, slide off to cancel" }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat__composer-box", children: [
        /* @__PURE__ */ s(
          "textarea",
          {
            ref: _e,
            className: "nexus-chat__input",
            value: fe,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (L) => {
              Ie(L.target.value), Ft(L.target.value);
            },
            onKeyDown: (L) => {
              L.key === "Enter" && !L.shiftKey && (L.preventDefault(), He(L.metaKey || L.ctrlKey));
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
                  var L;
                  return (L = ye.current) == null ? void 0 : L.click();
                },
                "aria-label": "Attach files",
                title: "Attach files",
                children: /* @__PURE__ */ s(nf, {})
              }
            ),
            P ? /* @__PURE__ */ s(
              "button",
              {
                ref: te,
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__hold${We === "recording" ? " nexus-chat__hold--recording" : ""}${We === "cancel" ? " nexus-chat__hold--cancel" : ""}`,
                "aria-label": "Hold to talk",
                title: We === "recording" ? "Recording… release to insert" : "Hold to talk",
                disabled: We === "working",
                onPointerDown: Be,
                onPointerMove: sn,
                onPointerUp: wt,
                onPointerCancel: () => void Ae(!1),
                onContextMenu: (L) => L.preventDefault(),
                children: /* @__PURE__ */ s(rl, {})
              }
            ) : null,
            le ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${pe.active ? " is-on" : ""}`,
                "aria-label": pe.active ? "End call" : "Call",
                title: pe.active ? "End call" : "Call",
                "aria-expanded": Ut,
                disabled: !ft.call.supported && !pe.active,
                onClick: () => {
                  if (pe.active) {
                    $t();
                    return;
                  }
                  St((L) => !L);
                },
                children: /* @__PURE__ */ s(al, {})
              }
            ) : null,
            j ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${h ? " is-on" : ""}${Q.speaking ? " is-speaking" : ""}${h && Q.standby ? " is-standby" : ""}`,
                "aria-pressed": h ? "true" : "false",
                "aria-label": `Auto voice: ${h ? "on" : "off"}`,
                title: h ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  h && Q.cancel(), C == null || C();
                },
                children: [
                  /* @__PURE__ */ s(xa, {}),
                  /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
                ]
              }
            ) : null,
            j ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                "aria-label": "Voice settings",
                title: "Voice settings",
                onClick: () => me(!0),
                children: /* @__PURE__ */ s(sl, {})
              }
            ) : null,
            U ? /* @__PURE__ */ u(It, { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
                  "aria-label": "Decrease chat text size",
                  title: "Decrease chat text size",
                  onClick: () => U(Math.max(-2, E - 1)),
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
                  onClick: () => U(Math.min(3, E + 1)),
                  children: "+A"
                }
              )
            ] }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__composer-bar-right", children: [
            w && w.length && _ ? /* @__PURE__ */ s(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: y ?? "",
                onChange: (L) => _(L.target.value),
                children: w.map((L) => /* @__PURE__ */ s("option", { value: L, children: _r(L) }, L))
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
                  we(null), e.cancelConversation({ conversationId: n }).catch((L) => we(L instanceof Error ? L.message : String(L)));
                },
                children: /* @__PURE__ */ s(af, {})
              }
            ) : null,
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": a ? "Queue message" : "Send message",
                title: a ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !fe.trim() && !re.length,
                onClick: () => void He(),
                children: a ? /* @__PURE__ */ s(rf, {}) : /* @__PURE__ */ s(No, {})
              }
            ),
            a && (fe.trim() || re.length) ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void He(!0),
                children: /* @__PURE__ */ s(No, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (ce = pe.dialIn) != null && ce.phone || (q = pe.dialIn) != null && q.accessCode ? /* @__PURE__ */ u("div", { className: "nexus-chat__call-detail", role: "status", children: [
        pe.dialIn.phone ? `Dial ${pe.dialIn.phone}` : "Dial in",
        pe.dialIn.accessCode ? ` · code ${pe.dialIn.accessCode}` : ""
      ] }) : null,
      pe.active && pe.toMasked ? /* @__PURE__ */ s("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${pe.toMasked}` }) : null,
      Ut && le ? /* @__PURE__ */ u("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void ht("browser"), children: "Browser call" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void ht("phone"), children: "Call my phone" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void ht("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    Ne || pe.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: Ne || pe.error }) : null,
    /* @__PURE__ */ s(
      dl,
      {
        open: Me,
        onClose: () => me(!1),
        client: G ?? null,
        agentId: (je == null ? void 0 : je.agentId) ?? r ?? null,
        virtualAgentId: (je == null ? void 0 : je.virtualEmployeeId) ?? null,
        agentName: ((Tt = t.find((L) => L.id === r)) == null ? void 0 : Tt.name) ?? null,
        fallbackModelId: ($ == null ? void 0 : $.modelId) ?? null,
        fallbackVoiceId: ($ == null ? void 0 : $.voiceId) ?? null,
        fallbackVoiceSampleRef: ($ == null ? void 0 : $.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: ($ == null ? void 0 : $.voiceSampleTranscript) ?? null
      }
    ),
    bt
  ] });
}
var $n = {}, bf = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, hl = {}, yt = {};
let Fa;
const vf = [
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
yt.getSymbolSize = function(t) {
  if (!t) throw new Error('"version" cannot be null or undefined');
  if (t < 1 || t > 40) throw new Error('"version" should be in range from 1 to 40');
  return t * 4 + 17;
};
yt.getSymbolTotalCodewords = function(t) {
  return vf[t];
};
yt.getBCHDigit = function(e) {
  let t = 0;
  for (; e !== 0; )
    t++, e >>>= 1;
  return t;
};
yt.setToSJISFunction = function(t) {
  if (typeof t != "function")
    throw new Error('"toSJISFunc" is not a valid function.');
  Fa = t;
};
yt.isKanjiModeEnabled = function() {
  return typeof Fa < "u";
};
yt.toSJIS = function(t) {
  return Fa(t);
};
var Lr = {};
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
})(Lr);
function fl() {
  this.buffer = [], this.length = 0;
}
fl.prototype = {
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
var _f = fl;
function Bn(e) {
  if (!e || e < 1)
    throw new Error("BitMatrix size must be defined and greater than 0");
  this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e);
}
Bn.prototype.set = function(e, t, n, r) {
  const a = e * this.size + t;
  this.data[a] = n, r && (this.reservedBit[a] = !0);
};
Bn.prototype.get = function(e, t) {
  return this.data[e * this.size + t];
};
Bn.prototype.xor = function(e, t, n) {
  this.data[e * this.size + t] ^= n;
};
Bn.prototype.isReserved = function(e, t) {
  return this.reservedBit[e * this.size + t];
};
var xf = Bn, ml = {};
(function(e) {
  const t = yt.getSymbolSize;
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
})(ml);
var pl = {};
const If = yt.getSymbolSize, To = 7;
pl.getPositions = function(t) {
  const n = If(t);
  return [
    // top-left
    [0, 0],
    // top-right
    [n - To, 0],
    // bottom-left
    [0, n - To]
  ];
};
var gl = {};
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
    let i = 0, l = 0, c = 0, d = null, p = null;
    for (let m = 0; m < o; m++) {
      l = c = 0, d = p = null;
      for (let b = 0; b < o; b++) {
        let I = a.get(m, b);
        I === d ? l++ : (l >= 5 && (i += t.N1 + (l - 5)), d = I, l = 1), I = a.get(b, m), I === p ? c++ : (c >= 5 && (i += t.N1 + (c - 5)), p = I, c = 1);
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
      for (let p = 0; p < o; p++)
        l = l << 1 & 2047 | a.get(d, p), p >= 10 && (l === 1488 || l === 93) && i++, c = c << 1 & 2047 | a.get(p, d), p >= 10 && (c === 1488 || c === 93) && i++;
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
      const p = e.getPenaltyN1(a) + e.getPenaltyN2(a) + e.getPenaltyN3(a) + e.getPenaltyN4(a);
      e.applyMask(d, a), p < c && (c = p, l = d);
    }
    return l;
  };
})(gl);
var Ur = {};
const Gt = Lr, pr = [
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
], gr = [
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
Ur.getBlocksCount = function(t, n) {
  switch (n) {
    case Gt.L:
      return pr[(t - 1) * 4 + 0];
    case Gt.M:
      return pr[(t - 1) * 4 + 1];
    case Gt.Q:
      return pr[(t - 1) * 4 + 2];
    case Gt.H:
      return pr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
Ur.getTotalCodewordsCount = function(t, n) {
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
var yl = {}, $r = {};
const Ln = new Uint8Array(512), Nr = new Uint8Array(256);
(function() {
  let t = 1;
  for (let n = 0; n < 255; n++)
    Ln[n] = t, Nr[t] = n, t <<= 1, t & 256 && (t ^= 285);
  for (let n = 255; n < 512; n++)
    Ln[n] = Ln[n - 255];
})();
$r.log = function(t) {
  if (t < 1) throw new Error("log(" + t + ")");
  return Nr[t];
};
$r.exp = function(t) {
  return Ln[t];
};
$r.mul = function(t, n) {
  return t === 0 || n === 0 ? 0 : Ln[Nr[t] + Nr[n]];
};
(function(e) {
  const t = $r;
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
})(yl);
const bl = yl;
function ja(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
ja.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = bl.generateECPolynomial(this.degree);
};
ja.prototype.encode = function(t) {
  if (!this.genPoly)
    throw new Error("Encoder not initialized");
  const n = new Uint8Array(t.length + this.degree);
  n.set(t);
  const r = bl.mod(n, this.genPoly), a = this.degree - r.length;
  if (a > 0) {
    const o = new Uint8Array(this.degree);
    return o.set(r, a), o;
  }
  return r;
};
var Cf = ja, vl = {}, Jt = {}, qa = {};
qa.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var Rt = {};
const _l = "[0-9]+", kf = "[A-Z $%*+\\-./:]+";
let Un = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
Un = Un.replace(/u/g, "\\u");
const Nf = "(?:(?![A-Z0-9 $%*+\\-./:]|" + Un + `)(?:.|[\r
]))+`;
Rt.KANJI = new RegExp(Un, "g");
Rt.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
Rt.BYTE = new RegExp(Nf, "g");
Rt.NUMERIC = new RegExp(_l, "g");
Rt.ALPHANUMERIC = new RegExp(kf, "g");
const wf = new RegExp("^" + Un + "$"), Sf = new RegExp("^" + _l + "$"), Af = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
Rt.testKanji = function(t) {
  return wf.test(t);
};
Rt.testNumeric = function(t) {
  return Sf.test(t);
};
Rt.testAlphanumeric = function(t) {
  return Af.test(t);
};
(function(e) {
  const t = qa, n = Rt;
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
  const t = yt, n = Ur, r = Lr, a = Jt, o = qa, i = 7973, l = t.getBCHDigit(i);
  function c(b, I, v) {
    for (let g = 1; g <= 40; g++)
      if (I <= e.getCapacity(g, v, b))
        return g;
  }
  function d(b, I) {
    return a.getCharCountIndicator(b, I) + 4;
  }
  function p(b, I) {
    let v = 0;
    return b.forEach(function(g) {
      const S = d(g.mode, I);
      v += S + g.getBitsLength();
    }), v;
  }
  function m(b, I) {
    for (let v = 1; v <= 40; v++)
      if (p(b, v) <= e.getCapacity(v, I, a.MIXED))
        return v;
  }
  e.from = function(I, v) {
    return o.isValid(I) ? parseInt(I, 10) : v;
  }, e.getCapacity = function(I, v, g) {
    if (!o.isValid(I))
      throw new Error("Invalid QR Code version");
    typeof g > "u" && (g = a.BYTE);
    const S = t.getSymbolTotalCodewords(I), y = n.getTotalCodewordsCount(I, v), w = (S - y) * 8;
    if (g === a.MIXED) return w;
    const _ = w - d(g, I);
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
  }, e.getBestVersionForData = function(I, v) {
    let g;
    const S = r.from(v, r.M);
    if (Array.isArray(I)) {
      if (I.length > 1)
        return m(I, S);
      if (I.length === 0)
        return 1;
      g = I[0];
    } else
      g = I;
    return c(g.mode, g.getLength(), S);
  }, e.getEncodedBits = function(I) {
    if (!o.isValid(I) || I < 7)
      throw new Error("Invalid QR Code version");
    let v = I << 12;
    for (; t.getBCHDigit(v) - l >= 0; )
      v ^= i << t.getBCHDigit(v) - l;
    return I << 12 | v;
  };
})(vl);
var xl = {};
const Ia = yt, Il = 1335, Tf = 21522, Mo = Ia.getBCHDigit(Il);
xl.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; Ia.getBCHDigit(a) - Mo >= 0; )
    a ^= Il << Ia.getBCHDigit(a) - Mo;
  return (r << 10 | a) ^ Tf;
};
var Cl = {};
const Mf = Jt;
function gn(e) {
  this.mode = Mf.NUMERIC, this.data = e.toString();
}
gn.getBitsLength = function(t) {
  return 10 * Math.floor(t / 3) + (t % 3 ? t % 3 * 3 + 1 : 0);
};
gn.prototype.getLength = function() {
  return this.data.length;
};
gn.prototype.getBitsLength = function() {
  return gn.getBitsLength(this.data.length);
};
gn.prototype.write = function(t) {
  let n, r, a;
  for (n = 0; n + 3 <= this.data.length; n += 3)
    r = this.data.substr(n, 3), a = parseInt(r, 10), t.put(a, 10);
  const o = this.data.length - n;
  o > 0 && (r = this.data.substr(n), a = parseInt(r, 10), t.put(a, o * 3 + 1));
};
var Ef = gn;
const Rf = Jt, aa = [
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
function yn(e) {
  this.mode = Rf.ALPHANUMERIC, this.data = e;
}
yn.getBitsLength = function(t) {
  return 11 * Math.floor(t / 2) + 6 * (t % 2);
};
yn.prototype.getLength = function() {
  return this.data.length;
};
yn.prototype.getBitsLength = function() {
  return yn.getBitsLength(this.data.length);
};
yn.prototype.write = function(t) {
  let n;
  for (n = 0; n + 2 <= this.data.length; n += 2) {
    let r = aa.indexOf(this.data[n]) * 45;
    r += aa.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(aa.indexOf(this.data[n]), 6);
};
var Pf = yn;
const Lf = Jt;
function bn(e) {
  this.mode = Lf.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
}
bn.getBitsLength = function(t) {
  return t * 8;
};
bn.prototype.getLength = function() {
  return this.data.length;
};
bn.prototype.getBitsLength = function() {
  return bn.getBitsLength(this.data.length);
};
bn.prototype.write = function(e) {
  for (let t = 0, n = this.data.length; t < n; t++)
    e.put(this.data[t], 8);
};
var Uf = bn;
const $f = Jt, Bf = yt;
function vn(e) {
  this.mode = $f.KANJI, this.data = e;
}
vn.getBitsLength = function(t) {
  return t * 13;
};
vn.prototype.getLength = function() {
  return this.data.length;
};
vn.prototype.getBitsLength = function() {
  return vn.getBitsLength(this.data.length);
};
vn.prototype.write = function(e) {
  let t;
  for (t = 0; t < this.data.length; t++) {
    let n = Bf.toSJIS(this.data[t]);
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
var Df = vn, kl = { exports: {} };
(function(e) {
  var t = {
    single_source_shortest_paths: function(n, r, a) {
      var o = {}, i = {};
      i[r] = 0;
      var l = t.PriorityQueue.make();
      l.push(r, 0);
      for (var c, d, p, m, b, I, v, g, S; !l.empty(); ) {
        c = l.pop(), d = c.value, m = c.cost, b = n[d] || {};
        for (p in b)
          b.hasOwnProperty(p) && (I = b[p], v = m + I, g = i[p], S = typeof i[p] > "u", (S || g > v) && (i[p] = v, l.push(p, v), o[p] = d));
      }
      if (typeof a < "u" && typeof i[a] > "u") {
        var y = ["Could not find a path from ", r, " to ", a, "."].join("");
        throw new Error(y);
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
})(kl);
var Of = kl.exports;
(function(e) {
  const t = Jt, n = Ef, r = Pf, a = Uf, o = Df, i = Rt, l = yt, c = Of;
  function d(y) {
    return unescape(encodeURIComponent(y)).length;
  }
  function p(y, w, _) {
    const h = [];
    let C;
    for (; (C = y.exec(_)) !== null; )
      h.push({
        data: C[0],
        index: C.index,
        mode: w,
        length: C[0].length
      });
    return h;
  }
  function m(y) {
    const w = p(i.NUMERIC, t.NUMERIC, y), _ = p(i.ALPHANUMERIC, t.ALPHANUMERIC, y);
    let h, C;
    return l.isKanjiModeEnabled() ? (h = p(i.BYTE, t.BYTE, y), C = p(i.KANJI, t.KANJI, y)) : (h = p(i.BYTE_KANJI, t.BYTE, y), C = []), w.concat(_, h, C).sort(function(j, B) {
      return j.index - B.index;
    }).map(function(j) {
      return {
        data: j.data,
        mode: j.mode,
        length: j.length
      };
    });
  }
  function b(y, w) {
    switch (w) {
      case t.NUMERIC:
        return n.getBitsLength(y);
      case t.ALPHANUMERIC:
        return r.getBitsLength(y);
      case t.KANJI:
        return o.getBitsLength(y);
      case t.BYTE:
        return a.getBitsLength(y);
    }
  }
  function I(y) {
    return y.reduce(function(w, _) {
      const h = w.length - 1 >= 0 ? w[w.length - 1] : null;
      return h && h.mode === _.mode ? (w[w.length - 1].data += _.data, w) : (w.push(_), w);
    }, []);
  }
  function v(y) {
    const w = [];
    for (let _ = 0; _ < y.length; _++) {
      const h = y[_];
      switch (h.mode) {
        case t.NUMERIC:
          w.push([
            h,
            { data: h.data, mode: t.ALPHANUMERIC, length: h.length },
            { data: h.data, mode: t.BYTE, length: h.length }
          ]);
          break;
        case t.ALPHANUMERIC:
          w.push([
            h,
            { data: h.data, mode: t.BYTE, length: h.length }
          ]);
          break;
        case t.KANJI:
          w.push([
            h,
            { data: h.data, mode: t.BYTE, length: d(h.data) }
          ]);
          break;
        case t.BYTE:
          w.push([
            { data: h.data, mode: t.BYTE, length: d(h.data) }
          ]);
      }
    }
    return w;
  }
  function g(y, w) {
    const _ = {}, h = { start: {} };
    let C = ["start"];
    for (let A = 0; A < y.length; A++) {
      const j = y[A], B = [];
      for (let $ = 0; $ < j.length; $++) {
        const N = j[$], M = "" + A + $;
        B.push(M), _[M] = { node: N, lastCount: 0 }, h[M] = {};
        for (let E = 0; E < C.length; E++) {
          const U = C[E];
          _[U] && _[U].node.mode === N.mode ? (h[U][M] = b(_[U].lastCount + N.length, N.mode) - b(_[U].lastCount, N.mode), _[U].lastCount += N.length) : (_[U] && (_[U].lastCount = N.length), h[U][M] = b(N.length, N.mode) + 4 + t.getCharCountIndicator(N.mode, w));
        }
      }
      C = B;
    }
    for (let A = 0; A < C.length; A++)
      h[C[A]].end = 0;
    return { map: h, table: _ };
  }
  function S(y, w) {
    let _;
    const h = t.getBestModeForData(y);
    if (_ = t.from(w, h), _ !== t.BYTE && _.bit < h.bit)
      throw new Error('"' + y + '" cannot be encoded with mode ' + t.toString(_) + `.
 Suggested mode is: ` + t.toString(h));
    switch (_ === t.KANJI && !l.isKanjiModeEnabled() && (_ = t.BYTE), _) {
      case t.NUMERIC:
        return new n(y);
      case t.ALPHANUMERIC:
        return new r(y);
      case t.KANJI:
        return new o(y);
      case t.BYTE:
        return new a(y);
    }
  }
  e.fromArray = function(w) {
    return w.reduce(function(_, h) {
      return typeof h == "string" ? _.push(S(h, null)) : h.data && _.push(S(h.data, h.mode)), _;
    }, []);
  }, e.fromString = function(w, _) {
    const h = m(w, l.isKanjiModeEnabled()), C = v(h), A = g(C, _), j = c.find_path(A.map, "start", "end"), B = [];
    for (let $ = 1; $ < j.length - 1; $++)
      B.push(A.table[j[$]].node);
    return e.fromArray(I(B));
  }, e.rawSplit = function(w) {
    return e.fromArray(
      m(w, l.isKanjiModeEnabled())
    );
  };
})(Cl);
const Br = yt, sa = Lr, Ff = _f, jf = xf, qf = ml, Hf = pl, Ca = gl, ka = Ur, Wf = Cf, wr = vl, zf = xl, Vf = Jt, oa = Cl;
function Kf(e, t) {
  const n = e.size, r = Hf.getPositions(t);
  for (let a = 0; a < r.length; a++) {
    const o = r[a][0], i = r[a][1];
    for (let l = -1; l <= 7; l++)
      if (!(o + l <= -1 || n <= o + l))
        for (let c = -1; c <= 7; c++)
          i + c <= -1 || n <= i + c || (l >= 0 && l <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && c >= 2 && c <= 4 ? e.set(o + l, i + c, !0, !0) : e.set(o + l, i + c, !1, !0));
  }
}
function Gf(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function Yf(e, t) {
  const n = qf.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const a = n[r][0], o = n[r][1];
    for (let i = -2; i <= 2; i++)
      for (let l = -2; l <= 2; l++)
        i === -2 || i === 2 || l === -2 || l === 2 || i === 0 && l === 0 ? e.set(a + i, o + l, !0, !0) : e.set(a + i, o + l, !1, !0);
  }
}
function Jf(e, t) {
  const n = e.size, r = wr.getEncodedBits(t);
  let a, o, i;
  for (let l = 0; l < 18; l++)
    a = Math.floor(l / 3), o = l % 3 + n - 8 - 3, i = (r >> l & 1) === 1, e.set(a, o, i, !0), e.set(o, a, i, !0);
}
function ia(e, t, n) {
  const r = e.size, a = zf.getEncodedBits(t, n);
  let o, i;
  for (o = 0; o < 15; o++)
    i = (a >> o & 1) === 1, o < 6 ? e.set(o, 8, i, !0) : o < 8 ? e.set(o + 1, 8, i, !0) : e.set(r - 15 + o, 8, i, !0), o < 8 ? e.set(8, r - o - 1, i, !0) : o < 9 ? e.set(8, 15 - o - 1 + 1, i, !0) : e.set(8, 15 - o - 1, i, !0);
  e.set(r - 8, 8, 1, !0);
}
function Xf(e, t) {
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
function Qf(e, t, n) {
  const r = new Ff();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), Vf.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const a = Br.getSymbolTotalCodewords(e), o = ka.getTotalCodewordsCount(e, t), i = (a - o) * 8;
  for (r.getLengthInBits() + 4 <= i && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const l = (i - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return Zf(r, e, t);
}
function Zf(e, t, n) {
  const r = Br.getSymbolTotalCodewords(t), a = ka.getTotalCodewordsCount(t, n), o = r - a, i = ka.getBlocksCount(t, n), l = r % i, c = i - l, d = Math.floor(r / i), p = Math.floor(o / i), m = p + 1, b = d - p, I = new Wf(b);
  let v = 0;
  const g = new Array(i), S = new Array(i);
  let y = 0;
  const w = new Uint8Array(e.buffer);
  for (let j = 0; j < i; j++) {
    const B = j < c ? p : m;
    g[j] = w.slice(v, v + B), S[j] = I.encode(g[j]), v += B, y = Math.max(y, B);
  }
  const _ = new Uint8Array(r);
  let h = 0, C, A;
  for (C = 0; C < y; C++)
    for (A = 0; A < i; A++)
      C < g[A].length && (_[h++] = g[A][C]);
  for (C = 0; C < b; C++)
    for (A = 0; A < i; A++)
      _[h++] = S[A][C];
  return _;
}
function em(e, t, n, r) {
  let a;
  if (Array.isArray(e))
    a = oa.fromArray(e);
  else if (typeof e == "string") {
    let d = t;
    if (!d) {
      const p = oa.rawSplit(e);
      d = wr.getBestVersionForData(p, n);
    }
    a = oa.fromString(e, d || 40);
  } else
    throw new Error("Invalid data");
  const o = wr.getBestVersionForData(a, n);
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
  const i = Qf(t, n, a), l = Br.getSymbolSize(t), c = new jf(l);
  return Kf(c, t), Gf(c), Yf(c, t), ia(c, n, 0), t >= 7 && Jf(c, t), Xf(c, i), isNaN(r) && (r = Ca.getBestMask(
    c,
    ia.bind(null, c, n)
  )), Ca.applyMask(r, c), ia(c, n, r), {
    modules: c,
    version: t,
    errorCorrectionLevel: n,
    maskPattern: r,
    segments: a
  };
}
hl.create = function(t, n) {
  if (typeof t > "u" || t === "")
    throw new Error("No input text");
  let r = sa.M, a, o;
  return typeof n < "u" && (r = sa.from(n.errorCorrectionLevel, sa.M), a = wr.from(n.version), o = Ca.from(n.maskPattern), n.toSJISFunc && Br.setToSJISFunction(n.toSJISFunc)), em(t, a, r, o);
};
var Nl = {}, Ha = {};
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
    const i = a.modules.size, l = a.modules.data, c = e.getScale(i, o), d = Math.floor((i + o.margin * 2) * c), p = o.margin * c, m = [o.color.light, o.color.dark];
    for (let b = 0; b < d; b++)
      for (let I = 0; I < d; I++) {
        let v = (b * d + I) * 4, g = o.color.light;
        if (b >= p && I >= p && b < d - p && I < d - p) {
          const S = Math.floor((b - p) / c), y = Math.floor((I - p) / c);
          g = m[l[S * i + y] ? 1 : 0];
        }
        r[v++] = g.r, r[v++] = g.g, r[v++] = g.b, r[v] = g.a;
      }
  };
})(Ha);
(function(e) {
  const t = Ha;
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
    const p = t.getImageWidth(o.modules.size, c), m = d.getContext("2d"), b = m.createImageData(p, p);
    return t.qrToImageData(b.data, o, c), n(m, d, p), m.putImageData(b, 0, 0), d;
  }, e.renderToDataURL = function(o, i, l) {
    let c = l;
    typeof c > "u" && (!i || !i.getContext) && (c = i, i = void 0), c || (c = {});
    const d = e.render(o, i, c), p = c.type || "image/png", m = c.rendererOpts || {};
    return d.toDataURL(p, m.quality);
  };
})(Nl);
var wl = {};
const tm = Ha;
function Eo(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function la(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function nm(e, t, n) {
  let r = "", a = 0, o = !1, i = 0;
  for (let l = 0; l < e.length; l++) {
    const c = Math.floor(l % t), d = Math.floor(l / t);
    !c && !o && (o = !0), e[l] ? (i++, l > 0 && c > 0 && e[l - 1] || (r += o ? la("M", c + n, 0.5 + d + n) : la("m", a, 0), a = 0, o = !1), c + 1 < t && e[l + 1] || (r += la("h", i), i = 0)) : a++;
  }
  return r;
}
wl.render = function(t, n, r) {
  const a = tm.getOptions(n), o = t.modules.size, i = t.modules.data, l = o + a.margin * 2, c = a.color.light.a ? "<path " + Eo(a.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", d = "<path " + Eo(a.color.dark, "stroke") + ' d="' + nm(i, o, a.margin) + '"/>', p = 'viewBox="0 0 ' + l + " " + l + '"', b = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + p + ' shape-rendering="crispEdges">' + c + d + `</svg>
`;
  return typeof r == "function" && r(null, b), b;
};
const rm = bf, Na = hl, Sl = Nl, am = wl;
function Wa(e, t, n, r, a) {
  const o = [].slice.call(arguments, 1), i = o.length, l = typeof o[i - 1] == "function";
  if (!l && !rm())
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
        const p = Na.create(n, r);
        c(e(p, t, r));
      } catch (p) {
        d(p);
      }
    });
  }
  try {
    const c = Na.create(n, r);
    a(null, e(c, t, r));
  } catch (c) {
    a(c);
  }
}
$n.create = Na.create;
$n.toCanvas = Wa.bind(null, Sl.render);
$n.toDataURL = Wa.bind(null, Sl.renderToDataURL);
$n.toString = Wa.bind(null, function(e, t, n) {
  return am.render(e, n);
});
function sm({ presentation: e }) {
  const [t, n] = k(""), r = e.kind === "qr" ? e.url : "";
  return W(() => {
    let a = !1;
    if (n(""), !!r)
      return $n.toDataURL(r, { margin: 1, width: 240, errorCorrectionLevel: "M" }).then((o) => {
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
function Ro({
  gate: e,
  currencyExponent: t = 2,
  busy: n = !1,
  onSelectFunding: r,
  onRenew: a,
  onByok: o,
  surface: i = "browser"
}) {
  const l = Bu(e, t), [c, d] = k(""), p = Du({
    outcome: e.phase === "login_required" ? "login_required" : "chat",
    loginUrl: e.loginUrl,
    surface: i
  });
  if (!l.visible && e.phase !== "denied" && e.phase !== "login_required") return null;
  const m = e.decision && e.decision.mode === "caller_required" ? e.decision.options.ownerResale : null;
  return /* @__PURE__ */ u("section", { className: "nexus-funding-quick", role: "dialog", "aria-label": "How this chat is paid", children: [
    l.meter ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__meter", children: l.meter }) : null,
    l.switchMessage ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__switch", children: l.switchMessage }) : null,
    e.phase === "denied" ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__switch", children: e.reason || "This agent is not available." }) : null,
    l.marginLabel ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__meter", children: l.marginLabel }) : null,
    l.modalityGaps.map((b) => /* @__PURE__ */ s("p", { className: "nexus-funding-quick__gap", children: b }, b)),
    /* @__PURE__ */ u("div", { className: "nexus-funding-quick__actions", children: [
      l.showByo ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: () => r == null ? void 0 : r("byo"), children: "Use my subscription" }) : null,
      l.showByo && o ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: o, children: "Add my own key" }) : null,
      l.showResale ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: () => r == null ? void 0 : r("owner_resale"), children: "Buy a pass" }) : null,
      e.phase === "open" && e.reason === "expired" && a ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: a, children: "Renew" }) : null
    ] }),
    l.showResale && m ? /* @__PURE__ */ u("label", { className: "nexus-funding-quick__pass", children: [
      "Pass amount (",
      m.minPassMinor,
      m.maxPassMinor != null ? `–${m.maxPassMinor}` : "",
      ")",
      /* @__PURE__ */ s(
        "input",
        {
          inputMode: "numeric",
          value: c,
          onChange: (b) => d(b.target.value),
          "aria-label": "Pass amount"
        }
      )
    ] }) : null,
    l.resalePrices.map((b) => /* @__PURE__ */ s("p", { className: "nexus-funding-quick__gap", children: b.label }, b.modality)),
    /* @__PURE__ */ s(sm, { presentation: p })
  ] });
}
function ca(e) {
  return e && typeof e == "object" ? e : null;
}
function om(e, t) {
  if (Array.isArray(e)) return e;
  const n = ca(e);
  if (!n) return [];
  for (const a of t)
    if (Array.isArray(n[a])) return n[a];
  const r = ca(n.data) || ca(n.responseObject);
  if (!r) return [];
  for (const a of t)
    if (Array.isArray(r[a])) return r[a];
  return [];
}
function im(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function lm(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function et(e, t) {
  for (const n of t) {
    const r = e[n];
    if (typeof r == "string" && r.trim()) return r.trim();
  }
  return "";
}
function cm(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const Hy = Ou, um = qu;
function Al(e) {
  return Fi(e);
}
function dm(e, t) {
  const n = et(e, [
    "oneLineSummary",
    "lastMessagePreview",
    "summary",
    "lastMessage",
    "preview",
    "lastText"
  ]);
  return n && n !== t ? n : "";
}
function hn(e) {
  var n;
  const t = e.trim().split(/\s+/).filter(Boolean);
  return t.length >= 2 ? (t[0][0] + t[1][0]).toUpperCase() : ((n = t[0]) == null ? void 0 : n.slice(0, 2).toUpperCase()) || "?";
}
function Tl(e, t) {
  const n = et(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = im(e), a = Al(e), o = et(e, ["parentConversationId"]) || null, i = et(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: ju(e.ownerAttribution),
    orgId: et(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: et(e, ["roomId"]) || null,
    contactId: et(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: et(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: et(e, ["agentId"]) || null,
    title: a,
    summary: dm(e, a),
    messageCount: ua(e, ["messageCount"]),
    avatarUrl: Im(e),
    avatarName: et(e, ["agentName"]) || um(e) || a,
    agentName: et(e, ["agentName"]) || null,
    kind: r,
    scope: et(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: cm(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: ua(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: ua(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: o,
    conversationRole: i === "primary" || i === "subagent" || i === "agent_run" || i === "notifications" ? i : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: hm(e.assetPresence),
    lastModelId: et(e, ["lastModelId"]) || null,
    lastPreferredHostingType: et(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: et(e, ["lastReasoningEffort"]) || null
  };
}
function ua(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function hm(e) {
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
function fm(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function mm(e) {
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
function pm(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function _n(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function gm(e, t, n = {}) {
  return t.filter(
    (a) => _n(a) && a.parentConversationId === e.conversationId
  ).filter((a) => a.streaming || a.id === n.activeRowId ? !0 : n.parentFocused ? !1 : a.unreadCount > 0).sort((a, o) => Number(o.streaming) - Number(a.streaming) || o.updatedAt - a.updatedAt);
}
function ym(e) {
  const t = new Set(
    e.filter((a) => !_n(a) && a.conversationId).map((a) => a.conversationId)
  ), n = [], r = [];
  for (const a of e) {
    if (!_n(a)) {
      n.push(a);
      continue;
    }
    a.parentConversationId && t.has(a.parentConversationId) || a.streaming && r.push(a);
  }
  return { parents: n, children: r };
}
function bm(e, t = {}) {
  const n = (o) => o.kind === "room" || o.kind === "group" ? null : (o.contactId || o.virtualEmployeeId || o.agentId || "").trim() || null, r = /* @__PURE__ */ new Map();
  e.forEach((o, i) => {
    var d;
    if (_n(o) || o.pinned || (d = t.isActive) != null && d.call(t, o)) return;
    const l = n(o);
    if (!l) return;
    const c = r.get(l);
    (c == null || o.updatedAt > e[c].updatedAt) && r.set(l, i);
  });
  const a = new Set(r.values());
  return e.filter((o, i) => {
    var c;
    return !n(o) || _n(o) || o.pinned || (c = t.isActive) != null && c.call(t, o) ? !0 : a.has(i);
  });
}
function wa(e, t) {
  return Fu({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function vm(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function _m(e, t) {
  const n = t == null ? void 0 : t[e.key];
  return n === "expired" || n === "error" ? n : e.expired ? "expired" : e.status === "error" ? "error" : e.status === "expired" ? "expired" : "ok";
}
function Ml(e) {
  return e === "expired" || e === "error";
}
function El(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => [r.virtualEmployeeId, r.agentId, r.contactId].map((o) => (o || "").trim()).filter(Boolean).includes(n)) : [];
}
function xm(e, t) {
  const n = [e.contactId, e.virtualEmployeeId, e.agentId].map((r) => (r || "").trim()).filter(Boolean);
  for (const r of n) {
    const a = t(r), o = a != null && a.id ? String(a.id).trim() : "";
    if (o) return o;
  }
  return n[0];
}
function da(e, t) {
  const n = e[t];
  return n && typeof n == "object" && !Array.isArray(n) ? n : null;
}
function Im(e) {
  const t = et(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = da(e, "agent") || da(e, "virtualEmployee") || da(e, "contact");
  return n && et(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
}
function Rl(e, t) {
  return e.map((n) => {
    const r = t.find((l) => {
      const c = [l.id, l.virtualEmployeeId, l.agentId].map((p) => (p || "").trim()).filter(Boolean);
      return [n.contactId, n.virtualEmployeeId, n.agentId].map((p) => (p || "").trim()).filter(Boolean).some((p) => c.includes(p));
    }), a = typeof (r == null ? void 0 : r.avatarUrl) == "string" ? r.avatarUrl.trim() : "", o = typeof n.avatarUrl == "string" ? n.avatarUrl.trim() : "", i = a || o || null;
    return i === n.avatarUrl ? n : { ...n, avatarUrl: i };
  });
}
function Pl(e) {
  return [...e].sort((t, n) => n.updatedAt - t.updatedAt || t.title.localeCompare(n.title));
}
const Cm = "__single__";
function km(e, t = [], n = {}) {
  const r = [];
  for (const a of e) {
    const o = Tl(a, {
      key: Cm,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    o && r.push(o);
  }
  return Pl(Rl(r, t));
}
function Nm({ contact: e, chat: t, client: n, onClose: r }) {
  var p, m, b;
  const [a, o] = k([]), [i, l] = k(!1);
  if (W(() => {
    e && (async () => {
      try {
        if (typeof t.history == "function") {
          const S = await t.history(e, { includeArchived: !0 });
          o(
            S.map((y) => ({
              conversationId: y.conversationId,
              displayTitle: y.displayTitle,
              title: y.title,
              agentName: y.agentName,
              lastActivityAt: y.lastActivityAt,
              status: y.status
            }))
          );
          return;
        }
        if (!n) return;
        const I = await n.send("anx.communicate.conversations.list", {
          contactId: e.id,
          limit: 20
        }), v = I && typeof I == "object" && "data" in I ? I.data : I, g = Array.isArray(v == null ? void 0 : v.items) ? v.items : Array.isArray(v == null ? void 0 : v.conversations) ? v.conversations : [];
        o(g);
      } catch {
        o([]);
      }
    })();
  }, [t, n, e]), !e) return null;
  const c = ((p = a.find((I) => String(I.status || "active").toLowerCase() !== "archived")) == null ? void 0 : p.conversationId) || ((m = a[0]) == null ? void 0 : m.conversationId), d = ((b = t.getState().panels[t.getState().activePanelIndex]) == null ? void 0 : b.conversationId) || t.getState().conversationId;
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: r, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet",
      onClick: (I) => I.stopPropagation(),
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
        a.length ? /* @__PURE__ */ s("ul", { style: { margin: "12px 0", paddingLeft: 18, fontSize: 13 }, children: a.map((I) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            style: { marginBottom: 4 },
            onClick: () => {
              n ? Vi(n, t, I.conversationId).then(r) : t.listMessages(I.conversationId).then((v) => {
                t.rehydrateTurns(
                  v.map((g) => ({
                    id: g.id,
                    role: String(g.role || "assistant"),
                    content: String(g.content ?? g.text ?? "")
                  })),
                  { conversationId: I.conversationId, detachStream: !0 }
                ), r();
              });
            },
            children: [
              "Open ",
              Al(I),
              I.status && I.status !== "active" ? ` (${I.status})` : ""
            ]
          }
        ) }, I.conversationId)) }) : /* @__PURE__ */ s("p", { style: { fontSize: 13, color: "var(--nx-chat-muted)" }, children: "No conversation history loaded." }),
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l((I) => !I), children: "Details" }),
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
              onClick: () => void t.resetConversation(e, d || c || null).then(async (I) => {
                t.rehydrateTurns([], { conversationId: I.conversationId, detachStream: !0 }), await t.streamInit({ conversationId: I.conversationId, contactId: e.id }), r();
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
function xr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ll(e) {
  if (!e) return null;
  const t = e.embodiment;
  if (xr(t)) return t;
  if (t === null) return null;
  const n = e.settings;
  return xr(n) && xr(n.embodiment) ? n.embodiment : null;
}
function wm(e) {
  if (xr(e))
    return typeof e.lipSyncEnabled == "boolean" ? e.lipSyncEnabled : void 0;
}
function Ul(e, t = "owner") {
  const n = e == null ? void 0 : e.embodimentFace;
  return n === "public" || n === "owner" ? n : t;
}
function $l(e, t, n = {}) {
  if (!e || !t || !t.trim()) return !1;
  const r = n.enabled !== !1;
  return e.playEmbodimentInlineTags ? (e.playEmbodimentInlineTags(t, { enabled: r, source: "chat", face: n.face }), !0) : e.playInlineTags ? (e.playInlineTags(t, { enabled: r, source: "chat" }), !0) : !1;
}
function Po(e, t, n = {}) {
  return e != null && e.playEmbodimentRoutine ? (e.playEmbodimentRoutine(t, { source: "session", face: n.face }), !0) : !1;
}
function Lo(e, t) {
  if (!(e != null && e.setMood)) return !1;
  const n = typeof t == "string" ? t.trim() : "";
  return n ? (e.setMood(n, "agent", "emotion"), !0) : !1;
}
function Sm(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, a = t.now ?? (() => Date.now());
  let o = null, i, l = null, c = Number.NEGATIVE_INFINITY;
  const d = (p) => {
    Lo(e, p), o = p;
  };
  return (p) => {
    var v, g, S;
    if (!e || !p) return;
    const m = typeof p.presenceMood == "string" ? p.presenceMood.trim() : "";
    m && m !== o && d(m);
    const b = p.lastReactionBeat;
    b != null && b.cue && (l == null || b.seq > l) && ($l(e, b.cue, { face: n, enabled: !0 }), l = b.seq, b.mood && b.mood !== o && d(b.mood), (v = t.onBeatPlayed) == null || v.call(t, b.seq));
    const I = p.phase;
    if (I !== i) {
      if (I === "listening") {
        const y = a();
        y - c >= r && (c = y, (g = e.playEmbodimentRoutine) == null || g.call(e, "onListen", { source: "companion", face: n }));
      } else if (I === "thinking")
        (S = e.playEmbodimentRoutine) == null || S.call(e, "onThink", { source: "companion", face: n });
      else if (i === "thinking" || i === "speaking") {
        const y = m || (p.defaultMood ?? "");
        y && (Lo(e, y), o = y);
      }
      i = I;
    }
  };
}
function Am(e, t) {
  const n = [];
  return e.forEach((r, a) => {
    if (r.role !== "assistant") return;
    const o = typeof r.text == "string" ? r.text : "";
    if (!o.trim()) return;
    const i = r.id != null ? String(r.id) : `idx:${a}:${o.length}`;
    t.has(i) || (t.add(i), n.push({ key: i, text: o }));
  }), n;
}
const Bl = "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm";
function Tm(e, t) {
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
  }, r = Ll(e);
  return {
    vrmUrl: n.vrmUrl || Bl,
    gestureManifestUrl: n.gestureManifestUrl || void 0,
    mood: n.mood || "neutral",
    clothes: n.clothes,
    lipSyncEnabled: n.lipSyncEnabled !== !1,
    embodiment: r ?? n.embodiment ?? null,
    validationStatus: n.validationStatus ?? e.vrmValidationStatus ?? null
  };
}
function Mm({
  presence: e,
  playbackStream: t,
  audioContext: n,
  className: r,
  style: a,
  sceneMode: o = !1,
  onHostReady: i
}) {
  var _;
  const [l, c] = k(null), [d, p] = k(null), [m, b] = k(null), I = i, v = se(
    (h) => {
      b(h), I == null || I(h);
    },
    [I]
  );
  if (W(() => {
    let h = !1;
    return import(
      /* webpackChunkName: "nexus-character-react" */
      "@nexus/character-react"
    ).then((C) => {
      h || c(C);
    }).catch((C) => {
      h || p(C instanceof Error ? C.message : "Failed to load avatar module");
    }), () => {
      h = !0;
    };
  }, []), W(() => {
    var A;
    if (!m) return;
    if (!(wm(Ll(e)) === !1 ? !1 : ((A = e == null ? void 0 : e.settings) == null ? void 0 : A.lip_sync_enabled) !== !1) || !t) {
      m.stopLipSync();
      return;
    }
    (async () => {
      var j;
      try {
        n && await ((j = m.ensureLipSync) == null ? void 0 : j.call(m, n)), await m.speakWithLipSync(t, n || void 0);
      } catch {
      }
    })();
  }, [m, t, n, (_ = e == null ? void 0 : e.settings) == null ? void 0 : _.lip_sync_enabled]), d)
    return /* @__PURE__ */ u("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: [
      "Avatar unavailable: ",
      d
    ] });
  if (!l)
    return /* @__PURE__ */ s("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: "Loading 3D avatar…" });
  const g = Tm(
    e,
    l.presenceToCompanionProps
  ), S = {
    width: "100%",
    height: "100%",
    minHeight: 220,
    ...a
  }, y = l.CompanionSceneCanvas;
  if (o && y)
    return /* @__PURE__ */ s(
      y,
      {
        presence: e,
        className: r,
        style: S,
        onHostReady: v
      }
    );
  const w = l.CompanionCanvas;
  return /* @__PURE__ */ s(
    w,
    {
      vrmUrl: (g == null ? void 0 : g.vrmUrl) ?? Bl,
      gestureManifestUrl: g == null ? void 0 : g.gestureManifestUrl,
      mood: (g == null ? void 0 : g.mood) ?? "neutral",
      clothes: g == null ? void 0 : g.clothes,
      lipSyncEnabled: (g == null ? void 0 : g.lipSyncEnabled) !== !1,
      embodiment: (g == null ? void 0 : g.embodiment) ?? null,
      embodimentFace: Ul(e),
      validationStatus: (g == null ? void 0 : g.validationStatus) ?? null,
      className: r,
      style: S,
      onHostReady: v
    }
  );
}
const Em = "The wake word only opens a voice session. It never signs you in and never approves anything.", Uo = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function Rm(e) {
  var i, l;
  if (!e)
    return {
      state: "off",
      label: Uo.off,
      detail: "",
      live: !1,
      pulse: !1,
      canToggle: !1,
      unavailable: !1
    };
  const t = e.state, n = t === "unavailable", r = t === "wake_listening" && e.listening && e.micActive, a = ((i = e.phrase) == null ? void 0 : i.trim()) || "", o = ((l = e.message) == null ? void 0 : l.trim()) || (n ? "Wake-word detection is not available on this device." : t === "wake_listening" && a ? `Say “${a}” to start a call.` : t === "suspended" ? "Wake is paused while the surface is closed or the device is locked." : t === "active" ? "Wake is paused during the call." : "");
  return {
    state: t,
    label: Uo[t],
    detail: o,
    live: r,
    pulse: r || t === "opening",
    canToggle: !n,
    unavailable: n
  };
}
function Pm(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function Lm(e) {
  return !!e && e.state !== "unavailable";
}
function Um(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function $m({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: a
}) {
  const [o, i] = k(!1), [l, c] = k(!1), d = Rm(e);
  if (!e) return null;
  const p = async () => {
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
            onClick: () => i((m) => !m),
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
              /* @__PURE__ */ s("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: Pm(e).map((m) => /* @__PURE__ */ u("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: m.label }),
                /* @__PURE__ */ s("span", { children: m.value })
              ] }, m.label)) }),
              d.detail ? /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: d.detail }) : null,
              /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: Em }),
              Lm(e) ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__btn${e.optedIn ? "" : " nexus-chat__btn--primary"}`,
                  disabled: l,
                  onClick: () => void p(),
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
const Bm = La("nexus-chat-react");
function Dm({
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
  onToggleAutoVoice: p,
  autoSpeak: m = !0,
  ttsEnabled: b = !0,
  idleTimeoutMs: I,
  chunkingConfig: v,
  vrmEnabled: g = !0,
  mirrorPlayback: S = !1,
  voiceInterruptPolicy: y = "skip_current",
  presence: w,
  onPlaybackStream: _,
  onVoiceActive: h,
  view: C,
  onView: A,
  onVoiceState: j,
  onSpeakState: B,
  conversationId: $,
  autoStart: N,
  sceneMode: M = !1,
  onAvatarHost: E,
  splitAxis: U = "vertical",
  initialLayout: P = "split",
  hideWakeIndicator: T = !1,
  captureEnabled: O = !0
}) {
  const Y = Er($ ?? null), z = $ ? Y.autoVoice : d, ge = se(() => {
    if ($) {
      Et.setAutoVoice($, !z);
      return;
    }
    p == null || p();
  }, [$, z, p]), G = ue(
    () => Hu({ layout: P, splitRatio: 0.45 }),
    [P]
  ), [ne, le] = k(G.get()), [he, fe] = k(
    P === "transcript" ? "transcript" : "avatar"
  ), Ie = V(!1), [re, tt] = k(() => e.getVoiceSurface()), [nt, J] = k(null), [Ne, we] = k(null);
  W(() => G.subscribe(le), [G]), W(
    () => e.subscribe(() => {
      tt(e.getVoiceSurface());
    }),
    [e]
  );
  const [We, ze] = k(null);
  W(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const F = e.subscribeWakeState(ze);
    return ze(e.getWakeState()), F;
  }, [e]), W(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), W(() => {
    const F = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(F);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const ye = w || (t ? Bm.get(t.id) || Wu(t) : null);
  W(() => {
    if (typeof e.configureWake != "function") return;
    const F = Um(ye);
    e.configureWake(F ?? null);
  }, [e, ye == null ? void 0 : ye.wakeWord]);
  const te = V(null), _e = V(/* @__PURE__ */ new Set()), [be, Le] = k(0), Ue = Ul(ye), Te = V(
    null
  ), $e = se(
    (F) => {
      te.current = F, Te.current = F ? Sm(F, { face: Ue }) : null, Le((ae) => ae + 1), E == null || E(F);
    },
    [E, Ue]
  );
  W(() => {
    const F = te.current;
    if (!F) return;
    const ae = Am(n, _e.current);
    for (const ve of ae)
      $l(F, ve.text, { face: Ue, profile: ye == null ? void 0 : ye.embodiment });
  }, [n, be, Ue, ye == null ? void 0 : ye.embodiment]);
  const dt = Gd(e);
  W(() => {
    var F;
    (F = Te.current) == null || F.call(Te, dt);
  }, [dt, be]), W(() => {
    var F;
    (F = e.setCompanionDefaultMood) == null || F.call(e, (ye == null ? void 0 : ye.defaultMood) ?? null);
  }, [e, ye == null ? void 0 : ye.defaultMood]);
  const Ft = V(!1);
  W(() => {
    const F = te.current;
    if (!F) return;
    const ae = re.status === "live" || re.status === "connecting";
    ae && !Ft.current ? Po(F, "greeting", { face: Ue }) : !ae && Ft.current && Po(F, "farewell", { face: Ue }), Ft.current = ae;
  }, [re.status, be, Ue]);
  const He = se(
    (F, ae) => {
      J(F), we(ae.audioContext ?? null), _ == null || _(F, ae);
    },
    [_]
  ), Pt = V(He);
  Pt.current = He;
  const jt = V("");
  jt.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", W(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((F, ae) => {
        He(F, {
          agentId: ae.agentId,
          conversationId: ae.conversationId,
          source: "webrtc"
        });
      });
  }, [e, He]);
  const [lt, rt] = k(null), [Ae, Be] = k({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [sn, wt] = k(!1), [Lt, Ut] = k(null), St = V(null), Me = V(null), me = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  W(() => {
    const F = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      Me.current = null;
      return;
    }
    const ae = e.createSpeakTurn({
      agentId: F,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (Ee, Ve) => {
        He(Ee, {
          agentId: F,
          conversationId: e.getState().conversationId,
          audioContext: Ve,
          source: "tts"
        });
      }
    });
    Me.current = ae;
    const ve = ae.subscribe(Be);
    return () => {
      ve(), ae.dispose(), Me.current === ae && (Me.current = null);
    };
  }, [e, me, He]);
  const pe = Ae.phase === "processing" || Ae.phase === "playing";
  W(() => {
    Ae.phase === "playing" || Ae.phase === "processing" || St.current !== null && (St.current = null, Ut(null));
  }, [Ae.phase]);
  const je = V({
    agentId: null,
    ve: null
  });
  je.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const H = V(y);
  H.current = y;
  const Q = ul({
    conversationId: $ ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (F) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const ae = je.current;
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
        onPlaybackStream: (ve, Ee) => {
          const Ve = jt.current;
          Ve && F && F !== Ve || Pt.current(ve, {
            agentId: F ?? Ve,
            conversationId: e.getState().conversationId,
            audioContext: Ee,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => H.current,
    turns: n,
    streaming: !!r,
    autoVoice: z,
    enabled: m,
    idleTimeoutMs: I,
    chunkingConfig: v
  }), ht = V(null);
  W(() => {
    const F = [...n].reverse().find((ve) => ve.role === "user"), ae = F ? cl({ ...F, role: "user" }) : null;
    if (ae && ae !== ht.current) {
      const ve = ht.current !== null;
      ht.current = ae, ve && Q.interrupt();
    }
  }, [n, Q]);
  const $t = se(async () => {
    var ve;
    if (!O) {
      rt("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      rt("Open an agent conversation before starting a call.");
      return;
    }
    rt(null);
    const F = t.agentId || t.id, ae = e.getState().conversationId;
    h == null || h(!0), G.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: F,
        conversationId: ae,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const Ee = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      Ee && He(Ee, { agentId: F, conversationId: ae, source: "webrtc" });
    } catch {
      rt("The call could not start. Speaking the last reply instead."), h == null || h(!1), G.set({ active: !1 });
      const Ee = [...n].reverse().find((_t) => {
        var Je;
        return _t.role === "assistant" && ((Je = _t.text) == null ? void 0 : Je.trim());
      }), Ve = ((ve = Ee == null ? void 0 : Ee.text) == null ? void 0 : ve.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: F,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Je, qt) => {
          He(Je, {
            agentId: F,
            conversationId: ae,
            audioContext: qt,
            source: "tts"
          }), h == null || h(!!Je), G.set({ active: !!Je });
        }
      }).speak(Ve) : o && zu({
        client: o,
        agentId: F,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Je, qt) => {
          He(Je, {
            agentId: F,
            conversationId: ae,
            audioContext: qt,
            source: "tts"
          });
        }
      }).speak(Ve);
    }
  }, [e, o, t, He, h, n, G, O]), ft = V(!1);
  W(() => {
    !N || ft.current || O && (ft.current = !0, $t());
  }, [N, $t, O]), W(() => {
    if (O) return;
    const F = re.callSid;
    if (!F) return;
    const ae = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    ae && e.endCall({ agentId: ae, callSid: F });
  }, [O, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, re.callSid]), W(() => {
    const F = (ae) => {
      const ve = ae.data;
      if (!(!ve || ve.type !== "voiceCommand") && (ve.action === "mute" && e.toggleMute(), ve.action === "expand" && (A == null || A("transcript")), ve.action === "hangup")) {
        const Ee = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        re.callSid && e.endCall({ agentId: Ee, callSid: re.callSid }), h == null || h(!1), A == null || A("background");
      }
    };
    return window.addEventListener("message", F), () => window.removeEventListener("message", F);
  }, [e, t, A, h, re.callSid]);
  const At = V(j);
  At.current = j;
  const bt = V(h);
  bt.current = h;
  const ce = V(null);
  W(() => {
    var _t, Je;
    const F = re.status === "live" || re.status === "connecting", ae = lt || re.errorMessage || null, ve = !!re.muted, Ee = `${F}|${ve}|${re.status}|${ae ?? ""}`;
    Ee !== ce.current && (ce.current = Ee, (_t = At.current) == null || _t.call(At, { active: F, muted: ve, status: re.status, errorMessage: ae }), (Je = bt.current) == null || Je.call(bt, F)), G.get().active !== F && G.set({ active: F });
  }, [lt, re.errorMessage, re.muted, re.status, G]);
  const q = V(B);
  q.current = B;
  const Tt = V(null), L = Ae.phase === "playing" || Ae.phase === "processing", K = L || Q.speaking, Z = L ? Ae.text : Q.speakingText, de = L ? Lt : Q.speakingTurnId, Ce = L ? Ae.phase : Q.speaking ? "playing" : "idle";
  W(() => {
    if (!S || !$ || K) return;
    const F = Y.audioUrl;
    if (!F) return;
    let ae = !1, ve = null, Ee = null;
    return (async () => {
      try {
        const Ve = globalThis, _t = Ve.AudioContext ?? Ve.webkitAudioContext;
        if (!_t) return;
        Ee = new _t(), ve = new Audio(F), ve.muted = !0;
        const Je = Ee.createMediaElementSource(ve), qt = Ee.createMediaStreamDestination();
        if (Je.connect(qt), Je.connect(Ee.destination), await ve.play(), ae) return;
        J(qt.stream), we(Ee);
      } catch {
      }
    })(), () => {
      ae = !0;
      try {
        ve == null || ve.pause();
      } catch {
      }
      try {
        Ee == null || Ee.close();
      } catch {
      }
      J(null), we(null);
    };
  }, [S, $, K, Y.audioUrl]), W(() => {
    var ae;
    const F = `${K}|${Ce}|${Z ?? ""}|${de ?? ""}`;
    F !== Tt.current && (Tt.current = F, (ae = q.current) == null || ae.call(q, {
      speaking: K,
      text: Z,
      turnId: de,
      phase: Ce
    }), $ && (L && de ? Et.speakingStart($, de, Ae.text ?? "", {
      agentId: jt.current || null,
      source: "manual"
    }) : L || Et.speakingEnd($, { source: "manual" })));
  }, [K, Ce, Z, de, $, L, Ae.text]), W(() => $ ? Et.subscribe((ae) => {
    var ve;
    ae.type !== "cancel-speech" || ae.conversationId !== $ || (ve = Me.current) == null || ve.cancel();
  }) : void 0, [$]), W(() => {
    const F = (ve) => {
      if (!Ie.current) return;
      const Ee = U === "horizontal" ? Math.min(75, Math.max(25, ve.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, ve.clientY / window.innerHeight * 100));
      G.set({ splitRatio: Ee / 100, layout: "split" });
    }, ae = () => {
      Ie.current = !1;
    };
    return window.addEventListener("mousemove", F), window.addEventListener("mouseup", ae), () => {
      window.removeEventListener("mousemove", F), window.removeEventListener("mouseup", ae);
    };
  }, [G, U]);
  const Oe = (F) => G.set({ layout: F }), ct = C ?? he, at = (F) => {
    fe(F), A == null || A(F), F === "transcript" ? Oe("transcript") : F === "avatar" ? Oe("avatar") : A || Oe("avatar");
  }, mt = ne.layout === "avatar" || ne.layout === "split", st = /* @__PURE__ */ s("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: i || (g && mt ? /* @__PURE__ */ s(
    Mm,
    {
      presence: ye,
      playbackStream: nt,
      audioContext: Ne,
      sceneMode: M,
      onHostReady: $e
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ s(
    Ot,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), Xe = re.status === "live" || re.status === "paused" || re.status === "connecting", Fe = [...n].reverse().find((F) => {
    var ae;
    return F.role === "assistant" && ((ae = F.text) == null ? void 0 : ae.trim());
  }), on = typeof e.createSpeakTurn == "function", vt = !!(Fe != null && Fe.text) && on, Ct = Ae.phase === "needs_setup" ? {
    message: Ae.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : Ae.phase === "error" ? { message: Ae.errorMessage || "Voice playback failed.", cta: null } : null, Xt = /* @__PURE__ */ s(
    "div",
    {
      className: `nexus-chat__voice-status${Ct ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: Ct ? /* @__PURE__ */ u(It, { children: [
        /* @__PURE__ */ s("span", { children: Ct.message }),
        Ct.cta === "setup" ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__icon-btn nexus-chat__icon-btn--label",
            style: { marginLeft: 8 },
            onClick: () => c == null ? void 0 : c(),
            children: "Set up voice"
          }
        ) : null
      ] }) : lt || re.errorMessage || `Status: ${re.status}`
    }
  ), ln = /* @__PURE__ */ u("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !T && We ? /* @__PURE__ */ s(
      $m,
      {
        snapshot: We,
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
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${ct === F ? " is-on" : ""}`,
        "aria-pressed": ct === F,
        title: ae,
        onClick: () => at(F),
        children: ae
      },
      F
    )),
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: re.status === "live" || re.status === "connecting",
        title: O ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void $t(),
        children: [
          /* @__PURE__ */ s(al, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: re.status === "live" ? "Connected" : re.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    b ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${Ae.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !vt && !pe,
        "aria-pressed": Ae.phase === "playing",
        title: pe ? "Stop speaking" : Ae.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const F = Me.current;
          if (pe) {
            F == null || F.cancel(), rt(null);
            return;
          }
          if (!(Fe != null && Fe.text) || !F) {
            rt(
              on ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          rt(null), St.current = Fe.id, Ut(Fe.id), F.speak(Fe.text);
        },
        children: [
          /* @__PURE__ */ s(xa, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: Ae.phase === "playing" ? "Stop" : Ae.phase === "processing" ? "Preparing…" : Ae.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    b ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${z ? " is-on" : ""}${Q.speaking ? " is-speaking" : ""}${z && Q.standby ? " is-standby" : ""}`,
        "aria-pressed": z,
        title: z ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          z && Q.cancel(), ge();
        },
        children: [
          /* @__PURE__ */ s(xa, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
        ]
      }
    ) : null,
    b ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn",
        "aria-label": "Voice settings",
        title: "Voice settings",
        onClick: () => wt(!0),
        children: /* @__PURE__ */ s(sl, {})
      }
    ) : null,
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${re.muted ? " is-on" : ""}`,
        "aria-disabled": !Xe,
        "aria-pressed": !!re.muted,
        title: re.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!Xe) {
            rt("No live call to mute.");
            return;
          }
          rt(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ s(rl, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: re.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${re.paused ? " is-on" : ""}`,
        "aria-disabled": !Xe,
        "aria-pressed": !!re.paused,
        title: re.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!Xe) {
            rt("No live call to pause.");
            return;
          }
          rt(null), e.pauseOrResumeCall();
        },
        children: re.paused ? "Resume" : "Pause"
      }
    ),
    re.callSid ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
        title: "End call",
        onClick: () => void e.endCall({ agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", callSid: re.callSid }),
        children: "End"
      }
    ) : null,
    /* @__PURE__ */ s(
      dl,
      {
        open: sn,
        onClose: () => wt(!1),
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
        re.status
      ] }),
      mt ? /* @__PURE__ */ s("div", { style: { width: "100%", height: 160 }, children: st }) : null,
      ln
    ] });
  const xn = Z ?? Y.text, In = (K || Y.speaking) && xn ? /* @__PURE__ */ s("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: xn }) : null, Dn = {
    speakingTurnId: de,
    autoVoice: z,
    onCancelSpeak: () => {
      var F;
      (F = Me.current) == null || F.cancel(), Q.cancel();
    },
    onToggleAutoVoice: ge,
    onOpenVoiceSettings: c
  };
  if (ne.layout === "avatar")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      st,
      In,
      ln,
      Xt
    ] }) });
  if (ne.layout === "transcript")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", children: [
      ln,
      /* @__PURE__ */ s(kr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...Dn })
    ] }) });
  const On = Math.round(ne.splitRatio * 100);
  return /* @__PURE__ */ u(
    "div",
    {
      className: `nexus-chat__voice${U === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${On}%` },
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          st,
          In,
          ln,
          Xt
        ] }),
        /* @__PURE__ */ s(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              Ie.current = !0;
            },
            "aria-hidden": !0
          }
        ),
        /* @__PURE__ */ s("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ s(kr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...Dn }) })
      ]
    }
  );
}
function Om({ chat: e }) {
  var w;
  const [t, n] = k([]), [r, a] = k(null), [o, i] = k(""), [l, c] = k(""), [d, p] = k(""), [m, b] = k(""), [I, v] = k(null), g = se(async () => {
    const _ = await e.listRooms();
    n(_);
  }, [e]);
  W(() => {
    g();
  }, [g]);
  const S = async () => {
    const { roomId: _ } = await e.createRoom({
      title: o.trim() || "New room",
      type: "group"
    });
    i(""), await g();
    const h = await e.getRoom(_);
    a(h);
  }, y = async (_) => {
    const h = await e.getRoom(_.id);
    a(h), await e.streamInit({ roomId: _.id });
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
          onChange: (_) => i(_.target.value)
        }
      ),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: () => void S(), children: "Create" })
    ] }),
    t.map((_) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__contact",
        onClick: () => void y(_),
        children: /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: Fi(_) }),
          /* @__PURE__ */ u("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: [
            _.type || "group",
            " · ",
            _.participantCount ?? "?",
            " members"
          ] })
        ] })
      },
      _.id
    )),
    r ? /* @__PURE__ */ u("div", { style: { marginTop: 12, fontSize: 13, borderTop: "1px solid var(--nx-chat-border)", paddingTop: 12 }, children: [
      /* @__PURE__ */ s("strong", { children: r.title }),
      /* @__PURE__ */ u("div", { style: { marginTop: 6, color: "var(--nx-chat-muted)" }, children: [
        ((w = r.participants) == null ? void 0 : w.length) ?? 0,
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
            value: m,
            onChange: (_) => b(_.target.value)
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const _ = m.trim();
              _ && e.sendMessage(_, { roomId: r.id }).then((h) => {
                h.ok ? (b(""), v(null)) : v(h.message || "Send failed");
              }).catch((h) => {
                v(h instanceof Error ? h.message : "Send failed");
              });
            },
            children: "Send"
          }
        )
      ] }),
      I ? /* @__PURE__ */ s("div", { style: { marginTop: 6, color: "#e55353", fontSize: 12 }, children: I }) : null,
      /* @__PURE__ */ u("div", { style: { display: "flex", gap: 6, marginTop: 8 }, children: [
        /* @__PURE__ */ s(
          "input",
          {
            className: "nexus-chat__input",
            style: { minHeight: 32 },
            placeholder: "TTL seconds",
            value: d,
            onChange: (_) => p(_.target.value)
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
function Fm(e) {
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
function $o({ chat: e, turns: t }) {
  const n = Fm(t), [r, a] = k(null);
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
const jm = {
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
function Bo(e) {
  return jm[String(e || "").toLowerCase()] ?? 30;
}
function qm(e) {
  if (!e.length) return "idle";
  let t = e[0], n = Bo(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const a = e[r], o = Bo(a.status);
    o > n && (t = a, n = o);
  }
  return t.status || "running";
}
function Hm(e, t) {
  const n = Vu(e), r = Ku(n, t);
  if (!r.length) return null;
  const a = qm(r);
  return {
    count: r.length,
    worstStatus: a,
    runs: r,
    hasError: r.some((o) => !!o.error) || ["error", "failed", "timeout"].includes(String(a).toLowerCase())
  };
}
function Wm(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const a = e.runs[0], o = (r = a == null ? void 0 : a.name) == null ? void 0 : r.trim();
    if (o) return `${o} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const zm = "#1a1d27", Dl = "#e8eaef", Vm = "#2a2f3d", Km = 2e3, Gm = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function Ym(e, t) {
  return e === !0 && t > 0;
}
function Jm(e, t) {
  const n = String(e.status || "").toLowerCase(), r = Gu(n), a = n === "paused", o = n === "awaiting_approval", i = t.hasClient && !!(e.runId && String(e.runId).trim()), l = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: i && r && !a && !o,
    resume: i && a,
    cancel: i && r,
    openChat: l || i,
    steer: i && r
  };
}
function Xm(e, t = Km) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function Ir(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function ha(e) {
  return `rgb(${Ir(e.r)}, ${Ir(e.g)}, ${Ir(e.b)})`;
}
function Kt(e) {
  return Number.parseInt(e, 16);
}
function yr(e) {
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
function Qm(e) {
  const t = (n) => {
    const r = Ir(n) / 255;
    return r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * t(e.r) + 0.7152 * t(e.g) + 0.0722 * t(e.b);
}
function Do(e, t) {
  const n = e.a + t.a * (1 - e.a);
  if (n <= 0) return { r: t.r, g: t.g, b: t.b, a: 1 };
  const r = (a, o) => (a * e.a + o * t.a * (1 - e.a)) / n;
  return { r: r(e.r, t.r), g: r(e.g, t.g), b: r(e.b, t.b), a: 1 };
}
function Zm(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function ep(e) {
  return Qm(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function tp(e) {
  const t = yr(e.text) ?? yr(Dl), n = yr(e.surface), r = yr(e.border), a = n && n.a >= 0.92 ? { ...n, a: 1 } : ep(t), o = n ? Do(n, a) : a, i = r && r.a >= 0.2 ? Do(r, o) : Zm({ ...t }, o, 0.35);
  return {
    backgroundColor: ha(o),
    color: ha({ ...t }),
    borderColor: ha(i)
  };
}
function np(e) {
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
    surface: (a == null ? void 0 : a.backgroundColor) || zm,
    text: (a == null ? void 0 : a.color) || Dl,
    border: (a == null ? void 0 : a.borderTopColor) || Vm
  };
  return n.remove(), o;
}
function rp({
  run: e,
  busy: t,
  controls: n,
  onPause: r,
  onResume: a,
  onCancel: o,
  onOpen: i,
  onSteer: l
}) {
  var I, v, g;
  const [c, d] = k("steer"), [p, m] = k(""), b = p.trim().length > 0 && !t;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: ((I = e.name) == null ? void 0 : I.trim()) || e.mission }),
      (v = e.name) != null && v.trim() && ((g = e.description) != null && g.trim()) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.description }) : null,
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
        onSubmit: (S) => {
          S.preventDefault(), b && l(p, c).then((y) => {
            y && m("");
          });
        },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: Gm.map((S) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: `nexus-chat__btn${c === S.value ? " nexus-chat__btn--primary" : ""}`,
              "aria-pressed": c === S.value,
              title: S.hint,
              disabled: t,
              onClick: () => d(S.value),
              children: S.label
            },
            S.value
          )) }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-compose", children: [
            /* @__PURE__ */ s(
              "input",
              {
                className: "nexus-chat__subagents-input",
                type: "text",
                value: p,
                maxLength: 2e3,
                placeholder: "Message the sub-agent…",
                "aria-label": "Message the sub-agent",
                disabled: t,
                onChange: (S) => m(S.target.value)
              }
            ),
            /* @__PURE__ */ s("button", { type: "submit", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: !b, children: "Send" })
          ] })
        ]
      }
    ) : null
  ] });
}
function fa(e) {
  return e instanceof Error ? e.message : String(e);
}
function Oo({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, a] = k(!1), [o, i] = k(null), [l, c] = k(null), d = V(null), p = V(null), m = Wc(), b = Hm(n), I = (b == null ? void 0 : b.runs.length) ?? 0, v = Ym(r, I);
  if (Bi(() => {
    const w = p.current, _ = d.current;
    if (!v || !w || !_) return;
    const h = tp(np(_));
    w.style.backgroundColor = h.backgroundColor, w.style.backgroundImage = "none", w.style.color = h.color, w.style.borderColor = h.borderColor;
  }, [v, I]), W(() => {
    if (!v) return;
    const w = (h) => {
      h.key === "Escape" && a(!1);
    }, _ = (h) => {
      const C = d.current;
      !C || C.contains(h.target) || a(!1);
    };
    return document.addEventListener("keydown", w), document.addEventListener("pointerdown", _), () => {
      document.removeEventListener("keydown", w), document.removeEventListener("pointerdown", _);
    };
  }, [v]), !b)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const g = async (w, _) => {
    if (!(!t || !_.runId)) {
      c(_.id), i(null);
      try {
        await w(t, { runId: _.runId, workloadId: _.runId });
      } catch (h) {
        i(fa(h));
      } finally {
        c(null);
      }
    }
  }, S = async (w) => {
    c(w.id), i(null);
    try {
      let _ = w.linkedConversationId || null;
      if (!_ && t && w.runId && (_ = (await Ju(t, { runId: w.runId, workloadId: w.runId })).linkedConversationId || null), !_) {
        i("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await Vi(t, e, _);
      else {
        const h = await e.listMessages(_);
        e.rehydrateTurns(
          h.map((C) => ({
            id: C.id,
            role: String(C.role || "assistant"),
            content: String(C.content ?? C.text ?? "")
          })),
          { conversationId: _, detachStream: !0 }
        );
      }
      a(!1);
    } catch (_) {
      i(fa(_));
    } finally {
      c(null);
    }
  }, y = async (w, _, h) => {
    if (!t || !w.runId) return !1;
    const C = Xm(_);
    if (!C.ok)
      return i(C.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(w.id), i(null);
    try {
      return await Yu(t, {
        runId: w.runId,
        workloadId: w.runId,
        text: C.text,
        delivery: h
      }), !0;
    } catch (A) {
      return i(fa(A)), !1;
    } finally {
      c(null);
    }
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      className: `nexus-chat__subagents${v ? " nexus-chat__subagents--open" : ""}`,
      "data-nexus-surface": "subagents",
      "data-open": v ? "true" : "false",
      role: "region",
      "aria-label": "Sub-agents",
      children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: `nexus-chat__chip nexus-chat__chip--clickable${b.hasError ? " nexus-chat__chip--warn" : ""}`,
            "aria-expanded": v,
            "aria-controls": m,
            onClick: (w) => {
              w.preventDefault(), w.stopPropagation(), a((_) => !_);
            },
            children: Wm(b)
          }
        ),
        v ? /* @__PURE__ */ u(
          "div",
          {
            ref: p,
            id: m,
            className: "nexus-chat__subagents-overlay",
            role: "dialog",
            "aria-label": "Sub-agent details",
            children: [
              b.runs.map((w) => {
                const _ = Jm(w, { hasClient: !!t });
                return /* @__PURE__ */ s(
                  rp,
                  {
                    run: w,
                    busy: l === w.id,
                    controls: _,
                    onPause: () => void g(Zu, w),
                    onResume: () => void g(Qu, w),
                    onCancel: () => void g(Xu, w),
                    onOpen: () => void S(w),
                    onSteer: (h, C) => y(w, h, C)
                  },
                  w.id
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
function ap(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null || r == null ? null : Math.min(100, Math.max(0, Math.round(n / r * 100)));
}
function Fo(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null && r == null ? "—" : r == null ? n != null && n > 0 ? `${n} tok` : "—" : `${n ?? 0} / ${r} tok`;
}
function mn({
  usage: e,
  compact: t = !1,
  title: n = "Context usage and prompt-cache hit rate"
}) {
  const r = Ua(e);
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
function Ol(e, t) {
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
function sp({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: a,
  voiceCostCurrency: o
}) {
  const [i, l] = k(!1), [c, d] = k(null), [p, m] = k(!1), [b, I] = k(null), [v, g] = k([]), [S, y] = k(!1), [w, _] = k(null), [h, C] = k(null), [A, j] = k(!1), B = e == null ? void 0 : e.usage, $ = e == null ? void 0 : e.credits, N = e == null ? void 0 : e.spendLimits, M = B == null ? void 0 : B.tokensUsed, E = B == null ? void 0 : B.maxContextTokens, U = ap(M, E), P = [];
  U != null && P.push(`${U}%`), P.push(Fo(M, E));
  const O = ((B == null ? void 0 : B.displayCostMinor) ?? (B == null ? void 0 : B.costCents) ?? null ?? 0) + (a ?? 0);
  O > 0 && P.push(Ol(O, (B == null ? void 0 : B.displayCurrency) ?? o ?? null)), ($ == null ? void 0 : $.availableCents) != null && P.push(`bal ${($.availableCents / 100).toFixed(2)}`), N != null && N.reached && P.push("limit reached");
  const Y = r || (e == null ? void 0 : e.conversationId) || null, z = se(async () => {
    if (!(!(n != null && n.send) || !Y)) {
      m(!0), I(null);
      try {
        const G = await n.send("anx.communicate.conversations.context-details", {
          conversationId: Y
        });
        d((G == null ? void 0 : G.responseObject) || (G == null ? void 0 : G.data) || null);
      } catch (G) {
        I(G instanceof Error ? G.message : "Failed to load context details");
      } finally {
        m(!1);
      }
    }
  }, [n, Y]), ge = se(async () => {
    if (!(n != null && n.send) || !Y) {
      g([]);
      return;
    }
    y(!0);
    try {
      const G = await n.send("anx.ai-agents.elevations.list", {
        conversationId: Y,
        status: ["active", "pending"]
      }), ne = (G == null ? void 0 : G.responseObject) || (G == null ? void 0 : G.data) || [];
      g(Array.isArray(ne) ? ne : []);
    } catch {
      g([]);
    } finally {
      y(!1);
    }
  }, [n, Y]);
  return W(() => {
    i && (z(), ge());
  }, [i, z, ge]), !e || !P.length ? null : /* @__PURE__ */ u(It, { children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => l(!0),
        title: "Context & cost",
        children: P.join(" · ")
      }
    ) }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => l(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context details",
        onClick: (G) => G.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l(!1), children: "×" })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__context-pct", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-pct-value", children: U == null ? "—" : `${U}%` }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: Fo(M, E) }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(mn, { usage: B }) })
          ] }),
          p ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          b ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: b }) : null,
          c != null && c.toolCatalog ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Tool catalog" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              "Active packs: ",
              (c.toolCatalog.activePacks || []).length
            ] }),
            (c.toolCatalog.activePacks || []).map((G) => /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              G.name,
              G.toolCount != null ? ` · ${G.toolCount} tools` : ""
            ] }, G.name))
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
            S ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading…" }) : null,
            !S && !v.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "None" }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-list", children: v.map((G) => /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ u("span", { children: [
                (G.packs || []).join(", ") || "commands",
                " · ",
                G.status || "—"
              ] }),
              G.status === "active" ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: w === G.elevationId,
                  onClick: () => {
                    n != null && n.send && (_(G.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: G.elevationId }).then(() => ge()).catch(
                      (ne) => I(ne instanceof Error ? ne.message : "Revoke failed")
                    ).finally(() => _(null)));
                  },
                  children: "Revoke"
                }
              ) : null
            ] }, G.elevationId)) })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__btn--primary",
                disabled: !Y || A,
                onClick: () => {
                  Y && (j(!0), C(null), t.compactConversation({ conversationId: Y }).then(() => {
                    z();
                  }).catch((G) => {
                    C(G instanceof Error ? G.message : "Compact failed");
                  }).finally(() => j(!1)));
                },
                children: A ? "Compacting…" : "Compact"
              }
            ),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: p,
                onClick: () => {
                  z(), ge();
                },
                children: "Refresh context"
              }
            )
          ] }),
          h ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: h }) : null
        ]
      }
    ) }) : null
  ] });
}
const ma = [
  { id: "brain", title: "Brain" },
  { id: "memory", title: "Memory" },
  { id: "automations", title: "Automations" },
  { id: "cost", title: "Cost" },
  { id: "proxy-key", title: "Proxy key" }
];
function op() {
  const [e, t] = k("brain"), n = ma.find((r) => r.id === e) || ma[0];
  return /* @__PURE__ */ u("div", { style: { display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }, children: [
    /* @__PURE__ */ s("nav", { className: "nexus-chat__admin-nav", "aria-label": "Admin", children: ma.map((r) => /* @__PURE__ */ s(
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
function ip(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function Fl(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function za(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function jl(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function ql(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function Va(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const lp = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function Se(e, t) {
  return `${lp}/${e}/${t}`;
}
function Hl(e) {
  return {
    deepseek: { label: "DeepSeek", color: "#4d6bfe", iconUrl: Se(e, "deepseek.png") },
    openai: { label: "OpenAI", color: "#10a37f", iconUrl: Se(e, "openai.png") },
    gpt: { label: "OpenAI", color: "#10a37f", iconUrl: Se(e, "openai.png") },
    anthropic: { label: "Anthropic", color: "#d4a27f", iconUrl: Se(e, "anthropic.png") },
    claude: { label: "Anthropic", color: "#d4a27f", iconUrl: Se(e, "claude.png") },
    google: { label: "Google", color: "#4285f4", iconUrl: Se(e, "gemini-color.png") },
    gemini: { label: "Google", color: "#4285f4", iconUrl: Se(e, "gemini-color.png") },
    "meta-llama": { label: "Meta", color: "#0668e1", iconUrl: Se(e, "meta-color.png") },
    meta: { label: "Meta", color: "#0668e1", iconUrl: Se(e, "meta-color.png") },
    llama: { label: "Meta", color: "#0668e1", iconUrl: Se(e, "meta-color.png") },
    mistralai: { label: "Mistral", color: "#ff7000", iconUrl: Se(e, "mistral.png") },
    mistral: { label: "Mistral", color: "#ff7000", iconUrl: Se(e, "mistral.png") },
    qwen: { label: "Qwen", color: "#615ced", iconUrl: Se(e, "qwen-color.png") },
    alibaba: { label: "Qwen", color: "#615ced", iconUrl: Se(e, "qwen-color.png") },
    xai: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: Se(e, "xai.png") },
    grok: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: Se(e, "grok.png") },
    cohere: { label: "Cohere", color: "#39594d", iconUrl: Se(e, "cohere-color.png") },
    perplexity: { label: "Perplexity", color: "#22b8cd", iconUrl: Se(e, "perplexity-color.png") },
    moonshot: { label: "Moonshot", color: "#161616", iconUrl: Se(e, "moonshot.png") },
    moonshotai: { label: "Moonshot", color: "#161616", iconUrl: Se(e, "moonshot.png") },
    amazon: { label: "Amazon", color: "#ff9900", iconUrl: Se(e, "aws.png") },
    aws: { label: "Amazon", color: "#ff9900", iconUrl: Se(e, "aws.png") },
    bedrock: { label: "Amazon", color: "#ff9900", iconUrl: Se(e, "bedrock.png") },
    azure: { label: "Azure", color: "#0078d4", iconUrl: Se(e, "azure.png") },
    azureai: { label: "Azure", color: "#0078d4", iconUrl: Se(e, "azureai.png") },
    microsoft: { label: "Microsoft", color: "#00a4ef", iconUrl: Se(e, "microsoft.png") },
    together: { label: "Together", color: "#0f6fff", iconUrl: Se(e, "together.png") },
    togethercomputer: { label: "Together", color: "#0f6fff", iconUrl: Se(e, "together.png") },
    fireworks: { label: "Fireworks", color: "#5019c5", iconUrl: Se(e, "fireworks.png") },
    "fireworks-ai": { label: "Fireworks", color: "#5019c5", iconUrl: Se(e, "fireworks.png") },
    huggingface: { label: "Hugging Face", color: "#ffd21e", iconUrl: Se(e, "huggingface.png") },
    nvidia: { label: "NVIDIA", color: "#76b900", iconUrl: Se(e, "nvidia-color.png") },
    openrouter: { label: "OpenRouter", color: "#6566f1", iconUrl: Se(e, "openrouter.png") }
  };
}
const cp = Hl("dark"), up = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function Wl(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function jo(e) {
  const t = Wl(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function dp(e, t) {
  const n = Wl(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function hp(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function Dr(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? cp : Hl("light"), r = Va(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), o = a && !up.has(a) ? a : "";
  if (r) {
    const c = o || jo(e.modelId) || "model";
    return {
      prefix: c,
      label: o || c,
      color: "#8a96a3",
      iconUrl: r
    };
  }
  const i = o || jo(e.modelId);
  if (!i) return { prefix: "", label: "Model", color: "#8a96a3" };
  const l = n[i];
  return l ? { prefix: i, ...l } : { prefix: i, label: i, color: hp(i) };
}
const zl = "nexus-chat-model-recent", Vl = 5;
function Sa() {
  try {
    const e = localStorage.getItem(zl);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, Vl) : [];
  } catch {
    return [];
  }
}
function fp(e) {
  const t = e.trim();
  if (!t) return Sa();
  const n = [t, ...Sa().filter((r) => r !== t)].slice(0, Vl);
  try {
    localStorage.setItem(zl, JSON.stringify(n));
  } catch {
  }
  return n;
}
const Kl = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), mp = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, pp = /^\d{10,}-[a-z0-9]+$/i;
function Sr(e) {
  const t = String(e ?? "").trim();
  return !!t && (mp.test(t) || pp.test(t));
}
function Or(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !Kl.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: Va(e.iconUrl)
  };
}
const gp = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function qo(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function yp(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = gp.exec(n);
  if (!r) return n;
  const a = r[2].trim();
  if (!a) return n;
  const o = qo(r[1]);
  return !o || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map(qo).filter(Boolean).includes(o) ? n : a;
}
function Ka(e) {
  const t = String(e.label ?? "").trim(), n = t && !Sr(t) ? t : "", r = dp(e.externalModelId || e.id), a = n || (Sr(r) ? "" : r), o = Dr(Or(e));
  return yp(a, o) || a;
}
function bp(e) {
  const t = String(e.externalModelId ?? "").trim();
  if (t) {
    if (t.includes("/")) return t;
    const r = String(e.providerId ?? "").trim().toLowerCase();
    return r && !Kl.has(r) ? `${r}/${t}` : t;
  }
  const n = String(e.id ?? "").trim().replace(/^static:/i, "").trim();
  return !n || n.includes("::") || Sr(n) ? null : n;
}
function Gl(e) {
  const t = String(e.label ?? "").trim(), n = t && !Sr(t) ? t : Ka(e), r = bp(e), a = [];
  return n && a.push(n), r && r !== n && a.push(r), a.length ? a.join(`
`) : null;
}
function Ga(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function Ya(e) {
  const t = Ga(e);
  if (t != null) {
    const a = jl(t);
    return a === "—" ? null : a === "free" ? "free" : `${a}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = td(nd(n));
  return r && r !== "–" ? r : ql(n) || null;
}
function Yl(e) {
  const t = [], n = (r, a, o) => {
    if (typeof o != "number" || !Number.isFinite(o)) return;
    const i = jl(o);
    if (i === "—") return;
    const l = i === "free" ? "free" : `${i}/M`;
    t.push({ key: r, label: a, text: l, tone: za(o), value: o });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function Ja(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = ip(e);
  return t === "—" ? null : t;
}
const Ho = {
  public_cloud: "Public cloud",
  managed_cloud: "Managed cloud",
  private_cloud: "Private cloud",
  edge_processing: "Edge"
};
function Jl(e, t) {
  const n = Array.isArray(e) ? e.map((a) => String(a)) : [];
  return [...new Set(n)].filter((a) => a in Ho).map((a) => {
    const o = ed[a] || a, i = Ho[a], l = !!(t != null && t.preferred && t.preferred === a);
    return {
      key: a,
      short: o,
      icon: a === "edge_processing" ? "☀" : void 0,
      label: l ? `${i} (preferred)` : i,
      preferred: l
    };
  });
}
function Wy(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in ta).map((r) => ({
    key: r,
    short: ta[r].short,
    label: ta[r].label
  }));
}
function pa(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function vp(e) {
  const t = e.costCurrency || "USD", n = [], r = pa(e.inputPerM, t), a = pa(e.outputPerM, t), o = pa(e.cachedPerM, t);
  if (r && n.push(`In: ${r}`), a && n.push(`Out: ${a}`), o) {
    const c = e.cachedPerMSource === "derived";
    n.push(`Cached: ${o}${c ? " (est. 10% of input)" : ""}`);
  }
  const i = e.chatPriceCreditsPerMillion, l = ql(i);
  return l && n.push(`Billing: ${l}`), {
    lines: n,
    hasUsd: !!(r || a || o),
    hasCredits: !!l
  };
}
function Xl(e) {
  const { lines: t } = vp(e);
  return t.length ? t.join(`
`) : null;
}
function Ar({ models: e, value: t, loading: n, disabled: r, onChange: a }) {
  const o = V(null), [i, l] = k(!1), [c, d] = k(""), [p, m] = k({ left: 0, top: 0, width: 520 }), [b, I] = k(
    () => typeof localStorage > "u" ? [] : Sa()
  ), v = ue(() => {
    const E = /* @__PURE__ */ new Map();
    for (const U of e) E.set(U.id, U);
    return E;
  }, [e]), g = ue(() => {
    const E = [];
    for (const U of b) {
      const P = v.get(U);
      P && E.push(P);
    }
    return E.slice(0, 5);
  }, [b, v]), S = ue(() => {
    const E = c.trim().toLowerCase();
    return E ? e.filter((U) => `${U.id} ${U.label} ${U.externalModelId || ""} ${U.providerId || ""}`.toLowerCase().includes(E)) : e;
  }, [e, c]), y = t && v.get(t) || null, w = se(() => {
    const E = o.current;
    if (!E) return;
    const U = E.getBoundingClientRect(), P = Math.max(280, window.innerWidth - 16), T = Math.max(480, Math.round(U.width + 300)), O = Math.min(680, T, P);
    let Y = U.right - O;
    Y = Math.max(8, Math.min(Y, window.innerWidth - O - 8));
    let z = U.bottom + 4;
    const ge = 420;
    z + ge > window.innerHeight - 8 && (z = Math.max(8, U.top - ge - 4)), m({ left: Y, top: z, width: O });
  }, []);
  W(() => {
    if (!i) return;
    w();
    function E(P) {
      P.key === "Escape" && l(!1);
    }
    function U(P) {
      var O;
      const T = document.getElementById("nexus-chat-model-menu");
      (O = o.current) != null && O.contains(P.target) || T != null && T.contains(P.target) || l(!1);
    }
    return window.addEventListener("keydown", E), window.addEventListener("mousedown", U), window.addEventListener("resize", w), () => {
      window.removeEventListener("keydown", E), window.removeEventListener("mousedown", U), window.removeEventListener("resize", w);
    };
  }, [i, w]);
  function _(E) {
    E && I(fp(E)), a(E), l(!1), d("");
  }
  const h = n ? "Loading…" : e.length ? y ? Ka(y) : "Agent default" : "No LLM catalog", C = y ? Dr(Or(y)) : null, A = y ? Yl(y) : [], j = y && !A.length ? Ya(y) : null, B = y ? Ja(y.intelligenceIndex) : null, $ = y ? Gl(y) : null, N = y ? Xl(y) : null, M = y ? Jl(y.availableHostingTypes, { preferred: y.preferredHostingType }) : [];
  return /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker", ref: o, children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat-model-picker-trigger",
        disabled: r || n || !e.length,
        "aria-haspopup": "listbox",
        "aria-expanded": i,
        title: $ || void 0,
        "aria-label": $ || void 0,
        onClick: () => {
          r || n || !e.length || l((E) => !E);
        },
        children: [
          C ? /* @__PURE__ */ s(Ql, { provider: C }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-trigger-label", children: h }),
          A.length || j || B || M.length ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            M.length ? /* @__PURE__ */ s(Zl, { badges: M }) : null,
            A.length || j ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-price-col", title: N || "Catalog price", children: [
              A.map((E) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${E.tone}`, children: [
                /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: E.label }),
                " ",
                E.text
              ] }, E.key)),
              !A.length && j ? /* @__PURE__ */ s(
                "span",
                {
                  className: `nexus-chat-model-price ${za(
                    (y ? Ga(y) : null) ?? (y == null ? void 0 : y.chatPriceCreditsPerMillion)
                  )}`,
                  children: j
                }
              ) : null
            ] }) : null,
            B ? /* @__PURE__ */ s("span", { className: `nexus-chat-model-intel ${Fl(y == null ? void 0 : y.intelligenceIndex)}`, title: "Intelligence score", children: B }) : null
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
        style: { left: p.left, top: p.top, width: p.width },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat-model-picker-toolbar", children: /* @__PURE__ */ s(
            "input",
            {
              autoFocus: !0,
              type: "search",
              placeholder: "Filter models…",
              value: c,
              onChange: (E) => d(E.target.value)
            }
          ) }),
          g.length && !c.trim() ? /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker-recent", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat-model-picker-section-label", children: "Recent" }),
            g.map((E) => /* @__PURE__ */ s(
              Wo,
              {
                model: E,
                active: E.id === t,
                onSelect: () => _(E.id)
              },
              `recent-${E.id}`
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
                onClick: () => _(null),
                children: /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-name", children: /* @__PURE__ */ s("strong", { children: "Agent default" }) })
              }
            ),
            S.map((E) => /* @__PURE__ */ s(Wo, { model: E, active: E.id === t, onSelect: () => _(E.id) }, E.id)),
            S.length ? null : /* @__PURE__ */ s("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function Ql({
  provider: e
}) {
  const [t, n] = k(!1), r = e.prefix ? `${e.label} (${e.prefix})` : e.label;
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
function Zl({ badges: e }) {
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
function Wo({
  model: e,
  active: t,
  onSelect: n
}) {
  const r = Dr(Or(e)), a = Ka(e), o = Gl(e), i = Yl(e), l = i.length ? null : Ya(e), c = Ja(e.intelligenceIndex), d = Xl(e), p = Jl(e.availableHostingTypes, {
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
          /* @__PURE__ */ s(Ql, { provider: r }),
          /* @__PURE__ */ s("strong", { children: a })
        ] }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-hosting", children: /* @__PURE__ */ s(Zl, { badges: p }) }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-intel", children: c ? /* @__PURE__ */ s(
          "span",
          {
            className: `nexus-chat-model-intel ${Fl(e.intelligenceIndex)}`,
            title: "Intelligence score",
            children: c
          }
        ) : /* @__PURE__ */ s("span", { className: "nexus-chat-model-col-empty", title: "No intelligence score", children: "—" }) }),
        /* @__PURE__ */ u("span", { className: "nexus-chat-model-col nexus-chat-model-col-price", title: d || "Catalog price", children: [
          i.map((m) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${m.tone}`, children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: m.label }),
            " ",
            m.text
          ] }, m.key)),
          !i.length && l ? /* @__PURE__ */ s(
            "span",
            {
              className: `nexus-chat-model-price ${za(Ga(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: l
            }
          ) : null
        ] })
      ]
    }
  );
}
const _p = 1e5, xp = 0.1;
function Ip(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function Cp(e) {
  const t = String(e || "").trim().toLowerCase().replace(/[^a-z_]/g, "");
  return t === "cache_read" || t === "token_in_cache_read" || t === "token_cache_read" || t === "cached_input" || t === "input_cache_read";
}
function Tr(e) {
  const t = [e.costPricing, e.suggestedCostPricing], n = [];
  for (const r of t)
    if (Array.isArray(r))
      for (const a of r) a && typeof a == "object" && n.push(a);
    else r && typeof r == "object" && n.push(r);
  return n;
}
function ec(e) {
  return typeof e != "number" || !Number.isFinite(e) ? null : e / _p * 1e6;
}
function Aa(e, t) {
  const n = t === "input" ? "token_in" : "token_out";
  for (const a of Tr(e)) {
    const o = t === "input" ? a.inputUsdPerMillion ?? a.input_per_m ?? a.inputPerMillion : a.outputUsdPerMillion ?? a.output_per_m ?? a.outputPerMillion;
    if (typeof o == "number" && Number.isFinite(o)) return o;
  }
  const r = t === "input" ? e.inputUsdPerMillion ?? e.input_per_m : e.outputUsdPerMillion ?? e.output_per_m;
  if (typeof r == "number" && Number.isFinite(r)) return r;
  for (const a of Tr(e)) {
    if (Ip(a.unit) !== n) continue;
    const o = ec(a.unitPriceMillicents);
    if (o != null) return o;
  }
  return null;
}
function kp(e) {
  const t = Tr(e);
  for (const r of t) {
    if (!Cp(r.unit)) continue;
    const a = ec(r.unitPriceMillicents);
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
function Np(e) {
  const t = kp(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = Aa(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * xp, source: "derived" };
}
function wp(e) {
  for (const t of Tr(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function Sp(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const Ap = [
  "public_cloud",
  "managed_cloud",
  "private_cloud",
  "edge_processing"
], zo = {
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
function Ta(e) {
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(Ap), r = [];
  for (const a of t) {
    const o = String(a ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), i = zo[o] || zo[o.replace(/_cloud$/, "")];
    i && n.has(i) && !r.includes(i) && r.push(i);
  }
  return r;
}
function Tp(e) {
  const t = Ta(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : Ta(e.preferredHostingType);
}
function tc(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((i) => String(i)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, a = Ta(
    e.preferredHostingType || e.hostingType
  )[0], o = Np(e);
  return {
    id: t,
    modelRef: typeof e.modelRef == "string" ? e.modelRef : void 0,
    label: String(e.catalogDisplayName || e.displayName || e.name || e.label || t),
    externalModelId: e.externalModelId != null ? String(e.externalModelId) : void 0,
    providerId: e.providerId != null ? String(e.providerId) : null,
    // http(s) URLs only — a `data:`/base64 payload is dropped here so it can
    // never ride into a picker list (and the row falls back to the letter badge).
    iconUrl: Va(
      typeof e.iconUrl == "string" ? e.iconUrl : typeof e.providerIconUrl == "string" ? e.providerIconUrl : typeof e.logoUrl == "string" ? e.logoUrl : null
    ),
    intelligenceIndex: Sp(e),
    inputPerM: Aa(e, "input"),
    outputPerM: Aa(e, "output"),
    cachedPerM: o.cachedPerM,
    cachedPerMSource: o.source,
    costCurrency: wp(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: a,
    availableHostingTypes: Tp(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((i) => String(i)) : void 0
  };
}
function Mp(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of [...t, ...e]) {
    const a = tc(r);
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
      availableHostingTypes: nc(
        o.availableHostingTypes,
        a.availableHostingTypes
      ),
      preferredHostingType: a.preferredHostingType || o.preferredHostingType,
      iconUrl: a.iconUrl || o.iconUrl,
      providerId: a.providerId || o.providerId,
      dataPolicyBadges: rc(o.dataPolicyBadges, a.dataPolicyBadges)
    });
  }
  return [...n.values()].filter(
    (r) => rd({
      capabilities: r.capabilities,
      category: r.category,
      externalModelId: r.externalModelId
    })
  );
}
function nc(e, t) {
  const n = [...e];
  for (const r of t) n.includes(r) || n.push(r);
  return n;
}
function rc(e, t) {
  const n = [];
  for (const r of [...e ?? [], ...t ?? []])
    r && !n.includes(r) && n.push(r);
  return n.length ? n : void 0;
}
const Ep = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), Vo = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function ac(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), a = [t, n, r].filter(Boolean), o = [];
  for (const i of a)
    o.push(i), !i.startsWith("~") && !i.startsWith("openrouter/") && o.push(`openrouter/${i}`);
  return [...new Set(o)];
}
function Rp(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), a = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", o = /* @__PURE__ */ new Set();
  for (const i of [n, a, r, t]) {
    for (const c of ac(i)) o.add(c);
    const l = String(i || "").trim();
    l && o.add(l);
  }
  return o;
}
function Pp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of [
      n.id,
      n.modelRef,
      n.externalModelId,
      String(n.modelRef || "").replace(/^static:/, ""),
      ...ac(n.externalModelId)
    ]) {
      const a = String(r || "").trim();
      a && !t.has(a) && t.set(a, n);
      const o = a.toLowerCase();
      o && !t.has(o) && t.set(o, n);
    }
  return t;
}
function Lp(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function Up(e, t) {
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
function $p(e) {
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
function Bp(e, t) {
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
    availableHostingTypes: nc(
      e.availableHostingTypes,
      t.availableHostingTypes
    ),
    dataPolicyBadges: rc(e.dataPolicyBadges, t.dataPolicyBadges)
  };
}
function Dp(e) {
  var o;
  const t = $p(e.entitlementsPayload || {}), n = Mp(e.availableRows || [], e.catalogRows || []), r = Pp(n), a = /* @__PURE__ */ new Map();
  for (const i of t) {
    const l = String(i.id || i._id || i.modelId || "").trim();
    if (!l) continue;
    const c = i.subscriptionId ? String(i.subscriptionId) : "", d = String(i.source || "").trim(), p = Array.isArray(i.routes) && i.routes.length > 0;
    if (!c && !p || d && !Ep.has(d) && !l.startsWith("private::") && !l.startsWith("reseller::") && !p)
      continue;
    const m = Lp(r, Rp(i)), b = Up(i, m);
    if (!b) continue;
    const I = (m != null && m.id && Vo.test(String(m.id)) ? String(m.id) : null) || (i.inferenceCatalogModelId && Vo.test(String(i.inferenceCatalogModelId)) ? String(i.inferenceCatalogModelId) : null), v = I || (m == null ? void 0 : m.id) || b, g = I || (m != null && m.id ? m.id : v.startsWith("static:") ? v : `static:${v}`), S = Array.isArray(i.routes) ? i.routes : [], y = (o = S.find((h) => Array.isArray(h.pricing) && h.pricing.length)) == null ? void 0 : o.pricing, w = S.map((h) => h.hostingType || h.preferredHostingType).find((h) => typeof h == "string" && h), _ = tc({
      ...i,
      id: v,
      modelRef: g,
      displayName: (m == null ? void 0 : m.label) || i.name || i.displayName || b,
      name: (m == null ? void 0 : m.label) || i.name || i.displayName || b,
      category: i.category || (m == null ? void 0 : m.category) || "chat",
      capabilities: i.capabilities || (m == null ? void 0 : m.capabilities),
      externalModelId: i.externalModelId || (m == null ? void 0 : m.externalModelId) || b,
      preferredHostingType: i.preferredHostingType || w || (m == null ? void 0 : m.preferredHostingType),
      availableHostingTypes: i.availableHostingTypes || (m == null ? void 0 : m.availableHostingTypes),
      hostingType: i.hostingType || w || (m == null ? void 0 : m.preferredHostingType),
      dataPolicyBadges: i.dataPolicyBadges || (m == null ? void 0 : m.dataPolicyBadges),
      intelligenceIndex: i.intelligenceIndex ?? (m == null ? void 0 : m.intelligenceIndex),
      iconUrl: m == null ? void 0 : m.iconUrl,
      providerId: i.providerId || (m == null ? void 0 : m.providerId),
      providerIconUrl: m == null ? void 0 : m.iconUrl,
      costPricing: i.costPricing || y,
      suggestedCostPricing: i.suggestedCostPricing,
      chatPriceCreditsPerMillion: i.chatPriceCreditsPerMillion ?? (m == null ? void 0 : m.chatPriceCreditsPerMillion),
      visionSupported: i.visionSupported === !0 || (m == null ? void 0 : m.visionSupported) === !0,
      subscriptionId: c || void 0
    });
    _ && (_.modelRef = g, m ? a.set(v, Bp(_, { ...m, id: v, modelRef: g })) : a.set(v, { ..._, id: v, modelRef: g }));
  }
  return [...a.values()];
}
function br(e) {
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
function Ko(e) {
  return !(!e || typeof e != "object" || "ok" in e && e.ok === !1);
}
function Go(e) {
  return !e || typeof e != "object" ? !0 : e.ok !== !0;
}
function Op(e) {
  if (e && typeof e == "object") {
    const t = e;
    if (typeof t.message == "string" && t.message.trim()) return t.message;
    if (typeof t.error == "string" && t.error.trim()) return t.error;
  }
  return "entitlements.list failed";
}
function Yo(e) {
  return Array.isArray(e.models) ? e.models : Array.isArray(e.items) ? e.items : [];
}
function Fp(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function jp(e, t) {
  const n = typeof (t == null ? void 0 : t.employeeId) == "string" ? t.employeeId.trim() : "", [r, a] = await Promise.all([
    e.send("anx.inference.models.available", {}),
    e.send("anx.inference.models.list", { publishedOnly: !1 })
  ]);
  let o = await e.send(
    "anx.ai-agents.entitlements.list",
    n ? { employeeId: n } : {}
  );
  if (n) {
    const b = br(o);
    (Go(o) || !Fp(b)) && (o = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (Go(o))
    throw new Error(Op(o));
  const i = Ko(r) ? Yo(br(r)) : [], l = Ko(a) ? Yo(br(a)) : [], c = br(o), d = Dp({
    availableRows: i,
    catalogRows: l,
    entitlementsPayload: c
  }), p = c.defaultModel ?? c.defaultModelId, m = typeof p == "string" && p.trim() ? p.trim() : null;
  return Object.assign(d, { defaultModelId: m });
}
function qp(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((d) => d.id === n || d.modelRef === n), a = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, o = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, i = String(o).replace(/^static:/i, "");
  let l;
  a.test(i) ? l = i : String(o).startsWith("static:") ? l = String(o) : l = `static:${i}`;
  const c = { modelId: l };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const Hp = Object.freeze({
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
}), Wp = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function zp(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function Ma(e, t) {
  const n = zp(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, Hp) || "");
}
function Jo(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${Wp}"></head><body>${t}</body></html>`;
}
function Vp(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return Ma(typeof n == "string" ? n : "", t.purify);
}
function Kp(e = {}) {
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
const Ye = Object.freeze({
  TEXT: "text",
  MARKDOWN: "markdown",
  HTML: "html",
  PDF: "pdf",
  IMAGE: "image",
  OFFICE_WORD: "office-word",
  OFFICE_SHEET: "office-sheet",
  OFFICE_SLIDE: "office-slide",
  OTHER: "other"
}), Gp = /^image\//, Yp = /^application\/pdf$/, Jp = /^(text\/html|application\/xhtml\+xml)$/, Xp = /^(text\/markdown|text\/x-markdown)$/, Qp = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, Zp = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), eg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), tg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function ng(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return Gp.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? Ye.IMAGE : Yp.test(n) || /\.pdf$/i.test(r) ? Ye.PDF : Jp.test(n) || /\.html?$/i.test(r) ? Ye.HTML : Xp.test(n) || /\.md$/i.test(r) ? Ye.MARKDOWN : Zp.has(n) || /\.(docx|doc|odt)$/i.test(r) ? Ye.OFFICE_WORD : eg.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? Ye.TEXT : Ye.OFFICE_SHEET : tg.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? Ye.OFFICE_SLIDE : Qp.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? Ye.TEXT : Ye.OTHER;
}
const ga = 2e5;
function rg(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function ag(e) {
  const n = await (await import("./jszip.min-DN0gYE6Q.js").then((l) => l.j)).default.loadAsync(e), r = Object.keys(n.files).filter((l) => /^ppt\/slides\/slide\d+\.xml$/i.test(l)).sort((l, c) => {
    var m, b;
    const d = Number(((m = l.match(/slide(\d+)/i)) == null ? void 0 : m[1]) || 0), p = Number(((b = c.match(/slide(\d+)/i)) == null ? void 0 : b[1]) || 0);
    return d - p;
  }), a = [], o = Object.keys(n.files).filter((l) => l.startsWith("ppt/media/"));
  for (const l of o.slice(0, 12)) {
    const c = await n.file(l).async("blob");
    (c.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|emf|wmf)$/i.test(l)) && (/\.(png|jpe?g|gif|webp)$/i.test(l) || c.type.startsWith("image/")) && a.push(URL.createObjectURL(c));
  }
  const i = [];
  for (let l = 0; l < r.length; l += 1) {
    const c = r[l], d = await n.file(c).async("string"), p = rg(d);
    i.push({ index: l + 1, text: p, images: l === 0 ? a : [] });
  }
  return i;
}
async function sg(e, t) {
  const n = ng(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
  if (!r && n !== Ye.OTHER)
    return { kind: "other", downloadUrl: null, message: "No URL available for this file." };
  if (n === Ye.IMAGE && r)
    return { kind: "image", objectUrl: r };
  if (n === Ye.PDF && r)
    return { kind: "pdf", objectUrl: r };
  if (!r)
    return { kind: "other", downloadUrl: null, message: "No preview available." };
  const a = await fetch(r);
  if (!a.ok)
    throw new Error(`Failed to fetch file (${a.status})`);
  const o = await a.arrayBuffer();
  if (n === Ye.TEXT)
    return { kind: "text", text: new TextDecoder().decode(o).slice(0, ga) };
  if (n === Ye.MARKDOWN) {
    const i = new TextDecoder().decode(o).slice(0, ga);
    return { kind: "markdown", html: Vp(i, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === Ye.HTML) {
    const i = new TextDecoder().decode(o).slice(0, ga), l = Ma(i, t.purify);
    return { kind: "html", srcdoc: Jo(l) };
  }
  if (n === Ye.OFFICE_WORD) {
    const i = await import("./index-aTRBWGVt.js").then((p) => p.i), c = await (i.default || i).convertToHtml({ arrayBuffer: o }), d = Ma((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: Jo(d) };
  }
  if (n === Ye.OFFICE_SHEET) {
    const i = await import("./xlsx-sGWAEn_t.js"), l = i.read(o, { type: "array", cellDates: !0 }), c = l.SheetNames || [], d = c[0], p = d ? l.Sheets[d] : null, m = p ? i.utils.sheet_to_json(p, { header: 1, defval: "" }) : [], b = Kp({
      sheetName: d || "Sheet",
      rows: m,
      sheets: c.map((I) => ({ name: I }))
    });
    return {
      kind: "office-sheet",
      sheetName: b.sheetName,
      rows: b.rows,
      sheets: c
    };
  }
  if (n === Ye.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await ag(o), downloadUrl: r };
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
function og(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function ig({ preview: e, name: t }) {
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
    /* @__PURE__ */ s("table", { children: /* @__PURE__ */ s("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ s("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((a, o) => /* @__PURE__ */ s("td", { children: og(a) }, o)) }, r)) }) })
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
function lg({ file: e }) {
  const [t, n] = k(null), [r, a] = k(null), [o, i] = k(!0);
  return W(() => {
    let l = !1;
    return i(!0), a(null), n(null), sg(e, {
      purify: Hi,
      parseMarkdown: (c) => $a.parse(String(c || ""), { async: !1 })
    }).then((c) => {
      l || n(c);
    }).catch((c) => {
      l || a(c instanceof Error ? c.message : String(c));
    }).finally(() => {
      l || i(!1);
    }), () => {
      l = !0;
    };
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), o ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ s(ig, { preview: t, name: e.name }) : null;
}
function Xo({ tabs: e, activeTabId: t, onSelectTab: n, onCloseTab: r }) {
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
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ s(lg, { file: a }, a.tabId) })
  ] });
}
function ya(e, t) {
  if (!e) return t;
  const n = e.error;
  return typeof e.message == "string" && e.message || (n == null ? void 0 : n.message) || t;
}
function cg({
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
  onOpenItem: p,
  onUpload: m
}) {
  if (!e) return null;
  const b = async () => {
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
      d(ya(g, "Failed to create workspace"));
      return;
    }
    c();
  }, I = async (g) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const S = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: g.id
    });
    if ((S == null ? void 0 : S.ok) === !1) {
      d(ya(S, "Failed to remove item"));
      return;
    }
    c();
  }, v = async () => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const g = await t.send("anx.workspace.unlink", {
      workspaceId: r.id,
      conversationId: n || void 0
    });
    if ((g == null ? void 0 : g.ok) === !1) {
      d(ya(g, "Failed to unlink workspace"));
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
      onClick: (g) => g.stopPropagation(),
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
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: () => void v(), children: "Unlink" })
          ] }),
          /* @__PURE__ */ s("ul", { className: "nexus-chat__workspace-list", children: (r.items || []).map((g) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => p(g), children: g.label || g.fileId || g.id }),
            /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: g.mimeType || "—" }),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: o,
                onClick: () => void I(g),
                children: "Remove"
              }
            )
          ] }, g.id)) })
        ] }) : null,
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: m, children: "Upload" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: o,
              onClick: () => void b(),
              children: r ? "Refresh" : "Create workspace"
            }
          )
        ] })
      ]
    }
  ) });
}
function Qo({
  card: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = k(null), [o, i] = k(!1), l = async (c) => {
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
    ug,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ s(
    hg,
    {
      card: e,
      busy: o,
      error: r,
      onAllow: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ s(
    dg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ s(
    fg,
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
function ug({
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
      e.mode ? ` · ${Pn(e.mode)} mode` : ""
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
function dg({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDecline: a
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Mode switch request", children: [
    /* @__PURE__ */ s("strong", { children: "Switch mode?" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      Pn(e.from),
      " → ",
      Pn(e.to)
    ] }),
    e.reason ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.reason }) : null,
    e.planRef ? /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      "Plan: ",
      e.planRef
    ] }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: [
        "Switch to ",
        Pn(e.to)
      ] }),
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: [
        "Stay in ",
        Pn(e.from)
      ] })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function hg({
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
function fg({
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
const mg = [
  { id: "user", label: "Just me" },
  { id: "org", label: "My organization" },
  { id: "agent", label: "This agent" }
];
function Zo(e) {
  return {
    title: e.title || "Active plan",
    status: e.status,
    todos: e.todos
  };
}
function ei({
  question: e,
  chat: t,
  conversationId: n,
  onAnswered: r
}) {
  const [a, o] = k([]), [i, l] = k(""), [c, d] = k(!1), [p, m] = k(null), [b, I] = k(e.rememberDecision === !0), [v, g] = k("user"), [S, y] = k(""), w = (C) => {
    o((A) => e.multiSelect ? A.includes(C) ? A.filter((j) => j !== C) : [...A, C] : A.includes(C) ? [] : [C]);
  }, _ = a.length > 0 || i.trim().length > 0, h = async () => {
    if (_) {
      d(!0), m(null);
      try {
        const C = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: i.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: b, scope: v, why: S.trim() || null } } : {}
        });
        if (C && typeof C == "object" && "ok" in C && C.ok === !1) {
          m(C.message || "Failed to send answer");
          return;
        }
        r == null || r();
      } catch (C) {
        m(C instanceof Error ? C.message : String(C));
      } finally {
        d(!1);
      }
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card nexus-ask-choice", role: "region", "aria-label": "Agent question", children: [
    /* @__PURE__ */ s("strong", { children: e.question }),
    e.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.summary }) : null,
    /* @__PURE__ */ s("div", { className: "nexus-ask-choice__options", children: e.options.map((C) => /* @__PURE__ */ u("label", { className: "nexus-ask-choice__option", children: [
      /* @__PURE__ */ s(
        "input",
        {
          type: e.multiSelect ? "checkbox" : "radio",
          name: `ask-${e.questionId}`,
          checked: a.includes(C.id),
          disabled: c,
          onChange: () => w(C.id)
        }
      ),
      " ",
      C.label,
      C.recommended ? /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: " (recommended)" }) : null,
      C.description ? /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        " — ",
        C.description
      ] }) : null
    ] }, C.id)) }),
    /* @__PURE__ */ s(
      "input",
      {
        className: "nexus-ask-choice__custom",
        type: "text",
        placeholder: "Or type your own answer…",
        "aria-label": "Type your own answer",
        value: i,
        disabled: c,
        onChange: (C) => l(C.target.value)
      }
    ),
    e.rememberDecision ? /* @__PURE__ */ u("div", { className: "nexus-ask-choice__persist", role: "group", "aria-label": "Remember this decision", children: [
      /* @__PURE__ */ u("label", { className: "nexus-ask-choice__persist-toggle", children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "checkbox",
            checked: b,
            disabled: c,
            onChange: (C) => I(C.target.checked)
          }
        ),
        " ",
        "Remember this decision"
      ] }),
      b ? /* @__PURE__ */ u("div", { className: "nexus-ask-choice__persist-details", children: [
        /* @__PURE__ */ u("label", { className: "nexus-ask-choice__persist-scope", children: [
          "Store it for:",
          " ",
          /* @__PURE__ */ s(
            "select",
            {
              value: v,
              disabled: c,
              onChange: (C) => g(C.target.value),
              children: mg.map((C) => /* @__PURE__ */ s("option", { value: C.id, children: C.label }, C.id))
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
            value: S,
            disabled: c,
            onChange: (C) => y(C.target.value)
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
        onClick: () => void h(),
        children: "Send"
      }
    ) }),
    p ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: p }) : null
  ] });
}
function ti({
  plan: e
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__plan-card", role: "region", "aria-label": "Active plan", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__plan-head", children: [
      /* @__PURE__ */ s("strong", { children: e.title }),
      /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        e.status || "active",
        " · ",
        ad(e.todos).label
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
function ni({
  request: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = k(null), [o, i] = k(!1), l = async (c) => {
    i(!0), a(null);
    try {
      if (c) {
        const p = await t.approveClientTool({
          callId: e.callId,
          conversationId: e.conversationId || void 0
        });
        if (p.ok) {
          n();
          return;
        }
        if (p.code !== "NO_CLIENT_TOOL_HANDLER" && p.code !== "NO_PAUSED_CLIENT_TOOL") {
          a(p.message || "Failed to run client tool");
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
function ri(e) {
  var a, o;
  if (!e || typeof e != "object") return !1;
  const t = e;
  if ([t.code, t.kind, (a = t.error) == null ? void 0 : a.code, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.code)].some((i) => i === "APP_ACCESS_FORBIDDEN" || i === "APP_COMMAND_FORBIDDEN")) return !0;
  const r = [t.message, (o = t.error) == null ? void 0 : o.message, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.message)].filter(Boolean).join(" ");
  return /APP_ACCESS_FORBIDDEN|not available to app identities|OAuth2 app grant/i.test(r);
}
function ai(e) {
  const { grantId: t, decision: n, selectedScope: r = null, transport: a = "command" } = e, o = n !== "deny_once" && r ? { scope: r } : {};
  return a === "client-tool-result" ? {
    command: "anx.communicate.client-tool.result",
    payload: { result: { approved: n === "allow_once" || n === "allow_always", decision: n, grantId: t, ...o } }
  } : {
    command: "anx.security.data-access.respond",
    payload: { grantId: t, decision: n, ...o }
  };
}
function si({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  dataAccessTransport: a = "command",
  onResponded: o,
  onSca: i
}) {
  var g;
  const [l, c] = k(null), [d, p] = k(!1), [m, b] = k(
    (g = e.scopeChoices) != null && g[0] ? `${e.scopeChoices[0].kind}:${e.scopeChoices[0].id}` : ""
  ), I = async (S, y) => {
    var C;
    const _ = ai({
      grantId: e.grantId,
      decision: S,
      selectedScope: y,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const A = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: _
      });
      if (A.ok) {
        o();
        return;
      }
      c(A.message || "Failed to record decision");
      return;
    }
    const h = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: _
    }));
    if (h && h.ok === !1) {
      c(((C = h.error) == null ? void 0 : C.message) || h.message || "Failed to record decision");
      return;
    }
    o();
  }, v = async (S) => {
    var _;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    p(!0), c(null);
    const y = (e.scopeChoices || []).find((h) => `${h.kind}:${h.id}` === m), w = y && !y.isLeaf ? { kind: y.kind, id: y.id } : null;
    try {
      if (a === "client-tool-result") {
        await I(S, w);
        return;
      }
      if (!(t != null && t.send)) {
        o();
        return;
      }
      const h = ai({
        grantId: e.grantId,
        decision: S,
        selectedScope: w,
        transport: "command"
      }), C = await t.send(h.command, h.payload);
      if ((C == null ? void 0 : C.kind) === "sca_required" || (C == null ? void 0 : C.responseCode) === 202) {
        i == null || i({
          authRequestId: C.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((C == null ? void 0 : C.ok) === !1) {
        if (ri(C)) {
          await I(S, w);
          return;
        }
        c(((_ = C.error) == null ? void 0 : _.message) || C.message || "Failed to record decision");
        return;
      }
      o();
    } catch (h) {
      if (ri(h))
        try {
          await I(
            S,
            y && !y.isLeaf ? { kind: y.kind, id: y.id } : null
          );
          return;
        } catch (C) {
          c(C instanceof Error ? C.message : String(C));
          return;
        }
      c(h instanceof Error ? h.message : String(h));
    } finally {
      p(!1);
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Data access approval", children: [
    /* @__PURE__ */ s("strong", { children: "Data access required" }),
    /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.message }),
    (e.scopeChoices || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__grant-scopes", children: (e.scopeChoices || []).map((S) => {
      const y = `${S.kind}:${S.id}`;
      return /* @__PURE__ */ u("label", { children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "radio",
            name: "data-access-scope",
            checked: m === y,
            onChange: () => b(y)
          }
        ),
        " ",
        S.label
      ] }, y);
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void v("allow_once"), children: "Once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void v("allow_always"), children: "Always" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void v("deny_once"), children: "Deny once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void v("deny_always"), children: "Never" })
    ] }),
    l ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: l }) : null
  ] });
}
function pg(e) {
  return [...e.commandNames || [], ...e.command ? [e.command] : []].filter((t, n, r) => t.trim() && r.indexOf(t) === n).slice(0, 6);
}
function oi(e) {
  return !!(e.requiredOnboardingType && !e.onboardingSatisfied);
}
async function ii(e, t, n) {
  var o, i, l, c, d, p, m;
  if (!(e != null && e.send)) return { kind: "ok" };
  const r = await e.send("anx.ai-agents.elevations.respond", {
    elevationId: t,
    decision: n
  });
  if ((r == null ? void 0 : r.kind) === "sca_required" || (r == null ? void 0 : r.responseCode) === 202)
    return { kind: "sca", authRequestId: r.authRequestId ?? null };
  if (!((r == null ? void 0 : r.ok) === !0 || (r == null ? void 0 : r.kind) === "ok" || (r == null ? void 0 : r.responseCode) === 200 || ((o = r == null ? void 0 : r.response) == null ? void 0 : o.responseCode) === 200)) {
    const b = ((i = r == null ? void 0 : r.error) == null ? void 0 : i.message) || ((c = (l = r == null ? void 0 : r.errorObjects) == null ? void 0 : l[0]) == null ? void 0 : c.message) || ((m = (p = (d = r == null ? void 0 : r.response) == null ? void 0 : d.errorObjects) == null ? void 0 : p[0]) == null ? void 0 : m.message) || (r == null ? void 0 : r.message) || "Failed to record decision";
    return n !== "deny" && /in status 'active'/.test(b) ? { kind: "ok" } : { kind: "error", message: b };
  }
  return { kind: "ok" };
}
async function li(e, t) {
  const n = String(t.callId || "").trim();
  return !(e != null && e.resumeClientTool) || !n ? { ok: !0 } : e.resumeClientTool({
    callId: n,
    conversationId: t.conversationId || void 0,
    result: { approved: t.decision !== "deny", decision: t.decision }
  });
}
function sc({
  prompts: e,
  client: t,
  chat: n,
  conversationId: r,
  onChange: a,
  onSca: o
}) {
  const [i, l] = k(null), [c, d] = k(null), [p, m] = k(!1);
  if (!e.length) return null;
  const b = e.filter((y) => y.elevationId && !oi(y)), I = async (y, w) => {
    const _ = String(y.elevationId || "").trim();
    if (!_) {
      l("Missing elevationId");
      return;
    }
    d(_), l(null);
    try {
      const h = await ii(t, _, w);
      if (h.kind === "sca") {
        o == null || o({
          authRequestId: h.authRequestId,
          command: "anx.ai-agents.elevations.respond"
        });
        return;
      }
      if (h.kind === "error") {
        l(h.message);
        return;
      }
      a(e.filter((C) => C.elevationId !== _)), await li(n, {
        callId: y.callId,
        conversationId: y.conversationId ?? r,
        decision: w
      });
    } catch (h) {
      l(h instanceof Error ? h.message : String(h));
    } finally {
      d(null);
    }
  }, v = async (y) => {
    if (!b.length) return;
    m(!0), l(null);
    const w = [...e], _ = [], h = /* @__PURE__ */ new Set();
    let C;
    try {
      for (const A of b) {
        const j = String(A.elevationId || "").trim();
        if (!j) continue;
        const B = await ii(t, j, y);
        if (B.kind === "sca") {
          o == null || o({
            authRequestId: B.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (B.kind === "error") {
          _.push(`${A.pack || j}: ${B.message}`);
          continue;
        }
        const $ = w.findIndex((M) => M.elevationId === j);
        $ >= 0 && w.splice($, 1);
        const N = String(A.callId || "").trim();
        N && (h.add(N), C = C ?? A.conversationId);
      }
      a(w), _.length && l(_[0]);
      for (const A of h)
        await li(n, {
          callId: A,
          conversationId: C ?? r,
          decision: y
        });
    } catch (A) {
      l(A instanceof Error ? A.message : String(A));
    } finally {
      m(!1);
    }
  }, g = p || c != null, S = e.length > 1;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-dock", role: "region", "aria-label": "Permission elevation", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__elevation-head", children: /* @__PURE__ */ s("strong", { children: S ? `Permissions needed (${e.length})` : "Permission needed" }) }),
    S && b.length > 1 ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          disabled: g,
          onClick: () => void v("deny"),
          children: "Deny all"
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: g,
          onClick: () => void v("allow_session"),
          children: "Allow all for conversation"
        }
      )
    ] }) : null,
    /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-items", children: e.map((y) => {
      const w = String(y.elevationId || ""), _ = oi(y), h = pg(y), C = c === w || p;
      return /* @__PURE__ */ u("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-item-head", children: [
          y.pack ? /* @__PURE__ */ s("span", { className: "nexus-chat__elevation-pack", children: y.pack }) : null,
          /* @__PURE__ */ s("p", { className: "nexus-chat__elevation-reason", children: y.reason || y.message || "This action needs your approval before the agent can continue." })
        ] }),
        h.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-commands", children: h.map((A) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ s("code", { children: A }) }, A)) }) : null,
        _ ? /* @__PURE__ */ u("div", { className: "nexus-chat__error", children: [
          "Complete ",
          y.requiredOnboardingType,
          " onboarding before granting this permission."
        ] }) : /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: C,
              onClick: () => void I(y, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: C,
              onClick: () => void I(y, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: C,
              onClick: () => void I(y, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: C,
              onClick: () => void I(y, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        _ ? null : /* @__PURE__ */ u("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ s("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, w || h[0] || y.pack || "elevation");
    }) }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: gg(i) }) : null
  ] });
}
function zy({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  onResponded: a,
  onSca: o
}) {
  return /* @__PURE__ */ s(
    sc,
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
function gg(e) {
  return e === "COMMAND_NOT_ALLOWED" || e.includes("COMMAND_NOT_ALLOWED") ? "This app cannot record that decision yet." : /OAuth2 app grant|APP_COMMAND_FORBIDDEN/i.test(e) ? "Sign in again so this app can approve agent permissions." : e;
}
function ci({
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
function yg(e) {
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
function oc(e) {
  if (!Array.isArray(e) || !e.length) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (String(r.status || "").toLowerCase() !== "pending") continue;
    const a = yg(r);
    !(a != null && a.elevationId) || n.has(a.elevationId) || (n.add(a.elevationId), t.push(a));
  }
  return t;
}
function Vy(e) {
  return oc(e)[0] || null;
}
function ui(e, t = {}) {
  const n = Array.isArray(e) ? e : [], r = t.conversationId || null, a = t.callId || null;
  return n.map((o) => ({
    ...o,
    conversationId: o.conversationId ?? r,
    callId: o.callId ?? a
  }));
}
function bg(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  if (t.ok === !1) return [];
  const n = t.responseObject ?? t.data;
  return Array.isArray(n) ? n : [];
}
function di(e, t) {
  if (!t) return [...e];
  const n = String(t.elevationId || "").trim();
  if (!n) return [...e];
  const r = { ...t, elevationId: n }, a = e.findIndex((i) => i.elevationId === n);
  if (a < 0) return [...e, r];
  const o = [...e];
  return o[a] = { ...o[a], ...r }, o;
}
function Ky(e, t) {
  const n = String(t || "").trim();
  return n ? e.filter((r) => r.elevationId !== n) : [...e];
}
function hi(e) {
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
const fi = La("nexus-chat-react");
function mi(e) {
  if (!e || typeof e != "object") return [];
  const t = e, n = t.responseObject ?? t.data ?? t;
  if (Array.isArray(n)) return n;
  if (n && typeof n == "object") {
    const r = n.items || n.assets;
    if (Array.isArray(r)) return r;
  }
  return [];
}
function vg(e) {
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
function _g({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: a }) {
  var P;
  const [o, i] = k([]), [l, c] = k("me"), [d, p] = k({ v: 1 }), [m, b] = k([]), [I, v] = k(null), [g, S] = k(null), [y, w] = k(null), [_, h] = k(!1), [C, A] = k(null), j = ue(
    () => [{ kind: "me", id: "me", label: "Me" }, ...o],
    [o]
  ), B = se(async () => {
    if (n != null && n.send)
      try {
        const T = await n.send("anx.ai-agents.virtual-employees.list", {}), O = mi(T);
        i(
          O.map((Y) => {
            if (!Y || typeof Y != "object") return null;
            const z = Y, ge = String(z.id || z._id || z.virtualEmployeeId || "");
            if (!ge) return null;
            const G = String(z.displayName || z.name || ge);
            return { kind: "agent", id: ge, label: G };
          }).filter((Y) => !!Y)
        );
      } catch {
        i([]);
      }
  }, [n]), $ = se(async () => {
    if (n != null && n.send) {
      v(null);
      try {
        const T = await n.send("anx.inference.avatar-assets.list", {}), O = mi(T).map(vg).filter((z) => !!z), Y = a || null;
        b(
          O.filter(
            (z) => z.visibility === "public" && z.validationStatus === "verified" ? !0 : Y != null && z.ownerId === Y
          )
        );
      } catch (T) {
        v(
          T instanceof Error ? T.message : "Avatar catalog unavailable (commands may not be deployed yet)."
        ), b([]);
      }
    }
  }, [n, a]);
  if (W(() => {
    e && (B(), $());
  }, [e, B, $]), W(() => {
    const T = fi.get(l) || { v: 1 };
    p(Cr(T, { v: 1 })), S(null), w(null);
  }, [l]), !e) return null;
  const N = (T) => {
    p((O) => Cr(O, { ...T, v: 1 }));
  }, M = async () => {
    if (d.vrmUrl && String(d.vrmUrl).startsWith("blob:")) {
      S("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    if (d.gestureManifestUrl && String(d.gestureManifestUrl).startsWith("blob:")) {
      S("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    h(!0), S(null), w(null);
    const T = { ...d, v: 1 };
    fi.set(l, T);
    const O = ji(T);
    try {
      if (!(n != null && n.send)) {
        w("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const Y = await n.send("anx.users.profile.update", {
          profile: O,
          ...O
        });
        if ((Y == null ? void 0 : Y.ok) === !1) {
          S(Y.message || "Profile update failed");
          return;
        }
      } else {
        const Y = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: O.presence,
          vrmUrl: O.vrmUrl,
          avatar3dUrl: O.avatar3dUrl,
          publicProfile: O
        });
        if ((Y == null ? void 0 : Y.ok) === !1) {
          S(Y.message || "Agent update failed");
          return;
        }
      }
      w("Saved");
    } catch (Y) {
      S(Y instanceof Error ? Y.message : String(Y));
    } finally {
      h(!1);
    }
  }, E = async (T) => {
    if (!(!T || !(n != null && n.send))) {
      A(null), h(!0);
      try {
        const O = await T.arrayBuffer(), Y = new Uint8Array(O);
        let z = "";
        for (let Ie = 0; Ie < Y.length; Ie += 1) z += String.fromCharCode(Y[Ie]);
        const ge = btoa(z), G = T.name.toLowerCase(), ne = G.endsWith(".vrma") ? "vrma" : G.endsWith(".vrm") ? "vrm" : void 0, le = await n.send("anx.inference.avatar-assets.upload", {
          filename: T.name,
          mimeType: T.type || "application/octet-stream",
          dataBase64: ge,
          visibility: "private",
          license: "owner",
          ...ne ? { kind: ne } : {}
        });
        if ((le == null ? void 0 : le.ok) === !1) {
          A(le.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const he = le.responseObject || le.data, fe = he && typeof he.id == "string" ? he.id : null;
        if (fe) {
          const Ie = hi({
            id: fe,
            url: he == null ? void 0 : he.url,
            kind: (he == null ? void 0 : he.kind) || ne,
            validationStatus: (he == null ? void 0 : he.validationStatus) || "pending_admin"
          });
          Ie ? N(Ie) : A("Upload did not return a catalog URL.");
        } else
          A("Upload did not return a catalog asset id.");
        await $();
      } catch (O) {
        A(
          O instanceof Error ? O.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        h(!1);
      }
    }
  }, U = async (T, O) => {
    if (!(!(n != null && n.send) || !r)) {
      h(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: T,
          validationStatus: O
        }), await $();
      } catch (Y) {
        v(Y instanceof Error ? Y.message : "set-validation failed");
      } finally {
        h(!1);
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
              children: j.map((T) => /* @__PURE__ */ s("option", { value: T.id, children: T.label }, T.id))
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
                const O = T.target.value || null;
                if (O != null && O.startsWith("blob:")) {
                  A("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                N({
                  vrmUrl: O,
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
                const O = T.target.value || null;
                if (O != null && O.startsWith("blob:")) {
                  A("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                N({
                  gestureManifestUrl: O,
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
              onChange: (T) => N({ defaultMood: T.target.value || null })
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
              onChange: (T) => N({ voiceId: T.target.value || null, fishVoiceId: T.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__config-field nexus-chat__config-check", children: [
          /* @__PURE__ */ s(
            "input",
            {
              type: "checkbox",
              checked: ((P = d.settings) == null ? void 0 : P.lip_sync_enabled) !== !1,
              onChange: (T) => N({ settings: { ...d.settings, lip_sync_enabled: T.target.checked } })
            }
          ),
          "Lip-sync enabled"
        ] }),
        /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
          /* @__PURE__ */ s("h4", { children: "Avatar catalog" }),
          I ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: I }) : null,
          /* @__PURE__ */ s(
            "input",
            {
              type: "file",
              accept: ".vrm,.vrma,model/*,*/*",
              disabled: _ || !n,
              onChange: (T) => {
                var O;
                return void E(((O = T.target.files) == null ? void 0 : O[0]) || null);
              }
            }
          ),
          C ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: C }) : null,
          /* @__PURE__ */ s("ul", { className: "nexus-chat__asset-list", children: m.map((T) => {
            var O, Y;
            return /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !T.url || T.url.startsWith("blob:"),
                  onClick: () => {
                    const z = hi(T);
                    z && N(z);
                  },
                  children: "Use"
                }
              ),
              ph(T) && T.url && !T.url.startsWith("blob:") ? /* @__PURE__ */ s(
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
                  ((O = T.details) == null ? void 0 : O.clamav) == null ? "—" : JSON.stringify(T.details.clamav)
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
                    disabled: _,
                    onClick: () => void U(T.id, "verified"),
                    children: "Verify"
                  }
                ),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: _,
                    onClick: () => void U(T.id, "rejected"),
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
            disabled: _,
            onClick: () => void M(),
            children: "Save presence"
          }
        ) }),
        g ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: g }) : null,
        y ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: y }) : null
      ]
    }
  ) });
}
function xg({
  conversationId: e,
  title: t,
  store: n = Et
}) {
  const r = Er(e, n), a = r.speaking, o = r.autoVoice;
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
const Ig = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function Cg(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const pi = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function kg(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function gi(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return Ml(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const ic = "anx-chat-session-list:latest-only";
function Ng(e = !1) {
  try {
    const t = localStorage.getItem(ic);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function wg(e) {
  try {
    localStorage.setItem(ic, e ? "1" : "0");
  } catch {
  }
}
function yi(e) {
  const [t, n] = k("all"), [r, a] = k(""), [o, i] = k(!1), [l, c] = k(!1), [d, p] = k(() => Ng(!1)), [m, b] = k({}), [I, v] = k(null), g = V(null), y = e.identities.filter((N) => !e.hiddenKeys.includes(N.key)).length > 1, w = ue(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), _ = (N) => {
    if (!N) return null;
    const M = e.identities.find((E) => E.orgId === N);
    return (M == null ? void 0 : M.label) || null;
  }, h = ue(() => {
    const N = pi.find((M) => M.id === t);
    return N ? `Filter: ${N.label}` : "Filter";
  }, [t]), { rows: C, nestedByParent: A } = ue(() => {
    const N = r.trim().toLowerCase(), { parents: M, children: E } = ym(e.rows), U = /* @__PURE__ */ new Map();
    for (const T of M) {
      const O = gm(T, e.rows, {
        parentFocused: T.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      O.length && U.set(T.conversationId, O);
    }
    let P = [...M, ...E].filter((T) => lm(T, t)).filter((T) => !N || `${T.title} ${T.summary} ${T.agentName || ""}`.toLowerCase().includes(N) ? !0 : _n(T) ? !1 : (U.get(T.conversationId) || []).some(
      (Y) => `${Y.title} ${Y.summary}`.toLowerCase().includes(N)
    )).sort((T, O) => O.updatedAt - T.updatedAt);
    return d && (P = bm(P, { isActive: (T) => T.id === e.activeRowId })), { rows: P, nestedByParent: U };
  }, [e.rows, e.activeRowId, t, r, d]), j = () => {
    i(!1), c(!1), v(null);
  };
  W(() => {
    const N = (M) => {
      const E = g.current;
      E && M.target instanceof Node && E.contains(M.target) || (j(), b((U) => Object.values(U).some(Boolean) ? {} : U));
    };
    return document.addEventListener("pointerdown", N, !0), () => document.removeEventListener("pointerdown", N, !0);
  }, []);
  const B = () => {
    p((N) => (wg(!N), !N));
  }, $ = (N, M) => {
    M.preventDefault(), M.stopPropagation(), i(!1), c(!1), v({ row: N, x: M.clientX || 0, y: M.clientY || 0 });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__inbox", ref: g, children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ u("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ s("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ s(lf, { className: "nexus-chat__session-search-icon", size: 14 }),
        /* @__PURE__ */ s(
          "input",
          {
            value: r,
            type: "search",
            onChange: (N) => a(N.target.value),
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
            title: h,
            "aria-label": h,
            "aria-haspopup": "listbox",
            "aria-expanded": o,
            onClick: (N) => {
              N.stopPropagation(), c(!1), i((M) => !M);
            },
            children: /* @__PURE__ */ s(sf, { size: 14 })
          }
        ),
        o ? /* @__PURE__ */ s("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: pi.map((N) => /* @__PURE__ */ s(
          "li",
          {
            role: "option",
            "aria-selected": t === N.id,
            className: `nexus-chat__session-dropdown-item${t === N.id ? " is-active" : ""}`,
            onClick: (M) => {
              M.stopPropagation(), n(N.id), i(!1);
            },
            children: N.label
          },
          N.id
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
            onClick: (N) => {
              N.stopPropagation(), i(!1), c((M) => !M);
            },
            children: /* @__PURE__ */ s(of, { size: 15 })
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
                  onClick: (N) => {
                    var M;
                    N.stopPropagation(), c(!1), (M = e.onNewConversation) == null || M.call(e, "new-agent");
                  },
                  children: "Message agent"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (N) => {
                    var M;
                    N.stopPropagation(), c(!1), (M = e.onNewConversation) == null || M.call(e, "new-dm");
                  },
                  children: "Direct message"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (N) => {
                    var M;
                    N.stopPropagation(), c(!1), (M = e.onNewConversation) == null || M.call(e, "new-group");
                  },
                  children: "New group"
                }
              )
            ]
          }
        ) : null
      ] })
    ] }),
    e.identities.length > 1 ? /* @__PURE__ */ s("div", { className: "nexus-chat__identity-row", role: "toolbar", "aria-label": "Identities", children: e.identities.map((N) => {
      const M = e.hiddenKeys.includes(N.key), E = _m(N, e.identityStatus), U = Ml(E), P = kg(N);
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${N.orgId ? "" : " nexus-chat__identity-chip--private"}${M ? " is-hidden" : ""}${U ? " is-error" : ""}`,
          title: gi(N, M, E),
          "aria-label": gi(N, M, E),
          "aria-pressed": !M,
          onClick: (T) => {
            T.stopPropagation(), e.onToggleIdentity(N.key);
          },
          children: P ? /* @__PURE__ */ s(
            Ot,
            {
              src: P,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: hn(N.label) })
            }
          ) : /* @__PURE__ */ s("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: hn(N.label) }) })
        },
        N.key
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-quickbar", children: [
      /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: `nexus-chat__session-archive${e.archivedActive ? " is-active" : ""}`,
          onClick: (N) => {
            var M;
            N.stopPropagation(), (M = e.onOpenArchived) == null || M.call(e);
          },
          children: [
            /* @__PURE__ */ s(uf, { size: 12 }),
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
          onClick: (N) => {
            N.stopPropagation(), B();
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
      e.loading && !C.length ? [0, 1, 2, 3].map((N) => /* @__PURE__ */ s("div", { className: "nexus-chat__skeleton" }, N)) : null,
      !e.loading && !C.length ? /* @__PURE__ */ s("p", { className: "nexus-chat__empty", children: "No conversations yet. Start a chat with an agent." }) : null,
      C.map((N) => {
        var Y;
        const M = Ra(N, e.highlightAgentId), E = pm(N, _(N.orgId)), U = fm(N, e.activityConnectionStatus || "disconnected"), P = A.get(N.conversationId) || [], T = !!m[N.conversationId], O = P.filter((z) => z.streaming).length;
        return /* @__PURE__ */ u(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === N.id ? " is-active" : ""}${M ? " nexus-chat__session-row--highlight" : ""}${T ? " is-nest-open" : ""}`,
            "aria-current": M ? "true" : void 0,
            onClick: () => e.onOpen(N),
            onContextMenu: (z) => $(N, z),
            children: [
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
                wa(N, y) ? /* @__PURE__ */ s(
                  Ot,
                  {
                    src: wa(N, y) || "",
                    alt: ((Y = N.ownerAttribution) == null ? void 0 : Y.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-face", children: N.avatarUrl ? /* @__PURE__ */ s(
                    Ot,
                    {
                      src: N.avatarUrl,
                      alt: "",
                      fallback: hn(N.avatarName || N.title)
                    }
                  ) : /* @__PURE__ */ s("span", { className: "nexus-chat__session-initials", children: hn(N.avatarName || N.title) }) }),
                  /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${U}`,
                      title: mm(U),
                      "aria-hidden": "true"
                    }
                  ),
                  N.kind === "agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--ai", children: "AI" }) : N.kind === "group" || N.kind === "room" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--group", children: "G" }) : null
                ] })
              ] }),
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-body", children: [
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-top", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-title", children: N.title }),
                  w.has(N.conversationId) ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--approval",
                      title: "Tool run awaiting approval",
                      children: "Approval"
                    }
                  ) : null,
                  N.streaming ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--streaming",
                      title: "Generating",
                      children: "…"
                    }
                  ) : null,
                  N.backgroundSubAgentCompleted && !P.length ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--done",
                      title: "Background subagent finished",
                      children: "Done"
                    }
                  ) : null,
                  N.unreadCount > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-unread", children: N.unreadCount }) : null,
                  /* @__PURE__ */ s(xg, { conversationId: N.conversationId, title: `Voice: ${N.title}` })
                ] }),
                P.length || N.activeSubAgentCount || N.summary || E ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-subtitle", children: [
                  P.length ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${O ? " is-live" : ""}${T ? " is-open" : ""}`,
                      "aria-expanded": T,
                      title: O ? `${O} running · click to ${T ? "collapse" : "expand"}` : `Subagents · click to ${T ? "collapse" : "expand"}`,
                      onClick: (z) => {
                        z.stopPropagation(), b((ge) => ge[N.conversationId] ? {} : { [N.conversationId]: !0 });
                      },
                      children: [
                        O ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: O && O === P.length ? O === 1 ? "1 subagent" : `${O} subagents` : O ? `${O}/${P.length} subagents` : P.length === 1 ? "1 subagent" : `${P.length} subagents` }),
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: T ? "▾" : "▸" })
                      ]
                    }
                  ) : N.activeSubAgentCount ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: N.activeSubAgentCount === 1 ? "1 subagent" : `${N.activeSubAgentCount} subagents` })
                  ] }) : N.summary ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-subtitle-text", children: N.summary }) : null,
                  E && !P.length && !N.activeSubAgentCount ? /* @__PURE__ */ s("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${E.tone}`, children: E.text }) : null
                ] }) : null,
                T && P.length ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest", role: "list", onClick: (z) => z.stopPropagation(), children: P.map((z) => /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${z.id === e.activeRowId ? " is-active" : ""}${z.streaming ? " is-live" : ""}`,
                    title: z.title,
                    onClick: (ge) => {
                      ge.stopPropagation(), e.onOpen(z);
                    },
                    children: [
                      /* @__PURE__ */ s(
                        "span",
                        {
                          className: `nexus-chat__session-nest-dot${z.streaming ? " is-live" : " is-done"}`,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-name", children: z.title }),
                      z.streaming ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-meta", children: "live" }) : z.unreadCount ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-meta is-unread", children: z.unreadCount }) : null
                    ]
                  },
                  z.id
                )) }) : null
              ] }),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__session-kebab",
                  title: "Actions",
                  "aria-label": `Actions for ${N.title}`,
                  onClick: (z) => $(N, z),
                  children: /* @__PURE__ */ s(cf, { size: 14 })
                }
              )
            ]
          },
          N.id
        );
      })
    ] }),
    I ? /* @__PURE__ */ s(
      "div",
      {
        className: "nexus-chat__session-menu-root",
        role: "presentation",
        onClick: () => v(null),
        onContextMenu: (N) => {
          N.preventDefault(), v(null);
        },
        children: /* @__PURE__ */ s(
          "ul",
          {
            className: "nexus-chat__session-context",
            role: "menu",
            style: { top: I.y, left: I.x },
            children: Cg(I.row).map((N) => /* @__PURE__ */ s(
              "li",
              {
                role: "menuitem",
                onClick: (M) => {
                  var E;
                  M.stopPropagation(), v(null), (E = e.onRowAction) == null || E.call(e, N, I.row);
                },
                children: Ig[N]
              },
              N
            ))
          }
        )
      }
    ) : null
  ] });
}
function bi(e) {
  return !e || e.type !== "agent" ? !1 : !!(e.scope === "org" || e.orgId);
}
function Sg(e, t) {
  const n = Array.isArray(e) ? e.filter(Boolean) : [];
  return t === "agent" ? n.filter((r) => r.type === "agent" || r.type === "asset_agent") : n.filter((r) => r.type === "user");
}
function vi(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => String(r.name || "").toLowerCase().includes(n)) : e;
}
function _i(e) {
  return e.filter((t) => t.contacts.length);
}
function Ag(e, t, n = "general") {
  if (t !== "agent")
    return [{ id: "people", label: null, contacts: e }];
  const r = e.filter((d) => d.type === "agent"), a = e.filter((d) => d.type === "asset_agent"), o = r.filter((d) => !bi(d)), i = r.filter((d) => bi(d)), l = a.filter((d) => d.relation !== "operator"), c = a.filter((d) => d.relation === "operator");
  return _i(n === "assets" ? [
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ] : [
    { id: "own_agents", label: "Own agents", contacts: o },
    { id: "org_agents", label: "Org agents", contacts: i },
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ]);
}
function Tg(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const r of e) {
    const a = String((r == null ? void 0 : r.id) || "").trim();
    !a || t.has(a) || (t.add(a), n.push(r));
  }
  return n;
}
function fn(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Mg(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of [e.id, e.virtualEmployeeId, e.agentId, e.assetId]) {
    const r = fn(n);
    r && t.add(r);
  }
  for (const n of e.aliases || []) {
    const r = fn(n);
    r && t.add(r);
  }
  return Array.from(t);
}
function Eg(e) {
  const t = /* @__PURE__ */ new Map();
  for (const l of e.grants) {
    const c = fn(l == null ? void 0 : l.clientId);
    if (!c) continue;
    const d = fn(l.clientName) || c;
    t.has(c) || t.set(c, d);
  }
  const n = /* @__PURE__ */ new Map();
  for (const l of e.contacts)
    if (!(l.type !== "agent" && l.type !== "asset_agent"))
      for (const c of Mg(l))
        n.has(c) || n.set(c, l);
  const r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const l of e.installs) {
    if ((l == null ? void 0 : l.enabled) === !1) continue;
    const c = fn(l == null ? void 0 : l.oauthClientId);
    if (!c) continue;
    const d = l.target && typeof l.target == "object" ? l.target : {}, p = fn(d.veId);
    if (!p) continue;
    const m = n.get(p);
    if (!m) continue;
    let b = r.get(c);
    b || (b = [], r.set(c, b), a.set(c, /* @__PURE__ */ new Set()));
    const I = String(m.id || "").trim();
    !I || a.get(c).has(I) || (a.get(c).add(I), b.push(m));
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
function Rg(e) {
  return e.filter((t) => t.agents.length > 0).map((t) => ({ id: `app:${t.clientId}`, label: t.label, contacts: t.agents }));
}
function xi(e, t = Date.now()) {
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
function Ii(e) {
  return e === "agent" ? "Message agent" : "Direct message";
}
function Ci(e, t) {
  return e !== "agent" ? "Search people…" : t === "assets" ? "Search assets…" : t === "apps" ? "Search app agents…" : "Search agents and assets…";
}
function Pg(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : t === "apps" ? "No app agents found" : "No agents found";
}
function Lg(e) {
  return String(e.id || "").trim();
}
function ki(e) {
  const [t, n] = k(""), [r, a] = k(""), [o, i] = k("general"), [l, c] = k(!1);
  W(() => {
    e.open && (n(""), a(""), i("general"), c(!1));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const v = (g) => {
      g.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", v), () => document.removeEventListener("keydown", v);
  }, [e.open, e.onClose]);
  const d = ue(() => {
    if (e.mode === "agent" && o === "apps")
      return Rg(e.apps || []).map((g) => ({
        ...g,
        contacts: vi(g.contacts, t)
      }));
    const v = vi(
      Tg(Sg(e.contacts, e.mode)),
      t
    );
    return Ag(v, e.mode, o);
  }, [e.contacts, e.mode, e.apps, o, t]), p = ue(
    () => d.reduce((v, g) => v + g.contacts.length, 0),
    [d]
  ), m = ue(
    () => new Set((e.resumableContactIds || []).map((v) => String(v || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  if (!e.open) return null;
  const b = e.mode === "agent", I = (v) => e.onSelect({
    contact: v,
    name: r.trim(),
    forceNew: b ? !0 : l
  });
  return /* @__PURE__ */ u("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": Ii(e.mode), children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__picker-backdrop", onClick: e.onClose }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ u("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ s("strong", { children: Ii(e.mode) }),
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
              onChange: (v) => a(v.target.value)
            }
          )
        ] }) : null,
        b ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-tabs", role: "tablist", children: [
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
              onChange: (v) => c(v.target.checked)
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
            placeholder: Ci(e.mode, o),
            "aria-label": Ci(e.mode, o),
            onChange: (v) => n(v.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          d.map((v) => /* @__PURE__ */ u("li", { className: "nexus-chat__picker-group", children: [
            v.label ? /* @__PURE__ */ s("div", { className: "nexus-chat__picker-group-label", children: v.label }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__picker-group-list", children: v.contacts.map((g) => {
              var w;
              const S = Lg(g), y = b ? (w = e.lastByContactId) == null ? void 0 : w[S] : void 0;
              return /* @__PURE__ */ u("li", { className: "nexus-chat__picker-item", children: [
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": "false",
                    className: "nexus-chat__picker-row",
                    disabled: e.saving,
                    onClick: () => I(g),
                    children: [
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-avatar", children: g.avatarUrl ? /* @__PURE__ */ s(
                        Ot,
                        {
                          src: g.avatarUrl,
                          alt: "",
                          fallback: hn(g.name)
                        }
                      ) : hn(g.name) }),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-name", children: g.name }),
                      e.mode === "dm" && m.has(S) ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
                      g.type === "asset_agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Asset" }) : null
                    ]
                  }
                ),
                b ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-row-actions", children: [
                  y && e.onOpenLast ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__picker-row-action",
                      disabled: e.saving,
                      title: `Open the last conversation (${xi(y.updatedAt)})`,
                      onClick: () => {
                        var _;
                        return (_ = e.onOpenLast) == null ? void 0 : _.call(e, g);
                      },
                      children: [
                        "Open last · ",
                        xi(y.updatedAt)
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
                      onClick: () => I(g),
                      children: "New Chat"
                    }
                  )
                ] }) : null
              ] }, g.id);
            }) })
          ] }, v.id)),
          p ? null : /* @__PURE__ */ s("li", { className: "nexus-chat__picker-empty", children: Pg(e.mode, o) })
        ] })
      ] })
    ] })
  ] });
}
function ba(e, t) {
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
async function Ug(e, t) {
  const n = (i, l) => e.send(i, l).catch(() => null), [r, a, o] = await Promise.all([
    n("anx.oauth2.grants.list", { limit: 100 }),
    n("anx.oauth2.org.grants.list", { limit: 100 }),
    n("anx.ai-agents.app-installs.list", {})
  ]);
  return Eg({
    grants: [...ba(r, ["items", "grants"]), ...ba(a, ["items", "grants"])],
    installs: ba(o, ["installs"]),
    contacts: t
  });
}
function Xa(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function $g(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: Xa(t, n) };
  }).filter((t) => t.id);
}
function Bg(e) {
  return (e || []).filter((t) => t && t.type === "asset_agent").map((t) => {
    const n = String(t.assetId || ""), r = String(t.assetAgentKey || "");
    return {
      key: `asset_agent:${n}:${r}`,
      type: "asset_agent",
      id: n,
      assetAgentKey: r,
      label: Xa(t, r || n)
    };
  }).filter((t) => t.id && t.assetAgentKey);
}
function Dg(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: Xa(t, t.id) })).filter((t) => t.id);
}
const Mr = 30 * 24 * 3600, Og = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(Mr), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function Fg(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : Mr;
}
function jg(e) {
  const [t, n] = k(""), [r, a] = k([]), [o, i] = k([]), [l, c] = k([]), [d, p] = k(String(Mr));
  W(() => {
    e.open && (n(""), a([]), i([]), c([]), p(String(Mr)));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const y = (w) => {
      w.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", y), () => document.removeEventListener("keydown", y);
  }, [e.open, e.onCancel]);
  const m = ue(() => $g(e.contacts), [e.contacts]), b = ue(() => Bg(e.contacts), [e.contacts]), I = ue(() => Dg(e.contacts), [e.contacts]), v = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const g = (y, w, _) => {
    w(y.includes(_) ? y.filter((h) => h !== _) : [...y, _]);
  }, S = () => {
    if (!v) return;
    const y = [
      ...r.map((_) => m.find((h) => h.key === _)).filter((_) => !!_).map((_) => ({ type: "agent", id: _.id, displayName: _.label })),
      ...o.map((_) => b.find((h) => h.key === _)).filter((_) => !!_).map((_) => ({
        type: "asset_agent",
        id: _.id,
        assetAgentKey: _.assetAgentKey,
        displayName: _.label
      }))
    ], w = l.map((_) => I.find((h) => h.key === _)).filter((_) => !!_).map((_) => ({ type: "user", id: _.id, displayName: _.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: y,
      participants: w,
      messageTtlSeconds: Fg(d),
      createInviteForHumans: w.length > 0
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
      ] }) : /* @__PURE__ */ u(It, { children: [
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
              onChange: (y) => n(y.target.value),
              onKeyDown: (y) => {
                y.key === "Enter" && (y.preventDefault(), S());
              }
            }
          )
        ] }),
        m.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: m.map((y) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: r.includes(y.key),
                onChange: () => g(r, a, y.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: y.label })
          ] }, y.key)) })
        ] }) : null,
        b.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Asset agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: b.map((y) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: o.includes(y.key),
                onChange: () => g(o, i, y.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: y.label })
          ] }, y.key)) })
        ] }) : null,
        I.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "People" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: I.map((y) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: l.includes(y.key),
                onChange: () => g(l, c, y.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: y.label })
          ] }, y.key)) })
        ] }) : null,
        /* @__PURE__ */ u("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ s("span", { children: "Message retention" }),
          /* @__PURE__ */ s("select", { value: d, onChange: (y) => p(y.target.value), children: Og.map((y) => /* @__PURE__ */ s("option", { value: y.value, children: y.label }, y.value)) })
        ] }),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("div", { className: "nexus-chat__picker-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: e.saving, onClick: e.onCancel, children: "Cancel" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: !v,
              onClick: S,
              children: e.saving ? "Creating…" : "Create"
            }
          )
        ] })
      ] }) })
    ] })
  ] });
}
async function qg(e, t, n) {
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
const lc = 25;
async function Hg(e, t) {
  const n = String(t.id || "").trim();
  if (!n) return null;
  let r;
  try {
    r = await e.listRooms();
  } catch {
    return null;
  }
  const a = String(t.name || "").trim().toLowerCase(), o = r.filter((i) => String(i.type || "") === "dm").filter((i) => a ? (Array.isArray(i.participantNames) ? i.participantNames : []).some((c) => String(c || "").trim().toLowerCase() === a) : !0).slice(0, lc);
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
async function Wg(e) {
  let t;
  try {
    t = await e.listRooms();
  } catch {
    return [];
  }
  const n = t.filter((a) => String(a.type || "") === "dm").slice(0, lc), r = /* @__PURE__ */ new Set();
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
async function zg(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const o = await Hg(e, t);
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
async function Vg(e, t) {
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
const Kg = 0.125, Gg = -2, Yg = 3, cc = "anx-chat-text-scale-delta";
function pn(e) {
  return Number.isFinite(e) ? Math.max(Gg, Math.min(Yg, Math.round(e))) : 0;
}
function Jg(e) {
  return 1 + pn(e) * Kg;
}
function Xg(e, t = "14px") {
  const n = pn(e);
  return n === 0 ? null : `calc(${t} * ${Jg(n)})`;
}
function Qg(e = 0) {
  try {
    const t = localStorage.getItem(cc);
    return t == null ? pn(e) : pn(Number(t));
  } catch {
    return pn(e);
  }
}
function Zg(e) {
  try {
    localStorage.setItem(cc, String(pn(e)));
  } catch {
  }
}
function ey(e, t) {
  if (!e) return;
  const n = Xg(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function ty(e) {
  var l, c;
  const t = !!((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) != null && c.trim()), n = sd({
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
    highlightAgentId: od(e.highlightAgentId)
  };
}
function Ni({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const a = id({ runs: e, ledger: t });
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
function wi({
  className: e,
  compact: t,
  ...n
}) {
  const r = qi(n);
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
function ny(e) {
  var r, a, o;
  const t = (a = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && a.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? ud(t, e.contactName) : ((o = e.contactName) == null ? void 0 : o.trim()) || "Nexus Chat",
    avatarUrl: cd((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: ld({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function ry(e) {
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
const Si = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], ay = {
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
function sy(e) {
  const t = ay[e];
  return t || e.replace(/_/g, " ").replace(/\b\w/g, (n) => n.toUpperCase());
}
function Ai(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? null : e;
}
function Ti(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function uc(e) {
  const t = Ai(e.snapshot), r = (Array.isArray(t == null ? void 0 : t.categories) ? t.categories : []).map((p) => Ai(p)).filter((p) => !!p).map((p) => ({
    category: String(p.category || "other"),
    tokens: Ti(p.tokens) ?? 0,
    pct: Ti(p.pct) ?? 0
  })).filter((p) => p.tokens > 0 || p.pct > 0);
  let a = 25;
  const o = r.map((p, m) => {
    const b = Math.max(0, Math.min(100, Math.round(p.pct))), I = {
      category: p.category,
      label: sy(p.category),
      pct: b,
      color: Si[m % Si.length] || "#aaaaaa",
      offset: a
    };
    return a -= b, I;
  }), i = dd({
    snapshot: t ?? null,
    tokensUsed: e.tokensUsed ?? null,
    maxContextTokens: e.maxContextTokens ?? null
  }), l = i.pct, c = i.label, d = (t == null ? void 0 : t.measured) !== !1 && Array.isArray(t == null ? void 0 : t.categories);
  return { pct: l, tokenLabel: c, slices: o, measured: d };
}
function Ea({ model: e }) {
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
function oy({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, a] = k(!1), [o, i] = k(!1), [l, c] = k(null), d = e == null ? void 0 : e.usage, p = n ?? (e == null ? void 0 : e.conversationId) ?? null, m = !!(p && !(e != null && e.roomId) && (t != null && t.compactConversation)), b = uc({
    snapshot: d == null ? void 0 : d.contextSnapshot,
    tokensUsed: d == null ? void 0 : d.tokensUsed,
    maxContextTokens: d == null ? void 0 : d.maxContextTokens
  }), I = Ua(d), v = () => {
    !p || !t || (i(!0), c(null), t.compactConversation({ conversationId: p }).catch((g) => c(g instanceof Error ? g.message : "Compact failed")).finally(() => i(!1)));
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__column-meters", children: [
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__meter",
        "data-nexus-context": "",
        "aria-label": `Context ${b.pct == null ? "—" : `${b.pct}%`}`,
        title: "Context usage and prompt-cache hit rate",
        onClick: () => a(!0),
        children: /* @__PURE__ */ s(mn, { usage: d, compact: !0 })
      }
    ),
    r ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => a(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (g) => g.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => a(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Ea, { model: b }),
          b.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: b.slices.map((g) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: g.color } }),
              g.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              g.pct,
              "%"
            ] })
          ] }, g.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: b.tokenLabel }),
          I.hasAny ? /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(mn, { usage: d }) }) : null,
          m ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: o,
              onClick: v,
              children: o ? "Compacting…" : "Compact"
            }
          ) }) : null,
          l ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: l }) : null
        ]
      }
    ) }) : null
  ] });
}
function dc({
  levels: e,
  value: t,
  onChange: n
}) {
  if (e && !e.length) return null;
  const r = ol(e), a = il(t, e), o = Math.max(0, r.indexOf(a));
  return /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning-head", children: [
      /* @__PURE__ */ s("span", { children: "Reasoning" }),
      /* @__PURE__ */ s("span", { "data-nexus-reasoning": "", children: _r(a) })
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
        "aria-valuetext": _r(a),
        "data-nexus-reasoning": "",
        onChange: (i) => {
          const l = r[Number(i.target.value)];
          l && n(l);
        }
      }
    ),
    /* @__PURE__ */ s("div", { className: "nexus-chat__reasoning-stops", children: r.map((i) => /* @__PURE__ */ s("span", { className: i === a ? "is-active" : void 0, children: _r(i) }, i)) })
  ] });
}
const Mi = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function va(e) {
  const t = e.trim();
  if (!t || Mi.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || Mi.test(r) ? null : r;
}
function iy(e) {
  const t = va(e.label || "");
  if (t) return t;
  const n = va(e.externalModelId || "");
  return n || va(e.id || "");
}
function ly(e) {
  const t = Dr(Or(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function cy(e) {
  if (!e) return null;
  const t = {
    name: iy(e),
    author: ly(e),
    price: Ya(e),
    intel: Ja(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function uy(e, t, n) {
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
function dy(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function hy(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function fy({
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
  variant: p = "bar",
  effectiveModel: m = null,
  modelsError: b = null,
  chat: I = null,
  conversationId: v = null
}) {
  const [g, S] = k(!1), [y, w] = k(!1), [_, h] = k(null), C = e == null ? void 0 : e.usage, A = v ?? (e == null ? void 0 : e.conversationId) ?? null, j = !!(A && !(e != null && e.roomId) && (I != null && I.compactConversation)), B = () => {
    !A || !I || (w(!0), h(null), I.compactConversation({ conversationId: A }).catch((P) => h(P instanceof Error ? P.message : "Compact failed")).finally(() => w(!1)));
  }, $ = uc({
    snapshot: C == null ? void 0 : C.contextSnapshot,
    tokensUsed: C == null ? void 0 : C.tokensUsed,
    maxContextTokens: C == null ? void 0 : C.maxContextTokens
  }), N = t.length ? cy(m ?? null) : null, M = hy($), E = Ua(C), U = dy({
    modelsError: b,
    modelCount: t.length,
    loading: n
  });
  return p === "advanced" ? /* @__PURE__ */ u("details", { className: "nexus-chat__advanced", open: void 0, children: [
    /* @__PURE__ */ s("summary", { children: "Advanced" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__advanced-body", children: [
      c ? d : null,
      /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(
        Ar,
        {
          models: t,
          value: r,
          loading: n,
          onChange: a
        }
      ) }),
      /* @__PURE__ */ s(
        dc,
        {
          levels: o,
          value: i,
          onChange: l
        }
      ),
      U ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: b ? "alert" : void 0, children: U }) : null,
      N ? /* @__PURE__ */ u("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        N.name ? /* @__PURE__ */ s("strong", { children: N.name }) : null,
        N.author ? /* @__PURE__ */ s("span", { children: N.author }) : null,
        N.price ? /* @__PURE__ */ s("span", { title: "Catalog price", children: N.price }) : null,
        N.intel ? /* @__PURE__ */ s("span", { title: "Intelligence score", children: N.intel }) : null
      ] }) : null,
      M ? /* @__PURE__ */ u("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ s(Ea, { model: $ }),
        $.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: $.slices.map((P) => /* @__PURE__ */ u("li", { children: [
          /* @__PURE__ */ u("span", { children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: P.color } }),
            P.label
          ] }),
          /* @__PURE__ */ u("span", { children: [
            P.pct,
            "%"
          ] })
        ] }, P.category)) }) : $.tokenLabel && $.tokenLabel !== "—" ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: $.tokenLabel }) : null
      ] }) : null,
      E.hasAny ? /* @__PURE__ */ s("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ s(mn, { usage: C }) }) : null
    ] })
  ] }) : c ? d ? /* @__PURE__ */ s("div", { className: "nexus-chat__usage", "data-nexus-surface": "nexus-login", children: d }) : null : /* @__PURE__ */ u("div", { className: "nexus-chat__usage", children: [
    /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(Ar, { models: t, value: r, loading: n, onChange: a }) }),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__usage-bars-btn",
        "data-nexus-context": "",
        title: "Context usage and prompt-cache hit rate",
        onClick: () => S(!0),
        children: /* @__PURE__ */ s(mn, { usage: C, compact: !0 })
      }
    ),
    g ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => S(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (P) => P.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => S(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Ea, { model: $ }),
          $.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: $.slices.map((P) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: P.color } }),
              P.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              P.pct,
              "%"
            ] })
          ] }, P.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: $.tokenLabel }),
          /* @__PURE__ */ s(mn, { usage: C }),
          j ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: y,
              onClick: B,
              children: y ? "Compacting…" : "Compact"
            }
          ) }) : null,
          _ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: _ }) : null
        ]
      }
    ) }) : null
  ] });
}
function my(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function py(e) {
  var l, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((d) => d.token && !t.has(d.key)), r = ((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) == null ? void 0 : c.trim()) || "", a = e.status || "active", o = [], i = [];
  return await Promise.all(
    n.map(async (d) => {
      try {
        const p = my(
          await e.send(d, "anx.communicate.conversations.list", { limit: 50, status: a })
        ), m = om(p, ["conversations", "items", "rows"]);
        for (const b of m) {
          if (!b || typeof b != "object") continue;
          const I = Tl(b, {
            key: d.key,
            label: d.label,
            logo: vm(d),
            orgId: d.orgId
          });
          I && (r && !El([I], r).length || i.push(I));
        }
      } catch (p) {
        o.push(`${d.label}: ${p instanceof Error ? p.message : "Could not load conversations"}`);
      }
    })
  ), { rows: Pl(i), errors: o };
}
function gy(e) {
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
function yy(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  return t.data && typeof t.data == "object" ? t.data : t.responseObject && typeof t.responseObject == "object" ? t.responseObject : t;
}
function Ei(e) {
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
function by(e) {
  return Array.isArray(e.messages) ? e.messages : Array.isArray(e.turns) ? e.turns : [];
}
async function Ri(e) {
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
    return t.rehydrateTurns(Ei(a), { conversationId: r, detachStream: !0 }), { turnCount: a.length, via: "list" };
  if (n && e.expectsContent)
    try {
      const o = await n.send("anx.communicate.conversations.get", { conversationId: r });
      if (!(o && typeof o == "object" && "ok" in o && o.ok === !1)) {
        const l = by(yy(o));
        if (l.length)
          return t.rehydrateTurns(Ei(l), { conversationId: r, detachStream: !0 }), { turnCount: l.length, via: "get" };
      }
    } catch {
    }
  return t.rehydrateTurns([], { conversationId: r, detachStream: !0 }), { turnCount: 0, via: "none" };
}
function Pi(e) {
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
const vy = [];
function _y({
  chat: e,
  createOptions: t,
  client: n,
  theme: r,
  slots: a,
  homeLayout: o,
  homeApplets: i,
  homeWidgets: l,
  homeCache: c,
  homePublicFilesBaseUrl: d,
  homePortalBaseUrl: p,
  notificationsEnabled: m,
  onToggleNotifications: b,
  onConfigureNotifications: I,
  onHomeOpenUrl: v,
  onHomeOpenWidget: g,
  onHomeActionPerformed: S,
  openFileRequest: y,
  onHomeInstallApp: w,
  onHomeGrant: _,
  features: h,
  collapsed: C,
  className: A,
  layout: j = "app",
  onPostToHost: B,
  onInboxEvent: $,
  locale: N,
  isAdmin: M,
  currentUserId: E,
  identities: U = vy,
  agentTarget: P = null,
  lockedAgent: T = null,
  highlightAgentId: O = null,
  conversationList: Y,
  pageContext: z = null,
  tools: ge,
  clientTools: G = null,
  pageTools: ne = null,
  dataAccessTransport: le = "command",
  openQuestion: he = null,
  activePlan: fe = null,
  onQuestionAnswered: Ie,
  voiceInterruptPolicy: re = "skip_current",
  voiceIdleTimeoutMs: tt,
  speakFallback: nt = null,
  chunkingConfig: J = null,
  onError: Ne,
  displayName: we,
  avatarUrl: We,
  fallbackTransport: ze = null,
  nexusUnavailable: ye = !1,
  nexusLogin: te = null,
  modelPickerFilter: _e,
  permissionSummary: be = null,
  workingOnLedger: Le,
  onChatReady: Ue,
  grantUrl: Te,
  onOpenVoiceSettings: $e,
  voiceCostMinor: dt = null,
  voiceCostCurrency: Ft = null
}) {
  var zs, Vs, Ks, Gs, Ys, Js, Xs, Qs, Zs, eo, to, no, ro;
  const He = V(null), Pt = V(Ne), jt = V(() => {
  });
  Pt.current = Ne;
  const lt = V(Ue);
  lt.current = Ue;
  const rt = V(null), Ae = V(""), Be = ue(
    () => Vd(h),
    [
      h == null ? void 0 : h.contacts,
      h == null ? void 0 : h.groups,
      h == null ? void 0 : h.aiGroups,
      h == null ? void 0 : h.userDatabases,
      h == null ? void 0 : h.modelPicker,
      h == null ? void 0 : h.modelPricing,
      h == null ? void 0 : h.publicEdgeBadges,
      h == null ? void 0 : h.agentContextDetails,
      h == null ? void 0 : h.agentApprovals,
      h == null ? void 0 : h.encryptionModes,
      h == null ? void 0 : h.spendLimits,
      h == null ? void 0 : h.calls,
      h == null ? void 0 : h.adminPanels
    ]
  ), sn = V(ze);
  sn.current = ze;
  const wt = V(ge);
  wt.current = ge;
  const Lt = V(G);
  Lt.current = G;
  const Ut = V(ne);
  Ut.current = ne;
  const St = V(_e);
  St.current = _e;
  const Me = ue(() => {
    const f = T ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!f) return null;
    const x = We !== void 0 ? We || void 0 : f.avatarUrl;
    return hd({
      ...f,
      displayName: we || f.displayName,
      avatarUrl: x
    });
  }, [
    T == null ? void 0 : T.virtualEmployeeId,
    T == null ? void 0 : T.displayName,
    T == null ? void 0 : T.avatarUrl,
    (zs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : zs.virtualEmployeeId,
    (Vs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Vs.displayName,
    (Ks = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Ks.avatarUrl,
    e,
    we,
    We
  ]), me = ue(
    () => ty({
      contacts: Be.contacts,
      groups: Be.groups,
      lockedAgent: Me,
      conversationList: Y,
      highlightAgentId: O
    }),
    [Be.contacts, Be.groups, Me, Y, O]
  ), pe = V({}), je = V({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), H = ue(() => {
    var R, X;
    if (e) return e;
    const f = n || (t == null ? void 0 : t.client);
    if (!f)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const x = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (D) => {
        var ee, oe, ke, De;
        (oe = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onScaRequired) == null || oe.call(ee, D), (De = (ke = pe.current).onScaRequired) == null || De.call(ke, D);
      },
      onDataAccessApproval: (D) => {
        var ee, oe, ke, De;
        (oe = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onDataAccessApproval) == null || oe.call(ee, D), (De = (ke = pe.current).onDataAccessApproval) == null || De.call(ke, D);
      },
      onPermissionElevationRequired: (D) => {
        var ee, oe, ke, De;
        (oe = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onPermissionElevationRequired) == null || oe.call(ee, D), (De = (ke = pe.current).onPermissionElevationRequired) == null || De.call(ke, D);
      },
      onClientToolRequest: async (D) => {
        var ee, oe, ke, De;
        await ((oe = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onClientToolRequest) == null ? void 0 : oe.call(ee, D)), await ((De = (ke = pe.current).onClientToolRequest) == null ? void 0 : De.call(ke, D));
      },
      onPendingPause: (D) => {
        var ee, oe, ke, De;
        (oe = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onPendingPause) == null || oe.call(ee, D), (De = (ke = pe.current).onPendingPause) == null || De.call(ke, D);
      },
      onModeChanged: (D) => {
        var ee, oe, ke, De;
        (oe = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onModeChanged) == null || oe.call(ee, D), (De = (ke = pe.current).onModeChanged) == null || De.call(ke, D);
      },
      onError: (D) => {
        var De, dn, hr;
        (dn = (De = t == null ? void 0 : t.hooks) == null ? void 0 : De.onError) == null || dn.call(De, D);
        const ee = ry(D), oe = je.current, ke = Cd({
          current: oe.sessionError,
          message: ee.message,
          code: ee.code,
          presence: oe.presence,
          nexusReplyDelivered: oe.nexusReplyDelivered
        });
        oe.sessionError = ke, jt.current(ke), (hr = Pt.current) == null || hr.call(Pt, ee);
      }
    };
    return fd({
      ...t,
      client: f,
      hooks: x,
      features: { ...t == null ? void 0 : t.features, ...Kd(Be) },
      lockedAgent: Me ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: ze,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (R = wt.current) != null && R.length ? wt.current : t == null ? void 0 : t.tools,
      clientTools: (X = Lt.current) != null && X.length ? Lt.current : t == null ? void 0 : t.clientTools,
      pageTools: Ut.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, Be, Me, ze]);
  W(() => {
    H.setHostPageContext(z ?? null);
  }, [H, z]), W(() => {
    var f;
    (f = lt.current) == null || f.call(lt, H);
  }, [H]), W(() => {
    fh(H, Ut.current ?? null);
  }, [H, ne]), W(() => {
    dh(H, wt.current);
  }, [H, ge]), W(() => {
    hh(H, Lt.current);
  }, [H, G]);
  const Q = n || (t == null ? void 0 : t.client), ht = V(H);
  ht.current = H;
  const $t = V(Q);
  $t.current = Q;
  const ft = V(null), [At, bt] = k(md());
  W(() => {
    if (!Q || !P) return;
    let f = !1;
    return pd(Q).resolve(P).then((R) => {
      f || bt((X) => gd(X, R.data));
    }).catch((R) => {
      const X = R && typeof R == "object" && "code" in R ? String(R.code) : "", D = R && typeof R == "object" && "httpStatus" in R ? Number(R.httpStatus) : void 0, ee = R && typeof R == "object" && "switchOffer" in R ? R.switchOffer : null;
      f || bt((oe) => yd(oe, { httpStatus: D, code: X, switchOffer: ee }));
    }), () => {
      f = !0;
    };
  }, [Q, P]);
  const { state: ce, panel: q } = Yd(H), Tt = ce.pendingPause ?? null, [L, K] = k("none"), [Z, de] = k(!1), [Ce, Oe] = k(!1), [ct, at] = k(!1), [mt, st] = k(!1), [Xe, Fe] = k(!1), [on, vt] = k(null), [Ct, Xt] = k(null), [ln, xn] = k([]), [Qa, In] = k([]), [Dn, On] = k(null), [F, ae] = k("chat"), [ve, Ee] = k(!1), [Ve, _t] = k(N || "en"), [Je, qt] = k(r), [fc, Za] = k([]), [es, kt] = k(null), [Fn, Cn] = k([]), [ts, jn] = k(!1), [qn, ns] = k([]), [cn, kn] = k(null), [Ke, rs] = k(null), [Nn, as] = k(!1), [Hn, mc] = k(() => Qg(0)), [Ht, Fr] = k("background"), [pc, ss] = k(!1), [Ge, jr] = k([]), os = V([]);
  os.current = Ge;
  const [qr, Wn] = k(null), [gc, Hr] = k(null), [yc, zn] = k([]), [wn, Wr] = k(!1), [ot, Wt] = k(null);
  W(() => {
    if (!ot || Ge.some((x) => x.id === ot)) return;
    const f = Ge.find((x) => x.modelRef === ot);
    f && Wt(f.id);
  }, [Ge, ot]);
  const [is, Vn] = k("xhigh"), [ls, cs] = k([]), [us, Kn] = k(null), [bc, Gn] = k(null), [vc, ds] = k(!1), [_c, Yn] = k(null), [xc, zr] = k(!1), [Ic, hs] = k(!1), [Jn, Vr] = k(!1), [Sn, un] = k(!1), [Mt, fs] = k(null), [ms, Cc] = k(!0), [Xn, Qn] = k(null), [Zn, er] = k(null), [ps, An] = k([]), [gs, kc] = k(
    null
  ), [Tn, ys] = k(null);
  jt.current = ys;
  const bs = se((f) => {
    if (rt.current = f, !f || !Ae.current) return;
    const x = Ae.current;
    Ae.current = "", f(x);
  }, []), vs = se((f) => {
    const x = rt.current;
    if (x) {
      x(f);
      return;
    }
    Ae.current = Ji(Ae.current, f);
  }, []), Qt = (q == null ? void 0 : q.contactId) || ce.selectedAgentId, Zt = ue(() => {
    const f = Rl(Fn, ce.contacts);
    return me.conversationList !== "drawer" || !Me ? f : El(f, Me.virtualEmployeeId);
  }, [Fn, ce.contacts, me.conversationList, Me]), qe = Zt.find((f) => f.id === cn) || null, _s = ue(() => {
    var D;
    const f = /* @__PURE__ */ new Set(), x = (D = q == null ? void 0 : q.turns) != null && D.length ? q.turns : ce.turns;
    for (const ee of x)
      for (const oe of ee.toolEvents || [])
        if (oe.status === "needs_approval") {
          const ke = String(ee.conversationId || "");
          ke && f.add(ke);
        }
    const R = (q == null ? void 0 : q.conversationId) || ce.conversationId || "";
    return f.size || !R ? Array.from(f) : x.some(
      (ee) => (ee.toolEvents || []).some((oe) => oe.status === "needs_approval")
    ) ? [R] : [];
  }, [q == null ? void 0 : q.turns, q == null ? void 0 : q.conversationId, ce.turns, ce.conversationId]), tr = Rn(ce.contacts, Qt || (qe == null ? void 0 : qe.contactId) || "") || null, Re = tr || (qe ? {
    id: qe.contactId || qe.conversationId,
    name: qe.title,
    type: qe.kind === "agent" ? "agent" : qe.kind === "human" ? "user" : "group",
    avatarUrl: qe.avatarUrl,
    agentId: qe.kind === "agent" ? qe.contactId : null
  } : null), xs = Rn(ce.contacts, Dn || "") || null, ie = (q == null ? void 0 : q.conversationId) || ce.conversationId, Kr = Be.homeDashboard !== !1 && j !== "column", Nc = Kr && !C && (Z || !ie && !Ke), Gr = V(null), wc = ue(() => c || (t != null && t.cacheAdapter ? mo(t.cacheAdapter) : (Gr.current || (Gr.current = mo(new bd())), Gr.current)), [c, t == null ? void 0 : t.cacheAdapter]), ut = ue(() => U.find((f) => f.key === (qe == null ? void 0 : qe.identityKey)) || U.find((f) => f.token) || null, [U, qe == null ? void 0 : qe.identityKey]), en = ue(
    () => {
      const f = (ut == null ? void 0 : ut.userId) || E || void 0, x = (ut == null ? void 0 : ut.orgId) || void 0;
      return {
        key: `${f || "anon"}:${x || "personal"}`,
        userId: f,
        orgId: x,
        locale: Ve
      };
    },
    [ut, E, Ve]
  ), Sc = ue(() => {
    const f = U.filter((x) => !!x.token).map((x) => ({
      key: x.key,
      label: x.label,
      userId: x.userId,
      orgId: x.orgId ?? void 0,
      role: x.role ?? void 0,
      kind: x.orgId ? "org" : "private"
    }));
    return f.length ? f : [
      {
        key: en.key,
        label: en.orgId ? "Organisation" : "Private",
        userId: en.userId,
        orgId: en.orgId,
        kind: en.orgId ? "org" : "private"
      }
    ];
  }, [U, en]), Ac = se(
    async (f, x, R) => {
      const X = Q;
      if (!X) throw new Error("The chat client is not connected");
      const D = U.find((ee) => ee.key === f);
      return D && X.updateAuth && X.updateAuth({
        identity: {
          token: D.token,
          userId: D.userId,
          orgId: D.orgId,
          role: D.role,
          deviceId: D.deviceId
        }
      }), X.send(x, R);
    },
    [Q, U]
  ), Tc = ue(() => {
    const f = Q;
    return {
      async send(x, R, X) {
        if (!f) throw new Error("The chat client is not connected");
        return ut && f.updateAuth && f.updateAuth({
          identity: {
            token: ut.token,
            userId: ut.userId,
            orgId: ut.orgId,
            role: ut.role,
            deviceId: ut.deviceId
          }
        }), f.send(x, R, X);
      }
    };
  }, [Q, ut]), Is = (((Gs = q == null ? void 0 : q.usage) == null ? void 0 : Gs.displayCostMinor) ?? ((Ys = q == null ? void 0 : q.usage) == null ? void 0 : Ys.costCents) ?? 0) + (dt ?? 0), Cs = Is > 0 ? Ol(
    Is,
    ((Js = q == null ? void 0 : q.usage) == null ? void 0 : Js.displayCurrency) ?? Ft ?? null
  ) : null, nr = Er(ie), rr = nr.autoVoice, ks = ue(() => {
    const f = ie || "", x = f && Zt.find((R) => R.conversationId === f) || (qe && (!f || qe.conversationId === f) ? qe : null);
    return x != null && x.ownerAttribution ? wa(x, !1) : null;
  }, [qe, ie, Zt]), xt = ce.history, Ns = se(() => {
    H.loadOlderHistory({ conversationId: ie || void 0 });
  }, [H, ie]), Mn = ue(() => {
    if (!Ke) return null;
    const f = !!Ke.contactId;
    return {
      id: Ke.contactId || Ke.conversationId || "",
      name: Ke.title,
      type: Ke.roomId ? "group" : f ? "agent" : "user",
      avatarUrl: Ke.avatarUrl,
      agentId: null
    };
  }, [Ke]), Yr = ue(() => {
    if (!Ke) return !1;
    const f = (q == null ? void 0 : q.conversationId) || ce.conversationId || "", x = (q == null ? void 0 : q.roomId) || "";
    return !f && !x ? !1 : !!(Ke.conversationId && Ke.conversationId === f || Ke.roomId && Ke.roomId === x);
  }, [q == null ? void 0 : q.conversationId, q == null ? void 0 : q.roomId, Ke, ce.conversationId]), tn = Yr ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...Mn, avatarUrl: (Mn == null ? void 0 : Mn.avatarUrl) || (Re == null ? void 0 : Re.avatarUrl) || null }
  ) : Re || Mn;
  W(() => {
    if (!Ke) return;
    const f = (q == null ? void 0 : q.conversationId) || ce.conversationId || "", x = (q == null ? void 0 : q.roomId) || "";
    !f && !x || Yr || Ke.roomId && !f || Ke.conversationId && !x || rs(null);
  }, [q == null ? void 0 : q.conversationId, q == null ? void 0 : q.roomId, Yr, Ke, ce.conversationId]);
  const ws = ue(() => {
    var f;
    return cn || (ie ? ((f = Zt.find((x) => x.conversationId === ie)) == null ? void 0 : f.id) ?? null : null);
  }, [cn, ie, Zt]), Qe = ny({
    lockedAgent: Me,
    contactName: we || (tn == null ? void 0 : tn.name),
    contactSelected: !!tn,
    serverAvatarUrl: tn == null ? void 0 : tn.avatarUrl,
    hostAvatarUrl: We,
    fallback: ye
  }), zt = ue(() => {
    const f = Ge.find((x) => x.id === ot);
    return f ? vd(
      f.externalModelId || f.id,
      f.category,
      f.capabilities
    ) ?? [] : null;
  }, [Ge, ot]), ar = ue(
    () => _d((q == null ? void 0 : q.turns) || ce.turns),
    [q == null ? void 0 : q.turns, ce.turns]
  ), sr = ue(
    () => be ? qi(be) : null,
    [be]
  ), or = ue(
    () => zt && !zt.length ? null : il(is, zt),
    [is, zt]
  ), Ss = ue(
    () => qp(ot, Ge),
    [ot, Ge]
  ), Jr = !!(q != null && q.streaming || ce.streaming), As = V(null);
  As.current = ie ?? null;
  const Ts = V(null);
  W(() => {
    let f = H.getState().streaming;
    return H.subscribe(() => {
      const x = H.getState();
      f && !x.streaming && (Ts.current = {
        conversationId: x.conversationId ?? null,
        at: Date.now()
      }), f = x.streaming;
    });
  }, [H]);
  const Mc = se(
    (f) => {
      var so, oo;
      const x = (f == null ? void 0 : f.data) || {}, R = typeof x.conversationId == "string" ? x.conversationId : "";
      if (!R) return;
      const X = typeof x.unreadDelta == "number" ? x.unreadDelta : 0, D = typeof x.kind == "string" ? x.kind : "", ee = !!X || D === "message" || D === "new_message", oe = ht.current.getState(), ke = oe.turns[oe.turns.length - 1], De = !!(ke && ke.role === "assistant" && (ke.text || "").trim()), dn = Ts.current, hr = De && (oe.streaming || !!(dn && dn.conversationId === R && Date.now() - dn.at < 1e4));
      if (typeof x.generationInProgress == "boolean" || D === "generation") {
        const rn = x.generationInProgress === !0;
        if (Cn(
          (an) => an.map(
            (En) => En.conversationId === R ? { ...En, streaming: rn, updatedAt: Date.now() } : En
          )
        ), !ee) {
          rn || (so = ft.current) == null || so.call(ft), $ == null || $(f);
          return;
        }
      }
      if (!ee) return;
      const ao = typeof x.preview == "string" ? x.preview : "";
      Cn(
        (rn) => rn.map(
          (an) => an.conversationId === R ? {
            ...an,
            unreadCount: Math.max(0, (an.unreadCount || 0) + (X || 0)),
            ...ao ? { summary: ao } : {},
            updatedAt: Date.now()
          } : an
        )
      );
      const jc = As.current === R, qc = typeof document > "u" || document.visibilityState === "visible";
      if (jc && qc) {
        const rn = typeof x.messageId == "string" ? x.messageId : null;
        !(rn ? ht.current.getState().turns.some((En) => En.id === rn) : !1) && !hr && Ri({
          chat: ht.current,
          client: $t.current,
          conversationId: R,
          expectsContent: !0
        });
      } else
        (oo = ft.current) == null || oo.call(ft);
      $ == null || $(f);
    },
    [H, Q, $]
  ), Pe = Jd({
    chat: H,
    client: Q,
    conversationId: ie,
    contactId: Qt,
    contactStatus: tr == null ? void 0 : tr.contactStatus,
    streaming: Jr,
    nexusUnavailable: ye,
    fallbackTransport: ze,
    onInboxEvent: Mc
  });
  je.current = {
    presence: Pe.presence,
    nexusReplyDelivered: Pe.nexusReplyDelivered,
    sessionError: Tn
  }, W(() => {
    Pe.presence !== "online" && !Pe.nexusReplyDelivered || ys((f) => f && xd(f) ? null : f);
  }, [Pe.nexusReplyDelivered, Pe.presence]);
  const nn = se(
    (f) => {
      kc(f), B == null || B({
        type: "scaRequired",
        authRequestId: f.authRequestId,
        command: f.command
      });
    },
    [B]
  );
  W(() => {
    pe.current.onScaRequired = nn, pe.current.onDataAccessApproval = (f) => {
      const x = Pi(f);
      x && er(x);
    }, pe.current.onPermissionElevationRequired = (f) => {
      An(
        (x) => di(
          x,
          ui([f], {
            conversationId: ie,
            callId: (f == null ? void 0 : f.callId) ?? null
          })[0] ?? f
        )
      );
    }, pe.current.onClientToolRequest = async (f) => {
      Qn(f);
    };
  }, [nn, ie]), W(() => {
    An([]);
  }, [ie]), W(() => {
    if (!Qe.mountGrants || !(Q != null && Q.send) || !ie) return;
    let f = !1;
    return (async () => {
      try {
        const [x, R] = await Promise.all([
          Q.send("anx.ai-agents.elevations.list", {
            conversationId: ie,
            status: ["pending"]
          }),
          Q.send("anx.communicate.conversations.get", { conversationId: ie }).catch(() => null)
        ]);
        if (f) return;
        const X = oc(bg(x)), D = R && typeof R == "object" ? R.responseObject ?? R.data ?? R : null, ee = D && typeof D == "object" ? (() => {
          const oe = D, ke = typeof oe.pendingClientToolCallId == "string" ? oe.pendingClientToolCallId : "", De = oe.pendingPause && typeof oe.pendingPause.callId == "string" ? oe.pendingPause.callId : "";
          return ke || De;
        })() : "";
        An(
          ui(X, {
            conversationId: ie,
            callId: ee || null
          })
        );
      } catch {
      }
    })(), () => {
      f = !0;
    };
  }, [Qe.mountGrants, Q, ie]), W(() => {
    if (!(t != null && t.hooks)) return;
    const f = t.hooks, x = { ...f };
    return f.onScaRequired = (R) => {
      var X;
      (X = x.onScaRequired) == null || X.call(x, R), nn(R);
    }, f.onDataAccessApproval = (R) => {
      var D;
      (D = x.onDataAccessApproval) == null || D.call(x, R);
      const X = Pi(R);
      X && er(X);
    }, f.onPermissionElevationRequired = (R) => {
      var X;
      (X = x.onPermissionElevationRequired) == null || X.call(x, R), An((D) => di(D, R));
    }, f.onClientToolRequest = async (R) => {
      var X;
      await ((X = x.onClientToolRequest) == null ? void 0 : X.call(x, R)), Qn(R);
    }, () => {
      Object.assign(f, x);
    };
  }, [t, nn]), W(() => {
    He.current && Je && zi(He.current, Je);
  }, [Je]), W(() => {
    ey(He.current, Hn);
  }, [Hn]);
  const Ms = se(() => {
    ie && Et.setAutoVoice(ie, !rr);
  }, [ie, rr]), Es = se((f) => {
    mc((x) => {
      const R = Math.max(-2, Math.min(3, f));
      return R === x ? x : (Zg(R), R);
    });
  }, []), it = se(async () => {
    if (!me.showConversationList) return;
    const f = me.conversationList === "drawer" ? Me : null;
    kt(null);
    const x = !!(U.length && Q);
    try {
      await H.loadContacts();
    } catch (R) {
      if (kt(R instanceof Error ? R.message : "Could not load contacts"), !x) return;
    }
    if (x) {
      jn(!0);
      try {
        const R = await py({
          identities: U,
          hiddenKeys: qn,
          lockedAgent: f,
          status: Nn ? "archived" : "active",
          send: gy(Q)
        });
        Cn(R.rows), R.errors.length && !R.rows.length ? kt(R.errors.join(" ")) : R.errors.length && kt(R.errors[0]);
      } catch (R) {
        kt(R instanceof Error ? R.message : "Could not load conversations");
      } finally {
        jn(!1);
      }
      return;
    }
    jn(!0);
    try {
      try {
        const R = await H.listConversations({
          status: Nn ? "archived" : "active",
          limit: 100
        });
        Za(f ? uo(R, f) : R), Cn(
          km(
            f ? uo(R, f) : R,
            H.getState().contacts
          )
        );
      } catch (R) {
        Za([]), Cn([]), kt(R instanceof Error ? R.message : "Could not load conversations");
      }
    } finally {
      jn(!1);
    }
  }, [H, me.showConversationList, me.conversationList, Q, U, qn, Me == null ? void 0 : Me.virtualEmployeeId, Nn]);
  ft.current = it, W(() => {
    me.conversationList === "drawer" && !Sn || it();
  }, [it, me.conversationList, Sn]), W(() => {
    !me.showContactsTab && me.showRoomsTab && K("rooms"), !me.showContactsTab && !me.showRoomsTab && K("none");
  }, [me.showContactsTab, me.showRoomsTab]);
  const Rs = se(
    async (f) => {
      if (de(!1), Me && !Ra(
        {
          virtualEmployeeId: f.virtualEmployeeId,
          agentId: f.agentId,
          contactId: f.contactId,
          id: f.contactId
        },
        Me.virtualEmployeeId
      ))
        return;
      me.showConversationDrawer && un(!1);
      const x = U.find((oe) => oe.key === f.identityKey), R = Q;
      x && (R != null && R.updateAuth) && R.updateAuth({
        identity: {
          token: x.token,
          userId: x.userId,
          orgId: x.orgId,
          role: x.role,
          deviceId: x.deviceId
        }
      }), kn(f.id), me.showConversationDrawer && un(!1);
      const X = xm(
        f,
        (oe) => Rn(H.getState().contacts, oe)
      );
      rs({
        title: f.title,
        avatarUrl: f.avatarUrl,
        contactId: X ?? f.contactId ?? null,
        conversationId: f.conversationId || null,
        roomId: f.roomId
      });
      const D = f.lastModelId ?? null, ee = D ? Ge.find((oe) => oe.id === D || oe.modelRef === D) : null;
      if (Wt((ee == null ? void 0 : ee.id) ?? D), f.roomId && !f.conversationId) {
        H.rehydrateTurns([], { roomId: f.roomId, detachStream: !0 });
        try {
          await H.streamInit({ roomId: f.roomId });
        } catch (oe) {
          kt(oe instanceof Error ? oe.message : "Could not open the room");
        }
        return;
      }
      if (!(!f.conversationId || !Q))
        try {
          await Ri({
            chat: H,
            client: Q,
            conversationId: f.conversationId,
            expectsContent: f.messageCount > 0 || !!f.summary
          }), await H.streamInit({ conversationId: f.conversationId, contactId: X });
        } catch (oe) {
          kt(oe instanceof Error ? oe.message : "Could not open conversation");
        }
    },
    [H, me.showConversationDrawer, Q, U, Me, Ge]
  ), ir = se(
    async (f, x) => {
      const R = await H.resetConversation(f, x || void 0);
      H.rehydrateTurns([], { conversationId: R.conversationId, detachStream: !0 }), await H.streamInit({ conversationId: R.conversationId, contactId: f.id }), H.observeSubAgents({ conversationId: R.conversationId });
    },
    [H]
  ), Ps = se(
    async (f, x) => {
      kt(null);
      const R = Q, X = U.find((D) => D.key === x.identityKey);
      X && (R != null && R.updateAuth) && R.updateAuth({
        identity: {
          token: X.token,
          userId: X.userId,
          orgId: X.orgId,
          role: X.role,
          deviceId: X.deviceId
        }
      });
      try {
        if (f === "rename") {
          const ee = (window.prompt("Rename conversation", x.title) || "").trim();
          if (!ee || ee === x.title) return;
          x.kind === "group" || x.kind === "room" ? await H.updateRoom({ roomId: x.conversationId, name: ee }) : Q && await Q.send("anx.communicate.conversations.update", {
            conversationId: x.conversationId,
            title: ee
          });
        } else if (f === "archive")
          await H.archiveConversation(x.conversationId);
        else if (f === "delete")
          await H.deleteConversation(x.conversationId);
        else if (f === "reset") {
          const D = Rn(H.getState().contacts, x.contactId || "");
          D && await ir(D, x.conversationId);
        } else f === "leave_group" && await H.leaveRoom({ roomId: x.conversationId, action: "leave" });
        await it();
      } catch (D) {
        kt(D instanceof Error ? D.message : "The action failed");
      }
    },
    [H, Q, U, it, ir]
  ), Ls = se(
    (f) => {
      if (vt(null), Xt(null), f === "new-group") {
        if (!me.showRoomsTab) return;
        st(!0);
        return;
      }
      if (me.showContactsTab) {
        if (f === "new-agent") {
          Oe(!0);
          return;
        }
        at(!0), Wg(H).then(xn).catch(() => xn([]));
      }
    },
    [H, me.showContactsTab, me.showRoomsTab]
  ), Ec = se(
    async (f) => {
      Fe(!0), vt(null);
      try {
        await qg(H, f.contact, { title: f.name }), Oe(!1), kn(null), await it();
      } catch (x) {
        vt(x instanceof Error ? x.message : "Could not start the conversation");
      } finally {
        Fe(!1);
      }
    },
    [H, it]
  ), Us = V(ce.contacts);
  Us.current = ce.contacts, W(() => {
    if (!Ce || !Q) return;
    let f = !1;
    return Ug(Q, Us.current).then((x) => {
      f || In(x);
    }).catch(() => {
      f || In([]);
    }), () => {
      f = !0;
    };
  }, [Ce, Q]);
  const Rc = ue(() => {
    const f = {};
    for (const x of Fn) {
      const R = String(x.contactId || "").trim();
      if (!R || !x.conversationId) continue;
      const X = f[R];
      (!X || x.updatedAt > X.updatedAt) && (f[R] = { conversationId: x.conversationId, updatedAt: x.updatedAt });
    }
    return f;
  }, [Fn]), Pc = se(
    async (f) => {
      Fe(!0), vt(null);
      try {
        await Yt(H, f.id, f, { forceNew: !1 }), Oe(!1), kn(null), await it();
      } catch (x) {
        vt(x instanceof Error ? x.message : "Could not open the conversation");
      } finally {
        Fe(!1);
      }
    },
    [H, it]
  ), Lc = se(
    async (f) => {
      Fe(!0), vt(null);
      try {
        await zg(H, f.contact, {
          title: f.name,
          forceNew: f.forceNew
        }), at(!1), kn(null), await it();
      } catch (x) {
        vt(x instanceof Error ? x.message : "Could not start the direct message");
      } finally {
        Fe(!1);
      }
    },
    [H, it]
  ), Uc = se(
    async (f) => {
      Fe(!0), vt(null);
      try {
        const { roomId: x, inviteCode: R } = await Vg(H, f);
        kn(null), await it(), R ? Xt({ token: R, expiresAt: "" }) : st(!1);
      } catch (x) {
        vt(x instanceof Error ? x.message : "Could not create the room");
      } finally {
        Fe(!1);
      }
    },
    [H, it]
  );
  W(() => {
    const f = window.localStorage, x = xo(f);
    x != null && Vr(x), fs(jh(f));
    let R = !1;
    return Gh().then((X) => {
      R || Cc(X);
    }), () => {
      R = !0;
    };
  }, []), W(() => {
    const f = !!(ie || Qt || cn), x = window.matchMedia("(max-width: 720px)").matches;
    Oh({
      stored: xo(window.localStorage),
      narrow: x,
      threadOpen: f
    }) === !0 && Vr(!0);
  }, [Qt, cn, ie]), W(() => {
    if (ye) {
      jr([]), Wn(null), Hr(null), zn([]), Wr(!1);
      return;
    }
    let f = !1;
    Wr(!0), Wn(null);
    const x = (Re == null ? void 0 : Re.virtualEmployeeId) || void 0;
    return (Q ? jp(Q, { employeeId: x }) : H.listAvailableModels().then(
      (X) => X.models.map((D) => ({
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
    )).then((X) => {
      var ke;
      if (f) return;
      const D = St.current, ee = D ? X.filter(D) : X;
      jr(ee), Wn(null), Hr(((ke = X.defaultModelId) == null ? void 0 : ke.trim()) || null);
    }).catch((X) => {
      if (!f) {
        jr([]), Hr(null);
        const D = X instanceof Error ? X.message.trim() : "";
        Wn(D || "Models could not be loaded.");
      }
    }).finally(() => {
      f || Wr(!1);
    }), () => {
      f = !0;
    };
  }, [H, Q, Re == null ? void 0 : Re.virtualEmployeeId, ye]), W(() => {
    if (!Q || ye) {
      zn([]);
      return;
    }
    let f = !1;
    return Oi(Q, "stt").then((x) => {
      f || zn(
        x.map((R) => {
          var X;
          return {
            id: R.id,
            label: R.displayName,
            externalModelId: R.externalModelId || void 0,
            capabilities: (X = R.capabilities) != null && X.length ? R.capabilities : ["stt"],
            category: "stt",
            modalityTransport: R.modalityTransport
          };
        })
      );
    }).catch((x) => {
      console.warn("anx.chat.stt models failed", x instanceof Error ? x.message : x), f || zn([]);
    }), () => {
      f = !0;
    };
  }, [Q, ye]), W(() => {
    ye || H.observeSubAgents({ conversationId: ie || null });
  }, [H, ie, ye]);
  const Xr = se(async () => {
    var f, x, R, X;
    if (!(Q != null && Q.send) || !ie) {
      Gn(null);
      return;
    }
    ds(!0), Yn(null);
    try {
      const D = await Q.send("anx.workspace.list", {
        conversationId: ie
      });
      if ((D == null ? void 0 : D.ok) === !1) {
        Yn(D.message || "Failed to list workspace"), Gn(null);
        return;
      }
      const ee = ((f = D == null ? void 0 : D.data) == null ? void 0 : f.items) || ((x = D == null ? void 0 : D.data) == null ? void 0 : x.workspaces) || ((R = D == null ? void 0 : D.responseObject) == null ? void 0 : R.items) || ((X = D == null ? void 0 : D.responseObject) == null ? void 0 : X.workspaces) || [];
      Gn(Array.isArray(ee) && ee[0] ? ee[0] : null);
    } catch (D) {
      Yn(D instanceof Error ? D.message : String(D)), Gn(null);
    } finally {
      ds(!1);
    }
  }, [Q, ie]);
  W(() => {
    Xr();
  }, [Xr]), W(() => {
    if (!B) return;
    const f = ce.contacts.reduce((x, R) => x + (R.unreadCount || 0), 0);
    B({ type: "unread", count: f });
  }, [B, ce.contacts]), W(() => {
    if (!B) return;
    let f = null;
    return f = Yi({
      postToHost: B,
      onFromHost: (x) => {
        var R, X;
        if (x.type === "theme" && qt(x.theme), x.type === "locale" && _t(x.locale), x.type === "route" && (ae(x.route === "scene" ? "scene" : "chat"), x.route === "scene" && Ee(!0)), x.type === "appRoute" && H.setAppRouteContext(x.context), x.type === "wakeUnlock" && ((R = H.setWakeUnlocked) == null || R.call(H, x.unlocked)), x.type === "openContact" && x.contactId) {
          if (Me && x.contactId !== Me.virtualEmployeeId) return;
          Yt(H, x.contactId).then((D) => {
            const ee = D.lastModelId ?? null, oe = ee ? os.current.find((ke) => ke.id === ee || ke.modelRef === ee) : null;
            Wt((oe == null ? void 0 : oe.id) ?? ee);
          });
        }
        if (x.type === "prefillComposer") {
          const D = (X = x.contactId) == null ? void 0 : X.trim(), ee = Me && D && D !== Me.virtualEmployeeId ? { ...x, contactId: void 0 } : x;
          uh({
            chat: H,
            message: ee,
            ensureChatRoute: () => ae("chat"),
            applyDraft: vs
          });
        }
      }
    }), () => f == null ? void 0 : f.dispose();
  }, [vs, H, Me, B]);
  const Vt = se((f) => {
    const x = `${f.id}:${f.name}`;
    cs((R) => R.some((X) => X.tabId === x) ? R : [...R, { ...f, tabId: x }]), Kn(x);
  }, []), lr = (y == null ? void 0 : y.token) ?? 0, $s = V(0);
  W(() => {
    !y || !lr || $s.current !== lr && ($s.current = lr, Vt(y.file));
  }, [y, lr, Vt]);
  const Bs = se((f) => {
    cs((x) => {
      const R = x.filter((X) => X.tabId !== f);
      return Kn((X) => {
        var D;
        return X !== f ? X : ((D = R[R.length - 1]) == null ? void 0 : D.tabId) || null;
      }), R;
    });
  }, []), $c = se(async () => {
    Re && await ir(Re, ie);
  }, [Re, ie, ir]), Ds = Ge.find((f) => f.id === ot) || null, Bc = uy(Ge, ot, gc), Ze = Bh({
    prefs: Mt,
    phoneAvailable: ms,
    models: [...Ge, ...yc],
    directSupported: _o(Ds),
    preferWorkload: (Mt == null ? void 0 : Mt.method) !== "phone"
  }), Os = Id(Ze.sttModel), cr = Pa(Ge), ur = (f) => {
    fs(f), qh(window.localStorage, f);
  }, Dc = () => {
    Vr((f) => {
      const x = !f;
      return Dh(window.localStorage, x), x;
    });
  }, Fs = a == null ? void 0 : a.header, js = a == null ? void 0 : a.headerActions, qs = a == null ? void 0 : a.empty, Oc = Be.adminPanels && F === "admin", Qr = (Xs = q == null ? void 0 : q.turns) != null && Xs.length ? q.turns : ce.turns, Hs = me.showConversationDrawer && Sn && !C ? /* @__PURE__ */ s("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => un(!1), children: /* @__PURE__ */ u(
    "aside",
    {
      className: "nexus-chat__past-dialog",
      role: "dialog",
      "aria-label": "Past conversations",
      onClick: (f) => f.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__past-dialog-head", children: [
          /* @__PURE__ */ s("strong", { children: "Past conversations" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => un(!1), children: "Close" })
        ] }),
        /* @__PURE__ */ s(
          yi,
          {
            identities: U,
            hiddenKeys: qn,
            rows: Zt,
            loading: ts,
            error: es,
            activeRowId: ws,
            activityConnectionStatus: Pe.presence,
            pendingApprovalConversationIds: _s,
            archivedActive: Nn,
            onToggleIdentity: (f) => ns(
              (x) => x.includes(f) ? x.filter((R) => R !== f) : [...x, f]
            ),
            onOpen: (f) => void Rs(f),
            onRetry: () => void it(),
            onOpenArchived: () => as((f) => !f),
            onNewConversation: Ls,
            onRowAction: (f, x) => void Ps(f, x)
          }
        )
      ]
    }
  ) }) : null, Ws = Qe.mountGrants && ps.length ? /* @__PURE__ */ s(
    sc,
    {
      prompts: ps,
      client: Q,
      chat: H,
      conversationId: ie,
      onChange: An,
      onSca: nn
    }
  ) : null;
  if (j === "column")
    return /* @__PURE__ */ u(
      "div",
      {
        ref: He,
        className: `nexus-chat nexus-chat--column${A ? ` ${A}` : ""}`,
        lang: Ve,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-bar", children: [
            me.showConversationDrawer ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__past",
                "aria-label": "Past conversations",
                "aria-expanded": Sn,
                onClick: () => un((f) => !f),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ s("span", {}),
            /* @__PURE__ */ s(oy, { panel: q, chat: H, conversationId: ie })
          ] }),
          Hs,
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-thread", children: [
            ar.length || Le && Le.length ? /* @__PURE__ */ s(Ni, { runs: ar, ledger: Le }) : null,
            sr && !ho(sr) ? /* @__PURE__ */ u("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ s("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ s(wi, { ...be || {} })
            ] }) : null,
            Tn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Tn }) }) : null,
            Qe.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ s(ci, { info: gs }),
              Xn ? /* @__PURE__ */ s(
                ni,
                {
                  request: Xn,
                  chat: H,
                  onResolved: () => Qn(null)
                }
              ) : null,
              Zn ? /* @__PURE__ */ s(
                si,
                {
                  prompt: Zn,
                  client: Q,
                  dataAccessTransport: le,
                  conversationId: ie,
                  chat: H,
                  onResponded: () => er(null),
                  onSca: nn
                }
              ) : null,
              Tt ? /* @__PURE__ */ s(
                Qo,
                {
                  card: Tt,
                  chat: H,
                  onResolved: () => {
                  }
                }
              ) : null,
              he ? /* @__PURE__ */ s(
                ei,
                {
                  question: he,
                  chat: H,
                  conversationId: ie,
                  onAnswered: Ie
                }
              ) : null
            ] }) : null,
            fe ? /* @__PURE__ */ s(ti, { plan: Zo(fe) }) : null,
            Qe.mountApprovals ? /* @__PURE__ */ s($o, { chat: H, turns: Qr }) : null,
            Qe.mountSubagents ? /* @__PURE__ */ s(Oo, { chat: H, client: Q, turns: Qr }) : null,
            /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
              Qe.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ s(
                kr,
                {
                  turns: Qr,
                  streaming: (q == null ? void 0 : q.streaming) || ce.streaming,
                  empty: "",
                  chat: H,
                  conversationId: ie,
                  onOpenFile: Vt,
                  historyHasMore: xt == null ? void 0 : xt.hasMore,
                  historyLoadingMore: xt == null ? void 0 : xt.loadingMore,
                  onLoadOlder: Ns
                }
              ),
              /* @__PURE__ */ s(
                Xo,
                {
                  tabs: ls,
                  activeTabId: us,
                  onSelectTab: Kn,
                  onCloseTab: Bs
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__model-row", children: [
            Be.modelPicker ? /* @__PURE__ */ s(
              Ar,
              {
                models: Ge,
                value: ot,
                loading: wn,
                onChange: Wt
              }
            ) : null,
            /* @__PURE__ */ s(
              dc,
              {
                levels: zt,
                value: or,
                onChange: Vn
              }
            ),
            Cs ? /* @__PURE__ */ s(
              "span",
              {
                className: "nexus-chat__model-row-cost",
                title: "Conversation cost (LLM + speech)",
                children: Cs
              }
            ) : null
          ] }),
          qr ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: "alert", children: qr }) : null,
          P ? /* @__PURE__ */ s(
            Ro,
            {
              gate: At,
              onSelectFunding: (f) => bt((x) => fo(x, f))
            }
          ) : null,
          Ws,
          /* @__PURE__ */ s(
            Ao,
            {
              chat: H,
              contacts: ce.contacts,
              conversationId: ie,
              contactId: Qt,
              streaming: Jr,
              slots: a,
              sendQueue: Pe.queue,
              threadKey: Pe.threadKey,
              queueBannerText: Pe.bannerText,
              queueCount: Pe.queueCount,
              bypassFallback: Pe.bypassFallback,
              onFlushQueue: Pe.retry,
              onCancelQueue: Pe.cancel,
              onQueued: Pe.noteQueued,
              onNexusReply: Pe.noteNexusReply,
              onTransportFailure: Pe.noteTransportFailure,
              models: Ge,
              modelsLoading: wn,
              selectedModelId: ot,
              onSelectModel: Wt,
              modelOverride: Ss,
              reasoningEffort: or,
              reasoningLevels: zt,
              onReasoningEffort: Vn,
              showModelPicker: !1,
              autoVoice: rr,
              onToggleAutoVoice: Ms,
              ttsEnabled: Be.tts,
              idleTimeoutMs: tt,
              speakFallback: nt,
              chunkingConfig: J ?? void 0,
              voiceInterruptPolicy: re,
              textScaleDelta: Hn,
              onTextScaleDelta: Es,
              dictationEnabled: Be.dictation,
              dictationMethod: Ze.method,
              sttModelId: ((Qs = Ze.sttModel) == null ? void 0 : Qs.id) || ((Zs = Ze.sttModel) == null ? void 0 : Zs.modelRef) || null,
              sttLive: Os,
              grantMissing: !!ye,
              dictationNote: Ze.note,
              commandClient: Q,
              onOpenFile: Vt,
              hideCompact: !0,
              callsEnabled: Be.calls,
              onRegisterDraftSetter: bs
            }
          )
        ]
      }
    );
  const Zr = Be.voice && (ve || F === "scene"), Fc = !!(C || F === "scene"), dr = !C && F !== "scene";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: He,
      className: `nexus-chat${C ? " nexus-chat--collapsed" : ""}${A ? ` ${A}` : ""}`,
      lang: Ve,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__header", children: Fs ? /* @__PURE__ */ s(Fs, { chat: H, locale: Ve }) : /* @__PURE__ */ u(It, { children: [
          me.showConversationDrawer ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Past conversations",
              "aria-expanded": Sn,
              onClick: () => un((f) => !f),
              children: "Past conversations"
            }
          ) : null,
          me.showSidebar ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": Jn ? "Show conversations" : "Hide conversations",
              "aria-expanded": !Jn,
              onClick: Dc,
              children: Jn ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ u("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
              ks ? /* @__PURE__ */ s(
                Ot,
                {
                  src: ks,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              Qe.avatarUrl ? /* @__PURE__ */ s(
                Ot,
                {
                  src: Qe.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ s("span", { children: Qe.title }),
            sr && !ho(sr) ? /* @__PURE__ */ s(wi, { ...be || {}, compact: !0 }) : null
          ] }),
          Re ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                Ee(!0), Fr("background");
              },
              children: "Call"
            }
          ) : null,
          js ? /* @__PURE__ */ s(js, { chat: H, contact: Re }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => ss(!0), children: "Config" }),
          Be.adminPanels ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => ae((f) => f === "admin" ? "chat" : "admin"),
              children: "Admin"
            }
          ) : null,
          B ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => B({ type: "minimize" }),
              children: "−"
            }
          ) : null
        ] }) }),
        (eo = ce.permissionDenied) != null && eo.length ? /* @__PURE__ */ u("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ u("span", { children: [
            "This app is missing",
            " ",
            ce.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          Te ? /* @__PURE__ */ s("a", { href: Te, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        Oc ? /* @__PURE__ */ s(op, {}) : /* @__PURE__ */ u("div", { className: "nexus-chat__shell", children: [
          me.showSidebar && !C && !Jn ? /* @__PURE__ */ u("aside", { className: "nexus-chat__sidebar", children: [
            Kr || me.showContactsTab || me.showRoomsTab ? /* @__PURE__ */ u("div", { className: "nexus-chat__tabs", children: [
              Kr ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab nexus-chat__tab--home${Z ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": Z,
                  "aria-label": "Home",
                  title: "Home",
                  onClick: () => {
                    de(!0), K("none");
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
              me.showContactsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${L === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": L === "contacts",
                  onClick: () => {
                    de(!1), K((f) => f === "contacts" ? "none" : "contacts");
                  },
                  children: "Contacts"
                }
              ) : null,
              me.showRoomsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${L === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": L === "rooms",
                  onClick: () => {
                    de(!1), K((f) => f === "rooms" ? "none" : "rooms");
                  },
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ s(
              yi,
              {
                identities: U,
                hiddenKeys: qn,
                rows: Zt,
                loading: ts,
                error: es,
                activeRowId: ws,
                highlightAgentId: me.highlightAgentId,
                activityConnectionStatus: Pe.presence,
                pendingApprovalConversationIds: _s,
                archivedActive: Nn,
                onToggleIdentity: (f) => ns(
                  (x) => x.includes(f) ? x.filter((R) => R !== f) : [...x, f]
                ),
                onOpen: (f) => void Rs(f),
                onRetry: () => void it(),
                onOpenArchived: () => as((f) => !f),
                onNewConversation: Ls,
                onRowAction: (f, x) => void Ps(f, x)
              }
            ),
            L === "contacts" && me.showNewDm ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ s(
              yh,
              {
                chat: H,
                contacts: ce.contacts,
                conversationRows: fc,
                activeContactId: Qt,
                highlightAgentId: me.highlightAgentId,
                slots: a,
                onActionSheet: me.showContactSheet ? (f) => On(f) : void 0
              }
            ) }) : null,
            L === "rooms" && me.showRoomsTab ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ s(Om, { chat: H }) }) : null
          ] }) : null,
          Hs,
          /* @__PURE__ */ u("main", { className: "nexus-chat__main", children: [
            ve && Ht === "background" ? (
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
                /* @__PURE__ */ s("span", { children: Qe.title }),
                [
                  ["background", "Background"],
                  ["transcript", "Transcript"],
                  ["avatar", "Avatar"]
                ].map(([f, x]) => /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Ht === f ? " is-on" : ""}`,
                    "aria-pressed": Ht === f,
                    "aria-label": x,
                    title: x,
                    onClick: () => Fr(f),
                    children: x
                  },
                  f
                ))
              ] })
            ) : null,
            Tn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Tn }) }) : null,
            Nc ? /* @__PURE__ */ s(
              Hd,
              {
                chat: H,
                client: Tc,
                identity: en,
                identities: Sc,
                sendAs: Ac,
                cache: wc,
                publicFilesBaseUrl: d ?? (t == null ? void 0 : t.publicFilesBaseUrl) ?? void 0,
                portalBaseUrl: p,
                notificationsEnabled: m,
                onToggleNotifications: b,
                onConfigureNotifications: I,
                layout: o,
                applets: i,
                widgets: l,
                locale: Ve,
                onOpenUrl: v,
                onOpenFile: Vt,
                onOpenWidget: g,
                onActionPerformed: S,
                onInstallApp: w,
                onGrant: _,
                onError: (f) => kt(f)
              }
            ) : /* @__PURE__ */ u(It, { children: [
              Qe.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
                /* @__PURE__ */ s(ci, { info: gs }),
                Xn ? /* @__PURE__ */ s(
                  ni,
                  {
                    request: Xn,
                    chat: H,
                    onResolved: () => Qn(null)
                  }
                ) : null,
                Zn ? /* @__PURE__ */ s(
                  si,
                  {
                    prompt: Zn,
                    client: Q,
                    dataAccessTransport: le,
                    conversationId: ie,
                    chat: H,
                    onResponded: () => er(null),
                    onSca: nn
                  }
                ) : null,
                Tt ? /* @__PURE__ */ s(
                  Qo,
                  {
                    card: Tt,
                    chat: H,
                    onResolved: () => {
                    }
                  }
                ) : null,
                he ? /* @__PURE__ */ s(
                  ei,
                  {
                    question: he,
                    chat: H,
                    conversationId: ie,
                    onAnswered: Ie
                  }
                ) : null
              ] }) : null,
              fe ? /* @__PURE__ */ s(ti, { plan: Zo(fe) }) : null,
              Qe.mountApprovals ? /* @__PURE__ */ s($o, { chat: H, turns: (q == null ? void 0 : q.turns) || ce.turns }) : null,
              ar.length || Le && Le.length ? /* @__PURE__ */ s(Ni, { runs: ar, ledger: Le }) : null,
              Qe.mountSubagents ? /* @__PURE__ */ s(
                Oo,
                {
                  chat: H,
                  client: Q,
                  turns: (q == null ? void 0 : q.turns) || ce.turns
                }
              ) : null,
              /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
                Qe.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
                Zr ? /* @__PURE__ */ s("div", { style: Ht === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ s(
                  Dm,
                  {
                    chat: H,
                    client: Q,
                    contact: Re,
                    conversationId: ie,
                    turns: (q == null ? void 0 : q.turns) || [],
                    streaming: (q == null ? void 0 : q.streaming) || ce.streaming,
                    collapsed: Fc,
                    view: Ht,
                    autoStart: !0,
                    autoSpeak: Ht !== "background",
                    ttsEnabled: Be.tts,
                    idleTimeoutMs: tt,
                    speakFallback: nt,
                    chunkingConfig: J ?? void 0,
                    vrmEnabled: Be.companionVrm,
                    onView: Fr,
                    onVoiceActive: (f) => B == null ? void 0 : B({ type: "voiceActive", active: f }),
                    onVoiceState: (f) => B == null ? void 0 : B({
                      type: "voiceState",
                      active: f.active,
                      muted: f.muted,
                      status: f.status,
                      title: Qe.title,
                      avatarUrl: (Re == null ? void 0 : Re.avatarUrl) || null,
                      errorMessage: f.errorMessage,
                      contactId: (Re == null ? void 0 : Re.id) ?? null,
                      agentId: (Re == null ? void 0 : Re.agentId) ?? (Re == null ? void 0 : Re.virtualEmployeeId) ?? null
                    })
                  }
                ) }) : null,
                Ht === "background" || !Zr ? /* @__PURE__ */ s(
                  kr,
                  {
                    turns: (q == null ? void 0 : q.turns) || ce.turns,
                    streaming: (q == null ? void 0 : q.streaming) || ce.streaming,
                    empty: qs ? /* @__PURE__ */ s(qs, {}) : Qe.empty,
                    chat: H,
                    conversationId: ie,
                    onOpenFile: Vt,
                    historyHasMore: xt == null ? void 0 : xt.hasMore,
                    historyLoadingMore: xt == null ? void 0 : xt.loadingMore,
                    onLoadOlder: Ns,
                    speakingTurnId: nr.turnId,
                    autoVoice: nr.autoVoice,
                    onCancelSpeak: () => {
                      ie && Et.cancelSpeech(ie);
                    },
                    onToggleAutoVoice: () => {
                      ie && Et.setAutoVoice(ie, !nr.autoVoice);
                    },
                    onOpenVoiceSettings: $e
                  }
                ) : null,
                /* @__PURE__ */ s(
                  Xo,
                  {
                    tabs: ls,
                    activeTabId: us,
                    onSelectTab: Kn,
                    onCloseTab: Bs
                  }
                )
              ] }),
              dr && P ? /* @__PURE__ */ s(
                Ro,
                {
                  gate: At,
                  onSelectFunding: (f) => bt((x) => fo(x, f))
                }
              ) : null,
              dr ? /* @__PURE__ */ s(
                fy,
                {
                  panel: q,
                  models: Be.modelPicker ? Ge : [],
                  modelsLoading: wn,
                  selectedModelId: ot,
                  onSelectModel: Wt,
                  reasoningLevels: zt,
                  reasoningEffort: or,
                  onReasoningEffort: Vn,
                  unavailable: ye,
                  nexusLogin: te,
                  effectiveModel: Bc,
                  modelsError: qr,
                  chat: H,
                  conversationId: ie
                }
              ) : null,
              dr ? Ws : null,
              dr ? /* @__PURE__ */ s(
                Ao,
                {
                  chat: H,
                  contacts: ce.contacts,
                  conversationId: ie,
                  contactId: Qt,
                  streaming: Jr,
                  slots: a,
                  sendQueue: Pe.queue,
                  threadKey: Pe.threadKey,
                  queueBannerText: Pe.bannerText,
                  queueCount: Pe.queueCount,
                  bypassFallback: Pe.bypassFallback,
                  onFlushQueue: Pe.retry,
                  onCancelQueue: Pe.cancel,
                  onQueued: Pe.noteQueued,
                  onNexusReply: Pe.noteNexusReply,
                  onTransportFailure: Pe.noteTransportFailure,
                  models: Ge,
                  modelsLoading: wn,
                  selectedModelId: ot,
                  onSelectModel: Wt,
                  modelOverride: Ss,
                  reasoningEffort: or,
                  reasoningLevels: zt,
                  onReasoningEffort: Vn,
                  showModelPicker: Hh(),
                  autoVoice: rr,
                  onToggleAutoVoice: Ms,
                  ttsEnabled: Be.tts,
                  idleTimeoutMs: tt,
                  speakFallback: nt,
                  chunkingConfig: J ?? void 0,
                  autoSpeak: Ht === "background" || !Zr,
                  voiceInterruptPolicy: re,
                  textScaleDelta: Hn,
                  onTextScaleDelta: Es,
                  dictationEnabled: Be.dictation,
                  dictationMethod: Ze.method,
                  sttModelId: ((to = Ze.sttModel) == null ? void 0 : to.id) || ((no = Ze.sttModel) == null ? void 0 : no.modelRef) || null,
                  sttLive: Os,
                  grantMissing: !!ye,
                  dictationNote: Ze.note,
                  commandClient: Q,
                  onOpenFile: Vt,
                  hideCompact: !0,
                  callsEnabled: Be.calls,
                  onRegisterDraftSetter: bs
                }
              ) : null
            ] })
          ] })
        ] }),
        me.showContactSheet && xs ? /* @__PURE__ */ s(
          Nm,
          {
            contact: xs,
            chat: H,
            client: Q,
            onClose: () => On(null)
          }
        ) : null,
        /* @__PURE__ */ s(
          cg,
          {
            open: xc,
            client: Q,
            conversationId: ie,
            workspace: bc,
            loading: vc,
            error: _c,
            onClose: () => zr(!1),
            onChanged: () => void Xr(),
            onError: (f) => Yn(f),
            onOpenItem: (f) => Vt({
              id: f.fileId || f.id,
              name: f.label || f.fileId || f.id,
              mimeType: f.mimeType,
              url: f.url || f.previewUrl || f.downloadUrl,
              downloadUrl: f.downloadUrl || f.url
            }),
            onUpload: () => {
              zr(!1);
            }
          }
        ),
        pc ? /* @__PURE__ */ u("div", { className: "nexus-chat__sheet", role: "dialog", "aria-label": "Chat options", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-handle" }),
          /* @__PURE__ */ u("fieldset", { className: "nexus-chat__dictation", children: [
            /* @__PURE__ */ s("legend", { children: "Voice input" }),
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: Ze.method === "phone",
                  disabled: !ms,
                  onChange: () => ur({ method: "phone", sttModelId: (Mt == null ? void 0 : Mt.sttModelId) || null })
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
                  checked: Ze.method === "model",
                  disabled: !cr.length,
                  onChange: () => {
                    var f, x;
                    return ur({
                      method: "model",
                      sttModelId: ((f = Ze.sttModel) == null ? void 0 : f.id) || ((x = cr[0]) == null ? void 0 : x.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            Ze.method === "model" && cr.length ? /* @__PURE__ */ s(
              "select",
              {
                "aria-label": "Speech model",
                value: ((ro = Ze.sttModel) == null ? void 0 : ro.id) || "",
                onChange: (f) => ur({ method: "model", sttModelId: f.target.value || null }),
                children: cr.map((f) => /* @__PURE__ */ s("option", { value: f.id || f.modelRef, children: f.label || f.id }, f.id || f.modelRef))
              }
            ) : null,
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: Ze.method === "direct",
                  disabled: !_o(Ds),
                  onChange: () => ur({ method: "direct", sttModelId: (Mt == null ? void 0 : Mt.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            Ze.note ? /* @__PURE__ */ s("p", { className: "nexus-chat__hint", children: Ze.note }) : null
          ] }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => hs(!0), children: "Avatar config" }),
          Re ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => void $c(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => zr(!0), children: "Workspace" }),
          Be.modelPicker ? /* @__PURE__ */ s(
            Ar,
            {
              models: Ge,
              value: ot,
              loading: wn,
              onChange: Wt
            }
          ) : null,
          /* @__PURE__ */ s(
            sp,
            {
              panel: q,
              chat: H,
              client: Q,
              conversationId: ie,
              voiceCostMinor: dt,
              voiceCostCurrency: Ft
            }
          ),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => ss(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ s(
          _g,
          {
            open: Ic,
            onClose: () => hs(!1),
            client: Q,
            isAdmin: M,
            currentUserId: E
          }
        ),
        /* @__PURE__ */ s(
          ki,
          {
            open: Ce,
            mode: "agent",
            contacts: ce.contacts,
            allowName: !0,
            apps: Qa,
            lastByContactId: Rc,
            onOpenLast: (f) => void Pc(f),
            saving: Xe,
            error: on,
            onClose: () => Oe(!1),
            onSelect: (f) => void Ec(f)
          }
        ),
        /* @__PURE__ */ s(
          ki,
          {
            open: ct,
            mode: "dm",
            contacts: ce.contacts,
            allowName: !0,
            resumableContactIds: ln,
            saving: Xe,
            error: on,
            onClose: () => at(!1),
            onSelect: (f) => void Lc(f)
          }
        ),
        /* @__PURE__ */ s(
          jg,
          {
            open: mt,
            contacts: ce.contacts,
            saving: Xe,
            error: on,
            inviteToken: Ct == null ? void 0 : Ct.token,
            inviteExpiresAt: Ct == null ? void 0 : Ct.expiresAt,
            onCancel: () => {
              st(!1), Xt(null), vt(null);
            },
            onDone: () => {
              st(!1), Xt(null);
            },
            onSubmit: (f) => void Uc(f)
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
function pt(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function hc(e, t, n, r, a, o) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const i = pt(e, n, window.innerWidth * a), l = pt(t, r, window.innerHeight * o);
  return {
    x: Math.max(8, window.innerWidth - i - 20),
    y: Math.max(8, window.innerHeight - l - 84),
    width: i,
    height: l
  };
}
function xy(e, t, n, r, a) {
  const o = hc(Bt.width, Bt.height, t, n, r, a);
  if (!e) return o;
  const i = pt(Number(e.width) || o.width, t, typeof window > "u" ? o.width : window.innerWidth * r), l = pt(Number(e.height) || o.height, n, typeof window > "u" ? o.height : window.innerHeight * a), c = pt(Number(e.x) || o.x, 8, typeof window > "u" ? o.x : Math.max(8, window.innerWidth - i - 8)), d = pt(Number(e.y) || o.y, 8, typeof window > "u" ? o.y : Math.max(8, window.innerHeight - l - 8));
  return { x: c, y: d, width: i, height: l };
}
function Gy({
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
  onModeChange: p,
  ...m
}) {
  const [b, I] = k(!1), [v, g] = k(n), [S, y] = k(
    () => hc(r, a, o, i, l, c)
  ), [w, _] = k(() => pt(d, 0.22, 0.7)), [h, C] = k(null), A = V(null);
  W(() => {
    try {
      const N = localStorage.getItem(t);
      if (!N) return;
      const M = JSON.parse(N);
      (M.mode === "floating" || M.mode === "split") && g(M.mode), M.layout && y(xy(M.layout, o, i, l, c)), typeof M.splitRatio == "number" && _(pt(M.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, o, i, l, c]), W(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: v, layout: S, splitRatio: w }));
    } catch {
    }
  }, [t, v, S, w]);
  const j = se(
    (N) => {
      g(N), p == null || p(N);
    },
    [p]
  ), B = se(
    (N, M) => {
      M.preventDefault(), A.current = {
        startX: M.clientX,
        startY: M.clientY,
        startLayout: S,
        startRatio: w
      }, C(N);
    },
    [S, w]
  );
  W(() => {
    if (!h) return;
    const N = (E) => {
      const U = A.current;
      if (!U || typeof window > "u") return;
      const P = E.clientX - U.startX, T = E.clientY - U.startY;
      h === "move" ? y((O) => ({
        ...O,
        x: pt(U.startLayout.x + P, 8, Math.max(8, window.innerWidth - O.width - 8)),
        y: pt(U.startLayout.y + T, 8, Math.max(8, window.innerHeight - O.height - 8))
      })) : h === "resize" ? y((O) => ({
        ...O,
        width: pt(U.startLayout.width + P, o, window.innerWidth * l),
        height: pt(U.startLayout.height + T, i, window.innerHeight * c)
      })) : h === "split" && _(pt(U.startRatio - P / window.innerWidth, 0.22, 0.7));
    }, M = () => C(null);
    return window.addEventListener("pointermove", N), window.addEventListener("pointerup", M), () => {
      window.removeEventListener("pointermove", N), window.removeEventListener("pointerup", M);
    };
  }, [h, o, i, l, c]);
  const $ = ue(
    () => v === "split" ? { width: `${w * 100}%` } : { left: S.x, top: S.y, width: S.width, height: S.height },
    [v, w, S]
  );
  return /* @__PURE__ */ u("div", { className: "nexus-chat-widget-shell", "data-mode": v, children: [
    /* @__PURE__ */ s(
      "button",
      {
        className: "nexus-chat-widget-shell__fab",
        type: "button",
        title: b ? "Close Nexus chat" : "Nexus chat",
        onClick: () => I((N) => !N),
        children: b ? "×" : "💬"
      }
    ),
    b ? /* @__PURE__ */ u(
      "div",
      {
        className: `nexus-chat-widget-shell__panel nexus-chat-widget-shell__panel--${v}`,
        style: $,
        children: [
          /* @__PURE__ */ u(
            "div",
            {
              className: "nexus-chat-widget-shell__bar",
              onPointerDown: (N) => {
                v === "floating" && B("move", N);
              },
              children: [
                /* @__PURE__ */ s("strong", { children: e }),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    title: v === "split" ? "Float the chat" : "Split screen",
                    onClick: () => j(v === "split" ? "floating" : "split"),
                    children: v === "split" ? "Float" : "Split"
                  }
                ),
                /* @__PURE__ */ s("button", { type: "button", title: "Close", onClick: () => I(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ s("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ s(_y, { ...m }) }),
          v === "floating" ? /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__resize",
              title: "Resize",
              onPointerDown: (N) => B("resize", N)
            }
          ) : /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__split-handle",
              title: "Resize split",
              onPointerDown: (N) => B("split", N)
            }
          )
        ]
      }
    ) : null
  ] });
}
async function Iy(e) {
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
async function Yy() {
  return !!await Iy({});
}
const Li = La("nexus-chat-react");
function Jy({ subjectId: e, initial: t, onSave: n }) {
  var l;
  const r = ue(
    () => Cr(Li.get(e), t || { v: 1 }),
    [e, t]
  ), [a, o] = k(r), i = (c) => {
    o((d) => Cr(d, { ...c, v: 1 }));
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
          Li.set(e, c), n == null || n(c, ji(c));
        },
        children: "Save presence"
      }
    ),
    /* @__PURE__ */ s("p", { style: { fontSize: 12, color: "var(--nx-chat-muted)", margin: 0 }, children: "Persists locally and emits a profile patch (`presence` + `vrmUrl` / `avatar3dUrl`) for existing update commands. Portal ClusterEditor reads the same fields." })
  ] });
}
function Cy(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function Xy({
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
          /* @__PURE__ */ s("span", { "aria-hidden": !0, children: Cy(i) }),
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
function vr() {
  return `chat-cache-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
const ky = 15e3;
function Qy(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((o) => {
    const i = t.get(o.requestId);
    i && (t.delete(o.requestId), clearTimeout(i.timer), i.resolve(o));
  }), r = (o) => new Promise((i) => {
    const l = setTimeout(() => {
      t.has(o.requestId) && (t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 }));
    }, ky);
    t.set(o.requestId, { resolve: i, timer: l });
    try {
      e.send(o);
    } catch {
      clearTimeout(l), t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 });
    }
  });
  return {
    async get(o) {
      const i = await r({ type: "chatCacheRequest", requestId: vr(), op: "get", key: o });
      return i.ok && typeof i.value == "string" ? i.value : null;
    },
    async set(o, i) {
      await r({ type: "chatCacheRequest", requestId: vr(), op: "set", key: o, value: i });
    },
    async delete(o) {
      await r({ type: "chatCacheRequest", requestId: vr(), op: "delete", key: o });
    },
    async keys() {
      const o = await r({ type: "chatCacheRequest", requestId: vr(), op: "keys" });
      return o.ok && Array.isArray(o.keys) ? o.keys : [];
    },
    dispose() {
      n();
      for (const [, o] of t) clearTimeout(o.timer);
      t.clear();
    }
  };
}
const Ui = [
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
function Zy(e) {
  const t = () => {
    var r;
    return ((r = e.getScreen()) == null ? void 0 : r.tools) || [];
  }, n = new Set(Ui.map((r) => r.name));
  return {
    schemas() {
      const r = /* @__PURE__ */ new Map();
      for (const a of [...Ui, ...t()])
        r.set(a.name, a);
      return [...r.values()];
    },
    canExecute(r) {
      return n.has(r) ? !0 : t().some((a) => a.name === r) && typeof e.runHostTool == "function";
    },
    async execute(r, a) {
      if (r === "anx.page.search") return Ny(e.getSitemap(), a);
      if (r === "anx.page.understand") return Sy(e.getScreen());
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
function Ny(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((o) => ({ page: o, score: wy(o, n) })).filter((o) => o.score > 0).sort((o, i) => i.score - o.score).slice(0, r).map((o) => o.page) } : { ok: !1, hits: [] };
}
function wy(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), a = (e.summary || "").toLowerCase();
  let o = 0;
  return (n === t || r === t) && (o += 100), n.includes(t) && (o += 40), r.includes(t) && (o += 25), a.includes(t) && (o += 10), o;
}
function Sy(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function eb() {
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
function tb(e) {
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
      }, c = Ay() ? await My(l) : await Ty(t, r, n.token, l), d = Number(c.responseCode ?? c.status ?? 0), p = c.responseObject ?? c.data ?? c;
      return {
        ok: d >= 200 && d < 300,
        data: p,
        responseCode: d,
        responseObject: p,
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
function Ay() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function Ty(e, t, n, r) {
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
function My(e) {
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
  op as AdminRoutes,
  $o as ApprovalsStrip,
  ei as AskUserChoiceWidget,
  bh as CHAT_MARKDOWN_ROOT_CLASS,
  Ot as CachedAvatarImage,
  Hd as ChatHome,
  Nh as CheckBackCard,
  ni as ClientToolGrantCard,
  Ao as Composer,
  _g as ConfigSheet,
  Nm as ContactActionSheet,
  yh as ContactList,
  Ld as DARK_THEME,
  ab as DEFAULT_FEATURES,
  zd as DEFAULT_REACT_FEATURES,
  Pd as DEFAULT_THEME,
  si as DataAccessPromptCard,
  wh as ExplainActionChip,
  Bl as FALLBACK_VOICE_VRM,
  Xo as FileViewer,
  Ro as FundingQuickSelect,
  sm as GuestContinue,
  Ui as HOST_GENERIC_PAGE_TOOLS,
  Xd as HOST_PREFILL_TEXT_MAX,
  Hp as HTML_PURIFY_CONFIG,
  Wp as HTML_VIEWER_CSP,
  Ud as LIGHT_THEME,
  Ar as ModelPicker,
  Wo as ModelPickerRow,
  $d as NEXUS_THEME_PRESETS,
  _y as NexusChatApp,
  Gy as NexusChatWidgetShell,
  Ye as PREVIEW_KIND,
  Qo as PendingPauseCardView,
  zy as PermissionElevationCard,
  sc as PermissionElevationDock,
  wi as PermissionSummaryCard,
  ti as PlanCardView,
  Sh as PrecedentUsedChip,
  Jy as PresenceStudio,
  Om as RoomsPanel,
  ci as ScaRequiredBanner,
  sp as SpendChip,
  Oo as SubAgentsStrip,
  yf as TTS_DIALOG_TEST_PHRASE,
  kr as ThreadView,
  Ah as ToolTimelineRow,
  dl as TtsSettingsDialog,
  Hy as UNTITLED_CONVERSATION_LABEL,
  mn as UsageBars,
  xg as VoiceActivityIcon,
  sb as VoiceActivityStore,
  Mm as VoiceAvatarCanvas,
  Dm as VoiceLayout,
  Em as WAKE_NOT_AUTH_COPY,
  $m as WakeMicIndicator,
  Ni as WorkingOnStrip,
  cg as WorkspacePopup,
  Xy as WorkspaceStrip,
  hh as applyClientToolsProps,
  fh as applyPageToolsProp,
  Oy as applyThemePresetToElement,
  zi as applyThemeToElement,
  dh as applyToolsProps,
  tf as blobToInlineAudio,
  qp as buildModelOverride,
  ob as buildPermissionSummary,
  ib as buildWorkingOnSummary,
  ap as contextUsagePercent,
  Al as conversationTitleOf,
  Kd as coreFeaturesFromReact,
  pf as createAutoSpeakQueue,
  Yi as createHostBridge,
  Zy as createHostPageTools,
  lb as createNexusChat,
  cb as createPresenceStore,
  tb as createRegionCommandClient,
  eb as createSendQueue,
  ub as createVoiceModeState,
  Qy as createWebViewChatCacheAdapter,
  ng as detectPreviewKind,
  sh as drainStashedHostMessages,
  wm as embodimentLipSyncEnabled,
  db as explainHasReason,
  hb as explainInputFromRun,
  fb as explainLastAction,
  mb as findChatContact,
  Fo as formatContextTokensLabel,
  Jl as hostingBadges,
  ri as isDataAccessAppForbidden,
  ph as isPictureCatalogAsset,
  Fy as listenWindowMessages,
  Vi as loadConversationHistory,
  jp as loadPickerModels,
  Iy as loadWakeEngine,
  pb as maskAudience,
  Dp as mergeEntitledModelsForPicker,
  gb as mergeParticipantPresenceV1,
  Mp as mergePickerModels,
  Vd as mergeReactFeatures,
  yb as modeLabel,
  Kp as normalizeSheetView,
  df as normalizeVoiceInterruptPolicy,
  Yt as openContactThread,
  Zd as parseHostMessage,
  bb as parseModeChangedEvent,
  vb as parseParticipantPresenceV1,
  _b as parsePendingPauseCard,
  xb as parsePlanCard,
  Ib as parsePlanPointer,
  Cb as parseUserChoiceQuestion,
  Vy as pendingElevationPrompt,
  oc as pendingElevationPrompts,
  kb as permissionSummaryIsEmpty,
  ai as planDataAccessResponse,
  Zo as planFromPointer,
  Nb as planProgressLabel,
  $l as playAssistantEmbodiment,
  Po as playSessionRoutine,
  Wy as policyBadges,
  jy as readAutoVoice,
  Ll as readEmbodimentProfile,
  wb as readPresenceFromProfile,
  Um as readWakeWordConfig,
  Ky as removeElevationPrompt,
  _h as renderChatMarkdown,
  Vp as renderMarkdown,
  Ul as resolveEmbodimentFace,
  Dr as resolveModelProvider,
  Bd as resolveThemePreset,
  Ma as sanitizeHtml,
  Va as sanitizeProviderIconUrl,
  ff as shouldClearQueueOnSend,
  hf as shouldStopOnSend,
  mh as sortContactsForList,
  cl as spokenTurnKey,
  ef as startMicCapture,
  ah as stashHostMessage,
  Wm as subAgentChipLabel,
  Sb as summarizeArgs,
  Hm as summarizeSubAgentChip,
  Dd as themeToCssVars,
  Am as unplayedAssistantTurns,
  bg as unwrapElevationList,
  di as upsertElevationPrompt,
  Yd as useChatPanel,
  Ki as useChatState,
  Gd as useCompanionState,
  Ab as useModeTransition,
  Er as useVoiceActivity,
  Tb as voiceActivityStore,
  Yy as wakeEngineAvailable,
  Pm as wakeIndicatorFacts,
  Rm as wakeIndicatorView,
  Lm as wakeToggleVisible,
  ui as withElevationResumeBinding,
  Mb as workingOnRunsFromTurns,
  qm as worstSubAgentStatus,
  Jo as wrapSanitizedHtmlDocument,
  qy as writeAutoVoice,
  Eb as writePresenceIntoProfilePatch
};
