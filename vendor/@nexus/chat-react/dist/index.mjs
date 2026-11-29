import { jsxs as u, jsx as s, Fragment as ut } from "react/jsx-runtime";
import { Component as tu, useRef as G, useMemo as me, useCallback as oe, useState as I, useEffect as V, useSyncExternalStore as Hi, useLayoutEffect as Wi, useId as nu } from "react";
import { findChatContact as Bn, DEFAULT_FEATURES as ru, createOutgoingSendQueue as au, createOutgoingQueueMetrics as su, StreamEndpointResolver as ou, subscribeConversationActivity as iu, sessionListPresence as lu, outgoingThreadKey as cu, fallbackTransportSelected as uu, shouldHoldOutgoingForNexus as du, outgoingQueueBannerText as hu, reduceReachLatch as _r, flushOutgoingMessages as fu, shouldAutoFlushOutgoing as mu, voiceActivityStore as Dt, buildContactThreadIndex as pu, conversationHighlightsAgent as qa, partitionTimelineRuns as gu, selectPromotedCheckBackRun as yu, parseScheduleCheckBackResult as bu, isCheckBackOverdue as go, isScheduleCheckBackTool as zi, isCheckBackWaiting as vu, checkBackRemainingMs as _u, isCheckBackTriggerSettledError as xu, formatCheckBackCountdown as Iu, explainLastAction as Cu, parsePrecedentUse as wu, parseMediaImages as ku, presentToolRunRow as Nu, explainHasReason as Su, explainInputFromRun as Au, isVoiceBubble as Tu, isPostedFromVoice as Mu, filterSttModelsForPicker as Ha, modelHasSttCapability as yo, DictationFailure as Wt, micFailureCode as Eu, DEFAULT_SPEECH_CHUNKING_CONFIG as Ru, hashContent as Pu, splitSpeechChunks as Lu, nextSpeechChunk as Uu, getContactTts as $u, listAudioModels as Vi, listTtsVoices as Bu, setContactTts as Du, clearContactTts as bo, createAndPollTts as Ou, playAudioUrl as ju, parseMentions as Fu, isRetryableOutgoingFailure as qu, latestUnsentUserTurnId as Hu, decideDictationCapture as ca, createLiveSttSession as Wu, connectLiveSttWebSocket as zu, transcribeOrNull as Vu, transcriptionFailureCode as Ku, uploadOptsForChatFileDestination as Gu, fundingQuickSelectModel as Yu, guestContinuePresentation as Ju, UNTITLED_CONVERSATION_LABEL as Xu, resolveConversationLabel as Ki, ownerMarkUrl as Qu, parseOwnerAttribution as Zu, conversationPartnerNameOf as ed, createPresenceStore as Wa, createVoiceModeState as td, readPresenceFromProfile as nd, createSpeakTurnController as rd, collectSubAgentRuns as ad, visibleSubAgentStripRuns as sd, isActiveSubAgentStripStatus as od, messageAgentRun as id, getAgentRun as ld, cancelAgentRun as cd, resumeAgentRun as ud, pauseAgentRun as dd, usageBarModel as za, HOSTING_BADGE_LABELS as hd, DATA_POLICY_BADGE_LABELS as ua, modelPriceSymbols as fd, chatModelPriceLevel as md, isChatAgentPickerModel as pd, modeLabel as Dn, planProgressLabel as gd, mergeParticipantPresenceV1 as Rr, writePresenceIntoProfilePatch as Gi, resolveConversationListMode as yd, parseHighlightAgentId as bd, buildWorkingOnSummary as vd, buildPermissionSummary as Yi, threadEmptyLabel as _d, resolveDisplayAvatar as xd, lockedAgentVisibleName as Id, contextUsageModel as Cd, buildSurfacePageTools as wd, subscribeSurfaceBindings as kd, parseLockedAgent as Nd, createNexusChat as Sd, initialFundingGate as Ad, createAgentAccessClient as Td, applyAccessDecision as Md, applyTurnFailure as Ed, registerChatPromptForwarder as Rd, chatPromptToPrefillMessage as Pd, MemoryChatCacheAdapter as Ld, resolveReasoningEffortLevels as Ud, workingOnRunsFromTurns as $d, isUnreachableLabel as Bd, filterConversationsForLockedAgent as vo, modelSupportsSttStream as Dd, permissionSummaryIsEmpty as _o, selectFunding as xo, sessionErrorAfterFailure as Od, forwardChatPrompt as jd } from "@nexus/chat-core";
import { DEFAULT_FEATURES as Nb, SURFACE_SAVE_TOOL as Sb, VoiceActivityStore as Ab, buildPermissionSummary as Tb, buildSurfacePageTools as Mb, buildWorkingOnSummary as Eb, clearSurfaceBinding as Rb, createNexusChat as Pb, createPresenceStore as Lb, createVoiceModeState as Ub, explainHasReason as $b, explainInputFromRun as Bb, explainLastAction as Db, findChatContact as Ob, forwardChatPrompt as jb, hasChatPromptForwarder as Fb, listSurfaceBindings as qb, maskAudience as Hb, mergeParticipantPresenceV1 as Wb, modeLabel as zb, parseModeChangedEvent as Vb, parseParticipantPresenceV1 as Kb, parsePendingPauseCard as Gb, parsePlanCard as Yb, parsePlanPointer as Jb, parseUserChoiceQuestion as Xb, permissionSummaryIsEmpty as Qb, planProgressLabel as Zb, readPresenceFromProfile as ev, registerChatPromptForwarder as tv, registerSurfaceBinding as nv, summarizeArgs as rv, surfaceBindingContextNote as av, updateSurfaceBinding as sv, useModeTransition as ov, voiceActivityStore as iv, workingOnRunsFromTurns as lv, writePresenceIntoProfilePatch as cv } from "@nexus/chat-core";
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
function re(e) {
  return typeof e == "string" && e.trim() ? e : void 0;
}
function oh(e) {
  return Array.isArray(e) ? e.map((t) => re(t)).filter((t) => !!t) : [];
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
  enableNativeWidgets: p = !0,
  refreshToken: b = 0,
  locale: C,
  t: v,
  onOpenAgent: y,
  onOpenUrl: N,
  onOpenFile: g,
  onOpenConversation: A,
  onOpenWorkspace: _,
  onOpenCanvas: w,
  onCreateCanvas: S,
  onOpenApps: k,
  onOpenWidget: j,
  onActionPerformed: z,
  notificationsEnabled: D,
  onToggleNotifications: f,
  onConfigureNotifications: M,
  onInstallApp: R,
  onGrant: $,
  onError: P
}) {
  var qe;
  const T = G(v);
  T.current = v;
  const U = G(N);
  U.current = N;
  const q = G(y);
  q.current = y;
  const K = G(g);
  K.current = g;
  const se = G(P);
  se.current = P;
  const X = G(z);
  X.current = z;
  const Z = G(o);
  Z.current = o;
  const ue = (a ?? []).map((H) => `${H.key}:${H.kind}:${H.orgId ?? ""}`).join("|"), pe = me(() => {
    if (a != null && a.length)
      return a.map((H) => ({ ...H }));
  }, [ue]), xe = pe != null && pe.length ? pe.map((H) => H.key).sort().join(",") : n.key, Ne = me(
    () => ({
      key: n.key,
      userId: n.userId,
      orgId: n.orgId,
      locale: n.locale
    }),
    [n.key, n.userId, n.orgId, n.locale]
  ), fe = oe(
    (H) => T.current ? T.current(H) : ah[H] ?? H,
    []
  ), [ce, dt] = I({}), [ne, Se] = I([]), Ce = G(0), He = JSON.stringify(c ?? {});
  V(() => {
    p && Fd();
    const H = [...d ?? [], ...m ?? []];
    H.length && qd(H), Se(Hd(c));
  }, [He, d, m, p]);
  const Fe = me(
    () => ({
      command: { send: (H, be) => t.send(H, be) },
      cache: r,
      identity: Ne,
      identities: pe,
      publicFilesBaseUrl: i,
      portalBaseUrl: l,
      locale: C,
      t: fe,
      openConversation: (H) => {
        q.current ? q.current(H) : e && en(e, H);
      },
      openUrl: (H) => {
        var be;
        return (be = U.current) == null ? void 0 : be.call(U, H);
      },
      sendAs: (H, be, _e) => Z.current ? Z.current(H, be, _e) : t.send(be, _e),
      now: () => Date.now()
    }),
    [t, r, Ne, pe, i, l, C, fe, e]
  ), We = oe(
    async (H, be) => {
      const _e = Ce.current;
      dt((we) => {
        var De;
        return {
          ...we,
          [H.id]: { variant: be, result: ((De = we[H.id]) == null ? void 0 : De.result) ?? null, loading: !0 }
        };
      });
      const he = Wd(H.id, xe, be), $e = await zd(r, he);
      if (_e !== Ce.current) return;
      $e && dt((we) => ({ ...we, [H.id]: { variant: be, result: $e, loading: !0 } }));
      const Be = await Vd(H, Fe, { variant: be });
      _e === Ce.current && (await Kd(r, he, Be), dt((we) => ({ ...we, [H.id]: { variant: be, result: Be, loading: !1 } })));
    },
    [r, Fe, xe]
  ), Te = oe(() => {
    var H, be;
    Ce.current += 1;
    for (const _e of ne) {
      const he = _e.defaultVariant || ((be = (H = _e.variants) == null ? void 0 : H[0]) == null ? void 0 : be.id);
      We(_e, he).catch(($e) => {
        var Be;
        (Be = se.current) == null || Be.call(se, $e instanceof Error ? $e.message : String($e));
      });
    }
  }, [ne, We]);
  V(() => (Te(), () => {
    Ce.current += 1;
  }), [Te, b]);
  const ht = oe(
    (H, be) => {
      Ce.current += 1, We(H, be.id).catch(
        (_e) => {
          var he;
          return (he = se.current) == null ? void 0 : he.call(se, _e instanceof Error ? _e.message : String(_e));
        }
      );
    },
    [We]
  ), ze = oe(
    (H) => {
      (q.current ? Promise.resolve(q.current(H)) : e ? en(e, H) : Promise.resolve()).catch(
        (_e) => {
          var he;
          return (he = se.current) == null ? void 0 : he.call(se, _e instanceof Error ? _e.message : String(_e));
        }
      );
    },
    [e]
  ), Lt = oe((H) => {
    var be;
    if (K.current) {
      K.current(H);
      return;
    }
    H.openPath && ((be = U.current) == null || be.call(U, H.openPath));
  }, []), jt = oe(
    async (H, be, _e, he) => {
      var $e, Be;
      try {
        await _e.perform(Fe, he), ($e = X.current) == null || $e.call(X, H.id, _e.id);
      } catch (we) {
        (Be = se.current) == null || Be.call(se, we instanceof Error ? we.message : String(we));
      }
      await We(H, be);
    },
    [Fe, We]
  ), [ye, Ve] = I(null), [At, Tt] = I(""), [ft, Ze] = I(!1), [Ut, Ke] = I(null), bt = oe(
    async (H) => {
      var _e, he;
      if (!ye) return;
      const be = H === "approve" ? ye.approve : ye.deny;
      if (be) {
        Ze(!0), Ke(null);
        try {
          const $e = { ...be.payload ?? {} };
          if (H === "deny") {
            const Be = ((_e = ye.deny) == null ? void 0 : _e.commentField) ?? "comment", we = At.trim();
            we && ($e[Be] = we);
          }
          await Gd(Fe, ye.identityKey, be.command, $e), Ve(null), Tt(""), (he = X.current) == null || he.call(X, "recent-messages", H), Te();
        } catch ($e) {
          Ke($e instanceof Error ? $e.message : fe("home.review.failed"));
        } finally {
          Ze(!1);
        }
      }
    },
    [ye, At, Fe, fe, Te]
  );
  return ne.length ? /* @__PURE__ */ u("div", { className: "nexus-chat-home", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat-home__head", children: [
      /* @__PURE__ */ s("h2", { children: fe("home.title") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: Te, children: fe("home.refresh") })
    ] }),
    /* @__PURE__ */ s("div", { className: "nexus-chat-home__grid", children: ne.map((H) => {
      var he, $e, Be;
      const be = ce[H.id], _e = (be == null ? void 0 : be.variant) || H.defaultVariant || (($e = (he = H.variants) == null ? void 0 : he[0]) == null ? void 0 : $e.id);
      return /* @__PURE__ */ s(rh, { label: fe(H.titleKey), children: /* @__PURE__ */ u("section", { className: "nexus-chat-home__card", "aria-label": fe(H.titleKey), children: [
        /* @__PURE__ */ u("header", { className: "nexus-chat-home__card-head", children: [
          /* @__PURE__ */ s("h3", { children: fe(H.titleKey) }),
          H.id === "notifications" ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__card-actions", children: [
            typeof D == "boolean" ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                role: "switch",
                "aria-checked": D,
                className: `nexus-chat-home__switch${D ? " is-on" : ""}`,
                title: fe("home.notifications.configure"),
                onClick: () => f == null ? void 0 : f(!D),
                disabled: !f,
                children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat-home__switch-knob", "aria-hidden": "true" }),
                  /* @__PURE__ */ s("span", { children: fe(
                    D ? "home.notifications.on" : "home.notifications.off"
                  ) })
                ]
              }
            ) : null,
            M ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__iconbtn",
                title: fe("home.notifications.configure"),
                "aria-label": fe("home.notifications.configure"),
                onClick: M,
                children: /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "⚙" })
              }
            ) : null
          ] }) : null,
          H.id === "workspaces" && S ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__iconbtn",
              title: fe("home.workspaces.create"),
              "aria-label": fe("home.workspaces.create"),
              onClick: S,
              children: /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "＋" })
            }
          ) : null,
          (Be = H.variants) != null && Be.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__variants", role: "tablist", children: H.variants.map((we) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": we.id === _e,
              className: `nexus-chat-home__variant${we.id === _e ? " is-on" : ""}`,
              onClick: () => ht(H, we),
              children: fe(we.titleKey)
            },
            we.id
          )) }) : null
        ] }),
        /* @__PURE__ */ s(
          ch,
          {
            def: H,
            state: be,
            label: fe,
            locale: C,
            openAgent: ze,
            openFile: Lt,
            onOpenConversation: (we, De) => {
              A ? A(we, De) : De && ze(De);
            },
            onOpenWorkspace: _,
            onOpenCanvas: w,
            onCreateCanvas: S,
            onOpenApps: k,
            onReview: (we) => {
              Ke(null), Tt(""), Ve(we);
            },
            onOpenUrl: N,
            onInstallApp: R,
            onGrant: $,
            onOpenWidget: j,
            onAction: (we, De) => void jt(H, _e, we, De),
            onRetry: () => void We(H, _e)
          }
        )
      ] }) }, H.id);
    }) }),
    ye ? /* @__PURE__ */ s("div", { className: "nexus-chat-review-overlay", role: "dialog", "aria-modal": "true", "aria-label": ye.title, children: /* @__PURE__ */ u("div", { className: "nexus-chat-review", children: [
      /* @__PURE__ */ s("h3", { children: ye.title }),
      ye.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat-review__summary", children: ye.summary }) : null,
      (qe = ye.details) != null && qe.length ? /* @__PURE__ */ s("dl", { className: "nexus-chat-review__details", children: ye.details.map((H) => /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ s("dt", { children: H.label }),
        /* @__PURE__ */ s("dd", { children: H.value })
      ] }, `${H.label}:${H.value}`)) }) : null,
      Ut ? /* @__PURE__ */ s("p", { className: "nexus-chat-review__error", role: "alert", children: Ut }) : null,
      ye.deny ? /* @__PURE__ */ u("label", { className: "nexus-chat-review__comment", children: [
        /* @__PURE__ */ s("span", { children: fe("home.review.comment") }),
        /* @__PURE__ */ s(
          "textarea",
          {
            value: At,
            onChange: (H) => Tt(H.target.value),
            rows: 3
          }
        )
      ] }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat-review__actions", children: [
        /* @__PURE__ */ s("button", { type: "button", onClick: () => Ve(null), disabled: ft, children: fe("home.review.cancel") }),
        ye.deny ? /* @__PURE__ */ s("button", { type: "button", onClick: () => void bt("deny"), disabled: ft, children: fe("home.review.deny") }) : null,
        ye.approve ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "is-primary",
            onClick: () => void bt("approve"),
            disabled: ft,
            children: fe("home.review.approve")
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
  onCreateCanvas: m,
  onOpenApps: p,
  onOpenUrl: b,
  onInstallApp: C,
  onGrant: v,
  onOpenWidget: y,
  onAction: N,
  onRetry: g
}) {
  var D;
  if (!(t != null && t.result))
    return /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.loading") });
  const { result: A } = t;
  if (A.status === "permission" && A.gap) {
    const f = A.gap;
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: f.message }),
      f.kind === "install_app" ? /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => C == null ? void 0 : C(f.clientId),
          disabled: !C,
          children: n("home.install")
        }
      ) : /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => v == null ? void 0 : v(f),
          disabled: !v,
          children: n("home.grant")
        }
      )
    ] });
  }
  if (A.status === "error")
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: ((D = A.error) == null ? void 0 : D.message) || n("home.empty") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: g, children: n("home.retry") })
    ] });
  const _ = sh(A.data), w = (f) => {
    var M;
    return ((M = e.itemActions) == null ? void 0 : M.call(e, f)) ?? [];
  }, S = A.stats ?? [], k = A.total !== void 0 && A.total > _.length && !!y, j = S.length || k ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__footer", children: [
    S.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__stats", children: S.map((f) => /* @__PURE__ */ u(
      "span",
      {
        className: `nexus-chat-home__stat nexus-chat-home__stat--${f.tone ?? "muted"}`,
        children: [
          /* @__PURE__ */ s("strong", { children: f.value }),
          " ",
          n(f.labelKey)
        ]
      },
      f.id
    )) }) : null,
    k ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat-home__showall",
        onClick: () => y == null ? void 0 : y(e.id),
        children: n("home.showAll")
      }
    ) : null
  ] }) : null;
  if (A.status === "empty")
    return /* @__PURE__ */ u(ut, { children: [
      /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.empty") }),
      e.id === "workspaces" && (t == null ? void 0 : t.variant) === "canvases" && m ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: m, children: n("home.workspaces.create") }) : null,
      j,
      e.id === "apps" && p ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__footer", children: /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat-home__showall",
          onClick: p,
          children: n("home.apps.installMore")
        }
      ) }) : null
    ] });
  if (e.id === "workspaces")
    return /* @__PURE__ */ u(ut, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: _.map((f, M) => {
        const R = re(f.id) || String(M), $ = re(f.kind), P = re(f.workspaceId), T = re(f.fileId), U = re(f.folderId), q = re(f.fileName) || re(f.title) || "canvas.md", K = f.plan === !0, se = xr(re(f.updatedAt), r), X = () => {
          if ($ === "canvas") {
            if (d && (T || U)) {
              d({
                ...T ? { fileId: T } : {},
                ...U ? { folderId: U } : {},
                workspaceId: P,
                name: q,
                mimeType: re(f.mimeType) || "text/markdown"
              });
              return;
            }
            if (T) {
              o({
                id: T,
                name: q,
                mimeType: re(f.mimeType) || "text/markdown"
              });
              return;
            }
          }
          P && (c == null || c(P, re(f.title)));
        };
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
          /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: Ir(re(f.title)) }),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__row-main",
              onClick: X,
              disabled: !P && !T && !U,
              children: [
                /* @__PURE__ */ s("strong", { children: re(f.title) }),
                re(f.subtitle) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(f.subtitle) }) : null
              ]
            }
          ),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
            K ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__badge", children: "plan" }) : null,
            re(f.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(f.identityLabel) }) : null,
            se ? /* @__PURE__ */ s("span", { children: se }) : null
          ] })
        ] }, R);
      }) }),
      j
    ] });
  if (e.id === "recent-messages")
    return /* @__PURE__ */ u(ut, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: _.map((f, M) => {
        const R = re(f.id) || String(M), $ = f.review, P = re(f.conversationId), T = re(f.agentId), U = typeof f.unreadCount == "number" ? f.unreadCount : void 0, q = xr(re(f.updatedAt), r), K = () => {
          $ ? l($) : P && i(P, T);
        };
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row nexus-chat-home__recent", children: [
          /* @__PURE__ */ s(
            da,
            {
              src: re(f.avatarUrl),
              className: "nexus-chat-home__avatar",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: Ir(re(f.title)) })
            }
          ),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__row-main",
              onClick: K,
              disabled: !$ && !P,
              children: [
                /* @__PURE__ */ s("strong", { children: re(f.title) }),
                re(f.subtitle) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(f.subtitle) }) : null
              ]
            }
          ),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
            re(f.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(f.identityLabel) }) : null,
            U ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__count", children: U }) : null,
            q ? /* @__PURE__ */ s("span", { children: q }) : null,
            $ ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__linkbtn",
                onClick: () => l($),
                children: n("home.review.open")
              }
            ) : null
          ] })
        ] }, R);
      }) }),
      j
    ] });
  if (e.id === "notifications")
    return /* @__PURE__ */ u(ut, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: _.map((f, M) => {
        const R = re(f.id) || String(M), $ = f.read === !0, P = re(f.priority), T = re(f.sourceLabel), U = ih(T) ? void 0 : T, q = re(f.body), K = xr(re(f.createdAt), r), se = oh(f.tags), X = w(f).find((Z) => Z.id === "mark-read");
        return /* @__PURE__ */ u(
          "li",
          {
            className: `nexus-chat-home__notif${$ ? "" : " is-unread"}`,
            children: [
              /* @__PURE__ */ s(
                da,
                {
                  src: re(f.avatarUrl),
                  className: "nexus-chat-home__avatar",
                  fallback: /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: Ir(U || re(f.title)) })
                }
              ),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-copy", children: [
                /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-title", children: [
                  P ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat-home__priority nexus-chat-home__priority--${P.toLowerCase()}`,
                      children: P
                    }
                  ) : null,
                  /* @__PURE__ */ s("strong", { children: re(f.title) })
                ] }),
                q ? /* @__PURE__ */ s("p", { className: "nexus-chat-home__clamp", children: q }) : null,
                se.length ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__tags", children: se.slice(0, 3).map((Z) => /* @__PURE__ */ s("span", { className: "nexus-chat-home__tag", children: Z }, Z)) }) : null
              ] }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
                re(f.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(f.identityLabel) }) : null,
                K ? /* @__PURE__ */ s("span", { children: K }) : null,
                !$ && X ? /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat-home__linkbtn",
                    onClick: () => N(X, f),
                    children: n(X.titleKey)
                  }
                ) : null
              ] })
            ]
          },
          R
        );
      }) }),
      j
    ] });
  if (e.id === "apps")
    return /* @__PURE__ */ u(ut, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: _.map((f, M) => {
        const R = re(f.clientId) || String(M), $ = re(f.name), P = Array.isArray(f.agents) ? f.agents : [], T = P.length ? re(P[0].id) : void 0, U = re(f.homepageUrl), q = re(f.logoUrl);
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__app", children: [
          /* @__PURE__ */ s(
            da,
            {
              src: q,
              className: "nexus-chat-home__logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat-home__logo nexus-chat-home__logo--fallback", children: Ir($) })
            }
          ),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-body", children: [
            /* @__PURE__ */ s("strong", { children: $ }),
            re(f.tagline) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(f.tagline) }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-actions", children: [
            T ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => a(T),
                children: n("home.apps.chat")
              }
            ) : null,
            U ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => b == null ? void 0 : b(U),
                disabled: !b,
                children: n("home.apps.open")
              }
            ) : null
          ] })
        ] }, R);
      }) }),
      j,
      p ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__footer", children: /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat-home__showall",
          onClick: p,
          children: n("home.apps.installMore")
        }
      ) }) : null
    ] });
  const z = e.id === "recent-files";
  return /* @__PURE__ */ u(ut, { children: [
    /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: _.map((f, M) => {
      const R = re(f.id) || re(f.clientId) || String(M), $ = re(f.title) || re(f.name) || re(f.leadTitle) || R, P = re(f.subtitle) || re(f.body) || re(f.tagline), T = xr(
        re(f.updatedAt) || re(f.createdAt) || re(f.dueAt),
        r
      ), U = re(f.deepLink) || re(f.openPath), q = re(f.source), K = z ? re(f.sourceName) || n(q === "data_room" ? "home.recentFiles.dataRoom" : q === "workspace" ? "home.recentFiles.workspace" : "home.recentFiles.storage") : void 0, se = w(f);
      return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat-home__row-main",
            onClick: () => {
              if (z) {
                if (re(f.kind) === "canvas" && d) {
                  d({
                    fileId: re(f.fileId) || R,
                    workspaceId: re(f.workspaceId),
                    name: re(f.name) || $,
                    mimeType: re(f.contentType)
                  });
                  return;
                }
                const Z = re(f.url);
                o({
                  id: R,
                  name: re(f.name) || $,
                  mimeType: re(f.contentType),
                  url: Z,
                  downloadUrl: Z,
                  openPath: re(f.openPath)
                });
                return;
              }
              U && (b == null || b(U));
            },
            disabled: !U && !z,
            children: [
              /* @__PURE__ */ s("strong", { children: $ }),
              K ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__source", children: K }) : null,
              P ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: P }) : null
            ]
          }
        ),
        /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
          re(f.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(f.identityLabel) }) : null,
          re(f.status) ? /* @__PURE__ */ s("span", { children: String(f.status) }) : null,
          T ? /* @__PURE__ */ s("span", { children: T }) : null,
          se.map((Z) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__linkbtn",
              onClick: () => N(Z, f),
              children: n(Z.titleKey)
            },
            Z.id
          ))
        ] })
      ] }, R);
    }) }),
    j
  ] });
}
function da({
  src: e,
  alt: t,
  className: n,
  fallback: r
}) {
  const [a, o] = I(!1);
  return V(() => {
    o(!1);
  }, [e]), !e || a ? /* @__PURE__ */ s(ut, { children: r ?? null }) : /* @__PURE__ */ s(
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
  var X;
  const t = G(null);
  t.current || (t.current = au());
  const n = t.current, r = G(su({ logger: ha })), [a, o] = I(0), [i, l] = I("disconnected"), [c, d] = I(!1), [m, p] = I(!1), b = G(!1), C = G(!1), v = () => o((Z) => Z + 1), {
    chat: y,
    client: N,
    conversationId: g,
    contactId: A,
    contactStatus: _,
    streaming: w,
    nexusUnavailable: S,
    fallbackTransport: k
  } = e;
  V(() => (d(y.hasLiveStream()), y.subscribe(() => {
    d(y.hasLiveStream());
  })), [y]);
  const j = G(e.onInboxEvent);
  j.current = e.onInboxEvent, V(() => {
    if (!(N != null && N.send)) return;
    const Z = new ou();
    return iu({
      client: N,
      streamResolver: Z,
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
      onEvent: (ue) => {
        var pe;
        return (pe = j.current) == null ? void 0 : pe.call(j, ue);
      },
      onConnectionStatus: (ue) => l(ue)
    });
  }, [y, N]);
  const z = lu({
    contactStatus: _,
    activityConnectionStatus: i,
    liveStreamConnected: c
  }), D = cu({ conversationId: g, contactId: A }), f = S || uu(k), M = du({
    hostUnavailable: f,
    presence: z,
    nexusReplyDelivered: m
  }), R = n.listForThread(D), $ = hu({
    count: R.length,
    lastError: (X = R[0]) == null ? void 0 : X.lastError,
    presence: z,
    nexusReplyDelivered: m
  }), P = oe(() => {
    p((Z) => _r(Z, { type: "nexus_reply" })), b.current = !1;
  }, []), T = oe(() => {
    let Z = !1;
    try {
      Z = y.hasLiveStream();
    } catch {
      Z = !1;
    }
    p((ue) => _r(ue, { type: "transport_failure", liveStreamConnected: Z }));
  }, [y]), U = oe(
    async (Z) => {
      if (C.current) return;
      const ue = n.listForThread(D);
      if (ue.length) {
        C.current = !0;
        try {
          if (await fu({
            items: ue,
            reason: Z,
            threadKey: D,
            metrics: r.current,
            logger: ha,
            shouldSend: (xe) => n.list().some((Ne) => Ne.id === xe.id),
            send: async (xe) => {
              const Ne = await y.sendMessage(xe.text, {
                conversationId: g || void 0,
                contactId: A || void 0,
                attachments: xe.attachmentRefs,
                ...xe.modelOverride ? { modelOverride: xe.modelOverride } : {},
                ...xe.reasoningEffort ? { reasoningEffort: xe.reasoningEffort } : {},
                bypassFallback: !0
              });
              return Ne.ok && Ne.transport !== "fallback" && p((fe) => _r(fe, { type: "nexus_reply" })), Ne;
            },
            onSent: (xe) => n.remove(xe.id),
            onFailed: (xe, Ne) => n.markError(xe.id, Ne)
          }) === "failed") {
            let xe = !1;
            try {
              xe = y.hasLiveStream();
            } catch {
              xe = !1;
            }
            p(
              (Ne) => _r(Ne, { type: "transport_failure", liveStreamConnected: xe })
            );
          }
        } finally {
          C.current = !1, v();
        }
      }
    },
    [y, A, g, n, D]
  );
  V(() => {
    if (!(z === "online" || m)) {
      b.current = !1;
      return;
    }
    mu({
      pending: n.listForThread(D).length,
      streaming: w,
      presence: z,
      nexusReplyDelivered: m,
      flushAttempted: b.current
    }) && (b.current = !0, U("auto"));
  }, [U, m, z, n, a, w, D]);
  const q = oe(() => {
    b.current = !0, U("manual");
  }, [U]), K = oe(() => {
    const Z = n.cancelThread(D);
    if (!Z.length) {
      ha.warn("outgoing_queue_cancel_empty", { threadKey: D });
      return;
    }
    const ue = Z.map((pe) => pe.localTurnId).filter((pe) => !!pe);
    ue.length && y.discardLocalUnsentTurns(ue), r.current.record("cancelled", Z.length), v();
  }, [y, n, D]), se = oe(() => {
    r.current.record("enqueued"), v();
  }, []);
  return {
    queue: n,
    revision: a,
    queueCount: R.length,
    bannerText: $,
    // Holding for Nexus is the only reason to skip the host fallback.
    // A missing grant does not. The queue flush retries Nexus on its own.
    bypassFallback: M,
    presence: z,
    nexusReplyDelivered: m,
    threadKey: D,
    retry: q,
    cancel: K,
    noteNexusReply: P,
    noteTransportFailure: T,
    noteQueued: se
  };
}
function jr(e, t = Dt) {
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
  return V(() => e ? (r(t.getState(e)), t.subscribe((o) => {
    o.conversationId === e && r(t.getState(e));
  })) : void 0, [e, t]), n;
}
const gh = 4e3;
function Pt(e) {
  return !!e && typeof e == "object";
}
function yh(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (!Pt(n) || typeof n.token != "string" || !n.token) continue;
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
  if (!Pt(t) || typeof t.type != "string") return null;
  switch (t.type) {
    case "auth":
      if (typeof t.token != "string") return null;
      const n = yh(t.identities);
      return {
        type: "auth",
        token: t.token,
        identity: Pt(t.identity) ? t.identity : {},
        apiBaseUrl: typeof t.apiBaseUrl == "string" ? t.apiBaseUrl : void 0,
        ...n ? { identities: n } : {}
      };
    case "voiceCommand":
      return t.action !== "mute" && t.action !== "hangup" && t.action !== "expand" ? null : { type: "voiceCommand", action: t.action };
    case "theme":
      return { type: "theme", theme: Pt(t.theme) ? t.theme : {} };
    case "locale":
      return { type: "locale", locale: String(t.locale || "en") };
    case "route":
      return {
        type: "route",
        route: t.route === "scene" ? "scene" : "chat",
        params: Pt(t.params) ? t.params : void 0
      };
    case "appRoute":
      return {
        type: "appRoute",
        context: Pt(t.context) ? t.context : null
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
    if (!Pt(n)) continue;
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
  if (!Pt(e)) return null;
  const t = typeof e.name == "string" ? e.name.trim() : "";
  if (!t) return null;
  const n = Pt(e.parameters) ? e.parameters : null;
  return {
    name: t,
    description: typeof e.description == "string" ? e.description : void 0,
    ...n ? {
      parameters: {
        type: typeof n.type == "string" ? n.type : "object",
        properties: Pt(n.properties) ? n.properties : {},
        ...Array.isArray(n.required) ? { required: n.required.map(String) } : {}
      }
    } : {}
  };
}
function xh(e) {
  if (!Pt(e)) return null;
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
function Ah(e, t) {
  var a;
  const n = Sh(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function ko(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = Ah(n, e.message.contactId);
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
function Th(...e) {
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
  const [i, l] = I(!1), [c, d] = I(() => e ? Co(e) ? null : e : null);
  return V(() => {
    if (l(!1), !e) {
      d(null);
      return;
    }
    if (!Co(e)) {
      d(e);
      return;
    }
    let m = !1, p = null;
    return d(null), Yd(e, { assetId: t }).then((b) => {
      if (m) {
        URL.revokeObjectURL(b);
        return;
      }
      p = b, d(b);
    }).catch(() => {
      m || d(e);
    }), () => {
      m = !0, p && URL.revokeObjectURL(p);
    };
  }, [e, t]), !c || i ? /* @__PURE__ */ s(ut, { children: o }) : /* @__PURE__ */ s("img", { src: c, alt: n, className: r, style: a, onError: () => l(!0) });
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
    const p = m.id === r;
    return c ? /* @__PURE__ */ s("div", { role: "listitem", children: /* @__PURE__ */ s(
      c,
      {
        contact: m,
        active: p,
        onOpen: () => void d(m)
      }
    ) }, m.id) : /* @__PURE__ */ s(
      Uh,
      {
        contact: m,
        active: p,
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
        onContext: (b) => {
          b.preventDefault(), i == null || i(m.id);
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
  const r = bu(e.result), [a, o] = I(Date.now()), [i, l] = I(!1), [c, d] = I(null), [m, p] = I(!1);
  if (V(() => {
    if (!r || r.wakeUp) return;
    const N = window.setInterval(() => o(Date.now()), 250);
    return () => window.clearInterval(N);
  }, [r]), V(() => {
    !r || r.wakeUp || m || !t || go(r, a) && (p(!0), y());
  }, [r, a, t, m]), !zi(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ s("span", { children: "Check-back complete" }) });
  const b = vu(r, a), C = _u(r, a), v = go(r, a);
  async function y() {
    if (!(!t || i)) {
      l(!0), d(null);
      try {
        await n.triggerCheckBack(t);
      } catch (N) {
        xu(N) ? d(null) : d(N instanceof Error ? N.message : String(N));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: "Check-back" }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ s("div", { children: b && !v ? Iu(C / 1e3) : v ? "Due now" : "—" })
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
function zh({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, o] = I(!1), i = t ?? a, l = Cu(r);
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
  const r = wu(e.result), [a, o] = I(""), [i, l] = I(!1), [c, d] = I(!1), [m, p] = I(!1), [b, C] = I(null);
  if (!r) return null;
  const v = async () => {
    if (!(c || m)) {
      d(!0), C(null);
      try {
        const y = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: a.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!y.ok) {
          C(y.message || "Could not mark as not applicable");
          return;
        }
        p(!0), l(!1);
      } catch (y) {
        C(y instanceof Error ? y.message : String(y));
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
            y.key === "Enter" && v();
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
function No(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function Kh({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [o, i] = I(() => No(a));
  V(() => {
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
        onClick: () => i((p) => !p),
        children: [
          /* @__PURE__ */ s("strong", { children: d.name }),
          d.server ? /* @__PURE__ */ s("span", { className: "nexus-chat__tool-server", children: d.server }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat__tool-status", children: d.status }),
          /* @__PURE__ */ s("span", { className: "nexus-chat__tool-chev", "aria-hidden": "true", children: o ? "▾" : "▸" })
        ]
      }
    ),
    Su(e) ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(zh, { ...Au(e) }) }) : null,
    t ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(Vh, { run: e, chat: t, conversationId: n }) }) : null,
    c.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__media-strip", role: "list", children: c.map((p) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__media-thumb",
        title: p.label,
        onClick: () => r == null ? void 0 : r({
          id: p.fileId || `img-${p.index}-${p.imageUrl}`,
          name: p.label || `Image ${p.index}`,
          mimeType: "image/*",
          url: p.imageUrl
        }),
        children: /* @__PURE__ */ s("img", { src: p.imageUrl, alt: p.label })
      },
      `${p.index}-${p.imageUrl}`
    )) }) : null,
    d.files.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: d.files.map((p, b) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => r == null ? void 0 : r({
          id: p.fileId || `file-${p.label}-${b}`,
          name: p.label,
          mimeType: p.mimeType,
          url: p.presignedUrl,
          downloadUrl: p.presignedUrl
        }),
        children: p.label
      },
      `${p.fileId || p.label}-${b}`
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
  const [o, i] = I(!1), l = Hh({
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
  onCancelSpeak: p,
  onToggleAutoVoice: b,
  onOpenVoiceSettings: C,
  chunkHighlight: v = !0
}) {
  const y = G(null), N = jr(a ?? null), g = G(!0), A = G(a ?? null), _ = G(null), w = G(!1);
  if (Wi(() => {
    const k = y.current;
    if (!k) return;
    const j = A.current !== (a ?? null);
    A.current = a ?? null;
    const z = _.current;
    if (!j && z) {
      const D = k.scrollHeight - z.height;
      D > 0 && (k.scrollTop += D), _.current = null, g.current = !1;
      return;
    }
    (j || g.current) && (k.scrollTop = k.scrollHeight, g.current = !0);
  }, [e, t, a]), V(() => {
    l || (w.current = !1);
  }, [l]), V(() => {
    if (!y.current || !t || !g.current) return;
    let j = 0;
    const z = () => {
      y.current && g.current && (y.current.scrollTop = y.current.scrollHeight, j = requestAnimationFrame(z));
    };
    return j = requestAnimationFrame(z), () => cancelAnimationFrame(j);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const S = () => {
    if (!c || !i || l || w.current) return;
    const k = y.current;
    w.current = !0, _.current = k ? { count: e.length, height: k.scrollHeight } : null, c();
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: y,
      className: "nexus-chat__thread",
      role: "log",
      "aria-live": "polite",
      onScroll: () => {
        const k = y.current;
        k && (g.current = k.scrollHeight - k.scrollTop - k.clientHeight <= Yh, k.scrollTop <= Jh && S());
      },
      children: [
        l ? /* @__PURE__ */ s("div", { className: "nexus-chat__load-older", style: { textAlign: "center", fontSize: 11, color: "var(--nx-chat-muted)" }, children: "Loading older messages…" }) : i && c ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__load-older nexus-chat__chip nexus-chat__chip--clickable",
            onClick: S,
            children: "Load older messages"
          }
        ) : null,
        e.map((k) => {
          var R;
          const j = k.role === "user", z = !j && t && k === e[e.length - 1] && !((R = k.text) != null && R.trim()), D = Tu(k), f = Mu(k), M = k.id === d;
          return /* @__PURE__ */ u(
            "div",
            {
              "data-turn-id": k.id,
              className: `nexus-chat__turn nexus-chat__turn--${j ? "user" : "assistant"}${z ? " nexus-chat__turn--streaming" : ""}${D ? " nexus-chat__turn--voice" : ""}${f ? " nexus-chat__turn--chat-only" : ""}${M ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": D ? "voice" : f ? "chat_only" : void 0,
              style: M ? { position: "relative" } : void 0,
              children: [
                M ? /* @__PURE__ */ u("div", { className: "nexus-chat__speaking-controls", children: [
                  /* @__PURE__ */ s("button", { type: "button", onClick: p, title: "Stop speaking", "aria-label": "Stop speaking", children: "⏹" }),
                  /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      onClick: b,
                      title: m ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-label": m ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-pressed": m ? "true" : "false",
                      children: m ? "🔊" : "🔇"
                    }
                  ),
                  C ? /* @__PURE__ */ s("button", { type: "button", onClick: C, title: "Voice settings", "aria-label": "Voice settings", children: "⚙️" }) : null
                ] }) : null,
                k.senderName || D ? /* @__PURE__ */ u("div", { style: { fontSize: 11, color: "var(--nx-chat-muted)", marginBottom: 4 }, children: [
                  D ? /* @__PURE__ */ s("span", { title: "Spoken in a call", children: "🎙 " }) : null,
                  k.senderName
                ] }) : null,
                f ? /* @__PURE__ */ s(
                  "div",
                  {
                    className: "nexus-chat__posted-from-voice",
                    style: { fontSize: 10, fontStyle: "italic", color: "var(--nx-chat-muted)", marginBottom: 2 },
                    children: "posted from voice"
                  }
                ) : null,
                k.pending ? /* @__PURE__ */ s("div", { style: { fontSize: 11, fontStyle: "italic", color: "var(--nx-chat-muted)", marginTop: 2 }, children: "transcribing…" }) : null,
                k.compaction ? /* @__PURE__ */ u("div", { className: "nexus-chat__compaction", children: [
                  "Compacted",
                  k.compaction.beforeTokens != null || k.compaction.afterTokens != null ? ` · ${k.compaction.beforeTokens ?? "?"} → ${k.compaction.afterTokens ?? "?"} tok` : "",
                  k.compaction.summary ? ` — ${k.compaction.summary}` : ""
                ] }) : null,
                k.text ? /* @__PURE__ */ s(
                  "div",
                  {
                    className: Bh,
                    dangerouslySetInnerHTML: { __html: Oh(k.text) }
                  }
                ) : null,
                (k.attachments || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: (k.attachments || []).map(($, P) => {
                  const T = Qh($, P);
                  return /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__chip nexus-chat__chip--clickable",
                      onClick: () => o == null ? void 0 : o(T),
                      children: T.name
                    },
                    `${k.id}-att-${P}`
                  );
                }) }) : null,
                (k.cards || []).map(($, P) => /* @__PURE__ */ u("article", { className: "nexus-chat__fallback-card", "data-nexus-card": $.kind || "card", children: [
                  $.title ? /* @__PURE__ */ s("strong", { children: $.title }) : null,
                  $.body ? /* @__PURE__ */ s("p", { children: $.body }) : null
                ] }, $.id || `${k.id}-card-${P}`)),
                /* @__PURE__ */ s(
                  Gh,
                  {
                    runs: k.toolEvents || [],
                    streaming: !!(t && k === e[e.length - 1] && !j),
                    chat: r,
                    conversationId: a,
                    onOpenFile: o
                  }
                ),
                M && v && N.chunk ? /* @__PURE__ */ s("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
                  length: Math.max(N.chunk.total, N.chunk.index + 1)
                }).map(($, P) => /* @__PURE__ */ s(
                  "span",
                  {
                    className: `nexus-chat__chunk-dot${P < N.chunk.index ? " is-done" : P === N.chunk.index ? " is-playing" : " is-queued"}`
                  },
                  P
                )) }) : null,
                k.deliveryStatus === "failed" && k.deliveryError ? /* @__PURE__ */ u("div", { style: { color: "#e55353", fontSize: 12, marginTop: 6 }, children: [
                  "Send failed: ",
                  k.deliveryError.message
                ] }) : null
              ]
            },
            k.id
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
function Ao(e) {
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
function To(e, t, n) {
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
  var l, c, d, m, p, b, C;
  const n = df(e), r = !!(t != null && t.callSid && t.status && !il.has(t.status)), a = n == null ? void 0 : n.dialIn, o = ((l = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : l.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, i = ((d = a == null ? void 0 : a.accessCode) == null ? void 0 : d.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((m = n == null ? void 0 : n.toMasked) == null ? void 0 : m.trim()) || null,
    dialIn: o || i ? { phone: o, accessCode: i } : null,
    error: n ? ((p = n.errorMessage) == null ? void 0 : p.trim()) || ((b = t == null ? void 0 : t.errorMessage) == null ? void 0 : b.trim()) || null : ((C = t == null ? void 0 : t.errorMessage) == null ? void 0 : C.trim()) || hf(e)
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
      for (let p = 0; p < c.length; p++) {
        const b = (m = (d = c[p]) == null ? void 0 : d[0]) == null ? void 0 : m.transcript;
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
  const d = new Promise((v, y) => {
    l = v, c = y;
  });
  let m = !1, p = !1;
  const b = (v) => {
    m || (m = !0, r(), v ? c(v) : l(new Blob(o, { type: n.mimeType || a })));
  };
  n.ondataavailable = (v) => {
    v.data.size && o.push(v.data), e.onChunk && v.data.size && v.data.arrayBuffer().then((y) => {
      var N;
      return (N = e.onChunk) == null ? void 0 : N.call(e, y);
    }).catch(() => {
    });
  }, n.onerror = () => b(new Error("Recording failed.")), n.onstop = () => b();
  const C = () => {
    if (!(p || m))
      if (p = !0, n.state !== "inactive")
        try {
          n.stop();
        } catch {
          b();
        }
      else
        b();
  };
  return {
    stop: () => (C(), d),
    cancel: C,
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
function If({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...Ct(t, e), children: /* @__PURE__ */ s("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function ul({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...Ct(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ s("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ s("path", { d: "M12 18v3.5" })
  ] });
}
function dl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...Ct(t, e), children: /* @__PURE__ */ s("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function Ea({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...Ct(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ s("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ s("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function hl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...Ct(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ s("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function Ro({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...Ct(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M12 20V4" }),
    /* @__PURE__ */ s("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function Cf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...Ct(t, e), children: /* @__PURE__ */ s("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function wf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...Ct(t, e), children: /* @__PURE__ */ s("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function kf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...Ct(t, e), children: /* @__PURE__ */ s("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function Nf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...Ct(t, e), children: /* @__PURE__ */ s("path", { d: "M12 5v14M5 12h14" }) });
}
function Sf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...Ct(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ s("path", { d: "m16 16 4 4" })
  ] });
}
function Af({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...Ct(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function Tf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...Ct(t, e), children: [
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
function Tr(e) {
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
  const l = (v) => v ?? "__default__", c = (v) => {
    const y = { ...a, ...v };
    y.speaking === a.speaking && y.text === a.text && y.turnId === a.turnId && y.agentId === a.agentId && y.audioUrl === a.audioUrl && Pf(y.chunk, a.chunk) || (a = y, r.forEach((N) => {
      try {
        N(a);
      } catch {
      }
    }));
  };
  function d(v) {
    const y = l(v);
    let N = t.get(y);
    return N || (N = e.createController(v), t.set(y, N)), N;
  }
  function m(v, y) {
    return v.chunk ? { ...v.chunk, status: y } : null;
  }
  async function p() {
    var v, y;
    if (!o) {
      o = !0;
      try {
        for (; n.length > 0 && !i; ) {
          const N = n.shift();
          c({
            speaking: !0,
            text: N.text,
            turnId: N.turnId,
            agentId: N.agentId,
            chunk: m(N, "playing")
          });
          try {
            const g = d(N.agentId);
            if (N.prepared && typeof g.playPrepared == "function") {
              const A = await N.prepared;
              A ? (c({ audioUrl: A.audioUrl }), await g.playPrepared(A.audioUrl)) : (await g.speak(N.text, { forceRecreate: !0 }), c({ audioUrl: ((v = g.getState) == null ? void 0 : v.call(g).audioUrl) ?? null }));
            } else
              await g.speak(N.text, { forceRecreate: !0 }), c({ audioUrl: ((y = g.getState) == null ? void 0 : y.call(g).audioUrl) ?? null });
          } catch (g) {
            console.warn("[chat] auto-speak chunk failed", g);
          }
          N.chunk && c({ chunk: m(N, "done") });
        }
      } finally {
        o = !1, n.length === 0 && c({ ...fa });
      }
    }
  }
  const b = () => {
    for (const v of t.values())
      try {
        v.cancel();
      } catch {
      }
  }, C = () => {
    var v;
    for (const y of n)
      try {
        (v = y.prepareAbort) == null || v.abort();
      } catch {
      }
  };
  return {
    speak(v, y, N = null, g = null) {
      var k;
      const A = String(v || "").trim();
      if (!A) return;
      i = !1;
      const _ = l(y);
      if (!(!!N && n.some((j) => l(j.agentId) === _ && j.turnId === N))) {
        for (let j = n.length - 1; j >= 0; j -= 1)
          if (l(n[j].agentId) === _) {
            try {
              (k = n[j].prepareAbort) == null || k.abort();
            } catch {
            }
            n.splice(j, 1);
          }
      }
      const S = { text: A, agentId: y, turnId: N, chunk: g };
      if (e.parallel !== !1) {
        const j = d(y);
        if (typeof j.prepare == "function") {
          const z = typeof AbortController < "u" ? new AbortController() : void 0;
          S.prepareAbort = z, S.prepared = j.prepare(A, { signal: z == null ? void 0 : z.signal }).catch(() => null);
        }
      }
      n.push(S), p();
    },
    interrupt() {
      var y;
      const v = Mf(((y = e.getInterruptPolicy) == null ? void 0 : y.call(e)) ?? "skip_current");
      Ef(v) && (b(), Rf(v) && (C(), n.length = 0));
    },
    cancel() {
      i = !0, C(), n.length = 0, b(), c({ ...fa });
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
    store: p = Dt
  } = e, b = G(r);
  b.current = r;
  const C = G(a);
  C.current = a;
  const v = G(n);
  v.current = n;
  const y = G(t);
  y.current = t;
  const N = G(d);
  N.current = d;
  const g = G(null);
  g.current === null && (g.current = Lf({
    createController: (M) => b.current(M),
    getInterruptPolicy: () => {
      var M;
      return ((M = C.current) == null ? void 0 : M.call(C)) ?? "skip_current";
    },
    parallel: N.current.parallel
  }));
  const A = g.current, [_, w] = I(() => A.getState());
  V(() => A.subscribe((R) => {
    w(R);
    const $ = y.current;
    $ && (R.speaking && R.text ? p.speakingStart($, R.turnId ?? "", R.text, {
      agentId: R.agentId,
      source: "auto",
      chunk: R.chunk,
      audioUrl: R.audioUrl
    }) : p.speakingEnd($, { source: "auto" }), R.chunk && p.chunkProgress($, R.chunk, R.audioUrl));
  }), [A, p]), V(() => t ? p.subscribe((R) => {
    if (R.conversationId === t) {
      if (R.type === "cancel-speech") {
        A.cancel();
        return;
      }
      R.type === "auto-voice-toggle" && !R.enabled && A.cancel();
    }
  }) : void 0, [t, A, p]), V(() => {
    l || A.cancel();
  }, [l, A]);
  const S = G(/* @__PURE__ */ new Map()), k = G(/* @__PURE__ */ new Map());
  V(() => {
    var Z;
    if (!l || !c) return;
    const M = o[o.length - 1];
    if (!M || M.role !== "assistant" || !((Z = M.text) != null && Z.trim())) return;
    const R = M.text.trim(), $ = gl(M), P = y.current, T = Uf(R);
    if (!i && P && p.isSpoken(P, T)) return;
    const U = o.lastIndexOf(M), q = [...o.slice(0, U)].reverse().find((ue) => ue.role === "user");
    if (P && q && !p.isLocalUserTurn(P, Pu(q.text || ""))) {
      p.markSpoken(P, T);
      return;
    }
    if (P && p.isStandby(m)) {
      p.markSpoken(P, T);
      return;
    }
    let K = S.current.get($) ?? 0;
    const se = Lu(R, N.current).length;
    let X = k.current.get($) ?? 0;
    for (; ; ) {
      const ue = Uu(R, K, i, N.current);
      if (!ue) break;
      K = ue.to, S.current.set($, K);
      const pe = X;
      if (X += 1, k.current.set($, X), ue.skip) {
        P && p.chunkProgress(P, {
          index: pe,
          total: se,
          from: ue.from,
          to: ue.to,
          status: "done"
        });
        continue;
      }
      A.speak(ue.text, v.current, M.id ?? null, {
        index: pe,
        total: se,
        from: ue.from,
        to: ue.to
      });
    }
    !i && K >= R.length && P && p.markSpoken(P, T);
  }, [l, c, i, o, A, p, m]);
  const [j, z] = I(() => l && p.isStandby(m));
  V(() => {
    var T;
    const M = () => z(l && p.isStandby(m));
    M();
    const R = p.getLastLocalActivityAt();
    if (R == null) return;
    const $ = Math.max(0, R + m - Date.now()), P = setTimeout(M, $ + 1e3);
    return (T = P.unref) == null || T.call(P), () => clearTimeout(P);
  }, [p, m, o, i, l]);
  const D = oe(() => {
    A.cancel();
  }, [A]), f = oe(() => {
    A.interrupt();
  }, [A]);
  return {
    queue: A,
    speaking: _.speaking,
    speakingText: _.text,
    speakingTurnId: _.turnId,
    cancel: D,
    interrupt: f,
    standby: j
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
  const [p, b] = I(null), [C, v] = I([]), [y, N] = I([]), [g, A] = I(!1), [_, w] = I(null), [S, k] = I(""), [j, z] = I(""), [D, f] = I(!1), [M, R] = I(!1), [$, P] = I(null), [T, U] = I(null), q = G(null), K = oe(() => {
    const ne = q.current;
    if (ne) {
      try {
        ne.pause(), ne.src = "";
      } catch {
      }
      q.current = null;
    }
  }, []);
  V(() => {
    if (!e) return;
    let ne = !1;
    return A(!0), w(null), P(null), U(null), (async () => {
      try {
        const [Se, Ce] = await Promise.all([
          r ? $u(n, { agentId: r, virtualAgentId: a }).catch(() => null) : Promise.resolve(null),
          Vi(n, "tts").catch(() => [])
        ]);
        if (ne) return;
        b(Se), v(Ce), k((Se == null ? void 0 : Se.ttsModelId) ?? ""), z((Se == null ? void 0 : Se.ttsVoicePreset) ?? "");
      } catch (Se) {
        ne || w(Cr(Se) || "Could not load voice settings.");
      } finally {
        ne || A(!1);
      }
    })(), () => {
      ne = !0;
    };
  }, [e, n, r, a]), V(() => {
    if (!e) return;
    const ne = S || (p == null ? void 0 : p.effectiveTtsModelId) || i || "";
    if (!n || !ne) {
      N([]);
      return;
    }
    let Se = !1;
    return Bu(n, { modelId: ne }).then((Ce) => {
      Se || N(Ce.voices);
    }).catch(() => {
      Se || N([]);
    }), () => {
      Se = !0;
    };
  }, [e, n, S, p == null ? void 0 : p.effectiveTtsModelId, i]), V(() => K, [K, S]);
  const se = (p == null ? void 0 : p.canAdjust) !== !1 && !!r, X = !!(p != null && p.ttsModelId), Z = me(
    () => {
      var ne;
      return S || (p == null ? void 0 : p.effectiveTtsModelId) || i || ((ne = C.find((Se) => Se.runnable !== !1)) == null ? void 0 : ne.id) || "";
    },
    [S, p == null ? void 0 : p.effectiveTtsModelId, i, C]
  ), ue = me(
    () => j || (S ? "" : p == null ? void 0 : p.effectiveVoicePreset) || (S ? "" : l) || "",
    [j, S, p == null ? void 0 : p.effectiveVoicePreset, l]
  ), pe = me(() => {
    const ne = y.map((Ce) => ({ id: Ce.id, title: Ce.title || Ce.id })), Se = j.trim();
    return Se && !ne.some((Ce) => Ce.id === Se) && ne.unshift({ id: Se, title: `${Se} (custom)` }), ne;
  }, [y, j]), xe = oe(async () => {
    if (!(!n || !r)) {
      f(!0), P(null), U(null);
      try {
        const ne = S ? await Du(n, {
          agentId: r,
          ttsModelId: S,
          ttsVoicePreset: j.trim() || null,
          virtualAgentId: a
        }) : await bo(n, { agentId: r, virtualAgentId: a });
        b(ne), k((ne == null ? void 0 : ne.ttsModelId) ?? ""), z((ne == null ? void 0 : ne.ttsVoicePreset) ?? ""), U(S ? "Voice saved." : "Reset to the agent default."), m == null || m();
      } catch (ne) {
        P(Cr(ne) || "Could not save voice settings.");
      } finally {
        f(!1);
      }
    }
  }, [n, r, a, S, j, m]), Ne = oe(async () => {
    if (!(!n || !r)) {
      f(!0), P(null), U(null);
      try {
        const ne = await bo(n, { agentId: r, virtualAgentId: a });
        b(ne), k(""), z(""), U("Reset to the agent default."), m == null || m();
      } catch (ne) {
        P(Cr(ne) || "Could not reset voice settings.");
      } finally {
        f(!1);
      }
    }
  }, [n, r, a, m]), fe = oe(async () => {
    if (!(!n || !Z)) {
      K(), R(!0), P(null), U(null);
      try {
        const ne = await Ou(
          n,
          {
            model: Z,
            text: $f,
            voice: ue || void 0,
            voiceSampleRef: S ? void 0 : c ?? void 0,
            voiceSampleTranscript: S ? void 0 : d ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!ne.ok) {
          P(ne.errorMessage || "The voice test failed.");
          return;
        }
        q.current = await ju(ne.audioUrl);
      } catch (ne) {
        P(Cr(ne) || "The voice test failed.");
      } finally {
        R(!1);
      }
    }
  }, [
    n,
    Z,
    ue,
    S,
    c,
    d,
    K
  ]);
  if (!e) return null;
  const ce = C.find((ne) => ne.id === Z) ?? null, dt = (ce == null ? void 0 : ce.displayName) || Z || "—";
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
        g ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading voice settings…" }) : null,
        _ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: _ }) : null,
        g ? null : /* @__PURE__ */ u(ut, { children: [
          /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: X ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              dt,
              ue ? ` · ${ue}` : ""
            ] }),
            !X && (p != null && p.effectiveTtsModelId) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
            !(p != null && p.effectiveTtsModelId) && !i ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "No model pinned; the subscription's first TTS model is used." }) : null
          ] }),
          se ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Override for this agent" }),
            /* @__PURE__ */ u("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ s("span", { children: "Model" }),
              /* @__PURE__ */ u(
                "select",
                {
                  className: "nexus-chat__select",
                  value: S,
                  disabled: D || !n,
                  onChange: (ne) => {
                    k(ne.target.value), z("");
                  },
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Use agent default" }),
                    C.map((ne) => /* @__PURE__ */ s("option", { value: ne.id, children: ne.displayName || ne.id }, ne.id))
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
                  disabled: D || !n || !Z,
                  onChange: (ne) => z(ne.target.value),
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Model default" }),
                    pe.map((ne) => /* @__PURE__ */ s("option", { value: ne.id, children: ne.title }, ne.id))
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
                  disabled: D || !n,
                  onClick: () => void xe(),
                  children: D ? "Saving…" : "Save"
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: D || !n || !X,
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
              disabled: M || !n || !Z,
              onClick: () => void fe(),
              children: M ? "Testing…" : "Test voice"
            }
          ) }),
          $ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: $ }) : null,
          T ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: T }) : null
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
  onFlushQueue: p,
  onCancelQueue: b,
  onQueued: C,
  onNexusReply: v,
  onTransportFailure: y,
  modelOverride: N,
  reasoningEffort: g = null,
  reasoningLevels: A = null,
  onReasoningEffort: _,
  autoVoice: w = !1,
  onToggleAutoVoice: S,
  autoSpeak: k = !0,
  ttsEnabled: j = !0,
  idleTimeoutMs: z,
  speakFallback: D = null,
  chunkingConfig: f,
  voiceInterruptPolicy: M = "skip_current",
  textScaleDelta: R = 0,
  onTextScaleDelta: $,
  dictationEnabled: P = !0,
  dictationMethod: T = "phone",
  sttModelId: U = null,
  sttLive: q = !1,
  grantMissing: K = !1,
  dictationNote: se = null,
  commandClient: X,
  onOpenFile: Z,
  callsEnabled: ue = !0,
  onRegisterDraftSetter: pe
}) {
  var F, ae, kt;
  const [xe, Ne] = I(""), [fe, ce] = I([]), [dt, ne] = I(null), [Se, Ce] = I(null), [He, Fe] = I("idle"), We = G(null), Te = G(null), ht = G(null), ze = G({
    agentId: null,
    virtualEmployeeId: null
  }), Lt = G(M);
  Lt.current = M;
  const jt = G(null), ye = G(null), Ve = G(null);
  V(() => {
    if (pe)
      return pe((B) => {
        Ne((Y) => rl(Y, B));
      }), () => pe(null);
  }, [pe]), V(() => {
    const B = ht.current;
    B && (B.style.height = "auto", B.style.height = `${Math.min(B.scrollHeight, 160)}px`);
  }, [xe]);
  const At = me(() => {
    if (dt == null) return [];
    const B = dt.toLowerCase();
    return t.filter((Y) => Y.name.toLowerCase().includes(B)).slice(0, 8);
  }, [t, dt]), Tt = (B) => {
    const Y = B.match(/@([^\s@[]*)$/);
    ne(Y ? Y[1] : null);
  }, ft = oe(async (B = !1) => {
    var Ge;
    const Y = xe.trim();
    if (!Y && !fe.length) return;
    const ve = Fu(Y).cleanText || Y, ee = (it, vt, nt) => {
      i.enqueue({
        threadKey: l,
        text: ve,
        attachmentRefs: fe,
        modelOverride: N || void 0,
        reasoningEffort: g,
        localTurnId: nt,
        hold: it,
        ...vt ? { lastError: vt } : {}
      }) && (nt && e.discardLocalUnsentTurns([nt]), Ne(""), ce([]), C == null || C());
    };
    if (a && !B) {
      ee("streaming");
      return;
    }
    let O;
    try {
      w && ((Ge = jt.current) == null || Ge.interrupt()), O = await e.sendMessage(ve, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: fe.length ? fe : void 0,
        ...N ? { modelOverride: N } : {},
        ...g ? { reasoningEffort: g } : {},
        ...m ? { bypassFallback: !0 } : {},
        ...w ? { voiceMode: !0 } : {},
        ...B ? { deliveryMode: "steer" } : {}
      });
    } catch (it) {
      O = { ok: !1, code: "exception", message: it instanceof Error ? it.message : "Nexus could not be reached. Try again shortly." };
    }
    if (O.ok) {
      Ne(""), ce([]), O.transport !== "fallback" && (v == null || v());
      return;
    }
    if (!qu({ code: O.code, message: O.message })) return;
    const tt = O.localTurnId || Hu(e.getState().turns);
    ee("unreachable", O.message, tt), y == null || y();
  }, [
    m,
    e,
    r,
    n,
    N,
    v,
    C,
    y,
    fe,
    g,
    i,
    a,
    xe,
    l
  ]), Ze = async (B) => {
    if (!(B != null && B.length)) return;
    Ce(null);
    const Y = Gu("conversation", {
      conversationId: n || void 0
    }), te = [];
    for (const ve of Array.from(B))
      try {
        const ee = await e.uploadAttachment(ve, Y);
        ee != null && ee.descriptor && te.push(ee.descriptor);
      } catch (ee) {
        Ce(ee instanceof Error ? ee.message : String(ee));
      }
    ce((ve) => [...ve, ...te]), We.current && (We.current.value = "");
  }, Ut = (B) => {
    const Y = `@[${B.name}](${B.id}) `;
    Ne((te) => te.replace(/@([^\s@[]*)$/, Y)), ne(null);
  }, Ke = oe((B) => {
    const Y = B.trim();
    Y && Ne((te) => te ? `${te} ${Y}` : Y);
  }, []), bt = oe(async () => {
    if (!ye.current) {
      if (K) {
        Ce("Sign in with Nexus to chat.");
        return;
      }
      Ve.current = null, Ce(null), Fe("recording");
      try {
        if (T === "phone" && (Ma() || ll()))
          if (Ma()) {
            const Y = pf(typeof navigator < "u" ? navigator.language : "en-US");
            ye.current = {
              cancel: () => Y.abort(),
              finish: async (te) => {
                if (!te) {
                  Y.abort();
                  return;
                }
                const ve = Y.stop();
                Ke(ve);
                const ee = ca({
                  liveText: ve,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: Y.error()
                });
                if (ee.action === "fail") throw new Wt(ee.code);
              }
            };
          } else {
            const Y = `stt_${Date.now()}`, te = gf(Y);
            te.catch((ve) => {
              console.warn("anx.chat.dictation native speech ended", ve);
            }), ye.current = {
              cancel: () => Eo(Y),
              finish: async (ve) => {
                if (!ve) {
                  Eo(Y);
                  return;
                }
                yf(Y);
                const ee = await te;
                Ke(ee);
                const O = ca({
                  liveText: ee,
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
          if (T === "phone")
            throw new Wt("speech-unavailable", { message: se });
          {
            let Y = "", te = null;
            if (q && X && U && T !== "direct") {
              const ee = await Wu(X, { modelId: U }), O = Array.isArray(ee.endpoints) ? ee.endpoints[0] : null;
              ee.token && O && (te = zu({
                wsUrl: O,
                token: ee.token,
                modelId: ee.modelId || U,
                onPartial: (tt) => {
                  Y = tt;
                },
                onFinal: (tt) => {
                  Y = `${Y} ${tt}`.trim();
                }
              }));
            }
            const ve = await _f({
              onChunk: te ? (ee) => te == null ? void 0 : te.send(ee) : void 0
            });
            ye.current = {
              cancel: () => {
                ve.cancel(), te == null || te.close();
              },
              finish: async (ee) => {
                var vt;
                if (!ee) {
                  ve.cancel(), te == null || te.close();
                  return;
                }
                const O = ve.elapsedMs(), tt = await ve.stop();
                te == null || te.close();
                const Ge = ca({
                  liveText: Y,
                  blobBytes: tt.size,
                  captureMs: O,
                  rail: T === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(X && U)
                });
                if (Ge.action === "fail")
                  throw new Wt(
                    Ge.code,
                    Ge.code === "no-speech-model" ? { message: se } : {}
                  );
                if (Ge.action === "insert") {
                  Ke(Ge.text);
                  return;
                }
                if (Ge.action === "send-audio") {
                  const nt = await xf(tt, "voice-message.webm"), mt = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [nt],
                    ...N ? { modelOverride: N } : {},
                    ...g ? { reasoningEffort: g } : {},
                    bypassFallback: !0
                  });
                  if (!mt.ok) throw new Error(mt.message || "Could not send the recording.");
                  return;
                }
                Fe("working");
                let it;
                try {
                  it = await Vu(X, {
                    modelId: U,
                    audioBlob: tt
                  });
                } catch (nt) {
                  const mt = Lo(nt);
                  throw console.warn("anx.chat.dictation transcribe failed", mt), new Wt(Ku(nt));
                }
                if (!((vt = it.text) != null && vt.trim())) throw new Wt("no-transcript");
                Ke(it.text);
              }
            };
          }
        }
        const B = Ve.current;
        if (B && ye.current) {
          const Y = ye.current;
          ye.current = null, await Y.finish(B === "commit"), Fe("idle");
        }
      } catch (B) {
        ye.current = null, Fe("idle");
        const Y = Lo(B) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", Y), Ce(Y);
      }
    }
  }, [
    Ke,
    e,
    X,
    r,
    n,
    T,
    se,
    K,
    N,
    g,
    q,
    U
  ]), qe = oe(async (B) => {
    const Y = ye.current;
    if (ye.current = null, !Y) {
      Ve.current = B ? "commit" : "cancel", Fe("idle");
      return;
    }
    Fe(B ? "working" : "idle");
    try {
      await Y.finish(B);
    } catch (te) {
      const ve = te instanceof Error ? te.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", ve), Ce(ve);
    } finally {
      Fe("idle");
    }
  }, []), H = (B) => {
    if (B.button === 0) {
      B.preventDefault();
      try {
        B.currentTarget.setPointerCapture(B.pointerId);
      } catch {
      }
      bt();
    }
  }, be = (B) => {
    if (He !== "recording" && He !== "cancel") return;
    const Y = B.currentTarget.getBoundingClientRect(), te = To(Y, B.clientX, B.clientY);
    Fe(te ? "cancel" : "recording");
  }, _e = (B) => {
    const Y = B.currentTarget.getBoundingClientRect(), te = To(Y, B.clientX, B.clientY);
    qe(sf({ leftTarget: te }) === "commit");
  }, he = el(e), [$e, Be] = I(!1), [we, De] = I(!1), Me = ff(he.calls, e.getVoiceSurface()), Oe = Mo(t, r);
  ze.current = {
    agentId: (Oe == null ? void 0 : Oe.agentId) ?? r ?? null,
    virtualEmployeeId: (Oe == null ? void 0 : Oe.virtualEmployeeId) ?? null
  };
  const nn = G(D);
  nn.current = D;
  const Mt = yl({
    conversationId: n ?? null,
    agentId: (Oe == null ? void 0 : Oe.agentId) ?? r ?? null,
    createController: (B) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const Y = ze.current, te = nn.current;
      return e.createSpeakTurn({
        agentId: B,
        virtualAgentId: (Y == null ? void 0 : Y.virtualEmployeeId) ?? null,
        fallbackModelId: (te == null ? void 0 : te.modelId) ?? null,
        fallbackVoiceId: (te == null ? void 0 : te.voiceId) ?? null,
        fallbackVoiceSampleRef: (te == null ? void 0 : te.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (te == null ? void 0 : te.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => Lt.current,
    turns: he.turns,
    streaming: !!a,
    autoVoice: w,
    enabled: k,
    idleTimeoutMs: z,
    chunkingConfig: f
  });
  jt.current = Mt;
  const et = oe(
    async (B) => {
      if (Be(!1), !ue) return;
      const Y = Mo(t, r);
      if (!Y) {
        const te = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), Ce(te);
        return;
      }
      Ce(null);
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
        console.warn("anx.chat.call start failed", { mode: B, message: ve }), Ce(ve);
      }
    },
    [ue, e, r, t, n]
  ), Le = oe(async () => {
    Be(!1);
    const B = Me.agentId, Y = Me.callSid;
    if (!(!B || !Y)) {
      Ce(null);
      try {
        await e.endCall({ agentId: B, callSid: Y });
      } catch (te) {
        const ve = te instanceof Error ? te.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: ve }), Ce(ve);
      }
    }
  }, [Me.agentId, Me.callSid, e]), ge = {
    attachments: {
      pending: fe.map((B, Y) => ({ name: uf(B, Y) })),
      pick: () => {
        var B;
        return (B = We.current) == null ? void 0 : B.click();
      },
      remove: (B) => ce((Y) => Y.filter((te, ve) => ve !== B))
    },
    dictation: {
      phase: He,
      note: se,
      onPointerDown: H,
      onPointerMove: be,
      onPointerUp: _e,
      onPointerCancel: () => void qe(!1)
    },
    call: {
      supported: !!(ue && Oe),
      active: Me.active,
      status: Me.status,
      toMasked: Me.toMasked,
      dialIn: Me.dialIn,
      start: et,
      end: Le
    },
    error: Se || Me.error
  }, ot = d > 0 ? /* @__PURE__ */ u("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ s("span", { children: c || `${d} queued message${d > 1 ? "s" : ""}` }),
    /* @__PURE__ */ u("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => p == null ? void 0 : p(), children: "Retry" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => b == null ? void 0 : b(), children: "Cancel" })
    ] })
  ] }) : null, $t = /* @__PURE__ */ s(
    "input",
    {
      ref: We,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (B) => void Ze(B.target.files)
    }
  );
  if (o != null && o.composer) {
    const B = o.composer;
    return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
      ot,
      /* @__PURE__ */ s(
        B,
        {
          chat: e,
          text: xe,
          setText: Ne,
          send: ft,
          streaming: a,
          controls: ge
        }
      ),
      $t
    ] });
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
    ot,
    fe.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: fe.map((B, Y) => {
      const te = B.filename || "attachment", ve = B.kind === "entity" ? B.previewUrl || B.url || B.downloadUrl || null : B.kind === "inline" ? `data:${B.mimeType};base64,${B.dataBase64}` : null;
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => Z == null ? void 0 : Z({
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
      He === "recording" || He === "cancel" ? /* @__PURE__ */ s("div", { className: "nexus-chat__record", role: "status", children: He === "cancel" ? "Release to cancel" : "Recording… release to insert, slide off to cancel" }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat__composer-box", children: [
        /* @__PURE__ */ s(
          "textarea",
          {
            ref: ht,
            className: "nexus-chat__input",
            value: xe,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (B) => {
              Ne(B.target.value), Tt(B.target.value);
            },
            onKeyDown: (B) => {
              B.key === "Enter" && !B.shiftKey && (B.preventDefault(), ft(B.metaKey || B.ctrlKey));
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
            P ? /* @__PURE__ */ s(
              "button",
              {
                ref: Te,
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__hold${He === "recording" ? " nexus-chat__hold--recording" : ""}${He === "cancel" ? " nexus-chat__hold--cancel" : ""}`,
                "aria-label": "Hold to talk",
                title: He === "recording" ? "Recording… release to insert" : "Hold to talk",
                disabled: He === "working",
                onPointerDown: H,
                onPointerMove: be,
                onPointerUp: _e,
                onPointerCancel: () => void qe(!1),
                onContextMenu: (B) => B.preventDefault(),
                children: /* @__PURE__ */ s(ul, {})
              }
            ) : null,
            ue ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${Me.active ? " is-on" : ""}`,
                "aria-label": Me.active ? "End call" : "Call",
                title: Me.active ? "End call" : "Call",
                "aria-expanded": $e,
                disabled: !ge.call.supported && !Me.active,
                onClick: () => {
                  if (Me.active) {
                    Le();
                    return;
                  }
                  Be((B) => !B);
                },
                children: /* @__PURE__ */ s(dl, {})
              }
            ) : null,
            j ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${w ? " is-on" : ""}${Mt.speaking ? " is-speaking" : ""}${w && Mt.standby ? " is-standby" : ""}`,
                "aria-pressed": w ? "true" : "false",
                "aria-label": `Auto voice: ${w ? "on" : "off"}`,
                title: w ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  w && Mt.cancel(), S == null || S();
                },
                children: [
                  /* @__PURE__ */ s(Ea, {}),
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
                onClick: () => De(!0),
                children: /* @__PURE__ */ s(hl, {})
              }
            ) : null,
            $ ? /* @__PURE__ */ u(ut, { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
                  "aria-label": "Decrease chat text size",
                  title: "Decrease chat text size",
                  onClick: () => $(Math.max(-2, R - 1)),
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
                  onClick: () => $(Math.min(3, R + 1)),
                  children: "+A"
                }
              )
            ] }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__composer-bar-right", children: [
            A && A.length && _ ? /* @__PURE__ */ s(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: g ?? "",
                onChange: (B) => _(B.target.value),
                children: A.map((B) => /* @__PURE__ */ s("option", { value: B, children: Tr(B) }, B))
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
                  Ce(null), e.cancelConversation({ conversationId: n }).catch((B) => Ce(B instanceof Error ? B.message : String(B)));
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
                disabled: !xe.trim() && !fe.length,
                onClick: () => void ft(),
                children: a ? /* @__PURE__ */ s(Cf, {}) : /* @__PURE__ */ s(Ro, {})
              }
            ),
            a && (xe.trim() || fe.length) ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void ft(!0),
                children: /* @__PURE__ */ s(Ro, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (F = Me.dialIn) != null && F.phone || (ae = Me.dialIn) != null && ae.accessCode ? /* @__PURE__ */ u("div", { className: "nexus-chat__call-detail", role: "status", children: [
        Me.dialIn.phone ? `Dial ${Me.dialIn.phone}` : "Dial in",
        Me.dialIn.accessCode ? ` · code ${Me.dialIn.accessCode}` : ""
      ] }) : null,
      Me.active && Me.toMasked ? /* @__PURE__ */ s("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${Me.toMasked}` }) : null,
      $e && ue ? /* @__PURE__ */ u("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void et("browser"), children: "Browser call" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void et("phone"), children: "Call my phone" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void et("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    Se || Me.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: Se || Me.error }) : null,
    /* @__PURE__ */ s(
      bl,
      {
        open: we,
        onClose: () => De(!1),
        client: X ?? null,
        agentId: (Oe == null ? void 0 : Oe.agentId) ?? r ?? null,
        virtualAgentId: (Oe == null ? void 0 : Oe.virtualEmployeeId) ?? null,
        agentName: ((kt = t.find((B) => B.id === r)) == null ? void 0 : kt.name) ?? null,
        fallbackModelId: (D == null ? void 0 : D.modelId) ?? null,
        fallbackVoiceId: (D == null ? void 0 : D.voiceId) ?? null,
        fallbackVoiceSampleRef: (D == null ? void 0 : D.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (D == null ? void 0 : D.voiceSampleTranscript) ?? null
      }
    ),
    $t
  ] });
}
var Fn = {}, Bf = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, vl = {}, wt = {};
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
wt.getSymbolSize = function(t) {
  if (!t) throw new Error('"version" cannot be null or undefined');
  if (t < 1 || t > 40) throw new Error('"version" should be in range from 1 to 40');
  return t * 4 + 17;
};
wt.getSymbolTotalCodewords = function(t) {
  return Df[t];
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
  Ja = t;
};
wt.isKanjiModeEnabled = function() {
  return typeof Ja < "u";
};
wt.toSJIS = function(t) {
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
})(xl);
var Il = {};
const Ff = wt.getSymbolSize, $o = 7;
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
    for (let p = 0; p < o; p++) {
      l = c = 0, d = m = null;
      for (let b = 0; b < o; b++) {
        let C = a.get(p, b);
        C === d ? l++ : (l >= 5 && (i += t.N1 + (l - 5)), d = C, l = 1), C = a.get(b, p), C === m ? c++ : (c >= 5 && (i += t.N1 + (c - 5)), m = C, c = 1);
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
  const t = wt, n = Wr, r = Hr, a = tn, o = Qa, i = 7973, l = t.getBCHDigit(i);
  function c(b, C, v) {
    for (let y = 1; y <= 40; y++)
      if (C <= e.getCapacity(y, v, b))
        return y;
  }
  function d(b, C) {
    return a.getCharCountIndicator(b, C) + 4;
  }
  function m(b, C) {
    let v = 0;
    return b.forEach(function(y) {
      const N = d(y.mode, C);
      v += N + y.getBitsLength();
    }), v;
  }
  function p(b, C) {
    for (let v = 1; v <= 40; v++)
      if (m(b, v) <= e.getCapacity(v, C, a.MIXED))
        return v;
  }
  e.from = function(C, v) {
    return o.isValid(C) ? parseInt(C, 10) : v;
  }, e.getCapacity = function(C, v, y) {
    if (!o.isValid(C))
      throw new Error("Invalid QR Code version");
    typeof y > "u" && (y = a.BYTE);
    const N = t.getSymbolTotalCodewords(C), g = n.getTotalCodewordsCount(C, v), A = (N - g) * 8;
    if (y === a.MIXED) return A;
    const _ = A - d(y, C);
    switch (y) {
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
  }, e.getBestVersionForData = function(C, v) {
    let y;
    const N = r.from(v, r.M);
    if (Array.isArray(C)) {
      if (C.length > 1)
        return p(C, N);
      if (C.length === 0)
        return 1;
      y = C[0];
    } else
      y = C;
    return c(y.mode, y.getLength(), N);
  }, e.getEncodedBits = function(C) {
    if (!o.isValid(C) || C < 7)
      throw new Error("Invalid QR Code version");
    let v = C << 12;
    for (; t.getBCHDigit(v) - l >= 0; )
      v ^= i << t.getBCHDigit(v) - l;
    return C << 12 | v;
  };
})(Nl);
var Al = {};
const Ra = wt, Tl = 1335, Gf = 21522, Bo = Ra.getBCHDigit(Tl);
Al.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; Ra.getBCHDigit(a) - Bo >= 0; )
    a ^= Tl << Ra.getBCHDigit(a) - Bo;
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
const tm = tn, nm = wt;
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
      for (var c, d, m, p, b, C, v, y, N; !l.empty(); ) {
        c = l.pop(), d = c.value, p = c.cost, b = n[d] || {};
        for (m in b)
          b.hasOwnProperty(m) && (C = b[m], v = p + C, y = i[m], N = typeof i[m] > "u", (N || y > v) && (i[m] = v, l.push(m, v), o[m] = d));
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
})(El);
var am = El.exports;
(function(e) {
  const t = tn, n = Jf, r = Qf, a = em, o = rm, i = Ot, l = wt, c = am;
  function d(g) {
    return unescape(encodeURIComponent(g)).length;
  }
  function m(g, A, _) {
    const w = [];
    let S;
    for (; (S = g.exec(_)) !== null; )
      w.push({
        data: S[0],
        index: S.index,
        mode: A,
        length: S[0].length
      });
    return w;
  }
  function p(g) {
    const A = m(i.NUMERIC, t.NUMERIC, g), _ = m(i.ALPHANUMERIC, t.ALPHANUMERIC, g);
    let w, S;
    return l.isKanjiModeEnabled() ? (w = m(i.BYTE, t.BYTE, g), S = m(i.KANJI, t.KANJI, g)) : (w = m(i.BYTE_KANJI, t.BYTE, g), S = []), A.concat(_, w, S).sort(function(j, z) {
      return j.index - z.index;
    }).map(function(j) {
      return {
        data: j.data,
        mode: j.mode,
        length: j.length
      };
    });
  }
  function b(g, A) {
    switch (A) {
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
    return g.reduce(function(A, _) {
      const w = A.length - 1 >= 0 ? A[A.length - 1] : null;
      return w && w.mode === _.mode ? (A[A.length - 1].data += _.data, A) : (A.push(_), A);
    }, []);
  }
  function v(g) {
    const A = [];
    for (let _ = 0; _ < g.length; _++) {
      const w = g[_];
      switch (w.mode) {
        case t.NUMERIC:
          A.push([
            w,
            { data: w.data, mode: t.ALPHANUMERIC, length: w.length },
            { data: w.data, mode: t.BYTE, length: w.length }
          ]);
          break;
        case t.ALPHANUMERIC:
          A.push([
            w,
            { data: w.data, mode: t.BYTE, length: w.length }
          ]);
          break;
        case t.KANJI:
          A.push([
            w,
            { data: w.data, mode: t.BYTE, length: d(w.data) }
          ]);
          break;
        case t.BYTE:
          A.push([
            { data: w.data, mode: t.BYTE, length: d(w.data) }
          ]);
      }
    }
    return A;
  }
  function y(g, A) {
    const _ = {}, w = { start: {} };
    let S = ["start"];
    for (let k = 0; k < g.length; k++) {
      const j = g[k], z = [];
      for (let D = 0; D < j.length; D++) {
        const f = j[D], M = "" + k + D;
        z.push(M), _[M] = { node: f, lastCount: 0 }, w[M] = {};
        for (let R = 0; R < S.length; R++) {
          const $ = S[R];
          _[$] && _[$].node.mode === f.mode ? (w[$][M] = b(_[$].lastCount + f.length, f.mode) - b(_[$].lastCount, f.mode), _[$].lastCount += f.length) : (_[$] && (_[$].lastCount = f.length), w[$][M] = b(f.length, f.mode) + 4 + t.getCharCountIndicator(f.mode, A));
        }
      }
      S = z;
    }
    for (let k = 0; k < S.length; k++)
      w[S[k]].end = 0;
    return { map: w, table: _ };
  }
  function N(g, A) {
    let _;
    const w = t.getBestModeForData(g);
    if (_ = t.from(A, w), _ !== t.BYTE && _.bit < w.bit)
      throw new Error('"' + g + '" cannot be encoded with mode ' + t.toString(_) + `.
 Suggested mode is: ` + t.toString(w));
    switch (_ === t.KANJI && !l.isKanjiModeEnabled() && (_ = t.BYTE), _) {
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
  e.fromArray = function(A) {
    return A.reduce(function(_, w) {
      return typeof w == "string" ? _.push(N(w, null)) : w.data && _.push(N(w.data, w.mode)), _;
    }, []);
  }, e.fromString = function(A, _) {
    const w = p(A, l.isKanjiModeEnabled()), S = v(w), k = y(S, _), j = c.find_path(k.map, "start", "end"), z = [];
    for (let D = 1; D < j.length - 1; D++)
      z.push(k.table[j[D]].node);
    return e.fromArray(C(z));
  }, e.rawSplit = function(A) {
    return e.fromArray(
      p(A, l.isKanjiModeEnabled())
    );
  };
})(Ml);
const Vr = wt, pa = Hr, sm = Of, om = jf, im = xl, lm = Il, Pa = Cl, La = Wr, cm = qf, Ur = Nl, um = Al, dm = tn, ga = Ml;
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
  const r = Vr.getSymbolTotalCodewords(t), a = La.getTotalCodewordsCount(t, n), o = r - a, i = La.getBlocksCount(t, n), l = r % i, c = i - l, d = Math.floor(r / i), m = Math.floor(o / i), p = m + 1, b = d - m, C = new cm(b);
  let v = 0;
  const y = new Array(i), N = new Array(i);
  let g = 0;
  const A = new Uint8Array(e.buffer);
  for (let j = 0; j < i; j++) {
    const z = j < c ? m : p;
    y[j] = A.slice(v, v + z), N[j] = C.encode(y[j]), v += z, g = Math.max(g, z);
  }
  const _ = new Uint8Array(r);
  let w = 0, S, k;
  for (S = 0; S < g; S++)
    for (k = 0; k < i; k++)
      S < y[k].length && (_[w++] = y[k][S]);
  for (S = 0; S < b; S++)
    for (k = 0; k < i; k++)
      _[w++] = N[k][S];
  return _;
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
    const i = a.modules.size, l = a.modules.data, c = e.getScale(i, o), d = Math.floor((i + o.margin * 2) * c), m = o.margin * c, p = [o.color.light, o.color.dark];
    for (let b = 0; b < d; b++)
      for (let C = 0; C < d; C++) {
        let v = (b * d + C) * 4, y = o.color.light;
        if (b >= m && C >= m && b < d - m && C < d - m) {
          const N = Math.floor((b - m) / c), g = Math.floor((C - m) / c);
          y = p[l[N * i + g] ? 1 : 0];
        }
        r[v++] = y.r, r[v++] = y.g, r[v++] = y.b, r[v] = y.a;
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
    const m = t.getImageWidth(o.modules.size, c), p = d.getContext("2d"), b = p.createImageData(m, m);
    return t.qrToImageData(b.data, o, c), n(p, d, m), p.putImageData(b, 0, 0), d;
  }, e.renderToDataURL = function(o, i, l) {
    let c = l;
    typeof c > "u" && (!i || !i.getContext) && (c = i, i = void 0), c || (c = {});
    const d = e.render(o, i, c), m = c.type || "image/png", p = c.rendererOpts || {};
    return d.toDataURL(m, p.quality);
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
  const a = _m.getOptions(n), o = t.modules.size, i = t.modules.data, l = o + a.margin * 2, c = a.color.light.a ? "<path " + Do(a.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", d = "<path " + Do(a.color.dark, "stroke") + ' d="' + xm(i, o, a.margin) + '"/>', m = 'viewBox="0 0 ' + l + " " + l + '"', b = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + m + ' shape-rendering="crispEdges">' + c + d + `</svg>
`;
  return typeof r == "function" && r(null, b), b;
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
  const [t, n] = I(""), r = e.kind === "qr" ? e.url : "";
  return V(() => {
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
  const l = Yu(e, t), [c, d] = I(""), m = Ju({
    outcome: e.phase === "login_required" ? "login_required" : "chat",
    loginUrl: e.loginUrl,
    surface: i
  });
  if (!l.visible && e.phase !== "denied" && e.phase !== "login_required") return null;
  const p = e.decision && e.decision.mode === "caller_required" ? e.decision.options.ownerResale : null;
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
    l.showResale && p ? /* @__PURE__ */ u("label", { className: "nexus-funding-quick__pass", children: [
      "Pass amount (",
      p.minPassMinor,
      p.maxPassMinor != null ? `–${p.maxPassMinor}` : "",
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
function Am(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const ub = Xu, Tm = ed;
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
    avatarName: st(e, ["agentName"]) || Tm(e) || a,
    agentName: st(e, ["agentName"]) || null,
    kind: r,
    scope: st(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: Am(e),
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
  var m, p, b;
  const [a, o] = I([]), [i, l] = I(!1);
  if (V(() => {
    e && (async () => {
      try {
        if (typeof t.history == "function") {
          const N = await t.history(e, { includeArchived: !0 });
          o(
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
        const C = await n.send("anx.communicate.conversations.list", {
          contactId: e.id,
          limit: 20
        }), v = C && typeof C == "object" && "data" in C ? C.data : C, y = Array.isArray(v == null ? void 0 : v.items) ? v.items : Array.isArray(v == null ? void 0 : v.conversations) ? v.conversations : [];
        o(y);
      } catch {
        o([]);
      }
    })();
  }, [t, n, e]), !e) return null;
  const c = ((m = a.find((C) => String(C.status || "active").toLowerCase() !== "archived")) == null ? void 0 : m.conversationId) || ((p = a[0]) == null ? void 0 : p.conversationId), d = ((b = t.getState().panels[t.getState().activePanelIndex]) == null ? void 0 : b.conversationId) || t.getState().conversationId;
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
        a.length ? /* @__PURE__ */ s("ul", { style: { margin: "12px 0", paddingLeft: 18, fontSize: 13 }, children: a.map((C) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            style: { marginBottom: 4 },
            onClick: () => {
              n ? Zi(n, t, C.conversationId).then(r) : t.listMessages(C.conversationId).then((v) => {
                t.rehydrateTurns(
                  v.map((y) => ({
                    id: y.id,
                    role: String(y.role || "assistant"),
                    content: String(y.content ?? y.text ?? "")
                  })),
                  { conversationId: C.conversationId, detachStream: !0 }
                ), r();
              });
            },
            children: [
              "Open ",
              Ul(C),
              C.status && C.status !== "active" ? ` (${C.status})` : ""
            ]
          }
        ) }, C.conversationId)) }) : /* @__PURE__ */ s("p", { style: { fontSize: 13, color: "var(--nx-chat-muted)" }, children: "No conversation history loaded." }),
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l((C) => !C), children: "Details" }),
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
    var v, y, N;
    if (!e || !m) return;
    const p = typeof m.presenceMood == "string" ? m.presenceMood.trim() : "";
    p && p !== o && d(p);
    const b = m.lastReactionBeat;
    b != null && b.cue && (l == null || b.seq > l) && (Hl(e, b.cue, { face: n, enabled: !0 }), l = b.seq, b.mood && b.mood !== o && d(b.mood), (v = t.onBeatPlayed) == null || v.call(t, b.seq));
    const C = m.phase;
    if (C !== i) {
      if (C === "listening") {
        const g = a();
        g - c >= r && (c = g, (y = e.playEmbodimentRoutine) == null || y.call(e, "onListen", { source: "companion", face: n }));
      } else if (C === "thinking")
        (N = e.playEmbodimentRoutine) == null || N.call(e, "onThink", { source: "companion", face: n });
      else if (i === "thinking" || i === "speaking") {
        const g = p || (m.defaultMood ?? "");
        g && (Fo(e, g), o = g);
      }
      i = C;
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
  var w;
  const [c, d] = I(null), [m, p] = I(null), [b, C] = I(null), v = l, y = oe(
    (S) => {
      C(S), v == null || v(S);
    },
    [v]
  );
  if (V(() => {
    let S = !1;
    return import(
      /* webpackChunkName: "nexus-character-react" */
      "@nexus/character-react"
    ).then((k) => {
      S || d(k);
    }).catch((k) => {
      S || p(k instanceof Error ? k.message : "Failed to load avatar module");
    }), () => {
      S = !0;
    };
  }, []), V(() => {
    var j;
    if (!b) return;
    if (!(zm(Fl(e)) === !1 ? !1 : ((j = e == null ? void 0 : e.settings) == null ? void 0 : j.lip_sync_enabled) !== !1) || !t) {
      b.stopLipSync();
      return;
    }
    (async () => {
      var z;
      try {
        n && await ((z = b.ensureLipSync) == null ? void 0 : z.call(b, n)), await b.speakWithLipSync(t, n || void 0);
      } catch {
      }
    })();
  }, [b, t, n, (w = e == null ? void 0 : e.settings) == null ? void 0 : w.lip_sync_enabled]), m)
    return /* @__PURE__ */ u("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: [
      "Avatar unavailable: ",
      m
    ] });
  if (!c)
    return /* @__PURE__ */ s("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: "Loading 3D avatar…" });
  const N = Gm(
    e,
    c.presenceToCompanionProps
  ), g = {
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
        style: g,
        theme: i,
        onHostReady: y
      }
    );
  const _ = c.CompanionCanvas;
  return /* @__PURE__ */ s(
    _,
    {
      vrmUrl: (N == null ? void 0 : N.vrmUrl) ?? Wl,
      gestureManifestUrl: N == null ? void 0 : N.gestureManifestUrl,
      mood: (N == null ? void 0 : N.mood) ?? "neutral",
      clothes: N == null ? void 0 : N.clothes,
      lipSyncEnabled: (N == null ? void 0 : N.lipSyncEnabled) !== !1,
      embodiment: (N == null ? void 0 : N.embodiment) ?? null,
      embodimentFace: ql(e),
      validationStatus: (N == null ? void 0 : N.validationStatus) ?? null,
      className: r,
      style: g,
      theme: i,
      onHostReady: y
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
  const [o, i] = I(!1), [l, c] = I(!1), d = Xm(e);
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
            onClick: () => i((p) => !p),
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
              /* @__PURE__ */ s("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: Qm(e).map((p) => /* @__PURE__ */ u("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: p.label }),
                /* @__PURE__ */ s("span", { children: p.value })
              ] }, p.label)) }),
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
  autoSpeak: p = !0,
  ttsEnabled: b = !0,
  idleTimeoutMs: C,
  chunkingConfig: v,
  vrmEnabled: y = !0,
  mirrorPlayback: N = !1,
  voiceInterruptPolicy: g = "skip_current",
  presence: A,
  onPlaybackStream: _,
  onVoiceActive: w,
  view: S,
  onView: k,
  onVoiceState: j,
  onSpeakState: z,
  conversationId: D,
  autoStart: f,
  sceneMode: M = !1,
  theme: R,
  onAvatarHost: $,
  splitAxis: P = "vertical",
  initialLayout: T = "split",
  hideWakeIndicator: U = !1,
  captureEnabled: q = !0
}) {
  const K = jr(D ?? null), se = D ? K.autoVoice : d, X = oe(() => {
    if (D) {
      Dt.setAutoVoice(D, !se);
      return;
    }
    m == null || m();
  }, [D, se, m]), Z = me(
    () => td({ layout: T, splitRatio: 0.45 }),
    [T]
  ), [ue, pe] = I(Z.get()), [xe, Ne] = I(
    T === "transcript" ? "transcript" : "avatar"
  ), fe = G(!1), [ce, dt] = I(() => e.getVoiceSurface()), [ne, Se] = I(null), [Ce, He] = I(null);
  V(() => Z.subscribe(pe), [Z]), V(
    () => e.subscribe(() => {
      dt(e.getVoiceSurface());
    }),
    [e]
  );
  const [Fe, We] = I(null);
  V(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const W = e.subscribeWakeState(We);
    return We(e.getWakeState()), W;
  }, [e]), V(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), V(() => {
    const W = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(W);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const Te = A || (t ? np.get(t.id) || nd(t) : null);
  V(() => {
    if (typeof e.configureWake != "function") return;
    const W = ep(Te);
    e.configureWake(W ?? null);
  }, [e, Te == null ? void 0 : Te.wakeWord]);
  const ht = G(null), ze = G(/* @__PURE__ */ new Set()), [Lt, jt] = I(0), ye = ql(Te), Ve = G(
    null
  ), At = oe(
    (W) => {
      ht.current = W, Ve.current = W ? Vm(W, { face: ye }) : null, jt((ie) => ie + 1), $ == null || $(W);
    },
    [$, ye]
  );
  V(() => {
    const W = ht.current;
    if (!W) return;
    const ie = Km(n, ze.current);
    for (const Ie of ie)
      Hl(W, Ie.text, { face: ye, profile: Te == null ? void 0 : Te.embodiment });
  }, [n, Lt, ye, Te == null ? void 0 : Te.embodiment]);
  const Tt = fh(e);
  V(() => {
    var W;
    (W = Ve.current) == null || W.call(Ve, Tt);
  }, [Tt, Lt]), V(() => {
    var W;
    (W = e.setCompanionDefaultMood) == null || W.call(e, (Te == null ? void 0 : Te.defaultMood) ?? null);
  }, [e, Te == null ? void 0 : Te.defaultMood]);
  const ft = G(!1);
  V(() => {
    const W = ht.current;
    if (!W) return;
    const ie = ce.status === "live" || ce.status === "connecting";
    ie && !ft.current ? jo(W, "greeting", { face: ye }) : !ie && ft.current && jo(W, "farewell", { face: ye }), ft.current = ie;
  }, [ce.status, Lt, ye]);
  const Ze = oe(
    (W, ie) => {
      Se(W), He(ie.audioContext ?? null), _ == null || _(W, ie);
    },
    [_]
  ), Ut = G(Ze);
  Ut.current = Ze;
  const Ke = G("");
  Ke.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", V(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((W, ie) => {
        Ze(W, {
          agentId: ie.agentId,
          conversationId: ie.conversationId,
          source: "webrtc"
        });
      });
  }, [e, Ze]);
  const [bt, qe] = I(null), [H, be] = I({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [_e, he] = I(!1), [$e, Be] = I(null), we = G(null), De = G(null), Me = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  V(() => {
    const W = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      De.current = null;
      return;
    }
    const ie = e.createSpeakTurn({
      agentId: W,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (Ee, gt) => {
        Ze(Ee, {
          agentId: W,
          conversationId: e.getState().conversationId,
          audioContext: gt,
          source: "tts"
        });
      }
    });
    De.current = ie;
    const Ie = ie.subscribe(be);
    return () => {
      Ie(), ie.dispose(), De.current === ie && (De.current = null);
    };
  }, [e, Me, Ze]);
  const Oe = H.phase === "processing" || H.phase === "playing";
  V(() => {
    H.phase === "playing" || H.phase === "processing" || we.current !== null && (we.current = null, Be(null));
  }, [H.phase]);
  const nn = G({
    agentId: null,
    ve: null
  });
  nn.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const Mt = G(g);
  Mt.current = g;
  const et = yl({
    conversationId: D ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (W) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const ie = nn.current;
      return e.createSpeakTurn({
        agentId: W,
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
          const gt = Ke.current;
          gt && W && W !== gt || Ut.current(Ie, {
            agentId: W ?? gt,
            conversationId: e.getState().conversationId,
            audioContext: Ee,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => Mt.current,
    turns: n,
    streaming: !!r,
    autoVoice: se,
    enabled: p,
    idleTimeoutMs: C,
    chunkingConfig: v
  }), Le = G(null);
  V(() => {
    const W = [...n].reverse().find((Ie) => Ie.role === "user"), ie = W ? gl({ ...W, role: "user" }) : null;
    if (ie && ie !== Le.current) {
      const Ie = Le.current !== null;
      Le.current = ie, Ie && et.interrupt();
    }
  }, [n, et]);
  const ge = oe(async () => {
    var Ie;
    if (!q) {
      qe("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      qe("Open an agent conversation before starting a call.");
      return;
    }
    qe(null);
    const W = t.agentId || t.id, ie = e.getState().conversationId;
    w == null || w(!0), Z.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: W,
        conversationId: ie,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const Ee = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      Ee && Ze(Ee, { agentId: W, conversationId: ie, source: "webrtc" });
    } catch {
      qe("The call could not start. Speaking the last reply instead."), w == null || w(!1), Z.set({ active: !1 });
      const Ee = [...n].reverse().find((xt) => {
        var Ye;
        return xt.role === "assistant" && ((Ye = xt.text) == null ? void 0 : Ye.trim());
      }), gt = ((Ie = Ee == null ? void 0 : Ee.text) == null ? void 0 : Ie.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: W,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Ye, Rt) => {
          Ze(Ye, {
            agentId: W,
            conversationId: ie,
            audioContext: Rt,
            source: "tts"
          }), w == null || w(!!Ye), Z.set({ active: !!Ye });
        }
      }).speak(gt) : o && rd({
        client: o,
        agentId: W,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Ye, Rt) => {
          Ze(Ye, {
            agentId: W,
            conversationId: ie,
            audioContext: Rt,
            source: "tts"
          });
        }
      }).speak(gt);
    }
  }, [e, o, t, Ze, w, n, Z, q]), ot = G(!1);
  V(() => {
    !f || ot.current || q && (ot.current = !0, ge());
  }, [f, ge, q]), V(() => {
    if (q) return;
    const W = ce.callSid;
    if (!W) return;
    const ie = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    ie && e.endCall({ agentId: ie, callSid: W });
  }, [q, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, ce.callSid]), V(() => {
    const W = (ie) => {
      const Ie = ie.data;
      if (!(!Ie || Ie.type !== "voiceCommand") && (Ie.action === "mute" && e.toggleMute(), Ie.action === "expand" && (k == null || k("transcript")), Ie.action === "hangup")) {
        const Ee = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        ce.callSid && e.endCall({ agentId: Ee, callSid: ce.callSid }), w == null || w(!1), k == null || k("background");
      }
    };
    return window.addEventListener("message", W), () => window.removeEventListener("message", W);
  }, [e, t, k, w, ce.callSid]);
  const $t = G(j);
  $t.current = j;
  const F = G(w);
  F.current = w;
  const ae = G(null);
  V(() => {
    var xt, Ye;
    const W = ce.status === "live" || ce.status === "connecting", ie = bt || ce.errorMessage || null, Ie = !!ce.muted, Ee = `${W}|${Ie}|${ce.status}|${ie ?? ""}`;
    Ee !== ae.current && (ae.current = Ee, (xt = $t.current) == null || xt.call($t, { active: W, muted: Ie, status: ce.status, errorMessage: ie }), (Ye = F.current) == null || Ye.call(F, W)), Z.get().active !== W && Z.set({ active: W });
  }, [bt, ce.errorMessage, ce.muted, ce.status, Z]);
  const kt = G(z);
  kt.current = z;
  const B = G(null), Y = H.phase === "playing" || H.phase === "processing", te = Y || et.speaking, ve = Y ? H.text : et.speakingText, ee = Y ? $e : et.speakingTurnId, O = Y ? H.phase : et.speaking ? "playing" : "idle";
  V(() => {
    if (!N || !D || te) return;
    const W = K.audioUrl;
    if (!W) return;
    let ie = !1, Ie = null, Ee = null;
    return (async () => {
      try {
        const gt = globalThis, xt = gt.AudioContext ?? gt.webkitAudioContext;
        if (!xt) return;
        Ee = new xt(), Ie = new Audio(W), Ie.muted = !0;
        const Ye = Ee.createMediaElementSource(Ie), Rt = Ee.createMediaStreamDestination();
        if (Ye.connect(Rt), Ye.connect(Ee.destination), await Ie.play(), ie) return;
        Se(Rt.stream), He(Ee);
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
      Se(null), He(null);
    };
  }, [N, D, te, K.audioUrl]), V(() => {
    var ie;
    const W = `${te}|${O}|${ve ?? ""}|${ee ?? ""}`;
    W !== B.current && (B.current = W, (ie = kt.current) == null || ie.call(kt, {
      speaking: te,
      text: ve,
      turnId: ee,
      phase: O
    }), D && (Y && ee ? Dt.speakingStart(D, ee, H.text ?? "", {
      agentId: Ke.current || null,
      source: "manual"
    }) : Y || Dt.speakingEnd(D, { source: "manual" })));
  }, [te, O, ve, ee, D, Y, H.text]), V(() => D ? Dt.subscribe((ie) => {
    var Ie;
    ie.type !== "cancel-speech" || ie.conversationId !== D || (Ie = De.current) == null || Ie.cancel();
  }) : void 0, [D]), V(() => {
    const W = (Ie) => {
      if (!fe.current) return;
      const Ee = P === "horizontal" ? Math.min(75, Math.max(25, Ie.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, Ie.clientY / window.innerHeight * 100));
      Z.set({ splitRatio: Ee / 100, layout: "split" });
    }, ie = () => {
      fe.current = !1;
    };
    return window.addEventListener("mousemove", W), window.addEventListener("mouseup", ie), () => {
      window.removeEventListener("mousemove", W), window.removeEventListener("mouseup", ie);
    };
  }, [Z, P]);
  const tt = (W) => Z.set({ layout: W }), Ge = S ?? xe, it = (W) => {
    Ne(W), k == null || k(W), W === "transcript" ? tt("transcript") : W === "avatar" ? tt("avatar") : k || tt("avatar");
  }, vt = ue.layout === "avatar" || ue.layout === "split", nt = /* @__PURE__ */ s("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: i || (y && vt ? /* @__PURE__ */ s(
    Ym,
    {
      presence: Te,
      playbackStream: ne,
      audioContext: Ce,
      sceneMode: M,
      theme: R,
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
  ) : "🎙️") }), mt = ce.status === "live" || ce.status === "paused" || ce.status === "connecting", pt = [...n].reverse().find((W) => {
    var ie;
    return W.role === "assistant" && ((ie = W.text) == null ? void 0 : ie.trim());
  }), Hn = typeof e.createSpeakTurn == "function", Nn = !!(pt != null && pt.text) && Hn, dn = H.phase === "needs_setup" ? {
    message: H.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : H.phase === "error" ? { message: H.errorMessage || "Voice playback failed.", cta: null } : null, rn = /* @__PURE__ */ s(
    "div",
    {
      className: `nexus-chat__voice-status${dn ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: dn ? /* @__PURE__ */ u(ut, { children: [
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
      ] }) : bt || ce.errorMessage || `Status: ${ce.status}`
    }
  ), Vt = /* @__PURE__ */ u("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !U && Fe ? /* @__PURE__ */ s(
      tp,
      {
        snapshot: Fe,
        onOptIn: () => {
          var W;
          (W = e.optInWake) == null || W.call(e);
        },
        onOptOut: () => {
          var W;
          return (W = e.optOutWake) == null ? void 0 : W.call(e);
        }
      }
    ) : null,
    [
      ["background", "Background"],
      ["transcript", "Transcript"],
      ["avatar", "Avatar"]
    ].map(([W, ie]) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Ge === W ? " is-on" : ""}`,
        "aria-pressed": Ge === W,
        title: ie,
        onClick: () => it(W),
        children: ie
      },
      W
    )),
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: ce.status === "live" || ce.status === "connecting",
        title: q ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void ge(),
        children: [
          /* @__PURE__ */ s(dl, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: ce.status === "live" ? "Connected" : ce.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    b ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${H.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !Nn && !Oe,
        "aria-pressed": H.phase === "playing",
        title: Oe ? "Stop speaking" : H.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const W = De.current;
          if (Oe) {
            W == null || W.cancel(), qe(null);
            return;
          }
          if (!(pt != null && pt.text) || !W) {
            qe(
              Hn ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          qe(null), we.current = pt.id, Be(pt.id), W.speak(pt.text);
        },
        children: [
          /* @__PURE__ */ s(Ea, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: H.phase === "playing" ? "Stop" : H.phase === "processing" ? "Preparing…" : H.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    b ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${se ? " is-on" : ""}${et.speaking ? " is-speaking" : ""}${se && et.standby ? " is-standby" : ""}`,
        "aria-pressed": se,
        title: se ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          se && et.cancel(), X();
        },
        children: [
          /* @__PURE__ */ s(Ea, {}),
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
        onClick: () => he(!0),
        children: /* @__PURE__ */ s(hl, {})
      }
    ) : null,
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${ce.muted ? " is-on" : ""}`,
        "aria-disabled": !mt,
        "aria-pressed": !!ce.muted,
        title: ce.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!mt) {
            qe("No live call to mute.");
            return;
          }
          qe(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ s(ul, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: ce.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${ce.paused ? " is-on" : ""}`,
        "aria-disabled": !mt,
        "aria-pressed": !!ce.paused,
        title: ce.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!mt) {
            qe("No live call to pause.");
            return;
          }
          qe(null), e.pauseOrResumeCall();
        },
        children: ce.paused ? "Resume" : "Pause"
      }
    ),
    ce.callSid ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
        title: "End call",
        onClick: () => void e.endCall({ agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", callSid: ce.callSid }),
        children: "End"
      }
    ) : null,
    /* @__PURE__ */ s(
      bl,
      {
        open: _e,
        onClose: () => he(!1),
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
        ce.status
      ] }),
      vt ? /* @__PURE__ */ s("div", { style: { width: "100%", height: 160 }, children: nt }) : null,
      Vt
    ] });
  const Et = ve ?? K.text, _t = (te || K.speaking) && Et ? /* @__PURE__ */ s("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: Et }) : null, Ft = {
    speakingTurnId: ee,
    autoVoice: se,
    onCancelSpeak: () => {
      var W;
      (W = De.current) == null || W.cancel(), et.cancel();
    },
    onToggleAutoVoice: X,
    onOpenVoiceSettings: c
  };
  if (ue.layout === "avatar")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      nt,
      _t,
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
      className: `nexus-chat__voice${P === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${hn}%` },
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          nt,
          _t,
          Vt,
          rn
        ] }),
        /* @__PURE__ */ s(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              fe.current = !0;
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
  const [t, n] = I([]), [r, a] = I(null), [o, i] = I(""), [l, c] = I(""), [d, m] = I(""), [p, b] = I(""), [C, v] = I(null), y = oe(async () => {
    const _ = await e.listRooms();
    n(_);
  }, [e]);
  V(() => {
    y();
  }, [y]);
  const N = async () => {
    const { roomId: _ } = await e.createRoom({
      title: o.trim() || "New room",
      type: "group"
    });
    i(""), await y();
    const w = await e.getRoom(_);
    a(w);
  }, g = async (_) => {
    const w = await e.getRoom(_.id);
    a(w), await e.streamInit({ roomId: _.id });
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
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: () => void N(), children: "Create" })
    ] }),
    t.map((_) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__contact",
        onClick: () => void g(_),
        children: /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: Ki(_) }),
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
            value: p,
            onChange: (_) => b(_.target.value)
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const _ = p.trim();
              _ && e.sendMessage(_, { roomId: r.id }).then((w) => {
                w.ok ? (b(""), v(null)) : v(w.message || "Send failed");
              }).catch((w) => {
                v(w instanceof Error ? w.message : "Send failed");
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
  const n = sp(t), [r, a] = I(null);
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
  var C, v, y;
  const [c, d] = I("steer"), [m, p] = I(""), b = m.trim().length > 0 && !t;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: ((C = e.name) == null ? void 0 : C.trim()) || e.mission }),
      (v = e.name) != null && v.trim() && ((y = e.description) != null && y.trim()) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.description }) : null,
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
        onSubmit: (N) => {
          N.preventDefault(), b && l(m, c).then((g) => {
            g && p("");
          });
        },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: fp.map((N) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: `nexus-chat__btn${c === N.value ? " nexus-chat__btn--primary" : ""}`,
              "aria-pressed": c === N.value,
              title: N.hint,
              disabled: t,
              onClick: () => d(N.value),
              children: N.label
            },
            N.value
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
                onChange: (N) => p(N.target.value)
              }
            ),
            /* @__PURE__ */ s("button", { type: "submit", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: !b, children: "Send" })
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
  const [r, a] = I(!1), [o, i] = I(null), [l, c] = I(null), d = G(null), m = G(null), p = nu(), b = lp(n), C = (b == null ? void 0 : b.runs.length) ?? 0, v = mp(r, C);
  if (Wi(() => {
    const A = m.current, _ = d.current;
    if (!v || !A || !_) return;
    const w = _p(xp(_));
    A.style.backgroundColor = w.backgroundColor, A.style.backgroundImage = "none", A.style.color = w.color, A.style.borderColor = w.borderColor;
  }, [v, C]), V(() => {
    if (!v) return;
    const A = (w) => {
      w.key === "Escape" && a(!1);
    }, _ = (w) => {
      const S = d.current;
      !S || S.contains(w.target) || a(!1);
    };
    return document.addEventListener("keydown", A), document.addEventListener("pointerdown", _), () => {
      document.removeEventListener("keydown", A), document.removeEventListener("pointerdown", _);
    };
  }, [v]), !b)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const y = async (A, _) => {
    if (!(!t || !_.runId)) {
      c(_.id), i(null);
      try {
        await A(t, { runId: _.runId, workloadId: _.runId });
      } catch (w) {
        i(Ca(w));
      } finally {
        c(null);
      }
    }
  }, N = async (A) => {
    c(A.id), i(null);
    try {
      let _ = A.linkedConversationId || null;
      if (!_ && t && A.runId && (_ = (await ld(t, { runId: A.runId, workloadId: A.runId })).linkedConversationId || null), !_) {
        i("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await Zi(t, e, _);
      else {
        const w = await e.listMessages(_);
        e.rehydrateTurns(
          w.map((S) => ({
            id: S.id,
            role: String(S.role || "assistant"),
            content: String(S.content ?? S.text ?? "")
          })),
          { conversationId: _, detachStream: !0 }
        );
      }
      a(!1);
    } catch (_) {
      i(Ca(_));
    } finally {
      c(null);
    }
  }, g = async (A, _, w) => {
    if (!t || !A.runId) return !1;
    const S = gp(_);
    if (!S.ok)
      return i(S.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(A.id), i(null);
    try {
      return await id(t, {
        runId: A.runId,
        workloadId: A.runId,
        text: S.text,
        delivery: w
      }), !0;
    } catch (k) {
      return i(Ca(k)), !1;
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
            "aria-controls": p,
            onClick: (A) => {
              A.preventDefault(), A.stopPropagation(), a((_) => !_);
            },
            children: cp(b)
          }
        ),
        v ? /* @__PURE__ */ u(
          "div",
          {
            ref: m,
            id: p,
            className: "nexus-chat__subagents-overlay",
            role: "dialog",
            "aria-label": "Sub-agent details",
            children: [
              b.runs.map((A) => {
                const _ = pp(A, { hasClient: !!t });
                return /* @__PURE__ */ s(
                  Ip,
                  {
                    run: A,
                    busy: l === A.id,
                    controls: _,
                    onPause: () => void y(dd, A),
                    onResume: () => void y(ud, A),
                    onCancel: () => void y(cd, A),
                    onOpen: () => void N(A),
                    onSteer: (w, S) => g(A, w, S)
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
  const [i, l] = I(!1), [c, d] = I(null), [m, p] = I(!1), [b, C] = I(null), [v, y] = I([]), [N, g] = I(!1), [A, _] = I(null), [w, S] = I(null), [k, j] = I(!1), z = e == null ? void 0 : e.usage, D = e == null ? void 0 : e.credits, f = e == null ? void 0 : e.spendLimits, M = z == null ? void 0 : z.tokensUsed, R = z == null ? void 0 : z.maxContextTokens, $ = Cp(M, R), P = [];
  $ != null && P.push(`${$}%`), P.push(Ko(M, R));
  const U = ((z == null ? void 0 : z.displayCostMinor) ?? (z == null ? void 0 : z.costCents) ?? null ?? 0) + (a ?? 0);
  U > 0 && P.push(Vl(U, (z == null ? void 0 : z.displayCurrency) ?? o ?? null)), (D == null ? void 0 : D.availableCents) != null && P.push(`bal ${(D.availableCents / 100).toFixed(2)}`), f != null && f.reached && P.push("limit reached");
  const q = r || (e == null ? void 0 : e.conversationId) || null, K = oe(async () => {
    if (!(!(n != null && n.send) || !q)) {
      p(!0), C(null);
      try {
        const X = await n.send("anx.communicate.conversations.context-details", {
          conversationId: q
        });
        d((X == null ? void 0 : X.responseObject) || (X == null ? void 0 : X.data) || null);
      } catch (X) {
        C(X instanceof Error ? X.message : "Failed to load context details");
      } finally {
        p(!1);
      }
    }
  }, [n, q]), se = oe(async () => {
    if (!(n != null && n.send) || !q) {
      y([]);
      return;
    }
    g(!0);
    try {
      const X = await n.send("anx.ai-agents.elevations.list", {
        conversationId: q,
        status: ["active", "pending"]
      }), Z = (X == null ? void 0 : X.responseObject) || (X == null ? void 0 : X.data) || [];
      y(Array.isArray(Z) ? Z : []);
    } catch {
      y([]);
    } finally {
      g(!1);
    }
  }, [n, q]);
  return V(() => {
    i && (K(), se());
  }, [i, K, se]), !e || !P.length ? null : /* @__PURE__ */ u(ut, { children: [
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
        onClick: (X) => X.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l(!1), children: "×" })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__context-pct", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-pct-value", children: $ == null ? "—" : `${$}%` }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: Ko(M, R) }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(vn, { usage: z }) })
          ] }),
          m ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          b ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: b }) : null,
          c != null && c.toolCatalog ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Tool catalog" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              "Active packs: ",
              (c.toolCatalog.activePacks || []).length
            ] }),
            (c.toolCatalog.activePacks || []).map((X) => /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              X.name,
              X.toolCount != null ? ` · ${X.toolCount} tools` : ""
            ] }, X.name))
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
            N ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading…" }) : null,
            !N && !v.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "None" }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-list", children: v.map((X) => /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ u("span", { children: [
                (X.packs || []).join(", ") || "commands",
                " · ",
                X.status || "—"
              ] }),
              X.status === "active" ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: A === X.elevationId,
                  onClick: () => {
                    n != null && n.send && (_(X.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: X.elevationId }).then(() => se()).catch(
                      (Z) => C(Z instanceof Error ? Z.message : "Revoke failed")
                    ).finally(() => _(null)));
                  },
                  children: "Revoke"
                }
              ) : null
            ] }, X.elevationId)) })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__btn--primary",
                disabled: !q || k,
                onClick: () => {
                  q && (j(!0), S(null), t.compactConversation({ conversationId: q }).then(() => {
                    K();
                  }).catch((X) => {
                    S(X instanceof Error ? X.message : "Compact failed");
                  }).finally(() => j(!1)));
                },
                children: k ? "Compacting…" : "Compact"
              }
            ),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: m,
                onClick: () => {
                  K(), se();
                },
                children: "Refresh context"
              }
            )
          ] }),
          w ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: w }) : null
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
  const [e, t] = I("brain"), n = wa.find((r) => r.id === e) || wa[0];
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
function Ae(e, t) {
  return `${Sp}/${e}/${t}`;
}
function Jl(e) {
  return {
    deepseek: { label: "DeepSeek", color: "#4d6bfe", iconUrl: Ae(e, "deepseek.png") },
    openai: { label: "OpenAI", color: "#10a37f", iconUrl: Ae(e, "openai.png") },
    gpt: { label: "OpenAI", color: "#10a37f", iconUrl: Ae(e, "openai.png") },
    anthropic: { label: "Anthropic", color: "#d4a27f", iconUrl: Ae(e, "anthropic.png") },
    claude: { label: "Anthropic", color: "#d4a27f", iconUrl: Ae(e, "claude.png") },
    google: { label: "Google", color: "#4285f4", iconUrl: Ae(e, "gemini-color.png") },
    gemini: { label: "Google", color: "#4285f4", iconUrl: Ae(e, "gemini-color.png") },
    "meta-llama": { label: "Meta", color: "#0668e1", iconUrl: Ae(e, "meta-color.png") },
    meta: { label: "Meta", color: "#0668e1", iconUrl: Ae(e, "meta-color.png") },
    llama: { label: "Meta", color: "#0668e1", iconUrl: Ae(e, "meta-color.png") },
    mistralai: { label: "Mistral", color: "#ff7000", iconUrl: Ae(e, "mistral.png") },
    mistral: { label: "Mistral", color: "#ff7000", iconUrl: Ae(e, "mistral.png") },
    qwen: { label: "Qwen", color: "#615ced", iconUrl: Ae(e, "qwen-color.png") },
    alibaba: { label: "Qwen", color: "#615ced", iconUrl: Ae(e, "qwen-color.png") },
    xai: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: Ae(e, "xai.png") },
    grok: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: Ae(e, "grok.png") },
    cohere: { label: "Cohere", color: "#39594d", iconUrl: Ae(e, "cohere-color.png") },
    perplexity: { label: "Perplexity", color: "#22b8cd", iconUrl: Ae(e, "perplexity-color.png") },
    moonshot: { label: "Moonshot", color: "#161616", iconUrl: Ae(e, "moonshot.png") },
    moonshotai: { label: "Moonshot", color: "#161616", iconUrl: Ae(e, "moonshot.png") },
    amazon: { label: "Amazon", color: "#ff9900", iconUrl: Ae(e, "aws.png") },
    aws: { label: "Amazon", color: "#ff9900", iconUrl: Ae(e, "aws.png") },
    bedrock: { label: "Amazon", color: "#ff9900", iconUrl: Ae(e, "bedrock.png") },
    azure: { label: "Azure", color: "#0078d4", iconUrl: Ae(e, "azure.png") },
    azureai: { label: "Azure", color: "#0078d4", iconUrl: Ae(e, "azureai.png") },
    microsoft: { label: "Microsoft", color: "#00a4ef", iconUrl: Ae(e, "microsoft.png") },
    together: { label: "Together", color: "#0f6fff", iconUrl: Ae(e, "together.png") },
    togethercomputer: { label: "Together", color: "#0f6fff", iconUrl: Ae(e, "together.png") },
    fireworks: { label: "Fireworks", color: "#5019c5", iconUrl: Ae(e, "fireworks.png") },
    "fireworks-ai": { label: "Fireworks", color: "#5019c5", iconUrl: Ae(e, "fireworks.png") },
    huggingface: { label: "Hugging Face", color: "#ffd21e", iconUrl: Ae(e, "huggingface.png") },
    nvidia: { label: "NVIDIA", color: "#76b900", iconUrl: Ae(e, "nvidia-color.png") },
    openrouter: { label: "OpenRouter", color: "#6566f1", iconUrl: Ae(e, "openrouter.png") }
  };
}
const Ap = Jl("dark"), Tp = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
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
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? Ap : Jl("light"), r = ns(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), o = a && !Tp.has(a) ? a : "";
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
  const o = G(null), [i, l] = I(!1), [c, d] = I(""), [m, p] = I({ left: 0, top: 0, width: 520 }), [b, C] = I(
    () => typeof localStorage > "u" ? [] : Ba()
  ), v = me(() => {
    const R = /* @__PURE__ */ new Map();
    for (const $ of e) R.set($.id, $);
    return R;
  }, [e]), y = me(() => {
    const R = [];
    for (const $ of b) {
      const P = v.get($);
      P && R.push(P);
    }
    return R.slice(0, 5);
  }, [b, v]), N = me(() => {
    const R = c.trim().toLowerCase();
    return R ? e.filter(($) => `${$.id} ${$.label} ${$.externalModelId || ""} ${$.providerId || ""}`.toLowerCase().includes(R)) : e;
  }, [e, c]), g = t && v.get(t) || null, A = oe(() => {
    const R = o.current;
    if (!R) return;
    const $ = R.getBoundingClientRect(), P = Math.max(280, window.innerWidth - 16), T = Math.max(480, Math.round($.width + 300)), U = Math.min(680, T, P);
    let q = $.right - U;
    q = Math.max(8, Math.min(q, window.innerWidth - U - 8));
    let K = $.bottom + 4;
    const se = 420;
    K + se > window.innerHeight - 8 && (K = Math.max(8, $.top - se - 4)), p({ left: q, top: K, width: U });
  }, []);
  V(() => {
    if (!i) return;
    A();
    function R(P) {
      P.key === "Escape" && l(!1);
    }
    function $(P) {
      var U;
      const T = document.getElementById("nexus-chat-model-menu");
      (U = o.current) != null && U.contains(P.target) || T != null && T.contains(P.target) || l(!1);
    }
    return window.addEventListener("keydown", R), window.addEventListener("mousedown", $), window.addEventListener("resize", A), () => {
      window.removeEventListener("keydown", R), window.removeEventListener("mousedown", $), window.removeEventListener("resize", A);
    };
  }, [i, A]);
  function _(R) {
    R && C(Rp(R)), a(R), l(!1), d("");
  }
  const w = n ? "Loading…" : e.length ? g ? rs(g) : "Agent default" : "No LLM catalog", S = g ? Kr(Gr(g)) : null, k = g ? nc(g) : [], j = g && !k.length ? ss(g) : null, z = g ? os(g.intelligenceIndex) : null, D = g ? tc(g) : null, f = g ? ac(g) : null, M = g ? rc(g.availableHostingTypes, { preferred: g.preferredHostingType }) : [];
  return /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker", ref: o, children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat-model-picker-trigger",
        disabled: r || n || !e.length,
        "aria-haspopup": "listbox",
        "aria-expanded": i,
        title: D || void 0,
        "aria-label": D || void 0,
        onClick: () => {
          r || n || !e.length || l((R) => !R);
        },
        children: [
          S ? /* @__PURE__ */ s(sc, { provider: S }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-trigger-label", children: w }),
          k.length || j || z || M.length ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            M.length ? /* @__PURE__ */ s(oc, { badges: M }) : null,
            k.length || j ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-price-col", title: f || "Catalog price", children: [
              k.map((R) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${R.tone}`, children: [
                /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: R.label }),
                " ",
                R.text
              ] }, R.key)),
              !k.length && j ? /* @__PURE__ */ s(
                "span",
                {
                  className: `nexus-chat-model-price ${ts(
                    (g ? as(g) : null) ?? (g == null ? void 0 : g.chatPriceCreditsPerMillion)
                  )}`,
                  children: j
                }
              ) : null
            ] }) : null,
            z ? /* @__PURE__ */ s("span", { className: `nexus-chat-model-intel ${Kl(g == null ? void 0 : g.intelligenceIndex)}`, title: "Intelligence score", children: z }) : null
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
              onChange: (R) => d(R.target.value)
            }
          ) }),
          y.length && !c.trim() ? /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker-recent", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat-model-picker-section-label", children: "Recent" }),
            y.map((R) => /* @__PURE__ */ s(
              Xo,
              {
                model: R,
                active: R.id === t,
                onSelect: () => _(R.id)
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
                onClick: () => _(null),
                children: /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-name", children: /* @__PURE__ */ s("strong", { children: "Agent default" }) })
              }
            ),
            N.map((R) => /* @__PURE__ */ s(Xo, { model: R, active: R.id === t, onSelect: () => _(R.id) }, R.id)),
            N.length ? null : /* @__PURE__ */ s("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function sc({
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
          i.map((p) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${p.tone}`, children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: p.label }),
            " ",
            p.text
          ] }, p.key)),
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
    const p = Zp(r, Xp(i)), b = eg(i, p);
    if (!b) continue;
    const C = (p != null && p.id && Zo.test(String(p.id)) ? String(p.id) : null) || (i.inferenceCatalogModelId && Zo.test(String(i.inferenceCatalogModelId)) ? String(i.inferenceCatalogModelId) : null), v = C || (p == null ? void 0 : p.id) || b, y = C || (p != null && p.id ? p.id : v.startsWith("static:") ? v : `static:${v}`), N = Array.isArray(i.routes) ? i.routes : [], g = (o = N.find((w) => Array.isArray(w.pricing) && w.pricing.length)) == null ? void 0 : o.pricing, A = N.map((w) => w.hostingType || w.preferredHostingType).find((w) => typeof w == "string" && w), _ = lc({
      ...i,
      id: v,
      modelRef: y,
      displayName: (p == null ? void 0 : p.label) || i.name || i.displayName || b,
      name: (p == null ? void 0 : p.label) || i.name || i.displayName || b,
      category: i.category || (p == null ? void 0 : p.category) || "chat",
      capabilities: i.capabilities || (p == null ? void 0 : p.capabilities),
      externalModelId: i.externalModelId || (p == null ? void 0 : p.externalModelId) || b,
      preferredHostingType: i.preferredHostingType || A || (p == null ? void 0 : p.preferredHostingType),
      availableHostingTypes: i.availableHostingTypes || (p == null ? void 0 : p.availableHostingTypes),
      hostingType: i.hostingType || A || (p == null ? void 0 : p.preferredHostingType),
      dataPolicyBadges: i.dataPolicyBadges || (p == null ? void 0 : p.dataPolicyBadges),
      intelligenceIndex: i.intelligenceIndex ?? (p == null ? void 0 : p.intelligenceIndex),
      iconUrl: p == null ? void 0 : p.iconUrl,
      providerId: i.providerId || (p == null ? void 0 : p.providerId),
      providerIconUrl: p == null ? void 0 : p.iconUrl,
      costPricing: i.costPricing || g,
      suggestedCostPricing: i.suggestedCostPricing,
      chatPriceCreditsPerMillion: i.chatPriceCreditsPerMillion ?? (p == null ? void 0 : p.chatPriceCreditsPerMillion),
      visionSupported: i.visionSupported === !0 || (p == null ? void 0 : p.visionSupported) === !0,
      subscriptionId: c || void 0
    });
    _ && (_.modelRef = y, p ? a.set(v, ng(_, { ...p, id: v, modelRef: y })) : a.set(v, { ..._, id: v, modelRef: y }));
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
    const b = Sr(o);
    (ti(o) || !sg(b)) && (o = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (ti(o))
    throw new Error(ag(o));
  const i = ei(r) ? ni(Sr(r)) : [], l = ei(a) ? ni(Sr(a)) : [], c = Sr(o), d = rg({
    availableRows: i,
    catalogRows: l,
    entitlementsPayload: c
  }), m = c.defaultModel ?? c.defaultModelId, p = typeof m == "string" && m.trim() ? m.trim() : null;
  return Object.assign(d, { defaultModelId: p });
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
const Qe = Object.freeze({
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
  return fg.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? Qe.IMAGE : mg.test(n) || /\.pdf$/i.test(r) ? Qe.PDF : pg.test(n) || /\.html?$/i.test(r) ? Qe.HTML : gg.test(n) || /\.md$/i.test(r) ? Qe.MARKDOWN : bg.has(n) || /\.(docx|doc|odt)$/i.test(r) ? Qe.OFFICE_WORD : vg.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? Qe.TEXT : Qe.OFFICE_SHEET : _g.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? Qe.OFFICE_SLIDE : yg.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? Qe.TEXT : Qe.OTHER;
}
const Na = 2e5;
function Ig(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function Cg(e) {
  const n = await (await import("./jszip.min-DN0gYE6Q.js").then((l) => l.j)).default.loadAsync(e), r = Object.keys(n.files).filter((l) => /^ppt\/slides\/slide\d+\.xml$/i.test(l)).sort((l, c) => {
    var p, b;
    const d = Number(((p = l.match(/slide(\d+)/i)) == null ? void 0 : p[1]) || 0), m = Number(((b = c.match(/slide(\d+)/i)) == null ? void 0 : b[1]) || 0);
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
  if (!r && n !== Qe.OTHER)
    return { kind: "other", downloadUrl: null, message: "No URL available for this file." };
  if (n === Qe.IMAGE && r)
    return { kind: "image", objectUrl: r };
  if (n === Qe.PDF && r)
    return { kind: "pdf", objectUrl: r };
  if (!r)
    return { kind: "other", downloadUrl: null, message: "No preview available." };
  const a = await fetch(r);
  if (!a.ok)
    throw new Error(`Failed to fetch file (${a.status})`);
  const o = await a.arrayBuffer();
  if (n === Qe.TEXT)
    return { kind: "text", text: new TextDecoder().decode(o).slice(0, Na) };
  if (n === Qe.MARKDOWN) {
    const i = new TextDecoder().decode(o).slice(0, Na);
    return { kind: "markdown", html: dg(i, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === Qe.HTML) {
    const i = new TextDecoder().decode(o).slice(0, Na), l = ja(i, t.purify);
    return { kind: "html", srcdoc: ri(l) };
  }
  if (n === Qe.OFFICE_WORD) {
    const i = await import("./index-aTRBWGVt.js").then((m) => m.i), c = await (i.default || i).convertToHtml({ arrayBuffer: o }), d = ja((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: ri(d) };
  }
  if (n === Qe.OFFICE_SHEET) {
    const i = await import("./xlsx-sGWAEn_t.js"), l = i.read(o, { type: "array", cellDates: !0 }), c = l.SheetNames || [], d = c[0], m = d ? l.Sheets[d] : null, p = m ? i.utils.sheet_to_json(m, { header: 1, defval: "" }) : [], b = hg({
      sheetName: d || "Sheet",
      rows: p,
      sheets: c.map((C) => ({ name: C }))
    });
    return {
      kind: "office-sheet",
      sheetName: b.sheetName,
      rows: b.rows,
      sheets: c
    };
  }
  if (n === Qe.OFFICE_SLIDE)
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
  const [t, n] = I(null), [r, a] = I(null), [o, i] = I(!0);
  return V(() => {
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
function Ag({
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
  onUpload: p
}) {
  if (!e) return null;
  const b = async () => {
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
      d(Sa(y, "Failed to create workspace"));
      return;
    }
    c();
  }, C = async (y) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const N = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: y.id
    });
    if ((N == null ? void 0 : N.ok) === !1) {
      d(Sa(N, "Failed to remove item"));
      return;
    }
    c();
  }, v = async () => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const y = await t.send("anx.workspace.unlink", {
      workspaceId: r.id,
      conversationId: n || void 0
    });
    if ((y == null ? void 0 : y.ok) === !1) {
      d(Sa(y, "Failed to unlink workspace"));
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
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: () => void v(), children: "Unlink" })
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
                onClick: () => void C(y),
                children: "Remove"
              }
            )
          ] }, y.id)) })
        ] }) : null,
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: p, children: "Upload" }),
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
function si({
  card: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = I(null), [o, i] = I(!1), l = async (c) => {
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
    Tg,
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
function Tg({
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
  const [a, o] = I([]), [i, l] = I(""), [c, d] = I(!1), [m, p] = I(null), [b, C] = I(e.rememberDecision === !0), [v, y] = I("user"), [N, g] = I(""), A = (S) => {
    o((k) => e.multiSelect ? k.includes(S) ? k.filter((j) => j !== S) : [...k, S] : k.includes(S) ? [] : [S]);
  }, _ = a.length > 0 || i.trim().length > 0, w = async () => {
    if (_) {
      d(!0), p(null);
      try {
        const S = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: i.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: b, scope: v, why: N.trim() || null } } : {}
        });
        if (S && typeof S == "object" && "ok" in S && S.ok === !1) {
          p(S.message || "Failed to send answer");
          return;
        }
        r == null || r();
      } catch (S) {
        p(S instanceof Error ? S.message : String(S));
      } finally {
        d(!1);
      }
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card nexus-ask-choice", role: "region", "aria-label": "Agent question", children: [
    /* @__PURE__ */ s("strong", { children: e.question }),
    e.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.summary }) : null,
    /* @__PURE__ */ s("div", { className: "nexus-ask-choice__options", children: e.options.map((S) => /* @__PURE__ */ u("label", { className: "nexus-ask-choice__option", children: [
      /* @__PURE__ */ s(
        "input",
        {
          type: e.multiSelect ? "checkbox" : "radio",
          name: `ask-${e.questionId}`,
          checked: a.includes(S.id),
          disabled: c,
          onChange: () => A(S.id)
        }
      ),
      " ",
      S.label,
      S.recommended ? /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: " (recommended)" }) : null,
      S.description ? /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        " — ",
        S.description
      ] }) : null
    ] }, S.id)) }),
    /* @__PURE__ */ s(
      "input",
      {
        className: "nexus-ask-choice__custom",
        type: "text",
        placeholder: "Or type your own answer…",
        "aria-label": "Type your own answer",
        value: i,
        disabled: c,
        onChange: (S) => l(S.target.value)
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
            onChange: (S) => C(S.target.checked)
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
              onChange: (S) => y(S.target.value),
              children: Pg.map((S) => /* @__PURE__ */ s("option", { value: S.id, children: S.label }, S.id))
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
            value: N,
            disabled: c,
            onChange: (S) => g(S.target.value)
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
        onClick: () => void w(),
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
  const [r, a] = I(null), [o, i] = I(!1), l = async (c) => {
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
  var y;
  const [l, c] = I(null), [d, m] = I(!1), [p, b] = I(
    (y = e.scopeChoices) != null && y[0] ? `${e.scopeChoices[0].kind}:${e.scopeChoices[0].id}` : ""
  ), C = async (N, g) => {
    var S;
    const _ = di({
      grantId: e.grantId,
      decision: N,
      selectedScope: g,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const k = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: _
      });
      if (k.ok) {
        o();
        return;
      }
      c(k.message || "Failed to record decision");
      return;
    }
    const w = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: _
    }));
    if (w && w.ok === !1) {
      c(((S = w.error) == null ? void 0 : S.message) || w.message || "Failed to record decision");
      return;
    }
    o();
  }, v = async (N) => {
    var _;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    m(!0), c(null);
    const g = (e.scopeChoices || []).find((w) => `${w.kind}:${w.id}` === p), A = g && !g.isLeaf ? { kind: g.kind, id: g.id } : null;
    try {
      if (a === "client-tool-result") {
        await C(N, A);
        return;
      }
      if (!(t != null && t.send)) {
        o();
        return;
      }
      const w = di({
        grantId: e.grantId,
        decision: N,
        selectedScope: A,
        transport: "command"
      }), S = await t.send(w.command, w.payload);
      if ((S == null ? void 0 : S.kind) === "sca_required" || (S == null ? void 0 : S.responseCode) === 202) {
        i == null || i({
          authRequestId: S.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((S == null ? void 0 : S.ok) === !1) {
        if (ui(S)) {
          await C(N, A);
          return;
        }
        c(((_ = S.error) == null ? void 0 : _.message) || S.message || "Failed to record decision");
        return;
      }
      o();
    } catch (w) {
      if (ui(w))
        try {
          await C(
            N,
            g && !g.isLeaf ? { kind: g.kind, id: g.id } : null
          );
          return;
        } catch (S) {
          c(S instanceof Error ? S.message : String(S));
          return;
        }
      c(w instanceof Error ? w.message : String(w));
    } finally {
      m(!1);
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Data access approval", children: [
    /* @__PURE__ */ s("strong", { children: "Data access required" }),
    /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.message }),
    (e.scopeChoices || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__grant-scopes", children: (e.scopeChoices || []).map((N) => {
      const g = `${N.kind}:${N.id}`;
      return /* @__PURE__ */ u("label", { children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "radio",
            name: "data-access-scope",
            checked: p === g,
            onChange: () => b(g)
          }
        ),
        " ",
        N.label
      ] }, g);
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
function Lg(e) {
  return [...e.commandNames || [], ...e.command ? [e.command] : []].filter((t, n, r) => t.trim() && r.indexOf(t) === n).slice(0, 6);
}
function fi(e) {
  return !!(e.requiredOnboardingType && !e.onboardingSatisfied);
}
async function mi(e, t, n) {
  var o, i, l, c, d, m, p;
  if (!(e != null && e.send)) return { kind: "ok" };
  const r = await e.send("anx.ai-agents.elevations.respond", {
    elevationId: t,
    decision: n
  });
  if ((r == null ? void 0 : r.kind) === "sca_required" || (r == null ? void 0 : r.responseCode) === 202)
    return { kind: "sca", authRequestId: r.authRequestId ?? null };
  if (!((r == null ? void 0 : r.ok) === !0 || (r == null ? void 0 : r.kind) === "ok" || (r == null ? void 0 : r.responseCode) === 200 || ((o = r == null ? void 0 : r.response) == null ? void 0 : o.responseCode) === 200)) {
    const b = ((i = r == null ? void 0 : r.error) == null ? void 0 : i.message) || ((c = (l = r == null ? void 0 : r.errorObjects) == null ? void 0 : l[0]) == null ? void 0 : c.message) || ((p = (m = (d = r == null ? void 0 : r.response) == null ? void 0 : d.errorObjects) == null ? void 0 : m[0]) == null ? void 0 : p.message) || (r == null ? void 0 : r.message) || "Failed to record decision";
    return n !== "deny" && /in status 'active'/.test(b) ? { kind: "ok" } : { kind: "error", message: b };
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
  const [i, l] = I(null), [c, d] = I(null), [m, p] = I(!1);
  if (!e.length) return null;
  const b = e.filter((g) => g.elevationId && !fi(g)), C = async (g, A) => {
    const _ = String(g.elevationId || "").trim();
    if (!_) {
      l("Missing elevationId");
      return;
    }
    d(_), l(null);
    try {
      const w = await mi(t, _, A);
      if (w.kind === "sca") {
        o == null || o({
          authRequestId: w.authRequestId,
          command: "anx.ai-agents.elevations.respond"
        });
        return;
      }
      if (w.kind === "error") {
        l(w.message);
        return;
      }
      a(e.filter((S) => S.elevationId !== _)), await pi(n, {
        callId: g.callId,
        conversationId: g.conversationId ?? r,
        decision: A
      });
    } catch (w) {
      l(w instanceof Error ? w.message : String(w));
    } finally {
      d(null);
    }
  }, v = async (g) => {
    if (!b.length) return;
    p(!0), l(null);
    const A = [...e], _ = [], w = /* @__PURE__ */ new Set();
    let S;
    try {
      for (const k of b) {
        const j = String(k.elevationId || "").trim();
        if (!j) continue;
        const z = await mi(t, j, g);
        if (z.kind === "sca") {
          o == null || o({
            authRequestId: z.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (z.kind === "error") {
          _.push(`${k.pack || j}: ${z.message}`);
          continue;
        }
        const D = A.findIndex((M) => M.elevationId === j);
        D >= 0 && A.splice(D, 1);
        const f = String(k.callId || "").trim();
        f && (w.add(f), S = S ?? k.conversationId);
      }
      a(A), _.length && l(_[0]);
      for (const k of w)
        await pi(n, {
          callId: k,
          conversationId: S ?? r,
          decision: g
        });
    } catch (k) {
      l(k instanceof Error ? k.message : String(k));
    } finally {
      p(!1);
    }
  }, y = m || c != null, N = e.length > 1;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-dock", role: "region", "aria-label": "Permission elevation", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__elevation-head", children: /* @__PURE__ */ s("strong", { children: N ? `Permissions needed (${e.length})` : "Permission needed" }) }),
    N && b.length > 1 ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          disabled: y,
          onClick: () => void v("deny"),
          children: "Deny all"
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: y,
          onClick: () => void v("allow_session"),
          children: "Allow all for conversation"
        }
      )
    ] }) : null,
    /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-items", children: e.map((g) => {
      const A = String(g.elevationId || ""), _ = fi(g), w = Lg(g), S = c === A || m;
      return /* @__PURE__ */ u("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-item-head", children: [
          g.pack ? /* @__PURE__ */ s("span", { className: "nexus-chat__elevation-pack", children: g.pack }) : null,
          /* @__PURE__ */ s("p", { className: "nexus-chat__elevation-reason", children: g.reason || g.message || "This action needs your approval before the agent can continue." })
        ] }),
        w.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-commands", children: w.map((k) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ s("code", { children: k }) }, k)) }) : null,
        _ ? /* @__PURE__ */ u("div", { className: "nexus-chat__error", children: [
          "Complete ",
          g.requiredOnboardingType,
          " onboarding before granting this permission."
        ] }) : /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: S,
              onClick: () => void C(g, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: S,
              onClick: () => void C(g, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: S,
              onClick: () => void C(g, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: S,
              onClick: () => void C(g, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        _ ? null : /* @__PURE__ */ u("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ s("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, A || w[0] || g.pack || "elevation");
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
  var P;
  const [o, i] = I([]), [l, c] = I("me"), [d, m] = I({ v: 1 }), [p, b] = I([]), [C, v] = I(null), [y, N] = I(null), [g, A] = I(null), [_, w] = I(!1), [S, k] = I(null), j = me(
    () => [{ kind: "me", id: "me", label: "Me" }, ...o],
    [o]
  ), z = oe(async () => {
    if (n != null && n.send)
      try {
        const T = await n.send("anx.ai-agents.virtual-employees.list", {}), U = xi(T);
        i(
          U.map((q) => {
            if (!q || typeof q != "object") return null;
            const K = q, se = String(K.id || K._id || K.virtualEmployeeId || "");
            if (!se) return null;
            const X = String(K.displayName || K.name || se);
            return { kind: "agent", id: se, label: X };
          }).filter((q) => !!q)
        );
      } catch {
        i([]);
      }
  }, [n]), D = oe(async () => {
    if (n != null && n.send) {
      v(null);
      try {
        const T = await n.send("anx.inference.avatar-assets.list", {}), U = xi(T).map(Dg).filter((K) => !!K), q = a || null;
        b(
          U.filter(
            (K) => K.visibility === "public" && K.validationStatus === "verified" ? !0 : q != null && K.ownerId === q
          )
        );
      } catch (T) {
        v(
          T instanceof Error ? T.message : "Avatar catalog unavailable (commands may not be deployed yet)."
        ), b([]);
      }
    }
  }, [n, a]);
  if (V(() => {
    e && (z(), D());
  }, [e, z, D]), V(() => {
    const T = _i.get(l) || { v: 1 };
    m(Rr(T, { v: 1 })), N(null), A(null);
  }, [l]), !e) return null;
  const f = (T) => {
    m((U) => Rr(U, { ...T, v: 1 }));
  }, M = async () => {
    if (d.vrmUrl && String(d.vrmUrl).startsWith("blob:")) {
      N("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    if (d.gestureManifestUrl && String(d.gestureManifestUrl).startsWith("blob:")) {
      N("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    w(!0), N(null), A(null);
    const T = { ...d, v: 1 };
    _i.set(l, T);
    const U = Gi(T);
    try {
      if (!(n != null && n.send)) {
        A("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const q = await n.send("anx.users.profile.update", {
          profile: U,
          ...U
        });
        if ((q == null ? void 0 : q.ok) === !1) {
          N(q.message || "Profile update failed");
          return;
        }
      } else {
        const q = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: U.presence,
          vrmUrl: U.vrmUrl,
          avatar3dUrl: U.avatar3dUrl,
          publicProfile: U
        });
        if ((q == null ? void 0 : q.ok) === !1) {
          N(q.message || "Agent update failed");
          return;
        }
      }
      A("Saved");
    } catch (q) {
      N(q instanceof Error ? q.message : String(q));
    } finally {
      w(!1);
    }
  }, R = async (T) => {
    if (!(!T || !(n != null && n.send))) {
      k(null), w(!0);
      try {
        const U = await T.arrayBuffer(), q = new Uint8Array(U);
        let K = "";
        for (let Ne = 0; Ne < q.length; Ne += 1) K += String.fromCharCode(q[Ne]);
        const se = btoa(K), X = T.name.toLowerCase(), Z = X.endsWith(".vrma") ? "vrma" : X.endsWith(".vrm") ? "vrm" : void 0, ue = await n.send("anx.inference.avatar-assets.upload", {
          filename: T.name,
          mimeType: T.type || "application/octet-stream",
          dataBase64: se,
          visibility: "private",
          license: "owner",
          ...Z ? { kind: Z } : {}
        });
        if ((ue == null ? void 0 : ue.ok) === !1) {
          k(ue.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const pe = ue.responseObject || ue.data, xe = pe && typeof pe.id == "string" ? pe.id : null;
        if (xe) {
          const Ne = vi({
            id: xe,
            url: pe == null ? void 0 : pe.url,
            kind: (pe == null ? void 0 : pe.kind) || Z,
            validationStatus: (pe == null ? void 0 : pe.validationStatus) || "pending_admin"
          });
          Ne ? f(Ne) : k("Upload did not return a catalog URL.");
        } else
          k("Upload did not return a catalog asset id.");
        await D();
      } catch (U) {
        k(
          U instanceof Error ? U.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        w(!1);
      }
    }
  }, $ = async (T, U) => {
    if (!(!(n != null && n.send) || !r)) {
      w(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: T,
          validationStatus: U
        }), await D();
      } catch (q) {
        v(q instanceof Error ? q.message : "set-validation failed");
      } finally {
        w(!1);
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
                const U = T.target.value || null;
                if (U != null && U.startsWith("blob:")) {
                  k("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                f({
                  vrmUrl: U,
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
                const U = T.target.value || null;
                if (U != null && U.startsWith("blob:")) {
                  k("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                f({
                  gestureManifestUrl: U,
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
              onChange: (T) => f({ defaultMood: T.target.value || null })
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
              onChange: (T) => f({ voiceId: T.target.value || null, fishVoiceId: T.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__config-field nexus-chat__config-check", children: [
          /* @__PURE__ */ s(
            "input",
            {
              type: "checkbox",
              checked: ((P = d.settings) == null ? void 0 : P.lip_sync_enabled) !== !1,
              onChange: (T) => f({ settings: { ...d.settings, lip_sync_enabled: T.target.checked } })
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
              disabled: _ || !n,
              onChange: (T) => {
                var U;
                return void R(((U = T.target.files) == null ? void 0 : U[0]) || null);
              }
            }
          ),
          S ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: S }) : null,
          /* @__PURE__ */ s("ul", { className: "nexus-chat__asset-list", children: p.map((T) => {
            var U, q;
            return /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !T.url || T.url.startsWith("blob:"),
                  onClick: () => {
                    const K = vi(T);
                    K && f(K);
                  },
                  children: "Use"
                }
              ),
              Lh(T) && T.url && !T.url.startsWith("blob:") ? /* @__PURE__ */ s(
                zt,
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
                  ((U = T.details) == null ? void 0 : U.clamav) == null ? "—" : JSON.stringify(T.details.clamav)
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "aiReview: ",
                  ((q = T.details) == null ? void 0 : q.aiReview) == null ? "null" : JSON.stringify(T.details.aiReview)
                ] })
              ] }),
              r ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: _,
                    onClick: () => void $(T.id, "verified"),
                    children: "Verify"
                  }
                ),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: _,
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
            disabled: _,
            onClick: () => void M(),
            children: "Save presence"
          }
        ) }),
        y ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: y }) : null,
        g ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: g }) : null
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
  const [t, n] = I("all"), [r, a] = I(""), [o, i] = I(!1), [l, c] = I(!1), [d, m] = I(() => Wg(!1)), [p, b] = I({}), [C, v] = I(null), y = G(null), g = e.identities.filter((f) => !e.hiddenKeys.includes(f.key)).length > 1, A = me(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), _ = (f) => {
    if (!f) return null;
    const M = e.identities.find((R) => R.orgId === f);
    return (M == null ? void 0 : M.label) || null;
  }, w = me(() => {
    const f = Ii.find((M) => M.id === t);
    return f ? `Filter: ${f.label}` : "Filter";
  }, [t]), { rows: S, nestedByParent: k } = me(() => {
    const f = r.trim().toLowerCase(), { parents: M, children: R } = $m(e.rows), $ = /* @__PURE__ */ new Map();
    for (const T of M) {
      const U = Um(T, e.rows, {
        parentFocused: T.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      U.length && $.set(T.conversationId, U);
    }
    let P = [...M, ...R].filter((T) => Sm(T, t)).filter((T) => !f || `${T.title} ${T.summary} ${T.agentName || ""}`.toLowerCase().includes(f) ? !0 : kn(T) ? !1 : ($.get(T.conversationId) || []).some(
      (q) => `${q.title} ${q.summary}`.toLowerCase().includes(f)
    )).sort((T, U) => U.updatedAt - T.updatedAt);
    return d && (P = Bm(P, { isActive: (T) => T.id === e.activeRowId })), { rows: P, nestedByParent: $ };
  }, [e.rows, e.activeRowId, t, r, d]), j = () => {
    i(!1), c(!1), v(null);
  };
  V(() => {
    const f = (M) => {
      const R = y.current;
      R && M.target instanceof Node && R.contains(M.target) || (j(), b(($) => Object.values($).some(Boolean) ? {} : $));
    };
    return document.addEventListener("pointerdown", f, !0), () => document.removeEventListener("pointerdown", f, !0);
  }, []);
  const z = () => {
    m((f) => (zg(!f), !f));
  }, D = (f, M) => {
    M.preventDefault(), M.stopPropagation(), i(!1), c(!1), v({ row: f, x: M.clientX || 0, y: M.clientY || 0 });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__inbox", ref: y, children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ u("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ s("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ s(Sf, { className: "nexus-chat__session-search-icon", size: 14 }),
        /* @__PURE__ */ s(
          "input",
          {
            value: r,
            type: "search",
            onChange: (f) => a(f.target.value),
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
            title: w,
            "aria-label": w,
            "aria-haspopup": "listbox",
            "aria-expanded": o,
            onClick: (f) => {
              f.stopPropagation(), c(!1), i((M) => !M);
            },
            children: /* @__PURE__ */ s(kf, { size: 14 })
          }
        ),
        o ? /* @__PURE__ */ s("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: Ii.map((f) => /* @__PURE__ */ s(
          "li",
          {
            role: "option",
            "aria-selected": t === f.id,
            className: `nexus-chat__session-dropdown-item${t === f.id ? " is-active" : ""}`,
            onClick: (M) => {
              M.stopPropagation(), n(f.id), i(!1);
            },
            children: f.label
          },
          f.id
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
            onClick: (f) => {
              f.stopPropagation(), i(!1), c((M) => !M);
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
                  onClick: (f) => {
                    var M;
                    f.stopPropagation(), c(!1), (M = e.onNewConversation) == null || M.call(e, "new-agent");
                  },
                  children: "Message agent"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (f) => {
                    var M;
                    f.stopPropagation(), c(!1), (M = e.onNewConversation) == null || M.call(e, "new-dm");
                  },
                  children: "Direct message"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (f) => {
                    var M;
                    f.stopPropagation(), c(!1), (M = e.onNewConversation) == null || M.call(e, "new-group");
                  },
                  children: "New group"
                }
              )
            ]
          }
        ) : null
      ] })
    ] }),
    e.identities.length > 1 ? /* @__PURE__ */ s("div", { className: "nexus-chat__identity-row", role: "toolbar", "aria-label": "Identities", children: e.identities.map((f) => {
      const M = e.hiddenKeys.includes(f.key), R = Om(f, e.identityStatus), $ = Bl(R), P = Hg(f);
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${f.orgId ? "" : " nexus-chat__identity-chip--private"}${M ? " is-hidden" : ""}${$ ? " is-error" : ""}`,
          title: Ci(f, M, R),
          "aria-label": Ci(f, M, R),
          "aria-pressed": !M,
          onClick: (T) => {
            T.stopPropagation(), e.onToggleIdentity(f.key);
          },
          children: P ? /* @__PURE__ */ s(
            zt,
            {
              src: P,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: yn(f.label) })
            }
          ) : /* @__PURE__ */ s("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: yn(f.label) }) })
        },
        f.key
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-quickbar", children: [
      /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: `nexus-chat__session-archive${e.archivedActive ? " is-active" : ""}`,
          onClick: (f) => {
            var M;
            f.stopPropagation(), (M = e.onOpenArchived) == null || M.call(e);
          },
          children: [
            /* @__PURE__ */ s(Tf, { size: 12 }),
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
          onClick: (f) => {
            f.stopPropagation(), z();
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
      e.loading && !S.length ? [0, 1, 2, 3].map((f) => /* @__PURE__ */ s("div", { className: "nexus-chat__skeleton" }, f)) : null,
      !e.loading && !S.length ? /* @__PURE__ */ s("p", { className: "nexus-chat__empty", children: "No conversations yet. Start a chat with an agent." }) : null,
      S.map((f) => {
        var q;
        const M = qa(f, e.highlightAgentId), R = Lm(f, _(f.orgId)), $ = Rm(f, e.activityConnectionStatus || "disconnected"), P = k.get(f.conversationId) || [], T = !!p[f.conversationId], U = P.filter((K) => K.streaming).length;
        return /* @__PURE__ */ u(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === f.id ? " is-active" : ""}${M ? " nexus-chat__session-row--highlight" : ""}${T ? " is-nest-open" : ""}`,
            "aria-current": M ? "true" : void 0,
            onClick: () => e.onOpen(f),
            onContextMenu: (K) => D(f, K),
            children: [
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
                $a(f, g) ? /* @__PURE__ */ s(
                  zt,
                  {
                    src: $a(f, g) || "",
                    alt: ((q = f.ownerAttribution) == null ? void 0 : q.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-face", children: f.avatarUrl ? /* @__PURE__ */ s(
                    zt,
                    {
                      src: f.avatarUrl,
                      alt: "",
                      fallback: yn(f.avatarName || f.title)
                    }
                  ) : /* @__PURE__ */ s("span", { className: "nexus-chat__session-initials", children: yn(f.avatarName || f.title) }) }),
                  /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${$}`,
                      title: Pm($),
                      "aria-hidden": "true"
                    }
                  ),
                  f.kind === "agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--ai", children: "AI" }) : f.kind === "group" || f.kind === "room" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--group", children: "G" }) : null
                ] })
              ] }),
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-body", children: [
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-top", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-title", children: f.title }),
                  A.has(f.conversationId) ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--approval",
                      title: "Tool run awaiting approval",
                      children: "Approval"
                    }
                  ) : null,
                  f.streaming ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--streaming",
                      title: "Generating",
                      children: "…"
                    }
                  ) : null,
                  f.backgroundSubAgentCompleted && !P.length ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--done",
                      title: "Background subagent finished",
                      children: "Done"
                    }
                  ) : null,
                  f.unreadCount > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-unread", children: f.unreadCount }) : null,
                  /* @__PURE__ */ s(jg, { conversationId: f.conversationId, title: `Voice: ${f.title}` })
                ] }),
                P.length || f.activeSubAgentCount || f.summary || R ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-subtitle", children: [
                  P.length ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${U ? " is-live" : ""}${T ? " is-open" : ""}`,
                      "aria-expanded": T,
                      title: U ? `${U} running · click to ${T ? "collapse" : "expand"}` : `Subagents · click to ${T ? "collapse" : "expand"}`,
                      onClick: (K) => {
                        K.stopPropagation(), b((se) => se[f.conversationId] ? {} : { [f.conversationId]: !0 });
                      },
                      children: [
                        U ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: U && U === P.length ? U === 1 ? "1 subagent" : `${U} subagents` : U ? `${U}/${P.length} subagents` : P.length === 1 ? "1 subagent" : `${P.length} subagents` }),
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: T ? "▾" : "▸" })
                      ]
                    }
                  ) : f.activeSubAgentCount ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: f.activeSubAgentCount === 1 ? "1 subagent" : `${f.activeSubAgentCount} subagents` })
                  ] }) : f.summary ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-subtitle-text", children: f.summary }) : null,
                  R && !P.length && !f.activeSubAgentCount ? /* @__PURE__ */ s("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${R.tone}`, children: R.text }) : null
                ] }) : null,
                T && P.length ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest", role: "list", onClick: (K) => K.stopPropagation(), children: P.map((K) => /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${K.id === e.activeRowId ? " is-active" : ""}${K.streaming ? " is-live" : ""}`,
                    title: K.title,
                    onClick: (se) => {
                      se.stopPropagation(), e.onOpen(K);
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
                  "aria-label": `Actions for ${f.title}`,
                  onClick: (K) => D(f, K),
                  children: /* @__PURE__ */ s(Af, { size: 14 })
                }
              )
            ]
          },
          f.id
        );
      })
    ] }),
    C ? /* @__PURE__ */ s(
      "div",
      {
        className: "nexus-chat__session-menu-root",
        role: "presentation",
        onClick: () => v(null),
        onContextMenu: (f) => {
          f.preventDefault(), v(null);
        },
        children: /* @__PURE__ */ s(
          "ul",
          {
            className: "nexus-chat__session-context",
            role: "menu",
            style: { top: C.y, left: C.x },
            children: qg(C.row).map((f) => /* @__PURE__ */ s(
              "li",
              {
                role: "menuitem",
                onClick: (M) => {
                  var R;
                  M.stopPropagation(), v(null), (R = e.onRowAction) == null || R.call(e, f, C.row);
                },
                children: Fg[f]
              },
              f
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
    const p = n.get(m);
    if (!p) continue;
    let b = r.get(c);
    b || (b = [], r.set(c, b), a.set(c, /* @__PURE__ */ new Set()));
    const C = String(p.id || "").trim();
    !C || a.get(c).has(C) || (a.get(c).add(C), b.push(p));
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
function Ai(e, t = Date.now()) {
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
function Ti(e) {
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
  const [t, n] = I(""), [r, a] = I(""), [o, i] = I("general"), [l, c] = I(!1);
  V(() => {
    e.open && (n(""), a(""), i("general"), c(!1));
  }, [e.open]), V(() => {
    if (!e.open) return;
    const v = (y) => {
      y.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", v), () => document.removeEventListener("keydown", v);
  }, [e.open, e.onClose]);
  const d = me(() => {
    if (e.mode === "agent" && o === "apps")
      return Xg(e.apps || []).map((y) => ({
        ...y,
        contacts: Ni(y.contacts, t)
      }));
    const v = Ni(
      Gg(Vg(e.contacts, e.mode)),
      t
    );
    return Kg(v, e.mode, o);
  }, [e.contacts, e.mode, e.apps, o, t]), m = me(
    () => d.reduce((v, y) => v + y.contacts.length, 0),
    [d]
  ), p = me(
    () => new Set((e.resumableContactIds || []).map((v) => String(v || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  if (!e.open) return null;
  const b = e.mode === "agent", C = (v) => e.onSelect({
    contact: v,
    name: r.trim(),
    forceNew: b ? !0 : l
  });
  return /* @__PURE__ */ u("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": Ti(e.mode), children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__picker-backdrop", onClick: e.onClose }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ u("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ s("strong", { children: Ti(e.mode) }),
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
            placeholder: Mi(e.mode, o),
            "aria-label": Mi(e.mode, o),
            onChange: (v) => n(v.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          d.map((v) => /* @__PURE__ */ u("li", { className: "nexus-chat__picker-group", children: [
            v.label ? /* @__PURE__ */ s("div", { className: "nexus-chat__picker-group-label", children: v.label }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__picker-group-list", children: v.contacts.map((y) => {
              var A;
              const N = Zg(y), g = b ? (A = e.lastByContactId) == null ? void 0 : A[N] : void 0;
              return /* @__PURE__ */ u("li", { className: "nexus-chat__picker-item", children: [
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": "false",
                    className: "nexus-chat__picker-row",
                    disabled: e.saving,
                    onClick: () => C(y),
                    children: [
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-avatar", children: y.avatarUrl ? /* @__PURE__ */ s(
                        zt,
                        {
                          src: y.avatarUrl,
                          alt: "",
                          fallback: yn(y.name)
                        }
                      ) : yn(y.name) }),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-name", children: y.name }),
                      e.mode === "dm" && p.has(N) ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
                      y.type === "asset_agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Asset" }) : null
                    ]
                  }
                ),
                b ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-row-actions", children: [
                  g && e.onOpenLast ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__picker-row-action",
                      disabled: e.saving,
                      title: `Open the last conversation (${Ai(g.updatedAt)})`,
                      onClick: () => {
                        var _;
                        return (_ = e.onOpenLast) == null ? void 0 : _.call(e, y);
                      },
                      children: [
                        "Open last · ",
                        Ai(g.updatedAt)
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
                      onClick: () => C(y),
                      children: "New Chat"
                    }
                  )
                ] }) : null
              ] }, y.id);
            }) })
          ] }, v.id)),
          m ? null : /* @__PURE__ */ s("li", { className: "nexus-chat__picker-empty", children: Qg(e.mode, o) })
        ] })
      ] })
    ] })
  ] });
}
function Aa(e, t) {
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
    grants: [...Aa(r, ["items", "grants"]), ...Aa(a, ["items", "grants"])],
    installs: Aa(o, ["installs"]),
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
  const [t, n] = I(""), [r, a] = I([]), [o, i] = I([]), [l, c] = I([]), [d, m] = I(String(Or));
  V(() => {
    e.open && (n(""), a([]), i([]), c([]), m(String(Or)));
  }, [e.open]), V(() => {
    if (!e.open) return;
    const g = (A) => {
      A.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", g), () => document.removeEventListener("keydown", g);
  }, [e.open, e.onCancel]);
  const p = me(() => ty(e.contacts), [e.contacts]), b = me(() => ny(e.contacts), [e.contacts]), C = me(() => ry(e.contacts), [e.contacts]), v = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const y = (g, A, _) => {
    A(g.includes(_) ? g.filter((w) => w !== _) : [...g, _]);
  }, N = () => {
    if (!v) return;
    const g = [
      ...r.map((_) => p.find((w) => w.key === _)).filter((_) => !!_).map((_) => ({ type: "agent", id: _.id, displayName: _.label })),
      ...o.map((_) => b.find((w) => w.key === _)).filter((_) => !!_).map((_) => ({
        type: "asset_agent",
        id: _.id,
        assetAgentKey: _.assetAgentKey,
        displayName: _.label
      }))
    ], A = l.map((_) => C.find((w) => w.key === _)).filter((_) => !!_).map((_) => ({ type: "user", id: _.id, displayName: _.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: g,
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
      ] }) : /* @__PURE__ */ u(ut, { children: [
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
                g.key === "Enter" && (g.preventDefault(), N());
              }
            }
          )
        ] }),
        p.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: p.map((g) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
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
        b.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Asset agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: b.map((g) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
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
        C.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "People" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: C.map((g) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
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
          /* @__PURE__ */ s("select", { value: d, onChange: (g) => m(g.target.value), children: ay.map((g) => /* @__PURE__ */ s("option", { value: g.value, children: g.label }, g.value)) })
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
              onClick: N,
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
  const o = r.map((m, p) => {
    const b = Math.max(0, Math.min(100, Math.round(m.pct))), C = {
      category: m.category,
      label: wy(m.category),
      pct: b,
      color: Li[p % Li.length] || "#aaaaaa",
      offset: a
    };
    return a -= b, C;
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
  const [r, a] = I(!1), [o, i] = I(!1), [l, c] = I(null), d = e == null ? void 0 : e.usage, m = n ?? (e == null ? void 0 : e.conversationId) ?? null, p = !!(m && !(e != null && e.roomId) && (t != null && t.compactConversation)), b = yc({
    snapshot: d == null ? void 0 : d.contextSnapshot,
    tokensUsed: d == null ? void 0 : d.tokensUsed,
    maxContextTokens: d == null ? void 0 : d.maxContextTokens
  }), C = za(d), v = () => {
    !m || !t || (i(!0), c(null), t.compactConversation({ conversationId: m }).catch((y) => c(y instanceof Error ? y.message : "Compact failed")).finally(() => i(!1)));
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
        children: /* @__PURE__ */ s(vn, { usage: d, compact: !0 })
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
          /* @__PURE__ */ s(Fa, { model: b }),
          b.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: b.slices.map((y) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: y.color } }),
              y.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              y.pct,
              "%"
            ] })
          ] }, y.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: b.tokenLabel }),
          C.hasAny ? /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(vn, { usage: d }) }) : null,
          p ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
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
const Bi = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function Ta(e) {
  const t = e.trim();
  if (!t || Bi.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || Bi.test(r) ? null : r;
}
function Ny(e) {
  const t = Ta(e.label || "");
  if (t) return t;
  const n = Ta(e.externalModelId || "");
  return n || Ta(e.id || "");
}
function Sy(e) {
  const t = Kr(Gr(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function Ay(e) {
  if (!e) return null;
  const t = {
    name: Ny(e),
    author: Sy(e),
    price: ss(e),
    intel: os(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function Ty(e, t, n) {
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
  effectiveModel: p = null,
  modelsError: b = null,
  chat: C = null,
  conversationId: v = null
}) {
  const [y, N] = I(!1), [g, A] = I(!1), [_, w] = I(null), S = e == null ? void 0 : e.usage, k = v ?? (e == null ? void 0 : e.conversationId) ?? null, j = !!(k && !(e != null && e.roomId) && (C != null && C.compactConversation)), z = () => {
    !k || !C || (A(!0), w(null), C.compactConversation({ conversationId: k }).catch((P) => w(P instanceof Error ? P.message : "Compact failed")).finally(() => A(!1)));
  }, D = yc({
    snapshot: S == null ? void 0 : S.contextSnapshot,
    tokensUsed: S == null ? void 0 : S.tokensUsed,
    maxContextTokens: S == null ? void 0 : S.maxContextTokens
  }), f = t.length ? Ay(p ?? null) : null, M = Ey(D), R = za(S), $ = My({
    modelsError: b,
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
      $ ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: b ? "alert" : void 0, children: $ }) : null,
      f ? /* @__PURE__ */ u("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        f.name ? /* @__PURE__ */ s("strong", { children: f.name }) : null,
        f.author ? /* @__PURE__ */ s("span", { children: f.author }) : null,
        f.price ? /* @__PURE__ */ s("span", { title: "Catalog price", children: f.price }) : null,
        f.intel ? /* @__PURE__ */ s("span", { title: "Intelligence score", children: f.intel }) : null
      ] }) : null,
      M ? /* @__PURE__ */ u("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ s(Fa, { model: D }),
        D.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: D.slices.map((P) => /* @__PURE__ */ u("li", { children: [
          /* @__PURE__ */ u("span", { children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: P.color } }),
            P.label
          ] }),
          /* @__PURE__ */ u("span", { children: [
            P.pct,
            "%"
          ] })
        ] }, P.category)) }) : D.tokenLabel && D.tokenLabel !== "—" ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: D.tokenLabel }) : null
      ] }) : null,
      R.hasAny ? /* @__PURE__ */ s("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ s(vn, { usage: S }) }) : null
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
        onClick: () => N(!0),
        children: /* @__PURE__ */ s(vn, { usage: S, compact: !0 })
      }
    ),
    y ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => N(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (P) => P.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => N(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Fa, { model: D }),
          D.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: D.slices.map((P) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: P.color } }),
              P.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              P.pct,
              "%"
            ] })
          ] }, P.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: D.tokenLabel }),
          /* @__PURE__ */ s(vn, { usage: S }),
          j ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: g,
              onClick: z,
              children: g ? "Compacting…" : "Compact"
            }
          ) }) : null,
          _ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: _ }) : null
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
        ), p = km(m, ["conversations", "items", "rows"]);
        for (const b of p) {
          if (!b || typeof b != "object") continue;
          const C = $l(b, {
            key: d.key,
            label: d.label,
            logo: Dm(d),
            orgId: d.orgId
          });
          C && (r && !Dl([C], r).length || i.push(C));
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
  homePortalBaseUrl: p,
  onHomeOpenApps: b,
  notificationsEnabled: C,
  onToggleNotifications: v,
  onConfigureNotifications: y,
  onHomeOpenUrl: N,
  onHomeOpenWidget: g,
  onHomeActionPerformed: A,
  openFileRequest: _,
  onHomeInstallApp: w,
  onHomeGrant: S,
  features: k,
  collapsed: j,
  className: z,
  layout: D = "app",
  onPostToHost: f,
  onInboxEvent: M,
  locale: R,
  isAdmin: $,
  currentUserId: P,
  identities: T = Dy,
  agentTarget: U = null,
  lockedAgent: q = null,
  highlightAgentId: K = null,
  conversationList: se,
  pageContext: X = null,
  tools: Z,
  clientTools: ue = null,
  pageTools: pe = null,
  confirmSurfaceSave: xe,
  dataAccessTransport: Ne = "command",
  openQuestion: fe = null,
  activePlan: ce = null,
  onQuestionAnswered: dt,
  voiceInterruptPolicy: ne = "skip_current",
  voiceIdleTimeoutMs: Se,
  speakFallback: Ce = null,
  chunkingConfig: He = null,
  onError: Fe,
  displayName: We,
  avatarUrl: Te,
  fallbackTransport: ht = null,
  nexusUnavailable: ze = !1,
  nexusLogin: Lt = null,
  modelPickerFilter: jt,
  permissionSummary: ye = null,
  workingOnLedger: Ve,
  onChatReady: At,
  grantUrl: Tt,
  onOpenVoiceSettings: ft,
  voiceCostMinor: Ze = null,
  voiceCostCurrency: Ut = null
}) {
  var Zs, eo, to, no, ro, ao, so, oo, io, lo, co, uo, ho;
  const Ke = G(null), bt = G(Fe), qe = G(() => {
  });
  bt.current = Fe;
  const H = G(At);
  H.current = At;
  const be = G(null), _e = G(""), he = me(
    () => dh(k),
    [
      k == null ? void 0 : k.contacts,
      k == null ? void 0 : k.groups,
      k == null ? void 0 : k.aiGroups,
      k == null ? void 0 : k.userDatabases,
      k == null ? void 0 : k.modelPicker,
      k == null ? void 0 : k.modelPricing,
      k == null ? void 0 : k.publicEdgeBadges,
      k == null ? void 0 : k.agentContextDetails,
      k == null ? void 0 : k.agentApprovals,
      k == null ? void 0 : k.encryptionModes,
      k == null ? void 0 : k.spendLimits,
      k == null ? void 0 : k.calls,
      k == null ? void 0 : k.adminPanels
    ]
  ), $e = G(ht);
  $e.current = ht;
  const Be = G(Z);
  Be.current = Z;
  const we = G(ue);
  we.current = ue;
  const De = G(pe);
  De.current = pe;
  const Me = G(xe);
  Me.current = xe;
  const [Oe, nn] = I(0), Mt = G(null);
  Mt.current || (Mt.current = wd({
    confirmSave: (h) => {
      const x = Me.current;
      return x ? x(h.label) : typeof window < "u" && typeof window.confirm == "function" ? window.confirm(`Save changes to “${h.label}”?`) : !0;
    }
  })), V(() => kd(() => nn((h) => h + 1)), []);
  const et = G(jt);
  et.current = jt;
  const Le = me(() => {
    const h = q ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!h) return null;
    const x = Te !== void 0 ? Te || void 0 : h.avatarUrl;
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
    Te
  ]), ge = me(
    () => _y({
      contacts: he.contacts,
      groups: he.groups,
      lockedAgent: Le,
      conversationList: se,
      highlightAgentId: K
    }),
    [he.contacts, he.groups, Le, se, K]
  ), ot = G({}), $t = G({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), F = me(() => {
    var E, J;
    if (e) return e;
    const h = n || (t == null ? void 0 : t.client);
    if (!h)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const x = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (L) => {
        var Q, le, ke, Ue;
        (le = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onScaRequired) == null || le.call(Q, L), (Ue = (ke = ot.current).onScaRequired) == null || Ue.call(ke, L);
      },
      onDataAccessApproval: (L) => {
        var Q, le, ke, Ue;
        (le = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onDataAccessApproval) == null || le.call(Q, L), (Ue = (ke = ot.current).onDataAccessApproval) == null || Ue.call(ke, L);
      },
      onPermissionElevationRequired: (L) => {
        var Q, le, ke, Ue;
        (le = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onPermissionElevationRequired) == null || le.call(Q, L), (Ue = (ke = ot.current).onPermissionElevationRequired) == null || Ue.call(ke, L);
      },
      onClientToolRequest: async (L) => {
        var Q, le, ke, Ue;
        await ((le = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onClientToolRequest) == null ? void 0 : le.call(Q, L)), await ((Ue = (ke = ot.current).onClientToolRequest) == null ? void 0 : Ue.call(ke, L));
      },
      onPendingPause: (L) => {
        var Q, le, ke, Ue;
        (le = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onPendingPause) == null || le.call(Q, L), (Ue = (ke = ot.current).onPendingPause) == null || Ue.call(ke, L);
      },
      onModeChanged: (L) => {
        var Q, le, ke, Ue;
        (le = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onModeChanged) == null || le.call(Q, L), (Ue = (ke = ot.current).onModeChanged) == null || Ue.call(ke, L);
      },
      onError: (L) => {
        var Ue, gn, vr;
        (gn = (Ue = t == null ? void 0 : t.hooks) == null ? void 0 : Ue.onError) == null || gn.call(Ue, L);
        const Q = Iy(L), le = $t.current, ke = Od({
          current: le.sessionError,
          message: Q.message,
          code: Q.code,
          presence: le.presence,
          nexusReplyDelivered: le.nexusReplyDelivered
        });
        le.sessionError = ke, qe.current(ke), (vr = bt.current) == null || vr.call(bt, Q);
      }
    };
    return Sd({
      ...t,
      client: h,
      hooks: x,
      features: { ...t == null ? void 0 : t.features, ...hh(he) },
      lockedAgent: Le ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: ht,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (E = Be.current) != null && E.length ? Be.current : t == null ? void 0 : t.tools,
      clientTools: (J = we.current) != null && J.length ? we.current : t == null ? void 0 : t.clientTools,
      pageTools: De.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, he, Le, ht]);
  V(() => {
    F.setHostPageContext(X ?? null);
  }, [F, X]), V(() => {
    var h;
    (h = H.current) == null || h.call(H, F);
  }, [F]), V(() => {
    Rh(
      F,
      Th(De.current ?? null, Mt.current)
    );
  }, [F, pe, Oe]), V(() => {
    Mh(F, Be.current);
  }, [F, Z]), V(() => {
    Eh(F, we.current);
  }, [F, ue]);
  const ae = n || (t == null ? void 0 : t.client), kt = G(F);
  kt.current = F;
  const B = G(ae);
  B.current = ae;
  const Y = G(null), [te, ve] = I(Ad());
  V(() => {
    if (!ae || !U) return;
    let h = !1;
    return Td(ae).resolve(U).then((E) => {
      h || ve((J) => Md(J, E.data));
    }).catch((E) => {
      const J = E && typeof E == "object" && "code" in E ? String(E.code) : "", L = E && typeof E == "object" && "httpStatus" in E ? Number(E.httpStatus) : void 0, Q = E && typeof E == "object" && "switchOffer" in E ? E.switchOffer : null;
      h || ve((le) => Ed(le, { httpStatus: L, code: J, switchOffer: Q }));
    }), () => {
      h = !0;
    };
  }, [ae, U]);
  const { state: ee, panel: O } = mh(F), tt = ee.pendingPause ?? null, [Ge, it] = I("none"), [vt, nt] = I(!1), [mt, pt] = I(!1), [Hn, Nn] = I(!1), [dn, rn] = I(!1), [Vt, Et] = I(!1), [Wn, _t] = I(null), [Ft, hn] = I(null), [W, ie] = I([]), [Ie, Ee] = I([]), [gt, xt] = I(null), [Ye, Rt] = I("chat"), [ls, cs] = I(!1), [fn, xc] = I(R || "en"), [Yr, Ic] = I(r), [Cc, us] = I([]), [ds, Nt] = I(null), [zn, Sn] = I([]), [hs, Vn] = I(!1), [Kn, fs] = I([]), [mn, An] = I(null), [Je, ms] = I(null), [Tn, ps] = I(!1), [Gn, wc] = I(() => yy(0)), [Kt, Jr] = I("background"), [kc, gs] = I(!1), [Xe, Xr] = I([]), ys = G([]);
  ys.current = Xe;
  const [Qr, Yn] = I(null), [Nc, Zr] = I(null), [Sc, Jn] = I([]), [Mn, ea] = I(!1), [lt, Gt] = I(null);
  V(() => {
    if (!lt || Xe.some((x) => x.id === lt)) return;
    const h = Xe.find((x) => x.modelRef === lt);
    h && Gt(h.id);
  }, [Xe, lt]);
  const [bs, Xn] = I("xhigh"), [vs, _s] = I([]), [xs, Qn] = I(null), [Ac, En] = I(null), [Tc, Zn] = I(!1), [Mc, Yt] = I(null), [Ec, er] = I(!1), [Rc, Is] = I(!1), [tr, ta] = I(!1), [Rn, pn] = I(!1), [Bt, Cs] = I(null), [ws, Pc] = I(!0), [nr, rr] = I(null), [ar, sr] = I(null), [ks, Pn] = I([]), [Ns, Lc] = I(
    null
  ), [Ln, Ss] = I(null);
  qe.current = Ss;
  const As = oe((h) => {
    if (be.current = h, !h || !_e.current) return;
    const x = _e.current;
    _e.current = "", h(x);
  }, []), or = oe((h) => {
    const x = be.current;
    if (x) {
      x(h);
      return;
    }
    _e.current = rl(_e.current, h);
  }, []);
  V(() => Rd((h) => {
    const x = Pd(h);
    ko({
      chat: F,
      message: x,
      ensureChatRoute: () => Rt("chat"),
      applyDraft: or
    });
  }), [or, F]);
  const an = (O == null ? void 0 : O.contactId) || ee.selectedAgentId, qt = me(() => {
    const h = Ol(zn, ee.contacts);
    return ge.conversationList !== "drawer" || !Le ? h : Dl(h, Le.virtualEmployeeId);
  }, [zn, ee.contacts, ge.conversationList, Le]), je = qt.find((h) => h.id === mn) || null, Ts = me(() => {
    var L;
    const h = /* @__PURE__ */ new Set(), x = (L = O == null ? void 0 : O.turns) != null && L.length ? O.turns : ee.turns;
    for (const Q of x)
      for (const le of Q.toolEvents || [])
        if (le.status === "needs_approval") {
          const ke = String(Q.conversationId || "");
          ke && h.add(ke);
        }
    const E = (O == null ? void 0 : O.conversationId) || ee.conversationId || "";
    return h.size || !E ? Array.from(h) : x.some(
      (Q) => (Q.toolEvents || []).some((le) => le.status === "needs_approval")
    ) ? [E] : [];
  }, [O == null ? void 0 : O.turns, O == null ? void 0 : O.conversationId, ee.turns, ee.conversationId]), ir = Bn(ee.contacts, an || (je == null ? void 0 : je.contactId) || "") || null, Re = ir || (je ? {
    id: je.contactId || je.conversationId,
    name: je.title,
    type: je.kind === "agent" ? "agent" : je.kind === "human" ? "user" : "group",
    avatarUrl: je.avatarUrl,
    agentId: je.kind === "agent" ? je.contactId : null
  } : null), Ms = Bn(ee.contacts, gt || "") || null, de = (O == null ? void 0 : O.conversationId) || ee.conversationId, na = he.homeDashboard !== !1 && D !== "column", Uc = na && !j && (vt || !de && !Je), ra = G(null), $c = me(() => d || (t != null && t.cacheAdapter ? Io(t.cacheAdapter) : (ra.current || (ra.current = Io(new Ld())), ra.current)), [d, t == null ? void 0 : t.cacheAdapter]), yt = me(() => T.find((h) => h.key === (je == null ? void 0 : je.identityKey)) || T.find((h) => h.token) || null, [T, je == null ? void 0 : je.identityKey]), sn = me(
    () => {
      const h = (yt == null ? void 0 : yt.userId) || P || void 0, x = (yt == null ? void 0 : yt.orgId) || void 0;
      return {
        key: `${h || "anon"}:${x || "personal"}`,
        userId: h,
        orgId: x,
        locale: fn
      };
    },
    [yt, P, fn]
  ), Bc = me(() => {
    const h = T.filter((x) => !!x.token).map((x) => ({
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
  }, [T, sn]), Dc = oe(
    async (h, x, E) => {
      const J = ae;
      if (!J) throw new Error("The chat client is not connected");
      const L = T.find((Q) => Q.key === h);
      return L && J.updateAuth && J.updateAuth({
        identity: {
          token: L.token,
          userId: L.userId,
          orgId: L.orgId,
          role: L.role,
          deviceId: L.deviceId
        }
      }), J.send(x, E);
    },
    [ae, T]
  ), Oc = me(() => {
    const h = ae;
    return {
      async send(x, E, J) {
        if (!h) throw new Error("The chat client is not connected");
        return yt && h.updateAuth && h.updateAuth({
          identity: {
            token: yt.token,
            userId: yt.userId,
            orgId: yt.orgId,
            role: yt.role,
            deviceId: yt.deviceId
          }
        }), h.send(x, E, J);
      }
    };
  }, [ae, yt]), Es = (((no = O == null ? void 0 : O.usage) == null ? void 0 : no.displayCostMinor) ?? ((ro = O == null ? void 0 : O.usage) == null ? void 0 : ro.costCents) ?? 0) + (Ze ?? 0), Rs = Es > 0 ? Vl(
    Es,
    ((ao = O == null ? void 0 : O.usage) == null ? void 0 : ao.displayCurrency) ?? Ut ?? null
  ) : null, lr = jr(de), cr = lr.autoVoice, Ps = me(() => {
    const h = de || "", x = h && qt.find((E) => E.conversationId === h) || (je && (!h || je.conversationId === h) ? je : null);
    return x != null && x.ownerAttribution ? $a(x, !1) : null;
  }, [je, de, qt]), St = ee.history, Ls = oe(() => {
    F.loadOlderHistory({ conversationId: de || void 0 });
  }, [F, de]), Un = me(() => {
    if (!Je) return null;
    const h = !!Je.contactId;
    return {
      id: Je.contactId || Je.conversationId || "",
      name: Je.title,
      type: Je.roomId ? "group" : h ? "agent" : "user",
      avatarUrl: Je.avatarUrl,
      agentId: null
    };
  }, [Je]), aa = me(() => {
    if (!Je) return !1;
    const h = (O == null ? void 0 : O.conversationId) || ee.conversationId || "", x = (O == null ? void 0 : O.roomId) || "";
    return !h && !x ? !1 : !!(Je.conversationId && Je.conversationId === h || Je.roomId && Je.roomId === x);
  }, [O == null ? void 0 : O.conversationId, O == null ? void 0 : O.roomId, Je, ee.conversationId]), on = aa ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...Un, avatarUrl: (Un == null ? void 0 : Un.avatarUrl) || (Re == null ? void 0 : Re.avatarUrl) || null }
  ) : Re || Un;
  V(() => {
    if (!Je) return;
    const h = (O == null ? void 0 : O.conversationId) || ee.conversationId || "", x = (O == null ? void 0 : O.roomId) || "";
    !h && !x || aa || Je.roomId && !h || Je.conversationId && !x || ms(null);
  }, [O == null ? void 0 : O.conversationId, O == null ? void 0 : O.roomId, aa, Je, ee.conversationId]);
  const Us = me(() => {
    var h;
    return mn || (de ? ((h = qt.find((x) => x.conversationId === de)) == null ? void 0 : h.id) ?? null : null);
  }, [mn, de, qt]), rt = xy({
    lockedAgent: Le,
    contactName: We || (on == null ? void 0 : on.name),
    contactSelected: !!on,
    serverAvatarUrl: on == null ? void 0 : on.avatarUrl,
    hostAvatarUrl: Te,
    fallback: ze
  }), Jt = me(() => {
    const h = Xe.find((x) => x.id === lt);
    return h ? Ud(
      h.externalModelId || h.id,
      h.category,
      h.capabilities
    ) ?? [] : null;
  }, [Xe, lt]), ur = me(
    () => $d((O == null ? void 0 : O.turns) || ee.turns),
    [O == null ? void 0 : O.turns, ee.turns]
  ), dr = me(
    () => ye ? Yi(ye) : null,
    [ye]
  ), hr = me(
    () => Jt && !Jt.length ? null : ml(bs, Jt),
    [bs, Jt]
  ), $s = me(
    () => ig(lt, Xe),
    [lt, Xe]
  ), sa = !!(O != null && O.streaming || ee.streaming), Bs = G(null);
  Bs.current = de ?? null;
  const Ds = G(null);
  V(() => {
    let h = F.getState().streaming;
    return F.subscribe(() => {
      const x = F.getState();
      h && !x.streaming && (Ds.current = {
        conversationId: x.conversationId ?? null,
        at: Date.now()
      }), h = x.streaming;
    });
  }, [F]);
  const jc = oe(
    (h) => {
      var mo, po;
      const x = (h == null ? void 0 : h.data) || {}, E = typeof x.conversationId == "string" ? x.conversationId : "";
      if (!E) return;
      const J = typeof x.unreadDelta == "number" ? x.unreadDelta : 0, L = typeof x.kind == "string" ? x.kind : "", Q = !!J || L === "message" || L === "new_message", le = kt.current.getState(), ke = le.turns[le.turns.length - 1], Ue = !!(ke && ke.role === "assistant" && (ke.text || "").trim()), gn = Ds.current, vr = Ue && (le.streaming || !!(gn && gn.conversationId === E && Date.now() - gn.at < 1e4));
      if (typeof x.generationInProgress == "boolean" || L === "generation") {
        const cn = x.generationInProgress === !0;
        if (Sn(
          (un) => un.map(
            ($n) => $n.conversationId === E ? { ...$n, streaming: cn, updatedAt: Date.now() } : $n
          )
        ), !Q) {
          cn || (mo = Y.current) == null || mo.call(Y), M == null || M(h);
          return;
        }
      }
      if (!Q) return;
      const fo = typeof x.preview == "string" ? x.preview : "";
      Sn(
        (cn) => cn.map(
          (un) => un.conversationId === E ? {
            ...un,
            unreadCount: Math.max(0, (un.unreadCount || 0) + (J || 0)),
            ...fo ? { summary: fo } : {},
            updatedAt: Date.now()
          } : un
        )
      );
      const Zc = Bs.current === E, eu = typeof document > "u" || document.visibilityState === "visible";
      if (Zc && eu) {
        const cn = typeof x.messageId == "string" ? x.messageId : null;
        !(cn ? kt.current.getState().turns.some(($n) => $n.id === cn) : !1) && !vr && Oi({
          chat: kt.current,
          client: B.current,
          conversationId: E,
          expectsContent: !0
        });
      } else
        (po = Y.current) == null || po.call(Y);
      M == null || M(h);
    },
    [F, ae, M]
  ), Pe = ph({
    chat: F,
    client: ae,
    conversationId: de,
    contactId: an,
    contactStatus: ir == null ? void 0 : ir.contactStatus,
    streaming: sa,
    nexusUnavailable: ze,
    fallbackTransport: ht,
    onInboxEvent: jc
  });
  $t.current = {
    presence: Pe.presence,
    nexusReplyDelivered: Pe.nexusReplyDelivered,
    sessionError: Ln
  }, V(() => {
    Pe.presence !== "online" && !Pe.nexusReplyDelivered || Ss((h) => h && Bd(h) ? null : h);
  }, [Pe.nexusReplyDelivered, Pe.presence]);
  const ln = oe(
    (h) => {
      Lc(h), f == null || f({
        type: "scaRequired",
        authRequestId: h.authRequestId,
        command: h.command
      });
    },
    [f]
  );
  V(() => {
    ot.current.onScaRequired = ln, ot.current.onDataAccessApproval = (h) => {
      const x = ji(h);
      x && sr(x);
    }, ot.current.onPermissionElevationRequired = (h) => {
      Pn(
        (x) => bi(
          x,
          yi([h], {
            conversationId: de,
            callId: (h == null ? void 0 : h.callId) ?? null
          })[0] ?? h
        )
      );
    }, ot.current.onClientToolRequest = async (h) => {
      rr(h);
    };
  }, [ln, de]), V(() => {
    Pn([]);
  }, [de]), V(() => {
    if (!rt.mountGrants || !(ae != null && ae.send) || !de) return;
    let h = !1;
    return (async () => {
      try {
        const [x, E] = await Promise.all([
          ae.send("anx.ai-agents.elevations.list", {
            conversationId: de,
            status: ["pending"]
          }),
          ae.send("anx.communicate.conversations.get", { conversationId: de }).catch(() => null)
        ]);
        if (h) return;
        const J = fc(Bg(x)), L = E && typeof E == "object" ? E.responseObject ?? E.data ?? E : null, Q = L && typeof L == "object" ? (() => {
          const le = L, ke = typeof le.pendingClientToolCallId == "string" ? le.pendingClientToolCallId : "", Ue = le.pendingPause && typeof le.pendingPause.callId == "string" ? le.pendingPause.callId : "";
          return ke || Ue;
        })() : "";
        Pn(
          yi(J, {
            conversationId: de,
            callId: Q || null
          })
        );
      } catch {
      }
    })(), () => {
      h = !0;
    };
  }, [rt.mountGrants, ae, de]), V(() => {
    if (!(t != null && t.hooks)) return;
    const h = t.hooks, x = { ...h };
    return h.onScaRequired = (E) => {
      var J;
      (J = x.onScaRequired) == null || J.call(x, E), ln(E);
    }, h.onDataAccessApproval = (E) => {
      var L;
      (L = x.onDataAccessApproval) == null || L.call(x, E);
      const J = ji(E);
      J && sr(J);
    }, h.onPermissionElevationRequired = (E) => {
      var J;
      (J = x.onPermissionElevationRequired) == null || J.call(x, E), Pn((L) => bi(L, E));
    }, h.onClientToolRequest = async (E) => {
      var J;
      await ((J = x.onClientToolRequest) == null ? void 0 : J.call(x, E)), rr(E);
    }, () => {
      Object.assign(h, x);
    };
  }, [t, ln]), V(() => {
    Ke.current && Yr && Qi(Ke.current, Yr);
  }, [Yr]), V(() => {
    vy(Ke.current, Gn);
  }, [Gn]);
  const Os = oe(() => {
    de && Dt.setAutoVoice(de, !cr);
  }, [de, cr]), js = oe((h) => {
    wc((x) => {
      const E = Math.max(-2, Math.min(3, h));
      return E === x ? x : (by(E), E);
    });
  }, []), ct = oe(async () => {
    if (!ge.showConversationList) return;
    const h = ge.conversationList === "drawer" ? Le : null;
    Nt(null);
    const x = !!(T.length && ae);
    try {
      await F.loadContacts();
    } catch (E) {
      if (Nt(E instanceof Error ? E.message : "Could not load contacts"), !x) return;
    }
    if (x) {
      Vn(!0);
      try {
        const E = await Ly({
          identities: T,
          hiddenKeys: Kn,
          lockedAgent: h,
          status: Tn ? "archived" : "active",
          send: Uy(ae)
        });
        Sn(E.rows), E.errors.length && !E.rows.length ? Nt(E.errors.join(" ")) : E.errors.length && Nt(E.errors[0]);
      } catch (E) {
        Nt(E instanceof Error ? E.message : "Could not load conversations");
      } finally {
        Vn(!1);
      }
      return;
    }
    Vn(!0);
    try {
      try {
        const E = await F.listConversations({
          status: Tn ? "archived" : "active",
          limit: 100
        });
        us(h ? vo(E, h) : E), Sn(
          Hm(
            h ? vo(E, h) : E,
            F.getState().contacts
          )
        );
      } catch (E) {
        us([]), Sn([]), Nt(E instanceof Error ? E.message : "Could not load conversations");
      }
    } finally {
      Vn(!1);
    }
  }, [F, ge.showConversationList, ge.conversationList, ae, T, Kn, Le == null ? void 0 : Le.virtualEmployeeId, Tn]);
  Y.current = ct, V(() => {
    ge.conversationList === "drawer" && !Rn || ct();
  }, [ct, ge.conversationList, Rn]), V(() => {
    !ge.showContactsTab && ge.showRoomsTab && it("rooms"), !ge.showContactsTab && !ge.showRoomsTab && it("none");
  }, [ge.showContactsTab, ge.showRoomsTab]);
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
      ge.showConversationDrawer && pn(!1);
      const x = T.find((le) => le.key === h.identityKey), E = ae;
      x && (E != null && E.updateAuth) && E.updateAuth({
        identity: {
          token: x.token,
          userId: x.userId,
          orgId: x.orgId,
          role: x.role,
          deviceId: x.deviceId
        }
      }), An(h.id), ge.showConversationDrawer && pn(!1);
      const J = jm(
        h,
        (le) => Bn(F.getState().contacts, le)
      );
      ms({
        title: h.title,
        avatarUrl: h.avatarUrl,
        contactId: J ?? h.contactId ?? null,
        conversationId: h.conversationId || null,
        roomId: h.roomId
      });
      const L = h.lastModelId ?? null, Q = L ? Xe.find((le) => le.id === L || le.modelRef === L) : null;
      if (Gt((Q == null ? void 0 : Q.id) ?? L), h.roomId && !h.conversationId) {
        F.rehydrateTurns([], { roomId: h.roomId, detachStream: !0 });
        try {
          await F.streamInit({ roomId: h.roomId });
        } catch (le) {
          Nt(le instanceof Error ? le.message : "Could not open the room");
        }
        return;
      }
      if (!(!h.conversationId || !ae))
        try {
          await Oi({
            chat: F,
            client: ae,
            conversationId: h.conversationId,
            expectsContent: h.messageCount > 0 || !!h.summary
          }), await F.streamInit({ conversationId: h.conversationId, contactId: J });
        } catch (le) {
          Nt(le instanceof Error ? le.message : "Could not open conversation");
        }
    },
    [F, ge.showConversationDrawer, ae, T, Le, Xe]
  ), Fc = oe(
    async (h, x) => {
      const E = qt.find((J) => J.conversationId === h);
      if (E) {
        await fr(E);
        return;
      }
      nt(!1);
      try {
        await F.loadThreadHistory(h, { limit: 50 }), await F.streamInit({ conversationId: h, contactId: x }), F.observeSubAgents({ conversationId: h });
      } catch (J) {
        Nt(J instanceof Error ? J.message : "Could not open conversation");
      }
    },
    [qt, fr, F]
  ), mr = oe(
    async (h, x) => {
      const E = await F.resetConversation(h, x || void 0);
      F.rehydrateTurns([], { conversationId: E.conversationId, detachStream: !0 }), await F.streamInit({ conversationId: E.conversationId, contactId: h.id }), F.observeSubAgents({ conversationId: E.conversationId });
    },
    [F]
  ), Fs = oe(
    async (h, x) => {
      Nt(null);
      const E = ae, J = T.find((L) => L.key === x.identityKey);
      J && (E != null && E.updateAuth) && E.updateAuth({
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
          x.kind === "group" || x.kind === "room" ? await F.updateRoom({ roomId: x.conversationId, name: Q }) : ae && await ae.send("anx.communicate.conversations.update", {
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
        await ct();
      } catch (L) {
        Nt(L instanceof Error ? L.message : "The action failed");
      }
    },
    [F, ae, T, ct, mr]
  ), qs = oe(
    (h) => {
      if (_t(null), hn(null), h === "new-group") {
        if (!ge.showRoomsTab) return;
        rn(!0);
        return;
      }
      if (ge.showContactsTab) {
        if (h === "new-agent") {
          pt(!0);
          return;
        }
        Nn(!0), cy(F).then(ie).catch(() => ie([]));
      }
    },
    [F, ge.showContactsTab, ge.showRoomsTab]
  ), qc = oe(
    async (h) => {
      Et(!0), _t(null);
      try {
        await iy(F, h.contact, { title: h.name }), pt(!1), An(null), await ct();
      } catch (x) {
        _t(x instanceof Error ? x.message : "Could not start the conversation");
      } finally {
        Et(!1);
      }
    },
    [F, ct]
  ), Hs = G(ee.contacts);
  Hs.current = ee.contacts, V(() => {
    if (!mt || !ae) return;
    let h = !1;
    return ey(ae, Hs.current).then((x) => {
      h || Ee(x);
    }).catch(() => {
      h || Ee([]);
    }), () => {
      h = !0;
    };
  }, [mt, ae]);
  const Hc = me(() => {
    const h = {};
    for (const x of zn) {
      const E = String(x.contactId || "").trim();
      if (!E || !x.conversationId) continue;
      const J = h[E];
      (!J || x.updatedAt > J.updatedAt) && (h[E] = { conversationId: x.conversationId, updatedAt: x.updatedAt });
    }
    return h;
  }, [zn]), Wc = oe(
    async (h) => {
      Et(!0), _t(null);
      try {
        await en(F, h.id, h, { forceNew: !1 }), pt(!1), An(null), await ct();
      } catch (x) {
        _t(x instanceof Error ? x.message : "Could not open the conversation");
      } finally {
        Et(!1);
      }
    },
    [F, ct]
  ), zc = oe(
    async (h) => {
      Et(!0), _t(null);
      try {
        await uy(F, h.contact, {
          title: h.name,
          forceNew: h.forceNew
        }), Nn(!1), An(null), await ct();
      } catch (x) {
        _t(x instanceof Error ? x.message : "Could not start the direct message");
      } finally {
        Et(!1);
      }
    },
    [F, ct]
  ), Vc = oe(
    async (h) => {
      Et(!0), _t(null);
      try {
        const { roomId: x, inviteCode: E } = await dy(F, h);
        An(null), await ct(), E ? hn({ token: E, expiresAt: "" }) : rn(!1);
      } catch (x) {
        _t(x instanceof Error ? x.message : "Could not create the room");
      } finally {
        Et(!1);
      }
    },
    [F, ct]
  );
  V(() => {
    const h = window.localStorage, x = Ao(h);
    x != null && ta(x), Cs(of(h));
    let E = !1;
    return mf().then((J) => {
      E || Pc(J);
    }), () => {
      E = !0;
    };
  }, []), V(() => {
    const h = !!(de || an || mn), x = window.matchMedia("(max-width: 720px)").matches;
    af({
      stored: Ao(window.localStorage),
      narrow: x,
      threadOpen: h
    }) === !0 && ta(!0);
  }, [an, mn, de]), V(() => {
    if (ze) {
      Xr([]), Yn(null), Zr(null), Jn([]), ea(!1);
      return;
    }
    let h = !1;
    ea(!0), Yn(null);
    const x = (Re == null ? void 0 : Re.virtualEmployeeId) || void 0;
    return (ae ? og(ae, { employeeId: x }) : F.listAvailableModels().then(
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
      const L = et.current, Q = L ? J.filter(L) : J;
      Xr(Q), Yn(null), Zr(((ke = J.defaultModelId) == null ? void 0 : ke.trim()) || null);
    }).catch((J) => {
      if (!h) {
        Xr([]), Zr(null);
        const L = J instanceof Error ? J.message.trim() : "";
        Yn(L || "Models could not be loaded.");
      }
    }).finally(() => {
      h || ea(!1);
    }), () => {
      h = !0;
    };
  }, [F, ae, Re == null ? void 0 : Re.virtualEmployeeId, ze]), V(() => {
    if (!ae || ze) {
      Jn([]);
      return;
    }
    let h = !1;
    return Vi(ae, "stt").then((x) => {
      h || Jn(
        x.map((E) => {
          var J;
          return {
            id: E.id,
            label: E.displayName,
            externalModelId: E.externalModelId || void 0,
            capabilities: (J = E.capabilities) != null && J.length ? E.capabilities : ["stt"],
            category: "stt",
            modalityTransport: E.modalityTransport
          };
        })
      );
    }).catch((x) => {
      console.warn("anx.chat.stt models failed", x instanceof Error ? x.message : x), h || Jn([]);
    }), () => {
      h = !0;
    };
  }, [ae, ze]), V(() => {
    ze || F.observeSubAgents({ conversationId: de || null });
  }, [F, de, ze]);
  const oa = oe(async () => {
    var h, x, E, J;
    if (!(ae != null && ae.send) || !de) {
      En(null);
      return;
    }
    Zn(!0), Yt(null);
    try {
      const L = await ae.send("anx.workspace.list", {
        conversationId: de
      });
      if ((L == null ? void 0 : L.ok) === !1) {
        Yt(L.message || "Failed to list workspace"), En(null);
        return;
      }
      const Q = ((h = L == null ? void 0 : L.data) == null ? void 0 : h.items) || ((x = L == null ? void 0 : L.data) == null ? void 0 : x.workspaces) || ((E = L == null ? void 0 : L.responseObject) == null ? void 0 : E.items) || ((J = L == null ? void 0 : L.responseObject) == null ? void 0 : J.workspaces) || [];
      En(Array.isArray(Q) && Q[0] ? Q[0] : null);
    } catch (L) {
      Yt(L instanceof Error ? L.message : String(L)), En(null);
    } finally {
      Zn(!1);
    }
  }, [ae, de]);
  V(() => {
    oa();
  }, [oa]);
  const Kc = oe(
    async (h, x) => {
      var E, J;
      if (ae != null && ae.send) {
        Zn(!0), Yt(null);
        try {
          const L = await ae.send("anx.workspace.get", { workspaceId: h });
          if ((L == null ? void 0 : L.ok) === !1) {
            Yt(L.message || "Workspace not found");
            return;
          }
          const Q = ((E = L == null ? void 0 : L.data) == null ? void 0 : E.workspace) ?? ((J = L == null ? void 0 : L.responseObject) == null ? void 0 : J.workspace) ?? (L == null ? void 0 : L.data) ?? (L == null ? void 0 : L.responseObject);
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
    [ae]
  );
  V(() => {
    if (!f) return;
    const h = ee.contacts.reduce((x, E) => x + (E.unreadCount || 0), 0);
    f({ type: "unread", count: h });
  }, [f, ee.contacts]), V(() => {
    if (!f) return;
    let h = null;
    return h = nl({
      postToHost: f,
      onFromHost: (x) => {
        var E, J;
        if (x.type === "theme" && Ic(x.theme), x.type === "locale" && xc(x.locale), x.type === "route" && (Rt(x.route === "scene" ? "scene" : "chat"), x.route === "scene" && cs(!0)), x.type === "appRoute" && F.setAppRouteContext(x.context), x.type === "wakeUnlock" && ((E = F.setWakeUnlocked) == null || E.call(F, x.unlocked)), x.type === "openContact" && x.contactId) {
          if (Le && x.contactId !== Le.virtualEmployeeId) return;
          en(F, x.contactId).then((L) => {
            const Q = L.lastModelId ?? null, le = Q ? ys.current.find((ke) => ke.id === Q || ke.modelRef === Q) : null;
            Gt((le == null ? void 0 : le.id) ?? Q);
          });
        }
        if (x.type === "prefillComposer") {
          const L = (J = x.contactId) == null ? void 0 : J.trim(), Q = Le && L && L !== Le.virtualEmployeeId ? { ...x, contactId: void 0 } : x;
          ko({
            chat: F,
            message: Q,
            ensureChatRoute: () => Rt("chat"),
            applyDraft: or
          });
        }
      }
    }), () => h == null ? void 0 : h.dispose();
  }, [or, F, Le, f]);
  const Xt = oe((h) => {
    const x = `${h.id}:${h.name}`;
    _s((E) => E.some((J) => J.tabId === x) ? E : [...E, { ...h, tabId: x }]), Qn(x);
  }, []), pr = (_ == null ? void 0 : _.token) ?? 0, Ws = G(0);
  V(() => {
    !_ || !pr || Ws.current !== pr && (Ws.current = pr, Xt(_.file));
  }, [_, pr, Xt]);
  const zs = oe((h) => {
    _s((x) => {
      const E = x.filter((J) => J.tabId !== h);
      return Qn((J) => {
        var L;
        return J !== h ? J : ((L = E[E.length - 1]) == null ? void 0 : L.tabId) || null;
      }), E;
    });
  }, []), Gc = oe(async () => {
    Re && await mr(Re, de);
  }, [Re, de, mr]), Vs = Xe.find((h) => h.id === lt) || null, Yc = Ty(Xe, lt, Nc), at = nf({
    prefs: Bt,
    phoneAvailable: ws,
    models: [...Xe, ...Sc],
    directSupported: So(Vs),
    preferWorkload: (Bt == null ? void 0 : Bt.method) !== "phone"
  }), Ks = Dd(at.sttModel), gr = Ha(Xe), yr = (h) => {
    Cs(h), lf(window.localStorage, h);
  }, Jc = () => {
    ta((h) => {
      const x = !h;
      return rf(window.localStorage, x), x;
    });
  }, Gs = o == null ? void 0 : o.header, Ys = o == null ? void 0 : o.headerActions, Js = o == null ? void 0 : o.empty, Xc = he.adminPanels && Ye === "admin", ia = (so = O == null ? void 0 : O.turns) != null && so.length ? O.turns : ee.turns, Xs = ge.showConversationDrawer && Rn && !j ? /* @__PURE__ */ s("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => pn(!1), children: /* @__PURE__ */ u(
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
            identities: T,
            hiddenKeys: Kn,
            rows: qt,
            loading: hs,
            error: ds,
            activeRowId: Us,
            activityConnectionStatus: Pe.presence,
            pendingApprovalConversationIds: Ts,
            archivedActive: Tn,
            onToggleIdentity: (h) => fs(
              (x) => x.includes(h) ? x.filter((E) => E !== h) : [...x, h]
            ),
            onOpen: (h) => void fr(h),
            onRetry: () => void ct(),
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
      client: ae,
      chat: F,
      conversationId: de,
      onChange: Pn,
      onSca: ln
    }
  ) : null;
  if (D === "column")
    return /* @__PURE__ */ u(
      "div",
      {
        ref: Ke,
        className: `nexus-chat nexus-chat--column${z ? ` ${z}` : ""}`,
        lang: fn,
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
                onClick: () => pn((h) => !h),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ s("span", {}),
            /* @__PURE__ */ s(ky, { panel: O, chat: F, conversationId: de })
          ] }),
          Xs,
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-thread", children: [
            ur.length || Ve && Ve.length ? /* @__PURE__ */ s(Ri, { runs: ur, ledger: Ve }) : null,
            dr && !_o(dr) ? /* @__PURE__ */ u("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ s("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ s(Pi, { ...ye || {} })
            ] }) : null,
            Ln ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Ln }) }) : null,
            rt.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ s(gi, { info: Ns }),
              nr ? /* @__PURE__ */ s(
                ci,
                {
                  request: nr,
                  chat: F,
                  onResolved: () => rr(null)
                }
              ) : null,
              ar ? /* @__PURE__ */ s(
                hi,
                {
                  prompt: ar,
                  client: ae,
                  dataAccessTransport: Ne,
                  conversationId: de,
                  chat: F,
                  onResponded: () => sr(null),
                  onSca: ln
                }
              ) : null,
              tt ? /* @__PURE__ */ s(
                si,
                {
                  card: tt,
                  chat: F,
                  onResolved: () => {
                  }
                }
              ) : null,
              fe ? /* @__PURE__ */ s(
                ii,
                {
                  question: fe,
                  chat: F,
                  conversationId: de,
                  onAnswered: dt
                }
              ) : null
            ] }) : null,
            ce ? /* @__PURE__ */ s(li, { plan: oi(ce) }) : null,
            rt.mountApprovals ? /* @__PURE__ */ s(Ho, { chat: F, turns: ia }) : null,
            rt.mountSubagents ? /* @__PURE__ */ s(Vo, { chat: F, client: ae, turns: ia }) : null,
            /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
              rt.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ s(
                Pr,
                {
                  turns: ia,
                  streaming: (O == null ? void 0 : O.streaming) || ee.streaming,
                  empty: "",
                  chat: F,
                  conversationId: de,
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
            he.modelPicker ? /* @__PURE__ */ s(
              Br,
              {
                models: Xe,
                value: lt,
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
          U ? /* @__PURE__ */ s(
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
              chat: F,
              contacts: ee.contacts,
              conversationId: de,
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
              models: Xe,
              modelsLoading: Mn,
              selectedModelId: lt,
              onSelectModel: Gt,
              modelOverride: $s,
              reasoningEffort: hr,
              reasoningLevels: Jt,
              onReasoningEffort: Xn,
              showModelPicker: !1,
              autoVoice: cr,
              onToggleAutoVoice: Os,
              ttsEnabled: he.tts,
              idleTimeoutMs: Se,
              speakFallback: Ce,
              chunkingConfig: He ?? void 0,
              voiceInterruptPolicy: ne,
              textScaleDelta: Gn,
              onTextScaleDelta: js,
              dictationEnabled: he.dictation,
              dictationMethod: at.method,
              sttModelId: ((oo = at.sttModel) == null ? void 0 : oo.id) || ((io = at.sttModel) == null ? void 0 : io.modelRef) || null,
              sttLive: Ks,
              grantMissing: !!ze,
              dictationNote: at.note,
              commandClient: ae,
              onOpenFile: Xt,
              hideCompact: !0,
              callsEnabled: he.calls,
              onRegisterDraftSetter: As
            }
          )
        ]
      }
    );
  const la = he.voice && (ls || Ye === "scene"), Qc = !!(j || Ye === "scene"), br = !j && Ye !== "scene";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: Ke,
      className: `nexus-chat${j ? " nexus-chat--collapsed" : ""}${z ? ` ${z}` : ""}`,
      lang: fn,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__header", children: Gs ? /* @__PURE__ */ s(Gs, { chat: F, locale: fn }) : /* @__PURE__ */ u(ut, { children: [
          ge.showConversationDrawer ? /* @__PURE__ */ s(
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
          ge.showSidebar ? /* @__PURE__ */ s(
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
            dr && !_o(dr) ? /* @__PURE__ */ s(Pi, { ...ye || {}, compact: !0 }) : null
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
          Ys ? /* @__PURE__ */ s(Ys, { chat: F, contact: Re }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => gs(!0), children: "Config" }),
          he.adminPanels ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => Rt((h) => h === "admin" ? "chat" : "admin"),
              children: "Admin"
            }
          ) : null,
          f ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => f({ type: "minimize" }),
              children: "−"
            }
          ) : null
        ] }) }),
        (lo = ee.permissionDenied) != null && lo.length ? /* @__PURE__ */ u("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ u("span", { children: [
            "This app is missing",
            " ",
            ee.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          Tt ? /* @__PURE__ */ s("a", { href: Tt, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        Xc ? /* @__PURE__ */ s(kp, {}) : /* @__PURE__ */ u("div", { className: "nexus-chat__shell", children: [
          ge.showSidebar && !j && !tr ? /* @__PURE__ */ u("aside", { className: "nexus-chat__sidebar", children: [
            na || ge.showContactsTab || ge.showRoomsTab ? /* @__PURE__ */ u("div", { className: "nexus-chat__tabs", children: [
              na ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab nexus-chat__tab--home${vt ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": vt,
                  "aria-label": "Home",
                  title: "Home",
                  onClick: () => {
                    nt(!0), it("none");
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
                  className: `nexus-chat__tab${Ge === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": Ge === "contacts",
                  onClick: () => {
                    nt(!1), it((h) => h === "contacts" ? "none" : "contacts");
                  },
                  children: "Contacts"
                }
              ) : null,
              ge.showRoomsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${Ge === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": Ge === "rooms",
                  onClick: () => {
                    nt(!1), it((h) => h === "rooms" ? "none" : "rooms");
                  },
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ s(
              wi,
              {
                identities: T,
                hiddenKeys: Kn,
                rows: qt,
                loading: hs,
                error: ds,
                activeRowId: Us,
                highlightAgentId: ge.highlightAgentId,
                activityConnectionStatus: Pe.presence,
                pendingApprovalConversationIds: Ts,
                archivedActive: Tn,
                onToggleIdentity: (h) => fs(
                  (x) => x.includes(h) ? x.filter((E) => E !== h) : [...x, h]
                ),
                onOpen: (h) => void fr(h),
                onRetry: () => void ct(),
                onOpenArchived: () => ps((h) => !h),
                onNewConversation: qs,
                onRowAction: (h, x) => void Fs(h, x)
              }
            ),
            Ge === "contacts" && ge.showNewDm ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ s(
              $h,
              {
                chat: F,
                contacts: ee.contacts,
                conversationRows: Cc,
                activeContactId: an,
                highlightAgentId: ge.highlightAgentId,
                slots: o,
                onActionSheet: ge.showContactSheet ? (h) => xt(h) : void 0
              }
            ) }) : null,
            Ge === "rooms" && ge.showRoomsTab ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ s(ap, { chat: F }) }) : null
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
                chat: F,
                client: Oc,
                identity: sn,
                identities: Bc,
                sendAs: Dc,
                cache: $c,
                publicFilesBaseUrl: m ?? (t == null ? void 0 : t.publicFilesBaseUrl) ?? void 0,
                portalBaseUrl: p,
                notificationsEnabled: C,
                onToggleNotifications: v,
                onConfigureNotifications: y,
                layout: i,
                applets: l,
                widgets: c,
                locale: fn,
                onOpenUrl: N,
                onOpenFile: Xt,
                onOpenConversation: Fc,
                onOpenWorkspace: Kc,
                onOpenApps: b,
                onOpenWidget: g,
                onActionPerformed: A,
                onInstallApp: w,
                onGrant: S,
                onError: (h) => Nt(h)
              }
            ) : /* @__PURE__ */ u(ut, { children: [
              rt.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
                /* @__PURE__ */ s(gi, { info: Ns }),
                nr ? /* @__PURE__ */ s(
                  ci,
                  {
                    request: nr,
                    chat: F,
                    onResolved: () => rr(null)
                  }
                ) : null,
                ar ? /* @__PURE__ */ s(
                  hi,
                  {
                    prompt: ar,
                    client: ae,
                    dataAccessTransport: Ne,
                    conversationId: de,
                    chat: F,
                    onResponded: () => sr(null),
                    onSca: ln
                  }
                ) : null,
                tt ? /* @__PURE__ */ s(
                  si,
                  {
                    card: tt,
                    chat: F,
                    onResolved: () => {
                    }
                  }
                ) : null,
                fe ? /* @__PURE__ */ s(
                  ii,
                  {
                    question: fe,
                    chat: F,
                    conversationId: de,
                    onAnswered: dt
                  }
                ) : null
              ] }) : null,
              ce ? /* @__PURE__ */ s(li, { plan: oi(ce) }) : null,
              rt.mountApprovals ? /* @__PURE__ */ s(Ho, { chat: F, turns: (O == null ? void 0 : O.turns) || ee.turns }) : null,
              ur.length || Ve && Ve.length ? /* @__PURE__ */ s(Ri, { runs: ur, ledger: Ve }) : null,
              rt.mountSubagents ? /* @__PURE__ */ s(
                Vo,
                {
                  chat: F,
                  client: ae,
                  turns: (O == null ? void 0 : O.turns) || ee.turns
                }
              ) : null,
              /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
                rt.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
                la ? /* @__PURE__ */ s("div", { style: Kt === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ s(
                  rp,
                  {
                    chat: F,
                    client: ae,
                    contact: Re,
                    conversationId: de,
                    theme: a,
                    turns: (O == null ? void 0 : O.turns) || [],
                    streaming: (O == null ? void 0 : O.streaming) || ee.streaming,
                    collapsed: Qc,
                    view: Kt,
                    autoStart: !0,
                    autoSpeak: Kt !== "background",
                    ttsEnabled: he.tts,
                    idleTimeoutMs: Se,
                    speakFallback: Ce,
                    chunkingConfig: He ?? void 0,
                    vrmEnabled: he.companionVrm,
                    onView: Jr,
                    onVoiceActive: (h) => f == null ? void 0 : f({ type: "voiceActive", active: h }),
                    onVoiceState: (h) => f == null ? void 0 : f({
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
                    turns: (O == null ? void 0 : O.turns) || ee.turns,
                    streaming: (O == null ? void 0 : O.streaming) || ee.streaming,
                    empty: Js ? /* @__PURE__ */ s(Js, {}) : rt.empty,
                    chat: F,
                    conversationId: de,
                    onOpenFile: Xt,
                    historyHasMore: St == null ? void 0 : St.hasMore,
                    historyLoadingMore: St == null ? void 0 : St.loadingMore,
                    onLoadOlder: Ls,
                    speakingTurnId: lr.turnId,
                    autoVoice: lr.autoVoice,
                    onCancelSpeak: () => {
                      de && Dt.cancelSpeech(de);
                    },
                    onToggleAutoVoice: () => {
                      de && Dt.setAutoVoice(de, !lr.autoVoice);
                    },
                    onOpenVoiceSettings: ft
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
              br && U ? /* @__PURE__ */ s(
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
                  models: he.modelPicker ? Xe : [],
                  modelsLoading: Mn,
                  selectedModelId: lt,
                  onSelectModel: Gt,
                  reasoningLevels: Jt,
                  reasoningEffort: hr,
                  onReasoningEffort: Xn,
                  unavailable: ze,
                  nexusLogin: Lt,
                  effectiveModel: Yc,
                  modelsError: Qr,
                  chat: F,
                  conversationId: de
                }
              ) : null,
              br ? Qs : null,
              br ? /* @__PURE__ */ s(
                Uo,
                {
                  chat: F,
                  contacts: ee.contacts,
                  conversationId: de,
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
                  models: Xe,
                  modelsLoading: Mn,
                  selectedModelId: lt,
                  onSelectModel: Gt,
                  modelOverride: $s,
                  reasoningEffort: hr,
                  reasoningLevels: Jt,
                  onReasoningEffort: Xn,
                  showModelPicker: cf(),
                  autoVoice: cr,
                  onToggleAutoVoice: Os,
                  ttsEnabled: he.tts,
                  idleTimeoutMs: Se,
                  speakFallback: Ce,
                  chunkingConfig: He ?? void 0,
                  autoSpeak: Kt === "background" || !la,
                  voiceInterruptPolicy: ne,
                  textScaleDelta: Gn,
                  onTextScaleDelta: js,
                  dictationEnabled: he.dictation,
                  dictationMethod: at.method,
                  sttModelId: ((co = at.sttModel) == null ? void 0 : co.id) || ((uo = at.sttModel) == null ? void 0 : uo.modelRef) || null,
                  sttLive: Ks,
                  grantMissing: !!ze,
                  dictationNote: at.note,
                  commandClient: ae,
                  onOpenFile: Xt,
                  hideCompact: !0,
                  callsEnabled: he.calls,
                  onRegisterDraftSetter: As
                }
              ) : null
            ] })
          ] })
        ] }),
        ge.showContactSheet && Ms ? /* @__PURE__ */ s(
          Wm,
          {
            contact: Ms,
            chat: F,
            client: ae,
            onClose: () => xt(null)
          }
        ) : null,
        /* @__PURE__ */ s(
          Ag,
          {
            open: Ec,
            client: ae,
            conversationId: de,
            workspace: Ac,
            loading: Tc,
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
          he.modelPicker ? /* @__PURE__ */ s(
            Br,
            {
              models: Xe,
              value: lt,
              loading: Mn,
              onChange: Gt
            }
          ) : null,
          /* @__PURE__ */ s(
            wp,
            {
              panel: O,
              chat: F,
              client: ae,
              conversationId: de,
              voiceCostMinor: Ze,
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
            client: ae,
            isAdmin: $,
            currentUserId: P
          }
        ),
        /* @__PURE__ */ s(
          Ei,
          {
            open: mt,
            mode: "agent",
            contacts: ee.contacts,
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
            contacts: ee.contacts,
            allowName: !0,
            resumableContactIds: W,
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
            contacts: ee.contacts,
            saving: Vt,
            error: Wn,
            inviteToken: Ft == null ? void 0 : Ft.token,
            inviteExpiresAt: Ft == null ? void 0 : Ft.expiresAt,
            onCancel: () => {
              rn(!1), hn(null), _t(null);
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
        /* @__PURE__ */ s("div", { style: { overflow: "auto" }, children: a.map((m, p) => /* @__PURE__ */ u(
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
          `${m.kind}:${m.id ?? p}`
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
  const [m, p] = I(!1), b = oe(
    (_) => {
      e.trim() && (jd({
        text: e,
        ...o ? { source: o } : {},
        ..._.id ? { contactId: _.id } : {}
      }), l == null || l(_));
    },
    [e, o, l]
  ), C = oe(() => {
    if (t) {
      b({ kind: "agent", id: t, label: n ?? "App agent" });
      return;
    }
    b(vc);
  }, [t, n, b]), v = me(() => {
    const _ = [...r];
    return t && !_.some((w) => w.id === t) && _.unshift({
      kind: "agent",
      id: t,
      label: n ?? "App agent"
    }), _;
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
            onClick: C,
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
            onClick: () => p(!0),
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
            targets: v,
            onClose: () => p(!1),
            onSelect: (_) => {
              p(!1), b(_);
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
function It(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function _c(e, t, n, r, a, o) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const i = It(e, n, window.innerWidth * a), l = It(t, r, window.innerHeight * o);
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
  const i = It(Number(e.width) || o.width, t, typeof window > "u" ? o.width : window.innerWidth * r), l = It(Number(e.height) || o.height, n, typeof window > "u" ? o.height : window.innerHeight * a), c = It(Number(e.x) || o.x, 8, typeof window > "u" ? o.x : Math.max(8, window.innerWidth - i - 8)), d = It(Number(e.y) || o.y, 8, typeof window > "u" ? o.y : Math.max(8, window.innerHeight - l - 8));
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
  ...p
}) {
  const [b, C] = I(!1), [v, y] = I(n), [N, g] = I(
    () => _c(r, a, o, i, l, c)
  ), [A, _] = I(() => It(d, 0.22, 0.7)), [w, S] = I(null), k = G(null);
  V(() => {
    try {
      const f = localStorage.getItem(t);
      if (!f) return;
      const M = JSON.parse(f);
      (M.mode === "floating" || M.mode === "split") && y(M.mode), M.layout && g(qy(M.layout, o, i, l, c)), typeof M.splitRatio == "number" && _(It(M.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, o, i, l, c]), V(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: v, layout: N, splitRatio: A }));
    } catch {
    }
  }, [t, v, N, A]);
  const j = oe(
    (f) => {
      y(f), m == null || m(f);
    },
    [m]
  ), z = oe(
    (f, M) => {
      M.preventDefault(), k.current = {
        startX: M.clientX,
        startY: M.clientY,
        startLayout: N,
        startRatio: A
      }, S(f);
    },
    [N, A]
  );
  V(() => {
    if (!w) return;
    const f = (R) => {
      const $ = k.current;
      if (!$ || typeof window > "u") return;
      const P = R.clientX - $.startX, T = R.clientY - $.startY;
      w === "move" ? g((U) => ({
        ...U,
        x: It($.startLayout.x + P, 8, Math.max(8, window.innerWidth - U.width - 8)),
        y: It($.startLayout.y + T, 8, Math.max(8, window.innerHeight - U.height - 8))
      })) : w === "resize" ? g((U) => ({
        ...U,
        width: It($.startLayout.width + P, o, window.innerWidth * l),
        height: It($.startLayout.height + T, i, window.innerHeight * c)
      })) : w === "split" && _(It($.startRatio - P / window.innerWidth, 0.22, 0.7));
    }, M = () => S(null);
    return window.addEventListener("pointermove", f), window.addEventListener("pointerup", M), () => {
      window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", M);
    };
  }, [w, o, i, l, c]);
  const D = me(
    () => v === "split" ? { width: `${A * 100}%` } : { left: N.x, top: N.y, width: N.width, height: N.height },
    [v, A, N]
  );
  return /* @__PURE__ */ u("div", { className: "nexus-chat-widget-shell", "data-mode": v, children: [
    /* @__PURE__ */ s(
      "button",
      {
        className: "nexus-chat-widget-shell__fab",
        type: "button",
        title: b ? "Close Nexus chat" : "Nexus chat",
        onClick: () => C((f) => !f),
        children: b ? "×" : "💬"
      }
    ),
    b ? /* @__PURE__ */ u(
      "div",
      {
        className: `nexus-chat-widget-shell__panel nexus-chat-widget-shell__panel--${v}`,
        style: D,
        children: [
          /* @__PURE__ */ u(
            "div",
            {
              className: "nexus-chat-widget-shell__bar",
              onPointerDown: (f) => {
                v === "floating" && z("move", f);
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
                /* @__PURE__ */ s("button", { type: "button", title: "Close", onClick: () => C(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ s("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ s(Oy, { ...p }) }),
          v === "floating" ? /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__resize",
              title: "Resize",
              onPointerDown: (f) => z("resize", f)
            }
          ) : /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__split-handle",
              title: "Resize split",
              onPointerDown: (f) => z("split", f)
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
  const r = me(
    () => Rr(Fi.get(e), t || { v: 1 }),
    [e, t]
  ), [a, o] = I(r), i = (c) => {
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
function Ar() {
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
  Qe as PREVIEW_KIND,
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
  Ab as VoiceActivityStore,
  Ym as VoiceAvatarCanvas,
  rp as VoiceLayout,
  Jm as WAKE_NOT_AUTH_COPY,
  tp as WakeMicIndicator,
  Ri as WorkingOnStrip,
  Ag as WorkspacePopup,
  vb as WorkspaceStrip,
  Eh as applyClientToolsProps,
  Rh as applyPageToolsProp,
  ob as applyThemePresetToElement,
  Qi as applyThemeToElement,
  Mh as applyToolsProps,
  xf as blobToInlineAudio,
  ig as buildModelOverride,
  Tb as buildPermissionSummary,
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
  Th as mergePageToolSources,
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
