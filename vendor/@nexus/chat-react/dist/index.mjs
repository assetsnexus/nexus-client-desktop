import { jsxs as u, jsx as s, Fragment as yt } from "react/jsx-runtime";
import { Component as nu, useRef as G, useMemo as fe, useCallback as se, useState as w, useEffect as z, useSyncExternalStore as Wi, useLayoutEffect as zi, useId as ru } from "react";
import { findChatContact as Bn, DEFAULT_FEATURES as au, createOutgoingSendQueue as su, createOutgoingQueueMetrics as ou, StreamEndpointResolver as iu, subscribeConversationActivity as lu, sessionListPresence as cu, outgoingThreadKey as uu, fallbackTransportSelected as du, shouldHoldOutgoingForNexus as hu, outgoingQueueBannerText as fu, reduceReachLatch as _r, flushOutgoingMessages as mu, shouldAutoFlushOutgoing as pu, voiceActivityStore as Ut, buildContactThreadIndex as gu, conversationHighlightsAgent as Ha, partitionTimelineRuns as yu, selectPromotedCheckBackRun as bu, parseScheduleCheckBackResult as vu, isCheckBackOverdue as yo, isScheduleCheckBackTool as Vi, isCheckBackWaiting as _u, checkBackRemainingMs as xu, isCheckBackTriggerSettledError as Iu, formatCheckBackCountdown as Cu, explainLastAction as wu, parsePrecedentUse as ku, parseMediaImages as Nu, presentToolRunRow as Su, explainHasReason as Au, explainInputFromRun as Tu, isVoiceBubble as Mu, isPostedFromVoice as Eu, filterSttModelsForPicker as Wa, modelHasSttCapability as bo, DictationFailure as Ht, micFailureCode as Ru, DEFAULT_SPEECH_CHUNKING_CONFIG as Pu, hashContent as Lu, splitSpeechChunks as Uu, nextSpeechChunk as $u, getContactTts as Bu, listAudioModels as Ki, listTtsVoices as Du, setContactTts as Ou, clearContactTts as vo, createAndPollTts as ju, playAudioUrl as Fu, parseMentions as qu, isRetryableOutgoingFailure as Hu, latestUnsentUserTurnId as Wu, decideDictationCapture as ua, createLiveSttSession as zu, connectLiveSttWebSocket as Vu, transcribeOrNull as Ku, transcriptionFailureCode as Gu, uploadOptsForChatFileDestination as Yu, fundingQuickSelectModel as Ju, guestContinuePresentation as Xu, UNTITLED_CONVERSATION_LABEL as Qu, resolveConversationLabel as Gi, ownerMarkUrl as Zu, parseOwnerAttribution as ed, conversationPartnerNameOf as td, createPresenceStore as za, createVoiceModeState as nd, readPresenceFromProfile as rd, createSpeakTurnController as ad, collectSubAgentRuns as sd, visibleSubAgentStripRuns as od, isActiveSubAgentStripStatus as id, messageAgentRun as ld, getAgentRun as cd, cancelAgentRun as ud, resumeAgentRun as dd, pauseAgentRun as hd, usageBarModel as Va, HOSTING_BADGE_LABELS as fd, DATA_POLICY_BADGE_LABELS as da, modelPriceSymbols as md, chatModelPriceLevel as pd, isChatAgentPickerModel as gd, modeLabel as Dn, planProgressLabel as yd, mergeParticipantPresenceV1 as Rr, writePresenceIntoProfilePatch as Yi, resolveConversationListMode as bd, parseHighlightAgentId as vd, buildWorkingOnSummary as _d, buildPermissionSummary as Ji, threadEmptyLabel as xd, resolveDisplayAvatar as Id, lockedAgentVisibleName as Cd, contextUsageModel as wd, buildSurfacePageTools as kd, subscribeSurfaceBindings as Nd, parseLockedAgent as Sd, createNexusChat as Ad, initialFundingGate as Td, createAgentAccessClient as Md, applyAccessDecision as Ed, applyTurnFailure as Rd, registerChatPromptForwarder as Pd, chatPromptToPrefillMessage as Ld, MemoryChatCacheAdapter as Ud, resolveReasoningEffortLevels as $d, workingOnRunsFromTurns as Bd, isUnreachableLabel as Dd, filterConversationsForLockedAgent as _o, modelSupportsSttStream as Od, permissionSummaryIsEmpty as xo, selectFunding as Io, sessionErrorAfterFailure as jd, forwardChatPrompt as Fd } from "@nexus/chat-core";
import { DEFAULT_FEATURES as Sb, SURFACE_SAVE_TOOL as Ab, VoiceActivityStore as Tb, buildPermissionSummary as Mb, buildSurfacePageTools as Eb, buildWorkingOnSummary as Rb, clearSurfaceBinding as Pb, createNexusChat as Lb, createPresenceStore as Ub, createVoiceModeState as $b, explainHasReason as Bb, explainInputFromRun as Db, explainLastAction as Ob, findChatContact as jb, forwardChatPrompt as Fb, hasChatPromptForwarder as qb, listSurfaceBindings as Hb, maskAudience as Wb, mergeParticipantPresenceV1 as zb, modeLabel as Vb, parseModeChangedEvent as Kb, parseParticipantPresenceV1 as Gb, parsePendingPauseCard as Yb, parsePlanCard as Jb, parsePlanPointer as Xb, parseUserChoiceQuestion as Qb, permissionSummaryIsEmpty as Zb, planProgressLabel as ev, readPresenceFromProfile as tv, registerChatPromptForwarder as nv, registerSurfaceBinding as rv, summarizeArgs as av, surfaceBindingContextNote as sv, updateSurfaceBinding as ov, useModeTransition as iv, voiceActivityStore as lv, workingOnRunsFromTurns as cv, writePresenceIntoProfilePatch as uv } from "@nexus/chat-core";
import { registerNativeHomeWidgets as qd, registerHomeWidgets as Hd, resolveHomeLayout as Wd, homeCacheKey as zd, readCachedHomeWidget as Vd, runHomeWidget as Kd, writeCachedHomeWidget as Gd, sendAsIdentityKey as Yd, homeCacheFromAdapter as Co } from "@nexus/chat-home";
import { shouldPersistAssetUrl as wo, fetchCachedPictureObjectUrl as Jd } from "@nexus/character-kit/asset-cache";
import { marked as Ka } from "marked";
import Xi from "dompurify";
var Qi = {
  bg: "#0f1117",
  surface: "#1a1d27",
  text: "#e8eaef",
  muted: "#8b919e",
  accent: "#5b8def",
  border: "#2a2f3d",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
}, Xd = {
  bg: "#f6f8fb",
  surface: "#ffffff",
  text: "#0f172a",
  muted: "#64748b",
  accent: "#2563eb",
  border: "#dbe2ea",
  fontFamily: "'Open Sans Variable', 'Open Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
function Ga(e) {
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
const Qd = Ga(Qi), Zd = Ga(Qi), eh = Ga(Xd), th = {
  light: eh,
  dark: Zd
};
function nh(e) {
  return th[e === "light" ? "light" : "dark"];
}
const ko = {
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
function rh(e = {}) {
  const t = { ...Qd, ...e }, n = {};
  for (const r of Object.keys(ko)) {
    const a = t[r];
    a != null && a !== "" && (n[ko[r]] = String(a));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function Zi(e, t = {}) {
  const n = rh(t);
  for (const [r, a] of Object.entries(n))
    e.style.setProperty(r, a);
}
function ib(e, t) {
  Zi(e, nh(t));
}
async function tn(e, t, n, r) {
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
async function el(e, t, n) {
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
class ah extends nu {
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
const sh = {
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
function oh(e) {
  return Array.isArray(e) ? e.filter((t) => t && typeof t == "object") : [];
}
function ae(e) {
  return typeof e == "string" && e.trim() ? e : void 0;
}
function ih(e) {
  return Array.isArray(e) ? e.map((t) => ae(t)).filter((t) => !!t) : [];
}
function Ir(e) {
  const t = (e ?? "").trim().split(/\s+/).filter(Boolean);
  if (!t.length) return "?";
  const n = t[0][0] ?? "", r = t.length > 1 ? t[t.length - 1][0] ?? "" : "";
  return `${n}${r}`.toUpperCase() || "?";
}
function lh(e) {
  return !!(e && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e));
}
function ch({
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
  onOpenConversation: T,
  onOpenWorkspace: v,
  onOpenCanvas: N,
  onCreateCanvas: A,
  appletActions: C,
  onOpenApps: q,
  onOpenWidget: W,
  onActionPerformed: I,
  notificationsEnabled: _,
  onToggleNotifications: E,
  onConfigureNotifications: P,
  onInstallApp: $,
  onGrant: U,
  onError: M
}) {
  var Ee;
  const D = G(b);
  D.current = b;
  const H = G(S);
  H.current = S;
  const K = G(g);
  K.current = g;
  const ue = G(p);
  ue.current = p;
  const V = G(M);
  V.current = M;
  const te = G(I);
  te.current = I;
  const ce = G(o);
  ce.current = o;
  const Ie = (a ?? []).map((Y) => `${Y.key}:${Y.kind}:${Y.orgId ?? ""}`).join("|"), ye = fe(() => {
    if (a != null && a.length)
      return a.map((Y) => ({ ...Y }));
  }, [Ie]), Ne = ye != null && ye.length ? ye.map((Y) => Y.key).sort().join(",") : n.key, Oe = fe(
    () => ({
      key: n.key,
      userId: n.userId,
      orgId: n.orgId,
      locale: n.locale
    }),
    [n.key, n.userId, n.orgId, n.locale]
  ), ee = se(
    (Y) => D.current ? D.current(Y) : sh[Y] ?? Y,
    []
  ), [bt, ne] = w({}), [we, Te] = w([]), De = G(0), Ze = JSON.stringify(c ?? {});
  z(() => {
    f && qd();
    const Y = [...d ?? [], ...m ?? []];
    Y.length && Hd(Y), Te(Wd(c));
  }, [Ze, d, m, f]);
  const Je = fe(
    () => ({
      command: { send: (Y, be) => t.send(Y, be) },
      cache: r,
      identity: Oe,
      identities: ye,
      publicFilesBaseUrl: i,
      portalBaseUrl: l,
      locale: k,
      t: ee,
      openConversation: (Y) => {
        K.current ? K.current(Y) : e && tn(e, Y);
      },
      openUrl: (Y) => {
        var be;
        return (be = H.current) == null ? void 0 : be.call(H, Y);
      },
      sendAs: (Y, be, ve) => ce.current ? ce.current(Y, be, ve) : t.send(be, ve),
      now: () => Date.now()
    }),
    [t, r, Oe, ye, i, l, k, ee, e]
  ), Ae = se(
    async (Y, be) => {
      const ve = De.current;
      ne((me) => {
        var pe;
        return {
          ...me,
          [Y.id]: { variant: be, result: ((pe = me[Y.id]) == null ? void 0 : pe.result) ?? null, loading: !0 }
        };
      });
      const he = zd(Y.id, Ne, be), Ue = await Vd(r, he);
      if (ve !== De.current) return;
      Ue && ne((me) => ({ ...me, [Y.id]: { variant: be, result: Ue, loading: !0 } }));
      const je = await Kd(Y, Je, { variant: be });
      ve === De.current && (await Gd(r, he, je), ne((me) => ({ ...me, [Y.id]: { variant: be, result: je, loading: !1 } })));
    },
    [r, Je, Ne]
  ), et = se(() => {
    var Y, be;
    De.current += 1;
    for (const ve of we) {
      const he = ve.defaultVariant || ((be = (Y = ve.variants) == null ? void 0 : Y[0]) == null ? void 0 : be.id);
      Ae(ve, he).catch((Ue) => {
        var je;
        (je = V.current) == null || je.call(V, Ue instanceof Error ? Ue.message : String(Ue));
      });
    }
  }, [we, Ae]);
  z(() => (et(), () => {
    De.current += 1;
  }), [et, y]);
  const kt = se(
    (Y, be) => {
      De.current += 1, Ae(Y, be.id).catch(
        (ve) => {
          var he;
          return (he = V.current) == null ? void 0 : he.call(V, ve instanceof Error ? ve.message : String(ve));
        }
      );
    },
    [Ae]
  ), ze = se(
    (Y) => {
      (K.current ? Promise.resolve(K.current(Y)) : e ? tn(e, Y) : Promise.resolve()).catch(
        (ve) => {
          var he;
          return (he = V.current) == null ? void 0 : he.call(V, ve instanceof Error ? ve.message : String(ve));
        }
      );
    },
    [e]
  ), zt = se((Y) => {
    var be;
    if (ue.current) {
      ue.current(Y);
      return;
    }
    Y.openPath && ((be = H.current) == null || be.call(H, Y.openPath));
  }, []), Fe = se(
    async (Y, be, ve, he) => {
      var Ue, je;
      try {
        await ve.perform(Je, he), (Ue = te.current) == null || Ue.call(te, Y.id, ve.id);
      } catch (me) {
        (je = V.current) == null || je.call(V, me instanceof Error ? me.message : String(me));
      }
      await Ae(Y, be);
    },
    [Je, Ae]
  ), [Me, ct] = w(null), [Tt, ut] = w(""), [Xe, Rt] = w(!1), [dt, ht] = w(null), qe = se(
    async (Y) => {
      var ve, he;
      if (!Me) return;
      const be = Y === "approve" ? Me.approve : Me.deny;
      if (be) {
        Rt(!0), ht(null);
        try {
          const Ue = { ...be.payload ?? {} };
          if (Y === "deny") {
            const je = ((ve = Me.deny) == null ? void 0 : ve.commentField) ?? "comment", me = Tt.trim();
            me && (Ue[je] = me);
          }
          await Yd(Je, Me.identityKey, be.command, Ue), ct(null), ut(""), (he = te.current) == null || he.call(te, "recent-messages", Y), et();
        } catch (Ue) {
          ht(Ue instanceof Error ? Ue.message : ee("home.review.failed"));
        } finally {
          Rt(!1);
        }
      }
    },
    [Me, Tt, Je, ee, et]
  );
  return we.length ? /* @__PURE__ */ u("div", { className: "nexus-chat-home", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat-home__head", children: [
      /* @__PURE__ */ s("h2", { children: ee("home.title") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: et, children: ee("home.refresh") })
    ] }),
    /* @__PURE__ */ s("div", { className: "nexus-chat-home__grid", children: we.map((Y) => {
      var he, Ue, je;
      const be = bt[Y.id], ve = (be == null ? void 0 : be.variant) || Y.defaultVariant || ((Ue = (he = Y.variants) == null ? void 0 : he[0]) == null ? void 0 : Ue.id);
      return /* @__PURE__ */ s(ah, { label: ee(Y.titleKey), children: /* @__PURE__ */ u("section", { className: "nexus-chat-home__card", "aria-label": ee(Y.titleKey), children: [
        /* @__PURE__ */ u("header", { className: "nexus-chat-home__card-head", children: [
          /* @__PURE__ */ s("h3", { children: ee(Y.titleKey) }),
          Y.id === "notifications" ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__card-actions", children: [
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
            const me = (C == null ? void 0 : C({ widgetId: Y.id, variant: ve })) ?? (Y.id === "workspaces" && A ? [{ id: "create", label: ee("home.workspaces.create"), onClick: A }] : []);
            return me.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__card-actions", children: me.map((pe) => /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__variant",
                onClick: pe.onClick,
                children: pe.label
              },
              pe.id
            )) }) : null;
          })(),
          (je = Y.variants) != null && je.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__variants", role: "tablist", children: Y.variants.map((me) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": me.id === ve,
              className: `nexus-chat-home__variant${me.id === ve ? " is-on" : ""}`,
              onClick: () => kt(Y, me),
              children: ee(me.titleKey)
            },
            me.id
          )) }) : null
        ] }),
        /* @__PURE__ */ s(
          uh,
          {
            def: Y,
            state: be,
            label: ee,
            locale: k,
            openAgent: ze,
            openFile: zt,
            onOpenConversation: (me, pe) => {
              T ? T(me, pe) : pe && ze(pe);
            },
            onOpenWorkspace: v,
            onOpenCanvas: N,
            onOpenApps: q,
            onReview: (me) => {
              ht(null), ut(""), ct(me);
            },
            onOpenUrl: S,
            onInstallApp: $,
            onGrant: U,
            onOpenWidget: W,
            onAction: (me, pe) => void Fe(Y, ve, me, pe),
            onRetry: () => void Ae(Y, ve)
          }
        )
      ] }) }, Y.id);
    }) }),
    Me ? /* @__PURE__ */ s("div", { className: "nexus-chat-review-overlay", role: "dialog", "aria-modal": "true", "aria-label": Me.title, children: /* @__PURE__ */ u("div", { className: "nexus-chat-review", children: [
      /* @__PURE__ */ s("h3", { children: Me.title }),
      Me.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat-review__summary", children: Me.summary }) : null,
      (Ee = Me.details) != null && Ee.length ? /* @__PURE__ */ s("dl", { className: "nexus-chat-review__details", children: Me.details.map((Y) => /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ s("dt", { children: Y.label }),
        /* @__PURE__ */ s("dd", { children: Y.value })
      ] }, `${Y.label}:${Y.value}`)) }) : null,
      dt ? /* @__PURE__ */ s("p", { className: "nexus-chat-review__error", role: "alert", children: dt }) : null,
      Me.deny ? /* @__PURE__ */ u("label", { className: "nexus-chat-review__comment", children: [
        /* @__PURE__ */ s("span", { children: ee("home.review.comment") }),
        /* @__PURE__ */ s(
          "textarea",
          {
            value: Tt,
            onChange: (Y) => ut(Y.target.value),
            rows: 3
          }
        )
      ] }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat-review__actions", children: [
        /* @__PURE__ */ s("button", { type: "button", onClick: () => ct(null), disabled: Xe, children: ee("home.review.cancel") }),
        Me.deny ? /* @__PURE__ */ s("button", { type: "button", onClick: () => void qe("deny"), disabled: Xe, children: ee("home.review.deny") }) : null,
        Me.approve ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "is-primary",
            onClick: () => void qe("approve"),
            disabled: Xe,
            children: ee("home.review.approve")
          }
        ) : null
      ] })
    ] }) }) : null
  ] }) : null;
}
function uh({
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
  const T = oh(p.data), v = (I) => {
    var _;
    return ((_ = e.itemActions) == null ? void 0 : _.call(e, I)) ?? [];
  }, N = p.stats ?? [], A = p.total !== void 0 && p.total > T.length && !!b, C = N.length || A ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__footer", children: [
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
    A ? /* @__PURE__ */ s(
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
    return /* @__PURE__ */ u(yt, { children: [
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
    return /* @__PURE__ */ u(yt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: T.map((I, _) => {
        const E = ae(I.id) || String(_), P = ae(I.kind), $ = ae(I.workspaceId), U = ae(I.fileId), M = ae(I.folderId), D = ae(I.fileName) || ae(I.title) || "canvas.md", H = I.plan === !0, K = xr(ae(I.updatedAt), r), ue = () => {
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
              onClick: ue,
              disabled: !$ && !U && !M,
              children: [
                /* @__PURE__ */ s("strong", { children: ae(I.title) }),
                ae(I.subtitle) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(I.subtitle) }) : null
              ]
            }
          ),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
            H ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__badge", children: "plan" }) : null,
            ae(I.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(I.identityLabel) }) : null,
            K ? /* @__PURE__ */ s("span", { children: K }) : null
          ] })
        ] }, E);
      }) }),
      C
    ] });
  if (e.id === "recent-messages")
    return /* @__PURE__ */ u(yt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: T.map((I, _) => {
        const E = ae(I.id) || String(_), P = I.review, $ = ae(I.conversationId), U = ae(I.agentId), M = typeof I.unreadCount == "number" ? I.unreadCount : void 0, D = xr(ae(I.updatedAt), r), H = () => {
          P ? l(P) : $ && i($, U);
        };
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row nexus-chat-home__recent", children: [
          /* @__PURE__ */ s(
            ha,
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
              onClick: H,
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
    return /* @__PURE__ */ u(yt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: T.map((I, _) => {
        const E = ae(I.id) || String(_), P = I.read === !0, $ = ae(I.priority), U = ae(I.sourceLabel), M = lh(U) ? void 0 : U, D = ae(I.body), H = xr(ae(I.createdAt), r), K = ih(I.tags), ue = v(I).find((V) => V.id === "mark-read");
        return /* @__PURE__ */ u(
          "li",
          {
            className: `nexus-chat-home__notif${P ? "" : " is-unread"}`,
            children: [
              /* @__PURE__ */ s(
                ha,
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
                H ? /* @__PURE__ */ s("span", { children: H }) : null,
                !P && ue ? /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat-home__linkbtn",
                    onClick: () => g(ue, I),
                    children: n(ue.titleKey)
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
    return /* @__PURE__ */ u(yt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: T.map((I, _) => {
        const E = ae(I.clientId) || String(_), P = ae(I.name), $ = Array.isArray(I.agents) ? I.agents : [], U = $.length ? ae($[0].id) : void 0, M = ae(I.homepageUrl), D = ae(I.logoUrl);
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__app", children: [
          /* @__PURE__ */ s(
            ha,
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
  const q = e.id === "recent-files";
  return /* @__PURE__ */ u(yt, { children: [
    /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: T.map((I, _) => {
      const E = ae(I.id) || ae(I.clientId) || String(_), P = ae(I.title) || ae(I.name) || ae(I.leadTitle) || E, $ = ae(I.subtitle) || ae(I.body) || ae(I.tagline), U = xr(
        ae(I.updatedAt) || ae(I.createdAt) || ae(I.dueAt),
        r
      ), M = ae(I.deepLink) || ae(I.openPath), D = ae(I.source), H = q ? ae(I.sourceName) || n(D === "data_room" ? "home.recentFiles.dataRoom" : D === "workspace" ? "home.recentFiles.workspace" : "home.recentFiles.storage") : void 0, K = v(I);
      return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat-home__row-main",
            onClick: () => {
              if (q) {
                if (ae(I.kind) === "canvas" && d) {
                  const te = ae(I.folderId);
                  d({
                    ...te ? { folderId: te } : { fileId: ae(I.fileId) || E },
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
            disabled: !M && !q,
            children: [
              /* @__PURE__ */ s("strong", { children: P }),
              H ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__source", children: H }) : null,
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
function ha({
  src: e,
  alt: t,
  className: n,
  fallback: r
}) {
  const [a, o] = w(!1);
  return z(() => {
    o(!1);
  }, [e]), !e || a ? /* @__PURE__ */ s(yt, { children: r ?? null }) : /* @__PURE__ */ s(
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
const dh = {
  ...au,
  adminPanels: !1,
  homeDashboard: !0
};
function hh(e) {
  return { ...dh, ...e || {} };
}
function fh(e) {
  const { adminPanels: t, homeDashboard: n, ...r } = e;
  return r;
}
function tl(e) {
  return Wi(
    (t) => e.subscribe(t),
    () => e.getState(),
    () => e.getState()
  );
}
function mh(e) {
  return Wi(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function ph(e) {
  const t = tl(e), n = t.panels[t.activePanelIndex] || null;
  return { state: t, panel: n };
}
const fa = {
  info: (e, t) => {
    console.info(e, t);
  },
  warn: (e, t) => {
    console.warn(e, t);
  }
};
function gh(e) {
  var V;
  const t = G(null);
  t.current || (t.current = su());
  const n = t.current, r = G(ou({ logger: fa })), [a, o] = w(0), [i, l] = w("disconnected"), [c, d] = w(!1), [m, f] = w(!1), y = G(!1), k = G(!1), b = () => o((te) => te + 1), {
    chat: g,
    client: S,
    conversationId: p,
    contactId: T,
    contactStatus: v,
    streaming: N,
    nexusUnavailable: A,
    fallbackTransport: C
  } = e;
  z(() => (d(g.hasLiveStream()), g.subscribe(() => {
    d(g.hasLiveStream());
  })), [g]);
  const q = G(e.onInboxEvent);
  q.current = e.onInboxEvent, z(() => {
    if (!(S != null && S.send)) return;
    const te = new iu();
    return lu({
      client: S,
      streamResolver: te,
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
      onEvent: (ce) => {
        var Ie;
        return (Ie = q.current) == null ? void 0 : Ie.call(q, ce);
      },
      onConnectionStatus: (ce) => l(ce)
    });
  }, [g, S]);
  const W = cu({
    contactStatus: v,
    activityConnectionStatus: i,
    liveStreamConnected: c
  }), I = uu({ conversationId: p, contactId: T }), _ = A || du(C), E = hu({
    hostUnavailable: _,
    presence: W,
    nexusReplyDelivered: m
  }), P = n.listForThread(I), $ = fu({
    count: P.length,
    lastError: (V = P[0]) == null ? void 0 : V.lastError,
    presence: W,
    nexusReplyDelivered: m
  }), U = se(() => {
    f((te) => _r(te, { type: "nexus_reply" })), y.current = !1;
  }, []), M = se(() => {
    let te = !1;
    try {
      te = g.hasLiveStream();
    } catch {
      te = !1;
    }
    f((ce) => _r(ce, { type: "transport_failure", liveStreamConnected: te }));
  }, [g]), D = se(
    async (te) => {
      if (k.current) return;
      const ce = n.listForThread(I);
      if (ce.length) {
        k.current = !0;
        try {
          if (await mu({
            items: ce,
            reason: te,
            threadKey: I,
            metrics: r.current,
            logger: fa,
            shouldSend: (ye) => n.list().some((Ne) => Ne.id === ye.id),
            send: async (ye) => {
              const Ne = await g.sendMessage(ye.text, {
                conversationId: p || void 0,
                contactId: T || void 0,
                attachments: ye.attachmentRefs,
                ...ye.modelOverride ? { modelOverride: ye.modelOverride } : {},
                ...ye.reasoningEffort ? { reasoningEffort: ye.reasoningEffort } : {},
                bypassFallback: !0
              });
              return Ne.ok && Ne.transport !== "fallback" && f((Oe) => _r(Oe, { type: "nexus_reply" })), Ne;
            },
            onSent: (ye) => n.remove(ye.id),
            onFailed: (ye, Ne) => n.markError(ye.id, Ne)
          }) === "failed") {
            let ye = !1;
            try {
              ye = g.hasLiveStream();
            } catch {
              ye = !1;
            }
            f(
              (Ne) => _r(Ne, { type: "transport_failure", liveStreamConnected: ye })
            );
          }
        } finally {
          k.current = !1, b();
        }
      }
    },
    [g, T, p, n, I]
  );
  z(() => {
    if (!(W === "online" || m)) {
      y.current = !1;
      return;
    }
    pu({
      pending: n.listForThread(I).length,
      streaming: N,
      presence: W,
      nexusReplyDelivered: m,
      flushAttempted: y.current
    }) && (y.current = !0, D("auto"));
  }, [D, m, W, n, a, N, I]);
  const H = se(() => {
    y.current = !0, D("manual");
  }, [D]), K = se(() => {
    const te = n.cancelThread(I);
    if (!te.length) {
      fa.warn("outgoing_queue_cancel_empty", { threadKey: I });
      return;
    }
    const ce = te.map((Ie) => Ie.localTurnId).filter((Ie) => !!Ie);
    ce.length && g.discardLocalUnsentTurns(ce), r.current.record("cancelled", te.length), b();
  }, [g, n, I]), ue = se(() => {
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
    retry: H,
    cancel: K,
    noteNexusReply: U,
    noteTransportFailure: M,
    noteQueued: ue
  };
}
function jr(e, t = Ut) {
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
const yh = 4e3;
function Et(e) {
  return !!e && typeof e == "object";
}
function bh(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (!Et(n) || typeof n.token != "string" || !n.token) continue;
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
function vh(e) {
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return null;
    }
  if (!Et(t) || typeof t.type != "string") return null;
  switch (t.type) {
    case "auth":
      if (typeof t.token != "string") return null;
      const n = bh(t.identities);
      return {
        type: "auth",
        token: t.token,
        identity: Et(t.identity) ? t.identity : {},
        apiBaseUrl: typeof t.apiBaseUrl == "string" ? t.apiBaseUrl : void 0,
        ...n ? { identities: n } : {}
      };
    case "voiceCommand":
      return t.action !== "mute" && t.action !== "hangup" && t.action !== "expand" ? null : { type: "voiceCommand", action: t.action };
    case "theme":
      return { type: "theme", theme: Et(t.theme) ? t.theme : {} };
    case "locale":
      return { type: "locale", locale: String(t.locale || "en") };
    case "route":
      return {
        type: "route",
        route: t.route === "scene" ? "scene" : "chat",
        params: Et(t.params) ? t.params : void 0
      };
    case "appRoute":
      return {
        type: "appRoute",
        context: Et(t.context) ? t.context : null
      };
    case "wakeUnlock":
      return { type: "wakeUnlock", unlocked: t.unlocked !== !1 };
    case "openContact":
      return { type: "openContact", contactId: String(t.contactId || "") };
    case "pageSitemap":
      return { type: "pageSitemap", pages: _h(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: Ih(t.screen) };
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
      return Ch(t);
    default:
      return null;
  }
}
function _h(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!Et(n)) continue;
    const r = typeof n.path == "string" ? n.path.trim() : "";
    r && t.push({
      path: r,
      title: typeof n.title == "string" ? n.title : r,
      ...typeof n.summary == "string" ? { summary: n.summary } : {}
    });
  }
  return t;
}
function xh(e) {
  if (!Et(e)) return null;
  const t = typeof e.name == "string" ? e.name.trim() : "";
  if (!t) return null;
  const n = Et(e.parameters) ? e.parameters : null;
  return {
    name: t,
    description: typeof e.description == "string" ? e.description : void 0,
    ...n ? {
      parameters: {
        type: typeof n.type == "string" ? n.type : "object",
        properties: Et(n.properties) ? n.properties : {},
        ...Array.isArray(n.required) ? { required: n.required.map(String) } : {}
      }
    } : {}
  };
}
function Ih(e) {
  if (!Et(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(xh).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function Ch(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, yh);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let nl = [];
function Ya() {
  return typeof window > "u" ? nl : window.__ANX_PENDING_HOST_MSGS || [];
}
function Ja(e) {
  if (typeof window > "u") {
    nl = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function wh(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = Ya();
  Ja([...t.filter((n) => n.type !== e.type), e]);
}
function kh() {
  const e = Ya();
  return Ja(e.filter((t) => t.type === "prefillComposer")), e;
}
function Nh(e) {
  Ja(Ya().filter((t) => t.type !== e));
}
function rl(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = vh(n.data);
    r && (wh(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of kh())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function lb(e, t) {
  const n = rl({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const Sh = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function Ah(e, t) {
  var a;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && Sh.has(r.contactType) ? r.contactId : ((a = e.selectedAgentId) == null ? void 0 : a.trim()) || "";
}
function Th(e, t) {
  var a;
  const n = Ah(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function No(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = Th(n, e.message.contactId);
    t = !!r, r && tn(e.chat, r).catch((a) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: a instanceof Error ? a.message : String(a)
      });
    });
  } finally {
    Nh("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function Mh(...e) {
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
function Eh(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function Rh(e, t) {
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
function Ph(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function Lh(e, t) {
  if (t != null && t.length) {
    const n = gu(e, t), r = new Map(n.map((a, o) => [a.contactId, o]));
    return [...e].sort(
      (a, o) => (r.get(a.id) ?? 999) - (r.get(o.id) ?? 999)
    );
  }
  return [...e].sort((n, r) => {
    const a = n.unreadCount || 0, o = r.unreadCount || 0;
    return o !== a ? o - a : n.name.localeCompare(r.name, void 0, { sensitivity: "base" });
  });
}
function Wt({
  src: e,
  assetId: t,
  alt: n = "",
  className: r,
  style: a,
  fallback: o = null
}) {
  const [i, l] = w(!1), [c, d] = w(() => e ? wo(e) ? null : e : null);
  return z(() => {
    if (l(!1), !e) {
      d(null);
      return;
    }
    if (!wo(e)) {
      d(e);
      return;
    }
    let m = !1, f = null;
    return d(null), Jd(e, { assetId: t }).then((y) => {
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
  }, [e, t]), !c || i ? /* @__PURE__ */ s(yt, { children: o }) : /* @__PURE__ */ s("img", { src: c, alt: n, className: r, style: a, onError: () => l(!0) });
}
function Uh(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function $h({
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
        /* @__PURE__ */ s("div", { className: "nexus-chat__avatar", children: e.avatarUrl ? /* @__PURE__ */ s(Wt, { src: e.avatarUrl, alt: "", fallback: i }) : i }),
        /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: e.name }),
          /* @__PURE__ */ s("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: e.type })
        ] }),
        (e.unreadCount || 0) > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__badge", children: e.unreadCount }) : null
      ]
    }
  );
}
function Bh({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: a,
  slots: o,
  onActionSheet: i
}) {
  const l = Lh(t, n), c = o == null ? void 0 : o.contactRow, d = async (m) => {
    await tn(e, m.id, m);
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
      $h,
      {
        contact: m,
        active: f,
        highlighted: Ha(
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
Ka.setOptions({ gfm: !0, breaks: !0 });
const Dh = "nexus-chat-markdown";
function Oh(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var a;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (a = n.parentNode) == null || a.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function jh(e) {
  const t = Ka.parse(String(e || ""), { async: !1 }), n = Xi.sanitize(t, { USE_PROFILES: { html: !0 } });
  return Oh(n);
}
function Fh(e) {
  return e === "error" || e === "reverted";
}
function qh(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function Hh(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return bu(t);
}
function Wh(e) {
  const t = e.runs, n = t.filter((i) => Fh(i.status)).length, r = qh(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: a, plain: o } = yu(t);
  if (!e.expanded) {
    const i = e.streaming, l = [...t].reverse().find((d) => d.status === "running") ?? t[t.length - 1], c = l && "tool" in l && l.tool || "a tool";
    return {
      mode: i ? "working" : "summary",
      items: a.map((d) => ({ run: d, fadeLevel: 0 })),
      hiddenCount: o.length,
      errorCount: n,
      summary: i ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: i ? null : Hh(t)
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
function zh({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = vu(e.result), [a, o] = w(Date.now()), [i, l] = w(!1), [c, d] = w(null), [m, f] = w(!1);
  if (z(() => {
    if (!r || r.wakeUp) return;
    const S = window.setInterval(() => o(Date.now()), 250);
    return () => window.clearInterval(S);
  }, [r]), z(() => {
    !r || r.wakeUp || m || !t || yo(r, a) && (f(!0), g());
  }, [r, a, t, m]), !Vi(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ s("span", { children: "Check-back complete" }) });
  const y = _u(r, a), k = xu(r, a), b = yo(r, a);
  async function g() {
    if (!(!t || i)) {
      l(!0), d(null);
      try {
        await n.triggerCheckBack(t);
      } catch (S) {
        Iu(S) ? d(null) : d(S instanceof Error ? S.message : String(S));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: "Check-back" }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ s("div", { children: y && !b ? Cu(k / 1e3) : b ? "Due now" : "—" })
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
function Vh({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, o] = w(!1), i = t ?? a, l = wu(r);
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
function Kh({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = ku(e.result), [a, o] = w(""), [i, l] = w(!1), [c, d] = w(!1), [m, f] = w(!1), [y, k] = w(null);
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
function So(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function Gh({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [o, i] = w(() => So(a));
  z(() => {
    So(a) && i(!0);
  }, [a]);
  const l = a === "error" || a === "mode_blocked" || a === "reverted" ? "nexus-chat__tool-row--error" : a === "needs_approval" ? "nexus-chat__tool-row--approval" : "";
  if (t && Vi(e.tool))
    return /* @__PURE__ */ u("div", { className: `nexus-chat__tool-row ${l}`.trim(), children: [
      /* @__PURE__ */ s("strong", { children: e.label || e.tool }),
      /* @__PURE__ */ u("span", { children: [
        " · ",
        a
      ] }),
      /* @__PURE__ */ s(zh, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = Nu(e.result), d = Su(e), m = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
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
    Au(e) ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(Vh, { ...Tu(e) }) }) : null,
    t ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(Kh, { run: e, chat: t, conversationId: n }) }) : null,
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
function Yh({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: a
}) {
  const [o, i] = w(!1), l = Wh({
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
              Gh,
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
const Jh = 80, Xh = 48;
function Qh(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function Zh(e, t) {
  const n = Qh(e), r = "mimeType" in e && e.mimeType || null;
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
  const g = G(null), S = jr(a ?? null), p = G(!0), T = G(a ?? null), v = G(null), N = G(!1);
  if (zi(() => {
    const C = g.current;
    if (!C) return;
    const q = T.current !== (a ?? null);
    T.current = a ?? null;
    const W = v.current;
    if (!q && W) {
      const I = C.scrollHeight - W.height;
      I > 0 && (C.scrollTop += I), v.current = null, p.current = !1;
      return;
    }
    (q || p.current) && (C.scrollTop = C.scrollHeight, p.current = !0);
  }, [e, t, a]), z(() => {
    l || (N.current = !1);
  }, [l]), z(() => {
    if (!g.current || !t || !p.current) return;
    let q = 0;
    const W = () => {
      g.current && p.current && (g.current.scrollTop = g.current.scrollHeight, q = requestAnimationFrame(W));
    };
    return q = requestAnimationFrame(W), () => cancelAnimationFrame(q);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const A = () => {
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
        C && (p.current = C.scrollHeight - C.scrollTop - C.clientHeight <= Jh, C.scrollTop <= Xh && A());
      },
      children: [
        l ? /* @__PURE__ */ s("div", { className: "nexus-chat__load-older", style: { textAlign: "center", fontSize: 11, color: "var(--nx-chat-muted)" }, children: "Loading older messages…" }) : i && c ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__load-older nexus-chat__chip nexus-chat__chip--clickable",
            onClick: A,
            children: "Load older messages"
          }
        ) : null,
        e.map((C) => {
          var P;
          const q = C.role === "user", W = !q && t && C === e[e.length - 1] && !((P = C.text) != null && P.trim()), I = Mu(C), _ = Eu(C), E = C.id === d;
          return /* @__PURE__ */ u(
            "div",
            {
              "data-turn-id": C.id,
              className: `nexus-chat__turn nexus-chat__turn--${q ? "user" : "assistant"}${W ? " nexus-chat__turn--streaming" : ""}${I ? " nexus-chat__turn--voice" : ""}${_ ? " nexus-chat__turn--chat-only" : ""}${E ? " nexus-chat__turn--speaking" : ""}`,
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
                    className: Dh,
                    dangerouslySetInnerHTML: { __html: jh(C.text) }
                  }
                ) : null,
                (C.attachments || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: (C.attachments || []).map(($, U) => {
                  const M = Zh($, U);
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
                  Yh,
                  {
                    runs: C.toolEvents || [],
                    streaming: !!(t && C === e[e.length - 1] && !q),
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
function al(e, t) {
  const n = t.trim();
  return n ? e.trim() ? /\s$/.test(e) ? `${e}${n}` : `${e} ${n}` : n : e;
}
const sl = "anx.chat.dictation", ol = "anx.chat.listCollapsed", ef = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function tf(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function il(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function Ao(e) {
  return e ? tf(e).some((r) => ef.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function nf(e) {
  const t = Wa(e || []);
  return t.find((r) => il(r).includes("whisper")) || t[0] || null;
}
function rf(e) {
  var i, l;
  const t = e.models || [], n = Wa(t), r = ((i = e.prefs) == null ? void 0 : i.sttModelId) || "", a = n.find((c) => c.id === r || c.modelRef === r) || nf(n), o = ((l = e.prefs) == null ? void 0 : l.method) || "phone";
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
    return a && bo(a) ? { method: "model", sttModel: a, note: null } : {
      method: "phone",
      sttModel: null,
      note: e.phoneAvailable ? "No speech model is on this subscription. Using the phone microphone." : "No speech model is on this subscription."
    };
  if (e.preferWorkload && a && bo(a))
    return { method: "model", sttModel: a, note: null };
  if (e.phoneAvailable) return { method: "phone", sttModel: a, note: null };
  if (a) {
    const c = il(a).includes("whisper");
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
    const t = e.getItem(ol);
    if (t === "1") return !0;
    if (t === "0") return !1;
  } catch {
  }
  return null;
}
function af(e, t) {
  try {
    e.setItem(ol, t ? "1" : "0");
  } catch {
  }
}
function sf(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function of(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function Mo(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function lf(e) {
  try {
    const t = e.getItem(sl);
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
function cf(e, t) {
  try {
    e.setItem(sl, JSON.stringify(t));
  } catch {
  }
}
function uf() {
  return !1;
}
const ll = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function df(e, t) {
  return ("filename" in e && typeof e.filename == "string" ? e.filename.trim() : "") || `Attachment ${t + 1}`;
}
function Eo(e, t) {
  var o;
  const n = t == null ? void 0 : t.trim();
  if (!n) return null;
  const r = e.find((i) => i.id === n);
  if (!r || r.type !== "agent" && r.type !== "asset_agent") return null;
  const a = (r.agentId || r.id).trim();
  return a ? { agentId: a, virtualEmployeeId: ((o = r.virtualEmployeeId) == null ? void 0 : o.trim()) || null } : null;
}
function hf(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && ll.has(n.status)))
      return n;
  }
  return null;
}
function ff(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function mf(e, t) {
  var l, c, d, m, f, y, k;
  const n = hf(e), r = !!(t != null && t.callSid && t.status && !ll.has(t.status)), a = n == null ? void 0 : n.dialIn, o = ((l = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : l.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, i = ((d = a == null ? void 0 : a.accessCode) == null ? void 0 : d.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((m = n == null ? void 0 : n.toMasked) == null ? void 0 : m.trim()) || null,
    dialIn: o || i ? { phone: o, accessCode: i } : null,
    error: n ? ((f = n.errorMessage) == null ? void 0 : f.trim()) || ((y = t == null ? void 0 : t.errorMessage) == null ? void 0 : y.trim()) || null : ((k = t == null ? void 0 : t.errorMessage) == null ? void 0 : k.trim()) || ff(e)
  };
}
function Fr() {
  return window;
}
function Ea() {
  if (typeof window > "u") return !1;
  const e = Fr();
  return !!(e.SpeechRecognition || e.webkitSpeechRecognition);
}
function cl() {
  var e;
  return typeof window > "u" ? !1 : typeof ((e = Fr().ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
function qr(e) {
  var n;
  const t = (n = Fr().ReactNativeWebView) == null ? void 0 : n.postMessage;
  t && t(JSON.stringify(e));
}
function ul(e) {
  if (typeof e == "string")
    try {
      const t = JSON.parse(e);
      return t && typeof t == "object" ? t : null;
    } catch {
      return null;
    }
  return e && typeof e == "object" ? e : null;
}
function pf(e = 1500) {
  return Ea() ? Promise.resolve(!0) : cl() ? new Promise((t) => {
    let n = !1;
    const r = (i) => {
      n || (n = !0, window.removeEventListener("message", a), clearTimeout(o), t(i));
    }, a = (i) => {
      const l = ul(i.data);
      (l == null ? void 0 : l.type) === "speechAvailability" && r(l.available === !0);
    }, o = setTimeout(() => r(!1), e);
    window.addEventListener("message", a), qr({ type: "speechProbe" });
  }) : Promise.resolve(!1);
}
function gf(e) {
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
function yf(e) {
  return new Promise((t, n) => {
    let r = !1;
    const a = (l, c) => {
      r || (r = !0, window.removeEventListener("message", o), clearTimeout(i), l ? n(l) : t(c));
    }, o = (l) => {
      const c = ul(l.data);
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
function bf(e) {
  qr({ type: "speechStop", requestId: e });
}
function Ro(e) {
  qr({ type: "speechCancel", requestId: e });
}
function vf() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function _f(e) {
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
async function xf(e) {
  var o;
  if (typeof navigator > "u" || !((o = navigator.mediaDevices) != null && o.getUserMedia))
    throw new Ht("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new Ht("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (i) {
    throw new Ht(Ru(i));
  }
  const n = vf(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), a = _f({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((i) => i.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), a;
}
async function If(e, t) {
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
function Ct(e, t) {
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
function Cf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...Ct(t, e), children: /* @__PURE__ */ s("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function dl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...Ct(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ s("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ s("path", { d: "M12 18v3.5" })
  ] });
}
function hl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...Ct(t, e), children: /* @__PURE__ */ s("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function Ra({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...Ct(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ s("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ s("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function fl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...Ct(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ s("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function Po({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...Ct(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M12 20V4" }),
    /* @__PURE__ */ s("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function wf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...Ct(t, e), children: /* @__PURE__ */ s("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function kf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...Ct(t, e), children: /* @__PURE__ */ s("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function Nf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...Ct(t, e), children: /* @__PURE__ */ s("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function Sf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...Ct(t, e), children: /* @__PURE__ */ s("path", { d: "M12 5v14M5 12h14" }) });
}
function Af({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...Ct(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ s("path", { d: "m16 16 4 4" })
  ] });
}
function Tf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...Ct(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function Mf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...Ct(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "3", y: "4.5", width: "18", height: "4.5", rx: "1.2" }),
    /* @__PURE__ */ s("path", { d: "M5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18.5V9" }),
    /* @__PURE__ */ s("path", { d: "M10 13h4" })
  ] });
}
const Lo = ["low", "high", "xhigh"];
function ml(e) {
  if (!(e != null && e.length)) return [...Lo];
  const t = Lo.filter((n) => e.includes(n));
  return t.length ? [...t] : [...e];
}
function Tr(e) {
  return e === "xhigh" ? "xHigh" : e === "none" ? "None" : e.charAt(0).toUpperCase() + e.slice(1);
}
function pl(e, t) {
  const n = ml(t);
  return e && n.includes(e) ? e : n[n.length - 1];
}
function Ef(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function Rf(e) {
  return e !== "off";
}
function Pf(e) {
  return e === "clear_queue";
}
const ma = {
  speaking: !1,
  text: null,
  turnId: null,
  agentId: null,
  audioUrl: null,
  chunk: null
};
function Lf(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function Uf(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let a = { ...ma }, o = !1, i = !1;
  const l = (b) => b ?? "__default__", c = (b) => {
    const g = { ...a, ...b };
    g.speaking === a.speaking && g.text === a.text && g.turnId === a.turnId && g.agentId === a.agentId && g.audioUrl === a.audioUrl && Lf(g.chunk, a.chunk) || (a = g, r.forEach((S) => {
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
              const T = await S.prepared;
              T ? (c({ audioUrl: T.audioUrl }), await p.playPrepared(T.audioUrl)) : (await p.speak(S.text, { forceRecreate: !0 }), c({ audioUrl: ((b = p.getState) == null ? void 0 : b.call(p).audioUrl) ?? null }));
            } else
              await p.speak(S.text, { forceRecreate: !0 }), c({ audioUrl: ((g = p.getState) == null ? void 0 : g.call(p).audioUrl) ?? null });
          } catch (p) {
            console.warn("[chat] auto-speak chunk failed", p);
          }
          S.chunk && c({ chunk: m(S, "done") });
        }
      } finally {
        o = !1, n.length === 0 && c({ ...ma });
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
      const T = String(b || "").trim();
      if (!T) return;
      i = !1;
      const v = l(g);
      if (!(!!S && n.some((q) => l(q.agentId) === v && q.turnId === S))) {
        for (let q = n.length - 1; q >= 0; q -= 1)
          if (l(n[q].agentId) === v) {
            try {
              (C = n[q].prepareAbort) == null || C.abort();
            } catch {
            }
            n.splice(q, 1);
          }
      }
      const A = { text: T, agentId: g, turnId: S, chunk: p };
      if (e.parallel !== !1) {
        const q = d(g);
        if (typeof q.prepare == "function") {
          const W = typeof AbortController < "u" ? new AbortController() : void 0;
          A.prepareAbort = W, A.prepared = q.prepare(T, { signal: W == null ? void 0 : W.signal }).catch(() => null);
        }
      }
      n.push(A), f();
    },
    interrupt() {
      var g;
      const b = Ef(((g = e.getInterruptPolicy) == null ? void 0 : g.call(e)) ?? "skip_current");
      Rf(b) && (y(), Pf(b) && (k(), n.length = 0));
    },
    cancel() {
      i = !0, k(), n.length = 0, y(), c({ ...ma });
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
const gl = "anx-chat-auto-voice";
function cb(e = !1) {
  try {
    const t = localStorage.getItem(gl);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function ub(e) {
  try {
    localStorage.setItem(gl, e ? "1" : "0");
  } catch {
  }
}
function yl(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function $f(e) {
  const t = e.trim();
  let n = 5381;
  for (let r = 0; r < t.length; r += 1)
    n = (n << 5) + n + t.charCodeAt(r) | 0;
  return `${t.length}:${n}`;
}
function bl(e) {
  const {
    conversationId: t,
    agentId: n,
    createController: r,
    getInterruptPolicy: a,
    turns: o,
    streaming: i,
    autoVoice: l,
    enabled: c = !0,
    chunkingConfig: d = Pu,
    idleTimeoutMs: m = 15 * 60 * 1e3,
    store: f = Ut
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
  p.current === null && (p.current = Uf({
    createController: (E) => y.current(E),
    getInterruptPolicy: () => {
      var E;
      return ((E = k.current) == null ? void 0 : E.call(k)) ?? "skip_current";
    },
    parallel: S.current.parallel
  }));
  const T = p.current, [v, N] = w(() => T.getState());
  z(() => T.subscribe((P) => {
    N(P);
    const $ = g.current;
    $ && (P.speaking && P.text ? f.speakingStart($, P.turnId ?? "", P.text, {
      agentId: P.agentId,
      source: "auto",
      chunk: P.chunk,
      audioUrl: P.audioUrl
    }) : f.speakingEnd($, { source: "auto" }), P.chunk && f.chunkProgress($, P.chunk, P.audioUrl));
  }), [T, f]), z(() => t ? f.subscribe((P) => {
    if (P.conversationId === t) {
      if (P.type === "cancel-speech") {
        T.cancel();
        return;
      }
      P.type === "auto-voice-toggle" && !P.enabled && T.cancel();
    }
  }) : void 0, [t, T, f]), z(() => {
    l || T.cancel();
  }, [l, T]);
  const A = G(/* @__PURE__ */ new Map()), C = G(/* @__PURE__ */ new Map());
  z(() => {
    var te;
    if (!l || !c) return;
    const E = o[o.length - 1];
    if (!E || E.role !== "assistant" || !((te = E.text) != null && te.trim())) return;
    const P = E.text.trim(), $ = yl(E), U = g.current, M = $f(P);
    if (!i && U && f.isSpoken(U, M)) return;
    const D = o.lastIndexOf(E), H = [...o.slice(0, D)].reverse().find((ce) => ce.role === "user");
    if (U && H && !f.isLocalUserTurn(U, Lu(H.text || ""))) {
      f.markSpoken(U, M);
      return;
    }
    if (U && f.isStandby(m)) {
      f.markSpoken(U, M);
      return;
    }
    let K = A.current.get($) ?? 0;
    const ue = Uu(P, S.current).length;
    let V = C.current.get($) ?? 0;
    for (; ; ) {
      const ce = $u(P, K, i, S.current);
      if (!ce) break;
      K = ce.to, A.current.set($, K);
      const Ie = V;
      if (V += 1, C.current.set($, V), ce.skip) {
        U && f.chunkProgress(U, {
          index: Ie,
          total: ue,
          from: ce.from,
          to: ce.to,
          status: "done"
        });
        continue;
      }
      T.speak(ce.text, b.current, E.id ?? null, {
        index: Ie,
        total: ue,
        from: ce.from,
        to: ce.to
      });
    }
    !i && K >= P.length && U && f.markSpoken(U, M);
  }, [l, c, i, o, T, f, m]);
  const [q, W] = w(() => l && f.isStandby(m));
  z(() => {
    var M;
    const E = () => W(l && f.isStandby(m));
    E();
    const P = f.getLastLocalActivityAt();
    if (P == null) return;
    const $ = Math.max(0, P + m - Date.now()), U = setTimeout(E, $ + 1e3);
    return (M = U.unref) == null || M.call(U), () => clearTimeout(U);
  }, [f, m, o, i, l]);
  const I = se(() => {
    T.cancel();
  }, [T]), _ = se(() => {
    T.interrupt();
  }, [T]);
  return {
    queue: T,
    speaking: v.speaking,
    speakingText: v.text,
    speakingTurnId: v.turnId,
    cancel: I,
    interrupt: _,
    standby: q
  };
}
const Bf = "Hi, this is how I sound.";
function Cr(e) {
  return e instanceof Error ? e.message : String(e ?? "");
}
function vl({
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
  const [f, y] = w(null), [k, b] = w([]), [g, S] = w([]), [p, T] = w(!1), [v, N] = w(null), [A, C] = w(""), [q, W] = w(""), [I, _] = w(!1), [E, P] = w(!1), [$, U] = w(null), [M, D] = w(null), H = G(null), K = se(() => {
    const ne = H.current;
    if (ne) {
      try {
        ne.pause(), ne.src = "";
      } catch {
      }
      H.current = null;
    }
  }, []);
  z(() => {
    if (!e) return;
    let ne = !1;
    return T(!0), N(null), U(null), D(null), (async () => {
      try {
        const [we, Te] = await Promise.all([
          r ? Bu(n, { agentId: r, virtualAgentId: a }).catch(() => null) : Promise.resolve(null),
          Ki(n, "tts").catch(() => [])
        ]);
        if (ne) return;
        y(we), b(Te), C((we == null ? void 0 : we.ttsModelId) ?? ""), W((we == null ? void 0 : we.ttsVoicePreset) ?? "");
      } catch (we) {
        ne || N(Cr(we) || "Could not load voice settings.");
      } finally {
        ne || T(!1);
      }
    })(), () => {
      ne = !0;
    };
  }, [e, n, r, a]), z(() => {
    if (!e) return;
    const ne = A || (f == null ? void 0 : f.effectiveTtsModelId) || i || "";
    if (!n || !ne) {
      S([]);
      return;
    }
    let we = !1;
    return Du(n, { modelId: ne }).then((Te) => {
      we || S(Te.voices);
    }).catch(() => {
      we || S([]);
    }), () => {
      we = !0;
    };
  }, [e, n, A, f == null ? void 0 : f.effectiveTtsModelId, i]), z(() => K, [K, A]);
  const ue = (f == null ? void 0 : f.canAdjust) !== !1 && !!r, V = !!(f != null && f.ttsModelId), te = fe(
    () => {
      var ne;
      return A || (f == null ? void 0 : f.effectiveTtsModelId) || i || ((ne = k.find((we) => we.runnable !== !1)) == null ? void 0 : ne.id) || "";
    },
    [A, f == null ? void 0 : f.effectiveTtsModelId, i, k]
  ), ce = fe(
    () => q || (A ? "" : f == null ? void 0 : f.effectiveVoicePreset) || (A ? "" : l) || "",
    [q, A, f == null ? void 0 : f.effectiveVoicePreset, l]
  ), Ie = fe(() => {
    const ne = g.map((Te) => ({ id: Te.id, title: Te.title || Te.id })), we = q.trim();
    return we && !ne.some((Te) => Te.id === we) && ne.unshift({ id: we, title: `${we} (custom)` }), ne;
  }, [g, q]), ye = se(async () => {
    if (!(!n || !r)) {
      _(!0), U(null), D(null);
      try {
        const ne = A ? await Ou(n, {
          agentId: r,
          ttsModelId: A,
          ttsVoicePreset: q.trim() || null,
          virtualAgentId: a
        }) : await vo(n, { agentId: r, virtualAgentId: a });
        y(ne), C((ne == null ? void 0 : ne.ttsModelId) ?? ""), W((ne == null ? void 0 : ne.ttsVoicePreset) ?? ""), D(A ? "Voice saved." : "Reset to the agent default."), m == null || m();
      } catch (ne) {
        U(Cr(ne) || "Could not save voice settings.");
      } finally {
        _(!1);
      }
    }
  }, [n, r, a, A, q, m]), Ne = se(async () => {
    if (!(!n || !r)) {
      _(!0), U(null), D(null);
      try {
        const ne = await vo(n, { agentId: r, virtualAgentId: a });
        y(ne), C(""), W(""), D("Reset to the agent default."), m == null || m();
      } catch (ne) {
        U(Cr(ne) || "Could not reset voice settings.");
      } finally {
        _(!1);
      }
    }
  }, [n, r, a, m]), Oe = se(async () => {
    if (!(!n || !te)) {
      K(), P(!0), U(null), D(null);
      try {
        const ne = await ju(
          n,
          {
            model: te,
            text: Bf,
            voice: ce || void 0,
            voiceSampleRef: A ? void 0 : c ?? void 0,
            voiceSampleTranscript: A ? void 0 : d ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!ne.ok) {
          U(ne.errorMessage || "The voice test failed.");
          return;
        }
        H.current = await Fu(ne.audioUrl);
      } catch (ne) {
        U(Cr(ne) || "The voice test failed.");
      } finally {
        P(!1);
      }
    }
  }, [
    n,
    te,
    ce,
    A,
    c,
    d,
    K
  ]);
  if (!e) return null;
  const ee = k.find((ne) => ne.id === te) ?? null, bt = (ee == null ? void 0 : ee.displayName) || te || "—";
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__context-panel nexus-chat__tts-dialog",
      role: "dialog",
      "aria-label": "Voice settings",
      onClick: (ne) => ne.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ s("strong", { children: o ? `Voice · ${o}` : "Voice settings" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: t, "aria-label": "Close", children: "×" })
        ] }),
        p ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading voice settings…" }) : null,
        v ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: v }) : null,
        p ? null : /* @__PURE__ */ u(yt, { children: [
          /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: V ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              bt,
              ce ? ` · ${ce}` : ""
            ] }),
            !V && (f != null && f.effectiveTtsModelId) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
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
                  value: A,
                  disabled: I || !n,
                  onChange: (ne) => {
                    C(ne.target.value), W("");
                  },
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Use agent default" }),
                    k.map((ne) => /* @__PURE__ */ s("option", { value: ne.id, children: ne.displayName || ne.id }, ne.id))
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
                  value: q,
                  disabled: I || !n || !te,
                  onChange: (ne) => W(ne.target.value),
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Model default" }),
                    Ie.map((ne) => /* @__PURE__ */ s("option", { value: ne.id, children: ne.title }, ne.id))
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
                  onClick: () => void ye(),
                  children: I ? "Saving…" : "Save"
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: I || !n || !V,
                  onClick: () => void Ne(),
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
              disabled: E || !n || !te,
              onClick: () => void Oe(),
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
function Uo(e) {
  return e instanceof Error ? e.message : e == null ? "" : String(e);
}
function $o({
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
  reasoningLevels: T = null,
  onReasoningEffort: v,
  autoVoice: N = !1,
  onToggleAutoVoice: A,
  autoSpeak: C = !0,
  ttsEnabled: q = !0,
  idleTimeoutMs: W,
  speakFallback: I = null,
  chunkingConfig: _,
  voiceInterruptPolicy: E = "skip_current",
  textScaleDelta: P = 0,
  onTextScaleDelta: $,
  dictationEnabled: U = !0,
  dictationMethod: M = "phone",
  sttModelId: D = null,
  sttLive: H = !1,
  grantMissing: K = !1,
  dictationNote: ue = null,
  commandClient: V,
  onOpenFile: te,
  callsEnabled: ce = !0,
  onRegisterDraftSetter: Ie
}) {
  var Pt, F, re;
  const [ye, Ne] = w(""), [Oe, ee] = w([]), [bt, ne] = w(null), [we, Te] = w(null), [De, Ze] = w("idle"), Je = G(null), Ae = G(null), et = G(null), kt = G({
    agentId: null,
    virtualEmployeeId: null
  }), ze = G(E);
  ze.current = E;
  const zt = G(null), Fe = G(null), Me = G(null);
  z(() => {
    if (Ie)
      return Ie((B) => {
        Ne((X) => al(X, B));
      }), () => Ie(null);
  }, [Ie]), z(() => {
    const B = et.current;
    B && (B.style.height = "auto", B.style.height = `${Math.min(B.scrollHeight, 160)}px`);
  }, [ye]);
  const ct = fe(() => {
    if (bt == null) return [];
    const B = bt.toLowerCase();
    return t.filter((X) => X.name.toLowerCase().includes(B)).slice(0, 8);
  }, [t, bt]), Tt = (B) => {
    const X = B.match(/@([^\s@[]*)$/);
    ne(X ? X[1] : null);
  }, ut = se(async (B = !1) => {
    var tt;
    const X = ye.trim();
    if (!X && !Oe.length) return;
    const _e = qu(X).cleanText || X, xe = (nt, ft, it) => {
      i.enqueue({
        threadKey: l,
        text: _e,
        attachmentRefs: Oe,
        modelOverride: S || void 0,
        reasoningEffort: p,
        localTurnId: it,
        hold: nt,
        ...ft ? { lastError: ft } : {}
      }) && (it && e.discardLocalUnsentTurns([it]), Ne(""), ee([]), k == null || k());
    };
    if (a && !B) {
      xe("streaming");
      return;
    }
    let oe;
    try {
      N && ((tt = zt.current) == null || tt.interrupt()), oe = await e.sendMessage(_e, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: Oe.length ? Oe : void 0,
        ...S ? { modelOverride: S } : {},
        ...p ? { reasoningEffort: p } : {},
        ...m ? { bypassFallback: !0 } : {},
        ...N ? { voiceMode: !0 } : {},
        ...B ? { deliveryMode: "steer" } : {}
      });
    } catch (nt) {
      oe = { ok: !1, code: "exception", message: nt instanceof Error ? nt.message : "Nexus could not be reached. Try again shortly." };
    }
    if (oe.ok) {
      Ne(""), ee([]), oe.transport !== "fallback" && (b == null || b());
      return;
    }
    if (!Hu({ code: oe.code, message: oe.message })) return;
    const O = oe.localTurnId || Wu(e.getState().turns);
    xe("unreachable", oe.message, O), g == null || g();
  }, [
    m,
    e,
    r,
    n,
    S,
    b,
    k,
    g,
    Oe,
    p,
    i,
    a,
    ye,
    l
  ]), Xe = async (B) => {
    if (!(B != null && B.length)) return;
    Te(null);
    const X = Yu("conversation", {
      conversationId: n || void 0
    }), Z = [];
    for (const _e of Array.from(B))
      try {
        const xe = await e.uploadAttachment(_e, X);
        xe != null && xe.descriptor && Z.push(xe.descriptor);
      } catch (xe) {
        Te(xe instanceof Error ? xe.message : String(xe));
      }
    ee((_e) => [..._e, ...Z]), Je.current && (Je.current.value = "");
  }, Rt = (B) => {
    const X = `@[${B.name}](${B.id}) `;
    Ne((Z) => Z.replace(/@([^\s@[]*)$/, X)), ne(null);
  }, dt = se((B) => {
    const X = B.trim();
    X && Ne((Z) => Z ? `${Z} ${X}` : X);
  }, []), ht = se(async () => {
    if (!Fe.current) {
      if (K) {
        Te("Sign in with Nexus to chat.");
        return;
      }
      Me.current = null, Te(null), Ze("recording");
      try {
        if (M === "phone" && (Ea() || cl()))
          if (Ea()) {
            const X = gf(typeof navigator < "u" ? navigator.language : "en-US");
            Fe.current = {
              cancel: () => X.abort(),
              finish: async (Z) => {
                if (!Z) {
                  X.abort();
                  return;
                }
                const _e = X.stop();
                dt(_e);
                const xe = ua({
                  liveText: _e,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: X.error()
                });
                if (xe.action === "fail") throw new Ht(xe.code);
              }
            };
          } else {
            const X = `stt_${Date.now()}`, Z = yf(X);
            Z.catch((_e) => {
              console.warn("anx.chat.dictation native speech ended", _e);
            }), Fe.current = {
              cancel: () => Ro(X),
              finish: async (_e) => {
                if (!_e) {
                  Ro(X);
                  return;
                }
                bf(X);
                const xe = await Z;
                dt(xe);
                const oe = ua({
                  liveText: xe,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1
                });
                if (oe.action === "fail") throw new Ht(oe.code);
              }
            };
          }
        else {
          if (M === "phone")
            throw new Ht("speech-unavailable", { message: ue });
          {
            let X = "", Z = null;
            if (H && V && D && M !== "direct") {
              const xe = await zu(V, { modelId: D }), oe = Array.isArray(xe.endpoints) ? xe.endpoints[0] : null;
              xe.token && oe && (Z = Vu({
                wsUrl: oe,
                token: xe.token,
                modelId: xe.modelId || D,
                onPartial: (O) => {
                  X = O;
                },
                onFinal: (O) => {
                  X = `${X} ${O}`.trim();
                }
              }));
            }
            const _e = await xf({
              onChunk: Z ? (xe) => Z == null ? void 0 : Z.send(xe) : void 0
            });
            Fe.current = {
              cancel: () => {
                _e.cancel(), Z == null || Z.close();
              },
              finish: async (xe) => {
                var ft;
                if (!xe) {
                  _e.cancel(), Z == null || Z.close();
                  return;
                }
                const oe = _e.elapsedMs(), O = await _e.stop();
                Z == null || Z.close();
                const tt = ua({
                  liveText: X,
                  blobBytes: O.size,
                  captureMs: oe,
                  rail: M === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(V && D)
                });
                if (tt.action === "fail")
                  throw new Ht(
                    tt.code,
                    tt.code === "no-speech-model" ? { message: ue } : {}
                  );
                if (tt.action === "insert") {
                  dt(tt.text);
                  return;
                }
                if (tt.action === "send-audio") {
                  const it = await If(O, "voice-message.webm"), lt = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [it],
                    ...S ? { modelOverride: S } : {},
                    ...p ? { reasoningEffort: p } : {},
                    bypassFallback: !0
                  });
                  if (!lt.ok) throw new Error(lt.message || "Could not send the recording.");
                  return;
                }
                Ze("working");
                let nt;
                try {
                  nt = await Ku(V, {
                    modelId: D,
                    audioBlob: O
                  });
                } catch (it) {
                  const lt = Uo(it);
                  throw console.warn("anx.chat.dictation transcribe failed", lt), new Ht(Gu(it));
                }
                if (!((ft = nt.text) != null && ft.trim())) throw new Ht("no-transcript");
                dt(nt.text);
              }
            };
          }
        }
        const B = Me.current;
        if (B && Fe.current) {
          const X = Fe.current;
          Fe.current = null, await X.finish(B === "commit"), Ze("idle");
        }
      } catch (B) {
        Fe.current = null, Ze("idle");
        const X = Uo(B) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", X), Te(X);
      }
    }
  }, [
    dt,
    e,
    V,
    r,
    n,
    M,
    ue,
    K,
    S,
    p,
    H,
    D
  ]), qe = se(async (B) => {
    const X = Fe.current;
    if (Fe.current = null, !X) {
      Me.current = B ? "commit" : "cancel", Ze("idle");
      return;
    }
    Ze(B ? "working" : "idle");
    try {
      await X.finish(B);
    } catch (Z) {
      const _e = Z instanceof Error ? Z.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", _e), Te(_e);
    } finally {
      Ze("idle");
    }
  }, []), Ee = (B) => {
    if (B.button === 0) {
      B.preventDefault();
      try {
        B.currentTarget.setPointerCapture(B.pointerId);
      } catch {
      }
      ht();
    }
  }, Y = (B) => {
    if (De !== "recording" && De !== "cancel") return;
    const X = B.currentTarget.getBoundingClientRect(), Z = Mo(X, B.clientX, B.clientY);
    Ze(Z ? "cancel" : "recording");
  }, be = (B) => {
    const X = B.currentTarget.getBoundingClientRect(), Z = Mo(X, B.clientX, B.clientY);
    qe(of({ leftTarget: Z }) === "commit");
  }, ve = tl(e), [he, Ue] = w(!1), [je, me] = w(!1), pe = mf(ve.calls, e.getVoiceSurface()), He = Eo(t, r);
  kt.current = {
    agentId: (He == null ? void 0 : He.agentId) ?? r ?? null,
    virtualEmployeeId: (He == null ? void 0 : He.virtualEmployeeId) ?? null
  };
  const rn = G(I);
  rn.current = I;
  const Bt = bl({
    conversationId: n ?? null,
    agentId: (He == null ? void 0 : He.agentId) ?? r ?? null,
    createController: (B) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const X = kt.current, Z = rn.current;
      return e.createSpeakTurn({
        agentId: B,
        virtualAgentId: (X == null ? void 0 : X.virtualEmployeeId) ?? null,
        fallbackModelId: (Z == null ? void 0 : Z.modelId) ?? null,
        fallbackVoiceId: (Z == null ? void 0 : Z.voiceId) ?? null,
        fallbackVoiceSampleRef: (Z == null ? void 0 : Z.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (Z == null ? void 0 : Z.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => ze.current,
    turns: ve.turns,
    streaming: !!a,
    autoVoice: N,
    enabled: C,
    idleTimeoutMs: W,
    chunkingConfig: _
  });
  zt.current = Bt;
  const Ve = se(
    async (B) => {
      if (Ue(!1), !ce) return;
      const X = Eo(t, r);
      if (!X) {
        const Z = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), Te(Z);
        return;
      }
      Te(null);
      try {
        B === "browser" ? await e.startBrowserCall({
          agentId: X.agentId,
          conversationId: n || void 0,
          virtualAgentId: X.virtualEmployeeId
        }) : B === "phone" ? await e.createOutboundCall({
          agentId: X.agentId,
          conversationId: n || void 0,
          virtualAgentId: X.virtualEmployeeId
        }) : await e.prepareInboundCall(X.agentId);
      } catch (Z) {
        const _e = Z instanceof Error ? Z.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: B, message: _e }), Te(_e);
      }
    },
    [ce, e, r, t, n]
  ), Dt = se(async () => {
    Ue(!1);
    const B = pe.agentId, X = pe.callSid;
    if (!(!B || !X)) {
      Te(null);
      try {
        await e.endCall({ agentId: B, callSid: X });
      } catch (Z) {
        const _e = Z instanceof Error ? Z.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: _e }), Te(_e);
      }
    }
  }, [pe.agentId, pe.callSid, e]), $e = {
    attachments: {
      pending: Oe.map((B, X) => ({ name: df(B, X) })),
      pick: () => {
        var B;
        return (B = Je.current) == null ? void 0 : B.click();
      },
      remove: (B) => ee((X) => X.filter((Z, _e) => _e !== B))
    },
    dictation: {
      phase: De,
      note: ue,
      onPointerDown: Ee,
      onPointerMove: Y,
      onPointerUp: be,
      onPointerCancel: () => void qe(!1)
    },
    call: {
      supported: !!(ce && He),
      active: pe.active,
      status: pe.status,
      toMasked: pe.toMasked,
      dialIn: pe.dialIn,
      start: Ve,
      end: Dt
    },
    error: we || pe.error
  }, ge = d > 0 ? /* @__PURE__ */ u("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ s("span", { children: c || `${d} queued message${d > 1 ? "s" : ""}` }),
    /* @__PURE__ */ u("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => f == null ? void 0 : f(), children: "Retry" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => y == null ? void 0 : y(), children: "Cancel" })
    ] })
  ] }) : null, Qe = /* @__PURE__ */ s(
    "input",
    {
      ref: Je,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (B) => void Xe(B.target.files)
    }
  );
  if (o != null && o.composer) {
    const B = o.composer;
    return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
      ge,
      /* @__PURE__ */ s(
        B,
        {
          chat: e,
          text: ye,
          setText: Ne,
          send: ut,
          streaming: a,
          controls: $e
        }
      ),
      Qe
    ] });
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
    ge,
    Oe.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: Oe.map((B, X) => {
      const Z = B.filename || "attachment", _e = B.kind === "entity" ? B.previewUrl || B.url || B.downloadUrl || null : B.kind === "inline" ? `data:${B.mimeType};base64,${B.dataBase64}` : null;
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => te == null ? void 0 : te({
            id: B.kind === "entity" ? B.ref : `pending-${X}`,
            name: Z,
            mimeType: "mimeType" in B ? B.mimeType : null,
            url: _e
          }),
          children: Z
        },
        X
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__composer-wrap", children: [
      ct.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__mention-menu", role: "listbox", children: ct.map((B) => /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: "nexus-chat__mention-item",
          onClick: () => Rt(B),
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
            ref: et,
            className: "nexus-chat__input",
            value: ye,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (B) => {
              Ne(B.target.value), Tt(B.target.value);
            },
            onKeyDown: (B) => {
              B.key === "Enter" && !B.shiftKey && (B.preventDefault(), ut(B.metaKey || B.ctrlKey));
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
                  return (B = Je.current) == null ? void 0 : B.click();
                },
                "aria-label": "Attach files",
                title: "Attach files",
                children: /* @__PURE__ */ s(Cf, {})
              }
            ),
            U ? /* @__PURE__ */ s(
              "button",
              {
                ref: Ae,
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__hold${De === "recording" ? " nexus-chat__hold--recording" : ""}${De === "cancel" ? " nexus-chat__hold--cancel" : ""}`,
                "aria-label": "Hold to talk",
                title: De === "recording" ? "Recording… release to insert" : "Hold to talk",
                disabled: De === "working",
                onPointerDown: Ee,
                onPointerMove: Y,
                onPointerUp: be,
                onPointerCancel: () => void qe(!1),
                onContextMenu: (B) => B.preventDefault(),
                children: /* @__PURE__ */ s(dl, {})
              }
            ) : null,
            ce ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${pe.active ? " is-on" : ""}`,
                "aria-label": pe.active ? "End call" : "Call",
                title: pe.active ? "End call" : "Call",
                "aria-expanded": he,
                disabled: !$e.call.supported && !pe.active,
                onClick: () => {
                  if (pe.active) {
                    Dt();
                    return;
                  }
                  Ue((B) => !B);
                },
                children: /* @__PURE__ */ s(hl, {})
              }
            ) : null,
            q ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${N ? " is-on" : ""}${Bt.speaking ? " is-speaking" : ""}${N && Bt.standby ? " is-standby" : ""}`,
                "aria-pressed": N ? "true" : "false",
                "aria-label": `Auto voice: ${N ? "on" : "off"}`,
                title: N ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  N && Bt.cancel(), A == null || A();
                },
                children: [
                  /* @__PURE__ */ s(Ra, {}),
                  /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
                ]
              }
            ) : null,
            q ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                "aria-label": "Voice settings",
                title: "Voice settings",
                onClick: () => me(!0),
                children: /* @__PURE__ */ s(fl, {})
              }
            ) : null,
            $ ? /* @__PURE__ */ u(yt, { children: [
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
            T && T.length && v ? /* @__PURE__ */ s(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: p ?? "",
                onChange: (B) => v(B.target.value),
                children: T.map((B) => /* @__PURE__ */ s("option", { value: B, children: Tr(B) }, B))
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
                  Te(null), e.cancelConversation({ conversationId: n }).catch((B) => Te(B instanceof Error ? B.message : String(B)));
                },
                children: /* @__PURE__ */ s(kf, {})
              }
            ) : null,
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": a ? "Queue message" : "Send message",
                title: a ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !ye.trim() && !Oe.length,
                onClick: () => void ut(),
                children: a ? /* @__PURE__ */ s(wf, {}) : /* @__PURE__ */ s(Po, {})
              }
            ),
            a && (ye.trim() || Oe.length) ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void ut(!0),
                children: /* @__PURE__ */ s(Po, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (Pt = pe.dialIn) != null && Pt.phone || (F = pe.dialIn) != null && F.accessCode ? /* @__PURE__ */ u("div", { className: "nexus-chat__call-detail", role: "status", children: [
        pe.dialIn.phone ? `Dial ${pe.dialIn.phone}` : "Dial in",
        pe.dialIn.accessCode ? ` · code ${pe.dialIn.accessCode}` : ""
      ] }) : null,
      pe.active && pe.toMasked ? /* @__PURE__ */ s("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${pe.toMasked}` }) : null,
      he && ce ? /* @__PURE__ */ u("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void Ve("browser"), children: "Browser call" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void Ve("phone"), children: "Call my phone" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void Ve("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    we || pe.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: we || pe.error }) : null,
    /* @__PURE__ */ s(
      vl,
      {
        open: je,
        onClose: () => me(!1),
        client: V ?? null,
        agentId: (He == null ? void 0 : He.agentId) ?? r ?? null,
        virtualAgentId: (He == null ? void 0 : He.virtualEmployeeId) ?? null,
        agentName: ((re = t.find((B) => B.id === r)) == null ? void 0 : re.name) ?? null,
        fallbackModelId: (I == null ? void 0 : I.modelId) ?? null,
        fallbackVoiceId: (I == null ? void 0 : I.voiceId) ?? null,
        fallbackVoiceSampleRef: (I == null ? void 0 : I.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (I == null ? void 0 : I.voiceSampleTranscript) ?? null
      }
    ),
    Qe
  ] });
}
var Fn = {}, Df = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, _l = {}, wt = {};
let Xa;
const Of = [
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
wt.getSymbolSize = function(t) {
  if (!t) throw new Error('"version" cannot be null or undefined');
  if (t < 1 || t > 40) throw new Error('"version" should be in range from 1 to 40');
  return t * 4 + 17;
};
wt.getSymbolTotalCodewords = function(t) {
  return Of[t];
};
wt.getBCHDigit = function(e) {
  let t = 0;
  for (; e !== 0; )
    t++, e >>>= 1;
  return t;
};
wt.setToSJISFunction = function(t) {
  if (typeof t != "function")
    throw new Error('"toSJISFunc" is not a valid function.');
  Xa = t;
};
wt.isKanjiModeEnabled = function() {
  return typeof Xa < "u";
};
wt.toSJIS = function(t) {
  return Xa(t);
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
function xl() {
  this.buffer = [], this.length = 0;
}
xl.prototype = {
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
var jf = xl;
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
var Ff = qn, Il = {};
(function(e) {
  const t = wt.getSymbolSize;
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
})(Il);
var Cl = {};
const qf = wt.getSymbolSize, Bo = 7;
Cl.getPositions = function(t) {
  const n = qf(t);
  return [
    // top-left
    [0, 0],
    // top-right
    [n - Bo, 0],
    // bottom-left
    [0, n - Bo]
  ];
};
var wl = {};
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
})(wl);
var Wr = {};
const en = Hr, wr = [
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
    case en.L:
      return wr[(t - 1) * 4 + 0];
    case en.M:
      return wr[(t - 1) * 4 + 1];
    case en.Q:
      return wr[(t - 1) * 4 + 2];
    case en.H:
      return wr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
Wr.getTotalCodewordsCount = function(t, n) {
  switch (n) {
    case en.L:
      return kr[(t - 1) * 4 + 0];
    case en.M:
      return kr[(t - 1) * 4 + 1];
    case en.Q:
      return kr[(t - 1) * 4 + 2];
    case en.H:
      return kr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
var kl = {}, zr = {};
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
})(kl);
const Nl = kl;
function Qa(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
Qa.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = Nl.generateECPolynomial(this.degree);
};
Qa.prototype.encode = function(t) {
  if (!this.genPoly)
    throw new Error("Encoder not initialized");
  const n = new Uint8Array(t.length + this.degree);
  n.set(t);
  const r = Nl.mod(n, this.genPoly), a = this.degree - r.length;
  if (a > 0) {
    const o = new Uint8Array(this.degree);
    return o.set(r, a), o;
  }
  return r;
};
var Hf = Qa, Sl = {}, nn = {}, Za = {};
Za.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var $t = {};
const Al = "[0-9]+", Wf = "[A-Z $%*+\\-./:]+";
let jn = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
jn = jn.replace(/u/g, "\\u");
const zf = "(?:(?![A-Z0-9 $%*+\\-./:]|" + jn + `)(?:.|[\r
]))+`;
$t.KANJI = new RegExp(jn, "g");
$t.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
$t.BYTE = new RegExp(zf, "g");
$t.NUMERIC = new RegExp(Al, "g");
$t.ALPHANUMERIC = new RegExp(Wf, "g");
const Vf = new RegExp("^" + jn + "$"), Kf = new RegExp("^" + Al + "$"), Gf = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
$t.testKanji = function(t) {
  return Vf.test(t);
};
$t.testNumeric = function(t) {
  return Kf.test(t);
};
$t.testAlphanumeric = function(t) {
  return Gf.test(t);
};
(function(e) {
  const t = Za, n = $t;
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
})(nn);
(function(e) {
  const t = wt, n = Wr, r = Hr, a = nn, o = Za, i = 7973, l = t.getBCHDigit(i);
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
    const S = t.getSymbolTotalCodewords(k), p = n.getTotalCodewordsCount(k, b), T = (S - p) * 8;
    if (g === a.MIXED) return T;
    const v = T - d(g, k);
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
})(Sl);
var Tl = {};
const Pa = wt, Ml = 1335, Yf = 21522, Do = Pa.getBCHDigit(Ml);
Tl.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; Pa.getBCHDigit(a) - Do >= 0; )
    a ^= Ml << Pa.getBCHDigit(a) - Do;
  return (r << 10 | a) ^ Yf;
};
var El = {};
const Jf = nn;
function In(e) {
  this.mode = Jf.NUMERIC, this.data = e.toString();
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
var Xf = In;
const Qf = nn, pa = [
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
function Cn(e) {
  this.mode = Qf.ALPHANUMERIC, this.data = e;
}
Cn.getBitsLength = function(t) {
  return 11 * Math.floor(t / 2) + 6 * (t % 2);
};
Cn.prototype.getLength = function() {
  return this.data.length;
};
Cn.prototype.getBitsLength = function() {
  return Cn.getBitsLength(this.data.length);
};
Cn.prototype.write = function(t) {
  let n;
  for (n = 0; n + 2 <= this.data.length; n += 2) {
    let r = pa.indexOf(this.data[n]) * 45;
    r += pa.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(pa.indexOf(this.data[n]), 6);
};
var Zf = Cn;
const em = nn;
function wn(e) {
  this.mode = em.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
}
wn.getBitsLength = function(t) {
  return t * 8;
};
wn.prototype.getLength = function() {
  return this.data.length;
};
wn.prototype.getBitsLength = function() {
  return wn.getBitsLength(this.data.length);
};
wn.prototype.write = function(e) {
  for (let t = 0, n = this.data.length; t < n; t++)
    e.put(this.data[t], 8);
};
var tm = wn;
const nm = nn, rm = wt;
function kn(e) {
  this.mode = nm.KANJI, this.data = e;
}
kn.getBitsLength = function(t) {
  return t * 13;
};
kn.prototype.getLength = function() {
  return this.data.length;
};
kn.prototype.getBitsLength = function() {
  return kn.getBitsLength(this.data.length);
};
kn.prototype.write = function(e) {
  let t;
  for (t = 0; t < this.data.length; t++) {
    let n = rm.toSJIS(this.data[t]);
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
var am = kn, Rl = { exports: {} };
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
})(Rl);
var sm = Rl.exports;
(function(e) {
  const t = nn, n = Xf, r = Zf, a = tm, o = am, i = $t, l = wt, c = sm;
  function d(p) {
    return unescape(encodeURIComponent(p)).length;
  }
  function m(p, T, v) {
    const N = [];
    let A;
    for (; (A = p.exec(v)) !== null; )
      N.push({
        data: A[0],
        index: A.index,
        mode: T,
        length: A[0].length
      });
    return N;
  }
  function f(p) {
    const T = m(i.NUMERIC, t.NUMERIC, p), v = m(i.ALPHANUMERIC, t.ALPHANUMERIC, p);
    let N, A;
    return l.isKanjiModeEnabled() ? (N = m(i.BYTE, t.BYTE, p), A = m(i.KANJI, t.KANJI, p)) : (N = m(i.BYTE_KANJI, t.BYTE, p), A = []), T.concat(v, N, A).sort(function(q, W) {
      return q.index - W.index;
    }).map(function(q) {
      return {
        data: q.data,
        mode: q.mode,
        length: q.length
      };
    });
  }
  function y(p, T) {
    switch (T) {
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
    return p.reduce(function(T, v) {
      const N = T.length - 1 >= 0 ? T[T.length - 1] : null;
      return N && N.mode === v.mode ? (T[T.length - 1].data += v.data, T) : (T.push(v), T);
    }, []);
  }
  function b(p) {
    const T = [];
    for (let v = 0; v < p.length; v++) {
      const N = p[v];
      switch (N.mode) {
        case t.NUMERIC:
          T.push([
            N,
            { data: N.data, mode: t.ALPHANUMERIC, length: N.length },
            { data: N.data, mode: t.BYTE, length: N.length }
          ]);
          break;
        case t.ALPHANUMERIC:
          T.push([
            N,
            { data: N.data, mode: t.BYTE, length: N.length }
          ]);
          break;
        case t.KANJI:
          T.push([
            N,
            { data: N.data, mode: t.BYTE, length: d(N.data) }
          ]);
          break;
        case t.BYTE:
          T.push([
            { data: N.data, mode: t.BYTE, length: d(N.data) }
          ]);
      }
    }
    return T;
  }
  function g(p, T) {
    const v = {}, N = { start: {} };
    let A = ["start"];
    for (let C = 0; C < p.length; C++) {
      const q = p[C], W = [];
      for (let I = 0; I < q.length; I++) {
        const _ = q[I], E = "" + C + I;
        W.push(E), v[E] = { node: _, lastCount: 0 }, N[E] = {};
        for (let P = 0; P < A.length; P++) {
          const $ = A[P];
          v[$] && v[$].node.mode === _.mode ? (N[$][E] = y(v[$].lastCount + _.length, _.mode) - y(v[$].lastCount, _.mode), v[$].lastCount += _.length) : (v[$] && (v[$].lastCount = _.length), N[$][E] = y(_.length, _.mode) + 4 + t.getCharCountIndicator(_.mode, T));
        }
      }
      A = W;
    }
    for (let C = 0; C < A.length; C++)
      N[A[C]].end = 0;
    return { map: N, table: v };
  }
  function S(p, T) {
    let v;
    const N = t.getBestModeForData(p);
    if (v = t.from(T, N), v !== t.BYTE && v.bit < N.bit)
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
  e.fromArray = function(T) {
    return T.reduce(function(v, N) {
      return typeof N == "string" ? v.push(S(N, null)) : N.data && v.push(S(N.data, N.mode)), v;
    }, []);
  }, e.fromString = function(T, v) {
    const N = f(T, l.isKanjiModeEnabled()), A = b(N), C = g(A, v), q = c.find_path(C.map, "start", "end"), W = [];
    for (let I = 1; I < q.length - 1; I++)
      W.push(C.table[q[I]].node);
    return e.fromArray(k(W));
  }, e.rawSplit = function(T) {
    return e.fromArray(
      f(T, l.isKanjiModeEnabled())
    );
  };
})(El);
const Vr = wt, ga = Hr, om = jf, im = Ff, lm = Il, cm = Cl, La = wl, Ua = Wr, um = Hf, Ur = Sl, dm = Tl, hm = nn, ya = El;
function fm(e, t) {
  const n = e.size, r = cm.getPositions(t);
  for (let a = 0; a < r.length; a++) {
    const o = r[a][0], i = r[a][1];
    for (let l = -1; l <= 7; l++)
      if (!(o + l <= -1 || n <= o + l))
        for (let c = -1; c <= 7; c++)
          i + c <= -1 || n <= i + c || (l >= 0 && l <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && c >= 2 && c <= 4 ? e.set(o + l, i + c, !0, !0) : e.set(o + l, i + c, !1, !0));
  }
}
function mm(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function pm(e, t) {
  const n = lm.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const a = n[r][0], o = n[r][1];
    for (let i = -2; i <= 2; i++)
      for (let l = -2; l <= 2; l++)
        i === -2 || i === 2 || l === -2 || l === 2 || i === 0 && l === 0 ? e.set(a + i, o + l, !0, !0) : e.set(a + i, o + l, !1, !0);
  }
}
function gm(e, t) {
  const n = e.size, r = Ur.getEncodedBits(t);
  let a, o, i;
  for (let l = 0; l < 18; l++)
    a = Math.floor(l / 3), o = l % 3 + n - 8 - 3, i = (r >> l & 1) === 1, e.set(a, o, i, !0), e.set(o, a, i, !0);
}
function ba(e, t, n) {
  const r = e.size, a = dm.getEncodedBits(t, n);
  let o, i;
  for (o = 0; o < 15; o++)
    i = (a >> o & 1) === 1, o < 6 ? e.set(o, 8, i, !0) : o < 8 ? e.set(o + 1, 8, i, !0) : e.set(r - 15 + o, 8, i, !0), o < 8 ? e.set(8, r - o - 1, i, !0) : o < 9 ? e.set(8, 15 - o - 1 + 1, i, !0) : e.set(8, 15 - o - 1, i, !0);
  e.set(r - 8, 8, 1, !0);
}
function ym(e, t) {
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
function bm(e, t, n) {
  const r = new om();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), hm.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const a = Vr.getSymbolTotalCodewords(e), o = Ua.getTotalCodewordsCount(e, t), i = (a - o) * 8;
  for (r.getLengthInBits() + 4 <= i && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const l = (i - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return vm(r, e, t);
}
function vm(e, t, n) {
  const r = Vr.getSymbolTotalCodewords(t), a = Ua.getTotalCodewordsCount(t, n), o = r - a, i = Ua.getBlocksCount(t, n), l = r % i, c = i - l, d = Math.floor(r / i), m = Math.floor(o / i), f = m + 1, y = d - m, k = new um(y);
  let b = 0;
  const g = new Array(i), S = new Array(i);
  let p = 0;
  const T = new Uint8Array(e.buffer);
  for (let q = 0; q < i; q++) {
    const W = q < c ? m : f;
    g[q] = T.slice(b, b + W), S[q] = k.encode(g[q]), b += W, p = Math.max(p, W);
  }
  const v = new Uint8Array(r);
  let N = 0, A, C;
  for (A = 0; A < p; A++)
    for (C = 0; C < i; C++)
      A < g[C].length && (v[N++] = g[C][A]);
  for (A = 0; A < y; A++)
    for (C = 0; C < i; C++)
      v[N++] = S[C][A];
  return v;
}
function _m(e, t, n, r) {
  let a;
  if (Array.isArray(e))
    a = ya.fromArray(e);
  else if (typeof e == "string") {
    let d = t;
    if (!d) {
      const m = ya.rawSplit(e);
      d = Ur.getBestVersionForData(m, n);
    }
    a = ya.fromString(e, d || 40);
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
  const i = bm(t, n, a), l = Vr.getSymbolSize(t), c = new im(l);
  return fm(c, t), mm(c), pm(c, t), ba(c, n, 0), t >= 7 && gm(c, t), ym(c, i), isNaN(r) && (r = La.getBestMask(
    c,
    ba.bind(null, c, n)
  )), La.applyMask(r, c), ba(c, n, r), {
    modules: c,
    version: t,
    errorCorrectionLevel: n,
    maskPattern: r,
    segments: a
  };
}
_l.create = function(t, n) {
  if (typeof t > "u" || t === "")
    throw new Error("No input text");
  let r = ga.M, a, o;
  return typeof n < "u" && (r = ga.from(n.errorCorrectionLevel, ga.M), a = Ur.from(n.version), o = La.from(n.maskPattern), n.toSJISFunc && Vr.setToSJISFunction(n.toSJISFunc)), _m(t, a, r, o);
};
var Pl = {}, es = {};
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
})(es);
(function(e) {
  const t = es;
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
})(Pl);
var Ll = {};
const xm = es;
function Oo(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function va(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function Im(e, t, n) {
  let r = "", a = 0, o = !1, i = 0;
  for (let l = 0; l < e.length; l++) {
    const c = Math.floor(l % t), d = Math.floor(l / t);
    !c && !o && (o = !0), e[l] ? (i++, l > 0 && c > 0 && e[l - 1] || (r += o ? va("M", c + n, 0.5 + d + n) : va("m", a, 0), a = 0, o = !1), c + 1 < t && e[l + 1] || (r += va("h", i), i = 0)) : a++;
  }
  return r;
}
Ll.render = function(t, n, r) {
  const a = xm.getOptions(n), o = t.modules.size, i = t.modules.data, l = o + a.margin * 2, c = a.color.light.a ? "<path " + Oo(a.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", d = "<path " + Oo(a.color.dark, "stroke") + ' d="' + Im(i, o, a.margin) + '"/>', m = 'viewBox="0 0 ' + l + " " + l + '"', y = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + m + ' shape-rendering="crispEdges">' + c + d + `</svg>
`;
  return typeof r == "function" && r(null, y), y;
};
const Cm = Df, $a = _l, Ul = Pl, wm = Ll;
function ts(e, t, n, r, a) {
  const o = [].slice.call(arguments, 1), i = o.length, l = typeof o[i - 1] == "function";
  if (!l && !Cm())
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
        const m = $a.create(n, r);
        c(e(m, t, r));
      } catch (m) {
        d(m);
      }
    });
  }
  try {
    const c = $a.create(n, r);
    a(null, e(c, t, r));
  } catch (c) {
    a(c);
  }
}
Fn.create = $a.create;
Fn.toCanvas = ts.bind(null, Ul.render);
Fn.toDataURL = ts.bind(null, Ul.renderToDataURL);
Fn.toString = ts.bind(null, function(e, t, n) {
  return wm.render(e, n);
});
function km({ presentation: e }) {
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
function jo({
  gate: e,
  currencyExponent: t = 2,
  busy: n = !1,
  onSelectFunding: r,
  onRenew: a,
  onByok: o,
  surface: i = "browser"
}) {
  const l = Ju(e, t), [c, d] = w(""), m = Xu({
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
    /* @__PURE__ */ s(km, { presentation: m })
  ] });
}
function _a(e) {
  return e && typeof e == "object" ? e : null;
}
function Nm(e, t) {
  if (Array.isArray(e)) return e;
  const n = _a(e);
  if (!n) return [];
  for (const a of t)
    if (Array.isArray(n[a])) return n[a];
  const r = _a(n.data) || _a(n.responseObject);
  if (!r) return [];
  for (const a of t)
    if (Array.isArray(r[a])) return r[a];
  return [];
}
function Sm(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function Am(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function ot(e, t) {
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
const db = Qu, Mm = td;
function $l(e) {
  return Gi(e);
}
function Em(e, t) {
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
function bn(e) {
  var n;
  const t = e.trim().split(/\s+/).filter(Boolean);
  return t.length >= 2 ? (t[0][0] + t[1][0]).toUpperCase() : ((n = t[0]) == null ? void 0 : n.slice(0, 2).toUpperCase()) || "?";
}
function Bl(e, t) {
  const n = ot(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = Sm(e), a = $l(e), o = ot(e, ["parentConversationId"]) || null, i = ot(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: ed(e.ownerAttribution),
    orgId: ot(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: ot(e, ["roomId"]) || null,
    contactId: ot(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: ot(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: ot(e, ["agentId"]) || null,
    title: a,
    summary: Em(e, a),
    messageCount: xa(e, ["messageCount"]),
    avatarUrl: qm(e),
    avatarName: ot(e, ["agentName"]) || Mm(e) || a,
    agentName: ot(e, ["agentName"]) || null,
    kind: r,
    scope: ot(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: Tm(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: xa(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: xa(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: o,
    conversationRole: i === "primary" || i === "subagent" || i === "agent_run" || i === "notifications" ? i : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: Rm(e.assetPresence),
    lastModelId: ot(e, ["lastModelId"]) || null,
    lastPreferredHostingType: ot(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: ot(e, ["lastReasoningEffort"]) || null
  };
}
function xa(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function Rm(e) {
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
function Pm(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function Lm(e) {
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
function Um(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function Nn(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function $m(e, t, n = {}) {
  return t.filter(
    (a) => Nn(a) && a.parentConversationId === e.conversationId
  ).filter((a) => a.streaming || a.id === n.activeRowId ? !0 : n.parentFocused ? !1 : a.unreadCount > 0).sort((a, o) => Number(o.streaming) - Number(a.streaming) || o.updatedAt - a.updatedAt);
}
function Bm(e) {
  const t = new Set(
    e.filter((a) => !Nn(a) && a.conversationId).map((a) => a.conversationId)
  ), n = [], r = [];
  for (const a of e) {
    if (!Nn(a)) {
      n.push(a);
      continue;
    }
    a.parentConversationId && t.has(a.parentConversationId) || a.streaming && r.push(a);
  }
  return { parents: n, children: r };
}
function Dm(e, t = {}) {
  const n = (o) => o.kind === "room" || o.kind === "group" ? null : (o.contactId || o.virtualEmployeeId || o.agentId || "").trim() || null, r = /* @__PURE__ */ new Map();
  e.forEach((o, i) => {
    var d;
    if (Nn(o) || o.pinned || (d = t.isActive) != null && d.call(t, o)) return;
    const l = n(o);
    if (!l) return;
    const c = r.get(l);
    (c == null || o.updatedAt > e[c].updatedAt) && r.set(l, i);
  });
  const a = new Set(r.values());
  return e.filter((o, i) => {
    var c;
    return !n(o) || Nn(o) || o.pinned || (c = t.isActive) != null && c.call(t, o) ? !0 : a.has(i);
  });
}
function Ba(e, t) {
  return Zu({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function Om(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function jm(e, t) {
  const n = t == null ? void 0 : t[e.key];
  return n === "expired" || n === "error" ? n : e.expired ? "expired" : e.status === "error" ? "error" : e.status === "expired" ? "expired" : "ok";
}
function Dl(e) {
  return e === "expired" || e === "error";
}
function Ol(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => [r.virtualEmployeeId, r.agentId, r.contactId].map((o) => (o || "").trim()).filter(Boolean).includes(n)) : [];
}
function Fm(e, t) {
  const n = [e.contactId, e.virtualEmployeeId, e.agentId].map((r) => (r || "").trim()).filter(Boolean);
  for (const r of n) {
    const a = t(r), o = a != null && a.id ? String(a.id).trim() : "";
    if (o) return o;
  }
  return n[0];
}
function Ia(e, t) {
  const n = e[t];
  return n && typeof n == "object" && !Array.isArray(n) ? n : null;
}
function qm(e) {
  const t = ot(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = Ia(e, "agent") || Ia(e, "virtualEmployee") || Ia(e, "contact");
  return n && ot(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
}
function jl(e, t) {
  return e.map((n) => {
    const r = t.find((l) => {
      const c = [l.id, l.virtualEmployeeId, l.agentId].map((m) => (m || "").trim()).filter(Boolean);
      return [n.contactId, n.virtualEmployeeId, n.agentId].map((m) => (m || "").trim()).filter(Boolean).some((m) => c.includes(m));
    }), a = typeof (r == null ? void 0 : r.avatarUrl) == "string" ? r.avatarUrl.trim() : "", o = typeof n.avatarUrl == "string" ? n.avatarUrl.trim() : "", i = a || o || null;
    return i === n.avatarUrl ? n : { ...n, avatarUrl: i };
  });
}
function Fl(e) {
  return [...e].sort((t, n) => n.updatedAt - t.updatedAt || t.title.localeCompare(n.title));
}
const Hm = "__single__";
function Wm(e, t = [], n = {}) {
  const r = [];
  for (const a of e) {
    const o = Bl(a, {
      key: Hm,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    o && r.push(o);
  }
  return Fl(jl(r, t));
}
function zm({ contact: e, chat: t, client: n, onClose: r }) {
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
              n ? el(n, t, k.conversationId).then(r) : t.listMessages(k.conversationId).then((b) => {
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
              $l(k),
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
function ql(e) {
  if (!e) return null;
  const t = e.embodiment;
  if (Mr(t)) return t;
  if (t === null) return null;
  const n = e.settings;
  return Mr(n) && Mr(n.embodiment) ? n.embodiment : null;
}
function Vm(e) {
  if (Mr(e))
    return typeof e.lipSyncEnabled == "boolean" ? e.lipSyncEnabled : void 0;
}
function Hl(e, t = "owner") {
  const n = e == null ? void 0 : e.embodimentFace;
  return n === "public" || n === "owner" ? n : t;
}
function Wl(e, t, n = {}) {
  if (!e || !t || !t.trim()) return !1;
  const r = n.enabled !== !1;
  return e.playEmbodimentInlineTags ? (e.playEmbodimentInlineTags(t, { enabled: r, source: "chat", face: n.face }), !0) : e.playInlineTags ? (e.playInlineTags(t, { enabled: r, source: "chat" }), !0) : !1;
}
function Fo(e, t, n = {}) {
  return e != null && e.playEmbodimentRoutine ? (e.playEmbodimentRoutine(t, { source: "session", face: n.face }), !0) : !1;
}
function qo(e, t) {
  if (!(e != null && e.setMood)) return !1;
  const n = typeof t == "string" ? t.trim() : "";
  return n ? (e.setMood(n, "agent", "emotion"), !0) : !1;
}
function Km(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, a = t.now ?? (() => Date.now());
  let o = null, i, l = null, c = Number.NEGATIVE_INFINITY;
  const d = (m) => {
    qo(e, m), o = m;
  };
  return (m) => {
    var b, g, S;
    if (!e || !m) return;
    const f = typeof m.presenceMood == "string" ? m.presenceMood.trim() : "";
    f && f !== o && d(f);
    const y = m.lastReactionBeat;
    y != null && y.cue && (l == null || y.seq > l) && (Wl(e, y.cue, { face: n, enabled: !0 }), l = y.seq, y.mood && y.mood !== o && d(y.mood), (b = t.onBeatPlayed) == null || b.call(t, y.seq));
    const k = m.phase;
    if (k !== i) {
      if (k === "listening") {
        const p = a();
        p - c >= r && (c = p, (g = e.playEmbodimentRoutine) == null || g.call(e, "onListen", { source: "companion", face: n }));
      } else if (k === "thinking")
        (S = e.playEmbodimentRoutine) == null || S.call(e, "onThink", { source: "companion", face: n });
      else if (i === "thinking" || i === "speaking") {
        const p = f || (m.defaultMood ?? "");
        p && (qo(e, p), o = p);
      }
      i = k;
    }
  };
}
function Gm(e, t) {
  const n = [];
  return e.forEach((r, a) => {
    if (r.role !== "assistant") return;
    const o = typeof r.text == "string" ? r.text : "";
    if (!o.trim()) return;
    const i = r.id != null ? String(r.id) : `idx:${a}:${o.length}`;
    t.has(i) || (t.add(i), n.push({ key: i, text: o }));
  }), n;
}
const zl = "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm";
function Ym(e, t) {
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
  }, r = ql(e);
  return {
    vrmUrl: n.vrmUrl || zl,
    gestureManifestUrl: n.gestureManifestUrl || void 0,
    mood: n.mood || "neutral",
    clothes: n.clothes,
    lipSyncEnabled: n.lipSyncEnabled !== !1,
    embodiment: r ?? n.embodiment ?? null,
    validationStatus: n.validationStatus ?? e.vrmValidationStatus ?? null
  };
}
function Jm({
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
  const [c, d] = w(null), [m, f] = w(null), [y, k] = w(null), b = l, g = se(
    (A) => {
      k(A), b == null || b(A);
    },
    [b]
  );
  if (z(() => {
    let A = !1;
    return import(
      /* webpackChunkName: "nexus-character-react" */
      "@nexus/character-react"
    ).then((C) => {
      A || d(C);
    }).catch((C) => {
      A || f(C instanceof Error ? C.message : "Failed to load avatar module");
    }), () => {
      A = !0;
    };
  }, []), z(() => {
    var q;
    if (!y) return;
    if (!(Vm(ql(e)) === !1 ? !1 : ((q = e == null ? void 0 : e.settings) == null ? void 0 : q.lip_sync_enabled) !== !1) || !t) {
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
  const S = Ym(
    e,
    c.presenceToCompanionProps
  ), p = {
    width: "100%",
    height: "100%",
    minHeight: 220,
    ...a
  }, T = c.CompanionSceneCanvas;
  if (o && T)
    return /* @__PURE__ */ s(
      T,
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
      vrmUrl: (S == null ? void 0 : S.vrmUrl) ?? zl,
      gestureManifestUrl: S == null ? void 0 : S.gestureManifestUrl,
      mood: (S == null ? void 0 : S.mood) ?? "neutral",
      clothes: S == null ? void 0 : S.clothes,
      lipSyncEnabled: (S == null ? void 0 : S.lipSyncEnabled) !== !1,
      embodiment: (S == null ? void 0 : S.embodiment) ?? null,
      embodimentFace: Hl(e),
      validationStatus: (S == null ? void 0 : S.validationStatus) ?? null,
      className: r,
      style: p,
      theme: i,
      onHostReady: g
    }
  );
}
const Xm = "The wake word only opens a voice session. It never signs you in and never approves anything.", Ho = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function Qm(e) {
  var i, l;
  if (!e)
    return {
      state: "off",
      label: Ho.off,
      detail: "",
      live: !1,
      pulse: !1,
      canToggle: !1,
      unavailable: !1
    };
  const t = e.state, n = t === "unavailable", r = t === "wake_listening" && e.listening && e.micActive, a = ((i = e.phrase) == null ? void 0 : i.trim()) || "", o = ((l = e.message) == null ? void 0 : l.trim()) || (n ? "Wake-word detection is not available on this device." : t === "wake_listening" && a ? `Say “${a}” to start a call.` : t === "suspended" ? "Wake is paused while the surface is closed or the device is locked." : t === "active" ? "Wake is paused during the call." : "");
  return {
    state: t,
    label: Ho[t],
    detail: o,
    live: r,
    pulse: r || t === "opening",
    canToggle: !n,
    unavailable: n
  };
}
function Zm(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function ep(e) {
  return !!e && e.state !== "unavailable";
}
function tp(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function np({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: a
}) {
  const [o, i] = w(!1), [l, c] = w(!1), d = Qm(e);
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
              /* @__PURE__ */ s("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: Zm(e).map((f) => /* @__PURE__ */ u("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: f.label }),
                /* @__PURE__ */ s("span", { children: f.value })
              ] }, f.label)) }),
              d.detail ? /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: d.detail }) : null,
              /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: Xm }),
              ep(e) ? /* @__PURE__ */ s(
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
const rp = za("nexus-chat-react");
function ap({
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
  presence: T,
  onPlaybackStream: v,
  onVoiceActive: N,
  view: A,
  onView: C,
  onVoiceState: q,
  onSpeakState: W,
  conversationId: I,
  autoStart: _,
  sceneMode: E = !1,
  theme: P,
  onAvatarHost: $,
  splitAxis: U = "vertical",
  initialLayout: M = "split",
  hideWakeIndicator: D = !1,
  captureEnabled: H = !0
}) {
  const K = jr(I ?? null), ue = I ? K.autoVoice : d, V = se(() => {
    if (I) {
      Ut.setAutoVoice(I, !ue);
      return;
    }
    m == null || m();
  }, [I, ue, m]), te = fe(
    () => nd({ layout: M, splitRatio: 0.45 }),
    [M]
  ), [ce, Ie] = w(te.get()), [ye, Ne] = w(
    M === "transcript" ? "transcript" : "avatar"
  ), Oe = G(!1), [ee, bt] = w(() => e.getVoiceSurface()), [ne, we] = w(null), [Te, De] = w(null);
  z(() => te.subscribe(Ie), [te]), z(
    () => e.subscribe(() => {
      bt(e.getVoiceSurface());
    }),
    [e]
  );
  const [Ze, Je] = w(null);
  z(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const j = e.subscribeWakeState(Je);
    return Je(e.getWakeState()), j;
  }, [e]), z(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), z(() => {
    const j = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(j);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const Ae = T || (t ? rp.get(t.id) || rd(t) : null);
  z(() => {
    if (typeof e.configureWake != "function") return;
    const j = tp(Ae);
    e.configureWake(j ?? null);
  }, [e, Ae == null ? void 0 : Ae.wakeWord]);
  const et = G(null), kt = G(/* @__PURE__ */ new Set()), [ze, zt] = w(0), Fe = Hl(Ae), Me = G(
    null
  ), ct = se(
    (j) => {
      et.current = j, Me.current = j ? Km(j, { face: Fe }) : null, zt((ie) => ie + 1), $ == null || $(j);
    },
    [$, Fe]
  );
  z(() => {
    const j = et.current;
    if (!j) return;
    const ie = Gm(n, kt.current);
    for (const Ce of ie)
      Wl(j, Ce.text, { face: Fe, profile: Ae == null ? void 0 : Ae.embodiment });
  }, [n, ze, Fe, Ae == null ? void 0 : Ae.embodiment]);
  const Tt = mh(e);
  z(() => {
    var j;
    (j = Me.current) == null || j.call(Me, Tt);
  }, [Tt, ze]), z(() => {
    var j;
    (j = e.setCompanionDefaultMood) == null || j.call(e, (Ae == null ? void 0 : Ae.defaultMood) ?? null);
  }, [e, Ae == null ? void 0 : Ae.defaultMood]);
  const ut = G(!1);
  z(() => {
    const j = et.current;
    if (!j) return;
    const ie = ee.status === "live" || ee.status === "connecting";
    ie && !ut.current ? Fo(j, "greeting", { face: Fe }) : !ie && ut.current && Fo(j, "farewell", { face: Fe }), ut.current = ie;
  }, [ee.status, ze, Fe]);
  const Xe = se(
    (j, ie) => {
      we(j), De(ie.audioContext ?? null), v == null || v(j, ie);
    },
    [v]
  ), Rt = G(Xe);
  Rt.current = Xe;
  const dt = G("");
  dt.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", z(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((j, ie) => {
        Xe(j, {
          agentId: ie.agentId,
          conversationId: ie.conversationId,
          source: "webrtc"
        });
      });
  }, [e, Xe]);
  const [ht, qe] = w(null), [Ee, Y] = w({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [be, ve] = w(!1), [he, Ue] = w(null), je = G(null), me = G(null), pe = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  z(() => {
    const j = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      me.current = null;
      return;
    }
    const ie = e.createSpeakTurn({
      agentId: j,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (Pe, mt) => {
        Xe(Pe, {
          agentId: j,
          conversationId: e.getState().conversationId,
          audioContext: mt,
          source: "tts"
        });
      }
    });
    me.current = ie;
    const Ce = ie.subscribe(Y);
    return () => {
      Ce(), ie.dispose(), me.current === ie && (me.current = null);
    };
  }, [e, pe, Xe]);
  const He = Ee.phase === "processing" || Ee.phase === "playing";
  z(() => {
    Ee.phase === "playing" || Ee.phase === "processing" || je.current !== null && (je.current = null, Ue(null));
  }, [Ee.phase]);
  const rn = G({
    agentId: null,
    ve: null
  });
  rn.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const Bt = G(p);
  Bt.current = p;
  const Ve = bl({
    conversationId: I ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (j) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const ie = rn.current;
      return e.createSpeakTurn({
        agentId: j,
        virtualAgentId: (ie == null ? void 0 : ie.ve) ?? null,
        fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
        fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
        fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
        // Auto-spoken replies must drive the avatar's lip-sync too — the
        // manual Speak button already did, but the auto-voice path did not.
        // Scope to the bound agent so a second agent's stream cannot animate
        // this avatar.
        onPlaybackStream: (Ce, Pe) => {
          const mt = dt.current;
          mt && j && j !== mt || Rt.current(Ce, {
            agentId: j ?? mt,
            conversationId: e.getState().conversationId,
            audioContext: Pe,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => Bt.current,
    turns: n,
    streaming: !!r,
    autoVoice: ue,
    enabled: f,
    idleTimeoutMs: k,
    chunkingConfig: b
  }), Dt = G(null);
  z(() => {
    const j = [...n].reverse().find((Ce) => Ce.role === "user"), ie = j ? yl({ ...j, role: "user" }) : null;
    if (ie && ie !== Dt.current) {
      const Ce = Dt.current !== null;
      Dt.current = ie, Ce && Ve.interrupt();
    }
  }, [n, Ve]);
  const $e = se(async () => {
    var Ce;
    if (!H) {
      qe("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      qe("Open an agent conversation before starting a call.");
      return;
    }
    qe(null);
    const j = t.agentId || t.id, ie = e.getState().conversationId;
    N == null || N(!0), te.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: j,
        conversationId: ie,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const Pe = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      Pe && Xe(Pe, { agentId: j, conversationId: ie, source: "webrtc" });
    } catch {
      qe("The call could not start. Speaking the last reply instead."), N == null || N(!1), te.set({ active: !1 });
      const Pe = [...n].reverse().find((Nt) => {
        var rt;
        return Nt.role === "assistant" && ((rt = Nt.text) == null ? void 0 : rt.trim());
      }), mt = ((Ce = Pe == null ? void 0 : Pe.text) == null ? void 0 : Ce.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: j,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (rt, Mt) => {
          Xe(rt, {
            agentId: j,
            conversationId: ie,
            audioContext: Mt,
            source: "tts"
          }), N == null || N(!!rt), te.set({ active: !!rt });
        }
      }).speak(mt) : o && ad({
        client: o,
        agentId: j,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (rt, Mt) => {
          Xe(rt, {
            agentId: j,
            conversationId: ie,
            audioContext: Mt,
            source: "tts"
          });
        }
      }).speak(mt);
    }
  }, [e, o, t, Xe, N, n, te, H]), ge = G(!1);
  z(() => {
    !_ || ge.current || H && (ge.current = !0, $e());
  }, [_, $e, H]), z(() => {
    if (H) return;
    const j = ee.callSid;
    if (!j) return;
    const ie = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    ie && e.endCall({ agentId: ie, callSid: j });
  }, [H, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, ee.callSid]), z(() => {
    const j = (ie) => {
      const Ce = ie.data;
      if (!(!Ce || Ce.type !== "voiceCommand") && (Ce.action === "mute" && e.toggleMute(), Ce.action === "expand" && (C == null || C("transcript")), Ce.action === "hangup")) {
        const Pe = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        ee.callSid && e.endCall({ agentId: Pe, callSid: ee.callSid }), N == null || N(!1), C == null || C("background");
      }
    };
    return window.addEventListener("message", j), () => window.removeEventListener("message", j);
  }, [e, t, C, N, ee.callSid]);
  const Qe = G(q);
  Qe.current = q;
  const Pt = G(N);
  Pt.current = N;
  const F = G(null);
  z(() => {
    var Nt, rt;
    const j = ee.status === "live" || ee.status === "connecting", ie = ht || ee.errorMessage || null, Ce = !!ee.muted, Pe = `${j}|${Ce}|${ee.status}|${ie ?? ""}`;
    Pe !== F.current && (F.current = Pe, (Nt = Qe.current) == null || Nt.call(Qe, { active: j, muted: Ce, status: ee.status, errorMessage: ie }), (rt = Pt.current) == null || rt.call(Pt, j)), te.get().active !== j && te.set({ active: j });
  }, [ht, ee.errorMessage, ee.muted, ee.status, te]);
  const re = G(W);
  re.current = W;
  const B = G(null), X = Ee.phase === "playing" || Ee.phase === "processing", Z = X || Ve.speaking, _e = X ? Ee.text : Ve.speakingText, xe = X ? he : Ve.speakingTurnId, oe = X ? Ee.phase : Ve.speaking ? "playing" : "idle";
  z(() => {
    if (!S || !I || Z) return;
    const j = K.audioUrl;
    if (!j) return;
    let ie = !1, Ce = null, Pe = null;
    return (async () => {
      try {
        const mt = globalThis, Nt = mt.AudioContext ?? mt.webkitAudioContext;
        if (!Nt) return;
        Pe = new Nt(), Ce = new Audio(j), Ce.muted = !0;
        const rt = Pe.createMediaElementSource(Ce), Mt = Pe.createMediaStreamDestination();
        if (rt.connect(Mt), rt.connect(Pe.destination), await Ce.play(), ie) return;
        we(Mt.stream), De(Pe);
      } catch {
      }
    })(), () => {
      ie = !0;
      try {
        Ce == null || Ce.pause();
      } catch {
      }
      try {
        Pe == null || Pe.close();
      } catch {
      }
      we(null), De(null);
    };
  }, [S, I, Z, K.audioUrl]), z(() => {
    var ie;
    const j = `${Z}|${oe}|${_e ?? ""}|${xe ?? ""}`;
    j !== B.current && (B.current = j, (ie = re.current) == null || ie.call(re, {
      speaking: Z,
      text: _e,
      turnId: xe,
      phase: oe
    }), I && (X && xe ? Ut.speakingStart(I, xe, Ee.text ?? "", {
      agentId: dt.current || null,
      source: "manual"
    }) : X || Ut.speakingEnd(I, { source: "manual" })));
  }, [Z, oe, _e, xe, I, X, Ee.text]), z(() => I ? Ut.subscribe((ie) => {
    var Ce;
    ie.type !== "cancel-speech" || ie.conversationId !== I || (Ce = me.current) == null || Ce.cancel();
  }) : void 0, [I]), z(() => {
    const j = (Ce) => {
      if (!Oe.current) return;
      const Pe = U === "horizontal" ? Math.min(75, Math.max(25, Ce.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, Ce.clientY / window.innerHeight * 100));
      te.set({ splitRatio: Pe / 100, layout: "split" });
    }, ie = () => {
      Oe.current = !1;
    };
    return window.addEventListener("mousemove", j), window.addEventListener("mouseup", ie), () => {
      window.removeEventListener("mousemove", j), window.removeEventListener("mouseup", ie);
    };
  }, [te, U]);
  const O = (j) => te.set({ layout: j }), tt = A ?? ye, nt = (j) => {
    Ne(j), C == null || C(j), j === "transcript" ? O("transcript") : j === "avatar" ? O("avatar") : C || O("avatar");
  }, ft = ce.layout === "avatar" || ce.layout === "split", it = /* @__PURE__ */ s("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: i || (g && ft ? /* @__PURE__ */ s(
    Jm,
    {
      presence: Ae,
      playbackStream: ne,
      audioContext: Te,
      sceneMode: E,
      theme: P,
      onHostReady: ct
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ s(
    Wt,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), lt = ee.status === "live" || ee.status === "paused" || ee.status === "connecting", _t = [...n].reverse().find((j) => {
    var ie;
    return j.role === "assistant" && ((ie = j.text) == null ? void 0 : ie.trim());
  }), an = typeof e.createSpeakTurn == "function", Yr = !!(_t != null && _t.text) && an, Vt = Ee.phase === "needs_setup" ? {
    message: Ee.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : Ee.phase === "error" ? { message: Ee.errorMessage || "Voice playback failed.", cta: null } : null, Hn = /* @__PURE__ */ s(
    "div",
    {
      className: `nexus-chat__voice-status${Vt ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: Vt ? /* @__PURE__ */ u(yt, { children: [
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
      ] }) : ht || ee.errorMessage || `Status: ${ee.status}`
    }
  ), Ot = /* @__PURE__ */ u("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !D && Ze ? /* @__PURE__ */ s(
      np,
      {
        snapshot: Ze,
        onOptIn: () => {
          var j;
          (j = e.optInWake) == null || j.call(e);
        },
        onOptOut: () => {
          var j;
          return (j = e.optOutWake) == null ? void 0 : j.call(e);
        }
      }
    ) : null,
    [
      ["background", "Background"],
      ["transcript", "Transcript"],
      ["avatar", "Avatar"]
    ].map(([j, ie]) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${tt === j ? " is-on" : ""}`,
        "aria-pressed": tt === j,
        title: ie,
        onClick: () => nt(j),
        children: ie
      },
      j
    )),
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: ee.status === "live" || ee.status === "connecting",
        title: H ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void $e(),
        children: [
          /* @__PURE__ */ s(hl, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: ee.status === "live" ? "Connected" : ee.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    y ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${Ee.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !Yr && !He,
        "aria-pressed": Ee.phase === "playing",
        title: He ? "Stop speaking" : Ee.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const j = me.current;
          if (He) {
            j == null || j.cancel(), qe(null);
            return;
          }
          if (!(_t != null && _t.text) || !j) {
            qe(
              an ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          qe(null), je.current = _t.id, Ue(_t.id), j.speak(_t.text);
        },
        children: [
          /* @__PURE__ */ s(Ra, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: Ee.phase === "playing" ? "Stop" : Ee.phase === "processing" ? "Preparing…" : Ee.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    y ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${ue ? " is-on" : ""}${Ve.speaking ? " is-speaking" : ""}${ue && Ve.standby ? " is-standby" : ""}`,
        "aria-pressed": ue,
        title: ue ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          ue && Ve.cancel(), V();
        },
        children: [
          /* @__PURE__ */ s(Ra, {}),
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
        onClick: () => ve(!0),
        children: /* @__PURE__ */ s(fl, {})
      }
    ) : null,
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${ee.muted ? " is-on" : ""}`,
        "aria-disabled": !lt,
        "aria-pressed": !!ee.muted,
        title: ee.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!lt) {
            qe("No live call to mute.");
            return;
          }
          qe(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ s(dl, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: ee.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${ee.paused ? " is-on" : ""}`,
        "aria-disabled": !lt,
        "aria-pressed": !!ee.paused,
        title: ee.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!lt) {
            qe("No live call to pause.");
            return;
          }
          qe(null), e.pauseOrResumeCall();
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
      vl,
      {
        open: be,
        onClose: () => ve(!1),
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
      ft ? /* @__PURE__ */ s("div", { style: { width: "100%", height: 160 }, children: it }) : null,
      Ot
    ] });
  const hn = _e ?? K.text, fn = (Z || K.speaking) && hn ? /* @__PURE__ */ s("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: hn }) : null, xt = {
    speakingTurnId: xe,
    autoVoice: ue,
    onCancelSpeak: () => {
      var j;
      (j = me.current) == null || j.cancel(), Ve.cancel();
    },
    onToggleAutoVoice: V,
    onOpenVoiceSettings: c
  };
  if (ce.layout === "avatar")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      it,
      fn,
      Ot,
      Hn
    ] }) });
  if (ce.layout === "transcript")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", children: [
      Ot,
      /* @__PURE__ */ s(Pr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...xt })
    ] }) });
  const Kt = Math.round(ce.splitRatio * 100);
  return /* @__PURE__ */ u(
    "div",
    {
      className: `nexus-chat__voice${U === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${Kt}%` },
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          it,
          fn,
          Ot,
          Hn
        ] }),
        /* @__PURE__ */ s(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              Oe.current = !0;
            },
            "aria-hidden": !0
          }
        ),
        /* @__PURE__ */ s("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ s(Pr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...xt }) })
      ]
    }
  );
}
function sp({ chat: e }) {
  var T;
  const [t, n] = w([]), [r, a] = w(null), [o, i] = w(""), [l, c] = w(""), [d, m] = w(""), [f, y] = w(""), [k, b] = w(null), g = se(async () => {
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
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: Gi(v) }),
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
        ((T = r.participants) == null ? void 0 : T.length) ?? 0,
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
function op(e) {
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
function Wo({ chat: e, turns: t }) {
  const n = op(t), [r, a] = w(null);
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
const ip = {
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
function zo(e) {
  return ip[String(e || "").toLowerCase()] ?? 30;
}
function lp(e) {
  if (!e.length) return "idle";
  let t = e[0], n = zo(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const a = e[r], o = zo(a.status);
    o > n && (t = a, n = o);
  }
  return t.status || "running";
}
function cp(e, t) {
  const n = sd(e), r = od(n, t);
  if (!r.length) return null;
  const a = lp(r);
  return {
    count: r.length,
    worstStatus: a,
    runs: r,
    hasError: r.some((o) => !!o.error) || ["error", "failed", "timeout"].includes(String(a).toLowerCase())
  };
}
function up(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const a = e.runs[0], o = (r = a == null ? void 0 : a.name) == null ? void 0 : r.trim();
    if (o) return `${o} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const dp = "#1a1d27", Vl = "#e8eaef", hp = "#2a2f3d", fp = 2e3, mp = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function pp(e, t) {
  return e === !0 && t > 0;
}
function gp(e, t) {
  const n = String(e.status || "").toLowerCase(), r = id(n), a = n === "paused", o = n === "awaiting_approval", i = t.hasClient && !!(e.runId && String(e.runId).trim()), l = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: i && r && !a && !o,
    resume: i && a,
    cancel: i && r,
    openChat: l || i,
    steer: i && r
  };
}
function yp(e, t = fp) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function Er(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function Ca(e) {
  return `rgb(${Er(e.r)}, ${Er(e.g)}, ${Er(e.b)})`;
}
function Zt(e) {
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
      const o = Zt(a[0] + a[0]), i = Zt(a[1] + a[1]), l = Zt(a[2] + a[2]), c = a.length === 4 ? Zt(a[3] + a[3]) / 255 : 1;
      return { r: o, g: i, b: l, a: c };
    }
    return a.length === 6 || a.length === 8 ? {
      r: Zt(a.slice(0, 2)),
      g: Zt(a.slice(2, 4)),
      b: Zt(a.slice(4, 6)),
      a: a.length === 8 ? Zt(a.slice(6, 8)) / 255 : 1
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
function bp(e) {
  const t = (n) => {
    const r = Er(n) / 255;
    return r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * t(e.r) + 0.7152 * t(e.g) + 0.0722 * t(e.b);
}
function Vo(e, t) {
  const n = e.a + t.a * (1 - e.a);
  if (n <= 0) return { r: t.r, g: t.g, b: t.b, a: 1 };
  const r = (a, o) => (a * e.a + o * t.a * (1 - e.a)) / n;
  return { r: r(e.r, t.r), g: r(e.g, t.g), b: r(e.b, t.b), a: 1 };
}
function vp(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function _p(e) {
  return bp(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function xp(e) {
  const t = Nr(e.text) ?? Nr(Vl), n = Nr(e.surface), r = Nr(e.border), a = n && n.a >= 0.92 ? { ...n, a: 1 } : _p(t), o = n ? Vo(n, a) : a, i = r && r.a >= 0.2 ? Vo(r, o) : vp({ ...t }, o, 0.35);
  return {
    backgroundColor: Ca(o),
    color: Ca({ ...t }),
    borderColor: Ca(i)
  };
}
function Ip(e) {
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
    surface: (a == null ? void 0 : a.backgroundColor) || dp,
    text: (a == null ? void 0 : a.color) || Vl,
    border: (a == null ? void 0 : a.borderTopColor) || hp
  };
  return n.remove(), o;
}
function Cp({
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
          /* @__PURE__ */ s("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: mp.map((S) => /* @__PURE__ */ s(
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
function wa(e) {
  return e instanceof Error ? e.message : String(e);
}
function Ko({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, a] = w(!1), [o, i] = w(null), [l, c] = w(null), d = G(null), m = G(null), f = ru(), y = cp(n), k = (y == null ? void 0 : y.runs.length) ?? 0, b = pp(r, k);
  if (zi(() => {
    const T = m.current, v = d.current;
    if (!b || !T || !v) return;
    const N = xp(Ip(v));
    T.style.backgroundColor = N.backgroundColor, T.style.backgroundImage = "none", T.style.color = N.color, T.style.borderColor = N.borderColor;
  }, [b, k]), z(() => {
    if (!b) return;
    const T = (N) => {
      N.key === "Escape" && a(!1);
    }, v = (N) => {
      const A = d.current;
      !A || A.contains(N.target) || a(!1);
    };
    return document.addEventListener("keydown", T), document.addEventListener("pointerdown", v), () => {
      document.removeEventListener("keydown", T), document.removeEventListener("pointerdown", v);
    };
  }, [b]), !y)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const g = async (T, v) => {
    if (!(!t || !v.runId)) {
      c(v.id), i(null);
      try {
        await T(t, { runId: v.runId, workloadId: v.runId });
      } catch (N) {
        i(wa(N));
      } finally {
        c(null);
      }
    }
  }, S = async (T) => {
    c(T.id), i(null);
    try {
      let v = T.linkedConversationId || null;
      if (!v && t && T.runId && (v = (await cd(t, { runId: T.runId, workloadId: T.runId })).linkedConversationId || null), !v) {
        i("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await el(t, e, v);
      else {
        const N = await e.listMessages(v);
        e.rehydrateTurns(
          N.map((A) => ({
            id: A.id,
            role: String(A.role || "assistant"),
            content: String(A.content ?? A.text ?? "")
          })),
          { conversationId: v, detachStream: !0 }
        );
      }
      a(!1);
    } catch (v) {
      i(wa(v));
    } finally {
      c(null);
    }
  }, p = async (T, v, N) => {
    if (!t || !T.runId) return !1;
    const A = yp(v);
    if (!A.ok)
      return i(A.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(T.id), i(null);
    try {
      return await ld(t, {
        runId: T.runId,
        workloadId: T.runId,
        text: A.text,
        delivery: N
      }), !0;
    } catch (C) {
      return i(wa(C)), !1;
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
            onClick: (T) => {
              T.preventDefault(), T.stopPropagation(), a((v) => !v);
            },
            children: up(y)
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
              y.runs.map((T) => {
                const v = gp(T, { hasClient: !!t });
                return /* @__PURE__ */ s(
                  Cp,
                  {
                    run: T,
                    busy: l === T.id,
                    controls: v,
                    onPause: () => void g(hd, T),
                    onResume: () => void g(dd, T),
                    onCancel: () => void g(ud, T),
                    onOpen: () => void S(T),
                    onSteer: (N, A) => p(T, N, A)
                  },
                  T.id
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
function wp(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null || r == null ? null : Math.min(100, Math.max(0, Math.round(n / r * 100)));
}
function Go(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null && r == null ? "—" : r == null ? n != null && n > 0 ? `${n} tok` : "—" : `${n ?? 0} / ${r} tok`;
}
function _n({
  usage: e,
  compact: t = !1,
  title: n = "Context usage and prompt-cache hit rate"
}) {
  const r = Va(e);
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
function Kl(e, t) {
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
function kp({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: a,
  voiceCostCurrency: o
}) {
  const [i, l] = w(!1), [c, d] = w(null), [m, f] = w(!1), [y, k] = w(null), [b, g] = w([]), [S, p] = w(!1), [T, v] = w(null), [N, A] = w(null), [C, q] = w(!1), W = e == null ? void 0 : e.usage, I = e == null ? void 0 : e.credits, _ = e == null ? void 0 : e.spendLimits, E = W == null ? void 0 : W.tokensUsed, P = W == null ? void 0 : W.maxContextTokens, $ = wp(E, P), U = [];
  $ != null && U.push(`${$}%`), U.push(Go(E, P));
  const D = ((W == null ? void 0 : W.displayCostMinor) ?? (W == null ? void 0 : W.costCents) ?? null ?? 0) + (a ?? 0);
  D > 0 && U.push(Kl(D, (W == null ? void 0 : W.displayCurrency) ?? o ?? null)), (I == null ? void 0 : I.availableCents) != null && U.push(`bal ${(I.availableCents / 100).toFixed(2)}`), _ != null && _.reached && U.push("limit reached");
  const H = r || (e == null ? void 0 : e.conversationId) || null, K = se(async () => {
    if (!(!(n != null && n.send) || !H)) {
      f(!0), k(null);
      try {
        const V = await n.send("anx.communicate.conversations.context-details", {
          conversationId: H
        });
        d((V == null ? void 0 : V.responseObject) || (V == null ? void 0 : V.data) || null);
      } catch (V) {
        k(V instanceof Error ? V.message : "Failed to load context details");
      } finally {
        f(!1);
      }
    }
  }, [n, H]), ue = se(async () => {
    if (!(n != null && n.send) || !H) {
      g([]);
      return;
    }
    p(!0);
    try {
      const V = await n.send("anx.ai-agents.elevations.list", {
        conversationId: H,
        status: ["active", "pending"]
      }), te = (V == null ? void 0 : V.responseObject) || (V == null ? void 0 : V.data) || [];
      g(Array.isArray(te) ? te : []);
    } catch {
      g([]);
    } finally {
      p(!1);
    }
  }, [n, H]);
  return z(() => {
    i && (K(), ue());
  }, [i, K, ue]), !e || !U.length ? null : /* @__PURE__ */ u(yt, { children: [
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
            /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: Go(E, P) }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(_n, { usage: W }) })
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
                  disabled: T === V.elevationId,
                  onClick: () => {
                    n != null && n.send && (v(V.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: V.elevationId }).then(() => ue()).catch(
                      (te) => k(te instanceof Error ? te.message : "Revoke failed")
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
                disabled: !H || C,
                onClick: () => {
                  H && (q(!0), A(null), t.compactConversation({ conversationId: H }).then(() => {
                    K();
                  }).catch((V) => {
                    A(V instanceof Error ? V.message : "Compact failed");
                  }).finally(() => q(!1)));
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
                  K(), ue();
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
const ka = [
  { id: "brain", title: "Brain" },
  { id: "memory", title: "Memory" },
  { id: "automations", title: "Automations" },
  { id: "cost", title: "Cost" },
  { id: "proxy-key", title: "Proxy key" }
];
function Np() {
  const [e, t] = w("brain"), n = ka.find((r) => r.id === e) || ka[0];
  return /* @__PURE__ */ u("div", { style: { display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }, children: [
    /* @__PURE__ */ s("nav", { className: "nexus-chat__admin-nav", "aria-label": "Admin", children: ka.map((r) => /* @__PURE__ */ s(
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
function Sp(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function Gl(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function ns(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function Yl(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function Jl(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function rs(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const Ap = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function Se(e, t) {
  return `${Ap}/${e}/${t}`;
}
function Xl(e) {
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
const Tp = Xl("dark"), Mp = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function Ql(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function Yo(e) {
  const t = Ql(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function Ep(e, t) {
  const n = Ql(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function Rp(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function Kr(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? Tp : Xl("light"), r = rs(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), o = a && !Mp.has(a) ? a : "";
  if (r) {
    const c = o || Yo(e.modelId) || "model";
    return {
      prefix: c,
      label: o || c,
      color: "#8a96a3",
      iconUrl: r
    };
  }
  const i = o || Yo(e.modelId);
  if (!i) return { prefix: "", label: "Model", color: "#8a96a3" };
  const l = n[i];
  return l ? { prefix: i, ...l } : { prefix: i, label: i, color: Rp(i) };
}
const Zl = "nexus-chat-model-recent", ec = 5;
function Da() {
  try {
    const e = localStorage.getItem(Zl);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, ec) : [];
  } catch {
    return [];
  }
}
function Pp(e) {
  const t = e.trim();
  if (!t) return Da();
  const n = [t, ...Da().filter((r) => r !== t)].slice(0, ec);
  try {
    localStorage.setItem(Zl, JSON.stringify(n));
  } catch {
  }
  return n;
}
const tc = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), Lp = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, Up = /^\d{10,}-[a-z0-9]+$/i;
function $r(e) {
  const t = String(e ?? "").trim();
  return !!t && (Lp.test(t) || Up.test(t));
}
function Gr(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !tc.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: rs(e.iconUrl)
  };
}
const $p = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function Jo(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function Bp(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = $p.exec(n);
  if (!r) return n;
  const a = r[2].trim();
  if (!a) return n;
  const o = Jo(r[1]);
  return !o || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map(Jo).filter(Boolean).includes(o) ? n : a;
}
function as(e) {
  const t = String(e.label ?? "").trim(), n = t && !$r(t) ? t : "", r = Ep(e.externalModelId || e.id), a = n || ($r(r) ? "" : r), o = Kr(Gr(e));
  return Bp(a, o) || a;
}
function Dp(e) {
  const t = String(e.externalModelId ?? "").trim();
  if (t) {
    if (t.includes("/")) return t;
    const r = String(e.providerId ?? "").trim().toLowerCase();
    return r && !tc.has(r) ? `${r}/${t}` : t;
  }
  const n = String(e.id ?? "").trim().replace(/^static:/i, "").trim();
  return !n || n.includes("::") || $r(n) ? null : n;
}
function nc(e) {
  const t = String(e.label ?? "").trim(), n = t && !$r(t) ? t : as(e), r = Dp(e), a = [];
  return n && a.push(n), r && r !== n && a.push(r), a.length ? a.join(`
`) : null;
}
function ss(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function os(e) {
  const t = ss(e);
  if (t != null) {
    const a = Yl(t);
    return a === "—" ? null : a === "free" ? "free" : `${a}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = md(pd(n));
  return r && r !== "–" ? r : Jl(n) || null;
}
function rc(e) {
  const t = [], n = (r, a, o) => {
    if (typeof o != "number" || !Number.isFinite(o)) return;
    const i = Yl(o);
    if (i === "—") return;
    const l = i === "free" ? "free" : `${i}/M`;
    t.push({ key: r, label: a, text: l, tone: ns(o), value: o });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function is(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = Sp(e);
  return t === "—" ? null : t;
}
const Xo = {
  public_cloud: "Public cloud",
  managed_cloud: "Managed cloud",
  private_cloud: "Private cloud",
  edge_processing: "Edge"
};
function ac(e, t) {
  const n = Array.isArray(e) ? e.map((a) => String(a)) : [];
  return [...new Set(n)].filter((a) => a in Xo).map((a) => {
    const o = fd[a] || a, i = Xo[a], l = !!(t != null && t.preferred && t.preferred === a);
    return {
      key: a,
      short: o,
      icon: a === "edge_processing" ? "☀" : void 0,
      label: l ? `${i} (preferred)` : i,
      preferred: l
    };
  });
}
function hb(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in da).map((r) => ({
    key: r,
    short: da[r].short,
    label: da[r].label
  }));
}
function Na(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function Op(e) {
  const t = e.costCurrency || "USD", n = [], r = Na(e.inputPerM, t), a = Na(e.outputPerM, t), o = Na(e.cachedPerM, t);
  if (r && n.push(`In: ${r}`), a && n.push(`Out: ${a}`), o) {
    const c = e.cachedPerMSource === "derived";
    n.push(`Cached: ${o}${c ? " (est. 10% of input)" : ""}`);
  }
  const i = e.chatPriceCreditsPerMillion, l = Jl(i);
  return l && n.push(`Billing: ${l}`), {
    lines: n,
    hasUsd: !!(r || a || o),
    hasCredits: !!l
  };
}
function sc(e) {
  const { lines: t } = Op(e);
  return t.length ? t.join(`
`) : null;
}
function Br({ models: e, value: t, loading: n, disabled: r, onChange: a }) {
  const o = G(null), [i, l] = w(!1), [c, d] = w(""), [m, f] = w({ left: 0, top: 0, width: 520 }), [y, k] = w(
    () => typeof localStorage > "u" ? [] : Da()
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
  }, [e, c]), p = t && b.get(t) || null, T = se(() => {
    const P = o.current;
    if (!P) return;
    const $ = P.getBoundingClientRect(), U = Math.max(280, window.innerWidth - 16), M = Math.max(480, Math.round($.width + 300)), D = Math.min(680, M, U);
    let H = $.right - D;
    H = Math.max(8, Math.min(H, window.innerWidth - D - 8));
    let K = $.bottom + 4;
    const ue = 420;
    K + ue > window.innerHeight - 8 && (K = Math.max(8, $.top - ue - 4)), f({ left: H, top: K, width: D });
  }, []);
  z(() => {
    if (!i) return;
    T();
    function P(U) {
      U.key === "Escape" && l(!1);
    }
    function $(U) {
      var D;
      const M = document.getElementById("nexus-chat-model-menu");
      (D = o.current) != null && D.contains(U.target) || M != null && M.contains(U.target) || l(!1);
    }
    return window.addEventListener("keydown", P), window.addEventListener("mousedown", $), window.addEventListener("resize", T), () => {
      window.removeEventListener("keydown", P), window.removeEventListener("mousedown", $), window.removeEventListener("resize", T);
    };
  }, [i, T]);
  function v(P) {
    P && k(Pp(P)), a(P), l(!1), d("");
  }
  const N = n ? "Loading…" : e.length ? p ? as(p) : "Agent default" : "No LLM catalog", A = p ? Kr(Gr(p)) : null, C = p ? rc(p) : [], q = p && !C.length ? os(p) : null, W = p ? is(p.intelligenceIndex) : null, I = p ? nc(p) : null, _ = p ? sc(p) : null, E = p ? ac(p.availableHostingTypes, { preferred: p.preferredHostingType }) : [];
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
          A ? /* @__PURE__ */ s(oc, { provider: A }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-trigger-label", children: N }),
          C.length || q || W || E.length ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            E.length ? /* @__PURE__ */ s(ic, { badges: E }) : null,
            C.length || q ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-price-col", title: _ || "Catalog price", children: [
              C.map((P) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${P.tone}`, children: [
                /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: P.label }),
                " ",
                P.text
              ] }, P.key)),
              !C.length && q ? /* @__PURE__ */ s(
                "span",
                {
                  className: `nexus-chat-model-price ${ns(
                    (p ? ss(p) : null) ?? (p == null ? void 0 : p.chatPriceCreditsPerMillion)
                  )}`,
                  children: q
                }
              ) : null
            ] }) : null,
            W ? /* @__PURE__ */ s("span", { className: `nexus-chat-model-intel ${Gl(p == null ? void 0 : p.intelligenceIndex)}`, title: "Intelligence score", children: W }) : null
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
              Qo,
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
            S.map((P) => /* @__PURE__ */ s(Qo, { model: P, active: P.id === t, onSelect: () => v(P.id) }, P.id)),
            S.length ? null : /* @__PURE__ */ s("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function oc({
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
function ic({ badges: e }) {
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
function Qo({
  model: e,
  active: t,
  onSelect: n
}) {
  const r = Kr(Gr(e)), a = as(e), o = nc(e), i = rc(e), l = i.length ? null : os(e), c = is(e.intelligenceIndex), d = sc(e), m = ac(e.availableHostingTypes, {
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
          /* @__PURE__ */ s(oc, { provider: r }),
          /* @__PURE__ */ s("strong", { children: a })
        ] }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-hosting", children: /* @__PURE__ */ s(ic, { badges: m }) }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-intel", children: c ? /* @__PURE__ */ s(
          "span",
          {
            className: `nexus-chat-model-intel ${Gl(e.intelligenceIndex)}`,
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
              className: `nexus-chat-model-price ${ns(ss(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: l
            }
          ) : null
        ] })
      ]
    }
  );
}
const jp = 1e5, Fp = 0.1;
function qp(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function Hp(e) {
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
function lc(e) {
  return typeof e != "number" || !Number.isFinite(e) ? null : e / jp * 1e6;
}
function Oa(e, t) {
  const n = t === "input" ? "token_in" : "token_out";
  for (const a of Dr(e)) {
    const o = t === "input" ? a.inputUsdPerMillion ?? a.input_per_m ?? a.inputPerMillion : a.outputUsdPerMillion ?? a.output_per_m ?? a.outputPerMillion;
    if (typeof o == "number" && Number.isFinite(o)) return o;
  }
  const r = t === "input" ? e.inputUsdPerMillion ?? e.input_per_m : e.outputUsdPerMillion ?? e.output_per_m;
  if (typeof r == "number" && Number.isFinite(r)) return r;
  for (const a of Dr(e)) {
    if (qp(a.unit) !== n) continue;
    const o = lc(a.unitPriceMillicents);
    if (o != null) return o;
  }
  return null;
}
function Wp(e) {
  const t = Dr(e);
  for (const r of t) {
    if (!Hp(r.unit)) continue;
    const a = lc(r.unitPriceMillicents);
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
function zp(e) {
  const t = Wp(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = Oa(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * Fp, source: "derived" };
}
function Vp(e) {
  for (const t of Dr(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function Kp(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const Gp = [
  "public_cloud",
  "managed_cloud",
  "private_cloud",
  "edge_processing"
], Zo = {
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
function ja(e) {
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(Gp), r = [];
  for (const a of t) {
    const o = String(a ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), i = Zo[o] || Zo[o.replace(/_cloud$/, "")];
    i && n.has(i) && !r.includes(i) && r.push(i);
  }
  return r;
}
function Yp(e) {
  const t = ja(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : ja(e.preferredHostingType);
}
function cc(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((i) => String(i)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, a = ja(
    e.preferredHostingType || e.hostingType
  )[0], o = zp(e);
  return {
    id: t,
    modelRef: typeof e.modelRef == "string" ? e.modelRef : void 0,
    label: String(e.catalogDisplayName || e.displayName || e.name || e.label || t),
    externalModelId: e.externalModelId != null ? String(e.externalModelId) : void 0,
    providerId: e.providerId != null ? String(e.providerId) : null,
    // http(s) URLs only — a `data:`/base64 payload is dropped here so it can
    // never ride into a picker list (and the row falls back to the letter badge).
    iconUrl: rs(
      typeof e.iconUrl == "string" ? e.iconUrl : typeof e.providerIconUrl == "string" ? e.providerIconUrl : typeof e.logoUrl == "string" ? e.logoUrl : null
    ),
    intelligenceIndex: Kp(e),
    inputPerM: Oa(e, "input"),
    outputPerM: Oa(e, "output"),
    cachedPerM: o.cachedPerM,
    cachedPerMSource: o.source,
    costCurrency: Vp(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: a,
    availableHostingTypes: Yp(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((i) => String(i)) : void 0
  };
}
function Jp(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of [...t, ...e]) {
    const a = cc(r);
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
      availableHostingTypes: uc(
        o.availableHostingTypes,
        a.availableHostingTypes
      ),
      preferredHostingType: a.preferredHostingType || o.preferredHostingType,
      iconUrl: a.iconUrl || o.iconUrl,
      providerId: a.providerId || o.providerId,
      dataPolicyBadges: dc(o.dataPolicyBadges, a.dataPolicyBadges)
    });
  }
  return [...n.values()].filter(
    (r) => gd({
      capabilities: r.capabilities,
      category: r.category,
      externalModelId: r.externalModelId
    })
  );
}
function uc(e, t) {
  const n = [...e];
  for (const r of t) n.includes(r) || n.push(r);
  return n;
}
function dc(e, t) {
  const n = [];
  for (const r of [...e ?? [], ...t ?? []])
    r && !n.includes(r) && n.push(r);
  return n.length ? n : void 0;
}
const Xp = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), ei = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function hc(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), a = [t, n, r].filter(Boolean), o = [];
  for (const i of a)
    o.push(i), !i.startsWith("~") && !i.startsWith("openrouter/") && o.push(`openrouter/${i}`);
  return [...new Set(o)];
}
function Qp(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), a = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", o = /* @__PURE__ */ new Set();
  for (const i of [n, a, r, t]) {
    for (const c of hc(i)) o.add(c);
    const l = String(i || "").trim();
    l && o.add(l);
  }
  return o;
}
function Zp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of [
      n.id,
      n.modelRef,
      n.externalModelId,
      String(n.modelRef || "").replace(/^static:/, ""),
      ...hc(n.externalModelId)
    ]) {
      const a = String(r || "").trim();
      a && !t.has(a) && t.set(a, n);
      const o = a.toLowerCase();
      o && !t.has(o) && t.set(o, n);
    }
  return t;
}
function eg(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function tg(e, t) {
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
function ng(e) {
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
function rg(e, t) {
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
    availableHostingTypes: uc(
      e.availableHostingTypes,
      t.availableHostingTypes
    ),
    dataPolicyBadges: dc(e.dataPolicyBadges, t.dataPolicyBadges)
  };
}
function ag(e) {
  var o;
  const t = ng(e.entitlementsPayload || {}), n = Jp(e.availableRows || [], e.catalogRows || []), r = Zp(n), a = /* @__PURE__ */ new Map();
  for (const i of t) {
    const l = String(i.id || i._id || i.modelId || "").trim();
    if (!l) continue;
    const c = i.subscriptionId ? String(i.subscriptionId) : "", d = String(i.source || "").trim(), m = Array.isArray(i.routes) && i.routes.length > 0;
    if (!c && !m || d && !Xp.has(d) && !l.startsWith("private::") && !l.startsWith("reseller::") && !m)
      continue;
    const f = eg(r, Qp(i)), y = tg(i, f);
    if (!y) continue;
    const k = (f != null && f.id && ei.test(String(f.id)) ? String(f.id) : null) || (i.inferenceCatalogModelId && ei.test(String(i.inferenceCatalogModelId)) ? String(i.inferenceCatalogModelId) : null), b = k || (f == null ? void 0 : f.id) || y, g = k || (f != null && f.id ? f.id : b.startsWith("static:") ? b : `static:${b}`), S = Array.isArray(i.routes) ? i.routes : [], p = (o = S.find((N) => Array.isArray(N.pricing) && N.pricing.length)) == null ? void 0 : o.pricing, T = S.map((N) => N.hostingType || N.preferredHostingType).find((N) => typeof N == "string" && N), v = cc({
      ...i,
      id: b,
      modelRef: g,
      displayName: (f == null ? void 0 : f.label) || i.name || i.displayName || y,
      name: (f == null ? void 0 : f.label) || i.name || i.displayName || y,
      category: i.category || (f == null ? void 0 : f.category) || "chat",
      capabilities: i.capabilities || (f == null ? void 0 : f.capabilities),
      externalModelId: i.externalModelId || (f == null ? void 0 : f.externalModelId) || y,
      preferredHostingType: i.preferredHostingType || T || (f == null ? void 0 : f.preferredHostingType),
      availableHostingTypes: i.availableHostingTypes || (f == null ? void 0 : f.availableHostingTypes),
      hostingType: i.hostingType || T || (f == null ? void 0 : f.preferredHostingType),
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
    v && (v.modelRef = g, f ? a.set(b, rg(v, { ...f, id: b, modelRef: g })) : a.set(b, { ...v, id: b, modelRef: g }));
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
function ti(e) {
  return !(!e || typeof e != "object" || "ok" in e && e.ok === !1);
}
function ni(e) {
  return !e || typeof e != "object" ? !0 : e.ok !== !0;
}
function sg(e) {
  if (e && typeof e == "object") {
    const t = e;
    if (typeof t.message == "string" && t.message.trim()) return t.message;
    if (typeof t.error == "string" && t.error.trim()) return t.error;
  }
  return "entitlements.list failed";
}
function ri(e) {
  return Array.isArray(e.models) ? e.models : Array.isArray(e.items) ? e.items : [];
}
function og(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function ig(e, t) {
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
    (ni(o) || !og(y)) && (o = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (ni(o))
    throw new Error(sg(o));
  const i = ti(r) ? ri(Sr(r)) : [], l = ti(a) ? ri(Sr(a)) : [], c = Sr(o), d = ag({
    availableRows: i,
    catalogRows: l,
    entitlementsPayload: c
  }), m = c.defaultModel ?? c.defaultModelId, f = typeof m == "string" && m.trim() ? m.trim() : null;
  return Object.assign(d, { defaultModelId: f });
}
function lg(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((d) => d.id === n || d.modelRef === n), a = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, o = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, i = String(o).replace(/^static:/i, "");
  let l;
  a.test(i) ? l = i : String(o).startsWith("static:") ? l = String(o) : l = `static:${i}`;
  const c = { modelId: l };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const cg = Object.freeze({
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
}), ug = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function dg(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function Fa(e, t) {
  const n = dg(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, cg) || "");
}
function ai(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${ug}"></head><body>${t}</body></html>`;
}
function hg(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return Fa(typeof n == "string" ? n : "", t.purify);
}
function fg(e = {}) {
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
}), mg = /^image\//, pg = /^application\/pdf$/, gg = /^(text\/html|application\/xhtml\+xml)$/, yg = /^(text\/markdown|text\/x-markdown)$/, bg = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, vg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), _g = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), xg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function Ig(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return mg.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? Ye.IMAGE : pg.test(n) || /\.pdf$/i.test(r) ? Ye.PDF : gg.test(n) || /\.html?$/i.test(r) ? Ye.HTML : yg.test(n) || /\.md$/i.test(r) ? Ye.MARKDOWN : vg.has(n) || /\.(docx|doc|odt)$/i.test(r) ? Ye.OFFICE_WORD : _g.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? Ye.TEXT : Ye.OFFICE_SHEET : xg.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? Ye.OFFICE_SLIDE : bg.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? Ye.TEXT : Ye.OTHER;
}
const Sa = 2e5;
function Cg(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function wg(e) {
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
    const c = r[l], d = await n.file(c).async("string"), m = Cg(d);
    i.push({ index: l + 1, text: m, images: l === 0 ? a : [] });
  }
  return i;
}
async function kg(e, t) {
  const n = Ig(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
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
    return { kind: "text", text: new TextDecoder().decode(o).slice(0, Sa) };
  if (n === Ye.MARKDOWN) {
    const i = new TextDecoder().decode(o).slice(0, Sa);
    return { kind: "markdown", html: hg(i, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === Ye.HTML) {
    const i = new TextDecoder().decode(o).slice(0, Sa), l = Fa(i, t.purify);
    return { kind: "html", srcdoc: ai(l) };
  }
  if (n === Ye.OFFICE_WORD) {
    const i = await import("./index-aTRBWGVt.js").then((m) => m.i), c = await (i.default || i).convertToHtml({ arrayBuffer: o }), d = Fa((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: ai(d) };
  }
  if (n === Ye.OFFICE_SHEET) {
    const i = await import("./xlsx-sGWAEn_t.js"), l = i.read(o, { type: "array", cellDates: !0 }), c = l.SheetNames || [], d = c[0], m = d ? l.Sheets[d] : null, f = m ? i.utils.sheet_to_json(m, { header: 1, defval: "" }) : [], y = fg({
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
  if (n === Ye.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await wg(o), downloadUrl: r };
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
function Ng(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function Sg({ preview: e, name: t }) {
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
    /* @__PURE__ */ s("table", { children: /* @__PURE__ */ s("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ s("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((a, o) => /* @__PURE__ */ s("td", { children: Ng(a) }, o)) }, r)) }) })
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
function Ag({ file: e }) {
  const [t, n] = w(null), [r, a] = w(null), [o, i] = w(!0);
  return z(() => {
    let l = !1;
    return i(!0), a(null), n(null), kg(e, {
      purify: Xi,
      parseMarkdown: (c) => Ka.parse(String(c || ""), { async: !1 })
    }).then((c) => {
      l || n(c);
    }).catch((c) => {
      l || a(c instanceof Error ? c.message : String(c));
    }).finally(() => {
      l || i(!1);
    }), () => {
      l = !0;
    };
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), o ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ s(Sg, { preview: t, name: e.name }) : null;
}
function si({ tabs: e, activeTabId: t, onSelectTab: n, onCloseTab: r }) {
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
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ s(Ag, { file: a }, a.tabId) })
  ] });
}
function Aa(e, t) {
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
      d(Aa(g, "Failed to create workspace"));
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
      d(Aa(S, "Failed to remove item"));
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
      d(Aa(g, "Failed to unlink workspace"));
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
function oi({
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
    Mg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ s(
    Rg,
    {
      card: e,
      busy: o,
      error: r,
      onAllow: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ s(
    Eg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ s(
    Pg,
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
function Mg({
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
function Eg({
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
function Rg({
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
function Pg({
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
const Lg = [
  { id: "user", label: "Just me" },
  { id: "org", label: "My organization" },
  { id: "agent", label: "This agent" }
];
function ii(e) {
  return {
    title: e.title || "Active plan",
    status: e.status,
    todos: e.todos
  };
}
function li({
  question: e,
  chat: t,
  conversationId: n,
  onAnswered: r
}) {
  const [a, o] = w([]), [i, l] = w(""), [c, d] = w(!1), [m, f] = w(null), [y, k] = w(e.rememberDecision === !0), [b, g] = w("user"), [S, p] = w(""), T = (A) => {
    o((C) => e.multiSelect ? C.includes(A) ? C.filter((q) => q !== A) : [...C, A] : C.includes(A) ? [] : [A]);
  }, v = a.length > 0 || i.trim().length > 0, N = async () => {
    if (v) {
      d(!0), f(null);
      try {
        const A = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: i.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: y, scope: b, why: S.trim() || null } } : {}
        });
        if (A && typeof A == "object" && "ok" in A && A.ok === !1) {
          f(A.message || "Failed to send answer");
          return;
        }
        r == null || r();
      } catch (A) {
        f(A instanceof Error ? A.message : String(A));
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
          onChange: () => T(A.id)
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
        value: i,
        disabled: c,
        onChange: (A) => l(A.target.value)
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
            onChange: (A) => k(A.target.checked)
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
              onChange: (A) => g(A.target.value),
              children: Lg.map((A) => /* @__PURE__ */ s("option", { value: A.id, children: A.label }, A.id))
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
            onChange: (A) => p(A.target.value)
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
function ci({
  plan: e
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__plan-card", role: "region", "aria-label": "Active plan", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__plan-head", children: [
      /* @__PURE__ */ s("strong", { children: e.title }),
      /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        e.status || "active",
        " · ",
        yd(e.todos).label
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
function ui({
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
function di(e) {
  var a, o;
  if (!e || typeof e != "object") return !1;
  const t = e;
  if ([t.code, t.kind, (a = t.error) == null ? void 0 : a.code, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.code)].some((i) => i === "APP_ACCESS_FORBIDDEN" || i === "APP_COMMAND_FORBIDDEN")) return !0;
  const r = [t.message, (o = t.error) == null ? void 0 : o.message, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.message)].filter(Boolean).join(" ");
  return /APP_ACCESS_FORBIDDEN|not available to app identities|OAuth2 app grant/i.test(r);
}
function hi(e) {
  const { grantId: t, decision: n, selectedScope: r = null, transport: a = "command" } = e, o = n !== "deny_once" && r ? { scope: r } : {};
  return a === "client-tool-result" ? {
    command: "anx.communicate.client-tool.result",
    payload: { result: { approved: n === "allow_once" || n === "allow_always", decision: n, grantId: t, ...o } }
  } : {
    command: "anx.security.data-access.respond",
    payload: { grantId: t, decision: n, ...o }
  };
}
function fi({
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
    var A;
    const v = hi({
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
      c(((A = N.error) == null ? void 0 : A.message) || N.message || "Failed to record decision");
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
    const p = (e.scopeChoices || []).find((N) => `${N.kind}:${N.id}` === f), T = p && !p.isLeaf ? { kind: p.kind, id: p.id } : null;
    try {
      if (a === "client-tool-result") {
        await k(S, T);
        return;
      }
      if (!(t != null && t.send)) {
        o();
        return;
      }
      const N = hi({
        grantId: e.grantId,
        decision: S,
        selectedScope: T,
        transport: "command"
      }), A = await t.send(N.command, N.payload);
      if ((A == null ? void 0 : A.kind) === "sca_required" || (A == null ? void 0 : A.responseCode) === 202) {
        i == null || i({
          authRequestId: A.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((A == null ? void 0 : A.ok) === !1) {
        if (di(A)) {
          await k(S, T);
          return;
        }
        c(((v = A.error) == null ? void 0 : v.message) || A.message || "Failed to record decision");
        return;
      }
      o();
    } catch (N) {
      if (di(N))
        try {
          await k(
            S,
            p && !p.isLeaf ? { kind: p.kind, id: p.id } : null
          );
          return;
        } catch (A) {
          c(A instanceof Error ? A.message : String(A));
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
function Ug(e) {
  return [...e.commandNames || [], ...e.command ? [e.command] : []].filter((t, n, r) => t.trim() && r.indexOf(t) === n).slice(0, 6);
}
function mi(e) {
  return !!(e.requiredOnboardingType && !e.onboardingSatisfied);
}
async function pi(e, t, n) {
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
async function gi(e, t) {
  const n = String(t.callId || "").trim();
  return !(e != null && e.resumeClientTool) || !n ? { ok: !0 } : e.resumeClientTool({
    callId: n,
    conversationId: t.conversationId || void 0,
    result: { approved: t.decision !== "deny", decision: t.decision }
  });
}
function fc({
  prompts: e,
  client: t,
  chat: n,
  conversationId: r,
  onChange: a,
  onSca: o
}) {
  const [i, l] = w(null), [c, d] = w(null), [m, f] = w(!1);
  if (!e.length) return null;
  const y = e.filter((p) => p.elevationId && !mi(p)), k = async (p, T) => {
    const v = String(p.elevationId || "").trim();
    if (!v) {
      l("Missing elevationId");
      return;
    }
    d(v), l(null);
    try {
      const N = await pi(t, v, T);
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
      a(e.filter((A) => A.elevationId !== v)), await gi(n, {
        callId: p.callId,
        conversationId: p.conversationId ?? r,
        decision: T
      });
    } catch (N) {
      l(N instanceof Error ? N.message : String(N));
    } finally {
      d(null);
    }
  }, b = async (p) => {
    if (!y.length) return;
    f(!0), l(null);
    const T = [...e], v = [], N = /* @__PURE__ */ new Set();
    let A;
    try {
      for (const C of y) {
        const q = String(C.elevationId || "").trim();
        if (!q) continue;
        const W = await pi(t, q, p);
        if (W.kind === "sca") {
          o == null || o({
            authRequestId: W.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (W.kind === "error") {
          v.push(`${C.pack || q}: ${W.message}`);
          continue;
        }
        const I = T.findIndex((E) => E.elevationId === q);
        I >= 0 && T.splice(I, 1);
        const _ = String(C.callId || "").trim();
        _ && (N.add(_), A = A ?? C.conversationId);
      }
      a(T), v.length && l(v[0]);
      for (const C of N)
        await gi(n, {
          callId: C,
          conversationId: A ?? r,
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
      const T = String(p.elevationId || ""), v = mi(p), N = Ug(p), A = c === T || m;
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
              disabled: A,
              onClick: () => void k(p, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: A,
              onClick: () => void k(p, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: A,
              onClick: () => void k(p, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: A,
              onClick: () => void k(p, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        v ? null : /* @__PURE__ */ u("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ s("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, T || N[0] || p.pack || "elevation");
    }) }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: $g(i) }) : null
  ] });
}
function fb({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  onResponded: a,
  onSca: o
}) {
  return /* @__PURE__ */ s(
    fc,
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
function $g(e) {
  return e === "COMMAND_NOT_ALLOWED" || e.includes("COMMAND_NOT_ALLOWED") ? "This app cannot record that decision yet." : /OAuth2 app grant|APP_COMMAND_FORBIDDEN/i.test(e) ? "Sign in again so this app can approve agent permissions." : e;
}
function yi({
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
function Bg(e) {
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
function mc(e) {
  if (!Array.isArray(e) || !e.length) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (String(r.status || "").toLowerCase() !== "pending") continue;
    const a = Bg(r);
    !(a != null && a.elevationId) || n.has(a.elevationId) || (n.add(a.elevationId), t.push(a));
  }
  return t;
}
function mb(e) {
  return mc(e)[0] || null;
}
function bi(e, t = {}) {
  const n = Array.isArray(e) ? e : [], r = t.conversationId || null, a = t.callId || null;
  return n.map((o) => ({
    ...o,
    conversationId: o.conversationId ?? r,
    callId: o.callId ?? a
  }));
}
function Dg(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  if (t.ok === !1) return [];
  const n = t.responseObject ?? t.data;
  return Array.isArray(n) ? n : [];
}
function vi(e, t) {
  if (!t) return [...e];
  const n = String(t.elevationId || "").trim();
  if (!n) return [...e];
  const r = { ...t, elevationId: n }, a = e.findIndex((i) => i.elevationId === n);
  if (a < 0) return [...e, r];
  const o = [...e];
  return o[a] = { ...o[a], ...r }, o;
}
function pb(e, t) {
  const n = String(t || "").trim();
  return n ? e.filter((r) => r.elevationId !== n) : [...e];
}
function _i(e) {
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
const xi = za("nexus-chat-react");
function Ii(e) {
  if (!e || typeof e != "object") return [];
  const t = e, n = t.responseObject ?? t.data ?? t;
  if (Array.isArray(n)) return n;
  if (n && typeof n == "object") {
    const r = n.items || n.assets;
    if (Array.isArray(r)) return r;
  }
  return [];
}
function Og(e) {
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
function jg({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: a }) {
  var U;
  const [o, i] = w([]), [l, c] = w("me"), [d, m] = w({ v: 1 }), [f, y] = w([]), [k, b] = w(null), [g, S] = w(null), [p, T] = w(null), [v, N] = w(!1), [A, C] = w(null), q = fe(
    () => [{ kind: "me", id: "me", label: "Me" }, ...o],
    [o]
  ), W = se(async () => {
    if (n != null && n.send)
      try {
        const M = await n.send("anx.ai-agents.virtual-employees.list", {}), D = Ii(M);
        i(
          D.map((H) => {
            if (!H || typeof H != "object") return null;
            const K = H, ue = String(K.id || K._id || K.virtualEmployeeId || "");
            if (!ue) return null;
            const V = String(K.displayName || K.name || ue);
            return { kind: "agent", id: ue, label: V };
          }).filter((H) => !!H)
        );
      } catch {
        i([]);
      }
  }, [n]), I = se(async () => {
    if (n != null && n.send) {
      b(null);
      try {
        const M = await n.send("anx.inference.avatar-assets.list", {}), D = Ii(M).map(Og).filter((K) => !!K), H = a || null;
        y(
          D.filter(
            (K) => K.visibility === "public" && K.validationStatus === "verified" ? !0 : H != null && K.ownerId === H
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
    const M = xi.get(l) || { v: 1 };
    m(Rr(M, { v: 1 })), S(null), T(null);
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
    N(!0), S(null), T(null);
    const M = { ...d, v: 1 };
    xi.set(l, M);
    const D = Yi(M);
    try {
      if (!(n != null && n.send)) {
        T("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const H = await n.send("anx.users.profile.update", {
          profile: D,
          ...D
        });
        if ((H == null ? void 0 : H.ok) === !1) {
          S(H.message || "Profile update failed");
          return;
        }
      } else {
        const H = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: D.presence,
          vrmUrl: D.vrmUrl,
          avatar3dUrl: D.avatar3dUrl,
          publicProfile: D
        });
        if ((H == null ? void 0 : H.ok) === !1) {
          S(H.message || "Agent update failed");
          return;
        }
      }
      T("Saved");
    } catch (H) {
      S(H instanceof Error ? H.message : String(H));
    } finally {
      N(!1);
    }
  }, P = async (M) => {
    if (!(!M || !(n != null && n.send))) {
      C(null), N(!0);
      try {
        const D = await M.arrayBuffer(), H = new Uint8Array(D);
        let K = "";
        for (let Ne = 0; Ne < H.length; Ne += 1) K += String.fromCharCode(H[Ne]);
        const ue = btoa(K), V = M.name.toLowerCase(), te = V.endsWith(".vrma") ? "vrma" : V.endsWith(".vrm") ? "vrm" : void 0, ce = await n.send("anx.inference.avatar-assets.upload", {
          filename: M.name,
          mimeType: M.type || "application/octet-stream",
          dataBase64: ue,
          visibility: "private",
          license: "owner",
          ...te ? { kind: te } : {}
        });
        if ((ce == null ? void 0 : ce.ok) === !1) {
          C(ce.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const Ie = ce.responseObject || ce.data, ye = Ie && typeof Ie.id == "string" ? Ie.id : null;
        if (ye) {
          const Ne = _i({
            id: ye,
            url: Ie == null ? void 0 : Ie.url,
            kind: (Ie == null ? void 0 : Ie.kind) || te,
            validationStatus: (Ie == null ? void 0 : Ie.validationStatus) || "pending_admin"
          });
          Ne ? _(Ne) : C("Upload did not return a catalog URL.");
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
      } catch (H) {
        b(H instanceof Error ? H.message : "set-validation failed");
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
              children: q.map((M) => /* @__PURE__ */ s("option", { value: M.id, children: M.label }, M.id))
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
          A ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: A }) : null,
          /* @__PURE__ */ s("ul", { className: "nexus-chat__asset-list", children: f.map((M) => {
            var D, H;
            return /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !M.url || M.url.startsWith("blob:"),
                  onClick: () => {
                    const K = _i(M);
                    K && _(K);
                  },
                  children: "Use"
                }
              ),
              Uh(M) && M.url && !M.url.startsWith("blob:") ? /* @__PURE__ */ s(
                Wt,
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
                  ((H = M.details) == null ? void 0 : H.aiReview) == null ? "null" : JSON.stringify(M.details.aiReview)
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
function Fg({
  conversationId: e,
  title: t,
  store: n = Ut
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
const qg = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function Hg(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const Ci = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function Wg(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function wi(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return Dl(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const pc = "anx-chat-session-list:latest-only";
function zg(e = !1) {
  try {
    const t = localStorage.getItem(pc);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function Vg(e) {
  try {
    localStorage.setItem(pc, e ? "1" : "0");
  } catch {
  }
}
function ki(e) {
  const [t, n] = w("all"), [r, a] = w(""), [o, i] = w(!1), [l, c] = w(!1), [d, m] = w(() => zg(!1)), [f, y] = w({}), [k, b] = w(null), g = G(null), p = e.identities.filter((_) => !e.hiddenKeys.includes(_.key)).length > 1, T = fe(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), v = (_) => {
    if (!_) return null;
    const E = e.identities.find((P) => P.orgId === _);
    return (E == null ? void 0 : E.label) || null;
  }, N = fe(() => {
    const _ = Ci.find((E) => E.id === t);
    return _ ? `Filter: ${_.label}` : "Filter";
  }, [t]), { rows: A, nestedByParent: C } = fe(() => {
    const _ = r.trim().toLowerCase(), { parents: E, children: P } = Bm(e.rows), $ = /* @__PURE__ */ new Map();
    for (const M of E) {
      const D = $m(M, e.rows, {
        parentFocused: M.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      D.length && $.set(M.conversationId, D);
    }
    let U = [...E, ...P].filter((M) => Am(M, t)).filter((M) => !_ || `${M.title} ${M.summary} ${M.agentName || ""}`.toLowerCase().includes(_) ? !0 : Nn(M) ? !1 : ($.get(M.conversationId) || []).some(
      (H) => `${H.title} ${H.summary}`.toLowerCase().includes(_)
    )).sort((M, D) => D.updatedAt - M.updatedAt);
    return d && (U = Dm(U, { isActive: (M) => M.id === e.activeRowId })), { rows: U, nestedByParent: $ };
  }, [e.rows, e.activeRowId, t, r, d]), q = () => {
    i(!1), c(!1), b(null);
  };
  z(() => {
    const _ = (E) => {
      const P = g.current;
      P && E.target instanceof Node && P.contains(E.target) || (q(), y(($) => Object.values($).some(Boolean) ? {} : $));
    };
    return document.addEventListener("pointerdown", _, !0), () => document.removeEventListener("pointerdown", _, !0);
  }, []);
  const W = () => {
    m((_) => (Vg(!_), !_));
  }, I = (_, E) => {
    E.preventDefault(), E.stopPropagation(), i(!1), c(!1), b({ row: _, x: E.clientX || 0, y: E.clientY || 0 });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__inbox", ref: g, children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ u("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ s("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ s(Af, { className: "nexus-chat__session-search-icon", size: 14 }),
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
            children: /* @__PURE__ */ s(Nf, { size: 14 })
          }
        ),
        o ? /* @__PURE__ */ s("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: Ci.map((_) => /* @__PURE__ */ s(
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
            children: /* @__PURE__ */ s(Sf, { size: 15 })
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
      const E = e.hiddenKeys.includes(_.key), P = jm(_, e.identityStatus), $ = Dl(P), U = Wg(_);
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${_.orgId ? "" : " nexus-chat__identity-chip--private"}${E ? " is-hidden" : ""}${$ ? " is-error" : ""}`,
          title: wi(_, E, P),
          "aria-label": wi(_, E, P),
          "aria-pressed": !E,
          onClick: (M) => {
            M.stopPropagation(), e.onToggleIdentity(_.key);
          },
          children: U ? /* @__PURE__ */ s(
            Wt,
            {
              src: U,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: bn(_.label) })
            }
          ) : /* @__PURE__ */ s("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: bn(_.label) }) })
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
            /* @__PURE__ */ s(Mf, { size: 12 }),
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
      e.loading && !A.length ? [0, 1, 2, 3].map((_) => /* @__PURE__ */ s("div", { className: "nexus-chat__skeleton" }, _)) : null,
      !e.loading && !A.length ? /* @__PURE__ */ s("p", { className: "nexus-chat__empty", children: "No conversations yet. Start a chat with an agent." }) : null,
      A.map((_) => {
        var H;
        const E = Ha(_, e.highlightAgentId), P = Um(_, v(_.orgId)), $ = Pm(_, e.activityConnectionStatus || "disconnected"), U = C.get(_.conversationId) || [], M = !!f[_.conversationId], D = U.filter((K) => K.streaming).length;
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
                Ba(_, p) ? /* @__PURE__ */ s(
                  Wt,
                  {
                    src: Ba(_, p) || "",
                    alt: ((H = _.ownerAttribution) == null ? void 0 : H.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-face", children: _.avatarUrl ? /* @__PURE__ */ s(
                    Wt,
                    {
                      src: _.avatarUrl,
                      alt: "",
                      fallback: bn(_.avatarName || _.title)
                    }
                  ) : /* @__PURE__ */ s("span", { className: "nexus-chat__session-initials", children: bn(_.avatarName || _.title) }) }),
                  /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${$}`,
                      title: Lm($),
                      "aria-hidden": "true"
                    }
                  ),
                  _.kind === "agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--ai", children: "AI" }) : _.kind === "group" || _.kind === "room" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--group", children: "G" }) : null
                ] })
              ] }),
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-body", children: [
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-top", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-title", children: _.title }),
                  T.has(_.conversationId) ? /* @__PURE__ */ s(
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
                  /* @__PURE__ */ s(Fg, { conversationId: _.conversationId, title: `Voice: ${_.title}` })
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
                        K.stopPropagation(), y((ue) => ue[_.conversationId] ? {} : { [_.conversationId]: !0 });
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
                    onClick: (ue) => {
                      ue.stopPropagation(), e.onOpen(K);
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
            children: Hg(k.row).map((_) => /* @__PURE__ */ s(
              "li",
              {
                role: "menuitem",
                onClick: (E) => {
                  var P;
                  E.stopPropagation(), b(null), (P = e.onRowAction) == null || P.call(e, _, k.row);
                },
                children: qg[_]
              },
              _
            ))
          }
        )
      }
    ) : null
  ] });
}
function Ni(e) {
  return !e || e.type !== "agent" ? !1 : !!(e.scope === "org" || e.orgId);
}
function Kg(e, t) {
  const n = Array.isArray(e) ? e.filter(Boolean) : [];
  return t === "agent" ? n.filter((r) => r.type === "agent" || r.type === "asset_agent") : n.filter((r) => r.type === "user");
}
function Si(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => String(r.name || "").toLowerCase().includes(n)) : e;
}
function Ai(e) {
  return e.filter((t) => t.contacts.length);
}
function Gg(e, t, n = "general") {
  if (t !== "agent")
    return [{ id: "people", label: null, contacts: e }];
  const r = e.filter((d) => d.type === "agent"), a = e.filter((d) => d.type === "asset_agent"), o = r.filter((d) => !Ni(d)), i = r.filter((d) => Ni(d)), l = a.filter((d) => d.relation !== "operator"), c = a.filter((d) => d.relation === "operator");
  return Ai(n === "assets" ? [
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ] : [
    { id: "own_agents", label: "Own agents", contacts: o },
    { id: "org_agents", label: "Org agents", contacts: i },
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ]);
}
function Yg(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const r of e) {
    const a = String((r == null ? void 0 : r.id) || "").trim();
    !a || t.has(a) || (t.add(a), n.push(r));
  }
  return n;
}
function vn(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Jg(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of [e.id, e.virtualEmployeeId, e.agentId, e.assetId]) {
    const r = vn(n);
    r && t.add(r);
  }
  for (const n of e.aliases || []) {
    const r = vn(n);
    r && t.add(r);
  }
  return Array.from(t);
}
function Xg(e) {
  const t = /* @__PURE__ */ new Map();
  for (const l of e.grants) {
    const c = vn(l == null ? void 0 : l.clientId);
    if (!c) continue;
    const d = vn(l.clientName) || c;
    t.has(c) || t.set(c, d);
  }
  const n = /* @__PURE__ */ new Map();
  for (const l of e.contacts)
    if (!(l.type !== "agent" && l.type !== "asset_agent"))
      for (const c of Jg(l))
        n.has(c) || n.set(c, l);
  const r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const l of e.installs) {
    if ((l == null ? void 0 : l.enabled) === !1) continue;
    const c = vn(l == null ? void 0 : l.oauthClientId);
    if (!c) continue;
    const d = l.target && typeof l.target == "object" ? l.target : {}, m = vn(d.veId);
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
function Qg(e) {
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
function Mi(e) {
  return e === "agent" ? "Message agent" : "Direct message";
}
function Ei(e, t) {
  return e !== "agent" ? "Search people…" : t === "assets" ? "Search assets…" : t === "apps" ? "Search app agents…" : "Search agents and assets…";
}
function Zg(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : t === "apps" ? "No app agents found" : "No agents found";
}
function ey(e) {
  return String(e.id || "").trim();
}
function Ri(e) {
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
      return Qg(e.apps || []).map((g) => ({
        ...g,
        contacts: Si(g.contacts, t)
      }));
    const b = Si(
      Yg(Kg(e.contacts, e.mode)),
      t
    );
    return Gg(b, e.mode, o);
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
  return /* @__PURE__ */ u("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": Mi(e.mode), children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__picker-backdrop", onClick: e.onClose }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ u("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ s("strong", { children: Mi(e.mode) }),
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
            placeholder: Ei(e.mode, o),
            "aria-label": Ei(e.mode, o),
            onChange: (b) => n(b.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          d.map((b) => /* @__PURE__ */ u("li", { className: "nexus-chat__picker-group", children: [
            b.label ? /* @__PURE__ */ s("div", { className: "nexus-chat__picker-group-label", children: b.label }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__picker-group-list", children: b.contacts.map((g) => {
              var T;
              const S = ey(g), p = y ? (T = e.lastByContactId) == null ? void 0 : T[S] : void 0;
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
                        Wt,
                        {
                          src: g.avatarUrl,
                          alt: "",
                          fallback: bn(g.name)
                        }
                      ) : bn(g.name) }),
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
          m ? null : /* @__PURE__ */ s("li", { className: "nexus-chat__picker-empty", children: Zg(e.mode, o) })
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
async function ty(e, t) {
  const n = (i, l) => e.send(i, l).catch(() => null), [r, a, o] = await Promise.all([
    n("anx.oauth2.grants.list", { limit: 100 }),
    n("anx.oauth2.org.grants.list", { limit: 100 }),
    n("anx.ai-agents.app-installs.list", {})
  ]);
  return Xg({
    grants: [...Ta(r, ["items", "grants"]), ...Ta(a, ["items", "grants"])],
    installs: Ta(o, ["installs"]),
    contacts: t
  });
}
function ls(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function ny(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: ls(t, n) };
  }).filter((t) => t.id);
}
function ry(e) {
  return (e || []).filter((t) => t && t.type === "asset_agent").map((t) => {
    const n = String(t.assetId || ""), r = String(t.assetAgentKey || "");
    return {
      key: `asset_agent:${n}:${r}`,
      type: "asset_agent",
      id: n,
      assetAgentKey: r,
      label: ls(t, r || n)
    };
  }).filter((t) => t.id && t.assetAgentKey);
}
function ay(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: ls(t, t.id) })).filter((t) => t.id);
}
const Or = 30 * 24 * 3600, sy = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(Or), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function oy(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : Or;
}
function iy(e) {
  const [t, n] = w(""), [r, a] = w([]), [o, i] = w([]), [l, c] = w([]), [d, m] = w(String(Or));
  z(() => {
    e.open && (n(""), a([]), i([]), c([]), m(String(Or)));
  }, [e.open]), z(() => {
    if (!e.open) return;
    const p = (T) => {
      T.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", p), () => document.removeEventListener("keydown", p);
  }, [e.open, e.onCancel]);
  const f = fe(() => ny(e.contacts), [e.contacts]), y = fe(() => ry(e.contacts), [e.contacts]), k = fe(() => ay(e.contacts), [e.contacts]), b = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const g = (p, T, v) => {
    T(p.includes(v) ? p.filter((N) => N !== v) : [...p, v]);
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
    ], T = l.map((v) => k.find((N) => N.key === v)).filter((v) => !!v).map((v) => ({ type: "user", id: v.id, displayName: v.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: p,
      participants: T,
      messageTtlSeconds: oy(d),
      createInviteForHumans: T.length > 0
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
      ] }) : /* @__PURE__ */ u(yt, { children: [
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
          /* @__PURE__ */ s("select", { value: d, onChange: (p) => m(p.target.value), children: sy.map((p) => /* @__PURE__ */ s("option", { value: p.value, children: p.label }, p.value)) })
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
async function ly(e, t, n) {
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
const gc = 25;
async function cy(e, t) {
  const n = String(t.id || "").trim();
  if (!n) return null;
  let r;
  try {
    r = await e.listRooms();
  } catch {
    return null;
  }
  const a = String(t.name || "").trim().toLowerCase(), o = r.filter((i) => String(i.type || "") === "dm").filter((i) => a ? (Array.isArray(i.participantNames) ? i.participantNames : []).some((c) => String(c || "").trim().toLowerCase() === a) : !0).slice(0, gc);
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
async function uy(e) {
  let t;
  try {
    t = await e.listRooms();
  } catch {
    return [];
  }
  const n = t.filter((a) => String(a.type || "") === "dm").slice(0, gc), r = /* @__PURE__ */ new Set();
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
async function dy(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const o = await cy(e, t);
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
async function hy(e, t) {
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
const fy = 0.125, my = -2, py = 3, yc = "anx-chat-text-scale-delta";
function xn(e) {
  return Number.isFinite(e) ? Math.max(my, Math.min(py, Math.round(e))) : 0;
}
function gy(e) {
  return 1 + xn(e) * fy;
}
function yy(e, t = "14px") {
  const n = xn(e);
  return n === 0 ? null : `calc(${t} * ${gy(n)})`;
}
function by(e = 0) {
  try {
    const t = localStorage.getItem(yc);
    return t == null ? xn(e) : xn(Number(t));
  } catch {
    return xn(e);
  }
}
function vy(e) {
  try {
    localStorage.setItem(yc, String(xn(e)));
  } catch {
  }
}
function _y(e, t) {
  if (!e) return;
  const n = yy(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function xy(e) {
  var l, c;
  const t = !!((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) != null && c.trim()), n = bd({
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
    highlightAgentId: vd(e.highlightAgentId)
  };
}
function Pi({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const a = _d({ runs: e, ledger: t });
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
function Li({
  className: e,
  compact: t,
  ...n
}) {
  const r = Ji(n);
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
function Iy(e) {
  var r, a, o;
  const t = (a = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && a.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? Cd(t, e.contactName) : ((o = e.contactName) == null ? void 0 : o.trim()) || "Nexus Chat",
    avatarUrl: Id((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: xd({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function Cy(e) {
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
const Ui = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], wy = {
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
function ky(e) {
  const t = wy[e];
  return t || e.replace(/_/g, " ").replace(/\b\w/g, (n) => n.toUpperCase());
}
function $i(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? null : e;
}
function Bi(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function bc(e) {
  const t = $i(e.snapshot), r = (Array.isArray(t == null ? void 0 : t.categories) ? t.categories : []).map((m) => $i(m)).filter((m) => !!m).map((m) => ({
    category: String(m.category || "other"),
    tokens: Bi(m.tokens) ?? 0,
    pct: Bi(m.pct) ?? 0
  })).filter((m) => m.tokens > 0 || m.pct > 0);
  let a = 25;
  const o = r.map((m, f) => {
    const y = Math.max(0, Math.min(100, Math.round(m.pct))), k = {
      category: m.category,
      label: ky(m.category),
      pct: y,
      color: Ui[f % Ui.length] || "#aaaaaa",
      offset: a
    };
    return a -= y, k;
  }), i = wd({
    snapshot: t ?? null,
    tokensUsed: e.tokensUsed ?? null,
    maxContextTokens: e.maxContextTokens ?? null
  }), l = i.pct, c = i.label, d = (t == null ? void 0 : t.measured) !== !1 && Array.isArray(t == null ? void 0 : t.categories);
  return { pct: l, tokenLabel: c, slices: o, measured: d };
}
function qa({ model: e }) {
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
function Ny({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, a] = w(!1), [o, i] = w(!1), [l, c] = w(null), d = e == null ? void 0 : e.usage, m = n ?? (e == null ? void 0 : e.conversationId) ?? null, f = !!(m && !(e != null && e.roomId) && (t != null && t.compactConversation)), y = bc({
    snapshot: d == null ? void 0 : d.contextSnapshot,
    tokensUsed: d == null ? void 0 : d.tokensUsed,
    maxContextTokens: d == null ? void 0 : d.maxContextTokens
  }), k = Va(d), b = () => {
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
        children: /* @__PURE__ */ s(_n, { usage: d, compact: !0 })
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
          /* @__PURE__ */ s(qa, { model: y }),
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
          k.hasAny ? /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(_n, { usage: d }) }) : null,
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
function vc({
  levels: e,
  value: t,
  onChange: n
}) {
  if (e && !e.length) return null;
  const r = ml(e), a = pl(t, e), o = Math.max(0, r.indexOf(a));
  return /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning-head", children: [
      /* @__PURE__ */ s("span", { children: "Reasoning" }),
      /* @__PURE__ */ s("span", { "data-nexus-reasoning": "", children: Tr(a) })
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
        "aria-valuetext": Tr(a),
        "data-nexus-reasoning": "",
        onChange: (i) => {
          const l = r[Number(i.target.value)];
          l && n(l);
        }
      }
    ),
    /* @__PURE__ */ s("div", { className: "nexus-chat__reasoning-stops", children: r.map((i) => /* @__PURE__ */ s("span", { className: i === a ? "is-active" : void 0, children: Tr(i) }, i)) })
  ] });
}
const Di = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function Ma(e) {
  const t = e.trim();
  if (!t || Di.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || Di.test(r) ? null : r;
}
function Sy(e) {
  const t = Ma(e.label || "");
  if (t) return t;
  const n = Ma(e.externalModelId || "");
  return n || Ma(e.id || "");
}
function Ay(e) {
  const t = Kr(Gr(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function Ty(e) {
  if (!e) return null;
  const t = {
    name: Sy(e),
    author: Ay(e),
    price: os(e),
    intel: is(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function My(e, t, n) {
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
function Ey(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function Ry(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function Py({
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
  const [g, S] = w(!1), [p, T] = w(!1), [v, N] = w(null), A = e == null ? void 0 : e.usage, C = b ?? (e == null ? void 0 : e.conversationId) ?? null, q = !!(C && !(e != null && e.roomId) && (k != null && k.compactConversation)), W = () => {
    !C || !k || (T(!0), N(null), k.compactConversation({ conversationId: C }).catch((U) => N(U instanceof Error ? U.message : "Compact failed")).finally(() => T(!1)));
  }, I = bc({
    snapshot: A == null ? void 0 : A.contextSnapshot,
    tokensUsed: A == null ? void 0 : A.tokensUsed,
    maxContextTokens: A == null ? void 0 : A.maxContextTokens
  }), _ = t.length ? Ty(f ?? null) : null, E = Ry(I), P = Va(A), $ = Ey({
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
        vc,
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
        /* @__PURE__ */ s(qa, { model: I }),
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
      P.hasAny ? /* @__PURE__ */ s("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ s(_n, { usage: A }) }) : null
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
        children: /* @__PURE__ */ s(_n, { usage: A, compact: !0 })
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
          /* @__PURE__ */ s(qa, { model: I }),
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
          /* @__PURE__ */ s(_n, { usage: A }),
          q ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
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
function Ly(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function Uy(e) {
  var l, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((d) => d.token && !t.has(d.key)), r = ((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) == null ? void 0 : c.trim()) || "", a = e.status || "active", o = [], i = [];
  return await Promise.all(
    n.map(async (d) => {
      try {
        const m = Ly(
          await e.send(d, "anx.communicate.conversations.list", { limit: 50, status: a })
        ), f = Nm(m, ["conversations", "items", "rows"]);
        for (const y of f) {
          if (!y || typeof y != "object") continue;
          const k = Bl(y, {
            key: d.key,
            label: d.label,
            logo: Om(d),
            orgId: d.orgId
          });
          k && (r && !Ol([k], r).length || i.push(k));
        }
      } catch (m) {
        o.push(`${d.label}: ${m instanceof Error ? m.message : "Could not load conversations"}`);
      }
    })
  ), { rows: Fl(i), errors: o };
}
function $y(e) {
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
function By(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  return t.data && typeof t.data == "object" ? t.data : t.responseObject && typeof t.responseObject == "object" ? t.responseObject : t;
}
function Oi(e) {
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
function Dy(e) {
  return Array.isArray(e.messages) ? e.messages : Array.isArray(e.turns) ? e.turns : [];
}
async function ji(e) {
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
    return t.rehydrateTurns(Oi(a), { conversationId: r, detachStream: !0 }), { turnCount: a.length, via: "list" };
  if (n && e.expectsContent)
    try {
      const o = await n.send("anx.communicate.conversations.get", { conversationId: r });
      if (!(o && typeof o == "object" && "ok" in o && o.ok === !1)) {
        const l = Dy(By(o));
        if (l.length)
          return t.rehydrateTurns(Oi(l), { conversationId: r, detachStream: !0 }), { turnCount: l.length, via: "get" };
      }
    } catch {
    }
  return t.rehydrateTurns([], { conversationId: r, detachStream: !0 }), { turnCount: 0, via: "none" };
}
function Fi(e) {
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
const Oy = [];
function jy({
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
  onHomeActionPerformed: T,
  openFileRequest: v,
  onHomeInstallApp: N,
  onHomeGrant: A,
  features: C,
  collapsed: q,
  className: W,
  layout: I = "app",
  onPostToHost: _,
  onInboxEvent: E,
  locale: P,
  isAdmin: $,
  currentUserId: U,
  identities: M = Oy,
  agentTarget: D = null,
  lockedAgent: H = null,
  highlightAgentId: K = null,
  conversationList: ue,
  pageContext: V = null,
  tools: te,
  clientTools: ce = null,
  pageTools: Ie = null,
  surfacePageTools: ye = null,
  confirmSurfaceSave: Ne,
  dataAccessTransport: Oe = "command",
  openQuestion: ee = null,
  activePlan: bt = null,
  onQuestionAnswered: ne,
  voiceInterruptPolicy: we = "skip_current",
  voiceIdleTimeoutMs: Te,
  speakFallback: De = null,
  chunkingConfig: Ze = null,
  onError: Je,
  displayName: Ae,
  avatarUrl: et,
  fallbackTransport: kt = null,
  nexusUnavailable: ze = !1,
  nexusLogin: zt = null,
  modelPickerFilter: Fe,
  permissionSummary: Me = null,
  workingOnLedger: ct,
  onChatReady: Tt,
  grantUrl: ut,
  onOpenVoiceSettings: Xe,
  voiceCostMinor: Rt = null,
  voiceCostCurrency: dt = null
}) {
  var eo, to, no, ro, ao, so, oo, io, lo, co, uo, ho, fo;
  const ht = G(null), qe = G(Je), Ee = G(() => {
  });
  qe.current = Je;
  const Y = G(Tt);
  Y.current = Tt;
  const be = G(null), ve = G(""), he = fe(
    () => hh(C),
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
  ), Ue = G(kt);
  Ue.current = kt;
  const je = G(te);
  je.current = te;
  const me = G(ce);
  me.current = ce;
  const pe = G(Ie);
  pe.current = Ie;
  const He = G(Ne);
  He.current = Ne;
  const [rn, Bt] = w(0), Ve = G(null);
  Ve.current || (Ve.current = kd({
    confirmSave: (h) => {
      const x = He.current;
      return x ? x(h.label) : typeof window < "u" && typeof window.confirm == "function" ? window.confirm(`Save changes to “${h.label}”?`) : !0;
    }
  })), z(() => Nd(() => Bt((h) => h + 1)), []);
  const Dt = G(Fe);
  Dt.current = Fe;
  const $e = fe(() => {
    const h = H ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!h) return null;
    const x = et !== void 0 ? et || void 0 : h.avatarUrl;
    return Sd({
      ...h,
      displayName: Ae || h.displayName,
      avatarUrl: x
    });
  }, [
    H == null ? void 0 : H.virtualEmployeeId,
    H == null ? void 0 : H.displayName,
    H == null ? void 0 : H.avatarUrl,
    (eo = t == null ? void 0 : t.lockedAgent) == null ? void 0 : eo.virtualEmployeeId,
    (to = t == null ? void 0 : t.lockedAgent) == null ? void 0 : to.displayName,
    (no = t == null ? void 0 : t.lockedAgent) == null ? void 0 : no.avatarUrl,
    e,
    Ae,
    et
  ]), ge = fe(
    () => xy({
      contacts: he.contacts,
      groups: he.groups,
      lockedAgent: $e,
      conversationList: ue,
      highlightAgentId: K
    }),
    [he.contacts, he.groups, $e, ue, K]
  ), Qe = G({}), Pt = G({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), F = fe(() => {
    var R, J;
    if (e) return e;
    const h = n || (t == null ? void 0 : t.client);
    if (!h)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const x = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (L) => {
        var Q, le, ke, Be;
        (le = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onScaRequired) == null || le.call(Q, L), (Be = (ke = Qe.current).onScaRequired) == null || Be.call(ke, L);
      },
      onDataAccessApproval: (L) => {
        var Q, le, ke, Be;
        (le = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onDataAccessApproval) == null || le.call(Q, L), (Be = (ke = Qe.current).onDataAccessApproval) == null || Be.call(ke, L);
      },
      onPermissionElevationRequired: (L) => {
        var Q, le, ke, Be;
        (le = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onPermissionElevationRequired) == null || le.call(Q, L), (Be = (ke = Qe.current).onPermissionElevationRequired) == null || Be.call(ke, L);
      },
      onClientToolRequest: async (L) => {
        var Q, le, ke, Be;
        await ((le = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onClientToolRequest) == null ? void 0 : le.call(Q, L)), await ((Be = (ke = Qe.current).onClientToolRequest) == null ? void 0 : Be.call(ke, L));
      },
      onPendingPause: (L) => {
        var Q, le, ke, Be;
        (le = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onPendingPause) == null || le.call(Q, L), (Be = (ke = Qe.current).onPendingPause) == null || Be.call(ke, L);
      },
      onModeChanged: (L) => {
        var Q, le, ke, Be;
        (le = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onModeChanged) == null || le.call(Q, L), (Be = (ke = Qe.current).onModeChanged) == null || Be.call(ke, L);
      },
      onError: (L) => {
        var Be, yn, vr;
        (yn = (Be = t == null ? void 0 : t.hooks) == null ? void 0 : Be.onError) == null || yn.call(Be, L);
        const Q = Cy(L), le = Pt.current, ke = jd({
          current: le.sessionError,
          message: Q.message,
          code: Q.code,
          presence: le.presence,
          nexusReplyDelivered: le.nexusReplyDelivered
        });
        le.sessionError = ke, Ee.current(ke), (vr = qe.current) == null || vr.call(qe, Q);
      }
    };
    return Ad({
      ...t,
      client: h,
      hooks: x,
      features: { ...t == null ? void 0 : t.features, ...fh(he) },
      lockedAgent: $e ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: kt,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (R = je.current) != null && R.length ? je.current : t == null ? void 0 : t.tools,
      clientTools: (J = me.current) != null && J.length ? me.current : t == null ? void 0 : t.clientTools,
      pageTools: pe.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, he, $e, kt]);
  z(() => {
    F.setHostPageContext(V ?? null);
  }, [F, V]), z(() => {
    var h;
    (h = Y.current) == null || h.call(Y, F);
  }, [F]), z(() => {
    Ph(
      F,
      Mh(
        pe.current ?? null,
        ye,
        Ve.current
      )
    );
  }, [F, Ie, ye, rn]), z(() => {
    Eh(F, je.current);
  }, [F, te]), z(() => {
    Rh(F, me.current);
  }, [F, ce]);
  const re = n || (t == null ? void 0 : t.client), B = G(F);
  B.current = F;
  const X = G(re);
  X.current = re;
  const Z = G(null), [_e, xe] = w(Td());
  z(() => {
    if (!re || !D) return;
    let h = !1;
    return Md(re).resolve(D).then((R) => {
      h || xe((J) => Ed(J, R.data));
    }).catch((R) => {
      const J = R && typeof R == "object" && "code" in R ? String(R.code) : "", L = R && typeof R == "object" && "httpStatus" in R ? Number(R.httpStatus) : void 0, Q = R && typeof R == "object" && "switchOffer" in R ? R.switchOffer : null;
      h || xe((le) => Rd(le, { httpStatus: L, code: J, switchOffer: Q }));
    }), () => {
      h = !0;
    };
  }, [re, D]);
  const { state: oe, panel: O } = ph(F), tt = oe.pendingPause ?? null, [nt, ft] = w("none"), [it, lt] = w(!1), [_t, an] = w(!1), [Yr, Vt] = w(!1), [Hn, Ot] = w(!1), [hn, jt] = w(!1), [fn, xt] = w(null), [Kt, j] = w(null), [ie, Ce] = w([]), [Pe, mt] = w([]), [Nt, rt] = w(null), [Mt, Wn] = w("chat"), [cs, us] = w(!1), [mn, Ic] = w(P || "en"), [Jr, Cc] = w(r), [wc, ds] = w([]), [hs, St] = w(null), [zn, Sn] = w([]), [fs, Vn] = w(!1), [Kn, ms] = w([]), [pn, An] = w(null), [Ke, ps] = w(null), [Tn, gs] = w(!1), [Gn, kc] = w(() => by(0)), [Gt, Xr] = w("background"), [Nc, ys] = w(!1), [Ge, Qr] = w([]), bs = G([]);
  bs.current = Ge;
  const [Zr, Yn] = w(null), [Sc, ea] = w(null), [Ac, Jn] = w([]), [Mn, ta] = w(!1), [pt, Yt] = w(null);
  z(() => {
    if (!pt || Ge.some((x) => x.id === pt)) return;
    const h = Ge.find((x) => x.modelRef === pt);
    h && Yt(h.id);
  }, [Ge, pt]);
  const [vs, Xn] = w("xhigh"), [_s, xs] = w([]), [Is, Qn] = w(null), [Tc, En] = w(null), [Mc, Zn] = w(!1), [Ec, Jt] = w(null), [Rc, er] = w(!1), [Pc, Cs] = w(!1), [tr, na] = w(!1), [Rn, gn] = w(!1), [Lt, ws] = w(null), [ks, Lc] = w(!0), [nr, rr] = w(null), [ar, sr] = w(null), [Ns, Pn] = w([]), [Ss, Uc] = w(
    null
  ), [Ln, As] = w(null);
  Ee.current = As;
  const Ts = se((h) => {
    if (be.current = h, !h || !ve.current) return;
    const x = ve.current;
    ve.current = "", h(x);
  }, []), or = se((h) => {
    const x = be.current;
    if (x) {
      x(h);
      return;
    }
    ve.current = al(ve.current, h);
  }, []);
  z(() => Pd((h) => {
    const x = Ld(h);
    No({
      chat: F,
      message: x,
      ensureChatRoute: () => Wn("chat"),
      applyDraft: or
    });
  }), [or, F]);
  const sn = (O == null ? void 0 : O.contactId) || oe.selectedAgentId, Ft = fe(() => {
    const h = jl(zn, oe.contacts);
    return ge.conversationList !== "drawer" || !$e ? h : Ol(h, $e.virtualEmployeeId);
  }, [zn, oe.contacts, ge.conversationList, $e]), We = Ft.find((h) => h.id === pn) || null, Ms = fe(() => {
    var L;
    const h = /* @__PURE__ */ new Set(), x = (L = O == null ? void 0 : O.turns) != null && L.length ? O.turns : oe.turns;
    for (const Q of x)
      for (const le of Q.toolEvents || [])
        if (le.status === "needs_approval") {
          const ke = String(Q.conversationId || "");
          ke && h.add(ke);
        }
    const R = (O == null ? void 0 : O.conversationId) || oe.conversationId || "";
    return h.size || !R ? Array.from(h) : x.some(
      (Q) => (Q.toolEvents || []).some((le) => le.status === "needs_approval")
    ) ? [R] : [];
  }, [O == null ? void 0 : O.turns, O == null ? void 0 : O.conversationId, oe.turns, oe.conversationId]), ir = Bn(oe.contacts, sn || (We == null ? void 0 : We.contactId) || "") || null, Re = ir || (We ? {
    id: We.contactId || We.conversationId,
    name: We.title,
    type: We.kind === "agent" ? "agent" : We.kind === "human" ? "user" : "group",
    avatarUrl: We.avatarUrl,
    agentId: We.kind === "agent" ? We.contactId : null
  } : null), Es = Bn(oe.contacts, Nt || "") || null, de = (O == null ? void 0 : O.conversationId) || oe.conversationId, ra = he.homeDashboard !== !1 && I !== "column", $c = ra && !q && (it || !de && !Ke), aa = G(null), Bc = fe(() => d || (t != null && t.cacheAdapter ? Co(t.cacheAdapter) : (aa.current || (aa.current = Co(new Ud())), aa.current)), [d, t == null ? void 0 : t.cacheAdapter]), vt = fe(() => M.find((h) => h.key === (We == null ? void 0 : We.identityKey)) || M.find((h) => h.token) || null, [M, We == null ? void 0 : We.identityKey]), on = fe(
    () => {
      const h = (vt == null ? void 0 : vt.userId) || U || void 0, x = (vt == null ? void 0 : vt.orgId) || void 0;
      return {
        key: `${h || "anon"}:${x || "personal"}`,
        userId: h,
        orgId: x,
        locale: mn
      };
    },
    [vt, U, mn]
  ), Dc = fe(() => {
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
        key: on.key,
        label: on.orgId ? "Organisation" : "Private",
        userId: on.userId,
        orgId: on.orgId,
        kind: on.orgId ? "org" : "private"
      }
    ];
  }, [M, on]), Oc = se(
    async (h, x, R) => {
      const J = re;
      if (!J) throw new Error("The chat client is not connected");
      const L = M.find((Q) => Q.key === h);
      return L && J.updateAuth && J.updateAuth({
        identity: {
          token: L.token,
          userId: L.userId,
          orgId: L.orgId,
          role: L.role,
          deviceId: L.deviceId
        }
      }), J.send(x, R);
    },
    [re, M]
  ), jc = fe(() => {
    const h = re;
    return {
      async send(x, R, J) {
        if (!h) throw new Error("The chat client is not connected");
        return vt && h.updateAuth && h.updateAuth({
          identity: {
            token: vt.token,
            userId: vt.userId,
            orgId: vt.orgId,
            role: vt.role,
            deviceId: vt.deviceId
          }
        }), h.send(x, R, J);
      }
    };
  }, [re, vt]), Rs = (((ro = O == null ? void 0 : O.usage) == null ? void 0 : ro.displayCostMinor) ?? ((ao = O == null ? void 0 : O.usage) == null ? void 0 : ao.costCents) ?? 0) + (Rt ?? 0), Ps = Rs > 0 ? Kl(
    Rs,
    ((so = O == null ? void 0 : O.usage) == null ? void 0 : so.displayCurrency) ?? dt ?? null
  ) : null, lr = jr(de), cr = lr.autoVoice, Ls = fe(() => {
    const h = de || "", x = h && Ft.find((R) => R.conversationId === h) || (We && (!h || We.conversationId === h) ? We : null);
    return x != null && x.ownerAttribution ? Ba(x, !1) : null;
  }, [We, de, Ft]), At = oe.history, Us = se(() => {
    F.loadOlderHistory({ conversationId: de || void 0 });
  }, [F, de]), Un = fe(() => {
    if (!Ke) return null;
    const h = !!Ke.contactId;
    return {
      id: Ke.contactId || Ke.conversationId || "",
      name: Ke.title,
      type: Ke.roomId ? "group" : h ? "agent" : "user",
      avatarUrl: Ke.avatarUrl,
      agentId: null
    };
  }, [Ke]), sa = fe(() => {
    if (!Ke) return !1;
    const h = (O == null ? void 0 : O.conversationId) || oe.conversationId || "", x = (O == null ? void 0 : O.roomId) || "";
    return !h && !x ? !1 : !!(Ke.conversationId && Ke.conversationId === h || Ke.roomId && Ke.roomId === x);
  }, [O == null ? void 0 : O.conversationId, O == null ? void 0 : O.roomId, Ke, oe.conversationId]), ln = sa ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...Un, avatarUrl: (Un == null ? void 0 : Un.avatarUrl) || (Re == null ? void 0 : Re.avatarUrl) || null }
  ) : Re || Un;
  z(() => {
    if (!Ke) return;
    const h = (O == null ? void 0 : O.conversationId) || oe.conversationId || "", x = (O == null ? void 0 : O.roomId) || "";
    !h && !x || sa || Ke.roomId && !h || Ke.conversationId && !x || ps(null);
  }, [O == null ? void 0 : O.conversationId, O == null ? void 0 : O.roomId, sa, Ke, oe.conversationId]);
  const $s = fe(() => {
    var h;
    return pn || (de ? ((h = Ft.find((x) => x.conversationId === de)) == null ? void 0 : h.id) ?? null : null);
  }, [pn, de, Ft]), at = Iy({
    lockedAgent: $e,
    contactName: Ae || (ln == null ? void 0 : ln.name),
    contactSelected: !!ln,
    serverAvatarUrl: ln == null ? void 0 : ln.avatarUrl,
    hostAvatarUrl: et,
    fallback: ze
  }), Xt = fe(() => {
    const h = Ge.find((x) => x.id === pt);
    return h ? $d(
      h.externalModelId || h.id,
      h.category,
      h.capabilities
    ) ?? [] : null;
  }, [Ge, pt]), ur = fe(
    () => Bd((O == null ? void 0 : O.turns) || oe.turns),
    [O == null ? void 0 : O.turns, oe.turns]
  ), dr = fe(
    () => Me ? Ji(Me) : null,
    [Me]
  ), hr = fe(
    () => Xt && !Xt.length ? null : pl(vs, Xt),
    [vs, Xt]
  ), Bs = fe(
    () => lg(pt, Ge),
    [pt, Ge]
  ), oa = !!(O != null && O.streaming || oe.streaming), Ds = G(null);
  Ds.current = de ?? null;
  const Os = G(null);
  z(() => {
    let h = F.getState().streaming;
    return F.subscribe(() => {
      const x = F.getState();
      h && !x.streaming && (Os.current = {
        conversationId: x.conversationId ?? null,
        at: Date.now()
      }), h = x.streaming;
    });
  }, [F]);
  const Fc = se(
    (h) => {
      var po, go;
      const x = (h == null ? void 0 : h.data) || {}, R = typeof x.conversationId == "string" ? x.conversationId : "";
      if (!R) return;
      const J = typeof x.unreadDelta == "number" ? x.unreadDelta : 0, L = typeof x.kind == "string" ? x.kind : "", Q = !!J || L === "message" || L === "new_message", le = B.current.getState(), ke = le.turns[le.turns.length - 1], Be = !!(ke && ke.role === "assistant" && (ke.text || "").trim()), yn = Os.current, vr = Be && (le.streaming || !!(yn && yn.conversationId === R && Date.now() - yn.at < 1e4));
      if (typeof x.generationInProgress == "boolean" || L === "generation") {
        const un = x.generationInProgress === !0;
        if (Sn(
          (dn) => dn.map(
            ($n) => $n.conversationId === R ? { ...$n, streaming: un, updatedAt: Date.now() } : $n
          )
        ), !Q) {
          un || (po = Z.current) == null || po.call(Z), E == null || E(h);
          return;
        }
      }
      if (!Q) return;
      const mo = typeof x.preview == "string" ? x.preview : "";
      Sn(
        (un) => un.map(
          (dn) => dn.conversationId === R ? {
            ...dn,
            unreadCount: Math.max(0, (dn.unreadCount || 0) + (J || 0)),
            ...mo ? { summary: mo } : {},
            updatedAt: Date.now()
          } : dn
        )
      );
      const eu = Ds.current === R, tu = typeof document > "u" || document.visibilityState === "visible";
      if (eu && tu) {
        const un = typeof x.messageId == "string" ? x.messageId : null;
        !(un ? B.current.getState().turns.some(($n) => $n.id === un) : !1) && !vr && ji({
          chat: B.current,
          client: X.current,
          conversationId: R,
          expectsContent: !0
        });
      } else
        (go = Z.current) == null || go.call(Z);
      E == null || E(h);
    },
    [F, re, E]
  ), Le = gh({
    chat: F,
    client: re,
    conversationId: de,
    contactId: sn,
    contactStatus: ir == null ? void 0 : ir.contactStatus,
    streaming: oa,
    nexusUnavailable: ze,
    fallbackTransport: kt,
    onInboxEvent: Fc
  });
  Pt.current = {
    presence: Le.presence,
    nexusReplyDelivered: Le.nexusReplyDelivered,
    sessionError: Ln
  }, z(() => {
    Le.presence !== "online" && !Le.nexusReplyDelivered || As((h) => h && Dd(h) ? null : h);
  }, [Le.nexusReplyDelivered, Le.presence]);
  const cn = se(
    (h) => {
      Uc(h), _ == null || _({
        type: "scaRequired",
        authRequestId: h.authRequestId,
        command: h.command
      });
    },
    [_]
  );
  z(() => {
    Qe.current.onScaRequired = cn, Qe.current.onDataAccessApproval = (h) => {
      const x = Fi(h);
      x && sr(x);
    }, Qe.current.onPermissionElevationRequired = (h) => {
      Pn(
        (x) => vi(
          x,
          bi([h], {
            conversationId: de,
            callId: (h == null ? void 0 : h.callId) ?? null
          })[0] ?? h
        )
      );
    }, Qe.current.onClientToolRequest = async (h) => {
      rr(h);
    };
  }, [cn, de]), z(() => {
    Pn([]);
  }, [de]), z(() => {
    if (!at.mountGrants || !(re != null && re.send) || !de) return;
    let h = !1;
    return (async () => {
      try {
        const [x, R] = await Promise.all([
          re.send("anx.ai-agents.elevations.list", {
            conversationId: de,
            status: ["pending"]
          }),
          re.send("anx.communicate.conversations.get", { conversationId: de }).catch(() => null)
        ]);
        if (h) return;
        const J = mc(Dg(x)), L = R && typeof R == "object" ? R.responseObject ?? R.data ?? R : null, Q = L && typeof L == "object" ? (() => {
          const le = L, ke = typeof le.pendingClientToolCallId == "string" ? le.pendingClientToolCallId : "", Be = le.pendingPause && typeof le.pendingPause.callId == "string" ? le.pendingPause.callId : "";
          return ke || Be;
        })() : "";
        Pn(
          bi(J, {
            conversationId: de,
            callId: Q || null
          })
        );
      } catch {
      }
    })(), () => {
      h = !0;
    };
  }, [at.mountGrants, re, de]), z(() => {
    if (!(t != null && t.hooks)) return;
    const h = t.hooks, x = { ...h };
    return h.onScaRequired = (R) => {
      var J;
      (J = x.onScaRequired) == null || J.call(x, R), cn(R);
    }, h.onDataAccessApproval = (R) => {
      var L;
      (L = x.onDataAccessApproval) == null || L.call(x, R);
      const J = Fi(R);
      J && sr(J);
    }, h.onPermissionElevationRequired = (R) => {
      var J;
      (J = x.onPermissionElevationRequired) == null || J.call(x, R), Pn((L) => vi(L, R));
    }, h.onClientToolRequest = async (R) => {
      var J;
      await ((J = x.onClientToolRequest) == null ? void 0 : J.call(x, R)), rr(R);
    }, () => {
      Object.assign(h, x);
    };
  }, [t, cn]), z(() => {
    ht.current && Jr && Zi(ht.current, Jr);
  }, [Jr]), z(() => {
    _y(ht.current, Gn);
  }, [Gn]);
  const js = se(() => {
    de && Ut.setAutoVoice(de, !cr);
  }, [de, cr]), Fs = se((h) => {
    kc((x) => {
      const R = Math.max(-2, Math.min(3, h));
      return R === x ? x : (vy(R), R);
    });
  }, []), gt = se(async () => {
    if (!ge.showConversationList) return;
    const h = ge.conversationList === "drawer" ? $e : null;
    St(null);
    const x = !!(M.length && re);
    try {
      await F.loadContacts();
    } catch (R) {
      if (St(R instanceof Error ? R.message : "Could not load contacts"), !x) return;
    }
    if (x) {
      Vn(!0);
      try {
        const R = await Uy({
          identities: M,
          hiddenKeys: Kn,
          lockedAgent: h,
          status: Tn ? "archived" : "active",
          send: $y(re)
        });
        Sn(R.rows), R.errors.length && !R.rows.length ? St(R.errors.join(" ")) : R.errors.length && St(R.errors[0]);
      } catch (R) {
        St(R instanceof Error ? R.message : "Could not load conversations");
      } finally {
        Vn(!1);
      }
      return;
    }
    Vn(!0);
    try {
      try {
        const R = await F.listConversations({
          status: Tn ? "archived" : "active",
          limit: 100
        });
        ds(h ? _o(R, h) : R), Sn(
          Wm(
            h ? _o(R, h) : R,
            F.getState().contacts
          )
        );
      } catch (R) {
        ds([]), Sn([]), St(R instanceof Error ? R.message : "Could not load conversations");
      }
    } finally {
      Vn(!1);
    }
  }, [F, ge.showConversationList, ge.conversationList, re, M, Kn, $e == null ? void 0 : $e.virtualEmployeeId, Tn]);
  Z.current = gt, z(() => {
    ge.conversationList === "drawer" && !Rn || gt();
  }, [gt, ge.conversationList, Rn]), z(() => {
    !ge.showContactsTab && ge.showRoomsTab && ft("rooms"), !ge.showContactsTab && !ge.showRoomsTab && ft("none");
  }, [ge.showContactsTab, ge.showRoomsTab]);
  const fr = se(
    async (h) => {
      if (lt(!1), $e && !Ha(
        {
          virtualEmployeeId: h.virtualEmployeeId,
          agentId: h.agentId,
          contactId: h.contactId,
          id: h.contactId
        },
        $e.virtualEmployeeId
      ))
        return;
      ge.showConversationDrawer && gn(!1);
      const x = M.find((le) => le.key === h.identityKey), R = re;
      x && (R != null && R.updateAuth) && R.updateAuth({
        identity: {
          token: x.token,
          userId: x.userId,
          orgId: x.orgId,
          role: x.role,
          deviceId: x.deviceId
        }
      }), An(h.id), ge.showConversationDrawer && gn(!1);
      const J = Fm(
        h,
        (le) => Bn(F.getState().contacts, le)
      );
      ps({
        title: h.title,
        avatarUrl: h.avatarUrl,
        contactId: J ?? h.contactId ?? null,
        conversationId: h.conversationId || null,
        roomId: h.roomId
      });
      const L = h.lastModelId ?? null, Q = L ? Ge.find((le) => le.id === L || le.modelRef === L) : null;
      if (Yt((Q == null ? void 0 : Q.id) ?? L), h.roomId && !h.conversationId) {
        F.rehydrateTurns([], { roomId: h.roomId, detachStream: !0 });
        try {
          await F.streamInit({ roomId: h.roomId });
        } catch (le) {
          St(le instanceof Error ? le.message : "Could not open the room");
        }
        return;
      }
      if (!(!h.conversationId || !re))
        try {
          await ji({
            chat: F,
            client: re,
            conversationId: h.conversationId,
            expectsContent: h.messageCount > 0 || !!h.summary
          }), await F.streamInit({ conversationId: h.conversationId, contactId: J });
        } catch (le) {
          St(le instanceof Error ? le.message : "Could not open conversation");
        }
    },
    [F, ge.showConversationDrawer, re, M, $e, Ge]
  ), qc = se(
    async (h, x) => {
      const R = Ft.find((J) => J.conversationId === h);
      if (R) {
        await fr(R);
        return;
      }
      lt(!1);
      try {
        await F.loadThreadHistory(h, { limit: 50 }), await F.streamInit({ conversationId: h, contactId: x }), F.observeSubAgents({ conversationId: h });
      } catch (J) {
        St(J instanceof Error ? J.message : "Could not open conversation");
      }
    },
    [Ft, fr, F]
  ), mr = se(
    async (h, x) => {
      const R = await F.resetConversation(h, x || void 0);
      F.rehydrateTurns([], { conversationId: R.conversationId, detachStream: !0 }), await F.streamInit({ conversationId: R.conversationId, contactId: h.id }), F.observeSubAgents({ conversationId: R.conversationId });
    },
    [F]
  ), qs = se(
    async (h, x) => {
      St(null);
      const R = re, J = M.find((L) => L.key === x.identityKey);
      J && (R != null && R.updateAuth) && R.updateAuth({
        identity: {
          token: J.token,
          userId: J.userId,
          orgId: J.orgId,
          role: J.role,
          deviceId: J.deviceId
        }
      });
      try {
        if (h === "rename") {
          const Q = (window.prompt("Rename conversation", x.title) || "").trim();
          if (!Q || Q === x.title) return;
          x.kind === "group" || x.kind === "room" ? await F.updateRoom({ roomId: x.conversationId, name: Q }) : re && await re.send("anx.communicate.conversations.update", {
            conversationId: x.conversationId,
            title: Q
          });
        } else if (h === "archive")
          await F.archiveConversation(x.conversationId);
        else if (h === "delete")
          await F.deleteConversation(x.conversationId);
        else if (h === "reset") {
          const L = Bn(F.getState().contacts, x.contactId || "");
          L && await mr(L, x.conversationId);
        } else h === "leave_group" && await F.leaveRoom({ roomId: x.conversationId, action: "leave" });
        await gt();
      } catch (L) {
        St(L instanceof Error ? L.message : "The action failed");
      }
    },
    [F, re, M, gt, mr]
  ), Hs = se(
    (h) => {
      if (xt(null), j(null), h === "new-group") {
        if (!ge.showRoomsTab) return;
        Ot(!0);
        return;
      }
      if (ge.showContactsTab) {
        if (h === "new-agent") {
          an(!0);
          return;
        }
        Vt(!0), uy(F).then(Ce).catch(() => Ce([]));
      }
    },
    [F, ge.showContactsTab, ge.showRoomsTab]
  ), Hc = se(
    async (h) => {
      jt(!0), xt(null);
      try {
        await ly(F, h.contact, { title: h.name }), an(!1), An(null), await gt();
      } catch (x) {
        xt(x instanceof Error ? x.message : "Could not start the conversation");
      } finally {
        jt(!1);
      }
    },
    [F, gt]
  ), Ws = G(oe.contacts);
  Ws.current = oe.contacts, z(() => {
    if (!_t || !re) return;
    let h = !1;
    return ty(re, Ws.current).then((x) => {
      h || mt(x);
    }).catch(() => {
      h || mt([]);
    }), () => {
      h = !0;
    };
  }, [_t, re]);
  const Wc = fe(() => {
    const h = {};
    for (const x of zn) {
      const R = String(x.contactId || "").trim();
      if (!R || !x.conversationId) continue;
      const J = h[R];
      (!J || x.updatedAt > J.updatedAt) && (h[R] = { conversationId: x.conversationId, updatedAt: x.updatedAt });
    }
    return h;
  }, [zn]), zc = se(
    async (h) => {
      jt(!0), xt(null);
      try {
        await tn(F, h.id, h, { forceNew: !1 }), an(!1), An(null), await gt();
      } catch (x) {
        xt(x instanceof Error ? x.message : "Could not open the conversation");
      } finally {
        jt(!1);
      }
    },
    [F, gt]
  ), Vc = se(
    async (h) => {
      jt(!0), xt(null);
      try {
        await dy(F, h.contact, {
          title: h.name,
          forceNew: h.forceNew
        }), Vt(!1), An(null), await gt();
      } catch (x) {
        xt(x instanceof Error ? x.message : "Could not start the direct message");
      } finally {
        jt(!1);
      }
    },
    [F, gt]
  ), Kc = se(
    async (h) => {
      jt(!0), xt(null);
      try {
        const { roomId: x, inviteCode: R } = await hy(F, h);
        An(null), await gt(), R ? j({ token: R, expiresAt: "" }) : Ot(!1);
      } catch (x) {
        xt(x instanceof Error ? x.message : "Could not create the room");
      } finally {
        jt(!1);
      }
    },
    [F, gt]
  );
  z(() => {
    const h = window.localStorage, x = To(h);
    x != null && na(x), ws(lf(h));
    let R = !1;
    return pf().then((J) => {
      R || Lc(J);
    }), () => {
      R = !0;
    };
  }, []), z(() => {
    const h = !!(de || sn || pn), x = window.matchMedia("(max-width: 720px)").matches;
    sf({
      stored: To(window.localStorage),
      narrow: x,
      threadOpen: h
    }) === !0 && na(!0);
  }, [sn, pn, de]), z(() => {
    if (ze) {
      Qr([]), Yn(null), ea(null), Jn([]), ta(!1);
      return;
    }
    let h = !1;
    ta(!0), Yn(null);
    const x = (Re == null ? void 0 : Re.virtualEmployeeId) || void 0;
    return (re ? ig(re, { employeeId: x }) : F.listAvailableModels().then(
      (J) => J.models.map((L) => ({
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
    )).then((J) => {
      var ke;
      if (h) return;
      const L = Dt.current, Q = L ? J.filter(L) : J;
      Qr(Q), Yn(null), ea(((ke = J.defaultModelId) == null ? void 0 : ke.trim()) || null);
    }).catch((J) => {
      if (!h) {
        Qr([]), ea(null);
        const L = J instanceof Error ? J.message.trim() : "";
        Yn(L || "Models could not be loaded.");
      }
    }).finally(() => {
      h || ta(!1);
    }), () => {
      h = !0;
    };
  }, [F, re, Re == null ? void 0 : Re.virtualEmployeeId, ze]), z(() => {
    if (!re || ze) {
      Jn([]);
      return;
    }
    let h = !1;
    return Ki(re, "stt").then((x) => {
      h || Jn(
        x.map((R) => {
          var J;
          return {
            id: R.id,
            label: R.displayName,
            externalModelId: R.externalModelId || void 0,
            capabilities: (J = R.capabilities) != null && J.length ? R.capabilities : ["stt"],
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
  }, [re, ze]), z(() => {
    ze || F.observeSubAgents({ conversationId: de || null });
  }, [F, de, ze]);
  const ia = se(async () => {
    var h, x, R, J;
    if (!(re != null && re.send) || !de) {
      En(null);
      return;
    }
    Zn(!0), Jt(null);
    try {
      const L = await re.send("anx.workspace.list", {
        conversationId: de
      });
      if ((L == null ? void 0 : L.ok) === !1) {
        Jt(L.message || "Failed to list workspace"), En(null);
        return;
      }
      const Q = ((h = L == null ? void 0 : L.data) == null ? void 0 : h.items) || ((x = L == null ? void 0 : L.data) == null ? void 0 : x.workspaces) || ((R = L == null ? void 0 : L.responseObject) == null ? void 0 : R.items) || ((J = L == null ? void 0 : L.responseObject) == null ? void 0 : J.workspaces) || [];
      En(Array.isArray(Q) && Q[0] ? Q[0] : null);
    } catch (L) {
      Jt(L instanceof Error ? L.message : String(L)), En(null);
    } finally {
      Zn(!1);
    }
  }, [re, de]);
  z(() => {
    ia();
  }, [ia]);
  const Gc = se(
    async (h, x) => {
      var R, J;
      if (re != null && re.send) {
        Zn(!0), Jt(null);
        try {
          const L = await re.send("anx.workspace.get", { workspaceId: h });
          if ((L == null ? void 0 : L.ok) === !1) {
            Jt(L.message || "Workspace not found");
            return;
          }
          const Q = ((R = L == null ? void 0 : L.data) == null ? void 0 : R.workspace) ?? ((J = L == null ? void 0 : L.responseObject) == null ? void 0 : J.workspace) ?? (L == null ? void 0 : L.data) ?? (L == null ? void 0 : L.responseObject);
          if (!(Q != null && Q.id)) {
            Jt("Workspace not found");
            return;
          }
          En({
            id: String(Q.id),
            name: Q.name ?? x ?? null,
            items: Array.isArray(Q.items) ? Q.items : []
          }), er(!0);
        } catch (L) {
          Jt(L instanceof Error ? L.message : String(L));
        } finally {
          Zn(!1);
        }
      }
    },
    [re]
  );
  z(() => {
    if (!_) return;
    const h = oe.contacts.reduce((x, R) => x + (R.unreadCount || 0), 0);
    _({ type: "unread", count: h });
  }, [_, oe.contacts]), z(() => {
    if (!_) return;
    let h = null;
    return h = rl({
      postToHost: _,
      onFromHost: (x) => {
        var R, J;
        if (x.type === "theme" && Cc(x.theme), x.type === "locale" && Ic(x.locale), x.type === "route" && (Wn(x.route === "scene" ? "scene" : "chat"), x.route === "scene" && us(!0)), x.type === "appRoute" && F.setAppRouteContext(x.context), x.type === "wakeUnlock" && ((R = F.setWakeUnlocked) == null || R.call(F, x.unlocked)), x.type === "openContact" && x.contactId) {
          if ($e && x.contactId !== $e.virtualEmployeeId) return;
          tn(F, x.contactId).then((L) => {
            const Q = L.lastModelId ?? null, le = Q ? bs.current.find((ke) => ke.id === Q || ke.modelRef === Q) : null;
            Yt((le == null ? void 0 : le.id) ?? Q);
          });
        }
        if (x.type === "prefillComposer") {
          const L = (J = x.contactId) == null ? void 0 : J.trim(), Q = $e && L && L !== $e.virtualEmployeeId ? { ...x, contactId: void 0 } : x;
          No({
            chat: F,
            message: Q,
            ensureChatRoute: () => Wn("chat"),
            applyDraft: or
          });
        }
      }
    }), () => h == null ? void 0 : h.dispose();
  }, [or, F, $e, _]);
  const Qt = se((h) => {
    const x = `${h.id}:${h.name}`;
    xs((R) => R.some((J) => J.tabId === x) ? R : [...R, { ...h, tabId: x }]), Qn(x);
  }, []), pr = (v == null ? void 0 : v.token) ?? 0, zs = G(0);
  z(() => {
    !v || !pr || zs.current !== pr && (zs.current = pr, Qt(v.file));
  }, [v, pr, Qt]);
  const Vs = se((h) => {
    xs((x) => {
      const R = x.filter((J) => J.tabId !== h);
      return Qn((J) => {
        var L;
        return J !== h ? J : ((L = R[R.length - 1]) == null ? void 0 : L.tabId) || null;
      }), R;
    });
  }, []), Yc = se(async () => {
    Re && await mr(Re, de);
  }, [Re, de, mr]), Ks = Ge.find((h) => h.id === pt) || null, Jc = My(Ge, pt, Sc), st = rf({
    prefs: Lt,
    phoneAvailable: ks,
    models: [...Ge, ...Ac],
    directSupported: Ao(Ks),
    preferWorkload: (Lt == null ? void 0 : Lt.method) !== "phone"
  }), Gs = Od(st.sttModel), gr = Wa(Ge), yr = (h) => {
    ws(h), cf(window.localStorage, h);
  }, Xc = () => {
    na((h) => {
      const x = !h;
      return af(window.localStorage, x), x;
    });
  }, Ys = o == null ? void 0 : o.header, Js = o == null ? void 0 : o.headerActions, Xs = o == null ? void 0 : o.empty, Qc = he.adminPanels && Mt === "admin", la = (oo = O == null ? void 0 : O.turns) != null && oo.length ? O.turns : oe.turns, Qs = ge.showConversationDrawer && Rn && !q ? /* @__PURE__ */ s("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => gn(!1), children: /* @__PURE__ */ u(
    "aside",
    {
      className: "nexus-chat__past-dialog",
      role: "dialog",
      "aria-label": "Past conversations",
      onClick: (h) => h.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__past-dialog-head", children: [
          /* @__PURE__ */ s("strong", { children: "Past conversations" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => gn(!1), children: "Close" })
        ] }),
        /* @__PURE__ */ s(
          ki,
          {
            identities: M,
            hiddenKeys: Kn,
            rows: Ft,
            loading: fs,
            error: hs,
            activeRowId: $s,
            activityConnectionStatus: Le.presence,
            pendingApprovalConversationIds: Ms,
            archivedActive: Tn,
            onToggleIdentity: (h) => ms(
              (x) => x.includes(h) ? x.filter((R) => R !== h) : [...x, h]
            ),
            onOpen: (h) => void fr(h),
            onRetry: () => void gt(),
            onOpenArchived: () => gs((h) => !h),
            onNewConversation: Hs,
            onRowAction: (h, x) => void qs(h, x)
          }
        )
      ]
    }
  ) }) : null, Zs = at.mountGrants && Ns.length ? /* @__PURE__ */ s(
    fc,
    {
      prompts: Ns,
      client: re,
      chat: F,
      conversationId: de,
      onChange: Pn,
      onSca: cn
    }
  ) : null;
  if (I === "column")
    return /* @__PURE__ */ u(
      "div",
      {
        ref: ht,
        className: `nexus-chat nexus-chat--column${W ? ` ${W}` : ""}`,
        lang: mn,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-bar", children: [
            ge.showConversationDrawer ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__past",
                "aria-label": "Past conversations",
                "aria-expanded": Rn,
                onClick: () => gn((h) => !h),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ s("span", {}),
            /* @__PURE__ */ s(Ny, { panel: O, chat: F, conversationId: de })
          ] }),
          Qs,
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-thread", children: [
            ur.length || ct && ct.length ? /* @__PURE__ */ s(Pi, { runs: ur, ledger: ct }) : null,
            dr && !xo(dr) ? /* @__PURE__ */ u("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ s("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ s(Li, { ...Me || {} })
            ] }) : null,
            Ln ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Ln }) }) : null,
            at.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ s(yi, { info: Ss }),
              nr ? /* @__PURE__ */ s(
                ui,
                {
                  request: nr,
                  chat: F,
                  onResolved: () => rr(null)
                }
              ) : null,
              ar ? /* @__PURE__ */ s(
                fi,
                {
                  prompt: ar,
                  client: re,
                  dataAccessTransport: Oe,
                  conversationId: de,
                  chat: F,
                  onResponded: () => sr(null),
                  onSca: cn
                }
              ) : null,
              tt ? /* @__PURE__ */ s(
                oi,
                {
                  card: tt,
                  chat: F,
                  onResolved: () => {
                  }
                }
              ) : null,
              ee ? /* @__PURE__ */ s(
                li,
                {
                  question: ee,
                  chat: F,
                  conversationId: de,
                  onAnswered: ne
                }
              ) : null
            ] }) : null,
            bt ? /* @__PURE__ */ s(ci, { plan: ii(bt) }) : null,
            at.mountApprovals ? /* @__PURE__ */ s(Wo, { chat: F, turns: la }) : null,
            at.mountSubagents ? /* @__PURE__ */ s(Ko, { chat: F, client: re, turns: la }) : null,
            /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
              at.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ s(
                Pr,
                {
                  turns: la,
                  streaming: (O == null ? void 0 : O.streaming) || oe.streaming,
                  empty: "",
                  chat: F,
                  conversationId: de,
                  onOpenFile: Qt,
                  historyHasMore: At == null ? void 0 : At.hasMore,
                  historyLoadingMore: At == null ? void 0 : At.loadingMore,
                  onLoadOlder: Us
                }
              ),
              /* @__PURE__ */ s(
                si,
                {
                  tabs: _s,
                  activeTabId: Is,
                  onSelectTab: Qn,
                  onCloseTab: Vs
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__model-row", children: [
            he.modelPicker ? /* @__PURE__ */ s(
              Br,
              {
                models: Ge,
                value: pt,
                loading: Mn,
                onChange: Yt
              }
            ) : null,
            /* @__PURE__ */ s(
              vc,
              {
                levels: Xt,
                value: hr,
                onChange: Xn
              }
            ),
            Ps ? /* @__PURE__ */ s(
              "span",
              {
                className: "nexus-chat__model-row-cost",
                title: "Conversation cost (LLM + speech)",
                children: Ps
              }
            ) : null
          ] }),
          Zr ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: "alert", children: Zr }) : null,
          D ? /* @__PURE__ */ s(
            jo,
            {
              gate: _e,
              onSelectFunding: (h) => xe((x) => Io(x, h))
            }
          ) : null,
          Zs,
          /* @__PURE__ */ s(
            $o,
            {
              chat: F,
              contacts: oe.contacts,
              conversationId: de,
              contactId: sn,
              streaming: oa,
              slots: o,
              sendQueue: Le.queue,
              threadKey: Le.threadKey,
              queueBannerText: Le.bannerText,
              queueCount: Le.queueCount,
              bypassFallback: Le.bypassFallback,
              onFlushQueue: Le.retry,
              onCancelQueue: Le.cancel,
              onQueued: Le.noteQueued,
              onNexusReply: Le.noteNexusReply,
              onTransportFailure: Le.noteTransportFailure,
              models: Ge,
              modelsLoading: Mn,
              selectedModelId: pt,
              onSelectModel: Yt,
              modelOverride: Bs,
              reasoningEffort: hr,
              reasoningLevels: Xt,
              onReasoningEffort: Xn,
              showModelPicker: !1,
              autoVoice: cr,
              onToggleAutoVoice: js,
              ttsEnabled: he.tts,
              idleTimeoutMs: Te,
              speakFallback: De,
              chunkingConfig: Ze ?? void 0,
              voiceInterruptPolicy: we,
              textScaleDelta: Gn,
              onTextScaleDelta: Fs,
              dictationEnabled: he.dictation,
              dictationMethod: st.method,
              sttModelId: ((io = st.sttModel) == null ? void 0 : io.id) || ((lo = st.sttModel) == null ? void 0 : lo.modelRef) || null,
              sttLive: Gs,
              grantMissing: !!ze,
              dictationNote: st.note,
              commandClient: re,
              onOpenFile: Qt,
              hideCompact: !0,
              callsEnabled: he.calls,
              onRegisterDraftSetter: Ts
            }
          )
        ]
      }
    );
  const ca = he.voice && (cs || Mt === "scene"), Zc = !!(q || Mt === "scene"), br = !q && Mt !== "scene";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: ht,
      className: `nexus-chat${q ? " nexus-chat--collapsed" : ""}${W ? ` ${W}` : ""}`,
      lang: mn,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__header", children: Ys ? /* @__PURE__ */ s(Ys, { chat: F, locale: mn }) : /* @__PURE__ */ u(yt, { children: [
          ge.showConversationDrawer ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Past conversations",
              "aria-expanded": Rn,
              onClick: () => gn((h) => !h),
              children: "Past conversations"
            }
          ) : null,
          ge.showSidebar ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": tr ? "Show conversations" : "Hide conversations",
              "aria-expanded": !tr,
              onClick: Xc,
              children: tr ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ u("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
              Ls ? /* @__PURE__ */ s(
                Wt,
                {
                  src: Ls,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              at.avatarUrl ? /* @__PURE__ */ s(
                Wt,
                {
                  src: at.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ s("span", { children: at.title }),
            dr && !xo(dr) ? /* @__PURE__ */ s(Li, { ...Me || {}, compact: !0 }) : null
          ] }),
          Re ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                us(!0), Xr("background");
              },
              children: "Call"
            }
          ) : null,
          Js ? /* @__PURE__ */ s(Js, { chat: F, contact: Re }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => ys(!0), children: "Config" }),
          he.adminPanels ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => Wn((h) => h === "admin" ? "chat" : "admin"),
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
        (co = oe.permissionDenied) != null && co.length ? /* @__PURE__ */ u("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ u("span", { children: [
            "This app is missing",
            " ",
            oe.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          ut ? /* @__PURE__ */ s("a", { href: ut, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        Qc ? /* @__PURE__ */ s(Np, {}) : /* @__PURE__ */ u("div", { className: "nexus-chat__shell", children: [
          ge.showSidebar && !q && !tr ? /* @__PURE__ */ u("aside", { className: "nexus-chat__sidebar", children: [
            ra || ge.showContactsTab || ge.showRoomsTab ? /* @__PURE__ */ u("div", { className: "nexus-chat__tabs", children: [
              ra ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab nexus-chat__tab--home${it ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": it,
                  "aria-label": "Home",
                  title: "Home",
                  onClick: () => {
                    lt(!0), ft("none");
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
              ge.showContactsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${nt === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": nt === "contacts",
                  onClick: () => {
                    lt(!1), ft((h) => h === "contacts" ? "none" : "contacts");
                  },
                  children: "Contacts"
                }
              ) : null,
              ge.showRoomsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${nt === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": nt === "rooms",
                  onClick: () => {
                    lt(!1), ft((h) => h === "rooms" ? "none" : "rooms");
                  },
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ s(
              ki,
              {
                identities: M,
                hiddenKeys: Kn,
                rows: Ft,
                loading: fs,
                error: hs,
                activeRowId: $s,
                highlightAgentId: ge.highlightAgentId,
                activityConnectionStatus: Le.presence,
                pendingApprovalConversationIds: Ms,
                archivedActive: Tn,
                onToggleIdentity: (h) => ms(
                  (x) => x.includes(h) ? x.filter((R) => R !== h) : [...x, h]
                ),
                onOpen: (h) => void fr(h),
                onRetry: () => void gt(),
                onOpenArchived: () => gs((h) => !h),
                onNewConversation: Hs,
                onRowAction: (h, x) => void qs(h, x)
              }
            ),
            nt === "contacts" && ge.showNewDm ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ s(
              Bh,
              {
                chat: F,
                contacts: oe.contacts,
                conversationRows: wc,
                activeContactId: sn,
                highlightAgentId: ge.highlightAgentId,
                slots: o,
                onActionSheet: ge.showContactSheet ? (h) => rt(h) : void 0
              }
            ) }) : null,
            nt === "rooms" && ge.showRoomsTab ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ s(sp, { chat: F }) }) : null
          ] }) : null,
          Qs,
          /* @__PURE__ */ u("main", { className: "nexus-chat__main", children: [
            cs && Gt === "background" ? (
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
                /* @__PURE__ */ s("span", { children: at.title }),
                [
                  ["background", "Background"],
                  ["transcript", "Transcript"],
                  ["avatar", "Avatar"]
                ].map(([h, x]) => /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Gt === h ? " is-on" : ""}`,
                    "aria-pressed": Gt === h,
                    "aria-label": x,
                    title: x,
                    onClick: () => Xr(h),
                    children: x
                  },
                  h
                ))
              ] })
            ) : null,
            Ln ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Ln }) }) : null,
            $c ? /* @__PURE__ */ s(
              ch,
              {
                chat: F,
                client: jc,
                identity: on,
                identities: Dc,
                sendAs: Oc,
                cache: Bc,
                publicFilesBaseUrl: m ?? (t == null ? void 0 : t.publicFilesBaseUrl) ?? void 0,
                portalBaseUrl: f,
                notificationsEnabled: k,
                onToggleNotifications: b,
                onConfigureNotifications: g,
                layout: i,
                applets: l,
                widgets: c,
                locale: mn,
                onOpenUrl: S,
                onOpenFile: Qt,
                onOpenConversation: qc,
                onOpenWorkspace: Gc,
                onOpenApps: y,
                onOpenWidget: p,
                onActionPerformed: T,
                onInstallApp: N,
                onGrant: A,
                onError: (h) => St(h)
              }
            ) : /* @__PURE__ */ u(yt, { children: [
              at.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
                /* @__PURE__ */ s(yi, { info: Ss }),
                nr ? /* @__PURE__ */ s(
                  ui,
                  {
                    request: nr,
                    chat: F,
                    onResolved: () => rr(null)
                  }
                ) : null,
                ar ? /* @__PURE__ */ s(
                  fi,
                  {
                    prompt: ar,
                    client: re,
                    dataAccessTransport: Oe,
                    conversationId: de,
                    chat: F,
                    onResponded: () => sr(null),
                    onSca: cn
                  }
                ) : null,
                tt ? /* @__PURE__ */ s(
                  oi,
                  {
                    card: tt,
                    chat: F,
                    onResolved: () => {
                    }
                  }
                ) : null,
                ee ? /* @__PURE__ */ s(
                  li,
                  {
                    question: ee,
                    chat: F,
                    conversationId: de,
                    onAnswered: ne
                  }
                ) : null
              ] }) : null,
              bt ? /* @__PURE__ */ s(ci, { plan: ii(bt) }) : null,
              at.mountApprovals ? /* @__PURE__ */ s(Wo, { chat: F, turns: (O == null ? void 0 : O.turns) || oe.turns }) : null,
              ur.length || ct && ct.length ? /* @__PURE__ */ s(Pi, { runs: ur, ledger: ct }) : null,
              at.mountSubagents ? /* @__PURE__ */ s(
                Ko,
                {
                  chat: F,
                  client: re,
                  turns: (O == null ? void 0 : O.turns) || oe.turns
                }
              ) : null,
              /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
                at.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
                ca ? /* @__PURE__ */ s("div", { style: Gt === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ s(
                  ap,
                  {
                    chat: F,
                    client: re,
                    contact: Re,
                    conversationId: de,
                    theme: a,
                    turns: (O == null ? void 0 : O.turns) || [],
                    streaming: (O == null ? void 0 : O.streaming) || oe.streaming,
                    collapsed: Zc,
                    view: Gt,
                    autoStart: !0,
                    autoSpeak: Gt !== "background",
                    ttsEnabled: he.tts,
                    idleTimeoutMs: Te,
                    speakFallback: De,
                    chunkingConfig: Ze ?? void 0,
                    vrmEnabled: he.companionVrm,
                    onView: Xr,
                    onVoiceActive: (h) => _ == null ? void 0 : _({ type: "voiceActive", active: h }),
                    onVoiceState: (h) => _ == null ? void 0 : _({
                      type: "voiceState",
                      active: h.active,
                      muted: h.muted,
                      status: h.status,
                      title: at.title,
                      avatarUrl: (Re == null ? void 0 : Re.avatarUrl) || null,
                      errorMessage: h.errorMessage,
                      contactId: (Re == null ? void 0 : Re.id) ?? null,
                      agentId: (Re == null ? void 0 : Re.agentId) ?? (Re == null ? void 0 : Re.virtualEmployeeId) ?? null
                    })
                  }
                ) }) : null,
                Gt === "background" || !ca ? /* @__PURE__ */ s(
                  Pr,
                  {
                    turns: (O == null ? void 0 : O.turns) || oe.turns,
                    streaming: (O == null ? void 0 : O.streaming) || oe.streaming,
                    empty: Xs ? /* @__PURE__ */ s(Xs, {}) : at.empty,
                    chat: F,
                    conversationId: de,
                    onOpenFile: Qt,
                    historyHasMore: At == null ? void 0 : At.hasMore,
                    historyLoadingMore: At == null ? void 0 : At.loadingMore,
                    onLoadOlder: Us,
                    speakingTurnId: lr.turnId,
                    autoVoice: lr.autoVoice,
                    onCancelSpeak: () => {
                      de && Ut.cancelSpeech(de);
                    },
                    onToggleAutoVoice: () => {
                      de && Ut.setAutoVoice(de, !lr.autoVoice);
                    },
                    onOpenVoiceSettings: Xe
                  }
                ) : null,
                /* @__PURE__ */ s(
                  si,
                  {
                    tabs: _s,
                    activeTabId: Is,
                    onSelectTab: Qn,
                    onCloseTab: Vs
                  }
                )
              ] }),
              br && D ? /* @__PURE__ */ s(
                jo,
                {
                  gate: _e,
                  onSelectFunding: (h) => xe((x) => Io(x, h))
                }
              ) : null,
              br ? /* @__PURE__ */ s(
                Py,
                {
                  panel: O,
                  models: he.modelPicker ? Ge : [],
                  modelsLoading: Mn,
                  selectedModelId: pt,
                  onSelectModel: Yt,
                  reasoningLevels: Xt,
                  reasoningEffort: hr,
                  onReasoningEffort: Xn,
                  unavailable: ze,
                  nexusLogin: zt,
                  effectiveModel: Jc,
                  modelsError: Zr,
                  chat: F,
                  conversationId: de
                }
              ) : null,
              br ? Zs : null,
              br ? /* @__PURE__ */ s(
                $o,
                {
                  chat: F,
                  contacts: oe.contacts,
                  conversationId: de,
                  contactId: sn,
                  streaming: oa,
                  slots: o,
                  sendQueue: Le.queue,
                  threadKey: Le.threadKey,
                  queueBannerText: Le.bannerText,
                  queueCount: Le.queueCount,
                  bypassFallback: Le.bypassFallback,
                  onFlushQueue: Le.retry,
                  onCancelQueue: Le.cancel,
                  onQueued: Le.noteQueued,
                  onNexusReply: Le.noteNexusReply,
                  onTransportFailure: Le.noteTransportFailure,
                  models: Ge,
                  modelsLoading: Mn,
                  selectedModelId: pt,
                  onSelectModel: Yt,
                  modelOverride: Bs,
                  reasoningEffort: hr,
                  reasoningLevels: Xt,
                  onReasoningEffort: Xn,
                  showModelPicker: uf(),
                  autoVoice: cr,
                  onToggleAutoVoice: js,
                  ttsEnabled: he.tts,
                  idleTimeoutMs: Te,
                  speakFallback: De,
                  chunkingConfig: Ze ?? void 0,
                  autoSpeak: Gt === "background" || !ca,
                  voiceInterruptPolicy: we,
                  textScaleDelta: Gn,
                  onTextScaleDelta: Fs,
                  dictationEnabled: he.dictation,
                  dictationMethod: st.method,
                  sttModelId: ((uo = st.sttModel) == null ? void 0 : uo.id) || ((ho = st.sttModel) == null ? void 0 : ho.modelRef) || null,
                  sttLive: Gs,
                  grantMissing: !!ze,
                  dictationNote: st.note,
                  commandClient: re,
                  onOpenFile: Qt,
                  hideCompact: !0,
                  callsEnabled: he.calls,
                  onRegisterDraftSetter: Ts
                }
              ) : null
            ] })
          ] })
        ] }),
        ge.showContactSheet && Es ? /* @__PURE__ */ s(
          zm,
          {
            contact: Es,
            chat: F,
            client: re,
            onClose: () => rt(null)
          }
        ) : null,
        /* @__PURE__ */ s(
          Tg,
          {
            open: Rc,
            client: re,
            conversationId: de,
            workspace: Tc,
            loading: Mc,
            error: Ec,
            onClose: () => er(!1),
            onChanged: () => void ia(),
            onError: (h) => Jt(h),
            onOpenItem: (h) => Qt({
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
        Nc ? /* @__PURE__ */ u("div", { className: "nexus-chat__sheet", role: "dialog", "aria-label": "Chat options", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-handle" }),
          /* @__PURE__ */ u("fieldset", { className: "nexus-chat__dictation", children: [
            /* @__PURE__ */ s("legend", { children: "Voice input" }),
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: st.method === "phone",
                  disabled: !ks,
                  onChange: () => yr({ method: "phone", sttModelId: (Lt == null ? void 0 : Lt.sttModelId) || null })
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
                  checked: st.method === "model",
                  disabled: !gr.length,
                  onChange: () => {
                    var h, x;
                    return yr({
                      method: "model",
                      sttModelId: ((h = st.sttModel) == null ? void 0 : h.id) || ((x = gr[0]) == null ? void 0 : x.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            st.method === "model" && gr.length ? /* @__PURE__ */ s(
              "select",
              {
                "aria-label": "Speech model",
                value: ((fo = st.sttModel) == null ? void 0 : fo.id) || "",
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
                  checked: st.method === "direct",
                  disabled: !Ao(Ks),
                  onChange: () => yr({ method: "direct", sttModelId: (Lt == null ? void 0 : Lt.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            st.note ? /* @__PURE__ */ s("p", { className: "nexus-chat__hint", children: st.note }) : null
          ] }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => Cs(!0), children: "Avatar config" }),
          Re ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => void Yc(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => er(!0), children: "Workspace" }),
          he.modelPicker ? /* @__PURE__ */ s(
            Br,
            {
              models: Ge,
              value: pt,
              loading: Mn,
              onChange: Yt
            }
          ) : null,
          /* @__PURE__ */ s(
            kp,
            {
              panel: O,
              chat: F,
              client: re,
              conversationId: de,
              voiceCostMinor: Rt,
              voiceCostCurrency: dt
            }
          ),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => ys(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ s(
          jg,
          {
            open: Pc,
            onClose: () => Cs(!1),
            client: re,
            isAdmin: $,
            currentUserId: U
          }
        ),
        /* @__PURE__ */ s(
          Ri,
          {
            open: _t,
            mode: "agent",
            contacts: oe.contacts,
            allowName: !0,
            apps: Pe,
            lastByContactId: Wc,
            onOpenLast: (h) => void zc(h),
            saving: hn,
            error: fn,
            onClose: () => an(!1),
            onSelect: (h) => void Hc(h)
          }
        ),
        /* @__PURE__ */ s(
          Ri,
          {
            open: Yr,
            mode: "dm",
            contacts: oe.contacts,
            allowName: !0,
            resumableContactIds: ie,
            saving: hn,
            error: fn,
            onClose: () => Vt(!1),
            onSelect: (h) => void Vc(h)
          }
        ),
        /* @__PURE__ */ s(
          iy,
          {
            open: Hn,
            contacts: oe.contacts,
            saving: hn,
            error: fn,
            inviteToken: Kt == null ? void 0 : Kt.token,
            inviteExpiresAt: Kt == null ? void 0 : Kt.expiresAt,
            onCancel: () => {
              Ot(!1), j(null), xt(null);
            },
            onDone: () => {
              Ot(!1), j(null);
            },
            onSubmit: (h) => void Kc(h)
          }
        )
      ]
    }
  );
}
const _c = {
  kind: "latest",
  label: "Latest conversation"
};
function Fy(e) {
  return e.split(/\s+/).filter(Boolean).slice(0, 2).map((t) => {
    var n;
    return ((n = t[0]) == null ? void 0 : n.toUpperCase()) ?? "";
  }).join("") || "?";
}
function qy({
  prompt: e,
  targets: t,
  onSelect: n,
  onClose: r
}) {
  const a = [_c, ...t], o = "var(--nx-surface, #12181e)", i = "var(--nx-border-soft, #2a3642)", l = "var(--nx-text, #e8eef6)", c = "var(--nx-text-muted, #93a1b0)", d = {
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
                  children: m.avatarUrl ? /* @__PURE__ */ s("img", { src: m.avatarUrl, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : m.kind === "latest" ? "↩" : Fy(m.label)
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
function gb({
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
  const [m, f] = w(!1), y = se(
    (v) => {
      e.trim() && (Fd({
        text: e,
        ...o ? { source: o } : {},
        ...v.id ? { contactId: v.id } : {}
      }), l == null || l(v));
    },
    [e, o, l]
  ), k = se(() => {
    if (t) {
      y({ kind: "agent", id: t, label: n ?? "App agent" });
      return;
    }
    y(_c);
  }, [t, n, y]), b = fe(() => {
    const v = [...r];
    return t && !v.some((N) => N.id === t) && v.unshift({
      kind: "agent",
      id: t,
      label: n ?? "App agent"
    }), v;
  }, [r, t, n]), T = {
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
            style: { ...T, borderRadius: "6px 0 0 6px" },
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
            style: { ...T, borderRadius: "0 6px 6px 0", borderLeft: 0, padding: "0 6px" },
            onClick: () => f(!0),
            disabled: i || !e.trim(),
            "aria-label": "Choose a conversation or agent",
            title: "Choose a conversation or agent",
            children: /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "⚙" })
          }
        ),
        m ? /* @__PURE__ */ s(
          qy,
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
const qt = {
  width: 760,
  height: 700,
  minWidth: 360,
  minHeight: 420,
  maxWidthRatio: 0.94,
  maxHeightRatio: 0.9,
  splitRatio: 0.5
};
function It(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function xc(e, t, n, r, a, o) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const i = It(e, n, window.innerWidth * a), l = It(t, r, window.innerHeight * o);
  return {
    x: Math.max(8, window.innerWidth - i - 20),
    y: Math.max(8, window.innerHeight - l - 84),
    width: i,
    height: l
  };
}
function Hy(e, t, n, r, a) {
  const o = xc(qt.width, qt.height, t, n, r, a);
  if (!e) return o;
  const i = It(Number(e.width) || o.width, t, typeof window > "u" ? o.width : window.innerWidth * r), l = It(Number(e.height) || o.height, n, typeof window > "u" ? o.height : window.innerHeight * a), c = It(Number(e.x) || o.x, 8, typeof window > "u" ? o.x : Math.max(8, window.innerWidth - i - 8)), d = It(Number(e.y) || o.y, 8, typeof window > "u" ? o.y : Math.max(8, window.innerHeight - l - 8));
  return { x: c, y: d, width: i, height: l };
}
function yb({
  title: e = "Nexus chat",
  storageKey: t = "nexus-chat-widget-shell-v1",
  defaultMode: n = "floating",
  defaultWidth: r = qt.width,
  defaultHeight: a = qt.height,
  minWidth: o = qt.minWidth,
  minHeight: i = qt.minHeight,
  maxWidthRatio: l = qt.maxWidthRatio,
  maxHeightRatio: c = qt.maxHeightRatio,
  splitRatio: d = qt.splitRatio,
  onModeChange: m,
  ...f
}) {
  const [y, k] = w(!1), [b, g] = w(n), [S, p] = w(
    () => xc(r, a, o, i, l, c)
  ), [T, v] = w(() => It(d, 0.22, 0.7)), [N, A] = w(null), C = G(null);
  z(() => {
    try {
      const _ = localStorage.getItem(t);
      if (!_) return;
      const E = JSON.parse(_);
      (E.mode === "floating" || E.mode === "split") && g(E.mode), E.layout && p(Hy(E.layout, o, i, l, c)), typeof E.splitRatio == "number" && v(It(E.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, o, i, l, c]), z(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: b, layout: S, splitRatio: T }));
    } catch {
    }
  }, [t, b, S, T]);
  const q = se(
    (_) => {
      g(_), m == null || m(_);
    },
    [m]
  ), W = se(
    (_, E) => {
      E.preventDefault(), C.current = {
        startX: E.clientX,
        startY: E.clientY,
        startLayout: S,
        startRatio: T
      }, A(_);
    },
    [S, T]
  );
  z(() => {
    if (!N) return;
    const _ = (P) => {
      const $ = C.current;
      if (!$ || typeof window > "u") return;
      const U = P.clientX - $.startX, M = P.clientY - $.startY;
      N === "move" ? p((D) => ({
        ...D,
        x: It($.startLayout.x + U, 8, Math.max(8, window.innerWidth - D.width - 8)),
        y: It($.startLayout.y + M, 8, Math.max(8, window.innerHeight - D.height - 8))
      })) : N === "resize" ? p((D) => ({
        ...D,
        width: It($.startLayout.width + U, o, window.innerWidth * l),
        height: It($.startLayout.height + M, i, window.innerHeight * c)
      })) : N === "split" && v(It($.startRatio - U / window.innerWidth, 0.22, 0.7));
    }, E = () => A(null);
    return window.addEventListener("pointermove", _), window.addEventListener("pointerup", E), () => {
      window.removeEventListener("pointermove", _), window.removeEventListener("pointerup", E);
    };
  }, [N, o, i, l, c]);
  const I = fe(
    () => b === "split" ? { width: `${T * 100}%` } : { left: S.x, top: S.y, width: S.width, height: S.height },
    [b, T, S]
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
                    onClick: () => q(b === "split" ? "floating" : "split"),
                    children: b === "split" ? "Float" : "Split"
                  }
                ),
                /* @__PURE__ */ s("button", { type: "button", title: "Close", onClick: () => k(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ s("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ s(jy, { ...f }) }),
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
async function Wy(e) {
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
async function bb() {
  return !!await Wy({});
}
const qi = za("nexus-chat-react");
function vb({ subjectId: e, initial: t, onSave: n }) {
  var l;
  const r = fe(
    () => Rr(qi.get(e), t || { v: 1 }),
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
          qi.set(e, c), n == null || n(c, Yi(c));
        },
        children: "Save presence"
      }
    ),
    /* @__PURE__ */ s("p", { style: { fontSize: 12, color: "var(--nx-chat-muted)", margin: 0 }, children: "Persists locally and emits a profile patch (`presence` + `vrmUrl` / `avatar3dUrl`) for existing update commands. Portal ClusterEditor reads the same fields." })
  ] });
}
function zy(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function _b({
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
          /* @__PURE__ */ s("span", { "aria-hidden": !0, children: zy(i) }),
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
function Ar() {
  return `chat-cache-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
const Vy = 15e3;
function xb(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((o) => {
    const i = t.get(o.requestId);
    i && (t.delete(o.requestId), clearTimeout(i.timer), i.resolve(o));
  }), r = (o) => new Promise((i) => {
    const l = setTimeout(() => {
      t.has(o.requestId) && (t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 }));
    }, Vy);
    t.set(o.requestId, { resolve: i, timer: l });
    try {
      e.send(o);
    } catch {
      clearTimeout(l), t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 });
    }
  });
  return {
    async get(o) {
      const i = await r({ type: "chatCacheRequest", requestId: Ar(), op: "get", key: o });
      return i.ok && typeof i.value == "string" ? i.value : null;
    },
    async set(o, i) {
      await r({ type: "chatCacheRequest", requestId: Ar(), op: "set", key: o, value: i });
    },
    async delete(o) {
      await r({ type: "chatCacheRequest", requestId: Ar(), op: "delete", key: o });
    },
    async keys() {
      const o = await r({ type: "chatCacheRequest", requestId: Ar(), op: "keys" });
      return o.ok && Array.isArray(o.keys) ? o.keys : [];
    },
    dispose() {
      n();
      for (const [, o] of t) clearTimeout(o.timer);
      t.clear();
    }
  };
}
const Hi = [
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
function Ib(e) {
  const t = () => {
    var r;
    return ((r = e.getScreen()) == null ? void 0 : r.tools) || [];
  }, n = new Set(Hi.map((r) => r.name));
  return {
    schemas() {
      const r = /* @__PURE__ */ new Map();
      for (const a of [...Hi, ...t()])
        r.set(a.name, a);
      return [...r.values()];
    },
    canExecute(r) {
      return n.has(r) ? !0 : t().some((a) => a.name === r) && typeof e.runHostTool == "function";
    },
    async execute(r, a) {
      if (r === "anx.page.search") return Ky(e.getSitemap(), a);
      if (r === "anx.page.understand") return Yy(e.getScreen());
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
function Ky(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((o) => ({ page: o, score: Gy(o, n) })).filter((o) => o.score > 0).sort((o, i) => i.score - o.score).slice(0, r).map((o) => o.page) } : { ok: !1, hits: [] };
}
function Gy(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), a = (e.summary || "").toLowerCase();
  let o = 0;
  return (n === t || r === t) && (o += 100), n.includes(t) && (o += 40), r.includes(t) && (o += 25), a.includes(t) && (o += 10), o;
}
function Yy(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function Cb() {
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
function wb(e) {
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
      }, c = Jy() ? await Qy(l) : await Xy(t, r, n.token, l), d = Number(c.responseCode ?? c.status ?? 0), m = c.responseObject ?? c.data ?? c;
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
function Jy() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function Xy(e, t, n, r) {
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
function Qy(e) {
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
  Np as AdminRoutes,
  Wo as ApprovalsStrip,
  li as AskUserChoiceWidget,
  Dh as CHAT_MARKDOWN_ROOT_CLASS,
  Wt as CachedAvatarImage,
  ch as ChatHome,
  zh as CheckBackCard,
  ui as ClientToolGrantCard,
  $o as Composer,
  jg as ConfigSheet,
  zm as ContactActionSheet,
  Bh as ContactList,
  Zd as DARK_THEME,
  Sb as DEFAULT_FEATURES,
  dh as DEFAULT_REACT_FEATURES,
  Qd as DEFAULT_THEME,
  fi as DataAccessPromptCard,
  Vh as ExplainActionChip,
  zl as FALLBACK_VOICE_VRM,
  si as FileViewer,
  jo as FundingQuickSelect,
  km as GuestContinue,
  Hi as HOST_GENERIC_PAGE_TOOLS,
  yh as HOST_PREFILL_TEXT_MAX,
  cg as HTML_PURIFY_CONFIG,
  ug as HTML_VIEWER_CSP,
  _c as LATEST_TARGET,
  eh as LIGHT_THEME,
  Br as ModelPicker,
  Qo as ModelPickerRow,
  th as NEXUS_THEME_PRESETS,
  jy as NexusChatApp,
  yb as NexusChatWidgetShell,
  Ye as PREVIEW_KIND,
  oi as PendingPauseCardView,
  fb as PermissionElevationCard,
  fc as PermissionElevationDock,
  Li as PermissionSummaryCard,
  ci as PlanCardView,
  Kh as PrecedentUsedChip,
  vb as PresenceStudio,
  gb as PromptForwardButton,
  qy as PromptForwardDialog,
  sp as RoomsPanel,
  Ab as SURFACE_SAVE_TOOL,
  yi as ScaRequiredBanner,
  kp as SpendChip,
  Ko as SubAgentsStrip,
  Bf as TTS_DIALOG_TEST_PHRASE,
  Pr as ThreadView,
  Gh as ToolTimelineRow,
  vl as TtsSettingsDialog,
  db as UNTITLED_CONVERSATION_LABEL,
  _n as UsageBars,
  Fg as VoiceActivityIcon,
  Tb as VoiceActivityStore,
  Jm as VoiceAvatarCanvas,
  ap as VoiceLayout,
  Xm as WAKE_NOT_AUTH_COPY,
  np as WakeMicIndicator,
  Pi as WorkingOnStrip,
  Tg as WorkspacePopup,
  _b as WorkspaceStrip,
  Rh as applyClientToolsProps,
  Ph as applyPageToolsProp,
  ib as applyThemePresetToElement,
  Zi as applyThemeToElement,
  Eh as applyToolsProps,
  If as blobToInlineAudio,
  lg as buildModelOverride,
  Mb as buildPermissionSummary,
  Eb as buildSurfacePageTools,
  Rb as buildWorkingOnSummary,
  Pb as clearSurfaceBinding,
  wp as contextUsagePercent,
  $l as conversationTitleOf,
  fh as coreFeaturesFromReact,
  Uf as createAutoSpeakQueue,
  rl as createHostBridge,
  Ib as createHostPageTools,
  Lb as createNexusChat,
  Ub as createPresenceStore,
  wb as createRegionCommandClient,
  Cb as createSendQueue,
  $b as createVoiceModeState,
  xb as createWebViewChatCacheAdapter,
  Ig as detectPreviewKind,
  kh as drainStashedHostMessages,
  Vm as embodimentLipSyncEnabled,
  Bb as explainHasReason,
  Db as explainInputFromRun,
  Ob as explainLastAction,
  jb as findChatContact,
  Go as formatContextTokensLabel,
  Fb as forwardChatPrompt,
  qb as hasChatPromptForwarder,
  ac as hostingBadges,
  di as isDataAccessAppForbidden,
  Uh as isPictureCatalogAsset,
  Hb as listSurfaceBindings,
  lb as listenWindowMessages,
  el as loadConversationHistory,
  ig as loadPickerModels,
  Wy as loadWakeEngine,
  Wb as maskAudience,
  ag as mergeEntitledModelsForPicker,
  Mh as mergePageToolSources,
  zb as mergeParticipantPresenceV1,
  Jp as mergePickerModels,
  hh as mergeReactFeatures,
  Vb as modeLabel,
  fg as normalizeSheetView,
  Ef as normalizeVoiceInterruptPolicy,
  tn as openContactThread,
  vh as parseHostMessage,
  Kb as parseModeChangedEvent,
  Gb as parseParticipantPresenceV1,
  Yb as parsePendingPauseCard,
  Jb as parsePlanCard,
  Xb as parsePlanPointer,
  Qb as parseUserChoiceQuestion,
  mb as pendingElevationPrompt,
  mc as pendingElevationPrompts,
  Zb as permissionSummaryIsEmpty,
  hi as planDataAccessResponse,
  ii as planFromPointer,
  ev as planProgressLabel,
  Wl as playAssistantEmbodiment,
  Fo as playSessionRoutine,
  hb as policyBadges,
  cb as readAutoVoice,
  ql as readEmbodimentProfile,
  tv as readPresenceFromProfile,
  tp as readWakeWordConfig,
  nv as registerChatPromptForwarder,
  rv as registerSurfaceBinding,
  pb as removeElevationPrompt,
  jh as renderChatMarkdown,
  hg as renderMarkdown,
  Hl as resolveEmbodimentFace,
  Kr as resolveModelProvider,
  nh as resolveThemePreset,
  Fa as sanitizeHtml,
  rs as sanitizeProviderIconUrl,
  Pf as shouldClearQueueOnSend,
  Rf as shouldStopOnSend,
  Lh as sortContactsForList,
  yl as spokenTurnKey,
  xf as startMicCapture,
  wh as stashHostMessage,
  up as subAgentChipLabel,
  av as summarizeArgs,
  cp as summarizeSubAgentChip,
  sv as surfaceBindingContextNote,
  rh as themeToCssVars,
  Gm as unplayedAssistantTurns,
  Dg as unwrapElevationList,
  ov as updateSurfaceBinding,
  vi as upsertElevationPrompt,
  ph as useChatPanel,
  tl as useChatState,
  mh as useCompanionState,
  iv as useModeTransition,
  jr as useVoiceActivity,
  lv as voiceActivityStore,
  bb as wakeEngineAvailable,
  Zm as wakeIndicatorFacts,
  Qm as wakeIndicatorView,
  ep as wakeToggleVisible,
  bi as withElevationResumeBinding,
  cv as workingOnRunsFromTurns,
  lp as worstSubAgentStatus,
  ai as wrapSanitizedHtmlDocument,
  ub as writeAutoVoice,
  uv as writePresenceIntoProfilePatch
};
