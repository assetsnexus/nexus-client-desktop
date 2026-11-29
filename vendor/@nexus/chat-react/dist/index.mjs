import { jsxs as u, jsx as s, Fragment as dt } from "react/jsx-runtime";
import { Component as tu, useRef as G, useMemo as fe, useCallback as oe, useState as w, useEffect as z, useSyncExternalStore as Hi, useLayoutEffect as Wi, useId as nu } from "react";
import { findChatContact as Bn, DEFAULT_FEATURES as ru, createOutgoingSendQueue as au, createOutgoingQueueMetrics as su, StreamEndpointResolver as ou, subscribeConversationActivity as iu, sessionListPresence as lu, outgoingThreadKey as cu, fallbackTransportSelected as uu, shouldHoldOutgoingForNexus as du, outgoingQueueBannerText as hu, reduceReachLatch as _r, flushOutgoingMessages as fu, shouldAutoFlushOutgoing as mu, voiceActivityStore as Dt, buildContactThreadIndex as pu, conversationHighlightsAgent as qa, partitionTimelineRuns as gu, selectPromotedCheckBackRun as yu, parseScheduleCheckBackResult as bu, isCheckBackOverdue as go, isScheduleCheckBackTool as zi, isCheckBackWaiting as vu, checkBackRemainingMs as _u, isCheckBackTriggerSettledError as xu, formatCheckBackCountdown as Iu, explainLastAction as Cu, parsePrecedentUse as wu, parseMediaImages as ku, presentToolRunRow as Nu, explainHasReason as Su, explainInputFromRun as Tu, isVoiceBubble as Au, isPostedFromVoice as Mu, filterSttModelsForPicker as Ha, modelHasSttCapability as yo, DictationFailure as Wt, micFailureCode as Eu, DEFAULT_SPEECH_CHUNKING_CONFIG as Ru, hashContent as Pu, splitSpeechChunks as Lu, nextSpeechChunk as Uu, getContactTts as $u, listAudioModels as Vi, listTtsVoices as Bu, setContactTts as Du, clearContactTts as bo, createAndPollTts as Ou, playAudioUrl as ju, parseMentions as Fu, isRetryableOutgoingFailure as qu, latestUnsentUserTurnId as Hu, decideDictationCapture as ca, createLiveSttSession as Wu, connectLiveSttWebSocket as zu, transcribeOrNull as Vu, transcriptionFailureCode as Ku, uploadOptsForChatFileDestination as Gu, fundingQuickSelectModel as Yu, guestContinuePresentation as Ju, UNTITLED_CONVERSATION_LABEL as Xu, resolveConversationLabel as Ki, ownerMarkUrl as Qu, parseOwnerAttribution as Zu, conversationPartnerNameOf as ed, createPresenceStore as Wa, createVoiceModeState as td, readPresenceFromProfile as nd, createSpeakTurnController as rd, collectSubAgentRuns as ad, visibleSubAgentStripRuns as sd, isActiveSubAgentStripStatus as od, messageAgentRun as id, getAgentRun as ld, cancelAgentRun as cd, resumeAgentRun as ud, pauseAgentRun as dd, usageBarModel as za, HOSTING_BADGE_LABELS as hd, DATA_POLICY_BADGE_LABELS as ua, modelPriceSymbols as fd, chatModelPriceLevel as md, isChatAgentPickerModel as pd, modeLabel as Dn, planProgressLabel as gd, mergeParticipantPresenceV1 as Rr, writePresenceIntoProfilePatch as Gi, resolveConversationListMode as yd, parseHighlightAgentId as bd, buildWorkingOnSummary as vd, buildPermissionSummary as Yi, threadEmptyLabel as _d, resolveDisplayAvatar as xd, lockedAgentVisibleName as Id, contextUsageModel as Cd, buildSurfacePageTools as wd, subscribeSurfaceBindings as kd, parseLockedAgent as Nd, createNexusChat as Sd, initialFundingGate as Td, createAgentAccessClient as Ad, applyAccessDecision as Md, applyTurnFailure as Ed, registerChatPromptForwarder as Rd, chatPromptToPrefillMessage as Pd, MemoryChatCacheAdapter as Ld, resolveReasoningEffortLevels as Ud, workingOnRunsFromTurns as $d, isUnreachableLabel as Bd, filterConversationsForLockedAgent as vo, modelSupportsSttStream as Dd, permissionSummaryIsEmpty as _o, selectFunding as xo, sessionErrorAfterFailure as Od, forwardChatPrompt as jd } from "@nexus/chat-core";
import { DEFAULT_FEATURES as Nb, SURFACE_SAVE_TOOL as Sb, VoiceActivityStore as Tb, buildPermissionSummary as Ab, buildSurfacePageTools as Mb, buildWorkingOnSummary as Eb, clearSurfaceBinding as Rb, createNexusChat as Pb, createPresenceStore as Lb, createVoiceModeState as Ub, explainHasReason as $b, explainInputFromRun as Bb, explainLastAction as Db, findChatContact as Ob, forwardChatPrompt as jb, hasChatPromptForwarder as Fb, listSurfaceBindings as qb, maskAudience as Hb, mergeParticipantPresenceV1 as Wb, modeLabel as zb, parseModeChangedEvent as Vb, parseParticipantPresenceV1 as Kb, parsePendingPauseCard as Gb, parsePlanCard as Yb, parsePlanPointer as Jb, parseUserChoiceQuestion as Xb, permissionSummaryIsEmpty as Qb, planProgressLabel as Zb, readPresenceFromProfile as ev, registerChatPromptForwarder as tv, registerSurfaceBinding as nv, summarizeArgs as rv, surfaceBindingContextNote as av, updateSurfaceBinding as sv, useModeTransition as ov, voiceActivityStore as iv, workingOnRunsFromTurns as lv, writePresenceIntoProfilePatch as cv } from "@nexus/chat-core";
import { registerNativeHomeWidgets as Fd, registerHomeWidgets as qd, resolveHomeLayout as Hd, homeCacheKey as Wd, readCachedHomeWidget as zd, runHomeWidget as Vd, writeCachedHomeWidget as Kd, sendAsIdentityKey as Gd, homeCacheFromAdapter as Io } from "@nexus/chat-home";
import { shouldPersistAssetUrl as Co, fetchCachedPictureObjectUrl as Yd } from "@nexus/character-kit/asset-cache";
import { marked as Va } from "marked";
import Ji from "dompurify";
var Xi = {
  bg: "#0f1117",
  surface: "#1a1d27",
  text: "#e8eaef",
  muted: "#8b919e",
  accent: "#5b8def",
  border: "#2a2f3d",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
}, Jd = {
  bg: "#f6f8fb",
  surface: "#ffffff",
  text: "#0f172a",
  muted: "#64748b",
  accent: "#2563eb",
  border: "#dbe2ea",
  fontFamily: "'Open Sans Variable', 'Open Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
function Ka(e) {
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
const Xd = Ka(Xi), Qd = Ka(Xi), Zd = Ka(Jd), eh = {
  light: Zd,
  dark: Qd
};
function th(e) {
  return eh[e === "light" ? "light" : "dark"];
}
const wo = {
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
function nh(e = {}) {
  const t = { ...Xd, ...e }, n = {};
  for (const r of Object.keys(wo)) {
    const a = t[r];
    a != null && a !== "" && (n[wo[r]] = String(a));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function Qi(e, t = {}) {
  const n = nh(t);
  for (const [r, a] of Object.entries(n))
    e.style.setProperty(r, a);
}
function ob(e, t) {
  Qi(e, th(t));
}
async function en(e, t, n, r) {
  const a = n || Bn(e.getState().contacts, t) || { id: t };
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
async function Zi(e, t, n) {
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
class rh extends tu {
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
const ah = {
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
  "home.recentMessages.title": "Recent messages",
  "home.recentMessages.unread": "Unread",
  "home.recentMessages.pending": "Needs review",
  "home.recentMessages.unreadCount": "unread",
  "home.recentMessages.requestCount": "requests",
  "home.recentMessages.pendingCount": "pending",
  "home.recentMessages.outreachCount": "outreach",
  "home.review.open": "Review",
  "home.review.approve": "Approve",
  "home.review.deny": "Deny",
  "home.review.cancel": "Cancel",
  "home.review.comment": "Comment for the agent (optional)",
  "home.review.failed": "The decision could not be saved.",
  "home.apps.title": "Apps",
  "home.apps.chat": "Chat",
  "home.apps.open": "Open",
  "home.apps.installMore": "Install more",
  "home.work.title": "Work",
  "home.work.tasks": "Tasks",
  "home.work.notes": "Notes",
  "home.work.crm": "CRM activity",
  "home.workspaces.title": "Workspaces",
  "home.workspaces.workspaces": "Workspaces",
  "home.workspaces.canvases": "Canvases",
  "home.workspaces.count": "workspaces",
  "home.workspaces.canvasCount": "canvases",
  "home.workspaces.create": "Create",
  "home.recentFiles.title": "Recent files",
  "home.recentFiles.storage": "Storage",
  "home.recentFiles.workspace": "Workspace",
  "home.recentFiles.dataRoom": "Data room",
  "home.actions.title": "Needs action"
};
function xr(e, t) {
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
function sh(e) {
  return Array.isArray(e) ? e.filter((t) => t && typeof t == "object") : [];
}
function ae(e) {
  return typeof e == "string" && e.trim() ? e : void 0;
}
function oh(e) {
  return Array.isArray(e) ? e.map((t) => ae(t)).filter((t) => !!t) : [];
}
function Ir(e) {
  const t = (e ?? "").trim().split(/\s+/).filter(Boolean);
  if (!t.length) return "?";
  const n = t[0][0] ?? "", r = t.length > 1 ? t[t.length - 1][0] ?? "" : "";
  return `${n}${r}`.toUpperCase() || "?";
}
function ih(e) {
  return !!(e && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e));
}
function lh({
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
  refreshToken: y = 0,
  locale: k,
  t: b,
  onOpenAgent: g,
  onOpenUrl: S,
  onOpenFile: p,
  onOpenConversation: A,
  onOpenWorkspace: v,
  onOpenCanvas: N,
  onCreateCanvas: T,
  appletActions: C,
  onOpenApps: F,
  onOpenWidget: W,
  onActionPerformed: I,
  notificationsEnabled: _,
  onToggleNotifications: E,
  onConfigureNotifications: P,
  onInstallApp: $,
  onGrant: U,
  onError: M
}) {
  var Te;
  const D = G(b);
  D.current = b;
  const q = G(S);
  q.current = S;
  const K = G(g);
  K.current = g;
  const de = G(p);
  de.current = p;
  const V = G(M);
  V.current = M;
  const ne = G(I);
  ne.current = I;
  const ue = G(o);
  ue.current = o;
  const _e = (a ?? []).map((J) => `${J.key}:${J.kind}:${J.orgId ?? ""}`).join("|"), be = fe(() => {
    if (a != null && a.length)
      return a.map((J) => ({ ...J }));
  }, [_e]), we = be != null && be.length ? be.map((J) => J.key).sort().join(",") : n.key, Ue = fe(
    () => ({
      key: n.key,
      userId: n.userId,
      orgId: n.orgId,
      locale: n.locale
    }),
    [n.key, n.userId, n.orgId, n.locale]
  ), ee = oe(
    (J) => D.current ? D.current(J) : ah[J] ?? J,
    []
  ), [wt, re] = w({}), [xe, Ae] = w([]), De = G(0), ot = JSON.stringify(c ?? {});
  z(() => {
    f && Fd();
    const J = [...d ?? [], ...m ?? []];
    J.length && qd(J), Ae(Hd(c));
  }, [ot, d, m, f]);
  const We = fe(
    () => ({
      command: { send: (J, me) => t.send(J, me) },
      cache: r,
      identity: Ue,
      identities: be,
      publicFilesBaseUrl: i,
      portalBaseUrl: l,
      locale: k,
      t: ee,
      openConversation: (J) => {
        K.current ? K.current(J) : e && en(e, J);
      },
      openUrl: (J) => {
        var me;
        return (me = q.current) == null ? void 0 : me.call(q, J);
      },
      sendAs: (J, me, le) => ue.current ? ue.current(J, me, le) : t.send(me, le),
      now: () => Date.now()
    }),
    [t, r, Ue, be, i, l, k, ee, e]
  ), ke = oe(
    async (J, me) => {
      const le = De.current;
      re((pe) => {
        var ge;
        return {
          ...pe,
          [J.id]: { variant: me, result: ((ge = pe[J.id]) == null ? void 0 : ge.result) ?? null, loading: !0 }
        };
      });
      const Oe = Wd(J.id, we, me), Me = await zd(r, Oe);
      if (le !== De.current) return;
      Me && re((pe) => ({ ...pe, [J.id]: { variant: me, result: Me, loading: !0 } }));
      const je = await Vd(J, We, { variant: me });
      le === De.current && (await Kd(r, Oe, je), re((pe) => ({ ...pe, [J.id]: { variant: me, result: je, loading: !1 } })));
    },
    [r, We, we]
  ), Xe = oe(() => {
    var J, me;
    De.current += 1;
    for (const le of xe) {
      const Oe = le.defaultVariant || ((me = (J = le.variants) == null ? void 0 : J[0]) == null ? void 0 : me.id);
      ke(le, Oe).catch((Me) => {
        var je;
        (je = V.current) == null || je.call(V, Me instanceof Error ? Me.message : String(Me));
      });
    }
  }, [xe, ke]);
  z(() => (Xe(), () => {
    De.current += 1;
  }), [Xe, y]);
  const Qe = oe(
    (J, me) => {
      De.current += 1, ke(J, me.id).catch(
        (le) => {
          var Oe;
          return (Oe = V.current) == null ? void 0 : Oe.call(V, le instanceof Error ? le.message : String(le));
        }
      );
    },
    [ke]
  ), Tt = oe(
    (J) => {
      (K.current ? Promise.resolve(K.current(J)) : e ? en(e, J) : Promise.resolve()).catch(
        (le) => {
          var Oe;
          return (Oe = V.current) == null ? void 0 : Oe.call(V, le instanceof Error ? le.message : String(le));
        }
      );
    },
    [e]
  ), jt = oe((J) => {
    var me;
    if (de.current) {
      de.current(J);
      return;
    }
    J.openPath && ((me = q.current) == null || me.call(q, J.openPath));
  }, []), $e = oe(
    async (J, me, le, Oe) => {
      var Me, je;
      try {
        await le.perform(We, Oe), (Me = ne.current) == null || Me.call(ne, J.id, le.id);
      } catch (pe) {
        (je = V.current) == null || je.call(V, pe instanceof Error ? pe.message : String(pe));
      }
      await ke(J, me);
    },
    [We, ke]
  ), [Se, At] = w(null), [Mt, ht] = w(""), [ze, Ut] = w(!1), [Ze, ft] = w(null), He = oe(
    async (J) => {
      var le, Oe;
      if (!Se) return;
      const me = J === "approve" ? Se.approve : Se.deny;
      if (me) {
        Ut(!0), ft(null);
        try {
          const Me = { ...me.payload ?? {} };
          if (J === "deny") {
            const je = ((le = Se.deny) == null ? void 0 : le.commentField) ?? "comment", pe = Mt.trim();
            pe && (Me[je] = pe);
          }
          await Gd(We, Se.identityKey, me.command, Me), At(null), ht(""), (Oe = ne.current) == null || Oe.call(ne, "recent-messages", J), Xe();
        } catch (Me) {
          ft(Me instanceof Error ? Me.message : ee("home.review.failed"));
        } finally {
          Ut(!1);
        }
      }
    },
    [Se, Mt, We, ee, Xe]
  );
  return xe.length ? /* @__PURE__ */ u("div", { className: "nexus-chat-home", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat-home__head", children: [
      /* @__PURE__ */ s("h2", { children: ee("home.title") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: Xe, children: ee("home.refresh") })
    ] }),
    /* @__PURE__ */ s("div", { className: "nexus-chat-home__grid", children: xe.map((J) => {
      var Oe, Me, je;
      const me = wt[J.id], le = (me == null ? void 0 : me.variant) || J.defaultVariant || ((Me = (Oe = J.variants) == null ? void 0 : Oe[0]) == null ? void 0 : Me.id);
      return /* @__PURE__ */ s(rh, { label: ee(J.titleKey), children: /* @__PURE__ */ u("section", { className: "nexus-chat-home__card", "aria-label": ee(J.titleKey), children: [
        /* @__PURE__ */ u("header", { className: "nexus-chat-home__card-head", children: [
          /* @__PURE__ */ s("h3", { children: ee(J.titleKey) }),
          J.id === "notifications" ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__card-actions", children: [
            typeof _ == "boolean" ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                role: "switch",
                "aria-checked": _,
                className: `nexus-chat-home__switch${_ ? " is-on" : ""}`,
                title: ee("home.notifications.configure"),
                onClick: () => E == null ? void 0 : E(!_),
                disabled: !E,
                children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat-home__switch-knob", "aria-hidden": "true" }),
                  /* @__PURE__ */ s("span", { children: ee(
                    _ ? "home.notifications.on" : "home.notifications.off"
                  ) })
                ]
              }
            ) : null,
            P ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__iconbtn",
                title: ee("home.notifications.configure"),
                "aria-label": ee("home.notifications.configure"),
                onClick: P,
                children: /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "⚙" })
              }
            ) : null
          ] }) : null,
          (() => {
            const pe = (C == null ? void 0 : C({ widgetId: J.id, variant: le })) ?? (J.id === "workspaces" && T ? [{ id: "create", label: ee("home.workspaces.create"), onClick: T }] : []);
            return pe.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__card-actions", children: pe.map((ge) => /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__variant",
                onClick: ge.onClick,
                children: ge.label
              },
              ge.id
            )) }) : null;
          })(),
          (je = J.variants) != null && je.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__variants", role: "tablist", children: J.variants.map((pe) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": pe.id === le,
              className: `nexus-chat-home__variant${pe.id === le ? " is-on" : ""}`,
              onClick: () => Qe(J, pe),
              children: ee(pe.titleKey)
            },
            pe.id
          )) }) : null
        ] }),
        /* @__PURE__ */ s(
          ch,
          {
            def: J,
            state: me,
            label: ee,
            locale: k,
            openAgent: Tt,
            openFile: jt,
            onOpenConversation: (pe, ge) => {
              A ? A(pe, ge) : ge && Tt(ge);
            },
            onOpenWorkspace: v,
            onOpenCanvas: N,
            onOpenApps: F,
            onReview: (pe) => {
              ft(null), ht(""), At(pe);
            },
            onOpenUrl: S,
            onInstallApp: $,
            onGrant: U,
            onOpenWidget: W,
            onAction: (pe, ge) => void $e(J, le, pe, ge),
            onRetry: () => void ke(J, le)
          }
        )
      ] }) }, J.id);
    }) }),
    Se ? /* @__PURE__ */ s("div", { className: "nexus-chat-review-overlay", role: "dialog", "aria-modal": "true", "aria-label": Se.title, children: /* @__PURE__ */ u("div", { className: "nexus-chat-review", children: [
      /* @__PURE__ */ s("h3", { children: Se.title }),
      Se.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat-review__summary", children: Se.summary }) : null,
      (Te = Se.details) != null && Te.length ? /* @__PURE__ */ s("dl", { className: "nexus-chat-review__details", children: Se.details.map((J) => /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ s("dt", { children: J.label }),
        /* @__PURE__ */ s("dd", { children: J.value })
      ] }, `${J.label}:${J.value}`)) }) : null,
      Ze ? /* @__PURE__ */ s("p", { className: "nexus-chat-review__error", role: "alert", children: Ze }) : null,
      Se.deny ? /* @__PURE__ */ u("label", { className: "nexus-chat-review__comment", children: [
        /* @__PURE__ */ s("span", { children: ee("home.review.comment") }),
        /* @__PURE__ */ s(
          "textarea",
          {
            value: Mt,
            onChange: (J) => ht(J.target.value),
            rows: 3
          }
        )
      ] }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat-review__actions", children: [
        /* @__PURE__ */ s("button", { type: "button", onClick: () => At(null), disabled: ze, children: ee("home.review.cancel") }),
        Se.deny ? /* @__PURE__ */ s("button", { type: "button", onClick: () => void He("deny"), disabled: ze, children: ee("home.review.deny") }) : null,
        Se.approve ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "is-primary",
            onClick: () => void He("approve"),
            disabled: ze,
            children: ee("home.review.approve")
          }
        ) : null
      ] })
    ] }) }) : null
  ] }) : null;
}
function ch({
  def: e,
  state: t,
  label: n,
  locale: r,
  openAgent: a,
  openFile: o,
  onOpenConversation: i,
  onReview: l,
  onOpenWorkspace: c,
  onOpenCanvas: d,
  onOpenApps: m,
  onOpenUrl: f,
  onInstallApp: y,
  onGrant: k,
  onOpenWidget: b,
  onAction: g,
  onRetry: S
}) {
  var W;
  if (!(t != null && t.result))
    return /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.loading") });
  const { result: p } = t;
  if (p.status === "permission" && p.gap) {
    const I = p.gap;
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: I.message }),
      I.kind === "install_app" ? /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => y == null ? void 0 : y(I.clientId),
          disabled: !y,
          children: n("home.install")
        }
      ) : /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => k == null ? void 0 : k(I),
          disabled: !k,
          children: n("home.grant")
        }
      )
    ] });
  }
  if (p.status === "error")
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: ((W = p.error) == null ? void 0 : W.message) || n("home.empty") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: S, children: n("home.retry") })
    ] });
  const A = sh(p.data), v = (I) => {
    var _;
    return ((_ = e.itemActions) == null ? void 0 : _.call(e, I)) ?? [];
  }, N = p.stats ?? [], T = p.total !== void 0 && p.total > A.length && !!b, C = N.length || T ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__footer", children: [
    N.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__stats", children: N.map((I) => /* @__PURE__ */ u(
      "span",
      {
        className: `nexus-chat-home__stat nexus-chat-home__stat--${I.tone ?? "muted"}`,
        children: [
          /* @__PURE__ */ s("strong", { children: I.value }),
          " ",
          n(I.labelKey)
        ]
      },
      I.id
    )) }) : null,
    T ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat-home__showall",
        onClick: () => b == null ? void 0 : b(e.id),
        children: n("home.showAll")
      }
    ) : null
  ] }) : null;
  if (p.status === "empty")
    return /* @__PURE__ */ u(dt, { children: [
      /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.empty") }),
      C,
      e.id === "apps" && m ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__footer", children: /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat-home__showall",
          onClick: m,
          children: n("home.apps.installMore")
        }
      ) }) : null
    ] });
  if (e.id === "workspaces")
    return /* @__PURE__ */ u(dt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: A.map((I, _) => {
        const E = ae(I.id) || String(_), P = ae(I.kind), $ = ae(I.workspaceId), U = ae(I.fileId), M = ae(I.folderId), D = ae(I.fileName) || ae(I.title) || "canvas.md", q = I.plan === !0, K = xr(ae(I.updatedAt), r), de = () => {
          if (P === "canvas") {
            if (d && (U || M)) {
              d({
                ...U ? { fileId: U } : {},
                ...M ? { folderId: M } : {},
                workspaceId: $,
                name: D,
                mimeType: ae(I.mimeType) || "text/markdown"
              });
              return;
            }
            if (U) {
              o({
                id: U,
                name: D,
                mimeType: ae(I.mimeType) || "text/markdown"
              });
              return;
            }
          }
          $ && (c == null || c($, ae(I.title)));
        };
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
          /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: Ir(ae(I.title)) }),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__row-main",
              onClick: de,
              disabled: !$ && !U && !M,
              children: [
                /* @__PURE__ */ s("strong", { children: ae(I.title) }),
                ae(I.subtitle) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(I.subtitle) }) : null
              ]
            }
          ),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
            q ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__badge", children: "plan" }) : null,
            ae(I.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(I.identityLabel) }) : null,
            K ? /* @__PURE__ */ s("span", { children: K }) : null
          ] })
        ] }, E);
      }) }),
      C
    ] });
  if (e.id === "recent-messages")
    return /* @__PURE__ */ u(dt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: A.map((I, _) => {
        const E = ae(I.id) || String(_), P = I.review, $ = ae(I.conversationId), U = ae(I.agentId), M = typeof I.unreadCount == "number" ? I.unreadCount : void 0, D = xr(ae(I.updatedAt), r), q = () => {
          P ? l(P) : $ && i($, U);
        };
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row nexus-chat-home__recent", children: [
          /* @__PURE__ */ s(
            da,
            {
              src: ae(I.avatarUrl),
              className: "nexus-chat-home__avatar",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: Ir(ae(I.title)) })
            }
          ),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__row-main",
              onClick: q,
              disabled: !P && !$,
              children: [
                /* @__PURE__ */ s("strong", { children: ae(I.title) }),
                ae(I.subtitle) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(I.subtitle) }) : null
              ]
            }
          ),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
            ae(I.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(I.identityLabel) }) : null,
            M ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__count", children: M }) : null,
            D ? /* @__PURE__ */ s("span", { children: D }) : null,
            P ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__linkbtn",
                onClick: () => l(P),
                children: n("home.review.open")
              }
            ) : null
          ] })
        ] }, E);
      }) }),
      C
    ] });
  if (e.id === "notifications")
    return /* @__PURE__ */ u(dt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: A.map((I, _) => {
        const E = ae(I.id) || String(_), P = I.read === !0, $ = ae(I.priority), U = ae(I.sourceLabel), M = ih(U) ? void 0 : U, D = ae(I.body), q = xr(ae(I.createdAt), r), K = oh(I.tags), de = v(I).find((V) => V.id === "mark-read");
        return /* @__PURE__ */ u(
          "li",
          {
            className: `nexus-chat-home__notif${P ? "" : " is-unread"}`,
            children: [
              /* @__PURE__ */ s(
                da,
                {
                  src: ae(I.avatarUrl),
                  className: "nexus-chat-home__avatar",
                  fallback: /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: Ir(M || ae(I.title)) })
                }
              ),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-copy", children: [
                /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-title", children: [
                  $ ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat-home__priority nexus-chat-home__priority--${$.toLowerCase()}`,
                      children: $
                    }
                  ) : null,
                  /* @__PURE__ */ s("strong", { children: ae(I.title) })
                ] }),
                D ? /* @__PURE__ */ s("p", { className: "nexus-chat-home__clamp", children: D }) : null,
                K.length ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__tags", children: K.slice(0, 3).map((V) => /* @__PURE__ */ s("span", { className: "nexus-chat-home__tag", children: V }, V)) }) : null
              ] }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
                ae(I.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(I.identityLabel) }) : null,
                q ? /* @__PURE__ */ s("span", { children: q }) : null,
                !P && de ? /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat-home__linkbtn",
                    onClick: () => g(de, I),
                    children: n(de.titleKey)
                  }
                ) : null
              ] })
            ]
          },
          E
        );
      }) }),
      C
    ] });
  if (e.id === "apps")
    return /* @__PURE__ */ u(dt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: A.map((I, _) => {
        const E = ae(I.clientId) || String(_), P = ae(I.name), $ = Array.isArray(I.agents) ? I.agents : [], U = $.length ? ae($[0].id) : void 0, M = ae(I.homepageUrl), D = ae(I.logoUrl);
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__app", children: [
          /* @__PURE__ */ s(
            da,
            {
              src: D,
              className: "nexus-chat-home__logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat-home__logo nexus-chat-home__logo--fallback", children: Ir(P) })
            }
          ),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-body", children: [
            /* @__PURE__ */ s("strong", { children: P }),
            ae(I.tagline) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(I.tagline) }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-actions", children: [
            U ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => a(U),
                children: n("home.apps.chat")
              }
            ) : null,
            M ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => f == null ? void 0 : f(M),
                disabled: !f,
                children: n("home.apps.open")
              }
            ) : null
          ] })
        ] }, E);
      }) }),
      C,
      m ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__footer", children: /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat-home__showall",
          onClick: m,
          children: n("home.apps.installMore")
        }
      ) }) : null
    ] });
  const F = e.id === "recent-files";
  return /* @__PURE__ */ u(dt, { children: [
    /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: A.map((I, _) => {
      const E = ae(I.id) || ae(I.clientId) || String(_), P = ae(I.title) || ae(I.name) || ae(I.leadTitle) || E, $ = ae(I.subtitle) || ae(I.body) || ae(I.tagline), U = xr(
        ae(I.updatedAt) || ae(I.createdAt) || ae(I.dueAt),
        r
      ), M = ae(I.deepLink) || ae(I.openPath), D = ae(I.source), q = F ? ae(I.sourceName) || n(D === "data_room" ? "home.recentFiles.dataRoom" : D === "workspace" ? "home.recentFiles.workspace" : "home.recentFiles.storage") : void 0, K = v(I);
      return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat-home__row-main",
            onClick: () => {
              if (F) {
                if (ae(I.kind) === "canvas" && d) {
                  d({
                    fileId: ae(I.fileId) || E,
                    workspaceId: ae(I.workspaceId),
                    name: ae(I.name) || P,
                    mimeType: ae(I.contentType)
                  });
                  return;
                }
                const V = ae(I.url);
                o({
                  id: E,
                  name: ae(I.name) || P,
                  mimeType: ae(I.contentType),
                  url: V,
                  downloadUrl: V,
                  openPath: ae(I.openPath)
                });
                return;
              }
              M && (f == null || f(M));
            },
            disabled: !M && !F,
            children: [
              /* @__PURE__ */ s("strong", { children: P }),
              q ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__source", children: q }) : null,
              $ ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: $ }) : null
            ]
          }
        ),
        /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
          ae(I.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(I.identityLabel) }) : null,
          ae(I.status) ? /* @__PURE__ */ s("span", { children: String(I.status) }) : null,
          U ? /* @__PURE__ */ s("span", { children: U }) : null,
          K.map((V) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__linkbtn",
              onClick: () => g(V, I),
              children: n(V.titleKey)
            },
            V.id
          ))
        ] })
      ] }, E);
    }) }),
    C
  ] });
}
function da({
  src: e,
  alt: t,
  className: n,
  fallback: r
}) {
  const [a, o] = w(!1);
  return z(() => {
    o(!1);
  }, [e]), !e || a ? /* @__PURE__ */ s(dt, { children: r ?? null }) : /* @__PURE__ */ s(
    "img",
    {
      src: e,
      alt: t ?? "",
      className: n,
      loading: "lazy",
      onError: () => o(!0)
    }
  );
}
const uh = {
  ...ru,
  adminPanels: !1,
  homeDashboard: !0
};
function dh(e) {
  return { ...uh, ...e || {} };
}
function hh(e) {
  const { adminPanels: t, homeDashboard: n, ...r } = e;
  return r;
}
function el(e) {
  return Hi(
    (t) => e.subscribe(t),
    () => e.getState(),
    () => e.getState()
  );
}
function fh(e) {
  return Hi(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function mh(e) {
  const t = el(e), n = t.panels[t.activePanelIndex] || null;
  return { state: t, panel: n };
}
const ha = {
  info: (e, t) => {
    console.info(e, t);
  },
  warn: (e, t) => {
    console.warn(e, t);
  }
};
function ph(e) {
  var V;
  const t = G(null);
  t.current || (t.current = au());
  const n = t.current, r = G(su({ logger: ha })), [a, o] = w(0), [i, l] = w("disconnected"), [c, d] = w(!1), [m, f] = w(!1), y = G(!1), k = G(!1), b = () => o((ne) => ne + 1), {
    chat: g,
    client: S,
    conversationId: p,
    contactId: A,
    contactStatus: v,
    streaming: N,
    nexusUnavailable: T,
    fallbackTransport: C
  } = e;
  z(() => (d(g.hasLiveStream()), g.subscribe(() => {
    d(g.hasLiveStream());
  })), [g]);
  const F = G(e.onInboxEvent);
  F.current = e.onInboxEvent, z(() => {
    if (!(S != null && S.send)) return;
    const ne = new ou();
    return iu({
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
      onEvent: (ue) => {
        var _e;
        return (_e = F.current) == null ? void 0 : _e.call(F, ue);
      },
      onConnectionStatus: (ue) => l(ue)
    });
  }, [g, S]);
  const W = lu({
    contactStatus: v,
    activityConnectionStatus: i,
    liveStreamConnected: c
  }), I = cu({ conversationId: p, contactId: A }), _ = T || uu(C), E = du({
    hostUnavailable: _,
    presence: W,
    nexusReplyDelivered: m
  }), P = n.listForThread(I), $ = hu({
    count: P.length,
    lastError: (V = P[0]) == null ? void 0 : V.lastError,
    presence: W,
    nexusReplyDelivered: m
  }), U = oe(() => {
    f((ne) => _r(ne, { type: "nexus_reply" })), y.current = !1;
  }, []), M = oe(() => {
    let ne = !1;
    try {
      ne = g.hasLiveStream();
    } catch {
      ne = !1;
    }
    f((ue) => _r(ue, { type: "transport_failure", liveStreamConnected: ne }));
  }, [g]), D = oe(
    async (ne) => {
      if (k.current) return;
      const ue = n.listForThread(I);
      if (ue.length) {
        k.current = !0;
        try {
          if (await fu({
            items: ue,
            reason: ne,
            threadKey: I,
            metrics: r.current,
            logger: ha,
            shouldSend: (be) => n.list().some((we) => we.id === be.id),
            send: async (be) => {
              const we = await g.sendMessage(be.text, {
                conversationId: p || void 0,
                contactId: A || void 0,
                attachments: be.attachmentRefs,
                ...be.modelOverride ? { modelOverride: be.modelOverride } : {},
                ...be.reasoningEffort ? { reasoningEffort: be.reasoningEffort } : {},
                bypassFallback: !0
              });
              return we.ok && we.transport !== "fallback" && f((Ue) => _r(Ue, { type: "nexus_reply" })), we;
            },
            onSent: (be) => n.remove(be.id),
            onFailed: (be, we) => n.markError(be.id, we)
          }) === "failed") {
            let be = !1;
            try {
              be = g.hasLiveStream();
            } catch {
              be = !1;
            }
            f(
              (we) => _r(we, { type: "transport_failure", liveStreamConnected: be })
            );
          }
        } finally {
          k.current = !1, b();
        }
      }
    },
    [g, A, p, n, I]
  );
  z(() => {
    if (!(W === "online" || m)) {
      y.current = !1;
      return;
    }
    mu({
      pending: n.listForThread(I).length,
      streaming: N,
      presence: W,
      nexusReplyDelivered: m,
      flushAttempted: y.current
    }) && (y.current = !0, D("auto"));
  }, [D, m, W, n, a, N, I]);
  const q = oe(() => {
    y.current = !0, D("manual");
  }, [D]), K = oe(() => {
    const ne = n.cancelThread(I);
    if (!ne.length) {
      ha.warn("outgoing_queue_cancel_empty", { threadKey: I });
      return;
    }
    const ue = ne.map((_e) => _e.localTurnId).filter((_e) => !!_e);
    ue.length && g.discardLocalUnsentTurns(ue), r.current.record("cancelled", ne.length), b();
  }, [g, n, I]), de = oe(() => {
    r.current.record("enqueued"), b();
  }, []);
  return {
    queue: n,
    revision: a,
    queueCount: P.length,
    bannerText: $,
    // Holding for Nexus is the only reason to skip the host fallback.
    // A missing grant does not. The queue flush retries Nexus on its own.
    bypassFallback: E,
    presence: W,
    nexusReplyDelivered: m,
    threadKey: I,
    retry: q,
    cancel: K,
    noteNexusReply: U,
    noteTransportFailure: M,
    noteQueued: de
  };
}
function jr(e, t = Dt) {
  const [n, r] = w(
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
const gh = 4e3;
function Lt(e) {
  return !!e && typeof e == "object";
}
function yh(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (!Lt(n) || typeof n.token != "string" || !n.token) continue;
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
function bh(e) {
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return null;
    }
  if (!Lt(t) || typeof t.type != "string") return null;
  switch (t.type) {
    case "auth":
      if (typeof t.token != "string") return null;
      const n = yh(t.identities);
      return {
        type: "auth",
        token: t.token,
        identity: Lt(t.identity) ? t.identity : {},
        apiBaseUrl: typeof t.apiBaseUrl == "string" ? t.apiBaseUrl : void 0,
        ...n ? { identities: n } : {}
      };
    case "voiceCommand":
      return t.action !== "mute" && t.action !== "hangup" && t.action !== "expand" ? null : { type: "voiceCommand", action: t.action };
    case "theme":
      return { type: "theme", theme: Lt(t.theme) ? t.theme : {} };
    case "locale":
      return { type: "locale", locale: String(t.locale || "en") };
    case "route":
      return {
        type: "route",
        route: t.route === "scene" ? "scene" : "chat",
        params: Lt(t.params) ? t.params : void 0
      };
    case "appRoute":
      return {
        type: "appRoute",
        context: Lt(t.context) ? t.context : null
      };
    case "wakeUnlock":
      return { type: "wakeUnlock", unlocked: t.unlocked !== !1 };
    case "openContact":
      return { type: "openContact", contactId: String(t.contactId || "") };
    case "pageSitemap":
      return { type: "pageSitemap", pages: vh(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: xh(t.screen) };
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
      return Ih(t);
    default:
      return null;
  }
}
function vh(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!Lt(n)) continue;
    const r = typeof n.path == "string" ? n.path.trim() : "";
    r && t.push({
      path: r,
      title: typeof n.title == "string" ? n.title : r,
      ...typeof n.summary == "string" ? { summary: n.summary } : {}
    });
  }
  return t;
}
function _h(e) {
  if (!Lt(e)) return null;
  const t = typeof e.name == "string" ? e.name.trim() : "";
  if (!t) return null;
  const n = Lt(e.parameters) ? e.parameters : null;
  return {
    name: t,
    description: typeof e.description == "string" ? e.description : void 0,
    ...n ? {
      parameters: {
        type: typeof n.type == "string" ? n.type : "object",
        properties: Lt(n.properties) ? n.properties : {},
        ...Array.isArray(n.required) ? { required: n.required.map(String) } : {}
      }
    } : {}
  };
}
function xh(e) {
  if (!Lt(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(_h).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function Ih(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, gh);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let tl = [];
function Ga() {
  return typeof window > "u" ? tl : window.__ANX_PENDING_HOST_MSGS || [];
}
function Ya(e) {
  if (typeof window > "u") {
    tl = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function Ch(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = Ga();
  Ya([...t.filter((n) => n.type !== e.type), e]);
}
function wh() {
  const e = Ga();
  return Ya(e.filter((t) => t.type === "prefillComposer")), e;
}
function kh(e) {
  Ya(Ga().filter((t) => t.type !== e));
}
function nl(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = bh(n.data);
    r && (Ch(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of wh())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function ib(e, t) {
  const n = nl({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const Nh = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function Sh(e, t) {
  var a;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && Nh.has(r.contactType) ? r.contactId : ((a = e.selectedAgentId) == null ? void 0 : a.trim()) || "";
}
function Th(e, t) {
  var a;
  const n = Sh(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function ko(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = Th(n, e.message.contactId);
    t = !!r, r && en(e.chat, r).catch((a) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: a instanceof Error ? a.message : String(a)
      });
    });
  } finally {
    kh("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function Ah(...e) {
  const t = e.filter((n) => !!n);
  return t.length ? t.length === 1 ? t[0] : {
    schemas() {
      const n = /* @__PURE__ */ new Map();
      for (const r of t)
        for (const a of r.schemas())
          n.has(a.name) || n.set(a.name, a);
      return [...n.values()];
    },
    canExecute(n) {
      return t.some((r) => r.canExecute(n));
    },
    async execute(n, r, a) {
      const o = t.find((i) => i.canExecute(n));
      if (!o) throw new Error(`No page tool source can execute ${n}`);
      return o.execute(n, r, a ?? {});
    }
  } : null;
}
function Mh(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function Eh(e, t) {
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
function Rh(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function Ph(e, t) {
  if (t != null && t.length) {
    const n = pu(e, t), r = new Map(n.map((a, o) => [a.contactId, o]));
    return [...e].sort(
      (a, o) => (r.get(a.id) ?? 999) - (r.get(o.id) ?? 999)
    );
  }
  return [...e].sort((n, r) => {
    const a = n.unreadCount || 0, o = r.unreadCount || 0;
    return o !== a ? o - a : n.name.localeCompare(r.name, void 0, { sensitivity: "base" });
  });
}
function zt({
  src: e,
  assetId: t,
  alt: n = "",
  className: r,
  style: a,
  fallback: o = null
}) {
  const [i, l] = w(!1), [c, d] = w(() => e ? Co(e) ? null : e : null);
  return z(() => {
    if (l(!1), !e) {
      d(null);
      return;
    }
    if (!Co(e)) {
      d(e);
      return;
    }
    let m = !1, f = null;
    return d(null), Yd(e, { assetId: t }).then((y) => {
      if (m) {
        URL.revokeObjectURL(y);
        return;
      }
      f = y, d(y);
    }).catch(() => {
      m || d(e);
    }), () => {
      m = !0, f && URL.revokeObjectURL(f);
    };
  }, [e, t]), !c || i ? /* @__PURE__ */ s(dt, { children: o }) : /* @__PURE__ */ s("img", { src: c, alt: n, className: r, style: a, onError: () => l(!0) });
}
function Lh(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function Uh({
  contact: e,
  active: t,
  highlighted: n,
  onOpen: r,
  onContext: a,
  onLongPress: o
}) {
  var d, m;
  const i = ((m = (d = e.name) == null ? void 0 : d.slice(0, 1)) == null ? void 0 : m.toUpperCase()) || "?", l = G(null), c = () => {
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
        /* @__PURE__ */ s("div", { className: "nexus-chat__avatar", children: e.avatarUrl ? /* @__PURE__ */ s(zt, { src: e.avatarUrl, alt: "", fallback: i }) : i }),
        /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: e.name }),
          /* @__PURE__ */ s("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: e.type })
        ] }),
        (e.unreadCount || 0) > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__badge", children: e.unreadCount }) : null
      ]
    }
  );
}
function $h({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: a,
  slots: o,
  onActionSheet: i
}) {
  const l = Ph(t, n), c = o == null ? void 0 : o.contactRow, d = async (m) => {
    await en(e, m.id, m);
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
      Uh,
      {
        contact: m,
        active: f,
        highlighted: qa(
          {
            virtualEmployeeId: m.virtualEmployeeId,
            agentId: m.agentId,
            contactId: m.id,
            id: m.id
          },
          a
        ),
        onOpen: () => void d(m),
        onContext: (y) => {
          y.preventDefault(), i == null || i(m.id);
        },
        onLongPress: () => i == null ? void 0 : i(m.id)
      },
      m.id
    );
  }) });
}
Va.setOptions({ gfm: !0, breaks: !0 });
const Bh = "nexus-chat-markdown";
function Dh(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var a;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (a = n.parentNode) == null || a.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function Oh(e) {
  const t = Va.parse(String(e || ""), { async: !1 }), n = Ji.sanitize(t, { USE_PROFILES: { html: !0 } });
  return Dh(n);
}
function jh(e) {
  return e === "error" || e === "reverted";
}
function Fh(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function qh(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return yu(t);
}
function Hh(e) {
  const t = e.runs, n = t.filter((i) => jh(i.status)).length, r = Fh(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: a, plain: o } = gu(t);
  if (!e.expanded) {
    const i = e.streaming, l = [...t].reverse().find((d) => d.status === "running") ?? t[t.length - 1], c = l && "tool" in l && l.tool || "a tool";
    return {
      mode: i ? "working" : "summary",
      items: a.map((d) => ({ run: d, fadeLevel: 0 })),
      hiddenCount: o.length,
      errorCount: n,
      summary: i ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: i ? null : qh(t)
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
function Wh({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = bu(e.result), [a, o] = w(Date.now()), [i, l] = w(!1), [c, d] = w(null), [m, f] = w(!1);
  if (z(() => {
    if (!r || r.wakeUp) return;
    const S = window.setInterval(() => o(Date.now()), 250);
    return () => window.clearInterval(S);
  }, [r]), z(() => {
    !r || r.wakeUp || m || !t || go(r, a) && (f(!0), g());
  }, [r, a, t, m]), !zi(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ s("span", { children: "Check-back complete" }) });
  const y = vu(r, a), k = _u(r, a), b = go(r, a);
  async function g() {
    if (!(!t || i)) {
      l(!0), d(null);
      try {
        await n.triggerCheckBack(t);
      } catch (S) {
        xu(S) ? d(null) : d(S instanceof Error ? S.message : String(S));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: "Check-back" }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ s("div", { children: y && !b ? Iu(k / 1e3) : b ? "Due now" : "—" })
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
function zh({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, o] = w(!1), i = t ?? a, l = Cu(r);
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
function Vh({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = wu(e.result), [a, o] = w(""), [i, l] = w(!1), [c, d] = w(!1), [m, f] = w(!1), [y, k] = w(null);
  if (!r) return null;
  const b = async () => {
    if (!(c || m)) {
      d(!0), k(null);
      try {
        const g = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: a.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!g.ok) {
          k(g.message || "Could not mark as not applicable");
          return;
        }
        f(!0), l(!1);
      } catch (g) {
        k(g instanceof Error ? g.message : String(g));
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
          onClick: () => l((g) => !g),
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
          onChange: (g) => o(g.target.value),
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
function No(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function Kh({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [o, i] = w(() => No(a));
  z(() => {
    No(a) && i(!0);
  }, [a]);
  const l = a === "error" || a === "mode_blocked" || a === "reverted" ? "nexus-chat__tool-row--error" : a === "needs_approval" ? "nexus-chat__tool-row--approval" : "";
  if (t && zi(e.tool))
    return /* @__PURE__ */ u("div", { className: `nexus-chat__tool-row ${l}`.trim(), children: [
      /* @__PURE__ */ s("strong", { children: e.label || e.tool }),
      /* @__PURE__ */ u("span", { children: [
        " · ",
        a
      ] }),
      /* @__PURE__ */ s(Wh, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = ku(e.result), d = Nu(e), m = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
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
    Su(e) ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(zh, { ...Tu(e) }) }) : null,
    t ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(Vh, { run: e, chat: t, conversationId: n }) }) : null,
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
    d.files.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: d.files.map((f, y) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => r == null ? void 0 : r({
          id: f.fileId || `file-${f.label}-${y}`,
          name: f.label,
          mimeType: f.mimeType,
          url: f.presignedUrl,
          downloadUrl: f.presignedUrl
        }),
        children: f.label
      },
      `${f.fileId || f.label}-${y}`
    )) }) : null,
    o ? /* @__PURE__ */ u("div", { className: "nexus-chat__tool-details", children: [
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null,
      d.resultText ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: d.resultText }) : null,
      m ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: m }) : null
    ] }) : null
  ] });
}
function Gh({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: a
}) {
  const [o, i] = w(!1), l = Hh({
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
              Kh,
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
const Yh = 80, Jh = 48;
function Xh(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function Qh(e, t) {
  const n = Xh(e), r = "mimeType" in e && e.mimeType || null;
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
function Pr({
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
  onToggleAutoVoice: y,
  onOpenVoiceSettings: k,
  chunkHighlight: b = !0
}) {
  const g = G(null), S = jr(a ?? null), p = G(!0), A = G(a ?? null), v = G(null), N = G(!1);
  if (Wi(() => {
    const C = g.current;
    if (!C) return;
    const F = A.current !== (a ?? null);
    A.current = a ?? null;
    const W = v.current;
    if (!F && W) {
      const I = C.scrollHeight - W.height;
      I > 0 && (C.scrollTop += I), v.current = null, p.current = !1;
      return;
    }
    (F || p.current) && (C.scrollTop = C.scrollHeight, p.current = !0);
  }, [e, t, a]), z(() => {
    l || (N.current = !1);
  }, [l]), z(() => {
    if (!g.current || !t || !p.current) return;
    let F = 0;
    const W = () => {
      g.current && p.current && (g.current.scrollTop = g.current.scrollHeight, F = requestAnimationFrame(W));
    };
    return F = requestAnimationFrame(W), () => cancelAnimationFrame(F);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const T = () => {
    if (!c || !i || l || N.current) return;
    const C = g.current;
    N.current = !0, v.current = C ? { count: e.length, height: C.scrollHeight } : null, c();
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: g,
      className: "nexus-chat__thread",
      role: "log",
      "aria-live": "polite",
      onScroll: () => {
        const C = g.current;
        C && (p.current = C.scrollHeight - C.scrollTop - C.clientHeight <= Yh, C.scrollTop <= Jh && T());
      },
      children: [
        l ? /* @__PURE__ */ s("div", { className: "nexus-chat__load-older", style: { textAlign: "center", fontSize: 11, color: "var(--nx-chat-muted)" }, children: "Loading older messages…" }) : i && c ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__load-older nexus-chat__chip nexus-chat__chip--clickable",
            onClick: T,
            children: "Load older messages"
          }
        ) : null,
        e.map((C) => {
          var P;
          const F = C.role === "user", W = !F && t && C === e[e.length - 1] && !((P = C.text) != null && P.trim()), I = Au(C), _ = Mu(C), E = C.id === d;
          return /* @__PURE__ */ u(
            "div",
            {
              "data-turn-id": C.id,
              className: `nexus-chat__turn nexus-chat__turn--${F ? "user" : "assistant"}${W ? " nexus-chat__turn--streaming" : ""}${I ? " nexus-chat__turn--voice" : ""}${_ ? " nexus-chat__turn--chat-only" : ""}${E ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": I ? "voice" : _ ? "chat_only" : void 0,
              style: E ? { position: "relative" } : void 0,
              children: [
                E ? /* @__PURE__ */ u("div", { className: "nexus-chat__speaking-controls", children: [
                  /* @__PURE__ */ s("button", { type: "button", onClick: f, title: "Stop speaking", "aria-label": "Stop speaking", children: "⏹" }),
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
                  k ? /* @__PURE__ */ s("button", { type: "button", onClick: k, title: "Voice settings", "aria-label": "Voice settings", children: "⚙️" }) : null
                ] }) : null,
                C.senderName || I ? /* @__PURE__ */ u("div", { style: { fontSize: 11, color: "var(--nx-chat-muted)", marginBottom: 4 }, children: [
                  I ? /* @__PURE__ */ s("span", { title: "Spoken in a call", children: "🎙 " }) : null,
                  C.senderName
                ] }) : null,
                _ ? /* @__PURE__ */ s(
                  "div",
                  {
                    className: "nexus-chat__posted-from-voice",
                    style: { fontSize: 10, fontStyle: "italic", color: "var(--nx-chat-muted)", marginBottom: 2 },
                    children: "posted from voice"
                  }
                ) : null,
                C.pending ? /* @__PURE__ */ s("div", { style: { fontSize: 11, fontStyle: "italic", color: "var(--nx-chat-muted)", marginTop: 2 }, children: "transcribing…" }) : null,
                C.compaction ? /* @__PURE__ */ u("div", { className: "nexus-chat__compaction", children: [
                  "Compacted",
                  C.compaction.beforeTokens != null || C.compaction.afterTokens != null ? ` · ${C.compaction.beforeTokens ?? "?"} → ${C.compaction.afterTokens ?? "?"} tok` : "",
                  C.compaction.summary ? ` — ${C.compaction.summary}` : ""
                ] }) : null,
                C.text ? /* @__PURE__ */ s(
                  "div",
                  {
                    className: Bh,
                    dangerouslySetInnerHTML: { __html: Oh(C.text) }
                  }
                ) : null,
                (C.attachments || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: (C.attachments || []).map(($, U) => {
                  const M = Qh($, U);
                  return /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__chip nexus-chat__chip--clickable",
                      onClick: () => o == null ? void 0 : o(M),
                      children: M.name
                    },
                    `${C.id}-att-${U}`
                  );
                }) }) : null,
                (C.cards || []).map(($, U) => /* @__PURE__ */ u("article", { className: "nexus-chat__fallback-card", "data-nexus-card": $.kind || "card", children: [
                  $.title ? /* @__PURE__ */ s("strong", { children: $.title }) : null,
                  $.body ? /* @__PURE__ */ s("p", { children: $.body }) : null
                ] }, $.id || `${C.id}-card-${U}`)),
                /* @__PURE__ */ s(
                  Gh,
                  {
                    runs: C.toolEvents || [],
                    streaming: !!(t && C === e[e.length - 1] && !F),
                    chat: r,
                    conversationId: a,
                    onOpenFile: o
                  }
                ),
                E && b && S.chunk ? /* @__PURE__ */ s("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
                  length: Math.max(S.chunk.total, S.chunk.index + 1)
                }).map(($, U) => /* @__PURE__ */ s(
                  "span",
                  {
                    className: `nexus-chat__chunk-dot${U < S.chunk.index ? " is-done" : U === S.chunk.index ? " is-playing" : " is-queued"}`
                  },
                  U
                )) }) : null,
                C.deliveryStatus === "failed" && C.deliveryError ? /* @__PURE__ */ u("div", { style: { color: "#e55353", fontSize: 12, marginTop: 6 }, children: [
                  "Send failed: ",
                  C.deliveryError.message
                ] }) : null
              ]
            },
            C.id
          );
        })
      ]
    }
  );
}
function rl(e, t) {
  const n = t.trim();
  return n ? e.trim() ? /\s$/.test(e) ? `${e}${n}` : `${e} ${n}` : n : e;
}
const al = "anx.chat.dictation", sl = "anx.chat.listCollapsed", Zh = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function ef(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function ol(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function So(e) {
  return e ? ef(e).some((r) => Zh.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function tf(e) {
  const t = Ha(e || []);
  return t.find((r) => ol(r).includes("whisper")) || t[0] || null;
}
function nf(e) {
  var i, l;
  const t = e.models || [], n = Ha(t), r = ((i = e.prefs) == null ? void 0 : i.sttModelId) || "", a = n.find((c) => c.id === r || c.modelRef === r) || tf(n), o = ((l = e.prefs) == null ? void 0 : l.method) || "phone";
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
    return a && yo(a) ? { method: "model", sttModel: a, note: null } : {
      method: "phone",
      sttModel: null,
      note: e.phoneAvailable ? "No speech model is on this subscription. Using the phone microphone." : "No speech model is on this subscription."
    };
  if (e.preferWorkload && a && yo(a))
    return { method: "model", sttModel: a, note: null };
  if (e.phoneAvailable) return { method: "phone", sttModel: a, note: null };
  if (a) {
    const c = ol(a).includes("whisper");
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
function To(e) {
  try {
    const t = e.getItem(sl);
    if (t === "1") return !0;
    if (t === "0") return !1;
  } catch {
  }
  return null;
}
function rf(e, t) {
  try {
    e.setItem(sl, t ? "1" : "0");
  } catch {
  }
}
function af(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function sf(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function Ao(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function of(e) {
  try {
    const t = e.getItem(al);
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
function lf(e, t) {
  try {
    e.setItem(al, JSON.stringify(t));
  } catch {
  }
}
function cf() {
  return !1;
}
const il = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function uf(e, t) {
  return ("filename" in e && typeof e.filename == "string" ? e.filename.trim() : "") || `Attachment ${t + 1}`;
}
function Mo(e, t) {
  var o;
  const n = t == null ? void 0 : t.trim();
  if (!n) return null;
  const r = e.find((i) => i.id === n);
  if (!r || r.type !== "agent" && r.type !== "asset_agent") return null;
  const a = (r.agentId || r.id).trim();
  return a ? { agentId: a, virtualEmployeeId: ((o = r.virtualEmployeeId) == null ? void 0 : o.trim()) || null } : null;
}
function df(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && il.has(n.status)))
      return n;
  }
  return null;
}
function hf(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function ff(e, t) {
  var l, c, d, m, f, y, k;
  const n = df(e), r = !!(t != null && t.callSid && t.status && !il.has(t.status)), a = n == null ? void 0 : n.dialIn, o = ((l = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : l.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, i = ((d = a == null ? void 0 : a.accessCode) == null ? void 0 : d.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((m = n == null ? void 0 : n.toMasked) == null ? void 0 : m.trim()) || null,
    dialIn: o || i ? { phone: o, accessCode: i } : null,
    error: n ? ((f = n.errorMessage) == null ? void 0 : f.trim()) || ((y = t == null ? void 0 : t.errorMessage) == null ? void 0 : y.trim()) || null : ((k = t == null ? void 0 : t.errorMessage) == null ? void 0 : k.trim()) || hf(e)
  };
}
function Fr() {
  return window;
}
function Ma() {
  if (typeof window > "u") return !1;
  const e = Fr();
  return !!(e.SpeechRecognition || e.webkitSpeechRecognition);
}
function ll() {
  var e;
  return typeof window > "u" ? !1 : typeof ((e = Fr().ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
function qr(e) {
  var n;
  const t = (n = Fr().ReactNativeWebView) == null ? void 0 : n.postMessage;
  t && t(JSON.stringify(e));
}
function cl(e) {
  if (typeof e == "string")
    try {
      const t = JSON.parse(e);
      return t && typeof t == "object" ? t : null;
    } catch {
      return null;
    }
  return e && typeof e == "object" ? e : null;
}
function mf(e = 1500) {
  return Ma() ? Promise.resolve(!0) : ll() ? new Promise((t) => {
    let n = !1;
    const r = (i) => {
      n || (n = !0, window.removeEventListener("message", a), clearTimeout(o), t(i));
    }, a = (i) => {
      const l = cl(i.data);
      (l == null ? void 0 : l.type) === "speechAvailability" && r(l.available === !0);
    }, o = setTimeout(() => r(!1), e);
    window.addEventListener("message", a), qr({ type: "speechProbe" });
  }) : Promise.resolve(!1);
}
function pf(e) {
  const t = Fr(), n = t.SpeechRecognition || t.webkitSpeechRecognition;
  if (!n) throw new Error("Speech recognition is not available on this device.");
  const r = new n();
  r.lang = e || "en-US", r.continuous = !0, r.interimResults = !0;
  let a = "", o = null;
  return r.onresult = (i) => {
    var d, m;
    const l = [], c = i.results;
    if (c) {
      for (let f = 0; f < c.length; f++) {
        const y = (m = (d = c[f]) == null ? void 0 : d[0]) == null ? void 0 : m.transcript;
        y && l.push(y);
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
function gf(e) {
  return new Promise((t, n) => {
    let r = !1;
    const a = (l, c) => {
      r || (r = !0, window.removeEventListener("message", o), clearTimeout(i), l ? n(l) : t(c));
    }, o = (l) => {
      const c = cl(l.data);
      if (!(!c || c.type !== "speechResult" || c.requestId !== e)) {
        if (typeof c.error == "string" && c.error) {
          a(new Error(c.error), "");
          return;
        }
        a(null, typeof c.text == "string" ? c.text : "");
      }
    }, i = setTimeout(() => a(new Error("Speech recognition timed out."), ""), 2e4);
    window.addEventListener("message", o), qr({ type: "speechStart", requestId: e });
  });
}
function yf(e) {
  qr({ type: "speechStop", requestId: e });
}
function Eo(e) {
  qr({ type: "speechCancel", requestId: e });
}
function bf() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function vf(e) {
  const t = e.now ?? (() => Date.now()), { recorder: n, releaseStream: r, mimeType: a } = e, o = [], i = t();
  let l = () => {
  }, c = () => {
  };
  const d = new Promise((b, g) => {
    l = b, c = g;
  });
  let m = !1, f = !1;
  const y = (b) => {
    m || (m = !0, r(), b ? c(b) : l(new Blob(o, { type: n.mimeType || a })));
  };
  n.ondataavailable = (b) => {
    b.data.size && o.push(b.data), e.onChunk && b.data.size && b.data.arrayBuffer().then((g) => {
      var S;
      return (S = e.onChunk) == null ? void 0 : S.call(e, g);
    }).catch(() => {
    });
  }, n.onerror = () => y(new Error("Recording failed.")), n.onstop = () => y();
  const k = () => {
    if (!(f || m))
      if (f = !0, n.state !== "inactive")
        try {
          n.stop();
        } catch {
          y();
        }
      else
        y();
  };
  return {
    stop: () => (k(), d),
    cancel: k,
    elapsedMs: () => Math.max(0, t() - i)
  };
}
async function _f(e) {
  var o;
  if (typeof navigator > "u" || !((o = navigator.mediaDevices) != null && o.getUserMedia))
    throw new Wt("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new Wt("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (i) {
    throw new Wt(Eu(i));
  }
  const n = bf(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), a = vf({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((i) => i.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), a;
}
async function xf(e, t) {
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
function It(e, t) {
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
function If({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...It(t, e), children: /* @__PURE__ */ s("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function ul({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...It(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ s("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ s("path", { d: "M12 18v3.5" })
  ] });
}
function dl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...It(t, e), children: /* @__PURE__ */ s("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function Ea({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...It(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ s("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ s("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function hl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...It(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ s("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function Ro({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...It(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M12 20V4" }),
    /* @__PURE__ */ s("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function Cf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...It(t, e), children: /* @__PURE__ */ s("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function wf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...It(t, e), children: /* @__PURE__ */ s("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function kf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...It(t, e), children: /* @__PURE__ */ s("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function Nf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...It(t, e), children: /* @__PURE__ */ s("path", { d: "M12 5v14M5 12h14" }) });
}
function Sf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...It(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ s("path", { d: "m16 16 4 4" })
  ] });
}
function Tf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...It(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function Af({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...It(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "3", y: "4.5", width: "18", height: "4.5", rx: "1.2" }),
    /* @__PURE__ */ s("path", { d: "M5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18.5V9" }),
    /* @__PURE__ */ s("path", { d: "M10 13h4" })
  ] });
}
const Po = ["low", "high", "xhigh"];
function fl(e) {
  if (!(e != null && e.length)) return [...Po];
  const t = Po.filter((n) => e.includes(n));
  return t.length ? [...t] : [...e];
}
function Ar(e) {
  return e === "xhigh" ? "xHigh" : e === "none" ? "None" : e.charAt(0).toUpperCase() + e.slice(1);
}
function ml(e, t) {
  const n = fl(t);
  return e && n.includes(e) ? e : n[n.length - 1];
}
function Mf(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function Ef(e) {
  return e !== "off";
}
function Rf(e) {
  return e === "clear_queue";
}
const fa = {
  speaking: !1,
  text: null,
  turnId: null,
  agentId: null,
  audioUrl: null,
  chunk: null
};
function Pf(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function Lf(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let a = { ...fa }, o = !1, i = !1;
  const l = (b) => b ?? "__default__", c = (b) => {
    const g = { ...a, ...b };
    g.speaking === a.speaking && g.text === a.text && g.turnId === a.turnId && g.agentId === a.agentId && g.audioUrl === a.audioUrl && Pf(g.chunk, a.chunk) || (a = g, r.forEach((S) => {
      try {
        S(a);
      } catch {
      }
    }));
  };
  function d(b) {
    const g = l(b);
    let S = t.get(g);
    return S || (S = e.createController(b), t.set(g, S)), S;
  }
  function m(b, g) {
    return b.chunk ? { ...b.chunk, status: g } : null;
  }
  async function f() {
    var b, g;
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
            chunk: m(S, "playing")
          });
          try {
            const p = d(S.agentId);
            if (S.prepared && typeof p.playPrepared == "function") {
              const A = await S.prepared;
              A ? (c({ audioUrl: A.audioUrl }), await p.playPrepared(A.audioUrl)) : (await p.speak(S.text, { forceRecreate: !0 }), c({ audioUrl: ((b = p.getState) == null ? void 0 : b.call(p).audioUrl) ?? null }));
            } else
              await p.speak(S.text, { forceRecreate: !0 }), c({ audioUrl: ((g = p.getState) == null ? void 0 : g.call(p).audioUrl) ?? null });
          } catch (p) {
            console.warn("[chat] auto-speak chunk failed", p);
          }
          S.chunk && c({ chunk: m(S, "done") });
        }
      } finally {
        o = !1, n.length === 0 && c({ ...fa });
      }
    }
  }
  const y = () => {
    for (const b of t.values())
      try {
        b.cancel();
      } catch {
      }
  }, k = () => {
    var b;
    for (const g of n)
      try {
        (b = g.prepareAbort) == null || b.abort();
      } catch {
      }
  };
  return {
    speak(b, g, S = null, p = null) {
      var C;
      const A = String(b || "").trim();
      if (!A) return;
      i = !1;
      const v = l(g);
      if (!(!!S && n.some((F) => l(F.agentId) === v && F.turnId === S))) {
        for (let F = n.length - 1; F >= 0; F -= 1)
          if (l(n[F].agentId) === v) {
            try {
              (C = n[F].prepareAbort) == null || C.abort();
            } catch {
            }
            n.splice(F, 1);
          }
      }
      const T = { text: A, agentId: g, turnId: S, chunk: p };
      if (e.parallel !== !1) {
        const F = d(g);
        if (typeof F.prepare == "function") {
          const W = typeof AbortController < "u" ? new AbortController() : void 0;
          T.prepareAbort = W, T.prepared = F.prepare(A, { signal: W == null ? void 0 : W.signal }).catch(() => null);
        }
      }
      n.push(T), f();
    },
    interrupt() {
      var g;
      const b = Mf(((g = e.getInterruptPolicy) == null ? void 0 : g.call(e)) ?? "skip_current");
      Ef(b) && (y(), Rf(b) && (k(), n.length = 0));
    },
    cancel() {
      i = !0, k(), n.length = 0, y(), c({ ...fa });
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
    subscribe(b) {
      return r.add(b), b(a), () => {
        r.delete(b);
      };
    }
  };
}
const pl = "anx-chat-auto-voice";
function lb(e = !1) {
  try {
    const t = localStorage.getItem(pl);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function cb(e) {
  try {
    localStorage.setItem(pl, e ? "1" : "0");
  } catch {
  }
}
function gl(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function Uf(e) {
  const t = e.trim();
  let n = 5381;
  for (let r = 0; r < t.length; r += 1)
    n = (n << 5) + n + t.charCodeAt(r) | 0;
  return `${t.length}:${n}`;
}
function yl(e) {
  const {
    conversationId: t,
    agentId: n,
    createController: r,
    getInterruptPolicy: a,
    turns: o,
    streaming: i,
    autoVoice: l,
    enabled: c = !0,
    chunkingConfig: d = Ru,
    idleTimeoutMs: m = 15 * 60 * 1e3,
    store: f = Dt
  } = e, y = G(r);
  y.current = r;
  const k = G(a);
  k.current = a;
  const b = G(n);
  b.current = n;
  const g = G(t);
  g.current = t;
  const S = G(d);
  S.current = d;
  const p = G(null);
  p.current === null && (p.current = Lf({
    createController: (E) => y.current(E),
    getInterruptPolicy: () => {
      var E;
      return ((E = k.current) == null ? void 0 : E.call(k)) ?? "skip_current";
    },
    parallel: S.current.parallel
  }));
  const A = p.current, [v, N] = w(() => A.getState());
  z(() => A.subscribe((P) => {
    N(P);
    const $ = g.current;
    $ && (P.speaking && P.text ? f.speakingStart($, P.turnId ?? "", P.text, {
      agentId: P.agentId,
      source: "auto",
      chunk: P.chunk,
      audioUrl: P.audioUrl
    }) : f.speakingEnd($, { source: "auto" }), P.chunk && f.chunkProgress($, P.chunk, P.audioUrl));
  }), [A, f]), z(() => t ? f.subscribe((P) => {
    if (P.conversationId === t) {
      if (P.type === "cancel-speech") {
        A.cancel();
        return;
      }
      P.type === "auto-voice-toggle" && !P.enabled && A.cancel();
    }
  }) : void 0, [t, A, f]), z(() => {
    l || A.cancel();
  }, [l, A]);
  const T = G(/* @__PURE__ */ new Map()), C = G(/* @__PURE__ */ new Map());
  z(() => {
    var ne;
    if (!l || !c) return;
    const E = o[o.length - 1];
    if (!E || E.role !== "assistant" || !((ne = E.text) != null && ne.trim())) return;
    const P = E.text.trim(), $ = gl(E), U = g.current, M = Uf(P);
    if (!i && U && f.isSpoken(U, M)) return;
    const D = o.lastIndexOf(E), q = [...o.slice(0, D)].reverse().find((ue) => ue.role === "user");
    if (U && q && !f.isLocalUserTurn(U, Pu(q.text || ""))) {
      f.markSpoken(U, M);
      return;
    }
    if (U && f.isStandby(m)) {
      f.markSpoken(U, M);
      return;
    }
    let K = T.current.get($) ?? 0;
    const de = Lu(P, S.current).length;
    let V = C.current.get($) ?? 0;
    for (; ; ) {
      const ue = Uu(P, K, i, S.current);
      if (!ue) break;
      K = ue.to, T.current.set($, K);
      const _e = V;
      if (V += 1, C.current.set($, V), ue.skip) {
        U && f.chunkProgress(U, {
          index: _e,
          total: de,
          from: ue.from,
          to: ue.to,
          status: "done"
        });
        continue;
      }
      A.speak(ue.text, b.current, E.id ?? null, {
        index: _e,
        total: de,
        from: ue.from,
        to: ue.to
      });
    }
    !i && K >= P.length && U && f.markSpoken(U, M);
  }, [l, c, i, o, A, f, m]);
  const [F, W] = w(() => l && f.isStandby(m));
  z(() => {
    var M;
    const E = () => W(l && f.isStandby(m));
    E();
    const P = f.getLastLocalActivityAt();
    if (P == null) return;
    const $ = Math.max(0, P + m - Date.now()), U = setTimeout(E, $ + 1e3);
    return (M = U.unref) == null || M.call(U), () => clearTimeout(U);
  }, [f, m, o, i, l]);
  const I = oe(() => {
    A.cancel();
  }, [A]), _ = oe(() => {
    A.interrupt();
  }, [A]);
  return {
    queue: A,
    speaking: v.speaking,
    speakingText: v.text,
    speakingTurnId: v.turnId,
    cancel: I,
    interrupt: _,
    standby: F
  };
}
const $f = "Hi, this is how I sound.";
function Cr(e) {
  return e instanceof Error ? e.message : String(e ?? "");
}
function bl({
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
  const [f, y] = w(null), [k, b] = w([]), [g, S] = w([]), [p, A] = w(!1), [v, N] = w(null), [T, C] = w(""), [F, W] = w(""), [I, _] = w(!1), [E, P] = w(!1), [$, U] = w(null), [M, D] = w(null), q = G(null), K = oe(() => {
    const re = q.current;
    if (re) {
      try {
        re.pause(), re.src = "";
      } catch {
      }
      q.current = null;
    }
  }, []);
  z(() => {
    if (!e) return;
    let re = !1;
    return A(!0), N(null), U(null), D(null), (async () => {
      try {
        const [xe, Ae] = await Promise.all([
          r ? $u(n, { agentId: r, virtualAgentId: a }).catch(() => null) : Promise.resolve(null),
          Vi(n, "tts").catch(() => [])
        ]);
        if (re) return;
        y(xe), b(Ae), C((xe == null ? void 0 : xe.ttsModelId) ?? ""), W((xe == null ? void 0 : xe.ttsVoicePreset) ?? "");
      } catch (xe) {
        re || N(Cr(xe) || "Could not load voice settings.");
      } finally {
        re || A(!1);
      }
    })(), () => {
      re = !0;
    };
  }, [e, n, r, a]), z(() => {
    if (!e) return;
    const re = T || (f == null ? void 0 : f.effectiveTtsModelId) || i || "";
    if (!n || !re) {
      S([]);
      return;
    }
    let xe = !1;
    return Bu(n, { modelId: re }).then((Ae) => {
      xe || S(Ae.voices);
    }).catch(() => {
      xe || S([]);
    }), () => {
      xe = !0;
    };
  }, [e, n, T, f == null ? void 0 : f.effectiveTtsModelId, i]), z(() => K, [K, T]);
  const de = (f == null ? void 0 : f.canAdjust) !== !1 && !!r, V = !!(f != null && f.ttsModelId), ne = fe(
    () => {
      var re;
      return T || (f == null ? void 0 : f.effectiveTtsModelId) || i || ((re = k.find((xe) => xe.runnable !== !1)) == null ? void 0 : re.id) || "";
    },
    [T, f == null ? void 0 : f.effectiveTtsModelId, i, k]
  ), ue = fe(
    () => F || (T ? "" : f == null ? void 0 : f.effectiveVoicePreset) || (T ? "" : l) || "",
    [F, T, f == null ? void 0 : f.effectiveVoicePreset, l]
  ), _e = fe(() => {
    const re = g.map((Ae) => ({ id: Ae.id, title: Ae.title || Ae.id })), xe = F.trim();
    return xe && !re.some((Ae) => Ae.id === xe) && re.unshift({ id: xe, title: `${xe} (custom)` }), re;
  }, [g, F]), be = oe(async () => {
    if (!(!n || !r)) {
      _(!0), U(null), D(null);
      try {
        const re = T ? await Du(n, {
          agentId: r,
          ttsModelId: T,
          ttsVoicePreset: F.trim() || null,
          virtualAgentId: a
        }) : await bo(n, { agentId: r, virtualAgentId: a });
        y(re), C((re == null ? void 0 : re.ttsModelId) ?? ""), W((re == null ? void 0 : re.ttsVoicePreset) ?? ""), D(T ? "Voice saved." : "Reset to the agent default."), m == null || m();
      } catch (re) {
        U(Cr(re) || "Could not save voice settings.");
      } finally {
        _(!1);
      }
    }
  }, [n, r, a, T, F, m]), we = oe(async () => {
    if (!(!n || !r)) {
      _(!0), U(null), D(null);
      try {
        const re = await bo(n, { agentId: r, virtualAgentId: a });
        y(re), C(""), W(""), D("Reset to the agent default."), m == null || m();
      } catch (re) {
        U(Cr(re) || "Could not reset voice settings.");
      } finally {
        _(!1);
      }
    }
  }, [n, r, a, m]), Ue = oe(async () => {
    if (!(!n || !ne)) {
      K(), P(!0), U(null), D(null);
      try {
        const re = await Ou(
          n,
          {
            model: ne,
            text: $f,
            voice: ue || void 0,
            voiceSampleRef: T ? void 0 : c ?? void 0,
            voiceSampleTranscript: T ? void 0 : d ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!re.ok) {
          U(re.errorMessage || "The voice test failed.");
          return;
        }
        q.current = await ju(re.audioUrl);
      } catch (re) {
        U(Cr(re) || "The voice test failed.");
      } finally {
        P(!1);
      }
    }
  }, [
    n,
    ne,
    ue,
    T,
    c,
    d,
    K
  ]);
  if (!e) return null;
  const ee = k.find((re) => re.id === ne) ?? null, wt = (ee == null ? void 0 : ee.displayName) || ne || "—";
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__context-panel nexus-chat__tts-dialog",
      role: "dialog",
      "aria-label": "Voice settings",
      onClick: (re) => re.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ s("strong", { children: o ? `Voice · ${o}` : "Voice settings" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: t, "aria-label": "Close", children: "×" })
        ] }),
        p ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading voice settings…" }) : null,
        v ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: v }) : null,
        p ? null : /* @__PURE__ */ u(dt, { children: [
          /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: V ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              wt,
              ue ? ` · ${ue}` : ""
            ] }),
            !V && (f != null && f.effectiveTtsModelId) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
            !(f != null && f.effectiveTtsModelId) && !i ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "No model pinned; the subscription's first TTS model is used." }) : null
          ] }),
          de ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Override for this agent" }),
            /* @__PURE__ */ u("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ s("span", { children: "Model" }),
              /* @__PURE__ */ u(
                "select",
                {
                  className: "nexus-chat__select",
                  value: T,
                  disabled: I || !n,
                  onChange: (re) => {
                    C(re.target.value), W("");
                  },
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Use agent default" }),
                    k.map((re) => /* @__PURE__ */ s("option", { value: re.id, children: re.displayName || re.id }, re.id))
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
                  value: F,
                  disabled: I || !n || !ne,
                  onChange: (re) => W(re.target.value),
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Model default" }),
                    _e.map((re) => /* @__PURE__ */ s("option", { value: re.id, children: re.title }, re.id))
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
                  disabled: I || !n,
                  onClick: () => void be(),
                  children: I ? "Saving…" : "Save"
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: I || !n || !V,
                  onClick: () => void we(),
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
              disabled: E || !n || !ne,
              onClick: () => void Ue(),
              children: E ? "Testing…" : "Test voice"
            }
          ) }),
          $ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: $ }) : null,
          M ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: M }) : null
        ] })
      ]
    }
  ) });
}
function Lo(e) {
  return e instanceof Error ? e.message : e == null ? "" : String(e);
}
function Uo({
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
  onCancelQueue: y,
  onQueued: k,
  onNexusReply: b,
  onTransportFailure: g,
  modelOverride: S,
  reasoningEffort: p = null,
  reasoningLevels: A = null,
  onReasoningEffort: v,
  autoVoice: N = !1,
  onToggleAutoVoice: T,
  autoSpeak: C = !0,
  ttsEnabled: F = !0,
  idleTimeoutMs: W,
  speakFallback: I = null,
  chunkingConfig: _,
  voiceInterruptPolicy: E = "skip_current",
  textScaleDelta: P = 0,
  onTextScaleDelta: $,
  dictationEnabled: U = !0,
  dictationMethod: M = "phone",
  sttModelId: D = null,
  sttLive: q = !1,
  grantMissing: K = !1,
  dictationNote: de = null,
  commandClient: V,
  onOpenFile: ne,
  callsEnabled: ue = !0,
  onRegisterDraftSetter: _e
}) {
  var j, se, kt;
  const [be, we] = w(""), [Ue, ee] = w([]), [wt, re] = w(null), [xe, Ae] = w(null), [De, ot] = w("idle"), We = G(null), ke = G(null), Xe = G(null), Qe = G({
    agentId: null,
    virtualEmployeeId: null
  }), Tt = G(E);
  Tt.current = E;
  const jt = G(null), $e = G(null), Se = G(null);
  z(() => {
    if (_e)
      return _e((B) => {
        we((Y) => rl(Y, B));
      }), () => _e(null);
  }, [_e]), z(() => {
    const B = Xe.current;
    B && (B.style.height = "auto", B.style.height = `${Math.min(B.scrollHeight, 160)}px`);
  }, [be]);
  const At = fe(() => {
    if (wt == null) return [];
    const B = wt.toLowerCase();
    return t.filter((Y) => Y.name.toLowerCase().includes(B)).slice(0, 8);
  }, [t, wt]), Mt = (B) => {
    const Y = B.match(/@([^\s@[]*)$/);
    re(Y ? Y[1] : null);
  }, ht = oe(async (B = !1) => {
    var Ve;
    const Y = be.trim();
    if (!Y && !Ue.length) return;
    const ve = Fu(Y).cleanText || Y, Z = (lt, bt, nt) => {
      i.enqueue({
        threadKey: l,
        text: ve,
        attachmentRefs: Ue,
        modelOverride: S || void 0,
        reasoningEffort: p,
        localTurnId: nt,
        hold: lt,
        ...bt ? { lastError: bt } : {}
      }) && (nt && e.discardLocalUnsentTurns([nt]), we(""), ee([]), k == null || k());
    };
    if (a && !B) {
      Z("streaming");
      return;
    }
    let O;
    try {
      N && ((Ve = jt.current) == null || Ve.interrupt()), O = await e.sendMessage(ve, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: Ue.length ? Ue : void 0,
        ...S ? { modelOverride: S } : {},
        ...p ? { reasoningEffort: p } : {},
        ...m ? { bypassFallback: !0 } : {},
        ...N ? { voiceMode: !0 } : {},
        ...B ? { deliveryMode: "steer" } : {}
      });
    } catch (lt) {
      O = { ok: !1, code: "exception", message: lt instanceof Error ? lt.message : "Nexus could not be reached. Try again shortly." };
    }
    if (O.ok) {
      we(""), ee([]), O.transport !== "fallback" && (b == null || b());
      return;
    }
    if (!qu({ code: O.code, message: O.message })) return;
    const tt = O.localTurnId || Hu(e.getState().turns);
    Z("unreachable", O.message, tt), g == null || g();
  }, [
    m,
    e,
    r,
    n,
    S,
    b,
    k,
    g,
    Ue,
    p,
    i,
    a,
    be,
    l
  ]), ze = async (B) => {
    if (!(B != null && B.length)) return;
    Ae(null);
    const Y = Gu("conversation", {
      conversationId: n || void 0
    }), te = [];
    for (const ve of Array.from(B))
      try {
        const Z = await e.uploadAttachment(ve, Y);
        Z != null && Z.descriptor && te.push(Z.descriptor);
      } catch (Z) {
        Ae(Z instanceof Error ? Z.message : String(Z));
      }
    ee((ve) => [...ve, ...te]), We.current && (We.current.value = "");
  }, Ut = (B) => {
    const Y = `@[${B.name}](${B.id}) `;
    we((te) => te.replace(/@([^\s@[]*)$/, Y)), re(null);
  }, Ze = oe((B) => {
    const Y = B.trim();
    Y && we((te) => te ? `${te} ${Y}` : Y);
  }, []), ft = oe(async () => {
    if (!$e.current) {
      if (K) {
        Ae("Sign in with Nexus to chat.");
        return;
      }
      Se.current = null, Ae(null), ot("recording");
      try {
        if (M === "phone" && (Ma() || ll()))
          if (Ma()) {
            const Y = pf(typeof navigator < "u" ? navigator.language : "en-US");
            $e.current = {
              cancel: () => Y.abort(),
              finish: async (te) => {
                if (!te) {
                  Y.abort();
                  return;
                }
                const ve = Y.stop();
                Ze(ve);
                const Z = ca({
                  liveText: ve,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: Y.error()
                });
                if (Z.action === "fail") throw new Wt(Z.code);
              }
            };
          } else {
            const Y = `stt_${Date.now()}`, te = gf(Y);
            te.catch((ve) => {
              console.warn("anx.chat.dictation native speech ended", ve);
            }), $e.current = {
              cancel: () => Eo(Y),
              finish: async (ve) => {
                if (!ve) {
                  Eo(Y);
                  return;
                }
                yf(Y);
                const Z = await te;
                Ze(Z);
                const O = ca({
                  liveText: Z,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1
                });
                if (O.action === "fail") throw new Wt(O.code);
              }
            };
          }
        else {
          if (M === "phone")
            throw new Wt("speech-unavailable", { message: de });
          {
            let Y = "", te = null;
            if (q && V && D && M !== "direct") {
              const Z = await Wu(V, { modelId: D }), O = Array.isArray(Z.endpoints) ? Z.endpoints[0] : null;
              Z.token && O && (te = zu({
                wsUrl: O,
                token: Z.token,
                modelId: Z.modelId || D,
                onPartial: (tt) => {
                  Y = tt;
                },
                onFinal: (tt) => {
                  Y = `${Y} ${tt}`.trim();
                }
              }));
            }
            const ve = await _f({
              onChunk: te ? (Z) => te == null ? void 0 : te.send(Z) : void 0
            });
            $e.current = {
              cancel: () => {
                ve.cancel(), te == null || te.close();
              },
              finish: async (Z) => {
                var bt;
                if (!Z) {
                  ve.cancel(), te == null || te.close();
                  return;
                }
                const O = ve.elapsedMs(), tt = await ve.stop();
                te == null || te.close();
                const Ve = ca({
                  liveText: Y,
                  blobBytes: tt.size,
                  captureMs: O,
                  rail: M === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(V && D)
                });
                if (Ve.action === "fail")
                  throw new Wt(
                    Ve.code,
                    Ve.code === "no-speech-model" ? { message: de } : {}
                  );
                if (Ve.action === "insert") {
                  Ze(Ve.text);
                  return;
                }
                if (Ve.action === "send-audio") {
                  const nt = await xf(tt, "voice-message.webm"), mt = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [nt],
                    ...S ? { modelOverride: S } : {},
                    ...p ? { reasoningEffort: p } : {},
                    bypassFallback: !0
                  });
                  if (!mt.ok) throw new Error(mt.message || "Could not send the recording.");
                  return;
                }
                ot("working");
                let lt;
                try {
                  lt = await Vu(V, {
                    modelId: D,
                    audioBlob: tt
                  });
                } catch (nt) {
                  const mt = Lo(nt);
                  throw console.warn("anx.chat.dictation transcribe failed", mt), new Wt(Ku(nt));
                }
                if (!((bt = lt.text) != null && bt.trim())) throw new Wt("no-transcript");
                Ze(lt.text);
              }
            };
          }
        }
        const B = Se.current;
        if (B && $e.current) {
          const Y = $e.current;
          $e.current = null, await Y.finish(B === "commit"), ot("idle");
        }
      } catch (B) {
        $e.current = null, ot("idle");
        const Y = Lo(B) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", Y), Ae(Y);
      }
    }
  }, [
    Ze,
    e,
    V,
    r,
    n,
    M,
    de,
    K,
    S,
    p,
    q,
    D
  ]), He = oe(async (B) => {
    const Y = $e.current;
    if ($e.current = null, !Y) {
      Se.current = B ? "commit" : "cancel", ot("idle");
      return;
    }
    ot(B ? "working" : "idle");
    try {
      await Y.finish(B);
    } catch (te) {
      const ve = te instanceof Error ? te.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", ve), Ae(ve);
    } finally {
      ot("idle");
    }
  }, []), Te = (B) => {
    if (B.button === 0) {
      B.preventDefault();
      try {
        B.currentTarget.setPointerCapture(B.pointerId);
      } catch {
      }
      ft();
    }
  }, J = (B) => {
    if (De !== "recording" && De !== "cancel") return;
    const Y = B.currentTarget.getBoundingClientRect(), te = Ao(Y, B.clientX, B.clientY);
    ot(te ? "cancel" : "recording");
  }, me = (B) => {
    const Y = B.currentTarget.getBoundingClientRect(), te = Ao(Y, B.clientX, B.clientY);
    He(sf({ leftTarget: te }) === "commit");
  }, le = el(e), [Oe, Me] = w(!1), [je, pe] = w(!1), ge = ff(le.calls, e.getVoiceSurface()), Fe = Mo(t, r);
  Qe.current = {
    agentId: (Fe == null ? void 0 : Fe.agentId) ?? r ?? null,
    virtualEmployeeId: (Fe == null ? void 0 : Fe.virtualEmployeeId) ?? null
  };
  const nn = G(I);
  nn.current = I;
  const Et = yl({
    conversationId: n ?? null,
    agentId: (Fe == null ? void 0 : Fe.agentId) ?? r ?? null,
    createController: (B) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const Y = Qe.current, te = nn.current;
      return e.createSpeakTurn({
        agentId: B,
        virtualAgentId: (Y == null ? void 0 : Y.virtualEmployeeId) ?? null,
        fallbackModelId: (te == null ? void 0 : te.modelId) ?? null,
        fallbackVoiceId: (te == null ? void 0 : te.voiceId) ?? null,
        fallbackVoiceSampleRef: (te == null ? void 0 : te.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (te == null ? void 0 : te.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => Tt.current,
    turns: le.turns,
    streaming: !!a,
    autoVoice: N,
    enabled: C,
    idleTimeoutMs: W,
    chunkingConfig: _
  });
  jt.current = Et;
  const et = oe(
    async (B) => {
      if (Me(!1), !ue) return;
      const Y = Mo(t, r);
      if (!Y) {
        const te = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), Ae(te);
        return;
      }
      Ae(null);
      try {
        B === "browser" ? await e.startBrowserCall({
          agentId: Y.agentId,
          conversationId: n || void 0,
          virtualAgentId: Y.virtualEmployeeId
        }) : B === "phone" ? await e.createOutboundCall({
          agentId: Y.agentId,
          conversationId: n || void 0,
          virtualAgentId: Y.virtualEmployeeId
        }) : await e.prepareInboundCall(Y.agentId);
      } catch (te) {
        const ve = te instanceof Error ? te.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: B, message: ve }), Ae(ve);
      }
    },
    [ue, e, r, t, n]
  ), Le = oe(async () => {
    Me(!1);
    const B = ge.agentId, Y = ge.callSid;
    if (!(!B || !Y)) {
      Ae(null);
      try {
        await e.endCall({ agentId: B, callSid: Y });
      } catch (te) {
        const ve = te instanceof Error ? te.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: ve }), Ae(ve);
      }
    }
  }, [ge.agentId, ge.callSid, e]), ye = {
    attachments: {
      pending: Ue.map((B, Y) => ({ name: uf(B, Y) })),
      pick: () => {
        var B;
        return (B = We.current) == null ? void 0 : B.click();
      },
      remove: (B) => ee((Y) => Y.filter((te, ve) => ve !== B))
    },
    dictation: {
      phase: De,
      note: de,
      onPointerDown: Te,
      onPointerMove: J,
      onPointerUp: me,
      onPointerCancel: () => void He(!1)
    },
    call: {
      supported: !!(ue && Fe),
      active: ge.active,
      status: ge.status,
      toMasked: ge.toMasked,
      dialIn: ge.dialIn,
      start: et,
      end: Le
    },
    error: xe || ge.error
  }, it = d > 0 ? /* @__PURE__ */ u("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ s("span", { children: c || `${d} queued message${d > 1 ? "s" : ""}` }),
    /* @__PURE__ */ u("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => f == null ? void 0 : f(), children: "Retry" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => y == null ? void 0 : y(), children: "Cancel" })
    ] })
  ] }) : null, $t = /* @__PURE__ */ s(
    "input",
    {
      ref: We,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (B) => void ze(B.target.files)
    }
  );
  if (o != null && o.composer) {
    const B = o.composer;
    return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
      it,
      /* @__PURE__ */ s(
        B,
        {
          chat: e,
          text: be,
          setText: we,
          send: ht,
          streaming: a,
          controls: ye
        }
      ),
      $t
    ] });
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
    it,
    Ue.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: Ue.map((B, Y) => {
      const te = B.filename || "attachment", ve = B.kind === "entity" ? B.previewUrl || B.url || B.downloadUrl || null : B.kind === "inline" ? `data:${B.mimeType};base64,${B.dataBase64}` : null;
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => ne == null ? void 0 : ne({
            id: B.kind === "entity" ? B.ref : `pending-${Y}`,
            name: te,
            mimeType: "mimeType" in B ? B.mimeType : null,
            url: ve
          }),
          children: te
        },
        Y
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__composer-wrap", children: [
      At.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__mention-menu", role: "listbox", children: At.map((B) => /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: "nexus-chat__mention-item",
          onClick: () => Ut(B),
          children: [
            "@",
            B.name
          ]
        },
        B.id
      )) }) : null,
      De === "recording" || De === "cancel" ? /* @__PURE__ */ s("div", { className: "nexus-chat__record", role: "status", children: De === "cancel" ? "Release to cancel" : "Recording… release to insert, slide off to cancel" }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat__composer-box", children: [
        /* @__PURE__ */ s(
          "textarea",
          {
            ref: Xe,
            className: "nexus-chat__input",
            value: be,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (B) => {
              we(B.target.value), Mt(B.target.value);
            },
            onKeyDown: (B) => {
              B.key === "Enter" && !B.shiftKey && (B.preventDefault(), ht(B.metaKey || B.ctrlKey));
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
                  var B;
                  return (B = We.current) == null ? void 0 : B.click();
                },
                "aria-label": "Attach files",
                title: "Attach files",
                children: /* @__PURE__ */ s(If, {})
              }
            ),
            U ? /* @__PURE__ */ s(
              "button",
              {
                ref: ke,
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__hold${De === "recording" ? " nexus-chat__hold--recording" : ""}${De === "cancel" ? " nexus-chat__hold--cancel" : ""}`,
                "aria-label": "Hold to talk",
                title: De === "recording" ? "Recording… release to insert" : "Hold to talk",
                disabled: De === "working",
                onPointerDown: Te,
                onPointerMove: J,
                onPointerUp: me,
                onPointerCancel: () => void He(!1),
                onContextMenu: (B) => B.preventDefault(),
                children: /* @__PURE__ */ s(ul, {})
              }
            ) : null,
            ue ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${ge.active ? " is-on" : ""}`,
                "aria-label": ge.active ? "End call" : "Call",
                title: ge.active ? "End call" : "Call",
                "aria-expanded": Oe,
                disabled: !ye.call.supported && !ge.active,
                onClick: () => {
                  if (ge.active) {
                    Le();
                    return;
                  }
                  Me((B) => !B);
                },
                children: /* @__PURE__ */ s(dl, {})
              }
            ) : null,
            F ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${N ? " is-on" : ""}${Et.speaking ? " is-speaking" : ""}${N && Et.standby ? " is-standby" : ""}`,
                "aria-pressed": N ? "true" : "false",
                "aria-label": `Auto voice: ${N ? "on" : "off"}`,
                title: N ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  N && Et.cancel(), T == null || T();
                },
                children: [
                  /* @__PURE__ */ s(Ea, {}),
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
                onClick: () => pe(!0),
                children: /* @__PURE__ */ s(hl, {})
              }
            ) : null,
            $ ? /* @__PURE__ */ u(dt, { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
                  "aria-label": "Decrease chat text size",
                  title: "Decrease chat text size",
                  onClick: () => $(Math.max(-2, P - 1)),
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
                  onClick: () => $(Math.min(3, P + 1)),
                  children: "+A"
                }
              )
            ] }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__composer-bar-right", children: [
            A && A.length && v ? /* @__PURE__ */ s(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: p ?? "",
                onChange: (B) => v(B.target.value),
                children: A.map((B) => /* @__PURE__ */ s("option", { value: B, children: Ar(B) }, B))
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
                  Ae(null), e.cancelConversation({ conversationId: n }).catch((B) => Ae(B instanceof Error ? B.message : String(B)));
                },
                children: /* @__PURE__ */ s(wf, {})
              }
            ) : null,
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": a ? "Queue message" : "Send message",
                title: a ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !be.trim() && !Ue.length,
                onClick: () => void ht(),
                children: a ? /* @__PURE__ */ s(Cf, {}) : /* @__PURE__ */ s(Ro, {})
              }
            ),
            a && (be.trim() || Ue.length) ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void ht(!0),
                children: /* @__PURE__ */ s(Ro, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (j = ge.dialIn) != null && j.phone || (se = ge.dialIn) != null && se.accessCode ? /* @__PURE__ */ u("div", { className: "nexus-chat__call-detail", role: "status", children: [
        ge.dialIn.phone ? `Dial ${ge.dialIn.phone}` : "Dial in",
        ge.dialIn.accessCode ? ` · code ${ge.dialIn.accessCode}` : ""
      ] }) : null,
      ge.active && ge.toMasked ? /* @__PURE__ */ s("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${ge.toMasked}` }) : null,
      Oe && ue ? /* @__PURE__ */ u("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void et("browser"), children: "Browser call" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void et("phone"), children: "Call my phone" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void et("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    xe || ge.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: xe || ge.error }) : null,
    /* @__PURE__ */ s(
      bl,
      {
        open: je,
        onClose: () => pe(!1),
        client: V ?? null,
        agentId: (Fe == null ? void 0 : Fe.agentId) ?? r ?? null,
        virtualAgentId: (Fe == null ? void 0 : Fe.virtualEmployeeId) ?? null,
        agentName: ((kt = t.find((B) => B.id === r)) == null ? void 0 : kt.name) ?? null,
        fallbackModelId: (I == null ? void 0 : I.modelId) ?? null,
        fallbackVoiceId: (I == null ? void 0 : I.voiceId) ?? null,
        fallbackVoiceSampleRef: (I == null ? void 0 : I.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (I == null ? void 0 : I.voiceSampleTranscript) ?? null
      }
    ),
    $t
  ] });
}
var Fn = {}, Bf = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, vl = {}, Ct = {};
let Ja;
const Df = [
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
Ct.getSymbolSize = function(t) {
  if (!t) throw new Error('"version" cannot be null or undefined');
  if (t < 1 || t > 40) throw new Error('"version" should be in range from 1 to 40');
  return t * 4 + 17;
};
Ct.getSymbolTotalCodewords = function(t) {
  return Df[t];
};
Ct.getBCHDigit = function(e) {
  let t = 0;
  for (; e !== 0; )
    t++, e >>>= 1;
  return t;
};
Ct.setToSJISFunction = function(t) {
  if (typeof t != "function")
    throw new Error('"toSJISFunc" is not a valid function.');
  Ja = t;
};
Ct.isKanjiModeEnabled = function() {
  return typeof Ja < "u";
};
Ct.toSJIS = function(t) {
  return Ja(t);
};
var Hr = {};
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
})(Hr);
function _l() {
  this.buffer = [], this.length = 0;
}
_l.prototype = {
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
var Of = _l;
function qn(e) {
  if (!e || e < 1)
    throw new Error("BitMatrix size must be defined and greater than 0");
  this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e);
}
qn.prototype.set = function(e, t, n, r) {
  const a = e * this.size + t;
  this.data[a] = n, r && (this.reservedBit[a] = !0);
};
qn.prototype.get = function(e, t) {
  return this.data[e * this.size + t];
};
qn.prototype.xor = function(e, t, n) {
  this.data[e * this.size + t] ^= n;
};
qn.prototype.isReserved = function(e, t) {
  return this.reservedBit[e * this.size + t];
};
var jf = qn, xl = {};
(function(e) {
  const t = Ct.getSymbolSize;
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
})(xl);
var Il = {};
const Ff = Ct.getSymbolSize, $o = 7;
Il.getPositions = function(t) {
  const n = Ff(t);
  return [
    // top-left
    [0, 0],
    // top-right
    [n - $o, 0],
    // bottom-left
    [0, n - $o]
  ];
};
var Cl = {};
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
      for (let y = 0; y < o; y++) {
        let k = a.get(f, y);
        k === d ? l++ : (l >= 5 && (i += t.N1 + (l - 5)), d = k, l = 1), k = a.get(y, f), k === m ? c++ : (c >= 5 && (i += t.N1 + (c - 5)), m = k, c = 1);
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
})(Cl);
var Wr = {};
const Zt = Hr, wr = [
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
], kr = [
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
Wr.getBlocksCount = function(t, n) {
  switch (n) {
    case Zt.L:
      return wr[(t - 1) * 4 + 0];
    case Zt.M:
      return wr[(t - 1) * 4 + 1];
    case Zt.Q:
      return wr[(t - 1) * 4 + 2];
    case Zt.H:
      return wr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
Wr.getTotalCodewordsCount = function(t, n) {
  switch (n) {
    case Zt.L:
      return kr[(t - 1) * 4 + 0];
    case Zt.M:
      return kr[(t - 1) * 4 + 1];
    case Zt.Q:
      return kr[(t - 1) * 4 + 2];
    case Zt.H:
      return kr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
var wl = {}, zr = {};
const On = new Uint8Array(512), Lr = new Uint8Array(256);
(function() {
  let t = 1;
  for (let n = 0; n < 255; n++)
    On[n] = t, Lr[t] = n, t <<= 1, t & 256 && (t ^= 285);
  for (let n = 255; n < 512; n++)
    On[n] = On[n - 255];
})();
zr.log = function(t) {
  if (t < 1) throw new Error("log(" + t + ")");
  return Lr[t];
};
zr.exp = function(t) {
  return On[t];
};
zr.mul = function(t, n) {
  return t === 0 || n === 0 ? 0 : On[Lr[t] + Lr[n]];
};
(function(e) {
  const t = zr;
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
})(wl);
const kl = wl;
function Xa(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
Xa.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = kl.generateECPolynomial(this.degree);
};
Xa.prototype.encode = function(t) {
  if (!this.genPoly)
    throw new Error("Encoder not initialized");
  const n = new Uint8Array(t.length + this.degree);
  n.set(t);
  const r = kl.mod(n, this.genPoly), a = this.degree - r.length;
  if (a > 0) {
    const o = new Uint8Array(this.degree);
    return o.set(r, a), o;
  }
  return r;
};
var qf = Xa, Nl = {}, tn = {}, Qa = {};
Qa.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var Ot = {};
const Sl = "[0-9]+", Hf = "[A-Z $%*+\\-./:]+";
let jn = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
jn = jn.replace(/u/g, "\\u");
const Wf = "(?:(?![A-Z0-9 $%*+\\-./:]|" + jn + `)(?:.|[\r
]))+`;
Ot.KANJI = new RegExp(jn, "g");
Ot.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
Ot.BYTE = new RegExp(Wf, "g");
Ot.NUMERIC = new RegExp(Sl, "g");
Ot.ALPHANUMERIC = new RegExp(Hf, "g");
const zf = new RegExp("^" + jn + "$"), Vf = new RegExp("^" + Sl + "$"), Kf = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
Ot.testKanji = function(t) {
  return zf.test(t);
};
Ot.testNumeric = function(t) {
  return Vf.test(t);
};
Ot.testAlphanumeric = function(t) {
  return Kf.test(t);
};
(function(e) {
  const t = Qa, n = Ot;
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
})(tn);
(function(e) {
  const t = Ct, n = Wr, r = Hr, a = tn, o = Qa, i = 7973, l = t.getBCHDigit(i);
  function c(y, k, b) {
    for (let g = 1; g <= 40; g++)
      if (k <= e.getCapacity(g, b, y))
        return g;
  }
  function d(y, k) {
    return a.getCharCountIndicator(y, k) + 4;
  }
  function m(y, k) {
    let b = 0;
    return y.forEach(function(g) {
      const S = d(g.mode, k);
      b += S + g.getBitsLength();
    }), b;
  }
  function f(y, k) {
    for (let b = 1; b <= 40; b++)
      if (m(y, b) <= e.getCapacity(b, k, a.MIXED))
        return b;
  }
  e.from = function(k, b) {
    return o.isValid(k) ? parseInt(k, 10) : b;
  }, e.getCapacity = function(k, b, g) {
    if (!o.isValid(k))
      throw new Error("Invalid QR Code version");
    typeof g > "u" && (g = a.BYTE);
    const S = t.getSymbolTotalCodewords(k), p = n.getTotalCodewordsCount(k, b), A = (S - p) * 8;
    if (g === a.MIXED) return A;
    const v = A - d(g, k);
    switch (g) {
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
  }, e.getBestVersionForData = function(k, b) {
    let g;
    const S = r.from(b, r.M);
    if (Array.isArray(k)) {
      if (k.length > 1)
        return f(k, S);
      if (k.length === 0)
        return 1;
      g = k[0];
    } else
      g = k;
    return c(g.mode, g.getLength(), S);
  }, e.getEncodedBits = function(k) {
    if (!o.isValid(k) || k < 7)
      throw new Error("Invalid QR Code version");
    let b = k << 12;
    for (; t.getBCHDigit(b) - l >= 0; )
      b ^= i << t.getBCHDigit(b) - l;
    return k << 12 | b;
  };
})(Nl);
var Tl = {};
const Ra = Ct, Al = 1335, Gf = 21522, Bo = Ra.getBCHDigit(Al);
Tl.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; Ra.getBCHDigit(a) - Bo >= 0; )
    a ^= Al << Ra.getBCHDigit(a) - Bo;
  return (r << 10 | a) ^ Gf;
};
var Ml = {};
const Yf = tn;
function xn(e) {
  this.mode = Yf.NUMERIC, this.data = e.toString();
}
xn.getBitsLength = function(t) {
  return 10 * Math.floor(t / 3) + (t % 3 ? t % 3 * 3 + 1 : 0);
};
xn.prototype.getLength = function() {
  return this.data.length;
};
xn.prototype.getBitsLength = function() {
  return xn.getBitsLength(this.data.length);
};
xn.prototype.write = function(t) {
  let n, r, a;
  for (n = 0; n + 3 <= this.data.length; n += 3)
    r = this.data.substr(n, 3), a = parseInt(r, 10), t.put(a, 10);
  const o = this.data.length - n;
  o > 0 && (r = this.data.substr(n), a = parseInt(r, 10), t.put(a, o * 3 + 1));
};
var Jf = xn;
const Xf = tn, ma = [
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
function In(e) {
  this.mode = Xf.ALPHANUMERIC, this.data = e;
}
In.getBitsLength = function(t) {
  return 11 * Math.floor(t / 2) + 6 * (t % 2);
};
In.prototype.getLength = function() {
  return this.data.length;
};
In.prototype.getBitsLength = function() {
  return In.getBitsLength(this.data.length);
};
In.prototype.write = function(t) {
  let n;
  for (n = 0; n + 2 <= this.data.length; n += 2) {
    let r = ma.indexOf(this.data[n]) * 45;
    r += ma.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(ma.indexOf(this.data[n]), 6);
};
var Qf = In;
const Zf = tn;
function Cn(e) {
  this.mode = Zf.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
}
Cn.getBitsLength = function(t) {
  return t * 8;
};
Cn.prototype.getLength = function() {
  return this.data.length;
};
Cn.prototype.getBitsLength = function() {
  return Cn.getBitsLength(this.data.length);
};
Cn.prototype.write = function(e) {
  for (let t = 0, n = this.data.length; t < n; t++)
    e.put(this.data[t], 8);
};
var em = Cn;
const tm = tn, nm = Ct;
function wn(e) {
  this.mode = tm.KANJI, this.data = e;
}
wn.getBitsLength = function(t) {
  return t * 13;
};
wn.prototype.getLength = function() {
  return this.data.length;
};
wn.prototype.getBitsLength = function() {
  return wn.getBitsLength(this.data.length);
};
wn.prototype.write = function(e) {
  let t;
  for (t = 0; t < this.data.length; t++) {
    let n = nm.toSJIS(this.data[t]);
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
var rm = wn, El = { exports: {} };
(function(e) {
  var t = {
    single_source_shortest_paths: function(n, r, a) {
      var o = {}, i = {};
      i[r] = 0;
      var l = t.PriorityQueue.make();
      l.push(r, 0);
      for (var c, d, m, f, y, k, b, g, S; !l.empty(); ) {
        c = l.pop(), d = c.value, f = c.cost, y = n[d] || {};
        for (m in y)
          y.hasOwnProperty(m) && (k = y[m], b = f + k, g = i[m], S = typeof i[m] > "u", (S || g > b) && (i[m] = b, l.push(m, b), o[m] = d));
      }
      if (typeof a < "u" && typeof i[a] > "u") {
        var p = ["Could not find a path from ", r, " to ", a, "."].join("");
        throw new Error(p);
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
})(El);
var am = El.exports;
(function(e) {
  const t = tn, n = Jf, r = Qf, a = em, o = rm, i = Ot, l = Ct, c = am;
  function d(p) {
    return unescape(encodeURIComponent(p)).length;
  }
  function m(p, A, v) {
    const N = [];
    let T;
    for (; (T = p.exec(v)) !== null; )
      N.push({
        data: T[0],
        index: T.index,
        mode: A,
        length: T[0].length
      });
    return N;
  }
  function f(p) {
    const A = m(i.NUMERIC, t.NUMERIC, p), v = m(i.ALPHANUMERIC, t.ALPHANUMERIC, p);
    let N, T;
    return l.isKanjiModeEnabled() ? (N = m(i.BYTE, t.BYTE, p), T = m(i.KANJI, t.KANJI, p)) : (N = m(i.BYTE_KANJI, t.BYTE, p), T = []), A.concat(v, N, T).sort(function(F, W) {
      return F.index - W.index;
    }).map(function(F) {
      return {
        data: F.data,
        mode: F.mode,
        length: F.length
      };
    });
  }
  function y(p, A) {
    switch (A) {
      case t.NUMERIC:
        return n.getBitsLength(p);
      case t.ALPHANUMERIC:
        return r.getBitsLength(p);
      case t.KANJI:
        return o.getBitsLength(p);
      case t.BYTE:
        return a.getBitsLength(p);
    }
  }
  function k(p) {
    return p.reduce(function(A, v) {
      const N = A.length - 1 >= 0 ? A[A.length - 1] : null;
      return N && N.mode === v.mode ? (A[A.length - 1].data += v.data, A) : (A.push(v), A);
    }, []);
  }
  function b(p) {
    const A = [];
    for (let v = 0; v < p.length; v++) {
      const N = p[v];
      switch (N.mode) {
        case t.NUMERIC:
          A.push([
            N,
            { data: N.data, mode: t.ALPHANUMERIC, length: N.length },
            { data: N.data, mode: t.BYTE, length: N.length }
          ]);
          break;
        case t.ALPHANUMERIC:
          A.push([
            N,
            { data: N.data, mode: t.BYTE, length: N.length }
          ]);
          break;
        case t.KANJI:
          A.push([
            N,
            { data: N.data, mode: t.BYTE, length: d(N.data) }
          ]);
          break;
        case t.BYTE:
          A.push([
            { data: N.data, mode: t.BYTE, length: d(N.data) }
          ]);
      }
    }
    return A;
  }
  function g(p, A) {
    const v = {}, N = { start: {} };
    let T = ["start"];
    for (let C = 0; C < p.length; C++) {
      const F = p[C], W = [];
      for (let I = 0; I < F.length; I++) {
        const _ = F[I], E = "" + C + I;
        W.push(E), v[E] = { node: _, lastCount: 0 }, N[E] = {};
        for (let P = 0; P < T.length; P++) {
          const $ = T[P];
          v[$] && v[$].node.mode === _.mode ? (N[$][E] = y(v[$].lastCount + _.length, _.mode) - y(v[$].lastCount, _.mode), v[$].lastCount += _.length) : (v[$] && (v[$].lastCount = _.length), N[$][E] = y(_.length, _.mode) + 4 + t.getCharCountIndicator(_.mode, A));
        }
      }
      T = W;
    }
    for (let C = 0; C < T.length; C++)
      N[T[C]].end = 0;
    return { map: N, table: v };
  }
  function S(p, A) {
    let v;
    const N = t.getBestModeForData(p);
    if (v = t.from(A, N), v !== t.BYTE && v.bit < N.bit)
      throw new Error('"' + p + '" cannot be encoded with mode ' + t.toString(v) + `.
 Suggested mode is: ` + t.toString(N));
    switch (v === t.KANJI && !l.isKanjiModeEnabled() && (v = t.BYTE), v) {
      case t.NUMERIC:
        return new n(p);
      case t.ALPHANUMERIC:
        return new r(p);
      case t.KANJI:
        return new o(p);
      case t.BYTE:
        return new a(p);
    }
  }
  e.fromArray = function(A) {
    return A.reduce(function(v, N) {
      return typeof N == "string" ? v.push(S(N, null)) : N.data && v.push(S(N.data, N.mode)), v;
    }, []);
  }, e.fromString = function(A, v) {
    const N = f(A, l.isKanjiModeEnabled()), T = b(N), C = g(T, v), F = c.find_path(C.map, "start", "end"), W = [];
    for (let I = 1; I < F.length - 1; I++)
      W.push(C.table[F[I]].node);
    return e.fromArray(k(W));
  }, e.rawSplit = function(A) {
    return e.fromArray(
      f(A, l.isKanjiModeEnabled())
    );
  };
})(Ml);
const Vr = Ct, pa = Hr, sm = Of, om = jf, im = xl, lm = Il, Pa = Cl, La = Wr, cm = qf, Ur = Nl, um = Tl, dm = tn, ga = Ml;
function hm(e, t) {
  const n = e.size, r = lm.getPositions(t);
  for (let a = 0; a < r.length; a++) {
    const o = r[a][0], i = r[a][1];
    for (let l = -1; l <= 7; l++)
      if (!(o + l <= -1 || n <= o + l))
        for (let c = -1; c <= 7; c++)
          i + c <= -1 || n <= i + c || (l >= 0 && l <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && c >= 2 && c <= 4 ? e.set(o + l, i + c, !0, !0) : e.set(o + l, i + c, !1, !0));
  }
}
function fm(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function mm(e, t) {
  const n = im.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const a = n[r][0], o = n[r][1];
    for (let i = -2; i <= 2; i++)
      for (let l = -2; l <= 2; l++)
        i === -2 || i === 2 || l === -2 || l === 2 || i === 0 && l === 0 ? e.set(a + i, o + l, !0, !0) : e.set(a + i, o + l, !1, !0);
  }
}
function pm(e, t) {
  const n = e.size, r = Ur.getEncodedBits(t);
  let a, o, i;
  for (let l = 0; l < 18; l++)
    a = Math.floor(l / 3), o = l % 3 + n - 8 - 3, i = (r >> l & 1) === 1, e.set(a, o, i, !0), e.set(o, a, i, !0);
}
function ya(e, t, n) {
  const r = e.size, a = um.getEncodedBits(t, n);
  let o, i;
  for (o = 0; o < 15; o++)
    i = (a >> o & 1) === 1, o < 6 ? e.set(o, 8, i, !0) : o < 8 ? e.set(o + 1, 8, i, !0) : e.set(r - 15 + o, 8, i, !0), o < 8 ? e.set(8, r - o - 1, i, !0) : o < 9 ? e.set(8, 15 - o - 1 + 1, i, !0) : e.set(8, 15 - o - 1, i, !0);
  e.set(r - 8, 8, 1, !0);
}
function gm(e, t) {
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
function ym(e, t, n) {
  const r = new sm();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), dm.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const a = Vr.getSymbolTotalCodewords(e), o = La.getTotalCodewordsCount(e, t), i = (a - o) * 8;
  for (r.getLengthInBits() + 4 <= i && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const l = (i - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return bm(r, e, t);
}
function bm(e, t, n) {
  const r = Vr.getSymbolTotalCodewords(t), a = La.getTotalCodewordsCount(t, n), o = r - a, i = La.getBlocksCount(t, n), l = r % i, c = i - l, d = Math.floor(r / i), m = Math.floor(o / i), f = m + 1, y = d - m, k = new cm(y);
  let b = 0;
  const g = new Array(i), S = new Array(i);
  let p = 0;
  const A = new Uint8Array(e.buffer);
  for (let F = 0; F < i; F++) {
    const W = F < c ? m : f;
    g[F] = A.slice(b, b + W), S[F] = k.encode(g[F]), b += W, p = Math.max(p, W);
  }
  const v = new Uint8Array(r);
  let N = 0, T, C;
  for (T = 0; T < p; T++)
    for (C = 0; C < i; C++)
      T < g[C].length && (v[N++] = g[C][T]);
  for (T = 0; T < y; T++)
    for (C = 0; C < i; C++)
      v[N++] = S[C][T];
  return v;
}
function vm(e, t, n, r) {
  let a;
  if (Array.isArray(e))
    a = ga.fromArray(e);
  else if (typeof e == "string") {
    let d = t;
    if (!d) {
      const m = ga.rawSplit(e);
      d = Ur.getBestVersionForData(m, n);
    }
    a = ga.fromString(e, d || 40);
  } else
    throw new Error("Invalid data");
  const o = Ur.getBestVersionForData(a, n);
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
  const i = ym(t, n, a), l = Vr.getSymbolSize(t), c = new om(l);
  return hm(c, t), fm(c), mm(c, t), ya(c, n, 0), t >= 7 && pm(c, t), gm(c, i), isNaN(r) && (r = Pa.getBestMask(
    c,
    ya.bind(null, c, n)
  )), Pa.applyMask(r, c), ya(c, n, r), {
    modules: c,
    version: t,
    errorCorrectionLevel: n,
    maskPattern: r,
    segments: a
  };
}
vl.create = function(t, n) {
  if (typeof t > "u" || t === "")
    throw new Error("No input text");
  let r = pa.M, a, o;
  return typeof n < "u" && (r = pa.from(n.errorCorrectionLevel, pa.M), a = Ur.from(n.version), o = Pa.from(n.maskPattern), n.toSJISFunc && Vr.setToSJISFunction(n.toSJISFunc)), vm(t, a, r, o);
};
var Rl = {}, Za = {};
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
    for (let y = 0; y < d; y++)
      for (let k = 0; k < d; k++) {
        let b = (y * d + k) * 4, g = o.color.light;
        if (y >= m && k >= m && y < d - m && k < d - m) {
          const S = Math.floor((y - m) / c), p = Math.floor((k - m) / c);
          g = f[l[S * i + p] ? 1 : 0];
        }
        r[b++] = g.r, r[b++] = g.g, r[b++] = g.b, r[b] = g.a;
      }
  };
})(Za);
(function(e) {
  const t = Za;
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
    const m = t.getImageWidth(o.modules.size, c), f = d.getContext("2d"), y = f.createImageData(m, m);
    return t.qrToImageData(y.data, o, c), n(f, d, m), f.putImageData(y, 0, 0), d;
  }, e.renderToDataURL = function(o, i, l) {
    let c = l;
    typeof c > "u" && (!i || !i.getContext) && (c = i, i = void 0), c || (c = {});
    const d = e.render(o, i, c), m = c.type || "image/png", f = c.rendererOpts || {};
    return d.toDataURL(m, f.quality);
  };
})(Rl);
var Pl = {};
const _m = Za;
function Do(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function ba(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function xm(e, t, n) {
  let r = "", a = 0, o = !1, i = 0;
  for (let l = 0; l < e.length; l++) {
    const c = Math.floor(l % t), d = Math.floor(l / t);
    !c && !o && (o = !0), e[l] ? (i++, l > 0 && c > 0 && e[l - 1] || (r += o ? ba("M", c + n, 0.5 + d + n) : ba("m", a, 0), a = 0, o = !1), c + 1 < t && e[l + 1] || (r += ba("h", i), i = 0)) : a++;
  }
  return r;
}
Pl.render = function(t, n, r) {
  const a = _m.getOptions(n), o = t.modules.size, i = t.modules.data, l = o + a.margin * 2, c = a.color.light.a ? "<path " + Do(a.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", d = "<path " + Do(a.color.dark, "stroke") + ' d="' + xm(i, o, a.margin) + '"/>', m = 'viewBox="0 0 ' + l + " " + l + '"', y = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + m + ' shape-rendering="crispEdges">' + c + d + `</svg>
`;
  return typeof r == "function" && r(null, y), y;
};
const Im = Bf, Ua = vl, Ll = Rl, Cm = Pl;
function es(e, t, n, r, a) {
  const o = [].slice.call(arguments, 1), i = o.length, l = typeof o[i - 1] == "function";
  if (!l && !Im())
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
        const m = Ua.create(n, r);
        c(e(m, t, r));
      } catch (m) {
        d(m);
      }
    });
  }
  try {
    const c = Ua.create(n, r);
    a(null, e(c, t, r));
  } catch (c) {
    a(c);
  }
}
Fn.create = Ua.create;
Fn.toCanvas = es.bind(null, Ll.render);
Fn.toDataURL = es.bind(null, Ll.renderToDataURL);
Fn.toString = es.bind(null, function(e, t, n) {
  return Cm.render(e, n);
});
function wm({ presentation: e }) {
  const [t, n] = w(""), r = e.kind === "qr" ? e.url : "";
  return z(() => {
    let a = !1;
    if (n(""), !!r)
      return Fn.toDataURL(r, { margin: 1, width: 240, errorCorrectionLevel: "M" }).then((o) => {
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
function Oo({
  gate: e,
  currencyExponent: t = 2,
  busy: n = !1,
  onSelectFunding: r,
  onRenew: a,
  onByok: o,
  surface: i = "browser"
}) {
  const l = Yu(e, t), [c, d] = w(""), m = Ju({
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
    l.modalityGaps.map((y) => /* @__PURE__ */ s("p", { className: "nexus-funding-quick__gap", children: y }, y)),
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
          onChange: (y) => d(y.target.value),
          "aria-label": "Pass amount"
        }
      )
    ] }) : null,
    l.resalePrices.map((y) => /* @__PURE__ */ s("p", { className: "nexus-funding-quick__gap", children: y.label }, y.modality)),
    /* @__PURE__ */ s(wm, { presentation: m })
  ] });
}
function va(e) {
  return e && typeof e == "object" ? e : null;
}
function km(e, t) {
  if (Array.isArray(e)) return e;
  const n = va(e);
  if (!n) return [];
  for (const a of t)
    if (Array.isArray(n[a])) return n[a];
  const r = va(n.data) || va(n.responseObject);
  if (!r) return [];
  for (const a of t)
    if (Array.isArray(r[a])) return r[a];
  return [];
}
function Nm(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function Sm(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function st(e, t) {
  for (const n of t) {
    const r = e[n];
    if (typeof r == "string" && r.trim()) return r.trim();
  }
  return "";
}
function Tm(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const ub = Xu, Am = ed;
function Ul(e) {
  return Ki(e);
}
function Mm(e, t) {
  const n = st(e, [
    "oneLineSummary",
    "lastMessagePreview",
    "summary",
    "lastMessage",
    "preview",
    "lastText"
  ]);
  return n && n !== t ? n : "";
}
function yn(e) {
  var n;
  const t = e.trim().split(/\s+/).filter(Boolean);
  return t.length >= 2 ? (t[0][0] + t[1][0]).toUpperCase() : ((n = t[0]) == null ? void 0 : n.slice(0, 2).toUpperCase()) || "?";
}
function $l(e, t) {
  const n = st(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = Nm(e), a = Ul(e), o = st(e, ["parentConversationId"]) || null, i = st(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: Zu(e.ownerAttribution),
    orgId: st(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: st(e, ["roomId"]) || null,
    contactId: st(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: st(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: st(e, ["agentId"]) || null,
    title: a,
    summary: Mm(e, a),
    messageCount: _a(e, ["messageCount"]),
    avatarUrl: Fm(e),
    avatarName: st(e, ["agentName"]) || Am(e) || a,
    agentName: st(e, ["agentName"]) || null,
    kind: r,
    scope: st(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: Tm(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: _a(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: _a(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: o,
    conversationRole: i === "primary" || i === "subagent" || i === "agent_run" || i === "notifications" ? i : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: Em(e.assetPresence),
    lastModelId: st(e, ["lastModelId"]) || null,
    lastPreferredHostingType: st(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: st(e, ["lastReasoningEffort"]) || null
  };
}
function _a(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function Em(e) {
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
function Rm(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function Pm(e) {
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
function Lm(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function kn(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function Um(e, t, n = {}) {
  return t.filter(
    (a) => kn(a) && a.parentConversationId === e.conversationId
  ).filter((a) => a.streaming || a.id === n.activeRowId ? !0 : n.parentFocused ? !1 : a.unreadCount > 0).sort((a, o) => Number(o.streaming) - Number(a.streaming) || o.updatedAt - a.updatedAt);
}
function $m(e) {
  const t = new Set(
    e.filter((a) => !kn(a) && a.conversationId).map((a) => a.conversationId)
  ), n = [], r = [];
  for (const a of e) {
    if (!kn(a)) {
      n.push(a);
      continue;
    }
    a.parentConversationId && t.has(a.parentConversationId) || a.streaming && r.push(a);
  }
  return { parents: n, children: r };
}
function Bm(e, t = {}) {
  const n = (o) => o.kind === "room" || o.kind === "group" ? null : (o.contactId || o.virtualEmployeeId || o.agentId || "").trim() || null, r = /* @__PURE__ */ new Map();
  e.forEach((o, i) => {
    var d;
    if (kn(o) || o.pinned || (d = t.isActive) != null && d.call(t, o)) return;
    const l = n(o);
    if (!l) return;
    const c = r.get(l);
    (c == null || o.updatedAt > e[c].updatedAt) && r.set(l, i);
  });
  const a = new Set(r.values());
  return e.filter((o, i) => {
    var c;
    return !n(o) || kn(o) || o.pinned || (c = t.isActive) != null && c.call(t, o) ? !0 : a.has(i);
  });
}
function $a(e, t) {
  return Qu({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function Dm(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function Om(e, t) {
  const n = t == null ? void 0 : t[e.key];
  return n === "expired" || n === "error" ? n : e.expired ? "expired" : e.status === "error" ? "error" : e.status === "expired" ? "expired" : "ok";
}
function Bl(e) {
  return e === "expired" || e === "error";
}
function Dl(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => [r.virtualEmployeeId, r.agentId, r.contactId].map((o) => (o || "").trim()).filter(Boolean).includes(n)) : [];
}
function jm(e, t) {
  const n = [e.contactId, e.virtualEmployeeId, e.agentId].map((r) => (r || "").trim()).filter(Boolean);
  for (const r of n) {
    const a = t(r), o = a != null && a.id ? String(a.id).trim() : "";
    if (o) return o;
  }
  return n[0];
}
function xa(e, t) {
  const n = e[t];
  return n && typeof n == "object" && !Array.isArray(n) ? n : null;
}
function Fm(e) {
  const t = st(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = xa(e, "agent") || xa(e, "virtualEmployee") || xa(e, "contact");
  return n && st(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
}
function Ol(e, t) {
  return e.map((n) => {
    const r = t.find((l) => {
      const c = [l.id, l.virtualEmployeeId, l.agentId].map((m) => (m || "").trim()).filter(Boolean);
      return [n.contactId, n.virtualEmployeeId, n.agentId].map((m) => (m || "").trim()).filter(Boolean).some((m) => c.includes(m));
    }), a = typeof (r == null ? void 0 : r.avatarUrl) == "string" ? r.avatarUrl.trim() : "", o = typeof n.avatarUrl == "string" ? n.avatarUrl.trim() : "", i = a || o || null;
    return i === n.avatarUrl ? n : { ...n, avatarUrl: i };
  });
}
function jl(e) {
  return [...e].sort((t, n) => n.updatedAt - t.updatedAt || t.title.localeCompare(n.title));
}
const qm = "__single__";
function Hm(e, t = [], n = {}) {
  const r = [];
  for (const a of e) {
    const o = $l(a, {
      key: qm,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    o && r.push(o);
  }
  return jl(Ol(r, t));
}
function Wm({ contact: e, chat: t, client: n, onClose: r }) {
  var m, f, y;
  const [a, o] = w([]), [i, l] = w(!1);
  if (z(() => {
    e && (async () => {
      try {
        if (typeof t.history == "function") {
          const S = await t.history(e, { includeArchived: !0 });
          o(
            S.map((p) => ({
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
        const k = await n.send("anx.communicate.conversations.list", {
          contactId: e.id,
          limit: 20
        }), b = k && typeof k == "object" && "data" in k ? k.data : k, g = Array.isArray(b == null ? void 0 : b.items) ? b.items : Array.isArray(b == null ? void 0 : b.conversations) ? b.conversations : [];
        o(g);
      } catch {
        o([]);
      }
    })();
  }, [t, n, e]), !e) return null;
  const c = ((m = a.find((k) => String(k.status || "active").toLowerCase() !== "archived")) == null ? void 0 : m.conversationId) || ((f = a[0]) == null ? void 0 : f.conversationId), d = ((y = t.getState().panels[t.getState().activePanelIndex]) == null ? void 0 : y.conversationId) || t.getState().conversationId;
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
              n ? Zi(n, t, k.conversationId).then(r) : t.listMessages(k.conversationId).then((b) => {
                t.rehydrateTurns(
                  b.map((g) => ({
                    id: g.id,
                    role: String(g.role || "assistant"),
                    content: String(g.content ?? g.text ?? "")
                  })),
                  { conversationId: k.conversationId, detachStream: !0 }
                ), r();
              });
            },
            children: [
              "Open ",
              Ul(k),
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
              onClick: () => void en(t, e.id, e).then(r),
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
function Mr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Fl(e) {
  if (!e) return null;
  const t = e.embodiment;
  if (Mr(t)) return t;
  if (t === null) return null;
  const n = e.settings;
  return Mr(n) && Mr(n.embodiment) ? n.embodiment : null;
}
function zm(e) {
  if (Mr(e))
    return typeof e.lipSyncEnabled == "boolean" ? e.lipSyncEnabled : void 0;
}
function ql(e, t = "owner") {
  const n = e == null ? void 0 : e.embodimentFace;
  return n === "public" || n === "owner" ? n : t;
}
function Hl(e, t, n = {}) {
  if (!e || !t || !t.trim()) return !1;
  const r = n.enabled !== !1;
  return e.playEmbodimentInlineTags ? (e.playEmbodimentInlineTags(t, { enabled: r, source: "chat", face: n.face }), !0) : e.playInlineTags ? (e.playInlineTags(t, { enabled: r, source: "chat" }), !0) : !1;
}
function jo(e, t, n = {}) {
  return e != null && e.playEmbodimentRoutine ? (e.playEmbodimentRoutine(t, { source: "session", face: n.face }), !0) : !1;
}
function Fo(e, t) {
  if (!(e != null && e.setMood)) return !1;
  const n = typeof t == "string" ? t.trim() : "";
  return n ? (e.setMood(n, "agent", "emotion"), !0) : !1;
}
function Vm(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, a = t.now ?? (() => Date.now());
  let o = null, i, l = null, c = Number.NEGATIVE_INFINITY;
  const d = (m) => {
    Fo(e, m), o = m;
  };
  return (m) => {
    var b, g, S;
    if (!e || !m) return;
    const f = typeof m.presenceMood == "string" ? m.presenceMood.trim() : "";
    f && f !== o && d(f);
    const y = m.lastReactionBeat;
    y != null && y.cue && (l == null || y.seq > l) && (Hl(e, y.cue, { face: n, enabled: !0 }), l = y.seq, y.mood && y.mood !== o && d(y.mood), (b = t.onBeatPlayed) == null || b.call(t, y.seq));
    const k = m.phase;
    if (k !== i) {
      if (k === "listening") {
        const p = a();
        p - c >= r && (c = p, (g = e.playEmbodimentRoutine) == null || g.call(e, "onListen", { source: "companion", face: n }));
      } else if (k === "thinking")
        (S = e.playEmbodimentRoutine) == null || S.call(e, "onThink", { source: "companion", face: n });
      else if (i === "thinking" || i === "speaking") {
        const p = f || (m.defaultMood ?? "");
        p && (Fo(e, p), o = p);
      }
      i = k;
    }
  };
}
function Km(e, t) {
  const n = [];
  return e.forEach((r, a) => {
    if (r.role !== "assistant") return;
    const o = typeof r.text == "string" ? r.text : "";
    if (!o.trim()) return;
    const i = r.id != null ? String(r.id) : `idx:${a}:${o.length}`;
    t.has(i) || (t.add(i), n.push({ key: i, text: o }));
  }), n;
}
const Wl = "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm";
function Gm(e, t) {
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
  }, r = Fl(e);
  return {
    vrmUrl: n.vrmUrl || Wl,
    gestureManifestUrl: n.gestureManifestUrl || void 0,
    mood: n.mood || "neutral",
    clothes: n.clothes,
    lipSyncEnabled: n.lipSyncEnabled !== !1,
    embodiment: r ?? n.embodiment ?? null,
    validationStatus: n.validationStatus ?? e.vrmValidationStatus ?? null
  };
}
function Ym({
  presence: e,
  playbackStream: t,
  audioContext: n,
  className: r,
  style: a,
  sceneMode: o = !1,
  theme: i,
  onHostReady: l
}) {
  var N;
  const [c, d] = w(null), [m, f] = w(null), [y, k] = w(null), b = l, g = oe(
    (T) => {
      k(T), b == null || b(T);
    },
    [b]
  );
  if (z(() => {
    let T = !1;
    return import(
      /* webpackChunkName: "nexus-character-react" */
      "@nexus/character-react"
    ).then((C) => {
      T || d(C);
    }).catch((C) => {
      T || f(C instanceof Error ? C.message : "Failed to load avatar module");
    }), () => {
      T = !0;
    };
  }, []), z(() => {
    var F;
    if (!y) return;
    if (!(zm(Fl(e)) === !1 ? !1 : ((F = e == null ? void 0 : e.settings) == null ? void 0 : F.lip_sync_enabled) !== !1) || !t) {
      y.stopLipSync();
      return;
    }
    (async () => {
      var W;
      try {
        n && await ((W = y.ensureLipSync) == null ? void 0 : W.call(y, n)), await y.speakWithLipSync(t, n || void 0);
      } catch {
      }
    })();
  }, [y, t, n, (N = e == null ? void 0 : e.settings) == null ? void 0 : N.lip_sync_enabled]), m)
    return /* @__PURE__ */ u("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: [
      "Avatar unavailable: ",
      m
    ] });
  if (!c)
    return /* @__PURE__ */ s("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: "Loading 3D avatar…" });
  const S = Gm(
    e,
    c.presenceToCompanionProps
  ), p = {
    width: "100%",
    height: "100%",
    minHeight: 220,
    ...a
  }, A = c.CompanionSceneCanvas;
  if (o && A)
    return /* @__PURE__ */ s(
      A,
      {
        presence: e,
        className: r,
        style: p,
        theme: i,
        onHostReady: g
      }
    );
  const v = c.CompanionCanvas;
  return /* @__PURE__ */ s(
    v,
    {
      vrmUrl: (S == null ? void 0 : S.vrmUrl) ?? Wl,
      gestureManifestUrl: S == null ? void 0 : S.gestureManifestUrl,
      mood: (S == null ? void 0 : S.mood) ?? "neutral",
      clothes: S == null ? void 0 : S.clothes,
      lipSyncEnabled: (S == null ? void 0 : S.lipSyncEnabled) !== !1,
      embodiment: (S == null ? void 0 : S.embodiment) ?? null,
      embodimentFace: ql(e),
      validationStatus: (S == null ? void 0 : S.validationStatus) ?? null,
      className: r,
      style: p,
      theme: i,
      onHostReady: g
    }
  );
}
const Jm = "The wake word only opens a voice session. It never signs you in and never approves anything.", qo = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function Xm(e) {
  var i, l;
  if (!e)
    return {
      state: "off",
      label: qo.off,
      detail: "",
      live: !1,
      pulse: !1,
      canToggle: !1,
      unavailable: !1
    };
  const t = e.state, n = t === "unavailable", r = t === "wake_listening" && e.listening && e.micActive, a = ((i = e.phrase) == null ? void 0 : i.trim()) || "", o = ((l = e.message) == null ? void 0 : l.trim()) || (n ? "Wake-word detection is not available on this device." : t === "wake_listening" && a ? `Say “${a}” to start a call.` : t === "suspended" ? "Wake is paused while the surface is closed or the device is locked." : t === "active" ? "Wake is paused during the call." : "");
  return {
    state: t,
    label: qo[t],
    detail: o,
    live: r,
    pulse: r || t === "opening",
    canToggle: !n,
    unavailable: n
  };
}
function Qm(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function Zm(e) {
  return !!e && e.state !== "unavailable";
}
function ep(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function tp({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: a
}) {
  const [o, i] = w(!1), [l, c] = w(!1), d = Xm(e);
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
              /* @__PURE__ */ s("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: Qm(e).map((f) => /* @__PURE__ */ u("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: f.label }),
                /* @__PURE__ */ s("span", { children: f.value })
              ] }, f.label)) }),
              d.detail ? /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: d.detail }) : null,
              /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: Jm }),
              Zm(e) ? /* @__PURE__ */ s(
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
const np = Wa("nexus-chat-react");
function rp({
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
  ttsEnabled: y = !0,
  idleTimeoutMs: k,
  chunkingConfig: b,
  vrmEnabled: g = !0,
  mirrorPlayback: S = !1,
  voiceInterruptPolicy: p = "skip_current",
  presence: A,
  onPlaybackStream: v,
  onVoiceActive: N,
  view: T,
  onView: C,
  onVoiceState: F,
  onSpeakState: W,
  conversationId: I,
  autoStart: _,
  sceneMode: E = !1,
  theme: P,
  onAvatarHost: $,
  splitAxis: U = "vertical",
  initialLayout: M = "split",
  hideWakeIndicator: D = !1,
  captureEnabled: q = !0
}) {
  const K = jr(I ?? null), de = I ? K.autoVoice : d, V = oe(() => {
    if (I) {
      Dt.setAutoVoice(I, !de);
      return;
    }
    m == null || m();
  }, [I, de, m]), ne = fe(
    () => td({ layout: M, splitRatio: 0.45 }),
    [M]
  ), [ue, _e] = w(ne.get()), [be, we] = w(
    M === "transcript" ? "transcript" : "avatar"
  ), Ue = G(!1), [ee, wt] = w(() => e.getVoiceSurface()), [re, xe] = w(null), [Ae, De] = w(null);
  z(() => ne.subscribe(_e), [ne]), z(
    () => e.subscribe(() => {
      wt(e.getVoiceSurface());
    }),
    [e]
  );
  const [ot, We] = w(null);
  z(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const H = e.subscribeWakeState(We);
    return We(e.getWakeState()), H;
  }, [e]), z(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), z(() => {
    const H = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(H);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const ke = A || (t ? np.get(t.id) || nd(t) : null);
  z(() => {
    if (typeof e.configureWake != "function") return;
    const H = ep(ke);
    e.configureWake(H ?? null);
  }, [e, ke == null ? void 0 : ke.wakeWord]);
  const Xe = G(null), Qe = G(/* @__PURE__ */ new Set()), [Tt, jt] = w(0), $e = ql(ke), Se = G(
    null
  ), At = oe(
    (H) => {
      Xe.current = H, Se.current = H ? Vm(H, { face: $e }) : null, jt((ie) => ie + 1), $ == null || $(H);
    },
    [$, $e]
  );
  z(() => {
    const H = Xe.current;
    if (!H) return;
    const ie = Km(n, Qe.current);
    for (const Ie of ie)
      Hl(H, Ie.text, { face: $e, profile: ke == null ? void 0 : ke.embodiment });
  }, [n, Tt, $e, ke == null ? void 0 : ke.embodiment]);
  const Mt = fh(e);
  z(() => {
    var H;
    (H = Se.current) == null || H.call(Se, Mt);
  }, [Mt, Tt]), z(() => {
    var H;
    (H = e.setCompanionDefaultMood) == null || H.call(e, (ke == null ? void 0 : ke.defaultMood) ?? null);
  }, [e, ke == null ? void 0 : ke.defaultMood]);
  const ht = G(!1);
  z(() => {
    const H = Xe.current;
    if (!H) return;
    const ie = ee.status === "live" || ee.status === "connecting";
    ie && !ht.current ? jo(H, "greeting", { face: $e }) : !ie && ht.current && jo(H, "farewell", { face: $e }), ht.current = ie;
  }, [ee.status, Tt, $e]);
  const ze = oe(
    (H, ie) => {
      xe(H), De(ie.audioContext ?? null), v == null || v(H, ie);
    },
    [v]
  ), Ut = G(ze);
  Ut.current = ze;
  const Ze = G("");
  Ze.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", z(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((H, ie) => {
        ze(H, {
          agentId: ie.agentId,
          conversationId: ie.conversationId,
          source: "webrtc"
        });
      });
  }, [e, ze]);
  const [ft, He] = w(null), [Te, J] = w({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [me, le] = w(!1), [Oe, Me] = w(null), je = G(null), pe = G(null), ge = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  z(() => {
    const H = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      pe.current = null;
      return;
    }
    const ie = e.createSpeakTurn({
      agentId: H,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (Ee, gt) => {
        ze(Ee, {
          agentId: H,
          conversationId: e.getState().conversationId,
          audioContext: gt,
          source: "tts"
        });
      }
    });
    pe.current = ie;
    const Ie = ie.subscribe(J);
    return () => {
      Ie(), ie.dispose(), pe.current === ie && (pe.current = null);
    };
  }, [e, ge, ze]);
  const Fe = Te.phase === "processing" || Te.phase === "playing";
  z(() => {
    Te.phase === "playing" || Te.phase === "processing" || je.current !== null && (je.current = null, Me(null));
  }, [Te.phase]);
  const nn = G({
    agentId: null,
    ve: null
  });
  nn.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const Et = G(p);
  Et.current = p;
  const et = yl({
    conversationId: I ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (H) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const ie = nn.current;
      return e.createSpeakTurn({
        agentId: H,
        virtualAgentId: (ie == null ? void 0 : ie.ve) ?? null,
        fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
        fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
        fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
        // Auto-spoken replies must drive the avatar's lip-sync too — the
        // manual Speak button already did, but the auto-voice path did not.
        // Scope to the bound agent so a second agent's stream cannot animate
        // this avatar.
        onPlaybackStream: (Ie, Ee) => {
          const gt = Ze.current;
          gt && H && H !== gt || Ut.current(Ie, {
            agentId: H ?? gt,
            conversationId: e.getState().conversationId,
            audioContext: Ee,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => Et.current,
    turns: n,
    streaming: !!r,
    autoVoice: de,
    enabled: f,
    idleTimeoutMs: k,
    chunkingConfig: b
  }), Le = G(null);
  z(() => {
    const H = [...n].reverse().find((Ie) => Ie.role === "user"), ie = H ? gl({ ...H, role: "user" }) : null;
    if (ie && ie !== Le.current) {
      const Ie = Le.current !== null;
      Le.current = ie, Ie && et.interrupt();
    }
  }, [n, et]);
  const ye = oe(async () => {
    var Ie;
    if (!q) {
      He("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      He("Open an agent conversation before starting a call.");
      return;
    }
    He(null);
    const H = t.agentId || t.id, ie = e.getState().conversationId;
    N == null || N(!0), ne.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: H,
        conversationId: ie,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const Ee = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      Ee && ze(Ee, { agentId: H, conversationId: ie, source: "webrtc" });
    } catch {
      He("The call could not start. Speaking the last reply instead."), N == null || N(!1), ne.set({ active: !1 });
      const Ee = [...n].reverse().find((_t) => {
        var Ke;
        return _t.role === "assistant" && ((Ke = _t.text) == null ? void 0 : Ke.trim());
      }), gt = ((Ie = Ee == null ? void 0 : Ee.text) == null ? void 0 : Ie.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: H,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Ke, Pt) => {
          ze(Ke, {
            agentId: H,
            conversationId: ie,
            audioContext: Pt,
            source: "tts"
          }), N == null || N(!!Ke), ne.set({ active: !!Ke });
        }
      }).speak(gt) : o && rd({
        client: o,
        agentId: H,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Ke, Pt) => {
          ze(Ke, {
            agentId: H,
            conversationId: ie,
            audioContext: Pt,
            source: "tts"
          });
        }
      }).speak(gt);
    }
  }, [e, o, t, ze, N, n, ne, q]), it = G(!1);
  z(() => {
    !_ || it.current || q && (it.current = !0, ye());
  }, [_, ye, q]), z(() => {
    if (q) return;
    const H = ee.callSid;
    if (!H) return;
    const ie = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    ie && e.endCall({ agentId: ie, callSid: H });
  }, [q, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, ee.callSid]), z(() => {
    const H = (ie) => {
      const Ie = ie.data;
      if (!(!Ie || Ie.type !== "voiceCommand") && (Ie.action === "mute" && e.toggleMute(), Ie.action === "expand" && (C == null || C("transcript")), Ie.action === "hangup")) {
        const Ee = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        ee.callSid && e.endCall({ agentId: Ee, callSid: ee.callSid }), N == null || N(!1), C == null || C("background");
      }
    };
    return window.addEventListener("message", H), () => window.removeEventListener("message", H);
  }, [e, t, C, N, ee.callSid]);
  const $t = G(F);
  $t.current = F;
  const j = G(N);
  j.current = N;
  const se = G(null);
  z(() => {
    var _t, Ke;
    const H = ee.status === "live" || ee.status === "connecting", ie = ft || ee.errorMessage || null, Ie = !!ee.muted, Ee = `${H}|${Ie}|${ee.status}|${ie ?? ""}`;
    Ee !== se.current && (se.current = Ee, (_t = $t.current) == null || _t.call($t, { active: H, muted: Ie, status: ee.status, errorMessage: ie }), (Ke = j.current) == null || Ke.call(j, H)), ne.get().active !== H && ne.set({ active: H });
  }, [ft, ee.errorMessage, ee.muted, ee.status, ne]);
  const kt = G(W);
  kt.current = W;
  const B = G(null), Y = Te.phase === "playing" || Te.phase === "processing", te = Y || et.speaking, ve = Y ? Te.text : et.speakingText, Z = Y ? Oe : et.speakingTurnId, O = Y ? Te.phase : et.speaking ? "playing" : "idle";
  z(() => {
    if (!S || !I || te) return;
    const H = K.audioUrl;
    if (!H) return;
    let ie = !1, Ie = null, Ee = null;
    return (async () => {
      try {
        const gt = globalThis, _t = gt.AudioContext ?? gt.webkitAudioContext;
        if (!_t) return;
        Ee = new _t(), Ie = new Audio(H), Ie.muted = !0;
        const Ke = Ee.createMediaElementSource(Ie), Pt = Ee.createMediaStreamDestination();
        if (Ke.connect(Pt), Ke.connect(Ee.destination), await Ie.play(), ie) return;
        xe(Pt.stream), De(Ee);
      } catch {
      }
    })(), () => {
      ie = !0;
      try {
        Ie == null || Ie.pause();
      } catch {
      }
      try {
        Ee == null || Ee.close();
      } catch {
      }
      xe(null), De(null);
    };
  }, [S, I, te, K.audioUrl]), z(() => {
    var ie;
    const H = `${te}|${O}|${ve ?? ""}|${Z ?? ""}`;
    H !== B.current && (B.current = H, (ie = kt.current) == null || ie.call(kt, {
      speaking: te,
      text: ve,
      turnId: Z,
      phase: O
    }), I && (Y && Z ? Dt.speakingStart(I, Z, Te.text ?? "", {
      agentId: Ze.current || null,
      source: "manual"
    }) : Y || Dt.speakingEnd(I, { source: "manual" })));
  }, [te, O, ve, Z, I, Y, Te.text]), z(() => I ? Dt.subscribe((ie) => {
    var Ie;
    ie.type !== "cancel-speech" || ie.conversationId !== I || (Ie = pe.current) == null || Ie.cancel();
  }) : void 0, [I]), z(() => {
    const H = (Ie) => {
      if (!Ue.current) return;
      const Ee = U === "horizontal" ? Math.min(75, Math.max(25, Ie.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, Ie.clientY / window.innerHeight * 100));
      ne.set({ splitRatio: Ee / 100, layout: "split" });
    }, ie = () => {
      Ue.current = !1;
    };
    return window.addEventListener("mousemove", H), window.addEventListener("mouseup", ie), () => {
      window.removeEventListener("mousemove", H), window.removeEventListener("mouseup", ie);
    };
  }, [ne, U]);
  const tt = (H) => ne.set({ layout: H }), Ve = T ?? be, lt = (H) => {
    we(H), C == null || C(H), H === "transcript" ? tt("transcript") : H === "avatar" ? tt("avatar") : C || tt("avatar");
  }, bt = ue.layout === "avatar" || ue.layout === "split", nt = /* @__PURE__ */ s("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: i || (g && bt ? /* @__PURE__ */ s(
    Ym,
    {
      presence: ke,
      playbackStream: re,
      audioContext: Ae,
      sceneMode: E,
      theme: P,
      onHostReady: At
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ s(
    zt,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), mt = ee.status === "live" || ee.status === "paused" || ee.status === "connecting", pt = [...n].reverse().find((H) => {
    var ie;
    return H.role === "assistant" && ((ie = H.text) == null ? void 0 : ie.trim());
  }), Hn = typeof e.createSpeakTurn == "function", Nn = !!(pt != null && pt.text) && Hn, dn = Te.phase === "needs_setup" ? {
    message: Te.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : Te.phase === "error" ? { message: Te.errorMessage || "Voice playback failed.", cta: null } : null, rn = /* @__PURE__ */ s(
    "div",
    {
      className: `nexus-chat__voice-status${dn ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: dn ? /* @__PURE__ */ u(dt, { children: [
        /* @__PURE__ */ s("span", { children: dn.message }),
        dn.cta === "setup" ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__icon-btn nexus-chat__icon-btn--label",
            style: { marginLeft: 8 },
            onClick: () => c == null ? void 0 : c(),
            children: "Set up voice"
          }
        ) : null
      ] }) : ft || ee.errorMessage || `Status: ${ee.status}`
    }
  ), Vt = /* @__PURE__ */ u("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !D && ot ? /* @__PURE__ */ s(
      tp,
      {
        snapshot: ot,
        onOptIn: () => {
          var H;
          (H = e.optInWake) == null || H.call(e);
        },
        onOptOut: () => {
          var H;
          return (H = e.optOutWake) == null ? void 0 : H.call(e);
        }
      }
    ) : null,
    [
      ["background", "Background"],
      ["transcript", "Transcript"],
      ["avatar", "Avatar"]
    ].map(([H, ie]) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Ve === H ? " is-on" : ""}`,
        "aria-pressed": Ve === H,
        title: ie,
        onClick: () => lt(H),
        children: ie
      },
      H
    )),
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: ee.status === "live" || ee.status === "connecting",
        title: q ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void ye(),
        children: [
          /* @__PURE__ */ s(dl, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: ee.status === "live" ? "Connected" : ee.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    y ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${Te.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !Nn && !Fe,
        "aria-pressed": Te.phase === "playing",
        title: Fe ? "Stop speaking" : Te.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const H = pe.current;
          if (Fe) {
            H == null || H.cancel(), He(null);
            return;
          }
          if (!(pt != null && pt.text) || !H) {
            He(
              Hn ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          He(null), je.current = pt.id, Me(pt.id), H.speak(pt.text);
        },
        children: [
          /* @__PURE__ */ s(Ea, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: Te.phase === "playing" ? "Stop" : Te.phase === "processing" ? "Preparing…" : Te.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    y ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${de ? " is-on" : ""}${et.speaking ? " is-speaking" : ""}${de && et.standby ? " is-standby" : ""}`,
        "aria-pressed": de,
        title: de ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          de && et.cancel(), V();
        },
        children: [
          /* @__PURE__ */ s(Ea, {}),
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
        onClick: () => le(!0),
        children: /* @__PURE__ */ s(hl, {})
      }
    ) : null,
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${ee.muted ? " is-on" : ""}`,
        "aria-disabled": !mt,
        "aria-pressed": !!ee.muted,
        title: ee.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!mt) {
            He("No live call to mute.");
            return;
          }
          He(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ s(ul, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: ee.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${ee.paused ? " is-on" : ""}`,
        "aria-disabled": !mt,
        "aria-pressed": !!ee.paused,
        title: ee.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!mt) {
            He("No live call to pause.");
            return;
          }
          He(null), e.pauseOrResumeCall();
        },
        children: ee.paused ? "Resume" : "Pause"
      }
    ),
    ee.callSid ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
        title: "End call",
        onClick: () => void e.endCall({ agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", callSid: ee.callSid }),
        children: "End"
      }
    ) : null,
    /* @__PURE__ */ s(
      bl,
      {
        open: me,
        onClose: () => le(!1),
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
        ee.status
      ] }),
      bt ? /* @__PURE__ */ s("div", { style: { width: "100%", height: 160 }, children: nt }) : null,
      Vt
    ] });
  const Rt = ve ?? K.text, vt = (te || K.speaking) && Rt ? /* @__PURE__ */ s("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: Rt }) : null, Ft = {
    speakingTurnId: Z,
    autoVoice: de,
    onCancelSpeak: () => {
      var H;
      (H = pe.current) == null || H.cancel(), et.cancel();
    },
    onToggleAutoVoice: V,
    onOpenVoiceSettings: c
  };
  if (ue.layout === "avatar")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      nt,
      vt,
      Vt,
      rn
    ] }) });
  if (ue.layout === "transcript")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", children: [
      Vt,
      /* @__PURE__ */ s(Pr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...Ft })
    ] }) });
  const hn = Math.round(ue.splitRatio * 100);
  return /* @__PURE__ */ u(
    "div",
    {
      className: `nexus-chat__voice${U === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${hn}%` },
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          nt,
          vt,
          Vt,
          rn
        ] }),
        /* @__PURE__ */ s(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              Ue.current = !0;
            },
            "aria-hidden": !0
          }
        ),
        /* @__PURE__ */ s("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ s(Pr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...Ft }) })
      ]
    }
  );
}
function ap({ chat: e }) {
  var A;
  const [t, n] = w([]), [r, a] = w(null), [o, i] = w(""), [l, c] = w(""), [d, m] = w(""), [f, y] = w(""), [k, b] = w(null), g = oe(async () => {
    const v = await e.listRooms();
    n(v);
  }, [e]);
  z(() => {
    g();
  }, [g]);
  const S = async () => {
    const { roomId: v } = await e.createRoom({
      title: o.trim() || "New room",
      type: "group"
    });
    i(""), await g();
    const N = await e.getRoom(v);
    a(N);
  }, p = async (v) => {
    const N = await e.getRoom(v.id);
    a(N), await e.streamInit({ roomId: v.id });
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
          onChange: (v) => i(v.target.value)
        }
      ),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: () => void S(), children: "Create" })
    ] }),
    t.map((v) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__contact",
        onClick: () => void p(v),
        children: /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: Ki(v) }),
          /* @__PURE__ */ u("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: [
            v.type || "group",
            " · ",
            v.participantCount ?? "?",
            " members"
          ] })
        ] })
      },
      v.id
    )),
    r ? /* @__PURE__ */ u("div", { style: { marginTop: 12, fontSize: 13, borderTop: "1px solid var(--nx-chat-border)", paddingTop: 12 }, children: [
      /* @__PURE__ */ s("strong", { children: r.title }),
      /* @__PURE__ */ u("div", { style: { marginTop: 6, color: "var(--nx-chat-muted)" }, children: [
        ((A = r.participants) == null ? void 0 : A.length) ?? 0,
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
            onClick: () => void e.createRoomInvite({ roomId: r.id }).then((v) => c(v.inviteCode)),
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
            onChange: (v) => y(v.target.value)
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const v = f.trim();
              v && e.sendMessage(v, { roomId: r.id }).then((N) => {
                N.ok ? (y(""), b(null)) : b(N.message || "Send failed");
              }).catch((N) => {
                b(N instanceof Error ? N.message : "Send failed");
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
            onChange: (v) => m(v.target.value)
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
function sp(e) {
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
function Ho({ chat: e, turns: t }) {
  const n = sp(t), [r, a] = w(null);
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
const op = {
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
function Wo(e) {
  return op[String(e || "").toLowerCase()] ?? 30;
}
function ip(e) {
  if (!e.length) return "idle";
  let t = e[0], n = Wo(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const a = e[r], o = Wo(a.status);
    o > n && (t = a, n = o);
  }
  return t.status || "running";
}
function lp(e, t) {
  const n = ad(e), r = sd(n, t);
  if (!r.length) return null;
  const a = ip(r);
  return {
    count: r.length,
    worstStatus: a,
    runs: r,
    hasError: r.some((o) => !!o.error) || ["error", "failed", "timeout"].includes(String(a).toLowerCase())
  };
}
function cp(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const a = e.runs[0], o = (r = a == null ? void 0 : a.name) == null ? void 0 : r.trim();
    if (o) return `${o} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const up = "#1a1d27", zl = "#e8eaef", dp = "#2a2f3d", hp = 2e3, fp = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function mp(e, t) {
  return e === !0 && t > 0;
}
function pp(e, t) {
  const n = String(e.status || "").toLowerCase(), r = od(n), a = n === "paused", o = n === "awaiting_approval", i = t.hasClient && !!(e.runId && String(e.runId).trim()), l = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: i && r && !a && !o,
    resume: i && a,
    cancel: i && r,
    openChat: l || i,
    steer: i && r
  };
}
function gp(e, t = hp) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function Er(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function Ia(e) {
  return `rgb(${Er(e.r)}, ${Er(e.g)}, ${Er(e.b)})`;
}
function Qt(e) {
  return Number.parseInt(e, 16);
}
function Nr(e) {
  const t = String(e || "").trim().toLowerCase();
  if (!t) return null;
  if (t === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
  const n = t.match(/^#([0-9a-f]{3,8})$/);
  if (n) {
    const a = n[1];
    if (a.length === 3 || a.length === 4) {
      const o = Qt(a[0] + a[0]), i = Qt(a[1] + a[1]), l = Qt(a[2] + a[2]), c = a.length === 4 ? Qt(a[3] + a[3]) / 255 : 1;
      return { r: o, g: i, b: l, a: c };
    }
    return a.length === 6 || a.length === 8 ? {
      r: Qt(a.slice(0, 2)),
      g: Qt(a.slice(2, 4)),
      b: Qt(a.slice(4, 6)),
      a: a.length === 8 ? Qt(a.slice(6, 8)) / 255 : 1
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
function yp(e) {
  const t = (n) => {
    const r = Er(n) / 255;
    return r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * t(e.r) + 0.7152 * t(e.g) + 0.0722 * t(e.b);
}
function zo(e, t) {
  const n = e.a + t.a * (1 - e.a);
  if (n <= 0) return { r: t.r, g: t.g, b: t.b, a: 1 };
  const r = (a, o) => (a * e.a + o * t.a * (1 - e.a)) / n;
  return { r: r(e.r, t.r), g: r(e.g, t.g), b: r(e.b, t.b), a: 1 };
}
function bp(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function vp(e) {
  return yp(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function _p(e) {
  const t = Nr(e.text) ?? Nr(zl), n = Nr(e.surface), r = Nr(e.border), a = n && n.a >= 0.92 ? { ...n, a: 1 } : vp(t), o = n ? zo(n, a) : a, i = r && r.a >= 0.2 ? zo(r, o) : bp({ ...t }, o, 0.35);
  return {
    backgroundColor: Ia(o),
    color: Ia({ ...t }),
    borderColor: Ia(i)
  };
}
function xp(e) {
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
    surface: (a == null ? void 0 : a.backgroundColor) || up,
    text: (a == null ? void 0 : a.color) || zl,
    border: (a == null ? void 0 : a.borderTopColor) || dp
  };
  return n.remove(), o;
}
function Ip({
  run: e,
  busy: t,
  controls: n,
  onPause: r,
  onResume: a,
  onCancel: o,
  onOpen: i,
  onSteer: l
}) {
  var k, b, g;
  const [c, d] = w("steer"), [m, f] = w(""), y = m.trim().length > 0 && !t;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: ((k = e.name) == null ? void 0 : k.trim()) || e.mission }),
      (b = e.name) != null && b.trim() && ((g = e.description) != null && g.trim()) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.description }) : null,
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
          S.preventDefault(), y && l(m, c).then((p) => {
            p && f("");
          });
        },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: fp.map((S) => /* @__PURE__ */ s(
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
                value: m,
                maxLength: 2e3,
                placeholder: "Message the sub-agent…",
                "aria-label": "Message the sub-agent",
                disabled: t,
                onChange: (S) => f(S.target.value)
              }
            ),
            /* @__PURE__ */ s("button", { type: "submit", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: !y, children: "Send" })
          ] })
        ]
      }
    ) : null
  ] });
}
function Ca(e) {
  return e instanceof Error ? e.message : String(e);
}
function Vo({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, a] = w(!1), [o, i] = w(null), [l, c] = w(null), d = G(null), m = G(null), f = nu(), y = lp(n), k = (y == null ? void 0 : y.runs.length) ?? 0, b = mp(r, k);
  if (Wi(() => {
    const A = m.current, v = d.current;
    if (!b || !A || !v) return;
    const N = _p(xp(v));
    A.style.backgroundColor = N.backgroundColor, A.style.backgroundImage = "none", A.style.color = N.color, A.style.borderColor = N.borderColor;
  }, [b, k]), z(() => {
    if (!b) return;
    const A = (N) => {
      N.key === "Escape" && a(!1);
    }, v = (N) => {
      const T = d.current;
      !T || T.contains(N.target) || a(!1);
    };
    return document.addEventListener("keydown", A), document.addEventListener("pointerdown", v), () => {
      document.removeEventListener("keydown", A), document.removeEventListener("pointerdown", v);
    };
  }, [b]), !y)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const g = async (A, v) => {
    if (!(!t || !v.runId)) {
      c(v.id), i(null);
      try {
        await A(t, { runId: v.runId, workloadId: v.runId });
      } catch (N) {
        i(Ca(N));
      } finally {
        c(null);
      }
    }
  }, S = async (A) => {
    c(A.id), i(null);
    try {
      let v = A.linkedConversationId || null;
      if (!v && t && A.runId && (v = (await ld(t, { runId: A.runId, workloadId: A.runId })).linkedConversationId || null), !v) {
        i("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await Zi(t, e, v);
      else {
        const N = await e.listMessages(v);
        e.rehydrateTurns(
          N.map((T) => ({
            id: T.id,
            role: String(T.role || "assistant"),
            content: String(T.content ?? T.text ?? "")
          })),
          { conversationId: v, detachStream: !0 }
        );
      }
      a(!1);
    } catch (v) {
      i(Ca(v));
    } finally {
      c(null);
    }
  }, p = async (A, v, N) => {
    if (!t || !A.runId) return !1;
    const T = gp(v);
    if (!T.ok)
      return i(T.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(A.id), i(null);
    try {
      return await id(t, {
        runId: A.runId,
        workloadId: A.runId,
        text: T.text,
        delivery: N
      }), !0;
    } catch (C) {
      return i(Ca(C)), !1;
    } finally {
      c(null);
    }
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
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
            "aria-controls": f,
            onClick: (A) => {
              A.preventDefault(), A.stopPropagation(), a((v) => !v);
            },
            children: cp(y)
          }
        ),
        b ? /* @__PURE__ */ u(
          "div",
          {
            ref: m,
            id: f,
            className: "nexus-chat__subagents-overlay",
            role: "dialog",
            "aria-label": "Sub-agent details",
            children: [
              y.runs.map((A) => {
                const v = pp(A, { hasClient: !!t });
                return /* @__PURE__ */ s(
                  Ip,
                  {
                    run: A,
                    busy: l === A.id,
                    controls: v,
                    onPause: () => void g(dd, A),
                    onResume: () => void g(ud, A),
                    onCancel: () => void g(cd, A),
                    onOpen: () => void S(A),
                    onSteer: (N, T) => p(A, N, T)
                  },
                  A.id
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
function Cp(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null || r == null ? null : Math.min(100, Math.max(0, Math.round(n / r * 100)));
}
function Ko(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null && r == null ? "—" : r == null ? n != null && n > 0 ? `${n} tok` : "—" : `${n ?? 0} / ${r} tok`;
}
function vn({
  usage: e,
  compact: t = !1,
  title: n = "Context usage and prompt-cache hit rate"
}) {
  const r = za(e);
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
function Vl(e, t) {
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
function wp({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: a,
  voiceCostCurrency: o
}) {
  const [i, l] = w(!1), [c, d] = w(null), [m, f] = w(!1), [y, k] = w(null), [b, g] = w([]), [S, p] = w(!1), [A, v] = w(null), [N, T] = w(null), [C, F] = w(!1), W = e == null ? void 0 : e.usage, I = e == null ? void 0 : e.credits, _ = e == null ? void 0 : e.spendLimits, E = W == null ? void 0 : W.tokensUsed, P = W == null ? void 0 : W.maxContextTokens, $ = Cp(E, P), U = [];
  $ != null && U.push(`${$}%`), U.push(Ko(E, P));
  const D = ((W == null ? void 0 : W.displayCostMinor) ?? (W == null ? void 0 : W.costCents) ?? null ?? 0) + (a ?? 0);
  D > 0 && U.push(Vl(D, (W == null ? void 0 : W.displayCurrency) ?? o ?? null)), (I == null ? void 0 : I.availableCents) != null && U.push(`bal ${(I.availableCents / 100).toFixed(2)}`), _ != null && _.reached && U.push("limit reached");
  const q = r || (e == null ? void 0 : e.conversationId) || null, K = oe(async () => {
    if (!(!(n != null && n.send) || !q)) {
      f(!0), k(null);
      try {
        const V = await n.send("anx.communicate.conversations.context-details", {
          conversationId: q
        });
        d((V == null ? void 0 : V.responseObject) || (V == null ? void 0 : V.data) || null);
      } catch (V) {
        k(V instanceof Error ? V.message : "Failed to load context details");
      } finally {
        f(!1);
      }
    }
  }, [n, q]), de = oe(async () => {
    if (!(n != null && n.send) || !q) {
      g([]);
      return;
    }
    p(!0);
    try {
      const V = await n.send("anx.ai-agents.elevations.list", {
        conversationId: q,
        status: ["active", "pending"]
      }), ne = (V == null ? void 0 : V.responseObject) || (V == null ? void 0 : V.data) || [];
      g(Array.isArray(ne) ? ne : []);
    } catch {
      g([]);
    } finally {
      p(!1);
    }
  }, [n, q]);
  return z(() => {
    i && (K(), de());
  }, [i, K, de]), !e || !U.length ? null : /* @__PURE__ */ u(dt, { children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => l(!0),
        title: "Context & cost",
        children: U.join(" · ")
      }
    ) }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => l(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context details",
        onClick: (V) => V.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l(!1), children: "×" })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__context-pct", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-pct-value", children: $ == null ? "—" : `${$}%` }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: Ko(E, P) }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(vn, { usage: W }) })
          ] }),
          m ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          y ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: y }) : null,
          c != null && c.toolCatalog ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Tool catalog" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              "Active packs: ",
              (c.toolCatalog.activePacks || []).length
            ] }),
            (c.toolCatalog.activePacks || []).map((V) => /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              V.name,
              V.toolCount != null ? ` · ${V.toolCount} tools` : ""
            ] }, V.name))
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
            !S && !b.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "None" }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-list", children: b.map((V) => /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ u("span", { children: [
                (V.packs || []).join(", ") || "commands",
                " · ",
                V.status || "—"
              ] }),
              V.status === "active" ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: A === V.elevationId,
                  onClick: () => {
                    n != null && n.send && (v(V.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: V.elevationId }).then(() => de()).catch(
                      (ne) => k(ne instanceof Error ? ne.message : "Revoke failed")
                    ).finally(() => v(null)));
                  },
                  children: "Revoke"
                }
              ) : null
            ] }, V.elevationId)) })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__btn--primary",
                disabled: !q || C,
                onClick: () => {
                  q && (F(!0), T(null), t.compactConversation({ conversationId: q }).then(() => {
                    K();
                  }).catch((V) => {
                    T(V instanceof Error ? V.message : "Compact failed");
                  }).finally(() => F(!1)));
                },
                children: C ? "Compacting…" : "Compact"
              }
            ),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: m,
                onClick: () => {
                  K(), de();
                },
                children: "Refresh context"
              }
            )
          ] }),
          N ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: N }) : null
        ]
      }
    ) }) : null
  ] });
}
const wa = [
  { id: "brain", title: "Brain" },
  { id: "memory", title: "Memory" },
  { id: "automations", title: "Automations" },
  { id: "cost", title: "Cost" },
  { id: "proxy-key", title: "Proxy key" }
];
function kp() {
  const [e, t] = w("brain"), n = wa.find((r) => r.id === e) || wa[0];
  return /* @__PURE__ */ u("div", { style: { display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }, children: [
    /* @__PURE__ */ s("nav", { className: "nexus-chat__admin-nav", "aria-label": "Admin", children: wa.map((r) => /* @__PURE__ */ s(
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
function Np(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function Kl(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function ts(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function Gl(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function Yl(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function ns(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const Sp = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function Ne(e, t) {
  return `${Sp}/${e}/${t}`;
}
function Jl(e) {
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
const Tp = Jl("dark"), Ap = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function Xl(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function Go(e) {
  const t = Xl(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function Mp(e, t) {
  const n = Xl(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function Ep(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function Kr(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? Tp : Jl("light"), r = ns(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), o = a && !Ap.has(a) ? a : "";
  if (r) {
    const c = o || Go(e.modelId) || "model";
    return {
      prefix: c,
      label: o || c,
      color: "#8a96a3",
      iconUrl: r
    };
  }
  const i = o || Go(e.modelId);
  if (!i) return { prefix: "", label: "Model", color: "#8a96a3" };
  const l = n[i];
  return l ? { prefix: i, ...l } : { prefix: i, label: i, color: Ep(i) };
}
const Ql = "nexus-chat-model-recent", Zl = 5;
function Ba() {
  try {
    const e = localStorage.getItem(Ql);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, Zl) : [];
  } catch {
    return [];
  }
}
function Rp(e) {
  const t = e.trim();
  if (!t) return Ba();
  const n = [t, ...Ba().filter((r) => r !== t)].slice(0, Zl);
  try {
    localStorage.setItem(Ql, JSON.stringify(n));
  } catch {
  }
  return n;
}
const ec = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), Pp = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, Lp = /^\d{10,}-[a-z0-9]+$/i;
function $r(e) {
  const t = String(e ?? "").trim();
  return !!t && (Pp.test(t) || Lp.test(t));
}
function Gr(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !ec.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: ns(e.iconUrl)
  };
}
const Up = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function Yo(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function $p(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = Up.exec(n);
  if (!r) return n;
  const a = r[2].trim();
  if (!a) return n;
  const o = Yo(r[1]);
  return !o || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map(Yo).filter(Boolean).includes(o) ? n : a;
}
function rs(e) {
  const t = String(e.label ?? "").trim(), n = t && !$r(t) ? t : "", r = Mp(e.externalModelId || e.id), a = n || ($r(r) ? "" : r), o = Kr(Gr(e));
  return $p(a, o) || a;
}
function Bp(e) {
  const t = String(e.externalModelId ?? "").trim();
  if (t) {
    if (t.includes("/")) return t;
    const r = String(e.providerId ?? "").trim().toLowerCase();
    return r && !ec.has(r) ? `${r}/${t}` : t;
  }
  const n = String(e.id ?? "").trim().replace(/^static:/i, "").trim();
  return !n || n.includes("::") || $r(n) ? null : n;
}
function tc(e) {
  const t = String(e.label ?? "").trim(), n = t && !$r(t) ? t : rs(e), r = Bp(e), a = [];
  return n && a.push(n), r && r !== n && a.push(r), a.length ? a.join(`
`) : null;
}
function as(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function ss(e) {
  const t = as(e);
  if (t != null) {
    const a = Gl(t);
    return a === "—" ? null : a === "free" ? "free" : `${a}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = fd(md(n));
  return r && r !== "–" ? r : Yl(n) || null;
}
function nc(e) {
  const t = [], n = (r, a, o) => {
    if (typeof o != "number" || !Number.isFinite(o)) return;
    const i = Gl(o);
    if (i === "—") return;
    const l = i === "free" ? "free" : `${i}/M`;
    t.push({ key: r, label: a, text: l, tone: ts(o), value: o });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function os(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = Np(e);
  return t === "—" ? null : t;
}
const Jo = {
  public_cloud: "Public cloud",
  managed_cloud: "Managed cloud",
  private_cloud: "Private cloud",
  edge_processing: "Edge"
};
function rc(e, t) {
  const n = Array.isArray(e) ? e.map((a) => String(a)) : [];
  return [...new Set(n)].filter((a) => a in Jo).map((a) => {
    const o = hd[a] || a, i = Jo[a], l = !!(t != null && t.preferred && t.preferred === a);
    return {
      key: a,
      short: o,
      icon: a === "edge_processing" ? "☀" : void 0,
      label: l ? `${i} (preferred)` : i,
      preferred: l
    };
  });
}
function db(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in ua).map((r) => ({
    key: r,
    short: ua[r].short,
    label: ua[r].label
  }));
}
function ka(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function Dp(e) {
  const t = e.costCurrency || "USD", n = [], r = ka(e.inputPerM, t), a = ka(e.outputPerM, t), o = ka(e.cachedPerM, t);
  if (r && n.push(`In: ${r}`), a && n.push(`Out: ${a}`), o) {
    const c = e.cachedPerMSource === "derived";
    n.push(`Cached: ${o}${c ? " (est. 10% of input)" : ""}`);
  }
  const i = e.chatPriceCreditsPerMillion, l = Yl(i);
  return l && n.push(`Billing: ${l}`), {
    lines: n,
    hasUsd: !!(r || a || o),
    hasCredits: !!l
  };
}
function ac(e) {
  const { lines: t } = Dp(e);
  return t.length ? t.join(`
`) : null;
}
function Br({ models: e, value: t, loading: n, disabled: r, onChange: a }) {
  const o = G(null), [i, l] = w(!1), [c, d] = w(""), [m, f] = w({ left: 0, top: 0, width: 520 }), [y, k] = w(
    () => typeof localStorage > "u" ? [] : Ba()
  ), b = fe(() => {
    const P = /* @__PURE__ */ new Map();
    for (const $ of e) P.set($.id, $);
    return P;
  }, [e]), g = fe(() => {
    const P = [];
    for (const $ of y) {
      const U = b.get($);
      U && P.push(U);
    }
    return P.slice(0, 5);
  }, [y, b]), S = fe(() => {
    const P = c.trim().toLowerCase();
    return P ? e.filter(($) => `${$.id} ${$.label} ${$.externalModelId || ""} ${$.providerId || ""}`.toLowerCase().includes(P)) : e;
  }, [e, c]), p = t && b.get(t) || null, A = oe(() => {
    const P = o.current;
    if (!P) return;
    const $ = P.getBoundingClientRect(), U = Math.max(280, window.innerWidth - 16), M = Math.max(480, Math.round($.width + 300)), D = Math.min(680, M, U);
    let q = $.right - D;
    q = Math.max(8, Math.min(q, window.innerWidth - D - 8));
    let K = $.bottom + 4;
    const de = 420;
    K + de > window.innerHeight - 8 && (K = Math.max(8, $.top - de - 4)), f({ left: q, top: K, width: D });
  }, []);
  z(() => {
    if (!i) return;
    A();
    function P(U) {
      U.key === "Escape" && l(!1);
    }
    function $(U) {
      var D;
      const M = document.getElementById("nexus-chat-model-menu");
      (D = o.current) != null && D.contains(U.target) || M != null && M.contains(U.target) || l(!1);
    }
    return window.addEventListener("keydown", P), window.addEventListener("mousedown", $), window.addEventListener("resize", A), () => {
      window.removeEventListener("keydown", P), window.removeEventListener("mousedown", $), window.removeEventListener("resize", A);
    };
  }, [i, A]);
  function v(P) {
    P && k(Rp(P)), a(P), l(!1), d("");
  }
  const N = n ? "Loading…" : e.length ? p ? rs(p) : "Agent default" : "No LLM catalog", T = p ? Kr(Gr(p)) : null, C = p ? nc(p) : [], F = p && !C.length ? ss(p) : null, W = p ? os(p.intelligenceIndex) : null, I = p ? tc(p) : null, _ = p ? ac(p) : null, E = p ? rc(p.availableHostingTypes, { preferred: p.preferredHostingType }) : [];
  return /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker", ref: o, children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat-model-picker-trigger",
        disabled: r || n || !e.length,
        "aria-haspopup": "listbox",
        "aria-expanded": i,
        title: I || void 0,
        "aria-label": I || void 0,
        onClick: () => {
          r || n || !e.length || l((P) => !P);
        },
        children: [
          T ? /* @__PURE__ */ s(sc, { provider: T }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-trigger-label", children: N }),
          C.length || F || W || E.length ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            E.length ? /* @__PURE__ */ s(oc, { badges: E }) : null,
            C.length || F ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-price-col", title: _ || "Catalog price", children: [
              C.map((P) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${P.tone}`, children: [
                /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: P.label }),
                " ",
                P.text
              ] }, P.key)),
              !C.length && F ? /* @__PURE__ */ s(
                "span",
                {
                  className: `nexus-chat-model-price ${ts(
                    (p ? as(p) : null) ?? (p == null ? void 0 : p.chatPriceCreditsPerMillion)
                  )}`,
                  children: F
                }
              ) : null
            ] }) : null,
            W ? /* @__PURE__ */ s("span", { className: `nexus-chat-model-intel ${Kl(p == null ? void 0 : p.intelligenceIndex)}`, title: "Intelligence score", children: W }) : null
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
              onChange: (P) => d(P.target.value)
            }
          ) }),
          g.length && !c.trim() ? /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker-recent", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat-model-picker-section-label", children: "Recent" }),
            g.map((P) => /* @__PURE__ */ s(
              Xo,
              {
                model: P,
                active: P.id === t,
                onSelect: () => v(P.id)
              },
              `recent-${P.id}`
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
                onClick: () => v(null),
                children: /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-name", children: /* @__PURE__ */ s("strong", { children: "Agent default" }) })
              }
            ),
            S.map((P) => /* @__PURE__ */ s(Xo, { model: P, active: P.id === t, onSelect: () => v(P.id) }, P.id)),
            S.length ? null : /* @__PURE__ */ s("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function sc({
  provider: e
}) {
  const [t, n] = w(!1), r = e.prefix ? `${e.label} (${e.prefix})` : e.label;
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
function oc({ badges: e }) {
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
function Xo({
  model: e,
  active: t,
  onSelect: n
}) {
  const r = Kr(Gr(e)), a = rs(e), o = tc(e), i = nc(e), l = i.length ? null : ss(e), c = os(e.intelligenceIndex), d = ac(e), m = rc(e.availableHostingTypes, {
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
          /* @__PURE__ */ s(sc, { provider: r }),
          /* @__PURE__ */ s("strong", { children: a })
        ] }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-hosting", children: /* @__PURE__ */ s(oc, { badges: m }) }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-intel", children: c ? /* @__PURE__ */ s(
          "span",
          {
            className: `nexus-chat-model-intel ${Kl(e.intelligenceIndex)}`,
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
              className: `nexus-chat-model-price ${ts(as(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: l
            }
          ) : null
        ] })
      ]
    }
  );
}
const Op = 1e5, jp = 0.1;
function Fp(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function qp(e) {
  const t = String(e || "").trim().toLowerCase().replace(/[^a-z_]/g, "");
  return t === "cache_read" || t === "token_in_cache_read" || t === "token_cache_read" || t === "cached_input" || t === "input_cache_read";
}
function Dr(e) {
  const t = [e.costPricing, e.suggestedCostPricing], n = [];
  for (const r of t)
    if (Array.isArray(r))
      for (const a of r) a && typeof a == "object" && n.push(a);
    else r && typeof r == "object" && n.push(r);
  return n;
}
function ic(e) {
  return typeof e != "number" || !Number.isFinite(e) ? null : e / Op * 1e6;
}
function Da(e, t) {
  const n = t === "input" ? "token_in" : "token_out";
  for (const a of Dr(e)) {
    const o = t === "input" ? a.inputUsdPerMillion ?? a.input_per_m ?? a.inputPerMillion : a.outputUsdPerMillion ?? a.output_per_m ?? a.outputPerMillion;
    if (typeof o == "number" && Number.isFinite(o)) return o;
  }
  const r = t === "input" ? e.inputUsdPerMillion ?? e.input_per_m : e.outputUsdPerMillion ?? e.output_per_m;
  if (typeof r == "number" && Number.isFinite(r)) return r;
  for (const a of Dr(e)) {
    if (Fp(a.unit) !== n) continue;
    const o = ic(a.unitPriceMillicents);
    if (o != null) return o;
  }
  return null;
}
function Hp(e) {
  const t = Dr(e);
  for (const r of t) {
    if (!qp(r.unit)) continue;
    const a = ic(r.unitPriceMillicents);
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
function Wp(e) {
  const t = Hp(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = Da(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * jp, source: "derived" };
}
function zp(e) {
  for (const t of Dr(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function Vp(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const Kp = [
  "public_cloud",
  "managed_cloud",
  "private_cloud",
  "edge_processing"
], Qo = {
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
function Oa(e) {
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(Kp), r = [];
  for (const a of t) {
    const o = String(a ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), i = Qo[o] || Qo[o.replace(/_cloud$/, "")];
    i && n.has(i) && !r.includes(i) && r.push(i);
  }
  return r;
}
function Gp(e) {
  const t = Oa(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : Oa(e.preferredHostingType);
}
function lc(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((i) => String(i)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, a = Oa(
    e.preferredHostingType || e.hostingType
  )[0], o = Wp(e);
  return {
    id: t,
    modelRef: typeof e.modelRef == "string" ? e.modelRef : void 0,
    label: String(e.catalogDisplayName || e.displayName || e.name || e.label || t),
    externalModelId: e.externalModelId != null ? String(e.externalModelId) : void 0,
    providerId: e.providerId != null ? String(e.providerId) : null,
    // http(s) URLs only — a `data:`/base64 payload is dropped here so it can
    // never ride into a picker list (and the row falls back to the letter badge).
    iconUrl: ns(
      typeof e.iconUrl == "string" ? e.iconUrl : typeof e.providerIconUrl == "string" ? e.providerIconUrl : typeof e.logoUrl == "string" ? e.logoUrl : null
    ),
    intelligenceIndex: Vp(e),
    inputPerM: Da(e, "input"),
    outputPerM: Da(e, "output"),
    cachedPerM: o.cachedPerM,
    cachedPerMSource: o.source,
    costCurrency: zp(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: a,
    availableHostingTypes: Gp(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((i) => String(i)) : void 0
  };
}
function Yp(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of [...t, ...e]) {
    const a = lc(r);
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
      availableHostingTypes: cc(
        o.availableHostingTypes,
        a.availableHostingTypes
      ),
      preferredHostingType: a.preferredHostingType || o.preferredHostingType,
      iconUrl: a.iconUrl || o.iconUrl,
      providerId: a.providerId || o.providerId,
      dataPolicyBadges: uc(o.dataPolicyBadges, a.dataPolicyBadges)
    });
  }
  return [...n.values()].filter(
    (r) => pd({
      capabilities: r.capabilities,
      category: r.category,
      externalModelId: r.externalModelId
    })
  );
}
function cc(e, t) {
  const n = [...e];
  for (const r of t) n.includes(r) || n.push(r);
  return n;
}
function uc(e, t) {
  const n = [];
  for (const r of [...e ?? [], ...t ?? []])
    r && !n.includes(r) && n.push(r);
  return n.length ? n : void 0;
}
const Jp = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), Zo = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function dc(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), a = [t, n, r].filter(Boolean), o = [];
  for (const i of a)
    o.push(i), !i.startsWith("~") && !i.startsWith("openrouter/") && o.push(`openrouter/${i}`);
  return [...new Set(o)];
}
function Xp(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), a = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", o = /* @__PURE__ */ new Set();
  for (const i of [n, a, r, t]) {
    for (const c of dc(i)) o.add(c);
    const l = String(i || "").trim();
    l && o.add(l);
  }
  return o;
}
function Qp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of [
      n.id,
      n.modelRef,
      n.externalModelId,
      String(n.modelRef || "").replace(/^static:/, ""),
      ...dc(n.externalModelId)
    ]) {
      const a = String(r || "").trim();
      a && !t.has(a) && t.set(a, n);
      const o = a.toLowerCase();
      o && !t.has(o) && t.set(o, n);
    }
  return t;
}
function Zp(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function eg(e, t) {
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
function tg(e) {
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
function ng(e, t) {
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
    availableHostingTypes: cc(
      e.availableHostingTypes,
      t.availableHostingTypes
    ),
    dataPolicyBadges: uc(e.dataPolicyBadges, t.dataPolicyBadges)
  };
}
function rg(e) {
  var o;
  const t = tg(e.entitlementsPayload || {}), n = Yp(e.availableRows || [], e.catalogRows || []), r = Qp(n), a = /* @__PURE__ */ new Map();
  for (const i of t) {
    const l = String(i.id || i._id || i.modelId || "").trim();
    if (!l) continue;
    const c = i.subscriptionId ? String(i.subscriptionId) : "", d = String(i.source || "").trim(), m = Array.isArray(i.routes) && i.routes.length > 0;
    if (!c && !m || d && !Jp.has(d) && !l.startsWith("private::") && !l.startsWith("reseller::") && !m)
      continue;
    const f = Zp(r, Xp(i)), y = eg(i, f);
    if (!y) continue;
    const k = (f != null && f.id && Zo.test(String(f.id)) ? String(f.id) : null) || (i.inferenceCatalogModelId && Zo.test(String(i.inferenceCatalogModelId)) ? String(i.inferenceCatalogModelId) : null), b = k || (f == null ? void 0 : f.id) || y, g = k || (f != null && f.id ? f.id : b.startsWith("static:") ? b : `static:${b}`), S = Array.isArray(i.routes) ? i.routes : [], p = (o = S.find((N) => Array.isArray(N.pricing) && N.pricing.length)) == null ? void 0 : o.pricing, A = S.map((N) => N.hostingType || N.preferredHostingType).find((N) => typeof N == "string" && N), v = lc({
      ...i,
      id: b,
      modelRef: g,
      displayName: (f == null ? void 0 : f.label) || i.name || i.displayName || y,
      name: (f == null ? void 0 : f.label) || i.name || i.displayName || y,
      category: i.category || (f == null ? void 0 : f.category) || "chat",
      capabilities: i.capabilities || (f == null ? void 0 : f.capabilities),
      externalModelId: i.externalModelId || (f == null ? void 0 : f.externalModelId) || y,
      preferredHostingType: i.preferredHostingType || A || (f == null ? void 0 : f.preferredHostingType),
      availableHostingTypes: i.availableHostingTypes || (f == null ? void 0 : f.availableHostingTypes),
      hostingType: i.hostingType || A || (f == null ? void 0 : f.preferredHostingType),
      dataPolicyBadges: i.dataPolicyBadges || (f == null ? void 0 : f.dataPolicyBadges),
      intelligenceIndex: i.intelligenceIndex ?? (f == null ? void 0 : f.intelligenceIndex),
      iconUrl: f == null ? void 0 : f.iconUrl,
      providerId: i.providerId || (f == null ? void 0 : f.providerId),
      providerIconUrl: f == null ? void 0 : f.iconUrl,
      costPricing: i.costPricing || p,
      suggestedCostPricing: i.suggestedCostPricing,
      chatPriceCreditsPerMillion: i.chatPriceCreditsPerMillion ?? (f == null ? void 0 : f.chatPriceCreditsPerMillion),
      visionSupported: i.visionSupported === !0 || (f == null ? void 0 : f.visionSupported) === !0,
      subscriptionId: c || void 0
    });
    v && (v.modelRef = g, f ? a.set(b, ng(v, { ...f, id: b, modelRef: g })) : a.set(b, { ...v, id: b, modelRef: g }));
  }
  return [...a.values()];
}
function Sr(e) {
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
function ei(e) {
  return !(!e || typeof e != "object" || "ok" in e && e.ok === !1);
}
function ti(e) {
  return !e || typeof e != "object" ? !0 : e.ok !== !0;
}
function ag(e) {
  if (e && typeof e == "object") {
    const t = e;
    if (typeof t.message == "string" && t.message.trim()) return t.message;
    if (typeof t.error == "string" && t.error.trim()) return t.error;
  }
  return "entitlements.list failed";
}
function ni(e) {
  return Array.isArray(e.models) ? e.models : Array.isArray(e.items) ? e.items : [];
}
function sg(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function og(e, t) {
  const n = typeof (t == null ? void 0 : t.employeeId) == "string" ? t.employeeId.trim() : "", [r, a] = await Promise.all([
    e.send("anx.inference.models.available", {}),
    e.send("anx.inference.models.list", { publishedOnly: !1 })
  ]);
  let o = await e.send(
    "anx.ai-agents.entitlements.list",
    n ? { employeeId: n } : {}
  );
  if (n) {
    const y = Sr(o);
    (ti(o) || !sg(y)) && (o = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (ti(o))
    throw new Error(ag(o));
  const i = ei(r) ? ni(Sr(r)) : [], l = ei(a) ? ni(Sr(a)) : [], c = Sr(o), d = rg({
    availableRows: i,
    catalogRows: l,
    entitlementsPayload: c
  }), m = c.defaultModel ?? c.defaultModelId, f = typeof m == "string" && m.trim() ? m.trim() : null;
  return Object.assign(d, { defaultModelId: f });
}
function ig(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((d) => d.id === n || d.modelRef === n), a = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, o = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, i = String(o).replace(/^static:/i, "");
  let l;
  a.test(i) ? l = i : String(o).startsWith("static:") ? l = String(o) : l = `static:${i}`;
  const c = { modelId: l };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const lg = Object.freeze({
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
}), cg = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function ug(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function ja(e, t) {
  const n = ug(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, lg) || "");
}
function ri(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${cg}"></head><body>${t}</body></html>`;
}
function dg(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return ja(typeof n == "string" ? n : "", t.purify);
}
function hg(e = {}) {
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
const Je = Object.freeze({
  TEXT: "text",
  MARKDOWN: "markdown",
  HTML: "html",
  PDF: "pdf",
  IMAGE: "image",
  OFFICE_WORD: "office-word",
  OFFICE_SHEET: "office-sheet",
  OFFICE_SLIDE: "office-slide",
  OTHER: "other"
}), fg = /^image\//, mg = /^application\/pdf$/, pg = /^(text\/html|application\/xhtml\+xml)$/, gg = /^(text\/markdown|text\/x-markdown)$/, yg = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, bg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), vg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), _g = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function xg(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return fg.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? Je.IMAGE : mg.test(n) || /\.pdf$/i.test(r) ? Je.PDF : pg.test(n) || /\.html?$/i.test(r) ? Je.HTML : gg.test(n) || /\.md$/i.test(r) ? Je.MARKDOWN : bg.has(n) || /\.(docx|doc|odt)$/i.test(r) ? Je.OFFICE_WORD : vg.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? Je.TEXT : Je.OFFICE_SHEET : _g.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? Je.OFFICE_SLIDE : yg.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? Je.TEXT : Je.OTHER;
}
const Na = 2e5;
function Ig(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function Cg(e) {
  const n = await (await import("./jszip.min-DN0gYE6Q.js").then((l) => l.j)).default.loadAsync(e), r = Object.keys(n.files).filter((l) => /^ppt\/slides\/slide\d+\.xml$/i.test(l)).sort((l, c) => {
    var f, y;
    const d = Number(((f = l.match(/slide(\d+)/i)) == null ? void 0 : f[1]) || 0), m = Number(((y = c.match(/slide(\d+)/i)) == null ? void 0 : y[1]) || 0);
    return d - m;
  }), a = [], o = Object.keys(n.files).filter((l) => l.startsWith("ppt/media/"));
  for (const l of o.slice(0, 12)) {
    const c = await n.file(l).async("blob");
    (c.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|emf|wmf)$/i.test(l)) && (/\.(png|jpe?g|gif|webp)$/i.test(l) || c.type.startsWith("image/")) && a.push(URL.createObjectURL(c));
  }
  const i = [];
  for (let l = 0; l < r.length; l += 1) {
    const c = r[l], d = await n.file(c).async("string"), m = Ig(d);
    i.push({ index: l + 1, text: m, images: l === 0 ? a : [] });
  }
  return i;
}
async function wg(e, t) {
  const n = xg(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
  if (!r && n !== Je.OTHER)
    return { kind: "other", downloadUrl: null, message: "No URL available for this file." };
  if (n === Je.IMAGE && r)
    return { kind: "image", objectUrl: r };
  if (n === Je.PDF && r)
    return { kind: "pdf", objectUrl: r };
  if (!r)
    return { kind: "other", downloadUrl: null, message: "No preview available." };
  const a = await fetch(r);
  if (!a.ok)
    throw new Error(`Failed to fetch file (${a.status})`);
  const o = await a.arrayBuffer();
  if (n === Je.TEXT)
    return { kind: "text", text: new TextDecoder().decode(o).slice(0, Na) };
  if (n === Je.MARKDOWN) {
    const i = new TextDecoder().decode(o).slice(0, Na);
    return { kind: "markdown", html: dg(i, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === Je.HTML) {
    const i = new TextDecoder().decode(o).slice(0, Na), l = ja(i, t.purify);
    return { kind: "html", srcdoc: ri(l) };
  }
  if (n === Je.OFFICE_WORD) {
    const i = await import("./index-aTRBWGVt.js").then((m) => m.i), c = await (i.default || i).convertToHtml({ arrayBuffer: o }), d = ja((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: ri(d) };
  }
  if (n === Je.OFFICE_SHEET) {
    const i = await import("./xlsx-sGWAEn_t.js"), l = i.read(o, { type: "array", cellDates: !0 }), c = l.SheetNames || [], d = c[0], m = d ? l.Sheets[d] : null, f = m ? i.utils.sheet_to_json(m, { header: 1, defval: "" }) : [], y = hg({
      sheetName: d || "Sheet",
      rows: f,
      sheets: c.map((k) => ({ name: k }))
    });
    return {
      kind: "office-sheet",
      sheetName: y.sheetName,
      rows: y.rows,
      sheets: c
    };
  }
  if (n === Je.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await Cg(o), downloadUrl: r };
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
function kg(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function Ng({ preview: e, name: t }) {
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
    /* @__PURE__ */ s("table", { children: /* @__PURE__ */ s("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ s("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((a, o) => /* @__PURE__ */ s("td", { children: kg(a) }, o)) }, r)) }) })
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
function Sg({ file: e }) {
  const [t, n] = w(null), [r, a] = w(null), [o, i] = w(!0);
  return z(() => {
    let l = !1;
    return i(!0), a(null), n(null), wg(e, {
      purify: Ji,
      parseMarkdown: (c) => Va.parse(String(c || ""), { async: !1 })
    }).then((c) => {
      l || n(c);
    }).catch((c) => {
      l || a(c instanceof Error ? c.message : String(c));
    }).finally(() => {
      l || i(!1);
    }), () => {
      l = !0;
    };
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), o ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ s(Ng, { preview: t, name: e.name }) : null;
}
function ai({ tabs: e, activeTabId: t, onSelectTab: n, onCloseTab: r }) {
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
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ s(Sg, { file: a }, a.tabId) })
  ] });
}
function Sa(e, t) {
  if (!e) return t;
  const n = e.error;
  return typeof e.message == "string" && e.message || (n == null ? void 0 : n.message) || t;
}
function Tg({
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
      d(Sa(g, "Failed to create workspace"));
      return;
    }
    c();
  }, k = async (g) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const S = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: g.id
    });
    if ((S == null ? void 0 : S.ok) === !1) {
      d(Sa(S, "Failed to remove item"));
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
      d(Sa(g, "Failed to unlink workspace"));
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
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: () => void b(), children: "Unlink" })
          ] }),
          /* @__PURE__ */ s("ul", { className: "nexus-chat__workspace-list", children: (r.items || []).map((g) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => m(g), children: g.label || g.fileId || g.id }),
            /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: g.mimeType || "—" }),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: o,
                onClick: () => void k(g),
                children: "Remove"
              }
            )
          ] }, g.id)) })
        ] }) : null,
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: f, children: "Upload" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: o,
              onClick: () => void y(),
              children: r ? "Refresh" : "Create workspace"
            }
          )
        ] })
      ]
    }
  ) });
}
function si({
  card: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = w(null), [o, i] = w(!1), l = async (c) => {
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
    Ag,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ s(
    Eg,
    {
      card: e,
      busy: o,
      error: r,
      onAllow: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ s(
    Mg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ s(
    Rg,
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
function Ag({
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
      e.mode ? ` · ${Dn(e.mode)} mode` : ""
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
function Mg({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDecline: a
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Mode switch request", children: [
    /* @__PURE__ */ s("strong", { children: "Switch mode?" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      Dn(e.from),
      " → ",
      Dn(e.to)
    ] }),
    e.reason ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.reason }) : null,
    e.planRef ? /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      "Plan: ",
      e.planRef
    ] }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: [
        "Switch to ",
        Dn(e.to)
      ] }),
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: [
        "Stay in ",
        Dn(e.from)
      ] })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function Eg({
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
function Rg({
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
const Pg = [
  { id: "user", label: "Just me" },
  { id: "org", label: "My organization" },
  { id: "agent", label: "This agent" }
];
function oi(e) {
  return {
    title: e.title || "Active plan",
    status: e.status,
    todos: e.todos
  };
}
function ii({
  question: e,
  chat: t,
  conversationId: n,
  onAnswered: r
}) {
  const [a, o] = w([]), [i, l] = w(""), [c, d] = w(!1), [m, f] = w(null), [y, k] = w(e.rememberDecision === !0), [b, g] = w("user"), [S, p] = w(""), A = (T) => {
    o((C) => e.multiSelect ? C.includes(T) ? C.filter((F) => F !== T) : [...C, T] : C.includes(T) ? [] : [T]);
  }, v = a.length > 0 || i.trim().length > 0, N = async () => {
    if (v) {
      d(!0), f(null);
      try {
        const T = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: i.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: y, scope: b, why: S.trim() || null } } : {}
        });
        if (T && typeof T == "object" && "ok" in T && T.ok === !1) {
          f(T.message || "Failed to send answer");
          return;
        }
        r == null || r();
      } catch (T) {
        f(T instanceof Error ? T.message : String(T));
      } finally {
        d(!1);
      }
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card nexus-ask-choice", role: "region", "aria-label": "Agent question", children: [
    /* @__PURE__ */ s("strong", { children: e.question }),
    e.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.summary }) : null,
    /* @__PURE__ */ s("div", { className: "nexus-ask-choice__options", children: e.options.map((T) => /* @__PURE__ */ u("label", { className: "nexus-ask-choice__option", children: [
      /* @__PURE__ */ s(
        "input",
        {
          type: e.multiSelect ? "checkbox" : "radio",
          name: `ask-${e.questionId}`,
          checked: a.includes(T.id),
          disabled: c,
          onChange: () => A(T.id)
        }
      ),
      " ",
      T.label,
      T.recommended ? /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: " (recommended)" }) : null,
      T.description ? /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        " — ",
        T.description
      ] }) : null
    ] }, T.id)) }),
    /* @__PURE__ */ s(
      "input",
      {
        className: "nexus-ask-choice__custom",
        type: "text",
        placeholder: "Or type your own answer…",
        "aria-label": "Type your own answer",
        value: i,
        disabled: c,
        onChange: (T) => l(T.target.value)
      }
    ),
    e.rememberDecision ? /* @__PURE__ */ u("div", { className: "nexus-ask-choice__persist", role: "group", "aria-label": "Remember this decision", children: [
      /* @__PURE__ */ u("label", { className: "nexus-ask-choice__persist-toggle", children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "checkbox",
            checked: y,
            disabled: c,
            onChange: (T) => k(T.target.checked)
          }
        ),
        " ",
        "Remember this decision"
      ] }),
      y ? /* @__PURE__ */ u("div", { className: "nexus-ask-choice__persist-details", children: [
        /* @__PURE__ */ u("label", { className: "nexus-ask-choice__persist-scope", children: [
          "Store it for:",
          " ",
          /* @__PURE__ */ s(
            "select",
            {
              value: b,
              disabled: c,
              onChange: (T) => g(T.target.value),
              children: Pg.map((T) => /* @__PURE__ */ s("option", { value: T.id, children: T.label }, T.id))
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
            onChange: (T) => p(T.target.value)
          }
        )
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ s("div", { className: "nexus-chat__grant-actions", children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__btn--primary",
        disabled: c || !v,
        onClick: () => void N(),
        children: "Send"
      }
    ) }),
    m ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: m }) : null
  ] });
}
function li({
  plan: e
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__plan-card", role: "region", "aria-label": "Active plan", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__plan-head", children: [
      /* @__PURE__ */ s("strong", { children: e.title }),
      /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        e.status || "active",
        " · ",
        gd(e.todos).label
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
function ci({
  request: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = w(null), [o, i] = w(!1), l = async (c) => {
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
function ui(e) {
  var a, o;
  if (!e || typeof e != "object") return !1;
  const t = e;
  if ([t.code, t.kind, (a = t.error) == null ? void 0 : a.code, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.code)].some((i) => i === "APP_ACCESS_FORBIDDEN" || i === "APP_COMMAND_FORBIDDEN")) return !0;
  const r = [t.message, (o = t.error) == null ? void 0 : o.message, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.message)].filter(Boolean).join(" ");
  return /APP_ACCESS_FORBIDDEN|not available to app identities|OAuth2 app grant/i.test(r);
}
function di(e) {
  const { grantId: t, decision: n, selectedScope: r = null, transport: a = "command" } = e, o = n !== "deny_once" && r ? { scope: r } : {};
  return a === "client-tool-result" ? {
    command: "anx.communicate.client-tool.result",
    payload: { result: { approved: n === "allow_once" || n === "allow_always", decision: n, grantId: t, ...o } }
  } : {
    command: "anx.security.data-access.respond",
    payload: { grantId: t, decision: n, ...o }
  };
}
function hi({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  dataAccessTransport: a = "command",
  onResponded: o,
  onSca: i
}) {
  var g;
  const [l, c] = w(null), [d, m] = w(!1), [f, y] = w(
    (g = e.scopeChoices) != null && g[0] ? `${e.scopeChoices[0].kind}:${e.scopeChoices[0].id}` : ""
  ), k = async (S, p) => {
    var T;
    const v = di({
      grantId: e.grantId,
      decision: S,
      selectedScope: p,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const C = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: v
      });
      if (C.ok) {
        o();
        return;
      }
      c(C.message || "Failed to record decision");
      return;
    }
    const N = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: v
    }));
    if (N && N.ok === !1) {
      c(((T = N.error) == null ? void 0 : T.message) || N.message || "Failed to record decision");
      return;
    }
    o();
  }, b = async (S) => {
    var v;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    m(!0), c(null);
    const p = (e.scopeChoices || []).find((N) => `${N.kind}:${N.id}` === f), A = p && !p.isLeaf ? { kind: p.kind, id: p.id } : null;
    try {
      if (a === "client-tool-result") {
        await k(S, A);
        return;
      }
      if (!(t != null && t.send)) {
        o();
        return;
      }
      const N = di({
        grantId: e.grantId,
        decision: S,
        selectedScope: A,
        transport: "command"
      }), T = await t.send(N.command, N.payload);
      if ((T == null ? void 0 : T.kind) === "sca_required" || (T == null ? void 0 : T.responseCode) === 202) {
        i == null || i({
          authRequestId: T.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((T == null ? void 0 : T.ok) === !1) {
        if (ui(T)) {
          await k(S, A);
          return;
        }
        c(((v = T.error) == null ? void 0 : v.message) || T.message || "Failed to record decision");
        return;
      }
      o();
    } catch (N) {
      if (ui(N))
        try {
          await k(
            S,
            p && !p.isLeaf ? { kind: p.kind, id: p.id } : null
          );
          return;
        } catch (T) {
          c(T instanceof Error ? T.message : String(T));
          return;
        }
      c(N instanceof Error ? N.message : String(N));
    } finally {
      m(!1);
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Data access approval", children: [
    /* @__PURE__ */ s("strong", { children: "Data access required" }),
    /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.message }),
    (e.scopeChoices || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__grant-scopes", children: (e.scopeChoices || []).map((S) => {
      const p = `${S.kind}:${S.id}`;
      return /* @__PURE__ */ u("label", { children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "radio",
            name: "data-access-scope",
            checked: f === p,
            onChange: () => y(p)
          }
        ),
        " ",
        S.label
      ] }, p);
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void b("allow_once"), children: "Once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void b("allow_always"), children: "Always" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void b("deny_once"), children: "Deny once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void b("deny_always"), children: "Never" })
    ] }),
    l ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: l }) : null
  ] });
}
function Lg(e) {
  return [...e.commandNames || [], ...e.command ? [e.command] : []].filter((t, n, r) => t.trim() && r.indexOf(t) === n).slice(0, 6);
}
function fi(e) {
  return !!(e.requiredOnboardingType && !e.onboardingSatisfied);
}
async function mi(e, t, n) {
  var o, i, l, c, d, m, f;
  if (!(e != null && e.send)) return { kind: "ok" };
  const r = await e.send("anx.ai-agents.elevations.respond", {
    elevationId: t,
    decision: n
  });
  if ((r == null ? void 0 : r.kind) === "sca_required" || (r == null ? void 0 : r.responseCode) === 202)
    return { kind: "sca", authRequestId: r.authRequestId ?? null };
  if (!((r == null ? void 0 : r.ok) === !0 || (r == null ? void 0 : r.kind) === "ok" || (r == null ? void 0 : r.responseCode) === 200 || ((o = r == null ? void 0 : r.response) == null ? void 0 : o.responseCode) === 200)) {
    const y = ((i = r == null ? void 0 : r.error) == null ? void 0 : i.message) || ((c = (l = r == null ? void 0 : r.errorObjects) == null ? void 0 : l[0]) == null ? void 0 : c.message) || ((f = (m = (d = r == null ? void 0 : r.response) == null ? void 0 : d.errorObjects) == null ? void 0 : m[0]) == null ? void 0 : f.message) || (r == null ? void 0 : r.message) || "Failed to record decision";
    return n !== "deny" && /in status 'active'/.test(y) ? { kind: "ok" } : { kind: "error", message: y };
  }
  return { kind: "ok" };
}
async function pi(e, t) {
  const n = String(t.callId || "").trim();
  return !(e != null && e.resumeClientTool) || !n ? { ok: !0 } : e.resumeClientTool({
    callId: n,
    conversationId: t.conversationId || void 0,
    result: { approved: t.decision !== "deny", decision: t.decision }
  });
}
function hc({
  prompts: e,
  client: t,
  chat: n,
  conversationId: r,
  onChange: a,
  onSca: o
}) {
  const [i, l] = w(null), [c, d] = w(null), [m, f] = w(!1);
  if (!e.length) return null;
  const y = e.filter((p) => p.elevationId && !fi(p)), k = async (p, A) => {
    const v = String(p.elevationId || "").trim();
    if (!v) {
      l("Missing elevationId");
      return;
    }
    d(v), l(null);
    try {
      const N = await mi(t, v, A);
      if (N.kind === "sca") {
        o == null || o({
          authRequestId: N.authRequestId,
          command: "anx.ai-agents.elevations.respond"
        });
        return;
      }
      if (N.kind === "error") {
        l(N.message);
        return;
      }
      a(e.filter((T) => T.elevationId !== v)), await pi(n, {
        callId: p.callId,
        conversationId: p.conversationId ?? r,
        decision: A
      });
    } catch (N) {
      l(N instanceof Error ? N.message : String(N));
    } finally {
      d(null);
    }
  }, b = async (p) => {
    if (!y.length) return;
    f(!0), l(null);
    const A = [...e], v = [], N = /* @__PURE__ */ new Set();
    let T;
    try {
      for (const C of y) {
        const F = String(C.elevationId || "").trim();
        if (!F) continue;
        const W = await mi(t, F, p);
        if (W.kind === "sca") {
          o == null || o({
            authRequestId: W.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (W.kind === "error") {
          v.push(`${C.pack || F}: ${W.message}`);
          continue;
        }
        const I = A.findIndex((E) => E.elevationId === F);
        I >= 0 && A.splice(I, 1);
        const _ = String(C.callId || "").trim();
        _ && (N.add(_), T = T ?? C.conversationId);
      }
      a(A), v.length && l(v[0]);
      for (const C of N)
        await pi(n, {
          callId: C,
          conversationId: T ?? r,
          decision: p
        });
    } catch (C) {
      l(C instanceof Error ? C.message : String(C));
    } finally {
      f(!1);
    }
  }, g = m || c != null, S = e.length > 1;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-dock", role: "region", "aria-label": "Permission elevation", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__elevation-head", children: /* @__PURE__ */ s("strong", { children: S ? `Permissions needed (${e.length})` : "Permission needed" }) }),
    S && y.length > 1 ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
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
      const A = String(p.elevationId || ""), v = fi(p), N = Lg(p), T = c === A || m;
      return /* @__PURE__ */ u("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-item-head", children: [
          p.pack ? /* @__PURE__ */ s("span", { className: "nexus-chat__elevation-pack", children: p.pack }) : null,
          /* @__PURE__ */ s("p", { className: "nexus-chat__elevation-reason", children: p.reason || p.message || "This action needs your approval before the agent can continue." })
        ] }),
        N.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-commands", children: N.map((C) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ s("code", { children: C }) }, C)) }) : null,
        v ? /* @__PURE__ */ u("div", { className: "nexus-chat__error", children: [
          "Complete ",
          p.requiredOnboardingType,
          " onboarding before granting this permission."
        ] }) : /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: T,
              onClick: () => void k(p, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: T,
              onClick: () => void k(p, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: T,
              onClick: () => void k(p, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: T,
              onClick: () => void k(p, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        v ? null : /* @__PURE__ */ u("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ s("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, A || N[0] || p.pack || "elevation");
    }) }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: Ug(i) }) : null
  ] });
}
function hb({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  onResponded: a,
  onSca: o
}) {
  return /* @__PURE__ */ s(
    hc,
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
function Ug(e) {
  return e === "COMMAND_NOT_ALLOWED" || e.includes("COMMAND_NOT_ALLOWED") ? "This app cannot record that decision yet." : /OAuth2 app grant|APP_COMMAND_FORBIDDEN/i.test(e) ? "Sign in again so this app can approve agent permissions." : e;
}
function gi({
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
function $g(e) {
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
function fc(e) {
  if (!Array.isArray(e) || !e.length) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (String(r.status || "").toLowerCase() !== "pending") continue;
    const a = $g(r);
    !(a != null && a.elevationId) || n.has(a.elevationId) || (n.add(a.elevationId), t.push(a));
  }
  return t;
}
function fb(e) {
  return fc(e)[0] || null;
}
function yi(e, t = {}) {
  const n = Array.isArray(e) ? e : [], r = t.conversationId || null, a = t.callId || null;
  return n.map((o) => ({
    ...o,
    conversationId: o.conversationId ?? r,
    callId: o.callId ?? a
  }));
}
function Bg(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  if (t.ok === !1) return [];
  const n = t.responseObject ?? t.data;
  return Array.isArray(n) ? n : [];
}
function bi(e, t) {
  if (!t) return [...e];
  const n = String(t.elevationId || "").trim();
  if (!n) return [...e];
  const r = { ...t, elevationId: n }, a = e.findIndex((i) => i.elevationId === n);
  if (a < 0) return [...e, r];
  const o = [...e];
  return o[a] = { ...o[a], ...r }, o;
}
function mb(e, t) {
  const n = String(t || "").trim();
  return n ? e.filter((r) => r.elevationId !== n) : [...e];
}
function vi(e) {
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
const _i = Wa("nexus-chat-react");
function xi(e) {
  if (!e || typeof e != "object") return [];
  const t = e, n = t.responseObject ?? t.data ?? t;
  if (Array.isArray(n)) return n;
  if (n && typeof n == "object") {
    const r = n.items || n.assets;
    if (Array.isArray(r)) return r;
  }
  return [];
}
function Dg(e) {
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
function Og({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: a }) {
  var U;
  const [o, i] = w([]), [l, c] = w("me"), [d, m] = w({ v: 1 }), [f, y] = w([]), [k, b] = w(null), [g, S] = w(null), [p, A] = w(null), [v, N] = w(!1), [T, C] = w(null), F = fe(
    () => [{ kind: "me", id: "me", label: "Me" }, ...o],
    [o]
  ), W = oe(async () => {
    if (n != null && n.send)
      try {
        const M = await n.send("anx.ai-agents.virtual-employees.list", {}), D = xi(M);
        i(
          D.map((q) => {
            if (!q || typeof q != "object") return null;
            const K = q, de = String(K.id || K._id || K.virtualEmployeeId || "");
            if (!de) return null;
            const V = String(K.displayName || K.name || de);
            return { kind: "agent", id: de, label: V };
          }).filter((q) => !!q)
        );
      } catch {
        i([]);
      }
  }, [n]), I = oe(async () => {
    if (n != null && n.send) {
      b(null);
      try {
        const M = await n.send("anx.inference.avatar-assets.list", {}), D = xi(M).map(Dg).filter((K) => !!K), q = a || null;
        y(
          D.filter(
            (K) => K.visibility === "public" && K.validationStatus === "verified" ? !0 : q != null && K.ownerId === q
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
    e && (W(), I());
  }, [e, W, I]), z(() => {
    const M = _i.get(l) || { v: 1 };
    m(Rr(M, { v: 1 })), S(null), A(null);
  }, [l]), !e) return null;
  const _ = (M) => {
    m((D) => Rr(D, { ...M, v: 1 }));
  }, E = async () => {
    if (d.vrmUrl && String(d.vrmUrl).startsWith("blob:")) {
      S("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    if (d.gestureManifestUrl && String(d.gestureManifestUrl).startsWith("blob:")) {
      S("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    N(!0), S(null), A(null);
    const M = { ...d, v: 1 };
    _i.set(l, M);
    const D = Gi(M);
    try {
      if (!(n != null && n.send)) {
        A("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const q = await n.send("anx.users.profile.update", {
          profile: D,
          ...D
        });
        if ((q == null ? void 0 : q.ok) === !1) {
          S(q.message || "Profile update failed");
          return;
        }
      } else {
        const q = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: D.presence,
          vrmUrl: D.vrmUrl,
          avatar3dUrl: D.avatar3dUrl,
          publicProfile: D
        });
        if ((q == null ? void 0 : q.ok) === !1) {
          S(q.message || "Agent update failed");
          return;
        }
      }
      A("Saved");
    } catch (q) {
      S(q instanceof Error ? q.message : String(q));
    } finally {
      N(!1);
    }
  }, P = async (M) => {
    if (!(!M || !(n != null && n.send))) {
      C(null), N(!0);
      try {
        const D = await M.arrayBuffer(), q = new Uint8Array(D);
        let K = "";
        for (let we = 0; we < q.length; we += 1) K += String.fromCharCode(q[we]);
        const de = btoa(K), V = M.name.toLowerCase(), ne = V.endsWith(".vrma") ? "vrma" : V.endsWith(".vrm") ? "vrm" : void 0, ue = await n.send("anx.inference.avatar-assets.upload", {
          filename: M.name,
          mimeType: M.type || "application/octet-stream",
          dataBase64: de,
          visibility: "private",
          license: "owner",
          ...ne ? { kind: ne } : {}
        });
        if ((ue == null ? void 0 : ue.ok) === !1) {
          C(ue.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const _e = ue.responseObject || ue.data, be = _e && typeof _e.id == "string" ? _e.id : null;
        if (be) {
          const we = vi({
            id: be,
            url: _e == null ? void 0 : _e.url,
            kind: (_e == null ? void 0 : _e.kind) || ne,
            validationStatus: (_e == null ? void 0 : _e.validationStatus) || "pending_admin"
          });
          we ? _(we) : C("Upload did not return a catalog URL.");
        } else
          C("Upload did not return a catalog asset id.");
        await I();
      } catch (D) {
        C(
          D instanceof Error ? D.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        N(!1);
      }
    }
  }, $ = async (M, D) => {
    if (!(!(n != null && n.send) || !r)) {
      N(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: M,
          validationStatus: D
        }), await I();
      } catch (q) {
        b(q instanceof Error ? q.message : "set-validation failed");
      } finally {
        N(!1);
      }
    }
  };
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__config-sheet",
      role: "dialog",
      "aria-label": "Chat config",
      onClick: (M) => M.stopPropagation(),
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
              onChange: (M) => c(M.target.value),
              children: F.map((M) => /* @__PURE__ */ s("option", { value: M.id, children: M.label }, M.id))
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
              onChange: (M) => {
                const D = M.target.value || null;
                if (D != null && D.startsWith("blob:")) {
                  C("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                _({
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
              onChange: (M) => {
                const D = M.target.value || null;
                if (D != null && D.startsWith("blob:")) {
                  C("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                _({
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
              onChange: (M) => _({ defaultMood: M.target.value || null })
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
              onChange: (M) => _({ voiceId: M.target.value || null, fishVoiceId: M.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__config-field nexus-chat__config-check", children: [
          /* @__PURE__ */ s(
            "input",
            {
              type: "checkbox",
              checked: ((U = d.settings) == null ? void 0 : U.lip_sync_enabled) !== !1,
              onChange: (M) => _({ settings: { ...d.settings, lip_sync_enabled: M.target.checked } })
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
              disabled: v || !n,
              onChange: (M) => {
                var D;
                return void P(((D = M.target.files) == null ? void 0 : D[0]) || null);
              }
            }
          ),
          T ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: T }) : null,
          /* @__PURE__ */ s("ul", { className: "nexus-chat__asset-list", children: f.map((M) => {
            var D, q;
            return /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !M.url || M.url.startsWith("blob:"),
                  onClick: () => {
                    const K = vi(M);
                    K && _(K);
                  },
                  children: "Use"
                }
              ),
              Lh(M) && M.url && !M.url.startsWith("blob:") ? /* @__PURE__ */ s(
                zt,
                {
                  src: M.url,
                  assetId: M.id,
                  alt: "",
                  className: "nexus-chat__asset-thumb",
                  style: { width: 40, height: 40, objectFit: "cover", borderRadius: 6 }
                }
              ) : null,
              /* @__PURE__ */ u("div", { children: [
                /* @__PURE__ */ u("div", { children: [
                  M.kind || "asset",
                  " · ",
                  M.validationStatus || "—",
                  " · ",
                  M.visibility || "—"
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "owner ",
                  M.ownerId || "—",
                  " · license ",
                  M.license || "—"
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "clamav: ",
                  ((D = M.details) == null ? void 0 : D.clamav) == null ? "—" : JSON.stringify(M.details.clamav)
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "aiReview: ",
                  ((q = M.details) == null ? void 0 : q.aiReview) == null ? "null" : JSON.stringify(M.details.aiReview)
                ] })
              ] }),
              r ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: v,
                    onClick: () => void $(M.id, "verified"),
                    children: "Verify"
                  }
                ),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: v,
                    onClick: () => void $(M.id, "rejected"),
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
            disabled: v,
            onClick: () => void E(),
            children: "Save presence"
          }
        ) }),
        g ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: g }) : null,
        p ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: p }) : null
      ]
    }
  ) });
}
function jg({
  conversationId: e,
  title: t,
  store: n = Dt
}) {
  const r = jr(e, n), a = r.speaking, o = r.autoVoice;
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
const Fg = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function qg(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const Ii = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function Hg(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function Ci(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return Bl(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const mc = "anx-chat-session-list:latest-only";
function Wg(e = !1) {
  try {
    const t = localStorage.getItem(mc);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function zg(e) {
  try {
    localStorage.setItem(mc, e ? "1" : "0");
  } catch {
  }
}
function wi(e) {
  const [t, n] = w("all"), [r, a] = w(""), [o, i] = w(!1), [l, c] = w(!1), [d, m] = w(() => Wg(!1)), [f, y] = w({}), [k, b] = w(null), g = G(null), p = e.identities.filter((_) => !e.hiddenKeys.includes(_.key)).length > 1, A = fe(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), v = (_) => {
    if (!_) return null;
    const E = e.identities.find((P) => P.orgId === _);
    return (E == null ? void 0 : E.label) || null;
  }, N = fe(() => {
    const _ = Ii.find((E) => E.id === t);
    return _ ? `Filter: ${_.label}` : "Filter";
  }, [t]), { rows: T, nestedByParent: C } = fe(() => {
    const _ = r.trim().toLowerCase(), { parents: E, children: P } = $m(e.rows), $ = /* @__PURE__ */ new Map();
    for (const M of E) {
      const D = Um(M, e.rows, {
        parentFocused: M.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      D.length && $.set(M.conversationId, D);
    }
    let U = [...E, ...P].filter((M) => Sm(M, t)).filter((M) => !_ || `${M.title} ${M.summary} ${M.agentName || ""}`.toLowerCase().includes(_) ? !0 : kn(M) ? !1 : ($.get(M.conversationId) || []).some(
      (q) => `${q.title} ${q.summary}`.toLowerCase().includes(_)
    )).sort((M, D) => D.updatedAt - M.updatedAt);
    return d && (U = Bm(U, { isActive: (M) => M.id === e.activeRowId })), { rows: U, nestedByParent: $ };
  }, [e.rows, e.activeRowId, t, r, d]), F = () => {
    i(!1), c(!1), b(null);
  };
  z(() => {
    const _ = (E) => {
      const P = g.current;
      P && E.target instanceof Node && P.contains(E.target) || (F(), y(($) => Object.values($).some(Boolean) ? {} : $));
    };
    return document.addEventListener("pointerdown", _, !0), () => document.removeEventListener("pointerdown", _, !0);
  }, []);
  const W = () => {
    m((_) => (zg(!_), !_));
  }, I = (_, E) => {
    E.preventDefault(), E.stopPropagation(), i(!1), c(!1), b({ row: _, x: E.clientX || 0, y: E.clientY || 0 });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__inbox", ref: g, children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ u("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ s("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ s(Sf, { className: "nexus-chat__session-search-icon", size: 14 }),
        /* @__PURE__ */ s(
          "input",
          {
            value: r,
            type: "search",
            onChange: (_) => a(_.target.value),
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
            title: N,
            "aria-label": N,
            "aria-haspopup": "listbox",
            "aria-expanded": o,
            onClick: (_) => {
              _.stopPropagation(), c(!1), i((E) => !E);
            },
            children: /* @__PURE__ */ s(kf, { size: 14 })
          }
        ),
        o ? /* @__PURE__ */ s("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: Ii.map((_) => /* @__PURE__ */ s(
          "li",
          {
            role: "option",
            "aria-selected": t === _.id,
            className: `nexus-chat__session-dropdown-item${t === _.id ? " is-active" : ""}`,
            onClick: (E) => {
              E.stopPropagation(), n(_.id), i(!1);
            },
            children: _.label
          },
          _.id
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
            onClick: (_) => {
              _.stopPropagation(), i(!1), c((E) => !E);
            },
            children: /* @__PURE__ */ s(Nf, { size: 15 })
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
                  onClick: (_) => {
                    var E;
                    _.stopPropagation(), c(!1), (E = e.onNewConversation) == null || E.call(e, "new-agent");
                  },
                  children: "Message agent"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (_) => {
                    var E;
                    _.stopPropagation(), c(!1), (E = e.onNewConversation) == null || E.call(e, "new-dm");
                  },
                  children: "Direct message"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (_) => {
                    var E;
                    _.stopPropagation(), c(!1), (E = e.onNewConversation) == null || E.call(e, "new-group");
                  },
                  children: "New group"
                }
              )
            ]
          }
        ) : null
      ] })
    ] }),
    e.identities.length > 1 ? /* @__PURE__ */ s("div", { className: "nexus-chat__identity-row", role: "toolbar", "aria-label": "Identities", children: e.identities.map((_) => {
      const E = e.hiddenKeys.includes(_.key), P = Om(_, e.identityStatus), $ = Bl(P), U = Hg(_);
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${_.orgId ? "" : " nexus-chat__identity-chip--private"}${E ? " is-hidden" : ""}${$ ? " is-error" : ""}`,
          title: Ci(_, E, P),
          "aria-label": Ci(_, E, P),
          "aria-pressed": !E,
          onClick: (M) => {
            M.stopPropagation(), e.onToggleIdentity(_.key);
          },
          children: U ? /* @__PURE__ */ s(
            zt,
            {
              src: U,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: yn(_.label) })
            }
          ) : /* @__PURE__ */ s("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: yn(_.label) }) })
        },
        _.key
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-quickbar", children: [
      /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: `nexus-chat__session-archive${e.archivedActive ? " is-active" : ""}`,
          onClick: (_) => {
            var E;
            _.stopPropagation(), (E = e.onOpenArchived) == null || E.call(e);
          },
          children: [
            /* @__PURE__ */ s(Af, { size: 12 }),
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
          onClick: (_) => {
            _.stopPropagation(), W();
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
      e.loading && !T.length ? [0, 1, 2, 3].map((_) => /* @__PURE__ */ s("div", { className: "nexus-chat__skeleton" }, _)) : null,
      !e.loading && !T.length ? /* @__PURE__ */ s("p", { className: "nexus-chat__empty", children: "No conversations yet. Start a chat with an agent." }) : null,
      T.map((_) => {
        var q;
        const E = qa(_, e.highlightAgentId), P = Lm(_, v(_.orgId)), $ = Rm(_, e.activityConnectionStatus || "disconnected"), U = C.get(_.conversationId) || [], M = !!f[_.conversationId], D = U.filter((K) => K.streaming).length;
        return /* @__PURE__ */ u(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === _.id ? " is-active" : ""}${E ? " nexus-chat__session-row--highlight" : ""}${M ? " is-nest-open" : ""}`,
            "aria-current": E ? "true" : void 0,
            onClick: () => e.onOpen(_),
            onContextMenu: (K) => I(_, K),
            children: [
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
                $a(_, p) ? /* @__PURE__ */ s(
                  zt,
                  {
                    src: $a(_, p) || "",
                    alt: ((q = _.ownerAttribution) == null ? void 0 : q.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-face", children: _.avatarUrl ? /* @__PURE__ */ s(
                    zt,
                    {
                      src: _.avatarUrl,
                      alt: "",
                      fallback: yn(_.avatarName || _.title)
                    }
                  ) : /* @__PURE__ */ s("span", { className: "nexus-chat__session-initials", children: yn(_.avatarName || _.title) }) }),
                  /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${$}`,
                      title: Pm($),
                      "aria-hidden": "true"
                    }
                  ),
                  _.kind === "agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--ai", children: "AI" }) : _.kind === "group" || _.kind === "room" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--group", children: "G" }) : null
                ] })
              ] }),
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-body", children: [
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-top", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-title", children: _.title }),
                  A.has(_.conversationId) ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--approval",
                      title: "Tool run awaiting approval",
                      children: "Approval"
                    }
                  ) : null,
                  _.streaming ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--streaming",
                      title: "Generating",
                      children: "…"
                    }
                  ) : null,
                  _.backgroundSubAgentCompleted && !U.length ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--done",
                      title: "Background subagent finished",
                      children: "Done"
                    }
                  ) : null,
                  _.unreadCount > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-unread", children: _.unreadCount }) : null,
                  /* @__PURE__ */ s(jg, { conversationId: _.conversationId, title: `Voice: ${_.title}` })
                ] }),
                U.length || _.activeSubAgentCount || _.summary || P ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-subtitle", children: [
                  U.length ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${D ? " is-live" : ""}${M ? " is-open" : ""}`,
                      "aria-expanded": M,
                      title: D ? `${D} running · click to ${M ? "collapse" : "expand"}` : `Subagents · click to ${M ? "collapse" : "expand"}`,
                      onClick: (K) => {
                        K.stopPropagation(), y((de) => de[_.conversationId] ? {} : { [_.conversationId]: !0 });
                      },
                      children: [
                        D ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: D && D === U.length ? D === 1 ? "1 subagent" : `${D} subagents` : D ? `${D}/${U.length} subagents` : U.length === 1 ? "1 subagent" : `${U.length} subagents` }),
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: M ? "▾" : "▸" })
                      ]
                    }
                  ) : _.activeSubAgentCount ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: _.activeSubAgentCount === 1 ? "1 subagent" : `${_.activeSubAgentCount} subagents` })
                  ] }) : _.summary ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-subtitle-text", children: _.summary }) : null,
                  P && !U.length && !_.activeSubAgentCount ? /* @__PURE__ */ s("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${P.tone}`, children: P.text }) : null
                ] }) : null,
                M && U.length ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest", role: "list", onClick: (K) => K.stopPropagation(), children: U.map((K) => /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${K.id === e.activeRowId ? " is-active" : ""}${K.streaming ? " is-live" : ""}`,
                    title: K.title,
                    onClick: (de) => {
                      de.stopPropagation(), e.onOpen(K);
                    },
                    children: [
                      /* @__PURE__ */ s(
                        "span",
                        {
                          className: `nexus-chat__session-nest-dot${K.streaming ? " is-live" : " is-done"}`,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-name", children: K.title }),
                      K.streaming ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-meta", children: "live" }) : K.unreadCount ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-meta is-unread", children: K.unreadCount }) : null
                    ]
                  },
                  K.id
                )) }) : null
              ] }),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__session-kebab",
                  title: "Actions",
                  "aria-label": `Actions for ${_.title}`,
                  onClick: (K) => I(_, K),
                  children: /* @__PURE__ */ s(Tf, { size: 14 })
                }
              )
            ]
          },
          _.id
        );
      })
    ] }),
    k ? /* @__PURE__ */ s(
      "div",
      {
        className: "nexus-chat__session-menu-root",
        role: "presentation",
        onClick: () => b(null),
        onContextMenu: (_) => {
          _.preventDefault(), b(null);
        },
        children: /* @__PURE__ */ s(
          "ul",
          {
            className: "nexus-chat__session-context",
            role: "menu",
            style: { top: k.y, left: k.x },
            children: qg(k.row).map((_) => /* @__PURE__ */ s(
              "li",
              {
                role: "menuitem",
                onClick: (E) => {
                  var P;
                  E.stopPropagation(), b(null), (P = e.onRowAction) == null || P.call(e, _, k.row);
                },
                children: Fg[_]
              },
              _
            ))
          }
        )
      }
    ) : null
  ] });
}
function ki(e) {
  return !e || e.type !== "agent" ? !1 : !!(e.scope === "org" || e.orgId);
}
function Vg(e, t) {
  const n = Array.isArray(e) ? e.filter(Boolean) : [];
  return t === "agent" ? n.filter((r) => r.type === "agent" || r.type === "asset_agent") : n.filter((r) => r.type === "user");
}
function Ni(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => String(r.name || "").toLowerCase().includes(n)) : e;
}
function Si(e) {
  return e.filter((t) => t.contacts.length);
}
function Kg(e, t, n = "general") {
  if (t !== "agent")
    return [{ id: "people", label: null, contacts: e }];
  const r = e.filter((d) => d.type === "agent"), a = e.filter((d) => d.type === "asset_agent"), o = r.filter((d) => !ki(d)), i = r.filter((d) => ki(d)), l = a.filter((d) => d.relation !== "operator"), c = a.filter((d) => d.relation === "operator");
  return Si(n === "assets" ? [
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ] : [
    { id: "own_agents", label: "Own agents", contacts: o },
    { id: "org_agents", label: "Org agents", contacts: i },
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ]);
}
function Gg(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const r of e) {
    const a = String((r == null ? void 0 : r.id) || "").trim();
    !a || t.has(a) || (t.add(a), n.push(r));
  }
  return n;
}
function bn(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Yg(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of [e.id, e.virtualEmployeeId, e.agentId, e.assetId]) {
    const r = bn(n);
    r && t.add(r);
  }
  for (const n of e.aliases || []) {
    const r = bn(n);
    r && t.add(r);
  }
  return Array.from(t);
}
function Jg(e) {
  const t = /* @__PURE__ */ new Map();
  for (const l of e.grants) {
    const c = bn(l == null ? void 0 : l.clientId);
    if (!c) continue;
    const d = bn(l.clientName) || c;
    t.has(c) || t.set(c, d);
  }
  const n = /* @__PURE__ */ new Map();
  for (const l of e.contacts)
    if (!(l.type !== "agent" && l.type !== "asset_agent"))
      for (const c of Yg(l))
        n.has(c) || n.set(c, l);
  const r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const l of e.installs) {
    if ((l == null ? void 0 : l.enabled) === !1) continue;
    const c = bn(l == null ? void 0 : l.oauthClientId);
    if (!c) continue;
    const d = l.target && typeof l.target == "object" ? l.target : {}, m = bn(d.veId);
    if (!m) continue;
    const f = n.get(m);
    if (!f) continue;
    let y = r.get(c);
    y || (y = [], r.set(c, y), a.set(c, /* @__PURE__ */ new Set()));
    const k = String(f.id || "").trim();
    !k || a.get(c).has(k) || (a.get(c).add(k), y.push(f));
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
function Xg(e) {
  return e.filter((t) => t.agents.length > 0).map((t) => ({ id: `app:${t.clientId}`, label: t.label, contacts: t.agents }));
}
function Ti(e, t = Date.now()) {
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
function Ai(e) {
  return e === "agent" ? "Message agent" : "Direct message";
}
function Mi(e, t) {
  return e !== "agent" ? "Search people…" : t === "assets" ? "Search assets…" : t === "apps" ? "Search app agents…" : "Search agents and assets…";
}
function Qg(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : t === "apps" ? "No app agents found" : "No agents found";
}
function Zg(e) {
  return String(e.id || "").trim();
}
function Ei(e) {
  const [t, n] = w(""), [r, a] = w(""), [o, i] = w("general"), [l, c] = w(!1);
  z(() => {
    e.open && (n(""), a(""), i("general"), c(!1));
  }, [e.open]), z(() => {
    if (!e.open) return;
    const b = (g) => {
      g.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", b), () => document.removeEventListener("keydown", b);
  }, [e.open, e.onClose]);
  const d = fe(() => {
    if (e.mode === "agent" && o === "apps")
      return Xg(e.apps || []).map((g) => ({
        ...g,
        contacts: Ni(g.contacts, t)
      }));
    const b = Ni(
      Gg(Vg(e.contacts, e.mode)),
      t
    );
    return Kg(b, e.mode, o);
  }, [e.contacts, e.mode, e.apps, o, t]), m = fe(
    () => d.reduce((b, g) => b + g.contacts.length, 0),
    [d]
  ), f = fe(
    () => new Set((e.resumableContactIds || []).map((b) => String(b || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  if (!e.open) return null;
  const y = e.mode === "agent", k = (b) => e.onSelect({
    contact: b,
    name: r.trim(),
    forceNew: y ? !0 : l
  });
  return /* @__PURE__ */ u("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": Ai(e.mode), children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__picker-backdrop", onClick: e.onClose }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ u("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ s("strong", { children: Ai(e.mode) }),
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
              onChange: (b) => a(b.target.value)
            }
          )
        ] }) : null,
        y ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-tabs", role: "tablist", children: [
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
            placeholder: Mi(e.mode, o),
            "aria-label": Mi(e.mode, o),
            onChange: (b) => n(b.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          d.map((b) => /* @__PURE__ */ u("li", { className: "nexus-chat__picker-group", children: [
            b.label ? /* @__PURE__ */ s("div", { className: "nexus-chat__picker-group-label", children: b.label }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__picker-group-list", children: b.contacts.map((g) => {
              var A;
              const S = Zg(g), p = y ? (A = e.lastByContactId) == null ? void 0 : A[S] : void 0;
              return /* @__PURE__ */ u("li", { className: "nexus-chat__picker-item", children: [
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": "false",
                    className: "nexus-chat__picker-row",
                    disabled: e.saving,
                    onClick: () => k(g),
                    children: [
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-avatar", children: g.avatarUrl ? /* @__PURE__ */ s(
                        zt,
                        {
                          src: g.avatarUrl,
                          alt: "",
                          fallback: yn(g.name)
                        }
                      ) : yn(g.name) }),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-name", children: g.name }),
                      e.mode === "dm" && f.has(S) ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
                      g.type === "asset_agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Asset" }) : null
                    ]
                  }
                ),
                y ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-row-actions", children: [
                  p && e.onOpenLast ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__picker-row-action",
                      disabled: e.saving,
                      title: `Open the last conversation (${Ti(p.updatedAt)})`,
                      onClick: () => {
                        var v;
                        return (v = e.onOpenLast) == null ? void 0 : v.call(e, g);
                      },
                      children: [
                        "Open last · ",
                        Ti(p.updatedAt)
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
                      onClick: () => k(g),
                      children: "New Chat"
                    }
                  )
                ] }) : null
              ] }, g.id);
            }) })
          ] }, b.id)),
          m ? null : /* @__PURE__ */ s("li", { className: "nexus-chat__picker-empty", children: Qg(e.mode, o) })
        ] })
      ] })
    ] })
  ] });
}
function Ta(e, t) {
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
async function ey(e, t) {
  const n = (i, l) => e.send(i, l).catch(() => null), [r, a, o] = await Promise.all([
    n("anx.oauth2.grants.list", { limit: 100 }),
    n("anx.oauth2.org.grants.list", { limit: 100 }),
    n("anx.ai-agents.app-installs.list", {})
  ]);
  return Jg({
    grants: [...Ta(r, ["items", "grants"]), ...Ta(a, ["items", "grants"])],
    installs: Ta(o, ["installs"]),
    contacts: t
  });
}
function is(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function ty(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: is(t, n) };
  }).filter((t) => t.id);
}
function ny(e) {
  return (e || []).filter((t) => t && t.type === "asset_agent").map((t) => {
    const n = String(t.assetId || ""), r = String(t.assetAgentKey || "");
    return {
      key: `asset_agent:${n}:${r}`,
      type: "asset_agent",
      id: n,
      assetAgentKey: r,
      label: is(t, r || n)
    };
  }).filter((t) => t.id && t.assetAgentKey);
}
function ry(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: is(t, t.id) })).filter((t) => t.id);
}
const Or = 30 * 24 * 3600, ay = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(Or), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function sy(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : Or;
}
function oy(e) {
  const [t, n] = w(""), [r, a] = w([]), [o, i] = w([]), [l, c] = w([]), [d, m] = w(String(Or));
  z(() => {
    e.open && (n(""), a([]), i([]), c([]), m(String(Or)));
  }, [e.open]), z(() => {
    if (!e.open) return;
    const p = (A) => {
      A.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", p), () => document.removeEventListener("keydown", p);
  }, [e.open, e.onCancel]);
  const f = fe(() => ty(e.contacts), [e.contacts]), y = fe(() => ny(e.contacts), [e.contacts]), k = fe(() => ry(e.contacts), [e.contacts]), b = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const g = (p, A, v) => {
    A(p.includes(v) ? p.filter((N) => N !== v) : [...p, v]);
  }, S = () => {
    if (!b) return;
    const p = [
      ...r.map((v) => f.find((N) => N.key === v)).filter((v) => !!v).map((v) => ({ type: "agent", id: v.id, displayName: v.label })),
      ...o.map((v) => y.find((N) => N.key === v)).filter((v) => !!v).map((v) => ({
        type: "asset_agent",
        id: v.id,
        assetAgentKey: v.assetAgentKey,
        displayName: v.label
      }))
    ], A = l.map((v) => k.find((N) => N.key === v)).filter((v) => !!v).map((v) => ({ type: "user", id: v.id, displayName: v.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: p,
      participants: A,
      messageTtlSeconds: sy(d),
      createInviteForHumans: A.length > 0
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
      ] }) : /* @__PURE__ */ u(dt, { children: [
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
              onChange: (p) => n(p.target.value),
              onKeyDown: (p) => {
                p.key === "Enter" && (p.preventDefault(), S());
              }
            }
          )
        ] }),
        f.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: f.map((p) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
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
        y.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Asset agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: y.map((p) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: o.includes(p.key),
                onChange: () => g(o, i, p.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: p.label })
          ] }, p.key)) })
        ] }) : null,
        k.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "People" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: k.map((p) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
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
        /* @__PURE__ */ u("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ s("span", { children: "Message retention" }),
          /* @__PURE__ */ s("select", { value: d, onChange: (p) => m(p.target.value), children: ay.map((p) => /* @__PURE__ */ s("option", { value: p.value, children: p.label }, p.value)) })
        ] }),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("div", { className: "nexus-chat__picker-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: e.saving, onClick: e.onCancel, children: "Cancel" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: !b,
              onClick: S,
              children: e.saving ? "Creating…" : "Create"
            }
          )
        ] })
      ] }) })
    ] })
  ] });
}
async function iy(e, t, n) {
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
  const { conversationId: r } = await en(e, t.id, t, { forceNew: !0 });
  return { conversationId: r, roomId: null };
}
const pc = 25;
async function ly(e, t) {
  const n = String(t.id || "").trim();
  if (!n) return null;
  let r;
  try {
    r = await e.listRooms();
  } catch {
    return null;
  }
  const a = String(t.name || "").trim().toLowerCase(), o = r.filter((i) => String(i.type || "") === "dm").filter((i) => a ? (Array.isArray(i.participantNames) ? i.participantNames : []).some((c) => String(c || "").trim().toLowerCase() === a) : !0).slice(0, pc);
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
async function cy(e) {
  let t;
  try {
    t = await e.listRooms();
  } catch {
    return [];
  }
  const n = t.filter((a) => String(a.type || "") === "dm").slice(0, pc), r = /* @__PURE__ */ new Set();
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
async function uy(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const o = await ly(e, t);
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
async function dy(e, t) {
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
const hy = 0.125, fy = -2, my = 3, gc = "anx-chat-text-scale-delta";
function _n(e) {
  return Number.isFinite(e) ? Math.max(fy, Math.min(my, Math.round(e))) : 0;
}
function py(e) {
  return 1 + _n(e) * hy;
}
function gy(e, t = "14px") {
  const n = _n(e);
  return n === 0 ? null : `calc(${t} * ${py(n)})`;
}
function yy(e = 0) {
  try {
    const t = localStorage.getItem(gc);
    return t == null ? _n(e) : _n(Number(t));
  } catch {
    return _n(e);
  }
}
function by(e) {
  try {
    localStorage.setItem(gc, String(_n(e)));
  } catch {
  }
}
function vy(e, t) {
  if (!e) return;
  const n = gy(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function _y(e) {
  var l, c;
  const t = !!((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) != null && c.trim()), n = yd({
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
    highlightAgentId: bd(e.highlightAgentId)
  };
}
function Ri({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const a = vd({ runs: e, ledger: t });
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
function Pi({
  className: e,
  compact: t,
  ...n
}) {
  const r = Yi(n);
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
function xy(e) {
  var r, a, o;
  const t = (a = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && a.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? Id(t, e.contactName) : ((o = e.contactName) == null ? void 0 : o.trim()) || "Nexus Chat",
    avatarUrl: xd((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: _d({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function Iy(e) {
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
const Li = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], Cy = {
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
function wy(e) {
  const t = Cy[e];
  return t || e.replace(/_/g, " ").replace(/\b\w/g, (n) => n.toUpperCase());
}
function Ui(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? null : e;
}
function $i(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function yc(e) {
  const t = Ui(e.snapshot), r = (Array.isArray(t == null ? void 0 : t.categories) ? t.categories : []).map((m) => Ui(m)).filter((m) => !!m).map((m) => ({
    category: String(m.category || "other"),
    tokens: $i(m.tokens) ?? 0,
    pct: $i(m.pct) ?? 0
  })).filter((m) => m.tokens > 0 || m.pct > 0);
  let a = 25;
  const o = r.map((m, f) => {
    const y = Math.max(0, Math.min(100, Math.round(m.pct))), k = {
      category: m.category,
      label: wy(m.category),
      pct: y,
      color: Li[f % Li.length] || "#aaaaaa",
      offset: a
    };
    return a -= y, k;
  }), i = Cd({
    snapshot: t ?? null,
    tokensUsed: e.tokensUsed ?? null,
    maxContextTokens: e.maxContextTokens ?? null
  }), l = i.pct, c = i.label, d = (t == null ? void 0 : t.measured) !== !1 && Array.isArray(t == null ? void 0 : t.categories);
  return { pct: l, tokenLabel: c, slices: o, measured: d };
}
function Fa({ model: e }) {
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
function ky({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, a] = w(!1), [o, i] = w(!1), [l, c] = w(null), d = e == null ? void 0 : e.usage, m = n ?? (e == null ? void 0 : e.conversationId) ?? null, f = !!(m && !(e != null && e.roomId) && (t != null && t.compactConversation)), y = yc({
    snapshot: d == null ? void 0 : d.contextSnapshot,
    tokensUsed: d == null ? void 0 : d.tokensUsed,
    maxContextTokens: d == null ? void 0 : d.maxContextTokens
  }), k = za(d), b = () => {
    !m || !t || (i(!0), c(null), t.compactConversation({ conversationId: m }).catch((g) => c(g instanceof Error ? g.message : "Compact failed")).finally(() => i(!1)));
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__column-meters", children: [
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__meter",
        "data-nexus-context": "",
        "aria-label": `Context ${y.pct == null ? "—" : `${y.pct}%`}`,
        title: "Context usage and prompt-cache hit rate",
        onClick: () => a(!0),
        children: /* @__PURE__ */ s(vn, { usage: d, compact: !0 })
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
          /* @__PURE__ */ s(Fa, { model: y }),
          y.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: y.slices.map((g) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: g.color } }),
              g.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              g.pct,
              "%"
            ] })
          ] }, g.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: y.tokenLabel }),
          k.hasAny ? /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(vn, { usage: d }) }) : null,
          f ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: o,
              onClick: b,
              children: o ? "Compacting…" : "Compact"
            }
          ) }) : null,
          l ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: l }) : null
        ]
      }
    ) }) : null
  ] });
}
function bc({
  levels: e,
  value: t,
  onChange: n
}) {
  if (e && !e.length) return null;
  const r = fl(e), a = ml(t, e), o = Math.max(0, r.indexOf(a));
  return /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning-head", children: [
      /* @__PURE__ */ s("span", { children: "Reasoning" }),
      /* @__PURE__ */ s("span", { "data-nexus-reasoning": "", children: Ar(a) })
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
        "aria-valuetext": Ar(a),
        "data-nexus-reasoning": "",
        onChange: (i) => {
          const l = r[Number(i.target.value)];
          l && n(l);
        }
      }
    ),
    /* @__PURE__ */ s("div", { className: "nexus-chat__reasoning-stops", children: r.map((i) => /* @__PURE__ */ s("span", { className: i === a ? "is-active" : void 0, children: Ar(i) }, i)) })
  ] });
}
const Bi = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function Aa(e) {
  const t = e.trim();
  if (!t || Bi.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || Bi.test(r) ? null : r;
}
function Ny(e) {
  const t = Aa(e.label || "");
  if (t) return t;
  const n = Aa(e.externalModelId || "");
  return n || Aa(e.id || "");
}
function Sy(e) {
  const t = Kr(Gr(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function Ty(e) {
  if (!e) return null;
  const t = {
    name: Ny(e),
    author: Sy(e),
    price: ss(e),
    intel: os(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function Ay(e, t, n) {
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
function My(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function Ey(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function Ry({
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
  modelsError: y = null,
  chat: k = null,
  conversationId: b = null
}) {
  const [g, S] = w(!1), [p, A] = w(!1), [v, N] = w(null), T = e == null ? void 0 : e.usage, C = b ?? (e == null ? void 0 : e.conversationId) ?? null, F = !!(C && !(e != null && e.roomId) && (k != null && k.compactConversation)), W = () => {
    !C || !k || (A(!0), N(null), k.compactConversation({ conversationId: C }).catch((U) => N(U instanceof Error ? U.message : "Compact failed")).finally(() => A(!1)));
  }, I = yc({
    snapshot: T == null ? void 0 : T.contextSnapshot,
    tokensUsed: T == null ? void 0 : T.tokensUsed,
    maxContextTokens: T == null ? void 0 : T.maxContextTokens
  }), _ = t.length ? Ty(f ?? null) : null, E = Ey(I), P = za(T), $ = My({
    modelsError: y,
    modelCount: t.length,
    loading: n
  });
  return m === "advanced" ? /* @__PURE__ */ u("details", { className: "nexus-chat__advanced", open: void 0, children: [
    /* @__PURE__ */ s("summary", { children: "Advanced" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__advanced-body", children: [
      c ? d : null,
      /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(
        Br,
        {
          models: t,
          value: r,
          loading: n,
          onChange: a
        }
      ) }),
      /* @__PURE__ */ s(
        bc,
        {
          levels: o,
          value: i,
          onChange: l
        }
      ),
      $ ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: y ? "alert" : void 0, children: $ }) : null,
      _ ? /* @__PURE__ */ u("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        _.name ? /* @__PURE__ */ s("strong", { children: _.name }) : null,
        _.author ? /* @__PURE__ */ s("span", { children: _.author }) : null,
        _.price ? /* @__PURE__ */ s("span", { title: "Catalog price", children: _.price }) : null,
        _.intel ? /* @__PURE__ */ s("span", { title: "Intelligence score", children: _.intel }) : null
      ] }) : null,
      E ? /* @__PURE__ */ u("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ s(Fa, { model: I }),
        I.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: I.slices.map((U) => /* @__PURE__ */ u("li", { children: [
          /* @__PURE__ */ u("span", { children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: U.color } }),
            U.label
          ] }),
          /* @__PURE__ */ u("span", { children: [
            U.pct,
            "%"
          ] })
        ] }, U.category)) }) : I.tokenLabel && I.tokenLabel !== "—" ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: I.tokenLabel }) : null
      ] }) : null,
      P.hasAny ? /* @__PURE__ */ s("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ s(vn, { usage: T }) }) : null
    ] })
  ] }) : c ? d ? /* @__PURE__ */ s("div", { className: "nexus-chat__usage", "data-nexus-surface": "nexus-login", children: d }) : null : /* @__PURE__ */ u("div", { className: "nexus-chat__usage", children: [
    /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(Br, { models: t, value: r, loading: n, onChange: a }) }),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__usage-bars-btn",
        "data-nexus-context": "",
        title: "Context usage and prompt-cache hit rate",
        onClick: () => S(!0),
        children: /* @__PURE__ */ s(vn, { usage: T, compact: !0 })
      }
    ),
    g ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => S(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (U) => U.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => S(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Fa, { model: I }),
          I.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: I.slices.map((U) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: U.color } }),
              U.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              U.pct,
              "%"
            ] })
          ] }, U.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: I.tokenLabel }),
          /* @__PURE__ */ s(vn, { usage: T }),
          F ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: p,
              onClick: W,
              children: p ? "Compacting…" : "Compact"
            }
          ) }) : null,
          v ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: v }) : null
        ]
      }
    ) }) : null
  ] });
}
function Py(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function Ly(e) {
  var l, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((d) => d.token && !t.has(d.key)), r = ((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) == null ? void 0 : c.trim()) || "", a = e.status || "active", o = [], i = [];
  return await Promise.all(
    n.map(async (d) => {
      try {
        const m = Py(
          await e.send(d, "anx.communicate.conversations.list", { limit: 50, status: a })
        ), f = km(m, ["conversations", "items", "rows"]);
        for (const y of f) {
          if (!y || typeof y != "object") continue;
          const k = $l(y, {
            key: d.key,
            label: d.label,
            logo: Dm(d),
            orgId: d.orgId
          });
          k && (r && !Dl([k], r).length || i.push(k));
        }
      } catch (m) {
        o.push(`${d.label}: ${m instanceof Error ? m.message : "Could not load conversations"}`);
      }
    })
  ), { rows: jl(i), errors: o };
}
function Uy(e) {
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
function $y(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  return t.data && typeof t.data == "object" ? t.data : t.responseObject && typeof t.responseObject == "object" ? t.responseObject : t;
}
function Di(e) {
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
function By(e) {
  return Array.isArray(e.messages) ? e.messages : Array.isArray(e.turns) ? e.turns : [];
}
async function Oi(e) {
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
    return t.rehydrateTurns(Di(a), { conversationId: r, detachStream: !0 }), { turnCount: a.length, via: "list" };
  if (n && e.expectsContent)
    try {
      const o = await n.send("anx.communicate.conversations.get", { conversationId: r });
      if (!(o && typeof o == "object" && "ok" in o && o.ok === !1)) {
        const l = By($y(o));
        if (l.length)
          return t.rehydrateTurns(Di(l), { conversationId: r, detachStream: !0 }), { turnCount: l.length, via: "get" };
      }
    } catch {
    }
  return t.rehydrateTurns([], { conversationId: r, detachStream: !0 }), { turnCount: 0, via: "none" };
}
function ji(e) {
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
const Dy = [];
function Oy({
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
  onHomeOpenApps: y,
  notificationsEnabled: k,
  onToggleNotifications: b,
  onConfigureNotifications: g,
  onHomeOpenUrl: S,
  onHomeOpenWidget: p,
  onHomeActionPerformed: A,
  openFileRequest: v,
  onHomeInstallApp: N,
  onHomeGrant: T,
  features: C,
  collapsed: F,
  className: W,
  layout: I = "app",
  onPostToHost: _,
  onInboxEvent: E,
  locale: P,
  isAdmin: $,
  currentUserId: U,
  identities: M = Dy,
  agentTarget: D = null,
  lockedAgent: q = null,
  highlightAgentId: K = null,
  conversationList: de,
  pageContext: V = null,
  tools: ne,
  clientTools: ue = null,
  pageTools: _e = null,
  confirmSurfaceSave: be,
  dataAccessTransport: we = "command",
  openQuestion: Ue = null,
  activePlan: ee = null,
  onQuestionAnswered: wt,
  voiceInterruptPolicy: re = "skip_current",
  voiceIdleTimeoutMs: xe,
  speakFallback: Ae = null,
  chunkingConfig: De = null,
  onError: ot,
  displayName: We,
  avatarUrl: ke,
  fallbackTransport: Xe = null,
  nexusUnavailable: Qe = !1,
  nexusLogin: Tt = null,
  modelPickerFilter: jt,
  permissionSummary: $e = null,
  workingOnLedger: Se,
  onChatReady: At,
  grantUrl: Mt,
  onOpenVoiceSettings: ht,
  voiceCostMinor: ze = null,
  voiceCostCurrency: Ut = null
}) {
  var Zs, eo, to, no, ro, ao, so, oo, io, lo, co, uo, ho;
  const Ze = G(null), ft = G(ot), He = G(() => {
  });
  ft.current = ot;
  const Te = G(At);
  Te.current = At;
  const J = G(null), me = G(""), le = fe(
    () => dh(C),
    [
      C == null ? void 0 : C.contacts,
      C == null ? void 0 : C.groups,
      C == null ? void 0 : C.aiGroups,
      C == null ? void 0 : C.userDatabases,
      C == null ? void 0 : C.modelPicker,
      C == null ? void 0 : C.modelPricing,
      C == null ? void 0 : C.publicEdgeBadges,
      C == null ? void 0 : C.agentContextDetails,
      C == null ? void 0 : C.agentApprovals,
      C == null ? void 0 : C.encryptionModes,
      C == null ? void 0 : C.spendLimits,
      C == null ? void 0 : C.calls,
      C == null ? void 0 : C.adminPanels
    ]
  ), Oe = G(Xe);
  Oe.current = Xe;
  const Me = G(ne);
  Me.current = ne;
  const je = G(ue);
  je.current = ue;
  const pe = G(_e);
  pe.current = _e;
  const ge = G(be);
  ge.current = be;
  const [Fe, nn] = w(0), Et = G(null);
  Et.current || (Et.current = wd({
    confirmSave: (h) => {
      const x = ge.current;
      return x ? x(h.label) : typeof window < "u" && typeof window.confirm == "function" ? window.confirm(`Save changes to “${h.label}”?`) : !0;
    }
  })), z(() => kd(() => nn((h) => h + 1)), []);
  const et = G(jt);
  et.current = jt;
  const Le = fe(() => {
    const h = q ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!h) return null;
    const x = ke !== void 0 ? ke || void 0 : h.avatarUrl;
    return Nd({
      ...h,
      displayName: We || h.displayName,
      avatarUrl: x
    });
  }, [
    q == null ? void 0 : q.virtualEmployeeId,
    q == null ? void 0 : q.displayName,
    q == null ? void 0 : q.avatarUrl,
    (Zs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Zs.virtualEmployeeId,
    (eo = t == null ? void 0 : t.lockedAgent) == null ? void 0 : eo.displayName,
    (to = t == null ? void 0 : t.lockedAgent) == null ? void 0 : to.avatarUrl,
    e,
    We,
    ke
  ]), ye = fe(
    () => _y({
      contacts: le.contacts,
      groups: le.groups,
      lockedAgent: Le,
      conversationList: de,
      highlightAgentId: K
    }),
    [le.contacts, le.groups, Le, de, K]
  ), it = G({}), $t = G({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), j = fe(() => {
    var R, X;
    if (e) return e;
    const h = n || (t == null ? void 0 : t.client);
    if (!h)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const x = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (L) => {
        var Q, ce, Ce, Be;
        (ce = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onScaRequired) == null || ce.call(Q, L), (Be = (Ce = it.current).onScaRequired) == null || Be.call(Ce, L);
      },
      onDataAccessApproval: (L) => {
        var Q, ce, Ce, Be;
        (ce = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onDataAccessApproval) == null || ce.call(Q, L), (Be = (Ce = it.current).onDataAccessApproval) == null || Be.call(Ce, L);
      },
      onPermissionElevationRequired: (L) => {
        var Q, ce, Ce, Be;
        (ce = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onPermissionElevationRequired) == null || ce.call(Q, L), (Be = (Ce = it.current).onPermissionElevationRequired) == null || Be.call(Ce, L);
      },
      onClientToolRequest: async (L) => {
        var Q, ce, Ce, Be;
        await ((ce = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onClientToolRequest) == null ? void 0 : ce.call(Q, L)), await ((Be = (Ce = it.current).onClientToolRequest) == null ? void 0 : Be.call(Ce, L));
      },
      onPendingPause: (L) => {
        var Q, ce, Ce, Be;
        (ce = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onPendingPause) == null || ce.call(Q, L), (Be = (Ce = it.current).onPendingPause) == null || Be.call(Ce, L);
      },
      onModeChanged: (L) => {
        var Q, ce, Ce, Be;
        (ce = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onModeChanged) == null || ce.call(Q, L), (Be = (Ce = it.current).onModeChanged) == null || Be.call(Ce, L);
      },
      onError: (L) => {
        var Be, gn, vr;
        (gn = (Be = t == null ? void 0 : t.hooks) == null ? void 0 : Be.onError) == null || gn.call(Be, L);
        const Q = Iy(L), ce = $t.current, Ce = Od({
          current: ce.sessionError,
          message: Q.message,
          code: Q.code,
          presence: ce.presence,
          nexusReplyDelivered: ce.nexusReplyDelivered
        });
        ce.sessionError = Ce, He.current(Ce), (vr = ft.current) == null || vr.call(ft, Q);
      }
    };
    return Sd({
      ...t,
      client: h,
      hooks: x,
      features: { ...t == null ? void 0 : t.features, ...hh(le) },
      lockedAgent: Le ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: Xe,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (R = Me.current) != null && R.length ? Me.current : t == null ? void 0 : t.tools,
      clientTools: (X = je.current) != null && X.length ? je.current : t == null ? void 0 : t.clientTools,
      pageTools: pe.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, le, Le, Xe]);
  z(() => {
    j.setHostPageContext(V ?? null);
  }, [j, V]), z(() => {
    var h;
    (h = Te.current) == null || h.call(Te, j);
  }, [j]), z(() => {
    Rh(
      j,
      Ah(pe.current ?? null, Et.current)
    );
  }, [j, _e, Fe]), z(() => {
    Mh(j, Me.current);
  }, [j, ne]), z(() => {
    Eh(j, je.current);
  }, [j, ue]);
  const se = n || (t == null ? void 0 : t.client), kt = G(j);
  kt.current = j;
  const B = G(se);
  B.current = se;
  const Y = G(null), [te, ve] = w(Td());
  z(() => {
    if (!se || !D) return;
    let h = !1;
    return Ad(se).resolve(D).then((R) => {
      h || ve((X) => Md(X, R.data));
    }).catch((R) => {
      const X = R && typeof R == "object" && "code" in R ? String(R.code) : "", L = R && typeof R == "object" && "httpStatus" in R ? Number(R.httpStatus) : void 0, Q = R && typeof R == "object" && "switchOffer" in R ? R.switchOffer : null;
      h || ve((ce) => Ed(ce, { httpStatus: L, code: X, switchOffer: Q }));
    }), () => {
      h = !0;
    };
  }, [se, D]);
  const { state: Z, panel: O } = mh(j), tt = Z.pendingPause ?? null, [Ve, lt] = w("none"), [bt, nt] = w(!1), [mt, pt] = w(!1), [Hn, Nn] = w(!1), [dn, rn] = w(!1), [Vt, Rt] = w(!1), [Wn, vt] = w(null), [Ft, hn] = w(null), [H, ie] = w([]), [Ie, Ee] = w([]), [gt, _t] = w(null), [Ke, Pt] = w("chat"), [ls, cs] = w(!1), [fn, xc] = w(P || "en"), [Yr, Ic] = w(r), [Cc, us] = w([]), [ds, Nt] = w(null), [zn, Sn] = w([]), [hs, Vn] = w(!1), [Kn, fs] = w([]), [mn, Tn] = w(null), [Ge, ms] = w(null), [An, ps] = w(!1), [Gn, wc] = w(() => yy(0)), [Kt, Jr] = w("background"), [kc, gs] = w(!1), [Ye, Xr] = w([]), ys = G([]);
  ys.current = Ye;
  const [Qr, Yn] = w(null), [Nc, Zr] = w(null), [Sc, Jn] = w([]), [Mn, ea] = w(!1), [ct, Gt] = w(null);
  z(() => {
    if (!ct || Ye.some((x) => x.id === ct)) return;
    const h = Ye.find((x) => x.modelRef === ct);
    h && Gt(h.id);
  }, [Ye, ct]);
  const [bs, Xn] = w("xhigh"), [vs, _s] = w([]), [xs, Qn] = w(null), [Tc, En] = w(null), [Ac, Zn] = w(!1), [Mc, Yt] = w(null), [Ec, er] = w(!1), [Rc, Is] = w(!1), [tr, ta] = w(!1), [Rn, pn] = w(!1), [Bt, Cs] = w(null), [ws, Pc] = w(!0), [nr, rr] = w(null), [ar, sr] = w(null), [ks, Pn] = w([]), [Ns, Lc] = w(
    null
  ), [Ln, Ss] = w(null);
  He.current = Ss;
  const Ts = oe((h) => {
    if (J.current = h, !h || !me.current) return;
    const x = me.current;
    me.current = "", h(x);
  }, []), or = oe((h) => {
    const x = J.current;
    if (x) {
      x(h);
      return;
    }
    me.current = rl(me.current, h);
  }, []);
  z(() => Rd((h) => {
    const x = Pd(h);
    ko({
      chat: j,
      message: x,
      ensureChatRoute: () => Pt("chat"),
      applyDraft: or
    });
  }), [or, j]);
  const an = (O == null ? void 0 : O.contactId) || Z.selectedAgentId, qt = fe(() => {
    const h = Ol(zn, Z.contacts);
    return ye.conversationList !== "drawer" || !Le ? h : Dl(h, Le.virtualEmployeeId);
  }, [zn, Z.contacts, ye.conversationList, Le]), qe = qt.find((h) => h.id === mn) || null, As = fe(() => {
    var L;
    const h = /* @__PURE__ */ new Set(), x = (L = O == null ? void 0 : O.turns) != null && L.length ? O.turns : Z.turns;
    for (const Q of x)
      for (const ce of Q.toolEvents || [])
        if (ce.status === "needs_approval") {
          const Ce = String(Q.conversationId || "");
          Ce && h.add(Ce);
        }
    const R = (O == null ? void 0 : O.conversationId) || Z.conversationId || "";
    return h.size || !R ? Array.from(h) : x.some(
      (Q) => (Q.toolEvents || []).some((ce) => ce.status === "needs_approval")
    ) ? [R] : [];
  }, [O == null ? void 0 : O.turns, O == null ? void 0 : O.conversationId, Z.turns, Z.conversationId]), ir = Bn(Z.contacts, an || (qe == null ? void 0 : qe.contactId) || "") || null, Re = ir || (qe ? {
    id: qe.contactId || qe.conversationId,
    name: qe.title,
    type: qe.kind === "agent" ? "agent" : qe.kind === "human" ? "user" : "group",
    avatarUrl: qe.avatarUrl,
    agentId: qe.kind === "agent" ? qe.contactId : null
  } : null), Ms = Bn(Z.contacts, gt || "") || null, he = (O == null ? void 0 : O.conversationId) || Z.conversationId, na = le.homeDashboard !== !1 && I !== "column", Uc = na && !F && (bt || !he && !Ge), ra = G(null), $c = fe(() => d || (t != null && t.cacheAdapter ? Io(t.cacheAdapter) : (ra.current || (ra.current = Io(new Ld())), ra.current)), [d, t == null ? void 0 : t.cacheAdapter]), yt = fe(() => M.find((h) => h.key === (qe == null ? void 0 : qe.identityKey)) || M.find((h) => h.token) || null, [M, qe == null ? void 0 : qe.identityKey]), sn = fe(
    () => {
      const h = (yt == null ? void 0 : yt.userId) || U || void 0, x = (yt == null ? void 0 : yt.orgId) || void 0;
      return {
        key: `${h || "anon"}:${x || "personal"}`,
        userId: h,
        orgId: x,
        locale: fn
      };
    },
    [yt, U, fn]
  ), Bc = fe(() => {
    const h = M.filter((x) => !!x.token).map((x) => ({
      key: x.key,
      label: x.label,
      userId: x.userId,
      orgId: x.orgId ?? void 0,
      role: x.role ?? void 0,
      kind: x.orgId ? "org" : "private",
      avatarUrl: x.orgLogo ?? x.avatarUrl ?? void 0
    }));
    return h.length ? h : [
      {
        key: sn.key,
        label: sn.orgId ? "Organisation" : "Private",
        userId: sn.userId,
        orgId: sn.orgId,
        kind: sn.orgId ? "org" : "private"
      }
    ];
  }, [M, sn]), Dc = oe(
    async (h, x, R) => {
      const X = se;
      if (!X) throw new Error("The chat client is not connected");
      const L = M.find((Q) => Q.key === h);
      return L && X.updateAuth && X.updateAuth({
        identity: {
          token: L.token,
          userId: L.userId,
          orgId: L.orgId,
          role: L.role,
          deviceId: L.deviceId
        }
      }), X.send(x, R);
    },
    [se, M]
  ), Oc = fe(() => {
    const h = se;
    return {
      async send(x, R, X) {
        if (!h) throw new Error("The chat client is not connected");
        return yt && h.updateAuth && h.updateAuth({
          identity: {
            token: yt.token,
            userId: yt.userId,
            orgId: yt.orgId,
            role: yt.role,
            deviceId: yt.deviceId
          }
        }), h.send(x, R, X);
      }
    };
  }, [se, yt]), Es = (((no = O == null ? void 0 : O.usage) == null ? void 0 : no.displayCostMinor) ?? ((ro = O == null ? void 0 : O.usage) == null ? void 0 : ro.costCents) ?? 0) + (ze ?? 0), Rs = Es > 0 ? Vl(
    Es,
    ((ao = O == null ? void 0 : O.usage) == null ? void 0 : ao.displayCurrency) ?? Ut ?? null
  ) : null, lr = jr(he), cr = lr.autoVoice, Ps = fe(() => {
    const h = he || "", x = h && qt.find((R) => R.conversationId === h) || (qe && (!h || qe.conversationId === h) ? qe : null);
    return x != null && x.ownerAttribution ? $a(x, !1) : null;
  }, [qe, he, qt]), St = Z.history, Ls = oe(() => {
    j.loadOlderHistory({ conversationId: he || void 0 });
  }, [j, he]), Un = fe(() => {
    if (!Ge) return null;
    const h = !!Ge.contactId;
    return {
      id: Ge.contactId || Ge.conversationId || "",
      name: Ge.title,
      type: Ge.roomId ? "group" : h ? "agent" : "user",
      avatarUrl: Ge.avatarUrl,
      agentId: null
    };
  }, [Ge]), aa = fe(() => {
    if (!Ge) return !1;
    const h = (O == null ? void 0 : O.conversationId) || Z.conversationId || "", x = (O == null ? void 0 : O.roomId) || "";
    return !h && !x ? !1 : !!(Ge.conversationId && Ge.conversationId === h || Ge.roomId && Ge.roomId === x);
  }, [O == null ? void 0 : O.conversationId, O == null ? void 0 : O.roomId, Ge, Z.conversationId]), on = aa ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...Un, avatarUrl: (Un == null ? void 0 : Un.avatarUrl) || (Re == null ? void 0 : Re.avatarUrl) || null }
  ) : Re || Un;
  z(() => {
    if (!Ge) return;
    const h = (O == null ? void 0 : O.conversationId) || Z.conversationId || "", x = (O == null ? void 0 : O.roomId) || "";
    !h && !x || aa || Ge.roomId && !h || Ge.conversationId && !x || ms(null);
  }, [O == null ? void 0 : O.conversationId, O == null ? void 0 : O.roomId, aa, Ge, Z.conversationId]);
  const Us = fe(() => {
    var h;
    return mn || (he ? ((h = qt.find((x) => x.conversationId === he)) == null ? void 0 : h.id) ?? null : null);
  }, [mn, he, qt]), rt = xy({
    lockedAgent: Le,
    contactName: We || (on == null ? void 0 : on.name),
    contactSelected: !!on,
    serverAvatarUrl: on == null ? void 0 : on.avatarUrl,
    hostAvatarUrl: ke,
    fallback: Qe
  }), Jt = fe(() => {
    const h = Ye.find((x) => x.id === ct);
    return h ? Ud(
      h.externalModelId || h.id,
      h.category,
      h.capabilities
    ) ?? [] : null;
  }, [Ye, ct]), ur = fe(
    () => $d((O == null ? void 0 : O.turns) || Z.turns),
    [O == null ? void 0 : O.turns, Z.turns]
  ), dr = fe(
    () => $e ? Yi($e) : null,
    [$e]
  ), hr = fe(
    () => Jt && !Jt.length ? null : ml(bs, Jt),
    [bs, Jt]
  ), $s = fe(
    () => ig(ct, Ye),
    [ct, Ye]
  ), sa = !!(O != null && O.streaming || Z.streaming), Bs = G(null);
  Bs.current = he ?? null;
  const Ds = G(null);
  z(() => {
    let h = j.getState().streaming;
    return j.subscribe(() => {
      const x = j.getState();
      h && !x.streaming && (Ds.current = {
        conversationId: x.conversationId ?? null,
        at: Date.now()
      }), h = x.streaming;
    });
  }, [j]);
  const jc = oe(
    (h) => {
      var mo, po;
      const x = (h == null ? void 0 : h.data) || {}, R = typeof x.conversationId == "string" ? x.conversationId : "";
      if (!R) return;
      const X = typeof x.unreadDelta == "number" ? x.unreadDelta : 0, L = typeof x.kind == "string" ? x.kind : "", Q = !!X || L === "message" || L === "new_message", ce = kt.current.getState(), Ce = ce.turns[ce.turns.length - 1], Be = !!(Ce && Ce.role === "assistant" && (Ce.text || "").trim()), gn = Ds.current, vr = Be && (ce.streaming || !!(gn && gn.conversationId === R && Date.now() - gn.at < 1e4));
      if (typeof x.generationInProgress == "boolean" || L === "generation") {
        const cn = x.generationInProgress === !0;
        if (Sn(
          (un) => un.map(
            ($n) => $n.conversationId === R ? { ...$n, streaming: cn, updatedAt: Date.now() } : $n
          )
        ), !Q) {
          cn || (mo = Y.current) == null || mo.call(Y), E == null || E(h);
          return;
        }
      }
      if (!Q) return;
      const fo = typeof x.preview == "string" ? x.preview : "";
      Sn(
        (cn) => cn.map(
          (un) => un.conversationId === R ? {
            ...un,
            unreadCount: Math.max(0, (un.unreadCount || 0) + (X || 0)),
            ...fo ? { summary: fo } : {},
            updatedAt: Date.now()
          } : un
        )
      );
      const Zc = Bs.current === R, eu = typeof document > "u" || document.visibilityState === "visible";
      if (Zc && eu) {
        const cn = typeof x.messageId == "string" ? x.messageId : null;
        !(cn ? kt.current.getState().turns.some(($n) => $n.id === cn) : !1) && !vr && Oi({
          chat: kt.current,
          client: B.current,
          conversationId: R,
          expectsContent: !0
        });
      } else
        (po = Y.current) == null || po.call(Y);
      E == null || E(h);
    },
    [j, se, E]
  ), Pe = ph({
    chat: j,
    client: se,
    conversationId: he,
    contactId: an,
    contactStatus: ir == null ? void 0 : ir.contactStatus,
    streaming: sa,
    nexusUnavailable: Qe,
    fallbackTransport: Xe,
    onInboxEvent: jc
  });
  $t.current = {
    presence: Pe.presence,
    nexusReplyDelivered: Pe.nexusReplyDelivered,
    sessionError: Ln
  }, z(() => {
    Pe.presence !== "online" && !Pe.nexusReplyDelivered || Ss((h) => h && Bd(h) ? null : h);
  }, [Pe.nexusReplyDelivered, Pe.presence]);
  const ln = oe(
    (h) => {
      Lc(h), _ == null || _({
        type: "scaRequired",
        authRequestId: h.authRequestId,
        command: h.command
      });
    },
    [_]
  );
  z(() => {
    it.current.onScaRequired = ln, it.current.onDataAccessApproval = (h) => {
      const x = ji(h);
      x && sr(x);
    }, it.current.onPermissionElevationRequired = (h) => {
      Pn(
        (x) => bi(
          x,
          yi([h], {
            conversationId: he,
            callId: (h == null ? void 0 : h.callId) ?? null
          })[0] ?? h
        )
      );
    }, it.current.onClientToolRequest = async (h) => {
      rr(h);
    };
  }, [ln, he]), z(() => {
    Pn([]);
  }, [he]), z(() => {
    if (!rt.mountGrants || !(se != null && se.send) || !he) return;
    let h = !1;
    return (async () => {
      try {
        const [x, R] = await Promise.all([
          se.send("anx.ai-agents.elevations.list", {
            conversationId: he,
            status: ["pending"]
          }),
          se.send("anx.communicate.conversations.get", { conversationId: he }).catch(() => null)
        ]);
        if (h) return;
        const X = fc(Bg(x)), L = R && typeof R == "object" ? R.responseObject ?? R.data ?? R : null, Q = L && typeof L == "object" ? (() => {
          const ce = L, Ce = typeof ce.pendingClientToolCallId == "string" ? ce.pendingClientToolCallId : "", Be = ce.pendingPause && typeof ce.pendingPause.callId == "string" ? ce.pendingPause.callId : "";
          return Ce || Be;
        })() : "";
        Pn(
          yi(X, {
            conversationId: he,
            callId: Q || null
          })
        );
      } catch {
      }
    })(), () => {
      h = !0;
    };
  }, [rt.mountGrants, se, he]), z(() => {
    if (!(t != null && t.hooks)) return;
    const h = t.hooks, x = { ...h };
    return h.onScaRequired = (R) => {
      var X;
      (X = x.onScaRequired) == null || X.call(x, R), ln(R);
    }, h.onDataAccessApproval = (R) => {
      var L;
      (L = x.onDataAccessApproval) == null || L.call(x, R);
      const X = ji(R);
      X && sr(X);
    }, h.onPermissionElevationRequired = (R) => {
      var X;
      (X = x.onPermissionElevationRequired) == null || X.call(x, R), Pn((L) => bi(L, R));
    }, h.onClientToolRequest = async (R) => {
      var X;
      await ((X = x.onClientToolRequest) == null ? void 0 : X.call(x, R)), rr(R);
    }, () => {
      Object.assign(h, x);
    };
  }, [t, ln]), z(() => {
    Ze.current && Yr && Qi(Ze.current, Yr);
  }, [Yr]), z(() => {
    vy(Ze.current, Gn);
  }, [Gn]);
  const Os = oe(() => {
    he && Dt.setAutoVoice(he, !cr);
  }, [he, cr]), js = oe((h) => {
    wc((x) => {
      const R = Math.max(-2, Math.min(3, h));
      return R === x ? x : (by(R), R);
    });
  }, []), ut = oe(async () => {
    if (!ye.showConversationList) return;
    const h = ye.conversationList === "drawer" ? Le : null;
    Nt(null);
    const x = !!(M.length && se);
    try {
      await j.loadContacts();
    } catch (R) {
      if (Nt(R instanceof Error ? R.message : "Could not load contacts"), !x) return;
    }
    if (x) {
      Vn(!0);
      try {
        const R = await Ly({
          identities: M,
          hiddenKeys: Kn,
          lockedAgent: h,
          status: An ? "archived" : "active",
          send: Uy(se)
        });
        Sn(R.rows), R.errors.length && !R.rows.length ? Nt(R.errors.join(" ")) : R.errors.length && Nt(R.errors[0]);
      } catch (R) {
        Nt(R instanceof Error ? R.message : "Could not load conversations");
      } finally {
        Vn(!1);
      }
      return;
    }
    Vn(!0);
    try {
      try {
        const R = await j.listConversations({
          status: An ? "archived" : "active",
          limit: 100
        });
        us(h ? vo(R, h) : R), Sn(
          Hm(
            h ? vo(R, h) : R,
            j.getState().contacts
          )
        );
      } catch (R) {
        us([]), Sn([]), Nt(R instanceof Error ? R.message : "Could not load conversations");
      }
    } finally {
      Vn(!1);
    }
  }, [j, ye.showConversationList, ye.conversationList, se, M, Kn, Le == null ? void 0 : Le.virtualEmployeeId, An]);
  Y.current = ut, z(() => {
    ye.conversationList === "drawer" && !Rn || ut();
  }, [ut, ye.conversationList, Rn]), z(() => {
    !ye.showContactsTab && ye.showRoomsTab && lt("rooms"), !ye.showContactsTab && !ye.showRoomsTab && lt("none");
  }, [ye.showContactsTab, ye.showRoomsTab]);
  const fr = oe(
    async (h) => {
      if (nt(!1), Le && !qa(
        {
          virtualEmployeeId: h.virtualEmployeeId,
          agentId: h.agentId,
          contactId: h.contactId,
          id: h.contactId
        },
        Le.virtualEmployeeId
      ))
        return;
      ye.showConversationDrawer && pn(!1);
      const x = M.find((ce) => ce.key === h.identityKey), R = se;
      x && (R != null && R.updateAuth) && R.updateAuth({
        identity: {
          token: x.token,
          userId: x.userId,
          orgId: x.orgId,
          role: x.role,
          deviceId: x.deviceId
        }
      }), Tn(h.id), ye.showConversationDrawer && pn(!1);
      const X = jm(
        h,
        (ce) => Bn(j.getState().contacts, ce)
      );
      ms({
        title: h.title,
        avatarUrl: h.avatarUrl,
        contactId: X ?? h.contactId ?? null,
        conversationId: h.conversationId || null,
        roomId: h.roomId
      });
      const L = h.lastModelId ?? null, Q = L ? Ye.find((ce) => ce.id === L || ce.modelRef === L) : null;
      if (Gt((Q == null ? void 0 : Q.id) ?? L), h.roomId && !h.conversationId) {
        j.rehydrateTurns([], { roomId: h.roomId, detachStream: !0 });
        try {
          await j.streamInit({ roomId: h.roomId });
        } catch (ce) {
          Nt(ce instanceof Error ? ce.message : "Could not open the room");
        }
        return;
      }
      if (!(!h.conversationId || !se))
        try {
          await Oi({
            chat: j,
            client: se,
            conversationId: h.conversationId,
            expectsContent: h.messageCount > 0 || !!h.summary
          }), await j.streamInit({ conversationId: h.conversationId, contactId: X });
        } catch (ce) {
          Nt(ce instanceof Error ? ce.message : "Could not open conversation");
        }
    },
    [j, ye.showConversationDrawer, se, M, Le, Ye]
  ), Fc = oe(
    async (h, x) => {
      const R = qt.find((X) => X.conversationId === h);
      if (R) {
        await fr(R);
        return;
      }
      nt(!1);
      try {
        await j.loadThreadHistory(h, { limit: 50 }), await j.streamInit({ conversationId: h, contactId: x }), j.observeSubAgents({ conversationId: h });
      } catch (X) {
        Nt(X instanceof Error ? X.message : "Could not open conversation");
      }
    },
    [qt, fr, j]
  ), mr = oe(
    async (h, x) => {
      const R = await j.resetConversation(h, x || void 0);
      j.rehydrateTurns([], { conversationId: R.conversationId, detachStream: !0 }), await j.streamInit({ conversationId: R.conversationId, contactId: h.id }), j.observeSubAgents({ conversationId: R.conversationId });
    },
    [j]
  ), Fs = oe(
    async (h, x) => {
      Nt(null);
      const R = se, X = M.find((L) => L.key === x.identityKey);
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
        if (h === "rename") {
          const Q = (window.prompt("Rename conversation", x.title) || "").trim();
          if (!Q || Q === x.title) return;
          x.kind === "group" || x.kind === "room" ? await j.updateRoom({ roomId: x.conversationId, name: Q }) : se && await se.send("anx.communicate.conversations.update", {
            conversationId: x.conversationId,
            title: Q
          });
        } else if (h === "archive")
          await j.archiveConversation(x.conversationId);
        else if (h === "delete")
          await j.deleteConversation(x.conversationId);
        else if (h === "reset") {
          const L = Bn(j.getState().contacts, x.contactId || "");
          L && await mr(L, x.conversationId);
        } else h === "leave_group" && await j.leaveRoom({ roomId: x.conversationId, action: "leave" });
        await ut();
      } catch (L) {
        Nt(L instanceof Error ? L.message : "The action failed");
      }
    },
    [j, se, M, ut, mr]
  ), qs = oe(
    (h) => {
      if (vt(null), hn(null), h === "new-group") {
        if (!ye.showRoomsTab) return;
        rn(!0);
        return;
      }
      if (ye.showContactsTab) {
        if (h === "new-agent") {
          pt(!0);
          return;
        }
        Nn(!0), cy(j).then(ie).catch(() => ie([]));
      }
    },
    [j, ye.showContactsTab, ye.showRoomsTab]
  ), qc = oe(
    async (h) => {
      Rt(!0), vt(null);
      try {
        await iy(j, h.contact, { title: h.name }), pt(!1), Tn(null), await ut();
      } catch (x) {
        vt(x instanceof Error ? x.message : "Could not start the conversation");
      } finally {
        Rt(!1);
      }
    },
    [j, ut]
  ), Hs = G(Z.contacts);
  Hs.current = Z.contacts, z(() => {
    if (!mt || !se) return;
    let h = !1;
    return ey(se, Hs.current).then((x) => {
      h || Ee(x);
    }).catch(() => {
      h || Ee([]);
    }), () => {
      h = !0;
    };
  }, [mt, se]);
  const Hc = fe(() => {
    const h = {};
    for (const x of zn) {
      const R = String(x.contactId || "").trim();
      if (!R || !x.conversationId) continue;
      const X = h[R];
      (!X || x.updatedAt > X.updatedAt) && (h[R] = { conversationId: x.conversationId, updatedAt: x.updatedAt });
    }
    return h;
  }, [zn]), Wc = oe(
    async (h) => {
      Rt(!0), vt(null);
      try {
        await en(j, h.id, h, { forceNew: !1 }), pt(!1), Tn(null), await ut();
      } catch (x) {
        vt(x instanceof Error ? x.message : "Could not open the conversation");
      } finally {
        Rt(!1);
      }
    },
    [j, ut]
  ), zc = oe(
    async (h) => {
      Rt(!0), vt(null);
      try {
        await uy(j, h.contact, {
          title: h.name,
          forceNew: h.forceNew
        }), Nn(!1), Tn(null), await ut();
      } catch (x) {
        vt(x instanceof Error ? x.message : "Could not start the direct message");
      } finally {
        Rt(!1);
      }
    },
    [j, ut]
  ), Vc = oe(
    async (h) => {
      Rt(!0), vt(null);
      try {
        const { roomId: x, inviteCode: R } = await dy(j, h);
        Tn(null), await ut(), R ? hn({ token: R, expiresAt: "" }) : rn(!1);
      } catch (x) {
        vt(x instanceof Error ? x.message : "Could not create the room");
      } finally {
        Rt(!1);
      }
    },
    [j, ut]
  );
  z(() => {
    const h = window.localStorage, x = To(h);
    x != null && ta(x), Cs(of(h));
    let R = !1;
    return mf().then((X) => {
      R || Pc(X);
    }), () => {
      R = !0;
    };
  }, []), z(() => {
    const h = !!(he || an || mn), x = window.matchMedia("(max-width: 720px)").matches;
    af({
      stored: To(window.localStorage),
      narrow: x,
      threadOpen: h
    }) === !0 && ta(!0);
  }, [an, mn, he]), z(() => {
    if (Qe) {
      Xr([]), Yn(null), Zr(null), Jn([]), ea(!1);
      return;
    }
    let h = !1;
    ea(!0), Yn(null);
    const x = (Re == null ? void 0 : Re.virtualEmployeeId) || void 0;
    return (se ? og(se, { employeeId: x }) : j.listAvailableModels().then(
      (X) => X.models.map((L) => ({
        id: L.id,
        modelRef: L.modelRef,
        label: L.displayName,
        externalModelId: L.externalModelId || void 0,
        providerId: L.providerId,
        intelligenceIndex: L.intelligenceIndex,
        inputPerM: null,
        outputPerM: null,
        cachedPerM: null,
        cachedPerMSource: null,
        costCurrency: null,
        chatPriceCreditsPerMillion: L.chatPriceCreditsPerMillion,
        preferredHostingType: L.preferredHostingType || void 0,
        availableHostingTypes: L.availableHostingTypes || [],
        visionSupported: L.visionSupported,
        capabilities: L.capabilities,
        category: L.category,
        dataPolicyBadges: L.dataPolicyBadges
      }))
    )).then((X) => {
      var Ce;
      if (h) return;
      const L = et.current, Q = L ? X.filter(L) : X;
      Xr(Q), Yn(null), Zr(((Ce = X.defaultModelId) == null ? void 0 : Ce.trim()) || null);
    }).catch((X) => {
      if (!h) {
        Xr([]), Zr(null);
        const L = X instanceof Error ? X.message.trim() : "";
        Yn(L || "Models could not be loaded.");
      }
    }).finally(() => {
      h || ea(!1);
    }), () => {
      h = !0;
    };
  }, [j, se, Re == null ? void 0 : Re.virtualEmployeeId, Qe]), z(() => {
    if (!se || Qe) {
      Jn([]);
      return;
    }
    let h = !1;
    return Vi(se, "stt").then((x) => {
      h || Jn(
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
      console.warn("anx.chat.stt models failed", x instanceof Error ? x.message : x), h || Jn([]);
    }), () => {
      h = !0;
    };
  }, [se, Qe]), z(() => {
    Qe || j.observeSubAgents({ conversationId: he || null });
  }, [j, he, Qe]);
  const oa = oe(async () => {
    var h, x, R, X;
    if (!(se != null && se.send) || !he) {
      En(null);
      return;
    }
    Zn(!0), Yt(null);
    try {
      const L = await se.send("anx.workspace.list", {
        conversationId: he
      });
      if ((L == null ? void 0 : L.ok) === !1) {
        Yt(L.message || "Failed to list workspace"), En(null);
        return;
      }
      const Q = ((h = L == null ? void 0 : L.data) == null ? void 0 : h.items) || ((x = L == null ? void 0 : L.data) == null ? void 0 : x.workspaces) || ((R = L == null ? void 0 : L.responseObject) == null ? void 0 : R.items) || ((X = L == null ? void 0 : L.responseObject) == null ? void 0 : X.workspaces) || [];
      En(Array.isArray(Q) && Q[0] ? Q[0] : null);
    } catch (L) {
      Yt(L instanceof Error ? L.message : String(L)), En(null);
    } finally {
      Zn(!1);
    }
  }, [se, he]);
  z(() => {
    oa();
  }, [oa]);
  const Kc = oe(
    async (h, x) => {
      var R, X;
      if (se != null && se.send) {
        Zn(!0), Yt(null);
        try {
          const L = await se.send("anx.workspace.get", { workspaceId: h });
          if ((L == null ? void 0 : L.ok) === !1) {
            Yt(L.message || "Workspace not found");
            return;
          }
          const Q = ((R = L == null ? void 0 : L.data) == null ? void 0 : R.workspace) ?? ((X = L == null ? void 0 : L.responseObject) == null ? void 0 : X.workspace) ?? (L == null ? void 0 : L.data) ?? (L == null ? void 0 : L.responseObject);
          if (!(Q != null && Q.id)) {
            Yt("Workspace not found");
            return;
          }
          En({
            id: String(Q.id),
            name: Q.name ?? x ?? null,
            items: Array.isArray(Q.items) ? Q.items : []
          }), er(!0);
        } catch (L) {
          Yt(L instanceof Error ? L.message : String(L));
        } finally {
          Zn(!1);
        }
      }
    },
    [se]
  );
  z(() => {
    if (!_) return;
    const h = Z.contacts.reduce((x, R) => x + (R.unreadCount || 0), 0);
    _({ type: "unread", count: h });
  }, [_, Z.contacts]), z(() => {
    if (!_) return;
    let h = null;
    return h = nl({
      postToHost: _,
      onFromHost: (x) => {
        var R, X;
        if (x.type === "theme" && Ic(x.theme), x.type === "locale" && xc(x.locale), x.type === "route" && (Pt(x.route === "scene" ? "scene" : "chat"), x.route === "scene" && cs(!0)), x.type === "appRoute" && j.setAppRouteContext(x.context), x.type === "wakeUnlock" && ((R = j.setWakeUnlocked) == null || R.call(j, x.unlocked)), x.type === "openContact" && x.contactId) {
          if (Le && x.contactId !== Le.virtualEmployeeId) return;
          en(j, x.contactId).then((L) => {
            const Q = L.lastModelId ?? null, ce = Q ? ys.current.find((Ce) => Ce.id === Q || Ce.modelRef === Q) : null;
            Gt((ce == null ? void 0 : ce.id) ?? Q);
          });
        }
        if (x.type === "prefillComposer") {
          const L = (X = x.contactId) == null ? void 0 : X.trim(), Q = Le && L && L !== Le.virtualEmployeeId ? { ...x, contactId: void 0 } : x;
          ko({
            chat: j,
            message: Q,
            ensureChatRoute: () => Pt("chat"),
            applyDraft: or
          });
        }
      }
    }), () => h == null ? void 0 : h.dispose();
  }, [or, j, Le, _]);
  const Xt = oe((h) => {
    const x = `${h.id}:${h.name}`;
    _s((R) => R.some((X) => X.tabId === x) ? R : [...R, { ...h, tabId: x }]), Qn(x);
  }, []), pr = (v == null ? void 0 : v.token) ?? 0, Ws = G(0);
  z(() => {
    !v || !pr || Ws.current !== pr && (Ws.current = pr, Xt(v.file));
  }, [v, pr, Xt]);
  const zs = oe((h) => {
    _s((x) => {
      const R = x.filter((X) => X.tabId !== h);
      return Qn((X) => {
        var L;
        return X !== h ? X : ((L = R[R.length - 1]) == null ? void 0 : L.tabId) || null;
      }), R;
    });
  }, []), Gc = oe(async () => {
    Re && await mr(Re, he);
  }, [Re, he, mr]), Vs = Ye.find((h) => h.id === ct) || null, Yc = Ay(Ye, ct, Nc), at = nf({
    prefs: Bt,
    phoneAvailable: ws,
    models: [...Ye, ...Sc],
    directSupported: So(Vs),
    preferWorkload: (Bt == null ? void 0 : Bt.method) !== "phone"
  }), Ks = Dd(at.sttModel), gr = Ha(Ye), yr = (h) => {
    Cs(h), lf(window.localStorage, h);
  }, Jc = () => {
    ta((h) => {
      const x = !h;
      return rf(window.localStorage, x), x;
    });
  }, Gs = o == null ? void 0 : o.header, Ys = o == null ? void 0 : o.headerActions, Js = o == null ? void 0 : o.empty, Xc = le.adminPanels && Ke === "admin", ia = (so = O == null ? void 0 : O.turns) != null && so.length ? O.turns : Z.turns, Xs = ye.showConversationDrawer && Rn && !F ? /* @__PURE__ */ s("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => pn(!1), children: /* @__PURE__ */ u(
    "aside",
    {
      className: "nexus-chat__past-dialog",
      role: "dialog",
      "aria-label": "Past conversations",
      onClick: (h) => h.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__past-dialog-head", children: [
          /* @__PURE__ */ s("strong", { children: "Past conversations" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => pn(!1), children: "Close" })
        ] }),
        /* @__PURE__ */ s(
          wi,
          {
            identities: M,
            hiddenKeys: Kn,
            rows: qt,
            loading: hs,
            error: ds,
            activeRowId: Us,
            activityConnectionStatus: Pe.presence,
            pendingApprovalConversationIds: As,
            archivedActive: An,
            onToggleIdentity: (h) => fs(
              (x) => x.includes(h) ? x.filter((R) => R !== h) : [...x, h]
            ),
            onOpen: (h) => void fr(h),
            onRetry: () => void ut(),
            onOpenArchived: () => ps((h) => !h),
            onNewConversation: qs,
            onRowAction: (h, x) => void Fs(h, x)
          }
        )
      ]
    }
  ) }) : null, Qs = rt.mountGrants && ks.length ? /* @__PURE__ */ s(
    hc,
    {
      prompts: ks,
      client: se,
      chat: j,
      conversationId: he,
      onChange: Pn,
      onSca: ln
    }
  ) : null;
  if (I === "column")
    return /* @__PURE__ */ u(
      "div",
      {
        ref: Ze,
        className: `nexus-chat nexus-chat--column${W ? ` ${W}` : ""}`,
        lang: fn,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-bar", children: [
            ye.showConversationDrawer ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__past",
                "aria-label": "Past conversations",
                "aria-expanded": Rn,
                onClick: () => pn((h) => !h),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ s("span", {}),
            /* @__PURE__ */ s(ky, { panel: O, chat: j, conversationId: he })
          ] }),
          Xs,
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-thread", children: [
            ur.length || Se && Se.length ? /* @__PURE__ */ s(Ri, { runs: ur, ledger: Se }) : null,
            dr && !_o(dr) ? /* @__PURE__ */ u("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ s("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ s(Pi, { ...$e || {} })
            ] }) : null,
            Ln ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Ln }) }) : null,
            rt.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ s(gi, { info: Ns }),
              nr ? /* @__PURE__ */ s(
                ci,
                {
                  request: nr,
                  chat: j,
                  onResolved: () => rr(null)
                }
              ) : null,
              ar ? /* @__PURE__ */ s(
                hi,
                {
                  prompt: ar,
                  client: se,
                  dataAccessTransport: we,
                  conversationId: he,
                  chat: j,
                  onResponded: () => sr(null),
                  onSca: ln
                }
              ) : null,
              tt ? /* @__PURE__ */ s(
                si,
                {
                  card: tt,
                  chat: j,
                  onResolved: () => {
                  }
                }
              ) : null,
              Ue ? /* @__PURE__ */ s(
                ii,
                {
                  question: Ue,
                  chat: j,
                  conversationId: he,
                  onAnswered: wt
                }
              ) : null
            ] }) : null,
            ee ? /* @__PURE__ */ s(li, { plan: oi(ee) }) : null,
            rt.mountApprovals ? /* @__PURE__ */ s(Ho, { chat: j, turns: ia }) : null,
            rt.mountSubagents ? /* @__PURE__ */ s(Vo, { chat: j, client: se, turns: ia }) : null,
            /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
              rt.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ s(
                Pr,
                {
                  turns: ia,
                  streaming: (O == null ? void 0 : O.streaming) || Z.streaming,
                  empty: "",
                  chat: j,
                  conversationId: he,
                  onOpenFile: Xt,
                  historyHasMore: St == null ? void 0 : St.hasMore,
                  historyLoadingMore: St == null ? void 0 : St.loadingMore,
                  onLoadOlder: Ls
                }
              ),
              /* @__PURE__ */ s(
                ai,
                {
                  tabs: vs,
                  activeTabId: xs,
                  onSelectTab: Qn,
                  onCloseTab: zs
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__model-row", children: [
            le.modelPicker ? /* @__PURE__ */ s(
              Br,
              {
                models: Ye,
                value: ct,
                loading: Mn,
                onChange: Gt
              }
            ) : null,
            /* @__PURE__ */ s(
              bc,
              {
                levels: Jt,
                value: hr,
                onChange: Xn
              }
            ),
            Rs ? /* @__PURE__ */ s(
              "span",
              {
                className: "nexus-chat__model-row-cost",
                title: "Conversation cost (LLM + speech)",
                children: Rs
              }
            ) : null
          ] }),
          Qr ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: "alert", children: Qr }) : null,
          D ? /* @__PURE__ */ s(
            Oo,
            {
              gate: te,
              onSelectFunding: (h) => ve((x) => xo(x, h))
            }
          ) : null,
          Qs,
          /* @__PURE__ */ s(
            Uo,
            {
              chat: j,
              contacts: Z.contacts,
              conversationId: he,
              contactId: an,
              streaming: sa,
              slots: o,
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
              models: Ye,
              modelsLoading: Mn,
              selectedModelId: ct,
              onSelectModel: Gt,
              modelOverride: $s,
              reasoningEffort: hr,
              reasoningLevels: Jt,
              onReasoningEffort: Xn,
              showModelPicker: !1,
              autoVoice: cr,
              onToggleAutoVoice: Os,
              ttsEnabled: le.tts,
              idleTimeoutMs: xe,
              speakFallback: Ae,
              chunkingConfig: De ?? void 0,
              voiceInterruptPolicy: re,
              textScaleDelta: Gn,
              onTextScaleDelta: js,
              dictationEnabled: le.dictation,
              dictationMethod: at.method,
              sttModelId: ((oo = at.sttModel) == null ? void 0 : oo.id) || ((io = at.sttModel) == null ? void 0 : io.modelRef) || null,
              sttLive: Ks,
              grantMissing: !!Qe,
              dictationNote: at.note,
              commandClient: se,
              onOpenFile: Xt,
              hideCompact: !0,
              callsEnabled: le.calls,
              onRegisterDraftSetter: Ts
            }
          )
        ]
      }
    );
  const la = le.voice && (ls || Ke === "scene"), Qc = !!(F || Ke === "scene"), br = !F && Ke !== "scene";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: Ze,
      className: `nexus-chat${F ? " nexus-chat--collapsed" : ""}${W ? ` ${W}` : ""}`,
      lang: fn,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__header", children: Gs ? /* @__PURE__ */ s(Gs, { chat: j, locale: fn }) : /* @__PURE__ */ u(dt, { children: [
          ye.showConversationDrawer ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Past conversations",
              "aria-expanded": Rn,
              onClick: () => pn((h) => !h),
              children: "Past conversations"
            }
          ) : null,
          ye.showSidebar ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": tr ? "Show conversations" : "Hide conversations",
              "aria-expanded": !tr,
              onClick: Jc,
              children: tr ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ u("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
              Ps ? /* @__PURE__ */ s(
                zt,
                {
                  src: Ps,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              rt.avatarUrl ? /* @__PURE__ */ s(
                zt,
                {
                  src: rt.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ s("span", { children: rt.title }),
            dr && !_o(dr) ? /* @__PURE__ */ s(Pi, { ...$e || {}, compact: !0 }) : null
          ] }),
          Re ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                cs(!0), Jr("background");
              },
              children: "Call"
            }
          ) : null,
          Ys ? /* @__PURE__ */ s(Ys, { chat: j, contact: Re }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => gs(!0), children: "Config" }),
          le.adminPanels ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => Pt((h) => h === "admin" ? "chat" : "admin"),
              children: "Admin"
            }
          ) : null,
          _ ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => _({ type: "minimize" }),
              children: "−"
            }
          ) : null
        ] }) }),
        (lo = Z.permissionDenied) != null && lo.length ? /* @__PURE__ */ u("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ u("span", { children: [
            "This app is missing",
            " ",
            Z.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          Mt ? /* @__PURE__ */ s("a", { href: Mt, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        Xc ? /* @__PURE__ */ s(kp, {}) : /* @__PURE__ */ u("div", { className: "nexus-chat__shell", children: [
          ye.showSidebar && !F && !tr ? /* @__PURE__ */ u("aside", { className: "nexus-chat__sidebar", children: [
            na || ye.showContactsTab || ye.showRoomsTab ? /* @__PURE__ */ u("div", { className: "nexus-chat__tabs", children: [
              na ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab nexus-chat__tab--home${bt ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": bt,
                  "aria-label": "Home",
                  title: "Home",
                  onClick: () => {
                    nt(!0), lt("none");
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
              ye.showContactsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${Ve === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": Ve === "contacts",
                  onClick: () => {
                    nt(!1), lt((h) => h === "contacts" ? "none" : "contacts");
                  },
                  children: "Contacts"
                }
              ) : null,
              ye.showRoomsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${Ve === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": Ve === "rooms",
                  onClick: () => {
                    nt(!1), lt((h) => h === "rooms" ? "none" : "rooms");
                  },
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ s(
              wi,
              {
                identities: M,
                hiddenKeys: Kn,
                rows: qt,
                loading: hs,
                error: ds,
                activeRowId: Us,
                highlightAgentId: ye.highlightAgentId,
                activityConnectionStatus: Pe.presence,
                pendingApprovalConversationIds: As,
                archivedActive: An,
                onToggleIdentity: (h) => fs(
                  (x) => x.includes(h) ? x.filter((R) => R !== h) : [...x, h]
                ),
                onOpen: (h) => void fr(h),
                onRetry: () => void ut(),
                onOpenArchived: () => ps((h) => !h),
                onNewConversation: qs,
                onRowAction: (h, x) => void Fs(h, x)
              }
            ),
            Ve === "contacts" && ye.showNewDm ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ s(
              $h,
              {
                chat: j,
                contacts: Z.contacts,
                conversationRows: Cc,
                activeContactId: an,
                highlightAgentId: ye.highlightAgentId,
                slots: o,
                onActionSheet: ye.showContactSheet ? (h) => _t(h) : void 0
              }
            ) }) : null,
            Ve === "rooms" && ye.showRoomsTab ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ s(ap, { chat: j }) }) : null
          ] }) : null,
          Xs,
          /* @__PURE__ */ u("main", { className: "nexus-chat__main", children: [
            ls && Kt === "background" ? (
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
                /* @__PURE__ */ s("span", { children: rt.title }),
                [
                  ["background", "Background"],
                  ["transcript", "Transcript"],
                  ["avatar", "Avatar"]
                ].map(([h, x]) => /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Kt === h ? " is-on" : ""}`,
                    "aria-pressed": Kt === h,
                    "aria-label": x,
                    title: x,
                    onClick: () => Jr(h),
                    children: x
                  },
                  h
                ))
              ] })
            ) : null,
            Ln ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Ln }) }) : null,
            Uc ? /* @__PURE__ */ s(
              lh,
              {
                chat: j,
                client: Oc,
                identity: sn,
                identities: Bc,
                sendAs: Dc,
                cache: $c,
                publicFilesBaseUrl: m ?? (t == null ? void 0 : t.publicFilesBaseUrl) ?? void 0,
                portalBaseUrl: f,
                notificationsEnabled: k,
                onToggleNotifications: b,
                onConfigureNotifications: g,
                layout: i,
                applets: l,
                widgets: c,
                locale: fn,
                onOpenUrl: S,
                onOpenFile: Xt,
                onOpenConversation: Fc,
                onOpenWorkspace: Kc,
                onOpenApps: y,
                onOpenWidget: p,
                onActionPerformed: A,
                onInstallApp: N,
                onGrant: T,
                onError: (h) => Nt(h)
              }
            ) : /* @__PURE__ */ u(dt, { children: [
              rt.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
                /* @__PURE__ */ s(gi, { info: Ns }),
                nr ? /* @__PURE__ */ s(
                  ci,
                  {
                    request: nr,
                    chat: j,
                    onResolved: () => rr(null)
                  }
                ) : null,
                ar ? /* @__PURE__ */ s(
                  hi,
                  {
                    prompt: ar,
                    client: se,
                    dataAccessTransport: we,
                    conversationId: he,
                    chat: j,
                    onResponded: () => sr(null),
                    onSca: ln
                  }
                ) : null,
                tt ? /* @__PURE__ */ s(
                  si,
                  {
                    card: tt,
                    chat: j,
                    onResolved: () => {
                    }
                  }
                ) : null,
                Ue ? /* @__PURE__ */ s(
                  ii,
                  {
                    question: Ue,
                    chat: j,
                    conversationId: he,
                    onAnswered: wt
                  }
                ) : null
              ] }) : null,
              ee ? /* @__PURE__ */ s(li, { plan: oi(ee) }) : null,
              rt.mountApprovals ? /* @__PURE__ */ s(Ho, { chat: j, turns: (O == null ? void 0 : O.turns) || Z.turns }) : null,
              ur.length || Se && Se.length ? /* @__PURE__ */ s(Ri, { runs: ur, ledger: Se }) : null,
              rt.mountSubagents ? /* @__PURE__ */ s(
                Vo,
                {
                  chat: j,
                  client: se,
                  turns: (O == null ? void 0 : O.turns) || Z.turns
                }
              ) : null,
              /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
                rt.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
                la ? /* @__PURE__ */ s("div", { style: Kt === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ s(
                  rp,
                  {
                    chat: j,
                    client: se,
                    contact: Re,
                    conversationId: he,
                    theme: a,
                    turns: (O == null ? void 0 : O.turns) || [],
                    streaming: (O == null ? void 0 : O.streaming) || Z.streaming,
                    collapsed: Qc,
                    view: Kt,
                    autoStart: !0,
                    autoSpeak: Kt !== "background",
                    ttsEnabled: le.tts,
                    idleTimeoutMs: xe,
                    speakFallback: Ae,
                    chunkingConfig: De ?? void 0,
                    vrmEnabled: le.companionVrm,
                    onView: Jr,
                    onVoiceActive: (h) => _ == null ? void 0 : _({ type: "voiceActive", active: h }),
                    onVoiceState: (h) => _ == null ? void 0 : _({
                      type: "voiceState",
                      active: h.active,
                      muted: h.muted,
                      status: h.status,
                      title: rt.title,
                      avatarUrl: (Re == null ? void 0 : Re.avatarUrl) || null,
                      errorMessage: h.errorMessage,
                      contactId: (Re == null ? void 0 : Re.id) ?? null,
                      agentId: (Re == null ? void 0 : Re.agentId) ?? (Re == null ? void 0 : Re.virtualEmployeeId) ?? null
                    })
                  }
                ) }) : null,
                Kt === "background" || !la ? /* @__PURE__ */ s(
                  Pr,
                  {
                    turns: (O == null ? void 0 : O.turns) || Z.turns,
                    streaming: (O == null ? void 0 : O.streaming) || Z.streaming,
                    empty: Js ? /* @__PURE__ */ s(Js, {}) : rt.empty,
                    chat: j,
                    conversationId: he,
                    onOpenFile: Xt,
                    historyHasMore: St == null ? void 0 : St.hasMore,
                    historyLoadingMore: St == null ? void 0 : St.loadingMore,
                    onLoadOlder: Ls,
                    speakingTurnId: lr.turnId,
                    autoVoice: lr.autoVoice,
                    onCancelSpeak: () => {
                      he && Dt.cancelSpeech(he);
                    },
                    onToggleAutoVoice: () => {
                      he && Dt.setAutoVoice(he, !lr.autoVoice);
                    },
                    onOpenVoiceSettings: ht
                  }
                ) : null,
                /* @__PURE__ */ s(
                  ai,
                  {
                    tabs: vs,
                    activeTabId: xs,
                    onSelectTab: Qn,
                    onCloseTab: zs
                  }
                )
              ] }),
              br && D ? /* @__PURE__ */ s(
                Oo,
                {
                  gate: te,
                  onSelectFunding: (h) => ve((x) => xo(x, h))
                }
              ) : null,
              br ? /* @__PURE__ */ s(
                Ry,
                {
                  panel: O,
                  models: le.modelPicker ? Ye : [],
                  modelsLoading: Mn,
                  selectedModelId: ct,
                  onSelectModel: Gt,
                  reasoningLevels: Jt,
                  reasoningEffort: hr,
                  onReasoningEffort: Xn,
                  unavailable: Qe,
                  nexusLogin: Tt,
                  effectiveModel: Yc,
                  modelsError: Qr,
                  chat: j,
                  conversationId: he
                }
              ) : null,
              br ? Qs : null,
              br ? /* @__PURE__ */ s(
                Uo,
                {
                  chat: j,
                  contacts: Z.contacts,
                  conversationId: he,
                  contactId: an,
                  streaming: sa,
                  slots: o,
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
                  models: Ye,
                  modelsLoading: Mn,
                  selectedModelId: ct,
                  onSelectModel: Gt,
                  modelOverride: $s,
                  reasoningEffort: hr,
                  reasoningLevels: Jt,
                  onReasoningEffort: Xn,
                  showModelPicker: cf(),
                  autoVoice: cr,
                  onToggleAutoVoice: Os,
                  ttsEnabled: le.tts,
                  idleTimeoutMs: xe,
                  speakFallback: Ae,
                  chunkingConfig: De ?? void 0,
                  autoSpeak: Kt === "background" || !la,
                  voiceInterruptPolicy: re,
                  textScaleDelta: Gn,
                  onTextScaleDelta: js,
                  dictationEnabled: le.dictation,
                  dictationMethod: at.method,
                  sttModelId: ((co = at.sttModel) == null ? void 0 : co.id) || ((uo = at.sttModel) == null ? void 0 : uo.modelRef) || null,
                  sttLive: Ks,
                  grantMissing: !!Qe,
                  dictationNote: at.note,
                  commandClient: se,
                  onOpenFile: Xt,
                  hideCompact: !0,
                  callsEnabled: le.calls,
                  onRegisterDraftSetter: Ts
                }
              ) : null
            ] })
          ] })
        ] }),
        ye.showContactSheet && Ms ? /* @__PURE__ */ s(
          Wm,
          {
            contact: Ms,
            chat: j,
            client: se,
            onClose: () => _t(null)
          }
        ) : null,
        /* @__PURE__ */ s(
          Tg,
          {
            open: Ec,
            client: se,
            conversationId: he,
            workspace: Tc,
            loading: Ac,
            error: Mc,
            onClose: () => er(!1),
            onChanged: () => void oa(),
            onError: (h) => Yt(h),
            onOpenItem: (h) => Xt({
              id: h.fileId || h.id,
              name: h.label || h.fileId || h.id,
              mimeType: h.mimeType,
              url: h.url || h.previewUrl || h.downloadUrl,
              downloadUrl: h.downloadUrl || h.url
            }),
            onUpload: () => {
              er(!1);
            }
          }
        ),
        kc ? /* @__PURE__ */ u("div", { className: "nexus-chat__sheet", role: "dialog", "aria-label": "Chat options", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-handle" }),
          /* @__PURE__ */ u("fieldset", { className: "nexus-chat__dictation", children: [
            /* @__PURE__ */ s("legend", { children: "Voice input" }),
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: at.method === "phone",
                  disabled: !ws,
                  onChange: () => yr({ method: "phone", sttModelId: (Bt == null ? void 0 : Bt.sttModelId) || null })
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
                  checked: at.method === "model",
                  disabled: !gr.length,
                  onChange: () => {
                    var h, x;
                    return yr({
                      method: "model",
                      sttModelId: ((h = at.sttModel) == null ? void 0 : h.id) || ((x = gr[0]) == null ? void 0 : x.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            at.method === "model" && gr.length ? /* @__PURE__ */ s(
              "select",
              {
                "aria-label": "Speech model",
                value: ((ho = at.sttModel) == null ? void 0 : ho.id) || "",
                onChange: (h) => yr({ method: "model", sttModelId: h.target.value || null }),
                children: gr.map((h) => /* @__PURE__ */ s("option", { value: h.id || h.modelRef, children: h.label || h.id }, h.id || h.modelRef))
              }
            ) : null,
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: at.method === "direct",
                  disabled: !So(Vs),
                  onChange: () => yr({ method: "direct", sttModelId: (Bt == null ? void 0 : Bt.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            at.note ? /* @__PURE__ */ s("p", { className: "nexus-chat__hint", children: at.note }) : null
          ] }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => Is(!0), children: "Avatar config" }),
          Re ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => void Gc(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => er(!0), children: "Workspace" }),
          le.modelPicker ? /* @__PURE__ */ s(
            Br,
            {
              models: Ye,
              value: ct,
              loading: Mn,
              onChange: Gt
            }
          ) : null,
          /* @__PURE__ */ s(
            wp,
            {
              panel: O,
              chat: j,
              client: se,
              conversationId: he,
              voiceCostMinor: ze,
              voiceCostCurrency: Ut
            }
          ),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => gs(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ s(
          Og,
          {
            open: Rc,
            onClose: () => Is(!1),
            client: se,
            isAdmin: $,
            currentUserId: U
          }
        ),
        /* @__PURE__ */ s(
          Ei,
          {
            open: mt,
            mode: "agent",
            contacts: Z.contacts,
            allowName: !0,
            apps: Ie,
            lastByContactId: Hc,
            onOpenLast: (h) => void Wc(h),
            saving: Vt,
            error: Wn,
            onClose: () => pt(!1),
            onSelect: (h) => void qc(h)
          }
        ),
        /* @__PURE__ */ s(
          Ei,
          {
            open: Hn,
            mode: "dm",
            contacts: Z.contacts,
            allowName: !0,
            resumableContactIds: H,
            saving: Vt,
            error: Wn,
            onClose: () => Nn(!1),
            onSelect: (h) => void zc(h)
          }
        ),
        /* @__PURE__ */ s(
          oy,
          {
            open: dn,
            contacts: Z.contacts,
            saving: Vt,
            error: Wn,
            inviteToken: Ft == null ? void 0 : Ft.token,
            inviteExpiresAt: Ft == null ? void 0 : Ft.expiresAt,
            onCancel: () => {
              rn(!1), hn(null), vt(null);
            },
            onDone: () => {
              rn(!1), hn(null);
            },
            onSubmit: (h) => void Vc(h)
          }
        )
      ]
    }
  );
}
const vc = {
  kind: "latest",
  label: "Latest conversation"
};
function jy(e) {
  return e.split(/\s+/).filter(Boolean).slice(0, 2).map((t) => {
    var n;
    return ((n = t[0]) == null ? void 0 : n.toUpperCase()) ?? "";
  }).join("") || "?";
}
function Fy({
  prompt: e,
  targets: t,
  onSelect: n,
  onClose: r
}) {
  const a = [vc, ...t], o = "var(--nx-surface, #12181e)", i = "var(--nx-border-soft, #2a3642)", l = "var(--nx-text, #e8eef6)", c = "var(--nx-text-muted, #93a1b0)", d = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: "100%",
    padding: "8px 10px",
    border: 0,
    borderBottom: `1px solid ${i}`,
    background: "transparent",
    color: l,
    font: "inherit",
    fontSize: 12,
    textAlign: "left",
    cursor: "pointer"
  };
  return /* @__PURE__ */ s(
    "div",
    {
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 70,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.45)"
      },
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Send prompt to chat",
      children: /* @__PURE__ */ u("div", { style: { width: 380, maxWidth: "94vw", maxHeight: "80vh", display: "flex", flexDirection: "column", background: o, color: l, border: `1px solid ${i}`, borderRadius: 12, overflow: "hidden" }, children: [
        /* @__PURE__ */ u("div", { style: { display: "flex", alignItems: "center", padding: "10px 12px", borderBottom: `1px solid ${i}` }, children: [
          /* @__PURE__ */ s("strong", { style: { fontSize: 13 }, children: "Send prompt to chat" }),
          /* @__PURE__ */ s("span", { style: { flex: 1 } }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              onClick: r,
              "aria-label": "Close",
              style: { background: "transparent", border: 0, color: c, cursor: "pointer", fontSize: 14 },
              children: "✕"
            }
          )
        ] }),
        /* @__PURE__ */ s("p", { style: { margin: 0, padding: "8px 12px", fontSize: 11, color: c, borderBottom: `1px solid ${i}`, maxHeight: 64, overflow: "hidden" }, children: e.length > 160 ? `${e.slice(0, 157)}…` : e }),
        /* @__PURE__ */ s("div", { style: { overflow: "auto" }, children: a.map((m, f) => /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            style: d,
            onClick: () => n(m),
            children: [
              /* @__PURE__ */ s(
                "span",
                {
                  style: {
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "var(--nx-surface-alt, #1a232c)",
                    color: c,
                    fontSize: 10,
                    overflow: "hidden",
                    flexShrink: 0
                  },
                  children: m.avatarUrl ? /* @__PURE__ */ s("img", { src: m.avatarUrl, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : m.kind === "latest" ? "↩" : jy(m.label)
                }
              ),
              /* @__PURE__ */ u("span", { style: { display: "flex", flexDirection: "column", minWidth: 0 }, children: [
                /* @__PURE__ */ s("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: m.label }),
                m.subtitle ? /* @__PURE__ */ s("span", { style: { fontSize: 10, color: c, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: m.subtitle }) : null
              ] })
            ]
          },
          `${m.kind}:${m.id ?? f}`
        )) }),
        /* @__PURE__ */ s("p", { style: { margin: 0, padding: "8px 12px", fontSize: 10, color: c }, children: "The prompt is inserted into the composer; nothing is sent automatically." })
      ] })
    }
  );
}
function pb({
  prompt: e,
  preferredAgentId: t,
  preferredAgentLabel: n,
  targets: r = [],
  label: a = "Edit with AI",
  source: o,
  disabled: i = !1,
  onForwarded: l,
  className: c,
  style: d
}) {
  const [m, f] = w(!1), y = oe(
    (v) => {
      e.trim() && (jd({
        text: e,
        ...o ? { source: o } : {},
        ...v.id ? { contactId: v.id } : {}
      }), l == null || l(v));
    },
    [e, o, l]
  ), k = oe(() => {
    if (t) {
      y({ kind: "agent", id: t, label: n ?? "App agent" });
      return;
    }
    y(vc);
  }, [t, n, y]), b = fe(() => {
    const v = [...r];
    return t && !v.some((N) => N.id === t) && v.unshift({
      kind: "agent",
      id: t,
      label: n ?? "App agent"
    }), v;
  }, [r, t, n]), A = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 26,
    padding: "0 9px",
    border: "1px solid var(--nx-border-soft, #2a3642)",
    background: "var(--nx-surface-alt, #1a232c)",
    color: "var(--nx-text, #e8eef6)",
    font: "inherit",
    fontSize: 11,
    cursor: i ? "not-allowed" : "pointer",
    opacity: i ? 0.55 : 1
  };
  return /* @__PURE__ */ u(
    "span",
    {
      className: c,
      style: { display: "inline-flex", alignItems: "stretch", borderRadius: 6, overflow: "hidden", ...d },
      children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            style: { ...A, borderRadius: "6px 0 0 6px" },
            onClick: k,
            disabled: i || !e.trim(),
            title: t ? `Send to ${n ?? "app agent"}` : "Send to the latest conversation",
            children: a
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            style: { ...A, borderRadius: "0 6px 6px 0", borderLeft: 0, padding: "0 6px" },
            onClick: () => f(!0),
            disabled: i || !e.trim(),
            "aria-label": "Choose a conversation or agent",
            title: "Choose a conversation or agent",
            children: /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "⚙" })
          }
        ),
        m ? /* @__PURE__ */ s(
          Fy,
          {
            prompt: e,
            targets: b,
            onClose: () => f(!1),
            onSelect: (v) => {
              f(!1), y(v);
            }
          }
        ) : null
      ]
    }
  );
}
const Ht = {
  width: 760,
  height: 700,
  minWidth: 360,
  minHeight: 420,
  maxWidthRatio: 0.94,
  maxHeightRatio: 0.9,
  splitRatio: 0.5
};
function xt(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function _c(e, t, n, r, a, o) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const i = xt(e, n, window.innerWidth * a), l = xt(t, r, window.innerHeight * o);
  return {
    x: Math.max(8, window.innerWidth - i - 20),
    y: Math.max(8, window.innerHeight - l - 84),
    width: i,
    height: l
  };
}
function qy(e, t, n, r, a) {
  const o = _c(Ht.width, Ht.height, t, n, r, a);
  if (!e) return o;
  const i = xt(Number(e.width) || o.width, t, typeof window > "u" ? o.width : window.innerWidth * r), l = xt(Number(e.height) || o.height, n, typeof window > "u" ? o.height : window.innerHeight * a), c = xt(Number(e.x) || o.x, 8, typeof window > "u" ? o.x : Math.max(8, window.innerWidth - i - 8)), d = xt(Number(e.y) || o.y, 8, typeof window > "u" ? o.y : Math.max(8, window.innerHeight - l - 8));
  return { x: c, y: d, width: i, height: l };
}
function gb({
  title: e = "Nexus chat",
  storageKey: t = "nexus-chat-widget-shell-v1",
  defaultMode: n = "floating",
  defaultWidth: r = Ht.width,
  defaultHeight: a = Ht.height,
  minWidth: o = Ht.minWidth,
  minHeight: i = Ht.minHeight,
  maxWidthRatio: l = Ht.maxWidthRatio,
  maxHeightRatio: c = Ht.maxHeightRatio,
  splitRatio: d = Ht.splitRatio,
  onModeChange: m,
  ...f
}) {
  const [y, k] = w(!1), [b, g] = w(n), [S, p] = w(
    () => _c(r, a, o, i, l, c)
  ), [A, v] = w(() => xt(d, 0.22, 0.7)), [N, T] = w(null), C = G(null);
  z(() => {
    try {
      const _ = localStorage.getItem(t);
      if (!_) return;
      const E = JSON.parse(_);
      (E.mode === "floating" || E.mode === "split") && g(E.mode), E.layout && p(qy(E.layout, o, i, l, c)), typeof E.splitRatio == "number" && v(xt(E.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, o, i, l, c]), z(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: b, layout: S, splitRatio: A }));
    } catch {
    }
  }, [t, b, S, A]);
  const F = oe(
    (_) => {
      g(_), m == null || m(_);
    },
    [m]
  ), W = oe(
    (_, E) => {
      E.preventDefault(), C.current = {
        startX: E.clientX,
        startY: E.clientY,
        startLayout: S,
        startRatio: A
      }, T(_);
    },
    [S, A]
  );
  z(() => {
    if (!N) return;
    const _ = (P) => {
      const $ = C.current;
      if (!$ || typeof window > "u") return;
      const U = P.clientX - $.startX, M = P.clientY - $.startY;
      N === "move" ? p((D) => ({
        ...D,
        x: xt($.startLayout.x + U, 8, Math.max(8, window.innerWidth - D.width - 8)),
        y: xt($.startLayout.y + M, 8, Math.max(8, window.innerHeight - D.height - 8))
      })) : N === "resize" ? p((D) => ({
        ...D,
        width: xt($.startLayout.width + U, o, window.innerWidth * l),
        height: xt($.startLayout.height + M, i, window.innerHeight * c)
      })) : N === "split" && v(xt($.startRatio - U / window.innerWidth, 0.22, 0.7));
    }, E = () => T(null);
    return window.addEventListener("pointermove", _), window.addEventListener("pointerup", E), () => {
      window.removeEventListener("pointermove", _), window.removeEventListener("pointerup", E);
    };
  }, [N, o, i, l, c]);
  const I = fe(
    () => b === "split" ? { width: `${A * 100}%` } : { left: S.x, top: S.y, width: S.width, height: S.height },
    [b, A, S]
  );
  return /* @__PURE__ */ u("div", { className: "nexus-chat-widget-shell", "data-mode": b, children: [
    /* @__PURE__ */ s(
      "button",
      {
        className: "nexus-chat-widget-shell__fab",
        type: "button",
        title: y ? "Close Nexus chat" : "Nexus chat",
        onClick: () => k((_) => !_),
        children: y ? "×" : "💬"
      }
    ),
    y ? /* @__PURE__ */ u(
      "div",
      {
        className: `nexus-chat-widget-shell__panel nexus-chat-widget-shell__panel--${b}`,
        style: I,
        children: [
          /* @__PURE__ */ u(
            "div",
            {
              className: "nexus-chat-widget-shell__bar",
              onPointerDown: (_) => {
                b === "floating" && W("move", _);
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
                /* @__PURE__ */ s("button", { type: "button", title: "Close", onClick: () => k(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ s("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ s(Oy, { ...f }) }),
          b === "floating" ? /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__resize",
              title: "Resize",
              onPointerDown: (_) => W("resize", _)
            }
          ) : /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__split-handle",
              title: "Resize split",
              onPointerDown: (_) => W("split", _)
            }
          )
        ]
      }
    ) : null
  ] });
}
async function Hy(e) {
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
async function yb() {
  return !!await Hy({});
}
const Fi = Wa("nexus-chat-react");
function bb({ subjectId: e, initial: t, onSave: n }) {
  var l;
  const r = fe(
    () => Rr(Fi.get(e), t || { v: 1 }),
    [e, t]
  ), [a, o] = w(r), i = (c) => {
    o((d) => Rr(d, { ...c, v: 1 }));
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
          Fi.set(e, c), n == null || n(c, Gi(c));
        },
        children: "Save presence"
      }
    ),
    /* @__PURE__ */ s("p", { style: { fontSize: 12, color: "var(--nx-chat-muted)", margin: 0 }, children: "Persists locally and emits a profile patch (`presence` + `vrmUrl` / `avatar3dUrl`) for existing update commands. Portal ClusterEditor reads the same fields." })
  ] });
}
function Wy(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function vb({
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
          /* @__PURE__ */ s("span", { "aria-hidden": !0, children: Wy(i) }),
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
function Tr() {
  return `chat-cache-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
const zy = 15e3;
function _b(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((o) => {
    const i = t.get(o.requestId);
    i && (t.delete(o.requestId), clearTimeout(i.timer), i.resolve(o));
  }), r = (o) => new Promise((i) => {
    const l = setTimeout(() => {
      t.has(o.requestId) && (t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 }));
    }, zy);
    t.set(o.requestId, { resolve: i, timer: l });
    try {
      e.send(o);
    } catch {
      clearTimeout(l), t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 });
    }
  });
  return {
    async get(o) {
      const i = await r({ type: "chatCacheRequest", requestId: Tr(), op: "get", key: o });
      return i.ok && typeof i.value == "string" ? i.value : null;
    },
    async set(o, i) {
      await r({ type: "chatCacheRequest", requestId: Tr(), op: "set", key: o, value: i });
    },
    async delete(o) {
      await r({ type: "chatCacheRequest", requestId: Tr(), op: "delete", key: o });
    },
    async keys() {
      const o = await r({ type: "chatCacheRequest", requestId: Tr(), op: "keys" });
      return o.ok && Array.isArray(o.keys) ? o.keys : [];
    },
    dispose() {
      n();
      for (const [, o] of t) clearTimeout(o.timer);
      t.clear();
    }
  };
}
const qi = [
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
function xb(e) {
  const t = () => {
    var r;
    return ((r = e.getScreen()) == null ? void 0 : r.tools) || [];
  }, n = new Set(qi.map((r) => r.name));
  return {
    schemas() {
      const r = /* @__PURE__ */ new Map();
      for (const a of [...qi, ...t()])
        r.set(a.name, a);
      return [...r.values()];
    },
    canExecute(r) {
      return n.has(r) ? !0 : t().some((a) => a.name === r) && typeof e.runHostTool == "function";
    },
    async execute(r, a) {
      if (r === "anx.page.search") return Vy(e.getSitemap(), a);
      if (r === "anx.page.understand") return Gy(e.getScreen());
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
function Vy(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((o) => ({ page: o, score: Ky(o, n) })).filter((o) => o.score > 0).sort((o, i) => i.score - o.score).slice(0, r).map((o) => o.page) } : { ok: !1, hits: [] };
}
function Ky(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), a = (e.summary || "").toLowerCase();
  let o = 0;
  return (n === t || r === t) && (o += 100), n.includes(t) && (o += 40), r.includes(t) && (o += 25), a.includes(t) && (o += 10), o;
}
function Gy(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function Ib() {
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
function Cb(e) {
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
      }, c = Yy() ? await Xy(l) : await Jy(t, r, n.token, l), d = Number(c.responseCode ?? c.status ?? 0), m = c.responseObject ?? c.data ?? c;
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
function Yy() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function Jy(e, t, n, r) {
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
function Xy(e) {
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
  kp as AdminRoutes,
  Ho as ApprovalsStrip,
  ii as AskUserChoiceWidget,
  Bh as CHAT_MARKDOWN_ROOT_CLASS,
  zt as CachedAvatarImage,
  lh as ChatHome,
  Wh as CheckBackCard,
  ci as ClientToolGrantCard,
  Uo as Composer,
  Og as ConfigSheet,
  Wm as ContactActionSheet,
  $h as ContactList,
  Qd as DARK_THEME,
  Nb as DEFAULT_FEATURES,
  uh as DEFAULT_REACT_FEATURES,
  Xd as DEFAULT_THEME,
  hi as DataAccessPromptCard,
  zh as ExplainActionChip,
  Wl as FALLBACK_VOICE_VRM,
  ai as FileViewer,
  Oo as FundingQuickSelect,
  wm as GuestContinue,
  qi as HOST_GENERIC_PAGE_TOOLS,
  gh as HOST_PREFILL_TEXT_MAX,
  lg as HTML_PURIFY_CONFIG,
  cg as HTML_VIEWER_CSP,
  vc as LATEST_TARGET,
  Zd as LIGHT_THEME,
  Br as ModelPicker,
  Xo as ModelPickerRow,
  eh as NEXUS_THEME_PRESETS,
  Oy as NexusChatApp,
  gb as NexusChatWidgetShell,
  Je as PREVIEW_KIND,
  si as PendingPauseCardView,
  hb as PermissionElevationCard,
  hc as PermissionElevationDock,
  Pi as PermissionSummaryCard,
  li as PlanCardView,
  Vh as PrecedentUsedChip,
  bb as PresenceStudio,
  pb as PromptForwardButton,
  Fy as PromptForwardDialog,
  ap as RoomsPanel,
  Sb as SURFACE_SAVE_TOOL,
  gi as ScaRequiredBanner,
  wp as SpendChip,
  Vo as SubAgentsStrip,
  $f as TTS_DIALOG_TEST_PHRASE,
  Pr as ThreadView,
  Kh as ToolTimelineRow,
  bl as TtsSettingsDialog,
  ub as UNTITLED_CONVERSATION_LABEL,
  vn as UsageBars,
  jg as VoiceActivityIcon,
  Tb as VoiceActivityStore,
  Ym as VoiceAvatarCanvas,
  rp as VoiceLayout,
  Jm as WAKE_NOT_AUTH_COPY,
  tp as WakeMicIndicator,
  Ri as WorkingOnStrip,
  Tg as WorkspacePopup,
  vb as WorkspaceStrip,
  Eh as applyClientToolsProps,
  Rh as applyPageToolsProp,
  ob as applyThemePresetToElement,
  Qi as applyThemeToElement,
  Mh as applyToolsProps,
  xf as blobToInlineAudio,
  ig as buildModelOverride,
  Ab as buildPermissionSummary,
  Mb as buildSurfacePageTools,
  Eb as buildWorkingOnSummary,
  Rb as clearSurfaceBinding,
  Cp as contextUsagePercent,
  Ul as conversationTitleOf,
  hh as coreFeaturesFromReact,
  Lf as createAutoSpeakQueue,
  nl as createHostBridge,
  xb as createHostPageTools,
  Pb as createNexusChat,
  Lb as createPresenceStore,
  Cb as createRegionCommandClient,
  Ib as createSendQueue,
  Ub as createVoiceModeState,
  _b as createWebViewChatCacheAdapter,
  xg as detectPreviewKind,
  wh as drainStashedHostMessages,
  zm as embodimentLipSyncEnabled,
  $b as explainHasReason,
  Bb as explainInputFromRun,
  Db as explainLastAction,
  Ob as findChatContact,
  Ko as formatContextTokensLabel,
  jb as forwardChatPrompt,
  Fb as hasChatPromptForwarder,
  rc as hostingBadges,
  ui as isDataAccessAppForbidden,
  Lh as isPictureCatalogAsset,
  qb as listSurfaceBindings,
  ib as listenWindowMessages,
  Zi as loadConversationHistory,
  og as loadPickerModels,
  Hy as loadWakeEngine,
  Hb as maskAudience,
  rg as mergeEntitledModelsForPicker,
  Ah as mergePageToolSources,
  Wb as mergeParticipantPresenceV1,
  Yp as mergePickerModels,
  dh as mergeReactFeatures,
  zb as modeLabel,
  hg as normalizeSheetView,
  Mf as normalizeVoiceInterruptPolicy,
  en as openContactThread,
  bh as parseHostMessage,
  Vb as parseModeChangedEvent,
  Kb as parseParticipantPresenceV1,
  Gb as parsePendingPauseCard,
  Yb as parsePlanCard,
  Jb as parsePlanPointer,
  Xb as parseUserChoiceQuestion,
  fb as pendingElevationPrompt,
  fc as pendingElevationPrompts,
  Qb as permissionSummaryIsEmpty,
  di as planDataAccessResponse,
  oi as planFromPointer,
  Zb as planProgressLabel,
  Hl as playAssistantEmbodiment,
  jo as playSessionRoutine,
  db as policyBadges,
  lb as readAutoVoice,
  Fl as readEmbodimentProfile,
  ev as readPresenceFromProfile,
  ep as readWakeWordConfig,
  tv as registerChatPromptForwarder,
  nv as registerSurfaceBinding,
  mb as removeElevationPrompt,
  Oh as renderChatMarkdown,
  dg as renderMarkdown,
  ql as resolveEmbodimentFace,
  Kr as resolveModelProvider,
  th as resolveThemePreset,
  ja as sanitizeHtml,
  ns as sanitizeProviderIconUrl,
  Rf as shouldClearQueueOnSend,
  Ef as shouldStopOnSend,
  Ph as sortContactsForList,
  gl as spokenTurnKey,
  _f as startMicCapture,
  Ch as stashHostMessage,
  cp as subAgentChipLabel,
  rv as summarizeArgs,
  lp as summarizeSubAgentChip,
  av as surfaceBindingContextNote,
  nh as themeToCssVars,
  Km as unplayedAssistantTurns,
  Bg as unwrapElevationList,
  sv as updateSurfaceBinding,
  bi as upsertElevationPrompt,
  mh as useChatPanel,
  el as useChatState,
  fh as useCompanionState,
  ov as useModeTransition,
  jr as useVoiceActivity,
  iv as voiceActivityStore,
  yb as wakeEngineAvailable,
  Qm as wakeIndicatorFacts,
  Xm as wakeIndicatorView,
  Zm as wakeToggleVisible,
  yi as withElevationResumeBinding,
  lv as workingOnRunsFromTurns,
  ip as worstSubAgentStatus,
  ri as wrapSanitizedHtmlDocument,
  cb as writeAutoVoice,
  cv as writePresenceIntoProfilePatch
};
