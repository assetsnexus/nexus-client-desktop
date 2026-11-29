import { jsxs as u, jsx as s, Fragment as yt } from "react/jsx-runtime";
import { Component as zc, useRef as V, useMemo as pe, useCallback as oe, useState as w, useEffect as W, useSyncExternalStore as Bi, useLayoutEffect as Di, useId as Vc } from "react";
import { findChatContact as Pn, DEFAULT_FEATURES as Kc, createOutgoingSendQueue as Gc, createOutgoingQueueMetrics as Yc, StreamEndpointResolver as Jc, subscribeConversationActivity as Xc, sessionListPresence as Qc, outgoingThreadKey as Zc, fallbackTransportSelected as eu, shouldHoldOutgoingForNexus as tu, outgoingQueueBannerText as nu, reduceReachLatch as pr, flushOutgoingMessages as ru, shouldAutoFlushOutgoing as au, voiceActivityStore as Lt, buildContactThreadIndex as su, conversationHighlightsAgent as $a, partitionTimelineRuns as ou, selectPromotedCheckBackRun as iu, parseScheduleCheckBackResult as lu, isCheckBackOverdue as uo, isScheduleCheckBackTool as Oi, isCheckBackWaiting as cu, checkBackRemainingMs as uu, isCheckBackTriggerSettledError as du, formatCheckBackCountdown as hu, explainLastAction as fu, parsePrecedentUse as mu, parseMediaImages as pu, presentToolRunRow as gu, explainHasReason as yu, explainInputFromRun as vu, isVoiceBubble as bu, isPostedFromVoice as _u, filterSttModelsForPicker as Ba, modelHasSttCapability as ho, DictationFailure as jt, micFailureCode as xu, DEFAULT_SPEECH_CHUNKING_CONFIG as Iu, hashContent as Cu, splitSpeechChunks as wu, nextSpeechChunk as ku, getContactTts as Nu, listAudioModels as Fi, listTtsVoices as Su, setContactTts as Au, clearContactTts as fo, createAndPollTts as Tu, playAudioUrl as Mu, parseMentions as Eu, isRetryableOutgoingFailure as Ru, latestUnsentUserTurnId as Pu, decideDictationCapture as na, createLiveSttSession as Lu, connectLiveSttWebSocket as Uu, transcribeOrNull as $u, transcriptionFailureCode as Bu, uploadOptsForChatFileDestination as Du, fundingQuickSelectModel as Ou, guestContinuePresentation as Fu, UNTITLED_CONVERSATION_LABEL as ju, resolveConversationLabel as ji, ownerMarkUrl as qu, parseOwnerAttribution as Hu, conversationPartnerNameOf as Wu, createPresenceStore as Da, createVoiceModeState as zu, readPresenceFromProfile as Vu, createSpeakTurnController as Ku, collectSubAgentRuns as Gu, visibleSubAgentStripRuns as Yu, isActiveSubAgentStripStatus as Ju, messageAgentRun as Xu, getAgentRun as Qu, cancelAgentRun as Zu, resumeAgentRun as ed, pauseAgentRun as td, usageBarModel as Oa, HOSTING_BADGE_LABELS as nd, DATA_POLICY_BADGE_LABELS as ra, modelPriceSymbols as rd, chatModelPriceLevel as ad, isChatAgentPickerModel as sd, modeLabel as Ln, planProgressLabel as od, mergeParticipantPresenceV1 as kr, writePresenceIntoProfilePatch as qi, resolveConversationListMode as id, parseHighlightAgentId as ld, buildWorkingOnSummary as cd, buildPermissionSummary as Hi, threadEmptyLabel as ud, resolveDisplayAvatar as dd, lockedAgentVisibleName as hd, contextUsageModel as fd, parseLockedAgent as md, createNexusChat as pd, initialFundingGate as gd, createAgentAccessClient as yd, applyAccessDecision as vd, applyTurnFailure as bd, MemoryChatCacheAdapter as _d, resolveReasoningEffortLevels as xd, workingOnRunsFromTurns as Id, isUnreachableLabel as Cd, filterConversationsForLockedAgent as mo, modelSupportsSttStream as wd, permissionSummaryIsEmpty as po, selectFunding as go, sessionErrorAfterFailure as kd } from "@nexus/chat-core";
import { DEFAULT_FEATURES as iv, VoiceActivityStore as lv, buildPermissionSummary as cv, buildWorkingOnSummary as uv, createNexusChat as dv, createPresenceStore as hv, createVoiceModeState as fv, explainHasReason as mv, explainInputFromRun as pv, explainLastAction as gv, findChatContact as yv, maskAudience as vv, mergeParticipantPresenceV1 as bv, modeLabel as _v, parseModeChangedEvent as xv, parseParticipantPresenceV1 as Iv, parsePendingPauseCard as Cv, parsePlanCard as wv, parsePlanPointer as kv, parseUserChoiceQuestion as Nv, permissionSummaryIsEmpty as Sv, planProgressLabel as Av, readPresenceFromProfile as Tv, summarizeArgs as Mv, useModeTransition as Ev, voiceActivityStore as Rv, workingOnRunsFromTurns as Pv, writePresenceIntoProfilePatch as Lv } from "@nexus/chat-core";
import { registerNativeHomeWidgets as Nd, registerHomeWidgets as Sd, resolveHomeLayout as Ad, homeCacheKey as Td, readCachedHomeWidget as Md, runHomeWidget as Ed, writeCachedHomeWidget as Rd, sendAsIdentityKey as Pd, homeCacheFromAdapter as yo } from "@nexus/chat-home";
import { shouldPersistAssetUrl as vo, fetchCachedPictureObjectUrl as Ld } from "@nexus/character-kit/asset-cache";
import { marked as Fa } from "marked";
import Wi from "dompurify";
var zi = {
  bg: "#0f1117",
  surface: "#1a1d27",
  text: "#e8eaef",
  muted: "#8b919e",
  accent: "#5b8def",
  border: "#2a2f3d",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
}, Ud = {
  bg: "#f6f8fb",
  surface: "#ffffff",
  text: "#0f172a",
  muted: "#64748b",
  accent: "#2563eb",
  border: "#dbe2ea",
  fontFamily: "'Open Sans Variable', 'Open Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
function ja(e) {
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
const $d = ja(zi), Bd = ja(zi), Dd = ja(Ud), Od = {
  light: Dd,
  dark: Bd
};
function Fd(e) {
  return Od[e === "light" ? "light" : "dark"];
}
const bo = {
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
function jd(e = {}) {
  const t = { ...$d, ...e }, n = {};
  for (const r of Object.keys(bo)) {
    const a = t[r];
    a != null && a !== "" && (n[bo[r]] = String(a));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function Vi(e, t = {}) {
  const n = jd(t);
  for (const [r, a] of Object.entries(n))
    e.style.setProperty(r, a);
}
function qy(e, t) {
  Vi(e, Fd(t));
}
async function Qt(e, t, n, r) {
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
class qd extends zc {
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
const Hd = {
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
function aa(e, t) {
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
function Wd(e) {
  return Array.isArray(e) ? e.filter((t) => t && typeof t == "object") : [];
}
function fe(e) {
  return typeof e == "string" && e.trim() ? e : void 0;
}
function zd(e) {
  return Array.isArray(e) ? e.map((t) => fe(t)).filter((t) => !!t) : [];
}
function sa(e) {
  const t = (e ?? "").trim().split(/\s+/).filter(Boolean);
  if (!t.length) return "?";
  const n = t[0][0] ?? "", r = t.length > 1 ? t[t.length - 1][0] ?? "" : "";
  return `${n}${r}`.toUpperCase() || "?";
}
function Vd({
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
  refreshToken: _ = 0,
  locale: N,
  t: b,
  onOpenAgent: y,
  onOpenUrl: S,
  onOpenFile: p,
  onOpenConversation: A,
  onOpenWidget: I,
  onActionPerformed: k,
  notificationsEnabled: v,
  onToggleNotifications: g,
  onConfigureNotifications: D,
  onInstallApp: q,
  onGrant: M,
  onError: C
}) {
  var qe;
  const L = V(b);
  L.current = b;
  const E = V(S);
  E.current = S;
  const $ = V(y);
  $.current = y;
  const P = V(p);
  P.current = p;
  const T = V(C);
  T.current = C;
  const B = V(k);
  B.current = k;
  const z = V(o);
  z.current = o;
  const J = (a ?? []).map((K) => `${K.key}:${K.kind}:${K.orgId ?? ""}`).join("|"), ce = pe(() => {
    if (a != null && a.length)
      return a.map((K) => ({ ...K }));
  }, [J]), ne = ce != null && ce.length ? ce.map((K) => K.key).sort().join(",") : n.key, ae = pe(
    () => ({
      key: n.key,
      userId: n.userId,
      orgId: n.orgId,
      locale: n.locale
    }),
    [n.key, n.userId, n.orgId, n.locale]
  ), Z = oe(
    (K) => L.current ? L.current(K) : Hd[K] ?? K,
    []
  ), [we, ge] = w({}), [Ie, Fe] = w([]), ie = V(0), mt = JSON.stringify(c ?? {});
  W(() => {
    f && Nd();
    const K = [...d ?? [], ...m ?? []];
    K.length && Sd(K), Fe(Ad(c));
  }, [mt, d, m, f]);
  const Q = pe(
    () => ({
      command: { send: (K, he) => t.send(K, he) },
      cache: r,
      identity: ae,
      identities: ce,
      publicFilesBaseUrl: i,
      portalBaseUrl: l,
      locale: N,
      t: Z,
      openConversation: (K) => {
        $.current ? $.current(K) : e && Qt(e, K);
      },
      openUrl: (K) => {
        var he;
        return (he = E.current) == null ? void 0 : he.call(E, K);
      },
      sendAs: (K, he, xe) => z.current ? z.current(K, he, xe) : t.send(he, xe),
      now: () => Date.now()
    }),
    [t, r, ae, ce, i, l, N, Z, e]
  ), ye = oe(
    async (K, he) => {
      const xe = ie.current;
      ge((Me) => {
        var ze;
        return {
          ...Me,
          [K.id]: { variant: he, result: ((ze = Me[K.id]) == null ? void 0 : ze.result) ?? null, loading: !0 }
        };
      });
      const ke = Td(K.id, ne, he), ue = await Md(r, ke);
      if (xe !== ie.current) return;
      ue && ge((Me) => ({ ...Me, [K.id]: { variant: he, result: ue, loading: !0 } }));
      const ve = await Ed(K, Q, { variant: he });
      xe === ie.current && (await Rd(r, ke, ve), ge((Me) => ({ ...Me, [K.id]: { variant: he, result: ve, loading: !1 } })));
    },
    [r, Q, ne]
  ), Se = oe(() => {
    var K, he;
    ie.current += 1;
    for (const xe of Ie) {
      const ke = xe.defaultVariant || ((he = (K = xe.variants) == null ? void 0 : K[0]) == null ? void 0 : he.id);
      ye(xe, ke).catch((ue) => {
        var ve;
        (ve = T.current) == null || ve.call(T, ue instanceof Error ? ue.message : String(ue));
      });
    }
  }, [Ie, ye]);
  W(() => (Se(), () => {
    ie.current += 1;
  }), [Se, _]);
  const He = oe(
    (K, he) => {
      ie.current += 1, ye(K, he.id).catch(
        (xe) => {
          var ke;
          return (ke = T.current) == null ? void 0 : ke.call(T, xe instanceof Error ? xe.message : String(xe));
        }
      );
    },
    [ye]
  ), We = oe(
    (K) => {
      ($.current ? Promise.resolve($.current(K)) : e ? Qt(e, K) : Promise.resolve()).catch(
        (xe) => {
          var ke;
          return (ke = T.current) == null ? void 0 : ke.call(T, xe instanceof Error ? xe.message : String(xe));
        }
      );
    },
    [e]
  ), rt = oe((K) => {
    var he;
    if (P.current) {
      P.current(K);
      return;
    }
    K.openPath && ((he = E.current) == null || he.call(E, K.openPath));
  }, []), Ae = oe(
    async (K, he, xe, ke) => {
      var ue, ve;
      try {
        await xe.perform(Q, ke), (ue = B.current) == null || ue.call(B, K.id, xe.id);
      } catch (Me) {
        (ve = T.current) == null || ve.call(T, Me instanceof Error ? Me.message : String(Me));
      }
      await ye(K, he);
    },
    [Q, ye]
  ), [Be, kt] = w(null), [at, st] = w(""), [De, lt] = w(!1), [$t, Nt] = w(null), ct = oe(
    async (K) => {
      var xe, ke;
      if (!Be) return;
      const he = K === "approve" ? Be.approve : Be.deny;
      if (he) {
        lt(!0), Nt(null);
        try {
          const ue = { ...he.payload ?? {} };
          if (K === "deny") {
            const ve = ((xe = Be.deny) == null ? void 0 : xe.commentField) ?? "comment", Me = at.trim();
            Me && (ue[ve] = Me);
          }
          await Pd(Q, Be.identityKey, he.command, ue), kt(null), st(""), (ke = B.current) == null || ke.call(B, "recent-messages", K), Se();
        } catch (ue) {
          Nt(ue instanceof Error ? ue.message : Z("home.review.failed"));
        } finally {
          lt(!1);
        }
      }
    },
    [Be, at, Q, Z, Se]
  );
  return Ie.length ? /* @__PURE__ */ u("div", { className: "nexus-chat-home", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat-home__head", children: [
      /* @__PURE__ */ s("h2", { children: Z("home.title") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: Se, children: Z("home.refresh") })
    ] }),
    /* @__PURE__ */ s("div", { className: "nexus-chat-home__grid", children: Ie.map((K) => {
      var ke, ue, ve;
      const he = we[K.id], xe = (he == null ? void 0 : he.variant) || K.defaultVariant || ((ue = (ke = K.variants) == null ? void 0 : ke[0]) == null ? void 0 : ue.id);
      return /* @__PURE__ */ s(qd, { label: Z(K.titleKey), children: /* @__PURE__ */ u("section", { className: "nexus-chat-home__card", "aria-label": Z(K.titleKey), children: [
        /* @__PURE__ */ u("header", { className: "nexus-chat-home__card-head", children: [
          /* @__PURE__ */ s("h3", { children: Z(K.titleKey) }),
          K.id === "notifications" ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__card-actions", children: [
            typeof v == "boolean" ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                role: "switch",
                "aria-checked": v,
                className: `nexus-chat-home__switch${v ? " is-on" : ""}`,
                title: Z("home.notifications.configure"),
                onClick: () => g == null ? void 0 : g(!v),
                disabled: !g,
                children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat-home__switch-knob", "aria-hidden": "true" }),
                  /* @__PURE__ */ s("span", { children: Z(
                    v ? "home.notifications.on" : "home.notifications.off"
                  ) })
                ]
              }
            ) : null,
            D ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__iconbtn",
                title: Z("home.notifications.configure"),
                "aria-label": Z("home.notifications.configure"),
                onClick: D,
                children: /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "⚙" })
              }
            ) : null
          ] }) : null,
          (ve = K.variants) != null && ve.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__variants", role: "tablist", children: K.variants.map((Me) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": Me.id === xe,
              className: `nexus-chat-home__variant${Me.id === xe ? " is-on" : ""}`,
              onClick: () => He(K, Me),
              children: Z(Me.titleKey)
            },
            Me.id
          )) }) : null
        ] }),
        /* @__PURE__ */ s(
          Kd,
          {
            def: K,
            state: he,
            label: Z,
            locale: N,
            openAgent: We,
            openFile: rt,
            onOpenConversation: (Me, ze) => {
              A ? A(Me, ze) : ze && We(ze);
            },
            onReview: (Me) => {
              Nt(null), st(""), kt(Me);
            },
            onOpenUrl: S,
            onInstallApp: q,
            onGrant: M,
            onOpenWidget: I,
            onAction: (Me, ze) => void Ae(K, xe, Me, ze),
            onRetry: () => void ye(K, xe)
          }
        )
      ] }) }, K.id);
    }) }),
    Be ? /* @__PURE__ */ s("div", { className: "nexus-chat-review-overlay", role: "dialog", "aria-modal": "true", "aria-label": Be.title, children: /* @__PURE__ */ u("div", { className: "nexus-chat-review", children: [
      /* @__PURE__ */ s("h3", { children: Be.title }),
      Be.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat-review__summary", children: Be.summary }) : null,
      (qe = Be.details) != null && qe.length ? /* @__PURE__ */ s("dl", { className: "nexus-chat-review__details", children: Be.details.map((K) => /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ s("dt", { children: K.label }),
        /* @__PURE__ */ s("dd", { children: K.value })
      ] }, `${K.label}:${K.value}`)) }) : null,
      $t ? /* @__PURE__ */ s("p", { className: "nexus-chat-review__error", role: "alert", children: $t }) : null,
      Be.deny ? /* @__PURE__ */ u("label", { className: "nexus-chat-review__comment", children: [
        /* @__PURE__ */ s("span", { children: Z("home.review.comment") }),
        /* @__PURE__ */ s(
          "textarea",
          {
            value: at,
            onChange: (K) => st(K.target.value),
            rows: 3
          }
        )
      ] }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat-review__actions", children: [
        /* @__PURE__ */ s("button", { type: "button", onClick: () => kt(null), disabled: De, children: Z("home.review.cancel") }),
        Be.deny ? /* @__PURE__ */ s("button", { type: "button", onClick: () => void ct("deny"), disabled: De, children: Z("home.review.deny") }) : null,
        Be.approve ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "is-primary",
            onClick: () => void ct("approve"),
            disabled: De,
            children: Z("home.review.approve")
          }
        ) : null
      ] })
    ] }) }) : null
  ] }) : null;
}
function Kd({
  def: e,
  state: t,
  label: n,
  locale: r,
  openAgent: a,
  openFile: o,
  onOpenConversation: i,
  onReview: l,
  onOpenUrl: c,
  onInstallApp: d,
  onGrant: m,
  onOpenWidget: f,
  onAction: _,
  onRetry: N
}) {
  var v;
  if (!(t != null && t.result))
    return /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.loading") });
  const { result: b } = t;
  if (b.status === "permission" && b.gap) {
    const g = b.gap;
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: g.message }),
      g.kind === "install_app" ? /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => d == null ? void 0 : d(g.clientId),
          disabled: !d,
          children: n("home.install")
        }
      ) : /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => m == null ? void 0 : m(g),
          disabled: !m,
          children: n("home.grant")
        }
      )
    ] });
  }
  if (b.status === "error")
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: ((v = b.error) == null ? void 0 : v.message) || n("home.empty") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: N, children: n("home.retry") })
    ] });
  const y = Wd(b.data), S = (g) => {
    var D;
    return ((D = e.itemActions) == null ? void 0 : D.call(e, g)) ?? [];
  }, p = b.stats ?? [], A = b.total !== void 0 && b.total > y.length && !!f, I = p.length || A ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__footer", children: [
    p.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__stats", children: p.map((g) => /* @__PURE__ */ u(
      "span",
      {
        className: `nexus-chat-home__stat nexus-chat-home__stat--${g.tone ?? "muted"}`,
        children: [
          /* @__PURE__ */ s("strong", { children: g.value }),
          " ",
          n(g.labelKey)
        ]
      },
      g.id
    )) }) : null,
    A ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat-home__showall",
        onClick: () => f == null ? void 0 : f(e.id),
        children: n("home.showAll")
      }
    ) : null
  ] }) : null;
  if (b.status === "empty")
    return /* @__PURE__ */ u(yt, { children: [
      /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.empty") }),
      I
    ] });
  if (e.id === "recent-messages")
    return /* @__PURE__ */ u(yt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: y.map((g, D) => {
        const q = fe(g.id) || String(D), M = g.review, C = fe(g.conversationId), L = fe(g.agentId), E = typeof g.unreadCount == "number" ? g.unreadCount : void 0, $ = aa(fe(g.updatedAt), r), P = () => {
          M ? l(M) : C && i(C, L);
        };
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row nexus-chat-home__recent", children: [
          fe(g.avatarUrl) ? /* @__PURE__ */ s(
            "img",
            {
              className: "nexus-chat-home__avatar",
              src: String(g.avatarUrl),
              alt: ""
            }
          ) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: sa(fe(g.title)) }),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__row-main",
              onClick: P,
              disabled: !M && !C,
              children: [
                /* @__PURE__ */ s("strong", { children: fe(g.title) }),
                fe(g.subtitle) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(g.subtitle) }) : null
              ]
            }
          ),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
            fe(g.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(g.identityLabel) }) : null,
            E ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__count", children: E }) : null,
            $ ? /* @__PURE__ */ s("span", { children: $ }) : null,
            M ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__linkbtn",
                onClick: () => l(M),
                children: n("home.review.open")
              }
            ) : null
          ] })
        ] }, q);
      }) }),
      I
    ] });
  if (e.id === "notifications")
    return /* @__PURE__ */ u(yt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: y.map((g, D) => {
        const q = fe(g.id) || String(D), M = g.read === !0, C = fe(g.priority), L = fe(g.sourceLabel), E = fe(g.body), $ = aa(fe(g.createdAt), r), P = zd(g.tags), T = S(g).find((B) => B.id === "mark-read");
        return /* @__PURE__ */ u(
          "li",
          {
            className: `nexus-chat-home__notif${M ? "" : " is-unread"}`,
            children: [
              fe(g.avatarUrl) ? /* @__PURE__ */ s(
                "img",
                {
                  className: "nexus-chat-home__avatar",
                  src: String(g.avatarUrl),
                  alt: ""
                }
              ) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: sa(L || fe(g.title)) }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-copy", children: [
                /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-title", children: [
                  C ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat-home__priority nexus-chat-home__priority--${C.toLowerCase()}`,
                      children: C
                    }
                  ) : null,
                  /* @__PURE__ */ s("strong", { children: fe(g.title) })
                ] }),
                L ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: L }) : null,
                E ? /* @__PURE__ */ s("p", { className: "nexus-chat-home__clamp", children: E }) : null,
                P.length ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__tags", children: P.slice(0, 3).map((B) => /* @__PURE__ */ s("span", { className: "nexus-chat-home__tag", children: B }, B)) }) : null
              ] }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
                fe(g.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(g.identityLabel) }) : null,
                $ ? /* @__PURE__ */ s("span", { children: $ }) : null,
                !M && T ? /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat-home__linkbtn",
                    onClick: () => _(T, g),
                    children: n(T.titleKey)
                  }
                ) : null
              ] })
            ]
          },
          q
        );
      }) }),
      I
    ] });
  if (e.id === "apps")
    return /* @__PURE__ */ u(yt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: y.map((g, D) => {
        const q = fe(g.clientId) || String(D), M = fe(g.name), C = Array.isArray(g.agents) ? g.agents : [], L = C.length ? fe(C[0].id) : void 0, E = fe(g.homepageUrl), $ = fe(g.logoUrl);
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__app", children: [
          $ ? /* @__PURE__ */ s("img", { className: "nexus-chat-home__logo", src: $, alt: "" }) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__logo nexus-chat-home__logo--fallback", children: sa(M) }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-body", children: [
            /* @__PURE__ */ s("strong", { children: M }),
            fe(g.tagline) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(g.tagline) }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-actions", children: [
            L ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => a(L),
                children: n("home.apps.chat")
              }
            ) : null,
            E ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => c == null ? void 0 : c(E),
                disabled: !c,
                children: n("home.apps.open")
              }
            ) : null
          ] })
        ] }, q);
      }) }),
      I
    ] });
  const k = e.id === "recent-files";
  return /* @__PURE__ */ u(yt, { children: [
    /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: y.map((g, D) => {
      const q = fe(g.id) || fe(g.clientId) || String(D), M = fe(g.title) || fe(g.name) || fe(g.leadTitle) || q, C = fe(g.subtitle) || fe(g.body) || fe(g.tagline), L = aa(
        fe(g.updatedAt) || fe(g.createdAt) || fe(g.dueAt),
        r
      ), E = fe(g.deepLink) || fe(g.openPath), $ = fe(g.source), P = k ? fe(g.sourceName) || n($ === "data_room" ? "home.recentFiles.dataRoom" : $ === "workspace" ? "home.recentFiles.workspace" : "home.recentFiles.storage") : void 0, T = S(g);
      return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat-home__row-main",
            onClick: () => {
              if (k) {
                const z = fe(g.url);
                o({
                  id: q,
                  name: fe(g.name) || M,
                  mimeType: fe(g.contentType),
                  url: z,
                  downloadUrl: z,
                  openPath: fe(g.openPath)
                });
                return;
              }
              E && (c == null || c(E));
            },
            disabled: !E && !k,
            children: [
              /* @__PURE__ */ s("strong", { children: M }),
              P ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__source", children: P }) : null,
              C ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: C }) : null
            ]
          }
        ),
        /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
          fe(g.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(g.identityLabel) }) : null,
          fe(g.status) ? /* @__PURE__ */ s("span", { children: String(g.status) }) : null,
          L ? /* @__PURE__ */ s("span", { children: L }) : null,
          T.map((z) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__linkbtn",
              onClick: () => _(z, g),
              children: n(z.titleKey)
            },
            z.id
          ))
        ] })
      ] }, q);
    }) }),
    I
  ] });
}
const Gd = {
  ...Kc,
  adminPanels: !1,
  homeDashboard: !0
};
function Yd(e) {
  return { ...Gd, ...e || {} };
}
function Jd(e) {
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
function Xd(e) {
  return Bi(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function Qd(e) {
  const t = Gi(e), n = t.panels[t.activePanelIndex] || null;
  return { state: t, panel: n };
}
const oa = {
  info: (e, t) => {
    console.info(e, t);
  },
  warn: (e, t) => {
    console.warn(e, t);
  }
};
function Zd(e) {
  var ne;
  const t = V(null);
  t.current || (t.current = Gc());
  const n = t.current, r = V(Yc({ logger: oa })), [a, o] = w(0), [i, l] = w("disconnected"), [c, d] = w(!1), [m, f] = w(!1), _ = V(!1), N = V(!1), b = () => o((ae) => ae + 1), {
    chat: y,
    client: S,
    conversationId: p,
    contactId: A,
    contactStatus: I,
    streaming: k,
    nexusUnavailable: v,
    fallbackTransport: g
  } = e;
  W(() => (d(y.hasLiveStream()), y.subscribe(() => {
    d(y.hasLiveStream());
  })), [y]);
  const D = V(e.onInboxEvent);
  D.current = e.onInboxEvent, W(() => {
    if (!(S != null && S.send)) return;
    const ae = new Jc();
    return Xc({
      client: S,
      streamResolver: ae,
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
      onEvent: (Z) => {
        var we;
        return (we = D.current) == null ? void 0 : we.call(D, Z);
      },
      onConnectionStatus: (Z) => l(Z)
    });
  }, [y, S]);
  const q = Qc({
    contactStatus: I,
    activityConnectionStatus: i,
    liveStreamConnected: c
  }), M = Zc({ conversationId: p, contactId: A }), C = v || eu(g), L = tu({
    hostUnavailable: C,
    presence: q,
    nexusReplyDelivered: m
  }), E = n.listForThread(M), $ = nu({
    count: E.length,
    lastError: (ne = E[0]) == null ? void 0 : ne.lastError,
    presence: q,
    nexusReplyDelivered: m
  }), P = oe(() => {
    f((ae) => pr(ae, { type: "nexus_reply" })), _.current = !1;
  }, []), T = oe(() => {
    let ae = !1;
    try {
      ae = y.hasLiveStream();
    } catch {
      ae = !1;
    }
    f((Z) => pr(Z, { type: "transport_failure", liveStreamConnected: ae }));
  }, [y]), B = oe(
    async (ae) => {
      if (N.current) return;
      const Z = n.listForThread(M);
      if (Z.length) {
        N.current = !0;
        try {
          if (await ru({
            items: Z,
            reason: ae,
            threadKey: M,
            metrics: r.current,
            logger: oa,
            shouldSend: (ge) => n.list().some((Ie) => Ie.id === ge.id),
            send: async (ge) => {
              const Ie = await y.sendMessage(ge.text, {
                conversationId: p || void 0,
                contactId: A || void 0,
                attachments: ge.attachmentRefs,
                ...ge.modelOverride ? { modelOverride: ge.modelOverride } : {},
                ...ge.reasoningEffort ? { reasoningEffort: ge.reasoningEffort } : {},
                bypassFallback: !0
              });
              return Ie.ok && Ie.transport !== "fallback" && f((Fe) => pr(Fe, { type: "nexus_reply" })), Ie;
            },
            onSent: (ge) => n.remove(ge.id),
            onFailed: (ge, Ie) => n.markError(ge.id, Ie)
          }) === "failed") {
            let ge = !1;
            try {
              ge = y.hasLiveStream();
            } catch {
              ge = !1;
            }
            f(
              (Ie) => pr(Ie, { type: "transport_failure", liveStreamConnected: ge })
            );
          }
        } finally {
          N.current = !1, b();
        }
      }
    },
    [y, A, p, n, M]
  );
  W(() => {
    if (!(q === "online" || m)) {
      _.current = !1;
      return;
    }
    au({
      pending: n.listForThread(M).length,
      streaming: k,
      presence: q,
      nexusReplyDelivered: m,
      flushAttempted: _.current
    }) && (_.current = !0, B("auto"));
  }, [B, m, q, n, a, k, M]);
  const z = oe(() => {
    _.current = !0, B("manual");
  }, [B]), J = oe(() => {
    const ae = n.cancelThread(M);
    if (!ae.length) {
      oa.warn("outgoing_queue_cancel_empty", { threadKey: M });
      return;
    }
    const Z = ae.map((we) => we.localTurnId).filter((we) => !!we);
    Z.length && y.discardLocalUnsentTurns(Z), r.current.record("cancelled", ae.length), b();
  }, [y, n, M]), ce = oe(() => {
    r.current.record("enqueued"), b();
  }, []);
  return {
    queue: n,
    revision: a,
    queueCount: E.length,
    bannerText: $,
    // Holding for Nexus is the only reason to skip the host fallback.
    // A missing grant does not. The queue flush retries Nexus on its own.
    bypassFallback: L,
    presence: q,
    nexusReplyDelivered: m,
    threadKey: M,
    retry: z,
    cancel: J,
    noteNexusReply: P,
    noteTransportFailure: T,
    noteQueued: ce
  };
}
function Pr(e, t = Lt) {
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
  return W(() => e ? (r(t.getState(e)), t.subscribe((o) => {
    o.conversationId === e && r(t.getState(e));
  })) : void 0, [e, t]), n;
}
const eh = 4e3;
function Mt(e) {
  return !!e && typeof e == "object";
}
function th(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (!Mt(n) || typeof n.token != "string" || !n.token) continue;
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
function nh(e) {
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return null;
    }
  if (!Mt(t) || typeof t.type != "string") return null;
  switch (t.type) {
    case "auth":
      if (typeof t.token != "string") return null;
      const n = th(t.identities);
      return {
        type: "auth",
        token: t.token,
        identity: Mt(t.identity) ? t.identity : {},
        apiBaseUrl: typeof t.apiBaseUrl == "string" ? t.apiBaseUrl : void 0,
        ...n ? { identities: n } : {}
      };
    case "voiceCommand":
      return t.action !== "mute" && t.action !== "hangup" && t.action !== "expand" ? null : { type: "voiceCommand", action: t.action };
    case "theme":
      return { type: "theme", theme: Mt(t.theme) ? t.theme : {} };
    case "locale":
      return { type: "locale", locale: String(t.locale || "en") };
    case "route":
      return {
        type: "route",
        route: t.route === "scene" ? "scene" : "chat",
        params: Mt(t.params) ? t.params : void 0
      };
    case "appRoute":
      return {
        type: "appRoute",
        context: Mt(t.context) ? t.context : null
      };
    case "wakeUnlock":
      return { type: "wakeUnlock", unlocked: t.unlocked !== !1 };
    case "openContact":
      return { type: "openContact", contactId: String(t.contactId || "") };
    case "pageSitemap":
      return { type: "pageSitemap", pages: rh(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: sh(t.screen) };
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
      return oh(t);
    default:
      return null;
  }
}
function rh(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!Mt(n)) continue;
    const r = typeof n.path == "string" ? n.path.trim() : "";
    r && t.push({
      path: r,
      title: typeof n.title == "string" ? n.title : r,
      ...typeof n.summary == "string" ? { summary: n.summary } : {}
    });
  }
  return t;
}
function ah(e) {
  if (!Mt(e)) return null;
  const t = typeof e.name == "string" ? e.name.trim() : "";
  if (!t) return null;
  const n = Mt(e.parameters) ? e.parameters : null;
  return {
    name: t,
    description: typeof e.description == "string" ? e.description : void 0,
    ...n ? {
      parameters: {
        type: typeof n.type == "string" ? n.type : "object",
        properties: Mt(n.properties) ? n.properties : {},
        ...Array.isArray(n.required) ? { required: n.required.map(String) } : {}
      }
    } : {}
  };
}
function sh(e) {
  if (!Mt(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(ah).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function oh(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, eh);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let Yi = [];
function qa() {
  return typeof window > "u" ? Yi : window.__ANX_PENDING_HOST_MSGS || [];
}
function Ha(e) {
  if (typeof window > "u") {
    Yi = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function ih(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = qa();
  Ha([...t.filter((n) => n.type !== e.type), e]);
}
function lh() {
  const e = qa();
  return Ha(e.filter((t) => t.type === "prefillComposer")), e;
}
function ch(e) {
  Ha(qa().filter((t) => t.type !== e));
}
function Ji(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = nh(n.data);
    r && (ih(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of lh())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function Hy(e, t) {
  const n = Ji({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const uh = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function dh(e, t) {
  var a;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && uh.has(r.contactType) ? r.contactId : ((a = e.selectedAgentId) == null ? void 0 : a.trim()) || "";
}
function hh(e, t) {
  var a;
  const n = dh(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function fh(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = hh(n, e.message.contactId);
    t = !!r, r && Qt(e.chat, r).catch((a) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: a instanceof Error ? a.message : String(a)
      });
    });
  } finally {
    ch("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function mh(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function ph(e, t) {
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
function gh(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function yh(e, t) {
  if (t != null && t.length) {
    const n = su(e, t), r = new Map(n.map((a, o) => [a.contactId, o]));
    return [...e].sort(
      (a, o) => (r.get(a.id) ?? 999) - (r.get(o.id) ?? 999)
    );
  }
  return [...e].sort((n, r) => {
    const a = n.unreadCount || 0, o = r.unreadCount || 0;
    return o !== a ? o - a : n.name.localeCompare(r.name, void 0, { sensitivity: "base" });
  });
}
function qt({
  src: e,
  assetId: t,
  alt: n = "",
  className: r,
  style: a,
  fallback: o = null
}) {
  const [i, l] = w(!1), [c, d] = w(() => e ? vo(e) ? null : e : null);
  return W(() => {
    if (l(!1), !e) {
      d(null);
      return;
    }
    if (!vo(e)) {
      d(e);
      return;
    }
    let m = !1, f = null;
    return d(null), Ld(e, { assetId: t }).then((_) => {
      if (m) {
        URL.revokeObjectURL(_);
        return;
      }
      f = _, d(_);
    }).catch(() => {
      m || d(e);
    }), () => {
      m = !0, f && URL.revokeObjectURL(f);
    };
  }, [e, t]), !c || i ? /* @__PURE__ */ s(yt, { children: o }) : /* @__PURE__ */ s("img", { src: c, alt: n, className: r, style: a, onError: () => l(!0) });
}
function vh(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function bh({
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
        /* @__PURE__ */ s("div", { className: "nexus-chat__avatar", children: e.avatarUrl ? /* @__PURE__ */ s(qt, { src: e.avatarUrl, alt: "", fallback: i }) : i }),
        /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: e.name }),
          /* @__PURE__ */ s("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: e.type })
        ] }),
        (e.unreadCount || 0) > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__badge", children: e.unreadCount }) : null
      ]
    }
  );
}
function _h({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: a,
  slots: o,
  onActionSheet: i
}) {
  const l = yh(t, n), c = o == null ? void 0 : o.contactRow, d = async (m) => {
    await Qt(e, m.id, m);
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
      bh,
      {
        contact: m,
        active: f,
        highlighted: $a(
          {
            virtualEmployeeId: m.virtualEmployeeId,
            agentId: m.agentId,
            contactId: m.id,
            id: m.id
          },
          a
        ),
        onOpen: () => void d(m),
        onContext: (_) => {
          _.preventDefault(), i == null || i(m.id);
        },
        onLongPress: () => i == null ? void 0 : i(m.id)
      },
      m.id
    );
  }) });
}
Fa.setOptions({ gfm: !0, breaks: !0 });
const xh = "nexus-chat-markdown";
function Ih(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var a;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (a = n.parentNode) == null || a.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function Ch(e) {
  const t = Fa.parse(String(e || ""), { async: !1 }), n = Wi.sanitize(t, { USE_PROFILES: { html: !0 } });
  return Ih(n);
}
function wh(e) {
  return e === "error" || e === "reverted";
}
function kh(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function Nh(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return iu(t);
}
function Sh(e) {
  const t = e.runs, n = t.filter((i) => wh(i.status)).length, r = kh(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: a, plain: o } = ou(t);
  if (!e.expanded) {
    const i = e.streaming, l = [...t].reverse().find((d) => d.status === "running") ?? t[t.length - 1], c = l && "tool" in l && l.tool || "a tool";
    return {
      mode: i ? "working" : "summary",
      items: a.map((d) => ({ run: d, fadeLevel: 0 })),
      hiddenCount: o.length,
      errorCount: n,
      summary: i ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: i ? null : Nh(t)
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
function Ah({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = lu(e.result), [a, o] = w(Date.now()), [i, l] = w(!1), [c, d] = w(null), [m, f] = w(!1);
  if (W(() => {
    if (!r || r.wakeUp) return;
    const S = window.setInterval(() => o(Date.now()), 250);
    return () => window.clearInterval(S);
  }, [r]), W(() => {
    !r || r.wakeUp || m || !t || uo(r, a) && (f(!0), y());
  }, [r, a, t, m]), !Oi(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ s("span", { children: "Check-back complete" }) });
  const _ = cu(r, a), N = uu(r, a), b = uo(r, a);
  async function y() {
    if (!(!t || i)) {
      l(!0), d(null);
      try {
        await n.triggerCheckBack(t);
      } catch (S) {
        du(S) ? d(null) : d(S instanceof Error ? S.message : String(S));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: "Check-back" }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ s("div", { children: _ && !b ? hu(N / 1e3) : b ? "Due now" : "—" })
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
function Th({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, o] = w(!1), i = t ?? a, l = fu(r);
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
function Mh({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = mu(e.result), [a, o] = w(""), [i, l] = w(!1), [c, d] = w(!1), [m, f] = w(!1), [_, N] = w(null);
  if (!r) return null;
  const b = async () => {
    if (!(c || m)) {
      d(!0), N(null);
      try {
        const y = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: a.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!y.ok) {
          N(y.message || "Could not mark as not applicable");
          return;
        }
        f(!0), l(!1);
      } catch (y) {
        N(y instanceof Error ? y.message : String(y));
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
            y.key === "Enter" && b();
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
    _ ? /* @__PURE__ */ s("span", { className: "nexus-chat__error", children: _ }) : null
  ] });
}
function _o(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function Eh({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [o, i] = w(() => _o(a));
  W(() => {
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
      /* @__PURE__ */ s(Ah, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = pu(e.result), d = gu(e), m = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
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
    yu(e) ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(Th, { ...vu(e) }) }) : null,
    t ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(Mh, { run: e, chat: t, conversationId: n }) }) : null,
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
    d.files.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: d.files.map((f, _) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => r == null ? void 0 : r({
          id: f.fileId || `file-${f.label}-${_}`,
          name: f.label,
          mimeType: f.mimeType,
          url: f.presignedUrl,
          downloadUrl: f.presignedUrl
        }),
        children: f.label
      },
      `${f.fileId || f.label}-${_}`
    )) }) : null,
    o ? /* @__PURE__ */ u("div", { className: "nexus-chat__tool-details", children: [
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null,
      d.resultText ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: d.resultText }) : null,
      m ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: m }) : null
    ] }) : null
  ] });
}
function Rh({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: a
}) {
  const [o, i] = w(!1), l = Sh({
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
              Eh,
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
const Ph = 80, Lh = 48;
function Uh(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function $h(e, t) {
  const n = Uh(e), r = "mimeType" in e && e.mimeType || null;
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
  onToggleAutoVoice: _,
  onOpenVoiceSettings: N,
  chunkHighlight: b = !0
}) {
  const y = V(null), S = Pr(a ?? null), p = V(!0), A = V(a ?? null), I = V(null), k = V(!1);
  if (Di(() => {
    const g = y.current;
    if (!g) return;
    const D = A.current !== (a ?? null);
    A.current = a ?? null;
    const q = I.current;
    if (!D && q) {
      const M = g.scrollHeight - q.height;
      M > 0 && (g.scrollTop += M), I.current = null, p.current = !1;
      return;
    }
    (D || p.current) && (g.scrollTop = g.scrollHeight, p.current = !0);
  }, [e, t, a]), W(() => {
    l || (k.current = !1);
  }, [l]), W(() => {
    if (!y.current || !t || !p.current) return;
    let D = 0;
    const q = () => {
      y.current && p.current && (y.current.scrollTop = y.current.scrollHeight, D = requestAnimationFrame(q));
    };
    return D = requestAnimationFrame(q), () => cancelAnimationFrame(D);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const v = () => {
    if (!c || !i || l || k.current) return;
    const g = y.current;
    k.current = !0, I.current = g ? { count: e.length, height: g.scrollHeight } : null, c();
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: y,
      className: "nexus-chat__thread",
      role: "log",
      "aria-live": "polite",
      onScroll: () => {
        const g = y.current;
        g && (p.current = g.scrollHeight - g.scrollTop - g.clientHeight <= Ph, g.scrollTop <= Lh && v());
      },
      children: [
        l ? /* @__PURE__ */ s("div", { className: "nexus-chat__load-older", style: { textAlign: "center", fontSize: 11, color: "var(--nx-chat-muted)" }, children: "Loading older messages…" }) : i && c ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__load-older nexus-chat__chip nexus-chat__chip--clickable",
            onClick: v,
            children: "Load older messages"
          }
        ) : null,
        e.map((g) => {
          var E;
          const D = g.role === "user", q = !D && t && g === e[e.length - 1] && !((E = g.text) != null && E.trim()), M = bu(g), C = _u(g), L = g.id === d;
          return /* @__PURE__ */ u(
            "div",
            {
              "data-turn-id": g.id,
              className: `nexus-chat__turn nexus-chat__turn--${D ? "user" : "assistant"}${q ? " nexus-chat__turn--streaming" : ""}${M ? " nexus-chat__turn--voice" : ""}${C ? " nexus-chat__turn--chat-only" : ""}${L ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": M ? "voice" : C ? "chat_only" : void 0,
              style: L ? { position: "relative" } : void 0,
              children: [
                L ? /* @__PURE__ */ u("div", { className: "nexus-chat__speaking-controls", children: [
                  /* @__PURE__ */ s("button", { type: "button", onClick: f, title: "Stop speaking", "aria-label": "Stop speaking", children: "⏹" }),
                  /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      onClick: _,
                      title: m ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-label": m ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-pressed": m ? "true" : "false",
                      children: m ? "🔊" : "🔇"
                    }
                  ),
                  N ? /* @__PURE__ */ s("button", { type: "button", onClick: N, title: "Voice settings", "aria-label": "Voice settings", children: "⚙️" }) : null
                ] }) : null,
                g.senderName || M ? /* @__PURE__ */ u("div", { style: { fontSize: 11, color: "var(--nx-chat-muted)", marginBottom: 4 }, children: [
                  M ? /* @__PURE__ */ s("span", { title: "Spoken in a call", children: "🎙 " }) : null,
                  g.senderName
                ] }) : null,
                C ? /* @__PURE__ */ s(
                  "div",
                  {
                    className: "nexus-chat__posted-from-voice",
                    style: { fontSize: 10, fontStyle: "italic", color: "var(--nx-chat-muted)", marginBottom: 2 },
                    children: "posted from voice"
                  }
                ) : null,
                g.pending ? /* @__PURE__ */ s("div", { style: { fontSize: 11, fontStyle: "italic", color: "var(--nx-chat-muted)", marginTop: 2 }, children: "transcribing…" }) : null,
                g.compaction ? /* @__PURE__ */ u("div", { className: "nexus-chat__compaction", children: [
                  "Compacted",
                  g.compaction.beforeTokens != null || g.compaction.afterTokens != null ? ` · ${g.compaction.beforeTokens ?? "?"} → ${g.compaction.afterTokens ?? "?"} tok` : "",
                  g.compaction.summary ? ` — ${g.compaction.summary}` : ""
                ] }) : null,
                g.text ? /* @__PURE__ */ s(
                  "div",
                  {
                    className: xh,
                    dangerouslySetInnerHTML: { __html: Ch(g.text) }
                  }
                ) : null,
                (g.attachments || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: (g.attachments || []).map(($, P) => {
                  const T = $h($, P);
                  return /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__chip nexus-chat__chip--clickable",
                      onClick: () => o == null ? void 0 : o(T),
                      children: T.name
                    },
                    `${g.id}-att-${P}`
                  );
                }) }) : null,
                (g.cards || []).map(($, P) => /* @__PURE__ */ u("article", { className: "nexus-chat__fallback-card", "data-nexus-card": $.kind || "card", children: [
                  $.title ? /* @__PURE__ */ s("strong", { children: $.title }) : null,
                  $.body ? /* @__PURE__ */ s("p", { children: $.body }) : null
                ] }, $.id || `${g.id}-card-${P}`)),
                /* @__PURE__ */ s(
                  Rh,
                  {
                    runs: g.toolEvents || [],
                    streaming: !!(t && g === e[e.length - 1] && !D),
                    chat: r,
                    conversationId: a,
                    onOpenFile: o
                  }
                ),
                L && b && S.chunk ? /* @__PURE__ */ s("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
                  length: Math.max(S.chunk.total, S.chunk.index + 1)
                }).map(($, P) => /* @__PURE__ */ s(
                  "span",
                  {
                    className: `nexus-chat__chunk-dot${P < S.chunk.index ? " is-done" : P === S.chunk.index ? " is-playing" : " is-queued"}`
                  },
                  P
                )) }) : null,
                g.deliveryStatus === "failed" && g.deliveryError ? /* @__PURE__ */ u("div", { style: { color: "#e55353", fontSize: 12, marginTop: 6 }, children: [
                  "Send failed: ",
                  g.deliveryError.message
                ] }) : null
              ]
            },
            g.id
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
const Qi = "anx.chat.dictation", Zi = "anx.chat.listCollapsed", Bh = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function Dh(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function el(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function xo(e) {
  return e ? Dh(e).some((r) => Bh.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function Oh(e) {
  const t = Ba(e || []);
  return t.find((r) => el(r).includes("whisper")) || t[0] || null;
}
function Fh(e) {
  var i, l;
  const t = e.models || [], n = Ba(t), r = ((i = e.prefs) == null ? void 0 : i.sttModelId) || "", a = n.find((c) => c.id === r || c.modelRef === r) || Oh(n), o = ((l = e.prefs) == null ? void 0 : l.method) || "phone";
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
    return a && ho(a) ? { method: "model", sttModel: a, note: null } : {
      method: "phone",
      sttModel: null,
      note: e.phoneAvailable ? "No speech model is on this subscription. Using the phone microphone." : "No speech model is on this subscription."
    };
  if (e.preferWorkload && a && ho(a))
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
function jh(e, t) {
  try {
    e.setItem(Zi, t ? "1" : "0");
  } catch {
  }
}
function qh(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function Hh(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function Co(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function Wh(e) {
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
function zh(e, t) {
  try {
    e.setItem(Qi, JSON.stringify(t));
  } catch {
  }
}
function Vh() {
  return !1;
}
const tl = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function Kh(e, t) {
  return ("filename" in e && typeof e.filename == "string" ? e.filename.trim() : "") || `Attachment ${t + 1}`;
}
function wo(e, t) {
  var o;
  const n = t == null ? void 0 : t.trim();
  if (!n) return null;
  const r = e.find((i) => i.id === n);
  if (!r || r.type !== "agent" && r.type !== "asset_agent") return null;
  const a = (r.agentId || r.id).trim();
  return a ? { agentId: a, virtualEmployeeId: ((o = r.virtualEmployeeId) == null ? void 0 : o.trim()) || null } : null;
}
function Gh(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && tl.has(n.status)))
      return n;
  }
  return null;
}
function Yh(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function Jh(e, t) {
  var l, c, d, m, f, _, N;
  const n = Gh(e), r = !!(t != null && t.callSid && t.status && !tl.has(t.status)), a = n == null ? void 0 : n.dialIn, o = ((l = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : l.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, i = ((d = a == null ? void 0 : a.accessCode) == null ? void 0 : d.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((m = n == null ? void 0 : n.toMasked) == null ? void 0 : m.trim()) || null,
    dialIn: o || i ? { phone: o, accessCode: i } : null,
    error: n ? ((f = n.errorMessage) == null ? void 0 : f.trim()) || ((_ = t == null ? void 0 : t.errorMessage) == null ? void 0 : _.trim()) || null : ((N = t == null ? void 0 : t.errorMessage) == null ? void 0 : N.trim()) || Yh(e)
  };
}
function Lr() {
  return window;
}
function wa() {
  if (typeof window > "u") return !1;
  const e = Lr();
  return !!(e.SpeechRecognition || e.webkitSpeechRecognition);
}
function nl() {
  var e;
  return typeof window > "u" ? !1 : typeof ((e = Lr().ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
function Ur(e) {
  var n;
  const t = (n = Lr().ReactNativeWebView) == null ? void 0 : n.postMessage;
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
function Xh(e = 1500) {
  return wa() ? Promise.resolve(!0) : nl() ? new Promise((t) => {
    let n = !1;
    const r = (i) => {
      n || (n = !0, window.removeEventListener("message", a), clearTimeout(o), t(i));
    }, a = (i) => {
      const l = rl(i.data);
      (l == null ? void 0 : l.type) === "speechAvailability" && r(l.available === !0);
    }, o = setTimeout(() => r(!1), e);
    window.addEventListener("message", a), Ur({ type: "speechProbe" });
  }) : Promise.resolve(!1);
}
function Qh(e) {
  const t = Lr(), n = t.SpeechRecognition || t.webkitSpeechRecognition;
  if (!n) throw new Error("Speech recognition is not available on this device.");
  const r = new n();
  r.lang = e || "en-US", r.continuous = !0, r.interimResults = !0;
  let a = "", o = null;
  return r.onresult = (i) => {
    var d, m;
    const l = [], c = i.results;
    if (c) {
      for (let f = 0; f < c.length; f++) {
        const _ = (m = (d = c[f]) == null ? void 0 : d[0]) == null ? void 0 : m.transcript;
        _ && l.push(_);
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
function Zh(e) {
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
    window.addEventListener("message", o), Ur({ type: "speechStart", requestId: e });
  });
}
function ef(e) {
  Ur({ type: "speechStop", requestId: e });
}
function ko(e) {
  Ur({ type: "speechCancel", requestId: e });
}
function tf() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function nf(e) {
  const t = e.now ?? (() => Date.now()), { recorder: n, releaseStream: r, mimeType: a } = e, o = [], i = t();
  let l = () => {
  }, c = () => {
  };
  const d = new Promise((b, y) => {
    l = b, c = y;
  });
  let m = !1, f = !1;
  const _ = (b) => {
    m || (m = !0, r(), b ? c(b) : l(new Blob(o, { type: n.mimeType || a })));
  };
  n.ondataavailable = (b) => {
    b.data.size && o.push(b.data), e.onChunk && b.data.size && b.data.arrayBuffer().then((y) => {
      var S;
      return (S = e.onChunk) == null ? void 0 : S.call(e, y);
    }).catch(() => {
    });
  }, n.onerror = () => _(new Error("Recording failed.")), n.onstop = () => _();
  const N = () => {
    if (!(f || m))
      if (f = !0, n.state !== "inactive")
        try {
          n.stop();
        } catch {
          _();
        }
      else
        _();
  };
  return {
    stop: () => (N(), d),
    cancel: N,
    elapsedMs: () => Math.max(0, t() - i)
  };
}
async function rf(e) {
  var o;
  if (typeof navigator > "u" || !((o = navigator.mediaDevices) != null && o.getUserMedia))
    throw new jt("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new jt("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (i) {
    throw new jt(xu(i));
  }
  const n = tf(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), a = nf({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((i) => i.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), a;
}
async function af(e, t) {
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
function vt(e, t) {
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
function sf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...vt(t, e), children: /* @__PURE__ */ s("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function al({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...vt(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ s("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ s("path", { d: "M12 18v3.5" })
  ] });
}
function sl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...vt(t, e), children: /* @__PURE__ */ s("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function ka({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...vt(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ s("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ s("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function ol({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...vt(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ s("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function No({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...vt(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M12 20V4" }),
    /* @__PURE__ */ s("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function of({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...vt(t, e), children: /* @__PURE__ */ s("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function lf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...vt(t, e), children: /* @__PURE__ */ s("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function cf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...vt(t, e), children: /* @__PURE__ */ s("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function uf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...vt(t, e), children: /* @__PURE__ */ s("path", { d: "M12 5v14M5 12h14" }) });
}
function df({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...vt(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ s("path", { d: "m16 16 4 4" })
  ] });
}
function hf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...vt(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function ff({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...vt(t, e), children: [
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
function Ir(e) {
  return e === "xhigh" ? "xHigh" : e === "none" ? "None" : e.charAt(0).toUpperCase() + e.slice(1);
}
function ll(e, t) {
  const n = il(t);
  return e && n.includes(e) ? e : n[n.length - 1];
}
function mf(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function pf(e) {
  return e !== "off";
}
function gf(e) {
  return e === "clear_queue";
}
const ia = {
  speaking: !1,
  text: null,
  turnId: null,
  agentId: null,
  audioUrl: null,
  chunk: null
};
function yf(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function vf(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let a = { ...ia }, o = !1, i = !1;
  const l = (b) => b ?? "__default__", c = (b) => {
    const y = { ...a, ...b };
    y.speaking === a.speaking && y.text === a.text && y.turnId === a.turnId && y.agentId === a.agentId && y.audioUrl === a.audioUrl && yf(y.chunk, a.chunk) || (a = y, r.forEach((S) => {
      try {
        S(a);
      } catch {
      }
    }));
  };
  function d(b) {
    const y = l(b);
    let S = t.get(y);
    return S || (S = e.createController(b), t.set(y, S)), S;
  }
  function m(b, y) {
    return b.chunk ? { ...b.chunk, status: y } : null;
  }
  async function f() {
    var b, y;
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
              await p.speak(S.text, { forceRecreate: !0 }), c({ audioUrl: ((y = p.getState) == null ? void 0 : y.call(p).audioUrl) ?? null });
          } catch (p) {
            console.warn("[chat] auto-speak chunk failed", p);
          }
          S.chunk && c({ chunk: m(S, "done") });
        }
      } finally {
        o = !1, n.length === 0 && c({ ...ia });
      }
    }
  }
  const _ = () => {
    for (const b of t.values())
      try {
        b.cancel();
      } catch {
      }
  }, N = () => {
    var b;
    for (const y of n)
      try {
        (b = y.prepareAbort) == null || b.abort();
      } catch {
      }
  };
  return {
    speak(b, y, S = null, p = null) {
      var g;
      const A = String(b || "").trim();
      if (!A) return;
      i = !1;
      const I = l(y);
      if (!(!!S && n.some((D) => l(D.agentId) === I && D.turnId === S))) {
        for (let D = n.length - 1; D >= 0; D -= 1)
          if (l(n[D].agentId) === I) {
            try {
              (g = n[D].prepareAbort) == null || g.abort();
            } catch {
            }
            n.splice(D, 1);
          }
      }
      const v = { text: A, agentId: y, turnId: S, chunk: p };
      if (e.parallel !== !1) {
        const D = d(y);
        if (typeof D.prepare == "function") {
          const q = typeof AbortController < "u" ? new AbortController() : void 0;
          v.prepareAbort = q, v.prepared = D.prepare(A, { signal: q == null ? void 0 : q.signal }).catch(() => null);
        }
      }
      n.push(v), f();
    },
    interrupt() {
      var y;
      const b = mf(((y = e.getInterruptPolicy) == null ? void 0 : y.call(e)) ?? "skip_current");
      pf(b) && (_(), gf(b) && (N(), n.length = 0));
    },
    cancel() {
      i = !0, N(), n.length = 0, _(), c({ ...ia });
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
const cl = "anx-chat-auto-voice";
function Wy(e = !1) {
  try {
    const t = localStorage.getItem(cl);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function zy(e) {
  try {
    localStorage.setItem(cl, e ? "1" : "0");
  } catch {
  }
}
function ul(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function bf(e) {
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
    chunkingConfig: d = Iu,
    idleTimeoutMs: m = 15 * 60 * 1e3,
    store: f = Lt
  } = e, _ = V(r);
  _.current = r;
  const N = V(a);
  N.current = a;
  const b = V(n);
  b.current = n;
  const y = V(t);
  y.current = t;
  const S = V(d);
  S.current = d;
  const p = V(null);
  p.current === null && (p.current = vf({
    createController: (L) => _.current(L),
    getInterruptPolicy: () => {
      var L;
      return ((L = N.current) == null ? void 0 : L.call(N)) ?? "skip_current";
    },
    parallel: S.current.parallel
  }));
  const A = p.current, [I, k] = w(() => A.getState());
  W(() => A.subscribe((E) => {
    k(E);
    const $ = y.current;
    $ && (E.speaking && E.text ? f.speakingStart($, E.turnId ?? "", E.text, {
      agentId: E.agentId,
      source: "auto",
      chunk: E.chunk,
      audioUrl: E.audioUrl
    }) : f.speakingEnd($, { source: "auto" }), E.chunk && f.chunkProgress($, E.chunk, E.audioUrl));
  }), [A, f]), W(() => t ? f.subscribe((E) => {
    if (E.conversationId === t) {
      if (E.type === "cancel-speech") {
        A.cancel();
        return;
      }
      E.type === "auto-voice-toggle" && !E.enabled && A.cancel();
    }
  }) : void 0, [t, A, f]), W(() => {
    l || A.cancel();
  }, [l, A]);
  const v = V(/* @__PURE__ */ new Map()), g = V(/* @__PURE__ */ new Map());
  W(() => {
    var ae;
    if (!l || !c) return;
    const L = o[o.length - 1];
    if (!L || L.role !== "assistant" || !((ae = L.text) != null && ae.trim())) return;
    const E = L.text.trim(), $ = ul(L), P = y.current, T = bf(E);
    if (!i && P && f.isSpoken(P, T)) return;
    const B = o.lastIndexOf(L), z = [...o.slice(0, B)].reverse().find((Z) => Z.role === "user");
    if (P && z && !f.isLocalUserTurn(P, Cu(z.text || ""))) {
      f.markSpoken(P, T);
      return;
    }
    if (P && f.isStandby(m)) {
      f.markSpoken(P, T);
      return;
    }
    let J = v.current.get($) ?? 0;
    const ce = wu(E, S.current).length;
    let ne = g.current.get($) ?? 0;
    for (; ; ) {
      const Z = ku(E, J, i, S.current);
      if (!Z) break;
      J = Z.to, v.current.set($, J);
      const we = ne;
      if (ne += 1, g.current.set($, ne), Z.skip) {
        P && f.chunkProgress(P, {
          index: we,
          total: ce,
          from: Z.from,
          to: Z.to,
          status: "done"
        });
        continue;
      }
      A.speak(Z.text, b.current, L.id ?? null, {
        index: we,
        total: ce,
        from: Z.from,
        to: Z.to
      });
    }
    !i && J >= E.length && P && f.markSpoken(P, T);
  }, [l, c, i, o, A, f, m]);
  const [D, q] = w(() => l && f.isStandby(m));
  W(() => {
    var T;
    const L = () => q(l && f.isStandby(m));
    L();
    const E = f.getLastLocalActivityAt();
    if (E == null) return;
    const $ = Math.max(0, E + m - Date.now()), P = setTimeout(L, $ + 1e3);
    return (T = P.unref) == null || T.call(P), () => clearTimeout(P);
  }, [f, m, o, i, l]);
  const M = oe(() => {
    A.cancel();
  }, [A]), C = oe(() => {
    A.interrupt();
  }, [A]);
  return {
    queue: A,
    speaking: I.speaking,
    speakingText: I.text,
    speakingTurnId: I.turnId,
    cancel: M,
    interrupt: C,
    standby: D
  };
}
const _f = "Hi, this is how I sound.";
function gr(e) {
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
  const [f, _] = w(null), [N, b] = w([]), [y, S] = w([]), [p, A] = w(!1), [I, k] = w(null), [v, g] = w(""), [D, q] = w(""), [M, C] = w(!1), [L, E] = w(!1), [$, P] = w(null), [T, B] = w(null), z = V(null), J = oe(() => {
    const Q = z.current;
    if (Q) {
      try {
        Q.pause(), Q.src = "";
      } catch {
      }
      z.current = null;
    }
  }, []);
  W(() => {
    if (!e) return;
    let Q = !1;
    return A(!0), k(null), P(null), B(null), (async () => {
      try {
        const [ye, Se] = await Promise.all([
          r ? Nu(n, { agentId: r, virtualAgentId: a }).catch(() => null) : Promise.resolve(null),
          Fi(n, "tts").catch(() => [])
        ]);
        if (Q) return;
        _(ye), b(Se), g((ye == null ? void 0 : ye.ttsModelId) ?? ""), q((ye == null ? void 0 : ye.ttsVoicePreset) ?? "");
      } catch (ye) {
        Q || k(gr(ye) || "Could not load voice settings.");
      } finally {
        Q || A(!1);
      }
    })(), () => {
      Q = !0;
    };
  }, [e, n, r, a]), W(() => {
    if (!e) return;
    const Q = v || (f == null ? void 0 : f.effectiveTtsModelId) || i || "";
    if (!n || !Q) {
      S([]);
      return;
    }
    let ye = !1;
    return Su(n, { modelId: Q }).then((Se) => {
      ye || S(Se.voices);
    }).catch(() => {
      ye || S([]);
    }), () => {
      ye = !0;
    };
  }, [e, n, v, f == null ? void 0 : f.effectiveTtsModelId, i]), W(() => J, [J, v]);
  const ce = (f == null ? void 0 : f.canAdjust) !== !1 && !!r, ne = !!(f != null && f.ttsModelId), ae = pe(
    () => {
      var Q;
      return v || (f == null ? void 0 : f.effectiveTtsModelId) || i || ((Q = N.find((ye) => ye.runnable !== !1)) == null ? void 0 : Q.id) || "";
    },
    [v, f == null ? void 0 : f.effectiveTtsModelId, i, N]
  ), Z = pe(
    () => D || (v ? "" : f == null ? void 0 : f.effectiveVoicePreset) || (v ? "" : l) || "",
    [D, v, f == null ? void 0 : f.effectiveVoicePreset, l]
  ), we = pe(() => {
    const Q = y.map((Se) => ({ id: Se.id, title: Se.title || Se.id })), ye = D.trim();
    return ye && !Q.some((Se) => Se.id === ye) && Q.unshift({ id: ye, title: `${ye} (custom)` }), Q;
  }, [y, D]), ge = oe(async () => {
    if (!(!n || !r)) {
      C(!0), P(null), B(null);
      try {
        const Q = v ? await Au(n, {
          agentId: r,
          ttsModelId: v,
          ttsVoicePreset: D.trim() || null,
          virtualAgentId: a
        }) : await fo(n, { agentId: r, virtualAgentId: a });
        _(Q), g((Q == null ? void 0 : Q.ttsModelId) ?? ""), q((Q == null ? void 0 : Q.ttsVoicePreset) ?? ""), B(v ? "Voice saved." : "Reset to the agent default."), m == null || m();
      } catch (Q) {
        P(gr(Q) || "Could not save voice settings.");
      } finally {
        C(!1);
      }
    }
  }, [n, r, a, v, D, m]), Ie = oe(async () => {
    if (!(!n || !r)) {
      C(!0), P(null), B(null);
      try {
        const Q = await fo(n, { agentId: r, virtualAgentId: a });
        _(Q), g(""), q(""), B("Reset to the agent default."), m == null || m();
      } catch (Q) {
        P(gr(Q) || "Could not reset voice settings.");
      } finally {
        C(!1);
      }
    }
  }, [n, r, a, m]), Fe = oe(async () => {
    if (!(!n || !ae)) {
      J(), E(!0), P(null), B(null);
      try {
        const Q = await Tu(
          n,
          {
            model: ae,
            text: _f,
            voice: Z || void 0,
            voiceSampleRef: v ? void 0 : c ?? void 0,
            voiceSampleTranscript: v ? void 0 : d ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!Q.ok) {
          P(Q.errorMessage || "The voice test failed.");
          return;
        }
        z.current = await Mu(Q.audioUrl);
      } catch (Q) {
        P(gr(Q) || "The voice test failed.");
      } finally {
        E(!1);
      }
    }
  }, [
    n,
    ae,
    Z,
    v,
    c,
    d,
    J
  ]);
  if (!e) return null;
  const ie = N.find((Q) => Q.id === ae) ?? null, mt = (ie == null ? void 0 : ie.displayName) || ae || "—";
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
        p ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading voice settings…" }) : null,
        I ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: I }) : null,
        p ? null : /* @__PURE__ */ u(yt, { children: [
          /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: ne ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              mt,
              Z ? ` · ${Z}` : ""
            ] }),
            !ne && (f != null && f.effectiveTtsModelId) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
            !(f != null && f.effectiveTtsModelId) && !i ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "No model pinned; the subscription's first TTS model is used." }) : null
          ] }),
          ce ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Override for this agent" }),
            /* @__PURE__ */ u("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ s("span", { children: "Model" }),
              /* @__PURE__ */ u(
                "select",
                {
                  className: "nexus-chat__select",
                  value: v,
                  disabled: M || !n,
                  onChange: (Q) => {
                    g(Q.target.value), q("");
                  },
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Use agent default" }),
                    N.map((Q) => /* @__PURE__ */ s("option", { value: Q.id, children: Q.displayName || Q.id }, Q.id))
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
                  value: D,
                  disabled: M || !n || !ae,
                  onChange: (Q) => q(Q.target.value),
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Model default" }),
                    we.map((Q) => /* @__PURE__ */ s("option", { value: Q.id, children: Q.title }, Q.id))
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
                  disabled: M || !n,
                  onClick: () => void ge(),
                  children: M ? "Saving…" : "Save"
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: M || !n || !ne,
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
              disabled: L || !n || !ae,
              onClick: () => void Fe(),
              children: L ? "Testing…" : "Test voice"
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
  onCancelQueue: _,
  onQueued: N,
  onNexusReply: b,
  onTransportFailure: y,
  modelOverride: S,
  reasoningEffort: p = null,
  reasoningLevels: A = null,
  onReasoningEffort: I,
  autoVoice: k = !1,
  onToggleAutoVoice: v,
  autoSpeak: g = !0,
  ttsEnabled: D = !0,
  idleTimeoutMs: q,
  speakFallback: M = null,
  chunkingConfig: C,
  voiceInterruptPolicy: L = "skip_current",
  textScaleDelta: E = 0,
  onTextScaleDelta: $,
  dictationEnabled: P = !0,
  dictationMethod: T = "phone",
  sttModelId: B = null,
  sttLive: z = !1,
  grantMissing: J = !1,
  dictationNote: ce = null,
  commandClient: ne,
  onOpenFile: ae,
  callsEnabled: Z = !0,
  onRegisterDraftSetter: we
}) {
  var _t, me, H;
  const [ge, Ie] = w(""), [Fe, ie] = w([]), [mt, Q] = w(null), [ye, Se] = w(null), [He, We] = w("idle"), rt = V(null), Ae = V(null), Be = V(null), kt = V({
    agentId: null,
    virtualEmployeeId: null
  }), at = V(L);
  at.current = L;
  const st = V(null), De = V(null), lt = V(null);
  W(() => {
    if (we)
      return we((U) => {
        Ie((G) => Xi(G, U));
      }), () => we(null);
  }, [we]), W(() => {
    const U = Be.current;
    U && (U.style.height = "auto", U.style.height = `${Math.min(U.scrollHeight, 160)}px`);
  }, [ge]);
  const $t = pe(() => {
    if (mt == null) return [];
    const U = mt.toLowerCase();
    return t.filter((G) => G.name.toLowerCase().includes(U)).slice(0, 8);
  }, [t, mt]), Nt = (U) => {
    const G = U.match(/@([^\s@[]*)$/);
    Q(G ? G[1] : null);
  }, ct = oe(async (U = !1) => {
    var ut;
    const G = ge.trim();
    if (!G && !Fe.length) return;
    const be = Eu(G).cleanText || G, _e = (dt, At, Ze) => {
      i.enqueue({
        threadKey: l,
        text: be,
        attachmentRefs: Fe,
        modelOverride: S || void 0,
        reasoningEffort: p,
        localTurnId: Ze,
        hold: dt,
        ...At ? { lastError: At } : {}
      }) && (Ze && e.discardLocalUnsentTurns([Ze]), Ie(""), ie([]), N == null || N());
    };
    if (a && !U) {
      _e("streaming");
      return;
    }
    let Oe;
    try {
      k && ((ut = st.current) == null || ut.interrupt()), Oe = await e.sendMessage(be, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: Fe.length ? Fe : void 0,
        ...S ? { modelOverride: S } : {},
        ...p ? { reasoningEffort: p } : {},
        ...m ? { bypassFallback: !0 } : {},
        ...k ? { voiceMode: !0 } : {},
        ...U ? { deliveryMode: "steer" } : {}
      });
    } catch (dt) {
      Oe = { ok: !1, code: "exception", message: dt instanceof Error ? dt.message : "Nexus could not be reached. Try again shortly." };
    }
    if (Oe.ok) {
      Ie(""), ie([]), Oe.transport !== "fallback" && (b == null || b());
      return;
    }
    if (!Ru({ code: Oe.code, message: Oe.message })) return;
    const Je = Oe.localTurnId || Pu(e.getState().turns);
    _e("unreachable", Oe.message, Je), y == null || y();
  }, [
    m,
    e,
    r,
    n,
    S,
    b,
    N,
    y,
    Fe,
    p,
    i,
    a,
    ge,
    l
  ]), qe = async (U) => {
    if (!(U != null && U.length)) return;
    Se(null);
    const G = Du("conversation", {
      conversationId: n || void 0
    }), X = [];
    for (const be of Array.from(U))
      try {
        const _e = await e.uploadAttachment(be, G);
        _e != null && _e.descriptor && X.push(_e.descriptor);
      } catch (_e) {
        Se(_e instanceof Error ? _e.message : String(_e));
      }
    ie((be) => [...be, ...X]), rt.current && (rt.current.value = "");
  }, K = (U) => {
    const G = `@[${U.name}](${U.id}) `;
    Ie((X) => X.replace(/@([^\s@[]*)$/, G)), Q(null);
  }, he = oe((U) => {
    const G = U.trim();
    G && Ie((X) => X ? `${X} ${G}` : G);
  }, []), xe = oe(async () => {
    if (!De.current) {
      if (J) {
        Se("Sign in with Nexus to chat.");
        return;
      }
      lt.current = null, Se(null), We("recording");
      try {
        if (T === "phone" && (wa() || nl()))
          if (wa()) {
            const G = Qh(typeof navigator < "u" ? navigator.language : "en-US");
            De.current = {
              cancel: () => G.abort(),
              finish: async (X) => {
                if (!X) {
                  G.abort();
                  return;
                }
                const be = G.stop();
                he(be);
                const _e = na({
                  liveText: be,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: G.error()
                });
                if (_e.action === "fail") throw new jt(_e.code);
              }
            };
          } else {
            const G = `stt_${Date.now()}`, X = Zh(G);
            X.catch((be) => {
              console.warn("anx.chat.dictation native speech ended", be);
            }), De.current = {
              cancel: () => ko(G),
              finish: async (be) => {
                if (!be) {
                  ko(G);
                  return;
                }
                ef(G);
                const _e = await X;
                he(_e);
                const Oe = na({
                  liveText: _e,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1
                });
                if (Oe.action === "fail") throw new jt(Oe.code);
              }
            };
          }
        else {
          if (T === "phone")
            throw new jt("speech-unavailable", { message: ce });
          {
            let G = "", X = null;
            if (z && ne && B && T !== "direct") {
              const _e = await Lu(ne, { modelId: B }), Oe = Array.isArray(_e.endpoints) ? _e.endpoints[0] : null;
              _e.token && Oe && (X = Uu({
                wsUrl: Oe,
                token: _e.token,
                modelId: _e.modelId || B,
                onPartial: (Je) => {
                  G = Je;
                },
                onFinal: (Je) => {
                  G = `${G} ${Je}`.trim();
                }
              }));
            }
            const be = await rf({
              onChunk: X ? (_e) => X == null ? void 0 : X.send(_e) : void 0
            });
            De.current = {
              cancel: () => {
                be.cancel(), X == null || X.close();
              },
              finish: async (_e) => {
                var At;
                if (!_e) {
                  be.cancel(), X == null || X.close();
                  return;
                }
                const Oe = be.elapsedMs(), Je = await be.stop();
                X == null || X.close();
                const ut = na({
                  liveText: G,
                  blobBytes: Je.size,
                  captureMs: Oe,
                  rail: T === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(ne && B)
                });
                if (ut.action === "fail")
                  throw new jt(
                    ut.code,
                    ut.code === "no-speech-model" ? { message: ce } : {}
                  );
                if (ut.action === "insert") {
                  he(ut.text);
                  return;
                }
                if (ut.action === "send-audio") {
                  const Ze = await af(Je, "voice-message.webm"), ht = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [Ze],
                    ...S ? { modelOverride: S } : {},
                    ...p ? { reasoningEffort: p } : {},
                    bypassFallback: !0
                  });
                  if (!ht.ok) throw new Error(ht.message || "Could not send the recording.");
                  return;
                }
                We("working");
                let dt;
                try {
                  dt = await $u(ne, {
                    modelId: B,
                    audioBlob: Je
                  });
                } catch (Ze) {
                  const ht = Ao(Ze);
                  throw console.warn("anx.chat.dictation transcribe failed", ht), new jt(Bu(Ze));
                }
                if (!((At = dt.text) != null && At.trim())) throw new jt("no-transcript");
                he(dt.text);
              }
            };
          }
        }
        const U = lt.current;
        if (U && De.current) {
          const G = De.current;
          De.current = null, await G.finish(U === "commit"), We("idle");
        }
      } catch (U) {
        De.current = null, We("idle");
        const G = Ao(U) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", G), Se(G);
      }
    }
  }, [
    he,
    e,
    ne,
    r,
    n,
    T,
    ce,
    J,
    S,
    p,
    z,
    B
  ]), ke = oe(async (U) => {
    const G = De.current;
    if (De.current = null, !G) {
      lt.current = U ? "commit" : "cancel", We("idle");
      return;
    }
    We(U ? "working" : "idle");
    try {
      await G.finish(U);
    } catch (X) {
      const be = X instanceof Error ? X.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", be), Se(be);
    } finally {
      We("idle");
    }
  }, []), ue = (U) => {
    if (U.button === 0) {
      U.preventDefault();
      try {
        U.currentTarget.setPointerCapture(U.pointerId);
      } catch {
      }
      xe();
    }
  }, ve = (U) => {
    if (He !== "recording" && He !== "cancel") return;
    const G = U.currentTarget.getBoundingClientRect(), X = Co(G, U.clientX, U.clientY);
    We(X ? "cancel" : "recording");
  }, Me = (U) => {
    const G = U.currentTarget.getBoundingClientRect(), X = Co(G, U.clientX, U.clientY);
    ke(Hh({ leftTarget: X }) === "commit");
  }, ze = Gi(e), [Bt, Et] = w(!1), [Ht, Ee] = w(!1), re = Jh(ze.calls, e.getVoiceSurface()), Re = wo(t, r);
  kt.current = {
    agentId: (Re == null ? void 0 : Re.agentId) ?? r ?? null,
    virtualEmployeeId: (Re == null ? void 0 : Re.virtualEmployeeId) ?? null
  };
  const Wt = V(M);
  Wt.current = M;
  const j = dl({
    conversationId: n ?? null,
    agentId: (Re == null ? void 0 : Re.agentId) ?? r ?? null,
    createController: (U) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const G = kt.current, X = Wt.current;
      return e.createSpeakTurn({
        agentId: U,
        virtualAgentId: (G == null ? void 0 : G.virtualEmployeeId) ?? null,
        fallbackModelId: (X == null ? void 0 : X.modelId) ?? null,
        fallbackVoiceId: (X == null ? void 0 : X.voiceId) ?? null,
        fallbackVoiceSampleRef: (X == null ? void 0 : X.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (X == null ? void 0 : X.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => at.current,
    turns: ze.turns,
    streaming: !!a,
    autoVoice: k,
    enabled: g,
    idleTimeoutMs: q,
    chunkingConfig: C
  });
  st.current = j;
  const ee = oe(
    async (U) => {
      if (Et(!1), !Z) return;
      const G = wo(t, r);
      if (!G) {
        const X = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), Se(X);
        return;
      }
      Se(null);
      try {
        U === "browser" ? await e.startBrowserCall({
          agentId: G.agentId,
          conversationId: n || void 0,
          virtualAgentId: G.virtualEmployeeId
        }) : U === "phone" ? await e.createOutboundCall({
          agentId: G.agentId,
          conversationId: n || void 0,
          virtualAgentId: G.virtualEmployeeId
        }) : await e.prepareInboundCall(G.agentId);
      } catch (X) {
        const be = X instanceof Error ? X.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: U, message: be }), Se(be);
      }
    },
    [Z, e, r, t, n]
  ), St = oe(async () => {
    Et(!1);
    const U = re.agentId, G = re.callSid;
    if (!(!U || !G)) {
      Se(null);
      try {
        await e.endCall({ agentId: U, callSid: G });
      } catch (X) {
        const be = X instanceof Error ? X.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: be }), Se(be);
      }
    }
  }, [re.agentId, re.callSid, e]), Dt = {
    attachments: {
      pending: Fe.map((U, G) => ({ name: Kh(U, G) })),
      pick: () => {
        var U;
        return (U = rt.current) == null ? void 0 : U.click();
      },
      remove: (U) => ie((G) => G.filter((X, be) => be !== U))
    },
    dictation: {
      phase: He,
      note: ce,
      onPointerDown: ue,
      onPointerMove: ve,
      onPointerUp: Me,
      onPointerCancel: () => void ke(!1)
    },
    call: {
      supported: !!(Z && Re),
      active: re.active,
      status: re.status,
      toMasked: re.toMasked,
      dialIn: re.dialIn,
      start: ee,
      end: St
    },
    error: ye || re.error
  }, pt = d > 0 ? /* @__PURE__ */ u("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ s("span", { children: c || `${d} queued message${d > 1 ? "s" : ""}` }),
    /* @__PURE__ */ u("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => f == null ? void 0 : f(), children: "Retry" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => _ == null ? void 0 : _(), children: "Cancel" })
    ] })
  ] }) : null, Rt = /* @__PURE__ */ s(
    "input",
    {
      ref: rt,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (U) => void qe(U.target.files)
    }
  );
  if (o != null && o.composer) {
    const U = o.composer;
    return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
      pt,
      /* @__PURE__ */ s(
        U,
        {
          chat: e,
          text: ge,
          setText: Ie,
          send: ct,
          streaming: a,
          controls: Dt
        }
      ),
      Rt
    ] });
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
    pt,
    Fe.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: Fe.map((U, G) => {
      const X = U.filename || "attachment", be = U.kind === "entity" ? U.previewUrl || U.url || U.downloadUrl || null : U.kind === "inline" ? `data:${U.mimeType};base64,${U.dataBase64}` : null;
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => ae == null ? void 0 : ae({
            id: U.kind === "entity" ? U.ref : `pending-${G}`,
            name: X,
            mimeType: "mimeType" in U ? U.mimeType : null,
            url: be
          }),
          children: X
        },
        G
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__composer-wrap", children: [
      $t.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__mention-menu", role: "listbox", children: $t.map((U) => /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: "nexus-chat__mention-item",
          onClick: () => K(U),
          children: [
            "@",
            U.name
          ]
        },
        U.id
      )) }) : null,
      He === "recording" || He === "cancel" ? /* @__PURE__ */ s("div", { className: "nexus-chat__record", role: "status", children: He === "cancel" ? "Release to cancel" : "Recording… release to insert, slide off to cancel" }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat__composer-box", children: [
        /* @__PURE__ */ s(
          "textarea",
          {
            ref: Be,
            className: "nexus-chat__input",
            value: ge,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (U) => {
              Ie(U.target.value), Nt(U.target.value);
            },
            onKeyDown: (U) => {
              U.key === "Enter" && !U.shiftKey && (U.preventDefault(), ct(U.metaKey || U.ctrlKey));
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
                children: /* @__PURE__ */ s(sf, {})
              }
            ),
            P ? /* @__PURE__ */ s(
              "button",
              {
                ref: Ae,
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__hold${He === "recording" ? " nexus-chat__hold--recording" : ""}${He === "cancel" ? " nexus-chat__hold--cancel" : ""}`,
                "aria-label": "Hold to talk",
                title: He === "recording" ? "Recording… release to insert" : "Hold to talk",
                disabled: He === "working",
                onPointerDown: ue,
                onPointerMove: ve,
                onPointerUp: Me,
                onPointerCancel: () => void ke(!1),
                onContextMenu: (U) => U.preventDefault(),
                children: /* @__PURE__ */ s(al, {})
              }
            ) : null,
            Z ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${re.active ? " is-on" : ""}`,
                "aria-label": re.active ? "End call" : "Call",
                title: re.active ? "End call" : "Call",
                "aria-expanded": Bt,
                disabled: !Dt.call.supported && !re.active,
                onClick: () => {
                  if (re.active) {
                    St();
                    return;
                  }
                  Et((U) => !U);
                },
                children: /* @__PURE__ */ s(sl, {})
              }
            ) : null,
            D ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${k ? " is-on" : ""}${j.speaking ? " is-speaking" : ""}${k && j.standby ? " is-standby" : ""}`,
                "aria-pressed": k ? "true" : "false",
                "aria-label": `Auto voice: ${k ? "on" : "off"}`,
                title: k ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  k && j.cancel(), v == null || v();
                },
                children: [
                  /* @__PURE__ */ s(ka, {}),
                  /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
                ]
              }
            ) : null,
            D ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                "aria-label": "Voice settings",
                title: "Voice settings",
                onClick: () => Ee(!0),
                children: /* @__PURE__ */ s(ol, {})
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
                  onClick: () => $(Math.max(-2, E - 1)),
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
                  onClick: () => $(Math.min(3, E + 1)),
                  children: "+A"
                }
              )
            ] }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__composer-bar-right", children: [
            A && A.length && I ? /* @__PURE__ */ s(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: p ?? "",
                onChange: (U) => I(U.target.value),
                children: A.map((U) => /* @__PURE__ */ s("option", { value: U, children: Ir(U) }, U))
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
                  Se(null), e.cancelConversation({ conversationId: n }).catch((U) => Se(U instanceof Error ? U.message : String(U)));
                },
                children: /* @__PURE__ */ s(lf, {})
              }
            ) : null,
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": a ? "Queue message" : "Send message",
                title: a ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !ge.trim() && !Fe.length,
                onClick: () => void ct(),
                children: a ? /* @__PURE__ */ s(of, {}) : /* @__PURE__ */ s(No, {})
              }
            ),
            a && (ge.trim() || Fe.length) ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void ct(!0),
                children: /* @__PURE__ */ s(No, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (_t = re.dialIn) != null && _t.phone || (me = re.dialIn) != null && me.accessCode ? /* @__PURE__ */ u("div", { className: "nexus-chat__call-detail", role: "status", children: [
        re.dialIn.phone ? `Dial ${re.dialIn.phone}` : "Dial in",
        re.dialIn.accessCode ? ` · code ${re.dialIn.accessCode}` : ""
      ] }) : null,
      re.active && re.toMasked ? /* @__PURE__ */ s("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${re.toMasked}` }) : null,
      Bt && Z ? /* @__PURE__ */ u("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void ee("browser"), children: "Browser call" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void ee("phone"), children: "Call my phone" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void ee("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    ye || re.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: ye || re.error }) : null,
    /* @__PURE__ */ s(
      hl,
      {
        open: Ht,
        onClose: () => Ee(!1),
        client: ne ?? null,
        agentId: (Re == null ? void 0 : Re.agentId) ?? r ?? null,
        virtualAgentId: (Re == null ? void 0 : Re.virtualEmployeeId) ?? null,
        agentName: ((H = t.find((U) => U.id === r)) == null ? void 0 : H.name) ?? null,
        fallbackModelId: (M == null ? void 0 : M.modelId) ?? null,
        fallbackVoiceId: (M == null ? void 0 : M.voiceId) ?? null,
        fallbackVoiceSampleRef: (M == null ? void 0 : M.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (M == null ? void 0 : M.voiceSampleTranscript) ?? null
      }
    ),
    Rt
  ] });
}
var Bn = {}, xf = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, fl = {}, bt = {};
let Wa;
const If = [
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
bt.getSymbolSize = function(t) {
  if (!t) throw new Error('"version" cannot be null or undefined');
  if (t < 1 || t > 40) throw new Error('"version" should be in range from 1 to 40');
  return t * 4 + 17;
};
bt.getSymbolTotalCodewords = function(t) {
  return If[t];
};
bt.getBCHDigit = function(e) {
  let t = 0;
  for (; e !== 0; )
    t++, e >>>= 1;
  return t;
};
bt.setToSJISFunction = function(t) {
  if (typeof t != "function")
    throw new Error('"toSJISFunc" is not a valid function.');
  Wa = t;
};
bt.isKanjiModeEnabled = function() {
  return typeof Wa < "u";
};
bt.toSJIS = function(t) {
  return Wa(t);
};
var $r = {};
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
})($r);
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
var Cf = ml;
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
var wf = Dn, pl = {};
(function(e) {
  const t = bt.getSymbolSize;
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
const kf = bt.getSymbolSize, Mo = 7;
gl.getPositions = function(t) {
  const n = kf(t);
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
      for (let _ = 0; _ < o; _++) {
        let N = a.get(f, _);
        N === d ? l++ : (l >= 5 && (i += t.N1 + (l - 5)), d = N, l = 1), N = a.get(_, f), N === m ? c++ : (c >= 5 && (i += t.N1 + (c - 5)), m = N, c = 1);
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
var Br = {};
const Xt = $r, yr = [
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
], vr = [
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
Br.getBlocksCount = function(t, n) {
  switch (n) {
    case Xt.L:
      return yr[(t - 1) * 4 + 0];
    case Xt.M:
      return yr[(t - 1) * 4 + 1];
    case Xt.Q:
      return yr[(t - 1) * 4 + 2];
    case Xt.H:
      return yr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
Br.getTotalCodewordsCount = function(t, n) {
  switch (n) {
    case Xt.L:
      return vr[(t - 1) * 4 + 0];
    case Xt.M:
      return vr[(t - 1) * 4 + 1];
    case Xt.Q:
      return vr[(t - 1) * 4 + 2];
    case Xt.H:
      return vr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
var vl = {}, Dr = {};
const Un = new Uint8Array(512), Sr = new Uint8Array(256);
(function() {
  let t = 1;
  for (let n = 0; n < 255; n++)
    Un[n] = t, Sr[t] = n, t <<= 1, t & 256 && (t ^= 285);
  for (let n = 255; n < 512; n++)
    Un[n] = Un[n - 255];
})();
Dr.log = function(t) {
  if (t < 1) throw new Error("log(" + t + ")");
  return Sr[t];
};
Dr.exp = function(t) {
  return Un[t];
};
Dr.mul = function(t, n) {
  return t === 0 || n === 0 ? 0 : Un[Sr[t] + Sr[n]];
};
(function(e) {
  const t = Dr;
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
})(vl);
const bl = vl;
function za(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
za.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = bl.generateECPolynomial(this.degree);
};
za.prototype.encode = function(t) {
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
var Nf = za, _l = {}, Zt = {}, Va = {};
Va.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var Ut = {};
const xl = "[0-9]+", Sf = "[A-Z $%*+\\-./:]+";
let $n = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
$n = $n.replace(/u/g, "\\u");
const Af = "(?:(?![A-Z0-9 $%*+\\-./:]|" + $n + `)(?:.|[\r
]))+`;
Ut.KANJI = new RegExp($n, "g");
Ut.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
Ut.BYTE = new RegExp(Af, "g");
Ut.NUMERIC = new RegExp(xl, "g");
Ut.ALPHANUMERIC = new RegExp(Sf, "g");
const Tf = new RegExp("^" + $n + "$"), Mf = new RegExp("^" + xl + "$"), Ef = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
Ut.testKanji = function(t) {
  return Tf.test(t);
};
Ut.testNumeric = function(t) {
  return Mf.test(t);
};
Ut.testAlphanumeric = function(t) {
  return Ef.test(t);
};
(function(e) {
  const t = Va, n = Ut;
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
})(Zt);
(function(e) {
  const t = bt, n = Br, r = $r, a = Zt, o = Va, i = 7973, l = t.getBCHDigit(i);
  function c(_, N, b) {
    for (let y = 1; y <= 40; y++)
      if (N <= e.getCapacity(y, b, _))
        return y;
  }
  function d(_, N) {
    return a.getCharCountIndicator(_, N) + 4;
  }
  function m(_, N) {
    let b = 0;
    return _.forEach(function(y) {
      const S = d(y.mode, N);
      b += S + y.getBitsLength();
    }), b;
  }
  function f(_, N) {
    for (let b = 1; b <= 40; b++)
      if (m(_, b) <= e.getCapacity(b, N, a.MIXED))
        return b;
  }
  e.from = function(N, b) {
    return o.isValid(N) ? parseInt(N, 10) : b;
  }, e.getCapacity = function(N, b, y) {
    if (!o.isValid(N))
      throw new Error("Invalid QR Code version");
    typeof y > "u" && (y = a.BYTE);
    const S = t.getSymbolTotalCodewords(N), p = n.getTotalCodewordsCount(N, b), A = (S - p) * 8;
    if (y === a.MIXED) return A;
    const I = A - d(y, N);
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
  }, e.getBestVersionForData = function(N, b) {
    let y;
    const S = r.from(b, r.M);
    if (Array.isArray(N)) {
      if (N.length > 1)
        return f(N, S);
      if (N.length === 0)
        return 1;
      y = N[0];
    } else
      y = N;
    return c(y.mode, y.getLength(), S);
  }, e.getEncodedBits = function(N) {
    if (!o.isValid(N) || N < 7)
      throw new Error("Invalid QR Code version");
    let b = N << 12;
    for (; t.getBCHDigit(b) - l >= 0; )
      b ^= i << t.getBCHDigit(b) - l;
    return N << 12 | b;
  };
})(_l);
var Il = {};
const Na = bt, Cl = 1335, Rf = 21522, Eo = Na.getBCHDigit(Cl);
Il.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; Na.getBCHDigit(a) - Eo >= 0; )
    a ^= Cl << Na.getBCHDigit(a) - Eo;
  return (r << 10 | a) ^ Rf;
};
var wl = {};
const Pf = Zt;
function yn(e) {
  this.mode = Pf.NUMERIC, this.data = e.toString();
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
var Lf = yn;
const Uf = Zt, la = [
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
function vn(e) {
  this.mode = Uf.ALPHANUMERIC, this.data = e;
}
vn.getBitsLength = function(t) {
  return 11 * Math.floor(t / 2) + 6 * (t % 2);
};
vn.prototype.getLength = function() {
  return this.data.length;
};
vn.prototype.getBitsLength = function() {
  return vn.getBitsLength(this.data.length);
};
vn.prototype.write = function(t) {
  let n;
  for (n = 0; n + 2 <= this.data.length; n += 2) {
    let r = la.indexOf(this.data[n]) * 45;
    r += la.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(la.indexOf(this.data[n]), 6);
};
var $f = vn;
const Bf = Zt;
function bn(e) {
  this.mode = Bf.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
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
var Df = bn;
const Of = Zt, Ff = bt;
function _n(e) {
  this.mode = Of.KANJI, this.data = e;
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
    let n = Ff.toSJIS(this.data[t]);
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
var jf = _n, kl = { exports: {} };
(function(e) {
  var t = {
    single_source_shortest_paths: function(n, r, a) {
      var o = {}, i = {};
      i[r] = 0;
      var l = t.PriorityQueue.make();
      l.push(r, 0);
      for (var c, d, m, f, _, N, b, y, S; !l.empty(); ) {
        c = l.pop(), d = c.value, f = c.cost, _ = n[d] || {};
        for (m in _)
          _.hasOwnProperty(m) && (N = _[m], b = f + N, y = i[m], S = typeof i[m] > "u", (S || y > b) && (i[m] = b, l.push(m, b), o[m] = d));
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
})(kl);
var qf = kl.exports;
(function(e) {
  const t = Zt, n = Lf, r = $f, a = Df, o = jf, i = Ut, l = bt, c = qf;
  function d(p) {
    return unescape(encodeURIComponent(p)).length;
  }
  function m(p, A, I) {
    const k = [];
    let v;
    for (; (v = p.exec(I)) !== null; )
      k.push({
        data: v[0],
        index: v.index,
        mode: A,
        length: v[0].length
      });
    return k;
  }
  function f(p) {
    const A = m(i.NUMERIC, t.NUMERIC, p), I = m(i.ALPHANUMERIC, t.ALPHANUMERIC, p);
    let k, v;
    return l.isKanjiModeEnabled() ? (k = m(i.BYTE, t.BYTE, p), v = m(i.KANJI, t.KANJI, p)) : (k = m(i.BYTE_KANJI, t.BYTE, p), v = []), A.concat(I, k, v).sort(function(D, q) {
      return D.index - q.index;
    }).map(function(D) {
      return {
        data: D.data,
        mode: D.mode,
        length: D.length
      };
    });
  }
  function _(p, A) {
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
  function N(p) {
    return p.reduce(function(A, I) {
      const k = A.length - 1 >= 0 ? A[A.length - 1] : null;
      return k && k.mode === I.mode ? (A[A.length - 1].data += I.data, A) : (A.push(I), A);
    }, []);
  }
  function b(p) {
    const A = [];
    for (let I = 0; I < p.length; I++) {
      const k = p[I];
      switch (k.mode) {
        case t.NUMERIC:
          A.push([
            k,
            { data: k.data, mode: t.ALPHANUMERIC, length: k.length },
            { data: k.data, mode: t.BYTE, length: k.length }
          ]);
          break;
        case t.ALPHANUMERIC:
          A.push([
            k,
            { data: k.data, mode: t.BYTE, length: k.length }
          ]);
          break;
        case t.KANJI:
          A.push([
            k,
            { data: k.data, mode: t.BYTE, length: d(k.data) }
          ]);
          break;
        case t.BYTE:
          A.push([
            { data: k.data, mode: t.BYTE, length: d(k.data) }
          ]);
      }
    }
    return A;
  }
  function y(p, A) {
    const I = {}, k = { start: {} };
    let v = ["start"];
    for (let g = 0; g < p.length; g++) {
      const D = p[g], q = [];
      for (let M = 0; M < D.length; M++) {
        const C = D[M], L = "" + g + M;
        q.push(L), I[L] = { node: C, lastCount: 0 }, k[L] = {};
        for (let E = 0; E < v.length; E++) {
          const $ = v[E];
          I[$] && I[$].node.mode === C.mode ? (k[$][L] = _(I[$].lastCount + C.length, C.mode) - _(I[$].lastCount, C.mode), I[$].lastCount += C.length) : (I[$] && (I[$].lastCount = C.length), k[$][L] = _(C.length, C.mode) + 4 + t.getCharCountIndicator(C.mode, A));
        }
      }
      v = q;
    }
    for (let g = 0; g < v.length; g++)
      k[v[g]].end = 0;
    return { map: k, table: I };
  }
  function S(p, A) {
    let I;
    const k = t.getBestModeForData(p);
    if (I = t.from(A, k), I !== t.BYTE && I.bit < k.bit)
      throw new Error('"' + p + '" cannot be encoded with mode ' + t.toString(I) + `.
 Suggested mode is: ` + t.toString(k));
    switch (I === t.KANJI && !l.isKanjiModeEnabled() && (I = t.BYTE), I) {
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
    return A.reduce(function(I, k) {
      return typeof k == "string" ? I.push(S(k, null)) : k.data && I.push(S(k.data, k.mode)), I;
    }, []);
  }, e.fromString = function(A, I) {
    const k = f(A, l.isKanjiModeEnabled()), v = b(k), g = y(v, I), D = c.find_path(g.map, "start", "end"), q = [];
    for (let M = 1; M < D.length - 1; M++)
      q.push(g.table[D[M]].node);
    return e.fromArray(N(q));
  }, e.rawSplit = function(A) {
    return e.fromArray(
      f(A, l.isKanjiModeEnabled())
    );
  };
})(wl);
const Or = bt, ca = $r, Hf = Cf, Wf = wf, zf = pl, Vf = gl, Sa = yl, Aa = Br, Kf = Nf, Ar = _l, Gf = Il, Yf = Zt, ua = wl;
function Jf(e, t) {
  const n = e.size, r = Vf.getPositions(t);
  for (let a = 0; a < r.length; a++) {
    const o = r[a][0], i = r[a][1];
    for (let l = -1; l <= 7; l++)
      if (!(o + l <= -1 || n <= o + l))
        for (let c = -1; c <= 7; c++)
          i + c <= -1 || n <= i + c || (l >= 0 && l <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && c >= 2 && c <= 4 ? e.set(o + l, i + c, !0, !0) : e.set(o + l, i + c, !1, !0));
  }
}
function Xf(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function Qf(e, t) {
  const n = zf.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const a = n[r][0], o = n[r][1];
    for (let i = -2; i <= 2; i++)
      for (let l = -2; l <= 2; l++)
        i === -2 || i === 2 || l === -2 || l === 2 || i === 0 && l === 0 ? e.set(a + i, o + l, !0, !0) : e.set(a + i, o + l, !1, !0);
  }
}
function Zf(e, t) {
  const n = e.size, r = Ar.getEncodedBits(t);
  let a, o, i;
  for (let l = 0; l < 18; l++)
    a = Math.floor(l / 3), o = l % 3 + n - 8 - 3, i = (r >> l & 1) === 1, e.set(a, o, i, !0), e.set(o, a, i, !0);
}
function da(e, t, n) {
  const r = e.size, a = Gf.getEncodedBits(t, n);
  let o, i;
  for (o = 0; o < 15; o++)
    i = (a >> o & 1) === 1, o < 6 ? e.set(o, 8, i, !0) : o < 8 ? e.set(o + 1, 8, i, !0) : e.set(r - 15 + o, 8, i, !0), o < 8 ? e.set(8, r - o - 1, i, !0) : o < 9 ? e.set(8, 15 - o - 1 + 1, i, !0) : e.set(8, 15 - o - 1, i, !0);
  e.set(r - 8, 8, 1, !0);
}
function em(e, t) {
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
function tm(e, t, n) {
  const r = new Hf();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), Yf.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const a = Or.getSymbolTotalCodewords(e), o = Aa.getTotalCodewordsCount(e, t), i = (a - o) * 8;
  for (r.getLengthInBits() + 4 <= i && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const l = (i - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return nm(r, e, t);
}
function nm(e, t, n) {
  const r = Or.getSymbolTotalCodewords(t), a = Aa.getTotalCodewordsCount(t, n), o = r - a, i = Aa.getBlocksCount(t, n), l = r % i, c = i - l, d = Math.floor(r / i), m = Math.floor(o / i), f = m + 1, _ = d - m, N = new Kf(_);
  let b = 0;
  const y = new Array(i), S = new Array(i);
  let p = 0;
  const A = new Uint8Array(e.buffer);
  for (let D = 0; D < i; D++) {
    const q = D < c ? m : f;
    y[D] = A.slice(b, b + q), S[D] = N.encode(y[D]), b += q, p = Math.max(p, q);
  }
  const I = new Uint8Array(r);
  let k = 0, v, g;
  for (v = 0; v < p; v++)
    for (g = 0; g < i; g++)
      v < y[g].length && (I[k++] = y[g][v]);
  for (v = 0; v < _; v++)
    for (g = 0; g < i; g++)
      I[k++] = S[g][v];
  return I;
}
function rm(e, t, n, r) {
  let a;
  if (Array.isArray(e))
    a = ua.fromArray(e);
  else if (typeof e == "string") {
    let d = t;
    if (!d) {
      const m = ua.rawSplit(e);
      d = Ar.getBestVersionForData(m, n);
    }
    a = ua.fromString(e, d || 40);
  } else
    throw new Error("Invalid data");
  const o = Ar.getBestVersionForData(a, n);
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
  const i = tm(t, n, a), l = Or.getSymbolSize(t), c = new Wf(l);
  return Jf(c, t), Xf(c), Qf(c, t), da(c, n, 0), t >= 7 && Zf(c, t), em(c, i), isNaN(r) && (r = Sa.getBestMask(
    c,
    da.bind(null, c, n)
  )), Sa.applyMask(r, c), da(c, n, r), {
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
  let r = ca.M, a, o;
  return typeof n < "u" && (r = ca.from(n.errorCorrectionLevel, ca.M), a = Ar.from(n.version), o = Sa.from(n.maskPattern), n.toSJISFunc && Or.setToSJISFunction(n.toSJISFunc)), rm(t, a, r, o);
};
var Nl = {}, Ka = {};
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
    for (let _ = 0; _ < d; _++)
      for (let N = 0; N < d; N++) {
        let b = (_ * d + N) * 4, y = o.color.light;
        if (_ >= m && N >= m && _ < d - m && N < d - m) {
          const S = Math.floor((_ - m) / c), p = Math.floor((N - m) / c);
          y = f[l[S * i + p] ? 1 : 0];
        }
        r[b++] = y.r, r[b++] = y.g, r[b++] = y.b, r[b] = y.a;
      }
  };
})(Ka);
(function(e) {
  const t = Ka;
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
    const m = t.getImageWidth(o.modules.size, c), f = d.getContext("2d"), _ = f.createImageData(m, m);
    return t.qrToImageData(_.data, o, c), n(f, d, m), f.putImageData(_, 0, 0), d;
  }, e.renderToDataURL = function(o, i, l) {
    let c = l;
    typeof c > "u" && (!i || !i.getContext) && (c = i, i = void 0), c || (c = {});
    const d = e.render(o, i, c), m = c.type || "image/png", f = c.rendererOpts || {};
    return d.toDataURL(m, f.quality);
  };
})(Nl);
var Sl = {};
const am = Ka;
function Ro(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function ha(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function sm(e, t, n) {
  let r = "", a = 0, o = !1, i = 0;
  for (let l = 0; l < e.length; l++) {
    const c = Math.floor(l % t), d = Math.floor(l / t);
    !c && !o && (o = !0), e[l] ? (i++, l > 0 && c > 0 && e[l - 1] || (r += o ? ha("M", c + n, 0.5 + d + n) : ha("m", a, 0), a = 0, o = !1), c + 1 < t && e[l + 1] || (r += ha("h", i), i = 0)) : a++;
  }
  return r;
}
Sl.render = function(t, n, r) {
  const a = am.getOptions(n), o = t.modules.size, i = t.modules.data, l = o + a.margin * 2, c = a.color.light.a ? "<path " + Ro(a.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", d = "<path " + Ro(a.color.dark, "stroke") + ' d="' + sm(i, o, a.margin) + '"/>', m = 'viewBox="0 0 ' + l + " " + l + '"', _ = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + m + ' shape-rendering="crispEdges">' + c + d + `</svg>
`;
  return typeof r == "function" && r(null, _), _;
};
const om = xf, Ta = fl, Al = Nl, im = Sl;
function Ga(e, t, n, r, a) {
  const o = [].slice.call(arguments, 1), i = o.length, l = typeof o[i - 1] == "function";
  if (!l && !om())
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
        const m = Ta.create(n, r);
        c(e(m, t, r));
      } catch (m) {
        d(m);
      }
    });
  }
  try {
    const c = Ta.create(n, r);
    a(null, e(c, t, r));
  } catch (c) {
    a(c);
  }
}
Bn.create = Ta.create;
Bn.toCanvas = Ga.bind(null, Al.render);
Bn.toDataURL = Ga.bind(null, Al.renderToDataURL);
Bn.toString = Ga.bind(null, function(e, t, n) {
  return im.render(e, n);
});
function lm({ presentation: e }) {
  const [t, n] = w(""), r = e.kind === "qr" ? e.url : "";
  return W(() => {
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
  const l = Ou(e, t), [c, d] = w(""), m = Fu({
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
    l.modalityGaps.map((_) => /* @__PURE__ */ s("p", { className: "nexus-funding-quick__gap", children: _ }, _)),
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
          onChange: (_) => d(_.target.value),
          "aria-label": "Pass amount"
        }
      )
    ] }) : null,
    l.resalePrices.map((_) => /* @__PURE__ */ s("p", { className: "nexus-funding-quick__gap", children: _.label }, _.modality)),
    /* @__PURE__ */ s(lm, { presentation: m })
  ] });
}
function fa(e) {
  return e && typeof e == "object" ? e : null;
}
function cm(e, t) {
  if (Array.isArray(e)) return e;
  const n = fa(e);
  if (!n) return [];
  for (const a of t)
    if (Array.isArray(n[a])) return n[a];
  const r = fa(n.data) || fa(n.responseObject);
  if (!r) return [];
  for (const a of t)
    if (Array.isArray(r[a])) return r[a];
  return [];
}
function um(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function dm(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function nt(e, t) {
  for (const n of t) {
    const r = e[n];
    if (typeof r == "string" && r.trim()) return r.trim();
  }
  return "";
}
function hm(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const Vy = ju, fm = Wu;
function Tl(e) {
  return ji(e);
}
function mm(e, t) {
  const n = nt(e, [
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
  const n = nt(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = um(e), a = Tl(e), o = nt(e, ["parentConversationId"]) || null, i = nt(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: Hu(e.ownerAttribution),
    orgId: nt(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: nt(e, ["roomId"]) || null,
    contactId: nt(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: nt(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: nt(e, ["agentId"]) || null,
    title: a,
    summary: mm(e, a),
    messageCount: ma(e, ["messageCount"]),
    avatarUrl: km(e),
    avatarName: nt(e, ["agentName"]) || fm(e) || a,
    agentName: nt(e, ["agentName"]) || null,
    kind: r,
    scope: nt(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: hm(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: ma(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: ma(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: o,
    conversationRole: i === "primary" || i === "subagent" || i === "agent_run" || i === "notifications" ? i : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: pm(e.assetPresence),
    lastModelId: nt(e, ["lastModelId"]) || null,
    lastPreferredHostingType: nt(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: nt(e, ["lastReasoningEffort"]) || null
  };
}
function ma(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function pm(e) {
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
function gm(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function ym(e) {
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
function vm(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function xn(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function bm(e, t, n = {}) {
  return t.filter(
    (a) => xn(a) && a.parentConversationId === e.conversationId
  ).filter((a) => a.streaming || a.id === n.activeRowId ? !0 : n.parentFocused ? !1 : a.unreadCount > 0).sort((a, o) => Number(o.streaming) - Number(a.streaming) || o.updatedAt - a.updatedAt);
}
function _m(e) {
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
function xm(e, t = {}) {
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
function Ma(e, t) {
  return qu({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function Im(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function Cm(e, t) {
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
function wm(e, t) {
  const n = [e.contactId, e.virtualEmployeeId, e.agentId].map((r) => (r || "").trim()).filter(Boolean);
  for (const r of n) {
    const a = t(r), o = a != null && a.id ? String(a.id).trim() : "";
    if (o) return o;
  }
  return n[0];
}
function pa(e, t) {
  const n = e[t];
  return n && typeof n == "object" && !Array.isArray(n) ? n : null;
}
function km(e) {
  const t = nt(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = pa(e, "agent") || pa(e, "virtualEmployee") || pa(e, "contact");
  return n && nt(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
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
const Nm = "__single__";
function Sm(e, t = [], n = {}) {
  const r = [];
  for (const a of e) {
    const o = Ml(a, {
      key: Nm,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    o && r.push(o);
  }
  return Ll(Pl(r, t));
}
function Am({ contact: e, chat: t, client: n, onClose: r }) {
  var m, f, _;
  const [a, o] = w([]), [i, l] = w(!1);
  if (W(() => {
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
        const N = await n.send("anx.communicate.conversations.list", {
          contactId: e.id,
          limit: 20
        }), b = N && typeof N == "object" && "data" in N ? N.data : N, y = Array.isArray(b == null ? void 0 : b.items) ? b.items : Array.isArray(b == null ? void 0 : b.conversations) ? b.conversations : [];
        o(y);
      } catch {
        o([]);
      }
    })();
  }, [t, n, e]), !e) return null;
  const c = ((m = a.find((N) => String(N.status || "active").toLowerCase() !== "archived")) == null ? void 0 : m.conversationId) || ((f = a[0]) == null ? void 0 : f.conversationId), d = ((_ = t.getState().panels[t.getState().activePanelIndex]) == null ? void 0 : _.conversationId) || t.getState().conversationId;
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: r, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet",
      onClick: (N) => N.stopPropagation(),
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
        a.length ? /* @__PURE__ */ s("ul", { style: { margin: "12px 0", paddingLeft: 18, fontSize: 13 }, children: a.map((N) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn",
            style: { marginBottom: 4 },
            onClick: () => {
              n ? Ki(n, t, N.conversationId).then(r) : t.listMessages(N.conversationId).then((b) => {
                t.rehydrateTurns(
                  b.map((y) => ({
                    id: y.id,
                    role: String(y.role || "assistant"),
                    content: String(y.content ?? y.text ?? "")
                  })),
                  { conversationId: N.conversationId, detachStream: !0 }
                ), r();
              });
            },
            children: [
              "Open ",
              Tl(N),
              N.status && N.status !== "active" ? ` (${N.status})` : ""
            ]
          }
        ) }, N.conversationId)) }) : /* @__PURE__ */ s("p", { style: { fontSize: 13, color: "var(--nx-chat-muted)" }, children: "No conversation history loaded." }),
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l((N) => !N), children: "Details" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => void Qt(t, e.id, e).then(r),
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
              onClick: () => void t.resetConversation(e, d || c || null).then(async (N) => {
                t.rehydrateTurns([], { conversationId: N.conversationId, detachStream: !0 }), await t.streamInit({ conversationId: N.conversationId, contactId: e.id }), r();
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
function Cr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ul(e) {
  if (!e) return null;
  const t = e.embodiment;
  if (Cr(t)) return t;
  if (t === null) return null;
  const n = e.settings;
  return Cr(n) && Cr(n.embodiment) ? n.embodiment : null;
}
function Tm(e) {
  if (Cr(e))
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
function Mm(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, a = t.now ?? (() => Date.now());
  let o = null, i, l = null, c = Number.NEGATIVE_INFINITY;
  const d = (m) => {
    Uo(e, m), o = m;
  };
  return (m) => {
    var b, y, S;
    if (!e || !m) return;
    const f = typeof m.presenceMood == "string" ? m.presenceMood.trim() : "";
    f && f !== o && d(f);
    const _ = m.lastReactionBeat;
    _ != null && _.cue && (l == null || _.seq > l) && (Bl(e, _.cue, { face: n, enabled: !0 }), l = _.seq, _.mood && _.mood !== o && d(_.mood), (b = t.onBeatPlayed) == null || b.call(t, _.seq));
    const N = m.phase;
    if (N !== i) {
      if (N === "listening") {
        const p = a();
        p - c >= r && (c = p, (y = e.playEmbodimentRoutine) == null || y.call(e, "onListen", { source: "companion", face: n }));
      } else if (N === "thinking")
        (S = e.playEmbodimentRoutine) == null || S.call(e, "onThink", { source: "companion", face: n });
      else if (i === "thinking" || i === "speaking") {
        const p = f || (m.defaultMood ?? "");
        p && (Uo(e, p), o = p);
      }
      i = N;
    }
  };
}
function Em(e, t) {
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
function Rm(e, t) {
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
function Pm({
  presence: e,
  playbackStream: t,
  audioContext: n,
  className: r,
  style: a,
  sceneMode: o = !1,
  theme: i,
  onHostReady: l
}) {
  var k;
  const [c, d] = w(null), [m, f] = w(null), [_, N] = w(null), b = l, y = oe(
    (v) => {
      N(v), b == null || b(v);
    },
    [b]
  );
  if (W(() => {
    let v = !1;
    return import(
      /* webpackChunkName: "nexus-character-react" */
      "@nexus/character-react"
    ).then((g) => {
      v || d(g);
    }).catch((g) => {
      v || f(g instanceof Error ? g.message : "Failed to load avatar module");
    }), () => {
      v = !0;
    };
  }, []), W(() => {
    var D;
    if (!_) return;
    if (!(Tm(Ul(e)) === !1 ? !1 : ((D = e == null ? void 0 : e.settings) == null ? void 0 : D.lip_sync_enabled) !== !1) || !t) {
      _.stopLipSync();
      return;
    }
    (async () => {
      var q;
      try {
        n && await ((q = _.ensureLipSync) == null ? void 0 : q.call(_, n)), await _.speakWithLipSync(t, n || void 0);
      } catch {
      }
    })();
  }, [_, t, n, (k = e == null ? void 0 : e.settings) == null ? void 0 : k.lip_sync_enabled]), m)
    return /* @__PURE__ */ u("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: [
      "Avatar unavailable: ",
      m
    ] });
  if (!c)
    return /* @__PURE__ */ s("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: "Loading 3D avatar…" });
  const S = Rm(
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
        onHostReady: y
      }
    );
  const I = c.CompanionCanvas;
  return /* @__PURE__ */ s(
    I,
    {
      vrmUrl: (S == null ? void 0 : S.vrmUrl) ?? Dl,
      gestureManifestUrl: S == null ? void 0 : S.gestureManifestUrl,
      mood: (S == null ? void 0 : S.mood) ?? "neutral",
      clothes: S == null ? void 0 : S.clothes,
      lipSyncEnabled: (S == null ? void 0 : S.lipSyncEnabled) !== !1,
      embodiment: (S == null ? void 0 : S.embodiment) ?? null,
      embodimentFace: $l(e),
      validationStatus: (S == null ? void 0 : S.validationStatus) ?? null,
      className: r,
      style: p,
      theme: i,
      onHostReady: y
    }
  );
}
const Lm = "The wake word only opens a voice session. It never signs you in and never approves anything.", $o = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function Um(e) {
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
function $m(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function Bm(e) {
  return !!e && e.state !== "unavailable";
}
function Dm(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function Om({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: a
}) {
  const [o, i] = w(!1), [l, c] = w(!1), d = Um(e);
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
              /* @__PURE__ */ s("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: $m(e).map((f) => /* @__PURE__ */ u("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: f.label }),
                /* @__PURE__ */ s("span", { children: f.value })
              ] }, f.label)) }),
              d.detail ? /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: d.detail }) : null,
              /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: Lm }),
              Bm(e) ? /* @__PURE__ */ s(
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
const Fm = Da("nexus-chat-react");
function jm({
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
  ttsEnabled: _ = !0,
  idleTimeoutMs: N,
  chunkingConfig: b,
  vrmEnabled: y = !0,
  mirrorPlayback: S = !1,
  voiceInterruptPolicy: p = "skip_current",
  presence: A,
  onPlaybackStream: I,
  onVoiceActive: k,
  view: v,
  onView: g,
  onVoiceState: D,
  onSpeakState: q,
  conversationId: M,
  autoStart: C,
  sceneMode: L = !1,
  theme: E,
  onAvatarHost: $,
  splitAxis: P = "vertical",
  initialLayout: T = "split",
  hideWakeIndicator: B = !1,
  captureEnabled: z = !0
}) {
  const J = Pr(M ?? null), ce = M ? J.autoVoice : d, ne = oe(() => {
    if (M) {
      Lt.setAutoVoice(M, !ce);
      return;
    }
    m == null || m();
  }, [M, ce, m]), ae = pe(
    () => zu({ layout: T, splitRatio: 0.45 }),
    [T]
  ), [Z, we] = w(ae.get()), [ge, Ie] = w(
    T === "transcript" ? "transcript" : "avatar"
  ), Fe = V(!1), [ie, mt] = w(() => e.getVoiceSurface()), [Q, ye] = w(null), [Se, He] = w(null);
  W(() => ae.subscribe(we), [ae]), W(
    () => e.subscribe(() => {
      mt(e.getVoiceSurface());
    }),
    [e]
  );
  const [We, rt] = w(null);
  W(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const F = e.subscribeWakeState(rt);
    return rt(e.getWakeState()), F;
  }, [e]), W(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), W(() => {
    const F = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(F);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const Ae = A || (t ? Fm.get(t.id) || Vu(t) : null);
  W(() => {
    if (typeof e.configureWake != "function") return;
    const F = Dm(Ae);
    e.configureWake(F ?? null);
  }, [e, Ae == null ? void 0 : Ae.wakeWord]);
  const Be = V(null), kt = V(/* @__PURE__ */ new Set()), [at, st] = w(0), De = $l(Ae), lt = V(
    null
  ), $t = oe(
    (F) => {
      Be.current = F, lt.current = F ? Mm(F, { face: De }) : null, st((se) => se + 1), $ == null || $(F);
    },
    [$, De]
  );
  W(() => {
    const F = Be.current;
    if (!F) return;
    const se = Em(n, kt.current);
    for (const Ce of se)
      Bl(F, Ce.text, { face: De, profile: Ae == null ? void 0 : Ae.embodiment });
  }, [n, at, De, Ae == null ? void 0 : Ae.embodiment]);
  const Nt = Xd(e);
  W(() => {
    var F;
    (F = lt.current) == null || F.call(lt, Nt);
  }, [Nt, at]), W(() => {
    var F;
    (F = e.setCompanionDefaultMood) == null || F.call(e, (Ae == null ? void 0 : Ae.defaultMood) ?? null);
  }, [e, Ae == null ? void 0 : Ae.defaultMood]);
  const ct = V(!1);
  W(() => {
    const F = Be.current;
    if (!F) return;
    const se = ie.status === "live" || ie.status === "connecting";
    se && !ct.current ? Lo(F, "greeting", { face: De }) : !se && ct.current && Lo(F, "farewell", { face: De }), ct.current = se;
  }, [ie.status, at, De]);
  const qe = oe(
    (F, se) => {
      ye(F), He(se.audioContext ?? null), I == null || I(F, se);
    },
    [I]
  ), K = V(qe);
  K.current = qe;
  const he = V("");
  he.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", W(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((F, se) => {
        qe(F, {
          agentId: se.agentId,
          conversationId: se.conversationId,
          source: "webrtc"
        });
      });
  }, [e, qe]);
  const [xe, ke] = w(null), [ue, ve] = w({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [Me, ze] = w(!1), [Bt, Et] = w(null), Ht = V(null), Ee = V(null), re = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  W(() => {
    const F = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      Ee.current = null;
      return;
    }
    const se = e.createSpeakTurn({
      agentId: F,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (Pe, Ve) => {
        qe(Pe, {
          agentId: F,
          conversationId: e.getState().conversationId,
          audioContext: Ve,
          source: "tts"
        });
      }
    });
    Ee.current = se;
    const Ce = se.subscribe(ve);
    return () => {
      Ce(), se.dispose(), Ee.current === se && (Ee.current = null);
    };
  }, [e, re, qe]);
  const Re = ue.phase === "processing" || ue.phase === "playing";
  W(() => {
    ue.phase === "playing" || ue.phase === "processing" || Ht.current !== null && (Ht.current = null, Et(null));
  }, [ue.phase]);
  const Wt = V({
    agentId: null,
    ve: null
  });
  Wt.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const j = V(p);
  j.current = p;
  const ee = dl({
    conversationId: M ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (F) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const se = Wt.current;
      return e.createSpeakTurn({
        agentId: F,
        virtualAgentId: (se == null ? void 0 : se.ve) ?? null,
        fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
        fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
        fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
        // Auto-spoken replies must drive the avatar's lip-sync too — the
        // manual Speak button already did, but the auto-voice path did not.
        // Scope to the bound agent so a second agent's stream cannot animate
        // this avatar.
        onPlaybackStream: (Ce, Pe) => {
          const Ve = he.current;
          Ve && F && F !== Ve || K.current(Ce, {
            agentId: F ?? Ve,
            conversationId: e.getState().conversationId,
            audioContext: Pe,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => j.current,
    turns: n,
    streaming: !!r,
    autoVoice: ce,
    enabled: f,
    idleTimeoutMs: N,
    chunkingConfig: b
  }), St = V(null);
  W(() => {
    const F = [...n].reverse().find((Ce) => Ce.role === "user"), se = F ? ul({ ...F, role: "user" }) : null;
    if (se && se !== St.current) {
      const Ce = St.current !== null;
      St.current = se, Ce && ee.interrupt();
    }
  }, [n, ee]);
  const Dt = oe(async () => {
    var Ce;
    if (!z) {
      ke("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      ke("Open an agent conversation before starting a call.");
      return;
    }
    ke(null);
    const F = t.agentId || t.id, se = e.getState().conversationId;
    k == null || k(!0), ae.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: F,
        conversationId: se,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const Pe = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      Pe && qe(Pe, { agentId: F, conversationId: se, source: "webrtc" });
    } catch {
      ke("The call could not start. Speaking the last reply instead."), k == null || k(!1), ae.set({ active: !1 });
      const Pe = [...n].reverse().find((It) => {
        var Qe;
        return It.role === "assistant" && ((Qe = It.text) == null ? void 0 : Qe.trim());
      }), Ve = ((Ce = Pe == null ? void 0 : Pe.text) == null ? void 0 : Ce.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: F,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Qe, zt) => {
          qe(Qe, {
            agentId: F,
            conversationId: se,
            audioContext: zt,
            source: "tts"
          }), k == null || k(!!Qe), ae.set({ active: !!Qe });
        }
      }).speak(Ve) : o && Ku({
        client: o,
        agentId: F,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Qe, zt) => {
          qe(Qe, {
            agentId: F,
            conversationId: se,
            audioContext: zt,
            source: "tts"
          });
        }
      }).speak(Ve);
    }
  }, [e, o, t, qe, k, n, ae, z]), pt = V(!1);
  W(() => {
    !C || pt.current || z && (pt.current = !0, Dt());
  }, [C, Dt, z]), W(() => {
    if (z) return;
    const F = ie.callSid;
    if (!F) return;
    const se = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    se && e.endCall({ agentId: se, callSid: F });
  }, [z, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, ie.callSid]), W(() => {
    const F = (se) => {
      const Ce = se.data;
      if (!(!Ce || Ce.type !== "voiceCommand") && (Ce.action === "mute" && e.toggleMute(), Ce.action === "expand" && (g == null || g("transcript")), Ce.action === "hangup")) {
        const Pe = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        ie.callSid && e.endCall({ agentId: Pe, callSid: ie.callSid }), k == null || k(!1), g == null || g("background");
      }
    };
    return window.addEventListener("message", F), () => window.removeEventListener("message", F);
  }, [e, t, g, k, ie.callSid]);
  const Rt = V(D);
  Rt.current = D;
  const _t = V(k);
  _t.current = k;
  const me = V(null);
  W(() => {
    var It, Qe;
    const F = ie.status === "live" || ie.status === "connecting", se = xe || ie.errorMessage || null, Ce = !!ie.muted, Pe = `${F}|${Ce}|${ie.status}|${se ?? ""}`;
    Pe !== me.current && (me.current = Pe, (It = Rt.current) == null || It.call(Rt, { active: F, muted: Ce, status: ie.status, errorMessage: se }), (Qe = _t.current) == null || Qe.call(_t, F)), ae.get().active !== F && ae.set({ active: F });
  }, [xe, ie.errorMessage, ie.muted, ie.status, ae]);
  const H = V(q);
  H.current = q;
  const U = V(null), G = ue.phase === "playing" || ue.phase === "processing", X = G || ee.speaking, be = G ? ue.text : ee.speakingText, _e = G ? Bt : ee.speakingTurnId, Oe = G ? ue.phase : ee.speaking ? "playing" : "idle";
  W(() => {
    if (!S || !M || X) return;
    const F = J.audioUrl;
    if (!F) return;
    let se = !1, Ce = null, Pe = null;
    return (async () => {
      try {
        const Ve = globalThis, It = Ve.AudioContext ?? Ve.webkitAudioContext;
        if (!It) return;
        Pe = new It(), Ce = new Audio(F), Ce.muted = !0;
        const Qe = Pe.createMediaElementSource(Ce), zt = Pe.createMediaStreamDestination();
        if (Qe.connect(zt), Qe.connect(Pe.destination), await Ce.play(), se) return;
        ye(zt.stream), He(Pe);
      } catch {
      }
    })(), () => {
      se = !0;
      try {
        Ce == null || Ce.pause();
      } catch {
      }
      try {
        Pe == null || Pe.close();
      } catch {
      }
      ye(null), He(null);
    };
  }, [S, M, X, J.audioUrl]), W(() => {
    var se;
    const F = `${X}|${Oe}|${be ?? ""}|${_e ?? ""}`;
    F !== U.current && (U.current = F, (se = H.current) == null || se.call(H, {
      speaking: X,
      text: be,
      turnId: _e,
      phase: Oe
    }), M && (G && _e ? Lt.speakingStart(M, _e, ue.text ?? "", {
      agentId: he.current || null,
      source: "manual"
    }) : G || Lt.speakingEnd(M, { source: "manual" })));
  }, [X, Oe, be, _e, M, G, ue.text]), W(() => M ? Lt.subscribe((se) => {
    var Ce;
    se.type !== "cancel-speech" || se.conversationId !== M || (Ce = Ee.current) == null || Ce.cancel();
  }) : void 0, [M]), W(() => {
    const F = (Ce) => {
      if (!Fe.current) return;
      const Pe = P === "horizontal" ? Math.min(75, Math.max(25, Ce.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, Ce.clientY / window.innerHeight * 100));
      ae.set({ splitRatio: Pe / 100, layout: "split" });
    }, se = () => {
      Fe.current = !1;
    };
    return window.addEventListener("mousemove", F), window.addEventListener("mouseup", se), () => {
      window.removeEventListener("mousemove", F), window.removeEventListener("mouseup", se);
    };
  }, [ae, P]);
  const Je = (F) => ae.set({ layout: F }), ut = v ?? ge, dt = (F) => {
    Ie(F), g == null || g(F), F === "transcript" ? Je("transcript") : F === "avatar" ? Je("avatar") : g || Je("avatar");
  }, At = Z.layout === "avatar" || Z.layout === "split", Ze = /* @__PURE__ */ s("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: i || (y && At ? /* @__PURE__ */ s(
    Pm,
    {
      presence: Ae,
      playbackStream: Q,
      audioContext: Se,
      sceneMode: L,
      theme: E,
      onHostReady: $t
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ s(
    qt,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), ht = ie.status === "live" || ie.status === "paused" || ie.status === "connecting", Xe = [...n].reverse().find((F) => {
    var se;
    return F.role === "assistant" && ((se = F.text) == null ? void 0 : se.trim());
  }), ln = typeof e.createSpeakTurn == "function", xt = !!(Xe != null && Xe.text) && ln, Tt = ue.phase === "needs_setup" ? {
    message: ue.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : ue.phase === "error" ? { message: ue.errorMessage || "Voice playback failed.", cta: null } : null, en = /* @__PURE__ */ s(
    "div",
    {
      className: `nexus-chat__voice-status${Tt ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: Tt ? /* @__PURE__ */ u(yt, { children: [
        /* @__PURE__ */ s("span", { children: Tt.message }),
        Tt.cta === "setup" ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__icon-btn nexus-chat__icon-btn--label",
            style: { marginLeft: 8 },
            onClick: () => c == null ? void 0 : c(),
            children: "Set up voice"
          }
        ) : null
      ] }) : xe || ie.errorMessage || `Status: ${ie.status}`
    }
  ), cn = /* @__PURE__ */ u("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !B && We ? /* @__PURE__ */ s(
      Om,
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
    ].map(([F, se]) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${ut === F ? " is-on" : ""}`,
        "aria-pressed": ut === F,
        title: se,
        onClick: () => dt(F),
        children: se
      },
      F
    )),
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: ie.status === "live" || ie.status === "connecting",
        title: z ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void Dt(),
        children: [
          /* @__PURE__ */ s(sl, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: ie.status === "live" ? "Connected" : ie.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    _ ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${ue.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !xt && !Re,
        "aria-pressed": ue.phase === "playing",
        title: Re ? "Stop speaking" : ue.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const F = Ee.current;
          if (Re) {
            F == null || F.cancel(), ke(null);
            return;
          }
          if (!(Xe != null && Xe.text) || !F) {
            ke(
              ln ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          ke(null), Ht.current = Xe.id, Et(Xe.id), F.speak(Xe.text);
        },
        children: [
          /* @__PURE__ */ s(ka, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: ue.phase === "playing" ? "Stop" : ue.phase === "processing" ? "Preparing…" : ue.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    _ ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${ce ? " is-on" : ""}${ee.speaking ? " is-speaking" : ""}${ce && ee.standby ? " is-standby" : ""}`,
        "aria-pressed": ce,
        title: ce ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          ce && ee.cancel(), ne();
        },
        children: [
          /* @__PURE__ */ s(ka, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
        ]
      }
    ) : null,
    _ ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn",
        "aria-label": "Voice settings",
        title: "Voice settings",
        onClick: () => ze(!0),
        children: /* @__PURE__ */ s(ol, {})
      }
    ) : null,
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${ie.muted ? " is-on" : ""}`,
        "aria-disabled": !ht,
        "aria-pressed": !!ie.muted,
        title: ie.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!ht) {
            ke("No live call to mute.");
            return;
          }
          ke(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ s(al, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: ie.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${ie.paused ? " is-on" : ""}`,
        "aria-disabled": !ht,
        "aria-pressed": !!ie.paused,
        title: ie.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!ht) {
            ke("No live call to pause.");
            return;
          }
          ke(null), e.pauseOrResumeCall();
        },
        children: ie.paused ? "Resume" : "Pause"
      }
    ),
    ie.callSid ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
        title: "End call",
        onClick: () => void e.endCall({ agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", callSid: ie.callSid }),
        children: "End"
      }
    ) : null,
    /* @__PURE__ */ s(
      hl,
      {
        open: Me,
        onClose: () => ze(!1),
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
        ie.status
      ] }),
      At ? /* @__PURE__ */ s("div", { style: { width: "100%", height: 160 }, children: Ze }) : null,
      cn
    ] });
  const In = be ?? J.text, Cn = (X || J.speaking) && In ? /* @__PURE__ */ s("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: In }) : null, On = {
    speakingTurnId: _e,
    autoVoice: ce,
    onCancelSpeak: () => {
      var F;
      (F = Ee.current) == null || F.cancel(), ee.cancel();
    },
    onToggleAutoVoice: ne,
    onOpenVoiceSettings: c
  };
  if (Z.layout === "avatar")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      Ze,
      Cn,
      cn,
      en
    ] }) });
  if (Z.layout === "transcript")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", children: [
      cn,
      /* @__PURE__ */ s(Nr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...On })
    ] }) });
  const Fn = Math.round(Z.splitRatio * 100);
  return /* @__PURE__ */ u(
    "div",
    {
      className: `nexus-chat__voice${P === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${Fn}%` },
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          Ze,
          Cn,
          cn,
          en
        ] }),
        /* @__PURE__ */ s(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              Fe.current = !0;
            },
            "aria-hidden": !0
          }
        ),
        /* @__PURE__ */ s("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ s(Nr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...On }) })
      ]
    }
  );
}
function qm({ chat: e }) {
  var A;
  const [t, n] = w([]), [r, a] = w(null), [o, i] = w(""), [l, c] = w(""), [d, m] = w(""), [f, _] = w(""), [N, b] = w(null), y = oe(async () => {
    const I = await e.listRooms();
    n(I);
  }, [e]);
  W(() => {
    y();
  }, [y]);
  const S = async () => {
    const { roomId: I } = await e.createRoom({
      title: o.trim() || "New room",
      type: "group"
    });
    i(""), await y();
    const k = await e.getRoom(I);
    a(k);
  }, p = async (I) => {
    const k = await e.getRoom(I.id);
    a(k), await e.streamInit({ roomId: I.id });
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
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: () => void S(), children: "Create" })
    ] }),
    t.map((I) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__contact",
        onClick: () => void p(I),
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
            onChange: (I) => _(I.target.value)
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const I = f.trim();
              I && e.sendMessage(I, { roomId: r.id }).then((k) => {
                k.ok ? (_(""), b(null)) : b(k.message || "Send failed");
              }).catch((k) => {
                b(k instanceof Error ? k.message : "Send failed");
              });
            },
            children: "Send"
          }
        )
      ] }),
      N ? /* @__PURE__ */ s("div", { style: { marginTop: 6, color: "#e55353", fontSize: 12 }, children: N }) : null,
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
function Hm(e) {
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
  const n = Hm(t), [r, a] = w(null);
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
const Wm = {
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
  return Wm[String(e || "").toLowerCase()] ?? 30;
}
function zm(e) {
  if (!e.length) return "idle";
  let t = e[0], n = Do(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const a = e[r], o = Do(a.status);
    o > n && (t = a, n = o);
  }
  return t.status || "running";
}
function Vm(e, t) {
  const n = Gu(e), r = Yu(n, t);
  if (!r.length) return null;
  const a = zm(r);
  return {
    count: r.length,
    worstStatus: a,
    runs: r,
    hasError: r.some((o) => !!o.error) || ["error", "failed", "timeout"].includes(String(a).toLowerCase())
  };
}
function Km(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const a = e.runs[0], o = (r = a == null ? void 0 : a.name) == null ? void 0 : r.trim();
    if (o) return `${o} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const Gm = "#1a1d27", Ol = "#e8eaef", Ym = "#2a2f3d", Jm = 2e3, Xm = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function Qm(e, t) {
  return e === !0 && t > 0;
}
function Zm(e, t) {
  const n = String(e.status || "").toLowerCase(), r = Ju(n), a = n === "paused", o = n === "awaiting_approval", i = t.hasClient && !!(e.runId && String(e.runId).trim()), l = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: i && r && !a && !o,
    resume: i && a,
    cancel: i && r,
    openChat: l || i,
    steer: i && r
  };
}
function ep(e, t = Jm) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function wr(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function ga(e) {
  return `rgb(${wr(e.r)}, ${wr(e.g)}, ${wr(e.b)})`;
}
function Jt(e) {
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
      const o = Jt(a[0] + a[0]), i = Jt(a[1] + a[1]), l = Jt(a[2] + a[2]), c = a.length === 4 ? Jt(a[3] + a[3]) / 255 : 1;
      return { r: o, g: i, b: l, a: c };
    }
    return a.length === 6 || a.length === 8 ? {
      r: Jt(a.slice(0, 2)),
      g: Jt(a.slice(2, 4)),
      b: Jt(a.slice(4, 6)),
      a: a.length === 8 ? Jt(a.slice(6, 8)) / 255 : 1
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
function tp(e) {
  const t = (n) => {
    const r = wr(n) / 255;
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
function np(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function rp(e) {
  return tp(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function ap(e) {
  const t = br(e.text) ?? br(Ol), n = br(e.surface), r = br(e.border), a = n && n.a >= 0.92 ? { ...n, a: 1 } : rp(t), o = n ? Oo(n, a) : a, i = r && r.a >= 0.2 ? Oo(r, o) : np({ ...t }, o, 0.35);
  return {
    backgroundColor: ga(o),
    color: ga({ ...t }),
    borderColor: ga(i)
  };
}
function sp(e) {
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
    surface: (a == null ? void 0 : a.backgroundColor) || Gm,
    text: (a == null ? void 0 : a.color) || Ol,
    border: (a == null ? void 0 : a.borderTopColor) || Ym
  };
  return n.remove(), o;
}
function op({
  run: e,
  busy: t,
  controls: n,
  onPause: r,
  onResume: a,
  onCancel: o,
  onOpen: i,
  onSteer: l
}) {
  var N, b, y;
  const [c, d] = w("steer"), [m, f] = w(""), _ = m.trim().length > 0 && !t;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: ((N = e.name) == null ? void 0 : N.trim()) || e.mission }),
      (b = e.name) != null && b.trim() && ((y = e.description) != null && y.trim()) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.description }) : null,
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
          S.preventDefault(), _ && l(m, c).then((p) => {
            p && f("");
          });
        },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: Xm.map((S) => /* @__PURE__ */ s(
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
            /* @__PURE__ */ s("button", { type: "submit", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: !_, children: "Send" })
          ] })
        ]
      }
    ) : null
  ] });
}
function ya(e) {
  return e instanceof Error ? e.message : String(e);
}
function Fo({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, a] = w(!1), [o, i] = w(null), [l, c] = w(null), d = V(null), m = V(null), f = Vc(), _ = Vm(n), N = (_ == null ? void 0 : _.runs.length) ?? 0, b = Qm(r, N);
  if (Di(() => {
    const A = m.current, I = d.current;
    if (!b || !A || !I) return;
    const k = ap(sp(I));
    A.style.backgroundColor = k.backgroundColor, A.style.backgroundImage = "none", A.style.color = k.color, A.style.borderColor = k.borderColor;
  }, [b, N]), W(() => {
    if (!b) return;
    const A = (k) => {
      k.key === "Escape" && a(!1);
    }, I = (k) => {
      const v = d.current;
      !v || v.contains(k.target) || a(!1);
    };
    return document.addEventListener("keydown", A), document.addEventListener("pointerdown", I), () => {
      document.removeEventListener("keydown", A), document.removeEventListener("pointerdown", I);
    };
  }, [b]), !_)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const y = async (A, I) => {
    if (!(!t || !I.runId)) {
      c(I.id), i(null);
      try {
        await A(t, { runId: I.runId, workloadId: I.runId });
      } catch (k) {
        i(ya(k));
      } finally {
        c(null);
      }
    }
  }, S = async (A) => {
    c(A.id), i(null);
    try {
      let I = A.linkedConversationId || null;
      if (!I && t && A.runId && (I = (await Qu(t, { runId: A.runId, workloadId: A.runId })).linkedConversationId || null), !I) {
        i("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await Ki(t, e, I);
      else {
        const k = await e.listMessages(I);
        e.rehydrateTurns(
          k.map((v) => ({
            id: v.id,
            role: String(v.role || "assistant"),
            content: String(v.content ?? v.text ?? "")
          })),
          { conversationId: I, detachStream: !0 }
        );
      }
      a(!1);
    } catch (I) {
      i(ya(I));
    } finally {
      c(null);
    }
  }, p = async (A, I, k) => {
    if (!t || !A.runId) return !1;
    const v = ep(I);
    if (!v.ok)
      return i(v.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(A.id), i(null);
    try {
      return await Xu(t, {
        runId: A.runId,
        workloadId: A.runId,
        text: v.text,
        delivery: k
      }), !0;
    } catch (g) {
      return i(ya(g)), !1;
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
            className: `nexus-chat__chip nexus-chat__chip--clickable${_.hasError ? " nexus-chat__chip--warn" : ""}`,
            "aria-expanded": b,
            "aria-controls": f,
            onClick: (A) => {
              A.preventDefault(), A.stopPropagation(), a((I) => !I);
            },
            children: Km(_)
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
              _.runs.map((A) => {
                const I = Zm(A, { hasClient: !!t });
                return /* @__PURE__ */ s(
                  op,
                  {
                    run: A,
                    busy: l === A.id,
                    controls: I,
                    onPause: () => void y(td, A),
                    onResume: () => void y(ed, A),
                    onCancel: () => void y(Zu, A),
                    onOpen: () => void S(A),
                    onSteer: (k, v) => p(A, k, v)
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
function ip(e, t) {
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
  const r = Oa(e);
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
function lp({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: a,
  voiceCostCurrency: o
}) {
  const [i, l] = w(!1), [c, d] = w(null), [m, f] = w(!1), [_, N] = w(null), [b, y] = w([]), [S, p] = w(!1), [A, I] = w(null), [k, v] = w(null), [g, D] = w(!1), q = e == null ? void 0 : e.usage, M = e == null ? void 0 : e.credits, C = e == null ? void 0 : e.spendLimits, L = q == null ? void 0 : q.tokensUsed, E = q == null ? void 0 : q.maxContextTokens, $ = ip(L, E), P = [];
  $ != null && P.push(`${$}%`), P.push(jo(L, E));
  const B = ((q == null ? void 0 : q.displayCostMinor) ?? (q == null ? void 0 : q.costCents) ?? null ?? 0) + (a ?? 0);
  B > 0 && P.push(Fl(B, (q == null ? void 0 : q.displayCurrency) ?? o ?? null)), (M == null ? void 0 : M.availableCents) != null && P.push(`bal ${(M.availableCents / 100).toFixed(2)}`), C != null && C.reached && P.push("limit reached");
  const z = r || (e == null ? void 0 : e.conversationId) || null, J = oe(async () => {
    if (!(!(n != null && n.send) || !z)) {
      f(!0), N(null);
      try {
        const ne = await n.send("anx.communicate.conversations.context-details", {
          conversationId: z
        });
        d((ne == null ? void 0 : ne.responseObject) || (ne == null ? void 0 : ne.data) || null);
      } catch (ne) {
        N(ne instanceof Error ? ne.message : "Failed to load context details");
      } finally {
        f(!1);
      }
    }
  }, [n, z]), ce = oe(async () => {
    if (!(n != null && n.send) || !z) {
      y([]);
      return;
    }
    p(!0);
    try {
      const ne = await n.send("anx.ai-agents.elevations.list", {
        conversationId: z,
        status: ["active", "pending"]
      }), ae = (ne == null ? void 0 : ne.responseObject) || (ne == null ? void 0 : ne.data) || [];
      y(Array.isArray(ae) ? ae : []);
    } catch {
      y([]);
    } finally {
      p(!1);
    }
  }, [n, z]);
  return W(() => {
    i && (J(), ce());
  }, [i, J, ce]), !e || !P.length ? null : /* @__PURE__ */ u(yt, { children: [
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
        onClick: (ne) => ne.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l(!1), children: "×" })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__context-pct", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-pct-value", children: $ == null ? "—" : `${$}%` }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: jo(L, E) }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(pn, { usage: q }) })
          ] }),
          m ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          _ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: _ }) : null,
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
            S ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading…" }) : null,
            !S && !b.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "None" }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-list", children: b.map((ne) => /* @__PURE__ */ u("li", { children: [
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
                  disabled: A === ne.elevationId,
                  onClick: () => {
                    n != null && n.send && (I(ne.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: ne.elevationId }).then(() => ce()).catch(
                      (ae) => N(ae instanceof Error ? ae.message : "Revoke failed")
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
                disabled: !z || g,
                onClick: () => {
                  z && (D(!0), v(null), t.compactConversation({ conversationId: z }).then(() => {
                    J();
                  }).catch((ne) => {
                    v(ne instanceof Error ? ne.message : "Compact failed");
                  }).finally(() => D(!1)));
                },
                children: g ? "Compacting…" : "Compact"
              }
            ),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: m,
                onClick: () => {
                  J(), ce();
                },
                children: "Refresh context"
              }
            )
          ] }),
          k ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: k }) : null
        ]
      }
    ) }) : null
  ] });
}
const va = [
  { id: "brain", title: "Brain" },
  { id: "memory", title: "Memory" },
  { id: "automations", title: "Automations" },
  { id: "cost", title: "Cost" },
  { id: "proxy-key", title: "Proxy key" }
];
function cp() {
  const [e, t] = w("brain"), n = va.find((r) => r.id === e) || va[0];
  return /* @__PURE__ */ u("div", { style: { display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }, children: [
    /* @__PURE__ */ s("nav", { className: "nexus-chat__admin-nav", "aria-label": "Admin", children: va.map((r) => /* @__PURE__ */ s(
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
function up(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function jl(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function Ya(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function ql(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function Hl(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function Ja(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const dp = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function Te(e, t) {
  return `${dp}/${e}/${t}`;
}
function Wl(e) {
  return {
    deepseek: { label: "DeepSeek", color: "#4d6bfe", iconUrl: Te(e, "deepseek.png") },
    openai: { label: "OpenAI", color: "#10a37f", iconUrl: Te(e, "openai.png") },
    gpt: { label: "OpenAI", color: "#10a37f", iconUrl: Te(e, "openai.png") },
    anthropic: { label: "Anthropic", color: "#d4a27f", iconUrl: Te(e, "anthropic.png") },
    claude: { label: "Anthropic", color: "#d4a27f", iconUrl: Te(e, "claude.png") },
    google: { label: "Google", color: "#4285f4", iconUrl: Te(e, "gemini-color.png") },
    gemini: { label: "Google", color: "#4285f4", iconUrl: Te(e, "gemini-color.png") },
    "meta-llama": { label: "Meta", color: "#0668e1", iconUrl: Te(e, "meta-color.png") },
    meta: { label: "Meta", color: "#0668e1", iconUrl: Te(e, "meta-color.png") },
    llama: { label: "Meta", color: "#0668e1", iconUrl: Te(e, "meta-color.png") },
    mistralai: { label: "Mistral", color: "#ff7000", iconUrl: Te(e, "mistral.png") },
    mistral: { label: "Mistral", color: "#ff7000", iconUrl: Te(e, "mistral.png") },
    qwen: { label: "Qwen", color: "#615ced", iconUrl: Te(e, "qwen-color.png") },
    alibaba: { label: "Qwen", color: "#615ced", iconUrl: Te(e, "qwen-color.png") },
    xai: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: Te(e, "xai.png") },
    grok: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: Te(e, "grok.png") },
    cohere: { label: "Cohere", color: "#39594d", iconUrl: Te(e, "cohere-color.png") },
    perplexity: { label: "Perplexity", color: "#22b8cd", iconUrl: Te(e, "perplexity-color.png") },
    moonshot: { label: "Moonshot", color: "#161616", iconUrl: Te(e, "moonshot.png") },
    moonshotai: { label: "Moonshot", color: "#161616", iconUrl: Te(e, "moonshot.png") },
    amazon: { label: "Amazon", color: "#ff9900", iconUrl: Te(e, "aws.png") },
    aws: { label: "Amazon", color: "#ff9900", iconUrl: Te(e, "aws.png") },
    bedrock: { label: "Amazon", color: "#ff9900", iconUrl: Te(e, "bedrock.png") },
    azure: { label: "Azure", color: "#0078d4", iconUrl: Te(e, "azure.png") },
    azureai: { label: "Azure", color: "#0078d4", iconUrl: Te(e, "azureai.png") },
    microsoft: { label: "Microsoft", color: "#00a4ef", iconUrl: Te(e, "microsoft.png") },
    together: { label: "Together", color: "#0f6fff", iconUrl: Te(e, "together.png") },
    togethercomputer: { label: "Together", color: "#0f6fff", iconUrl: Te(e, "together.png") },
    fireworks: { label: "Fireworks", color: "#5019c5", iconUrl: Te(e, "fireworks.png") },
    "fireworks-ai": { label: "Fireworks", color: "#5019c5", iconUrl: Te(e, "fireworks.png") },
    huggingface: { label: "Hugging Face", color: "#ffd21e", iconUrl: Te(e, "huggingface.png") },
    nvidia: { label: "NVIDIA", color: "#76b900", iconUrl: Te(e, "nvidia-color.png") },
    openrouter: { label: "OpenRouter", color: "#6566f1", iconUrl: Te(e, "openrouter.png") }
  };
}
const hp = Wl("dark"), fp = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function zl(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function qo(e) {
  const t = zl(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function mp(e, t) {
  const n = zl(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function pp(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function Fr(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? hp : Wl("light"), r = Ja(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), o = a && !fp.has(a) ? a : "";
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
  return l ? { prefix: i, ...l } : { prefix: i, label: i, color: pp(i) };
}
const Vl = "nexus-chat-model-recent", Kl = 5;
function Ea() {
  try {
    const e = localStorage.getItem(Vl);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, Kl) : [];
  } catch {
    return [];
  }
}
function gp(e) {
  const t = e.trim();
  if (!t) return Ea();
  const n = [t, ...Ea().filter((r) => r !== t)].slice(0, Kl);
  try {
    localStorage.setItem(Vl, JSON.stringify(n));
  } catch {
  }
  return n;
}
const Gl = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), yp = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, vp = /^\d{10,}-[a-z0-9]+$/i;
function Tr(e) {
  const t = String(e ?? "").trim();
  return !!t && (yp.test(t) || vp.test(t));
}
function jr(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !Gl.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: Ja(e.iconUrl)
  };
}
const bp = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function Ho(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function _p(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = bp.exec(n);
  if (!r) return n;
  const a = r[2].trim();
  if (!a) return n;
  const o = Ho(r[1]);
  return !o || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map(Ho).filter(Boolean).includes(o) ? n : a;
}
function Xa(e) {
  const t = String(e.label ?? "").trim(), n = t && !Tr(t) ? t : "", r = mp(e.externalModelId || e.id), a = n || (Tr(r) ? "" : r), o = Fr(jr(e));
  return _p(a, o) || a;
}
function xp(e) {
  const t = String(e.externalModelId ?? "").trim();
  if (t) {
    if (t.includes("/")) return t;
    const r = String(e.providerId ?? "").trim().toLowerCase();
    return r && !Gl.has(r) ? `${r}/${t}` : t;
  }
  const n = String(e.id ?? "").trim().replace(/^static:/i, "").trim();
  return !n || n.includes("::") || Tr(n) ? null : n;
}
function Yl(e) {
  const t = String(e.label ?? "").trim(), n = t && !Tr(t) ? t : Xa(e), r = xp(e), a = [];
  return n && a.push(n), r && r !== n && a.push(r), a.length ? a.join(`
`) : null;
}
function Qa(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function Za(e) {
  const t = Qa(e);
  if (t != null) {
    const a = ql(t);
    return a === "—" ? null : a === "free" ? "free" : `${a}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = rd(ad(n));
  return r && r !== "–" ? r : Hl(n) || null;
}
function Jl(e) {
  const t = [], n = (r, a, o) => {
    if (typeof o != "number" || !Number.isFinite(o)) return;
    const i = ql(o);
    if (i === "—") return;
    const l = i === "free" ? "free" : `${i}/M`;
    t.push({ key: r, label: a, text: l, tone: Ya(o), value: o });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function es(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = up(e);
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
    const o = nd[a] || a, i = Wo[a], l = !!(t != null && t.preferred && t.preferred === a);
    return {
      key: a,
      short: o,
      icon: a === "edge_processing" ? "☀" : void 0,
      label: l ? `${i} (preferred)` : i,
      preferred: l
    };
  });
}
function Ky(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in ra).map((r) => ({
    key: r,
    short: ra[r].short,
    label: ra[r].label
  }));
}
function ba(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function Ip(e) {
  const t = e.costCurrency || "USD", n = [], r = ba(e.inputPerM, t), a = ba(e.outputPerM, t), o = ba(e.cachedPerM, t);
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
  const { lines: t } = Ip(e);
  return t.length ? t.join(`
`) : null;
}
function Mr({ models: e, value: t, loading: n, disabled: r, onChange: a }) {
  const o = V(null), [i, l] = w(!1), [c, d] = w(""), [m, f] = w({ left: 0, top: 0, width: 520 }), [_, N] = w(
    () => typeof localStorage > "u" ? [] : Ea()
  ), b = pe(() => {
    const E = /* @__PURE__ */ new Map();
    for (const $ of e) E.set($.id, $);
    return E;
  }, [e]), y = pe(() => {
    const E = [];
    for (const $ of _) {
      const P = b.get($);
      P && E.push(P);
    }
    return E.slice(0, 5);
  }, [_, b]), S = pe(() => {
    const E = c.trim().toLowerCase();
    return E ? e.filter(($) => `${$.id} ${$.label} ${$.externalModelId || ""} ${$.providerId || ""}`.toLowerCase().includes(E)) : e;
  }, [e, c]), p = t && b.get(t) || null, A = oe(() => {
    const E = o.current;
    if (!E) return;
    const $ = E.getBoundingClientRect(), P = Math.max(280, window.innerWidth - 16), T = Math.max(480, Math.round($.width + 300)), B = Math.min(680, T, P);
    let z = $.right - B;
    z = Math.max(8, Math.min(z, window.innerWidth - B - 8));
    let J = $.bottom + 4;
    const ce = 420;
    J + ce > window.innerHeight - 8 && (J = Math.max(8, $.top - ce - 4)), f({ left: z, top: J, width: B });
  }, []);
  W(() => {
    if (!i) return;
    A();
    function E(P) {
      P.key === "Escape" && l(!1);
    }
    function $(P) {
      var B;
      const T = document.getElementById("nexus-chat-model-menu");
      (B = o.current) != null && B.contains(P.target) || T != null && T.contains(P.target) || l(!1);
    }
    return window.addEventListener("keydown", E), window.addEventListener("mousedown", $), window.addEventListener("resize", A), () => {
      window.removeEventListener("keydown", E), window.removeEventListener("mousedown", $), window.removeEventListener("resize", A);
    };
  }, [i, A]);
  function I(E) {
    E && N(gp(E)), a(E), l(!1), d("");
  }
  const k = n ? "Loading…" : e.length ? p ? Xa(p) : "Agent default" : "No LLM catalog", v = p ? Fr(jr(p)) : null, g = p ? Jl(p) : [], D = p && !g.length ? Za(p) : null, q = p ? es(p.intelligenceIndex) : null, M = p ? Yl(p) : null, C = p ? Ql(p) : null, L = p ? Xl(p.availableHostingTypes, { preferred: p.preferredHostingType }) : [];
  return /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker", ref: o, children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat-model-picker-trigger",
        disabled: r || n || !e.length,
        "aria-haspopup": "listbox",
        "aria-expanded": i,
        title: M || void 0,
        "aria-label": M || void 0,
        onClick: () => {
          r || n || !e.length || l((E) => !E);
        },
        children: [
          v ? /* @__PURE__ */ s(Zl, { provider: v }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-trigger-label", children: k }),
          g.length || D || q || L.length ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            L.length ? /* @__PURE__ */ s(ec, { badges: L }) : null,
            g.length || D ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-price-col", title: C || "Catalog price", children: [
              g.map((E) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${E.tone}`, children: [
                /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: E.label }),
                " ",
                E.text
              ] }, E.key)),
              !g.length && D ? /* @__PURE__ */ s(
                "span",
                {
                  className: `nexus-chat-model-price ${Ya(
                    (p ? Qa(p) : null) ?? (p == null ? void 0 : p.chatPriceCreditsPerMillion)
                  )}`,
                  children: D
                }
              ) : null
            ] }) : null,
            q ? /* @__PURE__ */ s("span", { className: `nexus-chat-model-intel ${jl(p == null ? void 0 : p.intelligenceIndex)}`, title: "Intelligence score", children: q }) : null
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
              onChange: (E) => d(E.target.value)
            }
          ) }),
          y.length && !c.trim() ? /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker-recent", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat-model-picker-section-label", children: "Recent" }),
            y.map((E) => /* @__PURE__ */ s(
              zo,
              {
                model: E,
                active: E.id === t,
                onSelect: () => I(E.id)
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
                onClick: () => I(null),
                children: /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-name", children: /* @__PURE__ */ s("strong", { children: "Agent default" }) })
              }
            ),
            S.map((E) => /* @__PURE__ */ s(zo, { model: E, active: E.id === t, onSelect: () => I(E.id) }, E.id)),
            S.length ? null : /* @__PURE__ */ s("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function Zl({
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
  const r = Fr(jr(e)), a = Xa(e), o = Yl(e), i = Jl(e), l = i.length ? null : Za(e), c = es(e.intelligenceIndex), d = Ql(e), m = Xl(e.availableHostingTypes, {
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
              className: `nexus-chat-model-price ${Ya(Qa(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: l
            }
          ) : null
        ] })
      ]
    }
  );
}
const Cp = 1e5, wp = 0.1;
function kp(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function Np(e) {
  const t = String(e || "").trim().toLowerCase().replace(/[^a-z_]/g, "");
  return t === "cache_read" || t === "token_in_cache_read" || t === "token_cache_read" || t === "cached_input" || t === "input_cache_read";
}
function Er(e) {
  const t = [e.costPricing, e.suggestedCostPricing], n = [];
  for (const r of t)
    if (Array.isArray(r))
      for (const a of r) a && typeof a == "object" && n.push(a);
    else r && typeof r == "object" && n.push(r);
  return n;
}
function tc(e) {
  return typeof e != "number" || !Number.isFinite(e) ? null : e / Cp * 1e6;
}
function Ra(e, t) {
  const n = t === "input" ? "token_in" : "token_out";
  for (const a of Er(e)) {
    const o = t === "input" ? a.inputUsdPerMillion ?? a.input_per_m ?? a.inputPerMillion : a.outputUsdPerMillion ?? a.output_per_m ?? a.outputPerMillion;
    if (typeof o == "number" && Number.isFinite(o)) return o;
  }
  const r = t === "input" ? e.inputUsdPerMillion ?? e.input_per_m : e.outputUsdPerMillion ?? e.output_per_m;
  if (typeof r == "number" && Number.isFinite(r)) return r;
  for (const a of Er(e)) {
    if (kp(a.unit) !== n) continue;
    const o = tc(a.unitPriceMillicents);
    if (o != null) return o;
  }
  return null;
}
function Sp(e) {
  const t = Er(e);
  for (const r of t) {
    if (!Np(r.unit)) continue;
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
function Ap(e) {
  const t = Sp(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = Ra(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * wp, source: "derived" };
}
function Tp(e) {
  for (const t of Er(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function Mp(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const Ep = [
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
function Pa(e) {
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(Ep), r = [];
  for (const a of t) {
    const o = String(a ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), i = Vo[o] || Vo[o.replace(/_cloud$/, "")];
    i && n.has(i) && !r.includes(i) && r.push(i);
  }
  return r;
}
function Rp(e) {
  const t = Pa(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : Pa(e.preferredHostingType);
}
function nc(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((i) => String(i)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, a = Pa(
    e.preferredHostingType || e.hostingType
  )[0], o = Ap(e);
  return {
    id: t,
    modelRef: typeof e.modelRef == "string" ? e.modelRef : void 0,
    label: String(e.catalogDisplayName || e.displayName || e.name || e.label || t),
    externalModelId: e.externalModelId != null ? String(e.externalModelId) : void 0,
    providerId: e.providerId != null ? String(e.providerId) : null,
    // http(s) URLs only — a `data:`/base64 payload is dropped here so it can
    // never ride into a picker list (and the row falls back to the letter badge).
    iconUrl: Ja(
      typeof e.iconUrl == "string" ? e.iconUrl : typeof e.providerIconUrl == "string" ? e.providerIconUrl : typeof e.logoUrl == "string" ? e.logoUrl : null
    ),
    intelligenceIndex: Mp(e),
    inputPerM: Ra(e, "input"),
    outputPerM: Ra(e, "output"),
    cachedPerM: o.cachedPerM,
    cachedPerMSource: o.source,
    costCurrency: Tp(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: a,
    availableHostingTypes: Rp(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((i) => String(i)) : void 0
  };
}
function Pp(e, t) {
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
    (r) => sd({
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
const Lp = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), Ko = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function sc(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), a = [t, n, r].filter(Boolean), o = [];
  for (const i of a)
    o.push(i), !i.startsWith("~") && !i.startsWith("openrouter/") && o.push(`openrouter/${i}`);
  return [...new Set(o)];
}
function Up(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), a = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", o = /* @__PURE__ */ new Set();
  for (const i of [n, a, r, t]) {
    for (const c of sc(i)) o.add(c);
    const l = String(i || "").trim();
    l && o.add(l);
  }
  return o;
}
function $p(e) {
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
function Bp(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function Dp(e, t) {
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
function Op(e) {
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
function Fp(e, t) {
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
function jp(e) {
  var o;
  const t = Op(e.entitlementsPayload || {}), n = Pp(e.availableRows || [], e.catalogRows || []), r = $p(n), a = /* @__PURE__ */ new Map();
  for (const i of t) {
    const l = String(i.id || i._id || i.modelId || "").trim();
    if (!l) continue;
    const c = i.subscriptionId ? String(i.subscriptionId) : "", d = String(i.source || "").trim(), m = Array.isArray(i.routes) && i.routes.length > 0;
    if (!c && !m || d && !Lp.has(d) && !l.startsWith("private::") && !l.startsWith("reseller::") && !m)
      continue;
    const f = Bp(r, Up(i)), _ = Dp(i, f);
    if (!_) continue;
    const N = (f != null && f.id && Ko.test(String(f.id)) ? String(f.id) : null) || (i.inferenceCatalogModelId && Ko.test(String(i.inferenceCatalogModelId)) ? String(i.inferenceCatalogModelId) : null), b = N || (f == null ? void 0 : f.id) || _, y = N || (f != null && f.id ? f.id : b.startsWith("static:") ? b : `static:${b}`), S = Array.isArray(i.routes) ? i.routes : [], p = (o = S.find((k) => Array.isArray(k.pricing) && k.pricing.length)) == null ? void 0 : o.pricing, A = S.map((k) => k.hostingType || k.preferredHostingType).find((k) => typeof k == "string" && k), I = nc({
      ...i,
      id: b,
      modelRef: y,
      displayName: (f == null ? void 0 : f.label) || i.name || i.displayName || _,
      name: (f == null ? void 0 : f.label) || i.name || i.displayName || _,
      category: i.category || (f == null ? void 0 : f.category) || "chat",
      capabilities: i.capabilities || (f == null ? void 0 : f.capabilities),
      externalModelId: i.externalModelId || (f == null ? void 0 : f.externalModelId) || _,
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
    I && (I.modelRef = y, f ? a.set(b, Fp(I, { ...f, id: b, modelRef: y })) : a.set(b, { ...I, id: b, modelRef: y }));
  }
  return [...a.values()];
}
function _r(e) {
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
function qp(e) {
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
function Hp(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function Wp(e, t) {
  const n = typeof (t == null ? void 0 : t.employeeId) == "string" ? t.employeeId.trim() : "", [r, a] = await Promise.all([
    e.send("anx.inference.models.available", {}),
    e.send("anx.inference.models.list", { publishedOnly: !1 })
  ]);
  let o = await e.send(
    "anx.ai-agents.entitlements.list",
    n ? { employeeId: n } : {}
  );
  if (n) {
    const _ = _r(o);
    (Yo(o) || !Hp(_)) && (o = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (Yo(o))
    throw new Error(qp(o));
  const i = Go(r) ? Jo(_r(r)) : [], l = Go(a) ? Jo(_r(a)) : [], c = _r(o), d = jp({
    availableRows: i,
    catalogRows: l,
    entitlementsPayload: c
  }), m = c.defaultModel ?? c.defaultModelId, f = typeof m == "string" && m.trim() ? m.trim() : null;
  return Object.assign(d, { defaultModelId: f });
}
function zp(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((d) => d.id === n || d.modelRef === n), a = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, o = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, i = String(o).replace(/^static:/i, "");
  let l;
  a.test(i) ? l = i : String(o).startsWith("static:") ? l = String(o) : l = `static:${i}`;
  const c = { modelId: l };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const Vp = Object.freeze({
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
}), Kp = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function Gp(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function La(e, t) {
  const n = Gp(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, Vp) || "");
}
function Xo(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${Kp}"></head><body>${t}</body></html>`;
}
function Yp(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return La(typeof n == "string" ? n : "", t.purify);
}
function Jp(e = {}) {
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
}), Xp = /^image\//, Qp = /^application\/pdf$/, Zp = /^(text\/html|application\/xhtml\+xml)$/, eg = /^(text\/markdown|text\/x-markdown)$/, tg = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, ng = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), rg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), ag = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function sg(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return Xp.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? Ye.IMAGE : Qp.test(n) || /\.pdf$/i.test(r) ? Ye.PDF : Zp.test(n) || /\.html?$/i.test(r) ? Ye.HTML : eg.test(n) || /\.md$/i.test(r) ? Ye.MARKDOWN : ng.has(n) || /\.(docx|doc|odt)$/i.test(r) ? Ye.OFFICE_WORD : rg.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? Ye.TEXT : Ye.OFFICE_SHEET : ag.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? Ye.OFFICE_SLIDE : tg.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? Ye.TEXT : Ye.OTHER;
}
const _a = 2e5;
function og(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function ig(e) {
  const n = await (await import("./jszip.min-DN0gYE6Q.js").then((l) => l.j)).default.loadAsync(e), r = Object.keys(n.files).filter((l) => /^ppt\/slides\/slide\d+\.xml$/i.test(l)).sort((l, c) => {
    var f, _;
    const d = Number(((f = l.match(/slide(\d+)/i)) == null ? void 0 : f[1]) || 0), m = Number(((_ = c.match(/slide(\d+)/i)) == null ? void 0 : _[1]) || 0);
    return d - m;
  }), a = [], o = Object.keys(n.files).filter((l) => l.startsWith("ppt/media/"));
  for (const l of o.slice(0, 12)) {
    const c = await n.file(l).async("blob");
    (c.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|emf|wmf)$/i.test(l)) && (/\.(png|jpe?g|gif|webp)$/i.test(l) || c.type.startsWith("image/")) && a.push(URL.createObjectURL(c));
  }
  const i = [];
  for (let l = 0; l < r.length; l += 1) {
    const c = r[l], d = await n.file(c).async("string"), m = og(d);
    i.push({ index: l + 1, text: m, images: l === 0 ? a : [] });
  }
  return i;
}
async function lg(e, t) {
  const n = sg(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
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
    return { kind: "text", text: new TextDecoder().decode(o).slice(0, _a) };
  if (n === Ye.MARKDOWN) {
    const i = new TextDecoder().decode(o).slice(0, _a);
    return { kind: "markdown", html: Yp(i, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === Ye.HTML) {
    const i = new TextDecoder().decode(o).slice(0, _a), l = La(i, t.purify);
    return { kind: "html", srcdoc: Xo(l) };
  }
  if (n === Ye.OFFICE_WORD) {
    const i = await import("./index-aTRBWGVt.js").then((m) => m.i), c = await (i.default || i).convertToHtml({ arrayBuffer: o }), d = La((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: Xo(d) };
  }
  if (n === Ye.OFFICE_SHEET) {
    const i = await import("./xlsx-sGWAEn_t.js"), l = i.read(o, { type: "array", cellDates: !0 }), c = l.SheetNames || [], d = c[0], m = d ? l.Sheets[d] : null, f = m ? i.utils.sheet_to_json(m, { header: 1, defval: "" }) : [], _ = Jp({
      sheetName: d || "Sheet",
      rows: f,
      sheets: c.map((N) => ({ name: N }))
    });
    return {
      kind: "office-sheet",
      sheetName: _.sheetName,
      rows: _.rows,
      sheets: c
    };
  }
  if (n === Ye.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await ig(o), downloadUrl: r };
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
function cg(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function ug({ preview: e, name: t }) {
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
    /* @__PURE__ */ s("table", { children: /* @__PURE__ */ s("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ s("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((a, o) => /* @__PURE__ */ s("td", { children: cg(a) }, o)) }, r)) }) })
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
function dg({ file: e }) {
  const [t, n] = w(null), [r, a] = w(null), [o, i] = w(!0);
  return W(() => {
    let l = !1;
    return i(!0), a(null), n(null), lg(e, {
      purify: Wi,
      parseMarkdown: (c) => Fa.parse(String(c || ""), { async: !1 })
    }).then((c) => {
      l || n(c);
    }).catch((c) => {
      l || a(c instanceof Error ? c.message : String(c));
    }).finally(() => {
      l || i(!1);
    }), () => {
      l = !0;
    };
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), o ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ s(ug, { preview: t, name: e.name }) : null;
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
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ s(dg, { file: a }, a.tabId) })
  ] });
}
function xa(e, t) {
  if (!e) return t;
  const n = e.error;
  return typeof e.message == "string" && e.message || (n == null ? void 0 : n.message) || t;
}
function hg({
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
  const _ = async () => {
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
      d(xa(y, "Failed to create workspace"));
      return;
    }
    c();
  }, N = async (y) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const S = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: y.id
    });
    if ((S == null ? void 0 : S.ok) === !1) {
      d(xa(S, "Failed to remove item"));
      return;
    }
    c();
  }, b = async () => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const y = await t.send("anx.workspace.unlink", {
      workspaceId: r.id,
      conversationId: n || void 0
    });
    if ((y == null ? void 0 : y.ok) === !1) {
      d(xa(y, "Failed to unlink workspace"));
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
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: () => void b(), children: "Unlink" })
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
                onClick: () => void N(y),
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
              onClick: () => void _(),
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
    fg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ s(
    pg,
    {
      card: e,
      busy: o,
      error: r,
      onAllow: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ s(
    mg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ s(
    gg,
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
function fg({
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
function mg({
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
function pg({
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
function gg({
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
const yg = [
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
  const [a, o] = w([]), [i, l] = w(""), [c, d] = w(!1), [m, f] = w(null), [_, N] = w(e.rememberDecision === !0), [b, y] = w("user"), [S, p] = w(""), A = (v) => {
    o((g) => e.multiSelect ? g.includes(v) ? g.filter((D) => D !== v) : [...g, v] : g.includes(v) ? [] : [v]);
  }, I = a.length > 0 || i.trim().length > 0, k = async () => {
    if (I) {
      d(!0), f(null);
      try {
        const v = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: i.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: _, scope: b, why: S.trim() || null } } : {}
        });
        if (v && typeof v == "object" && "ok" in v && v.ok === !1) {
          f(v.message || "Failed to send answer");
          return;
        }
        r == null || r();
      } catch (v) {
        f(v instanceof Error ? v.message : String(v));
      } finally {
        d(!1);
      }
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card nexus-ask-choice", role: "region", "aria-label": "Agent question", children: [
    /* @__PURE__ */ s("strong", { children: e.question }),
    e.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.summary }) : null,
    /* @__PURE__ */ s("div", { className: "nexus-ask-choice__options", children: e.options.map((v) => /* @__PURE__ */ u("label", { className: "nexus-ask-choice__option", children: [
      /* @__PURE__ */ s(
        "input",
        {
          type: e.multiSelect ? "checkbox" : "radio",
          name: `ask-${e.questionId}`,
          checked: a.includes(v.id),
          disabled: c,
          onChange: () => A(v.id)
        }
      ),
      " ",
      v.label,
      v.recommended ? /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: " (recommended)" }) : null,
      v.description ? /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        " — ",
        v.description
      ] }) : null
    ] }, v.id)) }),
    /* @__PURE__ */ s(
      "input",
      {
        className: "nexus-ask-choice__custom",
        type: "text",
        placeholder: "Or type your own answer…",
        "aria-label": "Type your own answer",
        value: i,
        disabled: c,
        onChange: (v) => l(v.target.value)
      }
    ),
    e.rememberDecision ? /* @__PURE__ */ u("div", { className: "nexus-ask-choice__persist", role: "group", "aria-label": "Remember this decision", children: [
      /* @__PURE__ */ u("label", { className: "nexus-ask-choice__persist-toggle", children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "checkbox",
            checked: _,
            disabled: c,
            onChange: (v) => N(v.target.checked)
          }
        ),
        " ",
        "Remember this decision"
      ] }),
      _ ? /* @__PURE__ */ u("div", { className: "nexus-ask-choice__persist-details", children: [
        /* @__PURE__ */ u("label", { className: "nexus-ask-choice__persist-scope", children: [
          "Store it for:",
          " ",
          /* @__PURE__ */ s(
            "select",
            {
              value: b,
              disabled: c,
              onChange: (v) => y(v.target.value),
              children: yg.map((v) => /* @__PURE__ */ s("option", { value: v.id, children: v.label }, v.id))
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
            onChange: (v) => p(v.target.value)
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
        onClick: () => void k(),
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
        od(e.todos).label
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
  const [l, c] = w(null), [d, m] = w(!1), [f, _] = w(
    (y = e.scopeChoices) != null && y[0] ? `${e.scopeChoices[0].kind}:${e.scopeChoices[0].id}` : ""
  ), N = async (S, p) => {
    var v;
    const I = si({
      grantId: e.grantId,
      decision: S,
      selectedScope: p,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const g = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: I
      });
      if (g.ok) {
        o();
        return;
      }
      c(g.message || "Failed to record decision");
      return;
    }
    const k = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: I
    }));
    if (k && k.ok === !1) {
      c(((v = k.error) == null ? void 0 : v.message) || k.message || "Failed to record decision");
      return;
    }
    o();
  }, b = async (S) => {
    var I;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    m(!0), c(null);
    const p = (e.scopeChoices || []).find((k) => `${k.kind}:${k.id}` === f), A = p && !p.isLeaf ? { kind: p.kind, id: p.id } : null;
    try {
      if (a === "client-tool-result") {
        await N(S, A);
        return;
      }
      if (!(t != null && t.send)) {
        o();
        return;
      }
      const k = si({
        grantId: e.grantId,
        decision: S,
        selectedScope: A,
        transport: "command"
      }), v = await t.send(k.command, k.payload);
      if ((v == null ? void 0 : v.kind) === "sca_required" || (v == null ? void 0 : v.responseCode) === 202) {
        i == null || i({
          authRequestId: v.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((v == null ? void 0 : v.ok) === !1) {
        if (ai(v)) {
          await N(S, A);
          return;
        }
        c(((I = v.error) == null ? void 0 : I.message) || v.message || "Failed to record decision");
        return;
      }
      o();
    } catch (k) {
      if (ai(k))
        try {
          await N(
            S,
            p && !p.isLeaf ? { kind: p.kind, id: p.id } : null
          );
          return;
        } catch (v) {
          c(v instanceof Error ? v.message : String(v));
          return;
        }
      c(k instanceof Error ? k.message : String(k));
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
            onChange: () => _(p)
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
function vg(e) {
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
    const _ = ((i = r == null ? void 0 : r.error) == null ? void 0 : i.message) || ((c = (l = r == null ? void 0 : r.errorObjects) == null ? void 0 : l[0]) == null ? void 0 : c.message) || ((f = (m = (d = r == null ? void 0 : r.response) == null ? void 0 : d.errorObjects) == null ? void 0 : m[0]) == null ? void 0 : f.message) || (r == null ? void 0 : r.message) || "Failed to record decision";
    return n !== "deny" && /in status 'active'/.test(_) ? { kind: "ok" } : { kind: "error", message: _ };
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
  const [i, l] = w(null), [c, d] = w(null), [m, f] = w(!1);
  if (!e.length) return null;
  const _ = e.filter((p) => p.elevationId && !ii(p)), N = async (p, A) => {
    const I = String(p.elevationId || "").trim();
    if (!I) {
      l("Missing elevationId");
      return;
    }
    d(I), l(null);
    try {
      const k = await li(t, I, A);
      if (k.kind === "sca") {
        o == null || o({
          authRequestId: k.authRequestId,
          command: "anx.ai-agents.elevations.respond"
        });
        return;
      }
      if (k.kind === "error") {
        l(k.message);
        return;
      }
      a(e.filter((v) => v.elevationId !== I)), await ci(n, {
        callId: p.callId,
        conversationId: p.conversationId ?? r,
        decision: A
      });
    } catch (k) {
      l(k instanceof Error ? k.message : String(k));
    } finally {
      d(null);
    }
  }, b = async (p) => {
    if (!_.length) return;
    f(!0), l(null);
    const A = [...e], I = [], k = /* @__PURE__ */ new Set();
    let v;
    try {
      for (const g of _) {
        const D = String(g.elevationId || "").trim();
        if (!D) continue;
        const q = await li(t, D, p);
        if (q.kind === "sca") {
          o == null || o({
            authRequestId: q.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (q.kind === "error") {
          I.push(`${g.pack || D}: ${q.message}`);
          continue;
        }
        const M = A.findIndex((L) => L.elevationId === D);
        M >= 0 && A.splice(M, 1);
        const C = String(g.callId || "").trim();
        C && (k.add(C), v = v ?? g.conversationId);
      }
      a(A), I.length && l(I[0]);
      for (const g of k)
        await ci(n, {
          callId: g,
          conversationId: v ?? r,
          decision: p
        });
    } catch (g) {
      l(g instanceof Error ? g.message : String(g));
    } finally {
      f(!1);
    }
  }, y = m || c != null, S = e.length > 1;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-dock", role: "region", "aria-label": "Permission elevation", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__elevation-head", children: /* @__PURE__ */ s("strong", { children: S ? `Permissions needed (${e.length})` : "Permission needed" }) }),
    S && _.length > 1 ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          disabled: y,
          onClick: () => void b("deny"),
          children: "Deny all"
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: y,
          onClick: () => void b("allow_session"),
          children: "Allow all for conversation"
        }
      )
    ] }) : null,
    /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-items", children: e.map((p) => {
      const A = String(p.elevationId || ""), I = ii(p), k = vg(p), v = c === A || m;
      return /* @__PURE__ */ u("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-item-head", children: [
          p.pack ? /* @__PURE__ */ s("span", { className: "nexus-chat__elevation-pack", children: p.pack }) : null,
          /* @__PURE__ */ s("p", { className: "nexus-chat__elevation-reason", children: p.reason || p.message || "This action needs your approval before the agent can continue." })
        ] }),
        k.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-commands", children: k.map((g) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ s("code", { children: g }) }, g)) }) : null,
        I ? /* @__PURE__ */ u("div", { className: "nexus-chat__error", children: [
          "Complete ",
          p.requiredOnboardingType,
          " onboarding before granting this permission."
        ] }) : /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: v,
              onClick: () => void N(p, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: v,
              onClick: () => void N(p, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: v,
              onClick: () => void N(p, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: v,
              onClick: () => void N(p, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        I ? null : /* @__PURE__ */ u("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ s("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, A || k[0] || p.pack || "elevation");
    }) }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: bg(i) }) : null
  ] });
}
function Gy({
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
function bg(e) {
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
function _g(e) {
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
    const a = _g(r);
    !(a != null && a.elevationId) || n.has(a.elevationId) || (n.add(a.elevationId), t.push(a));
  }
  return t;
}
function Yy(e) {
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
function xg(e) {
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
function Jy(e, t) {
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
const mi = Da("nexus-chat-react");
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
function Ig(e) {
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
function Cg({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: a }) {
  var P;
  const [o, i] = w([]), [l, c] = w("me"), [d, m] = w({ v: 1 }), [f, _] = w([]), [N, b] = w(null), [y, S] = w(null), [p, A] = w(null), [I, k] = w(!1), [v, g] = w(null), D = pe(
    () => [{ kind: "me", id: "me", label: "Me" }, ...o],
    [o]
  ), q = oe(async () => {
    if (n != null && n.send)
      try {
        const T = await n.send("anx.ai-agents.virtual-employees.list", {}), B = pi(T);
        i(
          B.map((z) => {
            if (!z || typeof z != "object") return null;
            const J = z, ce = String(J.id || J._id || J.virtualEmployeeId || "");
            if (!ce) return null;
            const ne = String(J.displayName || J.name || ce);
            return { kind: "agent", id: ce, label: ne };
          }).filter((z) => !!z)
        );
      } catch {
        i([]);
      }
  }, [n]), M = oe(async () => {
    if (n != null && n.send) {
      b(null);
      try {
        const T = await n.send("anx.inference.avatar-assets.list", {}), B = pi(T).map(Ig).filter((J) => !!J), z = a || null;
        _(
          B.filter(
            (J) => J.visibility === "public" && J.validationStatus === "verified" ? !0 : z != null && J.ownerId === z
          )
        );
      } catch (T) {
        b(
          T instanceof Error ? T.message : "Avatar catalog unavailable (commands may not be deployed yet)."
        ), _([]);
      }
    }
  }, [n, a]);
  if (W(() => {
    e && (q(), M());
  }, [e, q, M]), W(() => {
    const T = mi.get(l) || { v: 1 };
    m(kr(T, { v: 1 })), S(null), A(null);
  }, [l]), !e) return null;
  const C = (T) => {
    m((B) => kr(B, { ...T, v: 1 }));
  }, L = async () => {
    if (d.vrmUrl && String(d.vrmUrl).startsWith("blob:")) {
      S("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    if (d.gestureManifestUrl && String(d.gestureManifestUrl).startsWith("blob:")) {
      S("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    k(!0), S(null), A(null);
    const T = { ...d, v: 1 };
    mi.set(l, T);
    const B = qi(T);
    try {
      if (!(n != null && n.send)) {
        A("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const z = await n.send("anx.users.profile.update", {
          profile: B,
          ...B
        });
        if ((z == null ? void 0 : z.ok) === !1) {
          S(z.message || "Profile update failed");
          return;
        }
      } else {
        const z = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: B.presence,
          vrmUrl: B.vrmUrl,
          avatar3dUrl: B.avatar3dUrl,
          publicProfile: B
        });
        if ((z == null ? void 0 : z.ok) === !1) {
          S(z.message || "Agent update failed");
          return;
        }
      }
      A("Saved");
    } catch (z) {
      S(z instanceof Error ? z.message : String(z));
    } finally {
      k(!1);
    }
  }, E = async (T) => {
    if (!(!T || !(n != null && n.send))) {
      g(null), k(!0);
      try {
        const B = await T.arrayBuffer(), z = new Uint8Array(B);
        let J = "";
        for (let Ie = 0; Ie < z.length; Ie += 1) J += String.fromCharCode(z[Ie]);
        const ce = btoa(J), ne = T.name.toLowerCase(), ae = ne.endsWith(".vrma") ? "vrma" : ne.endsWith(".vrm") ? "vrm" : void 0, Z = await n.send("anx.inference.avatar-assets.upload", {
          filename: T.name,
          mimeType: T.type || "application/octet-stream",
          dataBase64: ce,
          visibility: "private",
          license: "owner",
          ...ae ? { kind: ae } : {}
        });
        if ((Z == null ? void 0 : Z.ok) === !1) {
          g(Z.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const we = Z.responseObject || Z.data, ge = we && typeof we.id == "string" ? we.id : null;
        if (ge) {
          const Ie = fi({
            id: ge,
            url: we == null ? void 0 : we.url,
            kind: (we == null ? void 0 : we.kind) || ae,
            validationStatus: (we == null ? void 0 : we.validationStatus) || "pending_admin"
          });
          Ie ? C(Ie) : g("Upload did not return a catalog URL.");
        } else
          g("Upload did not return a catalog asset id.");
        await M();
      } catch (B) {
        g(
          B instanceof Error ? B.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        k(!1);
      }
    }
  }, $ = async (T, B) => {
    if (!(!(n != null && n.send) || !r)) {
      k(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: T,
          validationStatus: B
        }), await M();
      } catch (z) {
        b(z instanceof Error ? z.message : "set-validation failed");
      } finally {
        k(!1);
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
              children: D.map((T) => /* @__PURE__ */ s("option", { value: T.id, children: T.label }, T.id))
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
                const B = T.target.value || null;
                if (B != null && B.startsWith("blob:")) {
                  g("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                C({
                  vrmUrl: B,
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
                const B = T.target.value || null;
                if (B != null && B.startsWith("blob:")) {
                  g("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                C({
                  gestureManifestUrl: B,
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
              checked: ((P = d.settings) == null ? void 0 : P.lip_sync_enabled) !== !1,
              onChange: (T) => C({ settings: { ...d.settings, lip_sync_enabled: T.target.checked } })
            }
          ),
          "Lip-sync enabled"
        ] }),
        /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
          /* @__PURE__ */ s("h4", { children: "Avatar catalog" }),
          N ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: N }) : null,
          /* @__PURE__ */ s(
            "input",
            {
              type: "file",
              accept: ".vrm,.vrma,model/*,*/*",
              disabled: I || !n,
              onChange: (T) => {
                var B;
                return void E(((B = T.target.files) == null ? void 0 : B[0]) || null);
              }
            }
          ),
          v ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: v }) : null,
          /* @__PURE__ */ s("ul", { className: "nexus-chat__asset-list", children: f.map((T) => {
            var B, z;
            return /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !T.url || T.url.startsWith("blob:"),
                  onClick: () => {
                    const J = fi(T);
                    J && C(J);
                  },
                  children: "Use"
                }
              ),
              vh(T) && T.url && !T.url.startsWith("blob:") ? /* @__PURE__ */ s(
                qt,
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
                  ((B = T.details) == null ? void 0 : B.clamav) == null ? "—" : JSON.stringify(T.details.clamav)
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "aiReview: ",
                  ((z = T.details) == null ? void 0 : z.aiReview) == null ? "null" : JSON.stringify(T.details.aiReview)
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
            onClick: () => void L(),
            children: "Save presence"
          }
        ) }),
        y ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: y }) : null,
        p ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: p }) : null
      ]
    }
  ) });
}
function wg({
  conversationId: e,
  title: t,
  store: n = Lt
}) {
  const r = Pr(e, n), a = r.speaking, o = r.autoVoice;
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
const kg = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function Ng(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const gi = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function Sg(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function yi(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return El(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const lc = "anx-chat-session-list:latest-only";
function Ag(e = !1) {
  try {
    const t = localStorage.getItem(lc);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function Tg(e) {
  try {
    localStorage.setItem(lc, e ? "1" : "0");
  } catch {
  }
}
function vi(e) {
  const [t, n] = w("all"), [r, a] = w(""), [o, i] = w(!1), [l, c] = w(!1), [d, m] = w(() => Ag(!1)), [f, _] = w({}), [N, b] = w(null), y = V(null), p = e.identities.filter((C) => !e.hiddenKeys.includes(C.key)).length > 1, A = pe(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), I = (C) => {
    if (!C) return null;
    const L = e.identities.find((E) => E.orgId === C);
    return (L == null ? void 0 : L.label) || null;
  }, k = pe(() => {
    const C = gi.find((L) => L.id === t);
    return C ? `Filter: ${C.label}` : "Filter";
  }, [t]), { rows: v, nestedByParent: g } = pe(() => {
    const C = r.trim().toLowerCase(), { parents: L, children: E } = _m(e.rows), $ = /* @__PURE__ */ new Map();
    for (const T of L) {
      const B = bm(T, e.rows, {
        parentFocused: T.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      B.length && $.set(T.conversationId, B);
    }
    let P = [...L, ...E].filter((T) => dm(T, t)).filter((T) => !C || `${T.title} ${T.summary} ${T.agentName || ""}`.toLowerCase().includes(C) ? !0 : xn(T) ? !1 : ($.get(T.conversationId) || []).some(
      (z) => `${z.title} ${z.summary}`.toLowerCase().includes(C)
    )).sort((T, B) => B.updatedAt - T.updatedAt);
    return d && (P = xm(P, { isActive: (T) => T.id === e.activeRowId })), { rows: P, nestedByParent: $ };
  }, [e.rows, e.activeRowId, t, r, d]), D = () => {
    i(!1), c(!1), b(null);
  };
  W(() => {
    const C = (L) => {
      const E = y.current;
      E && L.target instanceof Node && E.contains(L.target) || (D(), _(($) => Object.values($).some(Boolean) ? {} : $));
    };
    return document.addEventListener("pointerdown", C, !0), () => document.removeEventListener("pointerdown", C, !0);
  }, []);
  const q = () => {
    m((C) => (Tg(!C), !C));
  }, M = (C, L) => {
    L.preventDefault(), L.stopPropagation(), i(!1), c(!1), b({ row: C, x: L.clientX || 0, y: L.clientY || 0 });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__inbox", ref: y, children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ u("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ s("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ s(df, { className: "nexus-chat__session-search-icon", size: 14 }),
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
            title: k,
            "aria-label": k,
            "aria-haspopup": "listbox",
            "aria-expanded": o,
            onClick: (C) => {
              C.stopPropagation(), c(!1), i((L) => !L);
            },
            children: /* @__PURE__ */ s(cf, { size: 14 })
          }
        ),
        o ? /* @__PURE__ */ s("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: gi.map((C) => /* @__PURE__ */ s(
          "li",
          {
            role: "option",
            "aria-selected": t === C.id,
            className: `nexus-chat__session-dropdown-item${t === C.id ? " is-active" : ""}`,
            onClick: (L) => {
              L.stopPropagation(), n(C.id), i(!1);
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
              C.stopPropagation(), i(!1), c((L) => !L);
            },
            children: /* @__PURE__ */ s(uf, { size: 15 })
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
                    var L;
                    C.stopPropagation(), c(!1), (L = e.onNewConversation) == null || L.call(e, "new-agent");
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
                    var L;
                    C.stopPropagation(), c(!1), (L = e.onNewConversation) == null || L.call(e, "new-dm");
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
                    var L;
                    C.stopPropagation(), c(!1), (L = e.onNewConversation) == null || L.call(e, "new-group");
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
      const L = e.hiddenKeys.includes(C.key), E = Cm(C, e.identityStatus), $ = El(E), P = Sg(C);
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${C.orgId ? "" : " nexus-chat__identity-chip--private"}${L ? " is-hidden" : ""}${$ ? " is-error" : ""}`,
          title: yi(C, L, E),
          "aria-label": yi(C, L, E),
          "aria-pressed": !L,
          onClick: (T) => {
            T.stopPropagation(), e.onToggleIdentity(C.key);
          },
          children: P ? /* @__PURE__ */ s(
            qt,
            {
              src: P,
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
            var L;
            C.stopPropagation(), (L = e.onOpenArchived) == null || L.call(e);
          },
          children: [
            /* @__PURE__ */ s(ff, { size: 12 }),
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
            C.stopPropagation(), q();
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
      e.loading && !v.length ? [0, 1, 2, 3].map((C) => /* @__PURE__ */ s("div", { className: "nexus-chat__skeleton" }, C)) : null,
      !e.loading && !v.length ? /* @__PURE__ */ s("p", { className: "nexus-chat__empty", children: "No conversations yet. Start a chat with an agent." }) : null,
      v.map((C) => {
        var z;
        const L = $a(C, e.highlightAgentId), E = vm(C, I(C.orgId)), $ = gm(C, e.activityConnectionStatus || "disconnected"), P = g.get(C.conversationId) || [], T = !!f[C.conversationId], B = P.filter((J) => J.streaming).length;
        return /* @__PURE__ */ u(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === C.id ? " is-active" : ""}${L ? " nexus-chat__session-row--highlight" : ""}${T ? " is-nest-open" : ""}`,
            "aria-current": L ? "true" : void 0,
            onClick: () => e.onOpen(C),
            onContextMenu: (J) => M(C, J),
            children: [
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
                Ma(C, p) ? /* @__PURE__ */ s(
                  qt,
                  {
                    src: Ma(C, p) || "",
                    alt: ((z = C.ownerAttribution) == null ? void 0 : z.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-face", children: C.avatarUrl ? /* @__PURE__ */ s(
                    qt,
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
                      title: ym($),
                      "aria-hidden": "true"
                    }
                  ),
                  C.kind === "agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--ai", children: "AI" }) : C.kind === "group" || C.kind === "room" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--group", children: "G" }) : null
                ] })
              ] }),
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-body", children: [
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-top", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-title", children: C.title }),
                  A.has(C.conversationId) ? /* @__PURE__ */ s(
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
                  C.backgroundSubAgentCompleted && !P.length ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--done",
                      title: "Background subagent finished",
                      children: "Done"
                    }
                  ) : null,
                  C.unreadCount > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-unread", children: C.unreadCount }) : null,
                  /* @__PURE__ */ s(wg, { conversationId: C.conversationId, title: `Voice: ${C.title}` })
                ] }),
                P.length || C.activeSubAgentCount || C.summary || E ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-subtitle", children: [
                  P.length ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${B ? " is-live" : ""}${T ? " is-open" : ""}`,
                      "aria-expanded": T,
                      title: B ? `${B} running · click to ${T ? "collapse" : "expand"}` : `Subagents · click to ${T ? "collapse" : "expand"}`,
                      onClick: (J) => {
                        J.stopPropagation(), _((ce) => ce[C.conversationId] ? {} : { [C.conversationId]: !0 });
                      },
                      children: [
                        B ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: B && B === P.length ? B === 1 ? "1 subagent" : `${B} subagents` : B ? `${B}/${P.length} subagents` : P.length === 1 ? "1 subagent" : `${P.length} subagents` }),
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: T ? "▾" : "▸" })
                      ]
                    }
                  ) : C.activeSubAgentCount ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: C.activeSubAgentCount === 1 ? "1 subagent" : `${C.activeSubAgentCount} subagents` })
                  ] }) : C.summary ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-subtitle-text", children: C.summary }) : null,
                  E && !P.length && !C.activeSubAgentCount ? /* @__PURE__ */ s("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${E.tone}`, children: E.text }) : null
                ] }) : null,
                T && P.length ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest", role: "list", onClick: (J) => J.stopPropagation(), children: P.map((J) => /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${J.id === e.activeRowId ? " is-active" : ""}${J.streaming ? " is-live" : ""}`,
                    title: J.title,
                    onClick: (ce) => {
                      ce.stopPropagation(), e.onOpen(J);
                    },
                    children: [
                      /* @__PURE__ */ s(
                        "span",
                        {
                          className: `nexus-chat__session-nest-dot${J.streaming ? " is-live" : " is-done"}`,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-name", children: J.title }),
                      J.streaming ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-meta", children: "live" }) : J.unreadCount ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-meta is-unread", children: J.unreadCount }) : null
                    ]
                  },
                  J.id
                )) }) : null
              ] }),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__session-kebab",
                  title: "Actions",
                  "aria-label": `Actions for ${C.title}`,
                  onClick: (J) => M(C, J),
                  children: /* @__PURE__ */ s(hf, { size: 14 })
                }
              )
            ]
          },
          C.id
        );
      })
    ] }),
    N ? /* @__PURE__ */ s(
      "div",
      {
        className: "nexus-chat__session-menu-root",
        role: "presentation",
        onClick: () => b(null),
        onContextMenu: (C) => {
          C.preventDefault(), b(null);
        },
        children: /* @__PURE__ */ s(
          "ul",
          {
            className: "nexus-chat__session-context",
            role: "menu",
            style: { top: N.y, left: N.x },
            children: Ng(N.row).map((C) => /* @__PURE__ */ s(
              "li",
              {
                role: "menuitem",
                onClick: (L) => {
                  var E;
                  L.stopPropagation(), b(null), (E = e.onRowAction) == null || E.call(e, C, N.row);
                },
                children: kg[C]
              },
              C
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
function Mg(e, t) {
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
function Eg(e, t, n = "general") {
  if (t !== "agent")
    return [{ id: "people", label: null, contacts: e }];
  const r = e.filter((d) => d.type === "agent"), a = e.filter((d) => d.type === "asset_agent"), o = r.filter((d) => !bi(d)), i = r.filter((d) => bi(d)), l = a.filter((d) => d.relation !== "operator"), c = a.filter((d) => d.relation === "operator");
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
function Rg(e) {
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
function Pg(e) {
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
function Lg(e) {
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
      for (const c of Pg(l))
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
    let _ = r.get(c);
    _ || (_ = [], r.set(c, _), a.set(c, /* @__PURE__ */ new Set()));
    const N = String(f.id || "").trim();
    !N || a.get(c).has(N) || (a.get(c).add(N), _.push(f));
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
function Ug(e) {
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
function wi(e, t) {
  return e !== "agent" ? "Search people…" : t === "assets" ? "Search assets…" : t === "apps" ? "Search app agents…" : "Search agents and assets…";
}
function $g(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : t === "apps" ? "No app agents found" : "No agents found";
}
function Bg(e) {
  return String(e.id || "").trim();
}
function ki(e) {
  const [t, n] = w(""), [r, a] = w(""), [o, i] = w("general"), [l, c] = w(!1);
  W(() => {
    e.open && (n(""), a(""), i("general"), c(!1));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const b = (y) => {
      y.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", b), () => document.removeEventListener("keydown", b);
  }, [e.open, e.onClose]);
  const d = pe(() => {
    if (e.mode === "agent" && o === "apps")
      return Ug(e.apps || []).map((y) => ({
        ...y,
        contacts: _i(y.contacts, t)
      }));
    const b = _i(
      Rg(Mg(e.contacts, e.mode)),
      t
    );
    return Eg(b, e.mode, o);
  }, [e.contacts, e.mode, e.apps, o, t]), m = pe(
    () => d.reduce((b, y) => b + y.contacts.length, 0),
    [d]
  ), f = pe(
    () => new Set((e.resumableContactIds || []).map((b) => String(b || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  if (!e.open) return null;
  const _ = e.mode === "agent", N = (b) => e.onSelect({
    contact: b,
    name: r.trim(),
    forceNew: _ ? !0 : l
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
              onChange: (b) => a(b.target.value)
            }
          )
        ] }) : null,
        _ ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-tabs", role: "tablist", children: [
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
            placeholder: wi(e.mode, o),
            "aria-label": wi(e.mode, o),
            onChange: (b) => n(b.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          d.map((b) => /* @__PURE__ */ u("li", { className: "nexus-chat__picker-group", children: [
            b.label ? /* @__PURE__ */ s("div", { className: "nexus-chat__picker-group-label", children: b.label }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__picker-group-list", children: b.contacts.map((y) => {
              var A;
              const S = Bg(y), p = _ ? (A = e.lastByContactId) == null ? void 0 : A[S] : void 0;
              return /* @__PURE__ */ u("li", { className: "nexus-chat__picker-item", children: [
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": "false",
                    className: "nexus-chat__picker-row",
                    disabled: e.saving,
                    onClick: () => N(y),
                    children: [
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-avatar", children: y.avatarUrl ? /* @__PURE__ */ s(
                        qt,
                        {
                          src: y.avatarUrl,
                          alt: "",
                          fallback: fn(y.name)
                        }
                      ) : fn(y.name) }),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-name", children: y.name }),
                      e.mode === "dm" && f.has(S) ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
                      y.type === "asset_agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Asset" }) : null
                    ]
                  }
                ),
                _ ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-row-actions", children: [
                  p && e.onOpenLast ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__picker-row-action",
                      disabled: e.saving,
                      title: `Open the last conversation (${Ii(p.updatedAt)})`,
                      onClick: () => {
                        var I;
                        return (I = e.onOpenLast) == null ? void 0 : I.call(e, y);
                      },
                      children: [
                        "Open last · ",
                        Ii(p.updatedAt)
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
                      onClick: () => N(y),
                      children: "New Chat"
                    }
                  )
                ] }) : null
              ] }, y.id);
            }) })
          ] }, b.id)),
          m ? null : /* @__PURE__ */ s("li", { className: "nexus-chat__picker-empty", children: $g(e.mode, o) })
        ] })
      ] })
    ] })
  ] });
}
function Ia(e, t) {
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
async function Dg(e, t) {
  const n = (i, l) => e.send(i, l).catch(() => null), [r, a, o] = await Promise.all([
    n("anx.oauth2.grants.list", { limit: 100 }),
    n("anx.oauth2.org.grants.list", { limit: 100 }),
    n("anx.ai-agents.app-installs.list", {})
  ]);
  return Lg({
    grants: [...Ia(r, ["items", "grants"]), ...Ia(a, ["items", "grants"])],
    installs: Ia(o, ["installs"]),
    contacts: t
  });
}
function ts(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function Og(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: ts(t, n) };
  }).filter((t) => t.id);
}
function Fg(e) {
  return (e || []).filter((t) => t && t.type === "asset_agent").map((t) => {
    const n = String(t.assetId || ""), r = String(t.assetAgentKey || "");
    return {
      key: `asset_agent:${n}:${r}`,
      type: "asset_agent",
      id: n,
      assetAgentKey: r,
      label: ts(t, r || n)
    };
  }).filter((t) => t.id && t.assetAgentKey);
}
function jg(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: ts(t, t.id) })).filter((t) => t.id);
}
const Rr = 30 * 24 * 3600, qg = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(Rr), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function Hg(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : Rr;
}
function Wg(e) {
  const [t, n] = w(""), [r, a] = w([]), [o, i] = w([]), [l, c] = w([]), [d, m] = w(String(Rr));
  W(() => {
    e.open && (n(""), a([]), i([]), c([]), m(String(Rr)));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const p = (A) => {
      A.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", p), () => document.removeEventListener("keydown", p);
  }, [e.open, e.onCancel]);
  const f = pe(() => Og(e.contacts), [e.contacts]), _ = pe(() => Fg(e.contacts), [e.contacts]), N = pe(() => jg(e.contacts), [e.contacts]), b = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const y = (p, A, I) => {
    A(p.includes(I) ? p.filter((k) => k !== I) : [...p, I]);
  }, S = () => {
    if (!b) return;
    const p = [
      ...r.map((I) => f.find((k) => k.key === I)).filter((I) => !!I).map((I) => ({ type: "agent", id: I.id, displayName: I.label })),
      ...o.map((I) => _.find((k) => k.key === I)).filter((I) => !!I).map((I) => ({
        type: "asset_agent",
        id: I.id,
        assetAgentKey: I.assetAgentKey,
        displayName: I.label
      }))
    ], A = l.map((I) => N.find((k) => k.key === I)).filter((I) => !!I).map((I) => ({ type: "user", id: I.id, displayName: I.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: p,
      participants: A,
      messageTtlSeconds: Hg(d),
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
                onChange: () => y(r, a, p.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: p.label })
          ] }, p.key)) })
        ] }) : null,
        _.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Asset agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: _.map((p) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: o.includes(p.key),
                onChange: () => y(o, i, p.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: p.label })
          ] }, p.key)) })
        ] }) : null,
        N.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "People" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: N.map((p) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: l.includes(p.key),
                onChange: () => y(l, c, p.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: p.label })
          ] }, p.key)) })
        ] }) : null,
        /* @__PURE__ */ u("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ s("span", { children: "Message retention" }),
          /* @__PURE__ */ s("select", { value: d, onChange: (p) => m(p.target.value), children: qg.map((p) => /* @__PURE__ */ s("option", { value: p.value, children: p.label }, p.value)) })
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
async function zg(e, t, n) {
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
  const { conversationId: r } = await Qt(e, t.id, t, { forceNew: !0 });
  return { conversationId: r, roomId: null };
}
const cc = 25;
async function Vg(e, t) {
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
async function Kg(e) {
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
async function Gg(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const o = await Vg(e, t);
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
async function Yg(e, t) {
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
const Jg = 0.125, Xg = -2, Qg = 3, uc = "anx-chat-text-scale-delta";
function gn(e) {
  return Number.isFinite(e) ? Math.max(Xg, Math.min(Qg, Math.round(e))) : 0;
}
function Zg(e) {
  return 1 + gn(e) * Jg;
}
function ey(e, t = "14px") {
  const n = gn(e);
  return n === 0 ? null : `calc(${t} * ${Zg(n)})`;
}
function ty(e = 0) {
  try {
    const t = localStorage.getItem(uc);
    return t == null ? gn(e) : gn(Number(t));
  } catch {
    return gn(e);
  }
}
function ny(e) {
  try {
    localStorage.setItem(uc, String(gn(e)));
  } catch {
  }
}
function ry(e, t) {
  if (!e) return;
  const n = ey(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function ay(e) {
  var l, c;
  const t = !!((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) != null && c.trim()), n = id({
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
    highlightAgentId: ld(e.highlightAgentId)
  };
}
function Ni({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const a = cd({ runs: e, ledger: t });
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
function sy(e) {
  var r, a, o;
  const t = (a = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && a.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? hd(t, e.contactName) : ((o = e.contactName) == null ? void 0 : o.trim()) || "Nexus Chat",
    avatarUrl: dd((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: ud({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function oy(e) {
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
const Ai = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], iy = {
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
function ly(e) {
  const t = iy[e];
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
    const _ = Math.max(0, Math.min(100, Math.round(m.pct))), N = {
      category: m.category,
      label: ly(m.category),
      pct: _,
      color: Ai[f % Ai.length] || "#aaaaaa",
      offset: a
    };
    return a -= _, N;
  }), i = fd({
    snapshot: t ?? null,
    tokensUsed: e.tokensUsed ?? null,
    maxContextTokens: e.maxContextTokens ?? null
  }), l = i.pct, c = i.label, d = (t == null ? void 0 : t.measured) !== !1 && Array.isArray(t == null ? void 0 : t.categories);
  return { pct: l, tokenLabel: c, slices: o, measured: d };
}
function Ua({ model: e }) {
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
function cy({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, a] = w(!1), [o, i] = w(!1), [l, c] = w(null), d = e == null ? void 0 : e.usage, m = n ?? (e == null ? void 0 : e.conversationId) ?? null, f = !!(m && !(e != null && e.roomId) && (t != null && t.compactConversation)), _ = dc({
    snapshot: d == null ? void 0 : d.contextSnapshot,
    tokensUsed: d == null ? void 0 : d.tokensUsed,
    maxContextTokens: d == null ? void 0 : d.maxContextTokens
  }), N = Oa(d), b = () => {
    !m || !t || (i(!0), c(null), t.compactConversation({ conversationId: m }).catch((y) => c(y instanceof Error ? y.message : "Compact failed")).finally(() => i(!1)));
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__column-meters", children: [
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__meter",
        "data-nexus-context": "",
        "aria-label": `Context ${_.pct == null ? "—" : `${_.pct}%`}`,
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
          /* @__PURE__ */ s(Ua, { model: _ }),
          _.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: _.slices.map((y) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: y.color } }),
              y.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              y.pct,
              "%"
            ] })
          ] }, y.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: _.tokenLabel }),
          N.hasAny ? /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(pn, { usage: d }) }) : null,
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
      /* @__PURE__ */ s("span", { "data-nexus-reasoning": "", children: Ir(a) })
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
        "aria-valuetext": Ir(a),
        "data-nexus-reasoning": "",
        onChange: (i) => {
          const l = r[Number(i.target.value)];
          l && n(l);
        }
      }
    ),
    /* @__PURE__ */ s("div", { className: "nexus-chat__reasoning-stops", children: r.map((i) => /* @__PURE__ */ s("span", { className: i === a ? "is-active" : void 0, children: Ir(i) }, i)) })
  ] });
}
const Ei = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function Ca(e) {
  const t = e.trim();
  if (!t || Ei.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || Ei.test(r) ? null : r;
}
function uy(e) {
  const t = Ca(e.label || "");
  if (t) return t;
  const n = Ca(e.externalModelId || "");
  return n || Ca(e.id || "");
}
function dy(e) {
  const t = Fr(jr(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function hy(e) {
  if (!e) return null;
  const t = {
    name: uy(e),
    author: dy(e),
    price: Za(e),
    intel: es(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function fy(e, t, n) {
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
function my(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function py(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function gy({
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
  modelsError: _ = null,
  chat: N = null,
  conversationId: b = null
}) {
  const [y, S] = w(!1), [p, A] = w(!1), [I, k] = w(null), v = e == null ? void 0 : e.usage, g = b ?? (e == null ? void 0 : e.conversationId) ?? null, D = !!(g && !(e != null && e.roomId) && (N != null && N.compactConversation)), q = () => {
    !g || !N || (A(!0), k(null), N.compactConversation({ conversationId: g }).catch((P) => k(P instanceof Error ? P.message : "Compact failed")).finally(() => A(!1)));
  }, M = dc({
    snapshot: v == null ? void 0 : v.contextSnapshot,
    tokensUsed: v == null ? void 0 : v.tokensUsed,
    maxContextTokens: v == null ? void 0 : v.maxContextTokens
  }), C = t.length ? hy(f ?? null) : null, L = py(M), E = Oa(v), $ = my({
    modelsError: _,
    modelCount: t.length,
    loading: n
  });
  return m === "advanced" ? /* @__PURE__ */ u("details", { className: "nexus-chat__advanced", open: void 0, children: [
    /* @__PURE__ */ s("summary", { children: "Advanced" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__advanced-body", children: [
      c ? d : null,
      /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(
        Mr,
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
      $ ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: _ ? "alert" : void 0, children: $ }) : null,
      C ? /* @__PURE__ */ u("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        C.name ? /* @__PURE__ */ s("strong", { children: C.name }) : null,
        C.author ? /* @__PURE__ */ s("span", { children: C.author }) : null,
        C.price ? /* @__PURE__ */ s("span", { title: "Catalog price", children: C.price }) : null,
        C.intel ? /* @__PURE__ */ s("span", { title: "Intelligence score", children: C.intel }) : null
      ] }) : null,
      L ? /* @__PURE__ */ u("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ s(Ua, { model: M }),
        M.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: M.slices.map((P) => /* @__PURE__ */ u("li", { children: [
          /* @__PURE__ */ u("span", { children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: P.color } }),
            P.label
          ] }),
          /* @__PURE__ */ u("span", { children: [
            P.pct,
            "%"
          ] })
        ] }, P.category)) }) : M.tokenLabel && M.tokenLabel !== "—" ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: M.tokenLabel }) : null
      ] }) : null,
      E.hasAny ? /* @__PURE__ */ s("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ s(pn, { usage: v }) }) : null
    ] })
  ] }) : c ? d ? /* @__PURE__ */ s("div", { className: "nexus-chat__usage", "data-nexus-surface": "nexus-login", children: d }) : null : /* @__PURE__ */ u("div", { className: "nexus-chat__usage", children: [
    /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(Mr, { models: t, value: r, loading: n, onChange: a }) }),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__usage-bars-btn",
        "data-nexus-context": "",
        title: "Context usage and prompt-cache hit rate",
        onClick: () => S(!0),
        children: /* @__PURE__ */ s(pn, { usage: v, compact: !0 })
      }
    ),
    y ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => S(!1), role: "presentation", children: /* @__PURE__ */ u(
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
          /* @__PURE__ */ s(Ua, { model: M }),
          M.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: M.slices.map((P) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: P.color } }),
              P.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              P.pct,
              "%"
            ] })
          ] }, P.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: M.tokenLabel }),
          /* @__PURE__ */ s(pn, { usage: v }),
          D ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: p,
              onClick: q,
              children: p ? "Compacting…" : "Compact"
            }
          ) }) : null,
          I ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: I }) : null
        ]
      }
    ) }) : null
  ] });
}
function yy(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function vy(e) {
  var l, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((d) => d.token && !t.has(d.key)), r = ((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) == null ? void 0 : c.trim()) || "", a = e.status || "active", o = [], i = [];
  return await Promise.all(
    n.map(async (d) => {
      try {
        const m = yy(
          await e.send(d, "anx.communicate.conversations.list", { limit: 50, status: a })
        ), f = cm(m, ["conversations", "items", "rows"]);
        for (const _ of f) {
          if (!_ || typeof _ != "object") continue;
          const N = Ml(_, {
            key: d.key,
            label: d.label,
            logo: Im(d),
            orgId: d.orgId
          });
          N && (r && !Rl([N], r).length || i.push(N));
        }
      } catch (m) {
        o.push(`${d.label}: ${m instanceof Error ? m.message : "Could not load conversations"}`);
      }
    })
  ), { rows: Ll(i), errors: o };
}
function by(e) {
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
function _y(e) {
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
function xy(e) {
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
        const l = xy(_y(o));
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
const Iy = [];
function Cy({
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
  notificationsEnabled: _,
  onToggleNotifications: N,
  onConfigureNotifications: b,
  onHomeOpenUrl: y,
  onHomeOpenWidget: S,
  onHomeActionPerformed: p,
  openFileRequest: A,
  onHomeInstallApp: I,
  onHomeGrant: k,
  features: v,
  collapsed: g,
  className: D,
  layout: q = "app",
  onPostToHost: M,
  onInboxEvent: C,
  locale: L,
  isAdmin: E,
  currentUserId: $,
  identities: P = Iy,
  agentTarget: T = null,
  lockedAgent: B = null,
  highlightAgentId: z = null,
  conversationList: J,
  pageContext: ce = null,
  tools: ne,
  clientTools: ae = null,
  pageTools: Z = null,
  dataAccessTransport: we = "command",
  openQuestion: ge = null,
  activePlan: Ie = null,
  onQuestionAnswered: Fe,
  voiceInterruptPolicy: ie = "skip_current",
  voiceIdleTimeoutMs: mt,
  speakFallback: Q = null,
  chunkingConfig: ye = null,
  onError: Se,
  displayName: He,
  avatarUrl: We,
  fallbackTransport: rt = null,
  nexusUnavailable: Ae = !1,
  nexusLogin: Be = null,
  modelPickerFilter: kt,
  permissionSummary: at = null,
  workingOnLedger: st,
  onChatReady: De,
  grantUrl: lt,
  onOpenVoiceSettings: $t,
  voiceCostMinor: Nt = null,
  voiceCostCurrency: ct = null
}) {
  var Gs, Ys, Js, Xs, Qs, Zs, eo, to, no, ro, ao, so, oo;
  const qe = V(null), K = V(Se), he = V(() => {
  });
  K.current = Se;
  const xe = V(De);
  xe.current = De;
  const ke = V(null), ue = V(""), ve = pe(
    () => Yd(v),
    [
      v == null ? void 0 : v.contacts,
      v == null ? void 0 : v.groups,
      v == null ? void 0 : v.aiGroups,
      v == null ? void 0 : v.userDatabases,
      v == null ? void 0 : v.modelPicker,
      v == null ? void 0 : v.modelPricing,
      v == null ? void 0 : v.publicEdgeBadges,
      v == null ? void 0 : v.agentContextDetails,
      v == null ? void 0 : v.agentApprovals,
      v == null ? void 0 : v.encryptionModes,
      v == null ? void 0 : v.spendLimits,
      v == null ? void 0 : v.calls,
      v == null ? void 0 : v.adminPanels
    ]
  ), Me = V(rt);
  Me.current = rt;
  const ze = V(ne);
  ze.current = ne;
  const Bt = V(ae);
  Bt.current = ae;
  const Et = V(Z);
  Et.current = Z;
  const Ht = V(kt);
  Ht.current = kt;
  const Ee = pe(() => {
    const h = B ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!h) return null;
    const x = We !== void 0 ? We || void 0 : h.avatarUrl;
    return md({
      ...h,
      displayName: He || h.displayName,
      avatarUrl: x
    });
  }, [
    B == null ? void 0 : B.virtualEmployeeId,
    B == null ? void 0 : B.displayName,
    B == null ? void 0 : B.avatarUrl,
    (Gs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Gs.virtualEmployeeId,
    (Ys = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Ys.displayName,
    (Js = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Js.avatarUrl,
    e,
    He,
    We
  ]), re = pe(
    () => ay({
      contacts: ve.contacts,
      groups: ve.groups,
      lockedAgent: Ee,
      conversationList: J,
      highlightAgentId: z
    }),
    [ve.contacts, ve.groups, Ee, J, z]
  ), Re = V({}), Wt = V({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), j = pe(() => {
    var R, Y;
    if (e) return e;
    const h = n || (t == null ? void 0 : t.client);
    if (!h)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const x = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (O) => {
        var te, le, Ne, $e;
        (le = (te = t == null ? void 0 : t.hooks) == null ? void 0 : te.onScaRequired) == null || le.call(te, O), ($e = (Ne = Re.current).onScaRequired) == null || $e.call(Ne, O);
      },
      onDataAccessApproval: (O) => {
        var te, le, Ne, $e;
        (le = (te = t == null ? void 0 : t.hooks) == null ? void 0 : te.onDataAccessApproval) == null || le.call(te, O), ($e = (Ne = Re.current).onDataAccessApproval) == null || $e.call(Ne, O);
      },
      onPermissionElevationRequired: (O) => {
        var te, le, Ne, $e;
        (le = (te = t == null ? void 0 : t.hooks) == null ? void 0 : te.onPermissionElevationRequired) == null || le.call(te, O), ($e = (Ne = Re.current).onPermissionElevationRequired) == null || $e.call(Ne, O);
      },
      onClientToolRequest: async (O) => {
        var te, le, Ne, $e;
        await ((le = (te = t == null ? void 0 : t.hooks) == null ? void 0 : te.onClientToolRequest) == null ? void 0 : le.call(te, O)), await (($e = (Ne = Re.current).onClientToolRequest) == null ? void 0 : $e.call(Ne, O));
      },
      onPendingPause: (O) => {
        var te, le, Ne, $e;
        (le = (te = t == null ? void 0 : t.hooks) == null ? void 0 : te.onPendingPause) == null || le.call(te, O), ($e = (Ne = Re.current).onPendingPause) == null || $e.call(Ne, O);
      },
      onModeChanged: (O) => {
        var te, le, Ne, $e;
        (le = (te = t == null ? void 0 : t.hooks) == null ? void 0 : te.onModeChanged) == null || le.call(te, O), ($e = (Ne = Re.current).onModeChanged) == null || $e.call(Ne, O);
      },
      onError: (O) => {
        var $e, hn, mr;
        (hn = ($e = t == null ? void 0 : t.hooks) == null ? void 0 : $e.onError) == null || hn.call($e, O);
        const te = oy(O), le = Wt.current, Ne = kd({
          current: le.sessionError,
          message: te.message,
          code: te.code,
          presence: le.presence,
          nexusReplyDelivered: le.nexusReplyDelivered
        });
        le.sessionError = Ne, he.current(Ne), (mr = K.current) == null || mr.call(K, te);
      }
    };
    return pd({
      ...t,
      client: h,
      hooks: x,
      features: { ...t == null ? void 0 : t.features, ...Jd(ve) },
      lockedAgent: Ee ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: rt,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (R = ze.current) != null && R.length ? ze.current : t == null ? void 0 : t.tools,
      clientTools: (Y = Bt.current) != null && Y.length ? Bt.current : t == null ? void 0 : t.clientTools,
      pageTools: Et.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, ve, Ee, rt]);
  W(() => {
    j.setHostPageContext(ce ?? null);
  }, [j, ce]), W(() => {
    var h;
    (h = xe.current) == null || h.call(xe, j);
  }, [j]), W(() => {
    gh(j, Et.current ?? null);
  }, [j, Z]), W(() => {
    mh(j, ze.current);
  }, [j, ne]), W(() => {
    ph(j, Bt.current);
  }, [j, ae]);
  const ee = n || (t == null ? void 0 : t.client), St = V(j);
  St.current = j;
  const Dt = V(ee);
  Dt.current = ee;
  const pt = V(null), [Rt, _t] = w(gd());
  W(() => {
    if (!ee || !T) return;
    let h = !1;
    return yd(ee).resolve(T).then((R) => {
      h || _t((Y) => vd(Y, R.data));
    }).catch((R) => {
      const Y = R && typeof R == "object" && "code" in R ? String(R.code) : "", O = R && typeof R == "object" && "httpStatus" in R ? Number(R.httpStatus) : void 0, te = R && typeof R == "object" && "switchOffer" in R ? R.switchOffer : null;
      h || _t((le) => bd(le, { httpStatus: O, code: Y, switchOffer: te }));
    }), () => {
      h = !0;
    };
  }, [ee, T]);
  const { state: me, panel: H } = Qd(j), U = me.pendingPause ?? null, [G, X] = w("none"), [be, _e] = w(!1), [Oe, Je] = w(!1), [ut, dt] = w(!1), [At, Ze] = w(!1), [ht, Xe] = w(!1), [ln, xt] = w(null), [Tt, en] = w(null), [cn, In] = w([]), [ns, Cn] = w([]), [On, Fn] = w(null), [F, se] = w("chat"), [Ce, Pe] = w(!1), [Ve, It] = w(L || "en"), [Qe, zt] = w(r), [mc, rs] = w([]), [as, Ct] = w(null), [jn, wn] = w([]), [ss, qn] = w(!1), [Hn, os] = w([]), [un, kn] = w(null), [Ke, is] = w(null), [Nn, ls] = w(!1), [Wn, pc] = w(() => ty(0)), [Vt, qr] = w("background"), [gc, cs] = w(!1), [Ge, Hr] = w([]), us = V([]);
  us.current = Ge;
  const [Wr, zn] = w(null), [yc, zr] = w(null), [vc, Vn] = w([]), [Sn, Vr] = w(!1), [ot, Kt] = w(null);
  W(() => {
    if (!ot || Ge.some((x) => x.id === ot)) return;
    const h = Ge.find((x) => x.modelRef === ot);
    h && Kt(h.id);
  }, [Ge, ot]);
  const [ds, Kn] = w("xhigh"), [hs, fs] = w([]), [ms, Gn] = w(null), [bc, Yn] = w(null), [_c, ps] = w(!1), [xc, Jn] = w(null), [Ic, Kr] = w(!1), [Cc, gs] = w(!1), [Xn, Gr] = w(!1), [An, dn] = w(!1), [Pt, ys] = w(null), [vs, wc] = w(!0), [Qn, Zn] = w(null), [er, tr] = w(null), [bs, Tn] = w([]), [_s, kc] = w(
    null
  ), [Mn, xs] = w(null);
  he.current = xs;
  const Is = oe((h) => {
    if (ke.current = h, !h || !ue.current) return;
    const x = ue.current;
    ue.current = "", h(x);
  }, []), Cs = oe((h) => {
    const x = ke.current;
    if (x) {
      x(h);
      return;
    }
    ue.current = Xi(ue.current, h);
  }, []), tn = (H == null ? void 0 : H.contactId) || me.selectedAgentId, Ot = pe(() => {
    const h = Pl(jn, me.contacts);
    return re.conversationList !== "drawer" || !Ee ? h : Rl(h, Ee.virtualEmployeeId);
  }, [jn, me.contacts, re.conversationList, Ee]), je = Ot.find((h) => h.id === un) || null, ws = pe(() => {
    var O;
    const h = /* @__PURE__ */ new Set(), x = (O = H == null ? void 0 : H.turns) != null && O.length ? H.turns : me.turns;
    for (const te of x)
      for (const le of te.toolEvents || [])
        if (le.status === "needs_approval") {
          const Ne = String(te.conversationId || "");
          Ne && h.add(Ne);
        }
    const R = (H == null ? void 0 : H.conversationId) || me.conversationId || "";
    return h.size || !R ? Array.from(h) : x.some(
      (te) => (te.toolEvents || []).some((le) => le.status === "needs_approval")
    ) ? [R] : [];
  }, [H == null ? void 0 : H.turns, H == null ? void 0 : H.conversationId, me.turns, me.conversationId]), nr = Pn(me.contacts, tn || (je == null ? void 0 : je.contactId) || "") || null, Le = nr || (je ? {
    id: je.contactId || je.conversationId,
    name: je.title,
    type: je.kind === "agent" ? "agent" : je.kind === "human" ? "user" : "group",
    avatarUrl: je.avatarUrl,
    agentId: je.kind === "agent" ? je.contactId : null
  } : null), ks = Pn(me.contacts, On || "") || null, de = (H == null ? void 0 : H.conversationId) || me.conversationId, Yr = ve.homeDashboard !== !1 && q !== "column", Nc = Yr && !g && (be || !de && !Ke), Jr = V(null), Sc = pe(() => d || (t != null && t.cacheAdapter ? yo(t.cacheAdapter) : (Jr.current || (Jr.current = yo(new _d())), Jr.current)), [d, t == null ? void 0 : t.cacheAdapter]), ft = pe(() => P.find((h) => h.key === (je == null ? void 0 : je.identityKey)) || P.find((h) => h.token) || null, [P, je == null ? void 0 : je.identityKey]), nn = pe(
    () => {
      const h = (ft == null ? void 0 : ft.userId) || $ || void 0, x = (ft == null ? void 0 : ft.orgId) || void 0;
      return {
        key: `${h || "anon"}:${x || "personal"}`,
        userId: h,
        orgId: x,
        locale: Ve
      };
    },
    [ft, $, Ve]
  ), Ac = pe(() => {
    const h = P.filter((x) => !!x.token).map((x) => ({
      key: x.key,
      label: x.label,
      userId: x.userId,
      orgId: x.orgId ?? void 0,
      role: x.role ?? void 0,
      kind: x.orgId ? "org" : "private"
    }));
    return h.length ? h : [
      {
        key: nn.key,
        label: nn.orgId ? "Organisation" : "Private",
        userId: nn.userId,
        orgId: nn.orgId,
        kind: nn.orgId ? "org" : "private"
      }
    ];
  }, [P, nn]), Tc = oe(
    async (h, x, R) => {
      const Y = ee;
      if (!Y) throw new Error("The chat client is not connected");
      const O = P.find((te) => te.key === h);
      return O && Y.updateAuth && Y.updateAuth({
        identity: {
          token: O.token,
          userId: O.userId,
          orgId: O.orgId,
          role: O.role,
          deviceId: O.deviceId
        }
      }), Y.send(x, R);
    },
    [ee, P]
  ), Mc = pe(() => {
    const h = ee;
    return {
      async send(x, R, Y) {
        if (!h) throw new Error("The chat client is not connected");
        return ft && h.updateAuth && h.updateAuth({
          identity: {
            token: ft.token,
            userId: ft.userId,
            orgId: ft.orgId,
            role: ft.role,
            deviceId: ft.deviceId
          }
        }), h.send(x, R, Y);
      }
    };
  }, [ee, ft]), Ns = (((Xs = H == null ? void 0 : H.usage) == null ? void 0 : Xs.displayCostMinor) ?? ((Qs = H == null ? void 0 : H.usage) == null ? void 0 : Qs.costCents) ?? 0) + (Nt ?? 0), Ss = Ns > 0 ? Fl(
    Ns,
    ((Zs = H == null ? void 0 : H.usage) == null ? void 0 : Zs.displayCurrency) ?? ct ?? null
  ) : null, rr = Pr(de), ar = rr.autoVoice, As = pe(() => {
    const h = de || "", x = h && Ot.find((R) => R.conversationId === h) || (je && (!h || je.conversationId === h) ? je : null);
    return x != null && x.ownerAttribution ? Ma(x, !1) : null;
  }, [je, de, Ot]), wt = me.history, Ts = oe(() => {
    j.loadOlderHistory({ conversationId: de || void 0 });
  }, [j, de]), En = pe(() => {
    if (!Ke) return null;
    const h = !!Ke.contactId;
    return {
      id: Ke.contactId || Ke.conversationId || "",
      name: Ke.title,
      type: Ke.roomId ? "group" : h ? "agent" : "user",
      avatarUrl: Ke.avatarUrl,
      agentId: null
    };
  }, [Ke]), Xr = pe(() => {
    if (!Ke) return !1;
    const h = (H == null ? void 0 : H.conversationId) || me.conversationId || "", x = (H == null ? void 0 : H.roomId) || "";
    return !h && !x ? !1 : !!(Ke.conversationId && Ke.conversationId === h || Ke.roomId && Ke.roomId === x);
  }, [H == null ? void 0 : H.conversationId, H == null ? void 0 : H.roomId, Ke, me.conversationId]), rn = Xr ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...En, avatarUrl: (En == null ? void 0 : En.avatarUrl) || (Le == null ? void 0 : Le.avatarUrl) || null }
  ) : Le || En;
  W(() => {
    if (!Ke) return;
    const h = (H == null ? void 0 : H.conversationId) || me.conversationId || "", x = (H == null ? void 0 : H.roomId) || "";
    !h && !x || Xr || Ke.roomId && !h || Ke.conversationId && !x || is(null);
  }, [H == null ? void 0 : H.conversationId, H == null ? void 0 : H.roomId, Xr, Ke, me.conversationId]);
  const Ms = pe(() => {
    var h;
    return un || (de ? ((h = Ot.find((x) => x.conversationId === de)) == null ? void 0 : h.id) ?? null : null);
  }, [un, de, Ot]), et = sy({
    lockedAgent: Ee,
    contactName: He || (rn == null ? void 0 : rn.name),
    contactSelected: !!rn,
    serverAvatarUrl: rn == null ? void 0 : rn.avatarUrl,
    hostAvatarUrl: We,
    fallback: Ae
  }), Gt = pe(() => {
    const h = Ge.find((x) => x.id === ot);
    return h ? xd(
      h.externalModelId || h.id,
      h.category,
      h.capabilities
    ) ?? [] : null;
  }, [Ge, ot]), sr = pe(
    () => Id((H == null ? void 0 : H.turns) || me.turns),
    [H == null ? void 0 : H.turns, me.turns]
  ), or = pe(
    () => at ? Hi(at) : null,
    [at]
  ), ir = pe(
    () => Gt && !Gt.length ? null : ll(ds, Gt),
    [ds, Gt]
  ), Es = pe(
    () => zp(ot, Ge),
    [ot, Ge]
  ), Qr = !!(H != null && H.streaming || me.streaming), Rs = V(null);
  Rs.current = de ?? null;
  const Ps = V(null);
  W(() => {
    let h = j.getState().streaming;
    return j.subscribe(() => {
      const x = j.getState();
      h && !x.streaming && (Ps.current = {
        conversationId: x.conversationId ?? null,
        at: Date.now()
      }), h = x.streaming;
    });
  }, [j]);
  const Ec = oe(
    (h) => {
      var lo, co;
      const x = (h == null ? void 0 : h.data) || {}, R = typeof x.conversationId == "string" ? x.conversationId : "";
      if (!R) return;
      const Y = typeof x.unreadDelta == "number" ? x.unreadDelta : 0, O = typeof x.kind == "string" ? x.kind : "", te = !!Y || O === "message" || O === "new_message", le = St.current.getState(), Ne = le.turns[le.turns.length - 1], $e = !!(Ne && Ne.role === "assistant" && (Ne.text || "").trim()), hn = Ps.current, mr = $e && (le.streaming || !!(hn && hn.conversationId === R && Date.now() - hn.at < 1e4));
      if (typeof x.generationInProgress == "boolean" || O === "generation") {
        const sn = x.generationInProgress === !0;
        if (wn(
          (on) => on.map(
            (Rn) => Rn.conversationId === R ? { ...Rn, streaming: sn, updatedAt: Date.now() } : Rn
          )
        ), !te) {
          sn || (lo = pt.current) == null || lo.call(pt), C == null || C(h);
          return;
        }
      }
      if (!te) return;
      const io = typeof x.preview == "string" ? x.preview : "";
      wn(
        (sn) => sn.map(
          (on) => on.conversationId === R ? {
            ...on,
            unreadCount: Math.max(0, (on.unreadCount || 0) + (Y || 0)),
            ...io ? { summary: io } : {},
            updatedAt: Date.now()
          } : on
        )
      );
      const Hc = Rs.current === R, Wc = typeof document > "u" || document.visibilityState === "visible";
      if (Hc && Wc) {
        const sn = typeof x.messageId == "string" ? x.messageId : null;
        !(sn ? St.current.getState().turns.some((Rn) => Rn.id === sn) : !1) && !mr && Pi({
          chat: St.current,
          client: Dt.current,
          conversationId: R,
          expectsContent: !0
        });
      } else
        (co = pt.current) == null || co.call(pt);
      C == null || C(h);
    },
    [j, ee, C]
  ), Ue = Zd({
    chat: j,
    client: ee,
    conversationId: de,
    contactId: tn,
    contactStatus: nr == null ? void 0 : nr.contactStatus,
    streaming: Qr,
    nexusUnavailable: Ae,
    fallbackTransport: rt,
    onInboxEvent: Ec
  });
  Wt.current = {
    presence: Ue.presence,
    nexusReplyDelivered: Ue.nexusReplyDelivered,
    sessionError: Mn
  }, W(() => {
    Ue.presence !== "online" && !Ue.nexusReplyDelivered || xs((h) => h && Cd(h) ? null : h);
  }, [Ue.nexusReplyDelivered, Ue.presence]);
  const an = oe(
    (h) => {
      kc(h), M == null || M({
        type: "scaRequired",
        authRequestId: h.authRequestId,
        command: h.command
      });
    },
    [M]
  );
  W(() => {
    Re.current.onScaRequired = an, Re.current.onDataAccessApproval = (h) => {
      const x = Li(h);
      x && tr(x);
    }, Re.current.onPermissionElevationRequired = (h) => {
      Tn(
        (x) => hi(
          x,
          di([h], {
            conversationId: de,
            callId: (h == null ? void 0 : h.callId) ?? null
          })[0] ?? h
        )
      );
    }, Re.current.onClientToolRequest = async (h) => {
      Zn(h);
    };
  }, [an, de]), W(() => {
    Tn([]);
  }, [de]), W(() => {
    if (!et.mountGrants || !(ee != null && ee.send) || !de) return;
    let h = !1;
    return (async () => {
      try {
        const [x, R] = await Promise.all([
          ee.send("anx.ai-agents.elevations.list", {
            conversationId: de,
            status: ["pending"]
          }),
          ee.send("anx.communicate.conversations.get", { conversationId: de }).catch(() => null)
        ]);
        if (h) return;
        const Y = ic(xg(x)), O = R && typeof R == "object" ? R.responseObject ?? R.data ?? R : null, te = O && typeof O == "object" ? (() => {
          const le = O, Ne = typeof le.pendingClientToolCallId == "string" ? le.pendingClientToolCallId : "", $e = le.pendingPause && typeof le.pendingPause.callId == "string" ? le.pendingPause.callId : "";
          return Ne || $e;
        })() : "";
        Tn(
          di(Y, {
            conversationId: de,
            callId: te || null
          })
        );
      } catch {
      }
    })(), () => {
      h = !0;
    };
  }, [et.mountGrants, ee, de]), W(() => {
    if (!(t != null && t.hooks)) return;
    const h = t.hooks, x = { ...h };
    return h.onScaRequired = (R) => {
      var Y;
      (Y = x.onScaRequired) == null || Y.call(x, R), an(R);
    }, h.onDataAccessApproval = (R) => {
      var O;
      (O = x.onDataAccessApproval) == null || O.call(x, R);
      const Y = Li(R);
      Y && tr(Y);
    }, h.onPermissionElevationRequired = (R) => {
      var Y;
      (Y = x.onPermissionElevationRequired) == null || Y.call(x, R), Tn((O) => hi(O, R));
    }, h.onClientToolRequest = async (R) => {
      var Y;
      await ((Y = x.onClientToolRequest) == null ? void 0 : Y.call(x, R)), Zn(R);
    }, () => {
      Object.assign(h, x);
    };
  }, [t, an]), W(() => {
    qe.current && Qe && Vi(qe.current, Qe);
  }, [Qe]), W(() => {
    ry(qe.current, Wn);
  }, [Wn]);
  const Ls = oe(() => {
    de && Lt.setAutoVoice(de, !ar);
  }, [de, ar]), Us = oe((h) => {
    pc((x) => {
      const R = Math.max(-2, Math.min(3, h));
      return R === x ? x : (ny(R), R);
    });
  }, []), it = oe(async () => {
    if (!re.showConversationList) return;
    const h = re.conversationList === "drawer" ? Ee : null;
    Ct(null);
    const x = !!(P.length && ee);
    try {
      await j.loadContacts();
    } catch (R) {
      if (Ct(R instanceof Error ? R.message : "Could not load contacts"), !x) return;
    }
    if (x) {
      qn(!0);
      try {
        const R = await vy({
          identities: P,
          hiddenKeys: Hn,
          lockedAgent: h,
          status: Nn ? "archived" : "active",
          send: by(ee)
        });
        wn(R.rows), R.errors.length && !R.rows.length ? Ct(R.errors.join(" ")) : R.errors.length && Ct(R.errors[0]);
      } catch (R) {
        Ct(R instanceof Error ? R.message : "Could not load conversations");
      } finally {
        qn(!1);
      }
      return;
    }
    qn(!0);
    try {
      try {
        const R = await j.listConversations({
          status: Nn ? "archived" : "active",
          limit: 100
        });
        rs(h ? mo(R, h) : R), wn(
          Sm(
            h ? mo(R, h) : R,
            j.getState().contacts
          )
        );
      } catch (R) {
        rs([]), wn([]), Ct(R instanceof Error ? R.message : "Could not load conversations");
      }
    } finally {
      qn(!1);
    }
  }, [j, re.showConversationList, re.conversationList, ee, P, Hn, Ee == null ? void 0 : Ee.virtualEmployeeId, Nn]);
  pt.current = it, W(() => {
    re.conversationList === "drawer" && !An || it();
  }, [it, re.conversationList, An]), W(() => {
    !re.showContactsTab && re.showRoomsTab && X("rooms"), !re.showContactsTab && !re.showRoomsTab && X("none");
  }, [re.showContactsTab, re.showRoomsTab]);
  const lr = oe(
    async (h) => {
      if (_e(!1), Ee && !$a(
        {
          virtualEmployeeId: h.virtualEmployeeId,
          agentId: h.agentId,
          contactId: h.contactId,
          id: h.contactId
        },
        Ee.virtualEmployeeId
      ))
        return;
      re.showConversationDrawer && dn(!1);
      const x = P.find((le) => le.key === h.identityKey), R = ee;
      x && (R != null && R.updateAuth) && R.updateAuth({
        identity: {
          token: x.token,
          userId: x.userId,
          orgId: x.orgId,
          role: x.role,
          deviceId: x.deviceId
        }
      }), kn(h.id), re.showConversationDrawer && dn(!1);
      const Y = wm(
        h,
        (le) => Pn(j.getState().contacts, le)
      );
      is({
        title: h.title,
        avatarUrl: h.avatarUrl,
        contactId: Y ?? h.contactId ?? null,
        conversationId: h.conversationId || null,
        roomId: h.roomId
      });
      const O = h.lastModelId ?? null, te = O ? Ge.find((le) => le.id === O || le.modelRef === O) : null;
      if (Kt((te == null ? void 0 : te.id) ?? O), h.roomId && !h.conversationId) {
        j.rehydrateTurns([], { roomId: h.roomId, detachStream: !0 });
        try {
          await j.streamInit({ roomId: h.roomId });
        } catch (le) {
          Ct(le instanceof Error ? le.message : "Could not open the room");
        }
        return;
      }
      if (!(!h.conversationId || !ee))
        try {
          await Pi({
            chat: j,
            client: ee,
            conversationId: h.conversationId,
            expectsContent: h.messageCount > 0 || !!h.summary
          }), await j.streamInit({ conversationId: h.conversationId, contactId: Y });
        } catch (le) {
          Ct(le instanceof Error ? le.message : "Could not open conversation");
        }
    },
    [j, re.showConversationDrawer, ee, P, Ee, Ge]
  ), Rc = oe(
    async (h, x) => {
      const R = Ot.find((Y) => Y.conversationId === h);
      if (R) {
        await lr(R);
        return;
      }
      _e(!1);
      try {
        await j.loadThreadHistory(h, { limit: 50 }), await j.streamInit({ conversationId: h, contactId: x }), j.observeSubAgents({ conversationId: h });
      } catch (Y) {
        Ct(Y instanceof Error ? Y.message : "Could not open conversation");
      }
    },
    [Ot, lr, j]
  ), cr = oe(
    async (h, x) => {
      const R = await j.resetConversation(h, x || void 0);
      j.rehydrateTurns([], { conversationId: R.conversationId, detachStream: !0 }), await j.streamInit({ conversationId: R.conversationId, contactId: h.id }), j.observeSubAgents({ conversationId: R.conversationId });
    },
    [j]
  ), $s = oe(
    async (h, x) => {
      Ct(null);
      const R = ee, Y = P.find((O) => O.key === x.identityKey);
      Y && (R != null && R.updateAuth) && R.updateAuth({
        identity: {
          token: Y.token,
          userId: Y.userId,
          orgId: Y.orgId,
          role: Y.role,
          deviceId: Y.deviceId
        }
      });
      try {
        if (h === "rename") {
          const te = (window.prompt("Rename conversation", x.title) || "").trim();
          if (!te || te === x.title) return;
          x.kind === "group" || x.kind === "room" ? await j.updateRoom({ roomId: x.conversationId, name: te }) : ee && await ee.send("anx.communicate.conversations.update", {
            conversationId: x.conversationId,
            title: te
          });
        } else if (h === "archive")
          await j.archiveConversation(x.conversationId);
        else if (h === "delete")
          await j.deleteConversation(x.conversationId);
        else if (h === "reset") {
          const O = Pn(j.getState().contacts, x.contactId || "");
          O && await cr(O, x.conversationId);
        } else h === "leave_group" && await j.leaveRoom({ roomId: x.conversationId, action: "leave" });
        await it();
      } catch (O) {
        Ct(O instanceof Error ? O.message : "The action failed");
      }
    },
    [j, ee, P, it, cr]
  ), Bs = oe(
    (h) => {
      if (xt(null), en(null), h === "new-group") {
        if (!re.showRoomsTab) return;
        Ze(!0);
        return;
      }
      if (re.showContactsTab) {
        if (h === "new-agent") {
          Je(!0);
          return;
        }
        dt(!0), Kg(j).then(In).catch(() => In([]));
      }
    },
    [j, re.showContactsTab, re.showRoomsTab]
  ), Pc = oe(
    async (h) => {
      Xe(!0), xt(null);
      try {
        await zg(j, h.contact, { title: h.name }), Je(!1), kn(null), await it();
      } catch (x) {
        xt(x instanceof Error ? x.message : "Could not start the conversation");
      } finally {
        Xe(!1);
      }
    },
    [j, it]
  ), Ds = V(me.contacts);
  Ds.current = me.contacts, W(() => {
    if (!Oe || !ee) return;
    let h = !1;
    return Dg(ee, Ds.current).then((x) => {
      h || Cn(x);
    }).catch(() => {
      h || Cn([]);
    }), () => {
      h = !0;
    };
  }, [Oe, ee]);
  const Lc = pe(() => {
    const h = {};
    for (const x of jn) {
      const R = String(x.contactId || "").trim();
      if (!R || !x.conversationId) continue;
      const Y = h[R];
      (!Y || x.updatedAt > Y.updatedAt) && (h[R] = { conversationId: x.conversationId, updatedAt: x.updatedAt });
    }
    return h;
  }, [jn]), Uc = oe(
    async (h) => {
      Xe(!0), xt(null);
      try {
        await Qt(j, h.id, h, { forceNew: !1 }), Je(!1), kn(null), await it();
      } catch (x) {
        xt(x instanceof Error ? x.message : "Could not open the conversation");
      } finally {
        Xe(!1);
      }
    },
    [j, it]
  ), $c = oe(
    async (h) => {
      Xe(!0), xt(null);
      try {
        await Gg(j, h.contact, {
          title: h.name,
          forceNew: h.forceNew
        }), dt(!1), kn(null), await it();
      } catch (x) {
        xt(x instanceof Error ? x.message : "Could not start the direct message");
      } finally {
        Xe(!1);
      }
    },
    [j, it]
  ), Bc = oe(
    async (h) => {
      Xe(!0), xt(null);
      try {
        const { roomId: x, inviteCode: R } = await Yg(j, h);
        kn(null), await it(), R ? en({ token: R, expiresAt: "" }) : Ze(!1);
      } catch (x) {
        xt(x instanceof Error ? x.message : "Could not create the room");
      } finally {
        Xe(!1);
      }
    },
    [j, it]
  );
  W(() => {
    const h = window.localStorage, x = Io(h);
    x != null && Gr(x), ys(Wh(h));
    let R = !1;
    return Xh().then((Y) => {
      R || wc(Y);
    }), () => {
      R = !0;
    };
  }, []), W(() => {
    const h = !!(de || tn || un), x = window.matchMedia("(max-width: 720px)").matches;
    qh({
      stored: Io(window.localStorage),
      narrow: x,
      threadOpen: h
    }) === !0 && Gr(!0);
  }, [tn, un, de]), W(() => {
    if (Ae) {
      Hr([]), zn(null), zr(null), Vn([]), Vr(!1);
      return;
    }
    let h = !1;
    Vr(!0), zn(null);
    const x = (Le == null ? void 0 : Le.virtualEmployeeId) || void 0;
    return (ee ? Wp(ee, { employeeId: x }) : j.listAvailableModels().then(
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
      if (h) return;
      const O = Ht.current, te = O ? Y.filter(O) : Y;
      Hr(te), zn(null), zr(((Ne = Y.defaultModelId) == null ? void 0 : Ne.trim()) || null);
    }).catch((Y) => {
      if (!h) {
        Hr([]), zr(null);
        const O = Y instanceof Error ? Y.message.trim() : "";
        zn(O || "Models could not be loaded.");
      }
    }).finally(() => {
      h || Vr(!1);
    }), () => {
      h = !0;
    };
  }, [j, ee, Le == null ? void 0 : Le.virtualEmployeeId, Ae]), W(() => {
    if (!ee || Ae) {
      Vn([]);
      return;
    }
    let h = !1;
    return Fi(ee, "stt").then((x) => {
      h || Vn(
        x.map((R) => {
          var Y;
          return {
            id: R.id,
            label: R.displayName,
            externalModelId: R.externalModelId || void 0,
            capabilities: (Y = R.capabilities) != null && Y.length ? R.capabilities : ["stt"],
            category: "stt",
            modalityTransport: R.modalityTransport
          };
        })
      );
    }).catch((x) => {
      console.warn("anx.chat.stt models failed", x instanceof Error ? x.message : x), h || Vn([]);
    }), () => {
      h = !0;
    };
  }, [ee, Ae]), W(() => {
    Ae || j.observeSubAgents({ conversationId: de || null });
  }, [j, de, Ae]);
  const Zr = oe(async () => {
    var h, x, R, Y;
    if (!(ee != null && ee.send) || !de) {
      Yn(null);
      return;
    }
    ps(!0), Jn(null);
    try {
      const O = await ee.send("anx.workspace.list", {
        conversationId: de
      });
      if ((O == null ? void 0 : O.ok) === !1) {
        Jn(O.message || "Failed to list workspace"), Yn(null);
        return;
      }
      const te = ((h = O == null ? void 0 : O.data) == null ? void 0 : h.items) || ((x = O == null ? void 0 : O.data) == null ? void 0 : x.workspaces) || ((R = O == null ? void 0 : O.responseObject) == null ? void 0 : R.items) || ((Y = O == null ? void 0 : O.responseObject) == null ? void 0 : Y.workspaces) || [];
      Yn(Array.isArray(te) && te[0] ? te[0] : null);
    } catch (O) {
      Jn(O instanceof Error ? O.message : String(O)), Yn(null);
    } finally {
      ps(!1);
    }
  }, [ee, de]);
  W(() => {
    Zr();
  }, [Zr]), W(() => {
    if (!M) return;
    const h = me.contacts.reduce((x, R) => x + (R.unreadCount || 0), 0);
    M({ type: "unread", count: h });
  }, [M, me.contacts]), W(() => {
    if (!M) return;
    let h = null;
    return h = Ji({
      postToHost: M,
      onFromHost: (x) => {
        var R, Y;
        if (x.type === "theme" && zt(x.theme), x.type === "locale" && It(x.locale), x.type === "route" && (se(x.route === "scene" ? "scene" : "chat"), x.route === "scene" && Pe(!0)), x.type === "appRoute" && j.setAppRouteContext(x.context), x.type === "wakeUnlock" && ((R = j.setWakeUnlocked) == null || R.call(j, x.unlocked)), x.type === "openContact" && x.contactId) {
          if (Ee && x.contactId !== Ee.virtualEmployeeId) return;
          Qt(j, x.contactId).then((O) => {
            const te = O.lastModelId ?? null, le = te ? us.current.find((Ne) => Ne.id === te || Ne.modelRef === te) : null;
            Kt((le == null ? void 0 : le.id) ?? te);
          });
        }
        if (x.type === "prefillComposer") {
          const O = (Y = x.contactId) == null ? void 0 : Y.trim(), te = Ee && O && O !== Ee.virtualEmployeeId ? { ...x, contactId: void 0 } : x;
          fh({
            chat: j,
            message: te,
            ensureChatRoute: () => se("chat"),
            applyDraft: Cs
          });
        }
      }
    }), () => h == null ? void 0 : h.dispose();
  }, [Cs, j, Ee, M]);
  const Yt = oe((h) => {
    const x = `${h.id}:${h.name}`;
    fs((R) => R.some((Y) => Y.tabId === x) ? R : [...R, { ...h, tabId: x }]), Gn(x);
  }, []), ur = (A == null ? void 0 : A.token) ?? 0, Os = V(0);
  W(() => {
    !A || !ur || Os.current !== ur && (Os.current = ur, Yt(A.file));
  }, [A, ur, Yt]);
  const Fs = oe((h) => {
    fs((x) => {
      const R = x.filter((Y) => Y.tabId !== h);
      return Gn((Y) => {
        var O;
        return Y !== h ? Y : ((O = R[R.length - 1]) == null ? void 0 : O.tabId) || null;
      }), R;
    });
  }, []), Dc = oe(async () => {
    Le && await cr(Le, de);
  }, [Le, de, cr]), js = Ge.find((h) => h.id === ot) || null, Oc = fy(Ge, ot, yc), tt = Fh({
    prefs: Pt,
    phoneAvailable: vs,
    models: [...Ge, ...vc],
    directSupported: xo(js),
    preferWorkload: (Pt == null ? void 0 : Pt.method) !== "phone"
  }), qs = wd(tt.sttModel), dr = Ba(Ge), hr = (h) => {
    ys(h), zh(window.localStorage, h);
  }, Fc = () => {
    Gr((h) => {
      const x = !h;
      return jh(window.localStorage, x), x;
    });
  }, Hs = o == null ? void 0 : o.header, Ws = o == null ? void 0 : o.headerActions, zs = o == null ? void 0 : o.empty, jc = ve.adminPanels && F === "admin", ea = (eo = H == null ? void 0 : H.turns) != null && eo.length ? H.turns : me.turns, Vs = re.showConversationDrawer && An && !g ? /* @__PURE__ */ s("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => dn(!1), children: /* @__PURE__ */ u(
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
          vi,
          {
            identities: P,
            hiddenKeys: Hn,
            rows: Ot,
            loading: ss,
            error: as,
            activeRowId: Ms,
            activityConnectionStatus: Ue.presence,
            pendingApprovalConversationIds: ws,
            archivedActive: Nn,
            onToggleIdentity: (h) => os(
              (x) => x.includes(h) ? x.filter((R) => R !== h) : [...x, h]
            ),
            onOpen: (h) => void lr(h),
            onRetry: () => void it(),
            onOpenArchived: () => ls((h) => !h),
            onNewConversation: Bs,
            onRowAction: (h, x) => void $s(h, x)
          }
        )
      ]
    }
  ) }) : null, Ks = et.mountGrants && bs.length ? /* @__PURE__ */ s(
    oc,
    {
      prompts: bs,
      client: ee,
      chat: j,
      conversationId: de,
      onChange: Tn,
      onSca: an
    }
  ) : null;
  if (q === "column")
    return /* @__PURE__ */ u(
      "div",
      {
        ref: qe,
        className: `nexus-chat nexus-chat--column${D ? ` ${D}` : ""}`,
        lang: Ve,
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
            /* @__PURE__ */ s(cy, { panel: H, chat: j, conversationId: de })
          ] }),
          Vs,
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-thread", children: [
            sr.length || st && st.length ? /* @__PURE__ */ s(Ni, { runs: sr, ledger: st }) : null,
            or && !po(or) ? /* @__PURE__ */ u("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ s("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ s(Si, { ...at || {} })
            ] }) : null,
            Mn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Mn }) }) : null,
            et.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ s(ui, { info: _s }),
              Qn ? /* @__PURE__ */ s(
                ri,
                {
                  request: Qn,
                  chat: j,
                  onResolved: () => Zn(null)
                }
              ) : null,
              er ? /* @__PURE__ */ s(
                oi,
                {
                  prompt: er,
                  client: ee,
                  dataAccessTransport: we,
                  conversationId: de,
                  chat: j,
                  onResponded: () => tr(null),
                  onSca: an
                }
              ) : null,
              U ? /* @__PURE__ */ s(
                Zo,
                {
                  card: U,
                  chat: j,
                  onResolved: () => {
                  }
                }
              ) : null,
              ge ? /* @__PURE__ */ s(
                ti,
                {
                  question: ge,
                  chat: j,
                  conversationId: de,
                  onAnswered: Fe
                }
              ) : null
            ] }) : null,
            Ie ? /* @__PURE__ */ s(ni, { plan: ei(Ie) }) : null,
            et.mountApprovals ? /* @__PURE__ */ s(Bo, { chat: j, turns: ea }) : null,
            et.mountSubagents ? /* @__PURE__ */ s(Fo, { chat: j, client: ee, turns: ea }) : null,
            /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
              et.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ s(
                Nr,
                {
                  turns: ea,
                  streaming: (H == null ? void 0 : H.streaming) || me.streaming,
                  empty: "",
                  chat: j,
                  conversationId: de,
                  onOpenFile: Yt,
                  historyHasMore: wt == null ? void 0 : wt.hasMore,
                  historyLoadingMore: wt == null ? void 0 : wt.loadingMore,
                  onLoadOlder: Ts
                }
              ),
              /* @__PURE__ */ s(
                Qo,
                {
                  tabs: hs,
                  activeTabId: ms,
                  onSelectTab: Gn,
                  onCloseTab: Fs
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__model-row", children: [
            ve.modelPicker ? /* @__PURE__ */ s(
              Mr,
              {
                models: Ge,
                value: ot,
                loading: Sn,
                onChange: Kt
              }
            ) : null,
            /* @__PURE__ */ s(
              hc,
              {
                levels: Gt,
                value: ir,
                onChange: Kn
              }
            ),
            Ss ? /* @__PURE__ */ s(
              "span",
              {
                className: "nexus-chat__model-row-cost",
                title: "Conversation cost (LLM + speech)",
                children: Ss
              }
            ) : null
          ] }),
          Wr ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: "alert", children: Wr }) : null,
          T ? /* @__PURE__ */ s(
            Po,
            {
              gate: Rt,
              onSelectFunding: (h) => _t((x) => go(x, h))
            }
          ) : null,
          Ks,
          /* @__PURE__ */ s(
            To,
            {
              chat: j,
              contacts: me.contacts,
              conversationId: de,
              contactId: tn,
              streaming: Qr,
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
              models: Ge,
              modelsLoading: Sn,
              selectedModelId: ot,
              onSelectModel: Kt,
              modelOverride: Es,
              reasoningEffort: ir,
              reasoningLevels: Gt,
              onReasoningEffort: Kn,
              showModelPicker: !1,
              autoVoice: ar,
              onToggleAutoVoice: Ls,
              ttsEnabled: ve.tts,
              idleTimeoutMs: mt,
              speakFallback: Q,
              chunkingConfig: ye ?? void 0,
              voiceInterruptPolicy: ie,
              textScaleDelta: Wn,
              onTextScaleDelta: Us,
              dictationEnabled: ve.dictation,
              dictationMethod: tt.method,
              sttModelId: ((to = tt.sttModel) == null ? void 0 : to.id) || ((no = tt.sttModel) == null ? void 0 : no.modelRef) || null,
              sttLive: qs,
              grantMissing: !!Ae,
              dictationNote: tt.note,
              commandClient: ee,
              onOpenFile: Yt,
              hideCompact: !0,
              callsEnabled: ve.calls,
              onRegisterDraftSetter: Is
            }
          )
        ]
      }
    );
  const ta = ve.voice && (Ce || F === "scene"), qc = !!(g || F === "scene"), fr = !g && F !== "scene";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: qe,
      className: `nexus-chat${g ? " nexus-chat--collapsed" : ""}${D ? ` ${D}` : ""}`,
      lang: Ve,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__header", children: Hs ? /* @__PURE__ */ s(Hs, { chat: j, locale: Ve }) : /* @__PURE__ */ u(yt, { children: [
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
              onClick: Fc,
              children: Xn ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ u("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
              As ? /* @__PURE__ */ s(
                qt,
                {
                  src: As,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              et.avatarUrl ? /* @__PURE__ */ s(
                qt,
                {
                  src: et.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ s("span", { children: et.title }),
            or && !po(or) ? /* @__PURE__ */ s(Si, { ...at || {}, compact: !0 }) : null
          ] }),
          Le ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                Pe(!0), qr("background");
              },
              children: "Call"
            }
          ) : null,
          Ws ? /* @__PURE__ */ s(Ws, { chat: j, contact: Le }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => cs(!0), children: "Config" }),
          ve.adminPanels ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => se((h) => h === "admin" ? "chat" : "admin"),
              children: "Admin"
            }
          ) : null,
          M ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => M({ type: "minimize" }),
              children: "−"
            }
          ) : null
        ] }) }),
        (ro = me.permissionDenied) != null && ro.length ? /* @__PURE__ */ u("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ u("span", { children: [
            "This app is missing",
            " ",
            me.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          lt ? /* @__PURE__ */ s("a", { href: lt, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        jc ? /* @__PURE__ */ s(cp, {}) : /* @__PURE__ */ u("div", { className: "nexus-chat__shell", children: [
          re.showSidebar && !g && !Xn ? /* @__PURE__ */ u("aside", { className: "nexus-chat__sidebar", children: [
            Yr || re.showContactsTab || re.showRoomsTab ? /* @__PURE__ */ u("div", { className: "nexus-chat__tabs", children: [
              Yr ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab nexus-chat__tab--home${be ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": be,
                  "aria-label": "Home",
                  title: "Home",
                  onClick: () => {
                    _e(!0), X("none");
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
                  className: `nexus-chat__tab${G === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": G === "contacts",
                  onClick: () => {
                    _e(!1), X((h) => h === "contacts" ? "none" : "contacts");
                  },
                  children: "Contacts"
                }
              ) : null,
              re.showRoomsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${G === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": G === "rooms",
                  onClick: () => {
                    _e(!1), X((h) => h === "rooms" ? "none" : "rooms");
                  },
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ s(
              vi,
              {
                identities: P,
                hiddenKeys: Hn,
                rows: Ot,
                loading: ss,
                error: as,
                activeRowId: Ms,
                highlightAgentId: re.highlightAgentId,
                activityConnectionStatus: Ue.presence,
                pendingApprovalConversationIds: ws,
                archivedActive: Nn,
                onToggleIdentity: (h) => os(
                  (x) => x.includes(h) ? x.filter((R) => R !== h) : [...x, h]
                ),
                onOpen: (h) => void lr(h),
                onRetry: () => void it(),
                onOpenArchived: () => ls((h) => !h),
                onNewConversation: Bs,
                onRowAction: (h, x) => void $s(h, x)
              }
            ),
            G === "contacts" && re.showNewDm ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ s(
              _h,
              {
                chat: j,
                contacts: me.contacts,
                conversationRows: mc,
                activeContactId: tn,
                highlightAgentId: re.highlightAgentId,
                slots: o,
                onActionSheet: re.showContactSheet ? (h) => Fn(h) : void 0
              }
            ) }) : null,
            G === "rooms" && re.showRoomsTab ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ s(qm, { chat: j }) }) : null
          ] }) : null,
          Vs,
          /* @__PURE__ */ u("main", { className: "nexus-chat__main", children: [
            Ce && Vt === "background" ? (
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
                /* @__PURE__ */ s("span", { children: et.title }),
                [
                  ["background", "Background"],
                  ["transcript", "Transcript"],
                  ["avatar", "Avatar"]
                ].map(([h, x]) => /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Vt === h ? " is-on" : ""}`,
                    "aria-pressed": Vt === h,
                    "aria-label": x,
                    title: x,
                    onClick: () => qr(h),
                    children: x
                  },
                  h
                ))
              ] })
            ) : null,
            Mn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Mn }) }) : null,
            Nc ? /* @__PURE__ */ s(
              Vd,
              {
                chat: j,
                client: Mc,
                identity: nn,
                identities: Ac,
                sendAs: Tc,
                cache: Sc,
                publicFilesBaseUrl: m ?? (t == null ? void 0 : t.publicFilesBaseUrl) ?? void 0,
                portalBaseUrl: f,
                notificationsEnabled: _,
                onToggleNotifications: N,
                onConfigureNotifications: b,
                layout: i,
                applets: l,
                widgets: c,
                locale: Ve,
                onOpenUrl: y,
                onOpenFile: Yt,
                onOpenConversation: Rc,
                onOpenWidget: S,
                onActionPerformed: p,
                onInstallApp: I,
                onGrant: k,
                onError: (h) => Ct(h)
              }
            ) : /* @__PURE__ */ u(yt, { children: [
              et.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
                /* @__PURE__ */ s(ui, { info: _s }),
                Qn ? /* @__PURE__ */ s(
                  ri,
                  {
                    request: Qn,
                    chat: j,
                    onResolved: () => Zn(null)
                  }
                ) : null,
                er ? /* @__PURE__ */ s(
                  oi,
                  {
                    prompt: er,
                    client: ee,
                    dataAccessTransport: we,
                    conversationId: de,
                    chat: j,
                    onResponded: () => tr(null),
                    onSca: an
                  }
                ) : null,
                U ? /* @__PURE__ */ s(
                  Zo,
                  {
                    card: U,
                    chat: j,
                    onResolved: () => {
                    }
                  }
                ) : null,
                ge ? /* @__PURE__ */ s(
                  ti,
                  {
                    question: ge,
                    chat: j,
                    conversationId: de,
                    onAnswered: Fe
                  }
                ) : null
              ] }) : null,
              Ie ? /* @__PURE__ */ s(ni, { plan: ei(Ie) }) : null,
              et.mountApprovals ? /* @__PURE__ */ s(Bo, { chat: j, turns: (H == null ? void 0 : H.turns) || me.turns }) : null,
              sr.length || st && st.length ? /* @__PURE__ */ s(Ni, { runs: sr, ledger: st }) : null,
              et.mountSubagents ? /* @__PURE__ */ s(
                Fo,
                {
                  chat: j,
                  client: ee,
                  turns: (H == null ? void 0 : H.turns) || me.turns
                }
              ) : null,
              /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
                et.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
                ta ? /* @__PURE__ */ s("div", { style: Vt === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ s(
                  jm,
                  {
                    chat: j,
                    client: ee,
                    contact: Le,
                    conversationId: de,
                    theme: a,
                    turns: (H == null ? void 0 : H.turns) || [],
                    streaming: (H == null ? void 0 : H.streaming) || me.streaming,
                    collapsed: qc,
                    view: Vt,
                    autoStart: !0,
                    autoSpeak: Vt !== "background",
                    ttsEnabled: ve.tts,
                    idleTimeoutMs: mt,
                    speakFallback: Q,
                    chunkingConfig: ye ?? void 0,
                    vrmEnabled: ve.companionVrm,
                    onView: qr,
                    onVoiceActive: (h) => M == null ? void 0 : M({ type: "voiceActive", active: h }),
                    onVoiceState: (h) => M == null ? void 0 : M({
                      type: "voiceState",
                      active: h.active,
                      muted: h.muted,
                      status: h.status,
                      title: et.title,
                      avatarUrl: (Le == null ? void 0 : Le.avatarUrl) || null,
                      errorMessage: h.errorMessage,
                      contactId: (Le == null ? void 0 : Le.id) ?? null,
                      agentId: (Le == null ? void 0 : Le.agentId) ?? (Le == null ? void 0 : Le.virtualEmployeeId) ?? null
                    })
                  }
                ) }) : null,
                Vt === "background" || !ta ? /* @__PURE__ */ s(
                  Nr,
                  {
                    turns: (H == null ? void 0 : H.turns) || me.turns,
                    streaming: (H == null ? void 0 : H.streaming) || me.streaming,
                    empty: zs ? /* @__PURE__ */ s(zs, {}) : et.empty,
                    chat: j,
                    conversationId: de,
                    onOpenFile: Yt,
                    historyHasMore: wt == null ? void 0 : wt.hasMore,
                    historyLoadingMore: wt == null ? void 0 : wt.loadingMore,
                    onLoadOlder: Ts,
                    speakingTurnId: rr.turnId,
                    autoVoice: rr.autoVoice,
                    onCancelSpeak: () => {
                      de && Lt.cancelSpeech(de);
                    },
                    onToggleAutoVoice: () => {
                      de && Lt.setAutoVoice(de, !rr.autoVoice);
                    },
                    onOpenVoiceSettings: $t
                  }
                ) : null,
                /* @__PURE__ */ s(
                  Qo,
                  {
                    tabs: hs,
                    activeTabId: ms,
                    onSelectTab: Gn,
                    onCloseTab: Fs
                  }
                )
              ] }),
              fr && T ? /* @__PURE__ */ s(
                Po,
                {
                  gate: Rt,
                  onSelectFunding: (h) => _t((x) => go(x, h))
                }
              ) : null,
              fr ? /* @__PURE__ */ s(
                gy,
                {
                  panel: H,
                  models: ve.modelPicker ? Ge : [],
                  modelsLoading: Sn,
                  selectedModelId: ot,
                  onSelectModel: Kt,
                  reasoningLevels: Gt,
                  reasoningEffort: ir,
                  onReasoningEffort: Kn,
                  unavailable: Ae,
                  nexusLogin: Be,
                  effectiveModel: Oc,
                  modelsError: Wr,
                  chat: j,
                  conversationId: de
                }
              ) : null,
              fr ? Ks : null,
              fr ? /* @__PURE__ */ s(
                To,
                {
                  chat: j,
                  contacts: me.contacts,
                  conversationId: de,
                  contactId: tn,
                  streaming: Qr,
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
                  models: Ge,
                  modelsLoading: Sn,
                  selectedModelId: ot,
                  onSelectModel: Kt,
                  modelOverride: Es,
                  reasoningEffort: ir,
                  reasoningLevels: Gt,
                  onReasoningEffort: Kn,
                  showModelPicker: Vh(),
                  autoVoice: ar,
                  onToggleAutoVoice: Ls,
                  ttsEnabled: ve.tts,
                  idleTimeoutMs: mt,
                  speakFallback: Q,
                  chunkingConfig: ye ?? void 0,
                  autoSpeak: Vt === "background" || !ta,
                  voiceInterruptPolicy: ie,
                  textScaleDelta: Wn,
                  onTextScaleDelta: Us,
                  dictationEnabled: ve.dictation,
                  dictationMethod: tt.method,
                  sttModelId: ((ao = tt.sttModel) == null ? void 0 : ao.id) || ((so = tt.sttModel) == null ? void 0 : so.modelRef) || null,
                  sttLive: qs,
                  grantMissing: !!Ae,
                  dictationNote: tt.note,
                  commandClient: ee,
                  onOpenFile: Yt,
                  hideCompact: !0,
                  callsEnabled: ve.calls,
                  onRegisterDraftSetter: Is
                }
              ) : null
            ] })
          ] })
        ] }),
        re.showContactSheet && ks ? /* @__PURE__ */ s(
          Am,
          {
            contact: ks,
            chat: j,
            client: ee,
            onClose: () => Fn(null)
          }
        ) : null,
        /* @__PURE__ */ s(
          hg,
          {
            open: Ic,
            client: ee,
            conversationId: de,
            workspace: bc,
            loading: _c,
            error: xc,
            onClose: () => Kr(!1),
            onChanged: () => void Zr(),
            onError: (h) => Jn(h),
            onOpenItem: (h) => Yt({
              id: h.fileId || h.id,
              name: h.label || h.fileId || h.id,
              mimeType: h.mimeType,
              url: h.url || h.previewUrl || h.downloadUrl,
              downloadUrl: h.downloadUrl || h.url
            }),
            onUpload: () => {
              Kr(!1);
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
                  checked: tt.method === "phone",
                  disabled: !vs,
                  onChange: () => hr({ method: "phone", sttModelId: (Pt == null ? void 0 : Pt.sttModelId) || null })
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
                  checked: tt.method === "model",
                  disabled: !dr.length,
                  onChange: () => {
                    var h, x;
                    return hr({
                      method: "model",
                      sttModelId: ((h = tt.sttModel) == null ? void 0 : h.id) || ((x = dr[0]) == null ? void 0 : x.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            tt.method === "model" && dr.length ? /* @__PURE__ */ s(
              "select",
              {
                "aria-label": "Speech model",
                value: ((oo = tt.sttModel) == null ? void 0 : oo.id) || "",
                onChange: (h) => hr({ method: "model", sttModelId: h.target.value || null }),
                children: dr.map((h) => /* @__PURE__ */ s("option", { value: h.id || h.modelRef, children: h.label || h.id }, h.id || h.modelRef))
              }
            ) : null,
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: tt.method === "direct",
                  disabled: !xo(js),
                  onChange: () => hr({ method: "direct", sttModelId: (Pt == null ? void 0 : Pt.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            tt.note ? /* @__PURE__ */ s("p", { className: "nexus-chat__hint", children: tt.note }) : null
          ] }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => gs(!0), children: "Avatar config" }),
          Le ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => void Dc(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => Kr(!0), children: "Workspace" }),
          ve.modelPicker ? /* @__PURE__ */ s(
            Mr,
            {
              models: Ge,
              value: ot,
              loading: Sn,
              onChange: Kt
            }
          ) : null,
          /* @__PURE__ */ s(
            lp,
            {
              panel: H,
              chat: j,
              client: ee,
              conversationId: de,
              voiceCostMinor: Nt,
              voiceCostCurrency: ct
            }
          ),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => cs(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ s(
          Cg,
          {
            open: Cc,
            onClose: () => gs(!1),
            client: ee,
            isAdmin: E,
            currentUserId: $
          }
        ),
        /* @__PURE__ */ s(
          ki,
          {
            open: Oe,
            mode: "agent",
            contacts: me.contacts,
            allowName: !0,
            apps: ns,
            lastByContactId: Lc,
            onOpenLast: (h) => void Uc(h),
            saving: ht,
            error: ln,
            onClose: () => Je(!1),
            onSelect: (h) => void Pc(h)
          }
        ),
        /* @__PURE__ */ s(
          ki,
          {
            open: ut,
            mode: "dm",
            contacts: me.contacts,
            allowName: !0,
            resumableContactIds: cn,
            saving: ht,
            error: ln,
            onClose: () => dt(!1),
            onSelect: (h) => void $c(h)
          }
        ),
        /* @__PURE__ */ s(
          Wg,
          {
            open: At,
            contacts: me.contacts,
            saving: ht,
            error: ln,
            inviteToken: Tt == null ? void 0 : Tt.token,
            inviteExpiresAt: Tt == null ? void 0 : Tt.expiresAt,
            onCancel: () => {
              Ze(!1), en(null), xt(null);
            },
            onDone: () => {
              Ze(!1), en(null);
            },
            onSubmit: (h) => void Bc(h)
          }
        )
      ]
    }
  );
}
const Ft = {
  width: 760,
  height: 700,
  minWidth: 360,
  minHeight: 420,
  maxWidthRatio: 0.94,
  maxHeightRatio: 0.9,
  splitRatio: 0.5
};
function gt(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function fc(e, t, n, r, a, o) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const i = gt(e, n, window.innerWidth * a), l = gt(t, r, window.innerHeight * o);
  return {
    x: Math.max(8, window.innerWidth - i - 20),
    y: Math.max(8, window.innerHeight - l - 84),
    width: i,
    height: l
  };
}
function wy(e, t, n, r, a) {
  const o = fc(Ft.width, Ft.height, t, n, r, a);
  if (!e) return o;
  const i = gt(Number(e.width) || o.width, t, typeof window > "u" ? o.width : window.innerWidth * r), l = gt(Number(e.height) || o.height, n, typeof window > "u" ? o.height : window.innerHeight * a), c = gt(Number(e.x) || o.x, 8, typeof window > "u" ? o.x : Math.max(8, window.innerWidth - i - 8)), d = gt(Number(e.y) || o.y, 8, typeof window > "u" ? o.y : Math.max(8, window.innerHeight - l - 8));
  return { x: c, y: d, width: i, height: l };
}
function Xy({
  title: e = "Nexus chat",
  storageKey: t = "nexus-chat-widget-shell-v1",
  defaultMode: n = "floating",
  defaultWidth: r = Ft.width,
  defaultHeight: a = Ft.height,
  minWidth: o = Ft.minWidth,
  minHeight: i = Ft.minHeight,
  maxWidthRatio: l = Ft.maxWidthRatio,
  maxHeightRatio: c = Ft.maxHeightRatio,
  splitRatio: d = Ft.splitRatio,
  onModeChange: m,
  ...f
}) {
  const [_, N] = w(!1), [b, y] = w(n), [S, p] = w(
    () => fc(r, a, o, i, l, c)
  ), [A, I] = w(() => gt(d, 0.22, 0.7)), [k, v] = w(null), g = V(null);
  W(() => {
    try {
      const C = localStorage.getItem(t);
      if (!C) return;
      const L = JSON.parse(C);
      (L.mode === "floating" || L.mode === "split") && y(L.mode), L.layout && p(wy(L.layout, o, i, l, c)), typeof L.splitRatio == "number" && I(gt(L.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, o, i, l, c]), W(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: b, layout: S, splitRatio: A }));
    } catch {
    }
  }, [t, b, S, A]);
  const D = oe(
    (C) => {
      y(C), m == null || m(C);
    },
    [m]
  ), q = oe(
    (C, L) => {
      L.preventDefault(), g.current = {
        startX: L.clientX,
        startY: L.clientY,
        startLayout: S,
        startRatio: A
      }, v(C);
    },
    [S, A]
  );
  W(() => {
    if (!k) return;
    const C = (E) => {
      const $ = g.current;
      if (!$ || typeof window > "u") return;
      const P = E.clientX - $.startX, T = E.clientY - $.startY;
      k === "move" ? p((B) => ({
        ...B,
        x: gt($.startLayout.x + P, 8, Math.max(8, window.innerWidth - B.width - 8)),
        y: gt($.startLayout.y + T, 8, Math.max(8, window.innerHeight - B.height - 8))
      })) : k === "resize" ? p((B) => ({
        ...B,
        width: gt($.startLayout.width + P, o, window.innerWidth * l),
        height: gt($.startLayout.height + T, i, window.innerHeight * c)
      })) : k === "split" && I(gt($.startRatio - P / window.innerWidth, 0.22, 0.7));
    }, L = () => v(null);
    return window.addEventListener("pointermove", C), window.addEventListener("pointerup", L), () => {
      window.removeEventListener("pointermove", C), window.removeEventListener("pointerup", L);
    };
  }, [k, o, i, l, c]);
  const M = pe(
    () => b === "split" ? { width: `${A * 100}%` } : { left: S.x, top: S.y, width: S.width, height: S.height },
    [b, A, S]
  );
  return /* @__PURE__ */ u("div", { className: "nexus-chat-widget-shell", "data-mode": b, children: [
    /* @__PURE__ */ s(
      "button",
      {
        className: "nexus-chat-widget-shell__fab",
        type: "button",
        title: _ ? "Close Nexus chat" : "Nexus chat",
        onClick: () => N((C) => !C),
        children: _ ? "×" : "💬"
      }
    ),
    _ ? /* @__PURE__ */ u(
      "div",
      {
        className: `nexus-chat-widget-shell__panel nexus-chat-widget-shell__panel--${b}`,
        style: M,
        children: [
          /* @__PURE__ */ u(
            "div",
            {
              className: "nexus-chat-widget-shell__bar",
              onPointerDown: (C) => {
                b === "floating" && q("move", C);
              },
              children: [
                /* @__PURE__ */ s("strong", { children: e }),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    title: b === "split" ? "Float the chat" : "Split screen",
                    onClick: () => D(b === "split" ? "floating" : "split"),
                    children: b === "split" ? "Float" : "Split"
                  }
                ),
                /* @__PURE__ */ s("button", { type: "button", title: "Close", onClick: () => N(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ s("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ s(Cy, { ...f }) }),
          b === "floating" ? /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__resize",
              title: "Resize",
              onPointerDown: (C) => q("resize", C)
            }
          ) : /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__split-handle",
              title: "Resize split",
              onPointerDown: (C) => q("split", C)
            }
          )
        ]
      }
    ) : null
  ] });
}
async function ky(e) {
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
async function Qy() {
  return !!await ky({});
}
const Ui = Da("nexus-chat-react");
function Zy({ subjectId: e, initial: t, onSave: n }) {
  var l;
  const r = pe(
    () => kr(Ui.get(e), t || { v: 1 }),
    [e, t]
  ), [a, o] = w(r), i = (c) => {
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
function Ny(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function ev({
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
          /* @__PURE__ */ s("span", { "aria-hidden": !0, children: Ny(i) }),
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
function xr() {
  return `chat-cache-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
const Sy = 15e3;
function tv(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((o) => {
    const i = t.get(o.requestId);
    i && (t.delete(o.requestId), clearTimeout(i.timer), i.resolve(o));
  }), r = (o) => new Promise((i) => {
    const l = setTimeout(() => {
      t.has(o.requestId) && (t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 }));
    }, Sy);
    t.set(o.requestId, { resolve: i, timer: l });
    try {
      e.send(o);
    } catch {
      clearTimeout(l), t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 });
    }
  });
  return {
    async get(o) {
      const i = await r({ type: "chatCacheRequest", requestId: xr(), op: "get", key: o });
      return i.ok && typeof i.value == "string" ? i.value : null;
    },
    async set(o, i) {
      await r({ type: "chatCacheRequest", requestId: xr(), op: "set", key: o, value: i });
    },
    async delete(o) {
      await r({ type: "chatCacheRequest", requestId: xr(), op: "delete", key: o });
    },
    async keys() {
      const o = await r({ type: "chatCacheRequest", requestId: xr(), op: "keys" });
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
function nv(e) {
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
      if (r === "anx.page.search") return Ay(e.getSitemap(), a);
      if (r === "anx.page.understand") return My(e.getScreen());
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
function Ay(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((o) => ({ page: o, score: Ty(o, n) })).filter((o) => o.score > 0).sort((o, i) => i.score - o.score).slice(0, r).map((o) => o.page) } : { ok: !1, hits: [] };
}
function Ty(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), a = (e.summary || "").toLowerCase();
  let o = 0;
  return (n === t || r === t) && (o += 100), n.includes(t) && (o += 40), r.includes(t) && (o += 25), a.includes(t) && (o += 10), o;
}
function My(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function rv() {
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
function av(e) {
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
      }, c = Ey() ? await Py(l) : await Ry(t, r, n.token, l), d = Number(c.responseCode ?? c.status ?? 0), m = c.responseObject ?? c.data ?? c;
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
function Ey() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function Ry(e, t, n, r) {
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
function Py(e) {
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
  cp as AdminRoutes,
  Bo as ApprovalsStrip,
  ti as AskUserChoiceWidget,
  xh as CHAT_MARKDOWN_ROOT_CLASS,
  qt as CachedAvatarImage,
  Vd as ChatHome,
  Ah as CheckBackCard,
  ri as ClientToolGrantCard,
  To as Composer,
  Cg as ConfigSheet,
  Am as ContactActionSheet,
  _h as ContactList,
  Bd as DARK_THEME,
  iv as DEFAULT_FEATURES,
  Gd as DEFAULT_REACT_FEATURES,
  $d as DEFAULT_THEME,
  oi as DataAccessPromptCard,
  Th as ExplainActionChip,
  Dl as FALLBACK_VOICE_VRM,
  Qo as FileViewer,
  Po as FundingQuickSelect,
  lm as GuestContinue,
  $i as HOST_GENERIC_PAGE_TOOLS,
  eh as HOST_PREFILL_TEXT_MAX,
  Vp as HTML_PURIFY_CONFIG,
  Kp as HTML_VIEWER_CSP,
  Dd as LIGHT_THEME,
  Mr as ModelPicker,
  zo as ModelPickerRow,
  Od as NEXUS_THEME_PRESETS,
  Cy as NexusChatApp,
  Xy as NexusChatWidgetShell,
  Ye as PREVIEW_KIND,
  Zo as PendingPauseCardView,
  Gy as PermissionElevationCard,
  oc as PermissionElevationDock,
  Si as PermissionSummaryCard,
  ni as PlanCardView,
  Mh as PrecedentUsedChip,
  Zy as PresenceStudio,
  qm as RoomsPanel,
  ui as ScaRequiredBanner,
  lp as SpendChip,
  Fo as SubAgentsStrip,
  _f as TTS_DIALOG_TEST_PHRASE,
  Nr as ThreadView,
  Eh as ToolTimelineRow,
  hl as TtsSettingsDialog,
  Vy as UNTITLED_CONVERSATION_LABEL,
  pn as UsageBars,
  wg as VoiceActivityIcon,
  lv as VoiceActivityStore,
  Pm as VoiceAvatarCanvas,
  jm as VoiceLayout,
  Lm as WAKE_NOT_AUTH_COPY,
  Om as WakeMicIndicator,
  Ni as WorkingOnStrip,
  hg as WorkspacePopup,
  ev as WorkspaceStrip,
  ph as applyClientToolsProps,
  gh as applyPageToolsProp,
  qy as applyThemePresetToElement,
  Vi as applyThemeToElement,
  mh as applyToolsProps,
  af as blobToInlineAudio,
  zp as buildModelOverride,
  cv as buildPermissionSummary,
  uv as buildWorkingOnSummary,
  ip as contextUsagePercent,
  Tl as conversationTitleOf,
  Jd as coreFeaturesFromReact,
  vf as createAutoSpeakQueue,
  Ji as createHostBridge,
  nv as createHostPageTools,
  dv as createNexusChat,
  hv as createPresenceStore,
  av as createRegionCommandClient,
  rv as createSendQueue,
  fv as createVoiceModeState,
  tv as createWebViewChatCacheAdapter,
  sg as detectPreviewKind,
  lh as drainStashedHostMessages,
  Tm as embodimentLipSyncEnabled,
  mv as explainHasReason,
  pv as explainInputFromRun,
  gv as explainLastAction,
  yv as findChatContact,
  jo as formatContextTokensLabel,
  Xl as hostingBadges,
  ai as isDataAccessAppForbidden,
  vh as isPictureCatalogAsset,
  Hy as listenWindowMessages,
  Ki as loadConversationHistory,
  Wp as loadPickerModels,
  ky as loadWakeEngine,
  vv as maskAudience,
  jp as mergeEntitledModelsForPicker,
  bv as mergeParticipantPresenceV1,
  Pp as mergePickerModels,
  Yd as mergeReactFeatures,
  _v as modeLabel,
  Jp as normalizeSheetView,
  mf as normalizeVoiceInterruptPolicy,
  Qt as openContactThread,
  nh as parseHostMessage,
  xv as parseModeChangedEvent,
  Iv as parseParticipantPresenceV1,
  Cv as parsePendingPauseCard,
  wv as parsePlanCard,
  kv as parsePlanPointer,
  Nv as parseUserChoiceQuestion,
  Yy as pendingElevationPrompt,
  ic as pendingElevationPrompts,
  Sv as permissionSummaryIsEmpty,
  si as planDataAccessResponse,
  ei as planFromPointer,
  Av as planProgressLabel,
  Bl as playAssistantEmbodiment,
  Lo as playSessionRoutine,
  Ky as policyBadges,
  Wy as readAutoVoice,
  Ul as readEmbodimentProfile,
  Tv as readPresenceFromProfile,
  Dm as readWakeWordConfig,
  Jy as removeElevationPrompt,
  Ch as renderChatMarkdown,
  Yp as renderMarkdown,
  $l as resolveEmbodimentFace,
  Fr as resolveModelProvider,
  Fd as resolveThemePreset,
  La as sanitizeHtml,
  Ja as sanitizeProviderIconUrl,
  gf as shouldClearQueueOnSend,
  pf as shouldStopOnSend,
  yh as sortContactsForList,
  ul as spokenTurnKey,
  rf as startMicCapture,
  ih as stashHostMessage,
  Km as subAgentChipLabel,
  Mv as summarizeArgs,
  Vm as summarizeSubAgentChip,
  jd as themeToCssVars,
  Em as unplayedAssistantTurns,
  xg as unwrapElevationList,
  hi as upsertElevationPrompt,
  Qd as useChatPanel,
  Gi as useChatState,
  Xd as useCompanionState,
  Ev as useModeTransition,
  Pr as useVoiceActivity,
  Rv as voiceActivityStore,
  Qy as wakeEngineAvailable,
  $m as wakeIndicatorFacts,
  Um as wakeIndicatorView,
  Bm as wakeToggleVisible,
  di as withElevationResumeBinding,
  Pv as workingOnRunsFromTurns,
  zm as worstSubAgentStatus,
  Xo as wrapSanitizedHtmlDocument,
  zy as writeAutoVoice,
  Lv as writePresenceIntoProfilePatch
};
