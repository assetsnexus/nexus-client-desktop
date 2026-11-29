import { jsxs as u, jsx as s, Fragment as xt } from "react/jsx-runtime";
import { Component as Vc, useRef as K, useMemo as ge, useCallback as re, useState as k, useEffect as W, useSyncExternalStore as Bi, useLayoutEffect as Di, useId as Kc } from "react";
import { findChatContact as Rn, DEFAULT_FEATURES as Gc, createOutgoingSendQueue as Yc, createOutgoingQueueMetrics as Jc, StreamEndpointResolver as Xc, subscribeConversationActivity as Qc, sessionListPresence as Zc, outgoingThreadKey as eu, fallbackTransportSelected as tu, shouldHoldOutgoingForNexus as nu, outgoingQueueBannerText as ru, reduceReachLatch as mr, flushOutgoingMessages as au, shouldAutoFlushOutgoing as su, voiceActivityStore as Bt, buildContactThreadIndex as ou, conversationHighlightsAgent as Ba, partitionTimelineRuns as iu, selectPromotedCheckBackRun as lu, parseScheduleCheckBackResult as cu, isCheckBackOverdue as uo, isScheduleCheckBackTool as Oi, isCheckBackWaiting as uu, checkBackRemainingMs as du, isCheckBackTriggerSettledError as hu, formatCheckBackCountdown as fu, explainLastAction as mu, parsePrecedentUse as pu, parseMediaImages as gu, presentToolRunRow as yu, explainHasReason as vu, explainInputFromRun as bu, isVoiceBubble as _u, isPostedFromVoice as xu, filterSttModelsForPicker as Da, modelHasSttCapability as ho, DictationFailure as zt, micFailureCode as Iu, DEFAULT_SPEECH_CHUNKING_CONFIG as Cu, hashContent as wu, splitSpeechChunks as ku, nextSpeechChunk as Nu, getContactTts as Su, listAudioModels as Fi, listTtsVoices as Au, setContactTts as Tu, clearContactTts as fo, createAndPollTts as Mu, playAudioUrl as Eu, parseMentions as Ru, isRetryableOutgoingFailure as Pu, latestUnsentUserTurnId as Lu, decideDictationCapture as ra, createLiveSttSession as Uu, connectLiveSttWebSocket as $u, transcribeOrNull as Bu, transcriptionFailureCode as Du, uploadOptsForChatFileDestination as Ou, fundingQuickSelectModel as Fu, guestContinuePresentation as ju, UNTITLED_CONVERSATION_LABEL as qu, resolveConversationLabel as ji, ownerMarkUrl as Hu, parseOwnerAttribution as Wu, conversationPartnerNameOf as zu, createPresenceStore as Oa, createVoiceModeState as Vu, readPresenceFromProfile as Ku, createSpeakTurnController as Gu, collectSubAgentRuns as Yu, visibleSubAgentStripRuns as Ju, isActiveSubAgentStripStatus as Xu, messageAgentRun as Qu, getAgentRun as Zu, cancelAgentRun as ed, resumeAgentRun as td, pauseAgentRun as nd, usageBarModel as Fa, HOSTING_BADGE_LABELS as rd, DATA_POLICY_BADGE_LABELS as aa, modelPriceSymbols as ad, chatModelPriceLevel as sd, isChatAgentPickerModel as od, modeLabel as Pn, planProgressLabel as id, mergeParticipantPresenceV1 as wr, writePresenceIntoProfilePatch as qi, resolveConversationListMode as ld, parseHighlightAgentId as cd, buildWorkingOnSummary as ud, buildPermissionSummary as Hi, threadEmptyLabel as dd, resolveDisplayAvatar as hd, lockedAgentVisibleName as fd, contextUsageModel as md, parseLockedAgent as pd, createNexusChat as gd, initialFundingGate as yd, createAgentAccessClient as vd, applyAccessDecision as bd, applyTurnFailure as _d, MemoryChatCacheAdapter as xd, resolveReasoningEffortLevels as Id, workingOnRunsFromTurns as Cd, isUnreachableLabel as wd, filterConversationsForLockedAgent as mo, modelSupportsSttStream as kd, permissionSummaryIsEmpty as po, selectFunding as go, sessionErrorAfterFailure as Nd } from "@nexus/chat-core";
import { DEFAULT_FEATURES as lv, VoiceActivityStore as cv, buildPermissionSummary as uv, buildWorkingOnSummary as dv, createNexusChat as hv, createPresenceStore as fv, createVoiceModeState as mv, explainHasReason as pv, explainInputFromRun as gv, explainLastAction as yv, findChatContact as vv, maskAudience as bv, mergeParticipantPresenceV1 as _v, modeLabel as xv, parseModeChangedEvent as Iv, parseParticipantPresenceV1 as Cv, parsePendingPauseCard as wv, parsePlanCard as kv, parsePlanPointer as Nv, parseUserChoiceQuestion as Sv, permissionSummaryIsEmpty as Av, planProgressLabel as Tv, readPresenceFromProfile as Mv, summarizeArgs as Ev, useModeTransition as Rv, voiceActivityStore as Pv, workingOnRunsFromTurns as Lv, writePresenceIntoProfilePatch as Uv } from "@nexus/chat-core";
import { registerNativeHomeWidgets as Sd, registerHomeWidgets as Ad, resolveHomeLayout as Td, homeCacheKey as Md, readCachedHomeWidget as Ed, runHomeWidget as Rd, writeCachedHomeWidget as Pd, sendAsIdentityKey as Ld, homeCacheFromAdapter as yo } from "@nexus/chat-home";
import { shouldPersistAssetUrl as vo, fetchCachedPictureObjectUrl as Ud } from "@nexus/character-kit/asset-cache";
import { marked as ja } from "marked";
import Wi from "dompurify";
var zi = {
  bg: "#0f1117",
  surface: "#1a1d27",
  text: "#e8eaef",
  muted: "#8b919e",
  accent: "#5b8def",
  border: "#2a2f3d",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
}, $d = {
  bg: "#f6f8fb",
  surface: "#ffffff",
  text: "#0f172a",
  muted: "#64748b",
  accent: "#2563eb",
  border: "#dbe2ea",
  fontFamily: "'Open Sans Variable', 'Open Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
function qa(e) {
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
const Bd = qa(zi), Dd = qa(zi), Od = qa($d), Fd = {
  light: Od,
  dark: Dd
};
function jd(e) {
  return Fd[e === "light" ? "light" : "dark"];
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
function qd(e = {}) {
  const t = { ...Bd, ...e }, n = {};
  for (const r of Object.keys(bo)) {
    const a = t[r];
    a != null && a !== "" && (n[bo[r]] = String(a));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function Vi(e, t = {}) {
  const n = qd(t);
  for (const [r, a] of Object.entries(n))
    e.style.setProperty(r, a);
}
function Hy(e, t) {
  Vi(e, jd(t));
}
async function en(e, t, n, r) {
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
class Hd extends Vc {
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
const Wd = {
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
  "home.recentFiles.title": "Recent files",
  "home.recentFiles.storage": "Storage",
  "home.recentFiles.workspace": "Workspace",
  "home.recentFiles.dataRoom": "Data room",
  "home.actions.title": "Needs action"
};
function sa(e, t) {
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
function zd(e) {
  return Array.isArray(e) ? e.filter((t) => t && typeof t == "object") : [];
}
function me(e) {
  return typeof e == "string" && e.trim() ? e : void 0;
}
function Vd(e) {
  return Array.isArray(e) ? e.map((t) => me(t)).filter((t) => !!t) : [];
}
function oa(e) {
  const t = (e ?? "").trim().split(/\s+/).filter(Boolean);
  if (!t.length) return "?";
  const n = t[0][0] ?? "", r = t.length > 1 ? t[t.length - 1][0] ?? "" : "";
  return `${n}${r}`.toUpperCase() || "?";
}
function Kd({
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
  locale: N,
  t: v,
  onOpenAgent: p,
  onOpenUrl: S,
  onOpenFile: g,
  onOpenConversation: T,
  onOpenApps: _,
  onOpenWidget: w,
  onActionPerformed: A,
  notificationsEnabled: C,
  onToggleNotifications: M,
  onConfigureNotifications: j,
  onInstallApp: D,
  onGrant: b,
  onError: R
}) {
  var gt;
  const L = K(v);
  L.current = v;
  const $ = K(S);
  $.current = S;
  const U = K(p);
  U.current = p;
  const E = K(g);
  E.current = g;
  const B = K(R);
  B.current = R;
  const H = K(A);
  H.current = A;
  const V = K(o);
  V.current = o;
  const pe = (a ?? []).map((z) => `${z.key}:${z.kind}:${z.orgId ?? ""}`).join("|"), X = ge(() => {
    if (a != null && a.length)
      return a.map((z) => ({ ...z }));
  }, [pe]), ee = X != null && X.length ? X.map((z) => z.key).sort().join(",") : n.key, ie = ge(
    () => ({
      key: n.key,
      userId: n.userId,
      orgId: n.orgId,
      locale: n.locale
    }),
    [n.key, n.userId, n.orgId, n.locale]
  ), se = re(
    (z) => L.current ? L.current(z) : Wd[z] ?? z,
    []
  ), [ke, Ce] = k({}), [Pe, le] = k([]), Ke = K(0), Z = JSON.stringify(c ?? {});
  W(() => {
    f && Sd();
    const z = [...d ?? [], ...m ?? []];
    z.length && Ad(z), le(Td(c));
  }, [Z, d, m, f]);
  const _e = ge(
    () => ({
      command: { send: (z, ye) => t.send(z, ye) },
      cache: r,
      identity: ie,
      identities: X,
      publicFilesBaseUrl: i,
      portalBaseUrl: l,
      locale: N,
      t: se,
      openConversation: (z) => {
        U.current ? U.current(z) : e && en(e, z);
      },
      openUrl: (z) => {
        var ye;
        return (ye = $.current) == null ? void 0 : ye.call($, z);
      },
      sendAs: (z, ye, ce) => V.current ? V.current(z, ye, ce) : t.send(ye, ce),
      now: () => Date.now()
    }),
    [t, r, ie, X, i, l, N, se, e]
  ), we = re(
    async (z, ye) => {
      const ce = Ke.current;
      Ce((Se) => {
        var Ve;
        return {
          ...Se,
          [z.id]: { variant: ye, result: ((Ve = Se[z.id]) == null ? void 0 : Ve.result) ?? null, loading: !0 }
        };
      });
      const he = Md(z.id, ee, ye), Me = await Ed(r, he);
      if (ce !== Ke.current) return;
      Me && Ce((Se) => ({ ...Se, [z.id]: { variant: ye, result: Me, loading: !0 } }));
      const be = await Rd(z, _e, { variant: ye });
      ce === Ke.current && (await Pd(r, he, be), Ce((Se) => ({ ...Se, [z.id]: { variant: ye, result: be, loading: !1 } })));
    },
    [r, _e, ee]
  ), De = re(() => {
    var z, ye;
    Ke.current += 1;
    for (const ce of Pe) {
      const he = ce.defaultVariant || ((ye = (z = ce.variants) == null ? void 0 : z[0]) == null ? void 0 : ye.id);
      we(ce, he).catch((Me) => {
        var be;
        (be = B.current) == null || be.call(B, Me instanceof Error ? Me.message : String(Me));
      });
    }
  }, [Pe, we]);
  W(() => (De(), () => {
    Ke.current += 1;
  }), [De, y]);
  const Ge = re(
    (z, ye) => {
      Ke.current += 1, we(z, ye.id).catch(
        (ce) => {
          var he;
          return (he = B.current) == null ? void 0 : he.call(B, ce instanceof Error ? ce.message : String(ce));
        }
      );
    },
    [we]
  ), tt = re(
    (z) => {
      (U.current ? Promise.resolve(U.current(z)) : e ? en(e, z) : Promise.resolve()).catch(
        (ce) => {
          var he;
          return (he = B.current) == null ? void 0 : he.call(B, ce instanceof Error ? ce.message : String(ce));
        }
      );
    },
    [e]
  ), Le = re((z) => {
    var ye;
    if (E.current) {
      E.current(z);
      return;
    }
    z.openPath && ((ye = $.current) == null || ye.call($, z.openPath));
  }, []), je = re(
    async (z, ye, ce, he) => {
      var Me, be;
      try {
        await ce.perform(_e, he), (Me = H.current) == null || Me.call(H, z.id, ce.id);
      } catch (Se) {
        (be = B.current) == null || be.call(B, Se instanceof Error ? Se.message : String(Se));
      }
      await we(z, ye);
    },
    [_e, we]
  ), [Oe, pt] = k(null), [ht, Te] = k(""), [at, Et] = k(!1), [Ot, st] = k(null), ze = re(
    async (z) => {
      var ce, he;
      if (!Oe) return;
      const ye = z === "approve" ? Oe.approve : Oe.deny;
      if (ye) {
        Et(!0), st(null);
        try {
          const Me = { ...ye.payload ?? {} };
          if (z === "deny") {
            const be = ((ce = Oe.deny) == null ? void 0 : ce.commentField) ?? "comment", Se = ht.trim();
            Se && (Me[be] = Se);
          }
          await Ld(_e, Oe.identityKey, ye.command, Me), pt(null), Te(""), (he = H.current) == null || he.call(H, "recent-messages", z), De();
        } catch (Me) {
          st(Me instanceof Error ? Me.message : se("home.review.failed"));
        } finally {
          Et(!1);
        }
      }
    },
    [Oe, ht, _e, se, De]
  );
  return Pe.length ? /* @__PURE__ */ u("div", { className: "nexus-chat-home", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat-home__head", children: [
      /* @__PURE__ */ s("h2", { children: se("home.title") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: De, children: se("home.refresh") })
    ] }),
    /* @__PURE__ */ s("div", { className: "nexus-chat-home__grid", children: Pe.map((z) => {
      var he, Me, be;
      const ye = ke[z.id], ce = (ye == null ? void 0 : ye.variant) || z.defaultVariant || ((Me = (he = z.variants) == null ? void 0 : he[0]) == null ? void 0 : Me.id);
      return /* @__PURE__ */ s(Hd, { label: se(z.titleKey), children: /* @__PURE__ */ u("section", { className: "nexus-chat-home__card", "aria-label": se(z.titleKey), children: [
        /* @__PURE__ */ u("header", { className: "nexus-chat-home__card-head", children: [
          /* @__PURE__ */ s("h3", { children: se(z.titleKey) }),
          z.id === "notifications" ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__card-actions", children: [
            typeof C == "boolean" ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                role: "switch",
                "aria-checked": C,
                className: `nexus-chat-home__switch${C ? " is-on" : ""}`,
                title: se("home.notifications.configure"),
                onClick: () => M == null ? void 0 : M(!C),
                disabled: !M,
                children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat-home__switch-knob", "aria-hidden": "true" }),
                  /* @__PURE__ */ s("span", { children: se(
                    C ? "home.notifications.on" : "home.notifications.off"
                  ) })
                ]
              }
            ) : null,
            j ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__iconbtn",
                title: se("home.notifications.configure"),
                "aria-label": se("home.notifications.configure"),
                onClick: j,
                children: /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "⚙" })
              }
            ) : null
          ] }) : null,
          (be = z.variants) != null && be.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__variants", role: "tablist", children: z.variants.map((Se) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": Se.id === ce,
              className: `nexus-chat-home__variant${Se.id === ce ? " is-on" : ""}`,
              onClick: () => Ge(z, Se),
              children: se(Se.titleKey)
            },
            Se.id
          )) }) : null
        ] }),
        /* @__PURE__ */ s(
          Gd,
          {
            def: z,
            state: ye,
            label: se,
            locale: N,
            openAgent: tt,
            openFile: Le,
            onOpenConversation: (Se, Ve) => {
              T ? T(Se, Ve) : Ve && tt(Ve);
            },
            onOpenApps: _,
            onReview: (Se) => {
              st(null), Te(""), pt(Se);
            },
            onOpenUrl: S,
            onInstallApp: D,
            onGrant: b,
            onOpenWidget: w,
            onAction: (Se, Ve) => void je(z, ce, Se, Ve),
            onRetry: () => void we(z, ce)
          }
        )
      ] }) }, z.id);
    }) }),
    Oe ? /* @__PURE__ */ s("div", { className: "nexus-chat-review-overlay", role: "dialog", "aria-modal": "true", "aria-label": Oe.title, children: /* @__PURE__ */ u("div", { className: "nexus-chat-review", children: [
      /* @__PURE__ */ s("h3", { children: Oe.title }),
      Oe.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat-review__summary", children: Oe.summary }) : null,
      (gt = Oe.details) != null && gt.length ? /* @__PURE__ */ s("dl", { className: "nexus-chat-review__details", children: Oe.details.map((z) => /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ s("dt", { children: z.label }),
        /* @__PURE__ */ s("dd", { children: z.value })
      ] }, `${z.label}:${z.value}`)) }) : null,
      Ot ? /* @__PURE__ */ s("p", { className: "nexus-chat-review__error", role: "alert", children: Ot }) : null,
      Oe.deny ? /* @__PURE__ */ u("label", { className: "nexus-chat-review__comment", children: [
        /* @__PURE__ */ s("span", { children: se("home.review.comment") }),
        /* @__PURE__ */ s(
          "textarea",
          {
            value: ht,
            onChange: (z) => Te(z.target.value),
            rows: 3
          }
        )
      ] }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat-review__actions", children: [
        /* @__PURE__ */ s("button", { type: "button", onClick: () => pt(null), disabled: at, children: se("home.review.cancel") }),
        Oe.deny ? /* @__PURE__ */ s("button", { type: "button", onClick: () => void ze("deny"), disabled: at, children: se("home.review.deny") }) : null,
        Oe.approve ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "is-primary",
            onClick: () => void ze("approve"),
            disabled: at,
            children: se("home.review.approve")
          }
        ) : null
      ] })
    ] }) }) : null
  ] }) : null;
}
function Gd({
  def: e,
  state: t,
  label: n,
  locale: r,
  openAgent: a,
  openFile: o,
  onOpenConversation: i,
  onReview: l,
  onOpenApps: c,
  onOpenUrl: d,
  onInstallApp: m,
  onGrant: f,
  onOpenWidget: y,
  onAction: N,
  onRetry: v
}) {
  var C;
  if (!(t != null && t.result))
    return /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.loading") });
  const { result: p } = t;
  if (p.status === "permission" && p.gap) {
    const M = p.gap;
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: M.message }),
      M.kind === "install_app" ? /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => m == null ? void 0 : m(M.clientId),
          disabled: !m,
          children: n("home.install")
        }
      ) : /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => f == null ? void 0 : f(M),
          disabled: !f,
          children: n("home.grant")
        }
      )
    ] });
  }
  if (p.status === "error")
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: ((C = p.error) == null ? void 0 : C.message) || n("home.empty") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: v, children: n("home.retry") })
    ] });
  const S = zd(p.data), g = (M) => {
    var j;
    return ((j = e.itemActions) == null ? void 0 : j.call(e, M)) ?? [];
  }, T = p.stats ?? [], _ = p.total !== void 0 && p.total > S.length && !!y, w = T.length || _ ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__footer", children: [
    T.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__stats", children: T.map((M) => /* @__PURE__ */ u(
      "span",
      {
        className: `nexus-chat-home__stat nexus-chat-home__stat--${M.tone ?? "muted"}`,
        children: [
          /* @__PURE__ */ s("strong", { children: M.value }),
          " ",
          n(M.labelKey)
        ]
      },
      M.id
    )) }) : null,
    _ ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat-home__showall",
        onClick: () => y == null ? void 0 : y(e.id),
        children: n("home.showAll")
      }
    ) : null
  ] }) : null;
  if (p.status === "empty")
    return /* @__PURE__ */ u(xt, { children: [
      /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.empty") }),
      w,
      e.id === "apps" && c ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__footer", children: /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat-home__showall",
          onClick: c,
          children: n("home.apps.installMore")
        }
      ) }) : null
    ] });
  if (e.id === "recent-messages")
    return /* @__PURE__ */ u(xt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: S.map((M, j) => {
        const D = me(M.id) || String(j), b = M.review, R = me(M.conversationId), L = me(M.agentId), $ = typeof M.unreadCount == "number" ? M.unreadCount : void 0, U = sa(me(M.updatedAt), r), E = () => {
          b ? l(b) : R && i(R, L);
        };
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row nexus-chat-home__recent", children: [
          me(M.avatarUrl) ? /* @__PURE__ */ s(
            "img",
            {
              className: "nexus-chat-home__avatar",
              src: String(M.avatarUrl),
              alt: ""
            }
          ) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: oa(me(M.title)) }),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__row-main",
              onClick: E,
              disabled: !b && !R,
              children: [
                /* @__PURE__ */ s("strong", { children: me(M.title) }),
                me(M.subtitle) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(M.subtitle) }) : null
              ]
            }
          ),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
            me(M.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(M.identityLabel) }) : null,
            $ ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__count", children: $ }) : null,
            U ? /* @__PURE__ */ s("span", { children: U }) : null,
            b ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__linkbtn",
                onClick: () => l(b),
                children: n("home.review.open")
              }
            ) : null
          ] })
        ] }, D);
      }) }),
      w
    ] });
  if (e.id === "notifications")
    return /* @__PURE__ */ u(xt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: S.map((M, j) => {
        const D = me(M.id) || String(j), b = M.read === !0, R = me(M.priority), L = me(M.sourceLabel), $ = me(M.body), U = sa(me(M.createdAt), r), E = Vd(M.tags), B = g(M).find((H) => H.id === "mark-read");
        return /* @__PURE__ */ u(
          "li",
          {
            className: `nexus-chat-home__notif${b ? "" : " is-unread"}`,
            children: [
              me(M.avatarUrl) ? /* @__PURE__ */ s(
                "img",
                {
                  className: "nexus-chat-home__avatar",
                  src: String(M.avatarUrl),
                  alt: ""
                }
              ) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: oa(L || me(M.title)) }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-copy", children: [
                /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-title", children: [
                  R ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat-home__priority nexus-chat-home__priority--${R.toLowerCase()}`,
                      children: R
                    }
                  ) : null,
                  /* @__PURE__ */ s("strong", { children: me(M.title) })
                ] }),
                L ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: L }) : null,
                $ ? /* @__PURE__ */ s("p", { className: "nexus-chat-home__clamp", children: $ }) : null,
                E.length ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__tags", children: E.slice(0, 3).map((H) => /* @__PURE__ */ s("span", { className: "nexus-chat-home__tag", children: H }, H)) }) : null
              ] }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
                me(M.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(M.identityLabel) }) : null,
                U ? /* @__PURE__ */ s("span", { children: U }) : null,
                !b && B ? /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat-home__linkbtn",
                    onClick: () => N(B, M),
                    children: n(B.titleKey)
                  }
                ) : null
              ] })
            ]
          },
          D
        );
      }) }),
      w
    ] });
  if (e.id === "apps")
    return /* @__PURE__ */ u(xt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: S.map((M, j) => {
        const D = me(M.clientId) || String(j), b = me(M.name), R = Array.isArray(M.agents) ? M.agents : [], L = R.length ? me(R[0].id) : void 0, $ = me(M.homepageUrl), U = me(M.logoUrl);
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__app", children: [
          U ? /* @__PURE__ */ s("img", { className: "nexus-chat-home__logo", src: U, alt: "" }) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__logo nexus-chat-home__logo--fallback", children: oa(b) }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-body", children: [
            /* @__PURE__ */ s("strong", { children: b }),
            me(M.tagline) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(M.tagline) }) : null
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
            $ ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => d == null ? void 0 : d($),
                disabled: !d,
                children: n("home.apps.open")
              }
            ) : null
          ] })
        ] }, D);
      }) }),
      w,
      c ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__footer", children: /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat-home__showall",
          onClick: c,
          children: n("home.apps.installMore")
        }
      ) }) : null
    ] });
  const A = e.id === "recent-files";
  return /* @__PURE__ */ u(xt, { children: [
    /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: S.map((M, j) => {
      const D = me(M.id) || me(M.clientId) || String(j), b = me(M.title) || me(M.name) || me(M.leadTitle) || D, R = me(M.subtitle) || me(M.body) || me(M.tagline), L = sa(
        me(M.updatedAt) || me(M.createdAt) || me(M.dueAt),
        r
      ), $ = me(M.deepLink) || me(M.openPath), U = me(M.source), E = A ? me(M.sourceName) || n(U === "data_room" ? "home.recentFiles.dataRoom" : U === "workspace" ? "home.recentFiles.workspace" : "home.recentFiles.storage") : void 0, B = g(M);
      return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat-home__row-main",
            onClick: () => {
              if (A) {
                const V = me(M.url);
                o({
                  id: D,
                  name: me(M.name) || b,
                  mimeType: me(M.contentType),
                  url: V,
                  downloadUrl: V,
                  openPath: me(M.openPath)
                });
                return;
              }
              $ && (d == null || d($));
            },
            disabled: !$ && !A,
            children: [
              /* @__PURE__ */ s("strong", { children: b }),
              E ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__source", children: E }) : null,
              R ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: R }) : null
            ]
          }
        ),
        /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
          me(M.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(M.identityLabel) }) : null,
          me(M.status) ? /* @__PURE__ */ s("span", { children: String(M.status) }) : null,
          L ? /* @__PURE__ */ s("span", { children: L }) : null,
          B.map((V) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__linkbtn",
              onClick: () => N(V, M),
              children: n(V.titleKey)
            },
            V.id
          ))
        ] })
      ] }, D);
    }) }),
    w
  ] });
}
const Yd = {
  ...Gc,
  adminPanels: !1,
  homeDashboard: !0
};
function Jd(e) {
  return { ...Yd, ...e || {} };
}
function Xd(e) {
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
function Qd(e) {
  return Bi(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function Zd(e) {
  const t = Gi(e), n = t.panels[t.activePanelIndex] || null;
  return { state: t, panel: n };
}
const ia = {
  info: (e, t) => {
    console.info(e, t);
  },
  warn: (e, t) => {
    console.warn(e, t);
  }
};
function eh(e) {
  var X;
  const t = K(null);
  t.current || (t.current = Yc());
  const n = t.current, r = K(Jc({ logger: ia })), [a, o] = k(0), [i, l] = k("disconnected"), [c, d] = k(!1), [m, f] = k(!1), y = K(!1), N = K(!1), v = () => o((ee) => ee + 1), {
    chat: p,
    client: S,
    conversationId: g,
    contactId: T,
    contactStatus: _,
    streaming: w,
    nexusUnavailable: A,
    fallbackTransport: C
  } = e;
  W(() => (d(p.hasLiveStream()), p.subscribe(() => {
    d(p.hasLiveStream());
  })), [p]);
  const M = K(e.onInboxEvent);
  M.current = e.onInboxEvent, W(() => {
    if (!(S != null && S.send)) return;
    const ee = new Xc();
    return Qc({
      client: S,
      streamResolver: ee,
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
        var se;
        return (se = M.current) == null ? void 0 : se.call(M, ie);
      },
      onConnectionStatus: (ie) => l(ie)
    });
  }, [p, S]);
  const j = Zc({
    contactStatus: _,
    activityConnectionStatus: i,
    liveStreamConnected: c
  }), D = eu({ conversationId: g, contactId: T }), b = A || tu(C), R = nu({
    hostUnavailable: b,
    presence: j,
    nexusReplyDelivered: m
  }), L = n.listForThread(D), $ = ru({
    count: L.length,
    lastError: (X = L[0]) == null ? void 0 : X.lastError,
    presence: j,
    nexusReplyDelivered: m
  }), U = re(() => {
    f((ee) => mr(ee, { type: "nexus_reply" })), y.current = !1;
  }, []), E = re(() => {
    let ee = !1;
    try {
      ee = p.hasLiveStream();
    } catch {
      ee = !1;
    }
    f((ie) => mr(ie, { type: "transport_failure", liveStreamConnected: ee }));
  }, [p]), B = re(
    async (ee) => {
      if (N.current) return;
      const ie = n.listForThread(D);
      if (ie.length) {
        N.current = !0;
        try {
          if (await au({
            items: ie,
            reason: ee,
            threadKey: D,
            metrics: r.current,
            logger: ia,
            shouldSend: (ke) => n.list().some((Ce) => Ce.id === ke.id),
            send: async (ke) => {
              const Ce = await p.sendMessage(ke.text, {
                conversationId: g || void 0,
                contactId: T || void 0,
                attachments: ke.attachmentRefs,
                ...ke.modelOverride ? { modelOverride: ke.modelOverride } : {},
                ...ke.reasoningEffort ? { reasoningEffort: ke.reasoningEffort } : {},
                bypassFallback: !0
              });
              return Ce.ok && Ce.transport !== "fallback" && f((Pe) => mr(Pe, { type: "nexus_reply" })), Ce;
            },
            onSent: (ke) => n.remove(ke.id),
            onFailed: (ke, Ce) => n.markError(ke.id, Ce)
          }) === "failed") {
            let ke = !1;
            try {
              ke = p.hasLiveStream();
            } catch {
              ke = !1;
            }
            f(
              (Ce) => mr(Ce, { type: "transport_failure", liveStreamConnected: ke })
            );
          }
        } finally {
          N.current = !1, v();
        }
      }
    },
    [p, T, g, n, D]
  );
  W(() => {
    if (!(j === "online" || m)) {
      y.current = !1;
      return;
    }
    su({
      pending: n.listForThread(D).length,
      streaming: w,
      presence: j,
      nexusReplyDelivered: m,
      flushAttempted: y.current
    }) && (y.current = !0, B("auto"));
  }, [B, m, j, n, a, w, D]);
  const H = re(() => {
    y.current = !0, B("manual");
  }, [B]), V = re(() => {
    const ee = n.cancelThread(D);
    if (!ee.length) {
      ia.warn("outgoing_queue_cancel_empty", { threadKey: D });
      return;
    }
    const ie = ee.map((se) => se.localTurnId).filter((se) => !!se);
    ie.length && p.discardLocalUnsentTurns(ie), r.current.record("cancelled", ee.length), v();
  }, [p, n, D]), pe = re(() => {
    r.current.record("enqueued"), v();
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
    threadKey: D,
    retry: H,
    cancel: V,
    noteNexusReply: U,
    noteTransportFailure: E,
    noteQueued: pe
  };
}
function Rr(e, t = Bt) {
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
const th = 4e3;
function Mt(e) {
  return !!e && typeof e == "object";
}
function nh(e) {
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
function rh(e) {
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
      const n = nh(t.identities);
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
      return { type: "pageSitemap", pages: ah(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: oh(t.screen) };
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
      return ih(t);
    default:
      return null;
  }
}
function ah(e) {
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
function sh(e) {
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
function oh(e) {
  if (!Mt(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(sh).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function ih(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, th);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let Yi = [];
function Ha() {
  return typeof window > "u" ? Yi : window.__ANX_PENDING_HOST_MSGS || [];
}
function Wa(e) {
  if (typeof window > "u") {
    Yi = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function lh(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = Ha();
  Wa([...t.filter((n) => n.type !== e.type), e]);
}
function ch() {
  const e = Ha();
  return Wa(e.filter((t) => t.type === "prefillComposer")), e;
}
function uh(e) {
  Wa(Ha().filter((t) => t.type !== e));
}
function Ji(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = rh(n.data);
    r && (lh(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of ch())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function Wy(e, t) {
  const n = Ji({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const dh = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function hh(e, t) {
  var a;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && dh.has(r.contactType) ? r.contactId : ((a = e.selectedAgentId) == null ? void 0 : a.trim()) || "";
}
function fh(e, t) {
  var a;
  const n = hh(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function mh(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = fh(n, e.message.contactId);
    t = !!r, r && en(e.chat, r).catch((a) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: a instanceof Error ? a.message : String(a)
      });
    });
  } finally {
    uh("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function ph(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function gh(e, t) {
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
function yh(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function vh(e, t) {
  if (t != null && t.length) {
    const n = ou(e, t), r = new Map(n.map((a, o) => [a.contactId, o]));
    return [...e].sort(
      (a, o) => (r.get(a.id) ?? 999) - (r.get(o.id) ?? 999)
    );
  }
  return [...e].sort((n, r) => {
    const a = n.unreadCount || 0, o = r.unreadCount || 0;
    return o !== a ? o - a : n.name.localeCompare(r.name, void 0, { sensitivity: "base" });
  });
}
function Vt({
  src: e,
  assetId: t,
  alt: n = "",
  className: r,
  style: a,
  fallback: o = null
}) {
  const [i, l] = k(!1), [c, d] = k(() => e ? vo(e) ? null : e : null);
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
    return d(null), Ud(e, { assetId: t }).then((y) => {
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
  }, [e, t]), !c || i ? /* @__PURE__ */ s(xt, { children: o }) : /* @__PURE__ */ s("img", { src: c, alt: n, className: r, style: a, onError: () => l(!0) });
}
function bh(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function _h({
  contact: e,
  active: t,
  highlighted: n,
  onOpen: r,
  onContext: a,
  onLongPress: o
}) {
  var d, m;
  const i = ((m = (d = e.name) == null ? void 0 : d.slice(0, 1)) == null ? void 0 : m.toUpperCase()) || "?", l = K(null), c = () => {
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
        /* @__PURE__ */ s("div", { className: "nexus-chat__avatar", children: e.avatarUrl ? /* @__PURE__ */ s(Vt, { src: e.avatarUrl, alt: "", fallback: i }) : i }),
        /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: e.name }),
          /* @__PURE__ */ s("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: e.type })
        ] }),
        (e.unreadCount || 0) > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__badge", children: e.unreadCount }) : null
      ]
    }
  );
}
function xh({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: a,
  slots: o,
  onActionSheet: i
}) {
  const l = vh(t, n), c = o == null ? void 0 : o.contactRow, d = async (m) => {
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
      _h,
      {
        contact: m,
        active: f,
        highlighted: Ba(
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
ja.setOptions({ gfm: !0, breaks: !0 });
const Ih = "nexus-chat-markdown";
function Ch(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var a;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (a = n.parentNode) == null || a.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function wh(e) {
  const t = ja.parse(String(e || ""), { async: !1 }), n = Wi.sanitize(t, { USE_PROFILES: { html: !0 } });
  return Ch(n);
}
function kh(e) {
  return e === "error" || e === "reverted";
}
function Nh(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function Sh(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return lu(t);
}
function Ah(e) {
  const t = e.runs, n = t.filter((i) => kh(i.status)).length, r = Nh(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: a, plain: o } = iu(t);
  if (!e.expanded) {
    const i = e.streaming, l = [...t].reverse().find((d) => d.status === "running") ?? t[t.length - 1], c = l && "tool" in l && l.tool || "a tool";
    return {
      mode: i ? "working" : "summary",
      items: a.map((d) => ({ run: d, fadeLevel: 0 })),
      hiddenCount: o.length,
      errorCount: n,
      summary: i ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: i ? null : Sh(t)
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
function Th({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = cu(e.result), [a, o] = k(Date.now()), [i, l] = k(!1), [c, d] = k(null), [m, f] = k(!1);
  if (W(() => {
    if (!r || r.wakeUp) return;
    const S = window.setInterval(() => o(Date.now()), 250);
    return () => window.clearInterval(S);
  }, [r]), W(() => {
    !r || r.wakeUp || m || !t || uo(r, a) && (f(!0), p());
  }, [r, a, t, m]), !Oi(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ s("span", { children: "Check-back complete" }) });
  const y = uu(r, a), N = du(r, a), v = uo(r, a);
  async function p() {
    if (!(!t || i)) {
      l(!0), d(null);
      try {
        await n.triggerCheckBack(t);
      } catch (S) {
        hu(S) ? d(null) : d(S instanceof Error ? S.message : String(S));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: "Check-back" }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ s("div", { children: y && !v ? fu(N / 1e3) : v ? "Due now" : "—" })
    ] }),
    t ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn",
        disabled: i,
        onClick: () => void p(),
        children: i ? "Triggering…" : "Resume now"
      }
    ) : null,
    c ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: c }) : null
  ] });
}
function Mh({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, o] = k(!1), i = t ?? a, l = mu(r);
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
function Eh({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = pu(e.result), [a, o] = k(""), [i, l] = k(!1), [c, d] = k(!1), [m, f] = k(!1), [y, N] = k(null);
  if (!r) return null;
  const v = async () => {
    if (!(c || m)) {
      d(!0), N(null);
      try {
        const p = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: a.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!p.ok) {
          N(p.message || "Could not mark as not applicable");
          return;
        }
        f(!0), l(!1);
      } catch (p) {
        N(p instanceof Error ? p.message : String(p));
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
          onClick: () => l((p) => !p),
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
          onChange: (p) => o(p.target.value),
          onKeyDown: (p) => {
            p.key === "Enter" && v();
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
    y ? /* @__PURE__ */ s("span", { className: "nexus-chat__error", children: y }) : null
  ] });
}
function _o(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function Rh({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [o, i] = k(() => _o(a));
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
      /* @__PURE__ */ s(Th, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = gu(e.result), d = yu(e), m = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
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
    vu(e) ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(Mh, { ...bu(e) }) }) : null,
    t ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(Eh, { run: e, chat: t, conversationId: n }) }) : null,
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
function Ph({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: a
}) {
  const [o, i] = k(!1), l = Ah({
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
              Rh,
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
const Lh = 80, Uh = 48;
function $h(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function Bh(e, t) {
  const n = $h(e), r = "mimeType" in e && e.mimeType || null;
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
  autoVoice: m,
  onCancelSpeak: f,
  onToggleAutoVoice: y,
  onOpenVoiceSettings: N,
  chunkHighlight: v = !0
}) {
  const p = K(null), S = Rr(a ?? null), g = K(!0), T = K(a ?? null), _ = K(null), w = K(!1);
  if (Di(() => {
    const C = p.current;
    if (!C) return;
    const M = T.current !== (a ?? null);
    T.current = a ?? null;
    const j = _.current;
    if (!M && j) {
      const D = C.scrollHeight - j.height;
      D > 0 && (C.scrollTop += D), _.current = null, g.current = !1;
      return;
    }
    (M || g.current) && (C.scrollTop = C.scrollHeight, g.current = !0);
  }, [e, t, a]), W(() => {
    l || (w.current = !1);
  }, [l]), W(() => {
    if (!p.current || !t || !g.current) return;
    let M = 0;
    const j = () => {
      p.current && g.current && (p.current.scrollTop = p.current.scrollHeight, M = requestAnimationFrame(j));
    };
    return M = requestAnimationFrame(j), () => cancelAnimationFrame(M);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const A = () => {
    if (!c || !i || l || w.current) return;
    const C = p.current;
    w.current = !0, _.current = C ? { count: e.length, height: C.scrollHeight } : null, c();
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: p,
      className: "nexus-chat__thread",
      role: "log",
      "aria-live": "polite",
      onScroll: () => {
        const C = p.current;
        C && (g.current = C.scrollHeight - C.scrollTop - C.clientHeight <= Lh, C.scrollTop <= Uh && A());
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
          var L;
          const M = C.role === "user", j = !M && t && C === e[e.length - 1] && !((L = C.text) != null && L.trim()), D = _u(C), b = xu(C), R = C.id === d;
          return /* @__PURE__ */ u(
            "div",
            {
              "data-turn-id": C.id,
              className: `nexus-chat__turn nexus-chat__turn--${M ? "user" : "assistant"}${j ? " nexus-chat__turn--streaming" : ""}${D ? " nexus-chat__turn--voice" : ""}${b ? " nexus-chat__turn--chat-only" : ""}${R ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": D ? "voice" : b ? "chat_only" : void 0,
              style: R ? { position: "relative" } : void 0,
              children: [
                R ? /* @__PURE__ */ u("div", { className: "nexus-chat__speaking-controls", children: [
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
                  N ? /* @__PURE__ */ s("button", { type: "button", onClick: N, title: "Voice settings", "aria-label": "Voice settings", children: "⚙️" }) : null
                ] }) : null,
                C.senderName || D ? /* @__PURE__ */ u("div", { style: { fontSize: 11, color: "var(--nx-chat-muted)", marginBottom: 4 }, children: [
                  D ? /* @__PURE__ */ s("span", { title: "Spoken in a call", children: "🎙 " }) : null,
                  C.senderName
                ] }) : null,
                b ? /* @__PURE__ */ s(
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
                    className: Ih,
                    dangerouslySetInnerHTML: { __html: wh(C.text) }
                  }
                ) : null,
                (C.attachments || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: (C.attachments || []).map(($, U) => {
                  const E = Bh($, U);
                  return /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__chip nexus-chat__chip--clickable",
                      onClick: () => o == null ? void 0 : o(E),
                      children: E.name
                    },
                    `${C.id}-att-${U}`
                  );
                }) }) : null,
                (C.cards || []).map(($, U) => /* @__PURE__ */ u("article", { className: "nexus-chat__fallback-card", "data-nexus-card": $.kind || "card", children: [
                  $.title ? /* @__PURE__ */ s("strong", { children: $.title }) : null,
                  $.body ? /* @__PURE__ */ s("p", { children: $.body }) : null
                ] }, $.id || `${C.id}-card-${U}`)),
                /* @__PURE__ */ s(
                  Ph,
                  {
                    runs: C.toolEvents || [],
                    streaming: !!(t && C === e[e.length - 1] && !M),
                    chat: r,
                    conversationId: a,
                    onOpenFile: o
                  }
                ),
                R && v && S.chunk ? /* @__PURE__ */ s("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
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
function Xi(e, t) {
  const n = t.trim();
  return n ? e.trim() ? /\s$/.test(e) ? `${e}${n}` : `${e} ${n}` : n : e;
}
const Qi = "anx.chat.dictation", Zi = "anx.chat.listCollapsed", Dh = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function Oh(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function el(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function xo(e) {
  return e ? Oh(e).some((r) => Dh.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function Fh(e) {
  const t = Da(e || []);
  return t.find((r) => el(r).includes("whisper")) || t[0] || null;
}
function jh(e) {
  var i, l;
  const t = e.models || [], n = Da(t), r = ((i = e.prefs) == null ? void 0 : i.sttModelId) || "", a = n.find((c) => c.id === r || c.modelRef === r) || Fh(n), o = ((l = e.prefs) == null ? void 0 : l.method) || "phone";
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
function qh(e, t) {
  try {
    e.setItem(Zi, t ? "1" : "0");
  } catch {
  }
}
function Hh(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function Wh(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function Co(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function zh(e) {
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
function Vh(e, t) {
  try {
    e.setItem(Qi, JSON.stringify(t));
  } catch {
  }
}
function Kh() {
  return !1;
}
const tl = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function Gh(e, t) {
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
function Yh(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && tl.has(n.status)))
      return n;
  }
  return null;
}
function Jh(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function Xh(e, t) {
  var l, c, d, m, f, y, N;
  const n = Yh(e), r = !!(t != null && t.callSid && t.status && !tl.has(t.status)), a = n == null ? void 0 : n.dialIn, o = ((l = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : l.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, i = ((d = a == null ? void 0 : a.accessCode) == null ? void 0 : d.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((m = n == null ? void 0 : n.toMasked) == null ? void 0 : m.trim()) || null,
    dialIn: o || i ? { phone: o, accessCode: i } : null,
    error: n ? ((f = n.errorMessage) == null ? void 0 : f.trim()) || ((y = t == null ? void 0 : t.errorMessage) == null ? void 0 : y.trim()) || null : ((N = t == null ? void 0 : t.errorMessage) == null ? void 0 : N.trim()) || Jh(e)
  };
}
function Pr() {
  return window;
}
function ka() {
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
function Qh(e = 1500) {
  return ka() ? Promise.resolve(!0) : nl() ? new Promise((t) => {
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
function Zh(e) {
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
function ef(e) {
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
function tf(e) {
  Lr({ type: "speechStop", requestId: e });
}
function ko(e) {
  Lr({ type: "speechCancel", requestId: e });
}
function nf() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function rf(e) {
  const t = e.now ?? (() => Date.now()), { recorder: n, releaseStream: r, mimeType: a } = e, o = [], i = t();
  let l = () => {
  }, c = () => {
  };
  const d = new Promise((v, p) => {
    l = v, c = p;
  });
  let m = !1, f = !1;
  const y = (v) => {
    m || (m = !0, r(), v ? c(v) : l(new Blob(o, { type: n.mimeType || a })));
  };
  n.ondataavailable = (v) => {
    v.data.size && o.push(v.data), e.onChunk && v.data.size && v.data.arrayBuffer().then((p) => {
      var S;
      return (S = e.onChunk) == null ? void 0 : S.call(e, p);
    }).catch(() => {
    });
  }, n.onerror = () => y(new Error("Recording failed.")), n.onstop = () => y();
  const N = () => {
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
    stop: () => (N(), d),
    cancel: N,
    elapsedMs: () => Math.max(0, t() - i)
  };
}
async function af(e) {
  var o;
  if (typeof navigator > "u" || !((o = navigator.mediaDevices) != null && o.getUserMedia))
    throw new zt("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new zt("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (i) {
    throw new zt(Iu(i));
  }
  const n = nf(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), a = rf({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((i) => i.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), a;
}
async function sf(e, t) {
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
function of({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...It(t, e), children: /* @__PURE__ */ s("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function al({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...It(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ s("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ s("path", { d: "M12 18v3.5" })
  ] });
}
function sl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...It(t, e), children: /* @__PURE__ */ s("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function Na({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...It(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ s("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ s("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function ol({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...It(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ s("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function No({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...It(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M12 20V4" }),
    /* @__PURE__ */ s("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function lf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...It(t, e), children: /* @__PURE__ */ s("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function cf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...It(t, e), children: /* @__PURE__ */ s("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function uf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...It(t, e), children: /* @__PURE__ */ s("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function df({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...It(t, e), children: /* @__PURE__ */ s("path", { d: "M12 5v14M5 12h14" }) });
}
function hf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...It(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ s("path", { d: "m16 16 4 4" })
  ] });
}
function ff({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...It(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function mf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...It(t, e), children: [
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
function pf(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function gf(e) {
  return e !== "off";
}
function yf(e) {
  return e === "clear_queue";
}
const la = {
  speaking: !1,
  text: null,
  turnId: null,
  agentId: null,
  audioUrl: null,
  chunk: null
};
function vf(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function bf(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let a = { ...la }, o = !1, i = !1;
  const l = (v) => v ?? "__default__", c = (v) => {
    const p = { ...a, ...v };
    p.speaking === a.speaking && p.text === a.text && p.turnId === a.turnId && p.agentId === a.agentId && p.audioUrl === a.audioUrl && vf(p.chunk, a.chunk) || (a = p, r.forEach((S) => {
      try {
        S(a);
      } catch {
      }
    }));
  };
  function d(v) {
    const p = l(v);
    let S = t.get(p);
    return S || (S = e.createController(v), t.set(p, S)), S;
  }
  function m(v, p) {
    return v.chunk ? { ...v.chunk, status: p } : null;
  }
  async function f() {
    var v, p;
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
            const g = d(S.agentId);
            if (S.prepared && typeof g.playPrepared == "function") {
              const T = await S.prepared;
              T ? (c({ audioUrl: T.audioUrl }), await g.playPrepared(T.audioUrl)) : (await g.speak(S.text, { forceRecreate: !0 }), c({ audioUrl: ((v = g.getState) == null ? void 0 : v.call(g).audioUrl) ?? null }));
            } else
              await g.speak(S.text, { forceRecreate: !0 }), c({ audioUrl: ((p = g.getState) == null ? void 0 : p.call(g).audioUrl) ?? null });
          } catch (g) {
            console.warn("[chat] auto-speak chunk failed", g);
          }
          S.chunk && c({ chunk: m(S, "done") });
        }
      } finally {
        o = !1, n.length === 0 && c({ ...la });
      }
    }
  }
  const y = () => {
    for (const v of t.values())
      try {
        v.cancel();
      } catch {
      }
  }, N = () => {
    var v;
    for (const p of n)
      try {
        (v = p.prepareAbort) == null || v.abort();
      } catch {
      }
  };
  return {
    speak(v, p, S = null, g = null) {
      var C;
      const T = String(v || "").trim();
      if (!T) return;
      i = !1;
      const _ = l(p);
      if (!(!!S && n.some((M) => l(M.agentId) === _ && M.turnId === S))) {
        for (let M = n.length - 1; M >= 0; M -= 1)
          if (l(n[M].agentId) === _) {
            try {
              (C = n[M].prepareAbort) == null || C.abort();
            } catch {
            }
            n.splice(M, 1);
          }
      }
      const A = { text: T, agentId: p, turnId: S, chunk: g };
      if (e.parallel !== !1) {
        const M = d(p);
        if (typeof M.prepare == "function") {
          const j = typeof AbortController < "u" ? new AbortController() : void 0;
          A.prepareAbort = j, A.prepared = M.prepare(T, { signal: j == null ? void 0 : j.signal }).catch(() => null);
        }
      }
      n.push(A), f();
    },
    interrupt() {
      var p;
      const v = pf(((p = e.getInterruptPolicy) == null ? void 0 : p.call(e)) ?? "skip_current");
      gf(v) && (y(), yf(v) && (N(), n.length = 0));
    },
    cancel() {
      i = !0, N(), n.length = 0, y(), c({ ...la });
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
const cl = "anx-chat-auto-voice";
function zy(e = !1) {
  try {
    const t = localStorage.getItem(cl);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function Vy(e) {
  try {
    localStorage.setItem(cl, e ? "1" : "0");
  } catch {
  }
}
function ul(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function _f(e) {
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
    chunkingConfig: d = Cu,
    idleTimeoutMs: m = 15 * 60 * 1e3,
    store: f = Bt
  } = e, y = K(r);
  y.current = r;
  const N = K(a);
  N.current = a;
  const v = K(n);
  v.current = n;
  const p = K(t);
  p.current = t;
  const S = K(d);
  S.current = d;
  const g = K(null);
  g.current === null && (g.current = bf({
    createController: (R) => y.current(R),
    getInterruptPolicy: () => {
      var R;
      return ((R = N.current) == null ? void 0 : R.call(N)) ?? "skip_current";
    },
    parallel: S.current.parallel
  }));
  const T = g.current, [_, w] = k(() => T.getState());
  W(() => T.subscribe((L) => {
    w(L);
    const $ = p.current;
    $ && (L.speaking && L.text ? f.speakingStart($, L.turnId ?? "", L.text, {
      agentId: L.agentId,
      source: "auto",
      chunk: L.chunk,
      audioUrl: L.audioUrl
    }) : f.speakingEnd($, { source: "auto" }), L.chunk && f.chunkProgress($, L.chunk, L.audioUrl));
  }), [T, f]), W(() => t ? f.subscribe((L) => {
    if (L.conversationId === t) {
      if (L.type === "cancel-speech") {
        T.cancel();
        return;
      }
      L.type === "auto-voice-toggle" && !L.enabled && T.cancel();
    }
  }) : void 0, [t, T, f]), W(() => {
    l || T.cancel();
  }, [l, T]);
  const A = K(/* @__PURE__ */ new Map()), C = K(/* @__PURE__ */ new Map());
  W(() => {
    var ee;
    if (!l || !c) return;
    const R = o[o.length - 1];
    if (!R || R.role !== "assistant" || !((ee = R.text) != null && ee.trim())) return;
    const L = R.text.trim(), $ = ul(R), U = p.current, E = _f(L);
    if (!i && U && f.isSpoken(U, E)) return;
    const B = o.lastIndexOf(R), H = [...o.slice(0, B)].reverse().find((ie) => ie.role === "user");
    if (U && H && !f.isLocalUserTurn(U, wu(H.text || ""))) {
      f.markSpoken(U, E);
      return;
    }
    if (U && f.isStandby(m)) {
      f.markSpoken(U, E);
      return;
    }
    let V = A.current.get($) ?? 0;
    const pe = ku(L, S.current).length;
    let X = C.current.get($) ?? 0;
    for (; ; ) {
      const ie = Nu(L, V, i, S.current);
      if (!ie) break;
      V = ie.to, A.current.set($, V);
      const se = X;
      if (X += 1, C.current.set($, X), ie.skip) {
        U && f.chunkProgress(U, {
          index: se,
          total: pe,
          from: ie.from,
          to: ie.to,
          status: "done"
        });
        continue;
      }
      T.speak(ie.text, v.current, R.id ?? null, {
        index: se,
        total: pe,
        from: ie.from,
        to: ie.to
      });
    }
    !i && V >= L.length && U && f.markSpoken(U, E);
  }, [l, c, i, o, T, f, m]);
  const [M, j] = k(() => l && f.isStandby(m));
  W(() => {
    var E;
    const R = () => j(l && f.isStandby(m));
    R();
    const L = f.getLastLocalActivityAt();
    if (L == null) return;
    const $ = Math.max(0, L + m - Date.now()), U = setTimeout(R, $ + 1e3);
    return (E = U.unref) == null || E.call(U), () => clearTimeout(U);
  }, [f, m, o, i, l]);
  const D = re(() => {
    T.cancel();
  }, [T]), b = re(() => {
    T.interrupt();
  }, [T]);
  return {
    queue: T,
    speaking: _.speaking,
    speakingText: _.text,
    speakingTurnId: _.turnId,
    cancel: D,
    interrupt: b,
    standby: M
  };
}
const xf = "Hi, this is how I sound.";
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
  const [f, y] = k(null), [N, v] = k([]), [p, S] = k([]), [g, T] = k(!1), [_, w] = k(null), [A, C] = k(""), [M, j] = k(""), [D, b] = k(!1), [R, L] = k(!1), [$, U] = k(null), [E, B] = k(null), H = K(null), V = re(() => {
    const Z = H.current;
    if (Z) {
      try {
        Z.pause(), Z.src = "";
      } catch {
      }
      H.current = null;
    }
  }, []);
  W(() => {
    if (!e) return;
    let Z = !1;
    return T(!0), w(null), U(null), B(null), (async () => {
      try {
        const [_e, we] = await Promise.all([
          r ? Su(n, { agentId: r, virtualAgentId: a }).catch(() => null) : Promise.resolve(null),
          Fi(n, "tts").catch(() => [])
        ]);
        if (Z) return;
        y(_e), v(we), C((_e == null ? void 0 : _e.ttsModelId) ?? ""), j((_e == null ? void 0 : _e.ttsVoicePreset) ?? "");
      } catch (_e) {
        Z || w(pr(_e) || "Could not load voice settings.");
      } finally {
        Z || T(!1);
      }
    })(), () => {
      Z = !0;
    };
  }, [e, n, r, a]), W(() => {
    if (!e) return;
    const Z = A || (f == null ? void 0 : f.effectiveTtsModelId) || i || "";
    if (!n || !Z) {
      S([]);
      return;
    }
    let _e = !1;
    return Au(n, { modelId: Z }).then((we) => {
      _e || S(we.voices);
    }).catch(() => {
      _e || S([]);
    }), () => {
      _e = !0;
    };
  }, [e, n, A, f == null ? void 0 : f.effectiveTtsModelId, i]), W(() => V, [V, A]);
  const pe = (f == null ? void 0 : f.canAdjust) !== !1 && !!r, X = !!(f != null && f.ttsModelId), ee = ge(
    () => {
      var Z;
      return A || (f == null ? void 0 : f.effectiveTtsModelId) || i || ((Z = N.find((_e) => _e.runnable !== !1)) == null ? void 0 : Z.id) || "";
    },
    [A, f == null ? void 0 : f.effectiveTtsModelId, i, N]
  ), ie = ge(
    () => M || (A ? "" : f == null ? void 0 : f.effectiveVoicePreset) || (A ? "" : l) || "",
    [M, A, f == null ? void 0 : f.effectiveVoicePreset, l]
  ), se = ge(() => {
    const Z = p.map((we) => ({ id: we.id, title: we.title || we.id })), _e = M.trim();
    return _e && !Z.some((we) => we.id === _e) && Z.unshift({ id: _e, title: `${_e} (custom)` }), Z;
  }, [p, M]), ke = re(async () => {
    if (!(!n || !r)) {
      b(!0), U(null), B(null);
      try {
        const Z = A ? await Tu(n, {
          agentId: r,
          ttsModelId: A,
          ttsVoicePreset: M.trim() || null,
          virtualAgentId: a
        }) : await fo(n, { agentId: r, virtualAgentId: a });
        y(Z), C((Z == null ? void 0 : Z.ttsModelId) ?? ""), j((Z == null ? void 0 : Z.ttsVoicePreset) ?? ""), B(A ? "Voice saved." : "Reset to the agent default."), m == null || m();
      } catch (Z) {
        U(pr(Z) || "Could not save voice settings.");
      } finally {
        b(!1);
      }
    }
  }, [n, r, a, A, M, m]), Ce = re(async () => {
    if (!(!n || !r)) {
      b(!0), U(null), B(null);
      try {
        const Z = await fo(n, { agentId: r, virtualAgentId: a });
        y(Z), C(""), j(""), B("Reset to the agent default."), m == null || m();
      } catch (Z) {
        U(pr(Z) || "Could not reset voice settings.");
      } finally {
        b(!1);
      }
    }
  }, [n, r, a, m]), Pe = re(async () => {
    if (!(!n || !ee)) {
      V(), L(!0), U(null), B(null);
      try {
        const Z = await Mu(
          n,
          {
            model: ee,
            text: xf,
            voice: ie || void 0,
            voiceSampleRef: A ? void 0 : c ?? void 0,
            voiceSampleTranscript: A ? void 0 : d ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!Z.ok) {
          U(Z.errorMessage || "The voice test failed.");
          return;
        }
        H.current = await Eu(Z.audioUrl);
      } catch (Z) {
        U(pr(Z) || "The voice test failed.");
      } finally {
        L(!1);
      }
    }
  }, [
    n,
    ee,
    ie,
    A,
    c,
    d,
    V
  ]);
  if (!e) return null;
  const le = N.find((Z) => Z.id === ee) ?? null, Ke = (le == null ? void 0 : le.displayName) || ee || "—";
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__context-panel nexus-chat__tts-dialog",
      role: "dialog",
      "aria-label": "Voice settings",
      onClick: (Z) => Z.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ s("strong", { children: o ? `Voice · ${o}` : "Voice settings" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: t, "aria-label": "Close", children: "×" })
        ] }),
        g ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading voice settings…" }) : null,
        _ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: _ }) : null,
        g ? null : /* @__PURE__ */ u(xt, { children: [
          /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: X ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              Ke,
              ie ? ` · ${ie}` : ""
            ] }),
            !X && (f != null && f.effectiveTtsModelId) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
            !(f != null && f.effectiveTtsModelId) && !i ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "No model pinned; the subscription's first TTS model is used." }) : null
          ] }),
          pe ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Override for this agent" }),
            /* @__PURE__ */ u("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ s("span", { children: "Model" }),
              /* @__PURE__ */ u(
                "select",
                {
                  className: "nexus-chat__select",
                  value: A,
                  disabled: D || !n,
                  onChange: (Z) => {
                    C(Z.target.value), j("");
                  },
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Use agent default" }),
                    N.map((Z) => /* @__PURE__ */ s("option", { value: Z.id, children: Z.displayName || Z.id }, Z.id))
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
                  value: M,
                  disabled: D || !n || !ee,
                  onChange: (Z) => j(Z.target.value),
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Model default" }),
                    se.map((Z) => /* @__PURE__ */ s("option", { value: Z.id, children: Z.title }, Z.id))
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
                  onClick: () => void ke(),
                  children: D ? "Saving…" : "Save"
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: D || !n || !X,
                  onClick: () => void Ce(),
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
              disabled: R || !n || !ee,
              onClick: () => void Pe(),
              children: R ? "Testing…" : "Test voice"
            }
          ) }),
          $ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: $ }) : null,
          E ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: E }) : null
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
  onCancelQueue: y,
  onQueued: N,
  onNexusReply: v,
  onTransportFailure: p,
  modelOverride: S,
  reasoningEffort: g = null,
  reasoningLevels: T = null,
  onReasoningEffort: _,
  autoVoice: w = !1,
  onToggleAutoVoice: A,
  autoSpeak: C = !0,
  ttsEnabled: M = !0,
  idleTimeoutMs: j,
  speakFallback: D = null,
  chunkingConfig: b,
  voiceInterruptPolicy: R = "skip_current",
  textScaleDelta: L = 0,
  onTextScaleDelta: $,
  dictationEnabled: U = !0,
  dictationMethod: E = "phone",
  sttModelId: B = null,
  sttLive: H = !1,
  grantMissing: V = !1,
  dictationNote: pe = null,
  commandClient: X,
  onOpenFile: ee,
  callsEnabled: ie = !0,
  onRegisterDraftSetter: se
}) {
  var Pt, Lt, fe;
  const [ke, Ce] = k(""), [Pe, le] = k([]), [Ke, Z] = k(null), [_e, we] = k(null), [De, Ge] = k("idle"), tt = K(null), Le = K(null), je = K(null), Oe = K({
    agentId: null,
    virtualEmployeeId: null
  }), pt = K(R);
  pt.current = R;
  const ht = K(null), Te = K(null), at = K(null);
  W(() => {
    if (se)
      return se((I) => {
        Ce((G) => Xi(G, I));
      }), () => se(null);
  }, [se]), W(() => {
    const I = je.current;
    I && (I.style.height = "auto", I.style.height = `${Math.min(I.scrollHeight, 160)}px`);
  }, [ke]);
  const Et = ge(() => {
    if (Ke == null) return [];
    const I = Ke.toLowerCase();
    return t.filter((G) => G.name.toLowerCase().includes(I)).slice(0, 8);
  }, [t, Ke]), Ot = (I) => {
    const G = I.match(/@([^\s@[]*)$/);
    Z(G ? G[1] : null);
  }, st = re(async (I = !1) => {
    var Je;
    const G = ke.trim();
    if (!G && !Pe.length) return;
    const ve = Ru(G).cleanText || G, Ie = (wt, vt, ft) => {
      i.enqueue({
        threadKey: l,
        text: ve,
        attachmentRefs: Pe,
        modelOverride: S || void 0,
        reasoningEffort: g,
        localTurnId: ft,
        hold: wt,
        ...vt ? { lastError: vt } : {}
      }) && (ft && e.discardLocalUnsentTurns([ft]), Ce(""), le([]), N == null || N());
    };
    if (a && !I) {
      Ie("streaming");
      return;
    }
    let $e;
    try {
      w && ((Je = ht.current) == null || Je.interrupt()), $e = await e.sendMessage(ve, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: Pe.length ? Pe : void 0,
        ...S ? { modelOverride: S } : {},
        ...g ? { reasoningEffort: g } : {},
        ...m ? { bypassFallback: !0 } : {},
        ...w ? { voiceMode: !0 } : {},
        ...I ? { deliveryMode: "steer" } : {}
      });
    } catch (wt) {
      $e = { ok: !1, code: "exception", message: wt instanceof Error ? wt.message : "Nexus could not be reached. Try again shortly." };
    }
    if ($e.ok) {
      Ce(""), le([]), $e.transport !== "fallback" && (v == null || v());
      return;
    }
    if (!Pu({ code: $e.code, message: $e.message })) return;
    const Ye = $e.localTurnId || Lu(e.getState().turns);
    Ie("unreachable", $e.message, Ye), p == null || p();
  }, [
    m,
    e,
    r,
    n,
    S,
    v,
    N,
    p,
    Pe,
    g,
    i,
    a,
    ke,
    l
  ]), ze = async (I) => {
    if (!(I != null && I.length)) return;
    we(null);
    const G = Ou("conversation", {
      conversationId: n || void 0
    }), J = [];
    for (const ve of Array.from(I))
      try {
        const Ie = await e.uploadAttachment(ve, G);
        Ie != null && Ie.descriptor && J.push(Ie.descriptor);
      } catch (Ie) {
        we(Ie instanceof Error ? Ie.message : String(Ie));
      }
    le((ve) => [...ve, ...J]), tt.current && (tt.current.value = "");
  }, gt = (I) => {
    const G = `@[${I.name}](${I.id}) `;
    Ce((J) => J.replace(/@([^\s@[]*)$/, G)), Z(null);
  }, z = re((I) => {
    const G = I.trim();
    G && Ce((J) => J ? `${J} ${G}` : G);
  }, []), ye = re(async () => {
    if (!Te.current) {
      if (V) {
        we("Sign in with Nexus to chat.");
        return;
      }
      at.current = null, we(null), Ge("recording");
      try {
        if (E === "phone" && (ka() || nl()))
          if (ka()) {
            const G = Zh(typeof navigator < "u" ? navigator.language : "en-US");
            Te.current = {
              cancel: () => G.abort(),
              finish: async (J) => {
                if (!J) {
                  G.abort();
                  return;
                }
                const ve = G.stop();
                z(ve);
                const Ie = ra({
                  liveText: ve,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: G.error()
                });
                if (Ie.action === "fail") throw new zt(Ie.code);
              }
            };
          } else {
            const G = `stt_${Date.now()}`, J = ef(G);
            J.catch((ve) => {
              console.warn("anx.chat.dictation native speech ended", ve);
            }), Te.current = {
              cancel: () => ko(G),
              finish: async (ve) => {
                if (!ve) {
                  ko(G);
                  return;
                }
                tf(G);
                const Ie = await J;
                z(Ie);
                const $e = ra({
                  liveText: Ie,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1
                });
                if ($e.action === "fail") throw new zt($e.code);
              }
            };
          }
        else {
          if (E === "phone")
            throw new zt("speech-unavailable", { message: pe });
          {
            let G = "", J = null;
            if (H && X && B && E !== "direct") {
              const Ie = await Uu(X, { modelId: B }), $e = Array.isArray(Ie.endpoints) ? Ie.endpoints[0] : null;
              Ie.token && $e && (J = $u({
                wsUrl: $e,
                token: Ie.token,
                modelId: Ie.modelId || B,
                onPartial: (Ye) => {
                  G = Ye;
                },
                onFinal: (Ye) => {
                  G = `${G} ${Ye}`.trim();
                }
              }));
            }
            const ve = await af({
              onChunk: J ? (Ie) => J == null ? void 0 : J.send(Ie) : void 0
            });
            Te.current = {
              cancel: () => {
                ve.cancel(), J == null || J.close();
              },
              finish: async (Ie) => {
                var vt;
                if (!Ie) {
                  ve.cancel(), J == null || J.close();
                  return;
                }
                const $e = ve.elapsedMs(), Ye = await ve.stop();
                J == null || J.close();
                const Je = ra({
                  liveText: G,
                  blobBytes: Ye.size,
                  captureMs: $e,
                  rail: E === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(X && B)
                });
                if (Je.action === "fail")
                  throw new zt(
                    Je.code,
                    Je.code === "no-speech-model" ? { message: pe } : {}
                  );
                if (Je.action === "insert") {
                  z(Je.text);
                  return;
                }
                if (Je.action === "send-audio") {
                  const ft = await sf(Ye, "voice-message.webm"), it = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [ft],
                    ...S ? { modelOverride: S } : {},
                    ...g ? { reasoningEffort: g } : {},
                    bypassFallback: !0
                  });
                  if (!it.ok) throw new Error(it.message || "Could not send the recording.");
                  return;
                }
                Ge("working");
                let wt;
                try {
                  wt = await Bu(X, {
                    modelId: B,
                    audioBlob: Ye
                  });
                } catch (ft) {
                  const it = Ao(ft);
                  throw console.warn("anx.chat.dictation transcribe failed", it), new zt(Du(ft));
                }
                if (!((vt = wt.text) != null && vt.trim())) throw new zt("no-transcript");
                z(wt.text);
              }
            };
          }
        }
        const I = at.current;
        if (I && Te.current) {
          const G = Te.current;
          Te.current = null, await G.finish(I === "commit"), Ge("idle");
        }
      } catch (I) {
        Te.current = null, Ge("idle");
        const G = Ao(I) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", G), we(G);
      }
    }
  }, [
    z,
    e,
    X,
    r,
    n,
    E,
    pe,
    V,
    S,
    g,
    H,
    B
  ]), ce = re(async (I) => {
    const G = Te.current;
    if (Te.current = null, !G) {
      at.current = I ? "commit" : "cancel", Ge("idle");
      return;
    }
    Ge(I ? "working" : "idle");
    try {
      await G.finish(I);
    } catch (J) {
      const ve = J instanceof Error ? J.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", ve), we(ve);
    } finally {
      Ge("idle");
    }
  }, []), he = (I) => {
    if (I.button === 0) {
      I.preventDefault();
      try {
        I.currentTarget.setPointerCapture(I.pointerId);
      } catch {
      }
      ye();
    }
  }, Me = (I) => {
    if (De !== "recording" && De !== "cancel") return;
    const G = I.currentTarget.getBoundingClientRect(), J = Co(G, I.clientX, I.clientY);
    Ge(J ? "cancel" : "recording");
  }, be = (I) => {
    const G = I.currentTarget.getBoundingClientRect(), J = Co(G, I.clientX, I.clientY);
    ce(Wh({ leftTarget: J }) === "commit");
  }, Se = Gi(e), [Ve, St] = k(!1), [Ft, yt] = k(!1), de = Xh(Se.calls, e.getVoiceSurface()), ae = wo(t, r);
  Oe.current = {
    agentId: (ae == null ? void 0 : ae.agentId) ?? r ?? null,
    virtualEmployeeId: (ae == null ? void 0 : ae.virtualEmployeeId) ?? null
  };
  const nt = K(D);
  nt.current = D;
  const Rt = dl({
    conversationId: n ?? null,
    agentId: (ae == null ? void 0 : ae.agentId) ?? r ?? null,
    createController: (I) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const G = Oe.current, J = nt.current;
      return e.createSpeakTurn({
        agentId: I,
        virtualAgentId: (G == null ? void 0 : G.virtualEmployeeId) ?? null,
        fallbackModelId: (J == null ? void 0 : J.modelId) ?? null,
        fallbackVoiceId: (J == null ? void 0 : J.voiceId) ?? null,
        fallbackVoiceSampleRef: (J == null ? void 0 : J.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (J == null ? void 0 : J.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => pt.current,
    turns: Se.turns,
    streaming: !!a,
    autoVoice: w,
    enabled: C,
    idleTimeoutMs: j,
    chunkingConfig: b
  });
  ht.current = Rt;
  const O = re(
    async (I) => {
      if (St(!1), !ie) return;
      const G = wo(t, r);
      if (!G) {
        const J = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), we(J);
        return;
      }
      we(null);
      try {
        I === "browser" ? await e.startBrowserCall({
          agentId: G.agentId,
          conversationId: n || void 0,
          virtualAgentId: G.virtualEmployeeId
        }) : I === "phone" ? await e.createOutboundCall({
          agentId: G.agentId,
          conversationId: n || void 0,
          virtualAgentId: G.virtualEmployeeId
        }) : await e.prepareInboundCall(G.agentId);
      } catch (J) {
        const ve = J instanceof Error ? J.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: I, message: ve }), we(ve);
      }
    },
    [ie, e, r, t, n]
  ), ne = re(async () => {
    St(!1);
    const I = de.agentId, G = de.callSid;
    if (!(!I || !G)) {
      we(null);
      try {
        await e.endCall({ agentId: I, callSid: G });
      } catch (J) {
        const ve = J instanceof Error ? J.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: ve }), we(ve);
      }
    }
  }, [de.agentId, de.callSid, e]), At = {
    attachments: {
      pending: Pe.map((I, G) => ({ name: Gh(I, G) })),
      pick: () => {
        var I;
        return (I = tt.current) == null ? void 0 : I.click();
      },
      remove: (I) => le((G) => G.filter((J, ve) => ve !== I))
    },
    dictation: {
      phase: De,
      note: pe,
      onPointerDown: he,
      onPointerMove: Me,
      onPointerUp: be,
      onPointerCancel: () => void ce(!1)
    },
    call: {
      supported: !!(ie && ae),
      active: de.active,
      status: de.status,
      toMasked: de.toMasked,
      dialIn: de.dialIn,
      start: O,
      end: ne
    },
    error: _e || de.error
  }, Kt = d > 0 ? /* @__PURE__ */ u("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ s("span", { children: c || `${d} queued message${d > 1 ? "s" : ""}` }),
    /* @__PURE__ */ u("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => f == null ? void 0 : f(), children: "Retry" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => y == null ? void 0 : y(), children: "Cancel" })
    ] })
  ] }) : null, ot = /* @__PURE__ */ s(
    "input",
    {
      ref: tt,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (I) => void ze(I.target.files)
    }
  );
  if (o != null && o.composer) {
    const I = o.composer;
    return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
      Kt,
      /* @__PURE__ */ s(
        I,
        {
          chat: e,
          text: ke,
          setText: Ce,
          send: st,
          streaming: a,
          controls: At
        }
      ),
      ot
    ] });
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
    Kt,
    Pe.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: Pe.map((I, G) => {
      const J = I.filename || "attachment", ve = I.kind === "entity" ? I.previewUrl || I.url || I.downloadUrl || null : I.kind === "inline" ? `data:${I.mimeType};base64,${I.dataBase64}` : null;
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => ee == null ? void 0 : ee({
            id: I.kind === "entity" ? I.ref : `pending-${G}`,
            name: J,
            mimeType: "mimeType" in I ? I.mimeType : null,
            url: ve
          }),
          children: J
        },
        G
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__composer-wrap", children: [
      Et.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__mention-menu", role: "listbox", children: Et.map((I) => /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: "nexus-chat__mention-item",
          onClick: () => gt(I),
          children: [
            "@",
            I.name
          ]
        },
        I.id
      )) }) : null,
      De === "recording" || De === "cancel" ? /* @__PURE__ */ s("div", { className: "nexus-chat__record", role: "status", children: De === "cancel" ? "Release to cancel" : "Recording… release to insert, slide off to cancel" }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat__composer-box", children: [
        /* @__PURE__ */ s(
          "textarea",
          {
            ref: je,
            className: "nexus-chat__input",
            value: ke,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (I) => {
              Ce(I.target.value), Ot(I.target.value);
            },
            onKeyDown: (I) => {
              I.key === "Enter" && !I.shiftKey && (I.preventDefault(), st(I.metaKey || I.ctrlKey));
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
                  var I;
                  return (I = tt.current) == null ? void 0 : I.click();
                },
                "aria-label": "Attach files",
                title: "Attach files",
                children: /* @__PURE__ */ s(of, {})
              }
            ),
            U ? /* @__PURE__ */ s(
              "button",
              {
                ref: Le,
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__hold${De === "recording" ? " nexus-chat__hold--recording" : ""}${De === "cancel" ? " nexus-chat__hold--cancel" : ""}`,
                "aria-label": "Hold to talk",
                title: De === "recording" ? "Recording… release to insert" : "Hold to talk",
                disabled: De === "working",
                onPointerDown: he,
                onPointerMove: Me,
                onPointerUp: be,
                onPointerCancel: () => void ce(!1),
                onContextMenu: (I) => I.preventDefault(),
                children: /* @__PURE__ */ s(al, {})
              }
            ) : null,
            ie ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${de.active ? " is-on" : ""}`,
                "aria-label": de.active ? "End call" : "Call",
                title: de.active ? "End call" : "Call",
                "aria-expanded": Ve,
                disabled: !At.call.supported && !de.active,
                onClick: () => {
                  if (de.active) {
                    ne();
                    return;
                  }
                  St((I) => !I);
                },
                children: /* @__PURE__ */ s(sl, {})
              }
            ) : null,
            M ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${w ? " is-on" : ""}${Rt.speaking ? " is-speaking" : ""}${w && Rt.standby ? " is-standby" : ""}`,
                "aria-pressed": w ? "true" : "false",
                "aria-label": `Auto voice: ${w ? "on" : "off"}`,
                title: w ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  w && Rt.cancel(), A == null || A();
                },
                children: [
                  /* @__PURE__ */ s(Na, {}),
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
                onClick: () => yt(!0),
                children: /* @__PURE__ */ s(ol, {})
              }
            ) : null,
            $ ? /* @__PURE__ */ u(xt, { children: [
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
            T && T.length && _ ? /* @__PURE__ */ s(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: g ?? "",
                onChange: (I) => _(I.target.value),
                children: T.map((I) => /* @__PURE__ */ s("option", { value: I, children: xr(I) }, I))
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
                  we(null), e.cancelConversation({ conversationId: n }).catch((I) => we(I instanceof Error ? I.message : String(I)));
                },
                children: /* @__PURE__ */ s(cf, {})
              }
            ) : null,
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": a ? "Queue message" : "Send message",
                title: a ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !ke.trim() && !Pe.length,
                onClick: () => void st(),
                children: a ? /* @__PURE__ */ s(lf, {}) : /* @__PURE__ */ s(No, {})
              }
            ),
            a && (ke.trim() || Pe.length) ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void st(!0),
                children: /* @__PURE__ */ s(No, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (Pt = de.dialIn) != null && Pt.phone || (Lt = de.dialIn) != null && Lt.accessCode ? /* @__PURE__ */ u("div", { className: "nexus-chat__call-detail", role: "status", children: [
        de.dialIn.phone ? `Dial ${de.dialIn.phone}` : "Dial in",
        de.dialIn.accessCode ? ` · code ${de.dialIn.accessCode}` : ""
      ] }) : null,
      de.active && de.toMasked ? /* @__PURE__ */ s("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${de.toMasked}` }) : null,
      Ve && ie ? /* @__PURE__ */ u("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void O("browser"), children: "Browser call" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void O("phone"), children: "Call my phone" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void O("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    _e || de.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: _e || de.error }) : null,
    /* @__PURE__ */ s(
      hl,
      {
        open: Ft,
        onClose: () => yt(!1),
        client: X ?? null,
        agentId: (ae == null ? void 0 : ae.agentId) ?? r ?? null,
        virtualAgentId: (ae == null ? void 0 : ae.virtualEmployeeId) ?? null,
        agentName: ((fe = t.find((I) => I.id === r)) == null ? void 0 : fe.name) ?? null,
        fallbackModelId: (D == null ? void 0 : D.modelId) ?? null,
        fallbackVoiceId: (D == null ? void 0 : D.voiceId) ?? null,
        fallbackVoiceSampleRef: (D == null ? void 0 : D.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (D == null ? void 0 : D.voiceSampleTranscript) ?? null
      }
    ),
    ot
  ] });
}
var $n = {}, If = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, fl = {}, Ct = {};
let za;
const Cf = [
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
  return Cf[t];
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
  za = t;
};
Ct.isKanjiModeEnabled = function() {
  return typeof za < "u";
};
Ct.toSJIS = function(t) {
  return za(t);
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
var wf = ml;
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
var kf = Bn, pl = {};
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
})(pl);
var gl = {};
const Nf = Ct.getSymbolSize, Mo = 7;
gl.getPositions = function(t) {
  const n = Nf(t);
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
      for (let y = 0; y < o; y++) {
        let N = a.get(f, y);
        N === d ? l++ : (l >= 5 && (i += t.N1 + (l - 5)), d = N, l = 1), N = a.get(y, f), N === m ? c++ : (c >= 5 && (i += t.N1 + (c - 5)), m = N, c = 1);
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
const Zt = Ur, gr = [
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
    case Zt.L:
      return gr[(t - 1) * 4 + 0];
    case Zt.M:
      return gr[(t - 1) * 4 + 1];
    case Zt.Q:
      return gr[(t - 1) * 4 + 2];
    case Zt.H:
      return gr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
$r.getTotalCodewordsCount = function(t, n) {
  switch (n) {
    case Zt.L:
      return yr[(t - 1) * 4 + 0];
    case Zt.M:
      return yr[(t - 1) * 4 + 1];
    case Zt.Q:
      return yr[(t - 1) * 4 + 2];
    case Zt.H:
      return yr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
var vl = {}, Br = {};
const Ln = new Uint8Array(512), Nr = new Uint8Array(256);
(function() {
  let t = 1;
  for (let n = 0; n < 255; n++)
    Ln[n] = t, Nr[t] = n, t <<= 1, t & 256 && (t ^= 285);
  for (let n = 255; n < 512; n++)
    Ln[n] = Ln[n - 255];
})();
Br.log = function(t) {
  if (t < 1) throw new Error("log(" + t + ")");
  return Nr[t];
};
Br.exp = function(t) {
  return Ln[t];
};
Br.mul = function(t, n) {
  return t === 0 || n === 0 ? 0 : Ln[Nr[t] + Nr[n]];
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
})(vl);
const bl = vl;
function Va(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
Va.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = bl.generateECPolynomial(this.degree);
};
Va.prototype.encode = function(t) {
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
var Sf = Va, _l = {}, tn = {}, Ka = {};
Ka.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var Dt = {};
const xl = "[0-9]+", Af = "[A-Z $%*+\\-./:]+";
let Un = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
Un = Un.replace(/u/g, "\\u");
const Tf = "(?:(?![A-Z0-9 $%*+\\-./:]|" + Un + `)(?:.|[\r
]))+`;
Dt.KANJI = new RegExp(Un, "g");
Dt.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
Dt.BYTE = new RegExp(Tf, "g");
Dt.NUMERIC = new RegExp(xl, "g");
Dt.ALPHANUMERIC = new RegExp(Af, "g");
const Mf = new RegExp("^" + Un + "$"), Ef = new RegExp("^" + xl + "$"), Rf = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
Dt.testKanji = function(t) {
  return Mf.test(t);
};
Dt.testNumeric = function(t) {
  return Ef.test(t);
};
Dt.testAlphanumeric = function(t) {
  return Rf.test(t);
};
(function(e) {
  const t = Ka, n = Dt;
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
  const t = Ct, n = $r, r = Ur, a = tn, o = Ka, i = 7973, l = t.getBCHDigit(i);
  function c(y, N, v) {
    for (let p = 1; p <= 40; p++)
      if (N <= e.getCapacity(p, v, y))
        return p;
  }
  function d(y, N) {
    return a.getCharCountIndicator(y, N) + 4;
  }
  function m(y, N) {
    let v = 0;
    return y.forEach(function(p) {
      const S = d(p.mode, N);
      v += S + p.getBitsLength();
    }), v;
  }
  function f(y, N) {
    for (let v = 1; v <= 40; v++)
      if (m(y, v) <= e.getCapacity(v, N, a.MIXED))
        return v;
  }
  e.from = function(N, v) {
    return o.isValid(N) ? parseInt(N, 10) : v;
  }, e.getCapacity = function(N, v, p) {
    if (!o.isValid(N))
      throw new Error("Invalid QR Code version");
    typeof p > "u" && (p = a.BYTE);
    const S = t.getSymbolTotalCodewords(N), g = n.getTotalCodewordsCount(N, v), T = (S - g) * 8;
    if (p === a.MIXED) return T;
    const _ = T - d(p, N);
    switch (p) {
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
  }, e.getBestVersionForData = function(N, v) {
    let p;
    const S = r.from(v, r.M);
    if (Array.isArray(N)) {
      if (N.length > 1)
        return f(N, S);
      if (N.length === 0)
        return 1;
      p = N[0];
    } else
      p = N;
    return c(p.mode, p.getLength(), S);
  }, e.getEncodedBits = function(N) {
    if (!o.isValid(N) || N < 7)
      throw new Error("Invalid QR Code version");
    let v = N << 12;
    for (; t.getBCHDigit(v) - l >= 0; )
      v ^= i << t.getBCHDigit(v) - l;
    return N << 12 | v;
  };
})(_l);
var Il = {};
const Sa = Ct, Cl = 1335, Pf = 21522, Eo = Sa.getBCHDigit(Cl);
Il.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; Sa.getBCHDigit(a) - Eo >= 0; )
    a ^= Cl << Sa.getBCHDigit(a) - Eo;
  return (r << 10 | a) ^ Pf;
};
var wl = {};
const Lf = tn;
function gn(e) {
  this.mode = Lf.NUMERIC, this.data = e.toString();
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
var Uf = gn;
const $f = tn, ca = [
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
  this.mode = $f.ALPHANUMERIC, this.data = e;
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
    let r = ca.indexOf(this.data[n]) * 45;
    r += ca.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(ca.indexOf(this.data[n]), 6);
};
var Bf = yn;
const Df = tn;
function vn(e) {
  this.mode = Df.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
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
var Of = vn;
const Ff = tn, jf = Ct;
function bn(e) {
  this.mode = Ff.KANJI, this.data = e;
}
bn.getBitsLength = function(t) {
  return t * 13;
};
bn.prototype.getLength = function() {
  return this.data.length;
};
bn.prototype.getBitsLength = function() {
  return bn.getBitsLength(this.data.length);
};
bn.prototype.write = function(e) {
  let t;
  for (t = 0; t < this.data.length; t++) {
    let n = jf.toSJIS(this.data[t]);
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
var qf = bn, kl = { exports: {} };
(function(e) {
  var t = {
    single_source_shortest_paths: function(n, r, a) {
      var o = {}, i = {};
      i[r] = 0;
      var l = t.PriorityQueue.make();
      l.push(r, 0);
      for (var c, d, m, f, y, N, v, p, S; !l.empty(); ) {
        c = l.pop(), d = c.value, f = c.cost, y = n[d] || {};
        for (m in y)
          y.hasOwnProperty(m) && (N = y[m], v = f + N, p = i[m], S = typeof i[m] > "u", (S || p > v) && (i[m] = v, l.push(m, v), o[m] = d));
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
})(kl);
var Hf = kl.exports;
(function(e) {
  const t = tn, n = Uf, r = Bf, a = Of, o = qf, i = Dt, l = Ct, c = Hf;
  function d(g) {
    return unescape(encodeURIComponent(g)).length;
  }
  function m(g, T, _) {
    const w = [];
    let A;
    for (; (A = g.exec(_)) !== null; )
      w.push({
        data: A[0],
        index: A.index,
        mode: T,
        length: A[0].length
      });
    return w;
  }
  function f(g) {
    const T = m(i.NUMERIC, t.NUMERIC, g), _ = m(i.ALPHANUMERIC, t.ALPHANUMERIC, g);
    let w, A;
    return l.isKanjiModeEnabled() ? (w = m(i.BYTE, t.BYTE, g), A = m(i.KANJI, t.KANJI, g)) : (w = m(i.BYTE_KANJI, t.BYTE, g), A = []), T.concat(_, w, A).sort(function(M, j) {
      return M.index - j.index;
    }).map(function(M) {
      return {
        data: M.data,
        mode: M.mode,
        length: M.length
      };
    });
  }
  function y(g, T) {
    switch (T) {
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
  function N(g) {
    return g.reduce(function(T, _) {
      const w = T.length - 1 >= 0 ? T[T.length - 1] : null;
      return w && w.mode === _.mode ? (T[T.length - 1].data += _.data, T) : (T.push(_), T);
    }, []);
  }
  function v(g) {
    const T = [];
    for (let _ = 0; _ < g.length; _++) {
      const w = g[_];
      switch (w.mode) {
        case t.NUMERIC:
          T.push([
            w,
            { data: w.data, mode: t.ALPHANUMERIC, length: w.length },
            { data: w.data, mode: t.BYTE, length: w.length }
          ]);
          break;
        case t.ALPHANUMERIC:
          T.push([
            w,
            { data: w.data, mode: t.BYTE, length: w.length }
          ]);
          break;
        case t.KANJI:
          T.push([
            w,
            { data: w.data, mode: t.BYTE, length: d(w.data) }
          ]);
          break;
        case t.BYTE:
          T.push([
            { data: w.data, mode: t.BYTE, length: d(w.data) }
          ]);
      }
    }
    return T;
  }
  function p(g, T) {
    const _ = {}, w = { start: {} };
    let A = ["start"];
    for (let C = 0; C < g.length; C++) {
      const M = g[C], j = [];
      for (let D = 0; D < M.length; D++) {
        const b = M[D], R = "" + C + D;
        j.push(R), _[R] = { node: b, lastCount: 0 }, w[R] = {};
        for (let L = 0; L < A.length; L++) {
          const $ = A[L];
          _[$] && _[$].node.mode === b.mode ? (w[$][R] = y(_[$].lastCount + b.length, b.mode) - y(_[$].lastCount, b.mode), _[$].lastCount += b.length) : (_[$] && (_[$].lastCount = b.length), w[$][R] = y(b.length, b.mode) + 4 + t.getCharCountIndicator(b.mode, T));
        }
      }
      A = j;
    }
    for (let C = 0; C < A.length; C++)
      w[A[C]].end = 0;
    return { map: w, table: _ };
  }
  function S(g, T) {
    let _;
    const w = t.getBestModeForData(g);
    if (_ = t.from(T, w), _ !== t.BYTE && _.bit < w.bit)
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
  e.fromArray = function(T) {
    return T.reduce(function(_, w) {
      return typeof w == "string" ? _.push(S(w, null)) : w.data && _.push(S(w.data, w.mode)), _;
    }, []);
  }, e.fromString = function(T, _) {
    const w = f(T, l.isKanjiModeEnabled()), A = v(w), C = p(A, _), M = c.find_path(C.map, "start", "end"), j = [];
    for (let D = 1; D < M.length - 1; D++)
      j.push(C.table[M[D]].node);
    return e.fromArray(N(j));
  }, e.rawSplit = function(T) {
    return e.fromArray(
      f(T, l.isKanjiModeEnabled())
    );
  };
})(wl);
const Dr = Ct, ua = Ur, Wf = wf, zf = kf, Vf = pl, Kf = gl, Aa = yl, Ta = $r, Gf = Sf, Sr = _l, Yf = Il, Jf = tn, da = wl;
function Xf(e, t) {
  const n = e.size, r = Kf.getPositions(t);
  for (let a = 0; a < r.length; a++) {
    const o = r[a][0], i = r[a][1];
    for (let l = -1; l <= 7; l++)
      if (!(o + l <= -1 || n <= o + l))
        for (let c = -1; c <= 7; c++)
          i + c <= -1 || n <= i + c || (l >= 0 && l <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && c >= 2 && c <= 4 ? e.set(o + l, i + c, !0, !0) : e.set(o + l, i + c, !1, !0));
  }
}
function Qf(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function Zf(e, t) {
  const n = Vf.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const a = n[r][0], o = n[r][1];
    for (let i = -2; i <= 2; i++)
      for (let l = -2; l <= 2; l++)
        i === -2 || i === 2 || l === -2 || l === 2 || i === 0 && l === 0 ? e.set(a + i, o + l, !0, !0) : e.set(a + i, o + l, !1, !0);
  }
}
function em(e, t) {
  const n = e.size, r = Sr.getEncodedBits(t);
  let a, o, i;
  for (let l = 0; l < 18; l++)
    a = Math.floor(l / 3), o = l % 3 + n - 8 - 3, i = (r >> l & 1) === 1, e.set(a, o, i, !0), e.set(o, a, i, !0);
}
function ha(e, t, n) {
  const r = e.size, a = Yf.getEncodedBits(t, n);
  let o, i;
  for (o = 0; o < 15; o++)
    i = (a >> o & 1) === 1, o < 6 ? e.set(o, 8, i, !0) : o < 8 ? e.set(o + 1, 8, i, !0) : e.set(r - 15 + o, 8, i, !0), o < 8 ? e.set(8, r - o - 1, i, !0) : o < 9 ? e.set(8, 15 - o - 1 + 1, i, !0) : e.set(8, 15 - o - 1, i, !0);
  e.set(r - 8, 8, 1, !0);
}
function tm(e, t) {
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
function nm(e, t, n) {
  const r = new Wf();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), Jf.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const a = Dr.getSymbolTotalCodewords(e), o = Ta.getTotalCodewordsCount(e, t), i = (a - o) * 8;
  for (r.getLengthInBits() + 4 <= i && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const l = (i - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return rm(r, e, t);
}
function rm(e, t, n) {
  const r = Dr.getSymbolTotalCodewords(t), a = Ta.getTotalCodewordsCount(t, n), o = r - a, i = Ta.getBlocksCount(t, n), l = r % i, c = i - l, d = Math.floor(r / i), m = Math.floor(o / i), f = m + 1, y = d - m, N = new Gf(y);
  let v = 0;
  const p = new Array(i), S = new Array(i);
  let g = 0;
  const T = new Uint8Array(e.buffer);
  for (let M = 0; M < i; M++) {
    const j = M < c ? m : f;
    p[M] = T.slice(v, v + j), S[M] = N.encode(p[M]), v += j, g = Math.max(g, j);
  }
  const _ = new Uint8Array(r);
  let w = 0, A, C;
  for (A = 0; A < g; A++)
    for (C = 0; C < i; C++)
      A < p[C].length && (_[w++] = p[C][A]);
  for (A = 0; A < y; A++)
    for (C = 0; C < i; C++)
      _[w++] = S[C][A];
  return _;
}
function am(e, t, n, r) {
  let a;
  if (Array.isArray(e))
    a = da.fromArray(e);
  else if (typeof e == "string") {
    let d = t;
    if (!d) {
      const m = da.rawSplit(e);
      d = Sr.getBestVersionForData(m, n);
    }
    a = da.fromString(e, d || 40);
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
  const i = nm(t, n, a), l = Dr.getSymbolSize(t), c = new zf(l);
  return Xf(c, t), Qf(c), Zf(c, t), ha(c, n, 0), t >= 7 && em(c, t), tm(c, i), isNaN(r) && (r = Aa.getBestMask(
    c,
    ha.bind(null, c, n)
  )), Aa.applyMask(r, c), ha(c, n, r), {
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
  let r = ua.M, a, o;
  return typeof n < "u" && (r = ua.from(n.errorCorrectionLevel, ua.M), a = Sr.from(n.version), o = Aa.from(n.maskPattern), n.toSJISFunc && Dr.setToSJISFunction(n.toSJISFunc)), am(t, a, r, o);
};
var Nl = {}, Ga = {};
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
      for (let N = 0; N < d; N++) {
        let v = (y * d + N) * 4, p = o.color.light;
        if (y >= m && N >= m && y < d - m && N < d - m) {
          const S = Math.floor((y - m) / c), g = Math.floor((N - m) / c);
          p = f[l[S * i + g] ? 1 : 0];
        }
        r[v++] = p.r, r[v++] = p.g, r[v++] = p.b, r[v] = p.a;
      }
  };
})(Ga);
(function(e) {
  const t = Ga;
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
})(Nl);
var Sl = {};
const sm = Ga;
function Ro(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function fa(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function om(e, t, n) {
  let r = "", a = 0, o = !1, i = 0;
  for (let l = 0; l < e.length; l++) {
    const c = Math.floor(l % t), d = Math.floor(l / t);
    !c && !o && (o = !0), e[l] ? (i++, l > 0 && c > 0 && e[l - 1] || (r += o ? fa("M", c + n, 0.5 + d + n) : fa("m", a, 0), a = 0, o = !1), c + 1 < t && e[l + 1] || (r += fa("h", i), i = 0)) : a++;
  }
  return r;
}
Sl.render = function(t, n, r) {
  const a = sm.getOptions(n), o = t.modules.size, i = t.modules.data, l = o + a.margin * 2, c = a.color.light.a ? "<path " + Ro(a.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", d = "<path " + Ro(a.color.dark, "stroke") + ' d="' + om(i, o, a.margin) + '"/>', m = 'viewBox="0 0 ' + l + " " + l + '"', y = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + m + ' shape-rendering="crispEdges">' + c + d + `</svg>
`;
  return typeof r == "function" && r(null, y), y;
};
const im = If, Ma = fl, Al = Nl, lm = Sl;
function Ya(e, t, n, r, a) {
  const o = [].slice.call(arguments, 1), i = o.length, l = typeof o[i - 1] == "function";
  if (!l && !im())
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
        const m = Ma.create(n, r);
        c(e(m, t, r));
      } catch (m) {
        d(m);
      }
    });
  }
  try {
    const c = Ma.create(n, r);
    a(null, e(c, t, r));
  } catch (c) {
    a(c);
  }
}
$n.create = Ma.create;
$n.toCanvas = Ya.bind(null, Al.render);
$n.toDataURL = Ya.bind(null, Al.renderToDataURL);
$n.toString = Ya.bind(null, function(e, t, n) {
  return lm.render(e, n);
});
function cm({ presentation: e }) {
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
function Po({
  gate: e,
  currencyExponent: t = 2,
  busy: n = !1,
  onSelectFunding: r,
  onRenew: a,
  onByok: o,
  surface: i = "browser"
}) {
  const l = Fu(e, t), [c, d] = k(""), m = ju({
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
    /* @__PURE__ */ s(cm, { presentation: m })
  ] });
}
function ma(e) {
  return e && typeof e == "object" ? e : null;
}
function um(e, t) {
  if (Array.isArray(e)) return e;
  const n = ma(e);
  if (!n) return [];
  for (const a of t)
    if (Array.isArray(n[a])) return n[a];
  const r = ma(n.data) || ma(n.responseObject);
  if (!r) return [];
  for (const a of t)
    if (Array.isArray(r[a])) return r[a];
  return [];
}
function dm(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function hm(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function et(e, t) {
  for (const n of t) {
    const r = e[n];
    if (typeof r == "string" && r.trim()) return r.trim();
  }
  return "";
}
function fm(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const Ky = qu, mm = zu;
function Tl(e) {
  return ji(e);
}
function pm(e, t) {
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
function Ml(e, t) {
  const n = et(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = dm(e), a = Tl(e), o = et(e, ["parentConversationId"]) || null, i = et(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: Wu(e.ownerAttribution),
    orgId: et(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: et(e, ["roomId"]) || null,
    contactId: et(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: et(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: et(e, ["agentId"]) || null,
    title: a,
    summary: pm(e, a),
    messageCount: pa(e, ["messageCount"]),
    avatarUrl: Nm(e),
    avatarName: et(e, ["agentName"]) || mm(e) || a,
    agentName: et(e, ["agentName"]) || null,
    kind: r,
    scope: et(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: fm(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: pa(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: pa(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: o,
    conversationRole: i === "primary" || i === "subagent" || i === "agent_run" || i === "notifications" ? i : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: gm(e.assetPresence),
    lastModelId: et(e, ["lastModelId"]) || null,
    lastPreferredHostingType: et(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: et(e, ["lastReasoningEffort"]) || null
  };
}
function pa(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function gm(e) {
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
function ym(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function vm(e) {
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
function bm(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function _n(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function _m(e, t, n = {}) {
  return t.filter(
    (a) => _n(a) && a.parentConversationId === e.conversationId
  ).filter((a) => a.streaming || a.id === n.activeRowId ? !0 : n.parentFocused ? !1 : a.unreadCount > 0).sort((a, o) => Number(o.streaming) - Number(a.streaming) || o.updatedAt - a.updatedAt);
}
function xm(e) {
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
function Im(e, t = {}) {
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
function Ea(e, t) {
  return Hu({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function Cm(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function wm(e, t) {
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
function km(e, t) {
  const n = [e.contactId, e.virtualEmployeeId, e.agentId].map((r) => (r || "").trim()).filter(Boolean);
  for (const r of n) {
    const a = t(r), o = a != null && a.id ? String(a.id).trim() : "";
    if (o) return o;
  }
  return n[0];
}
function ga(e, t) {
  const n = e[t];
  return n && typeof n == "object" && !Array.isArray(n) ? n : null;
}
function Nm(e) {
  const t = et(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = ga(e, "agent") || ga(e, "virtualEmployee") || ga(e, "contact");
  return n && et(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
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
const Sm = "__single__";
function Am(e, t = [], n = {}) {
  const r = [];
  for (const a of e) {
    const o = Ml(a, {
      key: Sm,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    o && r.push(o);
  }
  return Ll(Pl(r, t));
}
function Tm({ contact: e, chat: t, client: n, onClose: r }) {
  var m, f, y;
  const [a, o] = k([]), [i, l] = k(!1);
  if (W(() => {
    e && (async () => {
      try {
        if (typeof t.history == "function") {
          const S = await t.history(e, { includeArchived: !0 });
          o(
            S.map((g) => ({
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
        const N = await n.send("anx.communicate.conversations.list", {
          contactId: e.id,
          limit: 20
        }), v = N && typeof N == "object" && "data" in N ? N.data : N, p = Array.isArray(v == null ? void 0 : v.items) ? v.items : Array.isArray(v == null ? void 0 : v.conversations) ? v.conversations : [];
        o(p);
      } catch {
        o([]);
      }
    })();
  }, [t, n, e]), !e) return null;
  const c = ((m = a.find((N) => String(N.status || "active").toLowerCase() !== "archived")) == null ? void 0 : m.conversationId) || ((f = a[0]) == null ? void 0 : f.conversationId), d = ((y = t.getState().panels[t.getState().activePanelIndex]) == null ? void 0 : y.conversationId) || t.getState().conversationId;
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
              n ? Ki(n, t, N.conversationId).then(r) : t.listMessages(N.conversationId).then((v) => {
                t.rehydrateTurns(
                  v.map((p) => ({
                    id: p.id,
                    role: String(p.role || "assistant"),
                    content: String(p.content ?? p.text ?? "")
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
function Mm(e) {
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
function Em(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, a = t.now ?? (() => Date.now());
  let o = null, i, l = null, c = Number.NEGATIVE_INFINITY;
  const d = (m) => {
    Uo(e, m), o = m;
  };
  return (m) => {
    var v, p, S;
    if (!e || !m) return;
    const f = typeof m.presenceMood == "string" ? m.presenceMood.trim() : "";
    f && f !== o && d(f);
    const y = m.lastReactionBeat;
    y != null && y.cue && (l == null || y.seq > l) && (Bl(e, y.cue, { face: n, enabled: !0 }), l = y.seq, y.mood && y.mood !== o && d(y.mood), (v = t.onBeatPlayed) == null || v.call(t, y.seq));
    const N = m.phase;
    if (N !== i) {
      if (N === "listening") {
        const g = a();
        g - c >= r && (c = g, (p = e.playEmbodimentRoutine) == null || p.call(e, "onListen", { source: "companion", face: n }));
      } else if (N === "thinking")
        (S = e.playEmbodimentRoutine) == null || S.call(e, "onThink", { source: "companion", face: n });
      else if (i === "thinking" || i === "speaking") {
        const g = f || (m.defaultMood ?? "");
        g && (Uo(e, g), o = g);
      }
      i = N;
    }
  };
}
function Rm(e, t) {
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
function Pm(e, t) {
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
function Lm({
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
  const [c, d] = k(null), [m, f] = k(null), [y, N] = k(null), v = l, p = re(
    (A) => {
      N(A), v == null || v(A);
    },
    [v]
  );
  if (W(() => {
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
  }, []), W(() => {
    var M;
    if (!y) return;
    if (!(Mm(Ul(e)) === !1 ? !1 : ((M = e == null ? void 0 : e.settings) == null ? void 0 : M.lip_sync_enabled) !== !1) || !t) {
      y.stopLipSync();
      return;
    }
    (async () => {
      var j;
      try {
        n && await ((j = y.ensureLipSync) == null ? void 0 : j.call(y, n)), await y.speakWithLipSync(t, n || void 0);
      } catch {
      }
    })();
  }, [y, t, n, (w = e == null ? void 0 : e.settings) == null ? void 0 : w.lip_sync_enabled]), m)
    return /* @__PURE__ */ u("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: [
      "Avatar unavailable: ",
      m
    ] });
  if (!c)
    return /* @__PURE__ */ s("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: "Loading 3D avatar…" });
  const S = Pm(
    e,
    c.presenceToCompanionProps
  ), g = {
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
        style: g,
        theme: i,
        onHostReady: p
      }
    );
  const _ = c.CompanionCanvas;
  return /* @__PURE__ */ s(
    _,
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
      style: g,
      theme: i,
      onHostReady: p
    }
  );
}
const Um = "The wake word only opens a voice session. It never signs you in and never approves anything.", $o = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function $m(e) {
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
function Bm(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function Dm(e) {
  return !!e && e.state !== "unavailable";
}
function Om(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function Fm({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: a
}) {
  const [o, i] = k(!1), [l, c] = k(!1), d = $m(e);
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
              /* @__PURE__ */ s("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: Bm(e).map((f) => /* @__PURE__ */ u("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: f.label }),
                /* @__PURE__ */ s("span", { children: f.value })
              ] }, f.label)) }),
              d.detail ? /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: d.detail }) : null,
              /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: Um }),
              Dm(e) ? /* @__PURE__ */ s(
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
const jm = Oa("nexus-chat-react");
function qm({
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
  idleTimeoutMs: N,
  chunkingConfig: v,
  vrmEnabled: p = !0,
  mirrorPlayback: S = !1,
  voiceInterruptPolicy: g = "skip_current",
  presence: T,
  onPlaybackStream: _,
  onVoiceActive: w,
  view: A,
  onView: C,
  onVoiceState: M,
  onSpeakState: j,
  conversationId: D,
  autoStart: b,
  sceneMode: R = !1,
  theme: L,
  onAvatarHost: $,
  splitAxis: U = "vertical",
  initialLayout: E = "split",
  hideWakeIndicator: B = !1,
  captureEnabled: H = !0
}) {
  const V = Rr(D ?? null), pe = D ? V.autoVoice : d, X = re(() => {
    if (D) {
      Bt.setAutoVoice(D, !pe);
      return;
    }
    m == null || m();
  }, [D, pe, m]), ee = ge(
    () => Vu({ layout: E, splitRatio: 0.45 }),
    [E]
  ), [ie, se] = k(ee.get()), [ke, Ce] = k(
    E === "transcript" ? "transcript" : "avatar"
  ), Pe = K(!1), [le, Ke] = k(() => e.getVoiceSurface()), [Z, _e] = k(null), [we, De] = k(null);
  W(() => ee.subscribe(se), [ee]), W(
    () => e.subscribe(() => {
      Ke(e.getVoiceSurface());
    }),
    [e]
  );
  const [Ge, tt] = k(null);
  W(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const q = e.subscribeWakeState(tt);
    return tt(e.getWakeState()), q;
  }, [e]), W(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), W(() => {
    const q = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(q);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const Le = T || (t ? jm.get(t.id) || Ku(t) : null);
  W(() => {
    if (typeof e.configureWake != "function") return;
    const q = Om(Le);
    e.configureWake(q ?? null);
  }, [e, Le == null ? void 0 : Le.wakeWord]);
  const je = K(null), Oe = K(/* @__PURE__ */ new Set()), [pt, ht] = k(0), Te = $l(Le), at = K(
    null
  ), Et = re(
    (q) => {
      je.current = q, at.current = q ? Em(q, { face: Te }) : null, ht((te) => te + 1), $ == null || $(q);
    },
    [$, Te]
  );
  W(() => {
    const q = je.current;
    if (!q) return;
    const te = Rm(n, Oe.current);
    for (const xe of te)
      Bl(q, xe.text, { face: Te, profile: Le == null ? void 0 : Le.embodiment });
  }, [n, pt, Te, Le == null ? void 0 : Le.embodiment]);
  const Ot = Qd(e);
  W(() => {
    var q;
    (q = at.current) == null || q.call(at, Ot);
  }, [Ot, pt]), W(() => {
    var q;
    (q = e.setCompanionDefaultMood) == null || q.call(e, (Le == null ? void 0 : Le.defaultMood) ?? null);
  }, [e, Le == null ? void 0 : Le.defaultMood]);
  const st = K(!1);
  W(() => {
    const q = je.current;
    if (!q) return;
    const te = le.status === "live" || le.status === "connecting";
    te && !st.current ? Lo(q, "greeting", { face: Te }) : !te && st.current && Lo(q, "farewell", { face: Te }), st.current = te;
  }, [le.status, pt, Te]);
  const ze = re(
    (q, te) => {
      _e(q), De(te.audioContext ?? null), _ == null || _(q, te);
    },
    [_]
  ), gt = K(ze);
  gt.current = ze;
  const z = K("");
  z.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", W(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((q, te) => {
        ze(q, {
          agentId: te.agentId,
          conversationId: te.conversationId,
          source: "webrtc"
        });
      });
  }, [e, ze]);
  const [ye, ce] = k(null), [he, Me] = k({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [be, Se] = k(!1), [Ve, St] = k(null), Ft = K(null), yt = K(null), de = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  W(() => {
    const q = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      yt.current = null;
      return;
    }
    const te = e.createSpeakTurn({
      agentId: q,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (Ee, ct) => {
        ze(Ee, {
          agentId: q,
          conversationId: e.getState().conversationId,
          audioContext: ct,
          source: "tts"
        });
      }
    });
    yt.current = te;
    const xe = te.subscribe(Me);
    return () => {
      xe(), te.dispose(), yt.current === te && (yt.current = null);
    };
  }, [e, de, ze]);
  const ae = he.phase === "processing" || he.phase === "playing";
  W(() => {
    he.phase === "playing" || he.phase === "processing" || Ft.current !== null && (Ft.current = null, St(null));
  }, [he.phase]);
  const nt = K({
    agentId: null,
    ve: null
  });
  nt.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const Rt = K(g);
  Rt.current = g;
  const O = dl({
    conversationId: D ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (q) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const te = nt.current;
      return e.createSpeakTurn({
        agentId: q,
        virtualAgentId: (te == null ? void 0 : te.ve) ?? null,
        fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
        fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
        fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
        // Auto-spoken replies must drive the avatar's lip-sync too — the
        // manual Speak button already did, but the auto-voice path did not.
        // Scope to the bound agent so a second agent's stream cannot animate
        // this avatar.
        onPlaybackStream: (xe, Ee) => {
          const ct = z.current;
          ct && q && q !== ct || gt.current(xe, {
            agentId: q ?? ct,
            conversationId: e.getState().conversationId,
            audioContext: Ee,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => Rt.current,
    turns: n,
    streaming: !!r,
    autoVoice: pe,
    enabled: f,
    idleTimeoutMs: N,
    chunkingConfig: v
  }), ne = K(null);
  W(() => {
    const q = [...n].reverse().find((xe) => xe.role === "user"), te = q ? ul({ ...q, role: "user" }) : null;
    if (te && te !== ne.current) {
      const xe = ne.current !== null;
      ne.current = te, xe && O.interrupt();
    }
  }, [n, O]);
  const At = re(async () => {
    var xe;
    if (!H) {
      ce("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      ce("Open an agent conversation before starting a call.");
      return;
    }
    ce(null);
    const q = t.agentId || t.id, te = e.getState().conversationId;
    w == null || w(!0), ee.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: q,
        conversationId: te,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const Ee = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      Ee && ze(Ee, { agentId: q, conversationId: te, source: "webrtc" });
    } catch {
      ce("The call could not start. Speaking the last reply instead."), w == null || w(!1), ee.set({ active: !1 });
      const Ee = [...n].reverse().find((Xe) => {
        var rt;
        return Xe.role === "assistant" && ((rt = Xe.text) == null ? void 0 : rt.trim());
      }), ct = ((xe = Ee == null ? void 0 : Ee.text) == null ? void 0 : xe.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: q,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (rt, Ut) => {
          ze(rt, {
            agentId: q,
            conversationId: te,
            audioContext: Ut,
            source: "tts"
          }), w == null || w(!!rt), ee.set({ active: !!rt });
        }
      }).speak(ct) : o && Gu({
        client: o,
        agentId: q,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (rt, Ut) => {
          ze(rt, {
            agentId: q,
            conversationId: te,
            audioContext: Ut,
            source: "tts"
          });
        }
      }).speak(ct);
    }
  }, [e, o, t, ze, w, n, ee, H]), Kt = K(!1);
  W(() => {
    !b || Kt.current || H && (Kt.current = !0, At());
  }, [b, At, H]), W(() => {
    if (H) return;
    const q = le.callSid;
    if (!q) return;
    const te = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    te && e.endCall({ agentId: te, callSid: q });
  }, [H, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, le.callSid]), W(() => {
    const q = (te) => {
      const xe = te.data;
      if (!(!xe || xe.type !== "voiceCommand") && (xe.action === "mute" && e.toggleMute(), xe.action === "expand" && (C == null || C("transcript")), xe.action === "hangup")) {
        const Ee = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        le.callSid && e.endCall({ agentId: Ee, callSid: le.callSid }), w == null || w(!1), C == null || C("background");
      }
    };
    return window.addEventListener("message", q), () => window.removeEventListener("message", q);
  }, [e, t, C, w, le.callSid]);
  const ot = K(M);
  ot.current = M;
  const Pt = K(w);
  Pt.current = w;
  const Lt = K(null);
  W(() => {
    var Xe, rt;
    const q = le.status === "live" || le.status === "connecting", te = ye || le.errorMessage || null, xe = !!le.muted, Ee = `${q}|${xe}|${le.status}|${te ?? ""}`;
    Ee !== Lt.current && (Lt.current = Ee, (Xe = ot.current) == null || Xe.call(ot, { active: q, muted: xe, status: le.status, errorMessage: te }), (rt = Pt.current) == null || rt.call(Pt, q)), ee.get().active !== q && ee.set({ active: q });
  }, [ye, le.errorMessage, le.muted, le.status, ee]);
  const fe = K(j);
  fe.current = j;
  const I = K(null), G = he.phase === "playing" || he.phase === "processing", J = G || O.speaking, ve = G ? he.text : O.speakingText, Ie = G ? Ve : O.speakingTurnId, $e = G ? he.phase : O.speaking ? "playing" : "idle";
  W(() => {
    if (!S || !D || J) return;
    const q = V.audioUrl;
    if (!q) return;
    let te = !1, xe = null, Ee = null;
    return (async () => {
      try {
        const ct = globalThis, Xe = ct.AudioContext ?? ct.webkitAudioContext;
        if (!Xe) return;
        Ee = new Xe(), xe = new Audio(q), xe.muted = !0;
        const rt = Ee.createMediaElementSource(xe), Ut = Ee.createMediaStreamDestination();
        if (rt.connect(Ut), rt.connect(Ee.destination), await xe.play(), te) return;
        _e(Ut.stream), De(Ee);
      } catch {
      }
    })(), () => {
      te = !0;
      try {
        xe == null || xe.pause();
      } catch {
      }
      try {
        Ee == null || Ee.close();
      } catch {
      }
      _e(null), De(null);
    };
  }, [S, D, J, V.audioUrl]), W(() => {
    var te;
    const q = `${J}|${$e}|${ve ?? ""}|${Ie ?? ""}`;
    q !== I.current && (I.current = q, (te = fe.current) == null || te.call(fe, {
      speaking: J,
      text: ve,
      turnId: Ie,
      phase: $e
    }), D && (G && Ie ? Bt.speakingStart(D, Ie, he.text ?? "", {
      agentId: z.current || null,
      source: "manual"
    }) : G || Bt.speakingEnd(D, { source: "manual" })));
  }, [J, $e, ve, Ie, D, G, he.text]), W(() => D ? Bt.subscribe((te) => {
    var xe;
    te.type !== "cancel-speech" || te.conversationId !== D || (xe = yt.current) == null || xe.cancel();
  }) : void 0, [D]), W(() => {
    const q = (xe) => {
      if (!Pe.current) return;
      const Ee = U === "horizontal" ? Math.min(75, Math.max(25, xe.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, xe.clientY / window.innerHeight * 100));
      ee.set({ splitRatio: Ee / 100, layout: "split" });
    }, te = () => {
      Pe.current = !1;
    };
    return window.addEventListener("mousemove", q), window.addEventListener("mouseup", te), () => {
      window.removeEventListener("mousemove", q), window.removeEventListener("mouseup", te);
    };
  }, [ee, U]);
  const Ye = (q) => ee.set({ layout: q }), Je = A ?? ke, wt = (q) => {
    Ce(q), C == null || C(q), q === "transcript" ? Ye("transcript") : q === "avatar" ? Ye("avatar") : C || Ye("avatar");
  }, vt = ie.layout === "avatar" || ie.layout === "split", ft = /* @__PURE__ */ s("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: i || (p && vt ? /* @__PURE__ */ s(
    Lm,
    {
      presence: Le,
      playbackStream: Z,
      audioContext: we,
      sceneMode: R,
      theme: L,
      onHostReady: Et
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ s(
    Vt,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), it = le.status === "live" || le.status === "paused" || le.status === "connecting", bt = [...n].reverse().find((q) => {
    var te;
    return q.role === "assistant" && ((te = q.text) == null ? void 0 : te.trim());
  }), Tt = typeof e.createSpeakTurn == "function", xn = !!(bt != null && bt.text) && Tt, lt = he.phase === "needs_setup" ? {
    message: he.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : he.phase === "error" ? { message: he.errorMessage || "Voice playback failed.", cta: null } : null, jt = /* @__PURE__ */ s(
    "div",
    {
      className: `nexus-chat__voice-status${lt ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: lt ? /* @__PURE__ */ u(xt, { children: [
        /* @__PURE__ */ s("span", { children: lt.message }),
        lt.cta === "setup" ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__icon-btn nexus-chat__icon-btn--label",
            style: { marginLeft: 8 },
            onClick: () => c == null ? void 0 : c(),
            children: "Set up voice"
          }
        ) : null
      ] }) : ye || le.errorMessage || `Status: ${le.status}`
    }
  ), qt = /* @__PURE__ */ u("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !B && Ge ? /* @__PURE__ */ s(
      Fm,
      {
        snapshot: Ge,
        onOptIn: () => {
          var q;
          (q = e.optInWake) == null || q.call(e);
        },
        onOptOut: () => {
          var q;
          return (q = e.optOutWake) == null ? void 0 : q.call(e);
        }
      }
    ) : null,
    [
      ["background", "Background"],
      ["transcript", "Transcript"],
      ["avatar", "Avatar"]
    ].map(([q, te]) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Je === q ? " is-on" : ""}`,
        "aria-pressed": Je === q,
        title: te,
        onClick: () => wt(q),
        children: te
      },
      q
    )),
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: le.status === "live" || le.status === "connecting",
        title: H ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void At(),
        children: [
          /* @__PURE__ */ s(sl, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: le.status === "live" ? "Connected" : le.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    y ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${he.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !xn && !ae,
        "aria-pressed": he.phase === "playing",
        title: ae ? "Stop speaking" : he.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const q = yt.current;
          if (ae) {
            q == null || q.cancel(), ce(null);
            return;
          }
          if (!(bt != null && bt.text) || !q) {
            ce(
              Tt ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          ce(null), Ft.current = bt.id, St(bt.id), q.speak(bt.text);
        },
        children: [
          /* @__PURE__ */ s(Na, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: he.phase === "playing" ? "Stop" : he.phase === "processing" ? "Preparing…" : he.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    y ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${pe ? " is-on" : ""}${O.speaking ? " is-speaking" : ""}${pe && O.standby ? " is-standby" : ""}`,
        "aria-pressed": pe,
        title: pe ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          pe && O.cancel(), X();
        },
        children: [
          /* @__PURE__ */ s(Na, {}),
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
        onClick: () => Se(!0),
        children: /* @__PURE__ */ s(ol, {})
      }
    ) : null,
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${le.muted ? " is-on" : ""}`,
        "aria-disabled": !it,
        "aria-pressed": !!le.muted,
        title: le.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!it) {
            ce("No live call to mute.");
            return;
          }
          ce(null), e.toggleMute();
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
        "aria-disabled": !it,
        "aria-pressed": !!le.paused,
        title: le.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!it) {
            ce("No live call to pause.");
            return;
          }
          ce(null), e.pauseOrResumeCall();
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
        open: be,
        onClose: () => Se(!1),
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
      vt ? /* @__PURE__ */ s("div", { style: { width: "100%", height: 160 }, children: ft }) : null,
      qt
    ] });
  const Dn = ve ?? V.text, On = (J || V.speaking) && Dn ? /* @__PURE__ */ s("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: Dn }) : null, In = {
    speakingTurnId: Ie,
    autoVoice: pe,
    onCancelSpeak: () => {
      var q;
      (q = yt.current) == null || q.cancel(), O.cancel();
    },
    onToggleAutoVoice: X,
    onOpenVoiceSettings: c
  };
  if (ie.layout === "avatar")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      ft,
      On,
      qt,
      jt
    ] }) });
  if (ie.layout === "transcript")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", children: [
      qt,
      /* @__PURE__ */ s(kr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...In })
    ] }) });
  const qr = Math.round(ie.splitRatio * 100);
  return /* @__PURE__ */ u(
    "div",
    {
      className: `nexus-chat__voice${U === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${qr}%` },
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          ft,
          On,
          qt,
          jt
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
        /* @__PURE__ */ s("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ s(kr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...In }) })
      ]
    }
  );
}
function Hm({ chat: e }) {
  var T;
  const [t, n] = k([]), [r, a] = k(null), [o, i] = k(""), [l, c] = k(""), [d, m] = k(""), [f, y] = k(""), [N, v] = k(null), p = re(async () => {
    const _ = await e.listRooms();
    n(_);
  }, [e]);
  W(() => {
    p();
  }, [p]);
  const S = async () => {
    const { roomId: _ } = await e.createRoom({
      title: o.trim() || "New room",
      type: "group"
    });
    i(""), await p();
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
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: () => void S(), children: "Create" })
    ] }),
    t.map((_) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__contact",
        onClick: () => void g(_),
        children: /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: ji(_) }),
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
            value: f,
            onChange: (_) => y(_.target.value)
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const _ = f.trim();
              _ && e.sendMessage(_, { roomId: r.id }).then((w) => {
                w.ok ? (y(""), v(null)) : v(w.message || "Send failed");
              }).catch((w) => {
                v(w instanceof Error ? w.message : "Send failed");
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
function Wm(e) {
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
  const n = Wm(t), [r, a] = k(null);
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
const zm = {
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
  return zm[String(e || "").toLowerCase()] ?? 30;
}
function Vm(e) {
  if (!e.length) return "idle";
  let t = e[0], n = Do(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const a = e[r], o = Do(a.status);
    o > n && (t = a, n = o);
  }
  return t.status || "running";
}
function Km(e, t) {
  const n = Yu(e), r = Ju(n, t);
  if (!r.length) return null;
  const a = Vm(r);
  return {
    count: r.length,
    worstStatus: a,
    runs: r,
    hasError: r.some((o) => !!o.error) || ["error", "failed", "timeout"].includes(String(a).toLowerCase())
  };
}
function Gm(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const a = e.runs[0], o = (r = a == null ? void 0 : a.name) == null ? void 0 : r.trim();
    if (o) return `${o} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const Ym = "#1a1d27", Ol = "#e8eaef", Jm = "#2a2f3d", Xm = 2e3, Qm = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function Zm(e, t) {
  return e === !0 && t > 0;
}
function ep(e, t) {
  const n = String(e.status || "").toLowerCase(), r = Xu(n), a = n === "paused", o = n === "awaiting_approval", i = t.hasClient && !!(e.runId && String(e.runId).trim()), l = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: i && r && !a && !o,
    resume: i && a,
    cancel: i && r,
    openChat: l || i,
    steer: i && r
  };
}
function tp(e, t = Xm) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function Cr(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function ya(e) {
  return `rgb(${Cr(e.r)}, ${Cr(e.g)}, ${Cr(e.b)})`;
}
function Qt(e) {
  return Number.parseInt(e, 16);
}
function vr(e) {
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
function np(e) {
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
function rp(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function ap(e) {
  return np(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function sp(e) {
  const t = vr(e.text) ?? vr(Ol), n = vr(e.surface), r = vr(e.border), a = n && n.a >= 0.92 ? { ...n, a: 1 } : ap(t), o = n ? Oo(n, a) : a, i = r && r.a >= 0.2 ? Oo(r, o) : rp({ ...t }, o, 0.35);
  return {
    backgroundColor: ya(o),
    color: ya({ ...t }),
    borderColor: ya(i)
  };
}
function op(e) {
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
    surface: (a == null ? void 0 : a.backgroundColor) || Ym,
    text: (a == null ? void 0 : a.color) || Ol,
    border: (a == null ? void 0 : a.borderTopColor) || Jm
  };
  return n.remove(), o;
}
function ip({
  run: e,
  busy: t,
  controls: n,
  onPause: r,
  onResume: a,
  onCancel: o,
  onOpen: i,
  onSteer: l
}) {
  var N, v, p;
  const [c, d] = k("steer"), [m, f] = k(""), y = m.trim().length > 0 && !t;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: ((N = e.name) == null ? void 0 : N.trim()) || e.mission }),
      (v = e.name) != null && v.trim() && ((p = e.description) != null && p.trim()) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.description }) : null,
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
          S.preventDefault(), y && l(m, c).then((g) => {
            g && f("");
          });
        },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: Qm.map((S) => /* @__PURE__ */ s(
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
function va(e) {
  return e instanceof Error ? e.message : String(e);
}
function Fo({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, a] = k(!1), [o, i] = k(null), [l, c] = k(null), d = K(null), m = K(null), f = Kc(), y = Km(n), N = (y == null ? void 0 : y.runs.length) ?? 0, v = Zm(r, N);
  if (Di(() => {
    const T = m.current, _ = d.current;
    if (!v || !T || !_) return;
    const w = sp(op(_));
    T.style.backgroundColor = w.backgroundColor, T.style.backgroundImage = "none", T.style.color = w.color, T.style.borderColor = w.borderColor;
  }, [v, N]), W(() => {
    if (!v) return;
    const T = (w) => {
      w.key === "Escape" && a(!1);
    }, _ = (w) => {
      const A = d.current;
      !A || A.contains(w.target) || a(!1);
    };
    return document.addEventListener("keydown", T), document.addEventListener("pointerdown", _), () => {
      document.removeEventListener("keydown", T), document.removeEventListener("pointerdown", _);
    };
  }, [v]), !y)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const p = async (T, _) => {
    if (!(!t || !_.runId)) {
      c(_.id), i(null);
      try {
        await T(t, { runId: _.runId, workloadId: _.runId });
      } catch (w) {
        i(va(w));
      } finally {
        c(null);
      }
    }
  }, S = async (T) => {
    c(T.id), i(null);
    try {
      let _ = T.linkedConversationId || null;
      if (!_ && t && T.runId && (_ = (await Zu(t, { runId: T.runId, workloadId: T.runId })).linkedConversationId || null), !_) {
        i("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await Ki(t, e, _);
      else {
        const w = await e.listMessages(_);
        e.rehydrateTurns(
          w.map((A) => ({
            id: A.id,
            role: String(A.role || "assistant"),
            content: String(A.content ?? A.text ?? "")
          })),
          { conversationId: _, detachStream: !0 }
        );
      }
      a(!1);
    } catch (_) {
      i(va(_));
    } finally {
      c(null);
    }
  }, g = async (T, _, w) => {
    if (!t || !T.runId) return !1;
    const A = tp(_);
    if (!A.ok)
      return i(A.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(T.id), i(null);
    try {
      return await Qu(t, {
        runId: T.runId,
        workloadId: T.runId,
        text: A.text,
        delivery: w
      }), !0;
    } catch (C) {
      return i(va(C)), !1;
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
            className: `nexus-chat__chip nexus-chat__chip--clickable${y.hasError ? " nexus-chat__chip--warn" : ""}`,
            "aria-expanded": v,
            "aria-controls": f,
            onClick: (T) => {
              T.preventDefault(), T.stopPropagation(), a((_) => !_);
            },
            children: Gm(y)
          }
        ),
        v ? /* @__PURE__ */ u(
          "div",
          {
            ref: m,
            id: f,
            className: "nexus-chat__subagents-overlay",
            role: "dialog",
            "aria-label": "Sub-agent details",
            children: [
              y.runs.map((T) => {
                const _ = ep(T, { hasClient: !!t });
                return /* @__PURE__ */ s(
                  ip,
                  {
                    run: T,
                    busy: l === T.id,
                    controls: _,
                    onPause: () => void p(nd, T),
                    onResume: () => void p(td, T),
                    onCancel: () => void p(ed, T),
                    onOpen: () => void S(T),
                    onSteer: (w, A) => g(T, w, A)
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
function lp(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null || r == null ? null : Math.min(100, Math.max(0, Math.round(n / r * 100)));
}
function jo(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null && r == null ? "—" : r == null ? n != null && n > 0 ? `${n} tok` : "—" : `${n ?? 0} / ${r} tok`;
}
function mn({
  usage: e,
  compact: t = !1,
  title: n = "Context usage and prompt-cache hit rate"
}) {
  const r = Fa(e);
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
function cp({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: a,
  voiceCostCurrency: o
}) {
  const [i, l] = k(!1), [c, d] = k(null), [m, f] = k(!1), [y, N] = k(null), [v, p] = k([]), [S, g] = k(!1), [T, _] = k(null), [w, A] = k(null), [C, M] = k(!1), j = e == null ? void 0 : e.usage, D = e == null ? void 0 : e.credits, b = e == null ? void 0 : e.spendLimits, R = j == null ? void 0 : j.tokensUsed, L = j == null ? void 0 : j.maxContextTokens, $ = lp(R, L), U = [];
  $ != null && U.push(`${$}%`), U.push(jo(R, L));
  const B = ((j == null ? void 0 : j.displayCostMinor) ?? (j == null ? void 0 : j.costCents) ?? null ?? 0) + (a ?? 0);
  B > 0 && U.push(Fl(B, (j == null ? void 0 : j.displayCurrency) ?? o ?? null)), (D == null ? void 0 : D.availableCents) != null && U.push(`bal ${(D.availableCents / 100).toFixed(2)}`), b != null && b.reached && U.push("limit reached");
  const H = r || (e == null ? void 0 : e.conversationId) || null, V = re(async () => {
    if (!(!(n != null && n.send) || !H)) {
      f(!0), N(null);
      try {
        const X = await n.send("anx.communicate.conversations.context-details", {
          conversationId: H
        });
        d((X == null ? void 0 : X.responseObject) || (X == null ? void 0 : X.data) || null);
      } catch (X) {
        N(X instanceof Error ? X.message : "Failed to load context details");
      } finally {
        f(!1);
      }
    }
  }, [n, H]), pe = re(async () => {
    if (!(n != null && n.send) || !H) {
      p([]);
      return;
    }
    g(!0);
    try {
      const X = await n.send("anx.ai-agents.elevations.list", {
        conversationId: H,
        status: ["active", "pending"]
      }), ee = (X == null ? void 0 : X.responseObject) || (X == null ? void 0 : X.data) || [];
      p(Array.isArray(ee) ? ee : []);
    } catch {
      p([]);
    } finally {
      g(!1);
    }
  }, [n, H]);
  return W(() => {
    i && (V(), pe());
  }, [i, V, pe]), !e || !U.length ? null : /* @__PURE__ */ u(xt, { children: [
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
        onClick: (X) => X.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l(!1), children: "×" })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__context-pct", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-pct-value", children: $ == null ? "—" : `${$}%` }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: jo(R, L) }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(mn, { usage: j }) })
          ] }),
          m ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          y ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: y }) : null,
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
            S ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading…" }) : null,
            !S && !v.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "None" }) : null,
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
                  disabled: T === X.elevationId,
                  onClick: () => {
                    n != null && n.send && (_(X.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: X.elevationId }).then(() => pe()).catch(
                      (ee) => N(ee instanceof Error ? ee.message : "Revoke failed")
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
                disabled: !H || C,
                onClick: () => {
                  H && (M(!0), A(null), t.compactConversation({ conversationId: H }).then(() => {
                    V();
                  }).catch((X) => {
                    A(X instanceof Error ? X.message : "Compact failed");
                  }).finally(() => M(!1)));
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
                  V(), pe();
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
const ba = [
  { id: "brain", title: "Brain" },
  { id: "memory", title: "Memory" },
  { id: "automations", title: "Automations" },
  { id: "cost", title: "Cost" },
  { id: "proxy-key", title: "Proxy key" }
];
function up() {
  const [e, t] = k("brain"), n = ba.find((r) => r.id === e) || ba[0];
  return /* @__PURE__ */ u("div", { style: { display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }, children: [
    /* @__PURE__ */ s("nav", { className: "nexus-chat__admin-nav", "aria-label": "Admin", children: ba.map((r) => /* @__PURE__ */ s(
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
function dp(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function jl(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function Ja(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function ql(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function Hl(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function Xa(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const hp = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function Ae(e, t) {
  return `${hp}/${e}/${t}`;
}
function Wl(e) {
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
const fp = Wl("dark"), mp = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function zl(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function qo(e) {
  const t = zl(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function pp(e, t) {
  const n = zl(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function gp(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function Or(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? fp : Wl("light"), r = Xa(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), o = a && !mp.has(a) ? a : "";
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
  return l ? { prefix: i, ...l } : { prefix: i, label: i, color: gp(i) };
}
const Vl = "nexus-chat-model-recent", Kl = 5;
function Ra() {
  try {
    const e = localStorage.getItem(Vl);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, Kl) : [];
  } catch {
    return [];
  }
}
function yp(e) {
  const t = e.trim();
  if (!t) return Ra();
  const n = [t, ...Ra().filter((r) => r !== t)].slice(0, Kl);
  try {
    localStorage.setItem(Vl, JSON.stringify(n));
  } catch {
  }
  return n;
}
const Gl = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), vp = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, bp = /^\d{10,}-[a-z0-9]+$/i;
function Ar(e) {
  const t = String(e ?? "").trim();
  return !!t && (vp.test(t) || bp.test(t));
}
function Fr(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !Gl.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: Xa(e.iconUrl)
  };
}
const _p = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function Ho(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function xp(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = _p.exec(n);
  if (!r) return n;
  const a = r[2].trim();
  if (!a) return n;
  const o = Ho(r[1]);
  return !o || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map(Ho).filter(Boolean).includes(o) ? n : a;
}
function Qa(e) {
  const t = String(e.label ?? "").trim(), n = t && !Ar(t) ? t : "", r = pp(e.externalModelId || e.id), a = n || (Ar(r) ? "" : r), o = Or(Fr(e));
  return xp(a, o) || a;
}
function Ip(e) {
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
  const t = String(e.label ?? "").trim(), n = t && !Ar(t) ? t : Qa(e), r = Ip(e), a = [];
  return n && a.push(n), r && r !== n && a.push(r), a.length ? a.join(`
`) : null;
}
function Za(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function es(e) {
  const t = Za(e);
  if (t != null) {
    const a = ql(t);
    return a === "—" ? null : a === "free" ? "free" : `${a}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = ad(sd(n));
  return r && r !== "–" ? r : Hl(n) || null;
}
function Jl(e) {
  const t = [], n = (r, a, o) => {
    if (typeof o != "number" || !Number.isFinite(o)) return;
    const i = ql(o);
    if (i === "—") return;
    const l = i === "free" ? "free" : `${i}/M`;
    t.push({ key: r, label: a, text: l, tone: Ja(o), value: o });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function ts(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = dp(e);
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
    const o = rd[a] || a, i = Wo[a], l = !!(t != null && t.preferred && t.preferred === a);
    return {
      key: a,
      short: o,
      icon: a === "edge_processing" ? "☀" : void 0,
      label: l ? `${i} (preferred)` : i,
      preferred: l
    };
  });
}
function Gy(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in aa).map((r) => ({
    key: r,
    short: aa[r].short,
    label: aa[r].label
  }));
}
function _a(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function Cp(e) {
  const t = e.costCurrency || "USD", n = [], r = _a(e.inputPerM, t), a = _a(e.outputPerM, t), o = _a(e.cachedPerM, t);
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
  const { lines: t } = Cp(e);
  return t.length ? t.join(`
`) : null;
}
function Tr({ models: e, value: t, loading: n, disabled: r, onChange: a }) {
  const o = K(null), [i, l] = k(!1), [c, d] = k(""), [m, f] = k({ left: 0, top: 0, width: 520 }), [y, N] = k(
    () => typeof localStorage > "u" ? [] : Ra()
  ), v = ge(() => {
    const L = /* @__PURE__ */ new Map();
    for (const $ of e) L.set($.id, $);
    return L;
  }, [e]), p = ge(() => {
    const L = [];
    for (const $ of y) {
      const U = v.get($);
      U && L.push(U);
    }
    return L.slice(0, 5);
  }, [y, v]), S = ge(() => {
    const L = c.trim().toLowerCase();
    return L ? e.filter(($) => `${$.id} ${$.label} ${$.externalModelId || ""} ${$.providerId || ""}`.toLowerCase().includes(L)) : e;
  }, [e, c]), g = t && v.get(t) || null, T = re(() => {
    const L = o.current;
    if (!L) return;
    const $ = L.getBoundingClientRect(), U = Math.max(280, window.innerWidth - 16), E = Math.max(480, Math.round($.width + 300)), B = Math.min(680, E, U);
    let H = $.right - B;
    H = Math.max(8, Math.min(H, window.innerWidth - B - 8));
    let V = $.bottom + 4;
    const pe = 420;
    V + pe > window.innerHeight - 8 && (V = Math.max(8, $.top - pe - 4)), f({ left: H, top: V, width: B });
  }, []);
  W(() => {
    if (!i) return;
    T();
    function L(U) {
      U.key === "Escape" && l(!1);
    }
    function $(U) {
      var B;
      const E = document.getElementById("nexus-chat-model-menu");
      (B = o.current) != null && B.contains(U.target) || E != null && E.contains(U.target) || l(!1);
    }
    return window.addEventListener("keydown", L), window.addEventListener("mousedown", $), window.addEventListener("resize", T), () => {
      window.removeEventListener("keydown", L), window.removeEventListener("mousedown", $), window.removeEventListener("resize", T);
    };
  }, [i, T]);
  function _(L) {
    L && N(yp(L)), a(L), l(!1), d("");
  }
  const w = n ? "Loading…" : e.length ? g ? Qa(g) : "Agent default" : "No LLM catalog", A = g ? Or(Fr(g)) : null, C = g ? Jl(g) : [], M = g && !C.length ? es(g) : null, j = g ? ts(g.intelligenceIndex) : null, D = g ? Yl(g) : null, b = g ? Ql(g) : null, R = g ? Xl(g.availableHostingTypes, { preferred: g.preferredHostingType }) : [];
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
          r || n || !e.length || l((L) => !L);
        },
        children: [
          A ? /* @__PURE__ */ s(Zl, { provider: A }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-trigger-label", children: w }),
          C.length || M || j || R.length ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            R.length ? /* @__PURE__ */ s(ec, { badges: R }) : null,
            C.length || M ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-price-col", title: b || "Catalog price", children: [
              C.map((L) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${L.tone}`, children: [
                /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: L.label }),
                " ",
                L.text
              ] }, L.key)),
              !C.length && M ? /* @__PURE__ */ s(
                "span",
                {
                  className: `nexus-chat-model-price ${Ja(
                    (g ? Za(g) : null) ?? (g == null ? void 0 : g.chatPriceCreditsPerMillion)
                  )}`,
                  children: M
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
          p.length && !c.trim() ? /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker-recent", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat-model-picker-section-label", children: "Recent" }),
            p.map((L) => /* @__PURE__ */ s(
              zo,
              {
                model: L,
                active: L.id === t,
                onSelect: () => _(L.id)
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
                onClick: () => _(null),
                children: /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-name", children: /* @__PURE__ */ s("strong", { children: "Agent default" }) })
              }
            ),
            S.map((L) => /* @__PURE__ */ s(zo, { model: L, active: L.id === t, onSelect: () => _(L.id) }, L.id)),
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
  const r = Or(Fr(e)), a = Qa(e), o = Yl(e), i = Jl(e), l = i.length ? null : es(e), c = ts(e.intelligenceIndex), d = Ql(e), m = Xl(e.availableHostingTypes, {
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
              className: `nexus-chat-model-price ${Ja(Za(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: l
            }
          ) : null
        ] })
      ]
    }
  );
}
const wp = 1e5, kp = 0.1;
function Np(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function Sp(e) {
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
  return typeof e != "number" || !Number.isFinite(e) ? null : e / wp * 1e6;
}
function Pa(e, t) {
  const n = t === "input" ? "token_in" : "token_out";
  for (const a of Mr(e)) {
    const o = t === "input" ? a.inputUsdPerMillion ?? a.input_per_m ?? a.inputPerMillion : a.outputUsdPerMillion ?? a.output_per_m ?? a.outputPerMillion;
    if (typeof o == "number" && Number.isFinite(o)) return o;
  }
  const r = t === "input" ? e.inputUsdPerMillion ?? e.input_per_m : e.outputUsdPerMillion ?? e.output_per_m;
  if (typeof r == "number" && Number.isFinite(r)) return r;
  for (const a of Mr(e)) {
    if (Np(a.unit) !== n) continue;
    const o = tc(a.unitPriceMillicents);
    if (o != null) return o;
  }
  return null;
}
function Ap(e) {
  const t = Mr(e);
  for (const r of t) {
    if (!Sp(r.unit)) continue;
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
function Tp(e) {
  const t = Ap(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = Pa(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * kp, source: "derived" };
}
function Mp(e) {
  for (const t of Mr(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function Ep(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const Rp = [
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
function La(e) {
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(Rp), r = [];
  for (const a of t) {
    const o = String(a ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), i = Vo[o] || Vo[o.replace(/_cloud$/, "")];
    i && n.has(i) && !r.includes(i) && r.push(i);
  }
  return r;
}
function Pp(e) {
  const t = La(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : La(e.preferredHostingType);
}
function nc(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((i) => String(i)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, a = La(
    e.preferredHostingType || e.hostingType
  )[0], o = Tp(e);
  return {
    id: t,
    modelRef: typeof e.modelRef == "string" ? e.modelRef : void 0,
    label: String(e.catalogDisplayName || e.displayName || e.name || e.label || t),
    externalModelId: e.externalModelId != null ? String(e.externalModelId) : void 0,
    providerId: e.providerId != null ? String(e.providerId) : null,
    // http(s) URLs only — a `data:`/base64 payload is dropped here so it can
    // never ride into a picker list (and the row falls back to the letter badge).
    iconUrl: Xa(
      typeof e.iconUrl == "string" ? e.iconUrl : typeof e.providerIconUrl == "string" ? e.providerIconUrl : typeof e.logoUrl == "string" ? e.logoUrl : null
    ),
    intelligenceIndex: Ep(e),
    inputPerM: Pa(e, "input"),
    outputPerM: Pa(e, "output"),
    cachedPerM: o.cachedPerM,
    cachedPerMSource: o.source,
    costCurrency: Mp(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: a,
    availableHostingTypes: Pp(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((i) => String(i)) : void 0
  };
}
function Lp(e, t) {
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
    (r) => od({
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
const Up = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), Ko = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function sc(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), a = [t, n, r].filter(Boolean), o = [];
  for (const i of a)
    o.push(i), !i.startsWith("~") && !i.startsWith("openrouter/") && o.push(`openrouter/${i}`);
  return [...new Set(o)];
}
function $p(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), a = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", o = /* @__PURE__ */ new Set();
  for (const i of [n, a, r, t]) {
    for (const c of sc(i)) o.add(c);
    const l = String(i || "").trim();
    l && o.add(l);
  }
  return o;
}
function Bp(e) {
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
function Dp(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function Op(e, t) {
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
function Fp(e) {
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
function jp(e, t) {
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
function qp(e) {
  var o;
  const t = Fp(e.entitlementsPayload || {}), n = Lp(e.availableRows || [], e.catalogRows || []), r = Bp(n), a = /* @__PURE__ */ new Map();
  for (const i of t) {
    const l = String(i.id || i._id || i.modelId || "").trim();
    if (!l) continue;
    const c = i.subscriptionId ? String(i.subscriptionId) : "", d = String(i.source || "").trim(), m = Array.isArray(i.routes) && i.routes.length > 0;
    if (!c && !m || d && !Up.has(d) && !l.startsWith("private::") && !l.startsWith("reseller::") && !m)
      continue;
    const f = Dp(r, $p(i)), y = Op(i, f);
    if (!y) continue;
    const N = (f != null && f.id && Ko.test(String(f.id)) ? String(f.id) : null) || (i.inferenceCatalogModelId && Ko.test(String(i.inferenceCatalogModelId)) ? String(i.inferenceCatalogModelId) : null), v = N || (f == null ? void 0 : f.id) || y, p = N || (f != null && f.id ? f.id : v.startsWith("static:") ? v : `static:${v}`), S = Array.isArray(i.routes) ? i.routes : [], g = (o = S.find((w) => Array.isArray(w.pricing) && w.pricing.length)) == null ? void 0 : o.pricing, T = S.map((w) => w.hostingType || w.preferredHostingType).find((w) => typeof w == "string" && w), _ = nc({
      ...i,
      id: v,
      modelRef: p,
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
      costPricing: i.costPricing || g,
      suggestedCostPricing: i.suggestedCostPricing,
      chatPriceCreditsPerMillion: i.chatPriceCreditsPerMillion ?? (f == null ? void 0 : f.chatPriceCreditsPerMillion),
      visionSupported: i.visionSupported === !0 || (f == null ? void 0 : f.visionSupported) === !0,
      subscriptionId: c || void 0
    });
    _ && (_.modelRef = p, f ? a.set(v, jp(_, { ...f, id: v, modelRef: p })) : a.set(v, { ..._, id: v, modelRef: p }));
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
function Go(e) {
  return !(!e || typeof e != "object" || "ok" in e && e.ok === !1);
}
function Yo(e) {
  return !e || typeof e != "object" ? !0 : e.ok !== !0;
}
function Hp(e) {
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
function Wp(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function zp(e, t) {
  const n = typeof (t == null ? void 0 : t.employeeId) == "string" ? t.employeeId.trim() : "", [r, a] = await Promise.all([
    e.send("anx.inference.models.available", {}),
    e.send("anx.inference.models.list", { publishedOnly: !1 })
  ]);
  let o = await e.send(
    "anx.ai-agents.entitlements.list",
    n ? { employeeId: n } : {}
  );
  if (n) {
    const y = br(o);
    (Yo(o) || !Wp(y)) && (o = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (Yo(o))
    throw new Error(Hp(o));
  const i = Go(r) ? Jo(br(r)) : [], l = Go(a) ? Jo(br(a)) : [], c = br(o), d = qp({
    availableRows: i,
    catalogRows: l,
    entitlementsPayload: c
  }), m = c.defaultModel ?? c.defaultModelId, f = typeof m == "string" && m.trim() ? m.trim() : null;
  return Object.assign(d, { defaultModelId: f });
}
function Vp(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((d) => d.id === n || d.modelRef === n), a = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, o = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, i = String(o).replace(/^static:/i, "");
  let l;
  a.test(i) ? l = i : String(o).startsWith("static:") ? l = String(o) : l = `static:${i}`;
  const c = { modelId: l };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const Kp = Object.freeze({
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
}), Gp = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function Yp(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function Ua(e, t) {
  const n = Yp(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, Kp) || "");
}
function Xo(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${Gp}"></head><body>${t}</body></html>`;
}
function Jp(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return Ua(typeof n == "string" ? n : "", t.purify);
}
function Xp(e = {}) {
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
const We = Object.freeze({
  TEXT: "text",
  MARKDOWN: "markdown",
  HTML: "html",
  PDF: "pdf",
  IMAGE: "image",
  OFFICE_WORD: "office-word",
  OFFICE_SHEET: "office-sheet",
  OFFICE_SLIDE: "office-slide",
  OTHER: "other"
}), Qp = /^image\//, Zp = /^application\/pdf$/, eg = /^(text\/html|application\/xhtml\+xml)$/, tg = /^(text\/markdown|text\/x-markdown)$/, ng = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, rg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), ag = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), sg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function og(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return Qp.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? We.IMAGE : Zp.test(n) || /\.pdf$/i.test(r) ? We.PDF : eg.test(n) || /\.html?$/i.test(r) ? We.HTML : tg.test(n) || /\.md$/i.test(r) ? We.MARKDOWN : rg.has(n) || /\.(docx|doc|odt)$/i.test(r) ? We.OFFICE_WORD : ag.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? We.TEXT : We.OFFICE_SHEET : sg.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? We.OFFICE_SLIDE : ng.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? We.TEXT : We.OTHER;
}
const xa = 2e5;
function ig(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function lg(e) {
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
    const c = r[l], d = await n.file(c).async("string"), m = ig(d);
    i.push({ index: l + 1, text: m, images: l === 0 ? a : [] });
  }
  return i;
}
async function cg(e, t) {
  const n = og(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
  if (!r && n !== We.OTHER)
    return { kind: "other", downloadUrl: null, message: "No URL available for this file." };
  if (n === We.IMAGE && r)
    return { kind: "image", objectUrl: r };
  if (n === We.PDF && r)
    return { kind: "pdf", objectUrl: r };
  if (!r)
    return { kind: "other", downloadUrl: null, message: "No preview available." };
  const a = await fetch(r);
  if (!a.ok)
    throw new Error(`Failed to fetch file (${a.status})`);
  const o = await a.arrayBuffer();
  if (n === We.TEXT)
    return { kind: "text", text: new TextDecoder().decode(o).slice(0, xa) };
  if (n === We.MARKDOWN) {
    const i = new TextDecoder().decode(o).slice(0, xa);
    return { kind: "markdown", html: Jp(i, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === We.HTML) {
    const i = new TextDecoder().decode(o).slice(0, xa), l = Ua(i, t.purify);
    return { kind: "html", srcdoc: Xo(l) };
  }
  if (n === We.OFFICE_WORD) {
    const i = await import("./index-aTRBWGVt.js").then((m) => m.i), c = await (i.default || i).convertToHtml({ arrayBuffer: o }), d = Ua((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: Xo(d) };
  }
  if (n === We.OFFICE_SHEET) {
    const i = await import("./xlsx-sGWAEn_t.js"), l = i.read(o, { type: "array", cellDates: !0 }), c = l.SheetNames || [], d = c[0], m = d ? l.Sheets[d] : null, f = m ? i.utils.sheet_to_json(m, { header: 1, defval: "" }) : [], y = Xp({
      sheetName: d || "Sheet",
      rows: f,
      sheets: c.map((N) => ({ name: N }))
    });
    return {
      kind: "office-sheet",
      sheetName: y.sheetName,
      rows: y.rows,
      sheets: c
    };
  }
  if (n === We.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await lg(o), downloadUrl: r };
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
function ug(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function dg({ preview: e, name: t }) {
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
    /* @__PURE__ */ s("table", { children: /* @__PURE__ */ s("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ s("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((a, o) => /* @__PURE__ */ s("td", { children: ug(a) }, o)) }, r)) }) })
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
function hg({ file: e }) {
  const [t, n] = k(null), [r, a] = k(null), [o, i] = k(!0);
  return W(() => {
    let l = !1;
    return i(!0), a(null), n(null), cg(e, {
      purify: Wi,
      parseMarkdown: (c) => ja.parse(String(c || ""), { async: !1 })
    }).then((c) => {
      l || n(c);
    }).catch((c) => {
      l || a(c instanceof Error ? c.message : String(c));
    }).finally(() => {
      l || i(!1);
    }), () => {
      l = !0;
    };
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), o ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ s(dg, { preview: t, name: e.name }) : null;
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
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ s(hg, { file: a }, a.tabId) })
  ] });
}
function Ia(e, t) {
  if (!e) return t;
  const n = e.error;
  return typeof e.message == "string" && e.message || (n == null ? void 0 : n.message) || t;
}
function fg({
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
    const p = await t.send("anx.workspace.create", {
      name: "Chat workspace",
      conversationId: n || void 0
    });
    if ((p == null ? void 0 : p.ok) === !1) {
      d(Ia(p, "Failed to create workspace"));
      return;
    }
    c();
  }, N = async (p) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const S = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: p.id
    });
    if ((S == null ? void 0 : S.ok) === !1) {
      d(Ia(S, "Failed to remove item"));
      return;
    }
    c();
  }, v = async () => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const p = await t.send("anx.workspace.unlink", {
      workspaceId: r.id,
      conversationId: n || void 0
    });
    if ((p == null ? void 0 : p.ok) === !1) {
      d(Ia(p, "Failed to unlink workspace"));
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
      onClick: (p) => p.stopPropagation(),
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
          /* @__PURE__ */ s("ul", { className: "nexus-chat__workspace-list", children: (r.items || []).map((p) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => m(p), children: p.label || p.fileId || p.id }),
            /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: p.mimeType || "—" }),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: o,
                onClick: () => void N(p),
                children: "Remove"
              }
            )
          ] }, p.id)) })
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
function Zo({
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
    mg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ s(
    gg,
    {
      card: e,
      busy: o,
      error: r,
      onAllow: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ s(
    pg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ s(
    yg,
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
function mg({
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
function pg({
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
function gg({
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
function yg({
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
const vg = [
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
  const [a, o] = k([]), [i, l] = k(""), [c, d] = k(!1), [m, f] = k(null), [y, N] = k(e.rememberDecision === !0), [v, p] = k("user"), [S, g] = k(""), T = (A) => {
    o((C) => e.multiSelect ? C.includes(A) ? C.filter((M) => M !== A) : [...C, A] : C.includes(A) ? [] : [A]);
  }, _ = a.length > 0 || i.trim().length > 0, w = async () => {
    if (_) {
      d(!0), f(null);
      try {
        const A = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: i.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: y, scope: v, why: S.trim() || null } } : {}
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
            onChange: (A) => N(A.target.checked)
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
              value: v,
              disabled: c,
              onChange: (A) => p(A.target.value),
              children: vg.map((A) => /* @__PURE__ */ s("option", { value: A.id, children: A.label }, A.id))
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
        disabled: c || !_,
        onClick: () => void w(),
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
        id(e.todos).label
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
  const [r, a] = k(null), [o, i] = k(!1), l = async (c) => {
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
  var p;
  const [l, c] = k(null), [d, m] = k(!1), [f, y] = k(
    (p = e.scopeChoices) != null && p[0] ? `${e.scopeChoices[0].kind}:${e.scopeChoices[0].id}` : ""
  ), N = async (S, g) => {
    var A;
    const _ = si({
      grantId: e.grantId,
      decision: S,
      selectedScope: g,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const C = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: _
      });
      if (C.ok) {
        o();
        return;
      }
      c(C.message || "Failed to record decision");
      return;
    }
    const w = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: _
    }));
    if (w && w.ok === !1) {
      c(((A = w.error) == null ? void 0 : A.message) || w.message || "Failed to record decision");
      return;
    }
    o();
  }, v = async (S) => {
    var _;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    m(!0), c(null);
    const g = (e.scopeChoices || []).find((w) => `${w.kind}:${w.id}` === f), T = g && !g.isLeaf ? { kind: g.kind, id: g.id } : null;
    try {
      if (a === "client-tool-result") {
        await N(S, T);
        return;
      }
      if (!(t != null && t.send)) {
        o();
        return;
      }
      const w = si({
        grantId: e.grantId,
        decision: S,
        selectedScope: T,
        transport: "command"
      }), A = await t.send(w.command, w.payload);
      if ((A == null ? void 0 : A.kind) === "sca_required" || (A == null ? void 0 : A.responseCode) === 202) {
        i == null || i({
          authRequestId: A.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((A == null ? void 0 : A.ok) === !1) {
        if (ai(A)) {
          await N(S, T);
          return;
        }
        c(((_ = A.error) == null ? void 0 : _.message) || A.message || "Failed to record decision");
        return;
      }
      o();
    } catch (w) {
      if (ai(w))
        try {
          await N(
            S,
            g && !g.isLeaf ? { kind: g.kind, id: g.id } : null
          );
          return;
        } catch (A) {
          c(A instanceof Error ? A.message : String(A));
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
    (e.scopeChoices || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__grant-scopes", children: (e.scopeChoices || []).map((S) => {
      const g = `${S.kind}:${S.id}`;
      return /* @__PURE__ */ u("label", { children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "radio",
            name: "data-access-scope",
            checked: f === g,
            onChange: () => y(g)
          }
        ),
        " ",
        S.label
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
function bg(e) {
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
    const y = ((i = r == null ? void 0 : r.error) == null ? void 0 : i.message) || ((c = (l = r == null ? void 0 : r.errorObjects) == null ? void 0 : l[0]) == null ? void 0 : c.message) || ((f = (m = (d = r == null ? void 0 : r.response) == null ? void 0 : d.errorObjects) == null ? void 0 : m[0]) == null ? void 0 : f.message) || (r == null ? void 0 : r.message) || "Failed to record decision";
    return n !== "deny" && /in status 'active'/.test(y) ? { kind: "ok" } : { kind: "error", message: y };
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
  const [i, l] = k(null), [c, d] = k(null), [m, f] = k(!1);
  if (!e.length) return null;
  const y = e.filter((g) => g.elevationId && !ii(g)), N = async (g, T) => {
    const _ = String(g.elevationId || "").trim();
    if (!_) {
      l("Missing elevationId");
      return;
    }
    d(_), l(null);
    try {
      const w = await li(t, _, T);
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
      a(e.filter((A) => A.elevationId !== _)), await ci(n, {
        callId: g.callId,
        conversationId: g.conversationId ?? r,
        decision: T
      });
    } catch (w) {
      l(w instanceof Error ? w.message : String(w));
    } finally {
      d(null);
    }
  }, v = async (g) => {
    if (!y.length) return;
    f(!0), l(null);
    const T = [...e], _ = [], w = /* @__PURE__ */ new Set();
    let A;
    try {
      for (const C of y) {
        const M = String(C.elevationId || "").trim();
        if (!M) continue;
        const j = await li(t, M, g);
        if (j.kind === "sca") {
          o == null || o({
            authRequestId: j.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (j.kind === "error") {
          _.push(`${C.pack || M}: ${j.message}`);
          continue;
        }
        const D = T.findIndex((R) => R.elevationId === M);
        D >= 0 && T.splice(D, 1);
        const b = String(C.callId || "").trim();
        b && (w.add(b), A = A ?? C.conversationId);
      }
      a(T), _.length && l(_[0]);
      for (const C of w)
        await ci(n, {
          callId: C,
          conversationId: A ?? r,
          decision: g
        });
    } catch (C) {
      l(C instanceof Error ? C.message : String(C));
    } finally {
      f(!1);
    }
  }, p = m || c != null, S = e.length > 1;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-dock", role: "region", "aria-label": "Permission elevation", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__elevation-head", children: /* @__PURE__ */ s("strong", { children: S ? `Permissions needed (${e.length})` : "Permission needed" }) }),
    S && y.length > 1 ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          disabled: p,
          onClick: () => void v("deny"),
          children: "Deny all"
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: p,
          onClick: () => void v("allow_session"),
          children: "Allow all for conversation"
        }
      )
    ] }) : null,
    /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-items", children: e.map((g) => {
      const T = String(g.elevationId || ""), _ = ii(g), w = bg(g), A = c === T || m;
      return /* @__PURE__ */ u("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-item-head", children: [
          g.pack ? /* @__PURE__ */ s("span", { className: "nexus-chat__elevation-pack", children: g.pack }) : null,
          /* @__PURE__ */ s("p", { className: "nexus-chat__elevation-reason", children: g.reason || g.message || "This action needs your approval before the agent can continue." })
        ] }),
        w.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-commands", children: w.map((C) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ s("code", { children: C }) }, C)) }) : null,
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
              disabled: A,
              onClick: () => void N(g, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: A,
              onClick: () => void N(g, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: A,
              onClick: () => void N(g, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: A,
              onClick: () => void N(g, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        _ ? null : /* @__PURE__ */ u("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ s("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, T || w[0] || g.pack || "elevation");
    }) }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: _g(i) }) : null
  ] });
}
function Yy({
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
function _g(e) {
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
function xg(e) {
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
    const a = xg(r);
    !(a != null && a.elevationId) || n.has(a.elevationId) || (n.add(a.elevationId), t.push(a));
  }
  return t;
}
function Jy(e) {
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
function Ig(e) {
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
function Xy(e, t) {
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
const mi = Oa("nexus-chat-react");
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
function Cg(e) {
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
function wg({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: a }) {
  var U;
  const [o, i] = k([]), [l, c] = k("me"), [d, m] = k({ v: 1 }), [f, y] = k([]), [N, v] = k(null), [p, S] = k(null), [g, T] = k(null), [_, w] = k(!1), [A, C] = k(null), M = ge(
    () => [{ kind: "me", id: "me", label: "Me" }, ...o],
    [o]
  ), j = re(async () => {
    if (n != null && n.send)
      try {
        const E = await n.send("anx.ai-agents.virtual-employees.list", {}), B = pi(E);
        i(
          B.map((H) => {
            if (!H || typeof H != "object") return null;
            const V = H, pe = String(V.id || V._id || V.virtualEmployeeId || "");
            if (!pe) return null;
            const X = String(V.displayName || V.name || pe);
            return { kind: "agent", id: pe, label: X };
          }).filter((H) => !!H)
        );
      } catch {
        i([]);
      }
  }, [n]), D = re(async () => {
    if (n != null && n.send) {
      v(null);
      try {
        const E = await n.send("anx.inference.avatar-assets.list", {}), B = pi(E).map(Cg).filter((V) => !!V), H = a || null;
        y(
          B.filter(
            (V) => V.visibility === "public" && V.validationStatus === "verified" ? !0 : H != null && V.ownerId === H
          )
        );
      } catch (E) {
        v(
          E instanceof Error ? E.message : "Avatar catalog unavailable (commands may not be deployed yet)."
        ), y([]);
      }
    }
  }, [n, a]);
  if (W(() => {
    e && (j(), D());
  }, [e, j, D]), W(() => {
    const E = mi.get(l) || { v: 1 };
    m(wr(E, { v: 1 })), S(null), T(null);
  }, [l]), !e) return null;
  const b = (E) => {
    m((B) => wr(B, { ...E, v: 1 }));
  }, R = async () => {
    if (d.vrmUrl && String(d.vrmUrl).startsWith("blob:")) {
      S("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    if (d.gestureManifestUrl && String(d.gestureManifestUrl).startsWith("blob:")) {
      S("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    w(!0), S(null), T(null);
    const E = { ...d, v: 1 };
    mi.set(l, E);
    const B = qi(E);
    try {
      if (!(n != null && n.send)) {
        T("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const H = await n.send("anx.users.profile.update", {
          profile: B,
          ...B
        });
        if ((H == null ? void 0 : H.ok) === !1) {
          S(H.message || "Profile update failed");
          return;
        }
      } else {
        const H = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: B.presence,
          vrmUrl: B.vrmUrl,
          avatar3dUrl: B.avatar3dUrl,
          publicProfile: B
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
      w(!1);
    }
  }, L = async (E) => {
    if (!(!E || !(n != null && n.send))) {
      C(null), w(!0);
      try {
        const B = await E.arrayBuffer(), H = new Uint8Array(B);
        let V = "";
        for (let Ce = 0; Ce < H.length; Ce += 1) V += String.fromCharCode(H[Ce]);
        const pe = btoa(V), X = E.name.toLowerCase(), ee = X.endsWith(".vrma") ? "vrma" : X.endsWith(".vrm") ? "vrm" : void 0, ie = await n.send("anx.inference.avatar-assets.upload", {
          filename: E.name,
          mimeType: E.type || "application/octet-stream",
          dataBase64: pe,
          visibility: "private",
          license: "owner",
          ...ee ? { kind: ee } : {}
        });
        if ((ie == null ? void 0 : ie.ok) === !1) {
          C(ie.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const se = ie.responseObject || ie.data, ke = se && typeof se.id == "string" ? se.id : null;
        if (ke) {
          const Ce = fi({
            id: ke,
            url: se == null ? void 0 : se.url,
            kind: (se == null ? void 0 : se.kind) || ee,
            validationStatus: (se == null ? void 0 : se.validationStatus) || "pending_admin"
          });
          Ce ? b(Ce) : C("Upload did not return a catalog URL.");
        } else
          C("Upload did not return a catalog asset id.");
        await D();
      } catch (B) {
        C(
          B instanceof Error ? B.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        w(!1);
      }
    }
  }, $ = async (E, B) => {
    if (!(!(n != null && n.send) || !r)) {
      w(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: E,
          validationStatus: B
        }), await D();
      } catch (H) {
        v(H instanceof Error ? H.message : "set-validation failed");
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
      onClick: (E) => E.stopPropagation(),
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
              onChange: (E) => c(E.target.value),
              children: M.map((E) => /* @__PURE__ */ s("option", { value: E.id, children: E.label }, E.id))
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
              onChange: (E) => {
                const B = E.target.value || null;
                if (B != null && B.startsWith("blob:")) {
                  C("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                b({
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
              onChange: (E) => {
                const B = E.target.value || null;
                if (B != null && B.startsWith("blob:")) {
                  C("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                b({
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
              onChange: (E) => b({ defaultMood: E.target.value || null })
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
              onChange: (E) => b({ voiceId: E.target.value || null, fishVoiceId: E.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__config-field nexus-chat__config-check", children: [
          /* @__PURE__ */ s(
            "input",
            {
              type: "checkbox",
              checked: ((U = d.settings) == null ? void 0 : U.lip_sync_enabled) !== !1,
              onChange: (E) => b({ settings: { ...d.settings, lip_sync_enabled: E.target.checked } })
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
              disabled: _ || !n,
              onChange: (E) => {
                var B;
                return void L(((B = E.target.files) == null ? void 0 : B[0]) || null);
              }
            }
          ),
          A ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: A }) : null,
          /* @__PURE__ */ s("ul", { className: "nexus-chat__asset-list", children: f.map((E) => {
            var B, H;
            return /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !E.url || E.url.startsWith("blob:"),
                  onClick: () => {
                    const V = fi(E);
                    V && b(V);
                  },
                  children: "Use"
                }
              ),
              bh(E) && E.url && !E.url.startsWith("blob:") ? /* @__PURE__ */ s(
                Vt,
                {
                  src: E.url,
                  assetId: E.id,
                  alt: "",
                  className: "nexus-chat__asset-thumb",
                  style: { width: 40, height: 40, objectFit: "cover", borderRadius: 6 }
                }
              ) : null,
              /* @__PURE__ */ u("div", { children: [
                /* @__PURE__ */ u("div", { children: [
                  E.kind || "asset",
                  " · ",
                  E.validationStatus || "—",
                  " · ",
                  E.visibility || "—"
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "owner ",
                  E.ownerId || "—",
                  " · license ",
                  E.license || "—"
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "clamav: ",
                  ((B = E.details) == null ? void 0 : B.clamav) == null ? "—" : JSON.stringify(E.details.clamav)
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "aiReview: ",
                  ((H = E.details) == null ? void 0 : H.aiReview) == null ? "null" : JSON.stringify(E.details.aiReview)
                ] })
              ] }),
              r ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: _,
                    onClick: () => void $(E.id, "verified"),
                    children: "Verify"
                  }
                ),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: _,
                    onClick: () => void $(E.id, "rejected"),
                    children: "Reject"
                  }
                )
              ] }) : null
            ] }, E.id);
          }) })
        ] }),
        /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            disabled: _,
            onClick: () => void R(),
            children: "Save presence"
          }
        ) }),
        p ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: p }) : null,
        g ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: g }) : null
      ]
    }
  ) });
}
function kg({
  conversationId: e,
  title: t,
  store: n = Bt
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
const Ng = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function Sg(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const gi = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function Ag(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function yi(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return El(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const lc = "anx-chat-session-list:latest-only";
function Tg(e = !1) {
  try {
    const t = localStorage.getItem(lc);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function Mg(e) {
  try {
    localStorage.setItem(lc, e ? "1" : "0");
  } catch {
  }
}
function vi(e) {
  const [t, n] = k("all"), [r, a] = k(""), [o, i] = k(!1), [l, c] = k(!1), [d, m] = k(() => Tg(!1)), [f, y] = k({}), [N, v] = k(null), p = K(null), g = e.identities.filter((b) => !e.hiddenKeys.includes(b.key)).length > 1, T = ge(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), _ = (b) => {
    if (!b) return null;
    const R = e.identities.find((L) => L.orgId === b);
    return (R == null ? void 0 : R.label) || null;
  }, w = ge(() => {
    const b = gi.find((R) => R.id === t);
    return b ? `Filter: ${b.label}` : "Filter";
  }, [t]), { rows: A, nestedByParent: C } = ge(() => {
    const b = r.trim().toLowerCase(), { parents: R, children: L } = xm(e.rows), $ = /* @__PURE__ */ new Map();
    for (const E of R) {
      const B = _m(E, e.rows, {
        parentFocused: E.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      B.length && $.set(E.conversationId, B);
    }
    let U = [...R, ...L].filter((E) => hm(E, t)).filter((E) => !b || `${E.title} ${E.summary} ${E.agentName || ""}`.toLowerCase().includes(b) ? !0 : _n(E) ? !1 : ($.get(E.conversationId) || []).some(
      (H) => `${H.title} ${H.summary}`.toLowerCase().includes(b)
    )).sort((E, B) => B.updatedAt - E.updatedAt);
    return d && (U = Im(U, { isActive: (E) => E.id === e.activeRowId })), { rows: U, nestedByParent: $ };
  }, [e.rows, e.activeRowId, t, r, d]), M = () => {
    i(!1), c(!1), v(null);
  };
  W(() => {
    const b = (R) => {
      const L = p.current;
      L && R.target instanceof Node && L.contains(R.target) || (M(), y(($) => Object.values($).some(Boolean) ? {} : $));
    };
    return document.addEventListener("pointerdown", b, !0), () => document.removeEventListener("pointerdown", b, !0);
  }, []);
  const j = () => {
    m((b) => (Mg(!b), !b));
  }, D = (b, R) => {
    R.preventDefault(), R.stopPropagation(), i(!1), c(!1), v({ row: b, x: R.clientX || 0, y: R.clientY || 0 });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__inbox", ref: p, children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ u("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ s("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ s(hf, { className: "nexus-chat__session-search-icon", size: 14 }),
        /* @__PURE__ */ s(
          "input",
          {
            value: r,
            type: "search",
            onChange: (b) => a(b.target.value),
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
            onClick: (b) => {
              b.stopPropagation(), c(!1), i((R) => !R);
            },
            children: /* @__PURE__ */ s(uf, { size: 14 })
          }
        ),
        o ? /* @__PURE__ */ s("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: gi.map((b) => /* @__PURE__ */ s(
          "li",
          {
            role: "option",
            "aria-selected": t === b.id,
            className: `nexus-chat__session-dropdown-item${t === b.id ? " is-active" : ""}`,
            onClick: (R) => {
              R.stopPropagation(), n(b.id), i(!1);
            },
            children: b.label
          },
          b.id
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
            onClick: (b) => {
              b.stopPropagation(), i(!1), c((R) => !R);
            },
            children: /* @__PURE__ */ s(df, { size: 15 })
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
                  onClick: (b) => {
                    var R;
                    b.stopPropagation(), c(!1), (R = e.onNewConversation) == null || R.call(e, "new-agent");
                  },
                  children: "Message agent"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (b) => {
                    var R;
                    b.stopPropagation(), c(!1), (R = e.onNewConversation) == null || R.call(e, "new-dm");
                  },
                  children: "Direct message"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (b) => {
                    var R;
                    b.stopPropagation(), c(!1), (R = e.onNewConversation) == null || R.call(e, "new-group");
                  },
                  children: "New group"
                }
              )
            ]
          }
        ) : null
      ] })
    ] }),
    e.identities.length > 1 ? /* @__PURE__ */ s("div", { className: "nexus-chat__identity-row", role: "toolbar", "aria-label": "Identities", children: e.identities.map((b) => {
      const R = e.hiddenKeys.includes(b.key), L = wm(b, e.identityStatus), $ = El(L), U = Ag(b);
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${b.orgId ? "" : " nexus-chat__identity-chip--private"}${R ? " is-hidden" : ""}${$ ? " is-error" : ""}`,
          title: yi(b, R, L),
          "aria-label": yi(b, R, L),
          "aria-pressed": !R,
          onClick: (E) => {
            E.stopPropagation(), e.onToggleIdentity(b.key);
          },
          children: U ? /* @__PURE__ */ s(
            Vt,
            {
              src: U,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: hn(b.label) })
            }
          ) : /* @__PURE__ */ s("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: hn(b.label) }) })
        },
        b.key
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-quickbar", children: [
      /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: `nexus-chat__session-archive${e.archivedActive ? " is-active" : ""}`,
          onClick: (b) => {
            var R;
            b.stopPropagation(), (R = e.onOpenArchived) == null || R.call(e);
          },
          children: [
            /* @__PURE__ */ s(mf, { size: 12 }),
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
          onClick: (b) => {
            b.stopPropagation(), j();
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
      e.loading && !A.length ? [0, 1, 2, 3].map((b) => /* @__PURE__ */ s("div", { className: "nexus-chat__skeleton" }, b)) : null,
      !e.loading && !A.length ? /* @__PURE__ */ s("p", { className: "nexus-chat__empty", children: "No conversations yet. Start a chat with an agent." }) : null,
      A.map((b) => {
        var H;
        const R = Ba(b, e.highlightAgentId), L = bm(b, _(b.orgId)), $ = ym(b, e.activityConnectionStatus || "disconnected"), U = C.get(b.conversationId) || [], E = !!f[b.conversationId], B = U.filter((V) => V.streaming).length;
        return /* @__PURE__ */ u(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === b.id ? " is-active" : ""}${R ? " nexus-chat__session-row--highlight" : ""}${E ? " is-nest-open" : ""}`,
            "aria-current": R ? "true" : void 0,
            onClick: () => e.onOpen(b),
            onContextMenu: (V) => D(b, V),
            children: [
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
                Ea(b, g) ? /* @__PURE__ */ s(
                  Vt,
                  {
                    src: Ea(b, g) || "",
                    alt: ((H = b.ownerAttribution) == null ? void 0 : H.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-face", children: b.avatarUrl ? /* @__PURE__ */ s(
                    Vt,
                    {
                      src: b.avatarUrl,
                      alt: "",
                      fallback: hn(b.avatarName || b.title)
                    }
                  ) : /* @__PURE__ */ s("span", { className: "nexus-chat__session-initials", children: hn(b.avatarName || b.title) }) }),
                  /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${$}`,
                      title: vm($),
                      "aria-hidden": "true"
                    }
                  ),
                  b.kind === "agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--ai", children: "AI" }) : b.kind === "group" || b.kind === "room" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--group", children: "G" }) : null
                ] })
              ] }),
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-body", children: [
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-top", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-title", children: b.title }),
                  T.has(b.conversationId) ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--approval",
                      title: "Tool run awaiting approval",
                      children: "Approval"
                    }
                  ) : null,
                  b.streaming ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--streaming",
                      title: "Generating",
                      children: "…"
                    }
                  ) : null,
                  b.backgroundSubAgentCompleted && !U.length ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--done",
                      title: "Background subagent finished",
                      children: "Done"
                    }
                  ) : null,
                  b.unreadCount > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-unread", children: b.unreadCount }) : null,
                  /* @__PURE__ */ s(kg, { conversationId: b.conversationId, title: `Voice: ${b.title}` })
                ] }),
                U.length || b.activeSubAgentCount || b.summary || L ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-subtitle", children: [
                  U.length ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${B ? " is-live" : ""}${E ? " is-open" : ""}`,
                      "aria-expanded": E,
                      title: B ? `${B} running · click to ${E ? "collapse" : "expand"}` : `Subagents · click to ${E ? "collapse" : "expand"}`,
                      onClick: (V) => {
                        V.stopPropagation(), y((pe) => pe[b.conversationId] ? {} : { [b.conversationId]: !0 });
                      },
                      children: [
                        B ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: B && B === U.length ? B === 1 ? "1 subagent" : `${B} subagents` : B ? `${B}/${U.length} subagents` : U.length === 1 ? "1 subagent" : `${U.length} subagents` }),
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: E ? "▾" : "▸" })
                      ]
                    }
                  ) : b.activeSubAgentCount ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: b.activeSubAgentCount === 1 ? "1 subagent" : `${b.activeSubAgentCount} subagents` })
                  ] }) : b.summary ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-subtitle-text", children: b.summary }) : null,
                  L && !U.length && !b.activeSubAgentCount ? /* @__PURE__ */ s("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${L.tone}`, children: L.text }) : null
                ] }) : null,
                E && U.length ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest", role: "list", onClick: (V) => V.stopPropagation(), children: U.map((V) => /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${V.id === e.activeRowId ? " is-active" : ""}${V.streaming ? " is-live" : ""}`,
                    title: V.title,
                    onClick: (pe) => {
                      pe.stopPropagation(), e.onOpen(V);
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
                  "aria-label": `Actions for ${b.title}`,
                  onClick: (V) => D(b, V),
                  children: /* @__PURE__ */ s(ff, { size: 14 })
                }
              )
            ]
          },
          b.id
        );
      })
    ] }),
    N ? /* @__PURE__ */ s(
      "div",
      {
        className: "nexus-chat__session-menu-root",
        role: "presentation",
        onClick: () => v(null),
        onContextMenu: (b) => {
          b.preventDefault(), v(null);
        },
        children: /* @__PURE__ */ s(
          "ul",
          {
            className: "nexus-chat__session-context",
            role: "menu",
            style: { top: N.y, left: N.x },
            children: Sg(N.row).map((b) => /* @__PURE__ */ s(
              "li",
              {
                role: "menuitem",
                onClick: (R) => {
                  var L;
                  R.stopPropagation(), v(null), (L = e.onRowAction) == null || L.call(e, b, N.row);
                },
                children: Ng[b]
              },
              b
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
function Eg(e, t) {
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
function Rg(e, t, n = "general") {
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
function Pg(e) {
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
function Lg(e) {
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
function Ug(e) {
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
      for (const c of Lg(l))
        n.has(c) || n.set(c, l);
  const r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const l of e.installs) {
    if ((l == null ? void 0 : l.enabled) === !1) continue;
    const c = fn(l == null ? void 0 : l.oauthClientId);
    if (!c) continue;
    const d = l.target && typeof l.target == "object" ? l.target : {}, m = fn(d.veId);
    if (!m) continue;
    const f = n.get(m);
    if (!f) continue;
    let y = r.get(c);
    y || (y = [], r.set(c, y), a.set(c, /* @__PURE__ */ new Set()));
    const N = String(f.id || "").trim();
    !N || a.get(c).has(N) || (a.get(c).add(N), y.push(f));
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
function $g(e) {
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
function Bg(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : t === "apps" ? "No app agents found" : "No agents found";
}
function Dg(e) {
  return String(e.id || "").trim();
}
function ki(e) {
  const [t, n] = k(""), [r, a] = k(""), [o, i] = k("general"), [l, c] = k(!1);
  W(() => {
    e.open && (n(""), a(""), i("general"), c(!1));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const v = (p) => {
      p.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", v), () => document.removeEventListener("keydown", v);
  }, [e.open, e.onClose]);
  const d = ge(() => {
    if (e.mode === "agent" && o === "apps")
      return $g(e.apps || []).map((p) => ({
        ...p,
        contacts: _i(p.contacts, t)
      }));
    const v = _i(
      Pg(Eg(e.contacts, e.mode)),
      t
    );
    return Rg(v, e.mode, o);
  }, [e.contacts, e.mode, e.apps, o, t]), m = ge(
    () => d.reduce((v, p) => v + p.contacts.length, 0),
    [d]
  ), f = ge(
    () => new Set((e.resumableContactIds || []).map((v) => String(v || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  if (!e.open) return null;
  const y = e.mode === "agent", N = (v) => e.onSelect({
    contact: v,
    name: r.trim(),
    forceNew: y ? !0 : l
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
              onChange: (v) => a(v.target.value)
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
            placeholder: wi(e.mode, o),
            "aria-label": wi(e.mode, o),
            onChange: (v) => n(v.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          d.map((v) => /* @__PURE__ */ u("li", { className: "nexus-chat__picker-group", children: [
            v.label ? /* @__PURE__ */ s("div", { className: "nexus-chat__picker-group-label", children: v.label }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__picker-group-list", children: v.contacts.map((p) => {
              var T;
              const S = Dg(p), g = y ? (T = e.lastByContactId) == null ? void 0 : T[S] : void 0;
              return /* @__PURE__ */ u("li", { className: "nexus-chat__picker-item", children: [
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": "false",
                    className: "nexus-chat__picker-row",
                    disabled: e.saving,
                    onClick: () => N(p),
                    children: [
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-avatar", children: p.avatarUrl ? /* @__PURE__ */ s(
                        Vt,
                        {
                          src: p.avatarUrl,
                          alt: "",
                          fallback: hn(p.name)
                        }
                      ) : hn(p.name) }),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-name", children: p.name }),
                      e.mode === "dm" && f.has(S) ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
                      p.type === "asset_agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Asset" }) : null
                    ]
                  }
                ),
                y ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-row-actions", children: [
                  g && e.onOpenLast ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__picker-row-action",
                      disabled: e.saving,
                      title: `Open the last conversation (${Ii(g.updatedAt)})`,
                      onClick: () => {
                        var _;
                        return (_ = e.onOpenLast) == null ? void 0 : _.call(e, p);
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
                      onClick: () => N(p),
                      children: "New Chat"
                    }
                  )
                ] }) : null
              ] }, p.id);
            }) })
          ] }, v.id)),
          m ? null : /* @__PURE__ */ s("li", { className: "nexus-chat__picker-empty", children: Bg(e.mode, o) })
        ] })
      ] })
    ] })
  ] });
}
function Ca(e, t) {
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
async function Og(e, t) {
  const n = (i, l) => e.send(i, l).catch(() => null), [r, a, o] = await Promise.all([
    n("anx.oauth2.grants.list", { limit: 100 }),
    n("anx.oauth2.org.grants.list", { limit: 100 }),
    n("anx.ai-agents.app-installs.list", {})
  ]);
  return Ug({
    grants: [...Ca(r, ["items", "grants"]), ...Ca(a, ["items", "grants"])],
    installs: Ca(o, ["installs"]),
    contacts: t
  });
}
function ns(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function Fg(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: ns(t, n) };
  }).filter((t) => t.id);
}
function jg(e) {
  return (e || []).filter((t) => t && t.type === "asset_agent").map((t) => {
    const n = String(t.assetId || ""), r = String(t.assetAgentKey || "");
    return {
      key: `asset_agent:${n}:${r}`,
      type: "asset_agent",
      id: n,
      assetAgentKey: r,
      label: ns(t, r || n)
    };
  }).filter((t) => t.id && t.assetAgentKey);
}
function qg(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: ns(t, t.id) })).filter((t) => t.id);
}
const Er = 30 * 24 * 3600, Hg = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(Er), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function Wg(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : Er;
}
function zg(e) {
  const [t, n] = k(""), [r, a] = k([]), [o, i] = k([]), [l, c] = k([]), [d, m] = k(String(Er));
  W(() => {
    e.open && (n(""), a([]), i([]), c([]), m(String(Er)));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const g = (T) => {
      T.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", g), () => document.removeEventListener("keydown", g);
  }, [e.open, e.onCancel]);
  const f = ge(() => Fg(e.contacts), [e.contacts]), y = ge(() => jg(e.contacts), [e.contacts]), N = ge(() => qg(e.contacts), [e.contacts]), v = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const p = (g, T, _) => {
    T(g.includes(_) ? g.filter((w) => w !== _) : [...g, _]);
  }, S = () => {
    if (!v) return;
    const g = [
      ...r.map((_) => f.find((w) => w.key === _)).filter((_) => !!_).map((_) => ({ type: "agent", id: _.id, displayName: _.label })),
      ...o.map((_) => y.find((w) => w.key === _)).filter((_) => !!_).map((_) => ({
        type: "asset_agent",
        id: _.id,
        assetAgentKey: _.assetAgentKey,
        displayName: _.label
      }))
    ], T = l.map((_) => N.find((w) => w.key === _)).filter((_) => !!_).map((_) => ({ type: "user", id: _.id, displayName: _.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: g,
      participants: T,
      messageTtlSeconds: Wg(d),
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
      ] }) : /* @__PURE__ */ u(xt, { children: [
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
                g.key === "Enter" && (g.preventDefault(), S());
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
                onChange: () => p(r, a, g.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        y.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Asset agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: y.map((g) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: o.includes(g.key),
                onChange: () => p(o, i, g.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        N.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "People" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: N.map((g) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: l.includes(g.key),
                onChange: () => p(l, c, g.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        /* @__PURE__ */ u("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ s("span", { children: "Message retention" }),
          /* @__PURE__ */ s("select", { value: d, onChange: (g) => m(g.target.value), children: Hg.map((g) => /* @__PURE__ */ s("option", { value: g.value, children: g.label }, g.value)) })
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
async function Vg(e, t, n) {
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
const cc = 25;
async function Kg(e, t) {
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
async function Gg(e) {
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
async function Yg(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const o = await Kg(e, t);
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
async function Jg(e, t) {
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
const Xg = 0.125, Qg = -2, Zg = 3, uc = "anx-chat-text-scale-delta";
function pn(e) {
  return Number.isFinite(e) ? Math.max(Qg, Math.min(Zg, Math.round(e))) : 0;
}
function ey(e) {
  return 1 + pn(e) * Xg;
}
function ty(e, t = "14px") {
  const n = pn(e);
  return n === 0 ? null : `calc(${t} * ${ey(n)})`;
}
function ny(e = 0) {
  try {
    const t = localStorage.getItem(uc);
    return t == null ? pn(e) : pn(Number(t));
  } catch {
    return pn(e);
  }
}
function ry(e) {
  try {
    localStorage.setItem(uc, String(pn(e)));
  } catch {
  }
}
function ay(e, t) {
  if (!e) return;
  const n = ty(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function sy(e) {
  var l, c;
  const t = !!((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) != null && c.trim()), n = ld({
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
    highlightAgentId: cd(e.highlightAgentId)
  };
}
function Ni({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const a = ud({ runs: e, ledger: t });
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
function oy(e) {
  var r, a, o;
  const t = (a = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && a.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? fd(t, e.contactName) : ((o = e.contactName) == null ? void 0 : o.trim()) || "Nexus Chat",
    avatarUrl: hd((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: dd({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function iy(e) {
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
const Ai = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], ly = {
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
function cy(e) {
  const t = ly[e];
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
    const y = Math.max(0, Math.min(100, Math.round(m.pct))), N = {
      category: m.category,
      label: cy(m.category),
      pct: y,
      color: Ai[f % Ai.length] || "#aaaaaa",
      offset: a
    };
    return a -= y, N;
  }), i = md({
    snapshot: t ?? null,
    tokensUsed: e.tokensUsed ?? null,
    maxContextTokens: e.maxContextTokens ?? null
  }), l = i.pct, c = i.label, d = (t == null ? void 0 : t.measured) !== !1 && Array.isArray(t == null ? void 0 : t.categories);
  return { pct: l, tokenLabel: c, slices: o, measured: d };
}
function $a({ model: e }) {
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
function uy({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, a] = k(!1), [o, i] = k(!1), [l, c] = k(null), d = e == null ? void 0 : e.usage, m = n ?? (e == null ? void 0 : e.conversationId) ?? null, f = !!(m && !(e != null && e.roomId) && (t != null && t.compactConversation)), y = dc({
    snapshot: d == null ? void 0 : d.contextSnapshot,
    tokensUsed: d == null ? void 0 : d.tokensUsed,
    maxContextTokens: d == null ? void 0 : d.maxContextTokens
  }), N = Fa(d), v = () => {
    !m || !t || (i(!0), c(null), t.compactConversation({ conversationId: m }).catch((p) => c(p instanceof Error ? p.message : "Compact failed")).finally(() => i(!1)));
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
        children: /* @__PURE__ */ s(mn, { usage: d, compact: !0 })
      }
    ),
    r ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => a(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (p) => p.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => a(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s($a, { model: y }),
          y.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: y.slices.map((p) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: p.color } }),
              p.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              p.pct,
              "%"
            ] })
          ] }, p.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: y.tokenLabel }),
          N.hasAny ? /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(mn, { usage: d }) }) : null,
          f ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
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
function wa(e) {
  const t = e.trim();
  if (!t || Ei.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || Ei.test(r) ? null : r;
}
function dy(e) {
  const t = wa(e.label || "");
  if (t) return t;
  const n = wa(e.externalModelId || "");
  return n || wa(e.id || "");
}
function hy(e) {
  const t = Or(Fr(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function fy(e) {
  if (!e) return null;
  const t = {
    name: dy(e),
    author: hy(e),
    price: es(e),
    intel: ts(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function my(e, t, n) {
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
function py(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function gy(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function yy({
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
  chat: N = null,
  conversationId: v = null
}) {
  const [p, S] = k(!1), [g, T] = k(!1), [_, w] = k(null), A = e == null ? void 0 : e.usage, C = v ?? (e == null ? void 0 : e.conversationId) ?? null, M = !!(C && !(e != null && e.roomId) && (N != null && N.compactConversation)), j = () => {
    !C || !N || (T(!0), w(null), N.compactConversation({ conversationId: C }).catch((U) => w(U instanceof Error ? U.message : "Compact failed")).finally(() => T(!1)));
  }, D = dc({
    snapshot: A == null ? void 0 : A.contextSnapshot,
    tokensUsed: A == null ? void 0 : A.tokensUsed,
    maxContextTokens: A == null ? void 0 : A.maxContextTokens
  }), b = t.length ? fy(f ?? null) : null, R = gy(D), L = Fa(A), $ = py({
    modelsError: y,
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
      $ ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: y ? "alert" : void 0, children: $ }) : null,
      b ? /* @__PURE__ */ u("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        b.name ? /* @__PURE__ */ s("strong", { children: b.name }) : null,
        b.author ? /* @__PURE__ */ s("span", { children: b.author }) : null,
        b.price ? /* @__PURE__ */ s("span", { title: "Catalog price", children: b.price }) : null,
        b.intel ? /* @__PURE__ */ s("span", { title: "Intelligence score", children: b.intel }) : null
      ] }) : null,
      R ? /* @__PURE__ */ u("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ s($a, { model: D }),
        D.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: D.slices.map((U) => /* @__PURE__ */ u("li", { children: [
          /* @__PURE__ */ u("span", { children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: U.color } }),
            U.label
          ] }),
          /* @__PURE__ */ u("span", { children: [
            U.pct,
            "%"
          ] })
        ] }, U.category)) }) : D.tokenLabel && D.tokenLabel !== "—" ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: D.tokenLabel }) : null
      ] }) : null,
      L.hasAny ? /* @__PURE__ */ s("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ s(mn, { usage: A }) }) : null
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
        onClick: () => S(!0),
        children: /* @__PURE__ */ s(mn, { usage: A, compact: !0 })
      }
    ),
    p ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => S(!1), role: "presentation", children: /* @__PURE__ */ u(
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
          /* @__PURE__ */ s($a, { model: D }),
          D.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: D.slices.map((U) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: U.color } }),
              U.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              U.pct,
              "%"
            ] })
          ] }, U.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: D.tokenLabel }),
          /* @__PURE__ */ s(mn, { usage: A }),
          M ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: g,
              onClick: j,
              children: g ? "Compacting…" : "Compact"
            }
          ) }) : null,
          _ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: _ }) : null
        ]
      }
    ) }) : null
  ] });
}
function vy(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function by(e) {
  var l, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((d) => d.token && !t.has(d.key)), r = ((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) == null ? void 0 : c.trim()) || "", a = e.status || "active", o = [], i = [];
  return await Promise.all(
    n.map(async (d) => {
      try {
        const m = vy(
          await e.send(d, "anx.communicate.conversations.list", { limit: 50, status: a })
        ), f = um(m, ["conversations", "items", "rows"]);
        for (const y of f) {
          if (!y || typeof y != "object") continue;
          const N = Ml(y, {
            key: d.key,
            label: d.label,
            logo: Cm(d),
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
function _y(e) {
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
function xy(e) {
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
function Iy(e) {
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
        const l = Iy(xy(o));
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
const Cy = [];
function wy({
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
  notificationsEnabled: N,
  onToggleNotifications: v,
  onConfigureNotifications: p,
  onHomeOpenUrl: S,
  onHomeOpenWidget: g,
  onHomeActionPerformed: T,
  openFileRequest: _,
  onHomeInstallApp: w,
  onHomeGrant: A,
  features: C,
  collapsed: M,
  className: j,
  layout: D = "app",
  onPostToHost: b,
  onInboxEvent: R,
  locale: L,
  isAdmin: $,
  currentUserId: U,
  identities: E = Cy,
  agentTarget: B = null,
  lockedAgent: H = null,
  highlightAgentId: V = null,
  conversationList: pe,
  pageContext: X = null,
  tools: ee,
  clientTools: ie = null,
  pageTools: se = null,
  dataAccessTransport: ke = "command",
  openQuestion: Ce = null,
  activePlan: Pe = null,
  onQuestionAnswered: le,
  voiceInterruptPolicy: Ke = "skip_current",
  voiceIdleTimeoutMs: Z,
  speakFallback: _e = null,
  chunkingConfig: we = null,
  onError: De,
  displayName: Ge,
  avatarUrl: tt,
  fallbackTransport: Le = null,
  nexusUnavailable: je = !1,
  nexusLogin: Oe = null,
  modelPickerFilter: pt,
  permissionSummary: ht = null,
  workingOnLedger: Te,
  onChatReady: at,
  grantUrl: Et,
  onOpenVoiceSettings: Ot,
  voiceCostMinor: st = null,
  voiceCostCurrency: ze = null
}) {
  var Gs, Ys, Js, Xs, Qs, Zs, eo, to, no, ro, ao, so, oo;
  const gt = K(null), z = K(De), ye = K(() => {
  });
  z.current = De;
  const ce = K(at);
  ce.current = at;
  const he = K(null), Me = K(""), be = ge(
    () => Jd(C),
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
  ), Se = K(Le);
  Se.current = Le;
  const Ve = K(ee);
  Ve.current = ee;
  const St = K(ie);
  St.current = ie;
  const Ft = K(se);
  Ft.current = se;
  const yt = K(pt);
  yt.current = pt;
  const de = ge(() => {
    const h = H ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!h) return null;
    const x = tt !== void 0 ? tt || void 0 : h.avatarUrl;
    return pd({
      ...h,
      displayName: Ge || h.displayName,
      avatarUrl: x
    });
  }, [
    H == null ? void 0 : H.virtualEmployeeId,
    H == null ? void 0 : H.displayName,
    H == null ? void 0 : H.avatarUrl,
    (Gs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Gs.virtualEmployeeId,
    (Ys = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Ys.displayName,
    (Js = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Js.avatarUrl,
    e,
    Ge,
    tt
  ]), ae = ge(
    () => sy({
      contacts: be.contacts,
      groups: be.groups,
      lockedAgent: de,
      conversationList: pe,
      highlightAgentId: V
    }),
    [be.contacts, be.groups, de, pe, V]
  ), nt = K({}), Rt = K({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), O = ge(() => {
    var P, Y;
    if (e) return e;
    const h = n || (t == null ? void 0 : t.client);
    if (!h)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const x = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (F) => {
        var Q, oe, Ne, Be;
        (oe = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onScaRequired) == null || oe.call(Q, F), (Be = (Ne = nt.current).onScaRequired) == null || Be.call(Ne, F);
      },
      onDataAccessApproval: (F) => {
        var Q, oe, Ne, Be;
        (oe = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onDataAccessApproval) == null || oe.call(Q, F), (Be = (Ne = nt.current).onDataAccessApproval) == null || Be.call(Ne, F);
      },
      onPermissionElevationRequired: (F) => {
        var Q, oe, Ne, Be;
        (oe = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onPermissionElevationRequired) == null || oe.call(Q, F), (Be = (Ne = nt.current).onPermissionElevationRequired) == null || Be.call(Ne, F);
      },
      onClientToolRequest: async (F) => {
        var Q, oe, Ne, Be;
        await ((oe = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onClientToolRequest) == null ? void 0 : oe.call(Q, F)), await ((Be = (Ne = nt.current).onClientToolRequest) == null ? void 0 : Be.call(Ne, F));
      },
      onPendingPause: (F) => {
        var Q, oe, Ne, Be;
        (oe = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onPendingPause) == null || oe.call(Q, F), (Be = (Ne = nt.current).onPendingPause) == null || Be.call(Ne, F);
      },
      onModeChanged: (F) => {
        var Q, oe, Ne, Be;
        (oe = (Q = t == null ? void 0 : t.hooks) == null ? void 0 : Q.onModeChanged) == null || oe.call(Q, F), (Be = (Ne = nt.current).onModeChanged) == null || Be.call(Ne, F);
      },
      onError: (F) => {
        var Be, dn, fr;
        (dn = (Be = t == null ? void 0 : t.hooks) == null ? void 0 : Be.onError) == null || dn.call(Be, F);
        const Q = iy(F), oe = Rt.current, Ne = Nd({
          current: oe.sessionError,
          message: Q.message,
          code: Q.code,
          presence: oe.presence,
          nexusReplyDelivered: oe.nexusReplyDelivered
        });
        oe.sessionError = Ne, ye.current(Ne), (fr = z.current) == null || fr.call(z, Q);
      }
    };
    return gd({
      ...t,
      client: h,
      hooks: x,
      features: { ...t == null ? void 0 : t.features, ...Xd(be) },
      lockedAgent: de ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: Le,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (P = Ve.current) != null && P.length ? Ve.current : t == null ? void 0 : t.tools,
      clientTools: (Y = St.current) != null && Y.length ? St.current : t == null ? void 0 : t.clientTools,
      pageTools: Ft.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, be, de, Le]);
  W(() => {
    O.setHostPageContext(X ?? null);
  }, [O, X]), W(() => {
    var h;
    (h = ce.current) == null || h.call(ce, O);
  }, [O]), W(() => {
    yh(O, Ft.current ?? null);
  }, [O, se]), W(() => {
    ph(O, Ve.current);
  }, [O, ee]), W(() => {
    gh(O, St.current);
  }, [O, ie]);
  const ne = n || (t == null ? void 0 : t.client), At = K(O);
  At.current = O;
  const Kt = K(ne);
  Kt.current = ne;
  const ot = K(null), [Pt, Lt] = k(yd());
  W(() => {
    if (!ne || !B) return;
    let h = !1;
    return vd(ne).resolve(B).then((P) => {
      h || Lt((Y) => bd(Y, P.data));
    }).catch((P) => {
      const Y = P && typeof P == "object" && "code" in P ? String(P.code) : "", F = P && typeof P == "object" && "httpStatus" in P ? Number(P.httpStatus) : void 0, Q = P && typeof P == "object" && "switchOffer" in P ? P.switchOffer : null;
      h || Lt((oe) => _d(oe, { httpStatus: F, code: Y, switchOffer: Q }));
    }), () => {
      h = !0;
    };
  }, [ne, B]);
  const { state: fe, panel: I } = Zd(O), G = fe.pendingPause ?? null, [J, ve] = k("none"), [Ie, $e] = k(!1), [Ye, Je] = k(!1), [wt, vt] = k(!1), [ft, it] = k(!1), [bt, Tt] = k(!1), [xn, lt] = k(null), [jt, qt] = k(null), [Dn, jr] = k([]), [On, In] = k([]), [qr, q] = k(null), [te, xe] = k("chat"), [Ee, ct] = k(!1), [Xe, rt] = k(L || "en"), [Ut, mc] = k(r), [pc, rs] = k([]), [as, kt] = k(null), [Fn, Cn] = k([]), [ss, jn] = k(!1), [qn, os] = k([]), [cn, wn] = k(null), [qe, is] = k(null), [kn, ls] = k(!1), [Hn, gc] = k(() => ny(0)), [Gt, Hr] = k("background"), [yc, cs] = k(!1), [He, Wr] = k([]), us = K([]);
  us.current = He;
  const [zr, Wn] = k(null), [vc, Vr] = k(null), [bc, zn] = k([]), [Nn, Kr] = k(!1), [ut, Yt] = k(null);
  W(() => {
    if (!ut || He.some((x) => x.id === ut)) return;
    const h = He.find((x) => x.modelRef === ut);
    h && Yt(h.id);
  }, [He, ut]);
  const [ds, Vn] = k("xhigh"), [hs, fs] = k([]), [ms, Kn] = k(null), [_c, Gn] = k(null), [xc, ps] = k(!1), [Ic, Yn] = k(null), [Cc, Gr] = k(!1), [wc, gs] = k(!1), [Jn, Yr] = k(!1), [Sn, un] = k(!1), [$t, ys] = k(null), [vs, kc] = k(!0), [Xn, Qn] = k(null), [Zn, er] = k(null), [bs, An] = k([]), [_s, Nc] = k(
    null
  ), [Tn, xs] = k(null);
  ye.current = xs;
  const Is = re((h) => {
    if (he.current = h, !h || !Me.current) return;
    const x = Me.current;
    Me.current = "", h(x);
  }, []), Cs = re((h) => {
    const x = he.current;
    if (x) {
      x(h);
      return;
    }
    Me.current = Xi(Me.current, h);
  }, []), nn = (I == null ? void 0 : I.contactId) || fe.selectedAgentId, Ht = ge(() => {
    const h = Pl(Fn, fe.contacts);
    return ae.conversationList !== "drawer" || !de ? h : Rl(h, de.virtualEmployeeId);
  }, [Fn, fe.contacts, ae.conversationList, de]), Fe = Ht.find((h) => h.id === cn) || null, ws = ge(() => {
    var F;
    const h = /* @__PURE__ */ new Set(), x = (F = I == null ? void 0 : I.turns) != null && F.length ? I.turns : fe.turns;
    for (const Q of x)
      for (const oe of Q.toolEvents || [])
        if (oe.status === "needs_approval") {
          const Ne = String(Q.conversationId || "");
          Ne && h.add(Ne);
        }
    const P = (I == null ? void 0 : I.conversationId) || fe.conversationId || "";
    return h.size || !P ? Array.from(h) : x.some(
      (Q) => (Q.toolEvents || []).some((oe) => oe.status === "needs_approval")
    ) ? [P] : [];
  }, [I == null ? void 0 : I.turns, I == null ? void 0 : I.conversationId, fe.turns, fe.conversationId]), tr = Rn(fe.contacts, nn || (Fe == null ? void 0 : Fe.contactId) || "") || null, Re = tr || (Fe ? {
    id: Fe.contactId || Fe.conversationId,
    name: Fe.title,
    type: Fe.kind === "agent" ? "agent" : Fe.kind === "human" ? "user" : "group",
    avatarUrl: Fe.avatarUrl,
    agentId: Fe.kind === "agent" ? Fe.contactId : null
  } : null), ks = Rn(fe.contacts, qr || "") || null, ue = (I == null ? void 0 : I.conversationId) || fe.conversationId, Jr = be.homeDashboard !== !1 && D !== "column", Sc = Jr && !M && (Ie || !ue && !qe), Xr = K(null), Ac = ge(() => d || (t != null && t.cacheAdapter ? yo(t.cacheAdapter) : (Xr.current || (Xr.current = yo(new xd())), Xr.current)), [d, t == null ? void 0 : t.cacheAdapter]), mt = ge(() => E.find((h) => h.key === (Fe == null ? void 0 : Fe.identityKey)) || E.find((h) => h.token) || null, [E, Fe == null ? void 0 : Fe.identityKey]), rn = ge(
    () => {
      const h = (mt == null ? void 0 : mt.userId) || U || void 0, x = (mt == null ? void 0 : mt.orgId) || void 0;
      return {
        key: `${h || "anon"}:${x || "personal"}`,
        userId: h,
        orgId: x,
        locale: Xe
      };
    },
    [mt, U, Xe]
  ), Tc = ge(() => {
    const h = E.filter((x) => !!x.token).map((x) => ({
      key: x.key,
      label: x.label,
      userId: x.userId,
      orgId: x.orgId ?? void 0,
      role: x.role ?? void 0,
      kind: x.orgId ? "org" : "private"
    }));
    return h.length ? h : [
      {
        key: rn.key,
        label: rn.orgId ? "Organisation" : "Private",
        userId: rn.userId,
        orgId: rn.orgId,
        kind: rn.orgId ? "org" : "private"
      }
    ];
  }, [E, rn]), Mc = re(
    async (h, x, P) => {
      const Y = ne;
      if (!Y) throw new Error("The chat client is not connected");
      const F = E.find((Q) => Q.key === h);
      return F && Y.updateAuth && Y.updateAuth({
        identity: {
          token: F.token,
          userId: F.userId,
          orgId: F.orgId,
          role: F.role,
          deviceId: F.deviceId
        }
      }), Y.send(x, P);
    },
    [ne, E]
  ), Ec = ge(() => {
    const h = ne;
    return {
      async send(x, P, Y) {
        if (!h) throw new Error("The chat client is not connected");
        return mt && h.updateAuth && h.updateAuth({
          identity: {
            token: mt.token,
            userId: mt.userId,
            orgId: mt.orgId,
            role: mt.role,
            deviceId: mt.deviceId
          }
        }), h.send(x, P, Y);
      }
    };
  }, [ne, mt]), Ns = (((Xs = I == null ? void 0 : I.usage) == null ? void 0 : Xs.displayCostMinor) ?? ((Qs = I == null ? void 0 : I.usage) == null ? void 0 : Qs.costCents) ?? 0) + (st ?? 0), Ss = Ns > 0 ? Fl(
    Ns,
    ((Zs = I == null ? void 0 : I.usage) == null ? void 0 : Zs.displayCurrency) ?? ze ?? null
  ) : null, nr = Rr(ue), rr = nr.autoVoice, As = ge(() => {
    const h = ue || "", x = h && Ht.find((P) => P.conversationId === h) || (Fe && (!h || Fe.conversationId === h) ? Fe : null);
    return x != null && x.ownerAttribution ? Ea(x, !1) : null;
  }, [Fe, ue, Ht]), Nt = fe.history, Ts = re(() => {
    O.loadOlderHistory({ conversationId: ue || void 0 });
  }, [O, ue]), Mn = ge(() => {
    if (!qe) return null;
    const h = !!qe.contactId;
    return {
      id: qe.contactId || qe.conversationId || "",
      name: qe.title,
      type: qe.roomId ? "group" : h ? "agent" : "user",
      avatarUrl: qe.avatarUrl,
      agentId: null
    };
  }, [qe]), Qr = ge(() => {
    if (!qe) return !1;
    const h = (I == null ? void 0 : I.conversationId) || fe.conversationId || "", x = (I == null ? void 0 : I.roomId) || "";
    return !h && !x ? !1 : !!(qe.conversationId && qe.conversationId === h || qe.roomId && qe.roomId === x);
  }, [I == null ? void 0 : I.conversationId, I == null ? void 0 : I.roomId, qe, fe.conversationId]), an = Qr ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...Mn, avatarUrl: (Mn == null ? void 0 : Mn.avatarUrl) || (Re == null ? void 0 : Re.avatarUrl) || null }
  ) : Re || Mn;
  W(() => {
    if (!qe) return;
    const h = (I == null ? void 0 : I.conversationId) || fe.conversationId || "", x = (I == null ? void 0 : I.roomId) || "";
    !h && !x || Qr || qe.roomId && !h || qe.conversationId && !x || is(null);
  }, [I == null ? void 0 : I.conversationId, I == null ? void 0 : I.roomId, Qr, qe, fe.conversationId]);
  const Ms = ge(() => {
    var h;
    return cn || (ue ? ((h = Ht.find((x) => x.conversationId === ue)) == null ? void 0 : h.id) ?? null : null);
  }, [cn, ue, Ht]), Qe = oy({
    lockedAgent: de,
    contactName: Ge || (an == null ? void 0 : an.name),
    contactSelected: !!an,
    serverAvatarUrl: an == null ? void 0 : an.avatarUrl,
    hostAvatarUrl: tt,
    fallback: je
  }), Jt = ge(() => {
    const h = He.find((x) => x.id === ut);
    return h ? Id(
      h.externalModelId || h.id,
      h.category,
      h.capabilities
    ) ?? [] : null;
  }, [He, ut]), ar = ge(
    () => Cd((I == null ? void 0 : I.turns) || fe.turns),
    [I == null ? void 0 : I.turns, fe.turns]
  ), sr = ge(
    () => ht ? Hi(ht) : null,
    [ht]
  ), or = ge(
    () => Jt && !Jt.length ? null : ll(ds, Jt),
    [ds, Jt]
  ), Es = ge(
    () => Vp(ut, He),
    [ut, He]
  ), Zr = !!(I != null && I.streaming || fe.streaming), Rs = K(null);
  Rs.current = ue ?? null;
  const Ps = K(null);
  W(() => {
    let h = O.getState().streaming;
    return O.subscribe(() => {
      const x = O.getState();
      h && !x.streaming && (Ps.current = {
        conversationId: x.conversationId ?? null,
        at: Date.now()
      }), h = x.streaming;
    });
  }, [O]);
  const Rc = re(
    (h) => {
      var lo, co;
      const x = (h == null ? void 0 : h.data) || {}, P = typeof x.conversationId == "string" ? x.conversationId : "";
      if (!P) return;
      const Y = typeof x.unreadDelta == "number" ? x.unreadDelta : 0, F = typeof x.kind == "string" ? x.kind : "", Q = !!Y || F === "message" || F === "new_message", oe = At.current.getState(), Ne = oe.turns[oe.turns.length - 1], Be = !!(Ne && Ne.role === "assistant" && (Ne.text || "").trim()), dn = Ps.current, fr = Be && (oe.streaming || !!(dn && dn.conversationId === P && Date.now() - dn.at < 1e4));
      if (typeof x.generationInProgress == "boolean" || F === "generation") {
        const on = x.generationInProgress === !0;
        if (Cn(
          (ln) => ln.map(
            (En) => En.conversationId === P ? { ...En, streaming: on, updatedAt: Date.now() } : En
          )
        ), !Q) {
          on || (lo = ot.current) == null || lo.call(ot), R == null || R(h);
          return;
        }
      }
      if (!Q) return;
      const io = typeof x.preview == "string" ? x.preview : "";
      Cn(
        (on) => on.map(
          (ln) => ln.conversationId === P ? {
            ...ln,
            unreadCount: Math.max(0, (ln.unreadCount || 0) + (Y || 0)),
            ...io ? { summary: io } : {},
            updatedAt: Date.now()
          } : ln
        )
      );
      const Wc = Rs.current === P, zc = typeof document > "u" || document.visibilityState === "visible";
      if (Wc && zc) {
        const on = typeof x.messageId == "string" ? x.messageId : null;
        !(on ? At.current.getState().turns.some((En) => En.id === on) : !1) && !fr && Pi({
          chat: At.current,
          client: Kt.current,
          conversationId: P,
          expectsContent: !0
        });
      } else
        (co = ot.current) == null || co.call(ot);
      R == null || R(h);
    },
    [O, ne, R]
  ), Ue = eh({
    chat: O,
    client: ne,
    conversationId: ue,
    contactId: nn,
    contactStatus: tr == null ? void 0 : tr.contactStatus,
    streaming: Zr,
    nexusUnavailable: je,
    fallbackTransport: Le,
    onInboxEvent: Rc
  });
  Rt.current = {
    presence: Ue.presence,
    nexusReplyDelivered: Ue.nexusReplyDelivered,
    sessionError: Tn
  }, W(() => {
    Ue.presence !== "online" && !Ue.nexusReplyDelivered || xs((h) => h && wd(h) ? null : h);
  }, [Ue.nexusReplyDelivered, Ue.presence]);
  const sn = re(
    (h) => {
      Nc(h), b == null || b({
        type: "scaRequired",
        authRequestId: h.authRequestId,
        command: h.command
      });
    },
    [b]
  );
  W(() => {
    nt.current.onScaRequired = sn, nt.current.onDataAccessApproval = (h) => {
      const x = Li(h);
      x && er(x);
    }, nt.current.onPermissionElevationRequired = (h) => {
      An(
        (x) => hi(
          x,
          di([h], {
            conversationId: ue,
            callId: (h == null ? void 0 : h.callId) ?? null
          })[0] ?? h
        )
      );
    }, nt.current.onClientToolRequest = async (h) => {
      Qn(h);
    };
  }, [sn, ue]), W(() => {
    An([]);
  }, [ue]), W(() => {
    if (!Qe.mountGrants || !(ne != null && ne.send) || !ue) return;
    let h = !1;
    return (async () => {
      try {
        const [x, P] = await Promise.all([
          ne.send("anx.ai-agents.elevations.list", {
            conversationId: ue,
            status: ["pending"]
          }),
          ne.send("anx.communicate.conversations.get", { conversationId: ue }).catch(() => null)
        ]);
        if (h) return;
        const Y = ic(Ig(x)), F = P && typeof P == "object" ? P.responseObject ?? P.data ?? P : null, Q = F && typeof F == "object" ? (() => {
          const oe = F, Ne = typeof oe.pendingClientToolCallId == "string" ? oe.pendingClientToolCallId : "", Be = oe.pendingPause && typeof oe.pendingPause.callId == "string" ? oe.pendingPause.callId : "";
          return Ne || Be;
        })() : "";
        An(
          di(Y, {
            conversationId: ue,
            callId: Q || null
          })
        );
      } catch {
      }
    })(), () => {
      h = !0;
    };
  }, [Qe.mountGrants, ne, ue]), W(() => {
    if (!(t != null && t.hooks)) return;
    const h = t.hooks, x = { ...h };
    return h.onScaRequired = (P) => {
      var Y;
      (Y = x.onScaRequired) == null || Y.call(x, P), sn(P);
    }, h.onDataAccessApproval = (P) => {
      var F;
      (F = x.onDataAccessApproval) == null || F.call(x, P);
      const Y = Li(P);
      Y && er(Y);
    }, h.onPermissionElevationRequired = (P) => {
      var Y;
      (Y = x.onPermissionElevationRequired) == null || Y.call(x, P), An((F) => hi(F, P));
    }, h.onClientToolRequest = async (P) => {
      var Y;
      await ((Y = x.onClientToolRequest) == null ? void 0 : Y.call(x, P)), Qn(P);
    }, () => {
      Object.assign(h, x);
    };
  }, [t, sn]), W(() => {
    gt.current && Ut && Vi(gt.current, Ut);
  }, [Ut]), W(() => {
    ay(gt.current, Hn);
  }, [Hn]);
  const Ls = re(() => {
    ue && Bt.setAutoVoice(ue, !rr);
  }, [ue, rr]), Us = re((h) => {
    gc((x) => {
      const P = Math.max(-2, Math.min(3, h));
      return P === x ? x : (ry(P), P);
    });
  }, []), dt = re(async () => {
    if (!ae.showConversationList) return;
    const h = ae.conversationList === "drawer" ? de : null;
    kt(null);
    const x = !!(E.length && ne);
    try {
      await O.loadContacts();
    } catch (P) {
      if (kt(P instanceof Error ? P.message : "Could not load contacts"), !x) return;
    }
    if (x) {
      jn(!0);
      try {
        const P = await by({
          identities: E,
          hiddenKeys: qn,
          lockedAgent: h,
          status: kn ? "archived" : "active",
          send: _y(ne)
        });
        Cn(P.rows), P.errors.length && !P.rows.length ? kt(P.errors.join(" ")) : P.errors.length && kt(P.errors[0]);
      } catch (P) {
        kt(P instanceof Error ? P.message : "Could not load conversations");
      } finally {
        jn(!1);
      }
      return;
    }
    jn(!0);
    try {
      try {
        const P = await O.listConversations({
          status: kn ? "archived" : "active",
          limit: 100
        });
        rs(h ? mo(P, h) : P), Cn(
          Am(
            h ? mo(P, h) : P,
            O.getState().contacts
          )
        );
      } catch (P) {
        rs([]), Cn([]), kt(P instanceof Error ? P.message : "Could not load conversations");
      }
    } finally {
      jn(!1);
    }
  }, [O, ae.showConversationList, ae.conversationList, ne, E, qn, de == null ? void 0 : de.virtualEmployeeId, kn]);
  ot.current = dt, W(() => {
    ae.conversationList === "drawer" && !Sn || dt();
  }, [dt, ae.conversationList, Sn]), W(() => {
    !ae.showContactsTab && ae.showRoomsTab && ve("rooms"), !ae.showContactsTab && !ae.showRoomsTab && ve("none");
  }, [ae.showContactsTab, ae.showRoomsTab]);
  const ir = re(
    async (h) => {
      if ($e(!1), de && !Ba(
        {
          virtualEmployeeId: h.virtualEmployeeId,
          agentId: h.agentId,
          contactId: h.contactId,
          id: h.contactId
        },
        de.virtualEmployeeId
      ))
        return;
      ae.showConversationDrawer && un(!1);
      const x = E.find((oe) => oe.key === h.identityKey), P = ne;
      x && (P != null && P.updateAuth) && P.updateAuth({
        identity: {
          token: x.token,
          userId: x.userId,
          orgId: x.orgId,
          role: x.role,
          deviceId: x.deviceId
        }
      }), wn(h.id), ae.showConversationDrawer && un(!1);
      const Y = km(
        h,
        (oe) => Rn(O.getState().contacts, oe)
      );
      is({
        title: h.title,
        avatarUrl: h.avatarUrl,
        contactId: Y ?? h.contactId ?? null,
        conversationId: h.conversationId || null,
        roomId: h.roomId
      });
      const F = h.lastModelId ?? null, Q = F ? He.find((oe) => oe.id === F || oe.modelRef === F) : null;
      if (Yt((Q == null ? void 0 : Q.id) ?? F), h.roomId && !h.conversationId) {
        O.rehydrateTurns([], { roomId: h.roomId, detachStream: !0 });
        try {
          await O.streamInit({ roomId: h.roomId });
        } catch (oe) {
          kt(oe instanceof Error ? oe.message : "Could not open the room");
        }
        return;
      }
      if (!(!h.conversationId || !ne))
        try {
          await Pi({
            chat: O,
            client: ne,
            conversationId: h.conversationId,
            expectsContent: h.messageCount > 0 || !!h.summary
          }), await O.streamInit({ conversationId: h.conversationId, contactId: Y });
        } catch (oe) {
          kt(oe instanceof Error ? oe.message : "Could not open conversation");
        }
    },
    [O, ae.showConversationDrawer, ne, E, de, He]
  ), Pc = re(
    async (h, x) => {
      const P = Ht.find((Y) => Y.conversationId === h);
      if (P) {
        await ir(P);
        return;
      }
      $e(!1);
      try {
        await O.loadThreadHistory(h, { limit: 50 }), await O.streamInit({ conversationId: h, contactId: x }), O.observeSubAgents({ conversationId: h });
      } catch (Y) {
        kt(Y instanceof Error ? Y.message : "Could not open conversation");
      }
    },
    [Ht, ir, O]
  ), lr = re(
    async (h, x) => {
      const P = await O.resetConversation(h, x || void 0);
      O.rehydrateTurns([], { conversationId: P.conversationId, detachStream: !0 }), await O.streamInit({ conversationId: P.conversationId, contactId: h.id }), O.observeSubAgents({ conversationId: P.conversationId });
    },
    [O]
  ), $s = re(
    async (h, x) => {
      kt(null);
      const P = ne, Y = E.find((F) => F.key === x.identityKey);
      Y && (P != null && P.updateAuth) && P.updateAuth({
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
          const Q = (window.prompt("Rename conversation", x.title) || "").trim();
          if (!Q || Q === x.title) return;
          x.kind === "group" || x.kind === "room" ? await O.updateRoom({ roomId: x.conversationId, name: Q }) : ne && await ne.send("anx.communicate.conversations.update", {
            conversationId: x.conversationId,
            title: Q
          });
        } else if (h === "archive")
          await O.archiveConversation(x.conversationId);
        else if (h === "delete")
          await O.deleteConversation(x.conversationId);
        else if (h === "reset") {
          const F = Rn(O.getState().contacts, x.contactId || "");
          F && await lr(F, x.conversationId);
        } else h === "leave_group" && await O.leaveRoom({ roomId: x.conversationId, action: "leave" });
        await dt();
      } catch (F) {
        kt(F instanceof Error ? F.message : "The action failed");
      }
    },
    [O, ne, E, dt, lr]
  ), Bs = re(
    (h) => {
      if (lt(null), qt(null), h === "new-group") {
        if (!ae.showRoomsTab) return;
        it(!0);
        return;
      }
      if (ae.showContactsTab) {
        if (h === "new-agent") {
          Je(!0);
          return;
        }
        vt(!0), Gg(O).then(jr).catch(() => jr([]));
      }
    },
    [O, ae.showContactsTab, ae.showRoomsTab]
  ), Lc = re(
    async (h) => {
      Tt(!0), lt(null);
      try {
        await Vg(O, h.contact, { title: h.name }), Je(!1), wn(null), await dt();
      } catch (x) {
        lt(x instanceof Error ? x.message : "Could not start the conversation");
      } finally {
        Tt(!1);
      }
    },
    [O, dt]
  ), Ds = K(fe.contacts);
  Ds.current = fe.contacts, W(() => {
    if (!Ye || !ne) return;
    let h = !1;
    return Og(ne, Ds.current).then((x) => {
      h || In(x);
    }).catch(() => {
      h || In([]);
    }), () => {
      h = !0;
    };
  }, [Ye, ne]);
  const Uc = ge(() => {
    const h = {};
    for (const x of Fn) {
      const P = String(x.contactId || "").trim();
      if (!P || !x.conversationId) continue;
      const Y = h[P];
      (!Y || x.updatedAt > Y.updatedAt) && (h[P] = { conversationId: x.conversationId, updatedAt: x.updatedAt });
    }
    return h;
  }, [Fn]), $c = re(
    async (h) => {
      Tt(!0), lt(null);
      try {
        await en(O, h.id, h, { forceNew: !1 }), Je(!1), wn(null), await dt();
      } catch (x) {
        lt(x instanceof Error ? x.message : "Could not open the conversation");
      } finally {
        Tt(!1);
      }
    },
    [O, dt]
  ), Bc = re(
    async (h) => {
      Tt(!0), lt(null);
      try {
        await Yg(O, h.contact, {
          title: h.name,
          forceNew: h.forceNew
        }), vt(!1), wn(null), await dt();
      } catch (x) {
        lt(x instanceof Error ? x.message : "Could not start the direct message");
      } finally {
        Tt(!1);
      }
    },
    [O, dt]
  ), Dc = re(
    async (h) => {
      Tt(!0), lt(null);
      try {
        const { roomId: x, inviteCode: P } = await Jg(O, h);
        wn(null), await dt(), P ? qt({ token: P, expiresAt: "" }) : it(!1);
      } catch (x) {
        lt(x instanceof Error ? x.message : "Could not create the room");
      } finally {
        Tt(!1);
      }
    },
    [O, dt]
  );
  W(() => {
    const h = window.localStorage, x = Io(h);
    x != null && Yr(x), ys(zh(h));
    let P = !1;
    return Qh().then((Y) => {
      P || kc(Y);
    }), () => {
      P = !0;
    };
  }, []), W(() => {
    const h = !!(ue || nn || cn), x = window.matchMedia("(max-width: 720px)").matches;
    Hh({
      stored: Io(window.localStorage),
      narrow: x,
      threadOpen: h
    }) === !0 && Yr(!0);
  }, [nn, cn, ue]), W(() => {
    if (je) {
      Wr([]), Wn(null), Vr(null), zn([]), Kr(!1);
      return;
    }
    let h = !1;
    Kr(!0), Wn(null);
    const x = (Re == null ? void 0 : Re.virtualEmployeeId) || void 0;
    return (ne ? zp(ne, { employeeId: x }) : O.listAvailableModels().then(
      (Y) => Y.models.map((F) => ({
        id: F.id,
        modelRef: F.modelRef,
        label: F.displayName,
        externalModelId: F.externalModelId || void 0,
        providerId: F.providerId,
        intelligenceIndex: F.intelligenceIndex,
        inputPerM: null,
        outputPerM: null,
        cachedPerM: null,
        cachedPerMSource: null,
        costCurrency: null,
        chatPriceCreditsPerMillion: F.chatPriceCreditsPerMillion,
        preferredHostingType: F.preferredHostingType || void 0,
        availableHostingTypes: F.availableHostingTypes || [],
        visionSupported: F.visionSupported,
        capabilities: F.capabilities,
        category: F.category,
        dataPolicyBadges: F.dataPolicyBadges
      }))
    )).then((Y) => {
      var Ne;
      if (h) return;
      const F = yt.current, Q = F ? Y.filter(F) : Y;
      Wr(Q), Wn(null), Vr(((Ne = Y.defaultModelId) == null ? void 0 : Ne.trim()) || null);
    }).catch((Y) => {
      if (!h) {
        Wr([]), Vr(null);
        const F = Y instanceof Error ? Y.message.trim() : "";
        Wn(F || "Models could not be loaded.");
      }
    }).finally(() => {
      h || Kr(!1);
    }), () => {
      h = !0;
    };
  }, [O, ne, Re == null ? void 0 : Re.virtualEmployeeId, je]), W(() => {
    if (!ne || je) {
      zn([]);
      return;
    }
    let h = !1;
    return Fi(ne, "stt").then((x) => {
      h || zn(
        x.map((P) => {
          var Y;
          return {
            id: P.id,
            label: P.displayName,
            externalModelId: P.externalModelId || void 0,
            capabilities: (Y = P.capabilities) != null && Y.length ? P.capabilities : ["stt"],
            category: "stt",
            modalityTransport: P.modalityTransport
          };
        })
      );
    }).catch((x) => {
      console.warn("anx.chat.stt models failed", x instanceof Error ? x.message : x), h || zn([]);
    }), () => {
      h = !0;
    };
  }, [ne, je]), W(() => {
    je || O.observeSubAgents({ conversationId: ue || null });
  }, [O, ue, je]);
  const ea = re(async () => {
    var h, x, P, Y;
    if (!(ne != null && ne.send) || !ue) {
      Gn(null);
      return;
    }
    ps(!0), Yn(null);
    try {
      const F = await ne.send("anx.workspace.list", {
        conversationId: ue
      });
      if ((F == null ? void 0 : F.ok) === !1) {
        Yn(F.message || "Failed to list workspace"), Gn(null);
        return;
      }
      const Q = ((h = F == null ? void 0 : F.data) == null ? void 0 : h.items) || ((x = F == null ? void 0 : F.data) == null ? void 0 : x.workspaces) || ((P = F == null ? void 0 : F.responseObject) == null ? void 0 : P.items) || ((Y = F == null ? void 0 : F.responseObject) == null ? void 0 : Y.workspaces) || [];
      Gn(Array.isArray(Q) && Q[0] ? Q[0] : null);
    } catch (F) {
      Yn(F instanceof Error ? F.message : String(F)), Gn(null);
    } finally {
      ps(!1);
    }
  }, [ne, ue]);
  W(() => {
    ea();
  }, [ea]), W(() => {
    if (!b) return;
    const h = fe.contacts.reduce((x, P) => x + (P.unreadCount || 0), 0);
    b({ type: "unread", count: h });
  }, [b, fe.contacts]), W(() => {
    if (!b) return;
    let h = null;
    return h = Ji({
      postToHost: b,
      onFromHost: (x) => {
        var P, Y;
        if (x.type === "theme" && mc(x.theme), x.type === "locale" && rt(x.locale), x.type === "route" && (xe(x.route === "scene" ? "scene" : "chat"), x.route === "scene" && ct(!0)), x.type === "appRoute" && O.setAppRouteContext(x.context), x.type === "wakeUnlock" && ((P = O.setWakeUnlocked) == null || P.call(O, x.unlocked)), x.type === "openContact" && x.contactId) {
          if (de && x.contactId !== de.virtualEmployeeId) return;
          en(O, x.contactId).then((F) => {
            const Q = F.lastModelId ?? null, oe = Q ? us.current.find((Ne) => Ne.id === Q || Ne.modelRef === Q) : null;
            Yt((oe == null ? void 0 : oe.id) ?? Q);
          });
        }
        if (x.type === "prefillComposer") {
          const F = (Y = x.contactId) == null ? void 0 : Y.trim(), Q = de && F && F !== de.virtualEmployeeId ? { ...x, contactId: void 0 } : x;
          mh({
            chat: O,
            message: Q,
            ensureChatRoute: () => xe("chat"),
            applyDraft: Cs
          });
        }
      }
    }), () => h == null ? void 0 : h.dispose();
  }, [Cs, O, de, b]);
  const Xt = re((h) => {
    const x = `${h.id}:${h.name}`;
    fs((P) => P.some((Y) => Y.tabId === x) ? P : [...P, { ...h, tabId: x }]), Kn(x);
  }, []), cr = (_ == null ? void 0 : _.token) ?? 0, Os = K(0);
  W(() => {
    !_ || !cr || Os.current !== cr && (Os.current = cr, Xt(_.file));
  }, [_, cr, Xt]);
  const Fs = re((h) => {
    fs((x) => {
      const P = x.filter((Y) => Y.tabId !== h);
      return Kn((Y) => {
        var F;
        return Y !== h ? Y : ((F = P[P.length - 1]) == null ? void 0 : F.tabId) || null;
      }), P;
    });
  }, []), Oc = re(async () => {
    Re && await lr(Re, ue);
  }, [Re, ue, lr]), js = He.find((h) => h.id === ut) || null, Fc = my(He, ut, vc), Ze = jh({
    prefs: $t,
    phoneAvailable: vs,
    models: [...He, ...bc],
    directSupported: xo(js),
    preferWorkload: ($t == null ? void 0 : $t.method) !== "phone"
  }), qs = kd(Ze.sttModel), ur = Da(He), dr = (h) => {
    ys(h), Vh(window.localStorage, h);
  }, jc = () => {
    Yr((h) => {
      const x = !h;
      return qh(window.localStorage, x), x;
    });
  }, Hs = o == null ? void 0 : o.header, Ws = o == null ? void 0 : o.headerActions, zs = o == null ? void 0 : o.empty, qc = be.adminPanels && te === "admin", ta = (eo = I == null ? void 0 : I.turns) != null && eo.length ? I.turns : fe.turns, Vs = ae.showConversationDrawer && Sn && !M ? /* @__PURE__ */ s("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => un(!1), children: /* @__PURE__ */ u(
    "aside",
    {
      className: "nexus-chat__past-dialog",
      role: "dialog",
      "aria-label": "Past conversations",
      onClick: (h) => h.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__past-dialog-head", children: [
          /* @__PURE__ */ s("strong", { children: "Past conversations" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => un(!1), children: "Close" })
        ] }),
        /* @__PURE__ */ s(
          vi,
          {
            identities: E,
            hiddenKeys: qn,
            rows: Ht,
            loading: ss,
            error: as,
            activeRowId: Ms,
            activityConnectionStatus: Ue.presence,
            pendingApprovalConversationIds: ws,
            archivedActive: kn,
            onToggleIdentity: (h) => os(
              (x) => x.includes(h) ? x.filter((P) => P !== h) : [...x, h]
            ),
            onOpen: (h) => void ir(h),
            onRetry: () => void dt(),
            onOpenArchived: () => ls((h) => !h),
            onNewConversation: Bs,
            onRowAction: (h, x) => void $s(h, x)
          }
        )
      ]
    }
  ) }) : null, Ks = Qe.mountGrants && bs.length ? /* @__PURE__ */ s(
    oc,
    {
      prompts: bs,
      client: ne,
      chat: O,
      conversationId: ue,
      onChange: An,
      onSca: sn
    }
  ) : null;
  if (D === "column")
    return /* @__PURE__ */ u(
      "div",
      {
        ref: gt,
        className: `nexus-chat nexus-chat--column${j ? ` ${j}` : ""}`,
        lang: Xe,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-bar", children: [
            ae.showConversationDrawer ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__past",
                "aria-label": "Past conversations",
                "aria-expanded": Sn,
                onClick: () => un((h) => !h),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ s("span", {}),
            /* @__PURE__ */ s(uy, { panel: I, chat: O, conversationId: ue })
          ] }),
          Vs,
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-thread", children: [
            ar.length || Te && Te.length ? /* @__PURE__ */ s(Ni, { runs: ar, ledger: Te }) : null,
            sr && !po(sr) ? /* @__PURE__ */ u("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ s("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ s(Si, { ...ht || {} })
            ] }) : null,
            Tn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Tn }) }) : null,
            Qe.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ s(ui, { info: _s }),
              Xn ? /* @__PURE__ */ s(
                ri,
                {
                  request: Xn,
                  chat: O,
                  onResolved: () => Qn(null)
                }
              ) : null,
              Zn ? /* @__PURE__ */ s(
                oi,
                {
                  prompt: Zn,
                  client: ne,
                  dataAccessTransport: ke,
                  conversationId: ue,
                  chat: O,
                  onResponded: () => er(null),
                  onSca: sn
                }
              ) : null,
              G ? /* @__PURE__ */ s(
                Zo,
                {
                  card: G,
                  chat: O,
                  onResolved: () => {
                  }
                }
              ) : null,
              Ce ? /* @__PURE__ */ s(
                ti,
                {
                  question: Ce,
                  chat: O,
                  conversationId: ue,
                  onAnswered: le
                }
              ) : null
            ] }) : null,
            Pe ? /* @__PURE__ */ s(ni, { plan: ei(Pe) }) : null,
            Qe.mountApprovals ? /* @__PURE__ */ s(Bo, { chat: O, turns: ta }) : null,
            Qe.mountSubagents ? /* @__PURE__ */ s(Fo, { chat: O, client: ne, turns: ta }) : null,
            /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
              Qe.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ s(
                kr,
                {
                  turns: ta,
                  streaming: (I == null ? void 0 : I.streaming) || fe.streaming,
                  empty: "",
                  chat: O,
                  conversationId: ue,
                  onOpenFile: Xt,
                  historyHasMore: Nt == null ? void 0 : Nt.hasMore,
                  historyLoadingMore: Nt == null ? void 0 : Nt.loadingMore,
                  onLoadOlder: Ts
                }
              ),
              /* @__PURE__ */ s(
                Qo,
                {
                  tabs: hs,
                  activeTabId: ms,
                  onSelectTab: Kn,
                  onCloseTab: Fs
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__model-row", children: [
            be.modelPicker ? /* @__PURE__ */ s(
              Tr,
              {
                models: He,
                value: ut,
                loading: Nn,
                onChange: Yt
              }
            ) : null,
            /* @__PURE__ */ s(
              hc,
              {
                levels: Jt,
                value: or,
                onChange: Vn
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
          zr ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: "alert", children: zr }) : null,
          B ? /* @__PURE__ */ s(
            Po,
            {
              gate: Pt,
              onSelectFunding: (h) => Lt((x) => go(x, h))
            }
          ) : null,
          Ks,
          /* @__PURE__ */ s(
            To,
            {
              chat: O,
              contacts: fe.contacts,
              conversationId: ue,
              contactId: nn,
              streaming: Zr,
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
              models: He,
              modelsLoading: Nn,
              selectedModelId: ut,
              onSelectModel: Yt,
              modelOverride: Es,
              reasoningEffort: or,
              reasoningLevels: Jt,
              onReasoningEffort: Vn,
              showModelPicker: !1,
              autoVoice: rr,
              onToggleAutoVoice: Ls,
              ttsEnabled: be.tts,
              idleTimeoutMs: Z,
              speakFallback: _e,
              chunkingConfig: we ?? void 0,
              voiceInterruptPolicy: Ke,
              textScaleDelta: Hn,
              onTextScaleDelta: Us,
              dictationEnabled: be.dictation,
              dictationMethod: Ze.method,
              sttModelId: ((to = Ze.sttModel) == null ? void 0 : to.id) || ((no = Ze.sttModel) == null ? void 0 : no.modelRef) || null,
              sttLive: qs,
              grantMissing: !!je,
              dictationNote: Ze.note,
              commandClient: ne,
              onOpenFile: Xt,
              hideCompact: !0,
              callsEnabled: be.calls,
              onRegisterDraftSetter: Is
            }
          )
        ]
      }
    );
  const na = be.voice && (Ee || te === "scene"), Hc = !!(M || te === "scene"), hr = !M && te !== "scene";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: gt,
      className: `nexus-chat${M ? " nexus-chat--collapsed" : ""}${j ? ` ${j}` : ""}`,
      lang: Xe,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__header", children: Hs ? /* @__PURE__ */ s(Hs, { chat: O, locale: Xe }) : /* @__PURE__ */ u(xt, { children: [
          ae.showConversationDrawer ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Past conversations",
              "aria-expanded": Sn,
              onClick: () => un((h) => !h),
              children: "Past conversations"
            }
          ) : null,
          ae.showSidebar ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": Jn ? "Show conversations" : "Hide conversations",
              "aria-expanded": !Jn,
              onClick: jc,
              children: Jn ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ u("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
              As ? /* @__PURE__ */ s(
                Vt,
                {
                  src: As,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              Qe.avatarUrl ? /* @__PURE__ */ s(
                Vt,
                {
                  src: Qe.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ s("span", { children: Qe.title }),
            sr && !po(sr) ? /* @__PURE__ */ s(Si, { ...ht || {}, compact: !0 }) : null
          ] }),
          Re ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                ct(!0), Hr("background");
              },
              children: "Call"
            }
          ) : null,
          Ws ? /* @__PURE__ */ s(Ws, { chat: O, contact: Re }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => cs(!0), children: "Config" }),
          be.adminPanels ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => xe((h) => h === "admin" ? "chat" : "admin"),
              children: "Admin"
            }
          ) : null,
          b ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => b({ type: "minimize" }),
              children: "−"
            }
          ) : null
        ] }) }),
        (ro = fe.permissionDenied) != null && ro.length ? /* @__PURE__ */ u("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ u("span", { children: [
            "This app is missing",
            " ",
            fe.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          Et ? /* @__PURE__ */ s("a", { href: Et, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        qc ? /* @__PURE__ */ s(up, {}) : /* @__PURE__ */ u("div", { className: "nexus-chat__shell", children: [
          ae.showSidebar && !M && !Jn ? /* @__PURE__ */ u("aside", { className: "nexus-chat__sidebar", children: [
            Jr || ae.showContactsTab || ae.showRoomsTab ? /* @__PURE__ */ u("div", { className: "nexus-chat__tabs", children: [
              Jr ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab nexus-chat__tab--home${Ie ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": Ie,
                  "aria-label": "Home",
                  title: "Home",
                  onClick: () => {
                    $e(!0), ve("none");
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
              ae.showContactsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${J === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": J === "contacts",
                  onClick: () => {
                    $e(!1), ve((h) => h === "contacts" ? "none" : "contacts");
                  },
                  children: "Contacts"
                }
              ) : null,
              ae.showRoomsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${J === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": J === "rooms",
                  onClick: () => {
                    $e(!1), ve((h) => h === "rooms" ? "none" : "rooms");
                  },
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ s(
              vi,
              {
                identities: E,
                hiddenKeys: qn,
                rows: Ht,
                loading: ss,
                error: as,
                activeRowId: Ms,
                highlightAgentId: ae.highlightAgentId,
                activityConnectionStatus: Ue.presence,
                pendingApprovalConversationIds: ws,
                archivedActive: kn,
                onToggleIdentity: (h) => os(
                  (x) => x.includes(h) ? x.filter((P) => P !== h) : [...x, h]
                ),
                onOpen: (h) => void ir(h),
                onRetry: () => void dt(),
                onOpenArchived: () => ls((h) => !h),
                onNewConversation: Bs,
                onRowAction: (h, x) => void $s(h, x)
              }
            ),
            J === "contacts" && ae.showNewDm ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ s(
              xh,
              {
                chat: O,
                contacts: fe.contacts,
                conversationRows: pc,
                activeContactId: nn,
                highlightAgentId: ae.highlightAgentId,
                slots: o,
                onActionSheet: ae.showContactSheet ? (h) => q(h) : void 0
              }
            ) }) : null,
            J === "rooms" && ae.showRoomsTab ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ s(Hm, { chat: O }) }) : null
          ] }) : null,
          Vs,
          /* @__PURE__ */ u("main", { className: "nexus-chat__main", children: [
            Ee && Gt === "background" ? (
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
                ].map(([h, x]) => /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Gt === h ? " is-on" : ""}`,
                    "aria-pressed": Gt === h,
                    "aria-label": x,
                    title: x,
                    onClick: () => Hr(h),
                    children: x
                  },
                  h
                ))
              ] })
            ) : null,
            Tn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Tn }) }) : null,
            Sc ? /* @__PURE__ */ s(
              Kd,
              {
                chat: O,
                client: Ec,
                identity: rn,
                identities: Tc,
                sendAs: Mc,
                cache: Ac,
                publicFilesBaseUrl: m ?? (t == null ? void 0 : t.publicFilesBaseUrl) ?? void 0,
                portalBaseUrl: f,
                notificationsEnabled: N,
                onToggleNotifications: v,
                onConfigureNotifications: p,
                layout: i,
                applets: l,
                widgets: c,
                locale: Xe,
                onOpenUrl: S,
                onOpenFile: Xt,
                onOpenConversation: Pc,
                onOpenApps: y,
                onOpenWidget: g,
                onActionPerformed: T,
                onInstallApp: w,
                onGrant: A,
                onError: (h) => kt(h)
              }
            ) : /* @__PURE__ */ u(xt, { children: [
              Qe.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
                /* @__PURE__ */ s(ui, { info: _s }),
                Xn ? /* @__PURE__ */ s(
                  ri,
                  {
                    request: Xn,
                    chat: O,
                    onResolved: () => Qn(null)
                  }
                ) : null,
                Zn ? /* @__PURE__ */ s(
                  oi,
                  {
                    prompt: Zn,
                    client: ne,
                    dataAccessTransport: ke,
                    conversationId: ue,
                    chat: O,
                    onResponded: () => er(null),
                    onSca: sn
                  }
                ) : null,
                G ? /* @__PURE__ */ s(
                  Zo,
                  {
                    card: G,
                    chat: O,
                    onResolved: () => {
                    }
                  }
                ) : null,
                Ce ? /* @__PURE__ */ s(
                  ti,
                  {
                    question: Ce,
                    chat: O,
                    conversationId: ue,
                    onAnswered: le
                  }
                ) : null
              ] }) : null,
              Pe ? /* @__PURE__ */ s(ni, { plan: ei(Pe) }) : null,
              Qe.mountApprovals ? /* @__PURE__ */ s(Bo, { chat: O, turns: (I == null ? void 0 : I.turns) || fe.turns }) : null,
              ar.length || Te && Te.length ? /* @__PURE__ */ s(Ni, { runs: ar, ledger: Te }) : null,
              Qe.mountSubagents ? /* @__PURE__ */ s(
                Fo,
                {
                  chat: O,
                  client: ne,
                  turns: (I == null ? void 0 : I.turns) || fe.turns
                }
              ) : null,
              /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
                Qe.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
                na ? /* @__PURE__ */ s("div", { style: Gt === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ s(
                  qm,
                  {
                    chat: O,
                    client: ne,
                    contact: Re,
                    conversationId: ue,
                    theme: a,
                    turns: (I == null ? void 0 : I.turns) || [],
                    streaming: (I == null ? void 0 : I.streaming) || fe.streaming,
                    collapsed: Hc,
                    view: Gt,
                    autoStart: !0,
                    autoSpeak: Gt !== "background",
                    ttsEnabled: be.tts,
                    idleTimeoutMs: Z,
                    speakFallback: _e,
                    chunkingConfig: we ?? void 0,
                    vrmEnabled: be.companionVrm,
                    onView: Hr,
                    onVoiceActive: (h) => b == null ? void 0 : b({ type: "voiceActive", active: h }),
                    onVoiceState: (h) => b == null ? void 0 : b({
                      type: "voiceState",
                      active: h.active,
                      muted: h.muted,
                      status: h.status,
                      title: Qe.title,
                      avatarUrl: (Re == null ? void 0 : Re.avatarUrl) || null,
                      errorMessage: h.errorMessage,
                      contactId: (Re == null ? void 0 : Re.id) ?? null,
                      agentId: (Re == null ? void 0 : Re.agentId) ?? (Re == null ? void 0 : Re.virtualEmployeeId) ?? null
                    })
                  }
                ) }) : null,
                Gt === "background" || !na ? /* @__PURE__ */ s(
                  kr,
                  {
                    turns: (I == null ? void 0 : I.turns) || fe.turns,
                    streaming: (I == null ? void 0 : I.streaming) || fe.streaming,
                    empty: zs ? /* @__PURE__ */ s(zs, {}) : Qe.empty,
                    chat: O,
                    conversationId: ue,
                    onOpenFile: Xt,
                    historyHasMore: Nt == null ? void 0 : Nt.hasMore,
                    historyLoadingMore: Nt == null ? void 0 : Nt.loadingMore,
                    onLoadOlder: Ts,
                    speakingTurnId: nr.turnId,
                    autoVoice: nr.autoVoice,
                    onCancelSpeak: () => {
                      ue && Bt.cancelSpeech(ue);
                    },
                    onToggleAutoVoice: () => {
                      ue && Bt.setAutoVoice(ue, !nr.autoVoice);
                    },
                    onOpenVoiceSettings: Ot
                  }
                ) : null,
                /* @__PURE__ */ s(
                  Qo,
                  {
                    tabs: hs,
                    activeTabId: ms,
                    onSelectTab: Kn,
                    onCloseTab: Fs
                  }
                )
              ] }),
              hr && B ? /* @__PURE__ */ s(
                Po,
                {
                  gate: Pt,
                  onSelectFunding: (h) => Lt((x) => go(x, h))
                }
              ) : null,
              hr ? /* @__PURE__ */ s(
                yy,
                {
                  panel: I,
                  models: be.modelPicker ? He : [],
                  modelsLoading: Nn,
                  selectedModelId: ut,
                  onSelectModel: Yt,
                  reasoningLevels: Jt,
                  reasoningEffort: or,
                  onReasoningEffort: Vn,
                  unavailable: je,
                  nexusLogin: Oe,
                  effectiveModel: Fc,
                  modelsError: zr,
                  chat: O,
                  conversationId: ue
                }
              ) : null,
              hr ? Ks : null,
              hr ? /* @__PURE__ */ s(
                To,
                {
                  chat: O,
                  contacts: fe.contacts,
                  conversationId: ue,
                  contactId: nn,
                  streaming: Zr,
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
                  models: He,
                  modelsLoading: Nn,
                  selectedModelId: ut,
                  onSelectModel: Yt,
                  modelOverride: Es,
                  reasoningEffort: or,
                  reasoningLevels: Jt,
                  onReasoningEffort: Vn,
                  showModelPicker: Kh(),
                  autoVoice: rr,
                  onToggleAutoVoice: Ls,
                  ttsEnabled: be.tts,
                  idleTimeoutMs: Z,
                  speakFallback: _e,
                  chunkingConfig: we ?? void 0,
                  autoSpeak: Gt === "background" || !na,
                  voiceInterruptPolicy: Ke,
                  textScaleDelta: Hn,
                  onTextScaleDelta: Us,
                  dictationEnabled: be.dictation,
                  dictationMethod: Ze.method,
                  sttModelId: ((ao = Ze.sttModel) == null ? void 0 : ao.id) || ((so = Ze.sttModel) == null ? void 0 : so.modelRef) || null,
                  sttLive: qs,
                  grantMissing: !!je,
                  dictationNote: Ze.note,
                  commandClient: ne,
                  onOpenFile: Xt,
                  hideCompact: !0,
                  callsEnabled: be.calls,
                  onRegisterDraftSetter: Is
                }
              ) : null
            ] })
          ] })
        ] }),
        ae.showContactSheet && ks ? /* @__PURE__ */ s(
          Tm,
          {
            contact: ks,
            chat: O,
            client: ne,
            onClose: () => q(null)
          }
        ) : null,
        /* @__PURE__ */ s(
          fg,
          {
            open: Cc,
            client: ne,
            conversationId: ue,
            workspace: _c,
            loading: xc,
            error: Ic,
            onClose: () => Gr(!1),
            onChanged: () => void ea(),
            onError: (h) => Yn(h),
            onOpenItem: (h) => Xt({
              id: h.fileId || h.id,
              name: h.label || h.fileId || h.id,
              mimeType: h.mimeType,
              url: h.url || h.previewUrl || h.downloadUrl,
              downloadUrl: h.downloadUrl || h.url
            }),
            onUpload: () => {
              Gr(!1);
            }
          }
        ),
        yc ? /* @__PURE__ */ u("div", { className: "nexus-chat__sheet", role: "dialog", "aria-label": "Chat options", children: [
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
                  disabled: !vs,
                  onChange: () => dr({ method: "phone", sttModelId: ($t == null ? void 0 : $t.sttModelId) || null })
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
                  disabled: !ur.length,
                  onChange: () => {
                    var h, x;
                    return dr({
                      method: "model",
                      sttModelId: ((h = Ze.sttModel) == null ? void 0 : h.id) || ((x = ur[0]) == null ? void 0 : x.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            Ze.method === "model" && ur.length ? /* @__PURE__ */ s(
              "select",
              {
                "aria-label": "Speech model",
                value: ((oo = Ze.sttModel) == null ? void 0 : oo.id) || "",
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
                  checked: Ze.method === "direct",
                  disabled: !xo(js),
                  onChange: () => dr({ method: "direct", sttModelId: ($t == null ? void 0 : $t.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            Ze.note ? /* @__PURE__ */ s("p", { className: "nexus-chat__hint", children: Ze.note }) : null
          ] }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => gs(!0), children: "Avatar config" }),
          Re ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => void Oc(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => Gr(!0), children: "Workspace" }),
          be.modelPicker ? /* @__PURE__ */ s(
            Tr,
            {
              models: He,
              value: ut,
              loading: Nn,
              onChange: Yt
            }
          ) : null,
          /* @__PURE__ */ s(
            cp,
            {
              panel: I,
              chat: O,
              client: ne,
              conversationId: ue,
              voiceCostMinor: st,
              voiceCostCurrency: ze
            }
          ),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => cs(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ s(
          wg,
          {
            open: wc,
            onClose: () => gs(!1),
            client: ne,
            isAdmin: $,
            currentUserId: U
          }
        ),
        /* @__PURE__ */ s(
          ki,
          {
            open: Ye,
            mode: "agent",
            contacts: fe.contacts,
            allowName: !0,
            apps: On,
            lastByContactId: Uc,
            onOpenLast: (h) => void $c(h),
            saving: bt,
            error: xn,
            onClose: () => Je(!1),
            onSelect: (h) => void Lc(h)
          }
        ),
        /* @__PURE__ */ s(
          ki,
          {
            open: wt,
            mode: "dm",
            contacts: fe.contacts,
            allowName: !0,
            resumableContactIds: Dn,
            saving: bt,
            error: xn,
            onClose: () => vt(!1),
            onSelect: (h) => void Bc(h)
          }
        ),
        /* @__PURE__ */ s(
          zg,
          {
            open: ft,
            contacts: fe.contacts,
            saving: bt,
            error: xn,
            inviteToken: jt == null ? void 0 : jt.token,
            inviteExpiresAt: jt == null ? void 0 : jt.expiresAt,
            onCancel: () => {
              it(!1), qt(null), lt(null);
            },
            onDone: () => {
              it(!1), qt(null);
            },
            onSubmit: (h) => void Dc(h)
          }
        )
      ]
    }
  );
}
const Wt = {
  width: 760,
  height: 700,
  minWidth: 360,
  minHeight: 420,
  maxWidthRatio: 0.94,
  maxHeightRatio: 0.9,
  splitRatio: 0.5
};
function _t(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function fc(e, t, n, r, a, o) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const i = _t(e, n, window.innerWidth * a), l = _t(t, r, window.innerHeight * o);
  return {
    x: Math.max(8, window.innerWidth - i - 20),
    y: Math.max(8, window.innerHeight - l - 84),
    width: i,
    height: l
  };
}
function ky(e, t, n, r, a) {
  const o = fc(Wt.width, Wt.height, t, n, r, a);
  if (!e) return o;
  const i = _t(Number(e.width) || o.width, t, typeof window > "u" ? o.width : window.innerWidth * r), l = _t(Number(e.height) || o.height, n, typeof window > "u" ? o.height : window.innerHeight * a), c = _t(Number(e.x) || o.x, 8, typeof window > "u" ? o.x : Math.max(8, window.innerWidth - i - 8)), d = _t(Number(e.y) || o.y, 8, typeof window > "u" ? o.y : Math.max(8, window.innerHeight - l - 8));
  return { x: c, y: d, width: i, height: l };
}
function Qy({
  title: e = "Nexus chat",
  storageKey: t = "nexus-chat-widget-shell-v1",
  defaultMode: n = "floating",
  defaultWidth: r = Wt.width,
  defaultHeight: a = Wt.height,
  minWidth: o = Wt.minWidth,
  minHeight: i = Wt.minHeight,
  maxWidthRatio: l = Wt.maxWidthRatio,
  maxHeightRatio: c = Wt.maxHeightRatio,
  splitRatio: d = Wt.splitRatio,
  onModeChange: m,
  ...f
}) {
  const [y, N] = k(!1), [v, p] = k(n), [S, g] = k(
    () => fc(r, a, o, i, l, c)
  ), [T, _] = k(() => _t(d, 0.22, 0.7)), [w, A] = k(null), C = K(null);
  W(() => {
    try {
      const b = localStorage.getItem(t);
      if (!b) return;
      const R = JSON.parse(b);
      (R.mode === "floating" || R.mode === "split") && p(R.mode), R.layout && g(ky(R.layout, o, i, l, c)), typeof R.splitRatio == "number" && _(_t(R.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, o, i, l, c]), W(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: v, layout: S, splitRatio: T }));
    } catch {
    }
  }, [t, v, S, T]);
  const M = re(
    (b) => {
      p(b), m == null || m(b);
    },
    [m]
  ), j = re(
    (b, R) => {
      R.preventDefault(), C.current = {
        startX: R.clientX,
        startY: R.clientY,
        startLayout: S,
        startRatio: T
      }, A(b);
    },
    [S, T]
  );
  W(() => {
    if (!w) return;
    const b = (L) => {
      const $ = C.current;
      if (!$ || typeof window > "u") return;
      const U = L.clientX - $.startX, E = L.clientY - $.startY;
      w === "move" ? g((B) => ({
        ...B,
        x: _t($.startLayout.x + U, 8, Math.max(8, window.innerWidth - B.width - 8)),
        y: _t($.startLayout.y + E, 8, Math.max(8, window.innerHeight - B.height - 8))
      })) : w === "resize" ? g((B) => ({
        ...B,
        width: _t($.startLayout.width + U, o, window.innerWidth * l),
        height: _t($.startLayout.height + E, i, window.innerHeight * c)
      })) : w === "split" && _(_t($.startRatio - U / window.innerWidth, 0.22, 0.7));
    }, R = () => A(null);
    return window.addEventListener("pointermove", b), window.addEventListener("pointerup", R), () => {
      window.removeEventListener("pointermove", b), window.removeEventListener("pointerup", R);
    };
  }, [w, o, i, l, c]);
  const D = ge(
    () => v === "split" ? { width: `${T * 100}%` } : { left: S.x, top: S.y, width: S.width, height: S.height },
    [v, T, S]
  );
  return /* @__PURE__ */ u("div", { className: "nexus-chat-widget-shell", "data-mode": v, children: [
    /* @__PURE__ */ s(
      "button",
      {
        className: "nexus-chat-widget-shell__fab",
        type: "button",
        title: y ? "Close Nexus chat" : "Nexus chat",
        onClick: () => N((b) => !b),
        children: y ? "×" : "💬"
      }
    ),
    y ? /* @__PURE__ */ u(
      "div",
      {
        className: `nexus-chat-widget-shell__panel nexus-chat-widget-shell__panel--${v}`,
        style: D,
        children: [
          /* @__PURE__ */ u(
            "div",
            {
              className: "nexus-chat-widget-shell__bar",
              onPointerDown: (b) => {
                v === "floating" && j("move", b);
              },
              children: [
                /* @__PURE__ */ s("strong", { children: e }),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    title: v === "split" ? "Float the chat" : "Split screen",
                    onClick: () => M(v === "split" ? "floating" : "split"),
                    children: v === "split" ? "Float" : "Split"
                  }
                ),
                /* @__PURE__ */ s("button", { type: "button", title: "Close", onClick: () => N(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ s("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ s(wy, { ...f }) }),
          v === "floating" ? /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__resize",
              title: "Resize",
              onPointerDown: (b) => j("resize", b)
            }
          ) : /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__split-handle",
              title: "Resize split",
              onPointerDown: (b) => j("split", b)
            }
          )
        ]
      }
    ) : null
  ] });
}
async function Ny(e) {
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
async function Zy() {
  return !!await Ny({});
}
const Ui = Oa("nexus-chat-react");
function ev({ subjectId: e, initial: t, onSave: n }) {
  var l;
  const r = ge(
    () => wr(Ui.get(e), t || { v: 1 }),
    [e, t]
  ), [a, o] = k(r), i = (c) => {
    o((d) => wr(d, { ...c, v: 1 }));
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
function Sy(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function tv({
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
          /* @__PURE__ */ s("span", { "aria-hidden": !0, children: Sy(i) }),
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
const Ay = 15e3;
function nv(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((o) => {
    const i = t.get(o.requestId);
    i && (t.delete(o.requestId), clearTimeout(i.timer), i.resolve(o));
  }), r = (o) => new Promise((i) => {
    const l = setTimeout(() => {
      t.has(o.requestId) && (t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 }));
    }, Ay);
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
function rv(e) {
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
      if (r === "anx.page.search") return Ty(e.getSitemap(), a);
      if (r === "anx.page.understand") return Ey(e.getScreen());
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
function Ty(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((o) => ({ page: o, score: My(o, n) })).filter((o) => o.score > 0).sort((o, i) => i.score - o.score).slice(0, r).map((o) => o.page) } : { ok: !1, hits: [] };
}
function My(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), a = (e.summary || "").toLowerCase();
  let o = 0;
  return (n === t || r === t) && (o += 100), n.includes(t) && (o += 40), r.includes(t) && (o += 25), a.includes(t) && (o += 10), o;
}
function Ey(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function av() {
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
function sv(e) {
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
      }, c = Ry() ? await Ly(l) : await Py(t, r, n.token, l), d = Number(c.responseCode ?? c.status ?? 0), m = c.responseObject ?? c.data ?? c;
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
function Ry() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function Py(e, t, n, r) {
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
function Ly(e) {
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
  up as AdminRoutes,
  Bo as ApprovalsStrip,
  ti as AskUserChoiceWidget,
  Ih as CHAT_MARKDOWN_ROOT_CLASS,
  Vt as CachedAvatarImage,
  Kd as ChatHome,
  Th as CheckBackCard,
  ri as ClientToolGrantCard,
  To as Composer,
  wg as ConfigSheet,
  Tm as ContactActionSheet,
  xh as ContactList,
  Dd as DARK_THEME,
  lv as DEFAULT_FEATURES,
  Yd as DEFAULT_REACT_FEATURES,
  Bd as DEFAULT_THEME,
  oi as DataAccessPromptCard,
  Mh as ExplainActionChip,
  Dl as FALLBACK_VOICE_VRM,
  Qo as FileViewer,
  Po as FundingQuickSelect,
  cm as GuestContinue,
  $i as HOST_GENERIC_PAGE_TOOLS,
  th as HOST_PREFILL_TEXT_MAX,
  Kp as HTML_PURIFY_CONFIG,
  Gp as HTML_VIEWER_CSP,
  Od as LIGHT_THEME,
  Tr as ModelPicker,
  zo as ModelPickerRow,
  Fd as NEXUS_THEME_PRESETS,
  wy as NexusChatApp,
  Qy as NexusChatWidgetShell,
  We as PREVIEW_KIND,
  Zo as PendingPauseCardView,
  Yy as PermissionElevationCard,
  oc as PermissionElevationDock,
  Si as PermissionSummaryCard,
  ni as PlanCardView,
  Eh as PrecedentUsedChip,
  ev as PresenceStudio,
  Hm as RoomsPanel,
  ui as ScaRequiredBanner,
  cp as SpendChip,
  Fo as SubAgentsStrip,
  xf as TTS_DIALOG_TEST_PHRASE,
  kr as ThreadView,
  Rh as ToolTimelineRow,
  hl as TtsSettingsDialog,
  Ky as UNTITLED_CONVERSATION_LABEL,
  mn as UsageBars,
  kg as VoiceActivityIcon,
  cv as VoiceActivityStore,
  Lm as VoiceAvatarCanvas,
  qm as VoiceLayout,
  Um as WAKE_NOT_AUTH_COPY,
  Fm as WakeMicIndicator,
  Ni as WorkingOnStrip,
  fg as WorkspacePopup,
  tv as WorkspaceStrip,
  gh as applyClientToolsProps,
  yh as applyPageToolsProp,
  Hy as applyThemePresetToElement,
  Vi as applyThemeToElement,
  ph as applyToolsProps,
  sf as blobToInlineAudio,
  Vp as buildModelOverride,
  uv as buildPermissionSummary,
  dv as buildWorkingOnSummary,
  lp as contextUsagePercent,
  Tl as conversationTitleOf,
  Xd as coreFeaturesFromReact,
  bf as createAutoSpeakQueue,
  Ji as createHostBridge,
  rv as createHostPageTools,
  hv as createNexusChat,
  fv as createPresenceStore,
  sv as createRegionCommandClient,
  av as createSendQueue,
  mv as createVoiceModeState,
  nv as createWebViewChatCacheAdapter,
  og as detectPreviewKind,
  ch as drainStashedHostMessages,
  Mm as embodimentLipSyncEnabled,
  pv as explainHasReason,
  gv as explainInputFromRun,
  yv as explainLastAction,
  vv as findChatContact,
  jo as formatContextTokensLabel,
  Xl as hostingBadges,
  ai as isDataAccessAppForbidden,
  bh as isPictureCatalogAsset,
  Wy as listenWindowMessages,
  Ki as loadConversationHistory,
  zp as loadPickerModels,
  Ny as loadWakeEngine,
  bv as maskAudience,
  qp as mergeEntitledModelsForPicker,
  _v as mergeParticipantPresenceV1,
  Lp as mergePickerModels,
  Jd as mergeReactFeatures,
  xv as modeLabel,
  Xp as normalizeSheetView,
  pf as normalizeVoiceInterruptPolicy,
  en as openContactThread,
  rh as parseHostMessage,
  Iv as parseModeChangedEvent,
  Cv as parseParticipantPresenceV1,
  wv as parsePendingPauseCard,
  kv as parsePlanCard,
  Nv as parsePlanPointer,
  Sv as parseUserChoiceQuestion,
  Jy as pendingElevationPrompt,
  ic as pendingElevationPrompts,
  Av as permissionSummaryIsEmpty,
  si as planDataAccessResponse,
  ei as planFromPointer,
  Tv as planProgressLabel,
  Bl as playAssistantEmbodiment,
  Lo as playSessionRoutine,
  Gy as policyBadges,
  zy as readAutoVoice,
  Ul as readEmbodimentProfile,
  Mv as readPresenceFromProfile,
  Om as readWakeWordConfig,
  Xy as removeElevationPrompt,
  wh as renderChatMarkdown,
  Jp as renderMarkdown,
  $l as resolveEmbodimentFace,
  Or as resolveModelProvider,
  jd as resolveThemePreset,
  Ua as sanitizeHtml,
  Xa as sanitizeProviderIconUrl,
  yf as shouldClearQueueOnSend,
  gf as shouldStopOnSend,
  vh as sortContactsForList,
  ul as spokenTurnKey,
  af as startMicCapture,
  lh as stashHostMessage,
  Gm as subAgentChipLabel,
  Ev as summarizeArgs,
  Km as summarizeSubAgentChip,
  qd as themeToCssVars,
  Rm as unplayedAssistantTurns,
  Ig as unwrapElevationList,
  hi as upsertElevationPrompt,
  Zd as useChatPanel,
  Gi as useChatState,
  Qd as useCompanionState,
  Rv as useModeTransition,
  Rr as useVoiceActivity,
  Pv as voiceActivityStore,
  Zy as wakeEngineAvailable,
  Bm as wakeIndicatorFacts,
  $m as wakeIndicatorView,
  Dm as wakeToggleVisible,
  di as withElevationResumeBinding,
  Lv as workingOnRunsFromTurns,
  Vm as worstSubAgentStatus,
  Xo as wrapSanitizedHtmlDocument,
  Vy as writeAutoVoice,
  Uv as writePresenceIntoProfilePatch
};
