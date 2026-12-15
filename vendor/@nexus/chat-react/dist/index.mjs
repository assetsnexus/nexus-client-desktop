import { jsxs as u, jsx as s, Fragment as pt } from "react/jsx-runtime";
import { Component as Ru, useRef as X, useMemo as de, useCallback as ae, useState as x, useEffect as G, useSyncExternalStore as fl, useLayoutEffect as pl, useId as Pu } from "react";
import { findChatContact as jn, DEFAULT_FEATURES as Lu, createOutgoingSendQueue as $u, createOutgoingQueueMetrics as Uu, StreamEndpointResolver as Du, subscribeConversationActivity as Bu, sessionListPresence as Ou, outgoingThreadKey as ju, fallbackTransportSelected as qu, shouldHoldOutgoingForNexus as Fu, outgoingQueueBannerText as Wu, reduceReachLatch as kr, flushOutgoingMessages as Hu, shouldAutoFlushOutgoing as zu, voiceActivityStore as Bt, buildContactThreadIndex as Vu, conversationHighlightsAgent as Ys, partitionTimelineRuns as Ku, selectPromotedCheckBackRun as Gu, parseScheduleCheckBackResult as Yu, isCheckBackOverdue as Eo, isScheduleCheckBackTool as gl, isCheckBackWaiting as Ju, checkBackRemainingMs as Xu, isCheckBackTriggerSettledError as Qu, formatCheckBackCountdown as Zu, explainLastAction as ed, parsePrecedentUse as td, parseMediaImages as nd, presentToolRunRow as rd, explainHasReason as sd, explainInputFromRun as ad, isVoiceBubble as od, isPostedFromVoice as id, filterSttModelsForPicker as Js, modelHasSttCapability as Mo, DictationFailure as Wt, micFailureCode as ld, DEFAULT_SPEECH_CHUNKING_CONFIG as cd, hashContent as ud, splitSpeechChunks as dd, nextSpeechChunk as hd, getContactTts as md, listAudioModelsWithDefault as fd, listTtsVoices as pd, setContactTts as gd, clearContactTts as Ro, createAndPollTts as yd, playAudioUrl as vd, parseMentions as _d, isRetryableOutgoingFailure as bd, latestUnsentUserTurnId as xd, decideDictationCapture as hs, createLiveSttSession as kd, connectLiveSttWebSocket as wd, transcribeOrNull as Nd, transcriptionFailureCode as Cd, uploadOptsForChatFileDestination as Id, fundingQuickSelectModel as Sd, guestContinuePresentation as Ad, UNTITLED_CONVERSATION_LABEL as Td, resolveConversationLabel as yl, ownerMarkUrl as Ed, parseOwnerAttribution as Md, conversationPartnerNameOf as Rd, createPresenceStore as Xs, createVoiceModeState as Pd, readPresenceFromProfile as Ld, createSpeakTurnController as $d, collectSubAgentRuns as Ud, visibleSubAgentStripRuns as Dd, isActiveSubAgentStripStatus as Bd, messageAgentRun as Od, getAgentRun as jd, cancelAgentRun as qd, resumeAgentRun as Fd, pauseAgentRun as Wd, usageBarModel as Qs, HOSTING_BADGE_LABELS as Hd, DATA_POLICY_BADGE_LABELS as ms, modelPriceSymbols as zd, chatModelPriceLevel as Vd, isChatAgentPickerModel as Kd, modeLabel as qn, planProgressLabel as Gd, mergeParticipantPresenceV1 as Lr, writePresenceIntoProfilePatch as vl, resolveConversationListMode as Yd, parseHighlightAgentId as Jd, buildWorkingOnSummary as Xd, buildPermissionSummary as _l, threadEmptyLabel as Qd, resolveDisplayAvatar as Zd, lockedAgentVisibleName as eh, contextUsageModel as th, buildSurfacePageTools as nh, subscribeSurfaceBindings as rh, parseLockedAgent as sh, createNexusChat as ah, initialFundingGate as oh, createAgentAccessClient as ih, applyAccessDecision as lh, applyTurnFailure as ch, registerChatPromptForwarder as uh, chatPromptToPrefillMessage as dh, MemoryChatCacheAdapter as hh, resolveReasoningEffortLevels as mh, workingOnRunsFromTurns as fh, isUnreachableLabel as ph, filterConversationsForLockedAgent as Po, listAudioModels as gh, modelSupportsSttStream as yh, permissionSummaryIsEmpty as Lo, selectFunding as $o, sessionErrorAfterFailure as vh, forwardChatPrompt as _h } from "@nexus/chat-core";
import { CHAT_COMMAND_CAPABILITIES as ib, DEFAULT_FEATURES as lb, SURFACE_SAVE_TOOL as cb, VoiceActivityStore as ub, buildPermissionSummary as db, buildSurfacePageTools as hb, buildWorkingOnSummary as mb, chatCommandsFor as fb, clearSurfaceBinding as pb, createNexusChat as gb, createPresenceStore as yb, createRoomCrypto as vb, createVoiceModeState as _b, createWebRoomCryptoStore as bb, explainHasReason as xb, explainInputFromRun as kb, explainLastAction as wb, findChatContact as Nb, forwardChatPrompt as Cb, hasChatPromptForwarder as Ib, listSurfaceBindings as Sb, maskAudience as Ab, mergeParticipantPresenceV1 as Tb, modeLabel as Eb, parseModeChangedEvent as Mb, parseParticipantPresenceV1 as Rb, parsePendingPauseCard as Pb, parsePlanCard as Lb, parsePlanPointer as $b, parseUserChoiceQuestion as Ub, permissionSummaryIsEmpty as Db, planProgressLabel as Bb, readPresenceFromProfile as Ob, registerChatPromptForwarder as jb, registerSurfaceBinding as qb, summarizeArgs as Fb, surfaceBindingContextNote as Wb, updateSurfaceBinding as Hb, useModeTransition as zb, voiceActivityStore as Vb, workingOnRunsFromTurns as Kb, writePresenceIntoProfilePatch as Gb } from "@nexus/chat-core";
import { registerNativeHomeWidgets as bh, registerHomeWidgets as xh, resolveHomeLayout as kh, homeCacheKey as wh, readCachedHomeWidget as Nh, runHomeWidget as Ch, writeCachedHomeWidget as Ih, sendAsIdentityKey as Sh, homeCacheFromAdapter as Uo } from "@nexus/chat-home";
import { shouldPersistAssetUrl as Do, fetchCachedPictureObjectUrl as Ah } from "@nexus/character-kit/asset-cache";
import { marked as Zs } from "marked";
import bl from "dompurify";
import { buildTrashView as Th, editorRefBadge as Eh, federationBadge as Mh, provenanceBadge as Rh, filterVisibleThreads as Ph, rightsLabel as xl, agentRoleLabel as Lh, agentRoleTone as $h, automationStatusLabel as Uh, automationStatusTone as Dh, buildReviewQueue as Bh, shareTargetOptions as Oh, groupByStatus as jh, BOARD_STATUSES as qh, statusLabel as ea, dropRow as Fh, priorityLabel as kl, editorRefLabel as Wh, groupByPhase as Hh, dropRowToPhase as zh, buildGanttRows as Vh } from "@nexus/work-core";
var wl = {
  bg: "#0f1117",
  surface: "#1a1d27",
  text: "#e8eaef",
  muted: "#8b919e",
  accent: "#5b8def",
  border: "#2a2f3d",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
}, Kh = {
  bg: "#f6f8fb",
  surface: "#ffffff",
  text: "#0f172a",
  muted: "#64748b",
  accent: "#2563eb",
  border: "#dbe2ea",
  fontFamily: "'Open Sans Variable', 'Open Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
function ta(e) {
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
const Gh = ta(wl), Yh = ta(wl), Jh = ta(Kh), Xh = {
  light: Jh,
  dark: Yh
};
function Qh(e) {
  return Xh[e === "light" ? "light" : "dark"];
}
const Bo = {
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
function Nl(e = {}) {
  const t = { ...Gh, ...e }, n = {};
  for (const r of Object.keys(Bo)) {
    const a = t[r];
    a != null && a !== "" && (n[Bo[r]] = String(a));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function Cl(e, t = {}) {
  const n = Nl(t);
  for (const [r, a] of Object.entries(n))
    e.style.setProperty(r, a);
}
function N_(e, t) {
  Cl(e, Qh(t));
}
async function tn(e, t, n, r) {
  const a = n || jn(e.getState().contacts, t) || { id: t };
  if (r != null && r.forceNew && typeof e.openContact == "function") {
    const c = (await e.openContact(t, { forceNew: !0 })).conversationId || null;
    return c && (e.rehydrateTurns([], { conversationId: c, detachStream: !0 }), await e.streamInit({ conversationId: c, contactId: a.id })), { conversationId: c, created: !0 };
  }
  if (typeof e.openLatest == "function") {
    const i = await e.openLatest(a), c = i.conversationId || null;
    if (c) {
      try {
        if (typeof e.loadThreadHistory == "function")
          await e.loadThreadHistory(c, { limit: 50 });
        else {
          const d = await e.listMessages(c, { limit: 50 });
          e.rehydrateTurns(
            d.map((h) => ({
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
    return { conversationId: c, created: i.created, lastModelId: i.lastModelId ?? null };
  }
  await e.streamInit({ contactId: a.id });
  const o = e.getState(), l = o.panels[o.activePanelIndex];
  return { conversationId: (l == null ? void 0 : l.conversationId) || o.conversationId };
}
async function Il(e, t, n) {
  if (typeof t.listMessages == "function") {
    const l = await t.listMessages(n, { limit: 80 });
    t.rehydrateTurns(
      l.map((i) => ({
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
    );
    return;
  }
  const r = await e.send("anx.communicate.conversations.get", { conversationId: n }), a = r && typeof r == "object" && "data" in r ? r.data : r, o = Array.isArray(a == null ? void 0 : a.messages) ? a.messages : Array.isArray(a == null ? void 0 : a.turns) ? a.turns : [];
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
  ), typeof (a == null ? void 0 : a.usage) == "object" && t.applyUsage(a.usage);
}
class Zh extends Ru {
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
const em = {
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
function wr(e, t) {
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
  for (const [l, i] of o)
    if (a >= i)
      try {
        return new Intl.RelativeTimeFormat(t || void 0, { numeric: "auto" }).format(
          Math.round(r / i),
          l
        );
      } catch {
        return;
      }
}
function tm(e) {
  return Array.isArray(e) ? e.filter((t) => t && typeof t == "object") : [];
}
function se(e) {
  return typeof e == "string" && e.trim() ? e : void 0;
}
function nm(e) {
  return Array.isArray(e) ? e.map((t) => se(t)).filter((t) => !!t) : [];
}
function Nr(e) {
  const t = (e ?? "").trim().split(/\s+/).filter(Boolean);
  if (!t.length) return "?";
  const n = t[0][0] ?? "", r = t.length > 1 ? t[t.length - 1][0] ?? "" : "";
  return `${n}${r}`.toUpperCase() || "?";
}
function rm(e) {
  return !!(e && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e));
}
function sm({
  chat: e,
  client: t,
  identity: n,
  cache: r,
  identities: a,
  sendAs: o,
  publicFilesBaseUrl: l,
  portalBaseUrl: i,
  layout: c,
  applets: d,
  widgets: h,
  enableNativeWidgets: m = !0,
  refreshToken: p = 0,
  locale: C,
  t: k,
  onOpenAgent: v,
  onOpenUrl: I,
  onOpenFile: g,
  onOpenConversation: w,
  onOpenWorkspace: y,
  onOpenCanvas: _,
  onCreateCanvas: A,
  appletActions: T,
  onOpenApps: M,
  onOpenWidget: D,
  onActionPerformed: N,
  notificationsEnabled: S,
  onToggleNotifications: P,
  onConfigureNotifications: R,
  onInstallApp: F,
  onGrant: q,
  onError: L
}) {
  var Ae;
  const j = X(k);
  j.current = k;
  const z = X(I);
  z.current = I;
  const V = X(v);
  V.current = v;
  const oe = X(g);
  oe.current = g;
  const U = X(L);
  U.current = L;
  const re = X(N);
  re.current = N;
  const ce = X(o);
  ce.current = o;
  const fe = (a ?? []).map((Q) => `${Q.key}:${Q.kind}:${Q.orgId ?? ""}`).join("|"), te = de(() => {
    if (a != null && a.length)
      return a.map((Q) => ({ ...Q }));
  }, [fe]), he = te != null && te.length ? te.map((Q) => Q.key).sort().join(",") : n.key, we = de(
    () => ({
      key: n.key,
      userId: n.userId,
      orgId: n.orgId,
      locale: n.locale
    }),
    [n.key, n.userId, n.orgId, n.locale]
  ), Z = ae(
    (Q) => j.current ? j.current(Q) : em[Q] ?? Q,
    []
  ), [it, Ve] = x({}), [Oe, ee] = x([]), pe = X(0), Me = JSON.stringify(c ?? {});
  G(() => {
    m && bh();
    const Q = [...d ?? [], ...h ?? []];
    Q.length && xh(Q), ee(kh(c));
  }, [Me, d, h, m]);
  const Ke = de(
    () => ({
      command: { send: (Q, ge) => t.send(Q, ge) },
      cache: r,
      identity: we,
      identities: te,
      publicFilesBaseUrl: l,
      portalBaseUrl: i,
      locale: C,
      t: Z,
      openConversation: (Q) => {
        V.current ? V.current(Q) : e && tn(e, Q);
      },
      openUrl: (Q) => {
        var ge;
        return (ge = z.current) == null ? void 0 : ge.call(z, Q);
      },
      sendAs: (Q, ge, be) => ce.current ? ce.current(Q, ge, be) : t.send(ge, be),
      now: () => Date.now()
    }),
    [t, r, we, te, l, i, C, Z, e]
  ), Ie = ae(
    async (Q, ge) => {
      const be = pe.current;
      Ve((ie) => {
        var ye;
        return {
          ...ie,
          [Q.id]: { variant: ge, result: ((ye = ie[Q.id]) == null ? void 0 : ye.result) ?? null, loading: !0 }
        };
      });
      const Re = wh(Q.id, he, ge), Pe = await Nh(r, Re);
      if (be !== pe.current) return;
      Pe && Ve((ie) => ({ ...ie, [Q.id]: { variant: ge, result: Pe, loading: !0 } }));
      const je = await Ch(Q, Ke, { variant: ge });
      be === pe.current && (await Ih(r, Re, je), Ve((ie) => ({ ...ie, [Q.id]: { variant: ge, result: je, loading: !1 } })));
    },
    [r, Ke, he]
  ), ct = ae(() => {
    var Q, ge;
    pe.current += 1;
    for (const be of Oe) {
      const Re = be.defaultVariant || ((ge = (Q = be.variants) == null ? void 0 : Q[0]) == null ? void 0 : ge.id);
      Ie(be, Re).catch((Pe) => {
        var je;
        (je = U.current) == null || je.call(U, Pe instanceof Error ? Pe.message : String(Pe));
      });
    }
  }, [Oe, Ie]);
  G(() => (ct(), () => {
    pe.current += 1;
  }), [ct, p]);
  const Pt = ae(
    (Q, ge) => {
      pe.current += 1, Ie(Q, ge.id).catch(
        (be) => {
          var Re;
          return (Re = U.current) == null ? void 0 : Re.call(U, be instanceof Error ? be.message : String(be));
        }
      );
    },
    [Ie]
  ), gt = ae(
    (Q) => {
      (V.current ? Promise.resolve(V.current(Q)) : e ? tn(e, Q) : Promise.resolve()).catch(
        (be) => {
          var Re;
          return (Re = U.current) == null ? void 0 : Re.call(U, be instanceof Error ? be.message : String(be));
        }
      );
    },
    [e]
  ), kt = ae((Q) => {
    var ge;
    if (oe.current) {
      oe.current(Q);
      return;
    }
    Q.openPath && ((ge = z.current) == null || ge.call(z, Q.openPath));
  }, []), Se = ae(
    async (Q, ge, be, Re) => {
      var Pe, je;
      try {
        await be.perform(Ke, Re), (Pe = re.current) == null || Pe.call(re, Q.id, be.id);
      } catch (ie) {
        (je = U.current) == null || je.call(U, ie instanceof Error ? ie.message : String(ie));
      }
      await Ie(Q, ge);
    },
    [Ke, Ie]
  ), [De, ut] = x(null), [It, Xe] = x(""), [Fe, Lt] = x(!1), [dt, St] = x(null), He = ae(
    async (Q) => {
      var be, Re;
      if (!De) return;
      const ge = Q === "approve" ? De.approve : De.deny;
      if (ge) {
        Lt(!0), St(null);
        try {
          const Pe = { ...ge.payload ?? {} };
          if (Q === "deny") {
            const je = ((be = De.deny) == null ? void 0 : be.commentField) ?? "comment", ie = It.trim();
            ie && (Pe[je] = ie);
          }
          await Sh(Ke, De.identityKey, ge.command, Pe), ut(null), Xe(""), (Re = re.current) == null || Re.call(re, "recent-messages", Q), ct();
        } catch (Pe) {
          St(Pe instanceof Error ? Pe.message : Z("home.review.failed"));
        } finally {
          Lt(!1);
        }
      }
    },
    [De, It, Ke, Z, ct]
  );
  return Oe.length ? /* @__PURE__ */ u("div", { className: "nexus-chat-home", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat-home__head", children: [
      /* @__PURE__ */ s("h2", { children: Z("home.title") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: ct, children: Z("home.refresh") })
    ] }),
    /* @__PURE__ */ s("div", { className: "nexus-chat-home__grid", children: Oe.map((Q) => {
      var Re, Pe, je;
      const ge = it[Q.id], be = (ge == null ? void 0 : ge.variant) || Q.defaultVariant || ((Pe = (Re = Q.variants) == null ? void 0 : Re[0]) == null ? void 0 : Pe.id);
      return /* @__PURE__ */ s(Zh, { label: Z(Q.titleKey), children: /* @__PURE__ */ u("section", { className: "nexus-chat-home__card", "aria-label": Z(Q.titleKey), children: [
        /* @__PURE__ */ u("header", { className: "nexus-chat-home__card-head", children: [
          /* @__PURE__ */ s("h3", { children: Z(Q.titleKey) }),
          Q.id === "notifications" ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__card-actions", children: [
            typeof S == "boolean" ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                role: "switch",
                "aria-checked": S,
                className: `nexus-chat-home__switch${S ? " is-on" : ""}`,
                title: Z("home.notifications.configure"),
                onClick: () => P == null ? void 0 : P(!S),
                disabled: !P,
                children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat-home__switch-knob", "aria-hidden": "true" }),
                  /* @__PURE__ */ s("span", { children: Z(
                    S ? "home.notifications.on" : "home.notifications.off"
                  ) })
                ]
              }
            ) : null,
            R ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__iconbtn",
                title: Z("home.notifications.configure"),
                "aria-label": Z("home.notifications.configure"),
                onClick: R,
                children: /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "⚙" })
              }
            ) : null
          ] }) : null,
          (() => {
            const ie = (T == null ? void 0 : T({ widgetId: Q.id, variant: be })) ?? (Q.id === "workspaces" && A ? [{ id: "create", label: Z("home.workspaces.create"), onClick: A }] : []);
            return ie.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__card-actions", children: ie.map((ye) => /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__variant",
                onClick: ye.onClick,
                children: ye.label
              },
              ye.id
            )) }) : null;
          })(),
          (je = Q.variants) != null && je.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__variants", role: "tablist", children: Q.variants.map((ie) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": ie.id === be,
              className: `nexus-chat-home__variant${ie.id === be ? " is-on" : ""}`,
              onClick: () => Pt(Q, ie),
              children: Z(ie.titleKey)
            },
            ie.id
          )) }) : null
        ] }),
        /* @__PURE__ */ s(
          am,
          {
            def: Q,
            state: ge,
            label: Z,
            locale: C,
            openAgent: gt,
            openFile: kt,
            onOpenConversation: (ie, ye) => {
              w ? w(ie, ye) : ye && gt(ye);
            },
            onOpenWorkspace: y,
            onOpenCanvas: _,
            onOpenApps: M,
            onReview: (ie) => {
              St(null), Xe(""), ut(ie);
            },
            onOpenUrl: I,
            onInstallApp: F,
            onGrant: q,
            onOpenWidget: D,
            onAction: (ie, ye) => void Se(Q, be, ie, ye),
            onRetry: () => void Ie(Q, be)
          }
        )
      ] }) }, Q.id);
    }) }),
    De ? /* @__PURE__ */ s("div", { className: "nexus-chat-review-overlay", role: "dialog", "aria-modal": "true", "aria-label": De.title, children: /* @__PURE__ */ u("div", { className: "nexus-chat-review", children: [
      /* @__PURE__ */ s("h3", { children: De.title }),
      De.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat-review__summary", children: De.summary }) : null,
      (Ae = De.details) != null && Ae.length ? /* @__PURE__ */ s("dl", { className: "nexus-chat-review__details", children: De.details.map((Q) => /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ s("dt", { children: Q.label }),
        /* @__PURE__ */ s("dd", { children: Q.value })
      ] }, `${Q.label}:${Q.value}`)) }) : null,
      dt ? /* @__PURE__ */ s("p", { className: "nexus-chat-review__error", role: "alert", children: dt }) : null,
      De.deny ? /* @__PURE__ */ u("label", { className: "nexus-chat-review__comment", children: [
        /* @__PURE__ */ s("span", { children: Z("home.review.comment") }),
        /* @__PURE__ */ s(
          "textarea",
          {
            value: It,
            onChange: (Q) => Xe(Q.target.value),
            rows: 3
          }
        )
      ] }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat-review__actions", children: [
        /* @__PURE__ */ s("button", { type: "button", onClick: () => ut(null), disabled: Fe, children: Z("home.review.cancel") }),
        De.deny ? /* @__PURE__ */ s("button", { type: "button", onClick: () => void He("deny"), disabled: Fe, children: Z("home.review.deny") }) : null,
        De.approve ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "is-primary",
            onClick: () => void He("approve"),
            disabled: Fe,
            children: Z("home.review.approve")
          }
        ) : null
      ] })
    ] }) }) : null
  ] }) : null;
}
function am({
  def: e,
  state: t,
  label: n,
  locale: r,
  openAgent: a,
  openFile: o,
  onOpenConversation: l,
  onReview: i,
  onOpenWorkspace: c,
  onOpenCanvas: d,
  onOpenApps: h,
  onOpenUrl: m,
  onInstallApp: p,
  onGrant: C,
  onOpenWidget: k,
  onAction: v,
  onRetry: I
}) {
  var D;
  if (!(t != null && t.result))
    return /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.loading") });
  const { result: g } = t;
  if (g.status === "permission" && g.gap) {
    const N = g.gap;
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: N.message }),
      N.kind === "install_app" ? /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => p == null ? void 0 : p(N.clientId),
          disabled: !p,
          children: n("home.install")
        }
      ) : /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => C == null ? void 0 : C(N),
          disabled: !C,
          children: n("home.grant")
        }
      )
    ] });
  }
  if (g.status === "error")
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: ((D = g.error) == null ? void 0 : D.message) || n("home.empty") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: I, children: n("home.retry") })
    ] });
  const w = tm(g.data), y = (N) => {
    var S;
    return ((S = e.itemActions) == null ? void 0 : S.call(e, N)) ?? [];
  }, _ = g.stats ?? [], A = g.total !== void 0 && g.total > w.length && !!k, T = _.length || A ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__footer", children: [
    _.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__stats", children: _.map((N) => /* @__PURE__ */ u(
      "span",
      {
        className: `nexus-chat-home__stat nexus-chat-home__stat--${N.tone ?? "muted"}`,
        children: [
          /* @__PURE__ */ s("strong", { children: N.value }),
          " ",
          n(N.labelKey)
        ]
      },
      N.id
    )) }) : null,
    A ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat-home__showall",
        onClick: () => k == null ? void 0 : k(e.id),
        children: n("home.showAll")
      }
    ) : null
  ] }) : null;
  if (g.status === "empty")
    return /* @__PURE__ */ u(pt, { children: [
      /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.empty") }),
      T,
      e.id === "apps" && h ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__footer", children: /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat-home__showall",
          onClick: h,
          children: n("home.apps.installMore")
        }
      ) }) : null
    ] });
  if (e.id === "workspaces")
    return /* @__PURE__ */ u(pt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: w.map((N, S) => {
        const P = se(N.id) || String(S), R = se(N.kind), F = se(N.workspaceId), q = se(N.fileId), L = se(N.folderId), j = se(N.fileName) || se(N.title) || "canvas.md", z = N.plan === !0, V = wr(se(N.updatedAt), r), oe = () => {
          if (R === "canvas") {
            if (d && (q || L)) {
              d({
                ...q ? { fileId: q } : {},
                ...L ? { folderId: L } : {},
                workspaceId: F,
                name: j,
                mimeType: se(N.mimeType) || "text/markdown"
              });
              return;
            }
            if (q) {
              o({
                id: q,
                name: j,
                mimeType: se(N.mimeType) || "text/markdown"
              });
              return;
            }
          }
          F && (c == null || c(F, se(N.title)));
        };
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
          /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: Nr(se(N.title)) }),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__row-main",
              onClick: oe,
              disabled: !F && !q && !L,
              children: [
                /* @__PURE__ */ s("strong", { children: se(N.title) }),
                se(N.subtitle) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(N.subtitle) }) : null
              ]
            }
          ),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
            z ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__badge", children: "plan" }) : null,
            se(N.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(N.identityLabel) }) : null,
            V ? /* @__PURE__ */ s("span", { children: V }) : null
          ] })
        ] }, P);
      }) }),
      T
    ] });
  if (e.id === "recent-messages")
    return /* @__PURE__ */ u(pt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: w.map((N, S) => {
        const P = se(N.id) || String(S), R = N.review, F = se(N.conversationId), q = se(N.agentId), L = typeof N.unreadCount == "number" ? N.unreadCount : void 0, j = wr(se(N.updatedAt), r), z = () => {
          R ? i(R) : F && l(F, q);
        };
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row nexus-chat-home__recent", children: [
          /* @__PURE__ */ s(
            fs,
            {
              src: se(N.avatarUrl),
              className: "nexus-chat-home__avatar",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: Nr(se(N.title)) })
            }
          ),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__row-main",
              onClick: z,
              disabled: !R && !F,
              children: [
                /* @__PURE__ */ s("strong", { children: se(N.title) }),
                se(N.subtitle) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(N.subtitle) }) : null
              ]
            }
          ),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
            se(N.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(N.identityLabel) }) : null,
            L ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__count", children: L }) : null,
            j ? /* @__PURE__ */ s("span", { children: j }) : null,
            R ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__linkbtn",
                onClick: () => i(R),
                children: n("home.review.open")
              }
            ) : null
          ] })
        ] }, P);
      }) }),
      T
    ] });
  if (e.id === "notifications")
    return /* @__PURE__ */ u(pt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: w.map((N, S) => {
        const P = se(N.id) || String(S), R = N.read === !0, F = se(N.priority), q = se(N.sourceLabel), L = rm(q) ? void 0 : q, j = se(N.body), z = wr(se(N.createdAt), r), V = nm(N.tags), oe = y(N).find((U) => U.id === "mark-read");
        return /* @__PURE__ */ u(
          "li",
          {
            className: `nexus-chat-home__notif${R ? "" : " is-unread"}`,
            children: [
              /* @__PURE__ */ s(
                fs,
                {
                  src: se(N.avatarUrl),
                  className: "nexus-chat-home__avatar",
                  fallback: /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: Nr(L || se(N.title)) })
                }
              ),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-copy", children: [
                /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-title", children: [
                  F ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat-home__priority nexus-chat-home__priority--${F.toLowerCase()}`,
                      children: F
                    }
                  ) : null,
                  /* @__PURE__ */ s("strong", { children: se(N.title) })
                ] }),
                j ? /* @__PURE__ */ s("p", { className: "nexus-chat-home__clamp", children: j }) : null,
                V.length ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__tags", children: V.slice(0, 3).map((U) => /* @__PURE__ */ s("span", { className: "nexus-chat-home__tag", children: U }, U)) }) : null
              ] }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
                se(N.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(N.identityLabel) }) : null,
                z ? /* @__PURE__ */ s("span", { children: z }) : null,
                !R && oe ? /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat-home__linkbtn",
                    onClick: () => v(oe, N),
                    children: n(oe.titleKey)
                  }
                ) : null
              ] })
            ]
          },
          P
        );
      }) }),
      T
    ] });
  if (e.id === "apps")
    return /* @__PURE__ */ u(pt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: w.map((N, S) => {
        const P = se(N.clientId) || String(S), R = se(N.name), F = Array.isArray(N.agents) ? N.agents : [], q = F.length ? se(F[0].id) : void 0, L = se(N.homepageUrl), j = se(N.logoUrl);
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__app", children: [
          /* @__PURE__ */ s(
            fs,
            {
              src: j,
              className: "nexus-chat-home__logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat-home__logo nexus-chat-home__logo--fallback", children: Nr(R) })
            }
          ),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-body", children: [
            /* @__PURE__ */ s("strong", { children: R }),
            se(N.tagline) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(N.tagline) }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-actions", children: [
            q ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => a(q),
                children: n("home.apps.chat")
              }
            ) : null,
            L ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => m == null ? void 0 : m(L),
                disabled: !m,
                children: n("home.apps.open")
              }
            ) : null
          ] })
        ] }, P);
      }) }),
      T,
      h ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__footer", children: /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat-home__showall",
          onClick: h,
          children: n("home.apps.installMore")
        }
      ) }) : null
    ] });
  const M = e.id === "recent-files";
  return /* @__PURE__ */ u(pt, { children: [
    /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: w.map((N, S) => {
      const P = se(N.id) || se(N.clientId) || String(S), R = se(N.title) || se(N.name) || se(N.leadTitle) || P, F = se(N.subtitle) || se(N.body) || se(N.tagline), q = wr(
        se(N.updatedAt) || se(N.createdAt) || se(N.dueAt),
        r
      ), L = se(N.deepLink) || se(N.openPath), j = se(N.source), z = M ? se(N.sourceName) || n(j === "data_room" ? "home.recentFiles.dataRoom" : j === "workspace" ? "home.recentFiles.workspace" : "home.recentFiles.storage") : void 0, V = y(N);
      return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat-home__row-main",
            onClick: () => {
              if (M) {
                if (se(N.kind) === "canvas" && d) {
                  const re = se(N.folderId);
                  d({
                    ...re ? { folderId: re } : { fileId: se(N.fileId) || P },
                    workspaceId: se(N.workspaceId),
                    name: se(N.name) || R,
                    mimeType: se(N.contentType)
                  });
                  return;
                }
                const U = se(N.url);
                o({
                  id: P,
                  name: se(N.name) || R,
                  mimeType: se(N.contentType),
                  url: U,
                  downloadUrl: U,
                  openPath: se(N.openPath)
                });
                return;
              }
              L && (m == null || m(L));
            },
            disabled: !L && !M,
            children: [
              /* @__PURE__ */ s("strong", { children: R }),
              z ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__source", children: z }) : null,
              F ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: F }) : null
            ]
          }
        ),
        /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
          se(N.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(N.identityLabel) }) : null,
          se(N.status) ? /* @__PURE__ */ s("span", { children: String(N.status) }) : null,
          q ? /* @__PURE__ */ s("span", { children: q }) : null,
          V.map((U) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__linkbtn",
              onClick: () => v(U, N),
              children: n(U.titleKey)
            },
            U.id
          ))
        ] })
      ] }, P);
    }) }),
    T
  ] });
}
function fs({
  src: e,
  alt: t,
  className: n,
  fallback: r
}) {
  const [a, o] = x(!1);
  return G(() => {
    o(!1);
  }, [e]), !e || a ? /* @__PURE__ */ s(pt, { children: r ?? null }) : /* @__PURE__ */ s(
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
function Oo({ auth: e }) {
  const t = (e == null ? void 0 : e.authenticated) !== !1, n = t ? e == null ? void 0 : e.settingsUrl : e == null ? void 0 : e.loginUrl, r = t ? "Connect your Nexus account" : "Sign in with Nexus", a = t ? "Chat runs on your Nexus account. Connect Nexus in your settings to see conversations, agents and your home dashboard." : "Chat runs on your Nexus account. Sign in with Nexus to see conversations, agents and your home dashboard.", o = t ? "Connect Nexus" : "Sign in with Nexus";
  return G(() => {
    n || console.warn(
      `[nexus-chat] Nexus login is required but the host did not provide a ${t ? "settingsUrl" : "loginUrl"}; showing generic connect instructions.`
    );
  }, [n, t]), /* @__PURE__ */ s("div", { className: "nexus-chat__connect-gate", role: "status", children: /* @__PURE__ */ u("div", { className: "nexus-chat__connect-card", children: [
    /* @__PURE__ */ s("h3", { children: r }),
    /* @__PURE__ */ s("p", { children: a }),
    n ? /* @__PURE__ */ s("a", { className: "nexus-chat__btn nexus-chat__btn--primary", href: n, children: o }) : /* @__PURE__ */ s("p", { className: "nexus-chat__connect-hint", children: "Sign in with Nexus, or connect your Nexus account in your settings." })
  ] }) });
}
const om = {
  ...Lu,
  adminPanels: !1,
  homeDashboard: !0
};
function im(e) {
  return { ...om, ...e || {} };
}
function lm(e) {
  const { adminPanels: t, homeDashboard: n, ...r } = e;
  return r;
}
function Sl(e) {
  return fl(
    (t) => e.subscribe(t),
    () => e.getState(),
    () => e.getState()
  );
}
function cm(e) {
  return fl(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function um(e) {
  const t = Sl(e), n = t.panels[t.activePanelIndex] || null;
  return { state: t, panel: n };
}
const ps = {
  info: (e, t) => {
    console.info(e, t);
  },
  warn: (e, t) => {
    console.warn(e, t);
  }
};
function dm(e) {
  var U;
  const t = X(null);
  t.current || (t.current = $u());
  const n = t.current, r = X(Uu({ logger: ps })), [a, o] = x(0), [l, i] = x("disconnected"), [c, d] = x(!1), [h, m] = x(!1), p = X(!1), C = X(!1), k = () => o((re) => re + 1), {
    chat: v,
    client: I,
    conversationId: g,
    contactId: w,
    contactStatus: y,
    streaming: _,
    nexusUnavailable: A,
    fallbackTransport: T
  } = e;
  G(() => (d(v.hasLiveStream()), v.subscribe(() => {
    d(v.hasLiveStream());
  })), [v]);
  const M = X(e.onInboxEvent);
  M.current = e.onInboxEvent, G(() => {
    if (!(I != null && I.send)) return;
    const re = new Du();
    return Bu({
      client: I,
      streamResolver: re,
      isLiveConnected: () => {
        try {
          return v.hasLiveStream();
        } catch {
          return !1;
        }
      },
      // Was a no-op, so a background agent message (self-wake / reminder) never
      // reached the host: the sidebar badge stayed stale and an open thread
      // stayed blank until the user clicked the conversation again.
      onEvent: (ce) => {
        var fe;
        return (fe = M.current) == null ? void 0 : fe.call(M, ce);
      },
      onConnectionStatus: (ce) => i(ce)
    });
  }, [v, I]);
  const D = Ou({
    contactStatus: y,
    activityConnectionStatus: l,
    liveStreamConnected: c
  }), N = ju({ conversationId: g, contactId: w }), S = A || qu(T), P = Fu({
    hostUnavailable: S,
    presence: D,
    nexusReplyDelivered: h
  }), R = n.listForThread(N), F = Wu({
    count: R.length,
    lastError: (U = R[0]) == null ? void 0 : U.lastError,
    presence: D,
    nexusReplyDelivered: h
  }), q = ae(() => {
    m((re) => kr(re, { type: "nexus_reply" })), p.current = !1;
  }, []), L = ae(() => {
    let re = !1;
    try {
      re = v.hasLiveStream();
    } catch {
      re = !1;
    }
    m((ce) => kr(ce, { type: "transport_failure", liveStreamConnected: re }));
  }, [v]), j = ae(
    async (re) => {
      if (C.current) return;
      const ce = n.listForThread(N);
      if (ce.length) {
        C.current = !0;
        try {
          if (await Hu({
            items: ce,
            reason: re,
            threadKey: N,
            metrics: r.current,
            logger: ps,
            shouldSend: (te) => n.list().some((he) => he.id === te.id),
            send: async (te) => {
              const he = await v.sendMessage(te.text, {
                conversationId: g || void 0,
                contactId: w || void 0,
                attachments: te.attachmentRefs,
                ...te.modelOverride ? { modelOverride: te.modelOverride } : {},
                ...te.reasoningEffort ? { reasoningEffort: te.reasoningEffort } : {},
                bypassFallback: !0
              });
              return he.ok && he.transport !== "fallback" && m((we) => kr(we, { type: "nexus_reply" })), he;
            },
            onSent: (te) => n.remove(te.id),
            onFailed: (te, he) => n.markError(te.id, he)
          }) === "failed") {
            let te = !1;
            try {
              te = v.hasLiveStream();
            } catch {
              te = !1;
            }
            m(
              (he) => kr(he, { type: "transport_failure", liveStreamConnected: te })
            );
          }
        } finally {
          C.current = !1, k();
        }
      }
    },
    [v, w, g, n, N]
  );
  G(() => {
    if (!(D === "online" || h)) {
      p.current = !1;
      return;
    }
    zu({
      pending: n.listForThread(N).length,
      streaming: _,
      presence: D,
      nexusReplyDelivered: h,
      flushAttempted: p.current
    }) && (p.current = !0, j("auto"));
  }, [j, h, D, n, a, _, N]);
  const z = ae(() => {
    p.current = !0, j("manual");
  }, [j]), V = ae(() => {
    const re = n.cancelThread(N);
    if (!re.length) {
      ps.warn("outgoing_queue_cancel_empty", { threadKey: N });
      return;
    }
    const ce = re.map((fe) => fe.localTurnId).filter((fe) => !!fe);
    ce.length && v.discardLocalUnsentTurns(ce), r.current.record("cancelled", re.length), k();
  }, [v, n, N]), oe = ae(() => {
    r.current.record("enqueued"), k();
  }, []);
  return {
    queue: n,
    revision: a,
    queueCount: R.length,
    bannerText: F,
    // Holding for Nexus is the only reason to skip the host fallback.
    // A missing grant does not. The queue flush retries Nexus on its own.
    bypassFallback: P,
    presence: D,
    nexusReplyDelivered: h,
    threadKey: N,
    retry: z,
    cancel: V,
    noteNexusReply: q,
    noteTransportFailure: L,
    noteQueued: oe
  };
}
function Fr(e, t = Bt) {
  const [n, r] = x(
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
  return G(() => e ? (r(t.getState(e)), t.subscribe((o) => {
    o.conversationId === e && r(t.getState(e));
  })) : void 0, [e, t]), n;
}
const hm = 4e3;
function Rt(e) {
  return !!e && typeof e == "object";
}
function mm(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (!Rt(n) || typeof n.token != "string" || !n.token) continue;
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
function fm(e) {
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return null;
    }
  if (!Rt(t) || typeof t.type != "string") return null;
  switch (t.type) {
    case "auth":
      if (typeof t.token != "string") return null;
      const n = mm(t.identities);
      return {
        type: "auth",
        token: t.token,
        identity: Rt(t.identity) ? t.identity : {},
        apiBaseUrl: typeof t.apiBaseUrl == "string" ? t.apiBaseUrl : void 0,
        ...n ? { identities: n } : {}
      };
    case "voiceCommand":
      return t.action !== "mute" && t.action !== "hangup" && t.action !== "expand" ? null : { type: "voiceCommand", action: t.action };
    case "theme":
      return { type: "theme", theme: Rt(t.theme) ? t.theme : {} };
    case "locale":
      return { type: "locale", locale: String(t.locale || "en") };
    case "route":
      return {
        type: "route",
        route: t.route === "scene" ? "scene" : "chat",
        params: Rt(t.params) ? t.params : void 0
      };
    case "appRoute":
      return {
        type: "appRoute",
        context: Rt(t.context) ? t.context : null
      };
    case "wakeUnlock":
      return { type: "wakeUnlock", unlocked: t.unlocked !== !1 };
    case "openContact":
      return { type: "openContact", contactId: String(t.contactId || "") };
    case "pageSitemap":
      return { type: "pageSitemap", pages: pm(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: ym(t.screen) };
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
      return vm(t);
    default:
      return null;
  }
}
function pm(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!Rt(n)) continue;
    const r = typeof n.path == "string" ? n.path.trim() : "";
    r && t.push({
      path: r,
      title: typeof n.title == "string" ? n.title : r,
      ...typeof n.summary == "string" ? { summary: n.summary } : {}
    });
  }
  return t;
}
function gm(e) {
  if (!Rt(e)) return null;
  const t = typeof e.name == "string" ? e.name.trim() : "";
  if (!t) return null;
  const n = Rt(e.parameters) ? e.parameters : null;
  return {
    name: t,
    description: typeof e.description == "string" ? e.description : void 0,
    ...n ? {
      parameters: {
        type: typeof n.type == "string" ? n.type : "object",
        properties: Rt(n.properties) ? n.properties : {},
        ...Array.isArray(n.required) ? { required: n.required.map(String) } : {}
      }
    } : {}
  };
}
function ym(e) {
  if (!Rt(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(gm).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function vm(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, hm);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let Al = [];
function na() {
  return typeof window > "u" ? Al : window.__ANX_PENDING_HOST_MSGS || [];
}
function ra(e) {
  if (typeof window > "u") {
    Al = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function _m(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = na();
  ra([...t.filter((n) => n.type !== e.type), e]);
}
function bm() {
  const e = na();
  return ra(e.filter((t) => t.type === "prefillComposer")), e;
}
function xm(e) {
  ra(na().filter((t) => t.type !== e));
}
function Tl(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = fm(n.data);
    r && (_m(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of bm())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function C_(e, t) {
  const n = Tl({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const km = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function wm(e, t) {
  var a;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && km.has(r.contactType) ? r.contactId : ((a = e.selectedAgentId) == null ? void 0 : a.trim()) || "";
}
function Nm(e, t) {
  var a;
  const n = wm(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function jo(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = Nm(n, e.message.contactId);
    t = !!r, r && tn(e.chat, r).catch((a) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: a instanceof Error ? a.message : String(a)
      });
    });
  } finally {
    xm("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function Cm(...e) {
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
      const o = t.find((l) => l.canExecute(n));
      if (!o) throw new Error(`No page tool source can execute ${n}`);
      return o.execute(n, r, a ?? {});
    }
  } : null;
}
function Im(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function Sm(e, t) {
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
function Am(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function Tm(e, t) {
  if (t != null && t.length) {
    const n = Vu(e, t), r = new Map(n.map((a, o) => [a.contactId, o]));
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
  const [l, i] = x(!1), [c, d] = x(() => e ? Do(e) ? null : e : null);
  return G(() => {
    if (i(!1), !e) {
      d(null);
      return;
    }
    if (!Do(e)) {
      d(e);
      return;
    }
    let h = !1, m = null;
    return d(null), Ah(e, { assetId: t }).then((p) => {
      if (h) {
        URL.revokeObjectURL(p);
        return;
      }
      m = p, d(p);
    }).catch(() => {
      h || d(e);
    }), () => {
      h = !0, m && URL.revokeObjectURL(m);
    };
  }, [e, t]), !c || l ? /* @__PURE__ */ s(pt, { children: o }) : /* @__PURE__ */ s("img", { src: c, alt: n, className: r, style: a, onError: () => i(!0) });
}
function Em(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function Mm({
  contact: e,
  active: t,
  highlighted: n,
  onOpen: r,
  onContext: a,
  onLongPress: o
}) {
  var d, h;
  const l = ((h = (d = e.name) == null ? void 0 : d.slice(0, 1)) == null ? void 0 : h.toUpperCase()) || "?", i = X(null), c = () => {
    i.current && (clearTimeout(i.current), i.current = null);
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
        c(), i.current = setTimeout(o, 550);
      },
      onTouchEnd: c,
      onTouchMove: c,
      onTouchCancel: c,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__avatar", children: e.avatarUrl ? /* @__PURE__ */ s(Ot, { src: e.avatarUrl, alt: "", fallback: l }) : l }),
        /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: e.name }),
          /* @__PURE__ */ s("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: e.type })
        ] }),
        (e.unreadCount || 0) > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__badge", children: e.unreadCount }) : null
      ]
    }
  );
}
function Rm({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: a,
  slots: o,
  onActionSheet: l
}) {
  const i = Tm(t, n), c = o == null ? void 0 : o.contactRow, d = async (h) => {
    await tn(e, h.id, h);
  };
  return /* @__PURE__ */ s("div", { className: "nexus-chat__list", role: "list", children: i.map((h) => {
    const m = h.id === r;
    return c ? /* @__PURE__ */ s("div", { role: "listitem", children: /* @__PURE__ */ s(
      c,
      {
        contact: h,
        active: m,
        onOpen: () => void d(h)
      }
    ) }, h.id) : /* @__PURE__ */ s(
      Mm,
      {
        contact: h,
        active: m,
        highlighted: Ys(
          {
            virtualEmployeeId: h.virtualEmployeeId,
            agentId: h.agentId,
            contactId: h.id,
            id: h.id
          },
          a
        ),
        onOpen: () => void d(h),
        onContext: (p) => {
          p.preventDefault(), l == null || l(h.id);
        },
        onLongPress: () => l == null ? void 0 : l(h.id)
      },
      h.id
    );
  }) });
}
Zs.setOptions({ gfm: !0, breaks: !0 });
const Pm = "nexus-chat-markdown";
function Lm(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var a;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (a = n.parentNode) == null || a.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function $m(e) {
  const t = Zs.parse(String(e || ""), { async: !1 }), n = bl.sanitize(t, { USE_PROFILES: { html: !0 } });
  return Lm(n);
}
function Um(e) {
  return e === "error" || e === "reverted";
}
function Dm(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function Bm(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return Gu(t);
}
function Om(e) {
  const t = e.runs, n = t.filter((l) => Um(l.status)).length, r = Dm(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: a, plain: o } = Ku(t);
  if (!e.expanded) {
    const l = e.streaming, i = [...t].reverse().find((d) => d.status === "running") ?? t[t.length - 1], c = i && "tool" in i && i.tool || "a tool";
    return {
      mode: l ? "working" : "summary",
      items: a.map((d) => ({ run: d, fadeLevel: 0 })),
      hiddenCount: o.length,
      errorCount: n,
      summary: l ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: l ? null : Bm(t)
    };
  }
  return {
    mode: "full",
    items: t.map((l) => ({ run: l, fadeLevel: 0 })),
    hiddenCount: 0,
    errorCount: n,
    summary: r,
    promotedCheckBack: null
  };
}
function jm({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = Yu(e.result), [a, o] = x(Date.now()), [l, i] = x(!1), [c, d] = x(null), [h, m] = x(!1);
  if (G(() => {
    if (!r || r.wakeUp) return;
    const I = window.setInterval(() => o(Date.now()), 250);
    return () => window.clearInterval(I);
  }, [r]), G(() => {
    !r || r.wakeUp || h || !t || Eo(r, a) && (m(!0), v());
  }, [r, a, t, h]), !gl(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ s("span", { children: "Check-back complete" }) });
  const p = Ju(r, a), C = Xu(r, a), k = Eo(r, a);
  async function v() {
    if (!(!t || l)) {
      i(!0), d(null);
      try {
        await n.triggerCheckBack(t);
      } catch (I) {
        Qu(I) ? d(null) : d(I instanceof Error ? I.message : String(I));
      } finally {
        i(!1);
      }
    }
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: "Check-back" }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ s("div", { children: p && !k ? Zu(C / 1e3) : k ? "Due now" : "—" })
    ] }),
    t ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn",
        disabled: l,
        onClick: () => void v(),
        children: l ? "Triggering…" : "Resume now"
      }
    ) : null,
    c ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: c }) : null
  ] });
}
function qm({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, o] = x(!1), l = t ?? a, i = ed(r);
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
            "aria-expanded": l,
            title: "Why did the agent do this?",
            onClick: () => {
              const d = !l;
              n ? n(d) : o(d);
            },
            style: { padding: "1px 8px", cursor: "pointer" },
            children: [
              "Why? ",
              i.needsApproval ? "⚠︎ " : "",
              i.title
            ]
          }
        ),
        l ? /* @__PURE__ */ u(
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
              /* @__PURE__ */ s("span", { style: { display: "block" }, children: i.why }),
              i.argSummary ? /* @__PURE__ */ u("span", { style: { display: "block", opacity: 0.75 }, children: [
                "args: ",
                i.argSummary
              ] }) : null
            ]
          }
        ) : null
      ]
    }
  );
}
function Fm({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = td(e.result), [a, o] = x(""), [l, i] = x(!1), [c, d] = x(!1), [h, m] = x(!1), [p, C] = x(null);
  if (!r) return null;
  const k = async () => {
    if (!(c || h)) {
      d(!0), C(null);
      try {
        const v = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: a.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!v.ok) {
          C(v.message || "Could not mark as not applicable");
          return;
        }
        m(!0), i(!1);
      } catch (v) {
        C(v instanceof Error ? v.message : String(v));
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
      h ? /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: "Flagged as not applicable" }) : /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-precedent-chip__action",
          "aria-expanded": l,
          disabled: c,
          onClick: () => i((v) => !v),
          children: "Not applicable"
        }
      )
    ] }),
    l && !h ? /* @__PURE__ */ u("span", { style: { display: "inline-flex", gap: 4 }, children: [
      /* @__PURE__ */ s(
        "input",
        {
          className: "nexus-precedent-chip__reason",
          type: "text",
          placeholder: "Why did it not fit? (optional)",
          "aria-label": "Why the precedent did not apply",
          value: a,
          disabled: c,
          onChange: (v) => o(v.target.value),
          onKeyDown: (v) => {
            v.key === "Enter" && k();
          }
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: c,
          onClick: () => void k(),
          children: "Send"
        }
      )
    ] }) : null,
    p ? /* @__PURE__ */ s("span", { className: "nexus-chat__error", children: p }) : null
  ] });
}
function qo(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function Wm({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [o, l] = x(() => qo(a));
  G(() => {
    qo(a) && l(!0);
  }, [a]);
  const i = a === "error" || a === "mode_blocked" || a === "reverted" ? "nexus-chat__tool-row--error" : a === "needs_approval" ? "nexus-chat__tool-row--approval" : "";
  if (t && gl(e.tool))
    return /* @__PURE__ */ u("div", { className: `nexus-chat__tool-row ${i}`.trim(), children: [
      /* @__PURE__ */ s("strong", { children: e.label || e.tool }),
      /* @__PURE__ */ u("span", { children: [
        " · ",
        a
      ] }),
      /* @__PURE__ */ s(jm, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = nd(e.result), d = rd(e), h = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
  return /* @__PURE__ */ u("div", { className: `nexus-chat__tool-row ${i}${o ? " nexus-chat__tool-row--open" : ""}`.trim(), children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__tool-head",
        "aria-expanded": o,
        onClick: () => l((m) => !m),
        children: [
          /* @__PURE__ */ s("strong", { children: d.name }),
          d.server ? /* @__PURE__ */ s("span", { className: "nexus-chat__tool-server", children: d.server }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat__tool-status", children: d.status }),
          /* @__PURE__ */ s("span", { className: "nexus-chat__tool-chev", "aria-hidden": "true", children: o ? "▾" : "▸" })
        ]
      }
    ),
    sd(e) ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(qm, { ...ad(e) }) }) : null,
    t ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(Fm, { run: e, chat: t, conversationId: n }) }) : null,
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
    d.files.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: d.files.map((m, p) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => r == null ? void 0 : r({
          id: m.fileId || `file-${m.label}-${p}`,
          name: m.label,
          mimeType: m.mimeType,
          url: m.presignedUrl,
          downloadUrl: m.presignedUrl
        }),
        children: m.label
      },
      `${m.fileId || m.label}-${p}`
    )) }) : null,
    o ? /* @__PURE__ */ u("div", { className: "nexus-chat__tool-details", children: [
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null,
      d.resultText ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: d.resultText }) : null,
      h ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: h }) : null
    ] }) : null
  ] });
}
function Hm({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: a
}) {
  const [o, l] = x(!1), i = Om({
    runs: e,
    streaming: !!t,
    expanded: o
  });
  return i.mode === "empty" ? null : /* @__PURE__ */ u(
    "div",
    {
      className: `nexus-chat__tool-timeline${i.mode === "summary" || i.mode === "working" ? " nexus-chat__tool-timeline--summary" : ""}`,
      "data-nexus-tool-timeline": i.mode,
      children: [
        i.mode === "summary" || i.mode === "working" ? i.hiddenCount > 0 || i.mode === "working" ? /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: `nexus-chat__tool-summary${i.errorCount > 0 ? " nexus-chat__tool-summary--errors" : ""}`,
            "aria-expanded": !1,
            title: "Show tool calls",
            onClick: () => l(!0),
            children: [
              /* @__PURE__ */ s("span", { children: i.summary }),
              /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "▸" })
            ]
          }
        ) : null : /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__tool-expand",
            "aria-expanded": !0,
            onClick: () => l(!1),
            children: i.summary
          }
        ),
        i.items.map(({ run: c, fadeLevel: d }) => /* @__PURE__ */ s(
          "div",
          {
            className: `nexus-chat__tool-timeline-item${d === 1 ? " nexus-chat__tool-timeline-item--fade-1" : ""}${d === 2 ? " nexus-chat__tool-timeline-item--fade-2" : ""}`,
            children: /* @__PURE__ */ s(
              Wm,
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
const zm = 80, Vm = 48;
function Km(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function Gm(e, t) {
  const n = Km(e), r = "mimeType" in e && e.mimeType || null;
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
function $r({
  turns: e,
  streaming: t,
  empty: n,
  chat: r,
  conversationId: a,
  onOpenFile: o,
  historyHasMore: l,
  historyLoadingMore: i,
  onLoadOlder: c,
  speakingTurnId: d,
  autoVoice: h,
  onCancelSpeak: m,
  onToggleAutoVoice: p,
  onOpenVoiceSettings: C,
  chunkHighlight: k = !0
}) {
  const v = X(null), I = Fr(a ?? null), g = X(!0), w = X(a ?? null), y = X(null), _ = X(!1);
  if (pl(() => {
    const T = v.current;
    if (!T) return;
    const M = w.current !== (a ?? null);
    w.current = a ?? null;
    const D = y.current;
    if (!M && D) {
      const N = T.scrollHeight - D.height;
      N > 0 && (T.scrollTop += N), y.current = null, g.current = !1;
      return;
    }
    (M || g.current) && (T.scrollTop = T.scrollHeight, g.current = !0);
  }, [e, t, a]), G(() => {
    i || (_.current = !1);
  }, [i]), G(() => {
    if (!v.current || !t || !g.current) return;
    let M = 0;
    const D = () => {
      v.current && g.current && (v.current.scrollTop = v.current.scrollHeight, M = requestAnimationFrame(D));
    };
    return M = requestAnimationFrame(D), () => cancelAnimationFrame(M);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const A = () => {
    if (!c || !l || i || _.current) return;
    const T = v.current;
    _.current = !0, y.current = T ? { count: e.length, height: T.scrollHeight } : null, c();
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: v,
      className: "nexus-chat__thread",
      role: "log",
      "aria-live": "polite",
      onScroll: () => {
        const T = v.current;
        T && (g.current = T.scrollHeight - T.scrollTop - T.clientHeight <= zm, T.scrollTop <= Vm && A());
      },
      children: [
        i ? /* @__PURE__ */ s("div", { className: "nexus-chat__load-older", style: { textAlign: "center", fontSize: 11, color: "var(--nx-chat-muted)" }, children: "Loading older messages…" }) : l && c ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__load-older nexus-chat__chip nexus-chat__chip--clickable",
            onClick: A,
            children: "Load older messages"
          }
        ) : null,
        e.map((T) => {
          var R;
          const M = T.role === "user", D = !M && t && T === e[e.length - 1] && !((R = T.text) != null && R.trim()), N = od(T), S = id(T), P = T.id === d;
          return /* @__PURE__ */ u(
            "div",
            {
              "data-turn-id": T.id,
              className: `nexus-chat__turn nexus-chat__turn--${M ? "user" : "assistant"}${D ? " nexus-chat__turn--streaming" : ""}${N ? " nexus-chat__turn--voice" : ""}${S ? " nexus-chat__turn--chat-only" : ""}${P ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": N ? "voice" : S ? "chat_only" : void 0,
              style: P ? { position: "relative" } : void 0,
              children: [
                P ? /* @__PURE__ */ u("div", { className: "nexus-chat__speaking-controls", children: [
                  /* @__PURE__ */ s("button", { type: "button", onClick: m, title: "Stop speaking", "aria-label": "Stop speaking", children: "⏹" }),
                  /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      onClick: p,
                      title: h ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-label": h ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-pressed": h ? "true" : "false",
                      children: h ? "🔊" : "🔇"
                    }
                  ),
                  C ? /* @__PURE__ */ s("button", { type: "button", onClick: C, title: "Voice settings", "aria-label": "Voice settings", children: "⚙️" }) : null
                ] }) : null,
                T.senderName || N ? /* @__PURE__ */ u("div", { style: { fontSize: 11, color: "var(--nx-chat-muted)", marginBottom: 4 }, children: [
                  N ? /* @__PURE__ */ s("span", { title: "Spoken in a call", children: "🎙 " }) : null,
                  T.senderName
                ] }) : null,
                S ? /* @__PURE__ */ s(
                  "div",
                  {
                    className: "nexus-chat__posted-from-voice",
                    style: { fontSize: 10, fontStyle: "italic", color: "var(--nx-chat-muted)", marginBottom: 2 },
                    children: "posted from voice"
                  }
                ) : null,
                T.pending ? /* @__PURE__ */ s("div", { style: { fontSize: 11, fontStyle: "italic", color: "var(--nx-chat-muted)", marginTop: 2 }, children: "transcribing…" }) : null,
                T.compaction ? /* @__PURE__ */ u("div", { className: "nexus-chat__compaction", children: [
                  "Compacted",
                  T.compaction.beforeTokens != null || T.compaction.afterTokens != null ? ` · ${T.compaction.beforeTokens ?? "?"} → ${T.compaction.afterTokens ?? "?"} tok` : "",
                  T.compaction.summary ? ` — ${T.compaction.summary}` : ""
                ] }) : null,
                T.text ? /* @__PURE__ */ s(
                  "div",
                  {
                    className: Pm,
                    dangerouslySetInnerHTML: { __html: $m(T.text) }
                  }
                ) : null,
                (T.attachments || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: (T.attachments || []).map((F, q) => {
                  const L = Gm(F, q);
                  return /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__chip nexus-chat__chip--clickable",
                      onClick: () => o == null ? void 0 : o(L),
                      children: L.name
                    },
                    `${T.id}-att-${q}`
                  );
                }) }) : null,
                (T.cards || []).map((F, q) => /* @__PURE__ */ u("article", { className: "nexus-chat__fallback-card", "data-nexus-card": F.kind || "card", children: [
                  F.title ? /* @__PURE__ */ s("strong", { children: F.title }) : null,
                  F.body ? /* @__PURE__ */ s("p", { children: F.body }) : null
                ] }, F.id || `${T.id}-card-${q}`)),
                /* @__PURE__ */ s(
                  Hm,
                  {
                    runs: T.toolEvents || [],
                    streaming: !!(t && T === e[e.length - 1] && !M),
                    chat: r,
                    conversationId: a,
                    onOpenFile: o
                  }
                ),
                P && k && I.chunk ? /* @__PURE__ */ s("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
                  length: Math.max(I.chunk.total, I.chunk.index + 1)
                }).map((F, q) => /* @__PURE__ */ s(
                  "span",
                  {
                    className: `nexus-chat__chunk-dot${q < I.chunk.index ? " is-done" : q === I.chunk.index ? " is-playing" : " is-queued"}`
                  },
                  q
                )) }) : null,
                T.deliveryStatus === "failed" && T.deliveryError ? /* @__PURE__ */ u("div", { style: { color: "#e55353", fontSize: 12, marginTop: 6 }, children: [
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
function El(e, t) {
  const n = t.trim();
  return n ? e.trim() ? /\s$/.test(e) ? `${e}${n}` : `${e} ${n}` : n : e;
}
const Ml = "anx.chat.dictation", Rl = "anx.chat.listCollapsed", Ym = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function Jm(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function Pl(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function Fo(e) {
  return e ? Jm(e).some((r) => Ym.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function Xm(e) {
  const t = Js(e || []);
  return t.find((r) => Pl(r).includes("whisper")) || t[0] || null;
}
function Qm(e) {
  var l, i;
  const t = e.models || [], n = Js(t), r = ((l = e.prefs) == null ? void 0 : l.sttModelId) || "", a = n.find((c) => c.id === r || c.modelRef === r) || Xm(n), o = ((i = e.prefs) == null ? void 0 : i.method) || "phone";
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
    return a && Mo(a) ? { method: "model", sttModel: a, note: null } : {
      method: "phone",
      sttModel: null,
      note: e.phoneAvailable ? "No speech model is on this subscription. Using the phone microphone." : "No speech model is on this subscription."
    };
  if (e.preferWorkload && a && Mo(a))
    return { method: "model", sttModel: a, note: null };
  if (e.phoneAvailable) return { method: "phone", sttModel: a, note: null };
  if (a) {
    const c = Pl(a).includes("whisper");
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
function Wo(e) {
  try {
    const t = e.getItem(Rl);
    if (t === "1") return !0;
    if (t === "0") return !1;
  } catch {
  }
  return null;
}
function Zm(e, t) {
  try {
    e.setItem(Rl, t ? "1" : "0");
  } catch {
  }
}
function ef(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function tf(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function Ho(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function nf(e) {
  try {
    const t = e.getItem(Ml);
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
function rf(e, t) {
  try {
    e.setItem(Ml, JSON.stringify(t));
  } catch {
  }
}
function sf() {
  return !1;
}
const Ll = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function af(e, t) {
  return ("filename" in e && typeof e.filename == "string" ? e.filename.trim() : "") || `Attachment ${t + 1}`;
}
function zo(e, t) {
  var o;
  const n = t == null ? void 0 : t.trim();
  if (!n) return null;
  const r = e.find((l) => l.id === n);
  if (!r || r.type !== "agent" && r.type !== "asset_agent") return null;
  const a = (r.agentId || r.id).trim();
  return a ? { agentId: a, virtualEmployeeId: ((o = r.virtualEmployeeId) == null ? void 0 : o.trim()) || null } : null;
}
function of(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && Ll.has(n.status)))
      return n;
  }
  return null;
}
function lf(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function cf(e, t) {
  var i, c, d, h, m, p, C;
  const n = of(e), r = !!(t != null && t.callSid && t.status && !Ll.has(t.status)), a = n == null ? void 0 : n.dialIn, o = ((i = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : i.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, l = ((d = a == null ? void 0 : a.accessCode) == null ? void 0 : d.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((h = n == null ? void 0 : n.toMasked) == null ? void 0 : h.trim()) || null,
    dialIn: o || l ? { phone: o, accessCode: l } : null,
    error: n ? ((m = n.errorMessage) == null ? void 0 : m.trim()) || ((p = t == null ? void 0 : t.errorMessage) == null ? void 0 : p.trim()) || null : ((C = t == null ? void 0 : t.errorMessage) == null ? void 0 : C.trim()) || lf(e)
  };
}
function Wr() {
  return window;
}
function Us() {
  if (typeof window > "u") return !1;
  const e = Wr();
  return !!(e.SpeechRecognition || e.webkitSpeechRecognition);
}
function $l() {
  var e;
  return typeof window > "u" ? !1 : typeof ((e = Wr().ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
function Hr(e) {
  var n;
  const t = (n = Wr().ReactNativeWebView) == null ? void 0 : n.postMessage;
  t && t(JSON.stringify(e));
}
function Ul(e) {
  if (typeof e == "string")
    try {
      const t = JSON.parse(e);
      return t && typeof t == "object" ? t : null;
    } catch {
      return null;
    }
  return e && typeof e == "object" ? e : null;
}
function uf(e = 1500) {
  return Us() ? Promise.resolve(!0) : $l() ? new Promise((t) => {
    let n = !1;
    const r = (l) => {
      n || (n = !0, window.removeEventListener("message", a), clearTimeout(o), t(l));
    }, a = (l) => {
      const i = Ul(l.data);
      (i == null ? void 0 : i.type) === "speechAvailability" && r(i.available === !0);
    }, o = setTimeout(() => r(!1), e);
    window.addEventListener("message", a), Hr({ type: "speechProbe" });
  }) : Promise.resolve(!1);
}
function df(e) {
  const t = Wr(), n = t.SpeechRecognition || t.webkitSpeechRecognition;
  if (!n) throw new Error("Speech recognition is not available on this device.");
  const r = new n();
  r.lang = e || "en-US", r.continuous = !0, r.interimResults = !0;
  let a = "", o = null;
  return r.onresult = (l) => {
    var d, h;
    const i = [], c = l.results;
    if (c) {
      for (let m = 0; m < c.length; m++) {
        const p = (h = (d = c[m]) == null ? void 0 : d[0]) == null ? void 0 : h.transcript;
        p && i.push(p);
      }
      i.length && (a = i.join(" ").trim());
    }
  }, r.onerror = (l) => {
    l != null && l.error && l.error !== "aborted" && (o = l.error), l != null && l.error && l.error !== "aborted" && l.error !== "no-speech" && console.warn("anx.chat.dictation web speech error", l.error);
  }, r.start(), {
    stop: () => {
      try {
        r.stop();
      } catch (l) {
        console.warn("anx.chat.dictation web speech stop failed", l);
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
function hf(e) {
  return new Promise((t, n) => {
    let r = !1;
    const a = (i, c) => {
      r || (r = !0, window.removeEventListener("message", o), clearTimeout(l), i ? n(i) : t(c));
    }, o = (i) => {
      const c = Ul(i.data);
      if (!(!c || c.type !== "speechResult" || c.requestId !== e)) {
        if (typeof c.error == "string" && c.error) {
          a(new Error(c.error), "");
          return;
        }
        a(null, typeof c.text == "string" ? c.text : "");
      }
    }, l = setTimeout(() => a(new Error("Speech recognition timed out."), ""), 2e4);
    window.addEventListener("message", o), Hr({ type: "speechStart", requestId: e });
  });
}
function mf(e) {
  Hr({ type: "speechStop", requestId: e });
}
function Vo(e) {
  Hr({ type: "speechCancel", requestId: e });
}
function ff() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function pf(e) {
  const t = e.now ?? (() => Date.now()), { recorder: n, releaseStream: r, mimeType: a } = e, o = [], l = t();
  let i = () => {
  }, c = () => {
  };
  const d = new Promise((k, v) => {
    i = k, c = v;
  });
  let h = !1, m = !1;
  const p = (k) => {
    h || (h = !0, r(), k ? c(k) : i(new Blob(o, { type: n.mimeType || a })));
  };
  n.ondataavailable = (k) => {
    k.data.size && o.push(k.data), e.onChunk && k.data.size && k.data.arrayBuffer().then((v) => {
      var I;
      return (I = e.onChunk) == null ? void 0 : I.call(e, v);
    }).catch(() => {
    });
  }, n.onerror = () => p(new Error("Recording failed.")), n.onstop = () => p();
  const C = () => {
    if (!(m || h))
      if (m = !0, n.state !== "inactive")
        try {
          n.stop();
        } catch {
          p();
        }
      else
        p();
  };
  return {
    stop: () => (C(), d),
    cancel: C,
    elapsedMs: () => Math.max(0, t() - l)
  };
}
async function gf(e) {
  var o;
  if (typeof navigator > "u" || !((o = navigator.mediaDevices) != null && o.getUserMedia))
    throw new Wt("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new Wt("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (l) {
    throw new Wt(ld(l));
  }
  const n = ff(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), a = pf({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((l) => l.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), a;
}
async function yf(e, t) {
  const n = await new Promise((r, a) => {
    const o = new FileReader();
    o.onerror = () => a(o.error || new Error("Could not read the recording.")), o.onload = () => {
      const l = String(o.result || ""), i = l.indexOf(",");
      r(i >= 0 ? l.slice(i + 1) : l);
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
function bt(e, t) {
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
function vf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...bt(t, e), children: /* @__PURE__ */ s("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function Dl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...bt(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ s("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ s("path", { d: "M12 18v3.5" })
  ] });
}
function Bl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...bt(t, e), children: /* @__PURE__ */ s("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function Ds({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...bt(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ s("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ s("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function Ol({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...bt(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ s("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function Ko({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...bt(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M12 20V4" }),
    /* @__PURE__ */ s("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function _f({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...bt(t, e), children: /* @__PURE__ */ s("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function bf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...bt(t, e), children: /* @__PURE__ */ s("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function xf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...bt(t, e), children: /* @__PURE__ */ s("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function kf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...bt(t, e), children: /* @__PURE__ */ s("path", { d: "M12 5v14M5 12h14" }) });
}
function wf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...bt(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ s("path", { d: "m16 16 4 4" })
  ] });
}
function Nf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...bt(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function Cf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...bt(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "3", y: "4.5", width: "18", height: "4.5", rx: "1.2" }),
    /* @__PURE__ */ s("path", { d: "M5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18.5V9" }),
    /* @__PURE__ */ s("path", { d: "M10 13h4" })
  ] });
}
const Go = ["low", "high", "xhigh"];
function jl(e) {
  if (!(e != null && e.length)) return [...Go];
  const t = Go.filter((n) => e.includes(n));
  return t.length ? [...t] : [...e];
}
function Mr(e) {
  return e === "xhigh" ? "xHigh" : e === "none" ? "None" : e.charAt(0).toUpperCase() + e.slice(1);
}
function ql(e, t) {
  const n = jl(t);
  return e && n.includes(e) ? e : n[n.length - 1];
}
function If(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function Sf(e) {
  return e !== "off";
}
function Af(e) {
  return e === "clear_queue";
}
const gs = {
  speaking: !1,
  text: null,
  turnId: null,
  agentId: null,
  audioUrl: null,
  chunk: null
};
function Tf(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function Ef(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let a = { ...gs }, o = !1, l = !1;
  const i = (k) => k ?? "__default__", c = (k) => {
    const v = { ...a, ...k };
    v.speaking === a.speaking && v.text === a.text && v.turnId === a.turnId && v.agentId === a.agentId && v.audioUrl === a.audioUrl && Tf(v.chunk, a.chunk) || (a = v, r.forEach((I) => {
      try {
        I(a);
      } catch {
      }
    }));
  };
  function d(k) {
    const v = i(k);
    let I = t.get(v);
    return I || (I = e.createController(k), t.set(v, I)), I;
  }
  function h(k, v) {
    return k.chunk ? { ...k.chunk, status: v } : null;
  }
  async function m() {
    var k, v;
    if (!o) {
      o = !0;
      try {
        for (; n.length > 0 && !l; ) {
          const I = n.shift();
          c({
            speaking: !0,
            text: I.text,
            turnId: I.turnId,
            agentId: I.agentId,
            chunk: h(I, "playing")
          });
          try {
            const g = d(I.agentId);
            if (I.prepared && typeof g.playPrepared == "function") {
              const w = await I.prepared;
              w ? (c({ audioUrl: w.audioUrl }), await g.playPrepared(w.audioUrl)) : (await g.speak(I.text, { forceRecreate: !0 }), c({ audioUrl: ((k = g.getState) == null ? void 0 : k.call(g).audioUrl) ?? null }));
            } else
              await g.speak(I.text, { forceRecreate: !0 }), c({ audioUrl: ((v = g.getState) == null ? void 0 : v.call(g).audioUrl) ?? null });
          } catch (g) {
            console.warn("[chat] auto-speak chunk failed", g);
          }
          I.chunk && c({ chunk: h(I, "done") });
        }
      } finally {
        o = !1, n.length === 0 && c({ ...gs });
      }
    }
  }
  const p = () => {
    for (const k of t.values())
      try {
        k.cancel();
      } catch {
      }
  }, C = () => {
    var k;
    for (const v of n)
      try {
        (k = v.prepareAbort) == null || k.abort();
      } catch {
      }
  };
  return {
    speak(k, v, I = null, g = null) {
      var T;
      const w = String(k || "").trim();
      if (!w) return;
      l = !1;
      const y = i(v);
      if (!(!!I && n.some((M) => i(M.agentId) === y && M.turnId === I))) {
        for (let M = n.length - 1; M >= 0; M -= 1)
          if (i(n[M].agentId) === y) {
            try {
              (T = n[M].prepareAbort) == null || T.abort();
            } catch {
            }
            n.splice(M, 1);
          }
      }
      const A = { text: w, agentId: v, turnId: I, chunk: g };
      if (e.parallel !== !1) {
        const M = d(v);
        if (typeof M.prepare == "function") {
          const D = typeof AbortController < "u" ? new AbortController() : void 0;
          A.prepareAbort = D, A.prepared = M.prepare(w, { signal: D == null ? void 0 : D.signal }).catch(() => null);
        }
      }
      n.push(A), m();
    },
    interrupt() {
      var v;
      const k = If(((v = e.getInterruptPolicy) == null ? void 0 : v.call(e)) ?? "skip_current");
      Sf(k) && (p(), Af(k) && (C(), n.length = 0));
    },
    cancel() {
      l = !0, C(), n.length = 0, p(), c({ ...gs });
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
    subscribe(k) {
      return r.add(k), k(a), () => {
        r.delete(k);
      };
    }
  };
}
const Fl = "anx-chat-auto-voice";
function I_(e = !1) {
  try {
    const t = localStorage.getItem(Fl);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function S_(e) {
  try {
    localStorage.setItem(Fl, e ? "1" : "0");
  } catch {
  }
}
function Wl(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function Mf(e) {
  const t = e.trim();
  let n = 5381;
  for (let r = 0; r < t.length; r += 1)
    n = (n << 5) + n + t.charCodeAt(r) | 0;
  return `${t.length}:${n}`;
}
function Hl(e) {
  const {
    conversationId: t,
    agentId: n,
    createController: r,
    getInterruptPolicy: a,
    turns: o,
    streaming: l,
    autoVoice: i,
    enabled: c = !0,
    chunkingConfig: d = cd,
    idleTimeoutMs: h = 15 * 60 * 1e3,
    store: m = Bt
  } = e, p = X(r);
  p.current = r;
  const C = X(a);
  C.current = a;
  const k = X(n);
  k.current = n;
  const v = X(t);
  v.current = t;
  const I = X(d);
  I.current = d;
  const g = X(null);
  g.current === null && (g.current = Ef({
    createController: (P) => p.current(P),
    getInterruptPolicy: () => {
      var P;
      return ((P = C.current) == null ? void 0 : P.call(C)) ?? "skip_current";
    },
    parallel: I.current.parallel
  }));
  const w = g.current, [y, _] = x(() => w.getState());
  G(() => w.subscribe((R) => {
    _(R);
    const F = v.current;
    F && (R.speaking && R.text ? m.speakingStart(F, R.turnId ?? "", R.text, {
      agentId: R.agentId,
      source: "auto",
      chunk: R.chunk,
      audioUrl: R.audioUrl
    }) : m.speakingEnd(F, { source: "auto" }), R.chunk && m.chunkProgress(F, R.chunk, R.audioUrl));
  }), [w, m]), G(() => t ? m.subscribe((R) => {
    if (R.conversationId === t) {
      if (R.type === "cancel-speech") {
        w.cancel();
        return;
      }
      R.type === "auto-voice-toggle" && !R.enabled && w.cancel();
    }
  }) : void 0, [t, w, m]), G(() => {
    i || w.cancel();
  }, [i, w]);
  const A = X(/* @__PURE__ */ new Map()), T = X(/* @__PURE__ */ new Map());
  G(() => {
    var re;
    if (!i || !c) return;
    const P = o[o.length - 1];
    if (!P || P.role !== "assistant" || !((re = P.text) != null && re.trim())) return;
    const R = P.text.trim(), F = Wl(P), q = v.current, L = Mf(R);
    if (!l && q && m.isSpoken(q, L)) return;
    const j = o.lastIndexOf(P), z = [...o.slice(0, j)].reverse().find((ce) => ce.role === "user");
    if (q && z && !m.isLocalUserTurn(q, ud(z.text || ""))) {
      m.markSpoken(q, L);
      return;
    }
    if (q && m.isStandby(h)) {
      m.markSpoken(q, L);
      return;
    }
    let V = A.current.get(F) ?? 0;
    const oe = dd(R, I.current).length;
    let U = T.current.get(F) ?? 0;
    for (; ; ) {
      const ce = hd(R, V, l, I.current);
      if (!ce) break;
      V = ce.to, A.current.set(F, V);
      const fe = U;
      if (U += 1, T.current.set(F, U), ce.skip) {
        q && m.chunkProgress(q, {
          index: fe,
          total: oe,
          from: ce.from,
          to: ce.to,
          status: "done"
        });
        continue;
      }
      w.speak(ce.text, k.current, P.id ?? null, {
        index: fe,
        total: oe,
        from: ce.from,
        to: ce.to
      });
    }
    !l && V >= R.length && q && m.markSpoken(q, L);
  }, [i, c, l, o, w, m, h]);
  const [M, D] = x(() => i && m.isStandby(h));
  G(() => {
    var L;
    const P = () => D(i && m.isStandby(h));
    P();
    const R = m.getLastLocalActivityAt();
    if (R == null) return;
    const F = Math.max(0, R + h - Date.now()), q = setTimeout(P, F + 1e3);
    return (L = q.unref) == null || L.call(q), () => clearTimeout(q);
  }, [m, h, o, l, i]);
  const N = ae(() => {
    w.cancel();
  }, [w]), S = ae(() => {
    w.interrupt();
  }, [w]);
  return {
    queue: w,
    speaking: y.speaking,
    speakingText: y.text,
    speakingTurnId: y.turnId,
    cancel: N,
    interrupt: S,
    standby: M
  };
}
const Rf = "Hi, this is how I sound.";
function Cr(e) {
  return e instanceof Error ? e.message : String(e ?? "");
}
function zl({
  open: e,
  onClose: t,
  client: n,
  agentId: r,
  virtualAgentId: a = null,
  agentName: o = null,
  fallbackModelId: l = null,
  fallbackVoiceId: i = null,
  fallbackVoiceSampleRef: c = null,
  fallbackVoiceSampleTranscript: d = null,
  onChanged: h
}) {
  const [m, p] = x(null), [C, k] = x([]), [v, I] = x(null), [g, w] = x([]), [y, _] = x(!1), [A, T] = x(null), [M, D] = x(""), [N, S] = x(""), [P, R] = x(!1), [F, q] = x(!1), [L, j] = x(null), [z, V] = x(null), oe = X(null), U = ae(() => {
    const ee = oe.current;
    if (ee) {
      try {
        ee.pause(), ee.src = "";
      } catch {
      }
      oe.current = null;
    }
  }, []);
  G(() => {
    if (!e) return;
    let ee = !1;
    return _(!0), T(null), j(null), V(null), (async () => {
      try {
        const [pe, Me] = await Promise.all([
          r ? md(n, { agentId: r, virtualAgentId: a }).catch(() => null) : Promise.resolve(null),
          fd(n, "tts").catch(() => ({
            models: [],
            defaultModelId: null
          }))
        ]);
        if (ee) return;
        p(pe), k(Me.models), I(Me.defaultModelId), D((pe == null ? void 0 : pe.ttsModelId) ?? ""), S((pe == null ? void 0 : pe.ttsVoicePreset) ?? "");
      } catch (pe) {
        ee || T(Cr(pe) || "Could not load voice settings.");
      } finally {
        ee || _(!1);
      }
    })(), () => {
      ee = !0;
    };
  }, [e, n, r, a]), G(() => {
    if (!e) return;
    const ee = M || (m == null ? void 0 : m.effectiveTtsModelId) || l || "";
    if (!n || !ee) {
      w([]);
      return;
    }
    let pe = !1;
    return pd(n, { modelId: ee }).then((Me) => {
      pe || w(Me.voices);
    }).catch(() => {
      pe || w([]);
    }), () => {
      pe = !0;
    };
  }, [e, n, M, m == null ? void 0 : m.effectiveTtsModelId, l]), G(() => U, [U, M]);
  const re = (m == null ? void 0 : m.canAdjust) !== !1 && !!r, ce = !!(m != null && m.ttsModelId), fe = de(
    () => M || (m == null ? void 0 : m.effectiveTtsModelId) || l || v || "",
    [M, m == null ? void 0 : m.effectiveTtsModelId, l, v]
  ), te = de(
    () => N || (M ? "" : m == null ? void 0 : m.effectiveVoicePreset) || (M ? "" : i) || "",
    [N, M, m == null ? void 0 : m.effectiveVoicePreset, i]
  ), he = de(() => {
    const ee = g.map((Me) => ({ id: Me.id, title: Me.title || Me.id })), pe = N.trim();
    return pe && !ee.some((Me) => Me.id === pe) && ee.unshift({ id: pe, title: `${pe} (custom)` }), ee;
  }, [g, N]), we = ae(async () => {
    if (!(!n || !r)) {
      R(!0), j(null), V(null);
      try {
        const ee = M ? await gd(n, {
          agentId: r,
          ttsModelId: M,
          ttsVoicePreset: N.trim() || null,
          virtualAgentId: a
        }) : await Ro(n, { agentId: r, virtualAgentId: a });
        p(ee), D((ee == null ? void 0 : ee.ttsModelId) ?? ""), S((ee == null ? void 0 : ee.ttsVoicePreset) ?? ""), V(M ? "Voice saved." : "Reset to the agent default."), h == null || h();
      } catch (ee) {
        j(Cr(ee) || "Could not save voice settings.");
      } finally {
        R(!1);
      }
    }
  }, [n, r, a, M, N, h]), Z = ae(async () => {
    if (!(!n || !r)) {
      R(!0), j(null), V(null);
      try {
        const ee = await Ro(n, { agentId: r, virtualAgentId: a });
        p(ee), D(""), S(""), V("Reset to the agent default."), h == null || h();
      } catch (ee) {
        j(Cr(ee) || "Could not reset voice settings.");
      } finally {
        R(!1);
      }
    }
  }, [n, r, a, h]), it = ae(async () => {
    if (!(!n || !fe)) {
      U(), q(!0), j(null), V(null);
      try {
        const ee = await yd(
          n,
          {
            model: fe,
            text: Rf,
            voice: te || void 0,
            voiceSampleRef: M ? void 0 : c ?? void 0,
            voiceSampleTranscript: M ? void 0 : d ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!ee.ok) {
          j(ee.errorMessage || "The voice test failed.");
          return;
        }
        oe.current = await vd(ee.audioUrl);
      } catch (ee) {
        j(Cr(ee) || "The voice test failed.");
      } finally {
        q(!1);
      }
    }
  }, [
    n,
    fe,
    te,
    M,
    c,
    d,
    U
  ]);
  if (!e) return null;
  const Ve = C.find((ee) => ee.id === fe) ?? null, Oe = (Ve == null ? void 0 : Ve.displayName) || fe || "—";
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__context-panel nexus-chat__tts-dialog",
      role: "dialog",
      "aria-label": "Voice settings",
      onClick: (ee) => ee.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ s("strong", { children: o ? `Voice · ${o}` : "Voice settings" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: t, "aria-label": "Close", children: "×" })
        ] }),
        y ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading voice settings…" }) : null,
        A ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: A }) : null,
        y ? null : /* @__PURE__ */ u(pt, { children: [
          /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: ce ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              Oe,
              te ? ` · ${te}` : ""
            ] }),
            !ce && (m != null && m.effectiveTtsModelId) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
            !(m != null && m.effectiveTtsModelId) && !l ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "No model pinned; the subscription's first TTS model is used." }) : null
          ] }),
          re ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Override for this agent" }),
            /* @__PURE__ */ u("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ s("span", { children: "Model" }),
              /* @__PURE__ */ u(
                "select",
                {
                  className: "nexus-chat__select",
                  value: M,
                  disabled: P || !n,
                  onChange: (ee) => {
                    D(ee.target.value), S("");
                  },
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Use agent default" }),
                    C.map((ee) => /* @__PURE__ */ s("option", { value: ee.id, children: ee.displayName || ee.id }, ee.id))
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
                  value: N,
                  disabled: P || !n || !fe,
                  onChange: (ee) => S(ee.target.value),
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Model default" }),
                    he.map((ee) => /* @__PURE__ */ s("option", { value: ee.id, children: ee.title }, ee.id))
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
                  disabled: P || !n,
                  onClick: () => void we(),
                  children: P ? "Saving…" : "Save"
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: P || !n || !ce,
                  onClick: () => void Z(),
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
              disabled: F || !n || !fe,
              onClick: () => void it(),
              children: F ? "Testing…" : "Test voice"
            }
          ) }),
          L ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: L }) : null,
          z ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: z }) : null
        ] })
      ]
    }
  ) });
}
function Yo(e) {
  return e instanceof Error ? e.message : e == null ? "" : String(e);
}
function Jo({
  chat: e,
  contacts: t,
  conversationId: n,
  contactId: r,
  streaming: a,
  slots: o,
  sendQueue: l,
  threadKey: i,
  queueBannerText: c = "",
  queueCount: d = 0,
  bypassFallback: h = !1,
  onFlushQueue: m,
  onCancelQueue: p,
  onQueued: C,
  onNexusReply: k,
  onTransportFailure: v,
  modelOverride: I,
  reasoningEffort: g = null,
  reasoningLevels: w = null,
  onReasoningEffort: y,
  autoVoice: _ = !1,
  onToggleAutoVoice: A,
  autoSpeak: T = !0,
  ttsEnabled: M = !0,
  idleTimeoutMs: D,
  speakFallback: N = null,
  chunkingConfig: S,
  voiceInterruptPolicy: P = "skip_current",
  textScaleDelta: R = 0,
  onTextScaleDelta: F,
  dictationEnabled: q = !0,
  dictationMethod: L = "phone",
  sttModelId: j = null,
  sttLive: z = !1,
  grantMissing: V = !1,
  dictationNote: oe = null,
  commandClient: U,
  onOpenFile: re,
  callsEnabled: ce = !0,
  onRegisterDraftSetter: fe
}) {
  var Le, ve, Ze;
  const [te, he] = x(""), [we, Z] = x([]), [it, Ve] = x(null), [Oe, ee] = x(null), [pe, Me] = x("idle"), Ke = X(null), Ie = X(null), ct = X(null), Pt = X({
    agentId: null,
    virtualEmployeeId: null
  }), gt = X(P);
  gt.current = P;
  const kt = X(null), Se = X(null), De = X(null);
  G(() => {
    if (fe)
      return fe((W) => {
        he((E) => El(E, W));
      }), () => fe(null);
  }, [fe]), G(() => {
    const W = ct.current;
    W && (W.style.height = "auto", W.style.height = `${Math.min(W.scrollHeight, 160)}px`);
  }, [te]);
  const ut = de(() => {
    if (it == null) return [];
    const W = it.toLowerCase();
    return t.filter((E) => E.name.toLowerCase().includes(W)).slice(0, 8);
  }, [t, it]), It = (W) => {
    const E = W.match(/@([^\s@[]*)$/);
    Ve(E ? E[1] : null);
  }, Xe = ae(async (W = !1) => {
    var et;
    const E = te.trim();
    if (!E && !we.length) return;
    const _e = _d(E).cleanText || E, ke = (ue, K, tt) => {
      l.enqueue({
        threadKey: i,
        text: _e,
        attachmentRefs: we,
        modelOverride: I || void 0,
        reasoningEffort: g,
        localTurnId: tt,
        hold: ue,
        ...K ? { lastError: K } : {}
      }) && (tt && e.discardLocalUnsentTurns([tt]), he(""), Z([]), C == null || C());
    };
    if (a && !W) {
      ke("streaming");
      return;
    }
    let $e;
    try {
      _ && ((et = kt.current) == null || et.interrupt()), $e = await e.sendMessage(_e, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: we.length ? we : void 0,
        ...I ? { modelOverride: I } : {},
        ...g ? { reasoningEffort: g } : {},
        ...h ? { bypassFallback: !0 } : {},
        ..._ ? { voiceMode: !0 } : {},
        ...W ? { deliveryMode: "steer" } : {}
      });
    } catch (ue) {
      $e = { ok: !1, code: "exception", message: ue instanceof Error ? ue.message : "Nexus could not be reached. Try again shortly." };
    }
    if ($e.ok) {
      he(""), Z([]), $e.transport !== "fallback" && (k == null || k());
      return;
    }
    if (!bd({ code: $e.code, message: $e.message })) return;
    const lt = $e.localTurnId || xd(e.getState().turns);
    ke("unreachable", $e.message, lt), v == null || v();
  }, [
    h,
    e,
    r,
    n,
    I,
    k,
    C,
    v,
    we,
    g,
    l,
    a,
    te,
    i
  ]), Fe = async (W) => {
    if (!(W != null && W.length)) return;
    ee(null);
    const E = Id("conversation", {
      conversationId: n || void 0
    }), B = [];
    for (const _e of Array.from(W))
      try {
        const ke = await e.uploadAttachment(_e, E);
        ke != null && ke.descriptor && B.push(ke.descriptor);
      } catch (ke) {
        ee(ke instanceof Error ? ke.message : String(ke));
      }
    Z((_e) => [..._e, ...B]), Ke.current && (Ke.current.value = "");
  }, Lt = (W) => {
    const E = `@[${W.name}](${W.id}) `;
    he((B) => B.replace(/@([^\s@[]*)$/, E)), Ve(null);
  }, dt = ae((W) => {
    const E = W.trim();
    E && he((B) => B ? `${B} ${E}` : E);
  }, []), St = ae(async () => {
    if (!Se.current) {
      if (V) {
        ee("Sign in with Nexus to chat.");
        return;
      }
      De.current = null, ee(null), Me("recording");
      try {
        if (L === "phone" && (Us() || $l()))
          if (Us()) {
            const E = df(typeof navigator < "u" ? navigator.language : "en-US");
            Se.current = {
              cancel: () => E.abort(),
              finish: async (B) => {
                if (!B) {
                  E.abort();
                  return;
                }
                const _e = E.stop();
                dt(_e);
                const ke = hs({
                  liveText: _e,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: E.error()
                });
                if (ke.action === "fail") throw new Wt(ke.code);
              }
            };
          } else {
            const E = `stt_${Date.now()}`, B = hf(E);
            B.catch((_e) => {
              console.warn("anx.chat.dictation native speech ended", _e);
            }), Se.current = {
              cancel: () => Vo(E),
              finish: async (_e) => {
                if (!_e) {
                  Vo(E);
                  return;
                }
                mf(E);
                const ke = await B;
                dt(ke);
                const $e = hs({
                  liveText: ke,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1
                });
                if ($e.action === "fail") throw new Wt($e.code);
              }
            };
          }
        else {
          if (L === "phone")
            throw new Wt("speech-unavailable", { message: oe });
          {
            let E = "", B = null;
            if (z && U && j && L !== "direct") {
              const ke = await kd(U, { modelId: j }), $e = Array.isArray(ke.endpoints) ? ke.endpoints[0] : null;
              ke.token && $e && (B = wd({
                wsUrl: $e,
                token: ke.token,
                modelId: ke.modelId || j,
                onPartial: (lt) => {
                  E = lt;
                },
                onFinal: (lt) => {
                  E = `${E} ${lt}`.trim();
                }
              }));
            }
            const _e = await gf({
              onChunk: B ? (ke) => B == null ? void 0 : B.send(ke) : void 0
            });
            Se.current = {
              cancel: () => {
                _e.cancel(), B == null || B.close();
              },
              finish: async (ke) => {
                var K;
                if (!ke) {
                  _e.cancel(), B == null || B.close();
                  return;
                }
                const $e = _e.elapsedMs(), lt = await _e.stop();
                B == null || B.close();
                const et = hs({
                  liveText: E,
                  blobBytes: lt.size,
                  captureMs: $e,
                  rail: L === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(U && j)
                });
                if (et.action === "fail")
                  throw new Wt(
                    et.code,
                    et.code === "no-speech-model" ? { message: oe } : {}
                  );
                if (et.action === "insert") {
                  dt(et.text);
                  return;
                }
                if (et.action === "send-audio") {
                  const tt = await yf(lt, "voice-message.webm"), nt = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [tt],
                    ...I ? { modelOverride: I } : {},
                    ...g ? { reasoningEffort: g } : {},
                    bypassFallback: !0
                  });
                  if (!nt.ok) throw new Error(nt.message || "Could not send the recording.");
                  return;
                }
                Me("working");
                let ue;
                try {
                  ue = await Nd(U, {
                    modelId: j,
                    audioBlob: lt
                  });
                } catch (tt) {
                  const nt = Yo(tt);
                  throw console.warn("anx.chat.dictation transcribe failed", nt), new Wt(Cd(tt));
                }
                if (!((K = ue.text) != null && K.trim())) throw new Wt("no-transcript");
                dt(ue.text);
              }
            };
          }
        }
        const W = De.current;
        if (W && Se.current) {
          const E = Se.current;
          Se.current = null, await E.finish(W === "commit"), Me("idle");
        }
      } catch (W) {
        Se.current = null, Me("idle");
        const E = Yo(W) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", E), ee(E);
      }
    }
  }, [
    dt,
    e,
    U,
    r,
    n,
    L,
    oe,
    V,
    I,
    g,
    z,
    j
  ]), He = ae(async (W) => {
    const E = Se.current;
    if (Se.current = null, !E) {
      De.current = W ? "commit" : "cancel", Me("idle");
      return;
    }
    Me(W ? "working" : "idle");
    try {
      await E.finish(W);
    } catch (B) {
      const _e = B instanceof Error ? B.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", _e), ee(_e);
    } finally {
      Me("idle");
    }
  }, []), Ae = (W) => {
    if (W.button === 0) {
      W.preventDefault();
      try {
        W.currentTarget.setPointerCapture(W.pointerId);
      } catch {
      }
      St();
    }
  }, Q = (W) => {
    if (pe !== "recording" && pe !== "cancel") return;
    const E = W.currentTarget.getBoundingClientRect(), B = Ho(E, W.clientX, W.clientY);
    Me(B ? "cancel" : "recording");
  }, ge = (W) => {
    const E = W.currentTarget.getBoundingClientRect(), B = Ho(E, W.clientX, W.clientY);
    He(tf({ leftTarget: B }) === "commit");
  }, be = Sl(e), [Re, Pe] = x(!1), [je, ie] = x(!1), ye = cf(be.calls, e.getVoiceSurface()), qe = zo(t, r);
  Pt.current = {
    agentId: (qe == null ? void 0 : qe.agentId) ?? r ?? null,
    virtualEmployeeId: (qe == null ? void 0 : qe.virtualEmployeeId) ?? null
  };
  const $t = X(N);
  $t.current = N;
  const At = Hl({
    conversationId: n ?? null,
    agentId: (qe == null ? void 0 : qe.agentId) ?? r ?? null,
    createController: (W) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const E = Pt.current, B = $t.current;
      return e.createSpeakTurn({
        agentId: W,
        virtualAgentId: (E == null ? void 0 : E.virtualEmployeeId) ?? null,
        fallbackModelId: (B == null ? void 0 : B.modelId) ?? null,
        fallbackVoiceId: (B == null ? void 0 : B.voiceId) ?? null,
        fallbackVoiceSampleRef: (B == null ? void 0 : B.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (B == null ? void 0 : B.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => gt.current,
    turns: be.turns,
    streaming: !!a,
    autoVoice: _,
    enabled: T,
    idleTimeoutMs: D,
    chunkingConfig: S
  });
  kt.current = At;
  const Qe = ae(
    async (W) => {
      if (Pe(!1), !ce) return;
      const E = zo(t, r);
      if (!E) {
        const B = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), ee(B);
        return;
      }
      ee(null);
      try {
        W === "browser" ? await e.startBrowserCall({
          agentId: E.agentId,
          conversationId: n || void 0,
          virtualAgentId: E.virtualEmployeeId
        }) : W === "phone" ? await e.createOutboundCall({
          agentId: E.agentId,
          conversationId: n || void 0,
          virtualAgentId: E.virtualEmployeeId
        }) : await e.prepareInboundCall(E.agentId);
      } catch (B) {
        const _e = B instanceof Error ? B.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: W, message: _e }), ee(_e);
      }
    },
    [ce, e, r, t, n]
  ), Ht = ae(async () => {
    Pe(!1);
    const W = ye.agentId, E = ye.callSid;
    if (!(!W || !E)) {
      ee(null);
      try {
        await e.endCall({ agentId: W, callSid: E });
      } catch (B) {
        const _e = B instanceof Error ? B.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: _e }), ee(_e);
      }
    }
  }, [ye.agentId, ye.callSid, e]), zt = {
    attachments: {
      pending: we.map((W, E) => ({ name: af(W, E) })),
      pick: () => {
        var W;
        return (W = Ke.current) == null ? void 0 : W.click();
      },
      remove: (W) => Z((E) => E.filter((B, _e) => _e !== W))
    },
    dictation: {
      phase: pe,
      note: oe,
      onPointerDown: Ae,
      onPointerMove: Q,
      onPointerUp: ge,
      onPointerCancel: () => void He(!1)
    },
    call: {
      supported: !!(ce && qe),
      active: ye.active,
      status: ye.status,
      toMasked: ye.toMasked,
      dialIn: ye.dialIn,
      start: Qe,
      end: Ht
    },
    error: Oe || ye.error
  }, qt = d > 0 ? /* @__PURE__ */ u("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ s("span", { children: c || `${d} queued message${d > 1 ? "s" : ""}` }),
    /* @__PURE__ */ u("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => m == null ? void 0 : m(), children: "Retry" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => p == null ? void 0 : p(), children: "Cancel" })
    ] })
  ] }) : null, Ut = /* @__PURE__ */ s(
    "input",
    {
      ref: Ke,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (W) => void Fe(W.target.files)
    }
  );
  if (o != null && o.composer) {
    const W = o.composer;
    return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
      qt,
      /* @__PURE__ */ s(
        W,
        {
          chat: e,
          text: te,
          setText: he,
          send: Xe,
          streaming: a,
          controls: zt
        }
      ),
      Ut
    ] });
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
    qt,
    we.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: we.map((W, E) => {
      const B = W.filename || "attachment", _e = W.kind === "entity" ? W.previewUrl || W.url || W.downloadUrl || null : W.kind === "inline" ? `data:${W.mimeType};base64,${W.dataBase64}` : null;
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => re == null ? void 0 : re({
            id: W.kind === "entity" ? W.ref : `pending-${E}`,
            name: B,
            mimeType: "mimeType" in W ? W.mimeType : null,
            url: _e
          }),
          children: B
        },
        E
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__composer-wrap", children: [
      ut.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__mention-menu", role: "listbox", children: ut.map((W) => /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: "nexus-chat__mention-item",
          onClick: () => Lt(W),
          children: [
            "@",
            W.name
          ]
        },
        W.id
      )) }) : null,
      pe === "recording" || pe === "cancel" ? /* @__PURE__ */ s("div", { className: "nexus-chat__record", role: "status", children: pe === "cancel" ? "Release to cancel" : "Recording… release to insert, slide off to cancel" }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat__composer-box", children: [
        /* @__PURE__ */ s(
          "textarea",
          {
            ref: ct,
            className: "nexus-chat__input",
            value: te,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (W) => {
              he(W.target.value), It(W.target.value);
            },
            onKeyDown: (W) => {
              W.key === "Enter" && !W.shiftKey && (W.preventDefault(), Xe(W.metaKey || W.ctrlKey));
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
                  var W;
                  return (W = Ke.current) == null ? void 0 : W.click();
                },
                "aria-label": "Attach files",
                title: "Attach files",
                children: /* @__PURE__ */ s(vf, {})
              }
            ),
            q ? /* @__PURE__ */ s(
              "button",
              {
                ref: Ie,
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__hold${pe === "recording" ? " nexus-chat__hold--recording" : ""}${pe === "cancel" ? " nexus-chat__hold--cancel" : ""}`,
                "aria-label": "Hold to talk",
                title: pe === "recording" ? "Recording… release to insert" : "Hold to talk",
                disabled: pe === "working",
                onPointerDown: Ae,
                onPointerMove: Q,
                onPointerUp: ge,
                onPointerCancel: () => void He(!1),
                onContextMenu: (W) => W.preventDefault(),
                children: /* @__PURE__ */ s(Dl, {})
              }
            ) : null,
            ce ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${ye.active ? " is-on" : ""}`,
                "aria-label": ye.active ? "End call" : "Call",
                title: ye.active ? "End call" : "Call",
                "aria-expanded": Re,
                disabled: !zt.call.supported && !ye.active,
                onClick: () => {
                  if (ye.active) {
                    Ht();
                    return;
                  }
                  Pe((W) => !W);
                },
                children: /* @__PURE__ */ s(Bl, {})
              }
            ) : null,
            M ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${_ ? " is-on" : ""}${At.speaking ? " is-speaking" : ""}${_ && At.standby ? " is-standby" : ""}`,
                "aria-pressed": _ ? "true" : "false",
                "aria-label": `Auto voice: ${_ ? "on" : "off"}`,
                title: _ ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  _ && At.cancel(), A == null || A();
                },
                children: [
                  /* @__PURE__ */ s(Ds, {}),
                  /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
                ]
              }
            ) : null,
            M ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                "aria-label": "Voice settings",
                title: "Voice settings",
                onClick: () => ie(!0),
                children: /* @__PURE__ */ s(Ol, {})
              }
            ) : null,
            F ? /* @__PURE__ */ u(pt, { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
                  "aria-label": "Decrease chat text size",
                  title: "Decrease chat text size",
                  onClick: () => F(Math.max(-2, R - 1)),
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
                  onClick: () => F(Math.min(3, R + 1)),
                  children: "+A"
                }
              )
            ] }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__composer-bar-right", children: [
            w && w.length && y ? /* @__PURE__ */ s(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: g ?? "",
                onChange: (W) => y(W.target.value),
                children: w.map((W) => /* @__PURE__ */ s("option", { value: W, children: Mr(W) }, W))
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
                  ee(null), e.cancelConversation({ conversationId: n }).catch((W) => ee(W instanceof Error ? W.message : String(W)));
                },
                children: /* @__PURE__ */ s(bf, {})
              }
            ) : null,
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": a ? "Queue message" : "Send message",
                title: a ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !te.trim() && !we.length,
                onClick: () => void Xe(),
                children: a ? /* @__PURE__ */ s(_f, {}) : /* @__PURE__ */ s(Ko, {})
              }
            ),
            a && (te.trim() || we.length) ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void Xe(!0),
                children: /* @__PURE__ */ s(Ko, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (Le = ye.dialIn) != null && Le.phone || (ve = ye.dialIn) != null && ve.accessCode ? /* @__PURE__ */ u("div", { className: "nexus-chat__call-detail", role: "status", children: [
        ye.dialIn.phone ? `Dial ${ye.dialIn.phone}` : "Dial in",
        ye.dialIn.accessCode ? ` · code ${ye.dialIn.accessCode}` : ""
      ] }) : null,
      ye.active && ye.toMasked ? /* @__PURE__ */ s("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${ye.toMasked}` }) : null,
      Re && ce ? /* @__PURE__ */ u("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void Qe("browser"), children: "Browser call" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void Qe("phone"), children: "Call my phone" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void Qe("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    Oe || ye.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: Oe || ye.error }) : null,
    /* @__PURE__ */ s(
      zl,
      {
        open: je,
        onClose: () => ie(!1),
        client: U ?? null,
        agentId: (qe == null ? void 0 : qe.agentId) ?? r ?? null,
        virtualAgentId: (qe == null ? void 0 : qe.virtualEmployeeId) ?? null,
        agentName: ((Ze = t.find((W) => W.id === r)) == null ? void 0 : Ze.name) ?? null,
        fallbackModelId: (N == null ? void 0 : N.modelId) ?? null,
        fallbackVoiceId: (N == null ? void 0 : N.voiceId) ?? null,
        fallbackVoiceSampleRef: (N == null ? void 0 : N.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (N == null ? void 0 : N.voiceSampleTranscript) ?? null
      }
    ),
    Ut
  ] });
}
var Hn = {}, Pf = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, Vl = {}, xt = {};
let sa;
const Lf = [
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
xt.getSymbolSize = function(t) {
  if (!t) throw new Error('"version" cannot be null or undefined');
  if (t < 1 || t > 40) throw new Error('"version" should be in range from 1 to 40');
  return t * 4 + 17;
};
xt.getSymbolTotalCodewords = function(t) {
  return Lf[t];
};
xt.getBCHDigit = function(e) {
  let t = 0;
  for (; e !== 0; )
    t++, e >>>= 1;
  return t;
};
xt.setToSJISFunction = function(t) {
  if (typeof t != "function")
    throw new Error('"toSJISFunc" is not a valid function.');
  sa = t;
};
xt.isKanjiModeEnabled = function() {
  return typeof sa < "u";
};
xt.toSJIS = function(t) {
  return sa(t);
};
var zr = {};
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
})(zr);
function Kl() {
  this.buffer = [], this.length = 0;
}
Kl.prototype = {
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
var $f = Kl;
function zn(e) {
  if (!e || e < 1)
    throw new Error("BitMatrix size must be defined and greater than 0");
  this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e);
}
zn.prototype.set = function(e, t, n, r) {
  const a = e * this.size + t;
  this.data[a] = n, r && (this.reservedBit[a] = !0);
};
zn.prototype.get = function(e, t) {
  return this.data[e * this.size + t];
};
zn.prototype.xor = function(e, t, n) {
  this.data[e * this.size + t] ^= n;
};
zn.prototype.isReserved = function(e, t) {
  return this.reservedBit[e * this.size + t];
};
var Uf = zn, Gl = {};
(function(e) {
  const t = xt.getSymbolSize;
  e.getRowColCoords = function(r) {
    if (r === 1) return [];
    const a = Math.floor(r / 7) + 2, o = t(r), l = o === 145 ? 26 : Math.ceil((o - 13) / (2 * a - 2)) * 2, i = [o - 7];
    for (let c = 1; c < a - 1; c++)
      i[c] = i[c - 1] - l;
    return i.push(6), i.reverse();
  }, e.getPositions = function(r) {
    const a = [], o = e.getRowColCoords(r), l = o.length;
    for (let i = 0; i < l; i++)
      for (let c = 0; c < l; c++)
        i === 0 && c === 0 || // top-left
        i === 0 && c === l - 1 || // bottom-left
        i === l - 1 && c === 0 || a.push([o[i], o[c]]);
    return a;
  };
})(Gl);
var Yl = {};
const Df = xt.getSymbolSize, Xo = 7;
Yl.getPositions = function(t) {
  const n = Df(t);
  return [
    // top-left
    [0, 0],
    // top-right
    [n - Xo, 0],
    // bottom-left
    [0, n - Xo]
  ];
};
var Jl = {};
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
    let l = 0, i = 0, c = 0, d = null, h = null;
    for (let m = 0; m < o; m++) {
      i = c = 0, d = h = null;
      for (let p = 0; p < o; p++) {
        let C = a.get(m, p);
        C === d ? i++ : (i >= 5 && (l += t.N1 + (i - 5)), d = C, i = 1), C = a.get(p, m), C === h ? c++ : (c >= 5 && (l += t.N1 + (c - 5)), h = C, c = 1);
      }
      i >= 5 && (l += t.N1 + (i - 5)), c >= 5 && (l += t.N1 + (c - 5));
    }
    return l;
  }, e.getPenaltyN2 = function(a) {
    const o = a.size;
    let l = 0;
    for (let i = 0; i < o - 1; i++)
      for (let c = 0; c < o - 1; c++) {
        const d = a.get(i, c) + a.get(i, c + 1) + a.get(i + 1, c) + a.get(i + 1, c + 1);
        (d === 4 || d === 0) && l++;
      }
    return l * t.N2;
  }, e.getPenaltyN3 = function(a) {
    const o = a.size;
    let l = 0, i = 0, c = 0;
    for (let d = 0; d < o; d++) {
      i = c = 0;
      for (let h = 0; h < o; h++)
        i = i << 1 & 2047 | a.get(d, h), h >= 10 && (i === 1488 || i === 93) && l++, c = c << 1 & 2047 | a.get(h, d), h >= 10 && (c === 1488 || c === 93) && l++;
    }
    return l * t.N3;
  }, e.getPenaltyN4 = function(a) {
    let o = 0;
    const l = a.data.length;
    for (let c = 0; c < l; c++) o += a.data[c];
    return Math.abs(Math.ceil(o * 100 / l / 5) - 10) * t.N4;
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
    const l = o.size;
    for (let i = 0; i < l; i++)
      for (let c = 0; c < l; c++)
        o.isReserved(c, i) || o.xor(c, i, n(a, c, i));
  }, e.getBestMask = function(a, o) {
    const l = Object.keys(e.Patterns).length;
    let i = 0, c = 1 / 0;
    for (let d = 0; d < l; d++) {
      o(d), e.applyMask(d, a);
      const h = e.getPenaltyN1(a) + e.getPenaltyN2(a) + e.getPenaltyN3(a) + e.getPenaltyN4(a);
      e.applyMask(d, a), h < c && (c = h, i = d);
    }
    return i;
  };
})(Jl);
var Vr = {};
const en = zr, Ir = [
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
], Sr = [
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
Vr.getBlocksCount = function(t, n) {
  switch (n) {
    case en.L:
      return Ir[(t - 1) * 4 + 0];
    case en.M:
      return Ir[(t - 1) * 4 + 1];
    case en.Q:
      return Ir[(t - 1) * 4 + 2];
    case en.H:
      return Ir[(t - 1) * 4 + 3];
    default:
      return;
  }
};
Vr.getTotalCodewordsCount = function(t, n) {
  switch (n) {
    case en.L:
      return Sr[(t - 1) * 4 + 0];
    case en.M:
      return Sr[(t - 1) * 4 + 1];
    case en.Q:
      return Sr[(t - 1) * 4 + 2];
    case en.H:
      return Sr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
var Xl = {}, Kr = {};
const Fn = new Uint8Array(512), Ur = new Uint8Array(256);
(function() {
  let t = 1;
  for (let n = 0; n < 255; n++)
    Fn[n] = t, Ur[t] = n, t <<= 1, t & 256 && (t ^= 285);
  for (let n = 255; n < 512; n++)
    Fn[n] = Fn[n - 255];
})();
Kr.log = function(t) {
  if (t < 1) throw new Error("log(" + t + ")");
  return Ur[t];
};
Kr.exp = function(t) {
  return Fn[t];
};
Kr.mul = function(t, n) {
  return t === 0 || n === 0 ? 0 : Fn[Ur[t] + Ur[n]];
};
(function(e) {
  const t = Kr;
  e.mul = function(r, a) {
    const o = new Uint8Array(r.length + a.length - 1);
    for (let l = 0; l < r.length; l++)
      for (let i = 0; i < a.length; i++)
        o[l + i] ^= t.mul(r[l], a[i]);
    return o;
  }, e.mod = function(r, a) {
    let o = new Uint8Array(r);
    for (; o.length - a.length >= 0; ) {
      const l = o[0];
      for (let c = 0; c < a.length; c++)
        o[c] ^= t.mul(a[c], l);
      let i = 0;
      for (; i < o.length && o[i] === 0; ) i++;
      o = o.slice(i);
    }
    return o;
  }, e.generateECPolynomial = function(r) {
    let a = new Uint8Array([1]);
    for (let o = 0; o < r; o++)
      a = e.mul(a, new Uint8Array([1, t.exp(o)]));
    return a;
  };
})(Xl);
const Ql = Xl;
function aa(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
aa.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = Ql.generateECPolynomial(this.degree);
};
aa.prototype.encode = function(t) {
  if (!this.genPoly)
    throw new Error("Encoder not initialized");
  const n = new Uint8Array(t.length + this.degree);
  n.set(t);
  const r = Ql.mod(n, this.genPoly), a = this.degree - r.length;
  if (a > 0) {
    const o = new Uint8Array(this.degree);
    return o.set(r, a), o;
  }
  return r;
};
var Bf = aa, Zl = {}, nn = {}, oa = {};
oa.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var jt = {};
const ec = "[0-9]+", Of = "[A-Z $%*+\\-./:]+";
let Wn = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
Wn = Wn.replace(/u/g, "\\u");
const jf = "(?:(?![A-Z0-9 $%*+\\-./:]|" + Wn + `)(?:.|[\r
]))+`;
jt.KANJI = new RegExp(Wn, "g");
jt.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
jt.BYTE = new RegExp(jf, "g");
jt.NUMERIC = new RegExp(ec, "g");
jt.ALPHANUMERIC = new RegExp(Of, "g");
const qf = new RegExp("^" + Wn + "$"), Ff = new RegExp("^" + ec + "$"), Wf = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
jt.testKanji = function(t) {
  return qf.test(t);
};
jt.testNumeric = function(t) {
  return Ff.test(t);
};
jt.testAlphanumeric = function(t) {
  return Wf.test(t);
};
(function(e) {
  const t = oa, n = jt;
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
  }, e.getCharCountIndicator = function(o, l) {
    if (!o.ccBits) throw new Error("Invalid mode: " + o);
    if (!t.isValid(l))
      throw new Error("Invalid version: " + l);
    return l >= 1 && l < 10 ? o.ccBits[0] : l < 27 ? o.ccBits[1] : o.ccBits[2];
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
  e.from = function(o, l) {
    if (e.isValid(o))
      return o;
    try {
      return r(o);
    } catch {
      return l;
    }
  };
})(nn);
(function(e) {
  const t = xt, n = Vr, r = zr, a = nn, o = oa, l = 7973, i = t.getBCHDigit(l);
  function c(p, C, k) {
    for (let v = 1; v <= 40; v++)
      if (C <= e.getCapacity(v, k, p))
        return v;
  }
  function d(p, C) {
    return a.getCharCountIndicator(p, C) + 4;
  }
  function h(p, C) {
    let k = 0;
    return p.forEach(function(v) {
      const I = d(v.mode, C);
      k += I + v.getBitsLength();
    }), k;
  }
  function m(p, C) {
    for (let k = 1; k <= 40; k++)
      if (h(p, k) <= e.getCapacity(k, C, a.MIXED))
        return k;
  }
  e.from = function(C, k) {
    return o.isValid(C) ? parseInt(C, 10) : k;
  }, e.getCapacity = function(C, k, v) {
    if (!o.isValid(C))
      throw new Error("Invalid QR Code version");
    typeof v > "u" && (v = a.BYTE);
    const I = t.getSymbolTotalCodewords(C), g = n.getTotalCodewordsCount(C, k), w = (I - g) * 8;
    if (v === a.MIXED) return w;
    const y = w - d(v, C);
    switch (v) {
      case a.NUMERIC:
        return Math.floor(y / 10 * 3);
      case a.ALPHANUMERIC:
        return Math.floor(y / 11 * 2);
      case a.KANJI:
        return Math.floor(y / 13);
      case a.BYTE:
      default:
        return Math.floor(y / 8);
    }
  }, e.getBestVersionForData = function(C, k) {
    let v;
    const I = r.from(k, r.M);
    if (Array.isArray(C)) {
      if (C.length > 1)
        return m(C, I);
      if (C.length === 0)
        return 1;
      v = C[0];
    } else
      v = C;
    return c(v.mode, v.getLength(), I);
  }, e.getEncodedBits = function(C) {
    if (!o.isValid(C) || C < 7)
      throw new Error("Invalid QR Code version");
    let k = C << 12;
    for (; t.getBCHDigit(k) - i >= 0; )
      k ^= l << t.getBCHDigit(k) - i;
    return C << 12 | k;
  };
})(Zl);
var tc = {};
const Bs = xt, nc = 1335, Hf = 21522, Qo = Bs.getBCHDigit(nc);
tc.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; Bs.getBCHDigit(a) - Qo >= 0; )
    a ^= nc << Bs.getBCHDigit(a) - Qo;
  return (r << 10 | a) ^ Hf;
};
var rc = {};
const zf = nn;
function In(e) {
  this.mode = zf.NUMERIC, this.data = e.toString();
}
In.getBitsLength = function(t) {
  return 10 * Math.floor(t / 3) + (t % 3 ? t % 3 * 3 + 1 : 0);
};
In.prototype.getLength = function() {
  return this.data.length;
};
In.prototype.getBitsLength = function() {
  return In.getBitsLength(this.data.length);
};
In.prototype.write = function(t) {
  let n, r, a;
  for (n = 0; n + 3 <= this.data.length; n += 3)
    r = this.data.substr(n, 3), a = parseInt(r, 10), t.put(a, 10);
  const o = this.data.length - n;
  o > 0 && (r = this.data.substr(n), a = parseInt(r, 10), t.put(a, o * 3 + 1));
};
var Vf = In;
const Kf = nn, ys = [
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
function Sn(e) {
  this.mode = Kf.ALPHANUMERIC, this.data = e;
}
Sn.getBitsLength = function(t) {
  return 11 * Math.floor(t / 2) + 6 * (t % 2);
};
Sn.prototype.getLength = function() {
  return this.data.length;
};
Sn.prototype.getBitsLength = function() {
  return Sn.getBitsLength(this.data.length);
};
Sn.prototype.write = function(t) {
  let n;
  for (n = 0; n + 2 <= this.data.length; n += 2) {
    let r = ys.indexOf(this.data[n]) * 45;
    r += ys.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(ys.indexOf(this.data[n]), 6);
};
var Gf = Sn;
const Yf = nn;
function An(e) {
  this.mode = Yf.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
}
An.getBitsLength = function(t) {
  return t * 8;
};
An.prototype.getLength = function() {
  return this.data.length;
};
An.prototype.getBitsLength = function() {
  return An.getBitsLength(this.data.length);
};
An.prototype.write = function(e) {
  for (let t = 0, n = this.data.length; t < n; t++)
    e.put(this.data[t], 8);
};
var Jf = An;
const Xf = nn, Qf = xt;
function Tn(e) {
  this.mode = Xf.KANJI, this.data = e;
}
Tn.getBitsLength = function(t) {
  return t * 13;
};
Tn.prototype.getLength = function() {
  return this.data.length;
};
Tn.prototype.getBitsLength = function() {
  return Tn.getBitsLength(this.data.length);
};
Tn.prototype.write = function(e) {
  let t;
  for (t = 0; t < this.data.length; t++) {
    let n = Qf.toSJIS(this.data[t]);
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
var Zf = Tn, sc = { exports: {} };
(function(e) {
  var t = {
    single_source_shortest_paths: function(n, r, a) {
      var o = {}, l = {};
      l[r] = 0;
      var i = t.PriorityQueue.make();
      i.push(r, 0);
      for (var c, d, h, m, p, C, k, v, I; !i.empty(); ) {
        c = i.pop(), d = c.value, m = c.cost, p = n[d] || {};
        for (h in p)
          p.hasOwnProperty(h) && (C = p[h], k = m + C, v = l[h], I = typeof l[h] > "u", (I || v > k) && (l[h] = k, i.push(h, k), o[h] = d));
      }
      if (typeof a < "u" && typeof l[a] > "u") {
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
})(sc);
var ep = sc.exports;
(function(e) {
  const t = nn, n = Vf, r = Gf, a = Jf, o = Zf, l = jt, i = xt, c = ep;
  function d(g) {
    return unescape(encodeURIComponent(g)).length;
  }
  function h(g, w, y) {
    const _ = [];
    let A;
    for (; (A = g.exec(y)) !== null; )
      _.push({
        data: A[0],
        index: A.index,
        mode: w,
        length: A[0].length
      });
    return _;
  }
  function m(g) {
    const w = h(l.NUMERIC, t.NUMERIC, g), y = h(l.ALPHANUMERIC, t.ALPHANUMERIC, g);
    let _, A;
    return i.isKanjiModeEnabled() ? (_ = h(l.BYTE, t.BYTE, g), A = h(l.KANJI, t.KANJI, g)) : (_ = h(l.BYTE_KANJI, t.BYTE, g), A = []), w.concat(y, _, A).sort(function(M, D) {
      return M.index - D.index;
    }).map(function(M) {
      return {
        data: M.data,
        mode: M.mode,
        length: M.length
      };
    });
  }
  function p(g, w) {
    switch (w) {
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
  function C(g) {
    return g.reduce(function(w, y) {
      const _ = w.length - 1 >= 0 ? w[w.length - 1] : null;
      return _ && _.mode === y.mode ? (w[w.length - 1].data += y.data, w) : (w.push(y), w);
    }, []);
  }
  function k(g) {
    const w = [];
    for (let y = 0; y < g.length; y++) {
      const _ = g[y];
      switch (_.mode) {
        case t.NUMERIC:
          w.push([
            _,
            { data: _.data, mode: t.ALPHANUMERIC, length: _.length },
            { data: _.data, mode: t.BYTE, length: _.length }
          ]);
          break;
        case t.ALPHANUMERIC:
          w.push([
            _,
            { data: _.data, mode: t.BYTE, length: _.length }
          ]);
          break;
        case t.KANJI:
          w.push([
            _,
            { data: _.data, mode: t.BYTE, length: d(_.data) }
          ]);
          break;
        case t.BYTE:
          w.push([
            { data: _.data, mode: t.BYTE, length: d(_.data) }
          ]);
      }
    }
    return w;
  }
  function v(g, w) {
    const y = {}, _ = { start: {} };
    let A = ["start"];
    for (let T = 0; T < g.length; T++) {
      const M = g[T], D = [];
      for (let N = 0; N < M.length; N++) {
        const S = M[N], P = "" + T + N;
        D.push(P), y[P] = { node: S, lastCount: 0 }, _[P] = {};
        for (let R = 0; R < A.length; R++) {
          const F = A[R];
          y[F] && y[F].node.mode === S.mode ? (_[F][P] = p(y[F].lastCount + S.length, S.mode) - p(y[F].lastCount, S.mode), y[F].lastCount += S.length) : (y[F] && (y[F].lastCount = S.length), _[F][P] = p(S.length, S.mode) + 4 + t.getCharCountIndicator(S.mode, w));
        }
      }
      A = D;
    }
    for (let T = 0; T < A.length; T++)
      _[A[T]].end = 0;
    return { map: _, table: y };
  }
  function I(g, w) {
    let y;
    const _ = t.getBestModeForData(g);
    if (y = t.from(w, _), y !== t.BYTE && y.bit < _.bit)
      throw new Error('"' + g + '" cannot be encoded with mode ' + t.toString(y) + `.
 Suggested mode is: ` + t.toString(_));
    switch (y === t.KANJI && !i.isKanjiModeEnabled() && (y = t.BYTE), y) {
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
  e.fromArray = function(w) {
    return w.reduce(function(y, _) {
      return typeof _ == "string" ? y.push(I(_, null)) : _.data && y.push(I(_.data, _.mode)), y;
    }, []);
  }, e.fromString = function(w, y) {
    const _ = m(w, i.isKanjiModeEnabled()), A = k(_), T = v(A, y), M = c.find_path(T.map, "start", "end"), D = [];
    for (let N = 1; N < M.length - 1; N++)
      D.push(T.table[M[N]].node);
    return e.fromArray(C(D));
  }, e.rawSplit = function(w) {
    return e.fromArray(
      m(w, i.isKanjiModeEnabled())
    );
  };
})(rc);
const Gr = xt, vs = zr, tp = $f, np = Uf, rp = Gl, sp = Yl, Os = Jl, js = Vr, ap = Bf, Dr = Zl, op = tc, ip = nn, _s = rc;
function lp(e, t) {
  const n = e.size, r = sp.getPositions(t);
  for (let a = 0; a < r.length; a++) {
    const o = r[a][0], l = r[a][1];
    for (let i = -1; i <= 7; i++)
      if (!(o + i <= -1 || n <= o + i))
        for (let c = -1; c <= 7; c++)
          l + c <= -1 || n <= l + c || (i >= 0 && i <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (i === 0 || i === 6) || i >= 2 && i <= 4 && c >= 2 && c <= 4 ? e.set(o + i, l + c, !0, !0) : e.set(o + i, l + c, !1, !0));
  }
}
function cp(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function up(e, t) {
  const n = rp.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const a = n[r][0], o = n[r][1];
    for (let l = -2; l <= 2; l++)
      for (let i = -2; i <= 2; i++)
        l === -2 || l === 2 || i === -2 || i === 2 || l === 0 && i === 0 ? e.set(a + l, o + i, !0, !0) : e.set(a + l, o + i, !1, !0);
  }
}
function dp(e, t) {
  const n = e.size, r = Dr.getEncodedBits(t);
  let a, o, l;
  for (let i = 0; i < 18; i++)
    a = Math.floor(i / 3), o = i % 3 + n - 8 - 3, l = (r >> i & 1) === 1, e.set(a, o, l, !0), e.set(o, a, l, !0);
}
function bs(e, t, n) {
  const r = e.size, a = op.getEncodedBits(t, n);
  let o, l;
  for (o = 0; o < 15; o++)
    l = (a >> o & 1) === 1, o < 6 ? e.set(o, 8, l, !0) : o < 8 ? e.set(o + 1, 8, l, !0) : e.set(r - 15 + o, 8, l, !0), o < 8 ? e.set(8, r - o - 1, l, !0) : o < 9 ? e.set(8, 15 - o - 1 + 1, l, !0) : e.set(8, 15 - o - 1, l, !0);
  e.set(r - 8, 8, 1, !0);
}
function hp(e, t) {
  const n = e.size;
  let r = -1, a = n - 1, o = 7, l = 0;
  for (let i = n - 1; i > 0; i -= 2)
    for (i === 6 && i--; ; ) {
      for (let c = 0; c < 2; c++)
        if (!e.isReserved(a, i - c)) {
          let d = !1;
          l < t.length && (d = (t[l] >>> o & 1) === 1), e.set(a, i - c, d), o--, o === -1 && (l++, o = 7);
        }
      if (a += r, a < 0 || n <= a) {
        a -= r, r = -r;
        break;
      }
    }
}
function mp(e, t, n) {
  const r = new tp();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), ip.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const a = Gr.getSymbolTotalCodewords(e), o = js.getTotalCodewordsCount(e, t), l = (a - o) * 8;
  for (r.getLengthInBits() + 4 <= l && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const i = (l - r.getLengthInBits()) / 8;
  for (let c = 0; c < i; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return fp(r, e, t);
}
function fp(e, t, n) {
  const r = Gr.getSymbolTotalCodewords(t), a = js.getTotalCodewordsCount(t, n), o = r - a, l = js.getBlocksCount(t, n), i = r % l, c = l - i, d = Math.floor(r / l), h = Math.floor(o / l), m = h + 1, p = d - h, C = new ap(p);
  let k = 0;
  const v = new Array(l), I = new Array(l);
  let g = 0;
  const w = new Uint8Array(e.buffer);
  for (let M = 0; M < l; M++) {
    const D = M < c ? h : m;
    v[M] = w.slice(k, k + D), I[M] = C.encode(v[M]), k += D, g = Math.max(g, D);
  }
  const y = new Uint8Array(r);
  let _ = 0, A, T;
  for (A = 0; A < g; A++)
    for (T = 0; T < l; T++)
      A < v[T].length && (y[_++] = v[T][A]);
  for (A = 0; A < p; A++)
    for (T = 0; T < l; T++)
      y[_++] = I[T][A];
  return y;
}
function pp(e, t, n, r) {
  let a;
  if (Array.isArray(e))
    a = _s.fromArray(e);
  else if (typeof e == "string") {
    let d = t;
    if (!d) {
      const h = _s.rawSplit(e);
      d = Dr.getBestVersionForData(h, n);
    }
    a = _s.fromString(e, d || 40);
  } else
    throw new Error("Invalid data");
  const o = Dr.getBestVersionForData(a, n);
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
  const l = mp(t, n, a), i = Gr.getSymbolSize(t), c = new np(i);
  return lp(c, t), cp(c), up(c, t), bs(c, n, 0), t >= 7 && dp(c, t), hp(c, l), isNaN(r) && (r = Os.getBestMask(
    c,
    bs.bind(null, c, n)
  )), Os.applyMask(r, c), bs(c, n, r), {
    modules: c,
    version: t,
    errorCorrectionLevel: n,
    maskPattern: r,
    segments: a
  };
}
Vl.create = function(t, n) {
  if (typeof t > "u" || t === "")
    throw new Error("No input text");
  let r = vs.M, a, o;
  return typeof n < "u" && (r = vs.from(n.errorCorrectionLevel, vs.M), a = Dr.from(n.version), o = Os.from(n.maskPattern), n.toSJISFunc && Gr.setToSJISFunction(n.toSJISFunc)), pp(t, a, r, o);
};
var ac = {}, ia = {};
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
    const a = typeof r.margin > "u" || r.margin === null || r.margin < 0 ? 4 : r.margin, o = r.width && r.width >= 21 ? r.width : void 0, l = r.scale || 4;
    return {
      width: o,
      scale: o ? 4 : l,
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
    const l = a.modules.size, i = a.modules.data, c = e.getScale(l, o), d = Math.floor((l + o.margin * 2) * c), h = o.margin * c, m = [o.color.light, o.color.dark];
    for (let p = 0; p < d; p++)
      for (let C = 0; C < d; C++) {
        let k = (p * d + C) * 4, v = o.color.light;
        if (p >= h && C >= h && p < d - h && C < d - h) {
          const I = Math.floor((p - h) / c), g = Math.floor((C - h) / c);
          v = m[i[I * l + g] ? 1 : 0];
        }
        r[k++] = v.r, r[k++] = v.g, r[k++] = v.b, r[k] = v.a;
      }
  };
})(ia);
(function(e) {
  const t = ia;
  function n(a, o, l) {
    a.clearRect(0, 0, o.width, o.height), o.style || (o.style = {}), o.height = l, o.width = l, o.style.height = l + "px", o.style.width = l + "px";
  }
  function r() {
    try {
      return document.createElement("canvas");
    } catch {
      throw new Error("You need to specify a canvas element");
    }
  }
  e.render = function(o, l, i) {
    let c = i, d = l;
    typeof c > "u" && (!l || !l.getContext) && (c = l, l = void 0), l || (d = r()), c = t.getOptions(c);
    const h = t.getImageWidth(o.modules.size, c), m = d.getContext("2d"), p = m.createImageData(h, h);
    return t.qrToImageData(p.data, o, c), n(m, d, h), m.putImageData(p, 0, 0), d;
  }, e.renderToDataURL = function(o, l, i) {
    let c = i;
    typeof c > "u" && (!l || !l.getContext) && (c = l, l = void 0), c || (c = {});
    const d = e.render(o, l, c), h = c.type || "image/png", m = c.rendererOpts || {};
    return d.toDataURL(h, m.quality);
  };
})(ac);
var oc = {};
const gp = ia;
function Zo(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function xs(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function yp(e, t, n) {
  let r = "", a = 0, o = !1, l = 0;
  for (let i = 0; i < e.length; i++) {
    const c = Math.floor(i % t), d = Math.floor(i / t);
    !c && !o && (o = !0), e[i] ? (l++, i > 0 && c > 0 && e[i - 1] || (r += o ? xs("M", c + n, 0.5 + d + n) : xs("m", a, 0), a = 0, o = !1), c + 1 < t && e[i + 1] || (r += xs("h", l), l = 0)) : a++;
  }
  return r;
}
oc.render = function(t, n, r) {
  const a = gp.getOptions(n), o = t.modules.size, l = t.modules.data, i = o + a.margin * 2, c = a.color.light.a ? "<path " + Zo(a.color.light, "fill") + ' d="M0 0h' + i + "v" + i + 'H0z"/>' : "", d = "<path " + Zo(a.color.dark, "stroke") + ' d="' + yp(l, o, a.margin) + '"/>', h = 'viewBox="0 0 ' + i + " " + i + '"', p = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + h + ' shape-rendering="crispEdges">' + c + d + `</svg>
`;
  return typeof r == "function" && r(null, p), p;
};
const vp = Pf, qs = Vl, ic = ac, _p = oc;
function la(e, t, n, r, a) {
  const o = [].slice.call(arguments, 1), l = o.length, i = typeof o[l - 1] == "function";
  if (!i && !vp())
    throw new Error("Callback required as last argument");
  if (i) {
    if (l < 2)
      throw new Error("Too few arguments provided");
    l === 2 ? (a = n, n = t, t = r = void 0) : l === 3 && (t.getContext && typeof a > "u" ? (a = r, r = void 0) : (a = r, r = n, n = t, t = void 0));
  } else {
    if (l < 1)
      throw new Error("Too few arguments provided");
    return l === 1 ? (n = t, t = r = void 0) : l === 2 && !t.getContext && (r = n, n = t, t = void 0), new Promise(function(c, d) {
      try {
        const h = qs.create(n, r);
        c(e(h, t, r));
      } catch (h) {
        d(h);
      }
    });
  }
  try {
    const c = qs.create(n, r);
    a(null, e(c, t, r));
  } catch (c) {
    a(c);
  }
}
Hn.create = qs.create;
Hn.toCanvas = la.bind(null, ic.render);
Hn.toDataURL = la.bind(null, ic.renderToDataURL);
Hn.toString = la.bind(null, function(e, t, n) {
  return _p.render(e, n);
});
function bp({ presentation: e }) {
  const [t, n] = x(""), r = e.kind === "qr" ? e.url : "";
  return G(() => {
    let a = !1;
    if (n(""), !!r)
      return Hn.toDataURL(r, { margin: 1, width: 240, errorCorrectionLevel: "M" }).then((o) => {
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
function ei({
  gate: e,
  currencyExponent: t = 2,
  busy: n = !1,
  onSelectFunding: r,
  onRenew: a,
  onByok: o,
  surface: l = "browser"
}) {
  const i = Sd(e, t), [c, d] = x(""), h = Ad({
    outcome: e.phase === "login_required" ? "login_required" : "chat",
    loginUrl: e.loginUrl,
    surface: l
  });
  if (!i.visible && e.phase !== "denied" && e.phase !== "login_required") return null;
  const m = e.decision && e.decision.mode === "caller_required" ? e.decision.options.ownerResale : null;
  return /* @__PURE__ */ u("section", { className: "nexus-funding-quick", role: "dialog", "aria-label": "How this chat is paid", children: [
    i.meter ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__meter", children: i.meter }) : null,
    i.switchMessage ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__switch", children: i.switchMessage }) : null,
    e.phase === "denied" ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__switch", children: e.reason || "This agent is not available." }) : null,
    i.marginLabel ? /* @__PURE__ */ s("p", { className: "nexus-funding-quick__meter", children: i.marginLabel }) : null,
    i.modalityGaps.map((p) => /* @__PURE__ */ s("p", { className: "nexus-funding-quick__gap", children: p }, p)),
    /* @__PURE__ */ u("div", { className: "nexus-funding-quick__actions", children: [
      i.showByo ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: () => r == null ? void 0 : r("byo"), children: "Use my subscription" }) : null,
      i.showByo && o ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: o, children: "Add my own key" }) : null,
      i.showResale ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: () => r == null ? void 0 : r("owner_resale"), children: "Buy a pass" }) : null,
      e.phase === "open" && e.reason === "expired" && a ? /* @__PURE__ */ s("button", { type: "button", disabled: n, onClick: a, children: "Renew" }) : null
    ] }),
    i.showResale && m ? /* @__PURE__ */ u("label", { className: "nexus-funding-quick__pass", children: [
      "Pass amount (",
      m.minPassMinor,
      m.maxPassMinor != null ? `–${m.maxPassMinor}` : "",
      ")",
      /* @__PURE__ */ s(
        "input",
        {
          inputMode: "numeric",
          value: c,
          onChange: (p) => d(p.target.value),
          "aria-label": "Pass amount"
        }
      )
    ] }) : null,
    i.resalePrices.map((p) => /* @__PURE__ */ s("p", { className: "nexus-funding-quick__gap", children: p.label }, p.modality)),
    /* @__PURE__ */ s(bp, { presentation: h })
  ] });
}
function ks(e) {
  return e && typeof e == "object" ? e : null;
}
function xp(e, t) {
  if (Array.isArray(e)) return e;
  const n = ks(e);
  if (!n) return [];
  for (const a of t)
    if (Array.isArray(n[a])) return n[a];
  const r = ks(n.data) || ks(n.responseObject);
  if (!r) return [];
  for (const a of t)
    if (Array.isArray(r[a])) return r[a];
  return [];
}
function kp(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function wp(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function ot(e, t) {
  for (const n of t) {
    const r = e[n];
    if (typeof r == "string" && r.trim()) return r.trim();
  }
  return "";
}
function Np(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const A_ = Td, Cp = Rd;
function lc(e) {
  return yl(e);
}
function Ip(e, t) {
  const n = ot(e, [
    "oneLineSummary",
    "lastMessagePreview",
    "summary",
    "lastMessage",
    "preview",
    "lastText"
  ]);
  return n && n !== t ? n : "";
}
function Zt(e) {
  var n;
  const t = e.trim().split(/\s+/).filter(Boolean);
  return t.length >= 2 ? (t[0][0] + t[1][0]).toUpperCase() : ((n = t[0]) == null ? void 0 : n.slice(0, 2).toUpperCase()) || "?";
}
function cc(e, t) {
  const n = ot(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = kp(e), a = lc(e), o = ot(e, ["parentConversationId"]) || null, l = ot(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: Md(e.ownerAttribution),
    orgId: ot(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: ot(e, ["roomId"]) || null,
    contactId: ot(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: ot(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: ot(e, ["agentId"]) || null,
    title: a,
    summary: Ip(e, a),
    messageCount: ws(e, ["messageCount"]),
    avatarUrl: Dp(e),
    avatarName: ot(e, ["agentName"]) || Cp(e) || a,
    agentName: ot(e, ["agentName"]) || null,
    kind: r,
    scope: ot(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: Np(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: ws(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: ws(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: o,
    conversationRole: l === "primary" || l === "subagent" || l === "agent_run" || l === "notifications" ? l : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: Sp(e.assetPresence),
    lastModelId: ot(e, ["lastModelId"]) || null,
    lastPreferredHostingType: ot(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: ot(e, ["lastReasoningEffort"]) || null
  };
}
function ws(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function Sp(e) {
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
function Ap(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function Tp(e) {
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
function Ep(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function En(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function Mp(e, t, n = {}) {
  return t.filter(
    (a) => En(a) && a.parentConversationId === e.conversationId
  ).filter((a) => a.streaming || a.id === n.activeRowId ? !0 : n.parentFocused ? !1 : a.unreadCount > 0).sort((a, o) => Number(o.streaming) - Number(a.streaming) || o.updatedAt - a.updatedAt);
}
function Rp(e) {
  const t = new Set(
    e.filter((a) => !En(a) && a.conversationId).map((a) => a.conversationId)
  ), n = [], r = [];
  for (const a of e) {
    if (!En(a)) {
      n.push(a);
      continue;
    }
    a.parentConversationId && t.has(a.parentConversationId) || a.streaming && r.push(a);
  }
  return { parents: n, children: r };
}
function Pp(e, t = {}) {
  const n = (o) => o.kind === "room" || o.kind === "group" ? null : (o.contactId || o.virtualEmployeeId || o.agentId || "").trim() || null, r = /* @__PURE__ */ new Map();
  e.forEach((o, l) => {
    var d;
    if (En(o) || o.pinned || (d = t.isActive) != null && d.call(t, o)) return;
    const i = n(o);
    if (!i) return;
    const c = r.get(i);
    (c == null || o.updatedAt > e[c].updatedAt) && r.set(i, l);
  });
  const a = new Set(r.values());
  return e.filter((o, l) => {
    var c;
    return !n(o) || En(o) || o.pinned || (c = t.isActive) != null && c.call(t, o) ? !0 : a.has(l);
  });
}
function Fs(e, t) {
  return Ed({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function Lp(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function $p(e, t) {
  const n = t == null ? void 0 : t[e.key];
  return n === "expired" || n === "error" ? n : e.expired ? "expired" : e.status === "error" ? "error" : e.status === "expired" ? "expired" : "ok";
}
function uc(e) {
  return e === "expired" || e === "error";
}
function dc(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => [r.virtualEmployeeId, r.agentId, r.contactId].map((o) => (o || "").trim()).filter(Boolean).includes(n)) : [];
}
function Up(e, t) {
  const n = [e.contactId, e.virtualEmployeeId, e.agentId].map((r) => (r || "").trim()).filter(Boolean);
  for (const r of n) {
    const a = t(r), o = a != null && a.id ? String(a.id).trim() : "";
    if (o) return o;
  }
  return n[0];
}
function Ns(e, t) {
  const n = e[t];
  return n && typeof n == "object" && !Array.isArray(n) ? n : null;
}
function Dp(e) {
  const t = ot(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = Ns(e, "agent") || Ns(e, "virtualEmployee") || Ns(e, "contact");
  return n && ot(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
}
function hc(e, t) {
  return e.map((n) => {
    const r = t.find((i) => {
      const c = [i.id, i.virtualEmployeeId, i.agentId].map((h) => (h || "").trim()).filter(Boolean);
      return [n.contactId, n.virtualEmployeeId, n.agentId].map((h) => (h || "").trim()).filter(Boolean).some((h) => c.includes(h));
    }), a = typeof (r == null ? void 0 : r.avatarUrl) == "string" ? r.avatarUrl.trim() : "", o = typeof n.avatarUrl == "string" ? n.avatarUrl.trim() : "", l = a || o || null;
    return l === n.avatarUrl ? n : { ...n, avatarUrl: l };
  });
}
function mc(e) {
  return [...e].sort((t, n) => n.updatedAt - t.updatedAt || t.title.localeCompare(n.title));
}
const Bp = "__single__";
function Op(e, t = [], n = {}) {
  const r = [];
  for (const a of e) {
    const o = cc(a, {
      key: Bp,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    o && r.push(o);
  }
  return mc(hc(r, t));
}
function jp({ contact: e, chat: t, client: n, onClose: r }) {
  var h, m, p;
  const [a, o] = x([]), [l, i] = x(!1);
  if (G(() => {
    e && (async () => {
      try {
        if (typeof t.history == "function") {
          const I = await t.history(e, { includeArchived: !0 });
          o(
            I.map((g) => ({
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
        const C = await n.send("anx.communicate.conversations.list", {
          contactId: e.id,
          limit: 20
        }), k = C && typeof C == "object" && "data" in C ? C.data : C, v = Array.isArray(k == null ? void 0 : k.items) ? k.items : Array.isArray(k == null ? void 0 : k.conversations) ? k.conversations : [];
        o(v);
      } catch {
        o([]);
      }
    })();
  }, [t, n, e]), !e) return null;
  const c = ((h = a.find((C) => String(C.status || "active").toLowerCase() !== "archived")) == null ? void 0 : h.conversationId) || ((m = a[0]) == null ? void 0 : m.conversationId), d = ((p = t.getState().panels[t.getState().activePanelIndex]) == null ? void 0 : p.conversationId) || t.getState().conversationId;
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: r, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet",
      onClick: (C) => C.stopPropagation(),
      role: "dialog",
      "aria-label": "Contact actions",
      children: [
        /* @__PURE__ */ s("strong", { children: e.name }),
        /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted)", fontSize: 12 }, children: e.type }),
        l ? /* @__PURE__ */ s(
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
        a.length ? /* @__PURE__ */ s("ul", { style: { margin: "12px 0", paddingLeft: 18, fontSize: 13 }, children: a.map((C) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            style: { marginBottom: 4 },
            onClick: () => {
              n ? Il(n, t, C.conversationId).then(r) : t.listMessages(C.conversationId).then((k) => {
                t.rehydrateTurns(
                  k.map((v) => ({
                    id: v.id,
                    role: String(v.role || "assistant"),
                    content: String(v.content ?? v.text ?? "")
                  })),
                  { conversationId: C.conversationId, detachStream: !0 }
                ), r();
              });
            },
            children: [
              "Open ",
              lc(C),
              C.status && C.status !== "active" ? ` (${C.status})` : ""
            ]
          }
        ) }, C.conversationId)) }) : /* @__PURE__ */ s("p", { style: { fontSize: 13, color: "var(--nx-chat-muted)" }, children: "No conversation history loaded." }),
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => i((C) => !C), children: "Details" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => void tn(t, e.id, e).then(r),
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
              onClick: () => void t.resetConversation(e, d || c || null).then(async (C) => {
                t.rehydrateTurns([], { conversationId: C.conversationId, detachStream: !0 }), await t.streamInit({ conversationId: C.conversationId, contactId: e.id }), r();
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
function Rr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function fc(e) {
  if (!e) return null;
  const t = e.embodiment;
  if (Rr(t)) return t;
  if (t === null) return null;
  const n = e.settings;
  return Rr(n) && Rr(n.embodiment) ? n.embodiment : null;
}
function qp(e) {
  if (Rr(e))
    return typeof e.lipSyncEnabled == "boolean" ? e.lipSyncEnabled : void 0;
}
function pc(e, t = "owner") {
  const n = e == null ? void 0 : e.embodimentFace;
  return n === "public" || n === "owner" ? n : t;
}
function gc(e, t, n = {}) {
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
function Fp(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, a = t.now ?? (() => Date.now());
  let o = null, l, i = null, c = Number.NEGATIVE_INFINITY;
  const d = (h) => {
    ni(e, h), o = h;
  };
  return (h) => {
    var k, v, I;
    if (!e || !h) return;
    const m = typeof h.presenceMood == "string" ? h.presenceMood.trim() : "";
    m && m !== o && d(m);
    const p = h.lastReactionBeat;
    p != null && p.cue && (i == null || p.seq > i) && (gc(e, p.cue, { face: n, enabled: !0 }), i = p.seq, p.mood && p.mood !== o && d(p.mood), (k = t.onBeatPlayed) == null || k.call(t, p.seq));
    const C = h.phase;
    if (C !== l) {
      if (C === "listening") {
        const g = a();
        g - c >= r && (c = g, (v = e.playEmbodimentRoutine) == null || v.call(e, "onListen", { source: "companion", face: n }));
      } else if (C === "thinking")
        (I = e.playEmbodimentRoutine) == null || I.call(e, "onThink", { source: "companion", face: n });
      else if (l === "thinking" || l === "speaking") {
        const g = m || (h.defaultMood ?? "");
        g && (ni(e, g), o = g);
      }
      l = C;
    }
  };
}
function Wp(e, t) {
  const n = [];
  return e.forEach((r, a) => {
    if (r.role !== "assistant") return;
    const o = typeof r.text == "string" ? r.text : "";
    if (!o.trim()) return;
    const l = r.id != null ? String(r.id) : `idx:${a}:${o.length}`;
    t.has(l) || (t.add(l), n.push({ key: l, text: o }));
  }), n;
}
const yc = "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm";
function Hp(e, t) {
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
  }, r = fc(e);
  return {
    vrmUrl: n.vrmUrl || yc,
    gestureManifestUrl: n.gestureManifestUrl || void 0,
    mood: n.mood || "neutral",
    clothes: n.clothes,
    lipSyncEnabled: n.lipSyncEnabled !== !1,
    embodiment: r ?? n.embodiment ?? null,
    validationStatus: n.validationStatus ?? e.vrmValidationStatus ?? null
  };
}
function zp({
  presence: e,
  playbackStream: t,
  audioContext: n,
  className: r,
  style: a,
  sceneMode: o = !1,
  theme: l,
  onHostReady: i
}) {
  var _;
  const [c, d] = x(null), [h, m] = x(null), [p, C] = x(null), k = i, v = ae(
    (A) => {
      C(A), k == null || k(A);
    },
    [k]
  );
  if (G(() => {
    let A = !1;
    return import(
      /* webpackChunkName: "nexus-character-react" */
      "@nexus/character-react"
    ).then((T) => {
      A || d(T);
    }).catch((T) => {
      A || m(T instanceof Error ? T.message : "Failed to load avatar module");
    }), () => {
      A = !0;
    };
  }, []), G(() => {
    var M;
    if (!p) return;
    if (!(qp(fc(e)) === !1 ? !1 : ((M = e == null ? void 0 : e.settings) == null ? void 0 : M.lip_sync_enabled) !== !1) || !t) {
      p.stopLipSync();
      return;
    }
    (async () => {
      var D;
      try {
        n && await ((D = p.ensureLipSync) == null ? void 0 : D.call(p, n)), await p.speakWithLipSync(t, n || void 0);
      } catch {
      }
    })();
  }, [p, t, n, (_ = e == null ? void 0 : e.settings) == null ? void 0 : _.lip_sync_enabled]), h)
    return /* @__PURE__ */ u("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: [
      "Avatar unavailable: ",
      h
    ] });
  if (!c)
    return /* @__PURE__ */ s("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: "Loading 3D avatar…" });
  const I = Hp(
    e,
    c.presenceToCompanionProps
  ), g = {
    width: "100%",
    height: "100%",
    minHeight: 220,
    ...a
  }, w = c.CompanionSceneCanvas;
  if (o && w)
    return /* @__PURE__ */ s(
      w,
      {
        presence: e,
        className: r,
        style: g,
        theme: l,
        onHostReady: v
      }
    );
  const y = c.CompanionCanvas;
  return /* @__PURE__ */ s(
    y,
    {
      vrmUrl: (I == null ? void 0 : I.vrmUrl) ?? yc,
      gestureManifestUrl: I == null ? void 0 : I.gestureManifestUrl,
      mood: (I == null ? void 0 : I.mood) ?? "neutral",
      clothes: I == null ? void 0 : I.clothes,
      lipSyncEnabled: (I == null ? void 0 : I.lipSyncEnabled) !== !1,
      embodiment: (I == null ? void 0 : I.embodiment) ?? null,
      embodimentFace: pc(e),
      validationStatus: (I == null ? void 0 : I.validationStatus) ?? null,
      className: r,
      style: g,
      theme: l,
      onHostReady: v
    }
  );
}
const Vp = "The wake word only opens a voice session. It never signs you in and never approves anything.", ri = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function Kp(e) {
  var l, i;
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
  const t = e.state, n = t === "unavailable", r = t === "wake_listening" && e.listening && e.micActive, a = ((l = e.phrase) == null ? void 0 : l.trim()) || "", o = ((i = e.message) == null ? void 0 : i.trim()) || (n ? "Wake-word detection is not available on this device." : t === "wake_listening" && a ? `Say “${a}” to start a call.` : t === "suspended" ? "Wake is paused while the surface is closed or the device is locked." : t === "active" ? "Wake is paused during the call." : "");
  return {
    state: t,
    label: ri[t],
    detail: o,
    live: r,
    pulse: r || t === "opening",
    canToggle: !n,
    unavailable: n
  };
}
function Gp(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function Yp(e) {
  return !!e && e.state !== "unavailable";
}
function Jp(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function Xp({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: a
}) {
  const [o, l] = x(!1), [i, c] = x(!1), d = Kp(e);
  if (!e) return null;
  const h = async () => {
    if (!i) {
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
            onClick: () => l((m) => !m),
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
              /* @__PURE__ */ s("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: Gp(e).map((m) => /* @__PURE__ */ u("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: m.label }),
                /* @__PURE__ */ s("span", { children: m.value })
              ] }, m.label)) }),
              d.detail ? /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: d.detail }) : null,
              /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: Vp }),
              Yp(e) ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__btn${e.optedIn ? "" : " nexus-chat__btn--primary"}`,
                  disabled: i,
                  onClick: () => void h(),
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
const Qp = Xs("nexus-chat-react");
function Zp({
  chat: e,
  contact: t,
  turns: n,
  streaming: r,
  collapsed: a,
  client: o,
  avatarSlot: l,
  speakFallback: i = null,
  onOpenVoiceSettings: c,
  autoVoice: d = !1,
  onToggleAutoVoice: h,
  autoSpeak: m = !0,
  ttsEnabled: p = !0,
  idleTimeoutMs: C,
  chunkingConfig: k,
  vrmEnabled: v = !0,
  mirrorPlayback: I = !1,
  voiceInterruptPolicy: g = "skip_current",
  presence: w,
  onPlaybackStream: y,
  onVoiceActive: _,
  view: A,
  onView: T,
  onVoiceState: M,
  onSpeakState: D,
  conversationId: N,
  autoStart: S,
  sceneMode: P = !1,
  theme: R,
  onAvatarHost: F,
  splitAxis: q = "vertical",
  initialLayout: L = "split",
  hideWakeIndicator: j = !1,
  captureEnabled: z = !0
}) {
  const V = Fr(N ?? null), oe = N ? V.autoVoice : d, U = ae(() => {
    if (N) {
      Bt.setAutoVoice(N, !oe);
      return;
    }
    h == null || h();
  }, [N, oe, h]), re = de(
    () => Pd({ layout: L, splitRatio: 0.45 }),
    [L]
  ), [ce, fe] = x(re.get()), [te, he] = x(
    L === "transcript" ? "transcript" : "avatar"
  ), we = X(!1), [Z, it] = x(() => e.getVoiceSurface()), [Ve, Oe] = x(null), [ee, pe] = x(null);
  G(() => re.subscribe(fe), [re]), G(
    () => e.subscribe(() => {
      it(e.getVoiceSurface());
    }),
    [e]
  );
  const [Me, Ke] = x(null);
  G(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const H = e.subscribeWakeState(Ke);
    return Ke(e.getWakeState()), H;
  }, [e]), G(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), G(() => {
    const H = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(H);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const Ie = w || (t ? Qp.get(t.id) || Ld(t) : null);
  G(() => {
    if (typeof e.configureWake != "function") return;
    const H = Jp(Ie);
    e.configureWake(H ?? null);
  }, [e, Ie == null ? void 0 : Ie.wakeWord]);
  const ct = X(null), Pt = X(/* @__PURE__ */ new Set()), [gt, kt] = x(0), Se = pc(Ie), De = X(
    null
  ), ut = ae(
    (H) => {
      ct.current = H, De.current = H ? Fp(H, { face: Se }) : null, kt((ne) => ne + 1), F == null || F(H);
    },
    [F, Se]
  );
  G(() => {
    const H = ct.current;
    if (!H) return;
    const ne = Wp(n, Pt.current);
    for (const xe of ne)
      gc(H, xe.text, { face: Se, profile: Ie == null ? void 0 : Ie.embodiment });
  }, [n, gt, Se, Ie == null ? void 0 : Ie.embodiment]);
  const It = cm(e);
  G(() => {
    var H;
    (H = De.current) == null || H.call(De, It);
  }, [It, gt]), G(() => {
    var H;
    (H = e.setCompanionDefaultMood) == null || H.call(e, (Ie == null ? void 0 : Ie.defaultMood) ?? null);
  }, [e, Ie == null ? void 0 : Ie.defaultMood]);
  const Xe = X(!1);
  G(() => {
    const H = ct.current;
    if (!H) return;
    const ne = Z.status === "live" || Z.status === "connecting";
    ne && !Xe.current ? ti(H, "greeting", { face: Se }) : !ne && Xe.current && ti(H, "farewell", { face: Se }), Xe.current = ne;
  }, [Z.status, gt, Se]);
  const Fe = ae(
    (H, ne) => {
      Oe(H), pe(ne.audioContext ?? null), y == null || y(H, ne);
    },
    [y]
  ), Lt = X(Fe);
  Lt.current = Fe;
  const dt = X("");
  dt.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", G(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((H, ne) => {
        Fe(H, {
          agentId: ne.agentId,
          conversationId: ne.conversationId,
          source: "webrtc"
        });
      });
  }, [e, Fe]);
  const [St, He] = x(null), [Ae, Q] = x({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [ge, be] = x(!1), [Re, Pe] = x(null), je = X(null), ie = X(null), ye = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(i == null ? void 0 : i.modelId) || ""}`;
  G(() => {
    const H = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      ie.current = null;
      return;
    }
    const ne = e.createSpeakTurn({
      agentId: H,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (i == null ? void 0 : i.modelId) ?? null,
      fallbackVoiceId: (i == null ? void 0 : i.voiceId) ?? null,
      fallbackVoiceSampleRef: (i == null ? void 0 : i.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (i == null ? void 0 : i.voiceSampleTranscript) ?? null,
      onPlaybackStream: (Te, mt) => {
        Fe(Te, {
          agentId: H,
          conversationId: e.getState().conversationId,
          audioContext: mt,
          source: "tts"
        });
      }
    });
    ie.current = ne;
    const xe = ne.subscribe(Q);
    return () => {
      xe(), ne.dispose(), ie.current === ne && (ie.current = null);
    };
  }, [e, ye, Fe]);
  const qe = Ae.phase === "processing" || Ae.phase === "playing";
  G(() => {
    Ae.phase === "playing" || Ae.phase === "processing" || je.current !== null && (je.current = null, Pe(null));
  }, [Ae.phase]);
  const $t = X({
    agentId: null,
    ve: null
  });
  $t.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const At = X(g);
  At.current = g;
  const Qe = Hl({
    conversationId: N ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (H) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const ne = $t.current;
      return e.createSpeakTurn({
        agentId: H,
        virtualAgentId: (ne == null ? void 0 : ne.ve) ?? null,
        fallbackModelId: (i == null ? void 0 : i.modelId) ?? null,
        fallbackVoiceId: (i == null ? void 0 : i.voiceId) ?? null,
        fallbackVoiceSampleRef: (i == null ? void 0 : i.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (i == null ? void 0 : i.voiceSampleTranscript) ?? null,
        // Auto-spoken replies must drive the avatar's lip-sync too — the
        // manual Speak button already did, but the auto-voice path did not.
        // Scope to the bound agent so a second agent's stream cannot animate
        // this avatar.
        onPlaybackStream: (xe, Te) => {
          const mt = dt.current;
          mt && H && H !== mt || Lt.current(xe, {
            agentId: H ?? mt,
            conversationId: e.getState().conversationId,
            audioContext: Te,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => At.current,
    turns: n,
    streaming: !!r,
    autoVoice: oe,
    enabled: m,
    idleTimeoutMs: C,
    chunkingConfig: k
  }), Ht = X(null);
  G(() => {
    const H = [...n].reverse().find((xe) => xe.role === "user"), ne = H ? Wl({ ...H, role: "user" }) : null;
    if (ne && ne !== Ht.current) {
      const xe = Ht.current !== null;
      Ht.current = ne, xe && Qe.interrupt();
    }
  }, [n, Qe]);
  const zt = ae(async () => {
    var xe;
    if (!z) {
      He("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      He("Open an agent conversation before starting a call.");
      return;
    }
    He(null);
    const H = t.agentId || t.id, ne = e.getState().conversationId;
    _ == null || _(!0), re.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: H,
        conversationId: ne,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const Te = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      Te && Fe(Te, { agentId: H, conversationId: ne, source: "webrtc" });
    } catch {
      He("The call could not start. Speaking the last reply instead."), _ == null || _(!1), re.set({ active: !1 });
      const Te = [...n].reverse().find((yt) => {
        var ze;
        return yt.role === "assistant" && ((ze = yt.text) == null ? void 0 : ze.trim());
      }), mt = ((xe = Te == null ? void 0 : Te.text) == null ? void 0 : xe.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: H,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (ze, Tt) => {
          Fe(ze, {
            agentId: H,
            conversationId: ne,
            audioContext: Tt,
            source: "tts"
          }), _ == null || _(!!ze), re.set({ active: !!ze });
        }
      }).speak(mt) : o && $d({
        client: o,
        agentId: H,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (ze, Tt) => {
          Fe(ze, {
            agentId: H,
            conversationId: ne,
            audioContext: Tt,
            source: "tts"
          });
        }
      }).speak(mt);
    }
  }, [e, o, t, Fe, _, n, re, z]), qt = X(!1);
  G(() => {
    !S || qt.current || z && (qt.current = !0, zt());
  }, [S, zt, z]), G(() => {
    if (z) return;
    const H = Z.callSid;
    if (!H) return;
    const ne = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    ne && e.endCall({ agentId: ne, callSid: H });
  }, [z, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, Z.callSid]), G(() => {
    const H = (ne) => {
      const xe = ne.data;
      if (!(!xe || xe.type !== "voiceCommand") && (xe.action === "mute" && e.toggleMute(), xe.action === "expand" && (T == null || T("transcript")), xe.action === "hangup")) {
        const Te = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        Z.callSid && e.endCall({ agentId: Te, callSid: Z.callSid }), _ == null || _(!1), T == null || T("background");
      }
    };
    return window.addEventListener("message", H), () => window.removeEventListener("message", H);
  }, [e, t, T, _, Z.callSid]);
  const Ut = X(M);
  Ut.current = M;
  const Le = X(_);
  Le.current = _;
  const ve = X(null);
  G(() => {
    var yt, ze;
    const H = Z.status === "live" || Z.status === "connecting", ne = St || Z.errorMessage || null, xe = !!Z.muted, Te = `${H}|${xe}|${Z.status}|${ne ?? ""}`;
    Te !== ve.current && (ve.current = Te, (yt = Ut.current) == null || yt.call(Ut, { active: H, muted: xe, status: Z.status, errorMessage: ne }), (ze = Le.current) == null || ze.call(Le, H)), re.get().active !== H && re.set({ active: H });
  }, [St, Z.errorMessage, Z.muted, Z.status, re]);
  const Ze = X(D);
  Ze.current = D;
  const W = X(null), E = Ae.phase === "playing" || Ae.phase === "processing", B = E || Qe.speaking, _e = E ? Ae.text : Qe.speakingText, ke = E ? Re : Qe.speakingTurnId, $e = E ? Ae.phase : Qe.speaking ? "playing" : "idle";
  G(() => {
    if (!I || !N || B) return;
    const H = V.audioUrl;
    if (!H) return;
    let ne = !1, xe = null, Te = null;
    return (async () => {
      try {
        const mt = globalThis, yt = mt.AudioContext ?? mt.webkitAudioContext;
        if (!yt) return;
        Te = new yt(), xe = new Audio(H), xe.muted = !0;
        const ze = Te.createMediaElementSource(xe), Tt = Te.createMediaStreamDestination();
        if (ze.connect(Tt), ze.connect(Te.destination), await xe.play(), ne) return;
        Oe(Tt.stream), pe(Te);
      } catch {
      }
    })(), () => {
      ne = !0;
      try {
        xe == null || xe.pause();
      } catch {
      }
      try {
        Te == null || Te.close();
      } catch {
      }
      Oe(null), pe(null);
    };
  }, [I, N, B, V.audioUrl]), G(() => {
    var ne;
    const H = `${B}|${$e}|${_e ?? ""}|${ke ?? ""}`;
    H !== W.current && (W.current = H, (ne = Ze.current) == null || ne.call(Ze, {
      speaking: B,
      text: _e,
      turnId: ke,
      phase: $e
    }), N && (E && ke ? Bt.speakingStart(N, ke, Ae.text ?? "", {
      agentId: dt.current || null,
      source: "manual"
    }) : E || Bt.speakingEnd(N, { source: "manual" })));
  }, [B, $e, _e, ke, N, E, Ae.text]), G(() => N ? Bt.subscribe((ne) => {
    var xe;
    ne.type !== "cancel-speech" || ne.conversationId !== N || (xe = ie.current) == null || xe.cancel();
  }) : void 0, [N]), G(() => {
    const H = (xe) => {
      if (!we.current) return;
      const Te = q === "horizontal" ? Math.min(75, Math.max(25, xe.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, xe.clientY / window.innerHeight * 100));
      re.set({ splitRatio: Te / 100, layout: "split" });
    }, ne = () => {
      we.current = !1;
    };
    return window.addEventListener("mousemove", H), window.addEventListener("mouseup", ne), () => {
      window.removeEventListener("mousemove", H), window.removeEventListener("mouseup", ne);
    };
  }, [re, q]);
  const lt = (H) => re.set({ layout: H }), et = A ?? te, ue = (H) => {
    he(H), T == null || T(H), H === "transcript" ? lt("transcript") : H === "avatar" ? lt("avatar") : T || lt("avatar");
  }, K = ce.layout === "avatar" || ce.layout === "split", tt = /* @__PURE__ */ s("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: l || (v && K ? /* @__PURE__ */ s(
    zp,
    {
      presence: Ie,
      playbackStream: Ve,
      audioContext: ee,
      sceneMode: P,
      theme: R,
      onHostReady: ut
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ s(
    Ot,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), nt = Z.status === "live" || Z.status === "paused" || Z.status === "connecting", ht = [...n].reverse().find((H) => {
    var ne;
    return H.role === "assistant" && ((ne = H.text) == null ? void 0 : ne.trim());
  }), fn = typeof e.createSpeakTurn == "function", rn = !!(ht != null && ht.text) && fn, Vt = Ae.phase === "needs_setup" ? {
    message: Ae.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : Ae.phase === "error" ? { message: Ae.errorMessage || "Voice playback failed.", cta: null } : null, sn = /* @__PURE__ */ s(
    "div",
    {
      className: `nexus-chat__voice-status${Vt ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: Vt ? /* @__PURE__ */ u(pt, { children: [
        /* @__PURE__ */ s("span", { children: Vt.message }),
        Vt.cta === "setup" ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__icon-btn nexus-chat__icon-btn--label",
            style: { marginLeft: 8 },
            onClick: () => c == null ? void 0 : c(),
            children: "Set up voice"
          }
        ) : null
      ] }) : St || Z.errorMessage || `Status: ${Z.status}`
    }
  ), pn = /* @__PURE__ */ u("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !j && Me ? /* @__PURE__ */ s(
      Xp,
      {
        snapshot: Me,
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
    ].map(([H, ne]) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${et === H ? " is-on" : ""}`,
        "aria-pressed": et === H,
        title: ne,
        onClick: () => ue(H),
        children: ne
      },
      H
    )),
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: Z.status === "live" || Z.status === "connecting",
        title: z ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void zt(),
        children: [
          /* @__PURE__ */ s(Bl, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: Z.status === "live" ? "Connected" : Z.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    p ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${Ae.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !rn && !qe,
        "aria-pressed": Ae.phase === "playing",
        title: qe ? "Stop speaking" : Ae.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const H = ie.current;
          if (qe) {
            H == null || H.cancel(), He(null);
            return;
          }
          if (!(ht != null && ht.text) || !H) {
            He(
              fn ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          He(null), je.current = ht.id, Pe(ht.id), H.speak(ht.text);
        },
        children: [
          /* @__PURE__ */ s(Ds, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: Ae.phase === "playing" ? "Stop" : Ae.phase === "processing" ? "Preparing…" : Ae.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    p ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${oe ? " is-on" : ""}${Qe.speaking ? " is-speaking" : ""}${oe && Qe.standby ? " is-standby" : ""}`,
        "aria-pressed": oe,
        title: oe ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          oe && Qe.cancel(), U();
        },
        children: [
          /* @__PURE__ */ s(Ds, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
        ]
      }
    ) : null,
    p ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn",
        "aria-label": "Voice settings",
        title: "Voice settings",
        onClick: () => be(!0),
        children: /* @__PURE__ */ s(Ol, {})
      }
    ) : null,
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${Z.muted ? " is-on" : ""}`,
        "aria-disabled": !nt,
        "aria-pressed": !!Z.muted,
        title: Z.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!nt) {
            He("No live call to mute.");
            return;
          }
          He(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ s(Dl, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: Z.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Z.paused ? " is-on" : ""}`,
        "aria-disabled": !nt,
        "aria-pressed": !!Z.paused,
        title: Z.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!nt) {
            He("No live call to pause.");
            return;
          }
          He(null), e.pauseOrResumeCall();
        },
        children: Z.paused ? "Resume" : "Pause"
      }
    ),
    Z.callSid ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
        title: "End call",
        onClick: () => void e.endCall({ agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", callSid: Z.callSid }),
        children: "End"
      }
    ) : null,
    /* @__PURE__ */ s(
      zl,
      {
        open: ge,
        onClose: () => be(!1),
        client: o ?? null,
        agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
        virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) ?? null,
        agentName: (t == null ? void 0 : t.name) ?? null,
        fallbackModelId: (i == null ? void 0 : i.modelId) ?? null,
        fallbackVoiceId: (i == null ? void 0 : i.voiceId) ?? null,
        fallbackVoiceSampleRef: (i == null ? void 0 : i.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (i == null ? void 0 : i.voiceSampleTranscript) ?? null
      }
    )
  ] });
  if (a)
    return /* @__PURE__ */ u("div", { className: "nexus-chat__header", style: { flexWrap: "wrap" }, children: [
      /* @__PURE__ */ u("span", { children: [
        "Voice · ",
        Z.status
      ] }),
      K ? /* @__PURE__ */ s("div", { style: { width: "100%", height: 160 }, children: tt }) : null,
      pn
    ] });
  const gn = _e ?? V.text, an = (B || V.speaking) && gn ? /* @__PURE__ */ s("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: gn }) : null, yn = {
    speakingTurnId: ke,
    autoVoice: oe,
    onCancelSpeak: () => {
      var H;
      (H = ie.current) == null || H.cancel(), Qe.cancel();
    },
    onToggleAutoVoice: U,
    onOpenVoiceSettings: c
  };
  if (ce.layout === "avatar")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      tt,
      an,
      pn,
      sn
    ] }) });
  if (ce.layout === "transcript")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", children: [
      pn,
      /* @__PURE__ */ s($r, { turns: n, streaming: r, empty: "Transcript will appear here.", ...yn })
    ] }) });
  const wt = Math.round(ce.splitRatio * 100);
  return /* @__PURE__ */ u(
    "div",
    {
      className: `nexus-chat__voice${q === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${wt}%` },
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          tt,
          an,
          pn,
          sn
        ] }),
        /* @__PURE__ */ s(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              we.current = !0;
            },
            "aria-hidden": !0
          }
        ),
        /* @__PURE__ */ s("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ s($r, { turns: n, streaming: r, empty: "Transcript will appear here.", ...yn }) })
      ]
    }
  );
}
function eg({ chat: e }) {
  var w;
  const [t, n] = x([]), [r, a] = x(null), [o, l] = x(""), [i, c] = x(""), [d, h] = x(""), [m, p] = x(""), [C, k] = x(null), v = ae(async () => {
    const y = await e.listRooms();
    n(y);
  }, [e]);
  G(() => {
    v();
  }, [v]);
  const I = async () => {
    const { roomId: y } = await e.createRoom({
      title: o.trim() || "New room",
      type: "group"
    });
    l(""), await v();
    const _ = await e.getRoom(y);
    a(_);
  }, g = async (y) => {
    const _ = await e.getRoom(y.id);
    a(_), await e.streamInit({ roomId: y.id });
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
          onChange: (y) => l(y.target.value)
        }
      ),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: () => void I(), children: "Create" })
    ] }),
    t.map((y) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__contact",
        onClick: () => void g(y),
        children: /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: yl(y) }),
          /* @__PURE__ */ u("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: [
            y.type || "group",
            " · ",
            y.participantCount ?? "?",
            " members"
          ] })
        ] })
      },
      y.id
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
            onClick: () => void e.createRoomInvite({ roomId: r.id }).then((y) => c(y.inviteCode)),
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
      i ? /* @__PURE__ */ u("div", { style: { marginTop: 6 }, children: [
        "Invite code: ",
        /* @__PURE__ */ s("code", { children: i })
      ] }) : null,
      /* @__PURE__ */ u("div", { style: { display: "flex", gap: 6, marginTop: 8 }, children: [
        /* @__PURE__ */ s(
          "input",
          {
            className: "nexus-chat__input",
            style: { minHeight: 32 },
            placeholder: "Message room…",
            value: m,
            onChange: (y) => p(y.target.value)
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const y = m.trim();
              y && e.sendMessage(y, { roomId: r.id }).then((_) => {
                _.ok ? (p(""), k(null)) : k(_.message || "Send failed");
              }).catch((_) => {
                k(_ instanceof Error ? _.message : "Send failed");
              });
            },
            children: "Send"
          }
        )
      ] }),
      C ? /* @__PURE__ */ s("div", { style: { marginTop: 6, color: "#e55353", fontSize: 12 }, children: C }) : null,
      /* @__PURE__ */ u("div", { style: { display: "flex", gap: 6, marginTop: 8 }, children: [
        /* @__PURE__ */ s(
          "input",
          {
            className: "nexus-chat__input",
            style: { minHeight: 32 },
            placeholder: "TTL seconds",
            value: d,
            onChange: (y) => h(y.target.value)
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
function tg(e) {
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
  const n = tg(t), [r, a] = x(null);
  if (!n.length && !r)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "approvals", hidden: !0 });
  const o = async (l, i) => {
    a(null);
    try {
      await l() || a(`${i} failed (SCA may be required — check the banner).`);
    } catch (c) {
      a(c instanceof Error ? c.message : String(c));
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__strip", "data-nexus-surface": "approvals", role: "region", "aria-label": "Pending approvals", children: [
    n.map((l) => /* @__PURE__ */ u("div", { className: "nexus-chat__chip nexus-chat__chip--warn", children: [
      /* @__PURE__ */ s("span", { children: l.label }),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          style: { marginLeft: 6, padding: "2px 6px" },
          onClick: () => void o(
            () => e.approveTool({ approvalId: l.approvalId, callId: l.callId }),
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
            () => e.revertTool({ approvalId: l.approvalId, callId: l.callId }),
            "Reject"
          ),
          children: "Reject"
        }
      )
    ] }, l.approvalId)),
    r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : null
  ] });
}
const ng = {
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
  return ng[String(e || "").toLowerCase()] ?? 30;
}
function rg(e) {
  if (!e.length) return "idle";
  let t = e[0], n = ai(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const a = e[r], o = ai(a.status);
    o > n && (t = a, n = o);
  }
  return t.status || "running";
}
function sg(e, t) {
  const n = Ud(e), r = Dd(n, t);
  if (!r.length) return null;
  const a = rg(r);
  return {
    count: r.length,
    worstStatus: a,
    runs: r,
    hasError: r.some((o) => !!o.error) || ["error", "failed", "timeout"].includes(String(a).toLowerCase())
  };
}
function ag(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const a = e.runs[0], o = (r = a == null ? void 0 : a.name) == null ? void 0 : r.trim();
    if (o) return `${o} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const og = "#1a1d27", vc = "#e8eaef", ig = "#2a2f3d", lg = 2e3, cg = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function ug(e, t) {
  return e === !0 && t > 0;
}
function dg(e, t) {
  const n = String(e.status || "").toLowerCase(), r = Bd(n), a = n === "paused", o = n === "awaiting_approval", l = t.hasClient && !!(e.runId && String(e.runId).trim()), i = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: l && r && !a && !o,
    resume: l && a,
    cancel: l && r,
    openChat: i || l,
    steer: l && r
  };
}
function hg(e, t = lg) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function Pr(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function Cs(e) {
  return `rgb(${Pr(e.r)}, ${Pr(e.g)}, ${Pr(e.b)})`;
}
function Qt(e) {
  return Number.parseInt(e, 16);
}
function Ar(e) {
  const t = String(e || "").trim().toLowerCase();
  if (!t) return null;
  if (t === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
  const n = t.match(/^#([0-9a-f]{3,8})$/);
  if (n) {
    const a = n[1];
    if (a.length === 3 || a.length === 4) {
      const o = Qt(a[0] + a[0]), l = Qt(a[1] + a[1]), i = Qt(a[2] + a[2]), c = a.length === 4 ? Qt(a[3] + a[3]) / 255 : 1;
      return { r: o, g: l, b: i, a: c };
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
function mg(e) {
  const t = (n) => {
    const r = Pr(n) / 255;
    return r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * t(e.r) + 0.7152 * t(e.g) + 0.0722 * t(e.b);
}
function oi(e, t) {
  const n = e.a + t.a * (1 - e.a);
  if (n <= 0) return { r: t.r, g: t.g, b: t.b, a: 1 };
  const r = (a, o) => (a * e.a + o * t.a * (1 - e.a)) / n;
  return { r: r(e.r, t.r), g: r(e.g, t.g), b: r(e.b, t.b), a: 1 };
}
function fg(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function pg(e) {
  return mg(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function gg(e) {
  const t = Ar(e.text) ?? Ar(vc), n = Ar(e.surface), r = Ar(e.border), a = n && n.a >= 0.92 ? { ...n, a: 1 } : pg(t), o = n ? oi(n, a) : a, l = r && r.a >= 0.2 ? oi(r, o) : fg({ ...t }, o, 0.35);
  return {
    backgroundColor: Cs(o),
    color: Cs({ ...t }),
    borderColor: Cs(l)
  };
}
function yg(e) {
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
    surface: (a == null ? void 0 : a.backgroundColor) || og,
    text: (a == null ? void 0 : a.color) || vc,
    border: (a == null ? void 0 : a.borderTopColor) || ig
  };
  return n.remove(), o;
}
function vg({
  run: e,
  busy: t,
  controls: n,
  onPause: r,
  onResume: a,
  onCancel: o,
  onOpen: l,
  onSteer: i
}) {
  var C, k, v;
  const [c, d] = x("steer"), [h, m] = x(""), p = h.trim().length > 0 && !t;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: ((C = e.name) == null ? void 0 : C.trim()) || e.mission }),
      (k = e.name) != null && k.trim() && ((v = e.description) != null && v.trim()) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.description }) : null,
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
          onClick: l,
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
        onSubmit: (I) => {
          I.preventDefault(), p && i(h, c).then((g) => {
            g && m("");
          });
        },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: cg.map((I) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: `nexus-chat__btn${c === I.value ? " nexus-chat__btn--primary" : ""}`,
              "aria-pressed": c === I.value,
              title: I.hint,
              disabled: t,
              onClick: () => d(I.value),
              children: I.label
            },
            I.value
          )) }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-compose", children: [
            /* @__PURE__ */ s(
              "input",
              {
                className: "nexus-chat__subagents-input",
                type: "text",
                value: h,
                maxLength: 2e3,
                placeholder: "Message the sub-agent…",
                "aria-label": "Message the sub-agent",
                disabled: t,
                onChange: (I) => m(I.target.value)
              }
            ),
            /* @__PURE__ */ s("button", { type: "submit", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: !p, children: "Send" })
          ] })
        ]
      }
    ) : null
  ] });
}
function Is(e) {
  return e instanceof Error ? e.message : String(e);
}
function ii({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, a] = x(!1), [o, l] = x(null), [i, c] = x(null), d = X(null), h = X(null), m = Pu(), p = sg(n), C = (p == null ? void 0 : p.runs.length) ?? 0, k = ug(r, C);
  if (pl(() => {
    const w = h.current, y = d.current;
    if (!k || !w || !y) return;
    const _ = gg(yg(y));
    w.style.backgroundColor = _.backgroundColor, w.style.backgroundImage = "none", w.style.color = _.color, w.style.borderColor = _.borderColor;
  }, [k, C]), G(() => {
    if (!k) return;
    const w = (_) => {
      _.key === "Escape" && a(!1);
    }, y = (_) => {
      const A = d.current;
      !A || A.contains(_.target) || a(!1);
    };
    return document.addEventListener("keydown", w), document.addEventListener("pointerdown", y), () => {
      document.removeEventListener("keydown", w), document.removeEventListener("pointerdown", y);
    };
  }, [k]), !p)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const v = async (w, y) => {
    if (!(!t || !y.runId)) {
      c(y.id), l(null);
      try {
        await w(t, { runId: y.runId, workloadId: y.runId });
      } catch (_) {
        l(Is(_));
      } finally {
        c(null);
      }
    }
  }, I = async (w) => {
    c(w.id), l(null);
    try {
      let y = w.linkedConversationId || null;
      if (!y && t && w.runId && (y = (await jd(t, { runId: w.runId, workloadId: w.runId })).linkedConversationId || null), !y) {
        l("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await Il(t, e, y);
      else {
        const _ = await e.listMessages(y);
        e.rehydrateTurns(
          _.map((A) => ({
            id: A.id,
            role: String(A.role || "assistant"),
            content: String(A.content ?? A.text ?? "")
          })),
          { conversationId: y, detachStream: !0 }
        );
      }
      a(!1);
    } catch (y) {
      l(Is(y));
    } finally {
      c(null);
    }
  }, g = async (w, y, _) => {
    if (!t || !w.runId) return !1;
    const A = hg(y);
    if (!A.ok)
      return l(A.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(w.id), l(null);
    try {
      return await Od(t, {
        runId: w.runId,
        workloadId: w.runId,
        text: A.text,
        delivery: _
      }), !0;
    } catch (T) {
      return l(Is(T)), !1;
    } finally {
      c(null);
    }
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      className: `nexus-chat__subagents${k ? " nexus-chat__subagents--open" : ""}`,
      "data-nexus-surface": "subagents",
      "data-open": k ? "true" : "false",
      role: "region",
      "aria-label": "Sub-agents",
      children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: `nexus-chat__chip nexus-chat__chip--clickable${p.hasError ? " nexus-chat__chip--warn" : ""}`,
            "aria-expanded": k,
            "aria-controls": m,
            onClick: (w) => {
              w.preventDefault(), w.stopPropagation(), a((y) => !y);
            },
            children: ag(p)
          }
        ),
        k ? /* @__PURE__ */ u(
          "div",
          {
            ref: h,
            id: m,
            className: "nexus-chat__subagents-overlay",
            role: "dialog",
            "aria-label": "Sub-agent details",
            children: [
              p.runs.map((w) => {
                const y = dg(w, { hasClient: !!t });
                return /* @__PURE__ */ s(
                  vg,
                  {
                    run: w,
                    busy: i === w.id,
                    controls: y,
                    onPause: () => void v(Wd, w),
                    onResume: () => void v(Fd, w),
                    onCancel: () => void v(qd, w),
                    onOpen: () => void I(w),
                    onSteer: (_, A) => g(w, _, A)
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
function _g(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null || r == null ? null : Math.min(100, Math.max(0, Math.round(n / r * 100)));
}
function li(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null && r == null ? "—" : r == null ? n != null && n > 0 ? `${n} tok` : "—" : `${n ?? 0} / ${r} tok`;
}
function Nn({
  usage: e,
  compact: t = !1,
  title: n = "Context usage and prompt-cache hit rate"
}) {
  const r = Qs(e);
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
function _c(e, t) {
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
function bg({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: a,
  voiceCostCurrency: o
}) {
  const [l, i] = x(!1), [c, d] = x(null), [h, m] = x(!1), [p, C] = x(null), [k, v] = x([]), [I, g] = x(!1), [w, y] = x(null), [_, A] = x(null), [T, M] = x(!1), D = e == null ? void 0 : e.usage, N = e == null ? void 0 : e.credits, S = e == null ? void 0 : e.spendLimits, P = D == null ? void 0 : D.tokensUsed, R = D == null ? void 0 : D.maxContextTokens, F = _g(P, R), q = [];
  F != null && q.push(`${F}%`), q.push(li(P, R));
  const j = ((D == null ? void 0 : D.displayCostMinor) ?? (D == null ? void 0 : D.costCents) ?? null ?? 0) + (a ?? 0);
  j > 0 && q.push(_c(j, (D == null ? void 0 : D.displayCurrency) ?? o ?? null)), (N == null ? void 0 : N.availableCents) != null && q.push(`bal ${(N.availableCents / 100).toFixed(2)}`), S != null && S.reached && q.push("limit reached");
  const z = r || (e == null ? void 0 : e.conversationId) || null, V = ae(async () => {
    if (!(!(n != null && n.send) || !z)) {
      m(!0), C(null);
      try {
        const U = await n.send("anx.communicate.conversations.context-details", {
          conversationId: z
        });
        d((U == null ? void 0 : U.responseObject) || (U == null ? void 0 : U.data) || null);
      } catch (U) {
        C(U instanceof Error ? U.message : "Failed to load context details");
      } finally {
        m(!1);
      }
    }
  }, [n, z]), oe = ae(async () => {
    if (!(n != null && n.send) || !z) {
      v([]);
      return;
    }
    g(!0);
    try {
      const U = await n.send("anx.ai-agents.elevations.list", {
        conversationId: z,
        status: ["active", "pending"]
      }), re = (U == null ? void 0 : U.responseObject) || (U == null ? void 0 : U.data) || [];
      v(Array.isArray(re) ? re : []);
    } catch {
      v([]);
    } finally {
      g(!1);
    }
  }, [n, z]);
  return G(() => {
    l && (V(), oe());
  }, [l, V, oe]), !e || !q.length ? null : /* @__PURE__ */ u(pt, { children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => i(!0),
        title: "Context & cost",
        children: q.join(" · ")
      }
    ) }),
    l ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => i(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context details",
        onClick: (U) => U.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => i(!1), children: "×" })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__context-pct", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-pct-value", children: F == null ? "—" : `${F}%` }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: li(P, R) }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(Nn, { usage: D }) })
          ] }),
          h ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          p ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: p }) : null,
          c != null && c.toolCatalog ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Tool catalog" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              "Active packs: ",
              (c.toolCatalog.activePacks || []).length
            ] }),
            (c.toolCatalog.activePacks || []).map((U) => /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              U.name,
              U.toolCount != null ? ` · ${U.toolCount} tools` : ""
            ] }, U.name))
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
            I ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading…" }) : null,
            !I && !k.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "None" }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-list", children: k.map((U) => /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ u("span", { children: [
                (U.packs || []).join(", ") || "commands",
                " · ",
                U.status || "—"
              ] }),
              U.status === "active" ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: w === U.elevationId,
                  onClick: () => {
                    n != null && n.send && (y(U.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: U.elevationId }).then(() => oe()).catch(
                      (re) => C(re instanceof Error ? re.message : "Revoke failed")
                    ).finally(() => y(null)));
                  },
                  children: "Revoke"
                }
              ) : null
            ] }, U.elevationId)) })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__btn--primary",
                disabled: !z || T,
                onClick: () => {
                  z && (M(!0), A(null), t.compactConversation({ conversationId: z }).then(() => {
                    V();
                  }).catch((U) => {
                    A(U instanceof Error ? U.message : "Compact failed");
                  }).finally(() => M(!1)));
                },
                children: T ? "Compacting…" : "Compact"
              }
            ),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: h,
                onClick: () => {
                  V(), oe();
                },
                children: "Refresh context"
              }
            )
          ] }),
          _ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: _ }) : null
        ]
      }
    ) }) : null
  ] });
}
const Ss = [
  { id: "brain", title: "Brain" },
  { id: "memory", title: "Memory" },
  { id: "automations", title: "Automations" },
  { id: "cost", title: "Cost" },
  { id: "proxy-key", title: "Proxy key" }
];
function xg() {
  const [e, t] = x("brain"), n = Ss.find((r) => r.id === e) || Ss[0];
  return /* @__PURE__ */ u("div", { style: { display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }, children: [
    /* @__PURE__ */ s("nav", { className: "nexus-chat__admin-nav", "aria-label": "Admin", children: Ss.map((r) => /* @__PURE__ */ s(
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
function kg(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function bc(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function ca(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function xc(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function kc(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function ua(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const wg = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function Ce(e, t) {
  return `${wg}/${e}/${t}`;
}
function wc(e) {
  return {
    deepseek: { label: "DeepSeek", color: "#4d6bfe", iconUrl: Ce(e, "deepseek.png") },
    openai: { label: "OpenAI", color: "#10a37f", iconUrl: Ce(e, "openai.png") },
    gpt: { label: "OpenAI", color: "#10a37f", iconUrl: Ce(e, "openai.png") },
    anthropic: { label: "Anthropic", color: "#d4a27f", iconUrl: Ce(e, "anthropic.png") },
    claude: { label: "Anthropic", color: "#d4a27f", iconUrl: Ce(e, "claude.png") },
    google: { label: "Google", color: "#4285f4", iconUrl: Ce(e, "gemini-color.png") },
    gemini: { label: "Google", color: "#4285f4", iconUrl: Ce(e, "gemini-color.png") },
    "meta-llama": { label: "Meta", color: "#0668e1", iconUrl: Ce(e, "meta-color.png") },
    meta: { label: "Meta", color: "#0668e1", iconUrl: Ce(e, "meta-color.png") },
    llama: { label: "Meta", color: "#0668e1", iconUrl: Ce(e, "meta-color.png") },
    mistralai: { label: "Mistral", color: "#ff7000", iconUrl: Ce(e, "mistral.png") },
    mistral: { label: "Mistral", color: "#ff7000", iconUrl: Ce(e, "mistral.png") },
    qwen: { label: "Qwen", color: "#615ced", iconUrl: Ce(e, "qwen-color.png") },
    alibaba: { label: "Qwen", color: "#615ced", iconUrl: Ce(e, "qwen-color.png") },
    xai: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: Ce(e, "xai.png") },
    grok: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: Ce(e, "grok.png") },
    cohere: { label: "Cohere", color: "#39594d", iconUrl: Ce(e, "cohere-color.png") },
    perplexity: { label: "Perplexity", color: "#22b8cd", iconUrl: Ce(e, "perplexity-color.png") },
    moonshot: { label: "Moonshot", color: "#161616", iconUrl: Ce(e, "moonshot.png") },
    moonshotai: { label: "Moonshot", color: "#161616", iconUrl: Ce(e, "moonshot.png") },
    amazon: { label: "Amazon", color: "#ff9900", iconUrl: Ce(e, "aws.png") },
    aws: { label: "Amazon", color: "#ff9900", iconUrl: Ce(e, "aws.png") },
    bedrock: { label: "Amazon", color: "#ff9900", iconUrl: Ce(e, "bedrock.png") },
    azure: { label: "Azure", color: "#0078d4", iconUrl: Ce(e, "azure.png") },
    azureai: { label: "Azure", color: "#0078d4", iconUrl: Ce(e, "azureai.png") },
    microsoft: { label: "Microsoft", color: "#00a4ef", iconUrl: Ce(e, "microsoft.png") },
    together: { label: "Together", color: "#0f6fff", iconUrl: Ce(e, "together.png") },
    togethercomputer: { label: "Together", color: "#0f6fff", iconUrl: Ce(e, "together.png") },
    fireworks: { label: "Fireworks", color: "#5019c5", iconUrl: Ce(e, "fireworks.png") },
    "fireworks-ai": { label: "Fireworks", color: "#5019c5", iconUrl: Ce(e, "fireworks.png") },
    huggingface: { label: "Hugging Face", color: "#ffd21e", iconUrl: Ce(e, "huggingface.png") },
    nvidia: { label: "NVIDIA", color: "#76b900", iconUrl: Ce(e, "nvidia-color.png") },
    openrouter: { label: "OpenRouter", color: "#6566f1", iconUrl: Ce(e, "openrouter.png") }
  };
}
const Ng = wc("dark"), Cg = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function Nc(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function ci(e) {
  const t = Nc(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function Ig(e, t) {
  const n = Nc(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function Sg(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function Yr(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? Ng : wc("light"), r = ua(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), o = a && !Cg.has(a) ? a : "";
  if (r) {
    const c = o || ci(e.modelId) || "model";
    return {
      prefix: c,
      label: o || c,
      color: "#8a96a3",
      iconUrl: r
    };
  }
  const l = o || ci(e.modelId);
  if (!l) return { prefix: "", label: "Model", color: "#8a96a3" };
  const i = n[l];
  return i ? { prefix: l, ...i } : { prefix: l, label: l, color: Sg(l) };
}
const Cc = "nexus-chat-model-recent", Ic = 5;
function Ws() {
  try {
    const e = localStorage.getItem(Cc);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, Ic) : [];
  } catch {
    return [];
  }
}
function Ag(e) {
  const t = e.trim();
  if (!t) return Ws();
  const n = [t, ...Ws().filter((r) => r !== t)].slice(0, Ic);
  try {
    localStorage.setItem(Cc, JSON.stringify(n));
  } catch {
  }
  return n;
}
const Sc = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), Tg = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, Eg = /^\d{10,}-[a-z0-9]+$/i;
function Br(e) {
  const t = String(e ?? "").trim();
  return !!t && (Tg.test(t) || Eg.test(t));
}
function Jr(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !Sc.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: ua(e.iconUrl)
  };
}
const Mg = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function ui(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function Rg(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = Mg.exec(n);
  if (!r) return n;
  const a = r[2].trim();
  if (!a) return n;
  const o = ui(r[1]);
  return !o || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map(ui).filter(Boolean).includes(o) ? n : a;
}
function da(e) {
  const t = String(e.label ?? "").trim(), n = t && !Br(t) ? t : "", r = Ig(e.externalModelId || e.id), a = n || (Br(r) ? "" : r), o = Yr(Jr(e));
  return Rg(a, o) || a;
}
function Pg(e) {
  const t = String(e.externalModelId ?? "").trim();
  if (t) {
    if (t.includes("/")) return t;
    const r = String(e.providerId ?? "").trim().toLowerCase();
    return r && !Sc.has(r) ? `${r}/${t}` : t;
  }
  const n = String(e.id ?? "").trim().replace(/^static:/i, "").trim();
  return !n || n.includes("::") || Br(n) ? null : n;
}
function Ac(e) {
  const t = String(e.label ?? "").trim(), n = t && !Br(t) ? t : da(e), r = Pg(e), a = [];
  return n && a.push(n), r && r !== n && a.push(r), a.length ? a.join(`
`) : null;
}
function ha(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function ma(e) {
  const t = ha(e);
  if (t != null) {
    const a = xc(t);
    return a === "—" ? null : a === "free" ? "free" : `${a}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = zd(Vd(n));
  return r && r !== "–" ? r : kc(n) || null;
}
function Tc(e) {
  const t = [], n = (r, a, o) => {
    if (typeof o != "number" || !Number.isFinite(o)) return;
    const l = xc(o);
    if (l === "—") return;
    const i = l === "free" ? "free" : `${l}/M`;
    t.push({ key: r, label: a, text: i, tone: ca(o), value: o });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function fa(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = kg(e);
  return t === "—" ? null : t;
}
const di = {
  public_cloud: "Public cloud",
  managed_cloud: "Managed cloud",
  private_cloud: "Private cloud",
  edge_processing: "Edge"
};
function Ec(e, t) {
  const n = Array.isArray(e) ? e.map((a) => String(a)) : [];
  return [...new Set(n)].filter((a) => a in di).map((a) => {
    const o = Hd[a] || a, l = di[a], i = !!(t != null && t.preferred && t.preferred === a);
    return {
      key: a,
      short: o,
      icon: a === "edge_processing" ? "☀" : void 0,
      label: i ? `${l} (preferred)` : l,
      preferred: i
    };
  });
}
function T_(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in ms).map((r) => ({
    key: r,
    short: ms[r].short,
    label: ms[r].label
  }));
}
function As(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function Lg(e) {
  const t = e.costCurrency || "USD", n = [], r = As(e.inputPerM, t), a = As(e.outputPerM, t), o = As(e.cachedPerM, t);
  if (r && n.push(`In: ${r}`), a && n.push(`Out: ${a}`), o) {
    const c = e.cachedPerMSource === "derived";
    n.push(`Cached: ${o}${c ? " (est. 10% of input)" : ""}`);
  }
  const l = e.chatPriceCreditsPerMillion, i = kc(l);
  return i && n.push(`Billing: ${i}`), {
    lines: n,
    hasUsd: !!(r || a || o),
    hasCredits: !!i
  };
}
function Mc(e) {
  const { lines: t } = Lg(e);
  return t.length ? t.join(`
`) : null;
}
function Or({ models: e, value: t, loading: n, disabled: r, onChange: a }) {
  const o = X(null), [l, i] = x(!1), [c, d] = x(""), [h, m] = x({ left: 0, top: 0, width: 520 }), [p, C] = x(
    () => typeof localStorage > "u" ? [] : Ws()
  ), k = de(() => {
    const R = /* @__PURE__ */ new Map();
    for (const F of e) R.set(F.id, F);
    return R;
  }, [e]), v = de(() => {
    const R = [];
    for (const F of p) {
      const q = k.get(F);
      q && R.push(q);
    }
    return R.slice(0, 5);
  }, [p, k]), I = de(() => {
    const R = c.trim().toLowerCase();
    return R ? e.filter((F) => `${F.id} ${F.label} ${F.externalModelId || ""} ${F.providerId || ""}`.toLowerCase().includes(R)) : e;
  }, [e, c]), g = t && k.get(t) || null, w = ae(() => {
    const R = o.current;
    if (!R) return;
    const F = R.getBoundingClientRect(), q = Math.max(280, window.innerWidth - 16), L = Math.max(480, Math.round(F.width + 300)), j = Math.min(680, L, q);
    let z = F.right - j;
    z = Math.max(8, Math.min(z, window.innerWidth - j - 8));
    let V = F.bottom + 4;
    const oe = 420;
    V + oe > window.innerHeight - 8 && (V = Math.max(8, F.top - oe - 4)), m({ left: z, top: V, width: j });
  }, []);
  G(() => {
    if (!l) return;
    w();
    function R(q) {
      q.key === "Escape" && i(!1);
    }
    function F(q) {
      var j;
      const L = document.getElementById("nexus-chat-model-menu");
      (j = o.current) != null && j.contains(q.target) || L != null && L.contains(q.target) || i(!1);
    }
    return window.addEventListener("keydown", R), window.addEventListener("mousedown", F), window.addEventListener("resize", w), () => {
      window.removeEventListener("keydown", R), window.removeEventListener("mousedown", F), window.removeEventListener("resize", w);
    };
  }, [l, w]);
  function y(R) {
    R && C(Ag(R)), a(R), i(!1), d("");
  }
  const _ = n ? "Loading…" : e.length ? g ? da(g) : "Agent default" : "No LLM catalog", A = g ? Yr(Jr(g)) : null, T = g ? Tc(g) : [], M = g && !T.length ? ma(g) : null, D = g ? fa(g.intelligenceIndex) : null, N = g ? Ac(g) : null, S = g ? Mc(g) : null, P = g ? Ec(g.availableHostingTypes, { preferred: g.preferredHostingType }) : [];
  return /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker", ref: o, children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat-model-picker-trigger",
        disabled: r || n || !e.length,
        "aria-haspopup": "listbox",
        "aria-expanded": l,
        title: N || void 0,
        "aria-label": N || void 0,
        onClick: () => {
          r || n || !e.length || i((R) => !R);
        },
        children: [
          A ? /* @__PURE__ */ s(Rc, { provider: A }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-trigger-label", children: _ }),
          T.length || M || D || P.length ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            P.length ? /* @__PURE__ */ s(Pc, { badges: P }) : null,
            T.length || M ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-price-col", title: S || "Catalog price", children: [
              T.map((R) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${R.tone}`, children: [
                /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: R.label }),
                " ",
                R.text
              ] }, R.key)),
              !T.length && M ? /* @__PURE__ */ s(
                "span",
                {
                  className: `nexus-chat-model-price ${ca(
                    (g ? ha(g) : null) ?? (g == null ? void 0 : g.chatPriceCreditsPerMillion)
                  )}`,
                  children: M
                }
              ) : null
            ] }) : null,
            D ? /* @__PURE__ */ s("span", { className: `nexus-chat-model-intel ${bc(g == null ? void 0 : g.intelligenceIndex)}`, title: "Intelligence score", children: D }) : null
          ] }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-caret", "aria-hidden": "true", children: "▾" })
        ]
      }
    ),
    l ? /* @__PURE__ */ u(
      "div",
      {
        id: "nexus-chat-model-menu",
        className: "nexus-chat-model-picker-menu",
        role: "listbox",
        style: { left: h.left, top: h.top, width: h.width },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat-model-picker-toolbar", children: /* @__PURE__ */ s(
            "input",
            {
              autoFocus: !0,
              type: "search",
              placeholder: "Filter models…",
              value: c,
              onChange: (R) => d(R.target.value)
            }
          ) }),
          v.length && !c.trim() ? /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker-recent", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat-model-picker-section-label", children: "Recent" }),
            v.map((R) => /* @__PURE__ */ s(
              hi,
              {
                model: R,
                active: R.id === t,
                onSelect: () => y(R.id)
              },
              `recent-${R.id}`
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
                onClick: () => y(null),
                children: /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-name", children: /* @__PURE__ */ s("strong", { children: "Agent default" }) })
              }
            ),
            I.map((R) => /* @__PURE__ */ s(hi, { model: R, active: R.id === t, onSelect: () => y(R.id) }, R.id)),
            I.length ? null : /* @__PURE__ */ s("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function Rc({
  provider: e
}) {
  const [t, n] = x(!1), r = e.prefix ? `${e.label} (${e.prefix})` : e.label;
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
function Pc({ badges: e }) {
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
function hi({
  model: e,
  active: t,
  onSelect: n
}) {
  const r = Yr(Jr(e)), a = da(e), o = Ac(e), l = Tc(e), i = l.length ? null : ma(e), c = fa(e.intelligenceIndex), d = Mc(e), h = Ec(e.availableHostingTypes, {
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
          /* @__PURE__ */ s(Rc, { provider: r }),
          /* @__PURE__ */ s("strong", { children: a })
        ] }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-hosting", children: /* @__PURE__ */ s(Pc, { badges: h }) }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-intel", children: c ? /* @__PURE__ */ s(
          "span",
          {
            className: `nexus-chat-model-intel ${bc(e.intelligenceIndex)}`,
            title: "Intelligence score",
            children: c
          }
        ) : /* @__PURE__ */ s("span", { className: "nexus-chat-model-col-empty", title: "No intelligence score", children: "—" }) }),
        /* @__PURE__ */ u("span", { className: "nexus-chat-model-col nexus-chat-model-col-price", title: d || "Catalog price", children: [
          l.map((m) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${m.tone}`, children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: m.label }),
            " ",
            m.text
          ] }, m.key)),
          !l.length && i ? /* @__PURE__ */ s(
            "span",
            {
              className: `nexus-chat-model-price ${ca(ha(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: i
            }
          ) : null
        ] })
      ]
    }
  );
}
const $g = 1e5, Ug = 0.1;
function Dg(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function Bg(e) {
  const t = String(e || "").trim().toLowerCase().replace(/[^a-z_]/g, "");
  return t === "cache_read" || t === "token_in_cache_read" || t === "token_cache_read" || t === "cached_input" || t === "input_cache_read";
}
function jr(e) {
  const t = [e.costPricing, e.suggestedCostPricing], n = [];
  for (const r of t)
    if (Array.isArray(r))
      for (const a of r) a && typeof a == "object" && n.push(a);
    else r && typeof r == "object" && n.push(r);
  return n;
}
function Lc(e) {
  return typeof e != "number" || !Number.isFinite(e) ? null : e / $g * 1e6;
}
function Hs(e, t) {
  const n = t === "input" ? "token_in" : "token_out";
  for (const a of jr(e)) {
    const o = t === "input" ? a.inputUsdPerMillion ?? a.input_per_m ?? a.inputPerMillion : a.outputUsdPerMillion ?? a.output_per_m ?? a.outputPerMillion;
    if (typeof o == "number" && Number.isFinite(o)) return o;
  }
  const r = t === "input" ? e.inputUsdPerMillion ?? e.input_per_m : e.outputUsdPerMillion ?? e.output_per_m;
  if (typeof r == "number" && Number.isFinite(r)) return r;
  for (const a of jr(e)) {
    if (Dg(a.unit) !== n) continue;
    const o = Lc(a.unitPriceMillicents);
    if (o != null) return o;
  }
  return null;
}
function Og(e) {
  const t = jr(e);
  for (const r of t) {
    if (!Bg(r.unit)) continue;
    const a = Lc(r.unitPriceMillicents);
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
function jg(e) {
  const t = Og(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = Hs(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * Ug, source: "derived" };
}
function qg(e) {
  for (const t of jr(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function Fg(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const Wg = [
  "public_cloud",
  "managed_cloud",
  "private_cloud",
  "edge_processing"
], mi = {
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
function zs(e) {
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(Wg), r = [];
  for (const a of t) {
    const o = String(a ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), l = mi[o] || mi[o.replace(/_cloud$/, "")];
    l && n.has(l) && !r.includes(l) && r.push(l);
  }
  return r;
}
function Hg(e) {
  const t = zs(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : zs(e.preferredHostingType);
}
function $c(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((l) => String(l)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, a = zs(
    e.preferredHostingType || e.hostingType
  )[0], o = jg(e);
  return {
    id: t,
    modelRef: typeof e.modelRef == "string" ? e.modelRef : void 0,
    label: String(e.catalogDisplayName || e.displayName || e.name || e.label || t),
    externalModelId: e.externalModelId != null ? String(e.externalModelId) : void 0,
    providerId: e.providerId != null ? String(e.providerId) : null,
    // http(s) URLs only — a `data:`/base64 payload is dropped here so it can
    // never ride into a picker list (and the row falls back to the letter badge).
    iconUrl: ua(
      typeof e.iconUrl == "string" ? e.iconUrl : typeof e.providerIconUrl == "string" ? e.providerIconUrl : typeof e.logoUrl == "string" ? e.logoUrl : null
    ),
    intelligenceIndex: Fg(e),
    inputPerM: Hs(e, "input"),
    outputPerM: Hs(e, "output"),
    cachedPerM: o.cachedPerM,
    cachedPerMSource: o.source,
    costCurrency: qg(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: a,
    availableHostingTypes: Hg(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((l) => String(l)) : void 0
  };
}
function zg(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of [...t, ...e]) {
    const a = $c(r);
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
      availableHostingTypes: Uc(
        o.availableHostingTypes,
        a.availableHostingTypes
      ),
      preferredHostingType: a.preferredHostingType || o.preferredHostingType,
      iconUrl: a.iconUrl || o.iconUrl,
      providerId: a.providerId || o.providerId,
      dataPolicyBadges: Dc(o.dataPolicyBadges, a.dataPolicyBadges)
    });
  }
  return [...n.values()].filter(
    (r) => Kd({
      capabilities: r.capabilities,
      category: r.category,
      externalModelId: r.externalModelId
    })
  );
}
function Uc(e, t) {
  const n = [...e];
  for (const r of t) n.includes(r) || n.push(r);
  return n;
}
function Dc(e, t) {
  const n = [];
  for (const r of [...e ?? [], ...t ?? []])
    r && !n.includes(r) && n.push(r);
  return n.length ? n : void 0;
}
const Vg = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), fi = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function Bc(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), a = [t, n, r].filter(Boolean), o = [];
  for (const l of a)
    o.push(l), !l.startsWith("~") && !l.startsWith("openrouter/") && o.push(`openrouter/${l}`);
  return [...new Set(o)];
}
function Kg(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), a = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", o = /* @__PURE__ */ new Set();
  for (const l of [n, a, r, t]) {
    for (const c of Bc(l)) o.add(c);
    const i = String(l || "").trim();
    i && o.add(i);
  }
  return o;
}
function Gg(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of [
      n.id,
      n.modelRef,
      n.externalModelId,
      String(n.modelRef || "").replace(/^static:/, ""),
      ...Bc(n.externalModelId)
    ]) {
      const a = String(r || "").trim();
      a && !t.has(a) && t.set(a, n);
      const o = a.toLowerCase();
      o && !t.has(o) && t.set(o, n);
    }
  return t;
}
function Yg(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function Jg(e, t) {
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
function Xg(e) {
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
function Qg(e, t) {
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
    availableHostingTypes: Uc(
      e.availableHostingTypes,
      t.availableHostingTypes
    ),
    dataPolicyBadges: Dc(e.dataPolicyBadges, t.dataPolicyBadges)
  };
}
function Zg(e) {
  var o;
  const t = Xg(e.entitlementsPayload || {}), n = zg(e.availableRows || [], e.catalogRows || []), r = Gg(n), a = /* @__PURE__ */ new Map();
  for (const l of t) {
    const i = String(l.id || l._id || l.modelId || "").trim();
    if (!i) continue;
    const c = l.subscriptionId ? String(l.subscriptionId) : "", d = String(l.source || "").trim(), h = Array.isArray(l.routes) && l.routes.length > 0;
    if (!c && !h || d && !Vg.has(d) && !i.startsWith("private::") && !i.startsWith("reseller::") && !h)
      continue;
    const m = Yg(r, Kg(l)), p = Jg(l, m);
    if (!p) continue;
    const C = (m != null && m.id && fi.test(String(m.id)) ? String(m.id) : null) || (l.inferenceCatalogModelId && fi.test(String(l.inferenceCatalogModelId)) ? String(l.inferenceCatalogModelId) : null), k = C || (m == null ? void 0 : m.id) || p, v = C || (m != null && m.id ? m.id : k.startsWith("static:") ? k : `static:${k}`), I = Array.isArray(l.routes) ? l.routes : [], g = (o = I.find((_) => Array.isArray(_.pricing) && _.pricing.length)) == null ? void 0 : o.pricing, w = I.map((_) => _.hostingType || _.preferredHostingType).find((_) => typeof _ == "string" && _), y = $c({
      ...l,
      id: k,
      modelRef: v,
      displayName: (m == null ? void 0 : m.label) || l.name || l.displayName || p,
      name: (m == null ? void 0 : m.label) || l.name || l.displayName || p,
      category: l.category || (m == null ? void 0 : m.category) || "chat",
      capabilities: l.capabilities || (m == null ? void 0 : m.capabilities),
      externalModelId: l.externalModelId || (m == null ? void 0 : m.externalModelId) || p,
      preferredHostingType: l.preferredHostingType || w || (m == null ? void 0 : m.preferredHostingType),
      availableHostingTypes: l.availableHostingTypes || (m == null ? void 0 : m.availableHostingTypes),
      hostingType: l.hostingType || w || (m == null ? void 0 : m.preferredHostingType),
      dataPolicyBadges: l.dataPolicyBadges || (m == null ? void 0 : m.dataPolicyBadges),
      intelligenceIndex: l.intelligenceIndex ?? (m == null ? void 0 : m.intelligenceIndex),
      iconUrl: m == null ? void 0 : m.iconUrl,
      providerId: l.providerId || (m == null ? void 0 : m.providerId),
      providerIconUrl: m == null ? void 0 : m.iconUrl,
      costPricing: l.costPricing || g,
      suggestedCostPricing: l.suggestedCostPricing,
      chatPriceCreditsPerMillion: l.chatPriceCreditsPerMillion ?? (m == null ? void 0 : m.chatPriceCreditsPerMillion),
      visionSupported: l.visionSupported === !0 || (m == null ? void 0 : m.visionSupported) === !0,
      subscriptionId: c || void 0
    });
    y && (y.modelRef = v, m ? a.set(k, Qg(y, { ...m, id: k, modelRef: v })) : a.set(k, { ...y, id: k, modelRef: v }));
  }
  return [...a.values()];
}
function Tr(e) {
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
function ey(e) {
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
function ty(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function ny(e, t) {
  const n = typeof (t == null ? void 0 : t.employeeId) == "string" ? t.employeeId.trim() : "", [r, a] = await Promise.all([
    e.send("anx.inference.models.available", {}),
    e.send("anx.inference.models.list", { publishedOnly: !1 })
  ]);
  let o = await e.send(
    "anx.ai-agents.entitlements.list",
    n ? { employeeId: n } : {}
  );
  if (n) {
    const p = Tr(o);
    (gi(o) || !ty(p)) && (o = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (gi(o))
    throw new Error(ey(o));
  const l = pi(r) ? yi(Tr(r)) : [], i = pi(a) ? yi(Tr(a)) : [], c = Tr(o), d = Zg({
    availableRows: l,
    catalogRows: i,
    entitlementsPayload: c
  }), h = c.defaultModel ?? c.defaultModelId, m = typeof h == "string" && h.trim() ? h.trim() : null;
  return Object.assign(d, { defaultModelId: m });
}
function ry(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((d) => d.id === n || d.modelRef === n), a = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, o = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, l = String(o).replace(/^static:/i, "");
  let i;
  a.test(l) ? i = l : String(o).startsWith("static:") ? i = String(o) : i = `static:${l}`;
  const c = { modelId: i };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const sy = Object.freeze({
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
}), ay = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function oy(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function Vs(e, t) {
  const n = oy(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, sy) || "");
}
function vi(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${ay}"></head><body>${t}</body></html>`;
}
function iy(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return Vs(typeof n == "string" ? n : "", t.purify);
}
function ly(e = {}) {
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
}), cy = /^image\//, uy = /^application\/pdf$/, dy = /^(text\/html|application\/xhtml\+xml)$/, hy = /^(text\/markdown|text\/x-markdown)$/, my = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, fy = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), py = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), gy = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function yy(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return cy.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? Je.IMAGE : uy.test(n) || /\.pdf$/i.test(r) ? Je.PDF : dy.test(n) || /\.html?$/i.test(r) ? Je.HTML : hy.test(n) || /\.md$/i.test(r) ? Je.MARKDOWN : fy.has(n) || /\.(docx|doc|odt)$/i.test(r) ? Je.OFFICE_WORD : py.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? Je.TEXT : Je.OFFICE_SHEET : gy.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? Je.OFFICE_SLIDE : my.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? Je.TEXT : Je.OTHER;
}
const Ts = 2e5;
function vy(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function _y(e) {
  const n = await (await import("./jszip.min-DN0gYE6Q.js").then((i) => i.j)).default.loadAsync(e), r = Object.keys(n.files).filter((i) => /^ppt\/slides\/slide\d+\.xml$/i.test(i)).sort((i, c) => {
    var m, p;
    const d = Number(((m = i.match(/slide(\d+)/i)) == null ? void 0 : m[1]) || 0), h = Number(((p = c.match(/slide(\d+)/i)) == null ? void 0 : p[1]) || 0);
    return d - h;
  }), a = [], o = Object.keys(n.files).filter((i) => i.startsWith("ppt/media/"));
  for (const i of o.slice(0, 12)) {
    const c = await n.file(i).async("blob");
    (c.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|emf|wmf)$/i.test(i)) && (/\.(png|jpe?g|gif|webp)$/i.test(i) || c.type.startsWith("image/")) && a.push(URL.createObjectURL(c));
  }
  const l = [];
  for (let i = 0; i < r.length; i += 1) {
    const c = r[i], d = await n.file(c).async("string"), h = vy(d);
    l.push({ index: i + 1, text: h, images: i === 0 ? a : [] });
  }
  return l;
}
async function by(e, t) {
  const n = yy(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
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
    return { kind: "text", text: new TextDecoder().decode(o).slice(0, Ts) };
  if (n === Je.MARKDOWN) {
    const l = new TextDecoder().decode(o).slice(0, Ts);
    return { kind: "markdown", html: iy(l, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === Je.HTML) {
    const l = new TextDecoder().decode(o).slice(0, Ts), i = Vs(l, t.purify);
    return { kind: "html", srcdoc: vi(i) };
  }
  if (n === Je.OFFICE_WORD) {
    const l = await import("./index-aTRBWGVt.js").then((h) => h.i), c = await (l.default || l).convertToHtml({ arrayBuffer: o }), d = Vs((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: vi(d) };
  }
  if (n === Je.OFFICE_SHEET) {
    const l = await import("./xlsx-sGWAEn_t.js"), i = l.read(o, { type: "array", cellDates: !0 }), c = i.SheetNames || [], d = c[0], h = d ? i.Sheets[d] : null, m = h ? l.utils.sheet_to_json(h, { header: 1, defval: "" }) : [], p = ly({
      sheetName: d || "Sheet",
      rows: m,
      sheets: c.map((C) => ({ name: C }))
    });
    return {
      kind: "office-sheet",
      sheetName: p.sheetName,
      rows: p.rows,
      sheets: c
    };
  }
  if (n === Je.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await _y(o), downloadUrl: r };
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
function xy(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function ky({ preview: e, name: t }) {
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
    /* @__PURE__ */ s("table", { children: /* @__PURE__ */ s("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ s("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((a, o) => /* @__PURE__ */ s("td", { children: xy(a) }, o)) }, r)) }) })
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
function wy({ file: e }) {
  const [t, n] = x(null), [r, a] = x(null), [o, l] = x(!0);
  return G(() => {
    let i = !1;
    return l(!0), a(null), n(null), by(e, {
      purify: bl,
      parseMarkdown: (c) => Zs.parse(String(c || ""), { async: !1 })
    }).then((c) => {
      i || n(c);
    }).catch((c) => {
      i || a(c instanceof Error ? c.message : String(c));
    }).finally(() => {
      i || l(!1);
    }), () => {
      i = !0;
    };
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), o ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ s(ky, { preview: t, name: e.name }) : null;
}
function _i({ tabs: e, activeTabId: t, onSelectTab: n, onCloseTab: r }) {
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
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ s(wy, { file: a }, a.tabId) })
  ] });
}
function Es(e, t) {
  if (!e) return t;
  const n = e.error;
  return typeof e.message == "string" && e.message || (n == null ? void 0 : n.message) || t;
}
function Ny({
  open: e,
  client: t,
  conversationId: n,
  workspace: r,
  loading: a,
  busy: o,
  error: l,
  onClose: i,
  onChanged: c,
  onError: d,
  onOpenItem: h,
  onUpload: m
}) {
  if (!e) return null;
  const p = async () => {
    if (!(t != null && t.send)) return;
    if (r) {
      c();
      return;
    }
    const v = await t.send("anx.workspace.create", {
      name: "Chat workspace",
      conversationId: n || void 0
    });
    if ((v == null ? void 0 : v.ok) === !1) {
      d(Es(v, "Failed to create workspace"));
      return;
    }
    c();
  }, C = async (v) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const I = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: v.id
    });
    if ((I == null ? void 0 : I.ok) === !1) {
      d(Es(I, "Failed to remove item"));
      return;
    }
    c();
  }, k = async () => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const v = await t.send("anx.workspace.unlink", {
      workspaceId: r.id,
      conversationId: n || void 0
    });
    if ((v == null ? void 0 : v.ok) === !1) {
      d(Es(v, "Failed to unlink workspace"));
      return;
    }
    c();
  };
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: i, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__workspace-popup",
      role: "dialog",
      "aria-label": "Workspace",
      onClick: (v) => v.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ s("strong", { children: "Workspace" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: i, children: "×" })
        ] }),
        a ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading…" }) : null,
        l ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: l }) : null,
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
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: () => void k(), children: "Unlink" })
          ] }),
          /* @__PURE__ */ s("ul", { className: "nexus-chat__workspace-list", children: (r.items || []).map((v) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => h(v), children: v.label || v.fileId || v.id }),
            /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: v.mimeType || "—" }),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: o,
                onClick: () => void C(v),
                children: "Remove"
              }
            )
          ] }, v.id)) })
        ] }) : null,
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: m, children: "Upload" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: o,
              onClick: () => void p(),
              children: r ? "Refresh" : "Create workspace"
            }
          )
        ] })
      ]
    }
  ) });
}
function bi({
  card: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = x(null), [o, l] = x(!1), i = async (c) => {
    l(!0), a(null);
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
      l(!1);
    }
  };
  return e.kind === "approval" ? /* @__PURE__ */ s(
    Cy,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void i(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void i(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void i(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ s(
    Sy,
    {
      card: e,
      busy: o,
      error: r,
      onAllow: () => void i(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void i(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ s(
    Iy,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void i(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void i(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ s(
    Ay,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => (
        // Run the registered handler and resume with its REAL result. The old
        // synthetic `{ granted: true }` stub never executed the tool.
        void i(() => t.approveClientTool({ callId: e.callId }))
      ),
      onDeny: () => void i(() => t.approveClientTool({ callId: e.callId, approved: !1 }))
    }
  );
}
function Cy({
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
      e.mode ? ` · ${qn(e.mode)} mode` : ""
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
function Iy({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDecline: a
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Mode switch request", children: [
    /* @__PURE__ */ s("strong", { children: "Switch mode?" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      qn(e.from),
      " → ",
      qn(e.to)
    ] }),
    e.reason ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.reason }) : null,
    e.planRef ? /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      "Plan: ",
      e.planRef
    ] }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: [
        "Switch to ",
        qn(e.to)
      ] }),
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: [
        "Stay in ",
        qn(e.from)
      ] })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function Sy({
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
function Ay({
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
const Ty = [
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
function ki({
  question: e,
  chat: t,
  conversationId: n,
  onAnswered: r
}) {
  const [a, o] = x([]), [l, i] = x(""), [c, d] = x(!1), [h, m] = x(null), [p, C] = x(e.rememberDecision === !0), [k, v] = x("user"), [I, g] = x(""), w = (A) => {
    o((T) => e.multiSelect ? T.includes(A) ? T.filter((M) => M !== A) : [...T, A] : T.includes(A) ? [] : [A]);
  }, y = a.length > 0 || l.trim().length > 0, _ = async () => {
    if (y) {
      d(!0), m(null);
      try {
        const A = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: l.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: p, scope: k, why: I.trim() || null } } : {}
        });
        if (A && typeof A == "object" && "ok" in A && A.ok === !1) {
          m(A.message || "Failed to send answer");
          return;
        }
        r == null || r();
      } catch (A) {
        m(A instanceof Error ? A.message : String(A));
      } finally {
        d(!1);
      }
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card nexus-ask-choice", role: "region", "aria-label": "Agent question", children: [
    /* @__PURE__ */ s("strong", { children: e.question }),
    e.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.summary }) : null,
    /* @__PURE__ */ s("div", { className: "nexus-ask-choice__options", children: e.options.map((A) => /* @__PURE__ */ u("label", { className: "nexus-ask-choice__option", children: [
      /* @__PURE__ */ s(
        "input",
        {
          type: e.multiSelect ? "checkbox" : "radio",
          name: `ask-${e.questionId}`,
          checked: a.includes(A.id),
          disabled: c,
          onChange: () => w(A.id)
        }
      ),
      " ",
      A.label,
      A.recommended ? /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: " (recommended)" }) : null,
      A.description ? /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        " — ",
        A.description
      ] }) : null
    ] }, A.id)) }),
    /* @__PURE__ */ s(
      "input",
      {
        className: "nexus-ask-choice__custom",
        type: "text",
        placeholder: "Or type your own answer…",
        "aria-label": "Type your own answer",
        value: l,
        disabled: c,
        onChange: (A) => i(A.target.value)
      }
    ),
    e.rememberDecision ? /* @__PURE__ */ u("div", { className: "nexus-ask-choice__persist", role: "group", "aria-label": "Remember this decision", children: [
      /* @__PURE__ */ u("label", { className: "nexus-ask-choice__persist-toggle", children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "checkbox",
            checked: p,
            disabled: c,
            onChange: (A) => C(A.target.checked)
          }
        ),
        " ",
        "Remember this decision"
      ] }),
      p ? /* @__PURE__ */ u("div", { className: "nexus-ask-choice__persist-details", children: [
        /* @__PURE__ */ u("label", { className: "nexus-ask-choice__persist-scope", children: [
          "Store it for:",
          " ",
          /* @__PURE__ */ s(
            "select",
            {
              value: k,
              disabled: c,
              onChange: (A) => v(A.target.value),
              children: Ty.map((A) => /* @__PURE__ */ s("option", { value: A.id, children: A.label }, A.id))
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
            value: I,
            disabled: c,
            onChange: (A) => g(A.target.value)
          }
        )
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ s("div", { className: "nexus-chat__grant-actions", children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__btn--primary",
        disabled: c || !y,
        onClick: () => void _(),
        children: "Send"
      }
    ) }),
    h ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: h }) : null
  ] });
}
function wi({
  plan: e
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__plan-card", role: "region", "aria-label": "Active plan", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__plan-head", children: [
      /* @__PURE__ */ s("strong", { children: e.title }),
      /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        e.status || "active",
        " · ",
        Gd(e.todos).label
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
function Ni({
  request: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = x(null), [o, l] = x(!1), i = async (c) => {
    l(!0), a(null);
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
      l(!1);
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
          onClick: () => void i(!0),
          children: "Grant"
        }
      ),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: () => void i(!1), children: "Deny" })
    ] }),
    r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : null
  ] });
}
function Ci(e) {
  var a, o;
  if (!e || typeof e != "object") return !1;
  const t = e;
  if ([t.code, t.kind, (a = t.error) == null ? void 0 : a.code, ...(t.errorObjects || []).map((l) => l == null ? void 0 : l.code)].some((l) => l === "APP_ACCESS_FORBIDDEN" || l === "APP_COMMAND_FORBIDDEN")) return !0;
  const r = [t.message, (o = t.error) == null ? void 0 : o.message, ...(t.errorObjects || []).map((l) => l == null ? void 0 : l.message)].filter(Boolean).join(" ");
  return /APP_ACCESS_FORBIDDEN|not available to app identities|OAuth2 app grant/i.test(r);
}
function Ii(e) {
  const { grantId: t, decision: n, selectedScope: r = null, transport: a = "command" } = e, o = n !== "deny_once" && r ? { scope: r } : {};
  return a === "client-tool-result" ? {
    command: "anx.communicate.client-tool.result",
    payload: { result: { approved: n === "allow_once" || n === "allow_always", decision: n, grantId: t, ...o } }
  } : {
    command: "anx.security.data-access.respond",
    payload: { grantId: t, decision: n, ...o }
  };
}
function Si({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  dataAccessTransport: a = "command",
  onResponded: o,
  onSca: l
}) {
  var v;
  const [i, c] = x(null), [d, h] = x(!1), [m, p] = x(
    (v = e.scopeChoices) != null && v[0] ? `${e.scopeChoices[0].kind}:${e.scopeChoices[0].id}` : ""
  ), C = async (I, g) => {
    var A;
    const y = Ii({
      grantId: e.grantId,
      decision: I,
      selectedScope: g,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const T = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: y
      });
      if (T.ok) {
        o();
        return;
      }
      c(T.message || "Failed to record decision");
      return;
    }
    const _ = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: y
    }));
    if (_ && _.ok === !1) {
      c(((A = _.error) == null ? void 0 : A.message) || _.message || "Failed to record decision");
      return;
    }
    o();
  }, k = async (I) => {
    var y;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    h(!0), c(null);
    const g = (e.scopeChoices || []).find((_) => `${_.kind}:${_.id}` === m), w = g && !g.isLeaf ? { kind: g.kind, id: g.id } : null;
    try {
      if (a === "client-tool-result") {
        await C(I, w);
        return;
      }
      if (!(t != null && t.send)) {
        o();
        return;
      }
      const _ = Ii({
        grantId: e.grantId,
        decision: I,
        selectedScope: w,
        transport: "command"
      }), A = await t.send(_.command, _.payload);
      if ((A == null ? void 0 : A.kind) === "sca_required" || (A == null ? void 0 : A.responseCode) === 202) {
        l == null || l({
          authRequestId: A.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((A == null ? void 0 : A.ok) === !1) {
        if (Ci(A)) {
          await C(I, w);
          return;
        }
        c(((y = A.error) == null ? void 0 : y.message) || A.message || "Failed to record decision");
        return;
      }
      o();
    } catch (_) {
      if (Ci(_))
        try {
          await C(
            I,
            g && !g.isLeaf ? { kind: g.kind, id: g.id } : null
          );
          return;
        } catch (A) {
          c(A instanceof Error ? A.message : String(A));
          return;
        }
      c(_ instanceof Error ? _.message : String(_));
    } finally {
      h(!1);
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Data access approval", children: [
    /* @__PURE__ */ s("strong", { children: "Data access required" }),
    /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.message }),
    (e.scopeChoices || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__grant-scopes", children: (e.scopeChoices || []).map((I) => {
      const g = `${I.kind}:${I.id}`;
      return /* @__PURE__ */ u("label", { children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "radio",
            name: "data-access-scope",
            checked: m === g,
            onChange: () => p(g)
          }
        ),
        " ",
        I.label
      ] }, g);
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void k("allow_once"), children: "Once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void k("allow_always"), children: "Always" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void k("deny_once"), children: "Deny once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void k("deny_always"), children: "Never" })
    ] }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: i }) : null
  ] });
}
function Ey(e) {
  return [...e.commandNames || [], ...e.command ? [e.command] : []].filter((t, n, r) => t.trim() && r.indexOf(t) === n).slice(0, 6);
}
function Ai(e) {
  return !!(e.requiredOnboardingType && !e.onboardingSatisfied);
}
async function Ti(e, t, n) {
  var o, l, i, c, d, h, m;
  if (!(e != null && e.send)) return { kind: "ok" };
  const r = await e.send("anx.ai-agents.elevations.respond", {
    elevationId: t,
    decision: n
  });
  if ((r == null ? void 0 : r.kind) === "sca_required" || (r == null ? void 0 : r.responseCode) === 202)
    return { kind: "sca", authRequestId: r.authRequestId ?? null };
  if (!((r == null ? void 0 : r.ok) === !0 || (r == null ? void 0 : r.kind) === "ok" || (r == null ? void 0 : r.responseCode) === 200 || ((o = r == null ? void 0 : r.response) == null ? void 0 : o.responseCode) === 200)) {
    const p = ((l = r == null ? void 0 : r.error) == null ? void 0 : l.message) || ((c = (i = r == null ? void 0 : r.errorObjects) == null ? void 0 : i[0]) == null ? void 0 : c.message) || ((m = (h = (d = r == null ? void 0 : r.response) == null ? void 0 : d.errorObjects) == null ? void 0 : h[0]) == null ? void 0 : m.message) || (r == null ? void 0 : r.message) || "Failed to record decision";
    return n !== "deny" && /in status 'active'/.test(p) ? { kind: "ok" } : { kind: "error", message: p };
  }
  return { kind: "ok" };
}
async function Ei(e, t) {
  const n = String(t.callId || "").trim();
  return !(e != null && e.resumeClientTool) || !n ? { ok: !0 } : e.resumeClientTool({
    callId: n,
    conversationId: t.conversationId || void 0,
    result: { approved: t.decision !== "deny", decision: t.decision }
  });
}
function Oc({
  prompts: e,
  client: t,
  chat: n,
  conversationId: r,
  onChange: a,
  onSca: o
}) {
  const [l, i] = x(null), [c, d] = x(null), [h, m] = x(!1);
  if (!e.length) return null;
  const p = e.filter((g) => g.elevationId && !Ai(g)), C = async (g, w) => {
    const y = String(g.elevationId || "").trim();
    if (!y) {
      i("Missing elevationId");
      return;
    }
    d(y), i(null);
    try {
      const _ = await Ti(t, y, w);
      if (_.kind === "sca") {
        o == null || o({
          authRequestId: _.authRequestId,
          command: "anx.ai-agents.elevations.respond"
        });
        return;
      }
      if (_.kind === "error") {
        i(_.message);
        return;
      }
      a(e.filter((A) => A.elevationId !== y)), await Ei(n, {
        callId: g.callId,
        conversationId: g.conversationId ?? r,
        decision: w
      });
    } catch (_) {
      i(_ instanceof Error ? _.message : String(_));
    } finally {
      d(null);
    }
  }, k = async (g) => {
    if (!p.length) return;
    m(!0), i(null);
    const w = [...e], y = [], _ = /* @__PURE__ */ new Set();
    let A;
    try {
      for (const T of p) {
        const M = String(T.elevationId || "").trim();
        if (!M) continue;
        const D = await Ti(t, M, g);
        if (D.kind === "sca") {
          o == null || o({
            authRequestId: D.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (D.kind === "error") {
          y.push(`${T.pack || M}: ${D.message}`);
          continue;
        }
        const N = w.findIndex((P) => P.elevationId === M);
        N >= 0 && w.splice(N, 1);
        const S = String(T.callId || "").trim();
        S && (_.add(S), A = A ?? T.conversationId);
      }
      a(w), y.length && i(y[0]);
      for (const T of _)
        await Ei(n, {
          callId: T,
          conversationId: A ?? r,
          decision: g
        });
    } catch (T) {
      i(T instanceof Error ? T.message : String(T));
    } finally {
      m(!1);
    }
  }, v = h || c != null, I = e.length > 1;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-dock", role: "region", "aria-label": "Permission elevation", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__elevation-head", children: /* @__PURE__ */ s("strong", { children: I ? `Permissions needed (${e.length})` : "Permission needed" }) }),
    I && p.length > 1 ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          disabled: v,
          onClick: () => void k("deny"),
          children: "Deny all"
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: v,
          onClick: () => void k("allow_session"),
          children: "Allow all for conversation"
        }
      )
    ] }) : null,
    /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-items", children: e.map((g) => {
      const w = String(g.elevationId || ""), y = Ai(g), _ = Ey(g), A = c === w || h;
      return /* @__PURE__ */ u("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-item-head", children: [
          g.pack ? /* @__PURE__ */ s("span", { className: "nexus-chat__elevation-pack", children: g.pack }) : null,
          /* @__PURE__ */ s("p", { className: "nexus-chat__elevation-reason", children: g.reason || g.message || "This action needs your approval before the agent can continue." })
        ] }),
        _.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-commands", children: _.map((T) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ s("code", { children: T }) }, T)) }) : null,
        y ? /* @__PURE__ */ u("div", { className: "nexus-chat__error", children: [
          "Complete ",
          g.requiredOnboardingType,
          " onboarding before granting this permission."
        ] }) : /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: A,
              onClick: () => void C(g, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: A,
              onClick: () => void C(g, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: A,
              onClick: () => void C(g, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: A,
              onClick: () => void C(g, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        y ? null : /* @__PURE__ */ u("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ s("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, w || _[0] || g.pack || "elevation");
    }) }),
    l ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: My(l) }) : null
  ] });
}
function E_({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  onResponded: a,
  onSca: o
}) {
  return /* @__PURE__ */ s(
    Oc,
    {
      prompts: [e],
      client: t,
      chat: n,
      conversationId: r,
      onChange: (l) => {
        l.length || a();
      },
      onSca: o
    }
  );
}
function My(e) {
  return e === "COMMAND_NOT_ALLOWED" || e.includes("COMMAND_NOT_ALLOWED") ? "This app cannot record that decision yet." : /OAuth2 app grant|APP_COMMAND_FORBIDDEN/i.test(e) ? "Sign in again so this app can approve agent permissions." : e;
}
function Mi({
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
function Ry(e) {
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
function jc(e) {
  if (!Array.isArray(e) || !e.length) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (String(r.status || "").toLowerCase() !== "pending") continue;
    const a = Ry(r);
    !(a != null && a.elevationId) || n.has(a.elevationId) || (n.add(a.elevationId), t.push(a));
  }
  return t;
}
function M_(e) {
  return jc(e)[0] || null;
}
function Ri(e, t = {}) {
  const n = Array.isArray(e) ? e : [], r = t.conversationId || null, a = t.callId || null;
  return n.map((o) => ({
    ...o,
    conversationId: o.conversationId ?? r,
    callId: o.callId ?? a
  }));
}
function Py(e) {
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
  const r = { ...t, elevationId: n }, a = e.findIndex((l) => l.elevationId === n);
  if (a < 0) return [...e, r];
  const o = [...e];
  return o[a] = { ...o[a], ...r }, o;
}
function R_(e, t) {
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
const $i = Xs("nexus-chat-react");
function Ui(e) {
  if (!e || typeof e != "object") return [];
  const t = e, n = t.responseObject ?? t.data ?? t;
  if (Array.isArray(n)) return n;
  if (n && typeof n == "object") {
    const r = n.items || n.assets;
    if (Array.isArray(r)) return r;
  }
  return [];
}
function Ly(e) {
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
function $y({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: a }) {
  var q;
  const [o, l] = x([]), [i, c] = x("me"), [d, h] = x({ v: 1 }), [m, p] = x([]), [C, k] = x(null), [v, I] = x(null), [g, w] = x(null), [y, _] = x(!1), [A, T] = x(null), M = de(
    () => [{ kind: "me", id: "me", label: "Me" }, ...o],
    [o]
  ), D = ae(async () => {
    if (n != null && n.send)
      try {
        const L = await n.send("anx.ai-agents.virtual-employees.list", {}), j = Ui(L);
        l(
          j.map((z) => {
            if (!z || typeof z != "object") return null;
            const V = z, oe = String(V.id || V._id || V.virtualEmployeeId || "");
            if (!oe) return null;
            const U = String(V.displayName || V.name || oe);
            return { kind: "agent", id: oe, label: U };
          }).filter((z) => !!z)
        );
      } catch {
        l([]);
      }
  }, [n]), N = ae(async () => {
    if (n != null && n.send) {
      k(null);
      try {
        const L = await n.send("anx.inference.avatar-assets.list", {}), j = Ui(L).map(Ly).filter((V) => !!V), z = a || null;
        p(
          j.filter(
            (V) => V.visibility === "public" && V.validationStatus === "verified" ? !0 : z != null && V.ownerId === z
          )
        );
      } catch (L) {
        k(
          L instanceof Error ? L.message : "Avatar catalog unavailable (commands may not be deployed yet)."
        ), p([]);
      }
    }
  }, [n, a]);
  if (G(() => {
    e && (D(), N());
  }, [e, D, N]), G(() => {
    const L = $i.get(i) || { v: 1 };
    h(Lr(L, { v: 1 })), I(null), w(null);
  }, [i]), !e) return null;
  const S = (L) => {
    h((j) => Lr(j, { ...L, v: 1 }));
  }, P = async () => {
    if (d.vrmUrl && String(d.vrmUrl).startsWith("blob:")) {
      I("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    if (d.gestureManifestUrl && String(d.gestureManifestUrl).startsWith("blob:")) {
      I("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    _(!0), I(null), w(null);
    const L = { ...d, v: 1 };
    $i.set(i, L);
    const j = vl(L);
    try {
      if (!(n != null && n.send)) {
        w("Saved locally (no command client).");
        return;
      }
      if (i === "me") {
        const z = await n.send("anx.users.profile.update", {
          profile: j,
          ...j
        });
        if ((z == null ? void 0 : z.ok) === !1) {
          I(z.message || "Profile update failed");
          return;
        }
      } else {
        const z = await n.send("anx.ai-agents.virtual-employees.update", {
          id: i,
          employeeId: i,
          presence: j.presence,
          vrmUrl: j.vrmUrl,
          avatar3dUrl: j.avatar3dUrl,
          publicProfile: j
        });
        if ((z == null ? void 0 : z.ok) === !1) {
          I(z.message || "Agent update failed");
          return;
        }
      }
      w("Saved");
    } catch (z) {
      I(z instanceof Error ? z.message : String(z));
    } finally {
      _(!1);
    }
  }, R = async (L) => {
    if (!(!L || !(n != null && n.send))) {
      T(null), _(!0);
      try {
        const j = await L.arrayBuffer(), z = new Uint8Array(j);
        let V = "";
        for (let he = 0; he < z.length; he += 1) V += String.fromCharCode(z[he]);
        const oe = btoa(V), U = L.name.toLowerCase(), re = U.endsWith(".vrma") ? "vrma" : U.endsWith(".vrm") ? "vrm" : void 0, ce = await n.send("anx.inference.avatar-assets.upload", {
          filename: L.name,
          mimeType: L.type || "application/octet-stream",
          dataBase64: oe,
          visibility: "private",
          license: "owner",
          ...re ? { kind: re } : {}
        });
        if ((ce == null ? void 0 : ce.ok) === !1) {
          T(ce.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const fe = ce.responseObject || ce.data, te = fe && typeof fe.id == "string" ? fe.id : null;
        if (te) {
          const he = Li({
            id: te,
            url: fe == null ? void 0 : fe.url,
            kind: (fe == null ? void 0 : fe.kind) || re,
            validationStatus: (fe == null ? void 0 : fe.validationStatus) || "pending_admin"
          });
          he ? S(he) : T("Upload did not return a catalog URL.");
        } else
          T("Upload did not return a catalog asset id.");
        await N();
      } catch (j) {
        T(
          j instanceof Error ? j.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        _(!1);
      }
    }
  }, F = async (L, j) => {
    if (!(!(n != null && n.send) || !r)) {
      _(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: L,
          validationStatus: j
        }), await N();
      } catch (z) {
        k(z instanceof Error ? z.message : "set-validation failed");
      } finally {
        _(!1);
      }
    }
  };
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__config-sheet",
      role: "dialog",
      "aria-label": "Chat config",
      onClick: (L) => L.stopPropagation(),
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
              value: i,
              onChange: (L) => c(L.target.value),
              children: M.map((L) => /* @__PURE__ */ s("option", { value: L.id, children: L.label }, L.id))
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
              onChange: (L) => {
                const j = L.target.value || null;
                if (j != null && j.startsWith("blob:")) {
                  T("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                S({
                  vrmUrl: j,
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
              onChange: (L) => {
                const j = L.target.value || null;
                if (j != null && j.startsWith("blob:")) {
                  T("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                S({
                  gestureManifestUrl: j,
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
              onChange: (L) => S({ defaultMood: L.target.value || null })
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
              onChange: (L) => S({ voiceId: L.target.value || null, fishVoiceId: L.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__config-field nexus-chat__config-check", children: [
          /* @__PURE__ */ s(
            "input",
            {
              type: "checkbox",
              checked: ((q = d.settings) == null ? void 0 : q.lip_sync_enabled) !== !1,
              onChange: (L) => S({ settings: { ...d.settings, lip_sync_enabled: L.target.checked } })
            }
          ),
          "Lip-sync enabled"
        ] }),
        /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
          /* @__PURE__ */ s("h4", { children: "Avatar catalog" }),
          C ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: C }) : null,
          /* @__PURE__ */ s(
            "input",
            {
              type: "file",
              accept: ".vrm,.vrma,model/*,*/*",
              disabled: y || !n,
              onChange: (L) => {
                var j;
                return void R(((j = L.target.files) == null ? void 0 : j[0]) || null);
              }
            }
          ),
          A ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: A }) : null,
          /* @__PURE__ */ s("ul", { className: "nexus-chat__asset-list", children: m.map((L) => {
            var j, z;
            return /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !L.url || L.url.startsWith("blob:"),
                  onClick: () => {
                    const V = Li(L);
                    V && S(V);
                  },
                  children: "Use"
                }
              ),
              Em(L) && L.url && !L.url.startsWith("blob:") ? /* @__PURE__ */ s(
                Ot,
                {
                  src: L.url,
                  assetId: L.id,
                  alt: "",
                  className: "nexus-chat__asset-thumb",
                  style: { width: 40, height: 40, objectFit: "cover", borderRadius: 6 }
                }
              ) : null,
              /* @__PURE__ */ u("div", { children: [
                /* @__PURE__ */ u("div", { children: [
                  L.kind || "asset",
                  " · ",
                  L.validationStatus || "—",
                  " · ",
                  L.visibility || "—"
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "owner ",
                  L.ownerId || "—",
                  " · license ",
                  L.license || "—"
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "clamav: ",
                  ((j = L.details) == null ? void 0 : j.clamav) == null ? "—" : JSON.stringify(L.details.clamav)
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "aiReview: ",
                  ((z = L.details) == null ? void 0 : z.aiReview) == null ? "null" : JSON.stringify(L.details.aiReview)
                ] })
              ] }),
              r ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: y,
                    onClick: () => void F(L.id, "verified"),
                    children: "Verify"
                  }
                ),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: y,
                    onClick: () => void F(L.id, "rejected"),
                    children: "Reject"
                  }
                )
              ] }) : null
            ] }, L.id);
          }) })
        ] }),
        /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            disabled: y,
            onClick: () => void P(),
            children: "Save presence"
          }
        ) }),
        v ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: v }) : null,
        g ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: g }) : null
      ]
    }
  ) });
}
function Uy({
  conversationId: e,
  title: t,
  store: n = Bt
}) {
  const r = Fr(e, n), a = r.speaking, o = r.autoVoice;
  if (!o && !a) return null;
  const l = a ? "Agent is speaking — click to stop" : o ? "Auto voice is on — click to turn off" : "Auto voice is off — click to turn on";
  return /* @__PURE__ */ s(
    "button",
    {
      type: "button",
      className: `nexus-chat__voice-icon${a ? " is-speaking" : ""}${o ? " is-on" : ""}`,
      title: t ?? l,
      "aria-label": l,
      "aria-pressed": o,
      onClick: (i) => {
        if (i.stopPropagation(), a) {
          n.cancelSpeech(e);
          return;
        }
        n.setAutoVoice(e, !o);
      },
      children: /* @__PURE__ */ s("span", { "aria-hidden": !0, children: a ? "🔊" : o ? "🔉" : "🔇" })
    }
  );
}
const Dy = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function By(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const Di = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function Oy(e, t) {
  const n = String(t.virtualEmployeeId || "").trim(), r = String(t.agentId || "").trim();
  let a = null;
  for (const o of e) {
    const l = n && String(o.virtualEmployeeId || "").trim() === n, i = r && String(o.agentId || "").trim() === r;
    !l && !i || (!a || o.updatedAt > a.updatedAt) && (a = o);
  }
  return a;
}
function jy(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function Bi(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return uc(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const qc = "anx-chat-session-list:latest-only";
function qy(e = !1) {
  try {
    const t = localStorage.getItem(qc);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function Fy(e) {
  try {
    localStorage.setItem(qc, e ? "1" : "0");
  } catch {
  }
}
function Oi(e) {
  const [t, n] = x("all"), [r, a] = x(""), [o, l] = x(!1), [i, c] = x(!1), [d, h] = x(() => qy(!1)), [m, p] = x({}), [C, k] = x(null), v = X(null), g = e.identities.filter((S) => !e.hiddenKeys.includes(S.key)).length > 1, w = de(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), y = (S) => {
    if (!S) return null;
    const P = e.identities.find((R) => R.orgId === S);
    return (P == null ? void 0 : P.label) || null;
  }, _ = de(() => {
    const S = Di.find((P) => P.id === t);
    return S ? `Filter: ${S.label}` : "Filter";
  }, [t]), { rows: A, nestedByParent: T } = de(() => {
    const S = r.trim().toLowerCase(), { parents: P, children: R } = Rp(e.rows), F = /* @__PURE__ */ new Map();
    for (const L of P) {
      const j = Mp(L, e.rows, {
        parentFocused: L.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      j.length && F.set(L.conversationId, j);
    }
    let q = [...P, ...R].filter((L) => wp(L, t)).filter((L) => !S || `${L.title} ${L.summary} ${L.agentName || ""}`.toLowerCase().includes(S) ? !0 : En(L) ? !1 : (F.get(L.conversationId) || []).some(
      (z) => `${z.title} ${z.summary}`.toLowerCase().includes(S)
    )).sort((L, j) => j.updatedAt - L.updatedAt);
    return d && (q = Pp(q, { isActive: (L) => L.id === e.activeRowId })), { rows: q, nestedByParent: F };
  }, [e.rows, e.activeRowId, t, r, d]), M = () => {
    l(!1), c(!1), k(null);
  };
  G(() => {
    const S = (P) => {
      const R = v.current;
      R && P.target instanceof Node && R.contains(P.target) || (M(), p((F) => Object.values(F).some(Boolean) ? {} : F));
    };
    return document.addEventListener("pointerdown", S, !0), () => document.removeEventListener("pointerdown", S, !0);
  }, []);
  const D = () => {
    h((S) => (Fy(!S), !S));
  }, N = (S, P) => {
    P.preventDefault(), P.stopPropagation(), l(!1), c(!1), k({ row: S, x: P.clientX || 0, y: P.clientY || 0 });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__inbox", ref: v, children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ u("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ s("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ s(wf, { className: "nexus-chat__session-search-icon", size: 14 }),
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
      /* @__PURE__ */ u("div", { className: "nexus-chat__session-menu", children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: `nexus-chat__session-icon-btn${o || t !== "all" ? " is-active" : ""}`,
            title: _,
            "aria-label": _,
            "aria-haspopup": "listbox",
            "aria-expanded": o,
            onClick: (S) => {
              S.stopPropagation(), c(!1), l((P) => !P);
            },
            children: /* @__PURE__ */ s(xf, { size: 14 })
          }
        ),
        o ? /* @__PURE__ */ s("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: Di.map((S) => /* @__PURE__ */ s(
          "li",
          {
            role: "option",
            "aria-selected": t === S.id,
            className: `nexus-chat__session-dropdown-item${t === S.id ? " is-active" : ""}`,
            onClick: (P) => {
              P.stopPropagation(), n(S.id), l(!1);
            },
            children: S.label
          },
          S.id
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
            "aria-expanded": i,
            onClick: (S) => {
              S.stopPropagation(), l(!1), c((P) => !P);
            },
            children: /* @__PURE__ */ s(kf, { size: 15 })
          }
        ),
        i ? /* @__PURE__ */ u(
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
                    var P;
                    S.stopPropagation(), c(!1), (P = e.onNewConversation) == null || P.call(e, "new-agent");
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
                    var P;
                    S.stopPropagation(), c(!1), (P = e.onNewConversation) == null || P.call(e, "new-dm");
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
                    var P;
                    S.stopPropagation(), c(!1), (P = e.onNewConversation) == null || P.call(e, "new-group");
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
      const P = e.hiddenKeys.includes(S.key), R = $p(S, e.identityStatus), F = uc(R), q = jy(S);
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${S.orgId ? "" : " nexus-chat__identity-chip--private"}${P ? " is-hidden" : ""}${F ? " is-error" : ""}`,
          title: Bi(S, P, R),
          "aria-label": Bi(S, P, R),
          "aria-pressed": !P,
          onClick: (L) => {
            L.stopPropagation(), e.onToggleIdentity(S.key);
          },
          children: q ? /* @__PURE__ */ s(
            Ot,
            {
              src: q,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: Zt(S.label) })
            }
          ) : /* @__PURE__ */ s("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: Zt(S.label) }) })
        },
        S.key
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-quickbar", children: [
      /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: `nexus-chat__session-archive${e.archivedActive ? " is-active" : ""}`,
          onClick: (S) => {
            var P;
            S.stopPropagation(), (P = e.onOpenArchived) == null || P.call(e);
          },
          children: [
            /* @__PURE__ */ s(Cf, { size: 12 }),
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
          onClick: (S) => {
            S.stopPropagation(), D();
          },
          children: "Latest"
        }
      )
    ] }),
    e.appAgents && e.appAgents.length ? /* @__PURE__ */ u("div", { className: "nexus-chat__app-agents", role: "list", "aria-label": "App's agents", children: [
      /* @__PURE__ */ s("div", { className: "nexus-chat__app-agents-title", children: "App's agents" }),
      e.appAgents.map((S) => {
        const P = Oy(e.rows, S), R = S.displayName || (P == null ? void 0 : P.agentName) || "Agent", F = S.avatarUrl || (P == null ? void 0 : P.avatarUrl) || "";
        return /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            role: "listitem",
            className: "nexus-chat__app-agent-row",
            onClick: (q) => {
              var L;
              q.stopPropagation(), (L = e.onOpenAppAgent) == null || L.call(e, S, P);
            },
            children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__app-agent-avatar", children: F ? /* @__PURE__ */ s(
                Ot,
                {
                  src: F,
                  alt: "",
                  fallback: Zt(R)
                }
              ) : /* @__PURE__ */ s("span", { className: "nexus-chat__session-initials", children: Zt(R) }) }),
              /* @__PURE__ */ u("span", { className: "nexus-chat__app-agent-body", children: [
                /* @__PURE__ */ s("span", { className: "nexus-chat__app-agent-name", children: R }),
                /* @__PURE__ */ s("span", { className: "nexus-chat__app-agent-hint", children: P ? "Open latest" : "Start chat" })
              ] })
            ]
          },
          S.virtualEmployeeId
        );
      })
    ] }) : null,
    e.error ? /* @__PURE__ */ u("div", { className: "nexus-chat__banner", role: "alert", children: [
      /* @__PURE__ */ s("span", { children: e.error }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: e.onRetry, children: "Retry" })
    ] }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__inbox-list", role: "list", children: [
      e.loading && !A.length ? [0, 1, 2, 3].map((S) => /* @__PURE__ */ s("div", { className: "nexus-chat__skeleton" }, S)) : null,
      !e.loading && !A.length ? /* @__PURE__ */ s("p", { className: "nexus-chat__empty", children: "No conversations yet. Start a chat with an agent." }) : null,
      A.map((S) => {
        var z;
        const P = Ys(S, e.highlightAgentId), R = Ep(S, y(S.orgId)), F = Ap(S, e.activityConnectionStatus || "disconnected"), q = T.get(S.conversationId) || [], L = !!m[S.conversationId], j = q.filter((V) => V.streaming).length;
        return /* @__PURE__ */ u(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === S.id ? " is-active" : ""}${P ? " nexus-chat__session-row--highlight" : ""}${L ? " is-nest-open" : ""}`,
            "aria-current": P ? "true" : void 0,
            onClick: () => e.onOpen(S),
            onContextMenu: (V) => N(S, V),
            children: [
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
                Fs(S, g) ? /* @__PURE__ */ s(
                  Ot,
                  {
                    src: Fs(S, g) || "",
                    alt: ((z = S.ownerAttribution) == null ? void 0 : z.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-face", children: S.avatarUrl ? /* @__PURE__ */ s(
                    Ot,
                    {
                      src: S.avatarUrl,
                      alt: "",
                      fallback: Zt(S.avatarName || S.title)
                    }
                  ) : /* @__PURE__ */ s("span", { className: "nexus-chat__session-initials", children: Zt(S.avatarName || S.title) }) }),
                  /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${F}`,
                      title: Tp(F),
                      "aria-hidden": "true"
                    }
                  ),
                  S.kind === "agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--ai", children: "AI" }) : S.kind === "group" || S.kind === "room" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--group", children: "G" }) : null
                ] })
              ] }),
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-body", children: [
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-top", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-title", children: S.title }),
                  w.has(S.conversationId) ? /* @__PURE__ */ s(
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
                  S.backgroundSubAgentCompleted && !q.length ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--done",
                      title: "Background subagent finished",
                      children: "Done"
                    }
                  ) : null,
                  S.unreadCount > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-unread", children: S.unreadCount }) : null,
                  /* @__PURE__ */ s(Uy, { conversationId: S.conversationId, title: `Voice: ${S.title}` })
                ] }),
                q.length || S.activeSubAgentCount || S.summary || R ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-subtitle", children: [
                  q.length ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${j ? " is-live" : ""}${L ? " is-open" : ""}`,
                      "aria-expanded": L,
                      title: j ? `${j} running · click to ${L ? "collapse" : "expand"}` : `Subagents · click to ${L ? "collapse" : "expand"}`,
                      onClick: (V) => {
                        V.stopPropagation(), p((oe) => oe[S.conversationId] ? {} : { [S.conversationId]: !0 });
                      },
                      children: [
                        j ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: j && j === q.length ? j === 1 ? "1 subagent" : `${j} subagents` : j ? `${j}/${q.length} subagents` : q.length === 1 ? "1 subagent" : `${q.length} subagents` }),
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: L ? "▾" : "▸" })
                      ]
                    }
                  ) : S.activeSubAgentCount ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: S.activeSubAgentCount === 1 ? "1 subagent" : `${S.activeSubAgentCount} subagents` })
                  ] }) : S.summary ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-subtitle-text", children: S.summary }) : null,
                  R && !q.length && !S.activeSubAgentCount ? /* @__PURE__ */ s("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${R.tone}`, children: R.text }) : null
                ] }) : null,
                L && q.length ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest", role: "list", onClick: (V) => V.stopPropagation(), children: q.map((V) => /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${V.id === e.activeRowId ? " is-active" : ""}${V.streaming ? " is-live" : ""}`,
                    title: V.title,
                    onClick: (oe) => {
                      oe.stopPropagation(), e.onOpen(V);
                    },
                    children: [
                      /* @__PURE__ */ s(
                        "span",
                        {
                          className: `nexus-chat__session-nest-dot${V.streaming ? " is-live" : " is-done"}`,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-name", children: V.title }),
                      V.streaming ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-meta", children: "live" }) : V.unreadCount ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-meta is-unread", children: V.unreadCount }) : null
                    ]
                  },
                  V.id
                )) }) : null
              ] }),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__session-kebab",
                  title: "Actions",
                  "aria-label": `Actions for ${S.title}`,
                  onClick: (V) => N(S, V),
                  children: /* @__PURE__ */ s(Nf, { size: 14 })
                }
              )
            ]
          },
          S.id
        );
      })
    ] }),
    C ? /* @__PURE__ */ s(
      "div",
      {
        className: "nexus-chat__session-menu-root",
        role: "presentation",
        onClick: () => k(null),
        onContextMenu: (S) => {
          S.preventDefault(), k(null);
        },
        children: /* @__PURE__ */ s(
          "ul",
          {
            className: "nexus-chat__session-context",
            role: "menu",
            style: { top: C.y, left: C.x },
            children: By(C.row).map((S) => /* @__PURE__ */ s(
              "li",
              {
                role: "menuitem",
                onClick: (P) => {
                  var R;
                  P.stopPropagation(), k(null), (R = e.onRowAction) == null || R.call(e, S, C.row);
                },
                children: Dy[S]
              },
              S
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
function Wy(e, t) {
  const n = Array.isArray(e) ? e.filter(Boolean) : [];
  return t === "agent" ? n.filter((r) => r.type === "agent" || r.type === "asset_agent") : n.filter((r) => r.type === "user");
}
function qi(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => String(r.name || "").toLowerCase().includes(n)) : e;
}
function Fi(e) {
  return e.filter((t) => t.contacts.length);
}
function Hy(e, t, n = "general") {
  if (t !== "agent")
    return [{ id: "people", label: null, contacts: e }];
  const r = e.filter((d) => d.type === "agent"), a = e.filter((d) => d.type === "asset_agent"), o = r.filter((d) => !ji(d)), l = r.filter((d) => ji(d)), i = a.filter((d) => d.relation !== "operator"), c = a.filter((d) => d.relation === "operator");
  return Fi(n === "assets" ? [
    { id: "own_assets", label: "Own assets", contacts: i },
    { id: "other_assets", label: "Other assets", contacts: c }
  ] : [
    { id: "own_agents", label: "Own agents", contacts: o },
    { id: "org_agents", label: "Org agents", contacts: l },
    { id: "own_assets", label: "Own assets", contacts: i },
    { id: "other_assets", label: "Other assets", contacts: c }
  ]);
}
function zy(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const r of e) {
    const a = String((r == null ? void 0 : r.id) || "").trim();
    !a || t.has(a) || (t.add(a), n.push(r));
  }
  return n;
}
function wn(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Vy(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of [e.id, e.virtualEmployeeId, e.agentId, e.assetId]) {
    const r = wn(n);
    r && t.add(r);
  }
  for (const n of e.aliases || []) {
    const r = wn(n);
    r && t.add(r);
  }
  return Array.from(t);
}
function Ky(e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e.grants) {
    const c = wn(i == null ? void 0 : i.clientId);
    if (!c) continue;
    const d = wn(i.clientName) || c;
    t.has(c) || t.set(c, d);
  }
  const n = /* @__PURE__ */ new Map();
  for (const i of e.contacts)
    if (!(i.type !== "agent" && i.type !== "asset_agent"))
      for (const c of Vy(i))
        n.has(c) || n.set(c, i);
  const r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const i of e.installs) {
    if ((i == null ? void 0 : i.enabled) === !1) continue;
    const c = wn(i == null ? void 0 : i.oauthClientId);
    if (!c) continue;
    const d = i.target && typeof i.target == "object" ? i.target : {}, h = wn(d.veId);
    if (!h) continue;
    const m = n.get(h);
    if (!m) continue;
    let p = r.get(c);
    p || (p = [], r.set(c, p), a.set(c, /* @__PURE__ */ new Set()));
    const C = String(m.id || "").trim();
    !C || a.get(c).has(C) || (a.get(c).add(C), p.push(m));
  }
  const o = [], l = /* @__PURE__ */ new Set([...t.keys(), ...r.keys()]);
  for (const i of l)
    o.push({
      clientId: i,
      label: t.get(i) || i,
      agents: r.get(i) || []
    });
  return o.sort((i, c) => !!i.agents.length != !!c.agents.length ? i.agents.length ? -1 : 1 : i.label.localeCompare(c.label)), o;
}
function Gy(e) {
  return e.filter((t) => t.agents.length > 0).map((t) => ({ id: `app:${t.clientId}`, label: t.label, contacts: t.agents }));
}
function Wi(e, t = Date.now()) {
  const n = Math.max(0, t - (Number.isFinite(e) ? e : t)), r = Math.floor(n / 6e4);
  if (r < 1) return "just now";
  if (r < 60) return `${r}m ago`;
  const a = Math.floor(r / 60);
  if (a < 24) return `${a}h ago`;
  const o = Math.floor(a / 24);
  if (o < 7) return `${o}d ago`;
  const l = Math.floor(o / 7);
  if (l < 5) return `${l}w ago`;
  const i = Math.floor(o / 30);
  return i < 12 ? `${i}mo ago` : `${Math.floor(o / 365)}y ago`;
}
function Hi(e) {
  return e === "agent" ? "Message agent" : "Direct message";
}
function zi(e, t) {
  return e !== "agent" ? "Search people…" : t === "assets" ? "Search assets…" : t === "apps" ? "Search app agents…" : "Search agents and assets…";
}
function Yy(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : t === "apps" ? "No app agents found" : "No agents found";
}
function Jy(e) {
  return String(e.id || "").trim();
}
function Vi(e) {
  var k;
  const [t, n] = x(""), [r, a] = x(""), [o, l] = x("general"), [i, c] = x(!1);
  G(() => {
    e.open && (n(""), a(""), l("general"), c(!1));
  }, [e.open]), G(() => {
    if (!e.open) return;
    const v = (I) => {
      I.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", v), () => document.removeEventListener("keydown", v);
  }, [e.open, e.onClose]);
  const d = de(() => {
    if (e.mode === "agent" && o === "apps")
      return Gy(e.apps || []).map((I) => ({
        ...I,
        contacts: qi(I.contacts, t)
      }));
    const v = qi(
      zy(Wy(e.contacts, e.mode)),
      t
    );
    return Hy(v, e.mode, o);
  }, [e.contacts, e.mode, e.apps, o, t]), h = de(
    () => d.reduce((v, I) => v + I.contacts.length, 0),
    [d]
  ), m = de(
    () => new Set((e.resumableContactIds || []).map((v) => String(v || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  if (!e.open) return null;
  const p = e.mode === "agent", C = (v) => e.onSelect({
    contact: v,
    name: r.trim(),
    forceNew: p ? !0 : i
  });
  return /* @__PURE__ */ u("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": Hi(e.mode), children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__picker-backdrop", onClick: e.onClose }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ u("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ s("strong", { children: Hi(e.mode) }),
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
        p ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-tabs", role: "tablist", children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": o === "general",
              className: `nexus-chat__picker-tab${o === "general" ? " is-active" : ""}`,
              onClick: () => l("general"),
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
              onClick: () => l("assets"),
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
              onClick: () => l("apps"),
              children: "Apps"
            }
          )
        ] }) : null,
        e.mode === "dm" ? /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
          /* @__PURE__ */ s(
            "input",
            {
              type: "checkbox",
              checked: i,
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
            placeholder: zi(e.mode, o),
            "aria-label": zi(e.mode, o),
            onChange: (v) => n(v.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        (k = e.permissionDenied) != null && k.length && !h ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-permission", role: "status", children: [
          /* @__PURE__ */ u("p", { children: [
            "This app needs permission to list",
            " ",
            e.mode === "agent" ? "agents" : "people",
            ". Grant it in Nexus to start a conversation."
          ] }),
          e.onRequestPermissions ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: e.onRequestPermissions,
              disabled: e.requestingPermissions,
              children: e.requestingPermissions ? "Requesting…" : "Request access"
            }
          ) : null,
          e.permissionNotice ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-permission-note", children: e.permissionNotice }) : null
        ] }) : null,
        /* @__PURE__ */ u("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          d.map((v) => /* @__PURE__ */ u("li", { className: "nexus-chat__picker-group", children: [
            v.label ? /* @__PURE__ */ s("div", { className: "nexus-chat__picker-group-label", children: v.label }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__picker-group-list", children: v.contacts.map((I) => {
              var y;
              const g = Jy(I), w = p ? (y = e.lastByContactId) == null ? void 0 : y[g] : void 0;
              return /* @__PURE__ */ u("li", { className: "nexus-chat__picker-item", children: [
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": "false",
                    className: "nexus-chat__picker-row",
                    disabled: e.saving,
                    onClick: () => C(I),
                    children: [
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-avatar", children: I.avatarUrl ? /* @__PURE__ */ s(
                        Ot,
                        {
                          src: I.avatarUrl,
                          alt: "",
                          fallback: Zt(I.name)
                        }
                      ) : Zt(I.name) }),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-name", children: I.name }),
                      e.mode === "dm" && m.has(g) ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
                      I.type === "asset_agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Asset" }) : null
                    ]
                  }
                ),
                p ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-row-actions", children: [
                  w && e.onOpenLast ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__picker-row-action",
                      disabled: e.saving,
                      title: `Open the last conversation (${Wi(w.updatedAt)})`,
                      onClick: () => {
                        var _;
                        return (_ = e.onOpenLast) == null ? void 0 : _.call(e, I);
                      },
                      children: [
                        "Open last · ",
                        Wi(w.updatedAt)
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
                      onClick: () => C(I),
                      children: "New Chat"
                    }
                  )
                ] }) : null
              ] }, I.id);
            }) })
          ] }, v.id)),
          h ? null : /* @__PURE__ */ s("li", { className: "nexus-chat__picker-empty", children: Yy(e.mode, o) })
        ] })
      ] })
    ] })
  ] });
}
function Ms(e, t) {
  if (!e || typeof e != "object") return [];
  const n = e;
  if (n.ok === !1) return [];
  const r = n.data && typeof n.data == "object" ? n.data : n.responseObject && typeof n.responseObject == "object" ? n.responseObject : n;
  for (const a of t) {
    const o = r[a];
    if (Array.isArray(o))
      return o.filter((l) => !!l && typeof l == "object");
  }
  return [];
}
async function Xy(e, t) {
  const n = (l, i) => e.send(l, i).catch(() => null), [r, a, o] = await Promise.all([
    n("anx.oauth2.grants.list", { limit: 100 }),
    n("anx.oauth2.org.grants.list", { limit: 100 }),
    n("anx.ai-agents.app-installs.list", {})
  ]);
  return Ky({
    grants: [...Ms(r, ["items", "grants"]), ...Ms(a, ["items", "grants"])],
    installs: Ms(o, ["installs"]),
    contacts: t
  });
}
function pa(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function Qy(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: pa(t, n) };
  }).filter((t) => t.id);
}
function Zy(e) {
  return (e || []).filter((t) => t && t.type === "asset_agent").map((t) => {
    const n = String(t.assetId || ""), r = String(t.assetAgentKey || "");
    return {
      key: `asset_agent:${n}:${r}`,
      type: "asset_agent",
      id: n,
      assetAgentKey: r,
      label: pa(t, r || n)
    };
  }).filter((t) => t.id && t.assetAgentKey);
}
function ev(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: pa(t, t.id) })).filter((t) => t.id);
}
const qr = 30 * 24 * 3600, tv = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(qr), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function nv(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : qr;
}
function rv(e) {
  const [t, n] = x(""), [r, a] = x([]), [o, l] = x([]), [i, c] = x([]), [d, h] = x(String(qr));
  G(() => {
    e.open && (n(""), a([]), l([]), c([]), h(String(qr)));
  }, [e.open]), G(() => {
    if (!e.open) return;
    const g = (w) => {
      w.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", g), () => document.removeEventListener("keydown", g);
  }, [e.open, e.onCancel]);
  const m = de(() => Qy(e.contacts), [e.contacts]), p = de(() => Zy(e.contacts), [e.contacts]), C = de(() => ev(e.contacts), [e.contacts]), k = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const v = (g, w, y) => {
    w(g.includes(y) ? g.filter((_) => _ !== y) : [...g, y]);
  }, I = () => {
    if (!k) return;
    const g = [
      ...r.map((y) => m.find((_) => _.key === y)).filter((y) => !!y).map((y) => ({ type: "agent", id: y.id, displayName: y.label })),
      ...o.map((y) => p.find((_) => _.key === y)).filter((y) => !!y).map((y) => ({
        type: "asset_agent",
        id: y.id,
        assetAgentKey: y.assetAgentKey,
        displayName: y.label
      }))
    ], w = i.map((y) => C.find((_) => _.key === y)).filter((y) => !!y).map((y) => ({ type: "user", id: y.id, displayName: y.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: g,
      participants: w,
      messageTtlSeconds: nv(d),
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
      ] }) : /* @__PURE__ */ u(pt, { children: [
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
                g.key === "Enter" && (g.preventDefault(), I());
              }
            }
          )
        ] }),
        m.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: m.map((g) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: r.includes(g.key),
                onChange: () => v(r, a, g.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        p.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Asset agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: p.map((g) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: o.includes(g.key),
                onChange: () => v(o, l, g.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        C.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "People" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: C.map((g) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: i.includes(g.key),
                onChange: () => v(i, c, g.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        /* @__PURE__ */ u("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ s("span", { children: "Message retention" }),
          /* @__PURE__ */ s("select", { value: d, onChange: (g) => h(g.target.value), children: tv.map((g) => /* @__PURE__ */ s("option", { value: g.value, children: g.label }, g.value)) })
        ] }),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("div", { className: "nexus-chat__picker-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: e.saving, onClick: e.onCancel, children: "Cancel" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: !k,
              onClick: I,
              children: e.saving ? "Creating…" : "Create"
            }
          )
        ] })
      ] }) })
    ] })
  ] });
}
async function Ki(e, t, n) {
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
  const { conversationId: r } = await tn(e, t.id, t, { forceNew: !0 });
  return { conversationId: r, roomId: null };
}
const Fc = 25;
async function sv(e, t) {
  const n = String(t.id || "").trim();
  if (!n) return null;
  let r;
  try {
    r = await e.listRooms();
  } catch {
    return null;
  }
  const a = String(t.name || "").trim().toLowerCase(), o = r.filter((l) => String(l.type || "") === "dm").filter((l) => a ? (Array.isArray(l.participantNames) ? l.participantNames : []).some((c) => String(c || "").trim().toLowerCase() === a) : !0).slice(0, Fc);
  for (const l of o)
    try {
      const i = await e.getRoom(l.id);
      if (((i == null ? void 0 : i.participants) || []).some(
        (d) => String((d == null ? void 0 : d.id) || "").trim() === n
      )) return l.id;
    } catch {
    }
  return null;
}
async function av(e) {
  let t;
  try {
    t = await e.listRooms();
  } catch {
    return [];
  }
  const n = t.filter((a) => String(a.type || "") === "dm").slice(0, Fc), r = /* @__PURE__ */ new Set();
  for (const a of n)
    try {
      const o = await e.getRoom(a.id);
      for (const l of (o == null ? void 0 : o.participants) || []) {
        if ((l == null ? void 0 : l.type) !== "user") continue;
        const i = String(l.id || "").trim();
        i && r.add(i);
      }
    } catch {
    }
  return Array.from(r);
}
async function ov(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const o = await sv(e, t);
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
async function iv(e, t) {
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
const lv = 0.125, cv = -2, uv = 3, Wc = "anx-chat-text-scale-delta";
function Cn(e) {
  return Number.isFinite(e) ? Math.max(cv, Math.min(uv, Math.round(e))) : 0;
}
function dv(e) {
  return 1 + Cn(e) * lv;
}
function hv(e, t = "14px") {
  const n = Cn(e);
  return n === 0 ? null : `calc(${t} * ${dv(n)})`;
}
function mv(e = 0) {
  try {
    const t = localStorage.getItem(Wc);
    return t == null ? Cn(e) : Cn(Number(t));
  } catch {
    return Cn(e);
  }
}
function fv(e) {
  try {
    localStorage.setItem(Wc, String(Cn(e)));
  } catch {
  }
}
function pv(e, t) {
  if (!e) return;
  const n = hv(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function gv(e) {
  var i, c;
  const t = !!((c = (i = e.lockedAgent) == null ? void 0 : i.virtualEmployeeId) != null && c.trim()), n = Yd({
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
    highlightAgentId: Jd(e.highlightAgentId)
  };
}
function Gi({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const a = Xd({ runs: e, ledger: t });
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
function Yi({
  className: e,
  compact: t,
  ...n
}) {
  const r = _l(n);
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
          /* @__PURE__ */ s("div", { style: { display: "flex", flexWrap: "wrap", gap: 4 }, children: a.items.map((o, l) => /* @__PURE__ */ s(
            "span",
            {
              className: "nexus-chat__chip",
              style: { padding: "1px 6px" },
              children: o
            },
            `${a.key}:${l}`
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
function yv(e) {
  var r, a, o;
  const t = (a = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && a.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? eh(t, e.contactName) : ((o = e.contactName) == null ? void 0 : o.trim()) || "Nexus Chat",
    avatarUrl: Zd((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: Qd({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function vv(e) {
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
const Ji = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], _v = {
  identity: "Identity & persona",
  instructions: "Instructions & tool guidance",
  app_guidance: "App guidance",
  world_knowledge: "World knowledge",
  brain: "Custom brain",
  plan: "Active plan",
  page_context: "Page / session context",
  page_tools: "Page tools",
  workspace: "Workspace",
  entity_index: "Tracked entity index",
  objectives: "Agent objectives",
  work: "Assigned work",
  tools: "Tool schemas",
  tool_concepts: "Tool guidance concepts",
  lifecycle: "Conversation lifecycle",
  chat_history: "Chat history",
  tool_results: "Tool call payloads",
  compaction_summary: "Compaction summary"
};
function bv(e) {
  const t = _v[e];
  return t || e.replace(/_/g, " ").replace(/\b\w/g, (n) => n.toUpperCase());
}
function Xi(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? null : e;
}
function Qi(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function Hc(e) {
  const t = Xi(e.snapshot), r = (Array.isArray(t == null ? void 0 : t.categories) ? t.categories : []).map((h) => Xi(h)).filter((h) => !!h).map((h) => ({
    category: String(h.category || "other"),
    tokens: Qi(h.tokens) ?? 0,
    pct: Qi(h.pct) ?? 0
  })).filter((h) => h.tokens > 0 || h.pct > 0);
  let a = 25;
  const o = r.map((h, m) => {
    const p = Math.max(0, Math.min(100, Math.round(h.pct))), C = {
      category: h.category,
      label: bv(h.category),
      pct: p,
      color: Ji[m % Ji.length] || "#aaaaaa",
      offset: a
    };
    return a -= p, C;
  }), l = th({
    snapshot: t ?? null,
    tokensUsed: e.tokensUsed ?? null,
    maxContextTokens: e.maxContextTokens ?? null
  }), i = l.pct, c = l.label, d = (t == null ? void 0 : t.measured) !== !1 && Array.isArray(t == null ? void 0 : t.categories);
  return { pct: i, tokenLabel: c, slices: o, measured: d };
}
function Ks({ model: e }) {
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
function Zi({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, a] = x(!1), [o, l] = x(!1), [i, c] = x(null), d = e == null ? void 0 : e.usage, h = n ?? (e == null ? void 0 : e.conversationId) ?? null, m = !!(h && !(e != null && e.roomId) && (t != null && t.compactConversation)), p = Hc({
    snapshot: d == null ? void 0 : d.contextSnapshot,
    tokensUsed: d == null ? void 0 : d.tokensUsed,
    maxContextTokens: d == null ? void 0 : d.maxContextTokens
  }), C = Qs(d), k = () => {
    !h || !t || (l(!0), c(null), t.compactConversation({ conversationId: h }).catch((v) => c(v instanceof Error ? v.message : "Compact failed")).finally(() => l(!1)));
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__column-meters", children: [
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__meter",
        "data-nexus-context": "",
        "aria-label": `Context ${p.pct == null ? "—" : `${p.pct}%`}`,
        title: "Context usage and prompt-cache hit rate",
        onClick: () => a(!0),
        children: /* @__PURE__ */ s(Nn, { usage: d, compact: !0 })
      }
    ),
    r ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => a(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (v) => v.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => a(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Ks, { model: p }),
          p.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: p.slices.map((v) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: v.color } }),
              v.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              v.pct,
              "%"
            ] })
          ] }, v.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: p.tokenLabel }),
          C.hasAny ? /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(Nn, { usage: d }) }) : null,
          m ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: o,
              onClick: k,
              children: o ? "Compacting…" : "Compact"
            }
          ) }) : null,
          i ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: i }) : null
        ]
      }
    ) }) : null
  ] });
}
function zc({
  levels: e,
  value: t,
  onChange: n
}) {
  if (e && !e.length) return null;
  const r = jl(e), a = ql(t, e), o = Math.max(0, r.indexOf(a));
  return /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning-head", children: [
      /* @__PURE__ */ s("span", { children: "Reasoning" }),
      /* @__PURE__ */ s("span", { "data-nexus-reasoning": "", children: Mr(a) })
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
        "aria-valuetext": Mr(a),
        "data-nexus-reasoning": "",
        onChange: (l) => {
          const i = r[Number(l.target.value)];
          i && n(i);
        }
      }
    ),
    /* @__PURE__ */ s("div", { className: "nexus-chat__reasoning-stops", children: r.map((l) => /* @__PURE__ */ s("span", { className: l === a ? "is-active" : void 0, children: Mr(l) }, l)) })
  ] });
}
const el = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function Rs(e) {
  const t = e.trim();
  if (!t || el.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || el.test(r) ? null : r;
}
function xv(e) {
  const t = Rs(e.label || "");
  if (t) return t;
  const n = Rs(e.externalModelId || "");
  return n || Rs(e.id || "");
}
function kv(e) {
  const t = Yr(Jr(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function wv(e) {
  if (!e) return null;
  const t = {
    name: xv(e),
    author: kv(e),
    price: ma(e),
    intel: fa(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function Nv(e, t, n) {
  const r = String(t || "").trim();
  if (r) {
    const o = e.find((l) => l.id === r || l.modelRef === r);
    if (o) return o;
  }
  const a = String(n || "").trim().toLowerCase();
  return a && e.find((o) => {
    const l = [o.id, o.modelRef, o.externalModelId, o.label].map((i) => String(i || "").trim().toLowerCase()).filter(Boolean);
    return l.includes(a) ? !0 : l.some((i) => i.endsWith(`/${a}`) || a.endsWith(`/${i}`));
  }) || null;
}
function Cv(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function Iv(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function Sv({
  panel: e,
  models: t,
  modelsLoading: n,
  selectedModelId: r,
  onSelectModel: a,
  reasoningLevels: o,
  reasoningEffort: l,
  onReasoningEffort: i,
  unavailable: c,
  nexusLogin: d,
  variant: h = "bar",
  effectiveModel: m = null,
  modelsError: p = null,
  chat: C = null,
  conversationId: k = null
}) {
  const [v, I] = x(!1), [g, w] = x(!1), [y, _] = x(null), A = e == null ? void 0 : e.usage, T = k ?? (e == null ? void 0 : e.conversationId) ?? null, M = !!(T && !(e != null && e.roomId) && (C != null && C.compactConversation)), D = () => {
    !T || !C || (w(!0), _(null), C.compactConversation({ conversationId: T }).catch((q) => _(q instanceof Error ? q.message : "Compact failed")).finally(() => w(!1)));
  }, N = Hc({
    snapshot: A == null ? void 0 : A.contextSnapshot,
    tokensUsed: A == null ? void 0 : A.tokensUsed,
    maxContextTokens: A == null ? void 0 : A.maxContextTokens
  }), S = t.length ? wv(m ?? null) : null, P = Iv(N), R = Qs(A), F = Cv({
    modelsError: p,
    modelCount: t.length,
    loading: n
  });
  return h === "advanced" ? /* @__PURE__ */ u("details", { className: "nexus-chat__advanced", open: void 0, children: [
    /* @__PURE__ */ s("summary", { children: "Advanced" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__advanced-body", children: [
      c ? d : null,
      /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(
        Or,
        {
          models: t,
          value: r,
          loading: n,
          onChange: a
        }
      ) }),
      /* @__PURE__ */ s(
        zc,
        {
          levels: o,
          value: l,
          onChange: i
        }
      ),
      F ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: p ? "alert" : void 0, children: F }) : null,
      S ? /* @__PURE__ */ u("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        S.name ? /* @__PURE__ */ s("strong", { children: S.name }) : null,
        S.author ? /* @__PURE__ */ s("span", { children: S.author }) : null,
        S.price ? /* @__PURE__ */ s("span", { title: "Catalog price", children: S.price }) : null,
        S.intel ? /* @__PURE__ */ s("span", { title: "Intelligence score", children: S.intel }) : null
      ] }) : null,
      P ? /* @__PURE__ */ u("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ s(Ks, { model: N }),
        N.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: N.slices.map((q) => /* @__PURE__ */ u("li", { children: [
          /* @__PURE__ */ u("span", { children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: q.color } }),
            q.label
          ] }),
          /* @__PURE__ */ u("span", { children: [
            q.pct,
            "%"
          ] })
        ] }, q.category)) }) : N.tokenLabel && N.tokenLabel !== "—" ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: N.tokenLabel }) : null
      ] }) : null,
      R.hasAny ? /* @__PURE__ */ s("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ s(Nn, { usage: A }) }) : null
    ] })
  ] }) : c ? d ? /* @__PURE__ */ s("div", { className: "nexus-chat__usage", "data-nexus-surface": "nexus-login", children: d }) : null : /* @__PURE__ */ u("div", { className: "nexus-chat__usage", children: [
    /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(Or, { models: t, value: r, loading: n, onChange: a }) }),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__usage-bars-btn",
        "data-nexus-context": "",
        title: "Context usage and prompt-cache hit rate",
        onClick: () => I(!0),
        children: /* @__PURE__ */ s(Nn, { usage: A, compact: !0 })
      }
    ),
    v ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => I(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (q) => q.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => I(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Ks, { model: N }),
          N.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: N.slices.map((q) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: q.color } }),
              q.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              q.pct,
              "%"
            ] })
          ] }, q.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: N.tokenLabel }),
          /* @__PURE__ */ s(Nn, { usage: A }),
          M ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: g,
              onClick: D,
              children: g ? "Compacting…" : "Compact"
            }
          ) }) : null,
          y ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: y }) : null
        ]
      }
    ) }) : null
  ] });
}
function Av(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function Tv(e) {
  var i, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((d) => d.token && !t.has(d.key)), r = ((c = (i = e.lockedAgent) == null ? void 0 : i.virtualEmployeeId) == null ? void 0 : c.trim()) || "", a = e.status || "active", o = [], l = [];
  return await Promise.all(
    n.map(async (d) => {
      try {
        const h = Av(
          await e.send(d, "anx.communicate.conversations.list", { limit: 50, status: a })
        ), m = xp(h, ["conversations", "items", "rows"]);
        for (const p of m) {
          if (!p || typeof p != "object") continue;
          const C = cc(p, {
            key: d.key,
            label: d.label,
            logo: Lp(d),
            orgId: d.orgId
          });
          C && (r && !dc([C], r).length || l.push(C));
        }
      } catch (h) {
        o.push(`${d.label}: ${h instanceof Error ? h.message : "Could not load conversations"}`);
      }
    })
  ), { rows: mc(l), errors: o };
}
function Ev(e) {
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
function Mv(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  return t.data && typeof t.data == "object" ? t.data : t.responseObject && typeof t.responseObject == "object" ? t.responseObject : t;
}
function tl(e) {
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
function Rv(e) {
  return Array.isArray(e.messages) ? e.messages : Array.isArray(e.turns) ? e.turns : [];
}
async function nl(e) {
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
    return t.rehydrateTurns(tl(a), { conversationId: r, detachStream: !0 }), { turnCount: a.length, via: "list" };
  if (n && e.expectsContent)
    try {
      const o = await n.send("anx.communicate.conversations.get", { conversationId: r });
      if (!(o && typeof o == "object" && "ok" in o && o.ok === !1)) {
        const i = Rv(Mv(o));
        if (i.length)
          return t.rehydrateTurns(tl(i), { conversationId: r, detachStream: !0 }), { turnCount: i.length, via: "get" };
      }
    } catch {
    }
  return t.rehydrateTurns([], { conversationId: r, detachStream: !0 }), { turnCount: 0, via: "none" };
}
function rl(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = t.details && typeof t.details == "object" ? t.details : {}, r = typeof t.grantId == "string" && t.grantId || typeof n.grantId == "string" && n.grantId || null, o = (t.resource && typeof t.resource == "object" ? t.resource : n.resource) || {}, l = Array.isArray(t.parents) ? t.parents : Array.isArray(n.parents) ? n.parents : [], i = [
    {
      kind: String(o.kind || "unknown"),
      id: String(o.id || ""),
      label: String(o.name || o.id || "This resource"),
      isLeaf: !0
    },
    ...l.filter((c) => !!c && typeof c == "object").map((c) => ({
      kind: String(c.kind || "unknown"),
      id: String(c.id || ""),
      label: String(c.name || `${c.kind} ${c.id}`),
      isLeaf: !1
    }))
  ].filter((c) => c.id);
  return !r && !i.length ? null : {
    grantId: r,
    message: String(t.message || t.reason || "Data access requires your approval."),
    access: typeof t.access == "string" ? t.access : void 0,
    scopeChoices: i,
    callId: typeof t.callId == "string" ? t.callId : null
  };
}
const Pv = [], Lv = [];
function Gs(e) {
  const t = e;
  if ((t == null ? void 0 : t.status) === 401) return !0;
  const n = String((t == null ? void 0 : t.code) || "").toUpperCase();
  if (n === "NEXUS_REAUTH_REQUIRED" || n === "NO_STORED_TOKENS" || n === "UNAUTHORIZED")
    return !0;
  const r = String((t == null ? void 0 : t.message) || "").toLowerCase();
  return r.includes("nexus session") || r.includes("sign in with nexus") || r.includes("login with nexus") || r.includes("connect nexus") || r.includes("nexus login") || r.includes("no nexus") || r.includes("not authenticated") || r.includes("unauthorized");
}
function $v(e) {
  if (!e || typeof e != "object" || !("ok" in e)) return !1;
  const t = e;
  return t.ok === !1 && Gs({ code: t.code, message: t.message });
}
function Uv({
  chat: e,
  createOptions: t,
  client: n,
  roomCrypto: r,
  theme: a,
  themeMode: o,
  slots: l,
  homeLayout: i,
  homeApplets: c,
  homeWidgets: d,
  homeCache: h,
  homePublicFilesBaseUrl: m,
  homePortalBaseUrl: p,
  onHomeOpenApps: C,
  notificationsEnabled: k,
  onToggleNotifications: v,
  onConfigureNotifications: I,
  onHomeOpenUrl: g,
  onHomeOpenWidget: w,
  onHomeActionPerformed: y,
  openFileRequest: _,
  onHomeInstallApp: A,
  onHomeGrant: T,
  features: M,
  collapsed: D,
  className: N,
  layout: S = "app",
  onPostToHost: P,
  onInboxEvent: R,
  locale: F,
  isAdmin: q,
  currentUserId: L,
  identities: j = Pv,
  agentTarget: z = null,
  lockedAgent: V = null,
  highlightAgentId: oe = null,
  appAgents: U = Lv,
  conversationList: re,
  pageContext: ce = null,
  tools: fe,
  clientTools: te = null,
  pageTools: he = null,
  surfacePageTools: we = null,
  confirmSurfaceSave: Z,
  dataAccessTransport: it = "command",
  openQuestion: Ve = null,
  activePlan: Oe = null,
  onQuestionAnswered: ee,
  voiceInterruptPolicy: pe = "skip_current",
  voiceIdleTimeoutMs: Me,
  speakFallback: Ke = null,
  chunkingConfig: Ie = null,
  onError: ct,
  displayName: Pt,
  avatarUrl: gt,
  fallbackTransport: kt = null,
  nexusUnavailable: Se = !1,
  nexusLogin: De = null,
  nexusAuth: ut,
  modelPickerFilter: It,
  permissionSummary: Xe = null,
  workingOnLedger: Fe,
  onChatReady: Lt,
  grantUrl: dt,
  onOpenVoiceSettings: St,
  voiceCostMinor: He = null,
  voiceCostCurrency: Ae = null
}) {
  var fo, po, go, yo, vo, _o, bo, xo, ko, wo, No, Co, Io;
  const Q = X(null), ge = X(ct), be = X(() => {
  });
  ge.current = ct;
  const Re = X(Lt);
  Re.current = Lt;
  const Pe = X(null), je = X(""), ie = de(
    () => im(M),
    [
      M == null ? void 0 : M.contacts,
      M == null ? void 0 : M.groups,
      M == null ? void 0 : M.aiGroups,
      M == null ? void 0 : M.userDatabases,
      M == null ? void 0 : M.modelPicker,
      M == null ? void 0 : M.modelPricing,
      M == null ? void 0 : M.publicEdgeBadges,
      M == null ? void 0 : M.agentContextDetails,
      M == null ? void 0 : M.agentApprovals,
      M == null ? void 0 : M.encryptionModes,
      M == null ? void 0 : M.spendLimits,
      M == null ? void 0 : M.calls,
      M == null ? void 0 : M.adminPanels
    ]
  ), ye = X(kt);
  ye.current = kt;
  const qe = X(fe);
  qe.current = fe;
  const $t = X(te);
  $t.current = te;
  const At = X(he);
  At.current = he;
  const Qe = X(Z);
  Qe.current = Z;
  const [Ht, zt] = x(0), qt = X(null);
  qt.current || (qt.current = nh({
    confirmSave: (f) => {
      const b = Qe.current;
      return b ? b(f.label) : typeof window < "u" && typeof window.confirm == "function" ? window.confirm(`Save changes to “${f.label}”?`) : !0;
    }
  })), G(() => rh(() => zt((f) => f + 1)), []);
  const Ut = X(It);
  Ut.current = It;
  const Le = de(() => {
    const f = V ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!f) return null;
    const b = gt !== void 0 ? gt || void 0 : f.avatarUrl;
    return sh({
      ...f,
      displayName: Pt || f.displayName,
      avatarUrl: b
    });
  }, [
    V == null ? void 0 : V.virtualEmployeeId,
    V == null ? void 0 : V.displayName,
    V == null ? void 0 : V.avatarUrl,
    (fo = t == null ? void 0 : t.lockedAgent) == null ? void 0 : fo.virtualEmployeeId,
    (po = t == null ? void 0 : t.lockedAgent) == null ? void 0 : po.displayName,
    (go = t == null ? void 0 : t.lockedAgent) == null ? void 0 : go.avatarUrl,
    e,
    Pt,
    gt
  ]), ve = de(
    () => gv({
      contacts: ie.contacts,
      groups: ie.groups,
      lockedAgent: Le,
      conversationList: re,
      highlightAgentId: oe
    }),
    [ie.contacts, ie.groups, Le, re, oe]
  ), Ze = X({}), W = X({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), E = de(() => {
    var $, Y;
    if (e) return e;
    const f = n || (t == null ? void 0 : t.client);
    if (!f)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const b = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (O) => {
        var J, le, Ne, Be;
        (le = (J = t == null ? void 0 : t.hooks) == null ? void 0 : J.onScaRequired) == null || le.call(J, O), (Be = (Ne = Ze.current).onScaRequired) == null || Be.call(Ne, O);
      },
      onDataAccessApproval: (O) => {
        var J, le, Ne, Be;
        (le = (J = t == null ? void 0 : t.hooks) == null ? void 0 : J.onDataAccessApproval) == null || le.call(J, O), (Be = (Ne = Ze.current).onDataAccessApproval) == null || Be.call(Ne, O);
      },
      onPermissionElevationRequired: (O) => {
        var J, le, Ne, Be;
        (le = (J = t == null ? void 0 : t.hooks) == null ? void 0 : J.onPermissionElevationRequired) == null || le.call(J, O), (Be = (Ne = Ze.current).onPermissionElevationRequired) == null || Be.call(Ne, O);
      },
      onClientToolRequest: async (O) => {
        var J, le, Ne, Be;
        await ((le = (J = t == null ? void 0 : t.hooks) == null ? void 0 : J.onClientToolRequest) == null ? void 0 : le.call(J, O)), await ((Be = (Ne = Ze.current).onClientToolRequest) == null ? void 0 : Be.call(Ne, O));
      },
      onPendingPause: (O) => {
        var J, le, Ne, Be;
        (le = (J = t == null ? void 0 : t.hooks) == null ? void 0 : J.onPendingPause) == null || le.call(J, O), (Be = (Ne = Ze.current).onPendingPause) == null || Be.call(Ne, O);
      },
      onModeChanged: (O) => {
        var J, le, Ne, Be;
        (le = (J = t == null ? void 0 : t.hooks) == null ? void 0 : J.onModeChanged) == null || le.call(J, O), (Be = (Ne = Ze.current).onModeChanged) == null || Be.call(Ne, O);
      },
      onError: (O) => {
        var Be, kn, xr;
        (kn = (Be = t == null ? void 0 : t.hooks) == null ? void 0 : Be.onError) == null || kn.call(Be, O);
        const J = vv(O), le = W.current, Ne = vh({
          current: le.sessionError,
          message: J.message,
          code: J.code,
          presence: le.presence,
          nexusReplyDelivered: le.nexusReplyDelivered
        });
        le.sessionError = Ne, be.current(Ne), (xr = ge.current) == null || xr.call(ge, J);
      }
    };
    return ah({
      ...t,
      client: f,
      roomCrypto: r ?? (t == null ? void 0 : t.roomCrypto),
      hooks: b,
      features: { ...t == null ? void 0 : t.features, ...lm(ie) },
      lockedAgent: Le ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: kt,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: ($ = qe.current) != null && $.length ? qe.current : t == null ? void 0 : t.tools,
      clientTools: (Y = $t.current) != null && Y.length ? $t.current : t == null ? void 0 : t.clientTools,
      pageTools: At.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, ie, Le, kt, r]);
  G(() => {
    E.setHostPageContext(ce ?? null);
  }, [E, ce]), G(() => {
    var f;
    (f = Re.current) == null || f.call(Re, E);
  }, [E]), G(() => {
    Am(
      E,
      Cm(
        At.current ?? null,
        we,
        qt.current
      )
    );
  }, [E, he, we, Ht]), G(() => {
    Im(E, qe.current);
  }, [E, fe]), G(() => {
    Sm(E, $t.current);
  }, [E, te]);
  const B = n || (t == null ? void 0 : t.client), _e = X(E);
  _e.current = E;
  const ke = X(B);
  ke.current = B;
  const $e = X(null), [lt, et] = x(oh());
  G(() => {
    if (!B || !z) return;
    let f = !1;
    return ih(B).resolve(z).then(($) => {
      f || et((Y) => lh(Y, $.data));
    }).catch(($) => {
      const Y = $ && typeof $ == "object" && "code" in $ ? String($.code) : "", O = $ && typeof $ == "object" && "httpStatus" in $ ? Number($.httpStatus) : void 0, J = $ && typeof $ == "object" && "switchOffer" in $ ? $.switchOffer : null;
      f || et((le) => ch(le, { httpStatus: O, code: Y, switchOffer: J }));
    }), () => {
      f = !0;
    };
  }, [B, z]);
  const { state: ue, panel: K } = um(E), tt = ue.pendingPause ?? null, [nt, ht] = x("none"), [fn, rn] = x(!1), [Vt, sn] = x(!1), [pn, gn] = x(!1), [ga, an] = x(!1), [yn, wt] = x(!1), [H, ne] = x(null), [xe, Te] = x(!1), [mt, yt] = x(null), [ze, Tt] = x(null), [Gc, ya] = x([]), [Yc, va] = x([]), [Jc, _a] = x(null), [Vn, Kn] = x("chat"), [ba, xa] = x(!1), [on, Xc] = x(F || "en"), [Xr, Qc] = x(a), [Zc, ka] = x([]), [wa, Nt] = x(null), Na = ae(async () => {
    const f = ue.permissionDenied || [];
    if (!(!f.length || !B)) {
      Te(!0), yt(null);
      try {
        const b = await B.send("anx.permission-grants.requests.create", {
          items: f.map((le) => ({ kind: "command", commandName: le.command }))
        }), $ = (b == null ? void 0 : b.responseObject) || b, Y = typeof ($ == null ? void 0 : $.approvalUrl) == "string" ? $.approvalUrl : "", O = String(p || "").replace(/\/+$/, ""), J = Y ? Y.startsWith("http") ? Y : `${O}${Y}` : "";
        yt(
          "Request sent. Approve it in Nexus, then sign in again to pick up the new permission."
        ), J && typeof window < "u" && window.open(J, "_blank", "noopener");
      } catch (b) {
        yt(b instanceof Error ? b.message : "Could not request access");
      } finally {
        Te(!1);
      }
    }
  }, [B, ue.permissionDenied, p]), [eu, Qr] = x(!1), Et = eu || (ut ? !ut.linked : !1), [Gn, Mn] = x([]), [Ca, Yn] = x(!1), [Jn, Ia] = x([]), [vn, _n] = x(null), [Ge, Sa] = x(null), [Rn, Aa] = x(!1), [Xn, tu] = x(() => mv(0)), [Kt, Zr] = x("background"), [nu, Ta] = x(!1), [Ye, es] = x([]), Ea = X([]);
  Ea.current = Ye;
  const [ts, Qn] = x(null), [ru, ns] = x(null), [su, Zn] = x([]), [Pn, rs] = x(!1), [ft, Gt] = x(null);
  G(() => {
    if (!ft || Ye.some((b) => b.id === ft)) return;
    const f = Ye.find((b) => b.modelRef === ft);
    f && Gt(f.id);
  }, [Ye, ft]);
  const [Ma, er] = x("xhigh"), [Ra, Pa] = x([]), [La, tr] = x(null), [au, Ln] = x(null), [ou, nr] = x(!1), [iu, Yt] = x(null), [lu, rr] = x(!1), [cu, $a] = x(!1), [sr, ss] = x(!1), [$n, bn] = x(!1), [Dt, Ua] = x(null), [Da, uu] = x(!0), [ar, or] = x(null), [ir, lr] = x(null), [Ba, Un] = x([]), [Oa, du] = x(
    null
  ), [Dn, ja] = x(null);
  be.current = ja;
  const qa = ae((f) => {
    if (Pe.current = f, !f || !je.current) return;
    const b = je.current;
    je.current = "", f(b);
  }, []), cr = ae((f) => {
    const b = Pe.current;
    if (b) {
      b(f);
      return;
    }
    je.current = El(je.current, f);
  }, []);
  G(() => uh((f) => {
    const b = dh(f);
    jo({
      chat: E,
      message: b,
      ensureChatRoute: () => Kn("chat"),
      applyDraft: cr
    });
  }), [cr, E]);
  const ln = (K == null ? void 0 : K.contactId) || ue.selectedAgentId, Ft = de(() => {
    const f = hc(Gn, ue.contacts);
    return ve.conversationList !== "drawer" || !Le ? f : dc(f, Le.virtualEmployeeId);
  }, [Gn, ue.contacts, ve.conversationList, Le]), We = Ft.find((f) => f.id === vn) || null, Fa = de(() => {
    var O;
    const f = /* @__PURE__ */ new Set(), b = (O = K == null ? void 0 : K.turns) != null && O.length ? K.turns : ue.turns;
    for (const J of b)
      for (const le of J.toolEvents || [])
        if (le.status === "needs_approval") {
          const Ne = String(J.conversationId || "");
          Ne && f.add(Ne);
        }
    const $ = (K == null ? void 0 : K.conversationId) || ue.conversationId || "";
    return f.size || !$ ? Array.from(f) : b.some(
      (J) => (J.toolEvents || []).some((le) => le.status === "needs_approval")
    ) ? [$] : [];
  }, [K == null ? void 0 : K.turns, K == null ? void 0 : K.conversationId, ue.turns, ue.conversationId]), ur = jn(ue.contacts, ln || (We == null ? void 0 : We.contactId) || "") || null, Ee = ur || (We ? {
    id: We.contactId || We.conversationId,
    name: We.title,
    type: We.kind === "agent" ? "agent" : We.kind === "human" ? "user" : "group",
    avatarUrl: We.avatarUrl,
    agentId: We.kind === "agent" ? We.contactId : null
  } : null), Wa = jn(ue.contacts, Jc || "") || null, me = (K == null ? void 0 : K.conversationId) || ue.conversationId, as = ie.homeDashboard !== !1 && S !== "column", hu = as && !D && !Et && (fn || !me && !Ge), os = X(null), mu = de(() => h || (t != null && t.cacheAdapter ? Uo(t.cacheAdapter) : (os.current || (os.current = Uo(new hh())), os.current)), [h, t == null ? void 0 : t.cacheAdapter]), vt = de(() => j.find((f) => f.key === (We == null ? void 0 : We.identityKey)) || j.find((f) => f.token) || null, [j, We == null ? void 0 : We.identityKey]), cn = de(
    () => {
      const f = (vt == null ? void 0 : vt.userId) || L || void 0, b = (vt == null ? void 0 : vt.orgId) || void 0;
      return {
        key: `${f || "anon"}:${b || "personal"}`,
        userId: f,
        orgId: b,
        locale: on
      };
    },
    [vt, L, on]
  ), fu = de(() => {
    const f = j.filter((b) => !!b.token).map((b) => ({
      key: b.key,
      label: b.label,
      userId: b.userId,
      orgId: b.orgId ?? void 0,
      role: b.role ?? void 0,
      kind: b.orgId ? "org" : "private",
      avatarUrl: b.orgLogo ?? b.avatarUrl ?? void 0
    }));
    return f.length ? f : [
      {
        key: cn.key,
        label: cn.orgId ? "Organisation" : "Private",
        userId: cn.userId,
        orgId: cn.orgId,
        kind: cn.orgId ? "org" : "private"
      }
    ];
  }, [j, cn]), pu = ae(
    async (f, b, $) => {
      const Y = B;
      if (!Y) throw new Error("The chat client is not connected");
      const O = j.find((J) => J.key === f);
      return O && Y.updateAuth && Y.updateAuth({
        identity: {
          token: O.token,
          userId: O.userId,
          orgId: O.orgId,
          role: O.role,
          deviceId: O.deviceId
        }
      }), Y.send(b, $);
    },
    [B, j]
  ), gu = de(() => {
    const f = B;
    return {
      async send(b, $, Y) {
        if (!f) throw new Error("The chat client is not connected");
        return vt && f.updateAuth && f.updateAuth({
          identity: {
            token: vt.token,
            userId: vt.userId,
            orgId: vt.orgId,
            role: vt.role,
            deviceId: vt.deviceId
          }
        }), f.send(b, $, Y);
      }
    };
  }, [B, vt]), Ha = (((yo = K == null ? void 0 : K.usage) == null ? void 0 : yo.displayCostMinor) ?? ((vo = K == null ? void 0 : K.usage) == null ? void 0 : vo.costCents) ?? 0) + (He ?? 0), za = Ha > 0 ? _c(
    Ha,
    ((_o = K == null ? void 0 : K.usage) == null ? void 0 : _o.displayCurrency) ?? Ae ?? null
  ) : null, dr = Fr(me), hr = dr.autoVoice, Va = de(() => {
    const f = me || "", b = f && Ft.find(($) => $.conversationId === f) || (We && (!f || We.conversationId === f) ? We : null);
    return b != null && b.ownerAttribution ? Fs(b, !1) : null;
  }, [We, me, Ft]), Ct = ue.history, Ka = ae(() => {
    E.loadOlderHistory({ conversationId: me || void 0 });
  }, [E, me]), Bn = de(() => {
    if (!Ge) return null;
    const f = !!Ge.contactId;
    return {
      id: Ge.contactId || Ge.conversationId || "",
      name: Ge.title,
      type: Ge.roomId ? "group" : f ? "agent" : "user",
      avatarUrl: Ge.avatarUrl,
      agentId: null
    };
  }, [Ge]), is = de(() => {
    if (!Ge) return !1;
    const f = (K == null ? void 0 : K.conversationId) || ue.conversationId || "", b = (K == null ? void 0 : K.roomId) || "";
    return !f && !b ? !1 : !!(Ge.conversationId && Ge.conversationId === f || Ge.roomId && Ge.roomId === b);
  }, [K == null ? void 0 : K.conversationId, K == null ? void 0 : K.roomId, Ge, ue.conversationId]), un = is ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...Bn, avatarUrl: (Bn == null ? void 0 : Bn.avatarUrl) || (Ee == null ? void 0 : Ee.avatarUrl) || null }
  ) : Ee || Bn;
  G(() => {
    if (!Ge) return;
    const f = (K == null ? void 0 : K.conversationId) || ue.conversationId || "", b = (K == null ? void 0 : K.roomId) || "";
    !f && !b || is || Ge.roomId && !f || Ge.conversationId && !b || Sa(null);
  }, [K == null ? void 0 : K.conversationId, K == null ? void 0 : K.roomId, is, Ge, ue.conversationId]);
  const Ga = de(() => {
    var f;
    return vn || (me ? ((f = Ft.find((b) => b.conversationId === me)) == null ? void 0 : f.id) ?? null : null);
  }, [vn, me, Ft]), rt = yv({
    lockedAgent: Le,
    contactName: Pt || (un == null ? void 0 : un.name),
    contactSelected: !!un,
    serverAvatarUrl: un == null ? void 0 : un.avatarUrl,
    hostAvatarUrl: gt,
    fallback: Se
  }), Jt = de(() => {
    const f = Ye.find((b) => b.id === ft);
    return f ? mh(
      f.externalModelId || f.id,
      f.category,
      f.capabilities
    ) ?? [] : null;
  }, [Ye, ft]), mr = de(
    () => fh((K == null ? void 0 : K.turns) || ue.turns),
    [K == null ? void 0 : K.turns, ue.turns]
  ), fr = de(
    () => Xe ? _l(Xe) : null,
    [Xe]
  ), pr = de(
    () => Jt && !Jt.length ? null : ql(Ma, Jt),
    [Ma, Jt]
  ), Ya = de(
    () => ry(ft, Ye),
    [ft, Ye]
  ), ls = !!(K != null && K.streaming || ue.streaming), Ja = X(null);
  Ja.current = me ?? null;
  const Xa = X(null);
  G(() => {
    let f = E.getState().streaming;
    return E.subscribe(() => {
      const b = E.getState();
      f && !b.streaming && (Xa.current = {
        conversationId: b.conversationId ?? null,
        at: Date.now()
      }), f = b.streaming;
    });
  }, [E]);
  const yu = ae(
    (f) => {
      var Ao, To;
      const b = (f == null ? void 0 : f.data) || {}, $ = typeof b.conversationId == "string" ? b.conversationId : "";
      if (!$) return;
      const Y = typeof b.unreadDelta == "number" ? b.unreadDelta : 0, O = typeof b.kind == "string" ? b.kind : "", J = !!Y || O === "message" || O === "new_message", le = _e.current.getState(), Ne = le.turns[le.turns.length - 1], Be = !!(Ne && Ne.role === "assistant" && (Ne.text || "").trim()), kn = Xa.current, xr = Be && (le.streaming || !!(kn && kn.conversationId === $ && Date.now() - kn.at < 1e4));
      if (typeof b.generationInProgress == "boolean" || O === "generation") {
        const hn = b.generationInProgress === !0;
        if (Mn(
          (mn) => mn.map(
            (On) => On.conversationId === $ ? { ...On, streaming: hn, updatedAt: Date.now() } : On
          )
        ), !J) {
          hn || (Ao = $e.current) == null || Ao.call($e), R == null || R(f);
          return;
        }
      }
      if (!J) return;
      const So = typeof b.preview == "string" ? b.preview : "";
      Mn(
        (hn) => hn.map(
          (mn) => mn.conversationId === $ ? {
            ...mn,
            unreadCount: Math.max(0, (mn.unreadCount || 0) + (Y || 0)),
            ...So ? { summary: So } : {},
            updatedAt: Date.now()
          } : mn
        )
      );
      const Eu = Ja.current === $, Mu = typeof document > "u" || document.visibilityState === "visible";
      if (Eu && Mu) {
        const hn = typeof b.messageId == "string" ? b.messageId : null;
        !(hn ? _e.current.getState().turns.some((On) => On.id === hn) : !1) && !xr && nl({
          chat: _e.current,
          client: ke.current,
          conversationId: $,
          expectsContent: !0
        });
      } else
        (To = $e.current) == null || To.call($e);
      R == null || R(f);
    },
    [E, B, R]
  ), Ue = dm({
    chat: E,
    client: B,
    conversationId: me,
    contactId: ln,
    contactStatus: ur == null ? void 0 : ur.contactStatus,
    streaming: ls,
    nexusUnavailable: Se,
    fallbackTransport: kt,
    onInboxEvent: yu
  });
  W.current = {
    presence: Ue.presence,
    nexusReplyDelivered: Ue.nexusReplyDelivered,
    sessionError: Dn
  }, G(() => {
    Ue.presence !== "online" && !Ue.nexusReplyDelivered || ja((f) => f && ph(f) ? null : f);
  }, [Ue.nexusReplyDelivered, Ue.presence]);
  const dn = ae(
    (f) => {
      du(f), P == null || P({
        type: "scaRequired",
        authRequestId: f.authRequestId,
        command: f.command
      });
    },
    [P]
  );
  G(() => {
    Ze.current.onScaRequired = dn, Ze.current.onDataAccessApproval = (f) => {
      const b = rl(f);
      b && lr(b);
    }, Ze.current.onPermissionElevationRequired = (f) => {
      Un(
        (b) => Pi(
          b,
          Ri([f], {
            conversationId: me,
            callId: (f == null ? void 0 : f.callId) ?? null
          })[0] ?? f
        )
      );
    }, Ze.current.onClientToolRequest = async (f) => {
      or(f);
    };
  }, [dn, me]), G(() => {
    Un([]);
  }, [me]), G(() => {
    if (!rt.mountGrants || !(B != null && B.send) || !me) return;
    let f = !1;
    return (async () => {
      try {
        const [b, $] = await Promise.all([
          B.send("anx.ai-agents.elevations.list", {
            conversationId: me,
            status: ["pending"]
          }),
          B.send("anx.communicate.conversations.get", { conversationId: me }).catch(() => null)
        ]);
        if (f) return;
        const Y = jc(Py(b)), O = $ && typeof $ == "object" ? $.responseObject ?? $.data ?? $ : null, J = O && typeof O == "object" ? (() => {
          const le = O, Ne = typeof le.pendingClientToolCallId == "string" ? le.pendingClientToolCallId : "", Be = le.pendingPause && typeof le.pendingPause.callId == "string" ? le.pendingPause.callId : "";
          return Ne || Be;
        })() : "";
        Un(
          Ri(Y, {
            conversationId: me,
            callId: J || null
          })
        );
      } catch {
      }
    })(), () => {
      f = !0;
    };
  }, [rt.mountGrants, B, me]), G(() => {
    if (!(t != null && t.hooks)) return;
    const f = t.hooks, b = { ...f };
    return f.onScaRequired = ($) => {
      var Y;
      (Y = b.onScaRequired) == null || Y.call(b, $), dn($);
    }, f.onDataAccessApproval = ($) => {
      var O;
      (O = b.onDataAccessApproval) == null || O.call(b, $);
      const Y = rl($);
      Y && lr(Y);
    }, f.onPermissionElevationRequired = ($) => {
      var Y;
      (Y = b.onPermissionElevationRequired) == null || Y.call(b, $), Un((O) => Pi(O, $));
    }, f.onClientToolRequest = async ($) => {
      var Y;
      await ((Y = b.onClientToolRequest) == null ? void 0 : Y.call(b, $)), or($);
    }, () => {
      Object.assign(f, b);
    };
  }, [t, dn]), G(() => {
    Q.current && Xr && Cl(Q.current, Xr);
  }, [Xr]), G(() => {
    pv(Q.current, Xn);
  }, [Xn]);
  const Qa = ae(() => {
    me && Bt.setAutoVoice(me, !hr);
  }, [me, hr]), Za = ae((f) => {
    tu((b) => {
      const $ = Math.max(-2, Math.min(3, f));
      return $ === b ? b : (fv($), $);
    });
  }, []), st = ae(async () => {
    if (!ve.showConversationList || Et) return;
    const f = ve.conversationList === "drawer" ? Le : null;
    Nt(null);
    const b = !!(j.length && B);
    try {
      await E.loadContacts();
    } catch ($) {
      if (Nt($ instanceof Error ? $.message : "Could not load contacts"), !b) return;
    }
    if (b) {
      Yn(!0);
      try {
        const $ = await Tv({
          identities: j,
          hiddenKeys: Jn,
          lockedAgent: f,
          status: Rn ? "archived" : "active",
          send: Ev(B)
        });
        Mn($.rows), $.errors.length && !$.rows.length ? Nt($.errors.join(" ")) : $.errors.length && Nt($.errors[0]);
      } catch ($) {
        Nt($ instanceof Error ? $.message : "Could not load conversations");
      } finally {
        Yn(!1);
      }
      return;
    }
    Yn(!0);
    try {
      try {
        const $ = await E.listConversations({
          status: Rn ? "archived" : "active",
          limit: 100
        });
        ka(f ? Po($, f) : $), Mn(
          Op(
            f ? Po($, f) : $,
            E.getState().contacts
          )
        );
      } catch ($) {
        Gs($) && Qr(!0), ka([]), Mn([]), Nt($ instanceof Error ? $.message : "Could not load conversations");
      }
    } finally {
      Yn(!1);
    }
  }, [E, ve.showConversationList, ve.conversationList, B, j, Jn, Le == null ? void 0 : Le.virtualEmployeeId, Rn, Et]);
  $e.current = st, G(() => {
    ve.conversationList === "drawer" && !$n || st();
  }, [st, ve.conversationList, $n]), G(() => {
    if (ut || !B) return;
    let f = !1;
    return (async () => {
      try {
        const b = await B.send("anx.communicate.conversations.list", {
          status: "active",
          limit: 1
        });
        !f && $v(b) && Qr(!0);
      } catch (b) {
        !f && Gs(b) && Qr(!0);
      }
    })(), () => {
      f = !0;
    };
  }, [B, ut]), G(() => {
    !ve.showContactsTab && ve.showRoomsTab && ht("rooms"), !ve.showContactsTab && !ve.showRoomsTab && ht("none");
  }, [ve.showContactsTab, ve.showRoomsTab]);
  const xn = ae(
    async (f) => {
      if (rn(!1), Le && !Ys(
        {
          virtualEmployeeId: f.virtualEmployeeId,
          agentId: f.agentId,
          contactId: f.contactId,
          id: f.contactId
        },
        Le.virtualEmployeeId
      ))
        return;
      ve.showConversationDrawer && bn(!1);
      const b = j.find((le) => le.key === f.identityKey), $ = B;
      b && ($ != null && $.updateAuth) && $.updateAuth({
        identity: {
          token: b.token,
          userId: b.userId,
          orgId: b.orgId,
          role: b.role,
          deviceId: b.deviceId
        }
      }), _n(f.id), ve.showConversationDrawer && bn(!1);
      const Y = Up(
        f,
        (le) => jn(E.getState().contacts, le)
      );
      Sa({
        title: f.title,
        avatarUrl: f.avatarUrl,
        contactId: Y ?? f.contactId ?? null,
        conversationId: f.conversationId || null,
        roomId: f.roomId
      });
      const O = f.lastModelId ?? null, J = O ? Ye.find((le) => le.id === O || le.modelRef === O) : null;
      if (Gt((J == null ? void 0 : J.id) ?? O), f.roomId && !f.conversationId) {
        E.rehydrateTurns([], { roomId: f.roomId, detachStream: !0 });
        try {
          await E.streamInit({ roomId: f.roomId });
        } catch (le) {
          Nt(le instanceof Error ? le.message : "Could not open the room");
        }
        return;
      }
      if (!(!f.conversationId || !B))
        try {
          await nl({
            chat: E,
            client: B,
            conversationId: f.conversationId,
            expectsContent: f.messageCount > 0 || !!f.summary
          }), await E.streamInit({ conversationId: f.conversationId, contactId: Y });
        } catch (le) {
          Nt(le instanceof Error ? le.message : "Could not open conversation");
        }
    },
    [E, ve.showConversationDrawer, B, j, Le, Ye]
  ), vu = ae(
    async (f, b) => {
      const $ = Ft.find((Y) => Y.conversationId === f);
      if ($) {
        await xn($);
        return;
      }
      rn(!1);
      try {
        await E.loadThreadHistory(f, { limit: 50 }), await E.streamInit({ conversationId: f, contactId: b }), E.observeSubAgents({ conversationId: f });
      } catch (Y) {
        Nt(Y instanceof Error ? Y.message : "Could not open conversation");
      }
    },
    [Ft, xn, E]
  ), gr = ae(
    async (f, b) => {
      const $ = await E.resetConversation(f, b || void 0);
      E.rehydrateTurns([], { conversationId: $.conversationId, detachStream: !0 }), await E.streamInit({ conversationId: $.conversationId, contactId: f.id }), E.observeSubAgents({ conversationId: $.conversationId });
    },
    [E]
  ), eo = ae(
    async (f, b) => {
      Nt(null);
      const $ = B, Y = j.find((O) => O.key === b.identityKey);
      Y && ($ != null && $.updateAuth) && $.updateAuth({
        identity: {
          token: Y.token,
          userId: Y.userId,
          orgId: Y.orgId,
          role: Y.role,
          deviceId: Y.deviceId
        }
      });
      try {
        if (f === "rename") {
          const J = (window.prompt("Rename conversation", b.title) || "").trim();
          if (!J || J === b.title) return;
          b.kind === "group" || b.kind === "room" ? await E.updateRoom({ roomId: b.conversationId, name: J }) : B && await B.send("anx.communicate.conversations.update", {
            conversationId: b.conversationId,
            title: J
          });
        } else if (f === "archive")
          await E.archiveConversation(b.conversationId);
        else if (f === "delete")
          await E.deleteConversation(b.conversationId);
        else if (f === "reset") {
          const O = jn(E.getState().contacts, b.contactId || "");
          O && await gr(O, b.conversationId);
        } else f === "leave_group" && await E.leaveRoom({ roomId: b.conversationId, action: "leave" });
        await st();
      } catch (O) {
        Nt(O instanceof Error ? O.message : "The action failed");
      }
    },
    [E, B, j, st, gr]
  ), to = ae(
    (f) => {
      if (ne(null), Tt(null), f === "new-group") {
        if (!ve.showRoomsTab) return;
        an(!0);
        return;
      }
      if (ve.showContactsTab) {
        if (f === "new-agent") {
          sn(!0);
          return;
        }
        gn(!0), av(E).then(ya).catch(() => ya([]));
      }
    },
    [E, ve.showContactsTab, ve.showRoomsTab]
  ), _u = ae(
    async (f) => {
      wt(!0), ne(null);
      try {
        await Ki(E, f.contact, { title: f.name }), sn(!1), _n(null), await st();
      } catch (b) {
        ne(b instanceof Error ? b.message : "Could not start the conversation");
      } finally {
        wt(!1);
      }
    },
    [E, st]
  ), no = ae(
    async (f, b) => {
      if (b) {
        await xn(b);
        return;
      }
      const $ = String(f.virtualEmployeeId || "").trim(), Y = String(f.agentId || "").trim(), O = ue.contacts.find(
        (J) => $ && String(J.virtualEmployeeId || "").trim() === $ || Y && String(J.agentId || "").trim() === Y || $ && String(J.id || "").trim() === $
      );
      if (!O) {
        ne("This app agent is not available yet.");
        return;
      }
      wt(!0), ne(null);
      try {
        await Ki(E, O, { title: f.displayName }), _n(null), await st();
      } catch (J) {
        ne(
          J instanceof Error ? J.message : "Could not start the conversation"
        );
      } finally {
        wt(!1);
      }
    },
    [E, ue.contacts, xn, st]
  ), ro = X(ue.contacts);
  ro.current = ue.contacts, G(() => {
    if (!Vt || !B) return;
    let f = !1;
    return Xy(B, ro.current).then((b) => {
      f || va(b);
    }).catch(() => {
      f || va([]);
    }), () => {
      f = !0;
    };
  }, [Vt, B]);
  const bu = de(() => {
    const f = {};
    for (const b of Gn) {
      const $ = String(b.contactId || "").trim();
      if (!$ || !b.conversationId) continue;
      const Y = f[$];
      (!Y || b.updatedAt > Y.updatedAt) && (f[$] = { conversationId: b.conversationId, updatedAt: b.updatedAt });
    }
    return f;
  }, [Gn]), xu = ae(
    async (f) => {
      wt(!0), ne(null);
      try {
        await tn(E, f.id, f, { forceNew: !1 }), sn(!1), _n(null), await st();
      } catch (b) {
        ne(b instanceof Error ? b.message : "Could not open the conversation");
      } finally {
        wt(!1);
      }
    },
    [E, st]
  ), ku = ae(
    async (f) => {
      wt(!0), ne(null);
      try {
        await ov(E, f.contact, {
          title: f.name,
          forceNew: f.forceNew
        }), gn(!1), _n(null), await st();
      } catch (b) {
        ne(b instanceof Error ? b.message : "Could not start the direct message");
      } finally {
        wt(!1);
      }
    },
    [E, st]
  ), wu = ae(
    async (f) => {
      wt(!0), ne(null);
      try {
        const { roomId: b, inviteCode: $ } = await iv(E, f);
        _n(null), await st(), $ ? Tt({ token: $, expiresAt: "" }) : an(!1);
      } catch (b) {
        ne(b instanceof Error ? b.message : "Could not create the room");
      } finally {
        wt(!1);
      }
    },
    [E, st]
  );
  G(() => {
    const f = window.localStorage, b = Wo(f);
    b != null && ss(b), Ua(nf(f));
    let $ = !1;
    return uf().then((Y) => {
      $ || uu(Y);
    }), () => {
      $ = !0;
    };
  }, []), G(() => {
    const f = !!(me || ln || vn), b = window.matchMedia("(max-width: 720px)").matches;
    ef({
      stored: Wo(window.localStorage),
      narrow: b,
      threadOpen: f
    }) === !0 && ss(!0);
  }, [ln, vn, me]), G(() => {
    if (Se || Et) {
      es([]), Qn(null), ns(null), Zn([]), rs(!1);
      return;
    }
    let f = !1;
    rs(!0), Qn(null);
    const b = (Ee == null ? void 0 : Ee.virtualEmployeeId) || void 0;
    return (B ? ny(B, { employeeId: b }) : E.listAvailableModels().then(
      (Y) => Y.models.map((O) => ({
        id: O.id,
        modelRef: O.modelRef,
        label: O.displayName,
        externalModelId: O.externalModelId || void 0,
        providerId: O.providerId,
        intelligenceIndex: O.intelligenceIndex,
        inputPerM: null,
        outputPerM: null,
        cachedPerM: null,
        cachedPerMSource: null,
        costCurrency: null,
        chatPriceCreditsPerMillion: O.chatPriceCreditsPerMillion,
        preferredHostingType: O.preferredHostingType || void 0,
        availableHostingTypes: O.availableHostingTypes || [],
        visionSupported: O.visionSupported,
        capabilities: O.capabilities,
        category: O.category,
        dataPolicyBadges: O.dataPolicyBadges
      }))
    )).then((Y) => {
      var Ne;
      if (f) return;
      const O = Ut.current, J = O ? Y.filter(O) : Y;
      es(J), Qn(null), ns(((Ne = Y.defaultModelId) == null ? void 0 : Ne.trim()) || null);
    }).catch((Y) => {
      if (!f) {
        es([]), ns(null);
        const O = Y instanceof Error ? Y.message.trim() : "";
        Qn(O || "Models could not be loaded.");
      }
    }).finally(() => {
      f || rs(!1);
    }), () => {
      f = !0;
    };
  }, [E, B, Ee == null ? void 0 : Ee.virtualEmployeeId, Se, Et]), G(() => {
    if (!B || Se || Et) {
      Zn([]);
      return;
    }
    let f = !1;
    return gh(B, "stt").then((b) => {
      f || Zn(
        b.map(($) => {
          var Y;
          return {
            id: $.id,
            label: $.displayName,
            externalModelId: $.externalModelId || void 0,
            capabilities: (Y = $.capabilities) != null && Y.length ? $.capabilities : ["stt"],
            category: "stt",
            modalityTransport: $.modalityTransport
          };
        })
      );
    }).catch((b) => {
      console.warn("anx.chat.stt models failed", b instanceof Error ? b.message : b), f || Zn([]);
    }), () => {
      f = !0;
    };
  }, [B, Se, Et]), G(() => {
    Se || Et || E.observeSubAgents({ conversationId: me || null });
  }, [E, me, Se, Et]);
  const cs = ae(async () => {
    var f, b, $, Y;
    if (!(B != null && B.send) || !me) {
      Ln(null);
      return;
    }
    nr(!0), Yt(null);
    try {
      const O = await B.send("anx.workspace.list", {
        conversationId: me
      });
      if ((O == null ? void 0 : O.ok) === !1) {
        Yt(O.message || "Failed to list workspace"), Ln(null);
        return;
      }
      const J = ((f = O == null ? void 0 : O.data) == null ? void 0 : f.items) || ((b = O == null ? void 0 : O.data) == null ? void 0 : b.workspaces) || (($ = O == null ? void 0 : O.responseObject) == null ? void 0 : $.items) || ((Y = O == null ? void 0 : O.responseObject) == null ? void 0 : Y.workspaces) || [];
      Ln(Array.isArray(J) && J[0] ? J[0] : null);
    } catch (O) {
      Yt(O instanceof Error ? O.message : String(O)), Ln(null);
    } finally {
      nr(!1);
    }
  }, [B, me]);
  G(() => {
    cs();
  }, [cs]);
  const Nu = ae(
    async (f, b) => {
      var $, Y;
      if (B != null && B.send) {
        nr(!0), Yt(null);
        try {
          const O = await B.send("anx.workspace.get", { workspaceId: f });
          if ((O == null ? void 0 : O.ok) === !1) {
            Yt(O.message || "Workspace not found");
            return;
          }
          const J = (($ = O == null ? void 0 : O.data) == null ? void 0 : $.workspace) ?? ((Y = O == null ? void 0 : O.responseObject) == null ? void 0 : Y.workspace) ?? (O == null ? void 0 : O.data) ?? (O == null ? void 0 : O.responseObject);
          if (!(J != null && J.id)) {
            Yt("Workspace not found");
            return;
          }
          Ln({
            id: String(J.id),
            name: J.name ?? b ?? null,
            items: Array.isArray(J.items) ? J.items : []
          }), rr(!0);
        } catch (O) {
          Yt(O instanceof Error ? O.message : String(O));
        } finally {
          nr(!1);
        }
      }
    },
    [B]
  );
  G(() => {
    if (!P) return;
    const f = ue.contacts.reduce((b, $) => b + ($.unreadCount || 0), 0);
    P({ type: "unread", count: f });
  }, [P, ue.contacts]), G(() => {
    if (!P) return;
    let f = null;
    return f = Tl({
      postToHost: P,
      onFromHost: (b) => {
        var $, Y;
        if (b.type === "theme" && Qc(b.theme), b.type === "locale" && Xc(b.locale), b.type === "route" && (Kn(b.route === "scene" ? "scene" : "chat"), b.route === "scene" && xa(!0)), b.type === "appRoute" && E.setAppRouteContext(b.context), b.type === "wakeUnlock" && (($ = E.setWakeUnlocked) == null || $.call(E, b.unlocked)), b.type === "openContact" && b.contactId) {
          if (Le && b.contactId !== Le.virtualEmployeeId) return;
          tn(E, b.contactId).then((O) => {
            const J = O.lastModelId ?? null, le = J ? Ea.current.find((Ne) => Ne.id === J || Ne.modelRef === J) : null;
            Gt((le == null ? void 0 : le.id) ?? J);
          });
        }
        if (b.type === "prefillComposer") {
          const O = (Y = b.contactId) == null ? void 0 : Y.trim(), J = Le && O && O !== Le.virtualEmployeeId ? { ...b, contactId: void 0 } : b;
          jo({
            chat: E,
            message: J,
            ensureChatRoute: () => Kn("chat"),
            applyDraft: cr
          });
        }
      }
    }), () => f == null ? void 0 : f.dispose();
  }, [cr, E, Le, P]);
  const Xt = ae((f) => {
    const b = `${f.id}:${f.name}`;
    Pa(($) => $.some((Y) => Y.tabId === b) ? $ : [...$, { ...f, tabId: b }]), tr(b);
  }, []), yr = (_ == null ? void 0 : _.token) ?? 0, so = X(0);
  G(() => {
    !_ || !yr || so.current !== yr && (so.current = yr, Xt(_.file));
  }, [_, yr, Xt]);
  const ao = ae((f) => {
    Pa((b) => {
      const $ = b.filter((Y) => Y.tabId !== f);
      return tr((Y) => {
        var O;
        return Y !== f ? Y : ((O = $[$.length - 1]) == null ? void 0 : O.tabId) || null;
      }), $;
    });
  }, []), Cu = ae(async () => {
    Ee && await gr(Ee, me);
  }, [Ee, me, gr]), oo = Ye.find((f) => f.id === ft) || null, Iu = Nv(Ye, ft, ru), at = Qm({
    prefs: Dt,
    phoneAvailable: Da,
    models: [...Ye, ...su],
    directSupported: Fo(oo),
    preferWorkload: (Dt == null ? void 0 : Dt.method) !== "phone"
  }), io = yh(at.sttModel), vr = Js(Ye), _r = (f) => {
    Ua(f), rf(window.localStorage, f);
  }, Su = () => {
    ss((f) => {
      const b = !f;
      return Zm(window.localStorage, b), b;
    });
  }, lo = l == null ? void 0 : l.header, co = l == null ? void 0 : l.headerActions, uo = l == null ? void 0 : l.empty, Au = ie.adminPanels && Vn === "admin", us = (bo = K == null ? void 0 : K.turns) != null && bo.length ? K.turns : ue.turns, ho = ve.showConversationDrawer && $n && !D ? /* @__PURE__ */ s("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => bn(!1), children: /* @__PURE__ */ u(
    "aside",
    {
      className: "nexus-chat__past-dialog",
      role: "dialog",
      "aria-label": "Past conversations",
      onClick: (f) => f.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__past-dialog-head", children: [
          /* @__PURE__ */ s("strong", { children: "Past conversations" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => bn(!1), children: "Close" })
        ] }),
        /* @__PURE__ */ s(
          Oi,
          {
            identities: j,
            hiddenKeys: Jn,
            rows: Ft,
            loading: Ca,
            error: wa,
            activeRowId: Ga,
            activityConnectionStatus: Ue.presence,
            pendingApprovalConversationIds: Fa,
            archivedActive: Rn,
            onToggleIdentity: (f) => Ia(
              (b) => b.includes(f) ? b.filter(($) => $ !== f) : [...b, f]
            ),
            onOpen: (f) => void xn(f),
            onRetry: () => void st(),
            onOpenArchived: () => Aa((f) => !f),
            onNewConversation: to,
            onRowAction: (f, b) => void eo(f, b),
            appAgents: U,
            onOpenAppAgent: (f, b) => void no(f, b)
          }
        )
      ]
    }
  ) }) : null, mo = rt.mountGrants && Ba.length ? /* @__PURE__ */ s(
    Oc,
    {
      prompts: Ba,
      client: B,
      chat: E,
      conversationId: me,
      onChange: Un,
      onSca: dn
    }
  ) : null;
  if (S === "column")
    return Et ? /* @__PURE__ */ u(
      "div",
      {
        ref: Q,
        className: `nexus-chat nexus-chat--column${N ? ` ${N}` : ""}`,
        lang: on,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-bar", children: [
            /* @__PURE__ */ s("span", {}),
            /* @__PURE__ */ s(Zi, { panel: K, chat: E, conversationId: me })
          ] }),
          /* @__PURE__ */ s(Oo, { auth: ut })
        ]
      }
    ) : /* @__PURE__ */ u(
      "div",
      {
        ref: Q,
        className: `nexus-chat nexus-chat--column${N ? ` ${N}` : ""}`,
        lang: on,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-bar", children: [
            ve.showConversationDrawer ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__past",
                "aria-label": "Past conversations",
                "aria-expanded": $n,
                onClick: () => bn((f) => !f),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ s("span", {}),
            /* @__PURE__ */ s(Zi, { panel: K, chat: E, conversationId: me })
          ] }),
          ho,
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-thread", children: [
            mr.length || Fe && Fe.length ? /* @__PURE__ */ s(Gi, { runs: mr, ledger: Fe }) : null,
            fr && !Lo(fr) ? /* @__PURE__ */ u("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ s("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ s(Yi, { ...Xe || {} })
            ] }) : null,
            Dn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Dn }) }) : null,
            rt.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ s(Mi, { info: Oa }),
              ar ? /* @__PURE__ */ s(
                Ni,
                {
                  request: ar,
                  chat: E,
                  onResolved: () => or(null)
                }
              ) : null,
              ir ? /* @__PURE__ */ s(
                Si,
                {
                  prompt: ir,
                  client: B,
                  dataAccessTransport: it,
                  conversationId: me,
                  chat: E,
                  onResponded: () => lr(null),
                  onSca: dn
                }
              ) : null,
              tt ? /* @__PURE__ */ s(
                bi,
                {
                  card: tt,
                  chat: E,
                  onResolved: () => {
                  }
                }
              ) : null,
              Ve ? /* @__PURE__ */ s(
                ki,
                {
                  question: Ve,
                  chat: E,
                  conversationId: me,
                  onAnswered: ee
                }
              ) : null
            ] }) : null,
            Oe ? /* @__PURE__ */ s(wi, { plan: xi(Oe) }) : null,
            rt.mountApprovals ? /* @__PURE__ */ s(si, { chat: E, turns: us }) : null,
            rt.mountSubagents ? /* @__PURE__ */ s(ii, { chat: E, client: B, turns: us }) : null,
            /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
              rt.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ s(
                $r,
                {
                  turns: us,
                  streaming: (K == null ? void 0 : K.streaming) || ue.streaming,
                  empty: "",
                  chat: E,
                  conversationId: me,
                  onOpenFile: Xt,
                  historyHasMore: Ct == null ? void 0 : Ct.hasMore,
                  historyLoadingMore: Ct == null ? void 0 : Ct.loadingMore,
                  onLoadOlder: Ka
                }
              ),
              /* @__PURE__ */ s(
                _i,
                {
                  tabs: Ra,
                  activeTabId: La,
                  onSelectTab: tr,
                  onCloseTab: ao
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__model-row", children: [
            ie.modelPicker ? /* @__PURE__ */ s(
              Or,
              {
                models: Ye,
                value: ft,
                loading: Pn,
                onChange: Gt
              }
            ) : null,
            /* @__PURE__ */ s(
              zc,
              {
                levels: Jt,
                value: pr,
                onChange: er
              }
            ),
            za ? /* @__PURE__ */ s(
              "span",
              {
                className: "nexus-chat__model-row-cost",
                title: "Conversation cost (LLM + speech)",
                children: za
              }
            ) : null
          ] }),
          ts ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: "alert", children: ts }) : null,
          z ? /* @__PURE__ */ s(
            ei,
            {
              gate: lt,
              onSelectFunding: (f) => et((b) => $o(b, f))
            }
          ) : null,
          mo,
          /* @__PURE__ */ s(
            Jo,
            {
              chat: E,
              contacts: ue.contacts,
              conversationId: me,
              contactId: ln,
              streaming: ls,
              slots: l,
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
              models: Ye,
              modelsLoading: Pn,
              selectedModelId: ft,
              onSelectModel: Gt,
              modelOverride: Ya,
              reasoningEffort: pr,
              reasoningLevels: Jt,
              onReasoningEffort: er,
              showModelPicker: !1,
              autoVoice: hr,
              onToggleAutoVoice: Qa,
              ttsEnabled: ie.tts,
              idleTimeoutMs: Me,
              speakFallback: Ke,
              chunkingConfig: Ie ?? void 0,
              voiceInterruptPolicy: pe,
              textScaleDelta: Xn,
              onTextScaleDelta: Za,
              dictationEnabled: ie.dictation,
              dictationMethod: at.method,
              sttModelId: ((xo = at.sttModel) == null ? void 0 : xo.id) || ((ko = at.sttModel) == null ? void 0 : ko.modelRef) || null,
              sttLive: io,
              grantMissing: !!Se,
              dictationNote: at.note,
              commandClient: B,
              onOpenFile: Xt,
              hideCompact: !0,
              callsEnabled: ie.calls,
              onRegisterDraftSetter: qa
            }
          )
        ]
      }
    );
  const ds = ie.voice && (ba || Vn === "scene"), Tu = !!(D || Vn === "scene"), br = !D && Vn !== "scene";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: Q,
      className: `nexus-chat${D ? " nexus-chat--collapsed" : ""}${N ? ` ${N}` : ""}`,
      lang: on,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__header", children: lo ? /* @__PURE__ */ s(lo, { chat: E, locale: on }) : /* @__PURE__ */ u(pt, { children: [
          ve.showConversationDrawer ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Past conversations",
              "aria-expanded": $n,
              onClick: () => bn((f) => !f),
              children: "Past conversations"
            }
          ) : null,
          ve.showSidebar ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": sr ? "Show conversations" : "Hide conversations",
              "aria-expanded": !sr,
              onClick: Su,
              children: sr ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ u("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
              Va ? /* @__PURE__ */ s(
                Ot,
                {
                  src: Va,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              rt.avatarUrl ? /* @__PURE__ */ s(
                Ot,
                {
                  src: rt.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ s("span", { children: rt.title }),
            fr && !Lo(fr) ? /* @__PURE__ */ s(Yi, { ...Xe || {}, compact: !0 }) : null
          ] }),
          Ee ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                xa(!0), Zr("background");
              },
              children: "Call"
            }
          ) : null,
          co ? /* @__PURE__ */ s(co, { chat: E, contact: Ee }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => Ta(!0), children: "Config" }),
          ie.adminPanels ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => Kn((f) => f === "admin" ? "chat" : "admin"),
              children: "Admin"
            }
          ) : null,
          P ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => P({ type: "minimize" }),
              children: "−"
            }
          ) : null
        ] }) }),
        (wo = ue.permissionDenied) != null && wo.length ? /* @__PURE__ */ u("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ u("span", { children: [
            "This app is missing",
            " ",
            ue.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          dt ? /* @__PURE__ */ s("a", { href: dt, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        Et ? /* @__PURE__ */ s(Oo, { auth: ut }) : Au ? /* @__PURE__ */ s(xg, {}) : /* @__PURE__ */ u("div", { className: "nexus-chat__shell", children: [
          ve.showSidebar && !D && !sr ? /* @__PURE__ */ u("aside", { className: "nexus-chat__sidebar", children: [
            as || ve.showContactsTab || ve.showRoomsTab ? /* @__PURE__ */ u("div", { className: "nexus-chat__tabs", children: [
              as ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab nexus-chat__tab--home${fn ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": fn,
                  "aria-label": "Home",
                  title: "Home",
                  onClick: () => {
                    rn(!0), ht("none");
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
              ve.showContactsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${nt === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": nt === "contacts",
                  onClick: () => {
                    rn(!1), ht((f) => f === "contacts" ? "none" : "contacts");
                  },
                  children: "Contacts"
                }
              ) : null,
              ve.showRoomsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${nt === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": nt === "rooms",
                  onClick: () => {
                    rn(!1), ht((f) => f === "rooms" ? "none" : "rooms");
                  },
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ s(
              Oi,
              {
                identities: j,
                hiddenKeys: Jn,
                rows: Ft,
                loading: Ca,
                error: wa,
                activeRowId: Ga,
                highlightAgentId: ve.highlightAgentId,
                activityConnectionStatus: Ue.presence,
                pendingApprovalConversationIds: Fa,
                archivedActive: Rn,
                onToggleIdentity: (f) => Ia(
                  (b) => b.includes(f) ? b.filter(($) => $ !== f) : [...b, f]
                ),
                onOpen: (f) => void xn(f),
                onRetry: () => void st(),
                onOpenArchived: () => Aa((f) => !f),
                onNewConversation: to,
                onRowAction: (f, b) => void eo(f, b),
                appAgents: U,
                onOpenAppAgent: (f, b) => void no(f, b)
              }
            ),
            nt === "contacts" && ve.showNewDm ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ s(
              Rm,
              {
                chat: E,
                contacts: ue.contacts,
                conversationRows: Zc,
                activeContactId: ln,
                highlightAgentId: ve.highlightAgentId,
                slots: l,
                onActionSheet: ve.showContactSheet ? (f) => _a(f) : void 0
              }
            ) }) : null,
            nt === "rooms" && ve.showRoomsTab ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ s(eg, { chat: E }) }) : null
          ] }) : null,
          ho,
          /* @__PURE__ */ u("main", { className: "nexus-chat__main", children: [
            ba && Kt === "background" ? (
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
                ].map(([f, b]) => /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Kt === f ? " is-on" : ""}`,
                    "aria-pressed": Kt === f,
                    "aria-label": b,
                    title: b,
                    onClick: () => Zr(f),
                    children: b
                  },
                  f
                ))
              ] })
            ) : null,
            Dn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Dn }) }) : null,
            hu ? /* @__PURE__ */ s(
              sm,
              {
                chat: E,
                client: gu,
                identity: cn,
                identities: fu,
                sendAs: pu,
                cache: mu,
                publicFilesBaseUrl: m ?? (t == null ? void 0 : t.publicFilesBaseUrl) ?? void 0,
                portalBaseUrl: p,
                notificationsEnabled: k,
                onToggleNotifications: v,
                onConfigureNotifications: I,
                layout: i,
                applets: c,
                widgets: d,
                locale: on,
                onOpenUrl: g,
                onOpenFile: Xt,
                onOpenConversation: vu,
                onOpenWorkspace: Nu,
                onOpenApps: C,
                onOpenWidget: w,
                onActionPerformed: y,
                onInstallApp: A,
                onGrant: T,
                onError: (f) => Nt(f)
              }
            ) : /* @__PURE__ */ u(pt, { children: [
              rt.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
                /* @__PURE__ */ s(Mi, { info: Oa }),
                ar ? /* @__PURE__ */ s(
                  Ni,
                  {
                    request: ar,
                    chat: E,
                    onResolved: () => or(null)
                  }
                ) : null,
                ir ? /* @__PURE__ */ s(
                  Si,
                  {
                    prompt: ir,
                    client: B,
                    dataAccessTransport: it,
                    conversationId: me,
                    chat: E,
                    onResponded: () => lr(null),
                    onSca: dn
                  }
                ) : null,
                tt ? /* @__PURE__ */ s(
                  bi,
                  {
                    card: tt,
                    chat: E,
                    onResolved: () => {
                    }
                  }
                ) : null,
                Ve ? /* @__PURE__ */ s(
                  ki,
                  {
                    question: Ve,
                    chat: E,
                    conversationId: me,
                    onAnswered: ee
                  }
                ) : null
              ] }) : null,
              Oe ? /* @__PURE__ */ s(wi, { plan: xi(Oe) }) : null,
              rt.mountApprovals ? /* @__PURE__ */ s(si, { chat: E, turns: (K == null ? void 0 : K.turns) || ue.turns }) : null,
              mr.length || Fe && Fe.length ? /* @__PURE__ */ s(Gi, { runs: mr, ledger: Fe }) : null,
              rt.mountSubagents ? /* @__PURE__ */ s(
                ii,
                {
                  chat: E,
                  client: B,
                  turns: (K == null ? void 0 : K.turns) || ue.turns
                }
              ) : null,
              /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
                rt.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
                ds ? /* @__PURE__ */ s("div", { style: Kt === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ s(
                  Zp,
                  {
                    chat: E,
                    client: B,
                    contact: Ee,
                    conversationId: me,
                    theme: o,
                    turns: (K == null ? void 0 : K.turns) || [],
                    streaming: (K == null ? void 0 : K.streaming) || ue.streaming,
                    collapsed: Tu,
                    view: Kt,
                    autoStart: !0,
                    autoSpeak: Kt !== "background",
                    ttsEnabled: ie.tts,
                    idleTimeoutMs: Me,
                    speakFallback: Ke,
                    chunkingConfig: Ie ?? void 0,
                    vrmEnabled: ie.companionVrm,
                    onView: Zr,
                    onVoiceActive: (f) => P == null ? void 0 : P({ type: "voiceActive", active: f }),
                    onVoiceState: (f) => P == null ? void 0 : P({
                      type: "voiceState",
                      active: f.active,
                      muted: f.muted,
                      status: f.status,
                      title: rt.title,
                      avatarUrl: (Ee == null ? void 0 : Ee.avatarUrl) || null,
                      errorMessage: f.errorMessage,
                      contactId: (Ee == null ? void 0 : Ee.id) ?? null,
                      agentId: (Ee == null ? void 0 : Ee.agentId) ?? (Ee == null ? void 0 : Ee.virtualEmployeeId) ?? null
                    })
                  }
                ) }) : null,
                Kt === "background" || !ds ? /* @__PURE__ */ s(
                  $r,
                  {
                    turns: (K == null ? void 0 : K.turns) || ue.turns,
                    streaming: (K == null ? void 0 : K.streaming) || ue.streaming,
                    empty: uo ? /* @__PURE__ */ s(uo, {}) : rt.empty,
                    chat: E,
                    conversationId: me,
                    onOpenFile: Xt,
                    historyHasMore: Ct == null ? void 0 : Ct.hasMore,
                    historyLoadingMore: Ct == null ? void 0 : Ct.loadingMore,
                    onLoadOlder: Ka,
                    speakingTurnId: dr.turnId,
                    autoVoice: dr.autoVoice,
                    onCancelSpeak: () => {
                      me && Bt.cancelSpeech(me);
                    },
                    onToggleAutoVoice: () => {
                      me && Bt.setAutoVoice(me, !dr.autoVoice);
                    },
                    onOpenVoiceSettings: St
                  }
                ) : null,
                /* @__PURE__ */ s(
                  _i,
                  {
                    tabs: Ra,
                    activeTabId: La,
                    onSelectTab: tr,
                    onCloseTab: ao
                  }
                )
              ] }),
              br && z ? /* @__PURE__ */ s(
                ei,
                {
                  gate: lt,
                  onSelectFunding: (f) => et((b) => $o(b, f))
                }
              ) : null,
              br ? /* @__PURE__ */ s(
                Sv,
                {
                  panel: K,
                  models: ie.modelPicker ? Ye : [],
                  modelsLoading: Pn,
                  selectedModelId: ft,
                  onSelectModel: Gt,
                  reasoningLevels: Jt,
                  reasoningEffort: pr,
                  onReasoningEffort: er,
                  unavailable: Se,
                  nexusLogin: De,
                  effectiveModel: Iu,
                  modelsError: ts,
                  chat: E,
                  conversationId: me
                }
              ) : null,
              br ? mo : null,
              br ? /* @__PURE__ */ s(
                Jo,
                {
                  chat: E,
                  contacts: ue.contacts,
                  conversationId: me,
                  contactId: ln,
                  streaming: ls,
                  slots: l,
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
                  models: Ye,
                  modelsLoading: Pn,
                  selectedModelId: ft,
                  onSelectModel: Gt,
                  modelOverride: Ya,
                  reasoningEffort: pr,
                  reasoningLevels: Jt,
                  onReasoningEffort: er,
                  showModelPicker: sf(),
                  autoVoice: hr,
                  onToggleAutoVoice: Qa,
                  ttsEnabled: ie.tts,
                  idleTimeoutMs: Me,
                  speakFallback: Ke,
                  chunkingConfig: Ie ?? void 0,
                  autoSpeak: Kt === "background" || !ds,
                  voiceInterruptPolicy: pe,
                  textScaleDelta: Xn,
                  onTextScaleDelta: Za,
                  dictationEnabled: ie.dictation,
                  dictationMethod: at.method,
                  sttModelId: ((No = at.sttModel) == null ? void 0 : No.id) || ((Co = at.sttModel) == null ? void 0 : Co.modelRef) || null,
                  sttLive: io,
                  grantMissing: !!Se,
                  dictationNote: at.note,
                  commandClient: B,
                  onOpenFile: Xt,
                  hideCompact: !0,
                  callsEnabled: ie.calls,
                  onRegisterDraftSetter: qa
                }
              ) : null
            ] })
          ] })
        ] }),
        ve.showContactSheet && Wa ? /* @__PURE__ */ s(
          jp,
          {
            contact: Wa,
            chat: E,
            client: B,
            onClose: () => _a(null)
          }
        ) : null,
        /* @__PURE__ */ s(
          Ny,
          {
            open: lu,
            client: B,
            conversationId: me,
            workspace: au,
            loading: ou,
            error: iu,
            onClose: () => rr(!1),
            onChanged: () => void cs(),
            onError: (f) => Yt(f),
            onOpenItem: (f) => Xt({
              id: f.fileId || f.id,
              name: f.label || f.fileId || f.id,
              mimeType: f.mimeType,
              url: f.url || f.previewUrl || f.downloadUrl,
              downloadUrl: f.downloadUrl || f.url
            }),
            onUpload: () => {
              rr(!1);
            }
          }
        ),
        nu ? /* @__PURE__ */ u("div", { className: "nexus-chat__sheet", role: "dialog", "aria-label": "Chat options", children: [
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
                  disabled: !Da,
                  onChange: () => _r({ method: "phone", sttModelId: (Dt == null ? void 0 : Dt.sttModelId) || null })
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
                  disabled: !vr.length,
                  onChange: () => {
                    var f, b;
                    return _r({
                      method: "model",
                      sttModelId: ((f = at.sttModel) == null ? void 0 : f.id) || ((b = vr[0]) == null ? void 0 : b.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            at.method === "model" && vr.length ? /* @__PURE__ */ s(
              "select",
              {
                "aria-label": "Speech model",
                value: ((Io = at.sttModel) == null ? void 0 : Io.id) || "",
                onChange: (f) => _r({ method: "model", sttModelId: f.target.value || null }),
                children: vr.map((f) => /* @__PURE__ */ s("option", { value: f.id || f.modelRef, children: f.label || f.id }, f.id || f.modelRef))
              }
            ) : null,
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: at.method === "direct",
                  disabled: !Fo(oo),
                  onChange: () => _r({ method: "direct", sttModelId: (Dt == null ? void 0 : Dt.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            at.note ? /* @__PURE__ */ s("p", { className: "nexus-chat__hint", children: at.note }) : null
          ] }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => $a(!0), children: "Avatar config" }),
          Ee ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => void Cu(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => rr(!0), children: "Workspace" }),
          ie.modelPicker ? /* @__PURE__ */ s(
            Or,
            {
              models: Ye,
              value: ft,
              loading: Pn,
              onChange: Gt
            }
          ) : null,
          /* @__PURE__ */ s(
            bg,
            {
              panel: K,
              chat: E,
              client: B,
              conversationId: me,
              voiceCostMinor: He,
              voiceCostCurrency: Ae
            }
          ),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => Ta(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ s(
          $y,
          {
            open: cu,
            onClose: () => $a(!1),
            client: B,
            isAdmin: q,
            currentUserId: L
          }
        ),
        /* @__PURE__ */ s(
          Vi,
          {
            open: Vt,
            mode: "agent",
            contacts: ue.contacts,
            allowName: !0,
            apps: Yc,
            lastByContactId: bu,
            onOpenLast: (f) => void xu(f),
            saving: yn,
            error: H,
            permissionDenied: ue.permissionDenied,
            onRequestPermissions: () => void Na(),
            requestingPermissions: xe,
            permissionNotice: mt,
            onClose: () => sn(!1),
            onSelect: (f) => void _u(f)
          }
        ),
        /* @__PURE__ */ s(
          Vi,
          {
            open: pn,
            mode: "dm",
            contacts: ue.contacts,
            allowName: !0,
            resumableContactIds: Gc,
            saving: yn,
            error: H,
            permissionDenied: ue.permissionDenied,
            onRequestPermissions: () => void Na(),
            requestingPermissions: xe,
            permissionNotice: mt,
            onClose: () => gn(!1),
            onSelect: (f) => void ku(f)
          }
        ),
        /* @__PURE__ */ s(
          rv,
          {
            open: ga,
            contacts: ue.contacts,
            saving: yn,
            error: H,
            inviteToken: ze == null ? void 0 : ze.token,
            inviteExpiresAt: ze == null ? void 0 : ze.expiresAt,
            onCancel: () => {
              an(!1), Tt(null), ne(null);
            },
            onDone: () => {
              an(!1), Tt(null);
            },
            onSubmit: (f) => void wu(f)
          }
        )
      ]
    }
  );
}
const Vc = {
  kind: "latest",
  label: "Latest conversation"
};
function Dv(e) {
  return e.split(/\s+/).filter(Boolean).slice(0, 2).map((t) => {
    var n;
    return ((n = t[0]) == null ? void 0 : n.toUpperCase()) ?? "";
  }).join("") || "?";
}
function Bv({
  prompt: e,
  targets: t,
  onSelect: n,
  onClose: r
}) {
  const a = [Vc, ...t], o = "var(--nx-surface, #12181e)", l = "var(--nx-border-soft, #2a3642)", i = "var(--nx-text, #e8eef6)", c = "var(--nx-text-muted, #93a1b0)", d = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: "100%",
    padding: "8px 10px",
    border: 0,
    borderBottom: `1px solid ${l}`,
    background: "transparent",
    color: i,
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
      children: /* @__PURE__ */ u("div", { style: { width: 380, maxWidth: "94vw", maxHeight: "80vh", display: "flex", flexDirection: "column", background: o, color: i, border: `1px solid ${l}`, borderRadius: 12, overflow: "hidden" }, children: [
        /* @__PURE__ */ u("div", { style: { display: "flex", alignItems: "center", padding: "10px 12px", borderBottom: `1px solid ${l}` }, children: [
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
        /* @__PURE__ */ s("p", { style: { margin: 0, padding: "8px 12px", fontSize: 11, color: c, borderBottom: `1px solid ${l}`, maxHeight: 64, overflow: "hidden" }, children: e.length > 160 ? `${e.slice(0, 157)}…` : e }),
        /* @__PURE__ */ s("div", { style: { overflow: "auto" }, children: a.map((h, m) => /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            style: d,
            onClick: () => n(h),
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
                  children: h.avatarUrl ? /* @__PURE__ */ s("img", { src: h.avatarUrl, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : h.kind === "latest" ? "↩" : Dv(h.label)
                }
              ),
              /* @__PURE__ */ u("span", { style: { display: "flex", flexDirection: "column", minWidth: 0 }, children: [
                /* @__PURE__ */ s("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: h.label }),
                h.subtitle ? /* @__PURE__ */ s("span", { style: { fontSize: 10, color: c, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: h.subtitle }) : null
              ] })
            ]
          },
          `${h.kind}:${h.id ?? m}`
        )) }),
        /* @__PURE__ */ s("p", { style: { margin: 0, padding: "8px 12px", fontSize: 10, color: c }, children: "The prompt is inserted into the composer; nothing is sent automatically." })
      ] })
    }
  );
}
function P_({
  prompt: e,
  preferredAgentId: t,
  preferredAgentLabel: n,
  targets: r = [],
  label: a = "Edit with AI",
  source: o,
  disabled: l = !1,
  onForwarded: i,
  className: c,
  style: d
}) {
  const [h, m] = x(!1), p = ae(
    (y) => {
      e.trim() && (_h({
        text: e,
        ...o ? { source: o } : {},
        ...y.id ? { contactId: y.id } : {}
      }), i == null || i(y));
    },
    [e, o, i]
  ), C = ae(() => {
    if (t) {
      p({ kind: "agent", id: t, label: n ?? "App agent" });
      return;
    }
    p(Vc);
  }, [t, n, p]), k = de(() => {
    const y = [...r];
    return t && !y.some((_) => _.id === t) && y.unshift({
      kind: "agent",
      id: t,
      label: n ?? "App agent"
    }), y;
  }, [r, t, n]), w = {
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
    cursor: l ? "not-allowed" : "pointer",
    opacity: l ? 0.55 : 1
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
            style: { ...w, borderRadius: "6px 0 0 6px" },
            onClick: C,
            disabled: l || !e.trim(),
            title: t ? `Send to ${n ?? "app agent"}` : "Send to the latest conversation",
            children: a
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            style: { ...w, borderRadius: "0 6px 6px 0", borderLeft: 0, padding: "0 6px" },
            onClick: () => m(!0),
            disabled: l || !e.trim(),
            "aria-label": "Choose a conversation or agent",
            title: "Choose a conversation or agent",
            children: /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "⚙" })
          }
        ),
        h ? /* @__PURE__ */ s(
          Bv,
          {
            prompt: e,
            targets: k,
            onClose: () => m(!1),
            onSelect: (y) => {
              m(!1), p(y);
            }
          }
        ) : null
      ]
    }
  );
}
function Ov(e) {
  if (typeof window > "u") return {};
  try {
    const t = localStorage.getItem(e);
    return t ? JSON.parse(t) : {};
  } catch {
    return {};
  }
}
const Mt = {
  width: 760,
  height: 700,
  minWidth: 360,
  minHeight: 420,
  maxWidthRatio: 0.94,
  maxHeightRatio: 0.9,
  dockWidth: 420,
  minDockWidth: 320,
  maxDockWidthRatio: 0.7
};
function _t(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function sl(e) {
  return e === "docked" || e === "split" ? "docked" : "floating";
}
function Kc(e, t, n, r, a, o) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const l = _t(e, n, window.innerWidth * a), i = _t(t, r, window.innerHeight * o);
  return {
    x: Math.max(8, window.innerWidth - l - 20),
    y: Math.max(8, window.innerHeight - i - 84),
    width: l,
    height: i
  };
}
function jv(e, t, n, r, a) {
  const o = Kc(Mt.width, Mt.height, t, n, r, a);
  if (!e) return o;
  const l = _t(Number(e.width) || o.width, t, typeof window > "u" ? o.width : window.innerWidth * r), i = _t(Number(e.height) || o.height, n, typeof window > "u" ? o.height : window.innerHeight * a), c = _t(Number(e.x) || o.x, 8, typeof window > "u" ? o.x : Math.max(8, window.innerWidth - l - 8)), d = _t(Number(e.y) || o.y, 8, typeof window > "u" ? o.y : Math.max(8, window.innerHeight - i - 8));
  return { x: c, y: d, width: l, height: i };
}
function L_({
  title: e = "Nexus chat",
  storageKey: t = "nexus-chat-widget-shell-v1",
  defaultMode: n = "floating",
  defaultWidth: r = Mt.width,
  defaultHeight: a = Mt.height,
  minWidth: o = Mt.minWidth,
  minHeight: l = Mt.minHeight,
  maxWidthRatio: i = Mt.maxWidthRatio,
  maxHeightRatio: c = Mt.maxHeightRatio,
  defaultDockWidth: d = Mt.dockWidth,
  minDockWidth: h = Mt.minDockWidth,
  maxDockWidthRatio: m = Mt.maxDockWidthRatio,
  dockTargetSelector: p,
  open: C,
  onOpenChange: k,
  persistOpen: v = !0,
  showFab: I = !0,
  fabPosition: g = "bottom-right",
  onModeChange: w,
  theme: y,
  ..._
}) {
  const [A, T] = x(() => !v || typeof window > "u" ? !1 : !!Ov(t).open), M = C ?? A, [D, N] = x(() => sl(n)), [S, P] = x(
    () => Kc(r, a, o, l, i, c)
  ), [R, F] = x(
    () => _t(d, h, typeof window > "u" ? d : window.innerWidth * m)
  ), [q, L] = x(null), j = X(null), z = X(null), V = X(""), oe = ae(
    (te) => {
      C === void 0 && T(te), k == null || k(te);
    },
    [C, k]
  );
  G(() => {
    try {
      const te = localStorage.getItem(t);
      if (!te) return;
      const he = JSON.parse(te);
      he.mode && N(sl(he.mode)), he.layout && P(jv(he.layout, o, l, i, c)), typeof he.dockWidth == "number" && F(_t(he.dockWidth, h, window.innerWidth * m));
    } catch {
    }
  }, [t, o, l, i, c, h, m]), G(() => {
    try {
      const te = { mode: D, layout: S, dockWidth: R };
      v && (te.open = M), localStorage.setItem(t, JSON.stringify(te));
    } catch {
    }
  }, [t, v, M, D, S, R]), G(() => {
    if (typeof document > "u") return;
    const te = document.documentElement;
    if (!(M && D === "docked")) return;
    te.style.setProperty("--nexus-chat-dock-width", `${R}px`);
    let we = null;
    return p && (we = document.querySelector(p), we && (z.current || (V.current = we.style.paddingRight, z.current = we), we.style.paddingRight = `${R}px`)), () => {
      te.style.removeProperty("--nexus-chat-dock-width"), we && z.current === we && (we.style.paddingRight = V.current, z.current = null);
    };
  }, [M, D, R, p]);
  const U = ae(
    (te) => {
      N(te), w == null || w(te);
    },
    [w]
  ), re = ae(
    (te, he) => {
      he.preventDefault(), j.current = {
        startX: he.clientX,
        startY: he.clientY,
        startLayout: S,
        startDockWidth: R
      }, L(te);
    },
    [S, R]
  );
  G(() => {
    if (!q) return;
    const te = (we) => {
      const Z = j.current;
      if (!Z || typeof window > "u") return;
      const it = we.clientX - Z.startX, Ve = we.clientY - Z.startY;
      q === "move" ? P((Oe) => ({
        ...Oe,
        x: _t(Z.startLayout.x + it, 8, Math.max(8, window.innerWidth - Oe.width - 8)),
        y: _t(Z.startLayout.y + Ve, 8, Math.max(8, window.innerHeight - Oe.height - 8))
      })) : q === "resize" ? P((Oe) => ({
        ...Oe,
        width: _t(Z.startLayout.width + it, o, window.innerWidth * i),
        height: _t(Z.startLayout.height + Ve, l, window.innerHeight * c)
      })) : q === "dock" && F(_t(Z.startDockWidth - it, h, window.innerWidth * m));
    }, he = () => L(null);
    return window.addEventListener("pointermove", te), window.addEventListener("pointerup", he), () => {
      window.removeEventListener("pointermove", te), window.removeEventListener("pointerup", he);
    };
  }, [q, o, l, i, c, h, m]);
  const ce = de(
    () => D === "docked" ? { width: R } : { left: S.x, top: S.y, width: S.width, height: S.height },
    [D, R, S]
  ), fe = de(
    () => Nl(y),
    [y]
  );
  return /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat-widget-shell",
      "data-mode": D,
      "data-open": M ? "true" : "false",
      style: fe,
      children: [
        I ? /* @__PURE__ */ s(
          "button",
          {
            className: `nexus-chat-widget-shell__fab nexus-chat-widget-shell__fab--${g}`,
            type: "button",
            title: M ? "Close Nexus chat" : "Nexus chat",
            "aria-expanded": M,
            onClick: () => oe(!M),
            children: M ? "×" : "💬"
          }
        ) : null,
        M ? /* @__PURE__ */ u(
          "div",
          {
            className: `nexus-chat-widget-shell__panel nexus-chat-widget-shell__panel--${D}`,
            style: ce,
            children: [
              /* @__PURE__ */ u(
                "div",
                {
                  className: "nexus-chat-widget-shell__bar",
                  onPointerDown: (te) => {
                    D === "floating" && re("move", te);
                  },
                  children: [
                    /* @__PURE__ */ s("strong", { children: e }),
                    /* @__PURE__ */ s(
                      "button",
                      {
                        type: "button",
                        title: D === "docked" ? "Float the chat" : "Pin the chat to the side",
                        "aria-label": D === "docked" ? "Float the chat" : "Pin the chat to the side",
                        onClick: () => U(D === "docked" ? "floating" : "docked"),
                        children: D === "docked" ? "Float" : "Pin"
                      }
                    ),
                    /* @__PURE__ */ s("button", { type: "button", title: "Close", "aria-label": "Close chat", onClick: () => oe(!1), children: "×" })
                  ]
                }
              ),
              /* @__PURE__ */ s("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ s(Uv, { ..._, theme: y }) }),
              D === "floating" ? /* @__PURE__ */ s(
                "div",
                {
                  className: "nexus-chat-widget-shell__resize",
                  title: "Resize",
                  onPointerDown: (te) => re("resize", te)
                }
              ) : /* @__PURE__ */ s(
                "div",
                {
                  className: "nexus-chat-widget-shell__dock-handle",
                  title: "Resize the dock",
                  onPointerDown: (te) => re("dock", te)
                }
              )
            ]
          }
        ) : null
      ]
    }
  );
}
async function qv(e) {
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
async function $_() {
  return !!await qv({});
}
const al = Xs("nexus-chat-react");
function U_({ subjectId: e, initial: t, onSave: n }) {
  var i;
  const r = de(
    () => Lr(al.get(e), t || { v: 1 }),
    [e, t]
  ), [a, o] = x(r), l = (c) => {
    o((d) => Lr(d, { ...c, v: 1 }));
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
          onChange: (c) => l({ vrmUrl: c.target.value || null })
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
          onChange: (c) => l({ gestureManifestUrl: c.target.value || null })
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
          onChange: (c) => l({ defaultMood: c.target.value || null })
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
          onChange: (c) => l({ voiceId: c.target.value || null, fishVoiceId: c.target.value || null })
        }
      )
    ] }),
    /* @__PURE__ */ u("label", { style: { display: "flex", gap: 8, alignItems: "center" }, children: [
      /* @__PURE__ */ s(
        "input",
        {
          type: "checkbox",
          checked: ((i = a.settings) == null ? void 0 : i.lip_sync_enabled) !== !1,
          onChange: (c) => l({ settings: { ...a.settings, lip_sync_enabled: c.target.checked } })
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
          al.set(e, c), n == null || n(c, vl(c));
        },
        children: "Save presence"
      }
    ),
    /* @__PURE__ */ s("p", { style: { fontSize: 12, color: "var(--nx-chat-muted)", margin: 0 }, children: "Persists locally and emits a profile patch (`presence` + `vrmUrl` / `avatar3dUrl`) for existing update commands. Portal ClusterEditor reads the same fields." })
  ] });
}
function Fv(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function D_({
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
    e.map((l) => /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__workspace-chip",
        title: l.label || l.fileId || l.id,
        onClick: () => a(l),
        children: [
          /* @__PURE__ */ s("span", { "aria-hidden": !0, children: Fv(l) }),
          /* @__PURE__ */ s("span", { className: "nexus-chat__workspace-name", children: l.label || l.fileId || l.id }),
          /* @__PURE__ */ s(
            "span",
            {
              className: "nexus-chat__workspace-remove",
              role: "button",
              tabIndex: 0,
              onClick: (i) => {
                i.stopPropagation(), o(l);
              },
              onKeyDown: (i) => {
                (i.key === "Enter" || i.key === " ") && (i.preventDefault(), i.stopPropagation(), o(l));
              },
              children: "×"
            }
          )
        ]
      },
      l.id
    ))
  ] });
}
function Er() {
  return `chat-cache-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
const Wv = 15e3;
function B_(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((o) => {
    const l = t.get(o.requestId);
    l && (t.delete(o.requestId), clearTimeout(l.timer), l.resolve(o));
  }), r = (o) => new Promise((l) => {
    const i = setTimeout(() => {
      t.has(o.requestId) && (t.delete(o.requestId), l({ type: "chatCacheResult", requestId: o.requestId, ok: !1 }));
    }, Wv);
    t.set(o.requestId, { resolve: l, timer: i });
    try {
      e.send(o);
    } catch {
      clearTimeout(i), t.delete(o.requestId), l({ type: "chatCacheResult", requestId: o.requestId, ok: !1 });
    }
  });
  return {
    async get(o) {
      const l = await r({ type: "chatCacheRequest", requestId: Er(), op: "get", key: o });
      return l.ok && typeof l.value == "string" ? l.value : null;
    },
    async set(o, l) {
      await r({ type: "chatCacheRequest", requestId: Er(), op: "set", key: o, value: l });
    },
    async delete(o) {
      await r({ type: "chatCacheRequest", requestId: Er(), op: "delete", key: o });
    },
    async keys() {
      const o = await r({ type: "chatCacheRequest", requestId: Er(), op: "keys" });
      return o.ok && Array.isArray(o.keys) ? o.keys : [];
    },
    dispose() {
      n();
      for (const [, o] of t) clearTimeout(o.timer);
      t.clear();
    }
  };
}
const ol = [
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
function O_(e) {
  const t = () => {
    var r;
    return ((r = e.getScreen()) == null ? void 0 : r.tools) || [];
  }, n = new Set(ol.map((r) => r.name));
  return {
    schemas() {
      const r = /* @__PURE__ */ new Map();
      for (const a of [...ol, ...t()])
        r.set(a.name, a);
      return [...r.values()];
    },
    canExecute(r) {
      return n.has(r) ? !0 : t().some((a) => a.name === r) && typeof e.runHostTool == "function";
    },
    async execute(r, a) {
      if (r === "anx.page.search") return Hv(e.getSitemap(), a);
      if (r === "anx.page.understand") return Vv(e.getScreen());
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
function Hv(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((o) => ({ page: o, score: zv(o, n) })).filter((o) => o.score > 0).sort((o, l) => l.score - o.score).slice(0, r).map((o) => o.page) } : { ok: !1, hits: [] };
}
function zv(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), a = (e.summary || "").toLowerCase();
  let o = 0;
  return (n === t || r === t) && (o += 100), n.includes(t) && (o += 40), r.includes(t) && (o += 25), a.includes(t) && (o += 10), o;
}
function Vv(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function j_() {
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
function q_(e) {
  const t = e.fetchFn || fetch;
  let n = { ...e.identity }, r = e.apiBaseUrl.replace(/\/$/, "");
  return {
    async send(a, o) {
      var C, k;
      const l = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `req_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      let i = o || {}, c = null;
      if ((C = e.crypto) != null && C.enabled) {
        const v = await e.crypto.seal(a, i, l);
        v != null && v.crypto && (i = v.payload ?? {}, c = v.crypto);
      }
      const d = {
        command: a,
        requestId: l,
        payload: i,
        ...c ? { crypto: c } : {},
        identity: {
          userId: n.userId || void 0,
          orgId: n.orgId || void 0,
          role: n.role || void 0,
          deviceId: n.deviceId || void 0,
          token: n.token
        },
        responseExpected: !0,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }, h = Kv() ? await Yv(d) : await Gv(t, r, n.token, d), m = Number(h.responseCode ?? h.status ?? 0);
      let p = h.responseObject ?? h.data ?? h;
      if (c && h.crypto && ((k = e.crypto) != null && k.unseal))
        try {
          p = await e.crypto.unseal(h);
        } catch {
        }
      return {
        ok: m >= 200 && m < 300,
        data: p,
        responseCode: m,
        responseObject: p,
        message: typeof h.message == "string" ? h.message : void 0,
        authorizationRequired: !!h.authorizationRequired,
        authRequestId: h.authRequestId
      };
    },
    updateAuth(a) {
      a.apiBaseUrl && (r = a.apiBaseUrl.replace(/\/$/, "")), a.identity && (n = { ...n, ...a.identity });
    },
    ...e.fetchAudio ? { fetchAudio: e.fetchAudio } : {}
  };
}
function Kv() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function Gv(e, t, n, r) {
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
function Yv(e) {
  const t = String(e.requestId || "");
  return new Promise((n, r) => {
    var l;
    const a = window.setTimeout(() => {
      window.removeEventListener("message", o), r(new Error("Chat command timed out"));
    }, 2e4), o = (i) => {
      const c = i.data;
      !c || c.type !== "commandResult" || c.requestId !== t || (window.clearTimeout(a), window.removeEventListener("message", o), c.error ? r(new Error(c.error)) : n(c.json || {}));
    };
    window.addEventListener("message", o), (l = window.ReactNativeWebView) == null || l.postMessage(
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
function F_({
  rows: e,
  actor: t,
  orgName: n,
  onRestore: r,
  onPurge: a,
  emptyLabel: o
}) {
  const l = de(() => Th(e, t, n), [e, t, n]);
  return l.items.length ? /* @__PURE__ */ s("ul", { className: "nexus-work-trash", children: l.items.map((i) => /* @__PURE__ */ u("li", { className: "nexus-work-trash__row", children: [
    /* @__PURE__ */ s("span", { className: "nexus-work-trash__label", children: i.label }),
    /* @__PURE__ */ s("span", { className: "nexus-work-trash__badge", children: i.identityBadge }),
    i.canRestore && r ? /* @__PURE__ */ s("button", { type: "button", onClick: () => r(i.id), children: "Restore" }) : null,
    i.canPurge && a ? /* @__PURE__ */ s("button", { type: "button", onClick: () => a(i.id), children: "Delete forever" }) : null
  ] }, i.id)) }) : /* @__PURE__ */ s("div", { className: "nexus-work-trash nexus-work-trash--empty", children: o ?? "Trash is empty" });
}
function Jv({ provenance: e }) {
  const t = Rh(e);
  return t ? /* @__PURE__ */ s("span", { className: `nexus-work-badge nexus-work-badge--${t.tone}`, title: t.label, children: t.label }) : null;
}
function Xv({ editorRef: e }) {
  const t = Eh(e);
  return /* @__PURE__ */ s("span", { className: `nexus-work-badge nexus-work-badge--${t.tone}`, title: t.label, children: t.label });
}
function Qv({ share: e }) {
  const t = Mh(e);
  return t ? /* @__PURE__ */ s("span", { className: "nexus-work-badge nexus-work-badge--federated", title: t, children: t }) : null;
}
const Zv = [
  { value: "org_internal", label: "Org members" },
  { value: "self", label: "Only me" },
  { value: "shared_orgs", label: "Org + shared orgs" },
  { value: "public", label: "Public" }
];
function e_({ value: e, onChange: t, disabled: n, id: r }) {
  return /* @__PURE__ */ s(
    "select",
    {
      id: r,
      className: "nexus-work-visibility",
      value: e || "org_internal",
      disabled: n,
      onChange: (a) => t == null ? void 0 : t(a.target.value),
      children: Zv.map((a) => /* @__PURE__ */ s("option", { value: a.value, children: a.label }, a.value))
    }
  );
}
const t_ = [
  { value: "assignment", label: "Assignment (standing thread)" },
  { value: "follow", label: "Follow (notifications only)" },
  { value: "assignee", label: "Default assignee" }
], n_ = ["read_only", "draft", "submit"], r_ = [
  { value: "default", label: "Default notification channel" },
  { value: "latest_conversation_with_me", label: "Latest conversation with me" },
  { value: "dm", label: "Direct message" }
], Ps = "__custom__";
function s_({
  open: e,
  targetKind: t,
  targetId: n,
  agents: r = [],
  roles: a = [],
  threads: o = [],
  visibleConversationIds: l,
  initial: i,
  submitting: c,
  error: d,
  onSubmit: h,
  onClose: m
}) {
  var V, oe;
  const [p, C] = x((i == null ? void 0 : i.aiEmployeeId) || ""), [k, v] = x((i == null ? void 0 : i.mode) || "assignment"), [I, g] = x((i == null ? void 0 : i.role) || ""), [w, y] = x(""), [_, A] = x((i == null ? void 0 : i.rights) || "draft"), [T, M] = x(
    ((V = i == null ? void 0 : i.threadTarget) == null ? void 0 : V.kind) || "default"
  ), [D, N] = x(
    ((oe = i == null ? void 0 : i.threadTarget) == null ? void 0 : oe.kind) === "conversation" ? i.threadTarget.conversationId : ""
  ), [S, P] = x((i == null ? void 0 : i.instructionPrompt) || ""), [R, F] = x(
    (i == null ? void 0 : i.notifyChannel) || "default"
  );
  G(() => {
    var U, re, ce;
    e && (C((i == null ? void 0 : i.aiEmployeeId) || ((U = r[0]) == null ? void 0 : U.id) || ""), v((i == null ? void 0 : i.mode) || "assignment"), g((i == null ? void 0 : i.role) || ""), y(""), A((i == null ? void 0 : i.rights) || "draft"), M(((re = i == null ? void 0 : i.threadTarget) == null ? void 0 : re.kind) || "default"), N(
      ((ce = i == null ? void 0 : i.threadTarget) == null ? void 0 : ce.kind) === "conversation" ? i.threadTarget.conversationId : ""
    ), P((i == null ? void 0 : i.instructionPrompt) || ""), F((i == null ? void 0 : i.notifyChannel) || "default"));
  }, [e]);
  const q = de(
    () => Ph(o, l),
    [o, l]
  );
  if (!e) return null;
  const L = I === Ps ? w.trim() : I, j = !c && !!p && (T !== "conversation" || !!D), z = () => {
    if (!j) return;
    const U = T === "conversation" ? { kind: "conversation", conversationId: D } : { kind: T };
    h({
      targetKind: t,
      targetId: n,
      aiEmployeeId: p,
      mode: k,
      role: L || void 0,
      instructionPrompt: S.trim() || void 0,
      rights: _,
      threadTarget: U,
      notifyChannel: R
    });
  };
  return /* @__PURE__ */ s("div", { className: "nexus-work-assign-dialog", role: "dialog", "aria-modal": "true", "aria-label": "Assign an agent", children: /* @__PURE__ */ u("div", { className: "nexus-work-assign-dialog__panel", children: [
    /* @__PURE__ */ s("h3", { className: "nexus-work-assign-dialog__title", children: "Assign an agent" }),
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Agent" }),
      /* @__PURE__ */ u("select", { value: p, onChange: (U) => C(U.target.value), children: [
        /* @__PURE__ */ s("option", { value: "", children: "Select an agent…" }),
        r.map((U) => /* @__PURE__ */ s("option", { value: U.id, children: U.name }, U.id))
      ] })
    ] }),
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Mode" }),
      /* @__PURE__ */ s("select", { value: k, onChange: (U) => v(U.target.value), children: t_.map((U) => /* @__PURE__ */ s("option", { value: U.value, children: U.label }, U.value)) })
    ] }),
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Role" }),
      /* @__PURE__ */ u("select", { value: I, onChange: (U) => g(U.target.value), children: [
        /* @__PURE__ */ s("option", { value: "", children: "No specific role" }),
        a.map((U) => /* @__PURE__ */ s("option", { value: U.id, children: U.label }, U.id)),
        /* @__PURE__ */ s("option", { value: Ps, children: "Custom role…" })
      ] })
    ] }),
    I === Ps ? /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Custom role name" }),
      /* @__PURE__ */ s(
        "input",
        {
          type: "text",
          value: w,
          onChange: (U) => y(U.target.value),
          placeholder: "e.g. Release coordinator"
        }
      )
    ] }) : null,
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Rights" }),
      /* @__PURE__ */ s("select", { value: _, onChange: (U) => A(U.target.value), children: n_.map((U) => /* @__PURE__ */ s("option", { value: U, children: xl(U) }, U)) })
    ] }),
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Notify on" }),
      /* @__PURE__ */ u(
        "select",
        {
          value: T,
          onChange: (U) => M(U.target.value),
          children: [
            /* @__PURE__ */ s("option", { value: "default", children: "Default notification channel" }),
            /* @__PURE__ */ s("option", { value: "latest_conversation_with_me", children: "Latest conversation with me" }),
            /* @__PURE__ */ s("option", { value: "conversation", children: "Specific conversation…" })
          ]
        }
      )
    ] }),
    T === "conversation" ? /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Conversation" }),
      /* @__PURE__ */ u("select", { value: D, onChange: (U) => N(U.target.value), children: [
        /* @__PURE__ */ s("option", { value: "", children: "Select a conversation…" }),
        q.map((U) => /* @__PURE__ */ s("option", { value: U.id, children: U.title || U.id }, U.id))
      ] })
    ] }) : null,
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Notify channel" }),
      /* @__PURE__ */ s(
        "select",
        {
          value: R,
          onChange: (U) => F(U.target.value),
          children: r_.map((U) => /* @__PURE__ */ s("option", { value: U.value, children: U.label }, U.value))
        }
      )
    ] }),
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Instruction" }),
      /* @__PURE__ */ s(
        "textarea",
        {
          rows: 3,
          value: S,
          onChange: (U) => P(U.target.value),
          placeholder: "What should this agent do on this work?"
        }
      )
    ] }),
    d ? /* @__PURE__ */ s("div", { className: "nexus-work-assign-dialog__error", children: d }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-work-assign-dialog__actions", children: [
      /* @__PURE__ */ s("button", { type: "button", onClick: m, disabled: c, children: "Cancel" }),
      /* @__PURE__ */ s("button", { type: "button", onClick: z, disabled: !j, children: c ? "Assigning…" : "Assign" })
    ] })
  ] }) });
}
const a_ = [
  { value: "nexus_room", label: "Nexus room" },
  { value: "zoom", label: "Zoom" },
  { value: "teams", label: "Microsoft Teams" },
  { value: "google_meet", label: "Google Meet" },
  { value: "webex", label: "Webex" },
  { value: "custom", label: "Custom URL" }
], o_ = [
  { value: "daily", label: "Daily standup" },
  { value: "weekly", label: "Weekly" },
  { value: "custom", label: "Custom" }
], i_ = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
function l_({
  config: e,
  saving: t,
  error: n,
  onSave: r
}) {
  const [a, o] = x((e == null ? void 0 : e.ceremonies) || []), [l, i] = x((e == null ? void 0 : e.meetingProvider) || "nexus_room"), [c, d] = x((e == null ? void 0 : e.calendarId) || ""), [h, m] = x(
    String((e == null ? void 0 : e.updateDeadlineHours) ?? 24)
  ), [p, C] = x((e == null ? void 0 : e.agentSelfInvite) !== !1);
  G(() => {
    o((e == null ? void 0 : e.ceremonies) || []), i((e == null ? void 0 : e.meetingProvider) || "nexus_room"), d((e == null ? void 0 : e.calendarId) || ""), m(String((e == null ? void 0 : e.updateDeadlineHours) ?? 24)), C((e == null ? void 0 : e.agentSelfInvite) !== !1);
  }, [e]);
  const k = (w, y) => {
    o((_) => _.map((A, T) => T === w ? { ...A, ...y } : A));
  }, v = () => {
    o((w) => [...w, { kind: "weekly", hour: 9, dayOfWeek: 1 }]);
  }, I = (w) => {
    o((y) => y.filter((_, A) => A !== w));
  }, g = () => {
    const w = Number(h);
    r({
      ceremonies: a,
      meetingProvider: l,
      calendarId: c.trim() || void 0,
      updateDeadlineHours: Number.isFinite(w) && w > 0 ? Math.floor(w) : void 0,
      agentSelfInvite: p
    });
  };
  return /* @__PURE__ */ u("section", { className: "nexus-work-scrum", children: [
    /* @__PURE__ */ s("h4", { className: "nexus-work-scrum__title", children: "Scrum" }),
    /* @__PURE__ */ u("div", { className: "nexus-work-scrum__ceremonies", children: [
      /* @__PURE__ */ u("div", { className: "nexus-work-scrum__ceremonies-head", children: [
        /* @__PURE__ */ s("span", { children: "Ceremonies" }),
        /* @__PURE__ */ s("button", { type: "button", onClick: v, children: "+ Add ceremony" })
      ] }),
      a.length === 0 ? /* @__PURE__ */ s("p", { className: "nexus-work-scrum__empty", children: "No ceremonies yet." }) : /* @__PURE__ */ s("ul", { className: "nexus-work-scrum__list", children: a.map((w, y) => /* @__PURE__ */ u("li", { className: "nexus-work-scrum__row", children: [
        /* @__PURE__ */ s(
          "select",
          {
            value: w.kind,
            onChange: (_) => k(y, { kind: _.target.value }),
            children: o_.map((_) => /* @__PURE__ */ s("option", { value: _.value, children: _.label }, _.value))
          }
        ),
        w.kind === "weekly" ? /* @__PURE__ */ s(
          "select",
          {
            value: w.dayOfWeek ?? 1,
            onChange: (_) => k(y, { dayOfWeek: Number(_.target.value) }),
            children: i_.map((_, A) => /* @__PURE__ */ s("option", { value: A, children: _ }, _))
          }
        ) : null,
        /* @__PURE__ */ s(
          "input",
          {
            type: "number",
            min: 0,
            max: 23,
            value: w.hour ?? 9,
            onChange: (_) => k(y, { hour: Number(_.target.value) }),
            "aria-label": "Hour (UTC)"
          }
        ),
        /* @__PURE__ */ s("button", { type: "button", onClick: () => I(y), children: "Remove" })
      ] }, y)) })
    ] }),
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Meeting provider" }),
      /* @__PURE__ */ s("select", { value: l, onChange: (w) => i(w.target.value), children: a_.map((w) => /* @__PURE__ */ s("option", { value: w.value, children: w.label }, w.value)) })
    ] }),
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Calendar id (optional)" }),
      /* @__PURE__ */ s(
        "input",
        {
          type: "text",
          value: c,
          onChange: (w) => d(w.target.value),
          placeholder: "Calendar to schedule ceremonies on"
        }
      )
    ] }),
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Ticket update deadline (hours before)" }),
      /* @__PURE__ */ s(
        "input",
        {
          type: "number",
          min: 1,
          value: h,
          onChange: (w) => m(w.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ u("label", { className: "nexus-work-field nexus-work-field--inline", children: [
      /* @__PURE__ */ s(
        "input",
        {
          type: "checkbox",
          checked: p,
          onChange: (w) => C(w.target.checked)
        }
      ),
      /* @__PURE__ */ s("span", { children: "Agent joins the meeting as a participant" })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-work-scrum__error", children: n }) : null,
    /* @__PURE__ */ s("div", { className: "nexus-work-scrum__actions", children: /* @__PURE__ */ s("button", { type: "button", onClick: g, disabled: t, children: t ? "Saving…" : "Save scrum settings" }) })
  ] });
}
function c_({ role: e }) {
  const t = Lh(e), n = $h(e);
  return /* @__PURE__ */ s("span", { className: `nexus-work-role-badge nexus-work-role-badge--${n}`, title: t, children: t });
}
function il({ automation: e }) {
  const t = Uh(e), n = Dh(e);
  return /* @__PURE__ */ s("span", { className: `nexus-work-automation-badge nexus-work-automation-badge--${n}`, title: t, children: t });
}
const ll = [
  { value: "off", label: "Off" },
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" }
];
function cl(e) {
  return e === "daily" || e === "weekly" ? e : "off";
}
function W_({
  agents: e,
  automation: t,
  scrum: n,
  assignableAgents: r,
  roles: a,
  threads: o,
  visibleConversationIds: l,
  saving: i,
  error: c,
  onAssignAgent: d,
  onRemoveAgent: h,
  onUpdateAutomation: m,
  onUpdateScrum: p
}) {
  var T, M;
  const [C, k] = x(!1), [v, I] = x(null), g = (t == null ? void 0 : t.paused) === !0, w = cl((T = t == null ? void 0 : t.recap) == null ? void 0 : T.kind), y = cl((M = t == null ? void 0 : t.report) == null ? void 0 : M.kind), _ = (D, N) => {
    const S = { ...t || {} };
    N === "off" ? delete S[D] : S[D] = { kind: N, hour: 9 }, m(S);
  }, A = () => {
    m({ ...t || {}, paused: !g });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-work-project-settings", children: [
    /* @__PURE__ */ u("section", { className: "nexus-work-project-settings__agents", children: [
      /* @__PURE__ */ u("div", { className: "nexus-work-project-settings__head", children: [
        /* @__PURE__ */ s("h4", { children: "Agents" }),
        /* @__PURE__ */ s("button", { type: "button", onClick: () => k(!0), children: "+ Add agent" })
      ] }),
      e.length === 0 ? /* @__PURE__ */ s("p", { className: "nexus-work-project-settings__empty", children: "No agents assigned yet." }) : /* @__PURE__ */ s("ul", { className: "nexus-work-project-settings__agent-list", children: e.map((D) => /* @__PURE__ */ u("li", { className: "nexus-work-project-settings__agent", children: [
        /* @__PURE__ */ s("span", { className: "nexus-work-project-settings__agent-name", children: D.agentName }),
        D.role ? /* @__PURE__ */ s(c_, { role: { role: D.role } }) : null,
        /* @__PURE__ */ s("span", { className: "nexus-work-project-settings__agent-rights", children: xl(D.rights) }),
        /* @__PURE__ */ s(il, { automation: { status: D.status } }),
        /* @__PURE__ */ s("button", { type: "button", onClick: () => h(D.id), children: "Remove" })
      ] }, D.id)) })
    ] }),
    /* @__PURE__ */ u("section", { className: "nexus-work-project-settings__automation", children: [
      /* @__PURE__ */ u("h4", { children: [
        "Automations ",
        /* @__PURE__ */ s(il, { automation: t })
      ] }),
      /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
        /* @__PURE__ */ s("span", { children: "Recap frequency" }),
        /* @__PURE__ */ s("select", { value: w, onChange: (D) => _("recap", D.target.value), children: ll.map((D) => /* @__PURE__ */ s("option", { value: D.value, children: D.label }, D.value)) })
      ] }),
      /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
        /* @__PURE__ */ s("span", { children: "Report frequency" }),
        /* @__PURE__ */ s("select", { value: y, onChange: (D) => _("report", D.target.value), children: ll.map((D) => /* @__PURE__ */ s("option", { value: D.value, children: D.label }, D.value)) })
      ] }),
      /* @__PURE__ */ u("label", { className: "nexus-work-field nexus-work-field--inline", children: [
        /* @__PURE__ */ s("input", { type: "checkbox", checked: g, onChange: A }),
        /* @__PURE__ */ s("span", { children: "Pause all agent automations on this project" })
      ] })
    ] }),
    /* @__PURE__ */ s(l_, { config: n, saving: i, onSave: p }),
    c ? /* @__PURE__ */ s("div", { className: "nexus-work-project-settings__error", children: c }) : null,
    /* @__PURE__ */ s(
      s_,
      {
        open: C,
        targetKind: "project",
        targetId: "",
        agents: r,
        roles: a,
        threads: o,
        visibleConversationIds: l,
        submitting: i,
        error: v,
        onSubmit: (D) => {
          I(null), d(D), k(!1);
        },
        onClose: () => {
          k(!1), I(null);
        }
      }
    )
  ] });
}
function H_({
  drafts: e,
  onApprove: t,
  onApply: n,
  onDiscard: r,
  emptyLabel: a
}) {
  const o = de(() => Bh(e), [e]);
  return o.length ? /* @__PURE__ */ s("ul", { className: "nexus-work-draft-queue", children: o.map((l) => /* @__PURE__ */ u("li", { className: "nexus-work-draft-queue__row", children: [
    /* @__PURE__ */ s("span", { className: "nexus-work-draft-queue__kind", children: l.targetKind }),
    /* @__PURE__ */ s("span", { className: "nexus-work-draft-queue__author", children: l.authorLabel }),
    /* @__PURE__ */ s("span", { className: "nexus-work-draft-queue__status", children: l.statusLabel }),
    /* @__PURE__ */ u("span", { className: "nexus-work-draft-queue__actions", children: [
      t ? /* @__PURE__ */ s("button", { type: "button", onClick: () => t(l.id), children: "Approve" }) : null,
      n ? /* @__PURE__ */ s("button", { type: "button", onClick: () => n(l.id), children: "Apply" }) : null,
      r ? /* @__PURE__ */ s("button", { type: "button", onClick: () => r(l.id), children: "Discard" }) : null
    ] })
  ] }, l.id)) }) : /* @__PURE__ */ s("div", { className: "nexus-work-draft-queue nexus-work-draft-queue--empty", children: a ?? "No drafts awaiting review" });
}
const u_ = [
  { value: "read", label: "Can view" },
  { value: "comment", label: "Can comment" },
  { value: "write", label: "Can edit" }
], d_ = [
  { value: "none", label: "No AI access" },
  { value: "read", label: "AI may read" },
  { value: "read_write", label: "AI may read and write" }
];
function z_({
  open: e,
  targetKind: t,
  targetId: n,
  submitting: r,
  error: a,
  onSubmit: o,
  onClose: l
}) {
  const [i, c] = x("org"), [d, h] = x(""), [m, p] = x("read"), [C, k] = x("none"), [v, I] = x("");
  if (G(() => {
    e && (c("org"), h(""), p("read"), k("none"), I(""));
  }, [e]), !e) return null;
  const g = !r && !!d.trim(), w = () => {
    g && o({
      targetKind: t,
      targetId: n,
      target: {
        kind: i,
        id: d.trim(),
        ...v.trim() ? { regionId: v.trim() } : {}
      },
      access: m,
      aiAccess: C
    });
  };
  return /* @__PURE__ */ s("div", { className: "nexus-work-share-dialog", role: "dialog", "aria-modal": "true", "aria-label": "Share", children: /* @__PURE__ */ u("div", { className: "nexus-work-share-dialog__panel", children: [
    /* @__PURE__ */ u("h3", { className: "nexus-work-share-dialog__title", children: [
      "Share this ",
      t
    ] }),
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Share with" }),
      /* @__PURE__ */ s("select", { value: i, onChange: (y) => c(y.target.value), children: Oh().map((y) => /* @__PURE__ */ s("option", { value: y.value, children: y.label }, y.value)) })
    ] }),
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Target id" }),
      /* @__PURE__ */ s(
        "input",
        {
          type: "text",
          value: d,
          onChange: (y) => h(y.target.value),
          placeholder: "org / user / team / agent id"
        }
      )
    ] }),
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Access" }),
      /* @__PURE__ */ s("select", { value: m, onChange: (y) => p(y.target.value), children: u_.map((y) => /* @__PURE__ */ s("option", { value: y.value, children: y.label }, y.value)) })
    ] }),
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "AI access" }),
      /* @__PURE__ */ s("select", { value: C, onChange: (y) => k(y.target.value), children: d_.map((y) => /* @__PURE__ */ s("option", { value: y.value, children: y.label }, y.value)) })
    ] }),
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Region (optional — federated share)" }),
      /* @__PURE__ */ s(
        "input",
        {
          type: "text",
          value: v,
          onChange: (y) => I(y.target.value),
          placeholder: "e.g. eu-west"
        }
      )
    ] }),
    v.trim() ? /* @__PURE__ */ s("p", { className: "nexus-work-share-dialog__hint", children: "This share is federated and stays pending until that region accepts it." }) : null,
    a ? /* @__PURE__ */ s("div", { className: "nexus-work-share-dialog__error", children: a }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-work-share-dialog__actions", children: [
      /* @__PURE__ */ s("button", { type: "button", onClick: l, disabled: r, children: "Cancel" }),
      /* @__PURE__ */ s("button", { type: "button", onClick: w, disabled: !g, children: r ? "Sharing…" : "Share" })
    ] })
  ] }) });
}
function h_(e) {
  if (!e) return "—";
  const t = Object.keys(e);
  return t.length ? t.map((n) => `${n}: ${String(e[n]).slice(0, 40)}`).join(", ") : "—";
}
function V_({
  requests: e,
  onApprove: t,
  onReject: n,
  emptyLabel: r
}) {
  return e.length ? /* @__PURE__ */ s("ul", { className: "nexus-work-request-queue", children: e.map((a) => /* @__PURE__ */ u("li", { className: "nexus-work-request-queue__row", children: [
    /* @__PURE__ */ s("span", { className: "nexus-work-request-queue__kind", children: a.kind }),
    /* @__PURE__ */ s("span", { className: "nexus-work-request-queue__requester", children: a.requesterLabel || "—" }),
    /* @__PURE__ */ s("span", { className: "nexus-work-request-queue__payload", children: h_(a.payload) }),
    /* @__PURE__ */ s("span", { className: "nexus-work-request-queue__note", children: a.note || "—" }),
    /* @__PURE__ */ u("span", { className: "nexus-work-request-queue__actions", children: [
      t ? /* @__PURE__ */ s("button", { type: "button", onClick: () => t(a.id), children: "Approve" }) : null,
      n ? /* @__PURE__ */ s("button", { type: "button", onClick: () => n(a.id), children: "Reject" }) : null
    ] })
  ] }, a.id)) }) : /* @__PURE__ */ s("div", { className: "nexus-work-request-queue nexus-work-request-queue--empty", children: r ?? "No pending requests" });
}
function K_({
  tasks: e,
  statuses: t = qh,
  onMove: n,
  onOpen: r,
  emptyLabel: a
}) {
  const o = de(() => jh(e, t), [e, t]), [l, i] = x(null), c = (d, h) => {
    const m = l;
    if (i(null), !m || !n) return;
    const p = o[d].filter((k) => k.id !== m.id), C = typeof h == "number" ? h : p.length;
    n(Fh(m, d, C, p));
  };
  return /* @__PURE__ */ s("div", { className: "nexus-work-board", children: t.map((d) => /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-work-board__column",
      onDragOver: (h) => h.preventDefault(),
      onDrop: () => c(d),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-work-board__column-head", children: [
          /* @__PURE__ */ s("span", { children: ea(d) }),
          /* @__PURE__ */ s("span", { className: "nexus-work-board__count", children: o[d].length })
        ] }),
        /* @__PURE__ */ s("div", { className: "nexus-work-board__column-body", children: o[d].length === 0 ? /* @__PURE__ */ s("div", { className: "nexus-work-board__empty", children: a ?? "No tasks" }) : o[d].map((h, m) => /* @__PURE__ */ u(
          "div",
          {
            className: "nexus-work-board__card",
            draggable: !0,
            onDragStart: () => i(h),
            onDragOver: (p) => p.preventDefault(),
            onDrop: (p) => {
              p.stopPropagation(), c(d, m);
            },
            onClick: () => r == null ? void 0 : r(h.id),
            children: [
              /* @__PURE__ */ s("div", { className: "nexus-work-board__card-title", children: h.title }),
              /* @__PURE__ */ u("div", { className: "nexus-work-board__card-meta", children: [
                h.priority ? /* @__PURE__ */ s("span", { className: `nexus-work-board__priority nexus-work-board__priority--${h.priority}`, children: h.priority }) : null,
                h.dueDate ? /* @__PURE__ */ s("span", { className: "nexus-work-board__due", children: h.dueDate }) : null
              ] })
            ]
          },
          h.id
        )) })
      ]
    },
    d
  )) });
}
function G_({ tasks: e, onOpen: t, emptyLabel: n }) {
  return e.length ? /* @__PURE__ */ s("ul", { className: "nexus-work-task-list", children: e.map((r) => /* @__PURE__ */ u(
    "li",
    {
      className: "nexus-work-task-list__row",
      onClick: () => t == null ? void 0 : t(r.id),
      style: { cursor: t ? "pointer" : void 0 },
      children: [
        /* @__PURE__ */ s("span", { className: "nexus-work-task-list__title", children: r.title }),
        /* @__PURE__ */ s("span", { className: `nexus-work-task-list__status nexus-work-task-list__status--${r.status || "open"}`, children: ea(r.status) }),
        /* @__PURE__ */ s("span", { className: "nexus-work-task-list__priority", children: kl(r.priority) }),
        r.identityLabel ? /* @__PURE__ */ s("span", { className: "nexus-work-task-list__identity", children: r.identityLabel }) : null,
        r.dueDate ? /* @__PURE__ */ s("span", { className: "nexus-work-task-list__due", children: r.dueDate }) : null
      ]
    },
    r.id
  )) }) : /* @__PURE__ */ s("div", { className: "nexus-work-task-list nexus-work-task-list--empty", children: n ?? "No tasks" });
}
function Y_({ projects: e, onOpen: t, emptyLabel: n }) {
  return e.length ? /* @__PURE__ */ s("ul", { className: "nexus-work-project-list", children: e.map((r) => /* @__PURE__ */ u(
    "li",
    {
      className: "nexus-work-project-list__row",
      onClick: () => t == null ? void 0 : t(r.id),
      style: { cursor: t ? "pointer" : void 0 },
      children: [
        /* @__PURE__ */ s("span", { className: "nexus-work-project-list__name", children: r.name }),
        r.key ? /* @__PURE__ */ s("span", { className: "nexus-work-project-list__key", children: r.key }) : null,
        /* @__PURE__ */ s("span", { className: "nexus-work-project-list__type", children: r.projectType || "general" }),
        /* @__PURE__ */ s("span", { className: `nexus-work-project-list__status nexus-work-project-list__status--${r.status || "active"}`, children: r.status || "active" }),
        typeof r.tasksCount == "number" ? /* @__PURE__ */ u("span", { className: "nexus-work-project-list__count", children: [
          r.tasksCount,
          " tasks"
        ] }) : null,
        r.identityLabel ? /* @__PURE__ */ s("span", { className: "nexus-work-project-list__identity", children: r.identityLabel }) : null
      ]
    },
    r.id
  )) }) : /* @__PURE__ */ s("div", { className: "nexus-work-project-list nexus-work-project-list--empty", children: n ?? "No projects" });
}
function m_({ events: e, emptyLabel: t }) {
  return e.length ? /* @__PURE__ */ s("ul", { className: "nexus-work-history", children: e.map((n) => /* @__PURE__ */ u("li", { className: "nexus-work-history__row", children: [
    /* @__PURE__ */ s("span", { className: "nexus-work-history__action", children: n.action }),
    /* @__PURE__ */ s("span", { className: "nexus-work-history__actor", children: Wh(n.editorRef) }),
    n.note ? /* @__PURE__ */ s("span", { className: "nexus-work-history__note", children: n.note }) : null,
    n.createdAt ? /* @__PURE__ */ s("span", { className: "nexus-work-history__at", children: n.createdAt }) : null
  ] }, n.id)) }) : /* @__PURE__ */ s("div", { className: "nexus-work-history nexus-work-history--empty", children: t ?? "No history" });
}
function J_({ binding: e }) {
  var r;
  if (!((r = e == null ? void 0 : e.externalSource) != null && r.slug)) return null;
  const t = e.externalSource.slug, n = e.mode || "transparent";
  return /* @__PURE__ */ u("span", { className: "nexus-work-external-badge", title: `${t} · ${n}`, children: [
    /* @__PURE__ */ s("span", { className: "nexus-work-external-badge__source", children: t }),
    /* @__PURE__ */ s("span", { className: `nexus-work-external-badge__mode nexus-work-external-badge__mode--${n}`, children: n }),
    e.externalUrl ? /* @__PURE__ */ s(
      "a",
      {
        className: "nexus-work-external-badge__link",
        href: e.externalUrl,
        target: "_blank",
        rel: "noreferrer noopener",
        children: "Open"
      }
    ) : null
  ] });
}
function X_({ notes: e, onOpen: t, onMine: n, emptyLabel: r }) {
  return e.length ? /* @__PURE__ */ s("ul", { className: "nexus-work-notes", children: e.map((a) => {
    var o;
    return /* @__PURE__ */ u("li", { className: "nexus-work-notes__row", children: [
      /* @__PURE__ */ s(
        "span",
        {
          className: "nexus-work-notes__title",
          onClick: () => t == null ? void 0 : t(a.id),
          style: { cursor: t ? "pointer" : void 0 },
          children: a.title
        }
      ),
      /* @__PURE__ */ s("span", { className: "nexus-work-notes__type", children: a.noteType || "note" }),
      /* @__PURE__ */ s("span", { className: `nexus-work-notes__lifecycle nexus-work-notes__lifecycle--${a.lifecycle || "fresh"}`, children: a.lifecycle || "fresh" }),
      /* @__PURE__ */ s("span", { className: "nexus-work-notes__priority", children: a.priority || "normal" }),
      a.agentFacing ? /* @__PURE__ */ s("span", { className: "nexus-work-notes__agent", children: "agent-facing" }) : null,
      (o = a.tags) != null && o.length ? /* @__PURE__ */ s("span", { className: "nexus-work-notes__tags", children: a.tags.join(", ") }) : null,
      n && a.lifecycle !== "mined" ? /* @__PURE__ */ s("button", { type: "button", onClick: () => n(a.id), children: "Mine" }) : null
    ] }, a.id);
  }) }) : /* @__PURE__ */ s("div", { className: "nexus-work-notes nexus-work-notes--empty", children: r ?? "No notes" });
}
function Q_({
  task: e,
  comments: t = [],
  history: n = [],
  onAddComment: r,
  onSetVisibility: a,
  onWatch: o,
  onUnwatch: l
}) {
  var m;
  const [i, c] = x(""), d = (e.watchers || []).length > 0, h = () => {
    const p = i.trim();
    !p || !r || (r(p), c(""));
  };
  return /* @__PURE__ */ u("div", { className: "nexus-work-task-detail", children: [
    /* @__PURE__ */ u("header", { className: "nexus-work-task-detail__header", children: [
      /* @__PURE__ */ s("h3", { className: "nexus-work-task-detail__title", children: e.title }),
      /* @__PURE__ */ s("span", { className: `nexus-work-task-detail__status nexus-work-task-detail__status--${e.status || "open"}`, children: ea(e.status) }),
      /* @__PURE__ */ s("span", { className: "nexus-work-task-detail__priority", children: kl(e.priority) }),
      /* @__PURE__ */ s(Jv, { provenance: e.provenance }),
      /* @__PURE__ */ s(Xv, { editorRef: e.editorRef })
    ] }),
    e.description ? /* @__PURE__ */ s("p", { className: "nexus-work-task-detail__description", children: e.description }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-work-task-detail__meta", children: [
      e.assignedUserId || e.assignedAiEmployeeId ? /* @__PURE__ */ u("span", { className: "nexus-work-task-detail__assignee", children: [
        "Assigned: ",
        e.assignedAiEmployeeId ? "agent" : "member"
      ] }) : null,
      e.dueDate ? /* @__PURE__ */ u("span", { className: "nexus-work-task-detail__due", children: [
        "Due ",
        e.dueDate
      ] }) : null,
      a ? /* @__PURE__ */ s(e_, { value: e.visibility, onChange: a }) : null,
      o || l ? /* @__PURE__ */ s("button", { type: "button", onClick: d ? l : o, children: d ? "Unwatch" : "Watch" }) : null
    ] }),
    (m = e.links) != null && m.length ? /* @__PURE__ */ s("ul", { className: "nexus-work-task-detail__links", children: e.links.map((p) => /* @__PURE__ */ s("li", { children: p.label || `${p.entityType} ${p.entityId}` }, `${p.entityType}:${p.entityId}`)) }) : null,
    /* @__PURE__ */ u("section", { className: "nexus-work-task-detail__comments", children: [
      /* @__PURE__ */ s("h4", { children: "Comments" }),
      t.length === 0 ? /* @__PURE__ */ s("p", { className: "nexus-work-task-detail__empty", children: "No comments yet." }) : /* @__PURE__ */ s("ul", { children: t.map((p) => /* @__PURE__ */ u("li", { className: "nexus-work-task-detail__comment", children: [
        /* @__PURE__ */ s("span", { className: "nexus-work-task-detail__comment-author", children: p.authorLabel || "Member" }),
        /* @__PURE__ */ s("span", { className: "nexus-work-task-detail__comment-body", children: p.body })
      ] }, p.id)) }),
      r ? /* @__PURE__ */ u("div", { className: "nexus-work-task-detail__add-comment", children: [
        /* @__PURE__ */ s(
          "textarea",
          {
            value: i,
            onChange: (p) => c(p.target.value),
            rows: 2,
            placeholder: "Add a comment…"
          }
        ),
        /* @__PURE__ */ s("button", { type: "button", onClick: h, disabled: !i.trim(), children: "Comment" })
      ] }) : null
    ] }),
    /* @__PURE__ */ u("section", { className: "nexus-work-task-detail__history", children: [
      /* @__PURE__ */ s("h4", { children: "History" }),
      /* @__PURE__ */ s(m_, { events: n })
    ] })
  ] });
}
function Z_({ project: e }) {
  var t, n;
  return /* @__PURE__ */ u("div", { className: "nexus-work-project-detail", children: [
    /* @__PURE__ */ u("header", { className: "nexus-work-project-detail__header", children: [
      /* @__PURE__ */ s("h3", { className: "nexus-work-project-detail__title", children: e.name }),
      e.key ? /* @__PURE__ */ s("span", { className: "nexus-work-project-detail__key", children: e.key }) : null,
      /* @__PURE__ */ s("span", { className: "nexus-work-project-detail__type", children: e.projectType || "general" }),
      /* @__PURE__ */ s("span", { className: `nexus-work-project-detail__status nexus-work-project-detail__status--${e.status || "active"}`, children: e.status || "active" }),
      typeof e.tasksCount == "number" ? /* @__PURE__ */ u("span", { className: "nexus-work-project-detail__count", children: [
        e.tasksCount,
        " tasks"
      ] }) : null
    ] }),
    e.description ? /* @__PURE__ */ s("p", { className: "nexus-work-project-detail__description", children: e.description }) : null,
    /* @__PURE__ */ u("section", { className: "nexus-work-project-detail__milestones", children: [
      /* @__PURE__ */ s("h4", { children: "Milestones" }),
      (t = e.milestones) != null && t.length ? /* @__PURE__ */ s("ul", { children: e.milestones.map((r) => /* @__PURE__ */ u("li", { className: "nexus-work-project-detail__milestone", children: [
        /* @__PURE__ */ s("span", { children: r.name }),
        r.status ? /* @__PURE__ */ s("span", { className: "nexus-work-project-detail__milestone-status", children: r.status }) : null,
        r.dueDate ? /* @__PURE__ */ s("span", { className: "nexus-work-project-detail__milestone-due", children: r.dueDate }) : null
      ] }, r.id)) }) : /* @__PURE__ */ s("p", { className: "nexus-work-project-detail__empty", children: "No milestones." })
    ] }),
    /* @__PURE__ */ u("section", { className: "nexus-work-project-detail__shares", children: [
      /* @__PURE__ */ s("h4", { children: "Shared with" }),
      (n = e.shares) != null && n.length ? /* @__PURE__ */ s("ul", { children: e.shares.map((r) => {
        var a;
        return /* @__PURE__ */ u("li", { className: "nexus-work-project-detail__share", children: [
          /* @__PURE__ */ s("span", { children: ((a = r.target) == null ? void 0 : a.kind) || "target" }),
          r.access ? /* @__PURE__ */ s("span", { className: "nexus-work-project-detail__share-access", children: r.access }) : null,
          /* @__PURE__ */ s(Qv, { share: r })
        ] }, r.id);
      }) }) : /* @__PURE__ */ s("p", { className: "nexus-work-project-detail__empty", children: "Not shared." })
    ] })
  ] });
}
const f_ = [
  { value: "transparent", label: "Transparent (live, no local copy)" },
  { value: "ref", label: "Reference (local handle)" },
  { value: "mirror", label: "Mirror (synced copy)" }
];
function eb({
  sources: e,
  value: t,
  onChange: n,
  disabled: r
}) {
  const a = t || (e[0] ? { ...e[0], mode: "transparent" } : null), o = a ? `${a.providerId}:${a.slug}` : "", l = (i) => {
    !a || !n || n({ ...a, ...i });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-work-external-picker", children: [
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "External source" }),
      /* @__PURE__ */ u(
        "select",
        {
          value: o,
          disabled: r,
          onChange: (i) => {
            const [c, d] = i.target.value.split(":");
            l({ providerId: c, slug: d });
          },
          children: [
            e.length === 0 ? /* @__PURE__ */ s("option", { value: "", children: "No sources available" }) : null,
            e.map((i) => /* @__PURE__ */ s("option", { value: `${i.providerId}:${i.slug}`, children: i.label || i.slug }, `${i.providerId}:${i.slug}`))
          ]
        }
      )
    ] }),
    /* @__PURE__ */ u("label", { className: "nexus-work-field", children: [
      /* @__PURE__ */ s("span", { children: "Mode" }),
      /* @__PURE__ */ s(
        "select",
        {
          value: (a == null ? void 0 : a.mode) || "transparent",
          disabled: r,
          onChange: (i) => l({ mode: i.target.value }),
          children: f_.map((i) => /* @__PURE__ */ s("option", { value: i.value, children: i.label }, i.value))
        }
      )
    ] })
  ] });
}
const ul = "__unassigned__";
function tb({ tasks: e, phases: t, onMove: n, onOpen: r, emptyLabel: a }) {
  const o = de(() => Hh(e, t), [e, t]), [l, i] = x(null), c = (h, m) => {
    var I;
    const p = l;
    if (i(null), !p || !n) return;
    const k = ((h ? (I = o.phases.find((g) => g.id === h)) == null ? void 0 : I.tasks : o.unassigned) || []).filter((g) => g.id !== p.id), v = typeof m == "number" ? m : k.length;
    n(zh(p, h, v, k));
  }, d = [
    ...o.phases.map((h) => ({ id: h.id, name: h.name, tasks: h.tasks })),
    { id: ul, name: "Unassigned", tasks: o.unassigned }
  ];
  return /* @__PURE__ */ s("div", { className: "nexus-work-phase-board", children: d.map((h) => {
    const m = h.id === ul ? null : h.id;
    return /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-work-phase-board__column",
        onDragOver: (p) => p.preventDefault(),
        onDrop: () => c(m),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-work-phase-board__head", children: [
            /* @__PURE__ */ s("span", { children: h.name }),
            /* @__PURE__ */ s("span", { className: "nexus-work-phase-board__count", children: h.tasks.length })
          ] }),
          /* @__PURE__ */ s("div", { className: "nexus-work-phase-board__body", children: h.tasks.length === 0 ? /* @__PURE__ */ s("div", { className: "nexus-work-phase-board__empty", children: a ?? "No tasks" }) : h.tasks.map((p, C) => /* @__PURE__ */ u(
            "div",
            {
              className: "nexus-work-phase-board__card",
              draggable: !0,
              onDragStart: () => i(p),
              onDragOver: (k) => k.preventDefault(),
              onDrop: (k) => {
                k.stopPropagation(), c(m, C);
              },
              onClick: () => r == null ? void 0 : r(p.id),
              children: [
                /* @__PURE__ */ s("div", { className: "nexus-work-phase-board__card-title", children: p.title }),
                p.status ? /* @__PURE__ */ s("span", { className: "nexus-work-phase-board__status", children: p.status }) : null
              ]
            },
            p.id
          )) })
        ]
      },
      h.id
    );
  }) });
}
const dl = 34, Ls = 200, hl = 760, $s = 10, ml = 22;
function nb({
  tasks: e,
  baseline: t,
  milestones: n,
  phases: r,
  dependencies: a,
  onOpen: o,
  emptyLabel: l
}) {
  const i = de(
    () => Vh(e, { baseline: t, milestones: n, phases: r, dependencies: a }),
    [e, t, n, r, a]
  );
  if (!i.rows.length)
    return /* @__PURE__ */ s("div", { className: "nexus-work-gantt nexus-work-gantt--empty", children: l ?? "No tasks" });
  const c = i.range, d = c ? c.start.getTime() : Date.now(), h = c ? c.end.getTime() : d + 864e5, m = Math.max(1, h - d), p = (g) => Ls + $s + (g.getTime() - d) / m * (hl - $s * 2), C = Ls + hl, k = ml + i.rows.length * dl + 8, v = (g) => ml + g * dl, I = (g, w, y, _) => g ? /* @__PURE__ */ s(
    "rect",
    {
      className: _,
      x: p(g.start),
      y: w,
      width: Math.max(2, p(g.end) - p(g.start)),
      height: y,
      rx: 2
    }
  ) : null;
  return /* @__PURE__ */ s("div", { className: "nexus-work-gantt", children: /* @__PURE__ */ u("svg", { width: C, height: k, role: "img", "aria-label": "Gantt chart", children: [
    /* @__PURE__ */ s("text", { className: "nexus-work-gantt__axis", x: Ls + $s, y: 14, children: c ? `${c.start.toISOString().slice(0, 10)} → ${c.end.toISOString().slice(0, 10)}` : "" }),
    i.rows.map((g, w) => {
      const y = v(w);
      return /* @__PURE__ */ u("g", { onClick: () => o == null ? void 0 : o(g.id), style: { cursor: o ? "pointer" : void 0 }, children: [
        /* @__PURE__ */ u("text", { className: "nexus-work-gantt__label", x: 0, y: y + 20, children: [
          g.phaseName ? `${g.phaseName} · ` : "",
          g.title
        ] }),
        I(g.baseline, y + 4, 6, "nexus-work-gantt__baseline"),
        I(g.planned, y + 12, 8, "nexus-work-gantt__planned"),
        I(g.actual, y + 22, 5, "nexus-work-gantt__actual"),
        g.milestones.map((_) => /* @__PURE__ */ s(
          "polygon",
          {
            className: "nexus-work-gantt__milestone",
            points: `${p(_.date)},${y + 10} ${p(_.date) + 5},${y + 16} ${p(_.date)},${y + 22} ${p(_.date) - 5},${y + 16}`,
            children: /* @__PURE__ */ s("title", { children: _.name })
          },
          _.id
        ))
      ] }, g.id);
    }),
    i.rows.map(
      (g, w) => g.dependencies.map((y) => {
        const _ = i.rows.findIndex((P) => P.id === y.to), A = g.planned, T = _ >= 0 ? i.rows[_].planned : null;
        if (!A || !T) return null;
        const M = p(A.end), D = v(w) + 16, N = p(T.start), S = v(_) + 16;
        return /* @__PURE__ */ s(
          "line",
          {
            className: "nexus-work-gantt__dep",
            x1: M,
            y1: D,
            x2: N,
            y2: S
          },
          `${y.from}-${y.to}`
        );
      })
    )
  ] }) });
}
function rb({
  results: e,
  selectedId: t,
  preview: n,
  query: r,
  loading: a,
  onQueryChange: o,
  onSelect: l,
  emptyLabel: i,
  previewEmptyLabel: c
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-work-search-preview", children: [
    /* @__PURE__ */ u("div", { className: "nexus-work-search-preview__list", children: [
      /* @__PURE__ */ s(
        "input",
        {
          className: "nexus-work-search-preview__input",
          type: "search",
          value: r ?? "",
          placeholder: "Search…",
          onChange: (d) => o == null ? void 0 : o(d.target.value)
        }
      ),
      a ? /* @__PURE__ */ s("div", { className: "nexus-work-search-preview__loading", children: "Loading…" }) : e.length === 0 ? /* @__PURE__ */ s("div", { className: "nexus-work-search-preview__empty", children: i ?? "No results" }) : /* @__PURE__ */ s("ul", { children: e.map((d) => /* @__PURE__ */ u(
        "li",
        {
          className: `nexus-work-search-preview__row${d.id === t ? " nexus-work-search-preview__row--active" : ""}`,
          onClick: () => l == null ? void 0 : l(d.id),
          children: [
            /* @__PURE__ */ s("div", { className: "nexus-work-search-preview__row-title", children: d.title }),
            d.snippet ? /* @__PURE__ */ s("div", { className: "nexus-work-search-preview__row-snippet", children: d.snippet }) : null,
            /* @__PURE__ */ u("div", { className: "nexus-work-search-preview__row-meta", children: [
              /* @__PURE__ */ s("span", { className: "nexus-work-search-preview__kind", children: d.kind }),
              d.status ? /* @__PURE__ */ s("span", { children: d.status }) : null,
              d.priority ? /* @__PURE__ */ s("span", { children: d.priority }) : null
            ] })
          ]
        },
        d.id
      )) })
    ] }),
    /* @__PURE__ */ s("div", { className: "nexus-work-search-preview__preview", children: n ?? /* @__PURE__ */ s("div", { className: "nexus-work-search-preview__preview-empty", children: c ?? "Select an item to preview" }) })
  ] });
}
function sb({ value: e, options: t, onChange: n }) {
  return /* @__PURE__ */ s("div", { className: "nexus-work-perspective-switcher", role: "tablist", children: t.map((r) => /* @__PURE__ */ s(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": r.id === e,
      className: `nexus-work-perspective-switcher__tab${r.id === e ? " nexus-work-perspective-switcher__tab--active" : ""}`,
      onClick: () => n(r.id),
      children: r.label
    },
    r.id
  )) });
}
export {
  xg as AdminRoutes,
  si as ApprovalsStrip,
  ki as AskUserChoiceWidget,
  ib as CHAT_COMMAND_CAPABILITIES,
  Pm as CHAT_MARKDOWN_ROOT_CLASS,
  Ot as CachedAvatarImage,
  sm as ChatHome,
  jm as CheckBackCard,
  Ni as ClientToolGrantCard,
  Jo as Composer,
  $y as ConfigSheet,
  jp as ContactActionSheet,
  Rm as ContactList,
  Yh as DARK_THEME,
  lb as DEFAULT_FEATURES,
  om as DEFAULT_REACT_FEATURES,
  Gh as DEFAULT_THEME,
  Si as DataAccessPromptCard,
  H_ as DraftReviewQueue,
  Xv as EditorRefBadge,
  qm as ExplainActionChip,
  yc as FALLBACK_VOICE_VRM,
  Qv as FederationBadge,
  _i as FileViewer,
  ei as FundingQuickSelect,
  bp as GuestContinue,
  ol as HOST_GENERIC_PAGE_TOOLS,
  hm as HOST_PREFILL_TEXT_MAX,
  sy as HTML_PURIFY_CONFIG,
  ay as HTML_VIEWER_CSP,
  Vc as LATEST_TARGET,
  Jh as LIGHT_THEME,
  Or as ModelPicker,
  hi as ModelPickerRow,
  Xh as NEXUS_THEME_PRESETS,
  Uv as NexusChatApp,
  L_ as NexusChatWidgetShell,
  X_ as NotesPanel,
  Je as PREVIEW_KIND,
  bi as PendingPauseCardView,
  E_ as PermissionElevationCard,
  Oc as PermissionElevationDock,
  Yi as PermissionSummaryCard,
  wi as PlanCardView,
  Fm as PrecedentUsedChip,
  U_ as PresenceStudio,
  Z_ as ProjectDetail,
  Y_ as ProjectList,
  P_ as PromptForwardButton,
  Bv as PromptForwardDialog,
  Jv as ProvenanceBadge,
  eg as RoomsPanel,
  cb as SURFACE_SAVE_TOOL,
  Mi as ScaRequiredBanner,
  z_ as ShareDialog,
  bg as SpendChip,
  ii as SubAgentsStrip,
  Rf as TTS_DIALOG_TEST_PHRASE,
  Q_ as TaskDetail,
  G_ as TaskList,
  $r as ThreadView,
  Wm as ToolTimelineRow,
  zl as TtsSettingsDialog,
  A_ as UNTITLED_CONVERSATION_LABEL,
  Nn as UsageBars,
  Zv as VISIBILITY_OPTIONS,
  e_ as VisibilityPicker,
  Uy as VoiceActivityIcon,
  ub as VoiceActivityStore,
  zp as VoiceAvatarCanvas,
  Zp as VoiceLayout,
  Vp as WAKE_NOT_AUTH_COPY,
  Xp as WakeMicIndicator,
  s_ as WorkAgentAssignDialog,
  c_ as WorkAgentRoleBadge,
  il as WorkAutomationStatusBadge,
  K_ as WorkBoard,
  J_ as WorkExternalBindingBadge,
  eb as WorkExternalSourcePicker,
  nb as WorkGanttChart,
  m_ as WorkHistory,
  sb as WorkPerspectiveSwitcher,
  tb as WorkPhaseBoard,
  W_ as WorkProjectSettingsPanel,
  V_ as WorkRequestQueue,
  l_ as WorkScrumSettingsPanel,
  rb as WorkSearchPreview,
  F_ as WorkTrashList,
  Gi as WorkingOnStrip,
  Ny as WorkspacePopup,
  D_ as WorkspaceStrip,
  Sm as applyClientToolsProps,
  Am as applyPageToolsProp,
  N_ as applyThemePresetToElement,
  Cl as applyThemeToElement,
  Im as applyToolsProps,
  yf as blobToInlineAudio,
  ry as buildModelOverride,
  db as buildPermissionSummary,
  hb as buildSurfacePageTools,
  mb as buildWorkingOnSummary,
  fb as chatCommandsFor,
  pb as clearSurfaceBinding,
  _g as contextUsagePercent,
  lc as conversationTitleOf,
  lm as coreFeaturesFromReact,
  Ef as createAutoSpeakQueue,
  Tl as createHostBridge,
  O_ as createHostPageTools,
  gb as createNexusChat,
  yb as createPresenceStore,
  q_ as createRegionCommandClient,
  vb as createRoomCrypto,
  j_ as createSendQueue,
  _b as createVoiceModeState,
  bb as createWebRoomCryptoStore,
  B_ as createWebViewChatCacheAdapter,
  yy as detectPreviewKind,
  bm as drainStashedHostMessages,
  qp as embodimentLipSyncEnabled,
  xb as explainHasReason,
  kb as explainInputFromRun,
  wb as explainLastAction,
  Nb as findChatContact,
  li as formatContextTokensLabel,
  Cb as forwardChatPrompt,
  Ib as hasChatPromptForwarder,
  Ec as hostingBadges,
  Ci as isDataAccessAppForbidden,
  Em as isPictureCatalogAsset,
  Sb as listSurfaceBindings,
  C_ as listenWindowMessages,
  Il as loadConversationHistory,
  ny as loadPickerModels,
  qv as loadWakeEngine,
  Ab as maskAudience,
  Zg as mergeEntitledModelsForPicker,
  Cm as mergePageToolSources,
  Tb as mergeParticipantPresenceV1,
  zg as mergePickerModels,
  im as mergeReactFeatures,
  Eb as modeLabel,
  ly as normalizeSheetView,
  If as normalizeVoiceInterruptPolicy,
  tn as openContactThread,
  fm as parseHostMessage,
  Mb as parseModeChangedEvent,
  Rb as parseParticipantPresenceV1,
  Pb as parsePendingPauseCard,
  Lb as parsePlanCard,
  $b as parsePlanPointer,
  Ub as parseUserChoiceQuestion,
  M_ as pendingElevationPrompt,
  jc as pendingElevationPrompts,
  Db as permissionSummaryIsEmpty,
  Ii as planDataAccessResponse,
  xi as planFromPointer,
  Bb as planProgressLabel,
  gc as playAssistantEmbodiment,
  ti as playSessionRoutine,
  T_ as policyBadges,
  I_ as readAutoVoice,
  Ov as readChatShellState,
  fc as readEmbodimentProfile,
  Ob as readPresenceFromProfile,
  Jp as readWakeWordConfig,
  jb as registerChatPromptForwarder,
  qb as registerSurfaceBinding,
  R_ as removeElevationPrompt,
  $m as renderChatMarkdown,
  iy as renderMarkdown,
  pc as resolveEmbodimentFace,
  Yr as resolveModelProvider,
  Qh as resolveThemePreset,
  Vs as sanitizeHtml,
  ua as sanitizeProviderIconUrl,
  Af as shouldClearQueueOnSend,
  Sf as shouldStopOnSend,
  Tm as sortContactsForList,
  Wl as spokenTurnKey,
  gf as startMicCapture,
  _m as stashHostMessage,
  ag as subAgentChipLabel,
  Fb as summarizeArgs,
  sg as summarizeSubAgentChip,
  Wb as surfaceBindingContextNote,
  Nl as themeToCssVars,
  Wp as unplayedAssistantTurns,
  Py as unwrapElevationList,
  Hb as updateSurfaceBinding,
  Pi as upsertElevationPrompt,
  um as useChatPanel,
  Sl as useChatState,
  cm as useCompanionState,
  zb as useModeTransition,
  Fr as useVoiceActivity,
  Vb as voiceActivityStore,
  $_ as wakeEngineAvailable,
  Gp as wakeIndicatorFacts,
  Kp as wakeIndicatorView,
  Yp as wakeToggleVisible,
  Ri as withElevationResumeBinding,
  Kb as workingOnRunsFromTurns,
  rg as worstSubAgentStatus,
  vi as wrapSanitizedHtmlDocument,
  S_ as writeAutoVoice,
  Gb as writePresenceIntoProfilePatch
};
//# sourceMappingURL=index.mjs.map
