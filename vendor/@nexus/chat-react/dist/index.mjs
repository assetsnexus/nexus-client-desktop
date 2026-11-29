import { jsxs as u, jsx as s, Fragment as dt } from "react/jsx-runtime";
import { Component as Gc, useRef as V, useMemo as ye, useCallback as re, useState as w, useEffect as W, useSyncExternalStore as Di, useLayoutEffect as Oi, useId as Yc } from "react";
import { findChatContact as Ln, DEFAULT_FEATURES as Jc, createOutgoingSendQueue as Xc, createOutgoingQueueMetrics as Qc, StreamEndpointResolver as Zc, subscribeConversationActivity as eu, sessionListPresence as tu, outgoingThreadKey as nu, fallbackTransportSelected as ru, shouldHoldOutgoingForNexus as au, outgoingQueueBannerText as su, reduceReachLatch as gr, flushOutgoingMessages as ou, shouldAutoFlushOutgoing as iu, voiceActivityStore as $t, buildContactThreadIndex as lu, conversationHighlightsAgent as Oa, partitionTimelineRuns as cu, selectPromotedCheckBackRun as uu, parseScheduleCheckBackResult as du, isCheckBackOverdue as ho, isScheduleCheckBackTool as Fi, isCheckBackWaiting as hu, checkBackRemainingMs as fu, isCheckBackTriggerSettledError as mu, formatCheckBackCountdown as pu, explainLastAction as gu, parsePrecedentUse as yu, parseMediaImages as vu, presentToolRunRow as bu, explainHasReason as _u, explainInputFromRun as xu, isVoiceBubble as Iu, isPostedFromVoice as Cu, filterSttModelsForPicker as Fa, modelHasSttCapability as fo, DictationFailure as Wt, micFailureCode as wu, DEFAULT_SPEECH_CHUNKING_CONFIG as ku, hashContent as Nu, splitSpeechChunks as Su, nextSpeechChunk as Au, getContactTts as Tu, listAudioModels as ji, listTtsVoices as Mu, setContactTts as Eu, clearContactTts as mo, createAndPollTts as Ru, playAudioUrl as Pu, parseMentions as Lu, isRetryableOutgoingFailure as Uu, latestUnsentUserTurnId as $u, decideDictationCapture as oa, createLiveSttSession as Bu, connectLiveSttWebSocket as Du, transcribeOrNull as Ou, transcriptionFailureCode as Fu, uploadOptsForChatFileDestination as ju, fundingQuickSelectModel as qu, guestContinuePresentation as Hu, UNTITLED_CONVERSATION_LABEL as Wu, resolveConversationLabel as qi, ownerMarkUrl as zu, parseOwnerAttribution as Vu, conversationPartnerNameOf as Ku, createPresenceStore as ja, createVoiceModeState as Gu, readPresenceFromProfile as Yu, createSpeakTurnController as Ju, collectSubAgentRuns as Xu, visibleSubAgentStripRuns as Qu, isActiveSubAgentStripStatus as Zu, messageAgentRun as ed, getAgentRun as td, cancelAgentRun as nd, resumeAgentRun as rd, pauseAgentRun as ad, usageBarModel as qa, HOSTING_BADGE_LABELS as sd, DATA_POLICY_BADGE_LABELS as ia, modelPriceSymbols as od, chatModelPriceLevel as id, isChatAgentPickerModel as ld, modeLabel as Un, planProgressLabel as cd, mergeParticipantPresenceV1 as Ar, writePresenceIntoProfilePatch as Hi, resolveConversationListMode as ud, parseHighlightAgentId as dd, buildWorkingOnSummary as hd, buildPermissionSummary as Wi, threadEmptyLabel as fd, resolveDisplayAvatar as md, lockedAgentVisibleName as pd, contextUsageModel as gd, parseLockedAgent as yd, createNexusChat as vd, initialFundingGate as bd, createAgentAccessClient as _d, applyAccessDecision as xd, applyTurnFailure as Id, MemoryChatCacheAdapter as Cd, resolveReasoningEffortLevels as wd, workingOnRunsFromTurns as kd, isUnreachableLabel as Nd, filterConversationsForLockedAgent as po, modelSupportsSttStream as Sd, permissionSummaryIsEmpty as go, selectFunding as yo, sessionErrorAfterFailure as Ad } from "@nexus/chat-core";
import { DEFAULT_FEATURES as dv, VoiceActivityStore as hv, buildPermissionSummary as fv, buildWorkingOnSummary as mv, createNexusChat as pv, createPresenceStore as gv, createVoiceModeState as yv, explainHasReason as vv, explainInputFromRun as bv, explainLastAction as _v, findChatContact as xv, maskAudience as Iv, mergeParticipantPresenceV1 as Cv, modeLabel as wv, parseModeChangedEvent as kv, parseParticipantPresenceV1 as Nv, parsePendingPauseCard as Sv, parsePlanCard as Av, parsePlanPointer as Tv, parseUserChoiceQuestion as Mv, permissionSummaryIsEmpty as Ev, planProgressLabel as Rv, readPresenceFromProfile as Pv, summarizeArgs as Lv, useModeTransition as Uv, voiceActivityStore as $v, workingOnRunsFromTurns as Bv, writePresenceIntoProfilePatch as Dv } from "@nexus/chat-core";
import { registerNativeHomeWidgets as Td, registerHomeWidgets as Md, resolveHomeLayout as Ed, homeCacheKey as Rd, readCachedHomeWidget as Pd, runHomeWidget as Ld, writeCachedHomeWidget as Ud, sendAsIdentityKey as $d, homeCacheFromAdapter as vo } from "@nexus/chat-home";
import { shouldPersistAssetUrl as bo, fetchCachedPictureObjectUrl as Bd } from "@nexus/character-kit/asset-cache";
import { marked as Ha } from "marked";
import zi from "dompurify";
var Vi = {
  bg: "#0f1117",
  surface: "#1a1d27",
  text: "#e8eaef",
  muted: "#8b919e",
  accent: "#5b8def",
  border: "#2a2f3d",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
}, Dd = {
  bg: "#f6f8fb",
  surface: "#ffffff",
  text: "#0f172a",
  muted: "#64748b",
  accent: "#2563eb",
  border: "#dbe2ea",
  fontFamily: "'Open Sans Variable', 'Open Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
function Wa(e) {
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
const Od = Wa(Vi), Fd = Wa(Vi), jd = Wa(Dd), qd = {
  light: jd,
  dark: Fd
};
function Hd(e) {
  return qd[e === "light" ? "light" : "dark"];
}
const _o = {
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
function Wd(e = {}) {
  const t = { ...Od, ...e }, n = {};
  for (const r of Object.keys(_o)) {
    const a = t[r];
    a != null && a !== "" && (n[_o[r]] = String(a));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function Ki(e, t = {}) {
  const n = Wd(t);
  for (const [r, a] of Object.entries(n))
    e.style.setProperty(r, a);
}
function Vy(e, t) {
  Ki(e, Hd(t));
}
async function tn(e, t, n, r) {
  const a = n || Ln(e.getState().contacts, t) || { id: t };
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
async function Gi(e, t, n) {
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
class zd extends Gc {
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
const Vd = {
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
  "home.recentFiles.title": "Recent files",
  "home.recentFiles.storage": "Storage",
  "home.recentFiles.workspace": "Workspace",
  "home.recentFiles.dataRoom": "Data room",
  "home.actions.title": "Needs action"
};
function yr(e, t) {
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
function Kd(e) {
  return Array.isArray(e) ? e.filter((t) => t && typeof t == "object") : [];
}
function ae(e) {
  return typeof e == "string" && e.trim() ? e : void 0;
}
function Gd(e) {
  return Array.isArray(e) ? e.map((t) => ae(t)).filter((t) => !!t) : [];
}
function vr(e) {
  const t = (e ?? "").trim().split(/\s+/).filter(Boolean);
  if (!t.length) return "?";
  const n = t[0][0] ?? "", r = t.length > 1 ? t[t.length - 1][0] ?? "" : "";
  return `${n}${r}`.toUpperCase() || "?";
}
function Yd(e) {
  return !!(e && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e));
}
function Jd({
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
  onOpenAgent: g,
  onOpenUrl: C,
  onOpenFile: p,
  onOpenConversation: M,
  onOpenWorkspace: x,
  onOpenApps: S,
  onOpenWidget: A,
  onActionPerformed: k,
  notificationsEnabled: j,
  onToggleNotifications: T,
  onConfigureNotifications: B,
  onInstallApp: b,
  onGrant: R,
  onError: L
}) {
  var Ge;
  const D = V(v);
  D.current = v;
  const U = V(C);
  U.current = C;
  const E = V(g);
  E.current = g;
  const O = V(p);
  O.current = p;
  const q = V(L);
  q.current = L;
  const z = V(k);
  z.current = k;
  const se = V(o);
  se.current = o;
  const te = (a ?? []).map((K) => `${K.key}:${K.kind}:${K.orgId ?? ""}`).join("|"), Z = ye(() => {
    if (a != null && a.length)
      return a.map((K) => ({ ...K }));
  }, [te]), he = Z != null && Z.length ? Z.map((K) => K.key).sort().join(",") : n.key, be = ye(
    () => ({
      key: n.key,
      userId: n.userId,
      orgId: n.orgId,
      locale: n.locale
    }),
    [n.key, n.userId, n.orgId, n.locale]
  ), ce = re(
    (K) => D.current ? D.current(K) : Vd[K] ?? K,
    []
  ), [Ce, Le] = w({}), [ue, Ct] = w([]), Q = V(0), Ne = JSON.stringify(c ?? {});
  W(() => {
    f && Td();
    const K = [...d ?? [], ...m ?? []];
    K.length && Md(K), Ct(Ed(c));
  }, [Ne, d, m, f]);
  const Ie = ye(
    () => ({
      command: { send: (K, de) => t.send(K, de) },
      cache: r,
      identity: be,
      identities: Z,
      publicFilesBaseUrl: i,
      portalBaseUrl: l,
      locale: N,
      t: ce,
      openConversation: (K) => {
        E.current ? E.current(K) : e && tn(e, K);
      },
      openUrl: (K) => {
        var de;
        return (de = U.current) == null ? void 0 : de.call(U, K);
      },
      sendAs: (K, de, ie) => se.current ? se.current(K, de, ie) : t.send(de, ie),
      now: () => Date.now()
    }),
    [t, r, be, Z, i, l, N, ce, e]
  ), De = re(
    async (K, de) => {
      const ie = Q.current;
      Le((we) => {
        var He;
        return {
          ...we,
          [K.id]: { variant: de, result: ((He = we[K.id]) == null ? void 0 : He.result) ?? null, loading: !0 }
        };
      });
      const Me = Rd(K.id, he, de), ge = await Pd(r, Me);
      if (ie !== Q.current) return;
      ge && Le((we) => ({ ...we, [K.id]: { variant: de, result: ge, loading: !0 } }));
      const je = await Ld(K, Ie, { variant: de });
      ie === Q.current && (await Ud(r, Me, je), Le((we) => ({ ...we, [K.id]: { variant: de, result: je, loading: !1 } })));
    },
    [r, Ie, he]
  ), Fe = re(() => {
    var K, de;
    Q.current += 1;
    for (const ie of ue) {
      const Me = ie.defaultVariant || ((de = (K = ie.variants) == null ? void 0 : K[0]) == null ? void 0 : de.id);
      De(ie, Me).catch((ge) => {
        var je;
        (je = q.current) == null || je.call(q, ge instanceof Error ? ge.message : String(ge));
      });
    }
  }, [ue, De]);
  W(() => (Fe(), () => {
    Q.current += 1;
  }), [Fe, y]);
  const rt = re(
    (K, de) => {
      Q.current += 1, De(K, de.id).catch(
        (ie) => {
          var Me;
          return (Me = q.current) == null ? void 0 : Me.call(q, ie instanceof Error ? ie.message : String(ie));
        }
      );
    },
    [De]
  ), Ae = re(
    (K) => {
      (E.current ? Promise.resolve(E.current(K)) : e ? tn(e, K) : Promise.resolve()).catch(
        (ie) => {
          var Me;
          return (Me = q.current) == null ? void 0 : Me.call(q, ie instanceof Error ? ie.message : String(ie));
        }
      );
    },
    [e]
  ), qe = re((K) => {
    var de;
    if (O.current) {
      O.current(K);
      return;
    }
    K.openPath && ((de = U.current) == null || de.call(U, K.openPath));
  }, []), Vt = re(
    async (K, de, ie, Me) => {
      var ge, je;
      try {
        await ie.perform(Ie, Me), (ge = z.current) == null || ge.call(z, K.id, ie.id);
      } catch (we) {
        (je = q.current) == null || je.call(q, we instanceof Error ? we.message : String(we));
      }
      await De(K, de);
    },
    [Ie, De]
  ), [Ue, ht] = w(null), [Te, at] = w(""), [St, Dt] = w(!1), [ft, We] = w(null), gt = re(
    async (K) => {
      var ie, Me;
      if (!Ue) return;
      const de = K === "approve" ? Ue.approve : Ue.deny;
      if (de) {
        Dt(!0), We(null);
        try {
          const ge = { ...de.payload ?? {} };
          if (K === "deny") {
            const je = ((ie = Ue.deny) == null ? void 0 : ie.commentField) ?? "comment", we = Te.trim();
            we && (ge[je] = we);
          }
          await $d(Ie, Ue.identityKey, de.command, ge), ht(null), at(""), (Me = z.current) == null || Me.call(z, "recent-messages", K), Fe();
        } catch (ge) {
          We(ge instanceof Error ? ge.message : ce("home.review.failed"));
        } finally {
          Dt(!1);
        }
      }
    },
    [Ue, Te, Ie, ce, Fe]
  );
  return ue.length ? /* @__PURE__ */ u("div", { className: "nexus-chat-home", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat-home__head", children: [
      /* @__PURE__ */ s("h2", { children: ce("home.title") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: Fe, children: ce("home.refresh") })
    ] }),
    /* @__PURE__ */ s("div", { className: "nexus-chat-home__grid", children: ue.map((K) => {
      var Me, ge, je;
      const de = Ce[K.id], ie = (de == null ? void 0 : de.variant) || K.defaultVariant || ((ge = (Me = K.variants) == null ? void 0 : Me[0]) == null ? void 0 : ge.id);
      return /* @__PURE__ */ s(zd, { label: ce(K.titleKey), children: /* @__PURE__ */ u("section", { className: "nexus-chat-home__card", "aria-label": ce(K.titleKey), children: [
        /* @__PURE__ */ u("header", { className: "nexus-chat-home__card-head", children: [
          /* @__PURE__ */ s("h3", { children: ce(K.titleKey) }),
          K.id === "notifications" ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__card-actions", children: [
            typeof j == "boolean" ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                role: "switch",
                "aria-checked": j,
                className: `nexus-chat-home__switch${j ? " is-on" : ""}`,
                title: ce("home.notifications.configure"),
                onClick: () => T == null ? void 0 : T(!j),
                disabled: !T,
                children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat-home__switch-knob", "aria-hidden": "true" }),
                  /* @__PURE__ */ s("span", { children: ce(
                    j ? "home.notifications.on" : "home.notifications.off"
                  ) })
                ]
              }
            ) : null,
            B ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__iconbtn",
                title: ce("home.notifications.configure"),
                "aria-label": ce("home.notifications.configure"),
                onClick: B,
                children: /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "⚙" })
              }
            ) : null
          ] }) : null,
          (je = K.variants) != null && je.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__variants", role: "tablist", children: K.variants.map((we) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": we.id === ie,
              className: `nexus-chat-home__variant${we.id === ie ? " is-on" : ""}`,
              onClick: () => rt(K, we),
              children: ce(we.titleKey)
            },
            we.id
          )) }) : null
        ] }),
        /* @__PURE__ */ s(
          Xd,
          {
            def: K,
            state: de,
            label: ce,
            locale: N,
            openAgent: Ae,
            openFile: qe,
            onOpenConversation: (we, He) => {
              M ? M(we, He) : He && Ae(He);
            },
            onOpenWorkspace: x,
            onOpenApps: S,
            onReview: (we) => {
              We(null), at(""), ht(we);
            },
            onOpenUrl: C,
            onInstallApp: b,
            onGrant: R,
            onOpenWidget: A,
            onAction: (we, He) => void Vt(K, ie, we, He),
            onRetry: () => void De(K, ie)
          }
        )
      ] }) }, K.id);
    }) }),
    Ue ? /* @__PURE__ */ s("div", { className: "nexus-chat-review-overlay", role: "dialog", "aria-modal": "true", "aria-label": Ue.title, children: /* @__PURE__ */ u("div", { className: "nexus-chat-review", children: [
      /* @__PURE__ */ s("h3", { children: Ue.title }),
      Ue.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat-review__summary", children: Ue.summary }) : null,
      (Ge = Ue.details) != null && Ge.length ? /* @__PURE__ */ s("dl", { className: "nexus-chat-review__details", children: Ue.details.map((K) => /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ s("dt", { children: K.label }),
        /* @__PURE__ */ s("dd", { children: K.value })
      ] }, `${K.label}:${K.value}`)) }) : null,
      ft ? /* @__PURE__ */ s("p", { className: "nexus-chat-review__error", role: "alert", children: ft }) : null,
      Ue.deny ? /* @__PURE__ */ u("label", { className: "nexus-chat-review__comment", children: [
        /* @__PURE__ */ s("span", { children: ce("home.review.comment") }),
        /* @__PURE__ */ s(
          "textarea",
          {
            value: Te,
            onChange: (K) => at(K.target.value),
            rows: 3
          }
        )
      ] }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat-review__actions", children: [
        /* @__PURE__ */ s("button", { type: "button", onClick: () => ht(null), disabled: St, children: ce("home.review.cancel") }),
        Ue.deny ? /* @__PURE__ */ s("button", { type: "button", onClick: () => void gt("deny"), disabled: St, children: ce("home.review.deny") }) : null,
        Ue.approve ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "is-primary",
            onClick: () => void gt("approve"),
            disabled: St,
            children: ce("home.review.approve")
          }
        ) : null
      ] })
    ] }) }) : null
  ] }) : null;
}
function Xd({
  def: e,
  state: t,
  label: n,
  locale: r,
  openAgent: a,
  openFile: o,
  onOpenConversation: i,
  onReview: l,
  onOpenWorkspace: c,
  onOpenApps: d,
  onOpenUrl: m,
  onInstallApp: f,
  onGrant: y,
  onOpenWidget: N,
  onAction: v,
  onRetry: g
}) {
  var j;
  if (!(t != null && t.result))
    return /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.loading") });
  const { result: C } = t;
  if (C.status === "permission" && C.gap) {
    const T = C.gap;
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: T.message }),
      T.kind === "install_app" ? /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => f == null ? void 0 : f(T.clientId),
          disabled: !f,
          children: n("home.install")
        }
      ) : /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => y == null ? void 0 : y(T),
          disabled: !y,
          children: n("home.grant")
        }
      )
    ] });
  }
  if (C.status === "error")
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: ((j = C.error) == null ? void 0 : j.message) || n("home.empty") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: g, children: n("home.retry") })
    ] });
  const p = Kd(C.data), M = (T) => {
    var B;
    return ((B = e.itemActions) == null ? void 0 : B.call(e, T)) ?? [];
  }, x = C.stats ?? [], S = C.total !== void 0 && C.total > p.length && !!N, A = x.length || S ? /* @__PURE__ */ u("div", { className: "nexus-chat-home__footer", children: [
    x.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__stats", children: x.map((T) => /* @__PURE__ */ u(
      "span",
      {
        className: `nexus-chat-home__stat nexus-chat-home__stat--${T.tone ?? "muted"}`,
        children: [
          /* @__PURE__ */ s("strong", { children: T.value }),
          " ",
          n(T.labelKey)
        ]
      },
      T.id
    )) }) : null,
    S ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat-home__showall",
        onClick: () => N == null ? void 0 : N(e.id),
        children: n("home.showAll")
      }
    ) : null
  ] }) : null;
  if (C.status === "empty")
    return /* @__PURE__ */ u(dt, { children: [
      /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.empty") }),
      A,
      e.id === "apps" && d ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__footer", children: /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat-home__showall",
          onClick: d,
          children: n("home.apps.installMore")
        }
      ) }) : null
    ] });
  if (e.id === "workspaces")
    return /* @__PURE__ */ u(dt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: p.map((T, B) => {
        const b = ae(T.id) || String(B), R = ae(T.kind), L = ae(T.workspaceId), D = ae(T.fileId), U = ae(T.fileName) || ae(T.title) || "canvas.md", E = T.plan === !0, O = yr(ae(T.updatedAt), r), q = () => {
          if (R === "canvas" && D) {
            o({
              id: D,
              name: U,
              mimeType: ae(T.mimeType) || "text/markdown"
            });
            return;
          }
          L && (c == null || c(L, ae(T.title)));
        };
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
          /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: vr(ae(T.title)) }),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__row-main",
              onClick: q,
              disabled: !L && !D,
              children: [
                /* @__PURE__ */ s("strong", { children: ae(T.title) }),
                ae(T.subtitle) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(T.subtitle) }) : null
              ]
            }
          ),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
            E ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__badge", children: "plan" }) : null,
            ae(T.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(T.identityLabel) }) : null,
            O ? /* @__PURE__ */ s("span", { children: O }) : null
          ] })
        ] }, b);
      }) }),
      A
    ] });
  if (e.id === "recent-messages")
    return /* @__PURE__ */ u(dt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: p.map((T, B) => {
        const b = ae(T.id) || String(B), R = T.review, L = ae(T.conversationId), D = ae(T.agentId), U = typeof T.unreadCount == "number" ? T.unreadCount : void 0, E = yr(ae(T.updatedAt), r), O = () => {
          R ? l(R) : L && i(L, D);
        };
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row nexus-chat-home__recent", children: [
          /* @__PURE__ */ s(
            la,
            {
              src: ae(T.avatarUrl),
              className: "nexus-chat-home__avatar",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: vr(ae(T.title)) })
            }
          ),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__row-main",
              onClick: O,
              disabled: !R && !L,
              children: [
                /* @__PURE__ */ s("strong", { children: ae(T.title) }),
                ae(T.subtitle) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(T.subtitle) }) : null
              ]
            }
          ),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
            ae(T.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(T.identityLabel) }) : null,
            U ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__count", children: U }) : null,
            E ? /* @__PURE__ */ s("span", { children: E }) : null,
            R ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat-home__linkbtn",
                onClick: () => l(R),
                children: n("home.review.open")
              }
            ) : null
          ] })
        ] }, b);
      }) }),
      A
    ] });
  if (e.id === "notifications")
    return /* @__PURE__ */ u(dt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: p.map((T, B) => {
        const b = ae(T.id) || String(B), R = T.read === !0, L = ae(T.priority), D = ae(T.sourceLabel), U = Yd(D) ? void 0 : D, E = ae(T.body), O = yr(ae(T.createdAt), r), q = Gd(T.tags), z = M(T).find((se) => se.id === "mark-read");
        return /* @__PURE__ */ u(
          "li",
          {
            className: `nexus-chat-home__notif${R ? "" : " is-unread"}`,
            children: [
              /* @__PURE__ */ s(
                la,
                {
                  src: ae(T.avatarUrl),
                  className: "nexus-chat-home__avatar",
                  fallback: /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: vr(U || ae(T.title)) })
                }
              ),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-copy", children: [
                /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-title", children: [
                  L ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat-home__priority nexus-chat-home__priority--${L.toLowerCase()}`,
                      children: L
                    }
                  ) : null,
                  /* @__PURE__ */ s("strong", { children: ae(T.title) })
                ] }),
                E ? /* @__PURE__ */ s("p", { className: "nexus-chat-home__clamp", children: E }) : null,
                q.length ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__tags", children: q.slice(0, 3).map((se) => /* @__PURE__ */ s("span", { className: "nexus-chat-home__tag", children: se }, se)) }) : null
              ] }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
                ae(T.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(T.identityLabel) }) : null,
                O ? /* @__PURE__ */ s("span", { children: O }) : null,
                !R && z ? /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat-home__linkbtn",
                    onClick: () => v(z, T),
                    children: n(z.titleKey)
                  }
                ) : null
              ] })
            ]
          },
          b
        );
      }) }),
      A
    ] });
  if (e.id === "apps")
    return /* @__PURE__ */ u(dt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: p.map((T, B) => {
        const b = ae(T.clientId) || String(B), R = ae(T.name), L = Array.isArray(T.agents) ? T.agents : [], D = L.length ? ae(L[0].id) : void 0, U = ae(T.homepageUrl), E = ae(T.logoUrl);
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__app", children: [
          /* @__PURE__ */ s(
            la,
            {
              src: E,
              className: "nexus-chat-home__logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat-home__logo nexus-chat-home__logo--fallback", children: vr(R) })
            }
          ),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-body", children: [
            /* @__PURE__ */ s("strong", { children: R }),
            ae(T.tagline) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(T.tagline) }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-actions", children: [
            D ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => a(D),
                children: n("home.apps.chat")
              }
            ) : null,
            U ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => m == null ? void 0 : m(U),
                disabled: !m,
                children: n("home.apps.open")
              }
            ) : null
          ] })
        ] }, b);
      }) }),
      A,
      d ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__footer", children: /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat-home__showall",
          onClick: d,
          children: n("home.apps.installMore")
        }
      ) }) : null
    ] });
  const k = e.id === "recent-files";
  return /* @__PURE__ */ u(dt, { children: [
    /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: p.map((T, B) => {
      const b = ae(T.id) || ae(T.clientId) || String(B), R = ae(T.title) || ae(T.name) || ae(T.leadTitle) || b, L = ae(T.subtitle) || ae(T.body) || ae(T.tagline), D = yr(
        ae(T.updatedAt) || ae(T.createdAt) || ae(T.dueAt),
        r
      ), U = ae(T.deepLink) || ae(T.openPath), E = ae(T.source), O = k ? ae(T.sourceName) || n(E === "data_room" ? "home.recentFiles.dataRoom" : E === "workspace" ? "home.recentFiles.workspace" : "home.recentFiles.storage") : void 0, q = M(T);
      return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat-home__row-main",
            onClick: () => {
              if (k) {
                const se = ae(T.url);
                o({
                  id: b,
                  name: ae(T.name) || R,
                  mimeType: ae(T.contentType),
                  url: se,
                  downloadUrl: se,
                  openPath: ae(T.openPath)
                });
                return;
              }
              U && (m == null || m(U));
            },
            disabled: !U && !k,
            children: [
              /* @__PURE__ */ s("strong", { children: R }),
              O ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__source", children: O }) : null,
              L ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: L }) : null
            ]
          }
        ),
        /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
          ae(T.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(T.identityLabel) }) : null,
          ae(T.status) ? /* @__PURE__ */ s("span", { children: String(T.status) }) : null,
          D ? /* @__PURE__ */ s("span", { children: D }) : null,
          q.map((se) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__linkbtn",
              onClick: () => v(se, T),
              children: n(se.titleKey)
            },
            se.id
          ))
        ] })
      ] }, b);
    }) }),
    A
  ] });
}
function la({
  src: e,
  className: t,
  fallback: n
}) {
  const [r, a] = w(!1);
  return W(() => a(!1), [e]), !e || r ? /* @__PURE__ */ s(dt, { children: n }) : /* @__PURE__ */ s("img", { className: t, src: e, alt: "", onError: () => a(!0) });
}
const Qd = {
  ...Jc,
  adminPanels: !1,
  homeDashboard: !0
};
function Zd(e) {
  return { ...Qd, ...e || {} };
}
function eh(e) {
  const { adminPanels: t, homeDashboard: n, ...r } = e;
  return r;
}
function Yi(e) {
  return Di(
    (t) => e.subscribe(t),
    () => e.getState(),
    () => e.getState()
  );
}
function th(e) {
  return Di(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function nh(e) {
  const t = Yi(e), n = t.panels[t.activePanelIndex] || null;
  return { state: t, panel: n };
}
const ca = {
  info: (e, t) => {
    console.info(e, t);
  },
  warn: (e, t) => {
    console.warn(e, t);
  }
};
function rh(e) {
  var te;
  const t = V(null);
  t.current || (t.current = Xc());
  const n = t.current, r = V(Qc({ logger: ca })), [a, o] = w(0), [i, l] = w("disconnected"), [c, d] = w(!1), [m, f] = w(!1), y = V(!1), N = V(!1), v = () => o((Z) => Z + 1), {
    chat: g,
    client: C,
    conversationId: p,
    contactId: M,
    contactStatus: x,
    streaming: S,
    nexusUnavailable: A,
    fallbackTransport: k
  } = e;
  W(() => (d(g.hasLiveStream()), g.subscribe(() => {
    d(g.hasLiveStream());
  })), [g]);
  const j = V(e.onInboxEvent);
  j.current = e.onInboxEvent, W(() => {
    if (!(C != null && C.send)) return;
    const Z = new Zc();
    return eu({
      client: C,
      streamResolver: Z,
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
      onEvent: (he) => {
        var be;
        return (be = j.current) == null ? void 0 : be.call(j, he);
      },
      onConnectionStatus: (he) => l(he)
    });
  }, [g, C]);
  const T = tu({
    contactStatus: x,
    activityConnectionStatus: i,
    liveStreamConnected: c
  }), B = nu({ conversationId: p, contactId: M }), b = A || ru(k), R = au({
    hostUnavailable: b,
    presence: T,
    nexusReplyDelivered: m
  }), L = n.listForThread(B), D = su({
    count: L.length,
    lastError: (te = L[0]) == null ? void 0 : te.lastError,
    presence: T,
    nexusReplyDelivered: m
  }), U = re(() => {
    f((Z) => gr(Z, { type: "nexus_reply" })), y.current = !1;
  }, []), E = re(() => {
    let Z = !1;
    try {
      Z = g.hasLiveStream();
    } catch {
      Z = !1;
    }
    f((he) => gr(he, { type: "transport_failure", liveStreamConnected: Z }));
  }, [g]), O = re(
    async (Z) => {
      if (N.current) return;
      const he = n.listForThread(B);
      if (he.length) {
        N.current = !0;
        try {
          if (await ou({
            items: he,
            reason: Z,
            threadKey: B,
            metrics: r.current,
            logger: ca,
            shouldSend: (ce) => n.list().some((Ce) => Ce.id === ce.id),
            send: async (ce) => {
              const Ce = await g.sendMessage(ce.text, {
                conversationId: p || void 0,
                contactId: M || void 0,
                attachments: ce.attachmentRefs,
                ...ce.modelOverride ? { modelOverride: ce.modelOverride } : {},
                ...ce.reasoningEffort ? { reasoningEffort: ce.reasoningEffort } : {},
                bypassFallback: !0
              });
              return Ce.ok && Ce.transport !== "fallback" && f((Le) => gr(Le, { type: "nexus_reply" })), Ce;
            },
            onSent: (ce) => n.remove(ce.id),
            onFailed: (ce, Ce) => n.markError(ce.id, Ce)
          }) === "failed") {
            let ce = !1;
            try {
              ce = g.hasLiveStream();
            } catch {
              ce = !1;
            }
            f(
              (Ce) => gr(Ce, { type: "transport_failure", liveStreamConnected: ce })
            );
          }
        } finally {
          N.current = !1, v();
        }
      }
    },
    [g, M, p, n, B]
  );
  W(() => {
    if (!(T === "online" || m)) {
      y.current = !1;
      return;
    }
    iu({
      pending: n.listForThread(B).length,
      streaming: S,
      presence: T,
      nexusReplyDelivered: m,
      flushAttempted: y.current
    }) && (y.current = !0, O("auto"));
  }, [O, m, T, n, a, S, B]);
  const q = re(() => {
    y.current = !0, O("manual");
  }, [O]), z = re(() => {
    const Z = n.cancelThread(B);
    if (!Z.length) {
      ca.warn("outgoing_queue_cancel_empty", { threadKey: B });
      return;
    }
    const he = Z.map((be) => be.localTurnId).filter((be) => !!be);
    he.length && g.discardLocalUnsentTurns(he), r.current.record("cancelled", Z.length), v();
  }, [g, n, B]), se = re(() => {
    r.current.record("enqueued"), v();
  }, []);
  return {
    queue: n,
    revision: a,
    queueCount: L.length,
    bannerText: D,
    // Holding for Nexus is the only reason to skip the host fallback.
    // A missing grant does not. The queue flush retries Nexus on its own.
    bypassFallback: R,
    presence: T,
    nexusReplyDelivered: m,
    threadKey: B,
    retry: q,
    cancel: z,
    noteNexusReply: U,
    noteTransportFailure: E,
    noteQueued: se
  };
}
function $r(e, t = $t) {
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
const ah = 4e3;
function Mt(e) {
  return !!e && typeof e == "object";
}
function sh(e) {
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
function oh(e) {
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
      const n = sh(t.identities);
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
      return { type: "pageSitemap", pages: ih(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: ch(t.screen) };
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
      return uh(t);
    default:
      return null;
  }
}
function ih(e) {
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
function lh(e) {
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
function ch(e) {
  if (!Mt(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(lh).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function uh(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, ah);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let Ji = [];
function za() {
  return typeof window > "u" ? Ji : window.__ANX_PENDING_HOST_MSGS || [];
}
function Va(e) {
  if (typeof window > "u") {
    Ji = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function dh(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = za();
  Va([...t.filter((n) => n.type !== e.type), e]);
}
function hh() {
  const e = za();
  return Va(e.filter((t) => t.type === "prefillComposer")), e;
}
function fh(e) {
  Va(za().filter((t) => t.type !== e));
}
function Xi(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = oh(n.data);
    r && (dh(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of hh())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function Ky(e, t) {
  const n = Xi({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const mh = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function ph(e, t) {
  var a;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && mh.has(r.contactType) ? r.contactId : ((a = e.selectedAgentId) == null ? void 0 : a.trim()) || "";
}
function gh(e, t) {
  var a;
  const n = ph(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function yh(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = gh(n, e.message.contactId);
    t = !!r, r && tn(e.chat, r).catch((a) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: a instanceof Error ? a.message : String(a)
      });
    });
  } finally {
    fh("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function vh(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function bh(e, t) {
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
function _h(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function xh(e, t) {
  if (t != null && t.length) {
    const n = lu(e, t), r = new Map(n.map((a, o) => [a.contactId, o]));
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
  const [i, l] = w(!1), [c, d] = w(() => e ? bo(e) ? null : e : null);
  return W(() => {
    if (l(!1), !e) {
      d(null);
      return;
    }
    if (!bo(e)) {
      d(e);
      return;
    }
    let m = !1, f = null;
    return d(null), Bd(e, { assetId: t }).then((y) => {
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
function Ih(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function Ch({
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
function wh({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: a,
  slots: o,
  onActionSheet: i
}) {
  const l = xh(t, n), c = o == null ? void 0 : o.contactRow, d = async (m) => {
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
      Ch,
      {
        contact: m,
        active: f,
        highlighted: Oa(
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
Ha.setOptions({ gfm: !0, breaks: !0 });
const kh = "nexus-chat-markdown";
function Nh(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var a;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (a = n.parentNode) == null || a.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function Sh(e) {
  const t = Ha.parse(String(e || ""), { async: !1 }), n = zi.sanitize(t, { USE_PROFILES: { html: !0 } });
  return Nh(n);
}
function Ah(e) {
  return e === "error" || e === "reverted";
}
function Th(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function Mh(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return uu(t);
}
function Eh(e) {
  const t = e.runs, n = t.filter((i) => Ah(i.status)).length, r = Th(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: a, plain: o } = cu(t);
  if (!e.expanded) {
    const i = e.streaming, l = [...t].reverse().find((d) => d.status === "running") ?? t[t.length - 1], c = l && "tool" in l && l.tool || "a tool";
    return {
      mode: i ? "working" : "summary",
      items: a.map((d) => ({ run: d, fadeLevel: 0 })),
      hiddenCount: o.length,
      errorCount: n,
      summary: i ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: i ? null : Mh(t)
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
function Rh({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = du(e.result), [a, o] = w(Date.now()), [i, l] = w(!1), [c, d] = w(null), [m, f] = w(!1);
  if (W(() => {
    if (!r || r.wakeUp) return;
    const C = window.setInterval(() => o(Date.now()), 250);
    return () => window.clearInterval(C);
  }, [r]), W(() => {
    !r || r.wakeUp || m || !t || ho(r, a) && (f(!0), g());
  }, [r, a, t, m]), !Fi(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ s("span", { children: "Check-back complete" }) });
  const y = hu(r, a), N = fu(r, a), v = ho(r, a);
  async function g() {
    if (!(!t || i)) {
      l(!0), d(null);
      try {
        await n.triggerCheckBack(t);
      } catch (C) {
        mu(C) ? d(null) : d(C instanceof Error ? C.message : String(C));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: "Check-back" }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ s("div", { children: y && !v ? pu(N / 1e3) : v ? "Due now" : "—" })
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
function Ph({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, o] = w(!1), i = t ?? a, l = gu(r);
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
function Lh({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = yu(e.result), [a, o] = w(""), [i, l] = w(!1), [c, d] = w(!1), [m, f] = w(!1), [y, N] = w(null);
  if (!r) return null;
  const v = async () => {
    if (!(c || m)) {
      d(!0), N(null);
      try {
        const g = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: a.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!g.ok) {
          N(g.message || "Could not mark as not applicable");
          return;
        }
        f(!0), l(!1);
      } catch (g) {
        N(g instanceof Error ? g.message : String(g));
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
    y ? /* @__PURE__ */ s("span", { className: "nexus-chat__error", children: y }) : null
  ] });
}
function xo(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function Uh({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [o, i] = w(() => xo(a));
  W(() => {
    xo(a) && i(!0);
  }, [a]);
  const l = a === "error" || a === "mode_blocked" || a === "reverted" ? "nexus-chat__tool-row--error" : a === "needs_approval" ? "nexus-chat__tool-row--approval" : "";
  if (t && Fi(e.tool))
    return /* @__PURE__ */ u("div", { className: `nexus-chat__tool-row ${l}`.trim(), children: [
      /* @__PURE__ */ s("strong", { children: e.label || e.tool }),
      /* @__PURE__ */ u("span", { children: [
        " · ",
        a
      ] }),
      /* @__PURE__ */ s(Rh, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = vu(e.result), d = bu(e), m = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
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
    _u(e) ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(Ph, { ...xu(e) }) }) : null,
    t ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(Lh, { run: e, chat: t, conversationId: n }) }) : null,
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
function $h({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: a
}) {
  const [o, i] = w(!1), l = Eh({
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
              Uh,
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
const Bh = 80, Dh = 48;
function Oh(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function Fh(e, t) {
  const n = Oh(e), r = "mimeType" in e && e.mimeType || null;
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
function Tr({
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
  const g = V(null), C = $r(a ?? null), p = V(!0), M = V(a ?? null), x = V(null), S = V(!1);
  if (Oi(() => {
    const k = g.current;
    if (!k) return;
    const j = M.current !== (a ?? null);
    M.current = a ?? null;
    const T = x.current;
    if (!j && T) {
      const B = k.scrollHeight - T.height;
      B > 0 && (k.scrollTop += B), x.current = null, p.current = !1;
      return;
    }
    (j || p.current) && (k.scrollTop = k.scrollHeight, p.current = !0);
  }, [e, t, a]), W(() => {
    l || (S.current = !1);
  }, [l]), W(() => {
    if (!g.current || !t || !p.current) return;
    let j = 0;
    const T = () => {
      g.current && p.current && (g.current.scrollTop = g.current.scrollHeight, j = requestAnimationFrame(T));
    };
    return j = requestAnimationFrame(T), () => cancelAnimationFrame(j);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const A = () => {
    if (!c || !i || l || S.current) return;
    const k = g.current;
    S.current = !0, x.current = k ? { count: e.length, height: k.scrollHeight } : null, c();
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: g,
      className: "nexus-chat__thread",
      role: "log",
      "aria-live": "polite",
      onScroll: () => {
        const k = g.current;
        k && (p.current = k.scrollHeight - k.scrollTop - k.clientHeight <= Bh, k.scrollTop <= Dh && A());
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
        e.map((k) => {
          var L;
          const j = k.role === "user", T = !j && t && k === e[e.length - 1] && !((L = k.text) != null && L.trim()), B = Iu(k), b = Cu(k), R = k.id === d;
          return /* @__PURE__ */ u(
            "div",
            {
              "data-turn-id": k.id,
              className: `nexus-chat__turn nexus-chat__turn--${j ? "user" : "assistant"}${T ? " nexus-chat__turn--streaming" : ""}${B ? " nexus-chat__turn--voice" : ""}${b ? " nexus-chat__turn--chat-only" : ""}${R ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": B ? "voice" : b ? "chat_only" : void 0,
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
                k.senderName || B ? /* @__PURE__ */ u("div", { style: { fontSize: 11, color: "var(--nx-chat-muted)", marginBottom: 4 }, children: [
                  B ? /* @__PURE__ */ s("span", { title: "Spoken in a call", children: "🎙 " }) : null,
                  k.senderName
                ] }) : null,
                b ? /* @__PURE__ */ s(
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
                    className: kh,
                    dangerouslySetInnerHTML: { __html: Sh(k.text) }
                  }
                ) : null,
                (k.attachments || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: (k.attachments || []).map((D, U) => {
                  const E = Fh(D, U);
                  return /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__chip nexus-chat__chip--clickable",
                      onClick: () => o == null ? void 0 : o(E),
                      children: E.name
                    },
                    `${k.id}-att-${U}`
                  );
                }) }) : null,
                (k.cards || []).map((D, U) => /* @__PURE__ */ u("article", { className: "nexus-chat__fallback-card", "data-nexus-card": D.kind || "card", children: [
                  D.title ? /* @__PURE__ */ s("strong", { children: D.title }) : null,
                  D.body ? /* @__PURE__ */ s("p", { children: D.body }) : null
                ] }, D.id || `${k.id}-card-${U}`)),
                /* @__PURE__ */ s(
                  $h,
                  {
                    runs: k.toolEvents || [],
                    streaming: !!(t && k === e[e.length - 1] && !j),
                    chat: r,
                    conversationId: a,
                    onOpenFile: o
                  }
                ),
                R && v && C.chunk ? /* @__PURE__ */ s("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
                  length: Math.max(C.chunk.total, C.chunk.index + 1)
                }).map((D, U) => /* @__PURE__ */ s(
                  "span",
                  {
                    className: `nexus-chat__chunk-dot${U < C.chunk.index ? " is-done" : U === C.chunk.index ? " is-playing" : " is-queued"}`
                  },
                  U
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
function Qi(e, t) {
  const n = t.trim();
  return n ? e.trim() ? /\s$/.test(e) ? `${e}${n}` : `${e} ${n}` : n : e;
}
const Zi = "anx.chat.dictation", el = "anx.chat.listCollapsed", jh = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function qh(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function tl(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function Io(e) {
  return e ? qh(e).some((r) => jh.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function Hh(e) {
  const t = Fa(e || []);
  return t.find((r) => tl(r).includes("whisper")) || t[0] || null;
}
function Wh(e) {
  var i, l;
  const t = e.models || [], n = Fa(t), r = ((i = e.prefs) == null ? void 0 : i.sttModelId) || "", a = n.find((c) => c.id === r || c.modelRef === r) || Hh(n), o = ((l = e.prefs) == null ? void 0 : l.method) || "phone";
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
    return a && fo(a) ? { method: "model", sttModel: a, note: null } : {
      method: "phone",
      sttModel: null,
      note: e.phoneAvailable ? "No speech model is on this subscription. Using the phone microphone." : "No speech model is on this subscription."
    };
  if (e.preferWorkload && a && fo(a))
    return { method: "model", sttModel: a, note: null };
  if (e.phoneAvailable) return { method: "phone", sttModel: a, note: null };
  if (a) {
    const c = tl(a).includes("whisper");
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
function Co(e) {
  try {
    const t = e.getItem(el);
    if (t === "1") return !0;
    if (t === "0") return !1;
  } catch {
  }
  return null;
}
function zh(e, t) {
  try {
    e.setItem(el, t ? "1" : "0");
  } catch {
  }
}
function Vh(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function Kh(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function wo(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function Gh(e) {
  try {
    const t = e.getItem(Zi);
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
function Yh(e, t) {
  try {
    e.setItem(Zi, JSON.stringify(t));
  } catch {
  }
}
function Jh() {
  return !1;
}
const nl = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function Xh(e, t) {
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
function Qh(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && nl.has(n.status)))
      return n;
  }
  return null;
}
function Zh(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function ef(e, t) {
  var l, c, d, m, f, y, N;
  const n = Qh(e), r = !!(t != null && t.callSid && t.status && !nl.has(t.status)), a = n == null ? void 0 : n.dialIn, o = ((l = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : l.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, i = ((d = a == null ? void 0 : a.accessCode) == null ? void 0 : d.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((m = n == null ? void 0 : n.toMasked) == null ? void 0 : m.trim()) || null,
    dialIn: o || i ? { phone: o, accessCode: i } : null,
    error: n ? ((f = n.errorMessage) == null ? void 0 : f.trim()) || ((y = t == null ? void 0 : t.errorMessage) == null ? void 0 : y.trim()) || null : ((N = t == null ? void 0 : t.errorMessage) == null ? void 0 : N.trim()) || Zh(e)
  };
}
function Br() {
  return window;
}
function Sa() {
  if (typeof window > "u") return !1;
  const e = Br();
  return !!(e.SpeechRecognition || e.webkitSpeechRecognition);
}
function rl() {
  var e;
  return typeof window > "u" ? !1 : typeof ((e = Br().ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
function Dr(e) {
  var n;
  const t = (n = Br().ReactNativeWebView) == null ? void 0 : n.postMessage;
  t && t(JSON.stringify(e));
}
function al(e) {
  if (typeof e == "string")
    try {
      const t = JSON.parse(e);
      return t && typeof t == "object" ? t : null;
    } catch {
      return null;
    }
  return e && typeof e == "object" ? e : null;
}
function tf(e = 1500) {
  return Sa() ? Promise.resolve(!0) : rl() ? new Promise((t) => {
    let n = !1;
    const r = (i) => {
      n || (n = !0, window.removeEventListener("message", a), clearTimeout(o), t(i));
    }, a = (i) => {
      const l = al(i.data);
      (l == null ? void 0 : l.type) === "speechAvailability" && r(l.available === !0);
    }, o = setTimeout(() => r(!1), e);
    window.addEventListener("message", a), Dr({ type: "speechProbe" });
  }) : Promise.resolve(!1);
}
function nf(e) {
  const t = Br(), n = t.SpeechRecognition || t.webkitSpeechRecognition;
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
function rf(e) {
  return new Promise((t, n) => {
    let r = !1;
    const a = (l, c) => {
      r || (r = !0, window.removeEventListener("message", o), clearTimeout(i), l ? n(l) : t(c));
    }, o = (l) => {
      const c = al(l.data);
      if (!(!c || c.type !== "speechResult" || c.requestId !== e)) {
        if (typeof c.error == "string" && c.error) {
          a(new Error(c.error), "");
          return;
        }
        a(null, typeof c.text == "string" ? c.text : "");
      }
    }, i = setTimeout(() => a(new Error("Speech recognition timed out."), ""), 2e4);
    window.addEventListener("message", o), Dr({ type: "speechStart", requestId: e });
  });
}
function af(e) {
  Dr({ type: "speechStop", requestId: e });
}
function No(e) {
  Dr({ type: "speechCancel", requestId: e });
}
function sf() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function of(e) {
  const t = e.now ?? (() => Date.now()), { recorder: n, releaseStream: r, mimeType: a } = e, o = [], i = t();
  let l = () => {
  }, c = () => {
  };
  const d = new Promise((v, g) => {
    l = v, c = g;
  });
  let m = !1, f = !1;
  const y = (v) => {
    m || (m = !0, r(), v ? c(v) : l(new Blob(o, { type: n.mimeType || a })));
  };
  n.ondataavailable = (v) => {
    v.data.size && o.push(v.data), e.onChunk && v.data.size && v.data.arrayBuffer().then((g) => {
      var C;
      return (C = e.onChunk) == null ? void 0 : C.call(e, g);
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
async function lf(e) {
  var o;
  if (typeof navigator > "u" || !((o = navigator.mediaDevices) != null && o.getUserMedia))
    throw new Wt("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new Wt("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (i) {
    throw new Wt(wu(i));
  }
  const n = sf(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), a = of({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((i) => i.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), a;
}
async function cf(e, t) {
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
function xt(e, t) {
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
function uf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...xt(t, e), children: /* @__PURE__ */ s("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function sl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...xt(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ s("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ s("path", { d: "M12 18v3.5" })
  ] });
}
function ol({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...xt(t, e), children: /* @__PURE__ */ s("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function Aa({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...xt(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ s("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ s("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function il({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...xt(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ s("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function So({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...xt(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M12 20V4" }),
    /* @__PURE__ */ s("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function df({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...xt(t, e), children: /* @__PURE__ */ s("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function hf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...xt(t, e), children: /* @__PURE__ */ s("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function ff({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...xt(t, e), children: /* @__PURE__ */ s("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function mf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...xt(t, e), children: /* @__PURE__ */ s("path", { d: "M12 5v14M5 12h14" }) });
}
function pf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...xt(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ s("path", { d: "m16 16 4 4" })
  ] });
}
function gf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...xt(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function yf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...xt(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "3", y: "4.5", width: "18", height: "4.5", rx: "1.2" }),
    /* @__PURE__ */ s("path", { d: "M5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18.5V9" }),
    /* @__PURE__ */ s("path", { d: "M10 13h4" })
  ] });
}
const Ao = ["low", "high", "xhigh"];
function ll(e) {
  if (!(e != null && e.length)) return [...Ao];
  const t = Ao.filter((n) => e.includes(n));
  return t.length ? [...t] : [...e];
}
function kr(e) {
  return e === "xhigh" ? "xHigh" : e === "none" ? "None" : e.charAt(0).toUpperCase() + e.slice(1);
}
function cl(e, t) {
  const n = ll(t);
  return e && n.includes(e) ? e : n[n.length - 1];
}
function vf(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function bf(e) {
  return e !== "off";
}
function _f(e) {
  return e === "clear_queue";
}
const ua = {
  speaking: !1,
  text: null,
  turnId: null,
  agentId: null,
  audioUrl: null,
  chunk: null
};
function xf(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function If(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let a = { ...ua }, o = !1, i = !1;
  const l = (v) => v ?? "__default__", c = (v) => {
    const g = { ...a, ...v };
    g.speaking === a.speaking && g.text === a.text && g.turnId === a.turnId && g.agentId === a.agentId && g.audioUrl === a.audioUrl && xf(g.chunk, a.chunk) || (a = g, r.forEach((C) => {
      try {
        C(a);
      } catch {
      }
    }));
  };
  function d(v) {
    const g = l(v);
    let C = t.get(g);
    return C || (C = e.createController(v), t.set(g, C)), C;
  }
  function m(v, g) {
    return v.chunk ? { ...v.chunk, status: g } : null;
  }
  async function f() {
    var v, g;
    if (!o) {
      o = !0;
      try {
        for (; n.length > 0 && !i; ) {
          const C = n.shift();
          c({
            speaking: !0,
            text: C.text,
            turnId: C.turnId,
            agentId: C.agentId,
            chunk: m(C, "playing")
          });
          try {
            const p = d(C.agentId);
            if (C.prepared && typeof p.playPrepared == "function") {
              const M = await C.prepared;
              M ? (c({ audioUrl: M.audioUrl }), await p.playPrepared(M.audioUrl)) : (await p.speak(C.text, { forceRecreate: !0 }), c({ audioUrl: ((v = p.getState) == null ? void 0 : v.call(p).audioUrl) ?? null }));
            } else
              await p.speak(C.text, { forceRecreate: !0 }), c({ audioUrl: ((g = p.getState) == null ? void 0 : g.call(p).audioUrl) ?? null });
          } catch (p) {
            console.warn("[chat] auto-speak chunk failed", p);
          }
          C.chunk && c({ chunk: m(C, "done") });
        }
      } finally {
        o = !1, n.length === 0 && c({ ...ua });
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
    for (const g of n)
      try {
        (v = g.prepareAbort) == null || v.abort();
      } catch {
      }
  };
  return {
    speak(v, g, C = null, p = null) {
      var k;
      const M = String(v || "").trim();
      if (!M) return;
      i = !1;
      const x = l(g);
      if (!(!!C && n.some((j) => l(j.agentId) === x && j.turnId === C))) {
        for (let j = n.length - 1; j >= 0; j -= 1)
          if (l(n[j].agentId) === x) {
            try {
              (k = n[j].prepareAbort) == null || k.abort();
            } catch {
            }
            n.splice(j, 1);
          }
      }
      const A = { text: M, agentId: g, turnId: C, chunk: p };
      if (e.parallel !== !1) {
        const j = d(g);
        if (typeof j.prepare == "function") {
          const T = typeof AbortController < "u" ? new AbortController() : void 0;
          A.prepareAbort = T, A.prepared = j.prepare(M, { signal: T == null ? void 0 : T.signal }).catch(() => null);
        }
      }
      n.push(A), f();
    },
    interrupt() {
      var g;
      const v = vf(((g = e.getInterruptPolicy) == null ? void 0 : g.call(e)) ?? "skip_current");
      bf(v) && (y(), _f(v) && (N(), n.length = 0));
    },
    cancel() {
      i = !0, N(), n.length = 0, y(), c({ ...ua });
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
const ul = "anx-chat-auto-voice";
function Gy(e = !1) {
  try {
    const t = localStorage.getItem(ul);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function Yy(e) {
  try {
    localStorage.setItem(ul, e ? "1" : "0");
  } catch {
  }
}
function dl(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function Cf(e) {
  const t = e.trim();
  let n = 5381;
  for (let r = 0; r < t.length; r += 1)
    n = (n << 5) + n + t.charCodeAt(r) | 0;
  return `${t.length}:${n}`;
}
function hl(e) {
  const {
    conversationId: t,
    agentId: n,
    createController: r,
    getInterruptPolicy: a,
    turns: o,
    streaming: i,
    autoVoice: l,
    enabled: c = !0,
    chunkingConfig: d = ku,
    idleTimeoutMs: m = 15 * 60 * 1e3,
    store: f = $t
  } = e, y = V(r);
  y.current = r;
  const N = V(a);
  N.current = a;
  const v = V(n);
  v.current = n;
  const g = V(t);
  g.current = t;
  const C = V(d);
  C.current = d;
  const p = V(null);
  p.current === null && (p.current = If({
    createController: (R) => y.current(R),
    getInterruptPolicy: () => {
      var R;
      return ((R = N.current) == null ? void 0 : R.call(N)) ?? "skip_current";
    },
    parallel: C.current.parallel
  }));
  const M = p.current, [x, S] = w(() => M.getState());
  W(() => M.subscribe((L) => {
    S(L);
    const D = g.current;
    D && (L.speaking && L.text ? f.speakingStart(D, L.turnId ?? "", L.text, {
      agentId: L.agentId,
      source: "auto",
      chunk: L.chunk,
      audioUrl: L.audioUrl
    }) : f.speakingEnd(D, { source: "auto" }), L.chunk && f.chunkProgress(D, L.chunk, L.audioUrl));
  }), [M, f]), W(() => t ? f.subscribe((L) => {
    if (L.conversationId === t) {
      if (L.type === "cancel-speech") {
        M.cancel();
        return;
      }
      L.type === "auto-voice-toggle" && !L.enabled && M.cancel();
    }
  }) : void 0, [t, M, f]), W(() => {
    l || M.cancel();
  }, [l, M]);
  const A = V(/* @__PURE__ */ new Map()), k = V(/* @__PURE__ */ new Map());
  W(() => {
    var Z;
    if (!l || !c) return;
    const R = o[o.length - 1];
    if (!R || R.role !== "assistant" || !((Z = R.text) != null && Z.trim())) return;
    const L = R.text.trim(), D = dl(R), U = g.current, E = Cf(L);
    if (!i && U && f.isSpoken(U, E)) return;
    const O = o.lastIndexOf(R), q = [...o.slice(0, O)].reverse().find((he) => he.role === "user");
    if (U && q && !f.isLocalUserTurn(U, Nu(q.text || ""))) {
      f.markSpoken(U, E);
      return;
    }
    if (U && f.isStandby(m)) {
      f.markSpoken(U, E);
      return;
    }
    let z = A.current.get(D) ?? 0;
    const se = Su(L, C.current).length;
    let te = k.current.get(D) ?? 0;
    for (; ; ) {
      const he = Au(L, z, i, C.current);
      if (!he) break;
      z = he.to, A.current.set(D, z);
      const be = te;
      if (te += 1, k.current.set(D, te), he.skip) {
        U && f.chunkProgress(U, {
          index: be,
          total: se,
          from: he.from,
          to: he.to,
          status: "done"
        });
        continue;
      }
      M.speak(he.text, v.current, R.id ?? null, {
        index: be,
        total: se,
        from: he.from,
        to: he.to
      });
    }
    !i && z >= L.length && U && f.markSpoken(U, E);
  }, [l, c, i, o, M, f, m]);
  const [j, T] = w(() => l && f.isStandby(m));
  W(() => {
    var E;
    const R = () => T(l && f.isStandby(m));
    R();
    const L = f.getLastLocalActivityAt();
    if (L == null) return;
    const D = Math.max(0, L + m - Date.now()), U = setTimeout(R, D + 1e3);
    return (E = U.unref) == null || E.call(U), () => clearTimeout(U);
  }, [f, m, o, i, l]);
  const B = re(() => {
    M.cancel();
  }, [M]), b = re(() => {
    M.interrupt();
  }, [M]);
  return {
    queue: M,
    speaking: x.speaking,
    speakingText: x.text,
    speakingTurnId: x.turnId,
    cancel: B,
    interrupt: b,
    standby: j
  };
}
const wf = "Hi, this is how I sound.";
function br(e) {
  return e instanceof Error ? e.message : String(e ?? "");
}
function fl({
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
  const [f, y] = w(null), [N, v] = w([]), [g, C] = w([]), [p, M] = w(!1), [x, S] = w(null), [A, k] = w(""), [j, T] = w(""), [B, b] = w(!1), [R, L] = w(!1), [D, U] = w(null), [E, O] = w(null), q = V(null), z = re(() => {
    const Q = q.current;
    if (Q) {
      try {
        Q.pause(), Q.src = "";
      } catch {
      }
      q.current = null;
    }
  }, []);
  W(() => {
    if (!e) return;
    let Q = !1;
    return M(!0), S(null), U(null), O(null), (async () => {
      try {
        const [Ne, Ie] = await Promise.all([
          r ? Tu(n, { agentId: r, virtualAgentId: a }).catch(() => null) : Promise.resolve(null),
          ji(n, "tts").catch(() => [])
        ]);
        if (Q) return;
        y(Ne), v(Ie), k((Ne == null ? void 0 : Ne.ttsModelId) ?? ""), T((Ne == null ? void 0 : Ne.ttsVoicePreset) ?? "");
      } catch (Ne) {
        Q || S(br(Ne) || "Could not load voice settings.");
      } finally {
        Q || M(!1);
      }
    })(), () => {
      Q = !0;
    };
  }, [e, n, r, a]), W(() => {
    if (!e) return;
    const Q = A || (f == null ? void 0 : f.effectiveTtsModelId) || i || "";
    if (!n || !Q) {
      C([]);
      return;
    }
    let Ne = !1;
    return Mu(n, { modelId: Q }).then((Ie) => {
      Ne || C(Ie.voices);
    }).catch(() => {
      Ne || C([]);
    }), () => {
      Ne = !0;
    };
  }, [e, n, A, f == null ? void 0 : f.effectiveTtsModelId, i]), W(() => z, [z, A]);
  const se = (f == null ? void 0 : f.canAdjust) !== !1 && !!r, te = !!(f != null && f.ttsModelId), Z = ye(
    () => {
      var Q;
      return A || (f == null ? void 0 : f.effectiveTtsModelId) || i || ((Q = N.find((Ne) => Ne.runnable !== !1)) == null ? void 0 : Q.id) || "";
    },
    [A, f == null ? void 0 : f.effectiveTtsModelId, i, N]
  ), he = ye(
    () => j || (A ? "" : f == null ? void 0 : f.effectiveVoicePreset) || (A ? "" : l) || "",
    [j, A, f == null ? void 0 : f.effectiveVoicePreset, l]
  ), be = ye(() => {
    const Q = g.map((Ie) => ({ id: Ie.id, title: Ie.title || Ie.id })), Ne = j.trim();
    return Ne && !Q.some((Ie) => Ie.id === Ne) && Q.unshift({ id: Ne, title: `${Ne} (custom)` }), Q;
  }, [g, j]), ce = re(async () => {
    if (!(!n || !r)) {
      b(!0), U(null), O(null);
      try {
        const Q = A ? await Eu(n, {
          agentId: r,
          ttsModelId: A,
          ttsVoicePreset: j.trim() || null,
          virtualAgentId: a
        }) : await mo(n, { agentId: r, virtualAgentId: a });
        y(Q), k((Q == null ? void 0 : Q.ttsModelId) ?? ""), T((Q == null ? void 0 : Q.ttsVoicePreset) ?? ""), O(A ? "Voice saved." : "Reset to the agent default."), m == null || m();
      } catch (Q) {
        U(br(Q) || "Could not save voice settings.");
      } finally {
        b(!1);
      }
    }
  }, [n, r, a, A, j, m]), Ce = re(async () => {
    if (!(!n || !r)) {
      b(!0), U(null), O(null);
      try {
        const Q = await mo(n, { agentId: r, virtualAgentId: a });
        y(Q), k(""), T(""), O("Reset to the agent default."), m == null || m();
      } catch (Q) {
        U(br(Q) || "Could not reset voice settings.");
      } finally {
        b(!1);
      }
    }
  }, [n, r, a, m]), Le = re(async () => {
    if (!(!n || !Z)) {
      z(), L(!0), U(null), O(null);
      try {
        const Q = await Ru(
          n,
          {
            model: Z,
            text: wf,
            voice: he || void 0,
            voiceSampleRef: A ? void 0 : c ?? void 0,
            voiceSampleTranscript: A ? void 0 : d ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!Q.ok) {
          U(Q.errorMessage || "The voice test failed.");
          return;
        }
        q.current = await Pu(Q.audioUrl);
      } catch (Q) {
        U(br(Q) || "The voice test failed.");
      } finally {
        L(!1);
      }
    }
  }, [
    n,
    Z,
    he,
    A,
    c,
    d,
    z
  ]);
  if (!e) return null;
  const ue = N.find((Q) => Q.id === Z) ?? null, Ct = (ue == null ? void 0 : ue.displayName) || Z || "—";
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
        x ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: x }) : null,
        p ? null : /* @__PURE__ */ u(dt, { children: [
          /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: te ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              Ct,
              he ? ` · ${he}` : ""
            ] }),
            !te && (f != null && f.effectiveTtsModelId) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
            !(f != null && f.effectiveTtsModelId) && !i ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "No model pinned; the subscription's first TTS model is used." }) : null
          ] }),
          se ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Override for this agent" }),
            /* @__PURE__ */ u("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ s("span", { children: "Model" }),
              /* @__PURE__ */ u(
                "select",
                {
                  className: "nexus-chat__select",
                  value: A,
                  disabled: B || !n,
                  onChange: (Q) => {
                    k(Q.target.value), T("");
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
                  value: j,
                  disabled: B || !n || !Z,
                  onChange: (Q) => T(Q.target.value),
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Model default" }),
                    be.map((Q) => /* @__PURE__ */ s("option", { value: Q.id, children: Q.title }, Q.id))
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
                  disabled: B || !n,
                  onClick: () => void ce(),
                  children: B ? "Saving…" : "Save"
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: B || !n || !te,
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
              disabled: R || !n || !Z,
              onClick: () => void Le(),
              children: R ? "Testing…" : "Test voice"
            }
          ) }),
          D ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: D }) : null,
          E ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: E }) : null
        ] })
      ]
    }
  ) });
}
function To(e) {
  return e instanceof Error ? e.message : e == null ? "" : String(e);
}
function Mo({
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
  onTransportFailure: g,
  modelOverride: C,
  reasoningEffort: p = null,
  reasoningLevels: M = null,
  onReasoningEffort: x,
  autoVoice: S = !1,
  onToggleAutoVoice: A,
  autoSpeak: k = !0,
  ttsEnabled: j = !0,
  idleTimeoutMs: T,
  speakFallback: B = null,
  chunkingConfig: b,
  voiceInterruptPolicy: R = "skip_current",
  textScaleDelta: L = 0,
  onTextScaleDelta: D,
  dictationEnabled: U = !0,
  dictationMethod: E = "phone",
  sttModelId: O = null,
  sttLive: q = !1,
  grantMissing: z = !1,
  dictationNote: se = null,
  commandClient: te,
  onOpenFile: Z,
  callsEnabled: he = !0,
  onRegisterDraftSetter: be
}) {
  var Rt, Pt, pe;
  const [ce, Ce] = w(""), [Le, ue] = w([]), [Ct, Q] = w(null), [Ne, Ie] = w(null), [De, Fe] = w("idle"), rt = V(null), Ae = V(null), qe = V(null), Vt = V({
    agentId: null,
    virtualEmployeeId: null
  }), Ue = V(R);
  Ue.current = R;
  const ht = V(null), Te = V(null), at = V(null);
  W(() => {
    if (be)
      return be((I) => {
        Ce((G) => Qi(G, I));
      }), () => be(null);
  }, [be]), W(() => {
    const I = qe.current;
    I && (I.style.height = "auto", I.style.height = `${Math.min(I.scrollHeight, 160)}px`);
  }, [ce]);
  const St = ye(() => {
    if (Ct == null) return [];
    const I = Ct.toLowerCase();
    return t.filter((G) => G.name.toLowerCase().includes(I)).slice(0, 8);
  }, [t, Ct]), Dt = (I) => {
    const G = I.match(/@([^\s@[]*)$/);
    Q(G ? G[1] : null);
  }, ft = re(async (I = !1) => {
    var Je;
    const G = ce.trim();
    if (!G && !Le.length) return;
    const ve = Lu(G).cleanText || G, xe = (wt, vt, mt) => {
      i.enqueue({
        threadKey: l,
        text: ve,
        attachmentRefs: Le,
        modelOverride: C || void 0,
        reasoningEffort: p,
        localTurnId: mt,
        hold: wt,
        ...vt ? { lastError: vt } : {}
      }) && (mt && e.discardLocalUnsentTurns([mt]), Ce(""), ue([]), N == null || N());
    };
    if (a && !I) {
      xe("streaming");
      return;
    }
    let $e;
    try {
      S && ((Je = ht.current) == null || Je.interrupt()), $e = await e.sendMessage(ve, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: Le.length ? Le : void 0,
        ...C ? { modelOverride: C } : {},
        ...p ? { reasoningEffort: p } : {},
        ...m ? { bypassFallback: !0 } : {},
        ...S ? { voiceMode: !0 } : {},
        ...I ? { deliveryMode: "steer" } : {}
      });
    } catch (wt) {
      $e = { ok: !1, code: "exception", message: wt instanceof Error ? wt.message : "Nexus could not be reached. Try again shortly." };
    }
    if ($e.ok) {
      Ce(""), ue([]), $e.transport !== "fallback" && (v == null || v());
      return;
    }
    if (!Uu({ code: $e.code, message: $e.message })) return;
    const Ye = $e.localTurnId || $u(e.getState().turns);
    xe("unreachable", $e.message, Ye), g == null || g();
  }, [
    m,
    e,
    r,
    n,
    C,
    v,
    N,
    g,
    Le,
    p,
    i,
    a,
    ce,
    l
  ]), We = async (I) => {
    if (!(I != null && I.length)) return;
    Ie(null);
    const G = ju("conversation", {
      conversationId: n || void 0
    }), X = [];
    for (const ve of Array.from(I))
      try {
        const xe = await e.uploadAttachment(ve, G);
        xe != null && xe.descriptor && X.push(xe.descriptor);
      } catch (xe) {
        Ie(xe instanceof Error ? xe.message : String(xe));
      }
    ue((ve) => [...ve, ...X]), rt.current && (rt.current.value = "");
  }, gt = (I) => {
    const G = `@[${I.name}](${I.id}) `;
    Ce((X) => X.replace(/@([^\s@[]*)$/, G)), Q(null);
  }, Ge = re((I) => {
    const G = I.trim();
    G && Ce((X) => X ? `${X} ${G}` : G);
  }, []), K = re(async () => {
    if (!Te.current) {
      if (z) {
        Ie("Sign in with Nexus to chat.");
        return;
      }
      at.current = null, Ie(null), Fe("recording");
      try {
        if (E === "phone" && (Sa() || rl()))
          if (Sa()) {
            const G = nf(typeof navigator < "u" ? navigator.language : "en-US");
            Te.current = {
              cancel: () => G.abort(),
              finish: async (X) => {
                if (!X) {
                  G.abort();
                  return;
                }
                const ve = G.stop();
                Ge(ve);
                const xe = oa({
                  liveText: ve,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: G.error()
                });
                if (xe.action === "fail") throw new Wt(xe.code);
              }
            };
          } else {
            const G = `stt_${Date.now()}`, X = rf(G);
            X.catch((ve) => {
              console.warn("anx.chat.dictation native speech ended", ve);
            }), Te.current = {
              cancel: () => No(G),
              finish: async (ve) => {
                if (!ve) {
                  No(G);
                  return;
                }
                af(G);
                const xe = await X;
                Ge(xe);
                const $e = oa({
                  liveText: xe,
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
          if (E === "phone")
            throw new Wt("speech-unavailable", { message: se });
          {
            let G = "", X = null;
            if (q && te && O && E !== "direct") {
              const xe = await Bu(te, { modelId: O }), $e = Array.isArray(xe.endpoints) ? xe.endpoints[0] : null;
              xe.token && $e && (X = Du({
                wsUrl: $e,
                token: xe.token,
                modelId: xe.modelId || O,
                onPartial: (Ye) => {
                  G = Ye;
                },
                onFinal: (Ye) => {
                  G = `${G} ${Ye}`.trim();
                }
              }));
            }
            const ve = await lf({
              onChunk: X ? (xe) => X == null ? void 0 : X.send(xe) : void 0
            });
            Te.current = {
              cancel: () => {
                ve.cancel(), X == null || X.close();
              },
              finish: async (xe) => {
                var vt;
                if (!xe) {
                  ve.cancel(), X == null || X.close();
                  return;
                }
                const $e = ve.elapsedMs(), Ye = await ve.stop();
                X == null || X.close();
                const Je = oa({
                  liveText: G,
                  blobBytes: Ye.size,
                  captureMs: $e,
                  rail: E === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(te && O)
                });
                if (Je.action === "fail")
                  throw new Wt(
                    Je.code,
                    Je.code === "no-speech-model" ? { message: se } : {}
                  );
                if (Je.action === "insert") {
                  Ge(Je.text);
                  return;
                }
                if (Je.action === "send-audio") {
                  const mt = await cf(Ye, "voice-message.webm"), ot = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [mt],
                    ...C ? { modelOverride: C } : {},
                    ...p ? { reasoningEffort: p } : {},
                    bypassFallback: !0
                  });
                  if (!ot.ok) throw new Error(ot.message || "Could not send the recording.");
                  return;
                }
                Fe("working");
                let wt;
                try {
                  wt = await Ou(te, {
                    modelId: O,
                    audioBlob: Ye
                  });
                } catch (mt) {
                  const ot = To(mt);
                  throw console.warn("anx.chat.dictation transcribe failed", ot), new Wt(Fu(mt));
                }
                if (!((vt = wt.text) != null && vt.trim())) throw new Wt("no-transcript");
                Ge(wt.text);
              }
            };
          }
        }
        const I = at.current;
        if (I && Te.current) {
          const G = Te.current;
          Te.current = null, await G.finish(I === "commit"), Fe("idle");
        }
      } catch (I) {
        Te.current = null, Fe("idle");
        const G = To(I) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", G), Ie(G);
      }
    }
  }, [
    Ge,
    e,
    te,
    r,
    n,
    E,
    se,
    z,
    C,
    p,
    q,
    O
  ]), de = re(async (I) => {
    const G = Te.current;
    if (Te.current = null, !G) {
      at.current = I ? "commit" : "cancel", Fe("idle");
      return;
    }
    Fe(I ? "working" : "idle");
    try {
      await G.finish(I);
    } catch (X) {
      const ve = X instanceof Error ? X.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", ve), Ie(ve);
    } finally {
      Fe("idle");
    }
  }, []), ie = (I) => {
    if (I.button === 0) {
      I.preventDefault();
      try {
        I.currentTarget.setPointerCapture(I.pointerId);
      } catch {
      }
      K();
    }
  }, Me = (I) => {
    if (De !== "recording" && De !== "cancel") return;
    const G = I.currentTarget.getBoundingClientRect(), X = wo(G, I.clientX, I.clientY);
    Fe(X ? "cancel" : "recording");
  }, ge = (I) => {
    const G = I.currentTarget.getBoundingClientRect(), X = wo(G, I.clientX, I.clientY);
    de(Kh({ leftTarget: X }) === "commit");
  }, je = Yi(e), [we, He] = w(!1), [Ot, yt] = w(!1), me = ef(je.calls, e.getVoiceSurface()), oe = ko(t, r);
  Vt.current = {
    agentId: (oe == null ? void 0 : oe.agentId) ?? r ?? null,
    virtualEmployeeId: (oe == null ? void 0 : oe.virtualEmployeeId) ?? null
  };
  const tt = V(B);
  tt.current = B;
  const Et = hl({
    conversationId: n ?? null,
    agentId: (oe == null ? void 0 : oe.agentId) ?? r ?? null,
    createController: (I) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const G = Vt.current, X = tt.current;
      return e.createSpeakTurn({
        agentId: I,
        virtualAgentId: (G == null ? void 0 : G.virtualEmployeeId) ?? null,
        fallbackModelId: (X == null ? void 0 : X.modelId) ?? null,
        fallbackVoiceId: (X == null ? void 0 : X.voiceId) ?? null,
        fallbackVoiceSampleRef: (X == null ? void 0 : X.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (X == null ? void 0 : X.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => Ue.current,
    turns: je.turns,
    streaming: !!a,
    autoVoice: S,
    enabled: k,
    idleTimeoutMs: T,
    chunkingConfig: b
  });
  ht.current = Et;
  const F = re(
    async (I) => {
      if (He(!1), !he) return;
      const G = ko(t, r);
      if (!G) {
        const X = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), Ie(X);
        return;
      }
      Ie(null);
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
      } catch (X) {
        const ve = X instanceof Error ? X.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: I, message: ve }), Ie(ve);
      }
    },
    [he, e, r, t, n]
  ), ee = re(async () => {
    He(!1);
    const I = me.agentId, G = me.callSid;
    if (!(!I || !G)) {
      Ie(null);
      try {
        await e.endCall({ agentId: I, callSid: G });
      } catch (X) {
        const ve = X instanceof Error ? X.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: ve }), Ie(ve);
      }
    }
  }, [me.agentId, me.callSid, e]), At = {
    attachments: {
      pending: Le.map((I, G) => ({ name: Xh(I, G) })),
      pick: () => {
        var I;
        return (I = rt.current) == null ? void 0 : I.click();
      },
      remove: (I) => ue((G) => G.filter((X, ve) => ve !== I))
    },
    dictation: {
      phase: De,
      note: se,
      onPointerDown: ie,
      onPointerMove: Me,
      onPointerUp: ge,
      onPointerCancel: () => void de(!1)
    },
    call: {
      supported: !!(he && oe),
      active: me.active,
      status: me.status,
      toMasked: me.toMasked,
      dialIn: me.dialIn,
      start: F,
      end: ee
    },
    error: Ne || me.error
  }, Kt = d > 0 ? /* @__PURE__ */ u("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ s("span", { children: c || `${d} queued message${d > 1 ? "s" : ""}` }),
    /* @__PURE__ */ u("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => f == null ? void 0 : f(), children: "Retry" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => y == null ? void 0 : y(), children: "Cancel" })
    ] })
  ] }) : null, st = /* @__PURE__ */ s(
    "input",
    {
      ref: rt,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (I) => void We(I.target.files)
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
          text: ce,
          setText: Ce,
          send: ft,
          streaming: a,
          controls: At
        }
      ),
      st
    ] });
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
    Kt,
    Le.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: Le.map((I, G) => {
      const X = I.filename || "attachment", ve = I.kind === "entity" ? I.previewUrl || I.url || I.downloadUrl || null : I.kind === "inline" ? `data:${I.mimeType};base64,${I.dataBase64}` : null;
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => Z == null ? void 0 : Z({
            id: I.kind === "entity" ? I.ref : `pending-${G}`,
            name: X,
            mimeType: "mimeType" in I ? I.mimeType : null,
            url: ve
          }),
          children: X
        },
        G
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__composer-wrap", children: [
      St.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__mention-menu", role: "listbox", children: St.map((I) => /* @__PURE__ */ u(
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
            ref: qe,
            className: "nexus-chat__input",
            value: ce,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (I) => {
              Ce(I.target.value), Dt(I.target.value);
            },
            onKeyDown: (I) => {
              I.key === "Enter" && !I.shiftKey && (I.preventDefault(), ft(I.metaKey || I.ctrlKey));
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
                  return (I = rt.current) == null ? void 0 : I.click();
                },
                "aria-label": "Attach files",
                title: "Attach files",
                children: /* @__PURE__ */ s(uf, {})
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
                onPointerDown: ie,
                onPointerMove: Me,
                onPointerUp: ge,
                onPointerCancel: () => void de(!1),
                onContextMenu: (I) => I.preventDefault(),
                children: /* @__PURE__ */ s(sl, {})
              }
            ) : null,
            he ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${me.active ? " is-on" : ""}`,
                "aria-label": me.active ? "End call" : "Call",
                title: me.active ? "End call" : "Call",
                "aria-expanded": we,
                disabled: !At.call.supported && !me.active,
                onClick: () => {
                  if (me.active) {
                    ee();
                    return;
                  }
                  He((I) => !I);
                },
                children: /* @__PURE__ */ s(ol, {})
              }
            ) : null,
            j ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${S ? " is-on" : ""}${Et.speaking ? " is-speaking" : ""}${S && Et.standby ? " is-standby" : ""}`,
                "aria-pressed": S ? "true" : "false",
                "aria-label": `Auto voice: ${S ? "on" : "off"}`,
                title: S ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  S && Et.cancel(), A == null || A();
                },
                children: [
                  /* @__PURE__ */ s(Aa, {}),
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
                onClick: () => yt(!0),
                children: /* @__PURE__ */ s(il, {})
              }
            ) : null,
            D ? /* @__PURE__ */ u(dt, { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
                  "aria-label": "Decrease chat text size",
                  title: "Decrease chat text size",
                  onClick: () => D(Math.max(-2, L - 1)),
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
                  onClick: () => D(Math.min(3, L + 1)),
                  children: "+A"
                }
              )
            ] }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__composer-bar-right", children: [
            M && M.length && x ? /* @__PURE__ */ s(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: p ?? "",
                onChange: (I) => x(I.target.value),
                children: M.map((I) => /* @__PURE__ */ s("option", { value: I, children: kr(I) }, I))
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
                  Ie(null), e.cancelConversation({ conversationId: n }).catch((I) => Ie(I instanceof Error ? I.message : String(I)));
                },
                children: /* @__PURE__ */ s(hf, {})
              }
            ) : null,
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": a ? "Queue message" : "Send message",
                title: a ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !ce.trim() && !Le.length,
                onClick: () => void ft(),
                children: a ? /* @__PURE__ */ s(df, {}) : /* @__PURE__ */ s(So, {})
              }
            ),
            a && (ce.trim() || Le.length) ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void ft(!0),
                children: /* @__PURE__ */ s(So, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (Rt = me.dialIn) != null && Rt.phone || (Pt = me.dialIn) != null && Pt.accessCode ? /* @__PURE__ */ u("div", { className: "nexus-chat__call-detail", role: "status", children: [
        me.dialIn.phone ? `Dial ${me.dialIn.phone}` : "Dial in",
        me.dialIn.accessCode ? ` · code ${me.dialIn.accessCode}` : ""
      ] }) : null,
      me.active && me.toMasked ? /* @__PURE__ */ s("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${me.toMasked}` }) : null,
      we && he ? /* @__PURE__ */ u("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void F("browser"), children: "Browser call" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void F("phone"), children: "Call my phone" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void F("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    Ne || me.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: Ne || me.error }) : null,
    /* @__PURE__ */ s(
      fl,
      {
        open: Ot,
        onClose: () => yt(!1),
        client: te ?? null,
        agentId: (oe == null ? void 0 : oe.agentId) ?? r ?? null,
        virtualAgentId: (oe == null ? void 0 : oe.virtualEmployeeId) ?? null,
        agentName: ((pe = t.find((I) => I.id === r)) == null ? void 0 : pe.name) ?? null,
        fallbackModelId: (B == null ? void 0 : B.modelId) ?? null,
        fallbackVoiceId: (B == null ? void 0 : B.voiceId) ?? null,
        fallbackVoiceSampleRef: (B == null ? void 0 : B.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (B == null ? void 0 : B.voiceSampleTranscript) ?? null
      }
    ),
    st
  ] });
}
var Dn = {}, kf = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, ml = {}, It = {};
let Ka;
const Nf = [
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
It.getSymbolSize = function(t) {
  if (!t) throw new Error('"version" cannot be null or undefined');
  if (t < 1 || t > 40) throw new Error('"version" should be in range from 1 to 40');
  return t * 4 + 17;
};
It.getSymbolTotalCodewords = function(t) {
  return Nf[t];
};
It.getBCHDigit = function(e) {
  let t = 0;
  for (; e !== 0; )
    t++, e >>>= 1;
  return t;
};
It.setToSJISFunction = function(t) {
  if (typeof t != "function")
    throw new Error('"toSJISFunc" is not a valid function.');
  Ka = t;
};
It.isKanjiModeEnabled = function() {
  return typeof Ka < "u";
};
It.toSJIS = function(t) {
  return Ka(t);
};
var Or = {};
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
})(Or);
function pl() {
  this.buffer = [], this.length = 0;
}
pl.prototype = {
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
var Sf = pl;
function On(e) {
  if (!e || e < 1)
    throw new Error("BitMatrix size must be defined and greater than 0");
  this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e);
}
On.prototype.set = function(e, t, n, r) {
  const a = e * this.size + t;
  this.data[a] = n, r && (this.reservedBit[a] = !0);
};
On.prototype.get = function(e, t) {
  return this.data[e * this.size + t];
};
On.prototype.xor = function(e, t, n) {
  this.data[e * this.size + t] ^= n;
};
On.prototype.isReserved = function(e, t) {
  return this.reservedBit[e * this.size + t];
};
var Af = On, gl = {};
(function(e) {
  const t = It.getSymbolSize;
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
})(gl);
var yl = {};
const Tf = It.getSymbolSize, Eo = 7;
yl.getPositions = function(t) {
  const n = Tf(t);
  return [
    // top-left
    [0, 0],
    // top-right
    [n - Eo, 0],
    // bottom-left
    [0, n - Eo]
  ];
};
var vl = {};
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
})(vl);
var Fr = {};
const en = Or, _r = [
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
], xr = [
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
Fr.getBlocksCount = function(t, n) {
  switch (n) {
    case en.L:
      return _r[(t - 1) * 4 + 0];
    case en.M:
      return _r[(t - 1) * 4 + 1];
    case en.Q:
      return _r[(t - 1) * 4 + 2];
    case en.H:
      return _r[(t - 1) * 4 + 3];
    default:
      return;
  }
};
Fr.getTotalCodewordsCount = function(t, n) {
  switch (n) {
    case en.L:
      return xr[(t - 1) * 4 + 0];
    case en.M:
      return xr[(t - 1) * 4 + 1];
    case en.Q:
      return xr[(t - 1) * 4 + 2];
    case en.H:
      return xr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
var bl = {}, jr = {};
const $n = new Uint8Array(512), Mr = new Uint8Array(256);
(function() {
  let t = 1;
  for (let n = 0; n < 255; n++)
    $n[n] = t, Mr[t] = n, t <<= 1, t & 256 && (t ^= 285);
  for (let n = 255; n < 512; n++)
    $n[n] = $n[n - 255];
})();
jr.log = function(t) {
  if (t < 1) throw new Error("log(" + t + ")");
  return Mr[t];
};
jr.exp = function(t) {
  return $n[t];
};
jr.mul = function(t, n) {
  return t === 0 || n === 0 ? 0 : $n[Mr[t] + Mr[n]];
};
(function(e) {
  const t = jr;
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
const _l = bl;
function Ga(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
Ga.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = _l.generateECPolynomial(this.degree);
};
Ga.prototype.encode = function(t) {
  if (!this.genPoly)
    throw new Error("Encoder not initialized");
  const n = new Uint8Array(t.length + this.degree);
  n.set(t);
  const r = _l.mod(n, this.genPoly), a = this.degree - r.length;
  if (a > 0) {
    const o = new Uint8Array(this.degree);
    return o.set(r, a), o;
  }
  return r;
};
var Mf = Ga, xl = {}, nn = {}, Ya = {};
Ya.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var Bt = {};
const Il = "[0-9]+", Ef = "[A-Z $%*+\\-./:]+";
let Bn = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
Bn = Bn.replace(/u/g, "\\u");
const Rf = "(?:(?![A-Z0-9 $%*+\\-./:]|" + Bn + `)(?:.|[\r
]))+`;
Bt.KANJI = new RegExp(Bn, "g");
Bt.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
Bt.BYTE = new RegExp(Rf, "g");
Bt.NUMERIC = new RegExp(Il, "g");
Bt.ALPHANUMERIC = new RegExp(Ef, "g");
const Pf = new RegExp("^" + Bn + "$"), Lf = new RegExp("^" + Il + "$"), Uf = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
Bt.testKanji = function(t) {
  return Pf.test(t);
};
Bt.testNumeric = function(t) {
  return Lf.test(t);
};
Bt.testAlphanumeric = function(t) {
  return Uf.test(t);
};
(function(e) {
  const t = Ya, n = Bt;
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
  const t = It, n = Fr, r = Or, a = nn, o = Ya, i = 7973, l = t.getBCHDigit(i);
  function c(y, N, v) {
    for (let g = 1; g <= 40; g++)
      if (N <= e.getCapacity(g, v, y))
        return g;
  }
  function d(y, N) {
    return a.getCharCountIndicator(y, N) + 4;
  }
  function m(y, N) {
    let v = 0;
    return y.forEach(function(g) {
      const C = d(g.mode, N);
      v += C + g.getBitsLength();
    }), v;
  }
  function f(y, N) {
    for (let v = 1; v <= 40; v++)
      if (m(y, v) <= e.getCapacity(v, N, a.MIXED))
        return v;
  }
  e.from = function(N, v) {
    return o.isValid(N) ? parseInt(N, 10) : v;
  }, e.getCapacity = function(N, v, g) {
    if (!o.isValid(N))
      throw new Error("Invalid QR Code version");
    typeof g > "u" && (g = a.BYTE);
    const C = t.getSymbolTotalCodewords(N), p = n.getTotalCodewordsCount(N, v), M = (C - p) * 8;
    if (g === a.MIXED) return M;
    const x = M - d(g, N);
    switch (g) {
      case a.NUMERIC:
        return Math.floor(x / 10 * 3);
      case a.ALPHANUMERIC:
        return Math.floor(x / 11 * 2);
      case a.KANJI:
        return Math.floor(x / 13);
      case a.BYTE:
      default:
        return Math.floor(x / 8);
    }
  }, e.getBestVersionForData = function(N, v) {
    let g;
    const C = r.from(v, r.M);
    if (Array.isArray(N)) {
      if (N.length > 1)
        return f(N, C);
      if (N.length === 0)
        return 1;
      g = N[0];
    } else
      g = N;
    return c(g.mode, g.getLength(), C);
  }, e.getEncodedBits = function(N) {
    if (!o.isValid(N) || N < 7)
      throw new Error("Invalid QR Code version");
    let v = N << 12;
    for (; t.getBCHDigit(v) - l >= 0; )
      v ^= i << t.getBCHDigit(v) - l;
    return N << 12 | v;
  };
})(xl);
var Cl = {};
const Ta = It, wl = 1335, $f = 21522, Ro = Ta.getBCHDigit(wl);
Cl.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; Ta.getBCHDigit(a) - Ro >= 0; )
    a ^= wl << Ta.getBCHDigit(a) - Ro;
  return (r << 10 | a) ^ $f;
};
var kl = {};
const Bf = nn;
function yn(e) {
  this.mode = Bf.NUMERIC, this.data = e.toString();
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
var Df = yn;
const Of = nn, da = [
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
  this.mode = Of.ALPHANUMERIC, this.data = e;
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
    let r = da.indexOf(this.data[n]) * 45;
    r += da.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(da.indexOf(this.data[n]), 6);
};
var Ff = vn;
const jf = nn;
function bn(e) {
  this.mode = jf.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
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
var qf = bn;
const Hf = nn, Wf = It;
function _n(e) {
  this.mode = Hf.KANJI, this.data = e;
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
    let n = Wf.toSJIS(this.data[t]);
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
var zf = _n, Nl = { exports: {} };
(function(e) {
  var t = {
    single_source_shortest_paths: function(n, r, a) {
      var o = {}, i = {};
      i[r] = 0;
      var l = t.PriorityQueue.make();
      l.push(r, 0);
      for (var c, d, m, f, y, N, v, g, C; !l.empty(); ) {
        c = l.pop(), d = c.value, f = c.cost, y = n[d] || {};
        for (m in y)
          y.hasOwnProperty(m) && (N = y[m], v = f + N, g = i[m], C = typeof i[m] > "u", (C || g > v) && (i[m] = v, l.push(m, v), o[m] = d));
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
})(Nl);
var Vf = Nl.exports;
(function(e) {
  const t = nn, n = Df, r = Ff, a = qf, o = zf, i = Bt, l = It, c = Vf;
  function d(p) {
    return unescape(encodeURIComponent(p)).length;
  }
  function m(p, M, x) {
    const S = [];
    let A;
    for (; (A = p.exec(x)) !== null; )
      S.push({
        data: A[0],
        index: A.index,
        mode: M,
        length: A[0].length
      });
    return S;
  }
  function f(p) {
    const M = m(i.NUMERIC, t.NUMERIC, p), x = m(i.ALPHANUMERIC, t.ALPHANUMERIC, p);
    let S, A;
    return l.isKanjiModeEnabled() ? (S = m(i.BYTE, t.BYTE, p), A = m(i.KANJI, t.KANJI, p)) : (S = m(i.BYTE_KANJI, t.BYTE, p), A = []), M.concat(x, S, A).sort(function(j, T) {
      return j.index - T.index;
    }).map(function(j) {
      return {
        data: j.data,
        mode: j.mode,
        length: j.length
      };
    });
  }
  function y(p, M) {
    switch (M) {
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
    return p.reduce(function(M, x) {
      const S = M.length - 1 >= 0 ? M[M.length - 1] : null;
      return S && S.mode === x.mode ? (M[M.length - 1].data += x.data, M) : (M.push(x), M);
    }, []);
  }
  function v(p) {
    const M = [];
    for (let x = 0; x < p.length; x++) {
      const S = p[x];
      switch (S.mode) {
        case t.NUMERIC:
          M.push([
            S,
            { data: S.data, mode: t.ALPHANUMERIC, length: S.length },
            { data: S.data, mode: t.BYTE, length: S.length }
          ]);
          break;
        case t.ALPHANUMERIC:
          M.push([
            S,
            { data: S.data, mode: t.BYTE, length: S.length }
          ]);
          break;
        case t.KANJI:
          M.push([
            S,
            { data: S.data, mode: t.BYTE, length: d(S.data) }
          ]);
          break;
        case t.BYTE:
          M.push([
            { data: S.data, mode: t.BYTE, length: d(S.data) }
          ]);
      }
    }
    return M;
  }
  function g(p, M) {
    const x = {}, S = { start: {} };
    let A = ["start"];
    for (let k = 0; k < p.length; k++) {
      const j = p[k], T = [];
      for (let B = 0; B < j.length; B++) {
        const b = j[B], R = "" + k + B;
        T.push(R), x[R] = { node: b, lastCount: 0 }, S[R] = {};
        for (let L = 0; L < A.length; L++) {
          const D = A[L];
          x[D] && x[D].node.mode === b.mode ? (S[D][R] = y(x[D].lastCount + b.length, b.mode) - y(x[D].lastCount, b.mode), x[D].lastCount += b.length) : (x[D] && (x[D].lastCount = b.length), S[D][R] = y(b.length, b.mode) + 4 + t.getCharCountIndicator(b.mode, M));
        }
      }
      A = T;
    }
    for (let k = 0; k < A.length; k++)
      S[A[k]].end = 0;
    return { map: S, table: x };
  }
  function C(p, M) {
    let x;
    const S = t.getBestModeForData(p);
    if (x = t.from(M, S), x !== t.BYTE && x.bit < S.bit)
      throw new Error('"' + p + '" cannot be encoded with mode ' + t.toString(x) + `.
 Suggested mode is: ` + t.toString(S));
    switch (x === t.KANJI && !l.isKanjiModeEnabled() && (x = t.BYTE), x) {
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
  e.fromArray = function(M) {
    return M.reduce(function(x, S) {
      return typeof S == "string" ? x.push(C(S, null)) : S.data && x.push(C(S.data, S.mode)), x;
    }, []);
  }, e.fromString = function(M, x) {
    const S = f(M, l.isKanjiModeEnabled()), A = v(S), k = g(A, x), j = c.find_path(k.map, "start", "end"), T = [];
    for (let B = 1; B < j.length - 1; B++)
      T.push(k.table[j[B]].node);
    return e.fromArray(N(T));
  }, e.rawSplit = function(M) {
    return e.fromArray(
      f(M, l.isKanjiModeEnabled())
    );
  };
})(kl);
const qr = It, ha = Or, Kf = Sf, Gf = Af, Yf = gl, Jf = yl, Ma = vl, Ea = Fr, Xf = Mf, Er = xl, Qf = Cl, Zf = nn, fa = kl;
function em(e, t) {
  const n = e.size, r = Jf.getPositions(t);
  for (let a = 0; a < r.length; a++) {
    const o = r[a][0], i = r[a][1];
    for (let l = -1; l <= 7; l++)
      if (!(o + l <= -1 || n <= o + l))
        for (let c = -1; c <= 7; c++)
          i + c <= -1 || n <= i + c || (l >= 0 && l <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && c >= 2 && c <= 4 ? e.set(o + l, i + c, !0, !0) : e.set(o + l, i + c, !1, !0));
  }
}
function tm(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function nm(e, t) {
  const n = Yf.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const a = n[r][0], o = n[r][1];
    for (let i = -2; i <= 2; i++)
      for (let l = -2; l <= 2; l++)
        i === -2 || i === 2 || l === -2 || l === 2 || i === 0 && l === 0 ? e.set(a + i, o + l, !0, !0) : e.set(a + i, o + l, !1, !0);
  }
}
function rm(e, t) {
  const n = e.size, r = Er.getEncodedBits(t);
  let a, o, i;
  for (let l = 0; l < 18; l++)
    a = Math.floor(l / 3), o = l % 3 + n - 8 - 3, i = (r >> l & 1) === 1, e.set(a, o, i, !0), e.set(o, a, i, !0);
}
function ma(e, t, n) {
  const r = e.size, a = Qf.getEncodedBits(t, n);
  let o, i;
  for (o = 0; o < 15; o++)
    i = (a >> o & 1) === 1, o < 6 ? e.set(o, 8, i, !0) : o < 8 ? e.set(o + 1, 8, i, !0) : e.set(r - 15 + o, 8, i, !0), o < 8 ? e.set(8, r - o - 1, i, !0) : o < 9 ? e.set(8, 15 - o - 1 + 1, i, !0) : e.set(8, 15 - o - 1, i, !0);
  e.set(r - 8, 8, 1, !0);
}
function am(e, t) {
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
function sm(e, t, n) {
  const r = new Kf();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), Zf.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const a = qr.getSymbolTotalCodewords(e), o = Ea.getTotalCodewordsCount(e, t), i = (a - o) * 8;
  for (r.getLengthInBits() + 4 <= i && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const l = (i - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return om(r, e, t);
}
function om(e, t, n) {
  const r = qr.getSymbolTotalCodewords(t), a = Ea.getTotalCodewordsCount(t, n), o = r - a, i = Ea.getBlocksCount(t, n), l = r % i, c = i - l, d = Math.floor(r / i), m = Math.floor(o / i), f = m + 1, y = d - m, N = new Xf(y);
  let v = 0;
  const g = new Array(i), C = new Array(i);
  let p = 0;
  const M = new Uint8Array(e.buffer);
  for (let j = 0; j < i; j++) {
    const T = j < c ? m : f;
    g[j] = M.slice(v, v + T), C[j] = N.encode(g[j]), v += T, p = Math.max(p, T);
  }
  const x = new Uint8Array(r);
  let S = 0, A, k;
  for (A = 0; A < p; A++)
    for (k = 0; k < i; k++)
      A < g[k].length && (x[S++] = g[k][A]);
  for (A = 0; A < y; A++)
    for (k = 0; k < i; k++)
      x[S++] = C[k][A];
  return x;
}
function im(e, t, n, r) {
  let a;
  if (Array.isArray(e))
    a = fa.fromArray(e);
  else if (typeof e == "string") {
    let d = t;
    if (!d) {
      const m = fa.rawSplit(e);
      d = Er.getBestVersionForData(m, n);
    }
    a = fa.fromString(e, d || 40);
  } else
    throw new Error("Invalid data");
  const o = Er.getBestVersionForData(a, n);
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
  const i = sm(t, n, a), l = qr.getSymbolSize(t), c = new Gf(l);
  return em(c, t), tm(c), nm(c, t), ma(c, n, 0), t >= 7 && rm(c, t), am(c, i), isNaN(r) && (r = Ma.getBestMask(
    c,
    ma.bind(null, c, n)
  )), Ma.applyMask(r, c), ma(c, n, r), {
    modules: c,
    version: t,
    errorCorrectionLevel: n,
    maskPattern: r,
    segments: a
  };
}
ml.create = function(t, n) {
  if (typeof t > "u" || t === "")
    throw new Error("No input text");
  let r = ha.M, a, o;
  return typeof n < "u" && (r = ha.from(n.errorCorrectionLevel, ha.M), a = Er.from(n.version), o = Ma.from(n.maskPattern), n.toSJISFunc && qr.setToSJISFunction(n.toSJISFunc)), im(t, a, r, o);
};
var Sl = {}, Ja = {};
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
        let v = (y * d + N) * 4, g = o.color.light;
        if (y >= m && N >= m && y < d - m && N < d - m) {
          const C = Math.floor((y - m) / c), p = Math.floor((N - m) / c);
          g = f[l[C * i + p] ? 1 : 0];
        }
        r[v++] = g.r, r[v++] = g.g, r[v++] = g.b, r[v] = g.a;
      }
  };
})(Ja);
(function(e) {
  const t = Ja;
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
})(Sl);
var Al = {};
const lm = Ja;
function Po(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function pa(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function cm(e, t, n) {
  let r = "", a = 0, o = !1, i = 0;
  for (let l = 0; l < e.length; l++) {
    const c = Math.floor(l % t), d = Math.floor(l / t);
    !c && !o && (o = !0), e[l] ? (i++, l > 0 && c > 0 && e[l - 1] || (r += o ? pa("M", c + n, 0.5 + d + n) : pa("m", a, 0), a = 0, o = !1), c + 1 < t && e[l + 1] || (r += pa("h", i), i = 0)) : a++;
  }
  return r;
}
Al.render = function(t, n, r) {
  const a = lm.getOptions(n), o = t.modules.size, i = t.modules.data, l = o + a.margin * 2, c = a.color.light.a ? "<path " + Po(a.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", d = "<path " + Po(a.color.dark, "stroke") + ' d="' + cm(i, o, a.margin) + '"/>', m = 'viewBox="0 0 ' + l + " " + l + '"', y = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + m + ' shape-rendering="crispEdges">' + c + d + `</svg>
`;
  return typeof r == "function" && r(null, y), y;
};
const um = kf, Ra = ml, Tl = Sl, dm = Al;
function Xa(e, t, n, r, a) {
  const o = [].slice.call(arguments, 1), i = o.length, l = typeof o[i - 1] == "function";
  if (!l && !um())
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
        const m = Ra.create(n, r);
        c(e(m, t, r));
      } catch (m) {
        d(m);
      }
    });
  }
  try {
    const c = Ra.create(n, r);
    a(null, e(c, t, r));
  } catch (c) {
    a(c);
  }
}
Dn.create = Ra.create;
Dn.toCanvas = Xa.bind(null, Tl.render);
Dn.toDataURL = Xa.bind(null, Tl.renderToDataURL);
Dn.toString = Xa.bind(null, function(e, t, n) {
  return dm.render(e, n);
});
function hm({ presentation: e }) {
  const [t, n] = w(""), r = e.kind === "qr" ? e.url : "";
  return W(() => {
    let a = !1;
    if (n(""), !!r)
      return Dn.toDataURL(r, { margin: 1, width: 240, errorCorrectionLevel: "M" }).then((o) => {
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
function Lo({
  gate: e,
  currencyExponent: t = 2,
  busy: n = !1,
  onSelectFunding: r,
  onRenew: a,
  onByok: o,
  surface: i = "browser"
}) {
  const l = qu(e, t), [c, d] = w(""), m = Hu({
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
    /* @__PURE__ */ s(hm, { presentation: m })
  ] });
}
function ga(e) {
  return e && typeof e == "object" ? e : null;
}
function fm(e, t) {
  if (Array.isArray(e)) return e;
  const n = ga(e);
  if (!n) return [];
  for (const a of t)
    if (Array.isArray(n[a])) return n[a];
  const r = ga(n.data) || ga(n.responseObject);
  if (!r) return [];
  for (const a of t)
    if (Array.isArray(r[a])) return r[a];
  return [];
}
function mm(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function pm(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function et(e, t) {
  for (const n of t) {
    const r = e[n];
    if (typeof r == "string" && r.trim()) return r.trim();
  }
  return "";
}
function gm(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const Jy = Wu, ym = Ku;
function Ml(e) {
  return qi(e);
}
function vm(e, t) {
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
function fn(e) {
  var n;
  const t = e.trim().split(/\s+/).filter(Boolean);
  return t.length >= 2 ? (t[0][0] + t[1][0]).toUpperCase() : ((n = t[0]) == null ? void 0 : n.slice(0, 2).toUpperCase()) || "?";
}
function El(e, t) {
  const n = et(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = mm(e), a = Ml(e), o = et(e, ["parentConversationId"]) || null, i = et(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: Vu(e.ownerAttribution),
    orgId: et(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: et(e, ["roomId"]) || null,
    contactId: et(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: et(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: et(e, ["agentId"]) || null,
    title: a,
    summary: vm(e, a),
    messageCount: ya(e, ["messageCount"]),
    avatarUrl: Tm(e),
    avatarName: et(e, ["agentName"]) || ym(e) || a,
    agentName: et(e, ["agentName"]) || null,
    kind: r,
    scope: et(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: gm(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: ya(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: ya(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: o,
    conversationRole: i === "primary" || i === "subagent" || i === "agent_run" || i === "notifications" ? i : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: bm(e.assetPresence),
    lastModelId: et(e, ["lastModelId"]) || null,
    lastPreferredHostingType: et(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: et(e, ["lastReasoningEffort"]) || null
  };
}
function ya(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function bm(e) {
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
function _m(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function xm(e) {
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
function Im(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function xn(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function Cm(e, t, n = {}) {
  return t.filter(
    (a) => xn(a) && a.parentConversationId === e.conversationId
  ).filter((a) => a.streaming || a.id === n.activeRowId ? !0 : n.parentFocused ? !1 : a.unreadCount > 0).sort((a, o) => Number(o.streaming) - Number(a.streaming) || o.updatedAt - a.updatedAt);
}
function wm(e) {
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
function km(e, t = {}) {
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
function Pa(e, t) {
  return zu({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function Nm(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function Sm(e, t) {
  const n = t == null ? void 0 : t[e.key];
  return n === "expired" || n === "error" ? n : e.expired ? "expired" : e.status === "error" ? "error" : e.status === "expired" ? "expired" : "ok";
}
function Rl(e) {
  return e === "expired" || e === "error";
}
function Pl(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => [r.virtualEmployeeId, r.agentId, r.contactId].map((o) => (o || "").trim()).filter(Boolean).includes(n)) : [];
}
function Am(e, t) {
  const n = [e.contactId, e.virtualEmployeeId, e.agentId].map((r) => (r || "").trim()).filter(Boolean);
  for (const r of n) {
    const a = t(r), o = a != null && a.id ? String(a.id).trim() : "";
    if (o) return o;
  }
  return n[0];
}
function va(e, t) {
  const n = e[t];
  return n && typeof n == "object" && !Array.isArray(n) ? n : null;
}
function Tm(e) {
  const t = et(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = va(e, "agent") || va(e, "virtualEmployee") || va(e, "contact");
  return n && et(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
}
function Ll(e, t) {
  return e.map((n) => {
    const r = t.find((l) => {
      const c = [l.id, l.virtualEmployeeId, l.agentId].map((m) => (m || "").trim()).filter(Boolean);
      return [n.contactId, n.virtualEmployeeId, n.agentId].map((m) => (m || "").trim()).filter(Boolean).some((m) => c.includes(m));
    }), a = typeof (r == null ? void 0 : r.avatarUrl) == "string" ? r.avatarUrl.trim() : "", o = typeof n.avatarUrl == "string" ? n.avatarUrl.trim() : "", i = a || o || null;
    return i === n.avatarUrl ? n : { ...n, avatarUrl: i };
  });
}
function Ul(e) {
  return [...e].sort((t, n) => n.updatedAt - t.updatedAt || t.title.localeCompare(n.title));
}
const Mm = "__single__";
function Em(e, t = [], n = {}) {
  const r = [];
  for (const a of e) {
    const o = El(a, {
      key: Mm,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    o && r.push(o);
  }
  return Ul(Ll(r, t));
}
function Rm({ contact: e, chat: t, client: n, onClose: r }) {
  var m, f, y;
  const [a, o] = w([]), [i, l] = w(!1);
  if (W(() => {
    e && (async () => {
      try {
        if (typeof t.history == "function") {
          const C = await t.history(e, { includeArchived: !0 });
          o(
            C.map((p) => ({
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
        }), v = N && typeof N == "object" && "data" in N ? N.data : N, g = Array.isArray(v == null ? void 0 : v.items) ? v.items : Array.isArray(v == null ? void 0 : v.conversations) ? v.conversations : [];
        o(g);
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
              n ? Gi(n, t, N.conversationId).then(r) : t.listMessages(N.conversationId).then((v) => {
                t.rehydrateTurns(
                  v.map((g) => ({
                    id: g.id,
                    role: String(g.role || "assistant"),
                    content: String(g.content ?? g.text ?? "")
                  })),
                  { conversationId: N.conversationId, detachStream: !0 }
                ), r();
              });
            },
            children: [
              "Open ",
              Ml(N),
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
function Nr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function $l(e) {
  if (!e) return null;
  const t = e.embodiment;
  if (Nr(t)) return t;
  if (t === null) return null;
  const n = e.settings;
  return Nr(n) && Nr(n.embodiment) ? n.embodiment : null;
}
function Pm(e) {
  if (Nr(e))
    return typeof e.lipSyncEnabled == "boolean" ? e.lipSyncEnabled : void 0;
}
function Bl(e, t = "owner") {
  const n = e == null ? void 0 : e.embodimentFace;
  return n === "public" || n === "owner" ? n : t;
}
function Dl(e, t, n = {}) {
  if (!e || !t || !t.trim()) return !1;
  const r = n.enabled !== !1;
  return e.playEmbodimentInlineTags ? (e.playEmbodimentInlineTags(t, { enabled: r, source: "chat", face: n.face }), !0) : e.playInlineTags ? (e.playInlineTags(t, { enabled: r, source: "chat" }), !0) : !1;
}
function Uo(e, t, n = {}) {
  return e != null && e.playEmbodimentRoutine ? (e.playEmbodimentRoutine(t, { source: "session", face: n.face }), !0) : !1;
}
function $o(e, t) {
  if (!(e != null && e.setMood)) return !1;
  const n = typeof t == "string" ? t.trim() : "";
  return n ? (e.setMood(n, "agent", "emotion"), !0) : !1;
}
function Lm(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, a = t.now ?? (() => Date.now());
  let o = null, i, l = null, c = Number.NEGATIVE_INFINITY;
  const d = (m) => {
    $o(e, m), o = m;
  };
  return (m) => {
    var v, g, C;
    if (!e || !m) return;
    const f = typeof m.presenceMood == "string" ? m.presenceMood.trim() : "";
    f && f !== o && d(f);
    const y = m.lastReactionBeat;
    y != null && y.cue && (l == null || y.seq > l) && (Dl(e, y.cue, { face: n, enabled: !0 }), l = y.seq, y.mood && y.mood !== o && d(y.mood), (v = t.onBeatPlayed) == null || v.call(t, y.seq));
    const N = m.phase;
    if (N !== i) {
      if (N === "listening") {
        const p = a();
        p - c >= r && (c = p, (g = e.playEmbodimentRoutine) == null || g.call(e, "onListen", { source: "companion", face: n }));
      } else if (N === "thinking")
        (C = e.playEmbodimentRoutine) == null || C.call(e, "onThink", { source: "companion", face: n });
      else if (i === "thinking" || i === "speaking") {
        const p = f || (m.defaultMood ?? "");
        p && ($o(e, p), o = p);
      }
      i = N;
    }
  };
}
function Um(e, t) {
  const n = [];
  return e.forEach((r, a) => {
    if (r.role !== "assistant") return;
    const o = typeof r.text == "string" ? r.text : "";
    if (!o.trim()) return;
    const i = r.id != null ? String(r.id) : `idx:${a}:${o.length}`;
    t.has(i) || (t.add(i), n.push({ key: i, text: o }));
  }), n;
}
const Ol = "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm";
function $m(e, t) {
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
  }, r = $l(e);
  return {
    vrmUrl: n.vrmUrl || Ol,
    gestureManifestUrl: n.gestureManifestUrl || void 0,
    mood: n.mood || "neutral",
    clothes: n.clothes,
    lipSyncEnabled: n.lipSyncEnabled !== !1,
    embodiment: r ?? n.embodiment ?? null,
    validationStatus: n.validationStatus ?? e.vrmValidationStatus ?? null
  };
}
function Bm({
  presence: e,
  playbackStream: t,
  audioContext: n,
  className: r,
  style: a,
  sceneMode: o = !1,
  theme: i,
  onHostReady: l
}) {
  var S;
  const [c, d] = w(null), [m, f] = w(null), [y, N] = w(null), v = l, g = re(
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
    ).then((k) => {
      A || d(k);
    }).catch((k) => {
      A || f(k instanceof Error ? k.message : "Failed to load avatar module");
    }), () => {
      A = !0;
    };
  }, []), W(() => {
    var j;
    if (!y) return;
    if (!(Pm($l(e)) === !1 ? !1 : ((j = e == null ? void 0 : e.settings) == null ? void 0 : j.lip_sync_enabled) !== !1) || !t) {
      y.stopLipSync();
      return;
    }
    (async () => {
      var T;
      try {
        n && await ((T = y.ensureLipSync) == null ? void 0 : T.call(y, n)), await y.speakWithLipSync(t, n || void 0);
      } catch {
      }
    })();
  }, [y, t, n, (S = e == null ? void 0 : e.settings) == null ? void 0 : S.lip_sync_enabled]), m)
    return /* @__PURE__ */ u("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: [
      "Avatar unavailable: ",
      m
    ] });
  if (!c)
    return /* @__PURE__ */ s("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: "Loading 3D avatar…" });
  const C = $m(
    e,
    c.presenceToCompanionProps
  ), p = {
    width: "100%",
    height: "100%",
    minHeight: 220,
    ...a
  }, M = c.CompanionSceneCanvas;
  if (o && M)
    return /* @__PURE__ */ s(
      M,
      {
        presence: e,
        className: r,
        style: p,
        theme: i,
        onHostReady: g
      }
    );
  const x = c.CompanionCanvas;
  return /* @__PURE__ */ s(
    x,
    {
      vrmUrl: (C == null ? void 0 : C.vrmUrl) ?? Ol,
      gestureManifestUrl: C == null ? void 0 : C.gestureManifestUrl,
      mood: (C == null ? void 0 : C.mood) ?? "neutral",
      clothes: C == null ? void 0 : C.clothes,
      lipSyncEnabled: (C == null ? void 0 : C.lipSyncEnabled) !== !1,
      embodiment: (C == null ? void 0 : C.embodiment) ?? null,
      embodimentFace: Bl(e),
      validationStatus: (C == null ? void 0 : C.validationStatus) ?? null,
      className: r,
      style: p,
      theme: i,
      onHostReady: g
    }
  );
}
const Dm = "The wake word only opens a voice session. It never signs you in and never approves anything.", Bo = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function Om(e) {
  var i, l;
  if (!e)
    return {
      state: "off",
      label: Bo.off,
      detail: "",
      live: !1,
      pulse: !1,
      canToggle: !1,
      unavailable: !1
    };
  const t = e.state, n = t === "unavailable", r = t === "wake_listening" && e.listening && e.micActive, a = ((i = e.phrase) == null ? void 0 : i.trim()) || "", o = ((l = e.message) == null ? void 0 : l.trim()) || (n ? "Wake-word detection is not available on this device." : t === "wake_listening" && a ? `Say “${a}” to start a call.` : t === "suspended" ? "Wake is paused while the surface is closed or the device is locked." : t === "active" ? "Wake is paused during the call." : "");
  return {
    state: t,
    label: Bo[t],
    detail: o,
    live: r,
    pulse: r || t === "opening",
    canToggle: !n,
    unavailable: n
  };
}
function Fm(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function jm(e) {
  return !!e && e.state !== "unavailable";
}
function qm(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function Hm({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: a
}) {
  const [o, i] = w(!1), [l, c] = w(!1), d = Om(e);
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
              /* @__PURE__ */ s("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: Fm(e).map((f) => /* @__PURE__ */ u("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: f.label }),
                /* @__PURE__ */ s("span", { children: f.value })
              ] }, f.label)) }),
              d.detail ? /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: d.detail }) : null,
              /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: Dm }),
              jm(e) ? /* @__PURE__ */ s(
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
const Wm = ja("nexus-chat-react");
function zm({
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
  vrmEnabled: g = !0,
  mirrorPlayback: C = !1,
  voiceInterruptPolicy: p = "skip_current",
  presence: M,
  onPlaybackStream: x,
  onVoiceActive: S,
  view: A,
  onView: k,
  onVoiceState: j,
  onSpeakState: T,
  conversationId: B,
  autoStart: b,
  sceneMode: R = !1,
  theme: L,
  onAvatarHost: D,
  splitAxis: U = "vertical",
  initialLayout: E = "split",
  hideWakeIndicator: O = !1,
  captureEnabled: q = !0
}) {
  const z = $r(B ?? null), se = B ? z.autoVoice : d, te = re(() => {
    if (B) {
      $t.setAutoVoice(B, !se);
      return;
    }
    m == null || m();
  }, [B, se, m]), Z = ye(
    () => Gu({ layout: E, splitRatio: 0.45 }),
    [E]
  ), [he, be] = w(Z.get()), [ce, Ce] = w(
    E === "transcript" ? "transcript" : "avatar"
  ), Le = V(!1), [ue, Ct] = w(() => e.getVoiceSurface()), [Q, Ne] = w(null), [Ie, De] = w(null);
  W(() => Z.subscribe(be), [Z]), W(
    () => e.subscribe(() => {
      Ct(e.getVoiceSurface());
    }),
    [e]
  );
  const [Fe, rt] = w(null);
  W(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const H = e.subscribeWakeState(rt);
    return rt(e.getWakeState()), H;
  }, [e]), W(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), W(() => {
    const H = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(H);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const Ae = M || (t ? Wm.get(t.id) || Yu(t) : null);
  W(() => {
    if (typeof e.configureWake != "function") return;
    const H = qm(Ae);
    e.configureWake(H ?? null);
  }, [e, Ae == null ? void 0 : Ae.wakeWord]);
  const qe = V(null), Vt = V(/* @__PURE__ */ new Set()), [Ue, ht] = w(0), Te = Bl(Ae), at = V(
    null
  ), St = re(
    (H) => {
      qe.current = H, at.current = H ? Lm(H, { face: Te }) : null, ht((ne) => ne + 1), D == null || D(H);
    },
    [D, Te]
  );
  W(() => {
    const H = qe.current;
    if (!H) return;
    const ne = Um(n, Vt.current);
    for (const _e of ne)
      Dl(H, _e.text, { face: Te, profile: Ae == null ? void 0 : Ae.embodiment });
  }, [n, Ue, Te, Ae == null ? void 0 : Ae.embodiment]);
  const Dt = th(e);
  W(() => {
    var H;
    (H = at.current) == null || H.call(at, Dt);
  }, [Dt, Ue]), W(() => {
    var H;
    (H = e.setCompanionDefaultMood) == null || H.call(e, (Ae == null ? void 0 : Ae.defaultMood) ?? null);
  }, [e, Ae == null ? void 0 : Ae.defaultMood]);
  const ft = V(!1);
  W(() => {
    const H = qe.current;
    if (!H) return;
    const ne = ue.status === "live" || ue.status === "connecting";
    ne && !ft.current ? Uo(H, "greeting", { face: Te }) : !ne && ft.current && Uo(H, "farewell", { face: Te }), ft.current = ne;
  }, [ue.status, Ue, Te]);
  const We = re(
    (H, ne) => {
      Ne(H), De(ne.audioContext ?? null), x == null || x(H, ne);
    },
    [x]
  ), gt = V(We);
  gt.current = We;
  const Ge = V("");
  Ge.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", W(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((H, ne) => {
        We(H, {
          agentId: ne.agentId,
          conversationId: ne.conversationId,
          source: "webrtc"
        });
      });
  }, [e, We]);
  const [K, de] = w(null), [ie, Me] = w({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [ge, je] = w(!1), [we, He] = w(null), Ot = V(null), yt = V(null), me = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  W(() => {
    const H = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      yt.current = null;
      return;
    }
    const ne = e.createSpeakTurn({
      agentId: H,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (Ee, lt) => {
        We(Ee, {
          agentId: H,
          conversationId: e.getState().conversationId,
          audioContext: lt,
          source: "tts"
        });
      }
    });
    yt.current = ne;
    const _e = ne.subscribe(Me);
    return () => {
      _e(), ne.dispose(), yt.current === ne && (yt.current = null);
    };
  }, [e, me, We]);
  const oe = ie.phase === "processing" || ie.phase === "playing";
  W(() => {
    ie.phase === "playing" || ie.phase === "processing" || Ot.current !== null && (Ot.current = null, He(null));
  }, [ie.phase]);
  const tt = V({
    agentId: null,
    ve: null
  });
  tt.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const Et = V(p);
  Et.current = p;
  const F = hl({
    conversationId: B ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (H) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const ne = tt.current;
      return e.createSpeakTurn({
        agentId: H,
        virtualAgentId: (ne == null ? void 0 : ne.ve) ?? null,
        fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
        fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
        fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
        // Auto-spoken replies must drive the avatar's lip-sync too — the
        // manual Speak button already did, but the auto-voice path did not.
        // Scope to the bound agent so a second agent's stream cannot animate
        // this avatar.
        onPlaybackStream: (_e, Ee) => {
          const lt = Ge.current;
          lt && H && H !== lt || gt.current(_e, {
            agentId: H ?? lt,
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
    autoVoice: se,
    enabled: f,
    idleTimeoutMs: N,
    chunkingConfig: v
  }), ee = V(null);
  W(() => {
    const H = [...n].reverse().find((_e) => _e.role === "user"), ne = H ? dl({ ...H, role: "user" }) : null;
    if (ne && ne !== ee.current) {
      const _e = ee.current !== null;
      ee.current = ne, _e && F.interrupt();
    }
  }, [n, F]);
  const At = re(async () => {
    var _e;
    if (!q) {
      de("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      de("Open an agent conversation before starting a call.");
      return;
    }
    de(null);
    const H = t.agentId || t.id, ne = e.getState().conversationId;
    S == null || S(!0), Z.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: H,
        conversationId: ne,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const Ee = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      Ee && We(Ee, { agentId: H, conversationId: ne, source: "webrtc" });
    } catch {
      de("The call could not start. Speaking the last reply instead."), S == null || S(!1), Z.set({ active: !1 });
      const Ee = [...n].reverse().find((Xe) => {
        var nt;
        return Xe.role === "assistant" && ((nt = Xe.text) == null ? void 0 : nt.trim());
      }), lt = ((_e = Ee == null ? void 0 : Ee.text) == null ? void 0 : _e.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: H,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (nt, Lt) => {
          We(nt, {
            agentId: H,
            conversationId: ne,
            audioContext: Lt,
            source: "tts"
          }), S == null || S(!!nt), Z.set({ active: !!nt });
        }
      }).speak(lt) : o && Ju({
        client: o,
        agentId: H,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (nt, Lt) => {
          We(nt, {
            agentId: H,
            conversationId: ne,
            audioContext: Lt,
            source: "tts"
          });
        }
      }).speak(lt);
    }
  }, [e, o, t, We, S, n, Z, q]), Kt = V(!1);
  W(() => {
    !b || Kt.current || q && (Kt.current = !0, At());
  }, [b, At, q]), W(() => {
    if (q) return;
    const H = ue.callSid;
    if (!H) return;
    const ne = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    ne && e.endCall({ agentId: ne, callSid: H });
  }, [q, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, ue.callSid]), W(() => {
    const H = (ne) => {
      const _e = ne.data;
      if (!(!_e || _e.type !== "voiceCommand") && (_e.action === "mute" && e.toggleMute(), _e.action === "expand" && (k == null || k("transcript")), _e.action === "hangup")) {
        const Ee = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        ue.callSid && e.endCall({ agentId: Ee, callSid: ue.callSid }), S == null || S(!1), k == null || k("background");
      }
    };
    return window.addEventListener("message", H), () => window.removeEventListener("message", H);
  }, [e, t, k, S, ue.callSid]);
  const st = V(j);
  st.current = j;
  const Rt = V(S);
  Rt.current = S;
  const Pt = V(null);
  W(() => {
    var Xe, nt;
    const H = ue.status === "live" || ue.status === "connecting", ne = K || ue.errorMessage || null, _e = !!ue.muted, Ee = `${H}|${_e}|${ue.status}|${ne ?? ""}`;
    Ee !== Pt.current && (Pt.current = Ee, (Xe = st.current) == null || Xe.call(st, { active: H, muted: _e, status: ue.status, errorMessage: ne }), (nt = Rt.current) == null || nt.call(Rt, H)), Z.get().active !== H && Z.set({ active: H });
  }, [K, ue.errorMessage, ue.muted, ue.status, Z]);
  const pe = V(T);
  pe.current = T;
  const I = V(null), G = ie.phase === "playing" || ie.phase === "processing", X = G || F.speaking, ve = G ? ie.text : F.speakingText, xe = G ? we : F.speakingTurnId, $e = G ? ie.phase : F.speaking ? "playing" : "idle";
  W(() => {
    if (!C || !B || X) return;
    const H = z.audioUrl;
    if (!H) return;
    let ne = !1, _e = null, Ee = null;
    return (async () => {
      try {
        const lt = globalThis, Xe = lt.AudioContext ?? lt.webkitAudioContext;
        if (!Xe) return;
        Ee = new Xe(), _e = new Audio(H), _e.muted = !0;
        const nt = Ee.createMediaElementSource(_e), Lt = Ee.createMediaStreamDestination();
        if (nt.connect(Lt), nt.connect(Ee.destination), await _e.play(), ne) return;
        Ne(Lt.stream), De(Ee);
      } catch {
      }
    })(), () => {
      ne = !0;
      try {
        _e == null || _e.pause();
      } catch {
      }
      try {
        Ee == null || Ee.close();
      } catch {
      }
      Ne(null), De(null);
    };
  }, [C, B, X, z.audioUrl]), W(() => {
    var ne;
    const H = `${X}|${$e}|${ve ?? ""}|${xe ?? ""}`;
    H !== I.current && (I.current = H, (ne = pe.current) == null || ne.call(pe, {
      speaking: X,
      text: ve,
      turnId: xe,
      phase: $e
    }), B && (G && xe ? $t.speakingStart(B, xe, ie.text ?? "", {
      agentId: Ge.current || null,
      source: "manual"
    }) : G || $t.speakingEnd(B, { source: "manual" })));
  }, [X, $e, ve, xe, B, G, ie.text]), W(() => B ? $t.subscribe((ne) => {
    var _e;
    ne.type !== "cancel-speech" || ne.conversationId !== B || (_e = yt.current) == null || _e.cancel();
  }) : void 0, [B]), W(() => {
    const H = (_e) => {
      if (!Le.current) return;
      const Ee = U === "horizontal" ? Math.min(75, Math.max(25, _e.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, _e.clientY / window.innerHeight * 100));
      Z.set({ splitRatio: Ee / 100, layout: "split" });
    }, ne = () => {
      Le.current = !1;
    };
    return window.addEventListener("mousemove", H), window.addEventListener("mouseup", ne), () => {
      window.removeEventListener("mousemove", H), window.removeEventListener("mouseup", ne);
    };
  }, [Z, U]);
  const Ye = (H) => Z.set({ layout: H }), Je = A ?? ce, wt = (H) => {
    Ce(H), k == null || k(H), H === "transcript" ? Ye("transcript") : H === "avatar" ? Ye("avatar") : k || Ye("avatar");
  }, vt = he.layout === "avatar" || he.layout === "split", mt = /* @__PURE__ */ s("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: i || (g && vt ? /* @__PURE__ */ s(
    Bm,
    {
      presence: Ae,
      playbackStream: Q,
      audioContext: Ie,
      sceneMode: R,
      theme: L,
      onHostReady: St
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ s(
    zt,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), ot = ue.status === "live" || ue.status === "paused" || ue.status === "connecting", bt = [...n].reverse().find((H) => {
    var ne;
    return H.role === "assistant" && ((ne = H.text) == null ? void 0 : ne.trim());
  }), Tt = typeof e.createSpeakTurn == "function", In = !!(bt != null && bt.text) && Tt, it = ie.phase === "needs_setup" ? {
    message: ie.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : ie.phase === "error" ? { message: ie.errorMessage || "Voice playback failed.", cta: null } : null, Ft = /* @__PURE__ */ s(
    "div",
    {
      className: `nexus-chat__voice-status${it ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: it ? /* @__PURE__ */ u(dt, { children: [
        /* @__PURE__ */ s("span", { children: it.message }),
        it.cta === "setup" ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__icon-btn nexus-chat__icon-btn--label",
            style: { marginLeft: 8 },
            onClick: () => c == null ? void 0 : c(),
            children: "Set up voice"
          }
        ) : null
      ] }) : K || ue.errorMessage || `Status: ${ue.status}`
    }
  ), jt = /* @__PURE__ */ u("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !O && Fe ? /* @__PURE__ */ s(
      Hm,
      {
        snapshot: Fe,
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
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Je === H ? " is-on" : ""}`,
        "aria-pressed": Je === H,
        title: ne,
        onClick: () => wt(H),
        children: ne
      },
      H
    )),
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: ue.status === "live" || ue.status === "connecting",
        title: q ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void At(),
        children: [
          /* @__PURE__ */ s(ol, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: ue.status === "live" ? "Connected" : ue.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    y ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${ie.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !In && !oe,
        "aria-pressed": ie.phase === "playing",
        title: oe ? "Stop speaking" : ie.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const H = yt.current;
          if (oe) {
            H == null || H.cancel(), de(null);
            return;
          }
          if (!(bt != null && bt.text) || !H) {
            de(
              Tt ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          de(null), Ot.current = bt.id, He(bt.id), H.speak(bt.text);
        },
        children: [
          /* @__PURE__ */ s(Aa, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: ie.phase === "playing" ? "Stop" : ie.phase === "processing" ? "Preparing…" : ie.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    y ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${se ? " is-on" : ""}${F.speaking ? " is-speaking" : ""}${se && F.standby ? " is-standby" : ""}`,
        "aria-pressed": se,
        title: se ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          se && F.cancel(), te();
        },
        children: [
          /* @__PURE__ */ s(Aa, {}),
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
        onClick: () => je(!0),
        children: /* @__PURE__ */ s(il, {})
      }
    ) : null,
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${ue.muted ? " is-on" : ""}`,
        "aria-disabled": !ot,
        "aria-pressed": !!ue.muted,
        title: ue.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!ot) {
            de("No live call to mute.");
            return;
          }
          de(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ s(sl, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: ue.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${ue.paused ? " is-on" : ""}`,
        "aria-disabled": !ot,
        "aria-pressed": !!ue.paused,
        title: ue.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!ot) {
            de("No live call to pause.");
            return;
          }
          de(null), e.pauseOrResumeCall();
        },
        children: ue.paused ? "Resume" : "Pause"
      }
    ),
    ue.callSid ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
        title: "End call",
        onClick: () => void e.endCall({ agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", callSid: ue.callSid }),
        children: "End"
      }
    ) : null,
    /* @__PURE__ */ s(
      fl,
      {
        open: ge,
        onClose: () => je(!1),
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
        ue.status
      ] }),
      vt ? /* @__PURE__ */ s("div", { style: { width: "100%", height: 160 }, children: mt }) : null,
      jt
    ] });
  const Fn = ve ?? z.text, jn = (X || z.speaking) && Fn ? /* @__PURE__ */ s("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: Fn }) : null, Cn = {
    speakingTurnId: xe,
    autoVoice: se,
    onCancelSpeak: () => {
      var H;
      (H = yt.current) == null || H.cancel(), F.cancel();
    },
    onToggleAutoVoice: te,
    onOpenVoiceSettings: c
  };
  if (he.layout === "avatar")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      mt,
      jn,
      jt,
      Ft
    ] }) });
  if (he.layout === "transcript")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", children: [
      jt,
      /* @__PURE__ */ s(Tr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...Cn })
    ] }) });
  const Vr = Math.round(he.splitRatio * 100);
  return /* @__PURE__ */ u(
    "div",
    {
      className: `nexus-chat__voice${U === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${Vr}%` },
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          mt,
          jn,
          jt,
          Ft
        ] }),
        /* @__PURE__ */ s(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              Le.current = !0;
            },
            "aria-hidden": !0
          }
        ),
        /* @__PURE__ */ s("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ s(Tr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...Cn }) })
      ]
    }
  );
}
function Vm({ chat: e }) {
  var M;
  const [t, n] = w([]), [r, a] = w(null), [o, i] = w(""), [l, c] = w(""), [d, m] = w(""), [f, y] = w(""), [N, v] = w(null), g = re(async () => {
    const x = await e.listRooms();
    n(x);
  }, [e]);
  W(() => {
    g();
  }, [g]);
  const C = async () => {
    const { roomId: x } = await e.createRoom({
      title: o.trim() || "New room",
      type: "group"
    });
    i(""), await g();
    const S = await e.getRoom(x);
    a(S);
  }, p = async (x) => {
    const S = await e.getRoom(x.id);
    a(S), await e.streamInit({ roomId: x.id });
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
          onChange: (x) => i(x.target.value)
        }
      ),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: () => void C(), children: "Create" })
    ] }),
    t.map((x) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__contact",
        onClick: () => void p(x),
        children: /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: qi(x) }),
          /* @__PURE__ */ u("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: [
            x.type || "group",
            " · ",
            x.participantCount ?? "?",
            " members"
          ] })
        ] })
      },
      x.id
    )),
    r ? /* @__PURE__ */ u("div", { style: { marginTop: 12, fontSize: 13, borderTop: "1px solid var(--nx-chat-border)", paddingTop: 12 }, children: [
      /* @__PURE__ */ s("strong", { children: r.title }),
      /* @__PURE__ */ u("div", { style: { marginTop: 6, color: "var(--nx-chat-muted)" }, children: [
        ((M = r.participants) == null ? void 0 : M.length) ?? 0,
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
            onClick: () => void e.createRoomInvite({ roomId: r.id }).then((x) => c(x.inviteCode)),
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
            onChange: (x) => y(x.target.value)
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const x = f.trim();
              x && e.sendMessage(x, { roomId: r.id }).then((S) => {
                S.ok ? (y(""), v(null)) : v(S.message || "Send failed");
              }).catch((S) => {
                v(S instanceof Error ? S.message : "Send failed");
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
            onChange: (x) => m(x.target.value)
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
function Km(e) {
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
function Do({ chat: e, turns: t }) {
  const n = Km(t), [r, a] = w(null);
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
const Gm = {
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
function Oo(e) {
  return Gm[String(e || "").toLowerCase()] ?? 30;
}
function Ym(e) {
  if (!e.length) return "idle";
  let t = e[0], n = Oo(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const a = e[r], o = Oo(a.status);
    o > n && (t = a, n = o);
  }
  return t.status || "running";
}
function Jm(e, t) {
  const n = Xu(e), r = Qu(n, t);
  if (!r.length) return null;
  const a = Ym(r);
  return {
    count: r.length,
    worstStatus: a,
    runs: r,
    hasError: r.some((o) => !!o.error) || ["error", "failed", "timeout"].includes(String(a).toLowerCase())
  };
}
function Xm(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const a = e.runs[0], o = (r = a == null ? void 0 : a.name) == null ? void 0 : r.trim();
    if (o) return `${o} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const Qm = "#1a1d27", Fl = "#e8eaef", Zm = "#2a2f3d", ep = 2e3, tp = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function np(e, t) {
  return e === !0 && t > 0;
}
function rp(e, t) {
  const n = String(e.status || "").toLowerCase(), r = Zu(n), a = n === "paused", o = n === "awaiting_approval", i = t.hasClient && !!(e.runId && String(e.runId).trim()), l = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: i && r && !a && !o,
    resume: i && a,
    cancel: i && r,
    openChat: l || i,
    steer: i && r
  };
}
function ap(e, t = ep) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function Sr(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function ba(e) {
  return `rgb(${Sr(e.r)}, ${Sr(e.g)}, ${Sr(e.b)})`;
}
function Zt(e) {
  return Number.parseInt(e, 16);
}
function Ir(e) {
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
function sp(e) {
  const t = (n) => {
    const r = Sr(n) / 255;
    return r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * t(e.r) + 0.7152 * t(e.g) + 0.0722 * t(e.b);
}
function Fo(e, t) {
  const n = e.a + t.a * (1 - e.a);
  if (n <= 0) return { r: t.r, g: t.g, b: t.b, a: 1 };
  const r = (a, o) => (a * e.a + o * t.a * (1 - e.a)) / n;
  return { r: r(e.r, t.r), g: r(e.g, t.g), b: r(e.b, t.b), a: 1 };
}
function op(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function ip(e) {
  return sp(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function lp(e) {
  const t = Ir(e.text) ?? Ir(Fl), n = Ir(e.surface), r = Ir(e.border), a = n && n.a >= 0.92 ? { ...n, a: 1 } : ip(t), o = n ? Fo(n, a) : a, i = r && r.a >= 0.2 ? Fo(r, o) : op({ ...t }, o, 0.35);
  return {
    backgroundColor: ba(o),
    color: ba({ ...t }),
    borderColor: ba(i)
  };
}
function cp(e) {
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
    surface: (a == null ? void 0 : a.backgroundColor) || Qm,
    text: (a == null ? void 0 : a.color) || Fl,
    border: (a == null ? void 0 : a.borderTopColor) || Zm
  };
  return n.remove(), o;
}
function up({
  run: e,
  busy: t,
  controls: n,
  onPause: r,
  onResume: a,
  onCancel: o,
  onOpen: i,
  onSteer: l
}) {
  var N, v, g;
  const [c, d] = w("steer"), [m, f] = w(""), y = m.trim().length > 0 && !t;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: ((N = e.name) == null ? void 0 : N.trim()) || e.mission }),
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
        onSubmit: (C) => {
          C.preventDefault(), y && l(m, c).then((p) => {
            p && f("");
          });
        },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: tp.map((C) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: `nexus-chat__btn${c === C.value ? " nexus-chat__btn--primary" : ""}`,
              "aria-pressed": c === C.value,
              title: C.hint,
              disabled: t,
              onClick: () => d(C.value),
              children: C.label
            },
            C.value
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
                onChange: (C) => f(C.target.value)
              }
            ),
            /* @__PURE__ */ s("button", { type: "submit", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: !y, children: "Send" })
          ] })
        ]
      }
    ) : null
  ] });
}
function _a(e) {
  return e instanceof Error ? e.message : String(e);
}
function jo({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, a] = w(!1), [o, i] = w(null), [l, c] = w(null), d = V(null), m = V(null), f = Yc(), y = Jm(n), N = (y == null ? void 0 : y.runs.length) ?? 0, v = np(r, N);
  if (Oi(() => {
    const M = m.current, x = d.current;
    if (!v || !M || !x) return;
    const S = lp(cp(x));
    M.style.backgroundColor = S.backgroundColor, M.style.backgroundImage = "none", M.style.color = S.color, M.style.borderColor = S.borderColor;
  }, [v, N]), W(() => {
    if (!v) return;
    const M = (S) => {
      S.key === "Escape" && a(!1);
    }, x = (S) => {
      const A = d.current;
      !A || A.contains(S.target) || a(!1);
    };
    return document.addEventListener("keydown", M), document.addEventListener("pointerdown", x), () => {
      document.removeEventListener("keydown", M), document.removeEventListener("pointerdown", x);
    };
  }, [v]), !y)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const g = async (M, x) => {
    if (!(!t || !x.runId)) {
      c(x.id), i(null);
      try {
        await M(t, { runId: x.runId, workloadId: x.runId });
      } catch (S) {
        i(_a(S));
      } finally {
        c(null);
      }
    }
  }, C = async (M) => {
    c(M.id), i(null);
    try {
      let x = M.linkedConversationId || null;
      if (!x && t && M.runId && (x = (await td(t, { runId: M.runId, workloadId: M.runId })).linkedConversationId || null), !x) {
        i("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await Gi(t, e, x);
      else {
        const S = await e.listMessages(x);
        e.rehydrateTurns(
          S.map((A) => ({
            id: A.id,
            role: String(A.role || "assistant"),
            content: String(A.content ?? A.text ?? "")
          })),
          { conversationId: x, detachStream: !0 }
        );
      }
      a(!1);
    } catch (x) {
      i(_a(x));
    } finally {
      c(null);
    }
  }, p = async (M, x, S) => {
    if (!t || !M.runId) return !1;
    const A = ap(x);
    if (!A.ok)
      return i(A.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(M.id), i(null);
    try {
      return await ed(t, {
        runId: M.runId,
        workloadId: M.runId,
        text: A.text,
        delivery: S
      }), !0;
    } catch (k) {
      return i(_a(k)), !1;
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
            onClick: (M) => {
              M.preventDefault(), M.stopPropagation(), a((x) => !x);
            },
            children: Xm(y)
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
              y.runs.map((M) => {
                const x = rp(M, { hasClient: !!t });
                return /* @__PURE__ */ s(
                  up,
                  {
                    run: M,
                    busy: l === M.id,
                    controls: x,
                    onPause: () => void g(ad, M),
                    onResume: () => void g(rd, M),
                    onCancel: () => void g(nd, M),
                    onOpen: () => void C(M),
                    onSteer: (S, A) => p(M, S, A)
                  },
                  M.id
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
function dp(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null || r == null ? null : Math.min(100, Math.max(0, Math.round(n / r * 100)));
}
function qo(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null && r == null ? "—" : r == null ? n != null && n > 0 ? `${n} tok` : "—" : `${n ?? 0} / ${r} tok`;
}
function pn({
  usage: e,
  compact: t = !1,
  title: n = "Context usage and prompt-cache hit rate"
}) {
  const r = qa(e);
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
function jl(e, t) {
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
function hp({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: a,
  voiceCostCurrency: o
}) {
  const [i, l] = w(!1), [c, d] = w(null), [m, f] = w(!1), [y, N] = w(null), [v, g] = w([]), [C, p] = w(!1), [M, x] = w(null), [S, A] = w(null), [k, j] = w(!1), T = e == null ? void 0 : e.usage, B = e == null ? void 0 : e.credits, b = e == null ? void 0 : e.spendLimits, R = T == null ? void 0 : T.tokensUsed, L = T == null ? void 0 : T.maxContextTokens, D = dp(R, L), U = [];
  D != null && U.push(`${D}%`), U.push(qo(R, L));
  const O = ((T == null ? void 0 : T.displayCostMinor) ?? (T == null ? void 0 : T.costCents) ?? null ?? 0) + (a ?? 0);
  O > 0 && U.push(jl(O, (T == null ? void 0 : T.displayCurrency) ?? o ?? null)), (B == null ? void 0 : B.availableCents) != null && U.push(`bal ${(B.availableCents / 100).toFixed(2)}`), b != null && b.reached && U.push("limit reached");
  const q = r || (e == null ? void 0 : e.conversationId) || null, z = re(async () => {
    if (!(!(n != null && n.send) || !q)) {
      f(!0), N(null);
      try {
        const te = await n.send("anx.communicate.conversations.context-details", {
          conversationId: q
        });
        d((te == null ? void 0 : te.responseObject) || (te == null ? void 0 : te.data) || null);
      } catch (te) {
        N(te instanceof Error ? te.message : "Failed to load context details");
      } finally {
        f(!1);
      }
    }
  }, [n, q]), se = re(async () => {
    if (!(n != null && n.send) || !q) {
      g([]);
      return;
    }
    p(!0);
    try {
      const te = await n.send("anx.ai-agents.elevations.list", {
        conversationId: q,
        status: ["active", "pending"]
      }), Z = (te == null ? void 0 : te.responseObject) || (te == null ? void 0 : te.data) || [];
      g(Array.isArray(Z) ? Z : []);
    } catch {
      g([]);
    } finally {
      p(!1);
    }
  }, [n, q]);
  return W(() => {
    i && (z(), se());
  }, [i, z, se]), !e || !U.length ? null : /* @__PURE__ */ u(dt, { children: [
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
        onClick: (te) => te.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l(!1), children: "×" })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__context-pct", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-pct-value", children: D == null ? "—" : `${D}%` }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: qo(R, L) }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(pn, { usage: T }) })
          ] }),
          m ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          y ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: y }) : null,
          c != null && c.toolCatalog ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Tool catalog" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              "Active packs: ",
              (c.toolCatalog.activePacks || []).length
            ] }),
            (c.toolCatalog.activePacks || []).map((te) => /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              te.name,
              te.toolCount != null ? ` · ${te.toolCount} tools` : ""
            ] }, te.name))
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
            C ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading…" }) : null,
            !C && !v.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "None" }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-list", children: v.map((te) => /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ u("span", { children: [
                (te.packs || []).join(", ") || "commands",
                " · ",
                te.status || "—"
              ] }),
              te.status === "active" ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: M === te.elevationId,
                  onClick: () => {
                    n != null && n.send && (x(te.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: te.elevationId }).then(() => se()).catch(
                      (Z) => N(Z instanceof Error ? Z.message : "Revoke failed")
                    ).finally(() => x(null)));
                  },
                  children: "Revoke"
                }
              ) : null
            ] }, te.elevationId)) })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__btn--primary",
                disabled: !q || k,
                onClick: () => {
                  q && (j(!0), A(null), t.compactConversation({ conversationId: q }).then(() => {
                    z();
                  }).catch((te) => {
                    A(te instanceof Error ? te.message : "Compact failed");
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
                  z(), se();
                },
                children: "Refresh context"
              }
            )
          ] }),
          S ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: S }) : null
        ]
      }
    ) }) : null
  ] });
}
const xa = [
  { id: "brain", title: "Brain" },
  { id: "memory", title: "Memory" },
  { id: "automations", title: "Automations" },
  { id: "cost", title: "Cost" },
  { id: "proxy-key", title: "Proxy key" }
];
function fp() {
  const [e, t] = w("brain"), n = xa.find((r) => r.id === e) || xa[0];
  return /* @__PURE__ */ u("div", { style: { display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }, children: [
    /* @__PURE__ */ s("nav", { className: "nexus-chat__admin-nav", "aria-label": "Admin", children: xa.map((r) => /* @__PURE__ */ s(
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
function mp(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function ql(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function Qa(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function Hl(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function Wl(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function Za(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const pp = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function Se(e, t) {
  return `${pp}/${e}/${t}`;
}
function zl(e) {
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
const gp = zl("dark"), yp = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function Vl(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function Ho(e) {
  const t = Vl(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function vp(e, t) {
  const n = Vl(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function bp(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function Hr(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? gp : zl("light"), r = Za(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), o = a && !yp.has(a) ? a : "";
  if (r) {
    const c = o || Ho(e.modelId) || "model";
    return {
      prefix: c,
      label: o || c,
      color: "#8a96a3",
      iconUrl: r
    };
  }
  const i = o || Ho(e.modelId);
  if (!i) return { prefix: "", label: "Model", color: "#8a96a3" };
  const l = n[i];
  return l ? { prefix: i, ...l } : { prefix: i, label: i, color: bp(i) };
}
const Kl = "nexus-chat-model-recent", Gl = 5;
function La() {
  try {
    const e = localStorage.getItem(Kl);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, Gl) : [];
  } catch {
    return [];
  }
}
function _p(e) {
  const t = e.trim();
  if (!t) return La();
  const n = [t, ...La().filter((r) => r !== t)].slice(0, Gl);
  try {
    localStorage.setItem(Kl, JSON.stringify(n));
  } catch {
  }
  return n;
}
const Yl = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), xp = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, Ip = /^\d{10,}-[a-z0-9]+$/i;
function Rr(e) {
  const t = String(e ?? "").trim();
  return !!t && (xp.test(t) || Ip.test(t));
}
function Wr(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !Yl.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: Za(e.iconUrl)
  };
}
const Cp = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function Wo(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function wp(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = Cp.exec(n);
  if (!r) return n;
  const a = r[2].trim();
  if (!a) return n;
  const o = Wo(r[1]);
  return !o || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map(Wo).filter(Boolean).includes(o) ? n : a;
}
function es(e) {
  const t = String(e.label ?? "").trim(), n = t && !Rr(t) ? t : "", r = vp(e.externalModelId || e.id), a = n || (Rr(r) ? "" : r), o = Hr(Wr(e));
  return wp(a, o) || a;
}
function kp(e) {
  const t = String(e.externalModelId ?? "").trim();
  if (t) {
    if (t.includes("/")) return t;
    const r = String(e.providerId ?? "").trim().toLowerCase();
    return r && !Yl.has(r) ? `${r}/${t}` : t;
  }
  const n = String(e.id ?? "").trim().replace(/^static:/i, "").trim();
  return !n || n.includes("::") || Rr(n) ? null : n;
}
function Jl(e) {
  const t = String(e.label ?? "").trim(), n = t && !Rr(t) ? t : es(e), r = kp(e), a = [];
  return n && a.push(n), r && r !== n && a.push(r), a.length ? a.join(`
`) : null;
}
function ts(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function ns(e) {
  const t = ts(e);
  if (t != null) {
    const a = Hl(t);
    return a === "—" ? null : a === "free" ? "free" : `${a}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = od(id(n));
  return r && r !== "–" ? r : Wl(n) || null;
}
function Xl(e) {
  const t = [], n = (r, a, o) => {
    if (typeof o != "number" || !Number.isFinite(o)) return;
    const i = Hl(o);
    if (i === "—") return;
    const l = i === "free" ? "free" : `${i}/M`;
    t.push({ key: r, label: a, text: l, tone: Qa(o), value: o });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function rs(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = mp(e);
  return t === "—" ? null : t;
}
const zo = {
  public_cloud: "Public cloud",
  managed_cloud: "Managed cloud",
  private_cloud: "Private cloud",
  edge_processing: "Edge"
};
function Ql(e, t) {
  const n = Array.isArray(e) ? e.map((a) => String(a)) : [];
  return [...new Set(n)].filter((a) => a in zo).map((a) => {
    const o = sd[a] || a, i = zo[a], l = !!(t != null && t.preferred && t.preferred === a);
    return {
      key: a,
      short: o,
      icon: a === "edge_processing" ? "☀" : void 0,
      label: l ? `${i} (preferred)` : i,
      preferred: l
    };
  });
}
function Xy(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in ia).map((r) => ({
    key: r,
    short: ia[r].short,
    label: ia[r].label
  }));
}
function Ia(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function Np(e) {
  const t = e.costCurrency || "USD", n = [], r = Ia(e.inputPerM, t), a = Ia(e.outputPerM, t), o = Ia(e.cachedPerM, t);
  if (r && n.push(`In: ${r}`), a && n.push(`Out: ${a}`), o) {
    const c = e.cachedPerMSource === "derived";
    n.push(`Cached: ${o}${c ? " (est. 10% of input)" : ""}`);
  }
  const i = e.chatPriceCreditsPerMillion, l = Wl(i);
  return l && n.push(`Billing: ${l}`), {
    lines: n,
    hasUsd: !!(r || a || o),
    hasCredits: !!l
  };
}
function Zl(e) {
  const { lines: t } = Np(e);
  return t.length ? t.join(`
`) : null;
}
function Pr({ models: e, value: t, loading: n, disabled: r, onChange: a }) {
  const o = V(null), [i, l] = w(!1), [c, d] = w(""), [m, f] = w({ left: 0, top: 0, width: 520 }), [y, N] = w(
    () => typeof localStorage > "u" ? [] : La()
  ), v = ye(() => {
    const L = /* @__PURE__ */ new Map();
    for (const D of e) L.set(D.id, D);
    return L;
  }, [e]), g = ye(() => {
    const L = [];
    for (const D of y) {
      const U = v.get(D);
      U && L.push(U);
    }
    return L.slice(0, 5);
  }, [y, v]), C = ye(() => {
    const L = c.trim().toLowerCase();
    return L ? e.filter((D) => `${D.id} ${D.label} ${D.externalModelId || ""} ${D.providerId || ""}`.toLowerCase().includes(L)) : e;
  }, [e, c]), p = t && v.get(t) || null, M = re(() => {
    const L = o.current;
    if (!L) return;
    const D = L.getBoundingClientRect(), U = Math.max(280, window.innerWidth - 16), E = Math.max(480, Math.round(D.width + 300)), O = Math.min(680, E, U);
    let q = D.right - O;
    q = Math.max(8, Math.min(q, window.innerWidth - O - 8));
    let z = D.bottom + 4;
    const se = 420;
    z + se > window.innerHeight - 8 && (z = Math.max(8, D.top - se - 4)), f({ left: q, top: z, width: O });
  }, []);
  W(() => {
    if (!i) return;
    M();
    function L(U) {
      U.key === "Escape" && l(!1);
    }
    function D(U) {
      var O;
      const E = document.getElementById("nexus-chat-model-menu");
      (O = o.current) != null && O.contains(U.target) || E != null && E.contains(U.target) || l(!1);
    }
    return window.addEventListener("keydown", L), window.addEventListener("mousedown", D), window.addEventListener("resize", M), () => {
      window.removeEventListener("keydown", L), window.removeEventListener("mousedown", D), window.removeEventListener("resize", M);
    };
  }, [i, M]);
  function x(L) {
    L && N(_p(L)), a(L), l(!1), d("");
  }
  const S = n ? "Loading…" : e.length ? p ? es(p) : "Agent default" : "No LLM catalog", A = p ? Hr(Wr(p)) : null, k = p ? Xl(p) : [], j = p && !k.length ? ns(p) : null, T = p ? rs(p.intelligenceIndex) : null, B = p ? Jl(p) : null, b = p ? Zl(p) : null, R = p ? Ql(p.availableHostingTypes, { preferred: p.preferredHostingType }) : [];
  return /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker", ref: o, children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat-model-picker-trigger",
        disabled: r || n || !e.length,
        "aria-haspopup": "listbox",
        "aria-expanded": i,
        title: B || void 0,
        "aria-label": B || void 0,
        onClick: () => {
          r || n || !e.length || l((L) => !L);
        },
        children: [
          A ? /* @__PURE__ */ s(ec, { provider: A }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-trigger-label", children: S }),
          k.length || j || T || R.length ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            R.length ? /* @__PURE__ */ s(tc, { badges: R }) : null,
            k.length || j ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-price-col", title: b || "Catalog price", children: [
              k.map((L) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${L.tone}`, children: [
                /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: L.label }),
                " ",
                L.text
              ] }, L.key)),
              !k.length && j ? /* @__PURE__ */ s(
                "span",
                {
                  className: `nexus-chat-model-price ${Qa(
                    (p ? ts(p) : null) ?? (p == null ? void 0 : p.chatPriceCreditsPerMillion)
                  )}`,
                  children: j
                }
              ) : null
            ] }) : null,
            T ? /* @__PURE__ */ s("span", { className: `nexus-chat-model-intel ${ql(p == null ? void 0 : p.intelligenceIndex)}`, title: "Intelligence score", children: T }) : null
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
          g.length && !c.trim() ? /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker-recent", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat-model-picker-section-label", children: "Recent" }),
            g.map((L) => /* @__PURE__ */ s(
              Vo,
              {
                model: L,
                active: L.id === t,
                onSelect: () => x(L.id)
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
                onClick: () => x(null),
                children: /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-name", children: /* @__PURE__ */ s("strong", { children: "Agent default" }) })
              }
            ),
            C.map((L) => /* @__PURE__ */ s(Vo, { model: L, active: L.id === t, onSelect: () => x(L.id) }, L.id)),
            C.length ? null : /* @__PURE__ */ s("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function ec({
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
function tc({ badges: e }) {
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
function Vo({
  model: e,
  active: t,
  onSelect: n
}) {
  const r = Hr(Wr(e)), a = es(e), o = Jl(e), i = Xl(e), l = i.length ? null : ns(e), c = rs(e.intelligenceIndex), d = Zl(e), m = Ql(e.availableHostingTypes, {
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
          /* @__PURE__ */ s(ec, { provider: r }),
          /* @__PURE__ */ s("strong", { children: a })
        ] }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-hosting", children: /* @__PURE__ */ s(tc, { badges: m }) }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-intel", children: c ? /* @__PURE__ */ s(
          "span",
          {
            className: `nexus-chat-model-intel ${ql(e.intelligenceIndex)}`,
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
              className: `nexus-chat-model-price ${Qa(ts(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: l
            }
          ) : null
        ] })
      ]
    }
  );
}
const Sp = 1e5, Ap = 0.1;
function Tp(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function Mp(e) {
  const t = String(e || "").trim().toLowerCase().replace(/[^a-z_]/g, "");
  return t === "cache_read" || t === "token_in_cache_read" || t === "token_cache_read" || t === "cached_input" || t === "input_cache_read";
}
function Lr(e) {
  const t = [e.costPricing, e.suggestedCostPricing], n = [];
  for (const r of t)
    if (Array.isArray(r))
      for (const a of r) a && typeof a == "object" && n.push(a);
    else r && typeof r == "object" && n.push(r);
  return n;
}
function nc(e) {
  return typeof e != "number" || !Number.isFinite(e) ? null : e / Sp * 1e6;
}
function Ua(e, t) {
  const n = t === "input" ? "token_in" : "token_out";
  for (const a of Lr(e)) {
    const o = t === "input" ? a.inputUsdPerMillion ?? a.input_per_m ?? a.inputPerMillion : a.outputUsdPerMillion ?? a.output_per_m ?? a.outputPerMillion;
    if (typeof o == "number" && Number.isFinite(o)) return o;
  }
  const r = t === "input" ? e.inputUsdPerMillion ?? e.input_per_m : e.outputUsdPerMillion ?? e.output_per_m;
  if (typeof r == "number" && Number.isFinite(r)) return r;
  for (const a of Lr(e)) {
    if (Tp(a.unit) !== n) continue;
    const o = nc(a.unitPriceMillicents);
    if (o != null) return o;
  }
  return null;
}
function Ep(e) {
  const t = Lr(e);
  for (const r of t) {
    if (!Mp(r.unit)) continue;
    const a = nc(r.unitPriceMillicents);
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
function Rp(e) {
  const t = Ep(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = Ua(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * Ap, source: "derived" };
}
function Pp(e) {
  for (const t of Lr(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function Lp(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const Up = [
  "public_cloud",
  "managed_cloud",
  "private_cloud",
  "edge_processing"
], Ko = {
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
function $a(e) {
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(Up), r = [];
  for (const a of t) {
    const o = String(a ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), i = Ko[o] || Ko[o.replace(/_cloud$/, "")];
    i && n.has(i) && !r.includes(i) && r.push(i);
  }
  return r;
}
function $p(e) {
  const t = $a(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : $a(e.preferredHostingType);
}
function rc(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((i) => String(i)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, a = $a(
    e.preferredHostingType || e.hostingType
  )[0], o = Rp(e);
  return {
    id: t,
    modelRef: typeof e.modelRef == "string" ? e.modelRef : void 0,
    label: String(e.catalogDisplayName || e.displayName || e.name || e.label || t),
    externalModelId: e.externalModelId != null ? String(e.externalModelId) : void 0,
    providerId: e.providerId != null ? String(e.providerId) : null,
    // http(s) URLs only — a `data:`/base64 payload is dropped here so it can
    // never ride into a picker list (and the row falls back to the letter badge).
    iconUrl: Za(
      typeof e.iconUrl == "string" ? e.iconUrl : typeof e.providerIconUrl == "string" ? e.providerIconUrl : typeof e.logoUrl == "string" ? e.logoUrl : null
    ),
    intelligenceIndex: Lp(e),
    inputPerM: Ua(e, "input"),
    outputPerM: Ua(e, "output"),
    cachedPerM: o.cachedPerM,
    cachedPerMSource: o.source,
    costCurrency: Pp(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: a,
    availableHostingTypes: $p(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((i) => String(i)) : void 0
  };
}
function Bp(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of [...t, ...e]) {
    const a = rc(r);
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
      availableHostingTypes: ac(
        o.availableHostingTypes,
        a.availableHostingTypes
      ),
      preferredHostingType: a.preferredHostingType || o.preferredHostingType,
      iconUrl: a.iconUrl || o.iconUrl,
      providerId: a.providerId || o.providerId,
      dataPolicyBadges: sc(o.dataPolicyBadges, a.dataPolicyBadges)
    });
  }
  return [...n.values()].filter(
    (r) => ld({
      capabilities: r.capabilities,
      category: r.category,
      externalModelId: r.externalModelId
    })
  );
}
function ac(e, t) {
  const n = [...e];
  for (const r of t) n.includes(r) || n.push(r);
  return n;
}
function sc(e, t) {
  const n = [];
  for (const r of [...e ?? [], ...t ?? []])
    r && !n.includes(r) && n.push(r);
  return n.length ? n : void 0;
}
const Dp = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), Go = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function oc(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), a = [t, n, r].filter(Boolean), o = [];
  for (const i of a)
    o.push(i), !i.startsWith("~") && !i.startsWith("openrouter/") && o.push(`openrouter/${i}`);
  return [...new Set(o)];
}
function Op(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), a = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", o = /* @__PURE__ */ new Set();
  for (const i of [n, a, r, t]) {
    for (const c of oc(i)) o.add(c);
    const l = String(i || "").trim();
    l && o.add(l);
  }
  return o;
}
function Fp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of [
      n.id,
      n.modelRef,
      n.externalModelId,
      String(n.modelRef || "").replace(/^static:/, ""),
      ...oc(n.externalModelId)
    ]) {
      const a = String(r || "").trim();
      a && !t.has(a) && t.set(a, n);
      const o = a.toLowerCase();
      o && !t.has(o) && t.set(o, n);
    }
  return t;
}
function jp(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function qp(e, t) {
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
function Hp(e) {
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
function Wp(e, t) {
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
    availableHostingTypes: ac(
      e.availableHostingTypes,
      t.availableHostingTypes
    ),
    dataPolicyBadges: sc(e.dataPolicyBadges, t.dataPolicyBadges)
  };
}
function zp(e) {
  var o;
  const t = Hp(e.entitlementsPayload || {}), n = Bp(e.availableRows || [], e.catalogRows || []), r = Fp(n), a = /* @__PURE__ */ new Map();
  for (const i of t) {
    const l = String(i.id || i._id || i.modelId || "").trim();
    if (!l) continue;
    const c = i.subscriptionId ? String(i.subscriptionId) : "", d = String(i.source || "").trim(), m = Array.isArray(i.routes) && i.routes.length > 0;
    if (!c && !m || d && !Dp.has(d) && !l.startsWith("private::") && !l.startsWith("reseller::") && !m)
      continue;
    const f = jp(r, Op(i)), y = qp(i, f);
    if (!y) continue;
    const N = (f != null && f.id && Go.test(String(f.id)) ? String(f.id) : null) || (i.inferenceCatalogModelId && Go.test(String(i.inferenceCatalogModelId)) ? String(i.inferenceCatalogModelId) : null), v = N || (f == null ? void 0 : f.id) || y, g = N || (f != null && f.id ? f.id : v.startsWith("static:") ? v : `static:${v}`), C = Array.isArray(i.routes) ? i.routes : [], p = (o = C.find((S) => Array.isArray(S.pricing) && S.pricing.length)) == null ? void 0 : o.pricing, M = C.map((S) => S.hostingType || S.preferredHostingType).find((S) => typeof S == "string" && S), x = rc({
      ...i,
      id: v,
      modelRef: g,
      displayName: (f == null ? void 0 : f.label) || i.name || i.displayName || y,
      name: (f == null ? void 0 : f.label) || i.name || i.displayName || y,
      category: i.category || (f == null ? void 0 : f.category) || "chat",
      capabilities: i.capabilities || (f == null ? void 0 : f.capabilities),
      externalModelId: i.externalModelId || (f == null ? void 0 : f.externalModelId) || y,
      preferredHostingType: i.preferredHostingType || M || (f == null ? void 0 : f.preferredHostingType),
      availableHostingTypes: i.availableHostingTypes || (f == null ? void 0 : f.availableHostingTypes),
      hostingType: i.hostingType || M || (f == null ? void 0 : f.preferredHostingType),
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
    x && (x.modelRef = g, f ? a.set(v, Wp(x, { ...f, id: v, modelRef: g })) : a.set(v, { ...x, id: v, modelRef: g }));
  }
  return [...a.values()];
}
function Cr(e) {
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
function Yo(e) {
  return !(!e || typeof e != "object" || "ok" in e && e.ok === !1);
}
function Jo(e) {
  return !e || typeof e != "object" ? !0 : e.ok !== !0;
}
function Vp(e) {
  if (e && typeof e == "object") {
    const t = e;
    if (typeof t.message == "string" && t.message.trim()) return t.message;
    if (typeof t.error == "string" && t.error.trim()) return t.error;
  }
  return "entitlements.list failed";
}
function Xo(e) {
  return Array.isArray(e.models) ? e.models : Array.isArray(e.items) ? e.items : [];
}
function Kp(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function Gp(e, t) {
  const n = typeof (t == null ? void 0 : t.employeeId) == "string" ? t.employeeId.trim() : "", [r, a] = await Promise.all([
    e.send("anx.inference.models.available", {}),
    e.send("anx.inference.models.list", { publishedOnly: !1 })
  ]);
  let o = await e.send(
    "anx.ai-agents.entitlements.list",
    n ? { employeeId: n } : {}
  );
  if (n) {
    const y = Cr(o);
    (Jo(o) || !Kp(y)) && (o = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (Jo(o))
    throw new Error(Vp(o));
  const i = Yo(r) ? Xo(Cr(r)) : [], l = Yo(a) ? Xo(Cr(a)) : [], c = Cr(o), d = zp({
    availableRows: i,
    catalogRows: l,
    entitlementsPayload: c
  }), m = c.defaultModel ?? c.defaultModelId, f = typeof m == "string" && m.trim() ? m.trim() : null;
  return Object.assign(d, { defaultModelId: f });
}
function Yp(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((d) => d.id === n || d.modelRef === n), a = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, o = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, i = String(o).replace(/^static:/i, "");
  let l;
  a.test(i) ? l = i : String(o).startsWith("static:") ? l = String(o) : l = `static:${i}`;
  const c = { modelId: l };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const Jp = Object.freeze({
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
}), Xp = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function Qp(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function Ba(e, t) {
  const n = Qp(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, Jp) || "");
}
function Qo(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${Xp}"></head><body>${t}</body></html>`;
}
function Zp(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return Ba(typeof n == "string" ? n : "", t.purify);
}
function eg(e = {}) {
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
const Ke = Object.freeze({
  TEXT: "text",
  MARKDOWN: "markdown",
  HTML: "html",
  PDF: "pdf",
  IMAGE: "image",
  OFFICE_WORD: "office-word",
  OFFICE_SHEET: "office-sheet",
  OFFICE_SLIDE: "office-slide",
  OTHER: "other"
}), tg = /^image\//, ng = /^application\/pdf$/, rg = /^(text\/html|application\/xhtml\+xml)$/, ag = /^(text\/markdown|text\/x-markdown)$/, sg = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, og = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), ig = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), lg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function cg(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return tg.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? Ke.IMAGE : ng.test(n) || /\.pdf$/i.test(r) ? Ke.PDF : rg.test(n) || /\.html?$/i.test(r) ? Ke.HTML : ag.test(n) || /\.md$/i.test(r) ? Ke.MARKDOWN : og.has(n) || /\.(docx|doc|odt)$/i.test(r) ? Ke.OFFICE_WORD : ig.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? Ke.TEXT : Ke.OFFICE_SHEET : lg.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? Ke.OFFICE_SLIDE : sg.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? Ke.TEXT : Ke.OTHER;
}
const Ca = 2e5;
function ug(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function dg(e) {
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
    const c = r[l], d = await n.file(c).async("string"), m = ug(d);
    i.push({ index: l + 1, text: m, images: l === 0 ? a : [] });
  }
  return i;
}
async function hg(e, t) {
  const n = cg(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
  if (!r && n !== Ke.OTHER)
    return { kind: "other", downloadUrl: null, message: "No URL available for this file." };
  if (n === Ke.IMAGE && r)
    return { kind: "image", objectUrl: r };
  if (n === Ke.PDF && r)
    return { kind: "pdf", objectUrl: r };
  if (!r)
    return { kind: "other", downloadUrl: null, message: "No preview available." };
  const a = await fetch(r);
  if (!a.ok)
    throw new Error(`Failed to fetch file (${a.status})`);
  const o = await a.arrayBuffer();
  if (n === Ke.TEXT)
    return { kind: "text", text: new TextDecoder().decode(o).slice(0, Ca) };
  if (n === Ke.MARKDOWN) {
    const i = new TextDecoder().decode(o).slice(0, Ca);
    return { kind: "markdown", html: Zp(i, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === Ke.HTML) {
    const i = new TextDecoder().decode(o).slice(0, Ca), l = Ba(i, t.purify);
    return { kind: "html", srcdoc: Qo(l) };
  }
  if (n === Ke.OFFICE_WORD) {
    const i = await import("./index-aTRBWGVt.js").then((m) => m.i), c = await (i.default || i).convertToHtml({ arrayBuffer: o }), d = Ba((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: Qo(d) };
  }
  if (n === Ke.OFFICE_SHEET) {
    const i = await import("./xlsx-sGWAEn_t.js"), l = i.read(o, { type: "array", cellDates: !0 }), c = l.SheetNames || [], d = c[0], m = d ? l.Sheets[d] : null, f = m ? i.utils.sheet_to_json(m, { header: 1, defval: "" }) : [], y = eg({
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
  if (n === Ke.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await dg(o), downloadUrl: r };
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
function fg(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function mg({ preview: e, name: t }) {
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
    /* @__PURE__ */ s("table", { children: /* @__PURE__ */ s("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ s("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((a, o) => /* @__PURE__ */ s("td", { children: fg(a) }, o)) }, r)) }) })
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
function pg({ file: e }) {
  const [t, n] = w(null), [r, a] = w(null), [o, i] = w(!0);
  return W(() => {
    let l = !1;
    return i(!0), a(null), n(null), hg(e, {
      purify: zi,
      parseMarkdown: (c) => Ha.parse(String(c || ""), { async: !1 })
    }).then((c) => {
      l || n(c);
    }).catch((c) => {
      l || a(c instanceof Error ? c.message : String(c));
    }).finally(() => {
      l || i(!1);
    }), () => {
      l = !0;
    };
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), o ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ s(mg, { preview: t, name: e.name }) : null;
}
function Zo({ tabs: e, activeTabId: t, onSelectTab: n, onCloseTab: r }) {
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
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ s(pg, { file: a }, a.tabId) })
  ] });
}
function wa(e, t) {
  if (!e) return t;
  const n = e.error;
  return typeof e.message == "string" && e.message || (n == null ? void 0 : n.message) || t;
}
function gg({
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
      d(wa(g, "Failed to create workspace"));
      return;
    }
    c();
  }, N = async (g) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const C = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: g.id
    });
    if ((C == null ? void 0 : C.ok) === !1) {
      d(wa(C, "Failed to remove item"));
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
      d(wa(g, "Failed to unlink workspace"));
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
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => m(g), children: g.label || g.fileId || g.id }),
            /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: g.mimeType || "—" }),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: o,
                onClick: () => void N(g),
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
function ei({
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
    yg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ s(
    bg,
    {
      card: e,
      busy: o,
      error: r,
      onAllow: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ s(
    vg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ s(
    _g,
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
function yg({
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
      e.mode ? ` · ${Un(e.mode)} mode` : ""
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
function vg({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDecline: a
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Mode switch request", children: [
    /* @__PURE__ */ s("strong", { children: "Switch mode?" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      Un(e.from),
      " → ",
      Un(e.to)
    ] }),
    e.reason ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.reason }) : null,
    e.planRef ? /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      "Plan: ",
      e.planRef
    ] }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: [
        "Switch to ",
        Un(e.to)
      ] }),
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: [
        "Stay in ",
        Un(e.from)
      ] })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function bg({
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
function _g({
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
const xg = [
  { id: "user", label: "Just me" },
  { id: "org", label: "My organization" },
  { id: "agent", label: "This agent" }
];
function ti(e) {
  return {
    title: e.title || "Active plan",
    status: e.status,
    todos: e.todos
  };
}
function ni({
  question: e,
  chat: t,
  conversationId: n,
  onAnswered: r
}) {
  const [a, o] = w([]), [i, l] = w(""), [c, d] = w(!1), [m, f] = w(null), [y, N] = w(e.rememberDecision === !0), [v, g] = w("user"), [C, p] = w(""), M = (A) => {
    o((k) => e.multiSelect ? k.includes(A) ? k.filter((j) => j !== A) : [...k, A] : k.includes(A) ? [] : [A]);
  }, x = a.length > 0 || i.trim().length > 0, S = async () => {
    if (x) {
      d(!0), f(null);
      try {
        const A = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: i.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: y, scope: v, why: C.trim() || null } } : {}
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
          onChange: () => M(A.id)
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
              onChange: (A) => g(A.target.value),
              children: xg.map((A) => /* @__PURE__ */ s("option", { value: A.id, children: A.label }, A.id))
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
            value: C,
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
        disabled: c || !x,
        onClick: () => void S(),
        children: "Send"
      }
    ) }),
    m ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: m }) : null
  ] });
}
function ri({
  plan: e
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__plan-card", role: "region", "aria-label": "Active plan", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__plan-head", children: [
      /* @__PURE__ */ s("strong", { children: e.title }),
      /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        e.status || "active",
        " · ",
        cd(e.todos).label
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
function ai({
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
function si(e) {
  var a, o;
  if (!e || typeof e != "object") return !1;
  const t = e;
  if ([t.code, t.kind, (a = t.error) == null ? void 0 : a.code, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.code)].some((i) => i === "APP_ACCESS_FORBIDDEN" || i === "APP_COMMAND_FORBIDDEN")) return !0;
  const r = [t.message, (o = t.error) == null ? void 0 : o.message, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.message)].filter(Boolean).join(" ");
  return /APP_ACCESS_FORBIDDEN|not available to app identities|OAuth2 app grant/i.test(r);
}
function oi(e) {
  const { grantId: t, decision: n, selectedScope: r = null, transport: a = "command" } = e, o = n !== "deny_once" && r ? { scope: r } : {};
  return a === "client-tool-result" ? {
    command: "anx.communicate.client-tool.result",
    payload: { result: { approved: n === "allow_once" || n === "allow_always", decision: n, grantId: t, ...o } }
  } : {
    command: "anx.security.data-access.respond",
    payload: { grantId: t, decision: n, ...o }
  };
}
function ii({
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
  ), N = async (C, p) => {
    var A;
    const x = oi({
      grantId: e.grantId,
      decision: C,
      selectedScope: p,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const k = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: x
      });
      if (k.ok) {
        o();
        return;
      }
      c(k.message || "Failed to record decision");
      return;
    }
    const S = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: x
    }));
    if (S && S.ok === !1) {
      c(((A = S.error) == null ? void 0 : A.message) || S.message || "Failed to record decision");
      return;
    }
    o();
  }, v = async (C) => {
    var x;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    m(!0), c(null);
    const p = (e.scopeChoices || []).find((S) => `${S.kind}:${S.id}` === f), M = p && !p.isLeaf ? { kind: p.kind, id: p.id } : null;
    try {
      if (a === "client-tool-result") {
        await N(C, M);
        return;
      }
      if (!(t != null && t.send)) {
        o();
        return;
      }
      const S = oi({
        grantId: e.grantId,
        decision: C,
        selectedScope: M,
        transport: "command"
      }), A = await t.send(S.command, S.payload);
      if ((A == null ? void 0 : A.kind) === "sca_required" || (A == null ? void 0 : A.responseCode) === 202) {
        i == null || i({
          authRequestId: A.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((A == null ? void 0 : A.ok) === !1) {
        if (si(A)) {
          await N(C, M);
          return;
        }
        c(((x = A.error) == null ? void 0 : x.message) || A.message || "Failed to record decision");
        return;
      }
      o();
    } catch (S) {
      if (si(S))
        try {
          await N(
            C,
            p && !p.isLeaf ? { kind: p.kind, id: p.id } : null
          );
          return;
        } catch (A) {
          c(A instanceof Error ? A.message : String(A));
          return;
        }
      c(S instanceof Error ? S.message : String(S));
    } finally {
      m(!1);
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Data access approval", children: [
    /* @__PURE__ */ s("strong", { children: "Data access required" }),
    /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.message }),
    (e.scopeChoices || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__grant-scopes", children: (e.scopeChoices || []).map((C) => {
      const p = `${C.kind}:${C.id}`;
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
        C.label
      ] }, p);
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
function Ig(e) {
  return [...e.commandNames || [], ...e.command ? [e.command] : []].filter((t, n, r) => t.trim() && r.indexOf(t) === n).slice(0, 6);
}
function li(e) {
  return !!(e.requiredOnboardingType && !e.onboardingSatisfied);
}
async function ci(e, t, n) {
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
async function ui(e, t) {
  const n = String(t.callId || "").trim();
  return !(e != null && e.resumeClientTool) || !n ? { ok: !0 } : e.resumeClientTool({
    callId: n,
    conversationId: t.conversationId || void 0,
    result: { approved: t.decision !== "deny", decision: t.decision }
  });
}
function ic({
  prompts: e,
  client: t,
  chat: n,
  conversationId: r,
  onChange: a,
  onSca: o
}) {
  const [i, l] = w(null), [c, d] = w(null), [m, f] = w(!1);
  if (!e.length) return null;
  const y = e.filter((p) => p.elevationId && !li(p)), N = async (p, M) => {
    const x = String(p.elevationId || "").trim();
    if (!x) {
      l("Missing elevationId");
      return;
    }
    d(x), l(null);
    try {
      const S = await ci(t, x, M);
      if (S.kind === "sca") {
        o == null || o({
          authRequestId: S.authRequestId,
          command: "anx.ai-agents.elevations.respond"
        });
        return;
      }
      if (S.kind === "error") {
        l(S.message);
        return;
      }
      a(e.filter((A) => A.elevationId !== x)), await ui(n, {
        callId: p.callId,
        conversationId: p.conversationId ?? r,
        decision: M
      });
    } catch (S) {
      l(S instanceof Error ? S.message : String(S));
    } finally {
      d(null);
    }
  }, v = async (p) => {
    if (!y.length) return;
    f(!0), l(null);
    const M = [...e], x = [], S = /* @__PURE__ */ new Set();
    let A;
    try {
      for (const k of y) {
        const j = String(k.elevationId || "").trim();
        if (!j) continue;
        const T = await ci(t, j, p);
        if (T.kind === "sca") {
          o == null || o({
            authRequestId: T.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (T.kind === "error") {
          x.push(`${k.pack || j}: ${T.message}`);
          continue;
        }
        const B = M.findIndex((R) => R.elevationId === j);
        B >= 0 && M.splice(B, 1);
        const b = String(k.callId || "").trim();
        b && (S.add(b), A = A ?? k.conversationId);
      }
      a(M), x.length && l(x[0]);
      for (const k of S)
        await ui(n, {
          callId: k,
          conversationId: A ?? r,
          decision: p
        });
    } catch (k) {
      l(k instanceof Error ? k.message : String(k));
    } finally {
      f(!1);
    }
  }, g = m || c != null, C = e.length > 1;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-dock", role: "region", "aria-label": "Permission elevation", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__elevation-head", children: /* @__PURE__ */ s("strong", { children: C ? `Permissions needed (${e.length})` : "Permission needed" }) }),
    C && y.length > 1 ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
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
    /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-items", children: e.map((p) => {
      const M = String(p.elevationId || ""), x = li(p), S = Ig(p), A = c === M || m;
      return /* @__PURE__ */ u("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-item-head", children: [
          p.pack ? /* @__PURE__ */ s("span", { className: "nexus-chat__elevation-pack", children: p.pack }) : null,
          /* @__PURE__ */ s("p", { className: "nexus-chat__elevation-reason", children: p.reason || p.message || "This action needs your approval before the agent can continue." })
        ] }),
        S.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-commands", children: S.map((k) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ s("code", { children: k }) }, k)) }) : null,
        x ? /* @__PURE__ */ u("div", { className: "nexus-chat__error", children: [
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
              onClick: () => void N(p, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: A,
              onClick: () => void N(p, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: A,
              onClick: () => void N(p, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: A,
              onClick: () => void N(p, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        x ? null : /* @__PURE__ */ u("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ s("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, M || S[0] || p.pack || "elevation");
    }) }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: Cg(i) }) : null
  ] });
}
function Qy({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  onResponded: a,
  onSca: o
}) {
  return /* @__PURE__ */ s(
    ic,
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
function Cg(e) {
  return e === "COMMAND_NOT_ALLOWED" || e.includes("COMMAND_NOT_ALLOWED") ? "This app cannot record that decision yet." : /OAuth2 app grant|APP_COMMAND_FORBIDDEN/i.test(e) ? "Sign in again so this app can approve agent permissions." : e;
}
function di({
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
function wg(e) {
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
function lc(e) {
  if (!Array.isArray(e) || !e.length) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (String(r.status || "").toLowerCase() !== "pending") continue;
    const a = wg(r);
    !(a != null && a.elevationId) || n.has(a.elevationId) || (n.add(a.elevationId), t.push(a));
  }
  return t;
}
function Zy(e) {
  return lc(e)[0] || null;
}
function hi(e, t = {}) {
  const n = Array.isArray(e) ? e : [], r = t.conversationId || null, a = t.callId || null;
  return n.map((o) => ({
    ...o,
    conversationId: o.conversationId ?? r,
    callId: o.callId ?? a
  }));
}
function kg(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  if (t.ok === !1) return [];
  const n = t.responseObject ?? t.data;
  return Array.isArray(n) ? n : [];
}
function fi(e, t) {
  if (!t) return [...e];
  const n = String(t.elevationId || "").trim();
  if (!n) return [...e];
  const r = { ...t, elevationId: n }, a = e.findIndex((i) => i.elevationId === n);
  if (a < 0) return [...e, r];
  const o = [...e];
  return o[a] = { ...o[a], ...r }, o;
}
function ev(e, t) {
  const n = String(t || "").trim();
  return n ? e.filter((r) => r.elevationId !== n) : [...e];
}
function mi(e) {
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
const pi = ja("nexus-chat-react");
function gi(e) {
  if (!e || typeof e != "object") return [];
  const t = e, n = t.responseObject ?? t.data ?? t;
  if (Array.isArray(n)) return n;
  if (n && typeof n == "object") {
    const r = n.items || n.assets;
    if (Array.isArray(r)) return r;
  }
  return [];
}
function Ng(e) {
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
function Sg({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: a }) {
  var U;
  const [o, i] = w([]), [l, c] = w("me"), [d, m] = w({ v: 1 }), [f, y] = w([]), [N, v] = w(null), [g, C] = w(null), [p, M] = w(null), [x, S] = w(!1), [A, k] = w(null), j = ye(
    () => [{ kind: "me", id: "me", label: "Me" }, ...o],
    [o]
  ), T = re(async () => {
    if (n != null && n.send)
      try {
        const E = await n.send("anx.ai-agents.virtual-employees.list", {}), O = gi(E);
        i(
          O.map((q) => {
            if (!q || typeof q != "object") return null;
            const z = q, se = String(z.id || z._id || z.virtualEmployeeId || "");
            if (!se) return null;
            const te = String(z.displayName || z.name || se);
            return { kind: "agent", id: se, label: te };
          }).filter((q) => !!q)
        );
      } catch {
        i([]);
      }
  }, [n]), B = re(async () => {
    if (n != null && n.send) {
      v(null);
      try {
        const E = await n.send("anx.inference.avatar-assets.list", {}), O = gi(E).map(Ng).filter((z) => !!z), q = a || null;
        y(
          O.filter(
            (z) => z.visibility === "public" && z.validationStatus === "verified" ? !0 : q != null && z.ownerId === q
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
    e && (T(), B());
  }, [e, T, B]), W(() => {
    const E = pi.get(l) || { v: 1 };
    m(Ar(E, { v: 1 })), C(null), M(null);
  }, [l]), !e) return null;
  const b = (E) => {
    m((O) => Ar(O, { ...E, v: 1 }));
  }, R = async () => {
    if (d.vrmUrl && String(d.vrmUrl).startsWith("blob:")) {
      C("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    if (d.gestureManifestUrl && String(d.gestureManifestUrl).startsWith("blob:")) {
      C("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    S(!0), C(null), M(null);
    const E = { ...d, v: 1 };
    pi.set(l, E);
    const O = Hi(E);
    try {
      if (!(n != null && n.send)) {
        M("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const q = await n.send("anx.users.profile.update", {
          profile: O,
          ...O
        });
        if ((q == null ? void 0 : q.ok) === !1) {
          C(q.message || "Profile update failed");
          return;
        }
      } else {
        const q = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: O.presence,
          vrmUrl: O.vrmUrl,
          avatar3dUrl: O.avatar3dUrl,
          publicProfile: O
        });
        if ((q == null ? void 0 : q.ok) === !1) {
          C(q.message || "Agent update failed");
          return;
        }
      }
      M("Saved");
    } catch (q) {
      C(q instanceof Error ? q.message : String(q));
    } finally {
      S(!1);
    }
  }, L = async (E) => {
    if (!(!E || !(n != null && n.send))) {
      k(null), S(!0);
      try {
        const O = await E.arrayBuffer(), q = new Uint8Array(O);
        let z = "";
        for (let Ce = 0; Ce < q.length; Ce += 1) z += String.fromCharCode(q[Ce]);
        const se = btoa(z), te = E.name.toLowerCase(), Z = te.endsWith(".vrma") ? "vrma" : te.endsWith(".vrm") ? "vrm" : void 0, he = await n.send("anx.inference.avatar-assets.upload", {
          filename: E.name,
          mimeType: E.type || "application/octet-stream",
          dataBase64: se,
          visibility: "private",
          license: "owner",
          ...Z ? { kind: Z } : {}
        });
        if ((he == null ? void 0 : he.ok) === !1) {
          k(he.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const be = he.responseObject || he.data, ce = be && typeof be.id == "string" ? be.id : null;
        if (ce) {
          const Ce = mi({
            id: ce,
            url: be == null ? void 0 : be.url,
            kind: (be == null ? void 0 : be.kind) || Z,
            validationStatus: (be == null ? void 0 : be.validationStatus) || "pending_admin"
          });
          Ce ? b(Ce) : k("Upload did not return a catalog URL.");
        } else
          k("Upload did not return a catalog asset id.");
        await B();
      } catch (O) {
        k(
          O instanceof Error ? O.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        S(!1);
      }
    }
  }, D = async (E, O) => {
    if (!(!(n != null && n.send) || !r)) {
      S(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: E,
          validationStatus: O
        }), await B();
      } catch (q) {
        v(q instanceof Error ? q.message : "set-validation failed");
      } finally {
        S(!1);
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
              children: j.map((E) => /* @__PURE__ */ s("option", { value: E.id, children: E.label }, E.id))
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
                const O = E.target.value || null;
                if (O != null && O.startsWith("blob:")) {
                  k("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                b({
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
              onChange: (E) => {
                const O = E.target.value || null;
                if (O != null && O.startsWith("blob:")) {
                  k("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                b({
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
              disabled: x || !n,
              onChange: (E) => {
                var O;
                return void L(((O = E.target.files) == null ? void 0 : O[0]) || null);
              }
            }
          ),
          A ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: A }) : null,
          /* @__PURE__ */ s("ul", { className: "nexus-chat__asset-list", children: f.map((E) => {
            var O, q;
            return /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !E.url || E.url.startsWith("blob:"),
                  onClick: () => {
                    const z = mi(E);
                    z && b(z);
                  },
                  children: "Use"
                }
              ),
              Ih(E) && E.url && !E.url.startsWith("blob:") ? /* @__PURE__ */ s(
                zt,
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
                  ((O = E.details) == null ? void 0 : O.clamav) == null ? "—" : JSON.stringify(E.details.clamav)
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "aiReview: ",
                  ((q = E.details) == null ? void 0 : q.aiReview) == null ? "null" : JSON.stringify(E.details.aiReview)
                ] })
              ] }),
              r ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: x,
                    onClick: () => void D(E.id, "verified"),
                    children: "Verify"
                  }
                ),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: x,
                    onClick: () => void D(E.id, "rejected"),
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
            disabled: x,
            onClick: () => void R(),
            children: "Save presence"
          }
        ) }),
        g ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: g }) : null,
        p ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: p }) : null
      ]
    }
  ) });
}
function Ag({
  conversationId: e,
  title: t,
  store: n = $t
}) {
  const r = $r(e, n), a = r.speaking, o = r.autoVoice;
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
const Tg = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function Mg(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const yi = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function Eg(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function vi(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return Rl(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const cc = "anx-chat-session-list:latest-only";
function Rg(e = !1) {
  try {
    const t = localStorage.getItem(cc);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function Pg(e) {
  try {
    localStorage.setItem(cc, e ? "1" : "0");
  } catch {
  }
}
function bi(e) {
  const [t, n] = w("all"), [r, a] = w(""), [o, i] = w(!1), [l, c] = w(!1), [d, m] = w(() => Rg(!1)), [f, y] = w({}), [N, v] = w(null), g = V(null), p = e.identities.filter((b) => !e.hiddenKeys.includes(b.key)).length > 1, M = ye(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), x = (b) => {
    if (!b) return null;
    const R = e.identities.find((L) => L.orgId === b);
    return (R == null ? void 0 : R.label) || null;
  }, S = ye(() => {
    const b = yi.find((R) => R.id === t);
    return b ? `Filter: ${b.label}` : "Filter";
  }, [t]), { rows: A, nestedByParent: k } = ye(() => {
    const b = r.trim().toLowerCase(), { parents: R, children: L } = wm(e.rows), D = /* @__PURE__ */ new Map();
    for (const E of R) {
      const O = Cm(E, e.rows, {
        parentFocused: E.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      O.length && D.set(E.conversationId, O);
    }
    let U = [...R, ...L].filter((E) => pm(E, t)).filter((E) => !b || `${E.title} ${E.summary} ${E.agentName || ""}`.toLowerCase().includes(b) ? !0 : xn(E) ? !1 : (D.get(E.conversationId) || []).some(
      (q) => `${q.title} ${q.summary}`.toLowerCase().includes(b)
    )).sort((E, O) => O.updatedAt - E.updatedAt);
    return d && (U = km(U, { isActive: (E) => E.id === e.activeRowId })), { rows: U, nestedByParent: D };
  }, [e.rows, e.activeRowId, t, r, d]), j = () => {
    i(!1), c(!1), v(null);
  };
  W(() => {
    const b = (R) => {
      const L = g.current;
      L && R.target instanceof Node && L.contains(R.target) || (j(), y((D) => Object.values(D).some(Boolean) ? {} : D));
    };
    return document.addEventListener("pointerdown", b, !0), () => document.removeEventListener("pointerdown", b, !0);
  }, []);
  const T = () => {
    m((b) => (Pg(!b), !b));
  }, B = (b, R) => {
    R.preventDefault(), R.stopPropagation(), i(!1), c(!1), v({ row: b, x: R.clientX || 0, y: R.clientY || 0 });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__inbox", ref: g, children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ u("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ s("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ s(pf, { className: "nexus-chat__session-search-icon", size: 14 }),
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
            title: S,
            "aria-label": S,
            "aria-haspopup": "listbox",
            "aria-expanded": o,
            onClick: (b) => {
              b.stopPropagation(), c(!1), i((R) => !R);
            },
            children: /* @__PURE__ */ s(ff, { size: 14 })
          }
        ),
        o ? /* @__PURE__ */ s("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: yi.map((b) => /* @__PURE__ */ s(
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
            children: /* @__PURE__ */ s(mf, { size: 15 })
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
      const R = e.hiddenKeys.includes(b.key), L = Sm(b, e.identityStatus), D = Rl(L), U = Eg(b);
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${b.orgId ? "" : " nexus-chat__identity-chip--private"}${R ? " is-hidden" : ""}${D ? " is-error" : ""}`,
          title: vi(b, R, L),
          "aria-label": vi(b, R, L),
          "aria-pressed": !R,
          onClick: (E) => {
            E.stopPropagation(), e.onToggleIdentity(b.key);
          },
          children: U ? /* @__PURE__ */ s(
            zt,
            {
              src: U,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: fn(b.label) })
            }
          ) : /* @__PURE__ */ s("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: fn(b.label) }) })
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
            /* @__PURE__ */ s(yf, { size: 12 }),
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
            b.stopPropagation(), T();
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
        var q;
        const R = Oa(b, e.highlightAgentId), L = Im(b, x(b.orgId)), D = _m(b, e.activityConnectionStatus || "disconnected"), U = k.get(b.conversationId) || [], E = !!f[b.conversationId], O = U.filter((z) => z.streaming).length;
        return /* @__PURE__ */ u(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === b.id ? " is-active" : ""}${R ? " nexus-chat__session-row--highlight" : ""}${E ? " is-nest-open" : ""}`,
            "aria-current": R ? "true" : void 0,
            onClick: () => e.onOpen(b),
            onContextMenu: (z) => B(b, z),
            children: [
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
                Pa(b, p) ? /* @__PURE__ */ s(
                  zt,
                  {
                    src: Pa(b, p) || "",
                    alt: ((q = b.ownerAttribution) == null ? void 0 : q.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-face", children: b.avatarUrl ? /* @__PURE__ */ s(
                    zt,
                    {
                      src: b.avatarUrl,
                      alt: "",
                      fallback: fn(b.avatarName || b.title)
                    }
                  ) : /* @__PURE__ */ s("span", { className: "nexus-chat__session-initials", children: fn(b.avatarName || b.title) }) }),
                  /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${D}`,
                      title: xm(D),
                      "aria-hidden": "true"
                    }
                  ),
                  b.kind === "agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--ai", children: "AI" }) : b.kind === "group" || b.kind === "room" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--group", children: "G" }) : null
                ] })
              ] }),
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-body", children: [
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-top", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-title", children: b.title }),
                  M.has(b.conversationId) ? /* @__PURE__ */ s(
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
                  /* @__PURE__ */ s(Ag, { conversationId: b.conversationId, title: `Voice: ${b.title}` })
                ] }),
                U.length || b.activeSubAgentCount || b.summary || L ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-subtitle", children: [
                  U.length ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${O ? " is-live" : ""}${E ? " is-open" : ""}`,
                      "aria-expanded": E,
                      title: O ? `${O} running · click to ${E ? "collapse" : "expand"}` : `Subagents · click to ${E ? "collapse" : "expand"}`,
                      onClick: (z) => {
                        z.stopPropagation(), y((se) => se[b.conversationId] ? {} : { [b.conversationId]: !0 });
                      },
                      children: [
                        O ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: O && O === U.length ? O === 1 ? "1 subagent" : `${O} subagents` : O ? `${O}/${U.length} subagents` : U.length === 1 ? "1 subagent" : `${U.length} subagents` }),
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: E ? "▾" : "▸" })
                      ]
                    }
                  ) : b.activeSubAgentCount ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: b.activeSubAgentCount === 1 ? "1 subagent" : `${b.activeSubAgentCount} subagents` })
                  ] }) : b.summary ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-subtitle-text", children: b.summary }) : null,
                  L && !U.length && !b.activeSubAgentCount ? /* @__PURE__ */ s("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${L.tone}`, children: L.text }) : null
                ] }) : null,
                E && U.length ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest", role: "list", onClick: (z) => z.stopPropagation(), children: U.map((z) => /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${z.id === e.activeRowId ? " is-active" : ""}${z.streaming ? " is-live" : ""}`,
                    title: z.title,
                    onClick: (se) => {
                      se.stopPropagation(), e.onOpen(z);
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
                  "aria-label": `Actions for ${b.title}`,
                  onClick: (z) => B(b, z),
                  children: /* @__PURE__ */ s(gf, { size: 14 })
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
            children: Mg(N.row).map((b) => /* @__PURE__ */ s(
              "li",
              {
                role: "menuitem",
                onClick: (R) => {
                  var L;
                  R.stopPropagation(), v(null), (L = e.onRowAction) == null || L.call(e, b, N.row);
                },
                children: Tg[b]
              },
              b
            ))
          }
        )
      }
    ) : null
  ] });
}
function _i(e) {
  return !e || e.type !== "agent" ? !1 : !!(e.scope === "org" || e.orgId);
}
function Lg(e, t) {
  const n = Array.isArray(e) ? e.filter(Boolean) : [];
  return t === "agent" ? n.filter((r) => r.type === "agent" || r.type === "asset_agent") : n.filter((r) => r.type === "user");
}
function xi(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => String(r.name || "").toLowerCase().includes(n)) : e;
}
function Ii(e) {
  return e.filter((t) => t.contacts.length);
}
function Ug(e, t, n = "general") {
  if (t !== "agent")
    return [{ id: "people", label: null, contacts: e }];
  const r = e.filter((d) => d.type === "agent"), a = e.filter((d) => d.type === "asset_agent"), o = r.filter((d) => !_i(d)), i = r.filter((d) => _i(d)), l = a.filter((d) => d.relation !== "operator"), c = a.filter((d) => d.relation === "operator");
  return Ii(n === "assets" ? [
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ] : [
    { id: "own_agents", label: "Own agents", contacts: o },
    { id: "org_agents", label: "Org agents", contacts: i },
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ]);
}
function $g(e) {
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
function Bg(e) {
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
function Dg(e) {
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
      for (const c of Bg(l))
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
function Og(e) {
  return e.filter((t) => t.agents.length > 0).map((t) => ({ id: `app:${t.clientId}`, label: t.label, contacts: t.agents }));
}
function Ci(e, t = Date.now()) {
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
function wi(e) {
  return e === "agent" ? "Message agent" : "Direct message";
}
function ki(e, t) {
  return e !== "agent" ? "Search people…" : t === "assets" ? "Search assets…" : t === "apps" ? "Search app agents…" : "Search agents and assets…";
}
function Fg(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : t === "apps" ? "No app agents found" : "No agents found";
}
function jg(e) {
  return String(e.id || "").trim();
}
function Ni(e) {
  const [t, n] = w(""), [r, a] = w(""), [o, i] = w("general"), [l, c] = w(!1);
  W(() => {
    e.open && (n(""), a(""), i("general"), c(!1));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const v = (g) => {
      g.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", v), () => document.removeEventListener("keydown", v);
  }, [e.open, e.onClose]);
  const d = ye(() => {
    if (e.mode === "agent" && o === "apps")
      return Og(e.apps || []).map((g) => ({
        ...g,
        contacts: xi(g.contacts, t)
      }));
    const v = xi(
      $g(Lg(e.contacts, e.mode)),
      t
    );
    return Ug(v, e.mode, o);
  }, [e.contacts, e.mode, e.apps, o, t]), m = ye(
    () => d.reduce((v, g) => v + g.contacts.length, 0),
    [d]
  ), f = ye(
    () => new Set((e.resumableContactIds || []).map((v) => String(v || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  if (!e.open) return null;
  const y = e.mode === "agent", N = (v) => e.onSelect({
    contact: v,
    name: r.trim(),
    forceNew: y ? !0 : l
  });
  return /* @__PURE__ */ u("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": wi(e.mode), children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__picker-backdrop", onClick: e.onClose }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ u("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ s("strong", { children: wi(e.mode) }),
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
            placeholder: ki(e.mode, o),
            "aria-label": ki(e.mode, o),
            onChange: (v) => n(v.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          d.map((v) => /* @__PURE__ */ u("li", { className: "nexus-chat__picker-group", children: [
            v.label ? /* @__PURE__ */ s("div", { className: "nexus-chat__picker-group-label", children: v.label }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__picker-group-list", children: v.contacts.map((g) => {
              var M;
              const C = jg(g), p = y ? (M = e.lastByContactId) == null ? void 0 : M[C] : void 0;
              return /* @__PURE__ */ u("li", { className: "nexus-chat__picker-item", children: [
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": "false",
                    className: "nexus-chat__picker-row",
                    disabled: e.saving,
                    onClick: () => N(g),
                    children: [
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-avatar", children: g.avatarUrl ? /* @__PURE__ */ s(
                        zt,
                        {
                          src: g.avatarUrl,
                          alt: "",
                          fallback: fn(g.name)
                        }
                      ) : fn(g.name) }),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-name", children: g.name }),
                      e.mode === "dm" && f.has(C) ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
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
                      title: `Open the last conversation (${Ci(p.updatedAt)})`,
                      onClick: () => {
                        var x;
                        return (x = e.onOpenLast) == null ? void 0 : x.call(e, g);
                      },
                      children: [
                        "Open last · ",
                        Ci(p.updatedAt)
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
                      onClick: () => N(g),
                      children: "New Chat"
                    }
                  )
                ] }) : null
              ] }, g.id);
            }) })
          ] }, v.id)),
          m ? null : /* @__PURE__ */ s("li", { className: "nexus-chat__picker-empty", children: Fg(e.mode, o) })
        ] })
      ] })
    ] })
  ] });
}
function ka(e, t) {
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
async function qg(e, t) {
  const n = (i, l) => e.send(i, l).catch(() => null), [r, a, o] = await Promise.all([
    n("anx.oauth2.grants.list", { limit: 100 }),
    n("anx.oauth2.org.grants.list", { limit: 100 }),
    n("anx.ai-agents.app-installs.list", {})
  ]);
  return Dg({
    grants: [...ka(r, ["items", "grants"]), ...ka(a, ["items", "grants"])],
    installs: ka(o, ["installs"]),
    contacts: t
  });
}
function as(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function Hg(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: as(t, n) };
  }).filter((t) => t.id);
}
function Wg(e) {
  return (e || []).filter((t) => t && t.type === "asset_agent").map((t) => {
    const n = String(t.assetId || ""), r = String(t.assetAgentKey || "");
    return {
      key: `asset_agent:${n}:${r}`,
      type: "asset_agent",
      id: n,
      assetAgentKey: r,
      label: as(t, r || n)
    };
  }).filter((t) => t.id && t.assetAgentKey);
}
function zg(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: as(t, t.id) })).filter((t) => t.id);
}
const Ur = 30 * 24 * 3600, Vg = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(Ur), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function Kg(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : Ur;
}
function Gg(e) {
  const [t, n] = w(""), [r, a] = w([]), [o, i] = w([]), [l, c] = w([]), [d, m] = w(String(Ur));
  W(() => {
    e.open && (n(""), a([]), i([]), c([]), m(String(Ur)));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const p = (M) => {
      M.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", p), () => document.removeEventListener("keydown", p);
  }, [e.open, e.onCancel]);
  const f = ye(() => Hg(e.contacts), [e.contacts]), y = ye(() => Wg(e.contacts), [e.contacts]), N = ye(() => zg(e.contacts), [e.contacts]), v = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const g = (p, M, x) => {
    M(p.includes(x) ? p.filter((S) => S !== x) : [...p, x]);
  }, C = () => {
    if (!v) return;
    const p = [
      ...r.map((x) => f.find((S) => S.key === x)).filter((x) => !!x).map((x) => ({ type: "agent", id: x.id, displayName: x.label })),
      ...o.map((x) => y.find((S) => S.key === x)).filter((x) => !!x).map((x) => ({
        type: "asset_agent",
        id: x.id,
        assetAgentKey: x.assetAgentKey,
        displayName: x.label
      }))
    ], M = l.map((x) => N.find((S) => S.key === x)).filter((x) => !!x).map((x) => ({ type: "user", id: x.id, displayName: x.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: p,
      participants: M,
      messageTtlSeconds: Kg(d),
      createInviteForHumans: M.length > 0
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
                p.key === "Enter" && (p.preventDefault(), C());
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
        N.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "People" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: N.map((p) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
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
          /* @__PURE__ */ s("select", { value: d, onChange: (p) => m(p.target.value), children: Vg.map((p) => /* @__PURE__ */ s("option", { value: p.value, children: p.label }, p.value)) })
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
              onClick: C,
              children: e.saving ? "Creating…" : "Create"
            }
          )
        ] })
      ] }) })
    ] })
  ] });
}
async function Yg(e, t, n) {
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
const uc = 25;
async function Jg(e, t) {
  const n = String(t.id || "").trim();
  if (!n) return null;
  let r;
  try {
    r = await e.listRooms();
  } catch {
    return null;
  }
  const a = String(t.name || "").trim().toLowerCase(), o = r.filter((i) => String(i.type || "") === "dm").filter((i) => a ? (Array.isArray(i.participantNames) ? i.participantNames : []).some((c) => String(c || "").trim().toLowerCase() === a) : !0).slice(0, uc);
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
async function Xg(e) {
  let t;
  try {
    t = await e.listRooms();
  } catch {
    return [];
  }
  const n = t.filter((a) => String(a.type || "") === "dm").slice(0, uc), r = /* @__PURE__ */ new Set();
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
async function Qg(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const o = await Jg(e, t);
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
async function Zg(e, t) {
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
const ey = 0.125, ty = -2, ny = 3, dc = "anx-chat-text-scale-delta";
function gn(e) {
  return Number.isFinite(e) ? Math.max(ty, Math.min(ny, Math.round(e))) : 0;
}
function ry(e) {
  return 1 + gn(e) * ey;
}
function ay(e, t = "14px") {
  const n = gn(e);
  return n === 0 ? null : `calc(${t} * ${ry(n)})`;
}
function sy(e = 0) {
  try {
    const t = localStorage.getItem(dc);
    return t == null ? gn(e) : gn(Number(t));
  } catch {
    return gn(e);
  }
}
function oy(e) {
  try {
    localStorage.setItem(dc, String(gn(e)));
  } catch {
  }
}
function iy(e, t) {
  if (!e) return;
  const n = ay(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function ly(e) {
  var l, c;
  const t = !!((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) != null && c.trim()), n = ud({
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
    highlightAgentId: dd(e.highlightAgentId)
  };
}
function Si({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const a = hd({ runs: e, ledger: t });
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
function Ai({
  className: e,
  compact: t,
  ...n
}) {
  const r = Wi(n);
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
function cy(e) {
  var r, a, o;
  const t = (a = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && a.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? pd(t, e.contactName) : ((o = e.contactName) == null ? void 0 : o.trim()) || "Nexus Chat",
    avatarUrl: md((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: fd({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function uy(e) {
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
const Ti = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], dy = {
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
function hy(e) {
  const t = dy[e];
  return t || e.replace(/_/g, " ").replace(/\b\w/g, (n) => n.toUpperCase());
}
function Mi(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? null : e;
}
function Ei(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function hc(e) {
  const t = Mi(e.snapshot), r = (Array.isArray(t == null ? void 0 : t.categories) ? t.categories : []).map((m) => Mi(m)).filter((m) => !!m).map((m) => ({
    category: String(m.category || "other"),
    tokens: Ei(m.tokens) ?? 0,
    pct: Ei(m.pct) ?? 0
  })).filter((m) => m.tokens > 0 || m.pct > 0);
  let a = 25;
  const o = r.map((m, f) => {
    const y = Math.max(0, Math.min(100, Math.round(m.pct))), N = {
      category: m.category,
      label: hy(m.category),
      pct: y,
      color: Ti[f % Ti.length] || "#aaaaaa",
      offset: a
    };
    return a -= y, N;
  }), i = gd({
    snapshot: t ?? null,
    tokensUsed: e.tokensUsed ?? null,
    maxContextTokens: e.maxContextTokens ?? null
  }), l = i.pct, c = i.label, d = (t == null ? void 0 : t.measured) !== !1 && Array.isArray(t == null ? void 0 : t.categories);
  return { pct: l, tokenLabel: c, slices: o, measured: d };
}
function Da({ model: e }) {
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
function fy({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, a] = w(!1), [o, i] = w(!1), [l, c] = w(null), d = e == null ? void 0 : e.usage, m = n ?? (e == null ? void 0 : e.conversationId) ?? null, f = !!(m && !(e != null && e.roomId) && (t != null && t.compactConversation)), y = hc({
    snapshot: d == null ? void 0 : d.contextSnapshot,
    tokensUsed: d == null ? void 0 : d.tokensUsed,
    maxContextTokens: d == null ? void 0 : d.maxContextTokens
  }), N = qa(d), v = () => {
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
        children: /* @__PURE__ */ s(pn, { usage: d, compact: !0 })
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
          /* @__PURE__ */ s(Da, { model: y }),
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
          N.hasAny ? /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(pn, { usage: d }) }) : null,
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
function fc({
  levels: e,
  value: t,
  onChange: n
}) {
  if (e && !e.length) return null;
  const r = ll(e), a = cl(t, e), o = Math.max(0, r.indexOf(a));
  return /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning-head", children: [
      /* @__PURE__ */ s("span", { children: "Reasoning" }),
      /* @__PURE__ */ s("span", { "data-nexus-reasoning": "", children: kr(a) })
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
        "aria-valuetext": kr(a),
        "data-nexus-reasoning": "",
        onChange: (i) => {
          const l = r[Number(i.target.value)];
          l && n(l);
        }
      }
    ),
    /* @__PURE__ */ s("div", { className: "nexus-chat__reasoning-stops", children: r.map((i) => /* @__PURE__ */ s("span", { className: i === a ? "is-active" : void 0, children: kr(i) }, i)) })
  ] });
}
const Ri = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function Na(e) {
  const t = e.trim();
  if (!t || Ri.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || Ri.test(r) ? null : r;
}
function my(e) {
  const t = Na(e.label || "");
  if (t) return t;
  const n = Na(e.externalModelId || "");
  return n || Na(e.id || "");
}
function py(e) {
  const t = Hr(Wr(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function gy(e) {
  if (!e) return null;
  const t = {
    name: my(e),
    author: py(e),
    price: ns(e),
    intel: rs(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function yy(e, t, n) {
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
function vy(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function by(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function _y({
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
  const [g, C] = w(!1), [p, M] = w(!1), [x, S] = w(null), A = e == null ? void 0 : e.usage, k = v ?? (e == null ? void 0 : e.conversationId) ?? null, j = !!(k && !(e != null && e.roomId) && (N != null && N.compactConversation)), T = () => {
    !k || !N || (M(!0), S(null), N.compactConversation({ conversationId: k }).catch((U) => S(U instanceof Error ? U.message : "Compact failed")).finally(() => M(!1)));
  }, B = hc({
    snapshot: A == null ? void 0 : A.contextSnapshot,
    tokensUsed: A == null ? void 0 : A.tokensUsed,
    maxContextTokens: A == null ? void 0 : A.maxContextTokens
  }), b = t.length ? gy(f ?? null) : null, R = by(B), L = qa(A), D = vy({
    modelsError: y,
    modelCount: t.length,
    loading: n
  });
  return m === "advanced" ? /* @__PURE__ */ u("details", { className: "nexus-chat__advanced", open: void 0, children: [
    /* @__PURE__ */ s("summary", { children: "Advanced" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__advanced-body", children: [
      c ? d : null,
      /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(
        Pr,
        {
          models: t,
          value: r,
          loading: n,
          onChange: a
        }
      ) }),
      /* @__PURE__ */ s(
        fc,
        {
          levels: o,
          value: i,
          onChange: l
        }
      ),
      D ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: y ? "alert" : void 0, children: D }) : null,
      b ? /* @__PURE__ */ u("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        b.name ? /* @__PURE__ */ s("strong", { children: b.name }) : null,
        b.author ? /* @__PURE__ */ s("span", { children: b.author }) : null,
        b.price ? /* @__PURE__ */ s("span", { title: "Catalog price", children: b.price }) : null,
        b.intel ? /* @__PURE__ */ s("span", { title: "Intelligence score", children: b.intel }) : null
      ] }) : null,
      R ? /* @__PURE__ */ u("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ s(Da, { model: B }),
        B.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: B.slices.map((U) => /* @__PURE__ */ u("li", { children: [
          /* @__PURE__ */ u("span", { children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: U.color } }),
            U.label
          ] }),
          /* @__PURE__ */ u("span", { children: [
            U.pct,
            "%"
          ] })
        ] }, U.category)) }) : B.tokenLabel && B.tokenLabel !== "—" ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: B.tokenLabel }) : null
      ] }) : null,
      L.hasAny ? /* @__PURE__ */ s("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ s(pn, { usage: A }) }) : null
    ] })
  ] }) : c ? d ? /* @__PURE__ */ s("div", { className: "nexus-chat__usage", "data-nexus-surface": "nexus-login", children: d }) : null : /* @__PURE__ */ u("div", { className: "nexus-chat__usage", children: [
    /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(Pr, { models: t, value: r, loading: n, onChange: a }) }),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__usage-bars-btn",
        "data-nexus-context": "",
        title: "Context usage and prompt-cache hit rate",
        onClick: () => C(!0),
        children: /* @__PURE__ */ s(pn, { usage: A, compact: !0 })
      }
    ),
    g ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => C(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (U) => U.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => C(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Da, { model: B }),
          B.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: B.slices.map((U) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: U.color } }),
              U.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              U.pct,
              "%"
            ] })
          ] }, U.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: B.tokenLabel }),
          /* @__PURE__ */ s(pn, { usage: A }),
          j ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: p,
              onClick: T,
              children: p ? "Compacting…" : "Compact"
            }
          ) }) : null,
          x ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: x }) : null
        ]
      }
    ) }) : null
  ] });
}
function xy(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function Iy(e) {
  var l, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((d) => d.token && !t.has(d.key)), r = ((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) == null ? void 0 : c.trim()) || "", a = e.status || "active", o = [], i = [];
  return await Promise.all(
    n.map(async (d) => {
      try {
        const m = xy(
          await e.send(d, "anx.communicate.conversations.list", { limit: 50, status: a })
        ), f = fm(m, ["conversations", "items", "rows"]);
        for (const y of f) {
          if (!y || typeof y != "object") continue;
          const N = El(y, {
            key: d.key,
            label: d.label,
            logo: Nm(d),
            orgId: d.orgId
          });
          N && (r && !Pl([N], r).length || i.push(N));
        }
      } catch (m) {
        o.push(`${d.label}: ${m instanceof Error ? m.message : "Could not load conversations"}`);
      }
    })
  ), { rows: Ul(i), errors: o };
}
function Cy(e) {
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
function wy(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  return t.data && typeof t.data == "object" ? t.data : t.responseObject && typeof t.responseObject == "object" ? t.responseObject : t;
}
function Pi(e) {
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
function ky(e) {
  return Array.isArray(e.messages) ? e.messages : Array.isArray(e.turns) ? e.turns : [];
}
async function Li(e) {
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
    return t.rehydrateTurns(Pi(a), { conversationId: r, detachStream: !0 }), { turnCount: a.length, via: "list" };
  if (n && e.expectsContent)
    try {
      const o = await n.send("anx.communicate.conversations.get", { conversationId: r });
      if (!(o && typeof o == "object" && "ok" in o && o.ok === !1)) {
        const l = ky(wy(o));
        if (l.length)
          return t.rehydrateTurns(Pi(l), { conversationId: r, detachStream: !0 }), { turnCount: l.length, via: "get" };
      }
    } catch {
    }
  return t.rehydrateTurns([], { conversationId: r, detachStream: !0 }), { turnCount: 0, via: "none" };
}
function Ui(e) {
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
const Ny = [];
function Sy({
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
  onConfigureNotifications: g,
  onHomeOpenUrl: C,
  onHomeOpenWidget: p,
  onHomeActionPerformed: M,
  openFileRequest: x,
  onHomeInstallApp: S,
  onHomeGrant: A,
  features: k,
  collapsed: j,
  className: T,
  layout: B = "app",
  onPostToHost: b,
  onInboxEvent: R,
  locale: L,
  isAdmin: D,
  currentUserId: U,
  identities: E = Ny,
  agentTarget: O = null,
  lockedAgent: q = null,
  highlightAgentId: z = null,
  conversationList: se,
  pageContext: te = null,
  tools: Z,
  clientTools: he = null,
  pageTools: be = null,
  dataAccessTransport: ce = "command",
  openQuestion: Ce = null,
  activePlan: Le = null,
  onQuestionAnswered: ue,
  voiceInterruptPolicy: Ct = "skip_current",
  voiceIdleTimeoutMs: Q,
  speakFallback: Ne = null,
  chunkingConfig: Ie = null,
  onError: De,
  displayName: Fe,
  avatarUrl: rt,
  fallbackTransport: Ae = null,
  nexusUnavailable: qe = !1,
  nexusLogin: Vt = null,
  modelPickerFilter: Ue,
  permissionSummary: ht = null,
  workingOnLedger: Te,
  onChatReady: at,
  grantUrl: St,
  onOpenVoiceSettings: Dt,
  voiceCostMinor: ft = null,
  voiceCostCurrency: We = null
}) {
  var Ys, Js, Xs, Qs, Zs, eo, to, no, ro, ao, so, oo, io;
  const gt = V(null), Ge = V(De), K = V(() => {
  });
  Ge.current = De;
  const de = V(at);
  de.current = at;
  const ie = V(null), Me = V(""), ge = ye(
    () => Zd(k),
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
  ), je = V(Ae);
  je.current = Ae;
  const we = V(Z);
  we.current = Z;
  const He = V(he);
  He.current = he;
  const Ot = V(be);
  Ot.current = be;
  const yt = V(Ue);
  yt.current = Ue;
  const me = ye(() => {
    const h = q ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!h) return null;
    const _ = rt !== void 0 ? rt || void 0 : h.avatarUrl;
    return yd({
      ...h,
      displayName: Fe || h.displayName,
      avatarUrl: _
    });
  }, [
    q == null ? void 0 : q.virtualEmployeeId,
    q == null ? void 0 : q.displayName,
    q == null ? void 0 : q.avatarUrl,
    (Ys = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Ys.virtualEmployeeId,
    (Js = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Js.displayName,
    (Xs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Xs.avatarUrl,
    e,
    Fe,
    rt
  ]), oe = ye(
    () => ly({
      contacts: ge.contacts,
      groups: ge.groups,
      lockedAgent: me,
      conversationList: se,
      highlightAgentId: z
    }),
    [ge.contacts, ge.groups, me, se, z]
  ), tt = V({}), Et = V({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), F = ye(() => {
    var P, Y;
    if (e) return e;
    const h = n || (t == null ? void 0 : t.client);
    if (!h)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const _ = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: ($) => {
        var J, le, ke, Be;
        (le = (J = t == null ? void 0 : t.hooks) == null ? void 0 : J.onScaRequired) == null || le.call(J, $), (Be = (ke = tt.current).onScaRequired) == null || Be.call(ke, $);
      },
      onDataAccessApproval: ($) => {
        var J, le, ke, Be;
        (le = (J = t == null ? void 0 : t.hooks) == null ? void 0 : J.onDataAccessApproval) == null || le.call(J, $), (Be = (ke = tt.current).onDataAccessApproval) == null || Be.call(ke, $);
      },
      onPermissionElevationRequired: ($) => {
        var J, le, ke, Be;
        (le = (J = t == null ? void 0 : t.hooks) == null ? void 0 : J.onPermissionElevationRequired) == null || le.call(J, $), (Be = (ke = tt.current).onPermissionElevationRequired) == null || Be.call(ke, $);
      },
      onClientToolRequest: async ($) => {
        var J, le, ke, Be;
        await ((le = (J = t == null ? void 0 : t.hooks) == null ? void 0 : J.onClientToolRequest) == null ? void 0 : le.call(J, $)), await ((Be = (ke = tt.current).onClientToolRequest) == null ? void 0 : Be.call(ke, $));
      },
      onPendingPause: ($) => {
        var J, le, ke, Be;
        (le = (J = t == null ? void 0 : t.hooks) == null ? void 0 : J.onPendingPause) == null || le.call(J, $), (Be = (ke = tt.current).onPendingPause) == null || Be.call(ke, $);
      },
      onModeChanged: ($) => {
        var J, le, ke, Be;
        (le = (J = t == null ? void 0 : t.hooks) == null ? void 0 : J.onModeChanged) == null || le.call(J, $), (Be = (ke = tt.current).onModeChanged) == null || Be.call(ke, $);
      },
      onError: ($) => {
        var Be, hn, pr;
        (hn = (Be = t == null ? void 0 : t.hooks) == null ? void 0 : Be.onError) == null || hn.call(Be, $);
        const J = uy($), le = Et.current, ke = Ad({
          current: le.sessionError,
          message: J.message,
          code: J.code,
          presence: le.presence,
          nexusReplyDelivered: le.nexusReplyDelivered
        });
        le.sessionError = ke, K.current(ke), (pr = Ge.current) == null || pr.call(Ge, J);
      }
    };
    return vd({
      ...t,
      client: h,
      hooks: _,
      features: { ...t == null ? void 0 : t.features, ...eh(ge) },
      lockedAgent: me ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: Ae,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (P = we.current) != null && P.length ? we.current : t == null ? void 0 : t.tools,
      clientTools: (Y = He.current) != null && Y.length ? He.current : t == null ? void 0 : t.clientTools,
      pageTools: Ot.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, ge, me, Ae]);
  W(() => {
    F.setHostPageContext(te ?? null);
  }, [F, te]), W(() => {
    var h;
    (h = de.current) == null || h.call(de, F);
  }, [F]), W(() => {
    _h(F, Ot.current ?? null);
  }, [F, be]), W(() => {
    vh(F, we.current);
  }, [F, Z]), W(() => {
    bh(F, He.current);
  }, [F, he]);
  const ee = n || (t == null ? void 0 : t.client), At = V(F);
  At.current = F;
  const Kt = V(ee);
  Kt.current = ee;
  const st = V(null), [Rt, Pt] = w(bd());
  W(() => {
    if (!ee || !O) return;
    let h = !1;
    return _d(ee).resolve(O).then((P) => {
      h || Pt((Y) => xd(Y, P.data));
    }).catch((P) => {
      const Y = P && typeof P == "object" && "code" in P ? String(P.code) : "", $ = P && typeof P == "object" && "httpStatus" in P ? Number(P.httpStatus) : void 0, J = P && typeof P == "object" && "switchOffer" in P ? P.switchOffer : null;
      h || Pt((le) => Id(le, { httpStatus: $, code: Y, switchOffer: J }));
    }), () => {
      h = !0;
    };
  }, [ee, O]);
  const { state: pe, panel: I } = nh(F), G = pe.pendingPause ?? null, [X, ve] = w("none"), [xe, $e] = w(!1), [Ye, Je] = w(!1), [wt, vt] = w(!1), [mt, ot] = w(!1), [bt, Tt] = w(!1), [In, it] = w(null), [Ft, jt] = w(null), [Fn, zr] = w([]), [jn, Cn] = w([]), [Vr, H] = w(null), [ne, _e] = w("chat"), [Ee, lt] = w(!1), [Xe, nt] = w(L || "en"), [Lt, pc] = w(r), [gc, ss] = w([]), [os, kt] = w(null), [qn, wn] = w([]), [is, Hn] = w(!1), [Wn, ls] = w([]), [un, kn] = w(null), [ze, cs] = w(null), [Nn, us] = w(!1), [zn, yc] = w(() => sy(0)), [Gt, Kr] = w("background"), [vc, ds] = w(!1), [Ve, Gr] = w([]), hs = V([]);
  hs.current = Ve;
  const [Yr, Vn] = w(null), [bc, Jr] = w(null), [_c, Kn] = w([]), [Sn, Xr] = w(!1), [ct, Yt] = w(null);
  W(() => {
    if (!ct || Ve.some((_) => _.id === ct)) return;
    const h = Ve.find((_) => _.modelRef === ct);
    h && Yt(h.id);
  }, [Ve, ct]);
  const [fs, Gn] = w("xhigh"), [ms, ps] = w([]), [gs, Yn] = w(null), [xc, An] = w(null), [Ic, Jn] = w(!1), [Cc, Jt] = w(null), [wc, Xn] = w(!1), [kc, ys] = w(!1), [Qn, Qr] = w(!1), [Tn, dn] = w(!1), [Ut, vs] = w(null), [bs, Nc] = w(!0), [Zn, er] = w(null), [tr, nr] = w(null), [_s, Mn] = w([]), [xs, Sc] = w(
    null
  ), [En, Is] = w(null);
  K.current = Is;
  const Cs = re((h) => {
    if (ie.current = h, !h || !Me.current) return;
    const _ = Me.current;
    Me.current = "", h(_);
  }, []), ws = re((h) => {
    const _ = ie.current;
    if (_) {
      _(h);
      return;
    }
    Me.current = Qi(Me.current, h);
  }, []), rn = (I == null ? void 0 : I.contactId) || pe.selectedAgentId, qt = ye(() => {
    const h = Ll(qn, pe.contacts);
    return oe.conversationList !== "drawer" || !me ? h : Pl(h, me.virtualEmployeeId);
  }, [qn, pe.contacts, oe.conversationList, me]), Oe = qt.find((h) => h.id === un) || null, ks = ye(() => {
    var $;
    const h = /* @__PURE__ */ new Set(), _ = ($ = I == null ? void 0 : I.turns) != null && $.length ? I.turns : pe.turns;
    for (const J of _)
      for (const le of J.toolEvents || [])
        if (le.status === "needs_approval") {
          const ke = String(J.conversationId || "");
          ke && h.add(ke);
        }
    const P = (I == null ? void 0 : I.conversationId) || pe.conversationId || "";
    return h.size || !P ? Array.from(h) : _.some(
      (J) => (J.toolEvents || []).some((le) => le.status === "needs_approval")
    ) ? [P] : [];
  }, [I == null ? void 0 : I.turns, I == null ? void 0 : I.conversationId, pe.turns, pe.conversationId]), rr = Ln(pe.contacts, rn || (Oe == null ? void 0 : Oe.contactId) || "") || null, Re = rr || (Oe ? {
    id: Oe.contactId || Oe.conversationId,
    name: Oe.title,
    type: Oe.kind === "agent" ? "agent" : Oe.kind === "human" ? "user" : "group",
    avatarUrl: Oe.avatarUrl,
    agentId: Oe.kind === "agent" ? Oe.contactId : null
  } : null), Ns = Ln(pe.contacts, Vr || "") || null, fe = (I == null ? void 0 : I.conversationId) || pe.conversationId, Zr = ge.homeDashboard !== !1 && B !== "column", Ac = Zr && !j && (xe || !fe && !ze), ea = V(null), Tc = ye(() => d || (t != null && t.cacheAdapter ? vo(t.cacheAdapter) : (ea.current || (ea.current = vo(new Cd())), ea.current)), [d, t == null ? void 0 : t.cacheAdapter]), pt = ye(() => E.find((h) => h.key === (Oe == null ? void 0 : Oe.identityKey)) || E.find((h) => h.token) || null, [E, Oe == null ? void 0 : Oe.identityKey]), an = ye(
    () => {
      const h = (pt == null ? void 0 : pt.userId) || U || void 0, _ = (pt == null ? void 0 : pt.orgId) || void 0;
      return {
        key: `${h || "anon"}:${_ || "personal"}`,
        userId: h,
        orgId: _,
        locale: Xe
      };
    },
    [pt, U, Xe]
  ), Mc = ye(() => {
    const h = E.filter((_) => !!_.token).map((_) => ({
      key: _.key,
      label: _.label,
      userId: _.userId,
      orgId: _.orgId ?? void 0,
      role: _.role ?? void 0,
      kind: _.orgId ? "org" : "private",
      avatarUrl: _.orgLogo ?? _.avatarUrl ?? void 0
    }));
    return h.length ? h : [
      {
        key: an.key,
        label: an.orgId ? "Organisation" : "Private",
        userId: an.userId,
        orgId: an.orgId,
        kind: an.orgId ? "org" : "private"
      }
    ];
  }, [E, an]), Ec = re(
    async (h, _, P) => {
      const Y = ee;
      if (!Y) throw new Error("The chat client is not connected");
      const $ = E.find((J) => J.key === h);
      return $ && Y.updateAuth && Y.updateAuth({
        identity: {
          token: $.token,
          userId: $.userId,
          orgId: $.orgId,
          role: $.role,
          deviceId: $.deviceId
        }
      }), Y.send(_, P);
    },
    [ee, E]
  ), Rc = ye(() => {
    const h = ee;
    return {
      async send(_, P, Y) {
        if (!h) throw new Error("The chat client is not connected");
        return pt && h.updateAuth && h.updateAuth({
          identity: {
            token: pt.token,
            userId: pt.userId,
            orgId: pt.orgId,
            role: pt.role,
            deviceId: pt.deviceId
          }
        }), h.send(_, P, Y);
      }
    };
  }, [ee, pt]), Ss = (((Qs = I == null ? void 0 : I.usage) == null ? void 0 : Qs.displayCostMinor) ?? ((Zs = I == null ? void 0 : I.usage) == null ? void 0 : Zs.costCents) ?? 0) + (ft ?? 0), As = Ss > 0 ? jl(
    Ss,
    ((eo = I == null ? void 0 : I.usage) == null ? void 0 : eo.displayCurrency) ?? We ?? null
  ) : null, ar = $r(fe), sr = ar.autoVoice, Ts = ye(() => {
    const h = fe || "", _ = h && qt.find((P) => P.conversationId === h) || (Oe && (!h || Oe.conversationId === h) ? Oe : null);
    return _ != null && _.ownerAttribution ? Pa(_, !1) : null;
  }, [Oe, fe, qt]), Nt = pe.history, Ms = re(() => {
    F.loadOlderHistory({ conversationId: fe || void 0 });
  }, [F, fe]), Rn = ye(() => {
    if (!ze) return null;
    const h = !!ze.contactId;
    return {
      id: ze.contactId || ze.conversationId || "",
      name: ze.title,
      type: ze.roomId ? "group" : h ? "agent" : "user",
      avatarUrl: ze.avatarUrl,
      agentId: null
    };
  }, [ze]), ta = ye(() => {
    if (!ze) return !1;
    const h = (I == null ? void 0 : I.conversationId) || pe.conversationId || "", _ = (I == null ? void 0 : I.roomId) || "";
    return !h && !_ ? !1 : !!(ze.conversationId && ze.conversationId === h || ze.roomId && ze.roomId === _);
  }, [I == null ? void 0 : I.conversationId, I == null ? void 0 : I.roomId, ze, pe.conversationId]), sn = ta ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...Rn, avatarUrl: (Rn == null ? void 0 : Rn.avatarUrl) || (Re == null ? void 0 : Re.avatarUrl) || null }
  ) : Re || Rn;
  W(() => {
    if (!ze) return;
    const h = (I == null ? void 0 : I.conversationId) || pe.conversationId || "", _ = (I == null ? void 0 : I.roomId) || "";
    !h && !_ || ta || ze.roomId && !h || ze.conversationId && !_ || cs(null);
  }, [I == null ? void 0 : I.conversationId, I == null ? void 0 : I.roomId, ta, ze, pe.conversationId]);
  const Es = ye(() => {
    var h;
    return un || (fe ? ((h = qt.find((_) => _.conversationId === fe)) == null ? void 0 : h.id) ?? null : null);
  }, [un, fe, qt]), Qe = cy({
    lockedAgent: me,
    contactName: Fe || (sn == null ? void 0 : sn.name),
    contactSelected: !!sn,
    serverAvatarUrl: sn == null ? void 0 : sn.avatarUrl,
    hostAvatarUrl: rt,
    fallback: qe
  }), Xt = ye(() => {
    const h = Ve.find((_) => _.id === ct);
    return h ? wd(
      h.externalModelId || h.id,
      h.category,
      h.capabilities
    ) ?? [] : null;
  }, [Ve, ct]), or = ye(
    () => kd((I == null ? void 0 : I.turns) || pe.turns),
    [I == null ? void 0 : I.turns, pe.turns]
  ), ir = ye(
    () => ht ? Wi(ht) : null,
    [ht]
  ), lr = ye(
    () => Xt && !Xt.length ? null : cl(fs, Xt),
    [fs, Xt]
  ), Rs = ye(
    () => Yp(ct, Ve),
    [ct, Ve]
  ), na = !!(I != null && I.streaming || pe.streaming), Ps = V(null);
  Ps.current = fe ?? null;
  const Ls = V(null);
  W(() => {
    let h = F.getState().streaming;
    return F.subscribe(() => {
      const _ = F.getState();
      h && !_.streaming && (Ls.current = {
        conversationId: _.conversationId ?? null,
        at: Date.now()
      }), h = _.streaming;
    });
  }, [F]);
  const Pc = re(
    (h) => {
      var co, uo;
      const _ = (h == null ? void 0 : h.data) || {}, P = typeof _.conversationId == "string" ? _.conversationId : "";
      if (!P) return;
      const Y = typeof _.unreadDelta == "number" ? _.unreadDelta : 0, $ = typeof _.kind == "string" ? _.kind : "", J = !!Y || $ === "message" || $ === "new_message", le = At.current.getState(), ke = le.turns[le.turns.length - 1], Be = !!(ke && ke.role === "assistant" && (ke.text || "").trim()), hn = Ls.current, pr = Be && (le.streaming || !!(hn && hn.conversationId === P && Date.now() - hn.at < 1e4));
      if (typeof _.generationInProgress == "boolean" || $ === "generation") {
        const ln = _.generationInProgress === !0;
        if (wn(
          (cn) => cn.map(
            (Pn) => Pn.conversationId === P ? { ...Pn, streaming: ln, updatedAt: Date.now() } : Pn
          )
        ), !J) {
          ln || (co = st.current) == null || co.call(st), R == null || R(h);
          return;
        }
      }
      if (!J) return;
      const lo = typeof _.preview == "string" ? _.preview : "";
      wn(
        (ln) => ln.map(
          (cn) => cn.conversationId === P ? {
            ...cn,
            unreadCount: Math.max(0, (cn.unreadCount || 0) + (Y || 0)),
            ...lo ? { summary: lo } : {},
            updatedAt: Date.now()
          } : cn
        )
      );
      const Vc = Ps.current === P, Kc = typeof document > "u" || document.visibilityState === "visible";
      if (Vc && Kc) {
        const ln = typeof _.messageId == "string" ? _.messageId : null;
        !(ln ? At.current.getState().turns.some((Pn) => Pn.id === ln) : !1) && !pr && Li({
          chat: At.current,
          client: Kt.current,
          conversationId: P,
          expectsContent: !0
        });
      } else
        (uo = st.current) == null || uo.call(st);
      R == null || R(h);
    },
    [F, ee, R]
  ), Pe = rh({
    chat: F,
    client: ee,
    conversationId: fe,
    contactId: rn,
    contactStatus: rr == null ? void 0 : rr.contactStatus,
    streaming: na,
    nexusUnavailable: qe,
    fallbackTransport: Ae,
    onInboxEvent: Pc
  });
  Et.current = {
    presence: Pe.presence,
    nexusReplyDelivered: Pe.nexusReplyDelivered,
    sessionError: En
  }, W(() => {
    Pe.presence !== "online" && !Pe.nexusReplyDelivered || Is((h) => h && Nd(h) ? null : h);
  }, [Pe.nexusReplyDelivered, Pe.presence]);
  const on = re(
    (h) => {
      Sc(h), b == null || b({
        type: "scaRequired",
        authRequestId: h.authRequestId,
        command: h.command
      });
    },
    [b]
  );
  W(() => {
    tt.current.onScaRequired = on, tt.current.onDataAccessApproval = (h) => {
      const _ = Ui(h);
      _ && nr(_);
    }, tt.current.onPermissionElevationRequired = (h) => {
      Mn(
        (_) => fi(
          _,
          hi([h], {
            conversationId: fe,
            callId: (h == null ? void 0 : h.callId) ?? null
          })[0] ?? h
        )
      );
    }, tt.current.onClientToolRequest = async (h) => {
      er(h);
    };
  }, [on, fe]), W(() => {
    Mn([]);
  }, [fe]), W(() => {
    if (!Qe.mountGrants || !(ee != null && ee.send) || !fe) return;
    let h = !1;
    return (async () => {
      try {
        const [_, P] = await Promise.all([
          ee.send("anx.ai-agents.elevations.list", {
            conversationId: fe,
            status: ["pending"]
          }),
          ee.send("anx.communicate.conversations.get", { conversationId: fe }).catch(() => null)
        ]);
        if (h) return;
        const Y = lc(kg(_)), $ = P && typeof P == "object" ? P.responseObject ?? P.data ?? P : null, J = $ && typeof $ == "object" ? (() => {
          const le = $, ke = typeof le.pendingClientToolCallId == "string" ? le.pendingClientToolCallId : "", Be = le.pendingPause && typeof le.pendingPause.callId == "string" ? le.pendingPause.callId : "";
          return ke || Be;
        })() : "";
        Mn(
          hi(Y, {
            conversationId: fe,
            callId: J || null
          })
        );
      } catch {
      }
    })(), () => {
      h = !0;
    };
  }, [Qe.mountGrants, ee, fe]), W(() => {
    if (!(t != null && t.hooks)) return;
    const h = t.hooks, _ = { ...h };
    return h.onScaRequired = (P) => {
      var Y;
      (Y = _.onScaRequired) == null || Y.call(_, P), on(P);
    }, h.onDataAccessApproval = (P) => {
      var $;
      ($ = _.onDataAccessApproval) == null || $.call(_, P);
      const Y = Ui(P);
      Y && nr(Y);
    }, h.onPermissionElevationRequired = (P) => {
      var Y;
      (Y = _.onPermissionElevationRequired) == null || Y.call(_, P), Mn(($) => fi($, P));
    }, h.onClientToolRequest = async (P) => {
      var Y;
      await ((Y = _.onClientToolRequest) == null ? void 0 : Y.call(_, P)), er(P);
    }, () => {
      Object.assign(h, _);
    };
  }, [t, on]), W(() => {
    gt.current && Lt && Ki(gt.current, Lt);
  }, [Lt]), W(() => {
    iy(gt.current, zn);
  }, [zn]);
  const Us = re(() => {
    fe && $t.setAutoVoice(fe, !sr);
  }, [fe, sr]), $s = re((h) => {
    yc((_) => {
      const P = Math.max(-2, Math.min(3, h));
      return P === _ ? _ : (oy(P), P);
    });
  }, []), ut = re(async () => {
    if (!oe.showConversationList) return;
    const h = oe.conversationList === "drawer" ? me : null;
    kt(null);
    const _ = !!(E.length && ee);
    try {
      await F.loadContacts();
    } catch (P) {
      if (kt(P instanceof Error ? P.message : "Could not load contacts"), !_) return;
    }
    if (_) {
      Hn(!0);
      try {
        const P = await Iy({
          identities: E,
          hiddenKeys: Wn,
          lockedAgent: h,
          status: Nn ? "archived" : "active",
          send: Cy(ee)
        });
        wn(P.rows), P.errors.length && !P.rows.length ? kt(P.errors.join(" ")) : P.errors.length && kt(P.errors[0]);
      } catch (P) {
        kt(P instanceof Error ? P.message : "Could not load conversations");
      } finally {
        Hn(!1);
      }
      return;
    }
    Hn(!0);
    try {
      try {
        const P = await F.listConversations({
          status: Nn ? "archived" : "active",
          limit: 100
        });
        ss(h ? po(P, h) : P), wn(
          Em(
            h ? po(P, h) : P,
            F.getState().contacts
          )
        );
      } catch (P) {
        ss([]), wn([]), kt(P instanceof Error ? P.message : "Could not load conversations");
      }
    } finally {
      Hn(!1);
    }
  }, [F, oe.showConversationList, oe.conversationList, ee, E, Wn, me == null ? void 0 : me.virtualEmployeeId, Nn]);
  st.current = ut, W(() => {
    oe.conversationList === "drawer" && !Tn || ut();
  }, [ut, oe.conversationList, Tn]), W(() => {
    !oe.showContactsTab && oe.showRoomsTab && ve("rooms"), !oe.showContactsTab && !oe.showRoomsTab && ve("none");
  }, [oe.showContactsTab, oe.showRoomsTab]);
  const cr = re(
    async (h) => {
      if ($e(!1), me && !Oa(
        {
          virtualEmployeeId: h.virtualEmployeeId,
          agentId: h.agentId,
          contactId: h.contactId,
          id: h.contactId
        },
        me.virtualEmployeeId
      ))
        return;
      oe.showConversationDrawer && dn(!1);
      const _ = E.find((le) => le.key === h.identityKey), P = ee;
      _ && (P != null && P.updateAuth) && P.updateAuth({
        identity: {
          token: _.token,
          userId: _.userId,
          orgId: _.orgId,
          role: _.role,
          deviceId: _.deviceId
        }
      }), kn(h.id), oe.showConversationDrawer && dn(!1);
      const Y = Am(
        h,
        (le) => Ln(F.getState().contacts, le)
      );
      cs({
        title: h.title,
        avatarUrl: h.avatarUrl,
        contactId: Y ?? h.contactId ?? null,
        conversationId: h.conversationId || null,
        roomId: h.roomId
      });
      const $ = h.lastModelId ?? null, J = $ ? Ve.find((le) => le.id === $ || le.modelRef === $) : null;
      if (Yt((J == null ? void 0 : J.id) ?? $), h.roomId && !h.conversationId) {
        F.rehydrateTurns([], { roomId: h.roomId, detachStream: !0 });
        try {
          await F.streamInit({ roomId: h.roomId });
        } catch (le) {
          kt(le instanceof Error ? le.message : "Could not open the room");
        }
        return;
      }
      if (!(!h.conversationId || !ee))
        try {
          await Li({
            chat: F,
            client: ee,
            conversationId: h.conversationId,
            expectsContent: h.messageCount > 0 || !!h.summary
          }), await F.streamInit({ conversationId: h.conversationId, contactId: Y });
        } catch (le) {
          kt(le instanceof Error ? le.message : "Could not open conversation");
        }
    },
    [F, oe.showConversationDrawer, ee, E, me, Ve]
  ), Lc = re(
    async (h, _) => {
      const P = qt.find((Y) => Y.conversationId === h);
      if (P) {
        await cr(P);
        return;
      }
      $e(!1);
      try {
        await F.loadThreadHistory(h, { limit: 50 }), await F.streamInit({ conversationId: h, contactId: _ }), F.observeSubAgents({ conversationId: h });
      } catch (Y) {
        kt(Y instanceof Error ? Y.message : "Could not open conversation");
      }
    },
    [qt, cr, F]
  ), ur = re(
    async (h, _) => {
      const P = await F.resetConversation(h, _ || void 0);
      F.rehydrateTurns([], { conversationId: P.conversationId, detachStream: !0 }), await F.streamInit({ conversationId: P.conversationId, contactId: h.id }), F.observeSubAgents({ conversationId: P.conversationId });
    },
    [F]
  ), Bs = re(
    async (h, _) => {
      kt(null);
      const P = ee, Y = E.find(($) => $.key === _.identityKey);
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
          const J = (window.prompt("Rename conversation", _.title) || "").trim();
          if (!J || J === _.title) return;
          _.kind === "group" || _.kind === "room" ? await F.updateRoom({ roomId: _.conversationId, name: J }) : ee && await ee.send("anx.communicate.conversations.update", {
            conversationId: _.conversationId,
            title: J
          });
        } else if (h === "archive")
          await F.archiveConversation(_.conversationId);
        else if (h === "delete")
          await F.deleteConversation(_.conversationId);
        else if (h === "reset") {
          const $ = Ln(F.getState().contacts, _.contactId || "");
          $ && await ur($, _.conversationId);
        } else h === "leave_group" && await F.leaveRoom({ roomId: _.conversationId, action: "leave" });
        await ut();
      } catch ($) {
        kt($ instanceof Error ? $.message : "The action failed");
      }
    },
    [F, ee, E, ut, ur]
  ), Ds = re(
    (h) => {
      if (it(null), jt(null), h === "new-group") {
        if (!oe.showRoomsTab) return;
        ot(!0);
        return;
      }
      if (oe.showContactsTab) {
        if (h === "new-agent") {
          Je(!0);
          return;
        }
        vt(!0), Xg(F).then(zr).catch(() => zr([]));
      }
    },
    [F, oe.showContactsTab, oe.showRoomsTab]
  ), Uc = re(
    async (h) => {
      Tt(!0), it(null);
      try {
        await Yg(F, h.contact, { title: h.name }), Je(!1), kn(null), await ut();
      } catch (_) {
        it(_ instanceof Error ? _.message : "Could not start the conversation");
      } finally {
        Tt(!1);
      }
    },
    [F, ut]
  ), Os = V(pe.contacts);
  Os.current = pe.contacts, W(() => {
    if (!Ye || !ee) return;
    let h = !1;
    return qg(ee, Os.current).then((_) => {
      h || Cn(_);
    }).catch(() => {
      h || Cn([]);
    }), () => {
      h = !0;
    };
  }, [Ye, ee]);
  const $c = ye(() => {
    const h = {};
    for (const _ of qn) {
      const P = String(_.contactId || "").trim();
      if (!P || !_.conversationId) continue;
      const Y = h[P];
      (!Y || _.updatedAt > Y.updatedAt) && (h[P] = { conversationId: _.conversationId, updatedAt: _.updatedAt });
    }
    return h;
  }, [qn]), Bc = re(
    async (h) => {
      Tt(!0), it(null);
      try {
        await tn(F, h.id, h, { forceNew: !1 }), Je(!1), kn(null), await ut();
      } catch (_) {
        it(_ instanceof Error ? _.message : "Could not open the conversation");
      } finally {
        Tt(!1);
      }
    },
    [F, ut]
  ), Dc = re(
    async (h) => {
      Tt(!0), it(null);
      try {
        await Qg(F, h.contact, {
          title: h.name,
          forceNew: h.forceNew
        }), vt(!1), kn(null), await ut();
      } catch (_) {
        it(_ instanceof Error ? _.message : "Could not start the direct message");
      } finally {
        Tt(!1);
      }
    },
    [F, ut]
  ), Oc = re(
    async (h) => {
      Tt(!0), it(null);
      try {
        const { roomId: _, inviteCode: P } = await Zg(F, h);
        kn(null), await ut(), P ? jt({ token: P, expiresAt: "" }) : ot(!1);
      } catch (_) {
        it(_ instanceof Error ? _.message : "Could not create the room");
      } finally {
        Tt(!1);
      }
    },
    [F, ut]
  );
  W(() => {
    const h = window.localStorage, _ = Co(h);
    _ != null && Qr(_), vs(Gh(h));
    let P = !1;
    return tf().then((Y) => {
      P || Nc(Y);
    }), () => {
      P = !0;
    };
  }, []), W(() => {
    const h = !!(fe || rn || un), _ = window.matchMedia("(max-width: 720px)").matches;
    Vh({
      stored: Co(window.localStorage),
      narrow: _,
      threadOpen: h
    }) === !0 && Qr(!0);
  }, [rn, un, fe]), W(() => {
    if (qe) {
      Gr([]), Vn(null), Jr(null), Kn([]), Xr(!1);
      return;
    }
    let h = !1;
    Xr(!0), Vn(null);
    const _ = (Re == null ? void 0 : Re.virtualEmployeeId) || void 0;
    return (ee ? Gp(ee, { employeeId: _ }) : F.listAvailableModels().then(
      (Y) => Y.models.map(($) => ({
        id: $.id,
        modelRef: $.modelRef,
        label: $.displayName,
        externalModelId: $.externalModelId || void 0,
        providerId: $.providerId,
        intelligenceIndex: $.intelligenceIndex,
        inputPerM: null,
        outputPerM: null,
        cachedPerM: null,
        cachedPerMSource: null,
        costCurrency: null,
        chatPriceCreditsPerMillion: $.chatPriceCreditsPerMillion,
        preferredHostingType: $.preferredHostingType || void 0,
        availableHostingTypes: $.availableHostingTypes || [],
        visionSupported: $.visionSupported,
        capabilities: $.capabilities,
        category: $.category,
        dataPolicyBadges: $.dataPolicyBadges
      }))
    )).then((Y) => {
      var ke;
      if (h) return;
      const $ = yt.current, J = $ ? Y.filter($) : Y;
      Gr(J), Vn(null), Jr(((ke = Y.defaultModelId) == null ? void 0 : ke.trim()) || null);
    }).catch((Y) => {
      if (!h) {
        Gr([]), Jr(null);
        const $ = Y instanceof Error ? Y.message.trim() : "";
        Vn($ || "Models could not be loaded.");
      }
    }).finally(() => {
      h || Xr(!1);
    }), () => {
      h = !0;
    };
  }, [F, ee, Re == null ? void 0 : Re.virtualEmployeeId, qe]), W(() => {
    if (!ee || qe) {
      Kn([]);
      return;
    }
    let h = !1;
    return ji(ee, "stt").then((_) => {
      h || Kn(
        _.map((P) => {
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
    }).catch((_) => {
      console.warn("anx.chat.stt models failed", _ instanceof Error ? _.message : _), h || Kn([]);
    }), () => {
      h = !0;
    };
  }, [ee, qe]), W(() => {
    qe || F.observeSubAgents({ conversationId: fe || null });
  }, [F, fe, qe]);
  const ra = re(async () => {
    var h, _, P, Y;
    if (!(ee != null && ee.send) || !fe) {
      An(null);
      return;
    }
    Jn(!0), Jt(null);
    try {
      const $ = await ee.send("anx.workspace.list", {
        conversationId: fe
      });
      if (($ == null ? void 0 : $.ok) === !1) {
        Jt($.message || "Failed to list workspace"), An(null);
        return;
      }
      const J = ((h = $ == null ? void 0 : $.data) == null ? void 0 : h.items) || ((_ = $ == null ? void 0 : $.data) == null ? void 0 : _.workspaces) || ((P = $ == null ? void 0 : $.responseObject) == null ? void 0 : P.items) || ((Y = $ == null ? void 0 : $.responseObject) == null ? void 0 : Y.workspaces) || [];
      An(Array.isArray(J) && J[0] ? J[0] : null);
    } catch ($) {
      Jt($ instanceof Error ? $.message : String($)), An(null);
    } finally {
      Jn(!1);
    }
  }, [ee, fe]);
  W(() => {
    ra();
  }, [ra]);
  const Fc = re(
    async (h, _) => {
      var P, Y;
      if (ee != null && ee.send) {
        Jn(!0), Jt(null);
        try {
          const $ = await ee.send("anx.workspace.get", { workspaceId: h });
          if (($ == null ? void 0 : $.ok) === !1) {
            Jt($.message || "Workspace not found");
            return;
          }
          const J = ((P = $ == null ? void 0 : $.data) == null ? void 0 : P.workspace) ?? ((Y = $ == null ? void 0 : $.responseObject) == null ? void 0 : Y.workspace) ?? ($ == null ? void 0 : $.data) ?? ($ == null ? void 0 : $.responseObject);
          if (!(J != null && J.id)) {
            Jt("Workspace not found");
            return;
          }
          An({
            id: String(J.id),
            name: J.name ?? _ ?? null,
            items: Array.isArray(J.items) ? J.items : []
          }), Xn(!0);
        } catch ($) {
          Jt($ instanceof Error ? $.message : String($));
        } finally {
          Jn(!1);
        }
      }
    },
    [ee]
  );
  W(() => {
    if (!b) return;
    const h = pe.contacts.reduce((_, P) => _ + (P.unreadCount || 0), 0);
    b({ type: "unread", count: h });
  }, [b, pe.contacts]), W(() => {
    if (!b) return;
    let h = null;
    return h = Xi({
      postToHost: b,
      onFromHost: (_) => {
        var P, Y;
        if (_.type === "theme" && pc(_.theme), _.type === "locale" && nt(_.locale), _.type === "route" && (_e(_.route === "scene" ? "scene" : "chat"), _.route === "scene" && lt(!0)), _.type === "appRoute" && F.setAppRouteContext(_.context), _.type === "wakeUnlock" && ((P = F.setWakeUnlocked) == null || P.call(F, _.unlocked)), _.type === "openContact" && _.contactId) {
          if (me && _.contactId !== me.virtualEmployeeId) return;
          tn(F, _.contactId).then(($) => {
            const J = $.lastModelId ?? null, le = J ? hs.current.find((ke) => ke.id === J || ke.modelRef === J) : null;
            Yt((le == null ? void 0 : le.id) ?? J);
          });
        }
        if (_.type === "prefillComposer") {
          const $ = (Y = _.contactId) == null ? void 0 : Y.trim(), J = me && $ && $ !== me.virtualEmployeeId ? { ..._, contactId: void 0 } : _;
          yh({
            chat: F,
            message: J,
            ensureChatRoute: () => _e("chat"),
            applyDraft: ws
          });
        }
      }
    }), () => h == null ? void 0 : h.dispose();
  }, [ws, F, me, b]);
  const Qt = re((h) => {
    const _ = `${h.id}:${h.name}`;
    ps((P) => P.some((Y) => Y.tabId === _) ? P : [...P, { ...h, tabId: _ }]), Yn(_);
  }, []), dr = (x == null ? void 0 : x.token) ?? 0, Fs = V(0);
  W(() => {
    !x || !dr || Fs.current !== dr && (Fs.current = dr, Qt(x.file));
  }, [x, dr, Qt]);
  const js = re((h) => {
    ps((_) => {
      const P = _.filter((Y) => Y.tabId !== h);
      return Yn((Y) => {
        var $;
        return Y !== h ? Y : (($ = P[P.length - 1]) == null ? void 0 : $.tabId) || null;
      }), P;
    });
  }, []), jc = re(async () => {
    Re && await ur(Re, fe);
  }, [Re, fe, ur]), qs = Ve.find((h) => h.id === ct) || null, qc = yy(Ve, ct, bc), Ze = Wh({
    prefs: Ut,
    phoneAvailable: bs,
    models: [...Ve, ..._c],
    directSupported: Io(qs),
    preferWorkload: (Ut == null ? void 0 : Ut.method) !== "phone"
  }), Hs = Sd(Ze.sttModel), hr = Fa(Ve), fr = (h) => {
    vs(h), Yh(window.localStorage, h);
  }, Hc = () => {
    Qr((h) => {
      const _ = !h;
      return zh(window.localStorage, _), _;
    });
  }, Ws = o == null ? void 0 : o.header, zs = o == null ? void 0 : o.headerActions, Vs = o == null ? void 0 : o.empty, Wc = ge.adminPanels && ne === "admin", aa = (to = I == null ? void 0 : I.turns) != null && to.length ? I.turns : pe.turns, Ks = oe.showConversationDrawer && Tn && !j ? /* @__PURE__ */ s("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => dn(!1), children: /* @__PURE__ */ u(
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
            identities: E,
            hiddenKeys: Wn,
            rows: qt,
            loading: is,
            error: os,
            activeRowId: Es,
            activityConnectionStatus: Pe.presence,
            pendingApprovalConversationIds: ks,
            archivedActive: Nn,
            onToggleIdentity: (h) => ls(
              (_) => _.includes(h) ? _.filter((P) => P !== h) : [..._, h]
            ),
            onOpen: (h) => void cr(h),
            onRetry: () => void ut(),
            onOpenArchived: () => us((h) => !h),
            onNewConversation: Ds,
            onRowAction: (h, _) => void Bs(h, _)
          }
        )
      ]
    }
  ) }) : null, Gs = Qe.mountGrants && _s.length ? /* @__PURE__ */ s(
    ic,
    {
      prompts: _s,
      client: ee,
      chat: F,
      conversationId: fe,
      onChange: Mn,
      onSca: on
    }
  ) : null;
  if (B === "column")
    return /* @__PURE__ */ u(
      "div",
      {
        ref: gt,
        className: `nexus-chat nexus-chat--column${T ? ` ${T}` : ""}`,
        lang: Xe,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-bar", children: [
            oe.showConversationDrawer ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__past",
                "aria-label": "Past conversations",
                "aria-expanded": Tn,
                onClick: () => dn((h) => !h),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ s("span", {}),
            /* @__PURE__ */ s(fy, { panel: I, chat: F, conversationId: fe })
          ] }),
          Ks,
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-thread", children: [
            or.length || Te && Te.length ? /* @__PURE__ */ s(Si, { runs: or, ledger: Te }) : null,
            ir && !go(ir) ? /* @__PURE__ */ u("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ s("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ s(Ai, { ...ht || {} })
            ] }) : null,
            En ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: En }) }) : null,
            Qe.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ s(di, { info: xs }),
              Zn ? /* @__PURE__ */ s(
                ai,
                {
                  request: Zn,
                  chat: F,
                  onResolved: () => er(null)
                }
              ) : null,
              tr ? /* @__PURE__ */ s(
                ii,
                {
                  prompt: tr,
                  client: ee,
                  dataAccessTransport: ce,
                  conversationId: fe,
                  chat: F,
                  onResponded: () => nr(null),
                  onSca: on
                }
              ) : null,
              G ? /* @__PURE__ */ s(
                ei,
                {
                  card: G,
                  chat: F,
                  onResolved: () => {
                  }
                }
              ) : null,
              Ce ? /* @__PURE__ */ s(
                ni,
                {
                  question: Ce,
                  chat: F,
                  conversationId: fe,
                  onAnswered: ue
                }
              ) : null
            ] }) : null,
            Le ? /* @__PURE__ */ s(ri, { plan: ti(Le) }) : null,
            Qe.mountApprovals ? /* @__PURE__ */ s(Do, { chat: F, turns: aa }) : null,
            Qe.mountSubagents ? /* @__PURE__ */ s(jo, { chat: F, client: ee, turns: aa }) : null,
            /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
              Qe.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ s(
                Tr,
                {
                  turns: aa,
                  streaming: (I == null ? void 0 : I.streaming) || pe.streaming,
                  empty: "",
                  chat: F,
                  conversationId: fe,
                  onOpenFile: Qt,
                  historyHasMore: Nt == null ? void 0 : Nt.hasMore,
                  historyLoadingMore: Nt == null ? void 0 : Nt.loadingMore,
                  onLoadOlder: Ms
                }
              ),
              /* @__PURE__ */ s(
                Zo,
                {
                  tabs: ms,
                  activeTabId: gs,
                  onSelectTab: Yn,
                  onCloseTab: js
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__model-row", children: [
            ge.modelPicker ? /* @__PURE__ */ s(
              Pr,
              {
                models: Ve,
                value: ct,
                loading: Sn,
                onChange: Yt
              }
            ) : null,
            /* @__PURE__ */ s(
              fc,
              {
                levels: Xt,
                value: lr,
                onChange: Gn
              }
            ),
            As ? /* @__PURE__ */ s(
              "span",
              {
                className: "nexus-chat__model-row-cost",
                title: "Conversation cost (LLM + speech)",
                children: As
              }
            ) : null
          ] }),
          Yr ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: "alert", children: Yr }) : null,
          O ? /* @__PURE__ */ s(
            Lo,
            {
              gate: Rt,
              onSelectFunding: (h) => Pt((_) => yo(_, h))
            }
          ) : null,
          Gs,
          /* @__PURE__ */ s(
            Mo,
            {
              chat: F,
              contacts: pe.contacts,
              conversationId: fe,
              contactId: rn,
              streaming: na,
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
              models: Ve,
              modelsLoading: Sn,
              selectedModelId: ct,
              onSelectModel: Yt,
              modelOverride: Rs,
              reasoningEffort: lr,
              reasoningLevels: Xt,
              onReasoningEffort: Gn,
              showModelPicker: !1,
              autoVoice: sr,
              onToggleAutoVoice: Us,
              ttsEnabled: ge.tts,
              idleTimeoutMs: Q,
              speakFallback: Ne,
              chunkingConfig: Ie ?? void 0,
              voiceInterruptPolicy: Ct,
              textScaleDelta: zn,
              onTextScaleDelta: $s,
              dictationEnabled: ge.dictation,
              dictationMethod: Ze.method,
              sttModelId: ((no = Ze.sttModel) == null ? void 0 : no.id) || ((ro = Ze.sttModel) == null ? void 0 : ro.modelRef) || null,
              sttLive: Hs,
              grantMissing: !!qe,
              dictationNote: Ze.note,
              commandClient: ee,
              onOpenFile: Qt,
              hideCompact: !0,
              callsEnabled: ge.calls,
              onRegisterDraftSetter: Cs
            }
          )
        ]
      }
    );
  const sa = ge.voice && (Ee || ne === "scene"), zc = !!(j || ne === "scene"), mr = !j && ne !== "scene";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: gt,
      className: `nexus-chat${j ? " nexus-chat--collapsed" : ""}${T ? ` ${T}` : ""}`,
      lang: Xe,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__header", children: Ws ? /* @__PURE__ */ s(Ws, { chat: F, locale: Xe }) : /* @__PURE__ */ u(dt, { children: [
          oe.showConversationDrawer ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Past conversations",
              "aria-expanded": Tn,
              onClick: () => dn((h) => !h),
              children: "Past conversations"
            }
          ) : null,
          oe.showSidebar ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": Qn ? "Show conversations" : "Hide conversations",
              "aria-expanded": !Qn,
              onClick: Hc,
              children: Qn ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ u("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
              Ts ? /* @__PURE__ */ s(
                zt,
                {
                  src: Ts,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              Qe.avatarUrl ? /* @__PURE__ */ s(
                zt,
                {
                  src: Qe.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ s("span", { children: Qe.title }),
            ir && !go(ir) ? /* @__PURE__ */ s(Ai, { ...ht || {}, compact: !0 }) : null
          ] }),
          Re ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                lt(!0), Kr("background");
              },
              children: "Call"
            }
          ) : null,
          zs ? /* @__PURE__ */ s(zs, { chat: F, contact: Re }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => ds(!0), children: "Config" }),
          ge.adminPanels ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => _e((h) => h === "admin" ? "chat" : "admin"),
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
        (ao = pe.permissionDenied) != null && ao.length ? /* @__PURE__ */ u("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ u("span", { children: [
            "This app is missing",
            " ",
            pe.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          St ? /* @__PURE__ */ s("a", { href: St, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        Wc ? /* @__PURE__ */ s(fp, {}) : /* @__PURE__ */ u("div", { className: "nexus-chat__shell", children: [
          oe.showSidebar && !j && !Qn ? /* @__PURE__ */ u("aside", { className: "nexus-chat__sidebar", children: [
            Zr || oe.showContactsTab || oe.showRoomsTab ? /* @__PURE__ */ u("div", { className: "nexus-chat__tabs", children: [
              Zr ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab nexus-chat__tab--home${xe ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": xe,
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
              oe.showContactsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${X === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": X === "contacts",
                  onClick: () => {
                    $e(!1), ve((h) => h === "contacts" ? "none" : "contacts");
                  },
                  children: "Contacts"
                }
              ) : null,
              oe.showRoomsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${X === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": X === "rooms",
                  onClick: () => {
                    $e(!1), ve((h) => h === "rooms" ? "none" : "rooms");
                  },
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ s(
              bi,
              {
                identities: E,
                hiddenKeys: Wn,
                rows: qt,
                loading: is,
                error: os,
                activeRowId: Es,
                highlightAgentId: oe.highlightAgentId,
                activityConnectionStatus: Pe.presence,
                pendingApprovalConversationIds: ks,
                archivedActive: Nn,
                onToggleIdentity: (h) => ls(
                  (_) => _.includes(h) ? _.filter((P) => P !== h) : [..._, h]
                ),
                onOpen: (h) => void cr(h),
                onRetry: () => void ut(),
                onOpenArchived: () => us((h) => !h),
                onNewConversation: Ds,
                onRowAction: (h, _) => void Bs(h, _)
              }
            ),
            X === "contacts" && oe.showNewDm ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ s(
              wh,
              {
                chat: F,
                contacts: pe.contacts,
                conversationRows: gc,
                activeContactId: rn,
                highlightAgentId: oe.highlightAgentId,
                slots: o,
                onActionSheet: oe.showContactSheet ? (h) => H(h) : void 0
              }
            ) }) : null,
            X === "rooms" && oe.showRoomsTab ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ s(Vm, { chat: F }) }) : null
          ] }) : null,
          Ks,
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
                ].map(([h, _]) => /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Gt === h ? " is-on" : ""}`,
                    "aria-pressed": Gt === h,
                    "aria-label": _,
                    title: _,
                    onClick: () => Kr(h),
                    children: _
                  },
                  h
                ))
              ] })
            ) : null,
            En ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: En }) }) : null,
            Ac ? /* @__PURE__ */ s(
              Jd,
              {
                chat: F,
                client: Rc,
                identity: an,
                identities: Mc,
                sendAs: Ec,
                cache: Tc,
                publicFilesBaseUrl: m ?? (t == null ? void 0 : t.publicFilesBaseUrl) ?? void 0,
                portalBaseUrl: f,
                notificationsEnabled: N,
                onToggleNotifications: v,
                onConfigureNotifications: g,
                layout: i,
                applets: l,
                widgets: c,
                locale: Xe,
                onOpenUrl: C,
                onOpenFile: Qt,
                onOpenConversation: Lc,
                onOpenWorkspace: Fc,
                onOpenApps: y,
                onOpenWidget: p,
                onActionPerformed: M,
                onInstallApp: S,
                onGrant: A,
                onError: (h) => kt(h)
              }
            ) : /* @__PURE__ */ u(dt, { children: [
              Qe.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
                /* @__PURE__ */ s(di, { info: xs }),
                Zn ? /* @__PURE__ */ s(
                  ai,
                  {
                    request: Zn,
                    chat: F,
                    onResolved: () => er(null)
                  }
                ) : null,
                tr ? /* @__PURE__ */ s(
                  ii,
                  {
                    prompt: tr,
                    client: ee,
                    dataAccessTransport: ce,
                    conversationId: fe,
                    chat: F,
                    onResponded: () => nr(null),
                    onSca: on
                  }
                ) : null,
                G ? /* @__PURE__ */ s(
                  ei,
                  {
                    card: G,
                    chat: F,
                    onResolved: () => {
                    }
                  }
                ) : null,
                Ce ? /* @__PURE__ */ s(
                  ni,
                  {
                    question: Ce,
                    chat: F,
                    conversationId: fe,
                    onAnswered: ue
                  }
                ) : null
              ] }) : null,
              Le ? /* @__PURE__ */ s(ri, { plan: ti(Le) }) : null,
              Qe.mountApprovals ? /* @__PURE__ */ s(Do, { chat: F, turns: (I == null ? void 0 : I.turns) || pe.turns }) : null,
              or.length || Te && Te.length ? /* @__PURE__ */ s(Si, { runs: or, ledger: Te }) : null,
              Qe.mountSubagents ? /* @__PURE__ */ s(
                jo,
                {
                  chat: F,
                  client: ee,
                  turns: (I == null ? void 0 : I.turns) || pe.turns
                }
              ) : null,
              /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
                Qe.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
                sa ? /* @__PURE__ */ s("div", { style: Gt === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ s(
                  zm,
                  {
                    chat: F,
                    client: ee,
                    contact: Re,
                    conversationId: fe,
                    theme: a,
                    turns: (I == null ? void 0 : I.turns) || [],
                    streaming: (I == null ? void 0 : I.streaming) || pe.streaming,
                    collapsed: zc,
                    view: Gt,
                    autoStart: !0,
                    autoSpeak: Gt !== "background",
                    ttsEnabled: ge.tts,
                    idleTimeoutMs: Q,
                    speakFallback: Ne,
                    chunkingConfig: Ie ?? void 0,
                    vrmEnabled: ge.companionVrm,
                    onView: Kr,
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
                Gt === "background" || !sa ? /* @__PURE__ */ s(
                  Tr,
                  {
                    turns: (I == null ? void 0 : I.turns) || pe.turns,
                    streaming: (I == null ? void 0 : I.streaming) || pe.streaming,
                    empty: Vs ? /* @__PURE__ */ s(Vs, {}) : Qe.empty,
                    chat: F,
                    conversationId: fe,
                    onOpenFile: Qt,
                    historyHasMore: Nt == null ? void 0 : Nt.hasMore,
                    historyLoadingMore: Nt == null ? void 0 : Nt.loadingMore,
                    onLoadOlder: Ms,
                    speakingTurnId: ar.turnId,
                    autoVoice: ar.autoVoice,
                    onCancelSpeak: () => {
                      fe && $t.cancelSpeech(fe);
                    },
                    onToggleAutoVoice: () => {
                      fe && $t.setAutoVoice(fe, !ar.autoVoice);
                    },
                    onOpenVoiceSettings: Dt
                  }
                ) : null,
                /* @__PURE__ */ s(
                  Zo,
                  {
                    tabs: ms,
                    activeTabId: gs,
                    onSelectTab: Yn,
                    onCloseTab: js
                  }
                )
              ] }),
              mr && O ? /* @__PURE__ */ s(
                Lo,
                {
                  gate: Rt,
                  onSelectFunding: (h) => Pt((_) => yo(_, h))
                }
              ) : null,
              mr ? /* @__PURE__ */ s(
                _y,
                {
                  panel: I,
                  models: ge.modelPicker ? Ve : [],
                  modelsLoading: Sn,
                  selectedModelId: ct,
                  onSelectModel: Yt,
                  reasoningLevels: Xt,
                  reasoningEffort: lr,
                  onReasoningEffort: Gn,
                  unavailable: qe,
                  nexusLogin: Vt,
                  effectiveModel: qc,
                  modelsError: Yr,
                  chat: F,
                  conversationId: fe
                }
              ) : null,
              mr ? Gs : null,
              mr ? /* @__PURE__ */ s(
                Mo,
                {
                  chat: F,
                  contacts: pe.contacts,
                  conversationId: fe,
                  contactId: rn,
                  streaming: na,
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
                  models: Ve,
                  modelsLoading: Sn,
                  selectedModelId: ct,
                  onSelectModel: Yt,
                  modelOverride: Rs,
                  reasoningEffort: lr,
                  reasoningLevels: Xt,
                  onReasoningEffort: Gn,
                  showModelPicker: Jh(),
                  autoVoice: sr,
                  onToggleAutoVoice: Us,
                  ttsEnabled: ge.tts,
                  idleTimeoutMs: Q,
                  speakFallback: Ne,
                  chunkingConfig: Ie ?? void 0,
                  autoSpeak: Gt === "background" || !sa,
                  voiceInterruptPolicy: Ct,
                  textScaleDelta: zn,
                  onTextScaleDelta: $s,
                  dictationEnabled: ge.dictation,
                  dictationMethod: Ze.method,
                  sttModelId: ((so = Ze.sttModel) == null ? void 0 : so.id) || ((oo = Ze.sttModel) == null ? void 0 : oo.modelRef) || null,
                  sttLive: Hs,
                  grantMissing: !!qe,
                  dictationNote: Ze.note,
                  commandClient: ee,
                  onOpenFile: Qt,
                  hideCompact: !0,
                  callsEnabled: ge.calls,
                  onRegisterDraftSetter: Cs
                }
              ) : null
            ] })
          ] })
        ] }),
        oe.showContactSheet && Ns ? /* @__PURE__ */ s(
          Rm,
          {
            contact: Ns,
            chat: F,
            client: ee,
            onClose: () => H(null)
          }
        ) : null,
        /* @__PURE__ */ s(
          gg,
          {
            open: wc,
            client: ee,
            conversationId: fe,
            workspace: xc,
            loading: Ic,
            error: Cc,
            onClose: () => Xn(!1),
            onChanged: () => void ra(),
            onError: (h) => Jt(h),
            onOpenItem: (h) => Qt({
              id: h.fileId || h.id,
              name: h.label || h.fileId || h.id,
              mimeType: h.mimeType,
              url: h.url || h.previewUrl || h.downloadUrl,
              downloadUrl: h.downloadUrl || h.url
            }),
            onUpload: () => {
              Xn(!1);
            }
          }
        ),
        vc ? /* @__PURE__ */ u("div", { className: "nexus-chat__sheet", role: "dialog", "aria-label": "Chat options", children: [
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
                  disabled: !bs,
                  onChange: () => fr({ method: "phone", sttModelId: (Ut == null ? void 0 : Ut.sttModelId) || null })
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
                  disabled: !hr.length,
                  onChange: () => {
                    var h, _;
                    return fr({
                      method: "model",
                      sttModelId: ((h = Ze.sttModel) == null ? void 0 : h.id) || ((_ = hr[0]) == null ? void 0 : _.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            Ze.method === "model" && hr.length ? /* @__PURE__ */ s(
              "select",
              {
                "aria-label": "Speech model",
                value: ((io = Ze.sttModel) == null ? void 0 : io.id) || "",
                onChange: (h) => fr({ method: "model", sttModelId: h.target.value || null }),
                children: hr.map((h) => /* @__PURE__ */ s("option", { value: h.id || h.modelRef, children: h.label || h.id }, h.id || h.modelRef))
              }
            ) : null,
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: Ze.method === "direct",
                  disabled: !Io(qs),
                  onChange: () => fr({ method: "direct", sttModelId: (Ut == null ? void 0 : Ut.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            Ze.note ? /* @__PURE__ */ s("p", { className: "nexus-chat__hint", children: Ze.note }) : null
          ] }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => ys(!0), children: "Avatar config" }),
          Re ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => void jc(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => Xn(!0), children: "Workspace" }),
          ge.modelPicker ? /* @__PURE__ */ s(
            Pr,
            {
              models: Ve,
              value: ct,
              loading: Sn,
              onChange: Yt
            }
          ) : null,
          /* @__PURE__ */ s(
            hp,
            {
              panel: I,
              chat: F,
              client: ee,
              conversationId: fe,
              voiceCostMinor: ft,
              voiceCostCurrency: We
            }
          ),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => ds(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ s(
          Sg,
          {
            open: kc,
            onClose: () => ys(!1),
            client: ee,
            isAdmin: D,
            currentUserId: U
          }
        ),
        /* @__PURE__ */ s(
          Ni,
          {
            open: Ye,
            mode: "agent",
            contacts: pe.contacts,
            allowName: !0,
            apps: jn,
            lastByContactId: $c,
            onOpenLast: (h) => void Bc(h),
            saving: bt,
            error: In,
            onClose: () => Je(!1),
            onSelect: (h) => void Uc(h)
          }
        ),
        /* @__PURE__ */ s(
          Ni,
          {
            open: wt,
            mode: "dm",
            contacts: pe.contacts,
            allowName: !0,
            resumableContactIds: Fn,
            saving: bt,
            error: In,
            onClose: () => vt(!1),
            onSelect: (h) => void Dc(h)
          }
        ),
        /* @__PURE__ */ s(
          Gg,
          {
            open: mt,
            contacts: pe.contacts,
            saving: bt,
            error: In,
            inviteToken: Ft == null ? void 0 : Ft.token,
            inviteExpiresAt: Ft == null ? void 0 : Ft.expiresAt,
            onCancel: () => {
              ot(!1), jt(null), it(null);
            },
            onDone: () => {
              ot(!1), jt(null);
            },
            onSubmit: (h) => void Oc(h)
          }
        )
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
function _t(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function mc(e, t, n, r, a, o) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const i = _t(e, n, window.innerWidth * a), l = _t(t, r, window.innerHeight * o);
  return {
    x: Math.max(8, window.innerWidth - i - 20),
    y: Math.max(8, window.innerHeight - l - 84),
    width: i,
    height: l
  };
}
function Ay(e, t, n, r, a) {
  const o = mc(Ht.width, Ht.height, t, n, r, a);
  if (!e) return o;
  const i = _t(Number(e.width) || o.width, t, typeof window > "u" ? o.width : window.innerWidth * r), l = _t(Number(e.height) || o.height, n, typeof window > "u" ? o.height : window.innerHeight * a), c = _t(Number(e.x) || o.x, 8, typeof window > "u" ? o.x : Math.max(8, window.innerWidth - i - 8)), d = _t(Number(e.y) || o.y, 8, typeof window > "u" ? o.y : Math.max(8, window.innerHeight - l - 8));
  return { x: c, y: d, width: i, height: l };
}
function tv({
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
  const [y, N] = w(!1), [v, g] = w(n), [C, p] = w(
    () => mc(r, a, o, i, l, c)
  ), [M, x] = w(() => _t(d, 0.22, 0.7)), [S, A] = w(null), k = V(null);
  W(() => {
    try {
      const b = localStorage.getItem(t);
      if (!b) return;
      const R = JSON.parse(b);
      (R.mode === "floating" || R.mode === "split") && g(R.mode), R.layout && p(Ay(R.layout, o, i, l, c)), typeof R.splitRatio == "number" && x(_t(R.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, o, i, l, c]), W(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: v, layout: C, splitRatio: M }));
    } catch {
    }
  }, [t, v, C, M]);
  const j = re(
    (b) => {
      g(b), m == null || m(b);
    },
    [m]
  ), T = re(
    (b, R) => {
      R.preventDefault(), k.current = {
        startX: R.clientX,
        startY: R.clientY,
        startLayout: C,
        startRatio: M
      }, A(b);
    },
    [C, M]
  );
  W(() => {
    if (!S) return;
    const b = (L) => {
      const D = k.current;
      if (!D || typeof window > "u") return;
      const U = L.clientX - D.startX, E = L.clientY - D.startY;
      S === "move" ? p((O) => ({
        ...O,
        x: _t(D.startLayout.x + U, 8, Math.max(8, window.innerWidth - O.width - 8)),
        y: _t(D.startLayout.y + E, 8, Math.max(8, window.innerHeight - O.height - 8))
      })) : S === "resize" ? p((O) => ({
        ...O,
        width: _t(D.startLayout.width + U, o, window.innerWidth * l),
        height: _t(D.startLayout.height + E, i, window.innerHeight * c)
      })) : S === "split" && x(_t(D.startRatio - U / window.innerWidth, 0.22, 0.7));
    }, R = () => A(null);
    return window.addEventListener("pointermove", b), window.addEventListener("pointerup", R), () => {
      window.removeEventListener("pointermove", b), window.removeEventListener("pointerup", R);
    };
  }, [S, o, i, l, c]);
  const B = ye(
    () => v === "split" ? { width: `${M * 100}%` } : { left: C.x, top: C.y, width: C.width, height: C.height },
    [v, M, C]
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
        style: B,
        children: [
          /* @__PURE__ */ u(
            "div",
            {
              className: "nexus-chat-widget-shell__bar",
              onPointerDown: (b) => {
                v === "floating" && T("move", b);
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
                /* @__PURE__ */ s("button", { type: "button", title: "Close", onClick: () => N(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ s("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ s(Sy, { ...f }) }),
          v === "floating" ? /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__resize",
              title: "Resize",
              onPointerDown: (b) => T("resize", b)
            }
          ) : /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__split-handle",
              title: "Resize split",
              onPointerDown: (b) => T("split", b)
            }
          )
        ]
      }
    ) : null
  ] });
}
async function Ty(e) {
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
async function nv() {
  return !!await Ty({});
}
const $i = ja("nexus-chat-react");
function rv({ subjectId: e, initial: t, onSave: n }) {
  var l;
  const r = ye(
    () => Ar($i.get(e), t || { v: 1 }),
    [e, t]
  ), [a, o] = w(r), i = (c) => {
    o((d) => Ar(d, { ...c, v: 1 }));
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
          $i.set(e, c), n == null || n(c, Hi(c));
        },
        children: "Save presence"
      }
    ),
    /* @__PURE__ */ s("p", { style: { fontSize: 12, color: "var(--nx-chat-muted)", margin: 0 }, children: "Persists locally and emits a profile patch (`presence` + `vrmUrl` / `avatar3dUrl`) for existing update commands. Portal ClusterEditor reads the same fields." })
  ] });
}
function My(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function av({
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
          /* @__PURE__ */ s("span", { "aria-hidden": !0, children: My(i) }),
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
function wr() {
  return `chat-cache-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
const Ey = 15e3;
function sv(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((o) => {
    const i = t.get(o.requestId);
    i && (t.delete(o.requestId), clearTimeout(i.timer), i.resolve(o));
  }), r = (o) => new Promise((i) => {
    const l = setTimeout(() => {
      t.has(o.requestId) && (t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 }));
    }, Ey);
    t.set(o.requestId, { resolve: i, timer: l });
    try {
      e.send(o);
    } catch {
      clearTimeout(l), t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 });
    }
  });
  return {
    async get(o) {
      const i = await r({ type: "chatCacheRequest", requestId: wr(), op: "get", key: o });
      return i.ok && typeof i.value == "string" ? i.value : null;
    },
    async set(o, i) {
      await r({ type: "chatCacheRequest", requestId: wr(), op: "set", key: o, value: i });
    },
    async delete(o) {
      await r({ type: "chatCacheRequest", requestId: wr(), op: "delete", key: o });
    },
    async keys() {
      const o = await r({ type: "chatCacheRequest", requestId: wr(), op: "keys" });
      return o.ok && Array.isArray(o.keys) ? o.keys : [];
    },
    dispose() {
      n();
      for (const [, o] of t) clearTimeout(o.timer);
      t.clear();
    }
  };
}
const Bi = [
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
function ov(e) {
  const t = () => {
    var r;
    return ((r = e.getScreen()) == null ? void 0 : r.tools) || [];
  }, n = new Set(Bi.map((r) => r.name));
  return {
    schemas() {
      const r = /* @__PURE__ */ new Map();
      for (const a of [...Bi, ...t()])
        r.set(a.name, a);
      return [...r.values()];
    },
    canExecute(r) {
      return n.has(r) ? !0 : t().some((a) => a.name === r) && typeof e.runHostTool == "function";
    },
    async execute(r, a) {
      if (r === "anx.page.search") return Ry(e.getSitemap(), a);
      if (r === "anx.page.understand") return Ly(e.getScreen());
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
function Ry(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((o) => ({ page: o, score: Py(o, n) })).filter((o) => o.score > 0).sort((o, i) => i.score - o.score).slice(0, r).map((o) => o.page) } : { ok: !1, hits: [] };
}
function Py(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), a = (e.summary || "").toLowerCase();
  let o = 0;
  return (n === t || r === t) && (o += 100), n.includes(t) && (o += 40), r.includes(t) && (o += 25), a.includes(t) && (o += 10), o;
}
function Ly(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function iv() {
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
function lv(e) {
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
      }, c = Uy() ? await By(l) : await $y(t, r, n.token, l), d = Number(c.responseCode ?? c.status ?? 0), m = c.responseObject ?? c.data ?? c;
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
function Uy() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function $y(e, t, n, r) {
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
function By(e) {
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
  fp as AdminRoutes,
  Do as ApprovalsStrip,
  ni as AskUserChoiceWidget,
  kh as CHAT_MARKDOWN_ROOT_CLASS,
  zt as CachedAvatarImage,
  Jd as ChatHome,
  Rh as CheckBackCard,
  ai as ClientToolGrantCard,
  Mo as Composer,
  Sg as ConfigSheet,
  Rm as ContactActionSheet,
  wh as ContactList,
  Fd as DARK_THEME,
  dv as DEFAULT_FEATURES,
  Qd as DEFAULT_REACT_FEATURES,
  Od as DEFAULT_THEME,
  ii as DataAccessPromptCard,
  Ph as ExplainActionChip,
  Ol as FALLBACK_VOICE_VRM,
  Zo as FileViewer,
  Lo as FundingQuickSelect,
  hm as GuestContinue,
  Bi as HOST_GENERIC_PAGE_TOOLS,
  ah as HOST_PREFILL_TEXT_MAX,
  Jp as HTML_PURIFY_CONFIG,
  Xp as HTML_VIEWER_CSP,
  jd as LIGHT_THEME,
  Pr as ModelPicker,
  Vo as ModelPickerRow,
  qd as NEXUS_THEME_PRESETS,
  Sy as NexusChatApp,
  tv as NexusChatWidgetShell,
  Ke as PREVIEW_KIND,
  ei as PendingPauseCardView,
  Qy as PermissionElevationCard,
  ic as PermissionElevationDock,
  Ai as PermissionSummaryCard,
  ri as PlanCardView,
  Lh as PrecedentUsedChip,
  rv as PresenceStudio,
  Vm as RoomsPanel,
  di as ScaRequiredBanner,
  hp as SpendChip,
  jo as SubAgentsStrip,
  wf as TTS_DIALOG_TEST_PHRASE,
  Tr as ThreadView,
  Uh as ToolTimelineRow,
  fl as TtsSettingsDialog,
  Jy as UNTITLED_CONVERSATION_LABEL,
  pn as UsageBars,
  Ag as VoiceActivityIcon,
  hv as VoiceActivityStore,
  Bm as VoiceAvatarCanvas,
  zm as VoiceLayout,
  Dm as WAKE_NOT_AUTH_COPY,
  Hm as WakeMicIndicator,
  Si as WorkingOnStrip,
  gg as WorkspacePopup,
  av as WorkspaceStrip,
  bh as applyClientToolsProps,
  _h as applyPageToolsProp,
  Vy as applyThemePresetToElement,
  Ki as applyThemeToElement,
  vh as applyToolsProps,
  cf as blobToInlineAudio,
  Yp as buildModelOverride,
  fv as buildPermissionSummary,
  mv as buildWorkingOnSummary,
  dp as contextUsagePercent,
  Ml as conversationTitleOf,
  eh as coreFeaturesFromReact,
  If as createAutoSpeakQueue,
  Xi as createHostBridge,
  ov as createHostPageTools,
  pv as createNexusChat,
  gv as createPresenceStore,
  lv as createRegionCommandClient,
  iv as createSendQueue,
  yv as createVoiceModeState,
  sv as createWebViewChatCacheAdapter,
  cg as detectPreviewKind,
  hh as drainStashedHostMessages,
  Pm as embodimentLipSyncEnabled,
  vv as explainHasReason,
  bv as explainInputFromRun,
  _v as explainLastAction,
  xv as findChatContact,
  qo as formatContextTokensLabel,
  Ql as hostingBadges,
  si as isDataAccessAppForbidden,
  Ih as isPictureCatalogAsset,
  Ky as listenWindowMessages,
  Gi as loadConversationHistory,
  Gp as loadPickerModels,
  Ty as loadWakeEngine,
  Iv as maskAudience,
  zp as mergeEntitledModelsForPicker,
  Cv as mergeParticipantPresenceV1,
  Bp as mergePickerModels,
  Zd as mergeReactFeatures,
  wv as modeLabel,
  eg as normalizeSheetView,
  vf as normalizeVoiceInterruptPolicy,
  tn as openContactThread,
  oh as parseHostMessage,
  kv as parseModeChangedEvent,
  Nv as parseParticipantPresenceV1,
  Sv as parsePendingPauseCard,
  Av as parsePlanCard,
  Tv as parsePlanPointer,
  Mv as parseUserChoiceQuestion,
  Zy as pendingElevationPrompt,
  lc as pendingElevationPrompts,
  Ev as permissionSummaryIsEmpty,
  oi as planDataAccessResponse,
  ti as planFromPointer,
  Rv as planProgressLabel,
  Dl as playAssistantEmbodiment,
  Uo as playSessionRoutine,
  Xy as policyBadges,
  Gy as readAutoVoice,
  $l as readEmbodimentProfile,
  Pv as readPresenceFromProfile,
  qm as readWakeWordConfig,
  ev as removeElevationPrompt,
  Sh as renderChatMarkdown,
  Zp as renderMarkdown,
  Bl as resolveEmbodimentFace,
  Hr as resolveModelProvider,
  Hd as resolveThemePreset,
  Ba as sanitizeHtml,
  Za as sanitizeProviderIconUrl,
  _f as shouldClearQueueOnSend,
  bf as shouldStopOnSend,
  xh as sortContactsForList,
  dl as spokenTurnKey,
  lf as startMicCapture,
  dh as stashHostMessage,
  Xm as subAgentChipLabel,
  Lv as summarizeArgs,
  Jm as summarizeSubAgentChip,
  Wd as themeToCssVars,
  Um as unplayedAssistantTurns,
  kg as unwrapElevationList,
  fi as upsertElevationPrompt,
  nh as useChatPanel,
  Yi as useChatState,
  th as useCompanionState,
  Uv as useModeTransition,
  $r as useVoiceActivity,
  $v as voiceActivityStore,
  nv as wakeEngineAvailable,
  Fm as wakeIndicatorFacts,
  Om as wakeIndicatorView,
  jm as wakeToggleVisible,
  hi as withElevationResumeBinding,
  Bv as workingOnRunsFromTurns,
  Ym as worstSubAgentStatus,
  Qo as wrapSanitizedHtmlDocument,
  Yy as writeAutoVoice,
  Dv as writePresenceIntoProfilePatch
};
