import { jsxs as u, jsx as s, Fragment as vt } from "react/jsx-runtime";
import { useRef as G, useMemo as fe, useCallback as se, useState as N, useEffect as W, useSyncExternalStore as Ei, useLayoutEffect as Ri, useId as $c } from "react";
import { findChatContact as Mn, DEFAULT_FEATURES as Bc, createOutgoingSendQueue as Dc, createOutgoingQueueMetrics as Oc, StreamEndpointResolver as Fc, subscribeConversationActivity as jc, sessionListPresence as qc, outgoingThreadKey as Hc, fallbackTransportSelected as Wc, shouldHoldOutgoingForNexus as zc, outgoingQueueBannerText as Vc, reduceReachLatch as ur, flushOutgoingMessages as Kc, shouldAutoFlushOutgoing as Gc, voiceActivityStore as Ct, buildContactThreadIndex as Yc, conversationHighlightsAgent as Ma, partitionTimelineRuns as Jc, selectPromotedCheckBackRun as Xc, parseScheduleCheckBackResult as Qc, isCheckBackOverdue as no, isScheduleCheckBackTool as Pi, isCheckBackWaiting as Zc, checkBackRemainingMs as eu, isCheckBackTriggerSettledError as tu, formatCheckBackCountdown as nu, explainLastAction as ru, parsePrecedentUse as au, parseMediaImages as su, presentToolRunRow as ou, explainHasReason as iu, explainInputFromRun as lu, isVoiceBubble as cu, isPostedFromVoice as uu, filterSttModelsForPicker as Ea, modelHasSttCapability as ro, DictationFailure as Mt, micFailureCode as du, DEFAULT_SPEECH_CHUNKING_CONFIG as hu, hashContent as fu, splitSpeechChunks as mu, nextSpeechChunk as pu, getContactTts as gu, listAudioModels as Li, listTtsVoices as yu, setContactTts as bu, clearContactTts as ao, createAndPollTts as vu, playAudioUrl as _u, parseMentions as xu, isRetryableOutgoingFailure as Iu, latestUnsentUserTurnId as Cu, decideDictationCapture as Qr, createLiveSttSession as ku, connectLiveSttWebSocket as Nu, transcribeOrNull as wu, transcriptionFailureCode as Su, uploadOptsForChatFileDestination as Au, fundingQuickSelectModel as Tu, guestContinuePresentation as Mu, UNTITLED_CONVERSATION_LABEL as Eu, resolveConversationLabel as Ui, ownerMarkUrl as Ru, parseOwnerAttribution as Pu, conversationPartnerNameOf as Lu, createPresenceStore as Ra, createVoiceModeState as Uu, readPresenceFromProfile as $u, createSpeakTurnController as Bu, collectSubAgentRuns as Du, visibleSubAgentStripRuns as Ou, isActiveSubAgentStripStatus as Fu, messageAgentRun as ju, getAgentRun as qu, cancelAgentRun as Hu, resumeAgentRun as Wu, pauseAgentRun as zu, usageBarModel as Pa, HOSTING_BADGE_LABELS as Vu, DATA_POLICY_BADGE_LABELS as Zr, modelPriceSymbols as Ku, chatModelPriceLevel as Gu, isChatAgentPickerModel as Yu, modeLabel as En, planProgressLabel as Ju, mergeParticipantPresenceV1 as _r, writePresenceIntoProfilePatch as $i, resolveConversationListMode as Xu, parseHighlightAgentId as Qu, buildWorkingOnSummary as Zu, buildPermissionSummary as Bi, threadEmptyLabel as ed, resolveDisplayAvatar as td, lockedAgentVisibleName as nd, contextUsageModel as rd, parseLockedAgent as ad, createNexusChat as sd, initialFundingGate as od, createAgentAccessClient as id, applyAccessDecision as ld, applyTurnFailure as cd, MemoryChatCacheAdapter as ud, resolveReasoningEffortLevels as dd, workingOnRunsFromTurns as hd, isUnreachableLabel as fd, filterConversationsForLockedAgent as so, modelSupportsSttStream as md, permissionSummaryIsEmpty as oo, selectFunding as io, sessionErrorAfterFailure as pd } from "@nexus/chat-core";
import { DEFAULT_FEATURES as Yy, VoiceActivityStore as Jy, buildPermissionSummary as Xy, buildWorkingOnSummary as Qy, createNexusChat as Zy, createPresenceStore as eb, createVoiceModeState as tb, explainHasReason as nb, explainInputFromRun as rb, explainLastAction as ab, findChatContact as sb, maskAudience as ob, mergeParticipantPresenceV1 as ib, modeLabel as lb, parseModeChangedEvent as cb, parseParticipantPresenceV1 as ub, parsePendingPauseCard as db, parsePlanCard as hb, parsePlanPointer as fb, parseUserChoiceQuestion as mb, permissionSummaryIsEmpty as pb, planProgressLabel as gb, readPresenceFromProfile as yb, summarizeArgs as bb, useModeTransition as vb, voiceActivityStore as _b, workingOnRunsFromTurns as xb, writePresenceIntoProfilePatch as Ib } from "@nexus/chat-core";
import { registerNativeHomeWidgets as gd, registerHomeWidgets as yd, resolveHomeLayout as bd, homeCacheKey as vd, readCachedHomeWidget as _d, runHomeWidget as xd, writeCachedHomeWidget as Id, homeCacheFromAdapter as lo } from "@nexus/chat-home";
import { shouldPersistAssetUrl as co, fetchCachedPictureObjectUrl as Cd } from "@nexus/character-kit/asset-cache";
import { marked as La } from "marked";
import Di from "dompurify";
var Oi = {
  bg: "#0f1117",
  surface: "#1a1d27",
  text: "#e8eaef",
  muted: "#8b919e",
  accent: "#5b8def",
  border: "#2a2f3d",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
}, kd = {
  bg: "#f6f8fb",
  surface: "#ffffff",
  text: "#0f172a",
  muted: "#64748b",
  accent: "#2563eb",
  border: "#dbe2ea",
  fontFamily: "'Open Sans Variable', 'Open Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
function Ua(e) {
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
const Nd = Ua(Oi), wd = Ua(Oi), Sd = Ua(kd), Ad = {
  light: Sd,
  dark: wd
};
function Td(e) {
  return Ad[e === "light" ? "light" : "dark"];
}
const uo = {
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
function Md(e = {}) {
  const t = { ...Nd, ...e }, n = {};
  for (const r of Object.keys(uo)) {
    const a = t[r];
    a != null && a !== "" && (n[uo[r]] = String(a));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function Fi(e, t = {}) {
  const n = Md(t);
  for (const [r, a] of Object.entries(n))
    e.style.setProperty(r, a);
}
function My(e, t) {
  Fi(e, Td(t));
}
async function Wt(e, t, n, r) {
  const a = n || Mn(e.getState().contacts, t) || { id: t };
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
async function ji(e, t, n) {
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
const Ed = {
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
function ho(e, t) {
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
function Rd(e) {
  return Array.isArray(e) ? e.filter((t) => t && typeof t == "object") : [];
}
function xe(e) {
  return typeof e == "string" && e.trim() ? e : void 0;
}
function Pd(e) {
  return Array.isArray(e) ? e.map((t) => xe(t)).filter((t) => !!t) : [];
}
function fo(e) {
  const t = (e ?? "").trim().split(/\s+/).filter(Boolean);
  if (!t.length) return "?";
  const n = t[0][0] ?? "", r = t.length > 1 ? t[t.length - 1][0] ?? "" : "";
  return `${n}${r}`.toUpperCase() || "?";
}
function Ld({
  chat: e,
  client: t,
  identity: n,
  cache: r,
  publicFilesBaseUrl: a,
  layout: o,
  widgets: i,
  enableNativeWidgets: l = !0,
  refreshToken: c = 0,
  locale: d,
  t: p,
  onOpenAgent: f,
  onOpenUrl: v,
  onOpenFile: C,
  onOpenWidget: x,
  onActionPerformed: h,
  onInstallApp: S,
  onGrant: g,
  onError: y
}) {
  const b = G(p);
  b.current = p;
  const _ = G(v);
  _.current = v;
  const k = G(f);
  k.current = f;
  const A = G(C);
  A.current = C;
  const U = G(y);
  U.current = y;
  const $ = G(h);
  $.current = h;
  const L = fe(
    () => ({
      key: n.key,
      userId: n.userId,
      orgId: n.orgId,
      locale: n.locale
    }),
    [n.key, n.userId, n.orgId, n.locale]
  ), I = se(
    (K) => b.current ? b.current(K) : Ed[K] ?? K,
    []
  ), [R, M] = N({}), [B, D] = N([]), T = G(0), O = JSON.stringify(o ?? {});
  W(() => {
    l && gd(), i != null && i.length && yd(i), D(bd(o));
  }, [O, i, l]);
  const J = fe(
    () => ({
      command: { send: (K, ae) => t.send(K, ae) },
      cache: r,
      identity: L,
      publicFilesBaseUrl: a,
      locale: d,
      t: I,
      openConversation: (K) => {
        k.current ? k.current(K) : e && Wt(e, K);
      },
      openUrl: (K) => {
        var ae;
        return (ae = _.current) == null ? void 0 : ae.call(_, K);
      },
      now: () => Date.now()
    }),
    [t, r, L, a, d, I, e]
  ), V = se(
    async (K, ae) => {
      const Y = T.current;
      M((ue) => {
        var ve;
        return {
          ...ue,
          [K.id]: { variant: ae, result: ((ve = ue[K.id]) == null ? void 0 : ve.result) ?? null, loading: !0 }
        };
      });
      const ke = vd(K.id, L.key, ae), Ee = await _d(r, ke);
      if (Y !== T.current) return;
      Ee && M((ue) => ({ ...ue, [K.id]: { variant: ae, result: Ee, loading: !0 } }));
      const z = await xd(K, J, { variant: ae });
      Y === T.current && (await Id(r, ke, z), M((ue) => ({ ...ue, [K.id]: { variant: ae, result: z, loading: !1 } })));
    },
    [r, J, L.key]
  ), me = se(() => {
    var K, ae;
    T.current += 1;
    for (const Y of B) {
      const ke = Y.defaultVariant || ((ae = (K = Y.variants) == null ? void 0 : K[0]) == null ? void 0 : ae.id);
      V(Y, ke).catch((Ee) => {
        var z;
        (z = U.current) == null || z.call(U, Ee instanceof Error ? Ee.message : String(Ee));
      });
    }
  }, [B, V]);
  W(() => (me(), () => {
    T.current += 1;
  }), [me, c]);
  const X = se(
    (K, ae) => {
      T.current += 1, V(K, ae.id).catch(
        (Y) => {
          var ke;
          return (ke = U.current) == null ? void 0 : ke.call(U, Y instanceof Error ? Y.message : String(Y));
        }
      );
    },
    [V]
  ), ie = se(
    (K) => {
      (k.current ? Promise.resolve(k.current(K)) : e ? Wt(e, K) : Promise.resolve()).catch(
        (Y) => {
          var ke;
          return (ke = U.current) == null ? void 0 : ke.call(U, Y instanceof Error ? Y.message : String(Y));
        }
      );
    },
    [e]
  ), ce = se((K) => {
    var ae;
    if (A.current) {
      A.current(K);
      return;
    }
    K.openPath && ((ae = _.current) == null || ae.call(_, K.openPath));
  }, []), ge = se(
    async (K, ae, Y, ke) => {
      var Ee, z;
      try {
        await Y.perform(J, ke), (Ee = $.current) == null || Ee.call($, K.id, Y.id);
      } catch (ue) {
        (z = U.current) == null || z.call(U, ue instanceof Error ? ue.message : String(ue));
      }
      await V(K, ae);
    },
    [J, V]
  );
  return B.length ? /* @__PURE__ */ u("div", { className: "nexus-chat-home", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat-home__head", children: [
      /* @__PURE__ */ s("h2", { children: I("home.title") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: me, children: I("home.refresh") })
    ] }),
    /* @__PURE__ */ s("div", { className: "nexus-chat-home__grid", children: B.map((K) => {
      var ke, Ee, z;
      const ae = R[K.id], Y = (ae == null ? void 0 : ae.variant) || K.defaultVariant || ((Ee = (ke = K.variants) == null ? void 0 : ke[0]) == null ? void 0 : Ee.id);
      return /* @__PURE__ */ u("section", { className: "nexus-chat-home__card", "aria-label": I(K.titleKey), children: [
        /* @__PURE__ */ u("header", { className: "nexus-chat-home__card-head", children: [
          /* @__PURE__ */ s("h3", { children: I(K.titleKey) }),
          (z = K.variants) != null && z.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__variants", role: "tablist", children: K.variants.map((ue) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": ue.id === Y,
              className: `nexus-chat-home__variant${ue.id === Y ? " is-on" : ""}`,
              onClick: () => X(K, ue),
              children: I(ue.titleKey)
            },
            ue.id
          )) }) : null
        ] }),
        /* @__PURE__ */ s(
          Ud,
          {
            def: K,
            state: ae,
            label: I,
            locale: d,
            openAgent: ie,
            openFile: ce,
            onOpenUrl: v,
            onInstallApp: S,
            onGrant: g,
            onOpenWidget: x,
            onAction: (ue, ve) => void ge(K, Y, ue, ve),
            onRetry: () => void V(K, Y)
          }
        )
      ] }, K.id);
    }) })
  ] }) : null;
}
function Ud({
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
  onRetry: f
}) {
  var g;
  if (!(t != null && t.result))
    return /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.loading") });
  const { result: v } = t;
  if (v.status === "permission" && v.gap) {
    const y = v.gap;
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: y.message }),
      y.kind === "install_app" ? /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => l == null ? void 0 : l(y.clientId),
          disabled: !l,
          children: n("home.install")
        }
      ) : /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          onClick: () => c == null ? void 0 : c(y),
          disabled: !c,
          children: n("home.grant")
        }
      )
    ] });
  }
  if (v.status === "error")
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: ((g = v.error) == null ? void 0 : g.message) || n("home.empty") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: f, children: n("home.retry") })
    ] });
  if (v.status === "empty")
    return /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.empty") });
  const C = Rd(v.data), x = (y) => {
    var b;
    return ((b = e.itemActions) == null ? void 0 : b.call(e, y)) ?? [];
  }, h = v.total !== void 0 && v.total > C.length ? /* @__PURE__ */ s(
    "button",
    {
      type: "button",
      className: "nexus-chat-home__showall",
      onClick: () => d == null ? void 0 : d(e.id),
      disabled: !d,
      children: n("home.showAll")
    }
  ) : null;
  if (e.id === "notifications")
    return /* @__PURE__ */ u(vt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: C.map((y, b) => {
        const _ = xe(y.id) || String(b), k = y.read === !0, A = xe(y.priority), U = xe(y.sourceLabel), $ = xe(y.body), L = ho(xe(y.createdAt), r), I = Pd(y.tags), R = x(y).find((M) => M.id === "mark-read");
        return /* @__PURE__ */ u(
          "li",
          {
            className: `nexus-chat-home__notif${k ? "" : " is-unread"}`,
            children: [
              xe(y.avatarUrl) ? /* @__PURE__ */ s(
                "img",
                {
                  className: "nexus-chat-home__avatar",
                  src: String(y.avatarUrl),
                  alt: ""
                }
              ) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: fo(U || xe(y.title)) }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-copy", children: [
                /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-title", children: [
                  A ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat-home__priority nexus-chat-home__priority--${A.toLowerCase()}`,
                      children: A
                    }
                  ) : null,
                  /* @__PURE__ */ s("strong", { children: xe(y.title) })
                ] }),
                U ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: U }) : null,
                $ ? /* @__PURE__ */ s("p", { className: "nexus-chat-home__clamp", children: $ }) : null,
                I.length ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__tags", children: I.slice(0, 3).map((M) => /* @__PURE__ */ s("span", { className: "nexus-chat-home__tag", children: M }, M)) }) : null
              ] }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
                L ? /* @__PURE__ */ s("span", { children: L }) : null,
                !k && R ? /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat-home__linkbtn",
                    onClick: () => p(R, y),
                    children: n(R.titleKey)
                  }
                ) : null
              ] })
            ]
          },
          _
        );
      }) }),
      h
    ] });
  if (e.id === "apps")
    return /* @__PURE__ */ u(vt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: C.map((y, b) => {
        const _ = xe(y.clientId) || String(b), k = xe(y.name), A = Array.isArray(y.agents) ? y.agents : [], U = A.length ? xe(A[0].id) : void 0, $ = xe(y.homepageUrl), L = xe(y.logoUrl);
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__app", children: [
          L ? /* @__PURE__ */ s("img", { className: "nexus-chat-home__logo", src: L, alt: "" }) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__logo nexus-chat-home__logo--fallback", children: fo(k) }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-body", children: [
            /* @__PURE__ */ s("strong", { children: k }),
            xe(y.tagline) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(y.tagline) }) : null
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
            $ ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => i == null ? void 0 : i($),
                disabled: !i,
                children: n("home.apps.open")
              }
            ) : null
          ] })
        ] }, _);
      }) }),
      h
    ] });
  const S = e.id === "recent-files";
  return /* @__PURE__ */ u(vt, { children: [
    /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: C.map((y, b) => {
      const _ = xe(y.id) || xe(y.clientId) || String(b), k = xe(y.title) || xe(y.name) || xe(y.leadTitle) || _, A = xe(y.subtitle) || xe(y.body) || xe(y.tagline), U = ho(
        xe(y.updatedAt) || xe(y.createdAt) || xe(y.dueAt),
        r
      ), $ = xe(y.deepLink) || xe(y.openPath), L = xe(y.source), I = S ? xe(y.sourceName) || n(L === "data_room" ? "home.recentFiles.dataRoom" : L === "workspace" ? "home.recentFiles.workspace" : "home.recentFiles.storage") : void 0, R = x(y);
      return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat-home__row-main",
            onClick: () => {
              if (S) {
                const B = xe(y.url);
                o({
                  id: _,
                  name: xe(y.name) || k,
                  mimeType: xe(y.contentType),
                  url: B,
                  downloadUrl: B,
                  openPath: xe(y.openPath)
                });
                return;
              }
              $ && (i == null || i($));
            },
            disabled: !$ && !S,
            children: [
              /* @__PURE__ */ s("strong", { children: k }),
              I ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__source", children: I }) : null,
              A ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: A }) : null
            ]
          }
        ),
        /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
          xe(y.status) ? /* @__PURE__ */ s("span", { children: String(y.status) }) : null,
          U ? /* @__PURE__ */ s("span", { children: U }) : null,
          R.map((B) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__linkbtn",
              onClick: () => p(B, y),
              children: n(B.titleKey)
            },
            B.id
          ))
        ] })
      ] }, _);
    }) }),
    h
  ] });
}
const $d = {
  ...Bc,
  adminPanels: !1,
  homeDashboard: !0
};
function Bd(e) {
  return { ...$d, ...e || {} };
}
function Dd(e) {
  const { adminPanels: t, homeDashboard: n, ...r } = e;
  return r;
}
function qi(e) {
  return Ei(
    (t) => e.subscribe(t),
    () => e.getState(),
    () => e.getState()
  );
}
function Od(e) {
  return Ei(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function Fd(e) {
  const t = qi(e), n = t.panels[t.activePanelIndex] || null;
  return { state: t, panel: n };
}
const ea = {
  info: (e, t) => {
    console.info(e, t);
  },
  warn: (e, t) => {
    console.warn(e, t);
  }
};
function jd(e) {
  var X;
  const t = G(null);
  t.current || (t.current = Dc());
  const n = t.current, r = G(Oc({ logger: ea })), [a, o] = N(0), [i, l] = N("disconnected"), [c, d] = N(!1), [p, f] = N(!1), v = G(!1), C = G(!1), x = () => o((ie) => ie + 1), {
    chat: h,
    client: S,
    conversationId: g,
    contactId: y,
    contactStatus: b,
    streaming: _,
    nexusUnavailable: k,
    fallbackTransport: A
  } = e;
  W(() => (d(h.hasLiveStream()), h.subscribe(() => {
    d(h.hasLiveStream());
  })), [h]);
  const U = G(e.onInboxEvent);
  U.current = e.onInboxEvent, W(() => {
    if (!(S != null && S.send)) return;
    const ie = new Fc();
    return jc({
      client: S,
      streamResolver: ie,
      isLiveConnected: () => {
        try {
          return h.hasLiveStream();
        } catch {
          return !1;
        }
      },
      // Was a no-op, so a background agent message (self-wake / reminder) never
      // reached the host: the sidebar badge stayed stale and an open thread
      // stayed blank until the user clicked the conversation again.
      onEvent: (ce) => {
        var ge;
        return (ge = U.current) == null ? void 0 : ge.call(U, ce);
      },
      onConnectionStatus: (ce) => l(ce)
    });
  }, [h, S]);
  const $ = qc({
    contactStatus: b,
    activityConnectionStatus: i,
    liveStreamConnected: c
  }), L = Hc({ conversationId: g, contactId: y }), I = k || Wc(A), R = zc({
    hostUnavailable: I,
    presence: $,
    nexusReplyDelivered: p
  }), M = n.listForThread(L), B = Vc({
    count: M.length,
    lastError: (X = M[0]) == null ? void 0 : X.lastError,
    presence: $,
    nexusReplyDelivered: p
  }), D = se(() => {
    f((ie) => ur(ie, { type: "nexus_reply" })), v.current = !1;
  }, []), T = se(() => {
    let ie = !1;
    try {
      ie = h.hasLiveStream();
    } catch {
      ie = !1;
    }
    f((ce) => ur(ce, { type: "transport_failure", liveStreamConnected: ie }));
  }, [h]), O = se(
    async (ie) => {
      if (C.current) return;
      const ce = n.listForThread(L);
      if (ce.length) {
        C.current = !0;
        try {
          if (await Kc({
            items: ce,
            reason: ie,
            threadKey: L,
            metrics: r.current,
            logger: ea,
            shouldSend: (K) => n.list().some((ae) => ae.id === K.id),
            send: async (K) => {
              const ae = await h.sendMessage(K.text, {
                conversationId: g || void 0,
                contactId: y || void 0,
                attachments: K.attachmentRefs,
                ...K.modelOverride ? { modelOverride: K.modelOverride } : {},
                ...K.reasoningEffort ? { reasoningEffort: K.reasoningEffort } : {},
                bypassFallback: !0
              });
              return ae.ok && ae.transport !== "fallback" && f((Y) => ur(Y, { type: "nexus_reply" })), ae;
            },
            onSent: (K) => n.remove(K.id),
            onFailed: (K, ae) => n.markError(K.id, ae)
          }) === "failed") {
            let K = !1;
            try {
              K = h.hasLiveStream();
            } catch {
              K = !1;
            }
            f(
              (ae) => ur(ae, { type: "transport_failure", liveStreamConnected: K })
            );
          }
        } finally {
          C.current = !1, x();
        }
      }
    },
    [h, y, g, n, L]
  );
  W(() => {
    if (!($ === "online" || p)) {
      v.current = !1;
      return;
    }
    Gc({
      pending: n.listForThread(L).length,
      streaming: _,
      presence: $,
      nexusReplyDelivered: p,
      flushAttempted: v.current
    }) && (v.current = !0, O("auto"));
  }, [O, p, $, n, a, _, L]);
  const J = se(() => {
    v.current = !0, O("manual");
  }, [O]), V = se(() => {
    const ie = n.cancelThread(L);
    if (!ie.length) {
      ea.warn("outgoing_queue_cancel_empty", { threadKey: L });
      return;
    }
    const ce = ie.map((ge) => ge.localTurnId).filter((ge) => !!ge);
    ce.length && h.discardLocalUnsentTurns(ce), r.current.record("cancelled", ie.length), x();
  }, [h, n, L]), me = se(() => {
    r.current.record("enqueued"), x();
  }, []);
  return {
    queue: n,
    revision: a,
    queueCount: M.length,
    bannerText: B,
    // Holding for Nexus is the only reason to skip the host fallback.
    // A missing grant does not. The queue flush retries Nexus on its own.
    bypassFallback: R,
    presence: $,
    nexusReplyDelivered: p,
    threadKey: L,
    retry: J,
    cancel: V,
    noteNexusReply: D,
    noteTransportFailure: T,
    noteQueued: me
  };
}
function Ar(e, t = Ct) {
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
  return W(() => e ? (r(t.getState(e)), t.subscribe((o) => {
    o.conversationId === e && r(t.getState(e));
  })) : void 0, [e, t]), n;
}
const qd = 4e3;
function bt(e) {
  return !!e && typeof e == "object";
}
function Hd(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (!bt(n) || typeof n.token != "string" || !n.token) continue;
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
function Wd(e) {
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return null;
    }
  if (!bt(t) || typeof t.type != "string") return null;
  switch (t.type) {
    case "auth":
      if (typeof t.token != "string") return null;
      const n = Hd(t.identities);
      return {
        type: "auth",
        token: t.token,
        identity: bt(t.identity) ? t.identity : {},
        apiBaseUrl: typeof t.apiBaseUrl == "string" ? t.apiBaseUrl : void 0,
        ...n ? { identities: n } : {}
      };
    case "voiceCommand":
      return t.action !== "mute" && t.action !== "hangup" && t.action !== "expand" ? null : { type: "voiceCommand", action: t.action };
    case "theme":
      return { type: "theme", theme: bt(t.theme) ? t.theme : {} };
    case "locale":
      return { type: "locale", locale: String(t.locale || "en") };
    case "route":
      return {
        type: "route",
        route: t.route === "scene" ? "scene" : "chat",
        params: bt(t.params) ? t.params : void 0
      };
    case "appRoute":
      return {
        type: "appRoute",
        context: bt(t.context) ? t.context : null
      };
    case "wakeUnlock":
      return { type: "wakeUnlock", unlocked: t.unlocked !== !1 };
    case "openContact":
      return { type: "openContact", contactId: String(t.contactId || "") };
    case "pageSitemap":
      return { type: "pageSitemap", pages: zd(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: Kd(t.screen) };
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
      return Gd(t);
    default:
      return null;
  }
}
function zd(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!bt(n)) continue;
    const r = typeof n.path == "string" ? n.path.trim() : "";
    r && t.push({
      path: r,
      title: typeof n.title == "string" ? n.title : r,
      ...typeof n.summary == "string" ? { summary: n.summary } : {}
    });
  }
  return t;
}
function Vd(e) {
  if (!bt(e)) return null;
  const t = typeof e.name == "string" ? e.name.trim() : "";
  if (!t) return null;
  const n = bt(e.parameters) ? e.parameters : null;
  return {
    name: t,
    description: typeof e.description == "string" ? e.description : void 0,
    ...n ? {
      parameters: {
        type: typeof n.type == "string" ? n.type : "object",
        properties: bt(n.properties) ? n.properties : {},
        ...Array.isArray(n.required) ? { required: n.required.map(String) } : {}
      }
    } : {}
  };
}
function Kd(e) {
  if (!bt(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(Vd).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function Gd(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, qd);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let Hi = [];
function $a() {
  return typeof window > "u" ? Hi : window.__ANX_PENDING_HOST_MSGS || [];
}
function Ba(e) {
  if (typeof window > "u") {
    Hi = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function Yd(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = $a();
  Ba([...t.filter((n) => n.type !== e.type), e]);
}
function Jd() {
  const e = $a();
  return Ba(e.filter((t) => t.type === "prefillComposer")), e;
}
function Xd(e) {
  Ba($a().filter((t) => t.type !== e));
}
function Wi(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = Wd(n.data);
    r && (Yd(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of Jd())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function Ey(e, t) {
  const n = Wi({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const Qd = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function Zd(e, t) {
  var a;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && Qd.has(r.contactType) ? r.contactId : ((a = e.selectedAgentId) == null ? void 0 : a.trim()) || "";
}
function eh(e, t) {
  var a;
  const n = Zd(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function th(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = eh(n, e.message.contactId);
    t = !!r, r && Wt(e.chat, r).catch((a) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: a instanceof Error ? a.message : String(a)
      });
    });
  } finally {
    Xd("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function nh(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function rh(e, t) {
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
function ah(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function sh(e, t) {
  if (t != null && t.length) {
    const n = Yc(e, t), r = new Map(n.map((a, o) => [a.contactId, o]));
    return [...e].sort(
      (a, o) => (r.get(a.id) ?? 999) - (r.get(o.id) ?? 999)
    );
  }
  return [...e].sort((n, r) => {
    const a = n.unreadCount || 0, o = r.unreadCount || 0;
    return o !== a ? o - a : n.name.localeCompare(r.name, void 0, { sensitivity: "base" });
  });
}
function Et({
  src: e,
  assetId: t,
  alt: n = "",
  className: r,
  style: a,
  fallback: o = null
}) {
  const [i, l] = N(!1), [c, d] = N(() => e ? co(e) ? null : e : null);
  return W(() => {
    if (l(!1), !e) {
      d(null);
      return;
    }
    if (!co(e)) {
      d(e);
      return;
    }
    let p = !1, f = null;
    return d(null), Cd(e, { assetId: t }).then((v) => {
      if (p) {
        URL.revokeObjectURL(v);
        return;
      }
      f = v, d(v);
    }).catch(() => {
      p || d(e);
    }), () => {
      p = !0, f && URL.revokeObjectURL(f);
    };
  }, [e, t]), !c || i ? /* @__PURE__ */ s(vt, { children: o }) : /* @__PURE__ */ s("img", { src: c, alt: n, className: r, style: a, onError: () => l(!0) });
}
function oh(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function ih({
  contact: e,
  active: t,
  highlighted: n,
  onOpen: r,
  onContext: a,
  onLongPress: o
}) {
  var d, p;
  const i = ((p = (d = e.name) == null ? void 0 : d.slice(0, 1)) == null ? void 0 : p.toUpperCase()) || "?", l = G(null), c = () => {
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
        /* @__PURE__ */ s("div", { className: "nexus-chat__avatar", children: e.avatarUrl ? /* @__PURE__ */ s(Et, { src: e.avatarUrl, alt: "", fallback: i }) : i }),
        /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: e.name }),
          /* @__PURE__ */ s("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: e.type })
        ] }),
        (e.unreadCount || 0) > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__badge", children: e.unreadCount }) : null
      ]
    }
  );
}
function lh({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: a,
  slots: o,
  onActionSheet: i
}) {
  const l = sh(t, n), c = o == null ? void 0 : o.contactRow, d = async (p) => {
    await Wt(e, p.id, p);
  };
  return /* @__PURE__ */ s("div", { className: "nexus-chat__list", role: "list", children: l.map((p) => {
    const f = p.id === r;
    return c ? /* @__PURE__ */ s("div", { role: "listitem", children: /* @__PURE__ */ s(
      c,
      {
        contact: p,
        active: f,
        onOpen: () => void d(p)
      }
    ) }, p.id) : /* @__PURE__ */ s(
      ih,
      {
        contact: p,
        active: f,
        highlighted: Ma(
          {
            virtualEmployeeId: p.virtualEmployeeId,
            agentId: p.agentId,
            contactId: p.id,
            id: p.id
          },
          a
        ),
        onOpen: () => void d(p),
        onContext: (v) => {
          v.preventDefault(), i == null || i(p.id);
        },
        onLongPress: () => i == null ? void 0 : i(p.id)
      },
      p.id
    );
  }) });
}
La.setOptions({ gfm: !0, breaks: !0 });
const ch = "nexus-chat-markdown";
function uh(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var a;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (a = n.parentNode) == null || a.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function dh(e) {
  const t = La.parse(String(e || ""), { async: !1 }), n = Di.sanitize(t, { USE_PROFILES: { html: !0 } });
  return uh(n);
}
function hh(e) {
  return e === "error" || e === "reverted";
}
function fh(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function mh(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return Xc(t);
}
function ph(e) {
  const t = e.runs, n = t.filter((i) => hh(i.status)).length, r = fh(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: a, plain: o } = Jc(t);
  if (!e.expanded) {
    const i = e.streaming, l = [...t].reverse().find((d) => d.status === "running") ?? t[t.length - 1], c = l && "tool" in l && l.tool || "a tool";
    return {
      mode: i ? "working" : "summary",
      items: a.map((d) => ({ run: d, fadeLevel: 0 })),
      hiddenCount: o.length,
      errorCount: n,
      summary: i ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: i ? null : mh(t)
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
function gh({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = Qc(e.result), [a, o] = N(Date.now()), [i, l] = N(!1), [c, d] = N(null), [p, f] = N(!1);
  if (W(() => {
    if (!r || r.wakeUp) return;
    const S = window.setInterval(() => o(Date.now()), 250);
    return () => window.clearInterval(S);
  }, [r]), W(() => {
    !r || r.wakeUp || p || !t || no(r, a) && (f(!0), h());
  }, [r, a, t, p]), !Pi(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ s("span", { children: "Check-back complete" }) });
  const v = Zc(r, a), C = eu(r, a), x = no(r, a);
  async function h() {
    if (!(!t || i)) {
      l(!0), d(null);
      try {
        await n.triggerCheckBack(t);
      } catch (S) {
        tu(S) ? d(null) : d(S instanceof Error ? S.message : String(S));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: "Check-back" }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ s("div", { children: v && !x ? nu(C / 1e3) : x ? "Due now" : "—" })
    ] }),
    t ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn",
        disabled: i,
        onClick: () => void h(),
        children: i ? "Triggering…" : "Resume now"
      }
    ) : null,
    c ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: c }) : null
  ] });
}
function yh({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, o] = N(!1), i = t ?? a, l = ru(r);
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
function bh({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = au(e.result), [a, o] = N(""), [i, l] = N(!1), [c, d] = N(!1), [p, f] = N(!1), [v, C] = N(null);
  if (!r) return null;
  const x = async () => {
    if (!(c || p)) {
      d(!0), C(null);
      try {
        const h = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: a.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!h.ok) {
          C(h.message || "Could not mark as not applicable");
          return;
        }
        f(!0), l(!1);
      } catch (h) {
        C(h instanceof Error ? h.message : String(h));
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
          onClick: () => l((h) => !h),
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
          onChange: (h) => o(h.target.value),
          onKeyDown: (h) => {
            h.key === "Enter" && x();
          }
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: c,
          onClick: () => void x(),
          children: "Send"
        }
      )
    ] }) : null,
    v ? /* @__PURE__ */ s("span", { className: "nexus-chat__error", children: v }) : null
  ] });
}
function mo(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function vh({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [o, i] = N(() => mo(a));
  W(() => {
    mo(a) && i(!0);
  }, [a]);
  const l = a === "error" || a === "mode_blocked" || a === "reverted" ? "nexus-chat__tool-row--error" : a === "needs_approval" ? "nexus-chat__tool-row--approval" : "";
  if (t && Pi(e.tool))
    return /* @__PURE__ */ u("div", { className: `nexus-chat__tool-row ${l}`.trim(), children: [
      /* @__PURE__ */ s("strong", { children: e.label || e.tool }),
      /* @__PURE__ */ u("span", { children: [
        " · ",
        a
      ] }),
      /* @__PURE__ */ s(gh, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = su(e.result), d = ou(e), p = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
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
    iu(e) ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(yh, { ...lu(e) }) }) : null,
    t ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(bh, { run: e, chat: t, conversationId: n }) }) : null,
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
      p ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: p }) : null
    ] }) : null
  ] });
}
function _h({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: a
}) {
  const [o, i] = N(!1), l = ph({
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
              vh,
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
const xh = 80, Ih = 48;
function Ch(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function kh(e, t) {
  const n = Ch(e), r = "mimeType" in e && e.mimeType || null;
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
function xr({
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
  onCancelSpeak: f,
  onToggleAutoVoice: v,
  onOpenVoiceSettings: C,
  chunkHighlight: x = !0
}) {
  const h = G(null), S = Ar(a ?? null), g = G(!0), y = G(a ?? null), b = G(null), _ = G(!1);
  if (Ri(() => {
    const A = h.current;
    if (!A) return;
    const U = y.current !== (a ?? null);
    y.current = a ?? null;
    const $ = b.current;
    if (!U && $) {
      const L = A.scrollHeight - $.height;
      L > 0 && (A.scrollTop += L), b.current = null, g.current = !1;
      return;
    }
    (U || g.current) && (A.scrollTop = A.scrollHeight, g.current = !0);
  }, [e, t, a]), W(() => {
    l || (_.current = !1);
  }, [l]), W(() => {
    if (!h.current || !t || !g.current) return;
    let U = 0;
    const $ = () => {
      h.current && g.current && (h.current.scrollTop = h.current.scrollHeight, U = requestAnimationFrame($));
    };
    return U = requestAnimationFrame($), () => cancelAnimationFrame(U);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const k = () => {
    if (!c || !i || l || _.current) return;
    const A = h.current;
    _.current = !0, b.current = A ? { count: e.length, height: A.scrollHeight } : null, c();
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: h,
      className: "nexus-chat__thread",
      role: "log",
      "aria-live": "polite",
      onScroll: () => {
        const A = h.current;
        A && (g.current = A.scrollHeight - A.scrollTop - A.clientHeight <= xh, A.scrollTop <= Ih && k());
      },
      children: [
        l ? /* @__PURE__ */ s("div", { className: "nexus-chat__load-older", style: { textAlign: "center", fontSize: 11, color: "var(--nx-chat-muted)" }, children: "Loading older messages…" }) : i && c ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__load-older nexus-chat__chip nexus-chat__chip--clickable",
            onClick: k,
            children: "Load older messages"
          }
        ) : null,
        e.map((A) => {
          var M;
          const U = A.role === "user", $ = !U && t && A === e[e.length - 1] && !((M = A.text) != null && M.trim()), L = cu(A), I = uu(A), R = A.id === d;
          return /* @__PURE__ */ u(
            "div",
            {
              "data-turn-id": A.id,
              className: `nexus-chat__turn nexus-chat__turn--${U ? "user" : "assistant"}${$ ? " nexus-chat__turn--streaming" : ""}${L ? " nexus-chat__turn--voice" : ""}${I ? " nexus-chat__turn--chat-only" : ""}${R ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": L ? "voice" : I ? "chat_only" : void 0,
              style: R ? { position: "relative" } : void 0,
              children: [
                R ? /* @__PURE__ */ u("div", { className: "nexus-chat__speaking-controls", children: [
                  /* @__PURE__ */ s("button", { type: "button", onClick: f, title: "Stop speaking", "aria-label": "Stop speaking", children: "⏹" }),
                  /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      onClick: v,
                      title: p ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-label": p ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-pressed": p ? "true" : "false",
                      children: p ? "🔊" : "🔇"
                    }
                  ),
                  C ? /* @__PURE__ */ s("button", { type: "button", onClick: C, title: "Voice settings", "aria-label": "Voice settings", children: "⚙️" }) : null
                ] }) : null,
                A.senderName || L ? /* @__PURE__ */ u("div", { style: { fontSize: 11, color: "var(--nx-chat-muted)", marginBottom: 4 }, children: [
                  L ? /* @__PURE__ */ s("span", { title: "Spoken in a call", children: "🎙 " }) : null,
                  A.senderName
                ] }) : null,
                I ? /* @__PURE__ */ s(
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
                    className: ch,
                    dangerouslySetInnerHTML: { __html: dh(A.text) }
                  }
                ) : null,
                (A.attachments || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: (A.attachments || []).map((B, D) => {
                  const T = kh(B, D);
                  return /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__chip nexus-chat__chip--clickable",
                      onClick: () => o == null ? void 0 : o(T),
                      children: T.name
                    },
                    `${A.id}-att-${D}`
                  );
                }) }) : null,
                (A.cards || []).map((B, D) => /* @__PURE__ */ u("article", { className: "nexus-chat__fallback-card", "data-nexus-card": B.kind || "card", children: [
                  B.title ? /* @__PURE__ */ s("strong", { children: B.title }) : null,
                  B.body ? /* @__PURE__ */ s("p", { children: B.body }) : null
                ] }, B.id || `${A.id}-card-${D}`)),
                /* @__PURE__ */ s(
                  _h,
                  {
                    runs: A.toolEvents || [],
                    streaming: !!(t && A === e[e.length - 1] && !U),
                    chat: r,
                    conversationId: a,
                    onOpenFile: o
                  }
                ),
                R && x && S.chunk ? /* @__PURE__ */ s("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
                  length: Math.max(S.chunk.total, S.chunk.index + 1)
                }).map((B, D) => /* @__PURE__ */ s(
                  "span",
                  {
                    className: `nexus-chat__chunk-dot${D < S.chunk.index ? " is-done" : D === S.chunk.index ? " is-playing" : " is-queued"}`
                  },
                  D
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
function zi(e, t) {
  const n = t.trim();
  return n ? e.trim() ? /\s$/.test(e) ? `${e}${n}` : `${e} ${n}` : n : e;
}
const Vi = "anx.chat.dictation", Ki = "anx.chat.listCollapsed", Nh = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function wh(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function Gi(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function po(e) {
  return e ? wh(e).some((r) => Nh.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function Sh(e) {
  const t = Ea(e || []);
  return t.find((r) => Gi(r).includes("whisper")) || t[0] || null;
}
function Ah(e) {
  var i, l;
  const t = e.models || [], n = Ea(t), r = ((i = e.prefs) == null ? void 0 : i.sttModelId) || "", a = n.find((c) => c.id === r || c.modelRef === r) || Sh(n), o = ((l = e.prefs) == null ? void 0 : l.method) || "phone";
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
    return a && ro(a) ? { method: "model", sttModel: a, note: null } : {
      method: "phone",
      sttModel: null,
      note: e.phoneAvailable ? "No speech model is on this subscription. Using the phone microphone." : "No speech model is on this subscription."
    };
  if (e.preferWorkload && a && ro(a))
    return { method: "model", sttModel: a, note: null };
  if (e.phoneAvailable) return { method: "phone", sttModel: a, note: null };
  if (a) {
    const c = Gi(a).includes("whisper");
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
function go(e) {
  try {
    const t = e.getItem(Ki);
    if (t === "1") return !0;
    if (t === "0") return !1;
  } catch {
  }
  return null;
}
function Th(e, t) {
  try {
    e.setItem(Ki, t ? "1" : "0");
  } catch {
  }
}
function Mh(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function Eh(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function yo(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function Rh(e) {
  try {
    const t = e.getItem(Vi);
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
function Ph(e, t) {
  try {
    e.setItem(Vi, JSON.stringify(t));
  } catch {
  }
}
function Lh() {
  return !1;
}
const Yi = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function Uh(e, t) {
  return ("filename" in e && typeof e.filename == "string" ? e.filename.trim() : "") || `Attachment ${t + 1}`;
}
function bo(e, t) {
  var o;
  const n = t == null ? void 0 : t.trim();
  if (!n) return null;
  const r = e.find((i) => i.id === n);
  if (!r || r.type !== "agent" && r.type !== "asset_agent") return null;
  const a = (r.agentId || r.id).trim();
  return a ? { agentId: a, virtualEmployeeId: ((o = r.virtualEmployeeId) == null ? void 0 : o.trim()) || null } : null;
}
function $h(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && Yi.has(n.status)))
      return n;
  }
  return null;
}
function Bh(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function Dh(e, t) {
  var l, c, d, p, f, v, C;
  const n = $h(e), r = !!(t != null && t.callSid && t.status && !Yi.has(t.status)), a = n == null ? void 0 : n.dialIn, o = ((l = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : l.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, i = ((d = a == null ? void 0 : a.accessCode) == null ? void 0 : d.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((p = n == null ? void 0 : n.toMasked) == null ? void 0 : p.trim()) || null,
    dialIn: o || i ? { phone: o, accessCode: i } : null,
    error: n ? ((f = n.errorMessage) == null ? void 0 : f.trim()) || ((v = t == null ? void 0 : t.errorMessage) == null ? void 0 : v.trim()) || null : ((C = t == null ? void 0 : t.errorMessage) == null ? void 0 : C.trim()) || Bh(e)
  };
}
function Tr() {
  return window;
}
function ba() {
  if (typeof window > "u") return !1;
  const e = Tr();
  return !!(e.SpeechRecognition || e.webkitSpeechRecognition);
}
function Ji() {
  var e;
  return typeof window > "u" ? !1 : typeof ((e = Tr().ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
function Mr(e) {
  var n;
  const t = (n = Tr().ReactNativeWebView) == null ? void 0 : n.postMessage;
  t && t(JSON.stringify(e));
}
function Xi(e) {
  if (typeof e == "string")
    try {
      const t = JSON.parse(e);
      return t && typeof t == "object" ? t : null;
    } catch {
      return null;
    }
  return e && typeof e == "object" ? e : null;
}
function Oh(e = 1500) {
  return ba() ? Promise.resolve(!0) : Ji() ? new Promise((t) => {
    let n = !1;
    const r = (i) => {
      n || (n = !0, window.removeEventListener("message", a), clearTimeout(o), t(i));
    }, a = (i) => {
      const l = Xi(i.data);
      (l == null ? void 0 : l.type) === "speechAvailability" && r(l.available === !0);
    }, o = setTimeout(() => r(!1), e);
    window.addEventListener("message", a), Mr({ type: "speechProbe" });
  }) : Promise.resolve(!1);
}
function Fh(e) {
  const t = Tr(), n = t.SpeechRecognition || t.webkitSpeechRecognition;
  if (!n) throw new Error("Speech recognition is not available on this device.");
  const r = new n();
  r.lang = e || "en-US", r.continuous = !0, r.interimResults = !0;
  let a = "", o = null;
  return r.onresult = (i) => {
    var d, p;
    const l = [], c = i.results;
    if (c) {
      for (let f = 0; f < c.length; f++) {
        const v = (p = (d = c[f]) == null ? void 0 : d[0]) == null ? void 0 : p.transcript;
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
function jh(e) {
  return new Promise((t, n) => {
    let r = !1;
    const a = (l, c) => {
      r || (r = !0, window.removeEventListener("message", o), clearTimeout(i), l ? n(l) : t(c));
    }, o = (l) => {
      const c = Xi(l.data);
      if (!(!c || c.type !== "speechResult" || c.requestId !== e)) {
        if (typeof c.error == "string" && c.error) {
          a(new Error(c.error), "");
          return;
        }
        a(null, typeof c.text == "string" ? c.text : "");
      }
    }, i = setTimeout(() => a(new Error("Speech recognition timed out."), ""), 2e4);
    window.addEventListener("message", o), Mr({ type: "speechStart", requestId: e });
  });
}
function qh(e) {
  Mr({ type: "speechStop", requestId: e });
}
function vo(e) {
  Mr({ type: "speechCancel", requestId: e });
}
function Hh() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function Wh(e) {
  const t = e.now ?? (() => Date.now()), { recorder: n, releaseStream: r, mimeType: a } = e, o = [], i = t();
  let l = () => {
  }, c = () => {
  };
  const d = new Promise((x, h) => {
    l = x, c = h;
  });
  let p = !1, f = !1;
  const v = (x) => {
    p || (p = !0, r(), x ? c(x) : l(new Blob(o, { type: n.mimeType || a })));
  };
  n.ondataavailable = (x) => {
    x.data.size && o.push(x.data), e.onChunk && x.data.size && x.data.arrayBuffer().then((h) => {
      var S;
      return (S = e.onChunk) == null ? void 0 : S.call(e, h);
    }).catch(() => {
    });
  }, n.onerror = () => v(new Error("Recording failed.")), n.onstop = () => v();
  const C = () => {
    if (!(f || p))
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
    stop: () => (C(), d),
    cancel: C,
    elapsedMs: () => Math.max(0, t() - i)
  };
}
async function zh(e) {
  var o;
  if (typeof navigator > "u" || !((o = navigator.mediaDevices) != null && o.getUserMedia))
    throw new Mt("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new Mt("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (i) {
    throw new Mt(du(i));
  }
  const n = Hh(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), a = Wh({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((i) => i.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), a;
}
async function Vh(e, t) {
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
function ft(e, t) {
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
function Kh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ft(t, e), children: /* @__PURE__ */ s("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function Qi({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ s("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ s("path", { d: "M12 18v3.5" })
  ] });
}
function Zi({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ft(t, e), children: /* @__PURE__ */ s("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function va({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ s("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ s("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function el({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ s("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function _o({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M12 20V4" }),
    /* @__PURE__ */ s("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function Gh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ft(t, e), children: /* @__PURE__ */ s("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function Yh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ft(t, e), children: /* @__PURE__ */ s("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function Jh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ft(t, e), children: /* @__PURE__ */ s("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function Xh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...ft(t, e), children: /* @__PURE__ */ s("path", { d: "M12 5v14M5 12h14" }) });
}
function Qh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ s("path", { d: "m16 16 4 4" })
  ] });
}
function Zh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...ft(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function ef({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...ft(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "3", y: "4.5", width: "18", height: "4.5", rx: "1.2" }),
    /* @__PURE__ */ s("path", { d: "M5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18.5V9" }),
    /* @__PURE__ */ s("path", { d: "M10 13h4" })
  ] });
}
const xo = ["low", "high", "xhigh"];
function tl(e) {
  if (!(e != null && e.length)) return [...xo];
  const t = xo.filter((n) => e.includes(n));
  return t.length ? [...t] : [...e];
}
function yr(e) {
  return e === "xhigh" ? "xHigh" : e === "none" ? "None" : e.charAt(0).toUpperCase() + e.slice(1);
}
function nl(e, t) {
  const n = tl(t);
  return e && n.includes(e) ? e : n[n.length - 1];
}
function tf(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function nf(e) {
  return e !== "off";
}
function rf(e) {
  return e === "clear_queue";
}
const ta = {
  speaking: !1,
  text: null,
  turnId: null,
  agentId: null,
  audioUrl: null,
  chunk: null
};
function af(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function sf(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let a = { ...ta }, o = !1, i = !1;
  const l = (x) => x ?? "__default__", c = (x) => {
    const h = { ...a, ...x };
    h.speaking === a.speaking && h.text === a.text && h.turnId === a.turnId && h.agentId === a.agentId && h.audioUrl === a.audioUrl && af(h.chunk, a.chunk) || (a = h, r.forEach((S) => {
      try {
        S(a);
      } catch {
      }
    }));
  };
  function d(x) {
    const h = l(x);
    let S = t.get(h);
    return S || (S = e.createController(x), t.set(h, S)), S;
  }
  function p(x, h) {
    return x.chunk ? { ...x.chunk, status: h } : null;
  }
  async function f() {
    var x, h;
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
            const g = d(S.agentId);
            if (S.prepared && typeof g.playPrepared == "function") {
              const y = await S.prepared;
              y ? (c({ audioUrl: y.audioUrl }), await g.playPrepared(y.audioUrl)) : (await g.speak(S.text, { forceRecreate: !0 }), c({ audioUrl: ((x = g.getState) == null ? void 0 : x.call(g).audioUrl) ?? null }));
            } else
              await g.speak(S.text, { forceRecreate: !0 }), c({ audioUrl: ((h = g.getState) == null ? void 0 : h.call(g).audioUrl) ?? null });
          } catch (g) {
            console.warn("[chat] auto-speak chunk failed", g);
          }
          S.chunk && c({ chunk: p(S, "done") });
        }
      } finally {
        o = !1, n.length === 0 && c({ ...ta });
      }
    }
  }
  const v = () => {
    for (const x of t.values())
      try {
        x.cancel();
      } catch {
      }
  }, C = () => {
    var x;
    for (const h of n)
      try {
        (x = h.prepareAbort) == null || x.abort();
      } catch {
      }
  };
  return {
    speak(x, h, S = null, g = null) {
      var A;
      const y = String(x || "").trim();
      if (!y) return;
      i = !1;
      const b = l(h);
      if (!(!!S && n.some((U) => l(U.agentId) === b && U.turnId === S))) {
        for (let U = n.length - 1; U >= 0; U -= 1)
          if (l(n[U].agentId) === b) {
            try {
              (A = n[U].prepareAbort) == null || A.abort();
            } catch {
            }
            n.splice(U, 1);
          }
      }
      const k = { text: y, agentId: h, turnId: S, chunk: g };
      if (e.parallel !== !1) {
        const U = d(h);
        if (typeof U.prepare == "function") {
          const $ = typeof AbortController < "u" ? new AbortController() : void 0;
          k.prepareAbort = $, k.prepared = U.prepare(y, { signal: $ == null ? void 0 : $.signal }).catch(() => null);
        }
      }
      n.push(k), f();
    },
    interrupt() {
      var h;
      const x = tf(((h = e.getInterruptPolicy) == null ? void 0 : h.call(e)) ?? "skip_current");
      nf(x) && (v(), rf(x) && (C(), n.length = 0));
    },
    cancel() {
      i = !0, C(), n.length = 0, v(), c({ ...ta });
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
    subscribe(x) {
      return r.add(x), x(a), () => {
        r.delete(x);
      };
    }
  };
}
const rl = "anx-chat-auto-voice";
function Ry(e = !1) {
  try {
    const t = localStorage.getItem(rl);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function Py(e) {
  try {
    localStorage.setItem(rl, e ? "1" : "0");
  } catch {
  }
}
function al(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function of(e) {
  const t = e.trim();
  let n = 5381;
  for (let r = 0; r < t.length; r += 1)
    n = (n << 5) + n + t.charCodeAt(r) | 0;
  return `${t.length}:${n}`;
}
function sl(e) {
  const {
    conversationId: t,
    agentId: n,
    createController: r,
    getInterruptPolicy: a,
    turns: o,
    streaming: i,
    autoVoice: l,
    enabled: c = !0,
    chunkingConfig: d = hu,
    idleTimeoutMs: p = 15 * 60 * 1e3,
    store: f = Ct
  } = e, v = G(r);
  v.current = r;
  const C = G(a);
  C.current = a;
  const x = G(n);
  x.current = n;
  const h = G(t);
  h.current = t;
  const S = G(d);
  S.current = d;
  const g = G(null);
  g.current === null && (g.current = sf({
    createController: (R) => v.current(R),
    getInterruptPolicy: () => {
      var R;
      return ((R = C.current) == null ? void 0 : R.call(C)) ?? "skip_current";
    },
    parallel: S.current.parallel
  }));
  const y = g.current, [b, _] = N(() => y.getState());
  W(() => y.subscribe((M) => {
    _(M);
    const B = h.current;
    B && (M.speaking && M.text ? f.speakingStart(B, M.turnId ?? "", M.text, {
      agentId: M.agentId,
      source: "auto",
      chunk: M.chunk,
      audioUrl: M.audioUrl
    }) : f.speakingEnd(B, { source: "auto" }), M.chunk && f.chunkProgress(B, M.chunk, M.audioUrl));
  }), [y, f]), W(() => t ? f.subscribe((M) => {
    if (M.conversationId === t) {
      if (M.type === "cancel-speech") {
        y.cancel();
        return;
      }
      M.type === "auto-voice-toggle" && !M.enabled && y.cancel();
    }
  }) : void 0, [t, y, f]), W(() => {
    l || y.cancel();
  }, [l, y]);
  const k = G(/* @__PURE__ */ new Map()), A = G(/* @__PURE__ */ new Map());
  W(() => {
    var ie;
    if (!l || !c) return;
    const R = o[o.length - 1];
    if (!R || R.role !== "assistant" || !((ie = R.text) != null && ie.trim())) return;
    const M = R.text.trim(), B = al(R), D = h.current, T = of(M);
    if (!i && D && f.isSpoken(D, T)) return;
    const O = o.lastIndexOf(R), J = [...o.slice(0, O)].reverse().find((ce) => ce.role === "user");
    if (D && J && !f.isLocalUserTurn(D, fu(J.text || ""))) {
      f.markSpoken(D, T);
      return;
    }
    if (D && f.isStandby(p)) {
      f.markSpoken(D, T);
      return;
    }
    let V = k.current.get(B) ?? 0;
    const me = mu(M, S.current).length;
    let X = A.current.get(B) ?? 0;
    for (; ; ) {
      const ce = pu(M, V, i, S.current);
      if (!ce) break;
      V = ce.to, k.current.set(B, V);
      const ge = X;
      if (X += 1, A.current.set(B, X), ce.skip) {
        D && f.chunkProgress(D, {
          index: ge,
          total: me,
          from: ce.from,
          to: ce.to,
          status: "done"
        });
        continue;
      }
      y.speak(ce.text, x.current, R.id ?? null, {
        index: ge,
        total: me,
        from: ce.from,
        to: ce.to
      });
    }
    !i && V >= M.length && D && f.markSpoken(D, T);
  }, [l, c, i, o, y, f, p]);
  const [U, $] = N(() => l && f.isStandby(p));
  W(() => {
    var T;
    const R = () => $(l && f.isStandby(p));
    R();
    const M = f.getLastLocalActivityAt();
    if (M == null) return;
    const B = Math.max(0, M + p - Date.now()), D = setTimeout(R, B + 1e3);
    return (T = D.unref) == null || T.call(D), () => clearTimeout(D);
  }, [f, p, o, i, l]);
  const L = se(() => {
    y.cancel();
  }, [y]), I = se(() => {
    y.interrupt();
  }, [y]);
  return {
    queue: y,
    speaking: b.speaking,
    speakingText: b.text,
    speakingTurnId: b.turnId,
    cancel: L,
    interrupt: I,
    standby: U
  };
}
const lf = "Hi, this is how I sound.";
function dr(e) {
  return e instanceof Error ? e.message : String(e ?? "");
}
function ol({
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
  const [f, v] = N(null), [C, x] = N([]), [h, S] = N([]), [g, y] = N(!1), [b, _] = N(null), [k, A] = N(""), [U, $] = N(""), [L, I] = N(!1), [R, M] = N(!1), [B, D] = N(null), [T, O] = N(null), J = G(null), V = se(() => {
    const z = J.current;
    if (z) {
      try {
        z.pause(), z.src = "";
      } catch {
      }
      J.current = null;
    }
  }, []);
  W(() => {
    if (!e) return;
    let z = !1;
    return y(!0), _(null), D(null), O(null), (async () => {
      try {
        const [ue, ve] = await Promise.all([
          r ? gu(n, { agentId: r, virtualAgentId: a }).catch(() => null) : Promise.resolve(null),
          Li(n, "tts").catch(() => [])
        ]);
        if (z) return;
        v(ue), x(ve), A((ue == null ? void 0 : ue.ttsModelId) ?? ""), $((ue == null ? void 0 : ue.ttsVoicePreset) ?? "");
      } catch (ue) {
        z || _(dr(ue) || "Could not load voice settings.");
      } finally {
        z || y(!1);
      }
    })(), () => {
      z = !0;
    };
  }, [e, n, r, a]), W(() => {
    if (!e) return;
    const z = k || (f == null ? void 0 : f.effectiveTtsModelId) || i || "";
    if (!n || !z) {
      S([]);
      return;
    }
    let ue = !1;
    return yu(n, { modelId: z }).then((ve) => {
      ue || S(ve.voices);
    }).catch(() => {
      ue || S([]);
    }), () => {
      ue = !0;
    };
  }, [e, n, k, f == null ? void 0 : f.effectiveTtsModelId, i]), W(() => V, [V, k]);
  const me = (f == null ? void 0 : f.canAdjust) !== !1 && !!r, X = !!(f != null && f.ttsModelId), ie = fe(
    () => {
      var z;
      return k || (f == null ? void 0 : f.effectiveTtsModelId) || i || ((z = C.find((ue) => ue.runnable !== !1)) == null ? void 0 : z.id) || "";
    },
    [k, f == null ? void 0 : f.effectiveTtsModelId, i, C]
  ), ce = fe(
    () => U || (k ? "" : f == null ? void 0 : f.effectiveVoicePreset) || (k ? "" : l) || "",
    [U, k, f == null ? void 0 : f.effectiveVoicePreset, l]
  ), ge = fe(() => {
    const z = h.map((ve) => ({ id: ve.id, title: ve.title || ve.id })), ue = U.trim();
    return ue && !z.some((ve) => ve.id === ue) && z.unshift({ id: ue, title: `${ue} (custom)` }), z;
  }, [h, U]), K = se(async () => {
    if (!(!n || !r)) {
      I(!0), D(null), O(null);
      try {
        const z = k ? await bu(n, {
          agentId: r,
          ttsModelId: k,
          ttsVoicePreset: U.trim() || null,
          virtualAgentId: a
        }) : await ao(n, { agentId: r, virtualAgentId: a });
        v(z), A((z == null ? void 0 : z.ttsModelId) ?? ""), $((z == null ? void 0 : z.ttsVoicePreset) ?? ""), O(k ? "Voice saved." : "Reset to the agent default."), p == null || p();
      } catch (z) {
        D(dr(z) || "Could not save voice settings.");
      } finally {
        I(!1);
      }
    }
  }, [n, r, a, k, U, p]), ae = se(async () => {
    if (!(!n || !r)) {
      I(!0), D(null), O(null);
      try {
        const z = await ao(n, { agentId: r, virtualAgentId: a });
        v(z), A(""), $(""), O("Reset to the agent default."), p == null || p();
      } catch (z) {
        D(dr(z) || "Could not reset voice settings.");
      } finally {
        I(!1);
      }
    }
  }, [n, r, a, p]), Y = se(async () => {
    if (!(!n || !ie)) {
      V(), M(!0), D(null), O(null);
      try {
        const z = await vu(
          n,
          {
            model: ie,
            text: lf,
            voice: ce || void 0,
            voiceSampleRef: k ? void 0 : c ?? void 0,
            voiceSampleTranscript: k ? void 0 : d ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!z.ok) {
          D(z.errorMessage || "The voice test failed.");
          return;
        }
        J.current = await _u(z.audioUrl);
      } catch (z) {
        D(dr(z) || "The voice test failed.");
      } finally {
        M(!1);
      }
    }
  }, [
    n,
    ie,
    ce,
    k,
    c,
    d,
    V
  ]);
  if (!e) return null;
  const ke = C.find((z) => z.id === ie) ?? null, Ee = (ke == null ? void 0 : ke.displayName) || ie || "—";
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__context-panel nexus-chat__tts-dialog",
      role: "dialog",
      "aria-label": "Voice settings",
      onClick: (z) => z.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ s("strong", { children: o ? `Voice · ${o}` : "Voice settings" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: t, "aria-label": "Close", children: "×" })
        ] }),
        g ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading voice settings…" }) : null,
        b ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: b }) : null,
        g ? null : /* @__PURE__ */ u(vt, { children: [
          /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: X ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              Ee,
              ce ? ` · ${ce}` : ""
            ] }),
            !X && (f != null && f.effectiveTtsModelId) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
            !(f != null && f.effectiveTtsModelId) && !i ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "No model pinned; the subscription's first TTS model is used." }) : null
          ] }),
          me ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Override for this agent" }),
            /* @__PURE__ */ u("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ s("span", { children: "Model" }),
              /* @__PURE__ */ u(
                "select",
                {
                  className: "nexus-chat__select",
                  value: k,
                  disabled: L || !n,
                  onChange: (z) => {
                    A(z.target.value), $("");
                  },
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Use agent default" }),
                    C.map((z) => /* @__PURE__ */ s("option", { value: z.id, children: z.displayName || z.id }, z.id))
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
                  value: U,
                  disabled: L || !n || !ie,
                  onChange: (z) => $(z.target.value),
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Model default" }),
                    ge.map((z) => /* @__PURE__ */ s("option", { value: z.id, children: z.title }, z.id))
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
                  disabled: L || !n,
                  onClick: () => void K(),
                  children: L ? "Saving…" : "Save"
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: L || !n || !X,
                  onClick: () => void ae(),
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
              disabled: R || !n || !ie,
              onClick: () => void Y(),
              children: R ? "Testing…" : "Test voice"
            }
          ) }),
          B ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: B }) : null,
          T ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: T }) : null
        ] })
      ]
    }
  ) });
}
function Io(e) {
  return e instanceof Error ? e.message : e == null ? "" : String(e);
}
function Co({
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
  onFlushQueue: f,
  onCancelQueue: v,
  onQueued: C,
  onNexusReply: x,
  onTransportFailure: h,
  modelOverride: S,
  reasoningEffort: g = null,
  reasoningLevels: y = null,
  onReasoningEffort: b,
  autoVoice: _ = !1,
  onToggleAutoVoice: k,
  autoSpeak: A = !0,
  ttsEnabled: U = !0,
  idleTimeoutMs: $,
  speakFallback: L = null,
  chunkingConfig: I,
  voiceInterruptPolicy: R = "skip_current",
  textScaleDelta: M = 0,
  onTextScaleDelta: B,
  dictationEnabled: D = !0,
  dictationMethod: T = "phone",
  sttModelId: O = null,
  sttLive: J = !1,
  grantMissing: V = !1,
  dictationNote: me = null,
  commandClient: X,
  onOpenFile: ie,
  callsEnabled: ce = !0,
  onRegisterDraftSetter: ge
}) {
  var St, pt, At;
  const [K, ae] = N(""), [Y, ke] = N([]), [Ee, z] = N(null), [ue, ve] = N(null), [He, Ke] = N("idle"), Te = G(null), Rt = G(null), an = G(null), Nt = G({
    agentId: null,
    virtualEmployeeId: null
  }), Vt = G(R);
  Vt.current = R;
  const tt = G(null), je = G(null), Pt = G(null);
  W(() => {
    if (ge)
      return ge((P) => {
        ae((Q) => zi(Q, P));
      }), () => ge(null);
  }, [ge]), W(() => {
    const P = an.current;
    P && (P.style.height = "auto", P.style.height = `${Math.min(P.scrollHeight, 160)}px`);
  }, [K]);
  const _t = fe(() => {
    if (Ee == null) return [];
    const P = Ee.toLowerCase();
    return t.filter((Q) => Q.name.toLowerCase().includes(P)).slice(0, 8);
  }, [t, Ee]), Lt = (P) => {
    const Q = P.match(/@([^\s@[]*)$/);
    z(Q ? Q[1] : null);
  }, Oe = se(async (P = !1) => {
    var rt;
    const Q = K.trim();
    if (!Q && !Y.length) return;
    const pe = xu(Q).cleanText || Q, be = (Be, Je, Ye) => {
      i.enqueue({
        threadKey: l,
        text: pe,
        attachmentRefs: Y,
        modelOverride: S || void 0,
        reasoningEffort: g,
        localTurnId: Ye,
        hold: Be,
        ...Je ? { lastError: Je } : {}
      }) && (Ye && e.discardLocalUnsentTurns([Ye]), ae(""), ke([]), C == null || C());
    };
    if (a && !P) {
      be("streaming");
      return;
    }
    let $e;
    try {
      _ && ((rt = tt.current) == null || rt.interrupt()), $e = await e.sendMessage(pe, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: Y.length ? Y : void 0,
        ...S ? { modelOverride: S } : {},
        ...g ? { reasoningEffort: g } : {},
        ...p ? { bypassFallback: !0 } : {},
        ..._ ? { voiceMode: !0 } : {},
        ...P ? { deliveryMode: "steer" } : {}
      });
    } catch (Be) {
      $e = { ok: !1, code: "exception", message: Be instanceof Error ? Be.message : "Nexus could not be reached. Try again shortly." };
    }
    if ($e.ok) {
      ae(""), ke([]), $e.transport !== "fallback" && (x == null || x());
      return;
    }
    if (!Iu({ code: $e.code, message: $e.message })) return;
    const Fe = $e.localTurnId || Cu(e.getState().turns);
    be("unreachable", $e.message, Fe), h == null || h();
  }, [
    p,
    e,
    r,
    n,
    S,
    x,
    C,
    h,
    Y,
    g,
    i,
    a,
    K,
    l
  ]), Re = async (P) => {
    if (!(P != null && P.length)) return;
    ve(null);
    const Q = Au("conversation", {
      conversationId: n || void 0
    }), Z = [];
    for (const pe of Array.from(P))
      try {
        const be = await e.uploadAttachment(pe, Q);
        be != null && be.descriptor && Z.push(be.descriptor);
      } catch (be) {
        ve(be instanceof Error ? be.message : String(be));
      }
    ke((pe) => [...pe, ...Z]), Te.current && (Te.current.value = "");
  }, Kt = (P) => {
    const Q = `@[${P.name}](${P.id}) `;
    ae((Z) => Z.replace(/@([^\s@[]*)$/, Q)), z(null);
  }, it = se((P) => {
    const Q = P.trim();
    Q && ae((Z) => Z ? `${Z} ${Q}` : Q);
  }, []), Ge = se(async () => {
    if (!je.current) {
      if (V) {
        ve("Sign in with Nexus to chat.");
        return;
      }
      Pt.current = null, ve(null), Ke("recording");
      try {
        if (T === "phone" && (ba() || Ji()))
          if (ba()) {
            const Q = Fh(typeof navigator < "u" ? navigator.language : "en-US");
            je.current = {
              cancel: () => Q.abort(),
              finish: async (Z) => {
                if (!Z) {
                  Q.abort();
                  return;
                }
                const pe = Q.stop();
                it(pe);
                const be = Qr({
                  liveText: pe,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: Q.error()
                });
                if (be.action === "fail") throw new Mt(be.code);
              }
            };
          } else {
            const Q = `stt_${Date.now()}`, Z = jh(Q);
            Z.catch((pe) => {
              console.warn("anx.chat.dictation native speech ended", pe);
            }), je.current = {
              cancel: () => vo(Q),
              finish: async (pe) => {
                if (!pe) {
                  vo(Q);
                  return;
                }
                qh(Q);
                const be = await Z;
                it(be);
                const $e = Qr({
                  liveText: be,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1
                });
                if ($e.action === "fail") throw new Mt($e.code);
              }
            };
          }
        else {
          if (T === "phone")
            throw new Mt("speech-unavailable", { message: me });
          {
            let Q = "", Z = null;
            if (J && X && O && T !== "direct") {
              const be = await ku(X, { modelId: O }), $e = Array.isArray(be.endpoints) ? be.endpoints[0] : null;
              be.token && $e && (Z = Nu({
                wsUrl: $e,
                token: be.token,
                modelId: be.modelId || O,
                onPartial: (Fe) => {
                  Q = Fe;
                },
                onFinal: (Fe) => {
                  Q = `${Q} ${Fe}`.trim();
                }
              }));
            }
            const pe = await zh({
              onChunk: Z ? (be) => Z == null ? void 0 : Z.send(be) : void 0
            });
            je.current = {
              cancel: () => {
                pe.cancel(), Z == null || Z.close();
              },
              finish: async (be) => {
                var Je;
                if (!be) {
                  pe.cancel(), Z == null || Z.close();
                  return;
                }
                const $e = pe.elapsedMs(), Fe = await pe.stop();
                Z == null || Z.close();
                const rt = Qr({
                  liveText: Q,
                  blobBytes: Fe.size,
                  captureMs: $e,
                  rail: T === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(X && O)
                });
                if (rt.action === "fail")
                  throw new Mt(
                    rt.code,
                    rt.code === "no-speech-model" ? { message: me } : {}
                  );
                if (rt.action === "insert") {
                  it(rt.text);
                  return;
                }
                if (rt.action === "send-audio") {
                  const Ye = await Vh(Fe, "voice-message.webm"), Xe = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [Ye],
                    ...S ? { modelOverride: S } : {},
                    ...g ? { reasoningEffort: g } : {},
                    bypassFallback: !0
                  });
                  if (!Xe.ok) throw new Error(Xe.message || "Could not send the recording.");
                  return;
                }
                Ke("working");
                let Be;
                try {
                  Be = await wu(X, {
                    modelId: O,
                    audioBlob: Fe
                  });
                } catch (Ye) {
                  const Xe = Io(Ye);
                  throw console.warn("anx.chat.dictation transcribe failed", Xe), new Mt(Su(Ye));
                }
                if (!((Je = Be.text) != null && Je.trim())) throw new Mt("no-transcript");
                it(Be.text);
              }
            };
          }
        }
        const P = Pt.current;
        if (P && je.current) {
          const Q = je.current;
          je.current = null, await Q.finish(P === "commit"), Ke("idle");
        }
      } catch (P) {
        je.current = null, Ke("idle");
        const Q = Io(P) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", Q), ve(Q);
      }
    }
  }, [
    it,
    e,
    X,
    r,
    n,
    T,
    me,
    V,
    S,
    g,
    J,
    O
  ]), Ne = se(async (P) => {
    const Q = je.current;
    if (je.current = null, !Q) {
      Pt.current = P ? "commit" : "cancel", Ke("idle");
      return;
    }
    Ke(P ? "working" : "idle");
    try {
      await Q.finish(P);
    } catch (Z) {
      const pe = Z instanceof Error ? Z.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", pe), ve(pe);
    } finally {
      Ke("idle");
    }
  }, []), Gt = (P) => {
    if (P.button === 0) {
      P.preventDefault();
      try {
        P.currentTarget.setPointerCapture(P.pointerId);
      } catch {
      }
      Ge();
    }
  }, Ue = (P) => {
    if (He !== "recording" && He !== "cancel") return;
    const Q = P.currentTarget.getBoundingClientRect(), Z = yo(Q, P.clientX, P.clientY);
    Ke(Z ? "cancel" : "recording");
  }, he = (P) => {
    const Q = P.currentTarget.getBoundingClientRect(), Z = yo(Q, P.clientX, P.clientY);
    Ne(Eh({ leftTarget: Z }) === "commit");
  }, nt = qi(e), [Ut, q] = N(!1), [ne, wt] = N(!1), Ce = Dh(nt.calls, e.getVoiceSurface()), Me = bo(t, r);
  Nt.current = {
    agentId: (Me == null ? void 0 : Me.agentId) ?? r ?? null,
    virtualEmployeeId: (Me == null ? void 0 : Me.virtualEmployeeId) ?? null
  };
  const $t = G(L);
  $t.current = L;
  const qe = sl({
    conversationId: n ?? null,
    agentId: (Me == null ? void 0 : Me.agentId) ?? r ?? null,
    createController: (P) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const Q = Nt.current, Z = $t.current;
      return e.createSpeakTurn({
        agentId: P,
        virtualAgentId: (Q == null ? void 0 : Q.virtualEmployeeId) ?? null,
        fallbackModelId: (Z == null ? void 0 : Z.modelId) ?? null,
        fallbackVoiceId: (Z == null ? void 0 : Z.voiceId) ?? null,
        fallbackVoiceSampleRef: (Z == null ? void 0 : Z.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (Z == null ? void 0 : Z.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => Vt.current,
    turns: nt.turns,
    streaming: !!a,
    autoVoice: _,
    enabled: A,
    idleTimeoutMs: $,
    chunkingConfig: I
  });
  tt.current = qe;
  const de = se(
    async (P) => {
      if (q(!1), !ce) return;
      const Q = bo(t, r);
      if (!Q) {
        const Z = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), ve(Z);
        return;
      }
      ve(null);
      try {
        P === "browser" ? await e.startBrowserCall({
          agentId: Q.agentId,
          conversationId: n || void 0,
          virtualAgentId: Q.virtualEmployeeId
        }) : P === "phone" ? await e.createOutboundCall({
          agentId: Q.agentId,
          conversationId: n || void 0,
          virtualAgentId: Q.virtualEmployeeId
        }) : await e.prepareInboundCall(Q.agentId);
      } catch (Z) {
        const pe = Z instanceof Error ? Z.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: P, message: pe }), ve(pe);
      }
    },
    [ce, e, r, t, n]
  ), H = se(async () => {
    q(!1);
    const P = Ce.agentId, Q = Ce.callSid;
    if (!(!P || !Q)) {
      ve(null);
      try {
        await e.endCall({ agentId: P, callSid: Q });
      } catch (Z) {
        const pe = Z instanceof Error ? Z.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: pe }), ve(pe);
      }
    }
  }, [Ce.agentId, Ce.callSid, e]), xt = {
    attachments: {
      pending: Y.map((P, Q) => ({ name: Uh(P, Q) })),
      pick: () => {
        var P;
        return (P = Te.current) == null ? void 0 : P.click();
      },
      remove: (P) => ke((Q) => Q.filter((Z, pe) => pe !== P))
    },
    dictation: {
      phase: He,
      note: me,
      onPointerDown: Gt,
      onPointerMove: Ue,
      onPointerUp: he,
      onPointerCancel: () => void Ne(!1)
    },
    call: {
      supported: !!(ce && Me),
      active: Ce.active,
      status: Ce.status,
      toMasked: Ce.toMasked,
      dialIn: Ce.dialIn,
      start: de,
      end: H
    },
    error: ue || Ce.error
  }, lt = d > 0 ? /* @__PURE__ */ u("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ s("span", { children: c || `${d} queued message${d > 1 ? "s" : ""}` }),
    /* @__PURE__ */ u("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => f == null ? void 0 : f(), children: "Retry" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => v == null ? void 0 : v(), children: "Cancel" })
    ] })
  ] }) : null, ut = /* @__PURE__ */ s(
    "input",
    {
      ref: Te,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (P) => void Re(P.target.files)
    }
  );
  if (o != null && o.composer) {
    const P = o.composer;
    return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
      lt,
      /* @__PURE__ */ s(
        P,
        {
          chat: e,
          text: K,
          setText: ae,
          send: Oe,
          streaming: a,
          controls: xt
        }
      ),
      ut
    ] });
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
    lt,
    Y.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: Y.map((P, Q) => {
      const Z = P.filename || "attachment", pe = P.kind === "entity" ? P.previewUrl || P.url || P.downloadUrl || null : P.kind === "inline" ? `data:${P.mimeType};base64,${P.dataBase64}` : null;
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => ie == null ? void 0 : ie({
            id: P.kind === "entity" ? P.ref : `pending-${Q}`,
            name: Z,
            mimeType: "mimeType" in P ? P.mimeType : null,
            url: pe
          }),
          children: Z
        },
        Q
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__composer-wrap", children: [
      _t.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__mention-menu", role: "listbox", children: _t.map((P) => /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: "nexus-chat__mention-item",
          onClick: () => Kt(P),
          children: [
            "@",
            P.name
          ]
        },
        P.id
      )) }) : null,
      He === "recording" || He === "cancel" ? /* @__PURE__ */ s("div", { className: "nexus-chat__record", role: "status", children: He === "cancel" ? "Release to cancel" : "Recording… release to insert, slide off to cancel" }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat__composer-box", children: [
        /* @__PURE__ */ s(
          "textarea",
          {
            ref: an,
            className: "nexus-chat__input",
            value: K,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (P) => {
              ae(P.target.value), Lt(P.target.value);
            },
            onKeyDown: (P) => {
              P.key === "Enter" && !P.shiftKey && (P.preventDefault(), Oe(P.metaKey || P.ctrlKey));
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
                  var P;
                  return (P = Te.current) == null ? void 0 : P.click();
                },
                "aria-label": "Attach files",
                title: "Attach files",
                children: /* @__PURE__ */ s(Kh, {})
              }
            ),
            D ? /* @__PURE__ */ s(
              "button",
              {
                ref: Rt,
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__hold${He === "recording" ? " nexus-chat__hold--recording" : ""}${He === "cancel" ? " nexus-chat__hold--cancel" : ""}`,
                "aria-label": "Hold to talk",
                title: He === "recording" ? "Recording… release to insert" : "Hold to talk",
                disabled: He === "working",
                onPointerDown: Gt,
                onPointerMove: Ue,
                onPointerUp: he,
                onPointerCancel: () => void Ne(!1),
                onContextMenu: (P) => P.preventDefault(),
                children: /* @__PURE__ */ s(Qi, {})
              }
            ) : null,
            ce ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${Ce.active ? " is-on" : ""}`,
                "aria-label": Ce.active ? "End call" : "Call",
                title: Ce.active ? "End call" : "Call",
                "aria-expanded": Ut,
                disabled: !xt.call.supported && !Ce.active,
                onClick: () => {
                  if (Ce.active) {
                    H();
                    return;
                  }
                  q((P) => !P);
                },
                children: /* @__PURE__ */ s(Zi, {})
              }
            ) : null,
            U ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${_ ? " is-on" : ""}${qe.speaking ? " is-speaking" : ""}${_ && qe.standby ? " is-standby" : ""}`,
                "aria-pressed": _ ? "true" : "false",
                "aria-label": `Auto voice: ${_ ? "on" : "off"}`,
                title: _ ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  _ && qe.cancel(), k == null || k();
                },
                children: [
                  /* @__PURE__ */ s(va, {}),
                  /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
                ]
              }
            ) : null,
            U ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                "aria-label": "Voice settings",
                title: "Voice settings",
                onClick: () => wt(!0),
                children: /* @__PURE__ */ s(el, {})
              }
            ) : null,
            B ? /* @__PURE__ */ u(vt, { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
                  "aria-label": "Decrease chat text size",
                  title: "Decrease chat text size",
                  onClick: () => B(Math.max(-2, M - 1)),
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
                  onClick: () => B(Math.min(3, M + 1)),
                  children: "+A"
                }
              )
            ] }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__composer-bar-right", children: [
            y && y.length && b ? /* @__PURE__ */ s(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: g ?? "",
                onChange: (P) => b(P.target.value),
                children: y.map((P) => /* @__PURE__ */ s("option", { value: P, children: yr(P) }, P))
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
                  ve(null), e.cancelConversation({ conversationId: n }).catch((P) => ve(P instanceof Error ? P.message : String(P)));
                },
                children: /* @__PURE__ */ s(Yh, {})
              }
            ) : null,
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": a ? "Queue message" : "Send message",
                title: a ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !K.trim() && !Y.length,
                onClick: () => void Oe(),
                children: a ? /* @__PURE__ */ s(Gh, {}) : /* @__PURE__ */ s(_o, {})
              }
            ),
            a && (K.trim() || Y.length) ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void Oe(!0),
                children: /* @__PURE__ */ s(_o, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (St = Ce.dialIn) != null && St.phone || (pt = Ce.dialIn) != null && pt.accessCode ? /* @__PURE__ */ u("div", { className: "nexus-chat__call-detail", role: "status", children: [
        Ce.dialIn.phone ? `Dial ${Ce.dialIn.phone}` : "Dial in",
        Ce.dialIn.accessCode ? ` · code ${Ce.dialIn.accessCode}` : ""
      ] }) : null,
      Ce.active && Ce.toMasked ? /* @__PURE__ */ s("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${Ce.toMasked}` }) : null,
      Ut && ce ? /* @__PURE__ */ u("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void de("browser"), children: "Browser call" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void de("phone"), children: "Call my phone" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void de("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    ue || Ce.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: ue || Ce.error }) : null,
    /* @__PURE__ */ s(
      ol,
      {
        open: ne,
        onClose: () => wt(!1),
        client: X ?? null,
        agentId: (Me == null ? void 0 : Me.agentId) ?? r ?? null,
        virtualAgentId: (Me == null ? void 0 : Me.virtualEmployeeId) ?? null,
        agentName: ((At = t.find((P) => P.id === r)) == null ? void 0 : At.name) ?? null,
        fallbackModelId: (L == null ? void 0 : L.modelId) ?? null,
        fallbackVoiceId: (L == null ? void 0 : L.voiceId) ?? null,
        fallbackVoiceSampleRef: (L == null ? void 0 : L.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (L == null ? void 0 : L.voiceSampleTranscript) ?? null
      }
    ),
    ut
  ] });
}
var Ln = {}, cf = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, il = {}, mt = {};
let Da;
const uf = [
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
mt.getSymbolSize = function(t) {
  if (!t) throw new Error('"version" cannot be null or undefined');
  if (t < 1 || t > 40) throw new Error('"version" should be in range from 1 to 40');
  return t * 4 + 17;
};
mt.getSymbolTotalCodewords = function(t) {
  return uf[t];
};
mt.getBCHDigit = function(e) {
  let t = 0;
  for (; e !== 0; )
    t++, e >>>= 1;
  return t;
};
mt.setToSJISFunction = function(t) {
  if (typeof t != "function")
    throw new Error('"toSJISFunc" is not a valid function.');
  Da = t;
};
mt.isKanjiModeEnabled = function() {
  return typeof Da < "u";
};
mt.toSJIS = function(t) {
  return Da(t);
};
var Er = {};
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
})(Er);
function ll() {
  this.buffer = [], this.length = 0;
}
ll.prototype = {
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
var df = ll;
function Un(e) {
  if (!e || e < 1)
    throw new Error("BitMatrix size must be defined and greater than 0");
  this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e);
}
Un.prototype.set = function(e, t, n, r) {
  const a = e * this.size + t;
  this.data[a] = n, r && (this.reservedBit[a] = !0);
};
Un.prototype.get = function(e, t) {
  return this.data[e * this.size + t];
};
Un.prototype.xor = function(e, t, n) {
  this.data[e * this.size + t] ^= n;
};
Un.prototype.isReserved = function(e, t) {
  return this.reservedBit[e * this.size + t];
};
var hf = Un, cl = {};
(function(e) {
  const t = mt.getSymbolSize;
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
})(cl);
var ul = {};
const ff = mt.getSymbolSize, ko = 7;
ul.getPositions = function(t) {
  const n = ff(t);
  return [
    // top-left
    [0, 0],
    // top-right
    [n - ko, 0],
    // bottom-left
    [0, n - ko]
  ];
};
var dl = {};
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
    for (let f = 0; f < o; f++) {
      l = c = 0, d = p = null;
      for (let v = 0; v < o; v++) {
        let C = a.get(f, v);
        C === d ? l++ : (l >= 5 && (i += t.N1 + (l - 5)), d = C, l = 1), C = a.get(v, f), C === p ? c++ : (c >= 5 && (i += t.N1 + (c - 5)), p = C, c = 1);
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
})(dl);
var Rr = {};
const Ht = Er, hr = [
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
], fr = [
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
Rr.getBlocksCount = function(t, n) {
  switch (n) {
    case Ht.L:
      return hr[(t - 1) * 4 + 0];
    case Ht.M:
      return hr[(t - 1) * 4 + 1];
    case Ht.Q:
      return hr[(t - 1) * 4 + 2];
    case Ht.H:
      return hr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
Rr.getTotalCodewordsCount = function(t, n) {
  switch (n) {
    case Ht.L:
      return fr[(t - 1) * 4 + 0];
    case Ht.M:
      return fr[(t - 1) * 4 + 1];
    case Ht.Q:
      return fr[(t - 1) * 4 + 2];
    case Ht.H:
      return fr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
var hl = {}, Pr = {};
const Rn = new Uint8Array(512), Ir = new Uint8Array(256);
(function() {
  let t = 1;
  for (let n = 0; n < 255; n++)
    Rn[n] = t, Ir[t] = n, t <<= 1, t & 256 && (t ^= 285);
  for (let n = 255; n < 512; n++)
    Rn[n] = Rn[n - 255];
})();
Pr.log = function(t) {
  if (t < 1) throw new Error("log(" + t + ")");
  return Ir[t];
};
Pr.exp = function(t) {
  return Rn[t];
};
Pr.mul = function(t, n) {
  return t === 0 || n === 0 ? 0 : Rn[Ir[t] + Ir[n]];
};
(function(e) {
  const t = Pr;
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
})(hl);
const fl = hl;
function Oa(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
Oa.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = fl.generateECPolynomial(this.degree);
};
Oa.prototype.encode = function(t) {
  if (!this.genPoly)
    throw new Error("Encoder not initialized");
  const n = new Uint8Array(t.length + this.degree);
  n.set(t);
  const r = fl.mod(n, this.genPoly), a = this.degree - r.length;
  if (a > 0) {
    const o = new Uint8Array(this.degree);
    return o.set(r, a), o;
  }
  return r;
};
var mf = Oa, ml = {}, zt = {}, Fa = {};
Fa.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var kt = {};
const pl = "[0-9]+", pf = "[A-Z $%*+\\-./:]+";
let Pn = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
Pn = Pn.replace(/u/g, "\\u");
const gf = "(?:(?![A-Z0-9 $%*+\\-./:]|" + Pn + `)(?:.|[\r
]))+`;
kt.KANJI = new RegExp(Pn, "g");
kt.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
kt.BYTE = new RegExp(gf, "g");
kt.NUMERIC = new RegExp(pl, "g");
kt.ALPHANUMERIC = new RegExp(pf, "g");
const yf = new RegExp("^" + Pn + "$"), bf = new RegExp("^" + pl + "$"), vf = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
kt.testKanji = function(t) {
  return yf.test(t);
};
kt.testNumeric = function(t) {
  return bf.test(t);
};
kt.testAlphanumeric = function(t) {
  return vf.test(t);
};
(function(e) {
  const t = Fa, n = kt;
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
})(zt);
(function(e) {
  const t = mt, n = Rr, r = Er, a = zt, o = Fa, i = 7973, l = t.getBCHDigit(i);
  function c(v, C, x) {
    for (let h = 1; h <= 40; h++)
      if (C <= e.getCapacity(h, x, v))
        return h;
  }
  function d(v, C) {
    return a.getCharCountIndicator(v, C) + 4;
  }
  function p(v, C) {
    let x = 0;
    return v.forEach(function(h) {
      const S = d(h.mode, C);
      x += S + h.getBitsLength();
    }), x;
  }
  function f(v, C) {
    for (let x = 1; x <= 40; x++)
      if (p(v, x) <= e.getCapacity(x, C, a.MIXED))
        return x;
  }
  e.from = function(C, x) {
    return o.isValid(C) ? parseInt(C, 10) : x;
  }, e.getCapacity = function(C, x, h) {
    if (!o.isValid(C))
      throw new Error("Invalid QR Code version");
    typeof h > "u" && (h = a.BYTE);
    const S = t.getSymbolTotalCodewords(C), g = n.getTotalCodewordsCount(C, x), y = (S - g) * 8;
    if (h === a.MIXED) return y;
    const b = y - d(h, C);
    switch (h) {
      case a.NUMERIC:
        return Math.floor(b / 10 * 3);
      case a.ALPHANUMERIC:
        return Math.floor(b / 11 * 2);
      case a.KANJI:
        return Math.floor(b / 13);
      case a.BYTE:
      default:
        return Math.floor(b / 8);
    }
  }, e.getBestVersionForData = function(C, x) {
    let h;
    const S = r.from(x, r.M);
    if (Array.isArray(C)) {
      if (C.length > 1)
        return f(C, S);
      if (C.length === 0)
        return 1;
      h = C[0];
    } else
      h = C;
    return c(h.mode, h.getLength(), S);
  }, e.getEncodedBits = function(C) {
    if (!o.isValid(C) || C < 7)
      throw new Error("Invalid QR Code version");
    let x = C << 12;
    for (; t.getBCHDigit(x) - l >= 0; )
      x ^= i << t.getBCHDigit(x) - l;
    return C << 12 | x;
  };
})(ml);
var gl = {};
const _a = mt, yl = 1335, _f = 21522, No = _a.getBCHDigit(yl);
gl.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; _a.getBCHDigit(a) - No >= 0; )
    a ^= yl << _a.getBCHDigit(a) - No;
  return (r << 10 | a) ^ _f;
};
var bl = {};
const xf = zt;
function fn(e) {
  this.mode = xf.NUMERIC, this.data = e.toString();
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
  const o = this.data.length - n;
  o > 0 && (r = this.data.substr(n), a = parseInt(r, 10), t.put(a, o * 3 + 1));
};
var If = fn;
const Cf = zt, na = [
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
  this.mode = Cf.ALPHANUMERIC, this.data = e;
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
    let r = na.indexOf(this.data[n]) * 45;
    r += na.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(na.indexOf(this.data[n]), 6);
};
var kf = mn;
const Nf = zt;
function pn(e) {
  this.mode = Nf.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
}
pn.getBitsLength = function(t) {
  return t * 8;
};
pn.prototype.getLength = function() {
  return this.data.length;
};
pn.prototype.getBitsLength = function() {
  return pn.getBitsLength(this.data.length);
};
pn.prototype.write = function(e) {
  for (let t = 0, n = this.data.length; t < n; t++)
    e.put(this.data[t], 8);
};
var wf = pn;
const Sf = zt, Af = mt;
function gn(e) {
  this.mode = Sf.KANJI, this.data = e;
}
gn.getBitsLength = function(t) {
  return t * 13;
};
gn.prototype.getLength = function() {
  return this.data.length;
};
gn.prototype.getBitsLength = function() {
  return gn.getBitsLength(this.data.length);
};
gn.prototype.write = function(e) {
  let t;
  for (t = 0; t < this.data.length; t++) {
    let n = Af.toSJIS(this.data[t]);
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
var Tf = gn, vl = { exports: {} };
(function(e) {
  var t = {
    single_source_shortest_paths: function(n, r, a) {
      var o = {}, i = {};
      i[r] = 0;
      var l = t.PriorityQueue.make();
      l.push(r, 0);
      for (var c, d, p, f, v, C, x, h, S; !l.empty(); ) {
        c = l.pop(), d = c.value, f = c.cost, v = n[d] || {};
        for (p in v)
          v.hasOwnProperty(p) && (C = v[p], x = f + C, h = i[p], S = typeof i[p] > "u", (S || h > x) && (i[p] = x, l.push(p, x), o[p] = d));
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
})(vl);
var Mf = vl.exports;
(function(e) {
  const t = zt, n = If, r = kf, a = wf, o = Tf, i = kt, l = mt, c = Mf;
  function d(g) {
    return unescape(encodeURIComponent(g)).length;
  }
  function p(g, y, b) {
    const _ = [];
    let k;
    for (; (k = g.exec(b)) !== null; )
      _.push({
        data: k[0],
        index: k.index,
        mode: y,
        length: k[0].length
      });
    return _;
  }
  function f(g) {
    const y = p(i.NUMERIC, t.NUMERIC, g), b = p(i.ALPHANUMERIC, t.ALPHANUMERIC, g);
    let _, k;
    return l.isKanjiModeEnabled() ? (_ = p(i.BYTE, t.BYTE, g), k = p(i.KANJI, t.KANJI, g)) : (_ = p(i.BYTE_KANJI, t.BYTE, g), k = []), y.concat(b, _, k).sort(function(U, $) {
      return U.index - $.index;
    }).map(function(U) {
      return {
        data: U.data,
        mode: U.mode,
        length: U.length
      };
    });
  }
  function v(g, y) {
    switch (y) {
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
    return g.reduce(function(y, b) {
      const _ = y.length - 1 >= 0 ? y[y.length - 1] : null;
      return _ && _.mode === b.mode ? (y[y.length - 1].data += b.data, y) : (y.push(b), y);
    }, []);
  }
  function x(g) {
    const y = [];
    for (let b = 0; b < g.length; b++) {
      const _ = g[b];
      switch (_.mode) {
        case t.NUMERIC:
          y.push([
            _,
            { data: _.data, mode: t.ALPHANUMERIC, length: _.length },
            { data: _.data, mode: t.BYTE, length: _.length }
          ]);
          break;
        case t.ALPHANUMERIC:
          y.push([
            _,
            { data: _.data, mode: t.BYTE, length: _.length }
          ]);
          break;
        case t.KANJI:
          y.push([
            _,
            { data: _.data, mode: t.BYTE, length: d(_.data) }
          ]);
          break;
        case t.BYTE:
          y.push([
            { data: _.data, mode: t.BYTE, length: d(_.data) }
          ]);
      }
    }
    return y;
  }
  function h(g, y) {
    const b = {}, _ = { start: {} };
    let k = ["start"];
    for (let A = 0; A < g.length; A++) {
      const U = g[A], $ = [];
      for (let L = 0; L < U.length; L++) {
        const I = U[L], R = "" + A + L;
        $.push(R), b[R] = { node: I, lastCount: 0 }, _[R] = {};
        for (let M = 0; M < k.length; M++) {
          const B = k[M];
          b[B] && b[B].node.mode === I.mode ? (_[B][R] = v(b[B].lastCount + I.length, I.mode) - v(b[B].lastCount, I.mode), b[B].lastCount += I.length) : (b[B] && (b[B].lastCount = I.length), _[B][R] = v(I.length, I.mode) + 4 + t.getCharCountIndicator(I.mode, y));
        }
      }
      k = $;
    }
    for (let A = 0; A < k.length; A++)
      _[k[A]].end = 0;
    return { map: _, table: b };
  }
  function S(g, y) {
    let b;
    const _ = t.getBestModeForData(g);
    if (b = t.from(y, _), b !== t.BYTE && b.bit < _.bit)
      throw new Error('"' + g + '" cannot be encoded with mode ' + t.toString(b) + `.
 Suggested mode is: ` + t.toString(_));
    switch (b === t.KANJI && !l.isKanjiModeEnabled() && (b = t.BYTE), b) {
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
  e.fromArray = function(y) {
    return y.reduce(function(b, _) {
      return typeof _ == "string" ? b.push(S(_, null)) : _.data && b.push(S(_.data, _.mode)), b;
    }, []);
  }, e.fromString = function(y, b) {
    const _ = f(y, l.isKanjiModeEnabled()), k = x(_), A = h(k, b), U = c.find_path(A.map, "start", "end"), $ = [];
    for (let L = 1; L < U.length - 1; L++)
      $.push(A.table[U[L]].node);
    return e.fromArray(C($));
  }, e.rawSplit = function(y) {
    return e.fromArray(
      f(y, l.isKanjiModeEnabled())
    );
  };
})(bl);
const Lr = mt, ra = Er, Ef = df, Rf = hf, Pf = cl, Lf = ul, xa = dl, Ia = Rr, Uf = mf, Cr = ml, $f = gl, Bf = zt, aa = bl;
function Df(e, t) {
  const n = e.size, r = Lf.getPositions(t);
  for (let a = 0; a < r.length; a++) {
    const o = r[a][0], i = r[a][1];
    for (let l = -1; l <= 7; l++)
      if (!(o + l <= -1 || n <= o + l))
        for (let c = -1; c <= 7; c++)
          i + c <= -1 || n <= i + c || (l >= 0 && l <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && c >= 2 && c <= 4 ? e.set(o + l, i + c, !0, !0) : e.set(o + l, i + c, !1, !0));
  }
}
function Of(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function Ff(e, t) {
  const n = Pf.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const a = n[r][0], o = n[r][1];
    for (let i = -2; i <= 2; i++)
      for (let l = -2; l <= 2; l++)
        i === -2 || i === 2 || l === -2 || l === 2 || i === 0 && l === 0 ? e.set(a + i, o + l, !0, !0) : e.set(a + i, o + l, !1, !0);
  }
}
function jf(e, t) {
  const n = e.size, r = Cr.getEncodedBits(t);
  let a, o, i;
  for (let l = 0; l < 18; l++)
    a = Math.floor(l / 3), o = l % 3 + n - 8 - 3, i = (r >> l & 1) === 1, e.set(a, o, i, !0), e.set(o, a, i, !0);
}
function sa(e, t, n) {
  const r = e.size, a = $f.getEncodedBits(t, n);
  let o, i;
  for (o = 0; o < 15; o++)
    i = (a >> o & 1) === 1, o < 6 ? e.set(o, 8, i, !0) : o < 8 ? e.set(o + 1, 8, i, !0) : e.set(r - 15 + o, 8, i, !0), o < 8 ? e.set(8, r - o - 1, i, !0) : o < 9 ? e.set(8, 15 - o - 1 + 1, i, !0) : e.set(8, 15 - o - 1, i, !0);
  e.set(r - 8, 8, 1, !0);
}
function qf(e, t) {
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
function Hf(e, t, n) {
  const r = new Ef();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), Bf.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const a = Lr.getSymbolTotalCodewords(e), o = Ia.getTotalCodewordsCount(e, t), i = (a - o) * 8;
  for (r.getLengthInBits() + 4 <= i && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const l = (i - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return Wf(r, e, t);
}
function Wf(e, t, n) {
  const r = Lr.getSymbolTotalCodewords(t), a = Ia.getTotalCodewordsCount(t, n), o = r - a, i = Ia.getBlocksCount(t, n), l = r % i, c = i - l, d = Math.floor(r / i), p = Math.floor(o / i), f = p + 1, v = d - p, C = new Uf(v);
  let x = 0;
  const h = new Array(i), S = new Array(i);
  let g = 0;
  const y = new Uint8Array(e.buffer);
  for (let U = 0; U < i; U++) {
    const $ = U < c ? p : f;
    h[U] = y.slice(x, x + $), S[U] = C.encode(h[U]), x += $, g = Math.max(g, $);
  }
  const b = new Uint8Array(r);
  let _ = 0, k, A;
  for (k = 0; k < g; k++)
    for (A = 0; A < i; A++)
      k < h[A].length && (b[_++] = h[A][k]);
  for (k = 0; k < v; k++)
    for (A = 0; A < i; A++)
      b[_++] = S[A][k];
  return b;
}
function zf(e, t, n, r) {
  let a;
  if (Array.isArray(e))
    a = aa.fromArray(e);
  else if (typeof e == "string") {
    let d = t;
    if (!d) {
      const p = aa.rawSplit(e);
      d = Cr.getBestVersionForData(p, n);
    }
    a = aa.fromString(e, d || 40);
  } else
    throw new Error("Invalid data");
  const o = Cr.getBestVersionForData(a, n);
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
  const i = Hf(t, n, a), l = Lr.getSymbolSize(t), c = new Rf(l);
  return Df(c, t), Of(c), Ff(c, t), sa(c, n, 0), t >= 7 && jf(c, t), qf(c, i), isNaN(r) && (r = xa.getBestMask(
    c,
    sa.bind(null, c, n)
  )), xa.applyMask(r, c), sa(c, n, r), {
    modules: c,
    version: t,
    errorCorrectionLevel: n,
    maskPattern: r,
    segments: a
  };
}
il.create = function(t, n) {
  if (typeof t > "u" || t === "")
    throw new Error("No input text");
  let r = ra.M, a, o;
  return typeof n < "u" && (r = ra.from(n.errorCorrectionLevel, ra.M), a = Cr.from(n.version), o = xa.from(n.maskPattern), n.toSJISFunc && Lr.setToSJISFunction(n.toSJISFunc)), zf(t, a, r, o);
};
var _l = {}, ja = {};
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
    const i = a.modules.size, l = a.modules.data, c = e.getScale(i, o), d = Math.floor((i + o.margin * 2) * c), p = o.margin * c, f = [o.color.light, o.color.dark];
    for (let v = 0; v < d; v++)
      for (let C = 0; C < d; C++) {
        let x = (v * d + C) * 4, h = o.color.light;
        if (v >= p && C >= p && v < d - p && C < d - p) {
          const S = Math.floor((v - p) / c), g = Math.floor((C - p) / c);
          h = f[l[S * i + g] ? 1 : 0];
        }
        r[x++] = h.r, r[x++] = h.g, r[x++] = h.b, r[x] = h.a;
      }
  };
})(ja);
(function(e) {
  const t = ja;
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
    const p = t.getImageWidth(o.modules.size, c), f = d.getContext("2d"), v = f.createImageData(p, p);
    return t.qrToImageData(v.data, o, c), n(f, d, p), f.putImageData(v, 0, 0), d;
  }, e.renderToDataURL = function(o, i, l) {
    let c = l;
    typeof c > "u" && (!i || !i.getContext) && (c = i, i = void 0), c || (c = {});
    const d = e.render(o, i, c), p = c.type || "image/png", f = c.rendererOpts || {};
    return d.toDataURL(p, f.quality);
  };
})(_l);
var xl = {};
const Vf = ja;
function wo(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function oa(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function Kf(e, t, n) {
  let r = "", a = 0, o = !1, i = 0;
  for (let l = 0; l < e.length; l++) {
    const c = Math.floor(l % t), d = Math.floor(l / t);
    !c && !o && (o = !0), e[l] ? (i++, l > 0 && c > 0 && e[l - 1] || (r += o ? oa("M", c + n, 0.5 + d + n) : oa("m", a, 0), a = 0, o = !1), c + 1 < t && e[l + 1] || (r += oa("h", i), i = 0)) : a++;
  }
  return r;
}
xl.render = function(t, n, r) {
  const a = Vf.getOptions(n), o = t.modules.size, i = t.modules.data, l = o + a.margin * 2, c = a.color.light.a ? "<path " + wo(a.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", d = "<path " + wo(a.color.dark, "stroke") + ' d="' + Kf(i, o, a.margin) + '"/>', p = 'viewBox="0 0 ' + l + " " + l + '"', v = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + p + ' shape-rendering="crispEdges">' + c + d + `</svg>
`;
  return typeof r == "function" && r(null, v), v;
};
const Gf = cf, Ca = il, Il = _l, Yf = xl;
function qa(e, t, n, r, a) {
  const o = [].slice.call(arguments, 1), i = o.length, l = typeof o[i - 1] == "function";
  if (!l && !Gf())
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
        const p = Ca.create(n, r);
        c(e(p, t, r));
      } catch (p) {
        d(p);
      }
    });
  }
  try {
    const c = Ca.create(n, r);
    a(null, e(c, t, r));
  } catch (c) {
    a(c);
  }
}
Ln.create = Ca.create;
Ln.toCanvas = qa.bind(null, Il.render);
Ln.toDataURL = qa.bind(null, Il.renderToDataURL);
Ln.toString = qa.bind(null, function(e, t, n) {
  return Yf.render(e, n);
});
function Jf({ presentation: e }) {
  const [t, n] = N(""), r = e.kind === "qr" ? e.url : "";
  return W(() => {
    let a = !1;
    if (n(""), !!r)
      return Ln.toDataURL(r, { margin: 1, width: 240, errorCorrectionLevel: "M" }).then((o) => {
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
function So({
  gate: e,
  currencyExponent: t = 2,
  busy: n = !1,
  onSelectFunding: r,
  onRenew: a,
  onByok: o,
  surface: i = "browser"
}) {
  const l = Tu(e, t), [c, d] = N(""), p = Mu({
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
    /* @__PURE__ */ s(Jf, { presentation: p })
  ] });
}
function ia(e) {
  return e && typeof e == "object" ? e : null;
}
function Xf(e, t) {
  if (Array.isArray(e)) return e;
  const n = ia(e);
  if (!n) return [];
  for (const a of t)
    if (Array.isArray(n[a])) return n[a];
  const r = ia(n.data) || ia(n.responseObject);
  if (!r) return [];
  for (const a of t)
    if (Array.isArray(r[a])) return r[a];
  return [];
}
function Qf(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function Zf(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function et(e, t) {
  for (const n of t) {
    const r = e[n];
    if (typeof r == "string" && r.trim()) return r.trim();
  }
  return "";
}
function em(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const Ly = Eu, tm = Lu;
function Cl(e) {
  return Ui(e);
}
function nm(e, t) {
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
function cn(e) {
  var n;
  const t = e.trim().split(/\s+/).filter(Boolean);
  return t.length >= 2 ? (t[0][0] + t[1][0]).toUpperCase() : ((n = t[0]) == null ? void 0 : n.slice(0, 2).toUpperCase()) || "?";
}
function kl(e, t) {
  const n = et(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = Qf(e), a = Cl(e), o = et(e, ["parentConversationId"]) || null, i = et(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: Pu(e.ownerAttribution),
    orgId: et(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: et(e, ["roomId"]) || null,
    contactId: et(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: et(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: et(e, ["agentId"]) || null,
    title: a,
    summary: nm(e, a),
    messageCount: la(e, ["messageCount"]),
    avatarUrl: fm(e),
    avatarName: et(e, ["agentName"]) || tm(e) || a,
    agentName: et(e, ["agentName"]) || null,
    kind: r,
    scope: et(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: em(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: la(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: la(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: o,
    conversationRole: i === "primary" || i === "subagent" || i === "agent_run" || i === "notifications" ? i : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: rm(e.assetPresence),
    lastModelId: et(e, ["lastModelId"]) || null,
    lastPreferredHostingType: et(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: et(e, ["lastReasoningEffort"]) || null
  };
}
function la(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function rm(e) {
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
function am(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function sm(e) {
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
function om(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function yn(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function im(e, t, n = {}) {
  return t.filter(
    (a) => yn(a) && a.parentConversationId === e.conversationId
  ).filter((a) => a.streaming || a.id === n.activeRowId ? !0 : n.parentFocused ? !1 : a.unreadCount > 0).sort((a, o) => Number(o.streaming) - Number(a.streaming) || o.updatedAt - a.updatedAt);
}
function lm(e) {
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
function cm(e, t = {}) {
  const n = (o) => o.kind === "room" || o.kind === "group" ? null : (o.contactId || o.virtualEmployeeId || o.agentId || "").trim() || null, r = /* @__PURE__ */ new Map();
  e.forEach((o, i) => {
    var d;
    if (yn(o) || o.pinned || (d = t.isActive) != null && d.call(t, o)) return;
    const l = n(o);
    if (!l) return;
    const c = r.get(l);
    (c == null || o.updatedAt > e[c].updatedAt) && r.set(l, i);
  });
  const a = new Set(r.values());
  return e.filter((o, i) => {
    var c;
    return !n(o) || yn(o) || o.pinned || (c = t.isActive) != null && c.call(t, o) ? !0 : a.has(i);
  });
}
function ka(e, t) {
  return Ru({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function um(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function dm(e, t) {
  const n = t == null ? void 0 : t[e.key];
  return n === "expired" || n === "error" ? n : e.expired ? "expired" : e.status === "error" ? "error" : e.status === "expired" ? "expired" : "ok";
}
function Nl(e) {
  return e === "expired" || e === "error";
}
function wl(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => [r.virtualEmployeeId, r.agentId, r.contactId].map((o) => (o || "").trim()).filter(Boolean).includes(n)) : [];
}
function hm(e, t) {
  const n = [e.contactId, e.virtualEmployeeId, e.agentId].map((r) => (r || "").trim()).filter(Boolean);
  for (const r of n) {
    const a = t(r), o = a != null && a.id ? String(a.id).trim() : "";
    if (o) return o;
  }
  return n[0];
}
function ca(e, t) {
  const n = e[t];
  return n && typeof n == "object" && !Array.isArray(n) ? n : null;
}
function fm(e) {
  const t = et(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = ca(e, "agent") || ca(e, "virtualEmployee") || ca(e, "contact");
  return n && et(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
}
function Sl(e, t) {
  return e.map((n) => {
    const r = t.find((l) => {
      const c = [l.id, l.virtualEmployeeId, l.agentId].map((p) => (p || "").trim()).filter(Boolean);
      return [n.contactId, n.virtualEmployeeId, n.agentId].map((p) => (p || "").trim()).filter(Boolean).some((p) => c.includes(p));
    }), a = typeof (r == null ? void 0 : r.avatarUrl) == "string" ? r.avatarUrl.trim() : "", o = typeof n.avatarUrl == "string" ? n.avatarUrl.trim() : "", i = a || o || null;
    return i === n.avatarUrl ? n : { ...n, avatarUrl: i };
  });
}
function Al(e) {
  return [...e].sort((t, n) => n.updatedAt - t.updatedAt || t.title.localeCompare(n.title));
}
const mm = "__single__";
function pm(e, t = [], n = {}) {
  const r = [];
  for (const a of e) {
    const o = kl(a, {
      key: mm,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    o && r.push(o);
  }
  return Al(Sl(r, t));
}
function gm({ contact: e, chat: t, client: n, onClose: r }) {
  var p, f, v;
  const [a, o] = N([]), [i, l] = N(!1);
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
        const C = await n.send("anx.communicate.conversations.list", {
          contactId: e.id,
          limit: 20
        }), x = C && typeof C == "object" && "data" in C ? C.data : C, h = Array.isArray(x == null ? void 0 : x.items) ? x.items : Array.isArray(x == null ? void 0 : x.conversations) ? x.conversations : [];
        o(h);
      } catch {
        o([]);
      }
    })();
  }, [t, n, e]), !e) return null;
  const c = ((p = a.find((C) => String(C.status || "active").toLowerCase() !== "archived")) == null ? void 0 : p.conversationId) || ((f = a[0]) == null ? void 0 : f.conversationId), d = ((v = t.getState().panels[t.getState().activePanelIndex]) == null ? void 0 : v.conversationId) || t.getState().conversationId;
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
              n ? ji(n, t, C.conversationId).then(r) : t.listMessages(C.conversationId).then((x) => {
                t.rehydrateTurns(
                  x.map((h) => ({
                    id: h.id,
                    role: String(h.role || "assistant"),
                    content: String(h.content ?? h.text ?? "")
                  })),
                  { conversationId: C.conversationId, detachStream: !0 }
                ), r();
              });
            },
            children: [
              "Open ",
              Cl(C),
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
function br(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Tl(e) {
  if (!e) return null;
  const t = e.embodiment;
  if (br(t)) return t;
  if (t === null) return null;
  const n = e.settings;
  return br(n) && br(n.embodiment) ? n.embodiment : null;
}
function ym(e) {
  if (br(e))
    return typeof e.lipSyncEnabled == "boolean" ? e.lipSyncEnabled : void 0;
}
function Ml(e, t = "owner") {
  const n = e == null ? void 0 : e.embodimentFace;
  return n === "public" || n === "owner" ? n : t;
}
function El(e, t, n = {}) {
  if (!e || !t || !t.trim()) return !1;
  const r = n.enabled !== !1;
  return e.playEmbodimentInlineTags ? (e.playEmbodimentInlineTags(t, { enabled: r, source: "chat", face: n.face }), !0) : e.playInlineTags ? (e.playInlineTags(t, { enabled: r, source: "chat" }), !0) : !1;
}
function Ao(e, t, n = {}) {
  return e != null && e.playEmbodimentRoutine ? (e.playEmbodimentRoutine(t, { source: "session", face: n.face }), !0) : !1;
}
function To(e, t) {
  if (!(e != null && e.setMood)) return !1;
  const n = typeof t == "string" ? t.trim() : "";
  return n ? (e.setMood(n, "agent", "emotion"), !0) : !1;
}
function bm(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, a = t.now ?? (() => Date.now());
  let o = null, i, l = null, c = Number.NEGATIVE_INFINITY;
  const d = (p) => {
    To(e, p), o = p;
  };
  return (p) => {
    var x, h, S;
    if (!e || !p) return;
    const f = typeof p.presenceMood == "string" ? p.presenceMood.trim() : "";
    f && f !== o && d(f);
    const v = p.lastReactionBeat;
    v != null && v.cue && (l == null || v.seq > l) && (El(e, v.cue, { face: n, enabled: !0 }), l = v.seq, v.mood && v.mood !== o && d(v.mood), (x = t.onBeatPlayed) == null || x.call(t, v.seq));
    const C = p.phase;
    if (C !== i) {
      if (C === "listening") {
        const g = a();
        g - c >= r && (c = g, (h = e.playEmbodimentRoutine) == null || h.call(e, "onListen", { source: "companion", face: n }));
      } else if (C === "thinking")
        (S = e.playEmbodimentRoutine) == null || S.call(e, "onThink", { source: "companion", face: n });
      else if (i === "thinking" || i === "speaking") {
        const g = f || (p.defaultMood ?? "");
        g && (To(e, g), o = g);
      }
      i = C;
    }
  };
}
function vm(e, t) {
  const n = [];
  return e.forEach((r, a) => {
    if (r.role !== "assistant") return;
    const o = typeof r.text == "string" ? r.text : "";
    if (!o.trim()) return;
    const i = r.id != null ? String(r.id) : `idx:${a}:${o.length}`;
    t.has(i) || (t.add(i), n.push({ key: i, text: o }));
  }), n;
}
const Rl = "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm";
function _m(e, t) {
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
  }, r = Tl(e);
  return {
    vrmUrl: n.vrmUrl || Rl,
    gestureManifestUrl: n.gestureManifestUrl || void 0,
    mood: n.mood || "neutral",
    clothes: n.clothes,
    lipSyncEnabled: n.lipSyncEnabled !== !1,
    embodiment: r ?? n.embodiment ?? null,
    validationStatus: n.validationStatus ?? e.vrmValidationStatus ?? null
  };
}
function xm({
  presence: e,
  playbackStream: t,
  audioContext: n,
  className: r,
  style: a,
  sceneMode: o = !1,
  onHostReady: i
}) {
  var b;
  const [l, c] = N(null), [d, p] = N(null), [f, v] = N(null), C = i, x = se(
    (_) => {
      v(_), C == null || C(_);
    },
    [C]
  );
  if (W(() => {
    let _ = !1;
    return import(
      /* webpackChunkName: "nexus-character-react" */
      "@nexus/character-react"
    ).then((k) => {
      _ || c(k);
    }).catch((k) => {
      _ || p(k instanceof Error ? k.message : "Failed to load avatar module");
    }), () => {
      _ = !0;
    };
  }, []), W(() => {
    var A;
    if (!f) return;
    if (!(ym(Tl(e)) === !1 ? !1 : ((A = e == null ? void 0 : e.settings) == null ? void 0 : A.lip_sync_enabled) !== !1) || !t) {
      f.stopLipSync();
      return;
    }
    (async () => {
      var U;
      try {
        n && await ((U = f.ensureLipSync) == null ? void 0 : U.call(f, n)), await f.speakWithLipSync(t, n || void 0);
      } catch {
      }
    })();
  }, [f, t, n, (b = e == null ? void 0 : e.settings) == null ? void 0 : b.lip_sync_enabled]), d)
    return /* @__PURE__ */ u("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: [
      "Avatar unavailable: ",
      d
    ] });
  if (!l)
    return /* @__PURE__ */ s("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: "Loading 3D avatar…" });
  const h = _m(
    e,
    l.presenceToCompanionProps
  ), S = {
    width: "100%",
    height: "100%",
    minHeight: 220,
    ...a
  }, g = l.CompanionSceneCanvas;
  if (o && g)
    return /* @__PURE__ */ s(
      g,
      {
        presence: e,
        className: r,
        style: S,
        onHostReady: x
      }
    );
  const y = l.CompanionCanvas;
  return /* @__PURE__ */ s(
    y,
    {
      vrmUrl: (h == null ? void 0 : h.vrmUrl) ?? Rl,
      gestureManifestUrl: h == null ? void 0 : h.gestureManifestUrl,
      mood: (h == null ? void 0 : h.mood) ?? "neutral",
      clothes: h == null ? void 0 : h.clothes,
      lipSyncEnabled: (h == null ? void 0 : h.lipSyncEnabled) !== !1,
      embodiment: (h == null ? void 0 : h.embodiment) ?? null,
      embodimentFace: Ml(e),
      validationStatus: (h == null ? void 0 : h.validationStatus) ?? null,
      className: r,
      style: S,
      onHostReady: x
    }
  );
}
const Im = "The wake word only opens a voice session. It never signs you in and never approves anything.", Mo = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function Cm(e) {
  var i, l;
  if (!e)
    return {
      state: "off",
      label: Mo.off,
      detail: "",
      live: !1,
      pulse: !1,
      canToggle: !1,
      unavailable: !1
    };
  const t = e.state, n = t === "unavailable", r = t === "wake_listening" && e.listening && e.micActive, a = ((i = e.phrase) == null ? void 0 : i.trim()) || "", o = ((l = e.message) == null ? void 0 : l.trim()) || (n ? "Wake-word detection is not available on this device." : t === "wake_listening" && a ? `Say “${a}” to start a call.` : t === "suspended" ? "Wake is paused while the surface is closed or the device is locked." : t === "active" ? "Wake is paused during the call." : "");
  return {
    state: t,
    label: Mo[t],
    detail: o,
    live: r,
    pulse: r || t === "opening",
    canToggle: !n,
    unavailable: n
  };
}
function km(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function Nm(e) {
  return !!e && e.state !== "unavailable";
}
function wm(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function Sm({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: a
}) {
  const [o, i] = N(!1), [l, c] = N(!1), d = Cm(e);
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
              /* @__PURE__ */ s("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: km(e).map((f) => /* @__PURE__ */ u("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: f.label }),
                /* @__PURE__ */ s("span", { children: f.value })
              ] }, f.label)) }),
              d.detail ? /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: d.detail }) : null,
              /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: Im }),
              Nm(e) ? /* @__PURE__ */ s(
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
const Am = Ra("nexus-chat-react");
function Tm({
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
  autoSpeak: f = !0,
  ttsEnabled: v = !0,
  idleTimeoutMs: C,
  chunkingConfig: x,
  vrmEnabled: h = !0,
  mirrorPlayback: S = !1,
  voiceInterruptPolicy: g = "skip_current",
  presence: y,
  onPlaybackStream: b,
  onVoiceActive: _,
  view: k,
  onView: A,
  onVoiceState: U,
  onSpeakState: $,
  conversationId: L,
  autoStart: I,
  sceneMode: R = !1,
  onAvatarHost: M,
  splitAxis: B = "vertical",
  initialLayout: D = "split",
  hideWakeIndicator: T = !1,
  captureEnabled: O = !0
}) {
  const J = Ar(L ?? null), V = L ? J.autoVoice : d, me = se(() => {
    if (L) {
      Ct.setAutoVoice(L, !V);
      return;
    }
    p == null || p();
  }, [L, V, p]), X = fe(
    () => Uu({ layout: D, splitRatio: 0.45 }),
    [D]
  ), [ie, ce] = N(X.get()), [ge, K] = N(
    D === "transcript" ? "transcript" : "avatar"
  ), ae = G(!1), [Y, ke] = N(() => e.getVoiceSurface()), [Ee, z] = N(null), [ue, ve] = N(null);
  W(() => X.subscribe(ce), [X]), W(
    () => e.subscribe(() => {
      ke(e.getVoiceSurface());
    }),
    [e]
  );
  const [He, Ke] = N(null);
  W(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const F = e.subscribeWakeState(Ke);
    return Ke(e.getWakeState()), F;
  }, [e]), W(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), W(() => {
    const F = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(F);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const Te = y || (t ? Am.get(t.id) || $u(t) : null);
  W(() => {
    if (typeof e.configureWake != "function") return;
    const F = wm(Te);
    e.configureWake(F ?? null);
  }, [e, Te == null ? void 0 : Te.wakeWord]);
  const Rt = G(null), an = G(/* @__PURE__ */ new Set()), [Nt, Vt] = N(0), tt = Ml(Te), je = G(
    null
  ), Pt = se(
    (F) => {
      Rt.current = F, je.current = F ? bm(F, { face: tt }) : null, Vt((re) => re + 1), M == null || M(F);
    },
    [M, tt]
  );
  W(() => {
    const F = Rt.current;
    if (!F) return;
    const re = vm(n, an.current);
    for (const ye of re)
      El(F, ye.text, { face: tt, profile: Te == null ? void 0 : Te.embodiment });
  }, [n, Nt, tt, Te == null ? void 0 : Te.embodiment]);
  const _t = Od(e);
  W(() => {
    var F;
    (F = je.current) == null || F.call(je, _t);
  }, [_t, Nt]), W(() => {
    var F;
    (F = e.setCompanionDefaultMood) == null || F.call(e, (Te == null ? void 0 : Te.defaultMood) ?? null);
  }, [e, Te == null ? void 0 : Te.defaultMood]);
  const Lt = G(!1);
  W(() => {
    const F = Rt.current;
    if (!F) return;
    const re = Y.status === "live" || Y.status === "connecting";
    re && !Lt.current ? Ao(F, "greeting", { face: tt }) : !re && Lt.current && Ao(F, "farewell", { face: tt }), Lt.current = re;
  }, [Y.status, Nt, tt]);
  const Oe = se(
    (F, re) => {
      z(F), ve(re.audioContext ?? null), b == null || b(F, re);
    },
    [b]
  ), Re = G(Oe);
  Re.current = Oe;
  const Kt = G("");
  Kt.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", W(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((F, re) => {
        Oe(F, {
          agentId: re.agentId,
          conversationId: re.conversationId,
          source: "webrtc"
        });
      });
  }, [e, Oe]);
  const [it, Ge] = N(null), [Ne, Gt] = N({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [Ue, he] = N(!1), [nt, Ut] = N(null), q = G(null), ne = G(null), wt = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  W(() => {
    const F = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      ne.current = null;
      return;
    }
    const re = e.createSpeakTurn({
      agentId: F,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (Se, at) => {
        Oe(Se, {
          agentId: F,
          conversationId: e.getState().conversationId,
          audioContext: at,
          source: "tts"
        });
      }
    });
    ne.current = re;
    const ye = re.subscribe(Gt);
    return () => {
      ye(), re.dispose(), ne.current === re && (ne.current = null);
    };
  }, [e, wt, Oe]);
  const Ce = Ne.phase === "processing" || Ne.phase === "playing";
  W(() => {
    Ne.phase === "playing" || Ne.phase === "processing" || q.current !== null && (q.current = null, Ut(null));
  }, [Ne.phase]);
  const Me = G({
    agentId: null,
    ve: null
  });
  Me.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const $t = G(g);
  $t.current = g;
  const qe = sl({
    conversationId: L ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (F) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const re = Me.current;
      return e.createSpeakTurn({
        agentId: F,
        virtualAgentId: (re == null ? void 0 : re.ve) ?? null,
        fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
        fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
        fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
        // Auto-spoken replies must drive the avatar's lip-sync too — the
        // manual Speak button already did, but the auto-voice path did not.
        // Scope to the bound agent so a second agent's stream cannot animate
        // this avatar.
        onPlaybackStream: (ye, Se) => {
          const at = Kt.current;
          at && F && F !== at || Re.current(ye, {
            agentId: F ?? at,
            conversationId: e.getState().conversationId,
            audioContext: Se,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => $t.current,
    turns: n,
    streaming: !!r,
    autoVoice: V,
    enabled: f,
    idleTimeoutMs: C,
    chunkingConfig: x
  }), de = G(null);
  W(() => {
    const F = [...n].reverse().find((ye) => ye.role === "user"), re = F ? al({ ...F, role: "user" }) : null;
    if (re && re !== de.current) {
      const ye = de.current !== null;
      de.current = re, ye && qe.interrupt();
    }
  }, [n, qe]);
  const H = se(async () => {
    var ye;
    if (!O) {
      Ge("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      Ge("Open an agent conversation before starting a call.");
      return;
    }
    Ge(null);
    const F = t.agentId || t.id, re = e.getState().conversationId;
    _ == null || _(!0), X.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: F,
        conversationId: re,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const Se = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      Se && Oe(Se, { agentId: F, conversationId: re, source: "webrtc" });
    } catch {
      Ge("The call could not start. Speaking the last reply instead."), _ == null || _(!1), X.set({ active: !1 });
      const Se = [...n].reverse().find((dt) => {
        var Pe;
        return dt.role === "assistant" && ((Pe = dt.text) == null ? void 0 : Pe.trim());
      }), at = ((ye = Se == null ? void 0 : Se.text) == null ? void 0 : ye.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: F,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Pe, yt) => {
          Oe(Pe, {
            agentId: F,
            conversationId: re,
            audioContext: yt,
            source: "tts"
          }), _ == null || _(!!Pe), X.set({ active: !!Pe });
        }
      }).speak(at) : o && Bu({
        client: o,
        agentId: F,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Pe, yt) => {
          Oe(Pe, {
            agentId: F,
            conversationId: re,
            audioContext: yt,
            source: "tts"
          });
        }
      }).speak(at);
    }
  }, [e, o, t, Oe, _, n, X, O]), xt = G(!1);
  W(() => {
    !I || xt.current || O && (xt.current = !0, H());
  }, [I, H, O]), W(() => {
    if (O) return;
    const F = Y.callSid;
    if (!F) return;
    const re = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    re && e.endCall({ agentId: re, callSid: F });
  }, [O, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, Y.callSid]), W(() => {
    const F = (re) => {
      const ye = re.data;
      if (!(!ye || ye.type !== "voiceCommand") && (ye.action === "mute" && e.toggleMute(), ye.action === "expand" && (A == null || A("transcript")), ye.action === "hangup")) {
        const Se = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        Y.callSid && e.endCall({ agentId: Se, callSid: Y.callSid }), _ == null || _(!1), A == null || A("background");
      }
    };
    return window.addEventListener("message", F), () => window.removeEventListener("message", F);
  }, [e, t, A, _, Y.callSid]);
  const lt = G(U);
  lt.current = U;
  const ut = G(_);
  ut.current = _;
  const St = G(null);
  W(() => {
    var dt, Pe;
    const F = Y.status === "live" || Y.status === "connecting", re = it || Y.errorMessage || null, ye = !!Y.muted, Se = `${F}|${ye}|${Y.status}|${re ?? ""}`;
    Se !== St.current && (St.current = Se, (dt = lt.current) == null || dt.call(lt, { active: F, muted: ye, status: Y.status, errorMessage: re }), (Pe = ut.current) == null || Pe.call(ut, F)), X.get().active !== F && X.set({ active: F });
  }, [it, Y.errorMessage, Y.muted, Y.status, X]);
  const pt = G($);
  pt.current = $;
  const At = G(null), P = Ne.phase === "playing" || Ne.phase === "processing", Q = P || qe.speaking, Z = P ? Ne.text : qe.speakingText, pe = P ? nt : qe.speakingTurnId, be = P ? Ne.phase : qe.speaking ? "playing" : "idle";
  W(() => {
    if (!S || !L || Q) return;
    const F = J.audioUrl;
    if (!F) return;
    let re = !1, ye = null, Se = null;
    return (async () => {
      try {
        const at = globalThis, dt = at.AudioContext ?? at.webkitAudioContext;
        if (!dt) return;
        Se = new dt(), ye = new Audio(F), ye.muted = !0;
        const Pe = Se.createMediaElementSource(ye), yt = Se.createMediaStreamDestination();
        if (Pe.connect(yt), Pe.connect(Se.destination), await ye.play(), re) return;
        z(yt.stream), ve(Se);
      } catch {
      }
    })(), () => {
      re = !0;
      try {
        ye == null || ye.pause();
      } catch {
      }
      try {
        Se == null || Se.close();
      } catch {
      }
      z(null), ve(null);
    };
  }, [S, L, Q, J.audioUrl]), W(() => {
    var re;
    const F = `${Q}|${be}|${Z ?? ""}|${pe ?? ""}`;
    F !== At.current && (At.current = F, (re = pt.current) == null || re.call(pt, {
      speaking: Q,
      text: Z,
      turnId: pe,
      phase: be
    }), L && (P && pe ? Ct.speakingStart(L, pe, Ne.text ?? "", {
      agentId: Kt.current || null,
      source: "manual"
    }) : P || Ct.speakingEnd(L, { source: "manual" })));
  }, [Q, be, Z, pe, L, P, Ne.text]), W(() => L ? Ct.subscribe((re) => {
    var ye;
    re.type !== "cancel-speech" || re.conversationId !== L || (ye = ne.current) == null || ye.cancel();
  }) : void 0, [L]), W(() => {
    const F = (ye) => {
      if (!ae.current) return;
      const Se = B === "horizontal" ? Math.min(75, Math.max(25, ye.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, ye.clientY / window.innerHeight * 100));
      X.set({ splitRatio: Se / 100, layout: "split" });
    }, re = () => {
      ae.current = !1;
    };
    return window.addEventListener("mousemove", F), window.addEventListener("mouseup", re), () => {
      window.removeEventListener("mousemove", F), window.removeEventListener("mouseup", re);
    };
  }, [X, B]);
  const $e = (F) => X.set({ layout: F }), Fe = k ?? ge, rt = (F) => {
    K(F), A == null || A(F), F === "transcript" ? $e("transcript") : F === "avatar" ? $e("avatar") : A || $e("avatar");
  }, Be = ie.layout === "avatar" || ie.layout === "split", Je = /* @__PURE__ */ s("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: i || (h && Be ? /* @__PURE__ */ s(
    xm,
    {
      presence: Te,
      playbackStream: Ee,
      audioContext: ue,
      sceneMode: R,
      onHostReady: Pt
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ s(
    Et,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), Ye = Y.status === "live" || Y.status === "paused" || Y.status === "connecting", Xe = [...n].reverse().find((F) => {
    var re;
    return F.role === "assistant" && ((re = F.text) == null ? void 0 : re.trim());
  }), bn = typeof e.createSpeakTurn == "function", Br = !!(Xe != null && Xe.text) && bn, Yt = Ne.phase === "needs_setup" ? {
    message: Ne.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : Ne.phase === "error" ? { message: Ne.errorMessage || "Voice playback failed.", cta: null } : null, $n = /* @__PURE__ */ s(
    "div",
    {
      className: `nexus-chat__voice-status${Yt ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: Yt ? /* @__PURE__ */ u(vt, { children: [
        /* @__PURE__ */ s("span", { children: Yt.message }),
        Yt.cta === "setup" ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__icon-btn nexus-chat__icon-btn--label",
            style: { marginLeft: 8 },
            onClick: () => c == null ? void 0 : c(),
            children: "Set up voice"
          }
        ) : null
      ] }) : it || Y.errorMessage || `Status: ${Y.status}`
    }
  ), Jt = /* @__PURE__ */ u("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !T && He ? /* @__PURE__ */ s(
      Sm,
      {
        snapshot: He,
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
    ].map(([F, re]) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Fe === F ? " is-on" : ""}`,
        "aria-pressed": Fe === F,
        title: re,
        onClick: () => rt(F),
        children: re
      },
      F
    )),
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: Y.status === "live" || Y.status === "connecting",
        title: O ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void H(),
        children: [
          /* @__PURE__ */ s(Zi, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: Y.status === "live" ? "Connected" : Y.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    v ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${Ne.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !Br && !Ce,
        "aria-pressed": Ne.phase === "playing",
        title: Ce ? "Stop speaking" : Ne.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const F = ne.current;
          if (Ce) {
            F == null || F.cancel(), Ge(null);
            return;
          }
          if (!(Xe != null && Xe.text) || !F) {
            Ge(
              bn ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          Ge(null), q.current = Xe.id, Ut(Xe.id), F.speak(Xe.text);
        },
        children: [
          /* @__PURE__ */ s(va, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: Ne.phase === "playing" ? "Stop" : Ne.phase === "processing" ? "Preparing…" : Ne.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    v ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${V ? " is-on" : ""}${qe.speaking ? " is-speaking" : ""}${V && qe.standby ? " is-standby" : ""}`,
        "aria-pressed": V,
        title: V ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          V && qe.cancel(), me();
        },
        children: [
          /* @__PURE__ */ s(va, {}),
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
        onClick: () => he(!0),
        children: /* @__PURE__ */ s(el, {})
      }
    ) : null,
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${Y.muted ? " is-on" : ""}`,
        "aria-disabled": !Ye,
        "aria-pressed": !!Y.muted,
        title: Y.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!Ye) {
            Ge("No live call to mute.");
            return;
          }
          Ge(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ s(Qi, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: Y.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Y.paused ? " is-on" : ""}`,
        "aria-disabled": !Ye,
        "aria-pressed": !!Y.paused,
        title: Y.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!Ye) {
            Ge("No live call to pause.");
            return;
          }
          Ge(null), e.pauseOrResumeCall();
        },
        children: Y.paused ? "Resume" : "Pause"
      }
    ),
    Y.callSid ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
        title: "End call",
        onClick: () => void e.endCall({ agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", callSid: Y.callSid }),
        children: "End"
      }
    ) : null,
    /* @__PURE__ */ s(
      ol,
      {
        open: Ue,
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
        Y.status
      ] }),
      Be ? /* @__PURE__ */ s("div", { style: { width: "100%", height: 160 }, children: Je }) : null,
      Jt
    ] });
  const Xt = Z ?? J.text, vn = (Q || J.speaking) && Xt ? /* @__PURE__ */ s("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: Xt }) : null, _n = {
    speakingTurnId: pe,
    autoVoice: V,
    onCancelSpeak: () => {
      var F;
      (F = ne.current) == null || F.cancel(), qe.cancel();
    },
    onToggleAutoVoice: me,
    onOpenVoiceSettings: c
  };
  if (ie.layout === "avatar")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      Je,
      vn,
      Jt,
      $n
    ] }) });
  if (ie.layout === "transcript")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", children: [
      Jt,
      /* @__PURE__ */ s(xr, { turns: n, streaming: r, empty: "Transcript will appear here.", ..._n })
    ] }) });
  const Bt = Math.round(ie.splitRatio * 100);
  return /* @__PURE__ */ u(
    "div",
    {
      className: `nexus-chat__voice${B === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${Bt}%` },
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          Je,
          vn,
          Jt,
          $n
        ] }),
        /* @__PURE__ */ s(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              ae.current = !0;
            },
            "aria-hidden": !0
          }
        ),
        /* @__PURE__ */ s("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ s(xr, { turns: n, streaming: r, empty: "Transcript will appear here.", ..._n }) })
      ]
    }
  );
}
function Mm({ chat: e }) {
  var y;
  const [t, n] = N([]), [r, a] = N(null), [o, i] = N(""), [l, c] = N(""), [d, p] = N(""), [f, v] = N(""), [C, x] = N(null), h = se(async () => {
    const b = await e.listRooms();
    n(b);
  }, [e]);
  W(() => {
    h();
  }, [h]);
  const S = async () => {
    const { roomId: b } = await e.createRoom({
      title: o.trim() || "New room",
      type: "group"
    });
    i(""), await h();
    const _ = await e.getRoom(b);
    a(_);
  }, g = async (b) => {
    const _ = await e.getRoom(b.id);
    a(_), await e.streamInit({ roomId: b.id });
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
          onChange: (b) => i(b.target.value)
        }
      ),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: () => void S(), children: "Create" })
    ] }),
    t.map((b) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__contact",
        onClick: () => void g(b),
        children: /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: Ui(b) }),
          /* @__PURE__ */ u("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: [
            b.type || "group",
            " · ",
            b.participantCount ?? "?",
            " members"
          ] })
        ] })
      },
      b.id
    )),
    r ? /* @__PURE__ */ u("div", { style: { marginTop: 12, fontSize: 13, borderTop: "1px solid var(--nx-chat-border)", paddingTop: 12 }, children: [
      /* @__PURE__ */ s("strong", { children: r.title }),
      /* @__PURE__ */ u("div", { style: { marginTop: 6, color: "var(--nx-chat-muted)" }, children: [
        ((y = r.participants) == null ? void 0 : y.length) ?? 0,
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
            onClick: () => void e.createRoomInvite({ roomId: r.id }).then((b) => c(b.inviteCode)),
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
            onChange: (b) => v(b.target.value)
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const b = f.trim();
              b && e.sendMessage(b, { roomId: r.id }).then((_) => {
                _.ok ? (v(""), x(null)) : x(_.message || "Send failed");
              }).catch((_) => {
                x(_ instanceof Error ? _.message : "Send failed");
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
            onChange: (b) => p(b.target.value)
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
function Em(e) {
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
function Eo({ chat: e, turns: t }) {
  const n = Em(t), [r, a] = N(null);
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
const Rm = {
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
function Ro(e) {
  return Rm[String(e || "").toLowerCase()] ?? 30;
}
function Pm(e) {
  if (!e.length) return "idle";
  let t = e[0], n = Ro(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const a = e[r], o = Ro(a.status);
    o > n && (t = a, n = o);
  }
  return t.status || "running";
}
function Lm(e, t) {
  const n = Du(e), r = Ou(n, t);
  if (!r.length) return null;
  const a = Pm(r);
  return {
    count: r.length,
    worstStatus: a,
    runs: r,
    hasError: r.some((o) => !!o.error) || ["error", "failed", "timeout"].includes(String(a).toLowerCase())
  };
}
function Um(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const a = e.runs[0], o = (r = a == null ? void 0 : a.name) == null ? void 0 : r.trim();
    if (o) return `${o} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const $m = "#1a1d27", Pl = "#e8eaef", Bm = "#2a2f3d", Dm = 2e3, Om = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function Fm(e, t) {
  return e === !0 && t > 0;
}
function jm(e, t) {
  const n = String(e.status || "").toLowerCase(), r = Fu(n), a = n === "paused", o = n === "awaiting_approval", i = t.hasClient && !!(e.runId && String(e.runId).trim()), l = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: i && r && !a && !o,
    resume: i && a,
    cancel: i && r,
    openChat: l || i,
    steer: i && r
  };
}
function qm(e, t = Dm) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function vr(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function ua(e) {
  return `rgb(${vr(e.r)}, ${vr(e.g)}, ${vr(e.b)})`;
}
function qt(e) {
  return Number.parseInt(e, 16);
}
function mr(e) {
  const t = String(e || "").trim().toLowerCase();
  if (!t) return null;
  if (t === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
  const n = t.match(/^#([0-9a-f]{3,8})$/);
  if (n) {
    const a = n[1];
    if (a.length === 3 || a.length === 4) {
      const o = qt(a[0] + a[0]), i = qt(a[1] + a[1]), l = qt(a[2] + a[2]), c = a.length === 4 ? qt(a[3] + a[3]) / 255 : 1;
      return { r: o, g: i, b: l, a: c };
    }
    return a.length === 6 || a.length === 8 ? {
      r: qt(a.slice(0, 2)),
      g: qt(a.slice(2, 4)),
      b: qt(a.slice(4, 6)),
      a: a.length === 8 ? qt(a.slice(6, 8)) / 255 : 1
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
function Hm(e) {
  const t = (n) => {
    const r = vr(n) / 255;
    return r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * t(e.r) + 0.7152 * t(e.g) + 0.0722 * t(e.b);
}
function Po(e, t) {
  const n = e.a + t.a * (1 - e.a);
  if (n <= 0) return { r: t.r, g: t.g, b: t.b, a: 1 };
  const r = (a, o) => (a * e.a + o * t.a * (1 - e.a)) / n;
  return { r: r(e.r, t.r), g: r(e.g, t.g), b: r(e.b, t.b), a: 1 };
}
function Wm(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function zm(e) {
  return Hm(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function Vm(e) {
  const t = mr(e.text) ?? mr(Pl), n = mr(e.surface), r = mr(e.border), a = n && n.a >= 0.92 ? { ...n, a: 1 } : zm(t), o = n ? Po(n, a) : a, i = r && r.a >= 0.2 ? Po(r, o) : Wm({ ...t }, o, 0.35);
  return {
    backgroundColor: ua(o),
    color: ua({ ...t }),
    borderColor: ua(i)
  };
}
function Km(e) {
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
    surface: (a == null ? void 0 : a.backgroundColor) || $m,
    text: (a == null ? void 0 : a.color) || Pl,
    border: (a == null ? void 0 : a.borderTopColor) || Bm
  };
  return n.remove(), o;
}
function Gm({
  run: e,
  busy: t,
  controls: n,
  onPause: r,
  onResume: a,
  onCancel: o,
  onOpen: i,
  onSteer: l
}) {
  var C, x, h;
  const [c, d] = N("steer"), [p, f] = N(""), v = p.trim().length > 0 && !t;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: ((C = e.name) == null ? void 0 : C.trim()) || e.mission }),
      (x = e.name) != null && x.trim() && ((h = e.description) != null && h.trim()) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.description }) : null,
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
          S.preventDefault(), v && l(p, c).then((g) => {
            g && f("");
          });
        },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: Om.map((S) => /* @__PURE__ */ s(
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
                onChange: (S) => f(S.target.value)
              }
            ),
            /* @__PURE__ */ s("button", { type: "submit", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: !v, children: "Send" })
          ] })
        ]
      }
    ) : null
  ] });
}
function da(e) {
  return e instanceof Error ? e.message : String(e);
}
function Lo({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, a] = N(!1), [o, i] = N(null), [l, c] = N(null), d = G(null), p = G(null), f = $c(), v = Lm(n), C = (v == null ? void 0 : v.runs.length) ?? 0, x = Fm(r, C);
  if (Ri(() => {
    const y = p.current, b = d.current;
    if (!x || !y || !b) return;
    const _ = Vm(Km(b));
    y.style.backgroundColor = _.backgroundColor, y.style.backgroundImage = "none", y.style.color = _.color, y.style.borderColor = _.borderColor;
  }, [x, C]), W(() => {
    if (!x) return;
    const y = (_) => {
      _.key === "Escape" && a(!1);
    }, b = (_) => {
      const k = d.current;
      !k || k.contains(_.target) || a(!1);
    };
    return document.addEventListener("keydown", y), document.addEventListener("pointerdown", b), () => {
      document.removeEventListener("keydown", y), document.removeEventListener("pointerdown", b);
    };
  }, [x]), !v)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const h = async (y, b) => {
    if (!(!t || !b.runId)) {
      c(b.id), i(null);
      try {
        await y(t, { runId: b.runId, workloadId: b.runId });
      } catch (_) {
        i(da(_));
      } finally {
        c(null);
      }
    }
  }, S = async (y) => {
    c(y.id), i(null);
    try {
      let b = y.linkedConversationId || null;
      if (!b && t && y.runId && (b = (await qu(t, { runId: y.runId, workloadId: y.runId })).linkedConversationId || null), !b) {
        i("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await ji(t, e, b);
      else {
        const _ = await e.listMessages(b);
        e.rehydrateTurns(
          _.map((k) => ({
            id: k.id,
            role: String(k.role || "assistant"),
            content: String(k.content ?? k.text ?? "")
          })),
          { conversationId: b, detachStream: !0 }
        );
      }
      a(!1);
    } catch (b) {
      i(da(b));
    } finally {
      c(null);
    }
  }, g = async (y, b, _) => {
    if (!t || !y.runId) return !1;
    const k = qm(b);
    if (!k.ok)
      return i(k.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(y.id), i(null);
    try {
      return await ju(t, {
        runId: y.runId,
        workloadId: y.runId,
        text: k.text,
        delivery: _
      }), !0;
    } catch (A) {
      return i(da(A)), !1;
    } finally {
      c(null);
    }
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      className: `nexus-chat__subagents${x ? " nexus-chat__subagents--open" : ""}`,
      "data-nexus-surface": "subagents",
      "data-open": x ? "true" : "false",
      role: "region",
      "aria-label": "Sub-agents",
      children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: `nexus-chat__chip nexus-chat__chip--clickable${v.hasError ? " nexus-chat__chip--warn" : ""}`,
            "aria-expanded": x,
            "aria-controls": f,
            onClick: (y) => {
              y.preventDefault(), y.stopPropagation(), a((b) => !b);
            },
            children: Um(v)
          }
        ),
        x ? /* @__PURE__ */ u(
          "div",
          {
            ref: p,
            id: f,
            className: "nexus-chat__subagents-overlay",
            role: "dialog",
            "aria-label": "Sub-agent details",
            children: [
              v.runs.map((y) => {
                const b = jm(y, { hasClient: !!t });
                return /* @__PURE__ */ s(
                  Gm,
                  {
                    run: y,
                    busy: l === y.id,
                    controls: b,
                    onPause: () => void h(zu, y),
                    onResume: () => void h(Wu, y),
                    onCancel: () => void h(Hu, y),
                    onOpen: () => void S(y),
                    onSteer: (_, k) => g(y, _, k)
                  },
                  y.id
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
function Ym(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null || r == null ? null : Math.min(100, Math.max(0, Math.round(n / r * 100)));
}
function Uo(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null && r == null ? "—" : r == null ? n != null && n > 0 ? `${n} tok` : "—" : `${n ?? 0} / ${r} tok`;
}
function dn({
  usage: e,
  compact: t = !1,
  title: n = "Context usage and prompt-cache hit rate"
}) {
  const r = Pa(e);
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
function Ll(e, t) {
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
function Jm({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: a,
  voiceCostCurrency: o
}) {
  const [i, l] = N(!1), [c, d] = N(null), [p, f] = N(!1), [v, C] = N(null), [x, h] = N([]), [S, g] = N(!1), [y, b] = N(null), [_, k] = N(null), [A, U] = N(!1), $ = e == null ? void 0 : e.usage, L = e == null ? void 0 : e.credits, I = e == null ? void 0 : e.spendLimits, R = $ == null ? void 0 : $.tokensUsed, M = $ == null ? void 0 : $.maxContextTokens, B = Ym(R, M), D = [];
  B != null && D.push(`${B}%`), D.push(Uo(R, M));
  const O = (($ == null ? void 0 : $.displayCostMinor) ?? ($ == null ? void 0 : $.costCents) ?? null ?? 0) + (a ?? 0);
  O > 0 && D.push(Ll(O, ($ == null ? void 0 : $.displayCurrency) ?? o ?? null)), (L == null ? void 0 : L.availableCents) != null && D.push(`bal ${(L.availableCents / 100).toFixed(2)}`), I != null && I.reached && D.push("limit reached");
  const J = r || (e == null ? void 0 : e.conversationId) || null, V = se(async () => {
    if (!(!(n != null && n.send) || !J)) {
      f(!0), C(null);
      try {
        const X = await n.send("anx.communicate.conversations.context-details", {
          conversationId: J
        });
        d((X == null ? void 0 : X.responseObject) || (X == null ? void 0 : X.data) || null);
      } catch (X) {
        C(X instanceof Error ? X.message : "Failed to load context details");
      } finally {
        f(!1);
      }
    }
  }, [n, J]), me = se(async () => {
    if (!(n != null && n.send) || !J) {
      h([]);
      return;
    }
    g(!0);
    try {
      const X = await n.send("anx.ai-agents.elevations.list", {
        conversationId: J,
        status: ["active", "pending"]
      }), ie = (X == null ? void 0 : X.responseObject) || (X == null ? void 0 : X.data) || [];
      h(Array.isArray(ie) ? ie : []);
    } catch {
      h([]);
    } finally {
      g(!1);
    }
  }, [n, J]);
  return W(() => {
    i && (V(), me());
  }, [i, V, me]), !e || !D.length ? null : /* @__PURE__ */ u(vt, { children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => l(!0),
        title: "Context & cost",
        children: D.join(" · ")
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
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-pct-value", children: B == null ? "—" : `${B}%` }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: Uo(R, M) }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(dn, { usage: $ }) })
          ] }),
          p ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          v ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: v }) : null,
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
            !S && !x.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "None" }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-list", children: x.map((X) => /* @__PURE__ */ u("li", { children: [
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
                  disabled: y === X.elevationId,
                  onClick: () => {
                    n != null && n.send && (b(X.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: X.elevationId }).then(() => me()).catch(
                      (ie) => C(ie instanceof Error ? ie.message : "Revoke failed")
                    ).finally(() => b(null)));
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
                disabled: !J || A,
                onClick: () => {
                  J && (U(!0), k(null), t.compactConversation({ conversationId: J }).then(() => {
                    V();
                  }).catch((X) => {
                    k(X instanceof Error ? X.message : "Compact failed");
                  }).finally(() => U(!1)));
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
                  V(), me();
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
const ha = [
  { id: "brain", title: "Brain" },
  { id: "memory", title: "Memory" },
  { id: "automations", title: "Automations" },
  { id: "cost", title: "Cost" },
  { id: "proxy-key", title: "Proxy key" }
];
function Xm() {
  const [e, t] = N("brain"), n = ha.find((r) => r.id === e) || ha[0];
  return /* @__PURE__ */ u("div", { style: { display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }, children: [
    /* @__PURE__ */ s("nav", { className: "nexus-chat__admin-nav", "aria-label": "Admin", children: ha.map((r) => /* @__PURE__ */ s(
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
function Qm(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function Ul(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function Ha(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function $l(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function Bl(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function Wa(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const Zm = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function Ie(e, t) {
  return `${Zm}/${e}/${t}`;
}
function Dl(e) {
  return {
    deepseek: { label: "DeepSeek", color: "#4d6bfe", iconUrl: Ie(e, "deepseek.png") },
    openai: { label: "OpenAI", color: "#10a37f", iconUrl: Ie(e, "openai.png") },
    gpt: { label: "OpenAI", color: "#10a37f", iconUrl: Ie(e, "openai.png") },
    anthropic: { label: "Anthropic", color: "#d4a27f", iconUrl: Ie(e, "anthropic.png") },
    claude: { label: "Anthropic", color: "#d4a27f", iconUrl: Ie(e, "claude.png") },
    google: { label: "Google", color: "#4285f4", iconUrl: Ie(e, "gemini-color.png") },
    gemini: { label: "Google", color: "#4285f4", iconUrl: Ie(e, "gemini-color.png") },
    "meta-llama": { label: "Meta", color: "#0668e1", iconUrl: Ie(e, "meta-color.png") },
    meta: { label: "Meta", color: "#0668e1", iconUrl: Ie(e, "meta-color.png") },
    llama: { label: "Meta", color: "#0668e1", iconUrl: Ie(e, "meta-color.png") },
    mistralai: { label: "Mistral", color: "#ff7000", iconUrl: Ie(e, "mistral.png") },
    mistral: { label: "Mistral", color: "#ff7000", iconUrl: Ie(e, "mistral.png") },
    qwen: { label: "Qwen", color: "#615ced", iconUrl: Ie(e, "qwen-color.png") },
    alibaba: { label: "Qwen", color: "#615ced", iconUrl: Ie(e, "qwen-color.png") },
    xai: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: Ie(e, "xai.png") },
    grok: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: Ie(e, "grok.png") },
    cohere: { label: "Cohere", color: "#39594d", iconUrl: Ie(e, "cohere-color.png") },
    perplexity: { label: "Perplexity", color: "#22b8cd", iconUrl: Ie(e, "perplexity-color.png") },
    moonshot: { label: "Moonshot", color: "#161616", iconUrl: Ie(e, "moonshot.png") },
    moonshotai: { label: "Moonshot", color: "#161616", iconUrl: Ie(e, "moonshot.png") },
    amazon: { label: "Amazon", color: "#ff9900", iconUrl: Ie(e, "aws.png") },
    aws: { label: "Amazon", color: "#ff9900", iconUrl: Ie(e, "aws.png") },
    bedrock: { label: "Amazon", color: "#ff9900", iconUrl: Ie(e, "bedrock.png") },
    azure: { label: "Azure", color: "#0078d4", iconUrl: Ie(e, "azure.png") },
    azureai: { label: "Azure", color: "#0078d4", iconUrl: Ie(e, "azureai.png") },
    microsoft: { label: "Microsoft", color: "#00a4ef", iconUrl: Ie(e, "microsoft.png") },
    together: { label: "Together", color: "#0f6fff", iconUrl: Ie(e, "together.png") },
    togethercomputer: { label: "Together", color: "#0f6fff", iconUrl: Ie(e, "together.png") },
    fireworks: { label: "Fireworks", color: "#5019c5", iconUrl: Ie(e, "fireworks.png") },
    "fireworks-ai": { label: "Fireworks", color: "#5019c5", iconUrl: Ie(e, "fireworks.png") },
    huggingface: { label: "Hugging Face", color: "#ffd21e", iconUrl: Ie(e, "huggingface.png") },
    nvidia: { label: "NVIDIA", color: "#76b900", iconUrl: Ie(e, "nvidia-color.png") },
    openrouter: { label: "OpenRouter", color: "#6566f1", iconUrl: Ie(e, "openrouter.png") }
  };
}
const ep = Dl("dark"), tp = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function Ol(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function $o(e) {
  const t = Ol(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function np(e, t) {
  const n = Ol(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function rp(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function Ur(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? ep : Dl("light"), r = Wa(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), o = a && !tp.has(a) ? a : "";
  if (r) {
    const c = o || $o(e.modelId) || "model";
    return {
      prefix: c,
      label: o || c,
      color: "#8a96a3",
      iconUrl: r
    };
  }
  const i = o || $o(e.modelId);
  if (!i) return { prefix: "", label: "Model", color: "#8a96a3" };
  const l = n[i];
  return l ? { prefix: i, ...l } : { prefix: i, label: i, color: rp(i) };
}
const Fl = "nexus-chat-model-recent", jl = 5;
function Na() {
  try {
    const e = localStorage.getItem(Fl);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, jl) : [];
  } catch {
    return [];
  }
}
function ap(e) {
  const t = e.trim();
  if (!t) return Na();
  const n = [t, ...Na().filter((r) => r !== t)].slice(0, jl);
  try {
    localStorage.setItem(Fl, JSON.stringify(n));
  } catch {
  }
  return n;
}
const ql = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), sp = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, op = /^\d{10,}-[a-z0-9]+$/i;
function kr(e) {
  const t = String(e ?? "").trim();
  return !!t && (sp.test(t) || op.test(t));
}
function $r(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !ql.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: Wa(e.iconUrl)
  };
}
const ip = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function Bo(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function lp(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = ip.exec(n);
  if (!r) return n;
  const a = r[2].trim();
  if (!a) return n;
  const o = Bo(r[1]);
  return !o || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map(Bo).filter(Boolean).includes(o) ? n : a;
}
function za(e) {
  const t = String(e.label ?? "").trim(), n = t && !kr(t) ? t : "", r = np(e.externalModelId || e.id), a = n || (kr(r) ? "" : r), o = Ur($r(e));
  return lp(a, o) || a;
}
function cp(e) {
  const t = String(e.externalModelId ?? "").trim();
  if (t) {
    if (t.includes("/")) return t;
    const r = String(e.providerId ?? "").trim().toLowerCase();
    return r && !ql.has(r) ? `${r}/${t}` : t;
  }
  const n = String(e.id ?? "").trim().replace(/^static:/i, "").trim();
  return !n || n.includes("::") || kr(n) ? null : n;
}
function Hl(e) {
  const t = String(e.label ?? "").trim(), n = t && !kr(t) ? t : za(e), r = cp(e), a = [];
  return n && a.push(n), r && r !== n && a.push(r), a.length ? a.join(`
`) : null;
}
function Va(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function Ka(e) {
  const t = Va(e);
  if (t != null) {
    const a = $l(t);
    return a === "—" ? null : a === "free" ? "free" : `${a}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = Ku(Gu(n));
  return r && r !== "–" ? r : Bl(n) || null;
}
function Wl(e) {
  const t = [], n = (r, a, o) => {
    if (typeof o != "number" || !Number.isFinite(o)) return;
    const i = $l(o);
    if (i === "—") return;
    const l = i === "free" ? "free" : `${i}/M`;
    t.push({ key: r, label: a, text: l, tone: Ha(o), value: o });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function Ga(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = Qm(e);
  return t === "—" ? null : t;
}
const Do = {
  public_cloud: "Public cloud",
  managed_cloud: "Managed cloud",
  private_cloud: "Private cloud",
  edge_processing: "Edge"
};
function zl(e, t) {
  const n = Array.isArray(e) ? e.map((a) => String(a)) : [];
  return [...new Set(n)].filter((a) => a in Do).map((a) => {
    const o = Vu[a] || a, i = Do[a], l = !!(t != null && t.preferred && t.preferred === a);
    return {
      key: a,
      short: o,
      icon: a === "edge_processing" ? "☀" : void 0,
      label: l ? `${i} (preferred)` : i,
      preferred: l
    };
  });
}
function Uy(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in Zr).map((r) => ({
    key: r,
    short: Zr[r].short,
    label: Zr[r].label
  }));
}
function fa(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function up(e) {
  const t = e.costCurrency || "USD", n = [], r = fa(e.inputPerM, t), a = fa(e.outputPerM, t), o = fa(e.cachedPerM, t);
  if (r && n.push(`In: ${r}`), a && n.push(`Out: ${a}`), o) {
    const c = e.cachedPerMSource === "derived";
    n.push(`Cached: ${o}${c ? " (est. 10% of input)" : ""}`);
  }
  const i = e.chatPriceCreditsPerMillion, l = Bl(i);
  return l && n.push(`Billing: ${l}`), {
    lines: n,
    hasUsd: !!(r || a || o),
    hasCredits: !!l
  };
}
function Vl(e) {
  const { lines: t } = up(e);
  return t.length ? t.join(`
`) : null;
}
function Nr({ models: e, value: t, loading: n, disabled: r, onChange: a }) {
  const o = G(null), [i, l] = N(!1), [c, d] = N(""), [p, f] = N({ left: 0, top: 0, width: 520 }), [v, C] = N(
    () => typeof localStorage > "u" ? [] : Na()
  ), x = fe(() => {
    const M = /* @__PURE__ */ new Map();
    for (const B of e) M.set(B.id, B);
    return M;
  }, [e]), h = fe(() => {
    const M = [];
    for (const B of v) {
      const D = x.get(B);
      D && M.push(D);
    }
    return M.slice(0, 5);
  }, [v, x]), S = fe(() => {
    const M = c.trim().toLowerCase();
    return M ? e.filter((B) => `${B.id} ${B.label} ${B.externalModelId || ""} ${B.providerId || ""}`.toLowerCase().includes(M)) : e;
  }, [e, c]), g = t && x.get(t) || null, y = se(() => {
    const M = o.current;
    if (!M) return;
    const B = M.getBoundingClientRect(), D = Math.max(280, window.innerWidth - 16), T = Math.max(480, Math.round(B.width + 300)), O = Math.min(680, T, D);
    let J = B.right - O;
    J = Math.max(8, Math.min(J, window.innerWidth - O - 8));
    let V = B.bottom + 4;
    const me = 420;
    V + me > window.innerHeight - 8 && (V = Math.max(8, B.top - me - 4)), f({ left: J, top: V, width: O });
  }, []);
  W(() => {
    if (!i) return;
    y();
    function M(D) {
      D.key === "Escape" && l(!1);
    }
    function B(D) {
      var O;
      const T = document.getElementById("nexus-chat-model-menu");
      (O = o.current) != null && O.contains(D.target) || T != null && T.contains(D.target) || l(!1);
    }
    return window.addEventListener("keydown", M), window.addEventListener("mousedown", B), window.addEventListener("resize", y), () => {
      window.removeEventListener("keydown", M), window.removeEventListener("mousedown", B), window.removeEventListener("resize", y);
    };
  }, [i, y]);
  function b(M) {
    M && C(ap(M)), a(M), l(!1), d("");
  }
  const _ = n ? "Loading…" : e.length ? g ? za(g) : "Agent default" : "No LLM catalog", k = g ? Ur($r(g)) : null, A = g ? Wl(g) : [], U = g && !A.length ? Ka(g) : null, $ = g ? Ga(g.intelligenceIndex) : null, L = g ? Hl(g) : null, I = g ? Vl(g) : null, R = g ? zl(g.availableHostingTypes, { preferred: g.preferredHostingType }) : [];
  return /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker", ref: o, children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat-model-picker-trigger",
        disabled: r || n || !e.length,
        "aria-haspopup": "listbox",
        "aria-expanded": i,
        title: L || void 0,
        "aria-label": L || void 0,
        onClick: () => {
          r || n || !e.length || l((M) => !M);
        },
        children: [
          k ? /* @__PURE__ */ s(Kl, { provider: k }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-trigger-label", children: _ }),
          A.length || U || $ || R.length ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            R.length ? /* @__PURE__ */ s(Gl, { badges: R }) : null,
            A.length || U ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-price-col", title: I || "Catalog price", children: [
              A.map((M) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${M.tone}`, children: [
                /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: M.label }),
                " ",
                M.text
              ] }, M.key)),
              !A.length && U ? /* @__PURE__ */ s(
                "span",
                {
                  className: `nexus-chat-model-price ${Ha(
                    (g ? Va(g) : null) ?? (g == null ? void 0 : g.chatPriceCreditsPerMillion)
                  )}`,
                  children: U
                }
              ) : null
            ] }) : null,
            $ ? /* @__PURE__ */ s("span", { className: `nexus-chat-model-intel ${Ul(g == null ? void 0 : g.intelligenceIndex)}`, title: "Intelligence score", children: $ }) : null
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
              onChange: (M) => d(M.target.value)
            }
          ) }),
          h.length && !c.trim() ? /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker-recent", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat-model-picker-section-label", children: "Recent" }),
            h.map((M) => /* @__PURE__ */ s(
              Oo,
              {
                model: M,
                active: M.id === t,
                onSelect: () => b(M.id)
              },
              `recent-${M.id}`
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
                onClick: () => b(null),
                children: /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-name", children: /* @__PURE__ */ s("strong", { children: "Agent default" }) })
              }
            ),
            S.map((M) => /* @__PURE__ */ s(Oo, { model: M, active: M.id === t, onSelect: () => b(M.id) }, M.id)),
            S.length ? null : /* @__PURE__ */ s("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function Kl({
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
function Gl({ badges: e }) {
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
function Oo({
  model: e,
  active: t,
  onSelect: n
}) {
  const r = Ur($r(e)), a = za(e), o = Hl(e), i = Wl(e), l = i.length ? null : Ka(e), c = Ga(e.intelligenceIndex), d = Vl(e), p = zl(e.availableHostingTypes, {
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
          /* @__PURE__ */ s(Kl, { provider: r }),
          /* @__PURE__ */ s("strong", { children: a })
        ] }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-hosting", children: /* @__PURE__ */ s(Gl, { badges: p }) }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-intel", children: c ? /* @__PURE__ */ s(
          "span",
          {
            className: `nexus-chat-model-intel ${Ul(e.intelligenceIndex)}`,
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
              className: `nexus-chat-model-price ${Ha(Va(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: l
            }
          ) : null
        ] })
      ]
    }
  );
}
const dp = 1e5, hp = 0.1;
function fp(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function mp(e) {
  const t = String(e || "").trim().toLowerCase().replace(/[^a-z_]/g, "");
  return t === "cache_read" || t === "token_in_cache_read" || t === "token_cache_read" || t === "cached_input" || t === "input_cache_read";
}
function wr(e) {
  const t = [e.costPricing, e.suggestedCostPricing], n = [];
  for (const r of t)
    if (Array.isArray(r))
      for (const a of r) a && typeof a == "object" && n.push(a);
    else r && typeof r == "object" && n.push(r);
  return n;
}
function Yl(e) {
  return typeof e != "number" || !Number.isFinite(e) ? null : e / dp * 1e6;
}
function wa(e, t) {
  const n = t === "input" ? "token_in" : "token_out";
  for (const a of wr(e)) {
    const o = t === "input" ? a.inputUsdPerMillion ?? a.input_per_m ?? a.inputPerMillion : a.outputUsdPerMillion ?? a.output_per_m ?? a.outputPerMillion;
    if (typeof o == "number" && Number.isFinite(o)) return o;
  }
  const r = t === "input" ? e.inputUsdPerMillion ?? e.input_per_m : e.outputUsdPerMillion ?? e.output_per_m;
  if (typeof r == "number" && Number.isFinite(r)) return r;
  for (const a of wr(e)) {
    if (fp(a.unit) !== n) continue;
    const o = Yl(a.unitPriceMillicents);
    if (o != null) return o;
  }
  return null;
}
function pp(e) {
  const t = wr(e);
  for (const r of t) {
    if (!mp(r.unit)) continue;
    const a = Yl(r.unitPriceMillicents);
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
function gp(e) {
  const t = pp(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = wa(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * hp, source: "derived" };
}
function yp(e) {
  for (const t of wr(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function bp(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const vp = [
  "public_cloud",
  "managed_cloud",
  "private_cloud",
  "edge_processing"
], Fo = {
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
function Sa(e) {
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(vp), r = [];
  for (const a of t) {
    const o = String(a ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), i = Fo[o] || Fo[o.replace(/_cloud$/, "")];
    i && n.has(i) && !r.includes(i) && r.push(i);
  }
  return r;
}
function _p(e) {
  const t = Sa(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : Sa(e.preferredHostingType);
}
function Jl(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((i) => String(i)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, a = Sa(
    e.preferredHostingType || e.hostingType
  )[0], o = gp(e);
  return {
    id: t,
    modelRef: typeof e.modelRef == "string" ? e.modelRef : void 0,
    label: String(e.catalogDisplayName || e.displayName || e.name || e.label || t),
    externalModelId: e.externalModelId != null ? String(e.externalModelId) : void 0,
    providerId: e.providerId != null ? String(e.providerId) : null,
    // http(s) URLs only — a `data:`/base64 payload is dropped here so it can
    // never ride into a picker list (and the row falls back to the letter badge).
    iconUrl: Wa(
      typeof e.iconUrl == "string" ? e.iconUrl : typeof e.providerIconUrl == "string" ? e.providerIconUrl : typeof e.logoUrl == "string" ? e.logoUrl : null
    ),
    intelligenceIndex: bp(e),
    inputPerM: wa(e, "input"),
    outputPerM: wa(e, "output"),
    cachedPerM: o.cachedPerM,
    cachedPerMSource: o.source,
    costCurrency: yp(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: a,
    availableHostingTypes: _p(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((i) => String(i)) : void 0
  };
}
function xp(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of [...t, ...e]) {
    const a = Jl(r);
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
      availableHostingTypes: Xl(
        o.availableHostingTypes,
        a.availableHostingTypes
      ),
      preferredHostingType: a.preferredHostingType || o.preferredHostingType,
      iconUrl: a.iconUrl || o.iconUrl,
      providerId: a.providerId || o.providerId,
      dataPolicyBadges: Ql(o.dataPolicyBadges, a.dataPolicyBadges)
    });
  }
  return [...n.values()].filter(
    (r) => Yu({
      capabilities: r.capabilities,
      category: r.category,
      externalModelId: r.externalModelId
    })
  );
}
function Xl(e, t) {
  const n = [...e];
  for (const r of t) n.includes(r) || n.push(r);
  return n;
}
function Ql(e, t) {
  const n = [];
  for (const r of [...e ?? [], ...t ?? []])
    r && !n.includes(r) && n.push(r);
  return n.length ? n : void 0;
}
const Ip = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), jo = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function Zl(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), a = [t, n, r].filter(Boolean), o = [];
  for (const i of a)
    o.push(i), !i.startsWith("~") && !i.startsWith("openrouter/") && o.push(`openrouter/${i}`);
  return [...new Set(o)];
}
function Cp(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), a = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", o = /* @__PURE__ */ new Set();
  for (const i of [n, a, r, t]) {
    for (const c of Zl(i)) o.add(c);
    const l = String(i || "").trim();
    l && o.add(l);
  }
  return o;
}
function kp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of [
      n.id,
      n.modelRef,
      n.externalModelId,
      String(n.modelRef || "").replace(/^static:/, ""),
      ...Zl(n.externalModelId)
    ]) {
      const a = String(r || "").trim();
      a && !t.has(a) && t.set(a, n);
      const o = a.toLowerCase();
      o && !t.has(o) && t.set(o, n);
    }
  return t;
}
function Np(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function wp(e, t) {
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
function Sp(e) {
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
function Ap(e, t) {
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
    availableHostingTypes: Xl(
      e.availableHostingTypes,
      t.availableHostingTypes
    ),
    dataPolicyBadges: Ql(e.dataPolicyBadges, t.dataPolicyBadges)
  };
}
function Tp(e) {
  var o;
  const t = Sp(e.entitlementsPayload || {}), n = xp(e.availableRows || [], e.catalogRows || []), r = kp(n), a = /* @__PURE__ */ new Map();
  for (const i of t) {
    const l = String(i.id || i._id || i.modelId || "").trim();
    if (!l) continue;
    const c = i.subscriptionId ? String(i.subscriptionId) : "", d = String(i.source || "").trim(), p = Array.isArray(i.routes) && i.routes.length > 0;
    if (!c && !p || d && !Ip.has(d) && !l.startsWith("private::") && !l.startsWith("reseller::") && !p)
      continue;
    const f = Np(r, Cp(i)), v = wp(i, f);
    if (!v) continue;
    const C = (f != null && f.id && jo.test(String(f.id)) ? String(f.id) : null) || (i.inferenceCatalogModelId && jo.test(String(i.inferenceCatalogModelId)) ? String(i.inferenceCatalogModelId) : null), x = C || (f == null ? void 0 : f.id) || v, h = C || (f != null && f.id ? f.id : x.startsWith("static:") ? x : `static:${x}`), S = Array.isArray(i.routes) ? i.routes : [], g = (o = S.find((_) => Array.isArray(_.pricing) && _.pricing.length)) == null ? void 0 : o.pricing, y = S.map((_) => _.hostingType || _.preferredHostingType).find((_) => typeof _ == "string" && _), b = Jl({
      ...i,
      id: x,
      modelRef: h,
      displayName: (f == null ? void 0 : f.label) || i.name || i.displayName || v,
      name: (f == null ? void 0 : f.label) || i.name || i.displayName || v,
      category: i.category || (f == null ? void 0 : f.category) || "chat",
      capabilities: i.capabilities || (f == null ? void 0 : f.capabilities),
      externalModelId: i.externalModelId || (f == null ? void 0 : f.externalModelId) || v,
      preferredHostingType: i.preferredHostingType || y || (f == null ? void 0 : f.preferredHostingType),
      availableHostingTypes: i.availableHostingTypes || (f == null ? void 0 : f.availableHostingTypes),
      hostingType: i.hostingType || y || (f == null ? void 0 : f.preferredHostingType),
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
    b && (b.modelRef = h, f ? a.set(x, Ap(b, { ...f, id: x, modelRef: h })) : a.set(x, { ...b, id: x, modelRef: h }));
  }
  return [...a.values()];
}
function pr(e) {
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
function qo(e) {
  return !(!e || typeof e != "object" || "ok" in e && e.ok === !1);
}
function Ho(e) {
  return !e || typeof e != "object" ? !0 : e.ok !== !0;
}
function Mp(e) {
  if (e && typeof e == "object") {
    const t = e;
    if (typeof t.message == "string" && t.message.trim()) return t.message;
    if (typeof t.error == "string" && t.error.trim()) return t.error;
  }
  return "entitlements.list failed";
}
function Wo(e) {
  return Array.isArray(e.models) ? e.models : Array.isArray(e.items) ? e.items : [];
}
function Ep(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function Rp(e, t) {
  const n = typeof (t == null ? void 0 : t.employeeId) == "string" ? t.employeeId.trim() : "", [r, a] = await Promise.all([
    e.send("anx.inference.models.available", {}),
    e.send("anx.inference.models.list", { publishedOnly: !1 })
  ]);
  let o = await e.send(
    "anx.ai-agents.entitlements.list",
    n ? { employeeId: n } : {}
  );
  if (n) {
    const v = pr(o);
    (Ho(o) || !Ep(v)) && (o = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (Ho(o))
    throw new Error(Mp(o));
  const i = qo(r) ? Wo(pr(r)) : [], l = qo(a) ? Wo(pr(a)) : [], c = pr(o), d = Tp({
    availableRows: i,
    catalogRows: l,
    entitlementsPayload: c
  }), p = c.defaultModel ?? c.defaultModelId, f = typeof p == "string" && p.trim() ? p.trim() : null;
  return Object.assign(d, { defaultModelId: f });
}
function Pp(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((d) => d.id === n || d.modelRef === n), a = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, o = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, i = String(o).replace(/^static:/i, "");
  let l;
  a.test(i) ? l = i : String(o).startsWith("static:") ? l = String(o) : l = `static:${i}`;
  const c = { modelId: l };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const Lp = Object.freeze({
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
}), Up = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function $p(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function Aa(e, t) {
  const n = $p(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, Lp) || "");
}
function zo(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${Up}"></head><body>${t}</body></html>`;
}
function Bp(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return Aa(typeof n == "string" ? n : "", t.purify);
}
function Dp(e = {}) {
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
const Ve = Object.freeze({
  TEXT: "text",
  MARKDOWN: "markdown",
  HTML: "html",
  PDF: "pdf",
  IMAGE: "image",
  OFFICE_WORD: "office-word",
  OFFICE_SHEET: "office-sheet",
  OFFICE_SLIDE: "office-slide",
  OTHER: "other"
}), Op = /^image\//, Fp = /^application\/pdf$/, jp = /^(text\/html|application\/xhtml\+xml)$/, qp = /^(text\/markdown|text\/x-markdown)$/, Hp = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, Wp = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), zp = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), Vp = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function Kp(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return Op.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? Ve.IMAGE : Fp.test(n) || /\.pdf$/i.test(r) ? Ve.PDF : jp.test(n) || /\.html?$/i.test(r) ? Ve.HTML : qp.test(n) || /\.md$/i.test(r) ? Ve.MARKDOWN : Wp.has(n) || /\.(docx|doc|odt)$/i.test(r) ? Ve.OFFICE_WORD : zp.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? Ve.TEXT : Ve.OFFICE_SHEET : Vp.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? Ve.OFFICE_SLIDE : Hp.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? Ve.TEXT : Ve.OTHER;
}
const ma = 2e5;
function Gp(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function Yp(e) {
  const n = await (await import("./jszip.min-DN0gYE6Q.js").then((l) => l.j)).default.loadAsync(e), r = Object.keys(n.files).filter((l) => /^ppt\/slides\/slide\d+\.xml$/i.test(l)).sort((l, c) => {
    var f, v;
    const d = Number(((f = l.match(/slide(\d+)/i)) == null ? void 0 : f[1]) || 0), p = Number(((v = c.match(/slide(\d+)/i)) == null ? void 0 : v[1]) || 0);
    return d - p;
  }), a = [], o = Object.keys(n.files).filter((l) => l.startsWith("ppt/media/"));
  for (const l of o.slice(0, 12)) {
    const c = await n.file(l).async("blob");
    (c.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|emf|wmf)$/i.test(l)) && (/\.(png|jpe?g|gif|webp)$/i.test(l) || c.type.startsWith("image/")) && a.push(URL.createObjectURL(c));
  }
  const i = [];
  for (let l = 0; l < r.length; l += 1) {
    const c = r[l], d = await n.file(c).async("string"), p = Gp(d);
    i.push({ index: l + 1, text: p, images: l === 0 ? a : [] });
  }
  return i;
}
async function Jp(e, t) {
  const n = Kp(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
  if (!r && n !== Ve.OTHER)
    return { kind: "other", downloadUrl: null, message: "No URL available for this file." };
  if (n === Ve.IMAGE && r)
    return { kind: "image", objectUrl: r };
  if (n === Ve.PDF && r)
    return { kind: "pdf", objectUrl: r };
  if (!r)
    return { kind: "other", downloadUrl: null, message: "No preview available." };
  const a = await fetch(r);
  if (!a.ok)
    throw new Error(`Failed to fetch file (${a.status})`);
  const o = await a.arrayBuffer();
  if (n === Ve.TEXT)
    return { kind: "text", text: new TextDecoder().decode(o).slice(0, ma) };
  if (n === Ve.MARKDOWN) {
    const i = new TextDecoder().decode(o).slice(0, ma);
    return { kind: "markdown", html: Bp(i, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === Ve.HTML) {
    const i = new TextDecoder().decode(o).slice(0, ma), l = Aa(i, t.purify);
    return { kind: "html", srcdoc: zo(l) };
  }
  if (n === Ve.OFFICE_WORD) {
    const i = await import("./index-aTRBWGVt.js").then((p) => p.i), c = await (i.default || i).convertToHtml({ arrayBuffer: o }), d = Aa((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: zo(d) };
  }
  if (n === Ve.OFFICE_SHEET) {
    const i = await import("./xlsx-sGWAEn_t.js"), l = i.read(o, { type: "array", cellDates: !0 }), c = l.SheetNames || [], d = c[0], p = d ? l.Sheets[d] : null, f = p ? i.utils.sheet_to_json(p, { header: 1, defval: "" }) : [], v = Dp({
      sheetName: d || "Sheet",
      rows: f,
      sheets: c.map((C) => ({ name: C }))
    });
    return {
      kind: "office-sheet",
      sheetName: v.sheetName,
      rows: v.rows,
      sheets: c
    };
  }
  if (n === Ve.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await Yp(o), downloadUrl: r };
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
function Xp(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function Qp({ preview: e, name: t }) {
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
    /* @__PURE__ */ s("table", { children: /* @__PURE__ */ s("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ s("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((a, o) => /* @__PURE__ */ s("td", { children: Xp(a) }, o)) }, r)) }) })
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
function Zp({ file: e }) {
  const [t, n] = N(null), [r, a] = N(null), [o, i] = N(!0);
  return W(() => {
    let l = !1;
    return i(!0), a(null), n(null), Jp(e, {
      purify: Di,
      parseMarkdown: (c) => La.parse(String(c || ""), { async: !1 })
    }).then((c) => {
      l || n(c);
    }).catch((c) => {
      l || a(c instanceof Error ? c.message : String(c));
    }).finally(() => {
      l || i(!1);
    }), () => {
      l = !0;
    };
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), o ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ s(Qp, { preview: t, name: e.name }) : null;
}
function Vo({ tabs: e, activeTabId: t, onSelectTab: n, onCloseTab: r }) {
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
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ s(Zp, { file: a }, a.tabId) })
  ] });
}
function pa(e, t) {
  if (!e) return t;
  const n = e.error;
  return typeof e.message == "string" && e.message || (n == null ? void 0 : n.message) || t;
}
function eg({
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
  onUpload: f
}) {
  if (!e) return null;
  const v = async () => {
    if (!(t != null && t.send)) return;
    if (r) {
      c();
      return;
    }
    const h = await t.send("anx.workspace.create", {
      name: "Chat workspace",
      conversationId: n || void 0
    });
    if ((h == null ? void 0 : h.ok) === !1) {
      d(pa(h, "Failed to create workspace"));
      return;
    }
    c();
  }, C = async (h) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const S = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: h.id
    });
    if ((S == null ? void 0 : S.ok) === !1) {
      d(pa(S, "Failed to remove item"));
      return;
    }
    c();
  }, x = async () => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const h = await t.send("anx.workspace.unlink", {
      workspaceId: r.id,
      conversationId: n || void 0
    });
    if ((h == null ? void 0 : h.ok) === !1) {
      d(pa(h, "Failed to unlink workspace"));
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
      onClick: (h) => h.stopPropagation(),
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
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: () => void x(), children: "Unlink" })
          ] }),
          /* @__PURE__ */ s("ul", { className: "nexus-chat__workspace-list", children: (r.items || []).map((h) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => p(h), children: h.label || h.fileId || h.id }),
            /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: h.mimeType || "—" }),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: o,
                onClick: () => void C(h),
                children: "Remove"
              }
            )
          ] }, h.id)) })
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
function Ko({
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
    tg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ s(
    rg,
    {
      card: e,
      busy: o,
      error: r,
      onAllow: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ s(
    ng,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ s(
    ag,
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
function tg({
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
      e.mode ? ` · ${En(e.mode)} mode` : ""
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
function ng({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDecline: a
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Mode switch request", children: [
    /* @__PURE__ */ s("strong", { children: "Switch mode?" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      En(e.from),
      " → ",
      En(e.to)
    ] }),
    e.reason ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.reason }) : null,
    e.planRef ? /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      "Plan: ",
      e.planRef
    ] }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: [
        "Switch to ",
        En(e.to)
      ] }),
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: [
        "Stay in ",
        En(e.from)
      ] })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function rg({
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
function ag({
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
const sg = [
  { id: "user", label: "Just me" },
  { id: "org", label: "My organization" },
  { id: "agent", label: "This agent" }
];
function Go(e) {
  return {
    title: e.title || "Active plan",
    status: e.status,
    todos: e.todos
  };
}
function Yo({
  question: e,
  chat: t,
  conversationId: n,
  onAnswered: r
}) {
  const [a, o] = N([]), [i, l] = N(""), [c, d] = N(!1), [p, f] = N(null), [v, C] = N(e.rememberDecision === !0), [x, h] = N("user"), [S, g] = N(""), y = (k) => {
    o((A) => e.multiSelect ? A.includes(k) ? A.filter((U) => U !== k) : [...A, k] : A.includes(k) ? [] : [k]);
  }, b = a.length > 0 || i.trim().length > 0, _ = async () => {
    if (b) {
      d(!0), f(null);
      try {
        const k = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: i.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: v, scope: x, why: S.trim() || null } } : {}
        });
        if (k && typeof k == "object" && "ok" in k && k.ok === !1) {
          f(k.message || "Failed to send answer");
          return;
        }
        r == null || r();
      } catch (k) {
        f(k instanceof Error ? k.message : String(k));
      } finally {
        d(!1);
      }
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card nexus-ask-choice", role: "region", "aria-label": "Agent question", children: [
    /* @__PURE__ */ s("strong", { children: e.question }),
    e.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.summary }) : null,
    /* @__PURE__ */ s("div", { className: "nexus-ask-choice__options", children: e.options.map((k) => /* @__PURE__ */ u("label", { className: "nexus-ask-choice__option", children: [
      /* @__PURE__ */ s(
        "input",
        {
          type: e.multiSelect ? "checkbox" : "radio",
          name: `ask-${e.questionId}`,
          checked: a.includes(k.id),
          disabled: c,
          onChange: () => y(k.id)
        }
      ),
      " ",
      k.label,
      k.recommended ? /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: " (recommended)" }) : null,
      k.description ? /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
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
        value: i,
        disabled: c,
        onChange: (k) => l(k.target.value)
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
            onChange: (k) => C(k.target.checked)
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
              value: x,
              disabled: c,
              onChange: (k) => h(k.target.value),
              children: sg.map((k) => /* @__PURE__ */ s("option", { value: k.id, children: k.label }, k.id))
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
            onChange: (k) => g(k.target.value)
          }
        )
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ s("div", { className: "nexus-chat__grant-actions", children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__btn--primary",
        disabled: c || !b,
        onClick: () => void _(),
        children: "Send"
      }
    ) }),
    p ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: p }) : null
  ] });
}
function Jo({
  plan: e
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__plan-card", role: "region", "aria-label": "Active plan", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__plan-head", children: [
      /* @__PURE__ */ s("strong", { children: e.title }),
      /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        e.status || "active",
        " · ",
        Ju(e.todos).label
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
function Xo({
  request: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = N(null), [o, i] = N(!1), l = async (c) => {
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
function Qo(e) {
  var a, o;
  if (!e || typeof e != "object") return !1;
  const t = e;
  if ([t.code, t.kind, (a = t.error) == null ? void 0 : a.code, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.code)].some((i) => i === "APP_ACCESS_FORBIDDEN" || i === "APP_COMMAND_FORBIDDEN")) return !0;
  const r = [t.message, (o = t.error) == null ? void 0 : o.message, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.message)].filter(Boolean).join(" ");
  return /APP_ACCESS_FORBIDDEN|not available to app identities|OAuth2 app grant/i.test(r);
}
function Zo(e) {
  const { grantId: t, decision: n, selectedScope: r = null, transport: a = "command" } = e, o = n !== "deny_once" && r ? { scope: r } : {};
  return a === "client-tool-result" ? {
    command: "anx.communicate.client-tool.result",
    payload: { result: { approved: n === "allow_once" || n === "allow_always", decision: n, grantId: t, ...o } }
  } : {
    command: "anx.security.data-access.respond",
    payload: { grantId: t, decision: n, ...o }
  };
}
function ei({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  dataAccessTransport: a = "command",
  onResponded: o,
  onSca: i
}) {
  var h;
  const [l, c] = N(null), [d, p] = N(!1), [f, v] = N(
    (h = e.scopeChoices) != null && h[0] ? `${e.scopeChoices[0].kind}:${e.scopeChoices[0].id}` : ""
  ), C = async (S, g) => {
    var k;
    const b = Zo({
      grantId: e.grantId,
      decision: S,
      selectedScope: g,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const A = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: b
      });
      if (A.ok) {
        o();
        return;
      }
      c(A.message || "Failed to record decision");
      return;
    }
    const _ = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: b
    }));
    if (_ && _.ok === !1) {
      c(((k = _.error) == null ? void 0 : k.message) || _.message || "Failed to record decision");
      return;
    }
    o();
  }, x = async (S) => {
    var b;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    p(!0), c(null);
    const g = (e.scopeChoices || []).find((_) => `${_.kind}:${_.id}` === f), y = g && !g.isLeaf ? { kind: g.kind, id: g.id } : null;
    try {
      if (a === "client-tool-result") {
        await C(S, y);
        return;
      }
      if (!(t != null && t.send)) {
        o();
        return;
      }
      const _ = Zo({
        grantId: e.grantId,
        decision: S,
        selectedScope: y,
        transport: "command"
      }), k = await t.send(_.command, _.payload);
      if ((k == null ? void 0 : k.kind) === "sca_required" || (k == null ? void 0 : k.responseCode) === 202) {
        i == null || i({
          authRequestId: k.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((k == null ? void 0 : k.ok) === !1) {
        if (Qo(k)) {
          await C(S, y);
          return;
        }
        c(((b = k.error) == null ? void 0 : b.message) || k.message || "Failed to record decision");
        return;
      }
      o();
    } catch (_) {
      if (Qo(_))
        try {
          await C(
            S,
            g && !g.isLeaf ? { kind: g.kind, id: g.id } : null
          );
          return;
        } catch (k) {
          c(k instanceof Error ? k.message : String(k));
          return;
        }
      c(_ instanceof Error ? _.message : String(_));
    } finally {
      p(!1);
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
            onChange: () => v(g)
          }
        ),
        " ",
        S.label
      ] }, g);
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void x("allow_once"), children: "Once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void x("allow_always"), children: "Always" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void x("deny_once"), children: "Deny once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void x("deny_always"), children: "Never" })
    ] }),
    l ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: l }) : null
  ] });
}
function og(e) {
  return [...e.commandNames || [], ...e.command ? [e.command] : []].filter((t, n, r) => t.trim() && r.indexOf(t) === n).slice(0, 6);
}
function ti(e) {
  return !!(e.requiredOnboardingType && !e.onboardingSatisfied);
}
async function ni(e, t, n) {
  var o, i, l, c, d, p, f;
  if (!(e != null && e.send)) return { kind: "ok" };
  const r = await e.send("anx.ai-agents.elevations.respond", {
    elevationId: t,
    decision: n
  });
  if ((r == null ? void 0 : r.kind) === "sca_required" || (r == null ? void 0 : r.responseCode) === 202)
    return { kind: "sca", authRequestId: r.authRequestId ?? null };
  if (!((r == null ? void 0 : r.ok) === !0 || (r == null ? void 0 : r.kind) === "ok" || (r == null ? void 0 : r.responseCode) === 200 || ((o = r == null ? void 0 : r.response) == null ? void 0 : o.responseCode) === 200)) {
    const v = ((i = r == null ? void 0 : r.error) == null ? void 0 : i.message) || ((c = (l = r == null ? void 0 : r.errorObjects) == null ? void 0 : l[0]) == null ? void 0 : c.message) || ((f = (p = (d = r == null ? void 0 : r.response) == null ? void 0 : d.errorObjects) == null ? void 0 : p[0]) == null ? void 0 : f.message) || (r == null ? void 0 : r.message) || "Failed to record decision";
    return n !== "deny" && /in status 'active'/.test(v) ? { kind: "ok" } : { kind: "error", message: v };
  }
  return { kind: "ok" };
}
async function ri(e, t) {
  const n = String(t.callId || "").trim();
  return !(e != null && e.resumeClientTool) || !n ? { ok: !0 } : e.resumeClientTool({
    callId: n,
    conversationId: t.conversationId || void 0,
    result: { approved: t.decision !== "deny", decision: t.decision }
  });
}
function ec({
  prompts: e,
  client: t,
  chat: n,
  conversationId: r,
  onChange: a,
  onSca: o
}) {
  const [i, l] = N(null), [c, d] = N(null), [p, f] = N(!1);
  if (!e.length) return null;
  const v = e.filter((g) => g.elevationId && !ti(g)), C = async (g, y) => {
    const b = String(g.elevationId || "").trim();
    if (!b) {
      l("Missing elevationId");
      return;
    }
    d(b), l(null);
    try {
      const _ = await ni(t, b, y);
      if (_.kind === "sca") {
        o == null || o({
          authRequestId: _.authRequestId,
          command: "anx.ai-agents.elevations.respond"
        });
        return;
      }
      if (_.kind === "error") {
        l(_.message);
        return;
      }
      a(e.filter((k) => k.elevationId !== b)), await ri(n, {
        callId: g.callId,
        conversationId: g.conversationId ?? r,
        decision: y
      });
    } catch (_) {
      l(_ instanceof Error ? _.message : String(_));
    } finally {
      d(null);
    }
  }, x = async (g) => {
    if (!v.length) return;
    f(!0), l(null);
    const y = [...e], b = [], _ = /* @__PURE__ */ new Set();
    let k;
    try {
      for (const A of v) {
        const U = String(A.elevationId || "").trim();
        if (!U) continue;
        const $ = await ni(t, U, g);
        if ($.kind === "sca") {
          o == null || o({
            authRequestId: $.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if ($.kind === "error") {
          b.push(`${A.pack || U}: ${$.message}`);
          continue;
        }
        const L = y.findIndex((R) => R.elevationId === U);
        L >= 0 && y.splice(L, 1);
        const I = String(A.callId || "").trim();
        I && (_.add(I), k = k ?? A.conversationId);
      }
      a(y), b.length && l(b[0]);
      for (const A of _)
        await ri(n, {
          callId: A,
          conversationId: k ?? r,
          decision: g
        });
    } catch (A) {
      l(A instanceof Error ? A.message : String(A));
    } finally {
      f(!1);
    }
  }, h = p || c != null, S = e.length > 1;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-dock", role: "region", "aria-label": "Permission elevation", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__elevation-head", children: /* @__PURE__ */ s("strong", { children: S ? `Permissions needed (${e.length})` : "Permission needed" }) }),
    S && v.length > 1 ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          disabled: h,
          onClick: () => void x("deny"),
          children: "Deny all"
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: h,
          onClick: () => void x("allow_session"),
          children: "Allow all for conversation"
        }
      )
    ] }) : null,
    /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-items", children: e.map((g) => {
      const y = String(g.elevationId || ""), b = ti(g), _ = og(g), k = c === y || p;
      return /* @__PURE__ */ u("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-item-head", children: [
          g.pack ? /* @__PURE__ */ s("span", { className: "nexus-chat__elevation-pack", children: g.pack }) : null,
          /* @__PURE__ */ s("p", { className: "nexus-chat__elevation-reason", children: g.reason || g.message || "This action needs your approval before the agent can continue." })
        ] }),
        _.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-commands", children: _.map((A) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ s("code", { children: A }) }, A)) }) : null,
        b ? /* @__PURE__ */ u("div", { className: "nexus-chat__error", children: [
          "Complete ",
          g.requiredOnboardingType,
          " onboarding before granting this permission."
        ] }) : /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: k,
              onClick: () => void C(g, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: k,
              onClick: () => void C(g, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: k,
              onClick: () => void C(g, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: k,
              onClick: () => void C(g, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        b ? null : /* @__PURE__ */ u("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ s("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, y || _[0] || g.pack || "elevation");
    }) }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: ig(i) }) : null
  ] });
}
function $y({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  onResponded: a,
  onSca: o
}) {
  return /* @__PURE__ */ s(
    ec,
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
function ig(e) {
  return e === "COMMAND_NOT_ALLOWED" || e.includes("COMMAND_NOT_ALLOWED") ? "This app cannot record that decision yet." : /OAuth2 app grant|APP_COMMAND_FORBIDDEN/i.test(e) ? "Sign in again so this app can approve agent permissions." : e;
}
function ai({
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
function lg(e) {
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
function tc(e) {
  if (!Array.isArray(e) || !e.length) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (String(r.status || "").toLowerCase() !== "pending") continue;
    const a = lg(r);
    !(a != null && a.elevationId) || n.has(a.elevationId) || (n.add(a.elevationId), t.push(a));
  }
  return t;
}
function By(e) {
  return tc(e)[0] || null;
}
function si(e, t = {}) {
  const n = Array.isArray(e) ? e : [], r = t.conversationId || null, a = t.callId || null;
  return n.map((o) => ({
    ...o,
    conversationId: o.conversationId ?? r,
    callId: o.callId ?? a
  }));
}
function cg(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  if (t.ok === !1) return [];
  const n = t.responseObject ?? t.data;
  return Array.isArray(n) ? n : [];
}
function oi(e, t) {
  if (!t) return [...e];
  const n = String(t.elevationId || "").trim();
  if (!n) return [...e];
  const r = { ...t, elevationId: n }, a = e.findIndex((i) => i.elevationId === n);
  if (a < 0) return [...e, r];
  const o = [...e];
  return o[a] = { ...o[a], ...r }, o;
}
function Dy(e, t) {
  const n = String(t || "").trim();
  return n ? e.filter((r) => r.elevationId !== n) : [...e];
}
function ii(e) {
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
const li = Ra("nexus-chat-react");
function ci(e) {
  if (!e || typeof e != "object") return [];
  const t = e, n = t.responseObject ?? t.data ?? t;
  if (Array.isArray(n)) return n;
  if (n && typeof n == "object") {
    const r = n.items || n.assets;
    if (Array.isArray(r)) return r;
  }
  return [];
}
function ug(e) {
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
function dg({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: a }) {
  var D;
  const [o, i] = N([]), [l, c] = N("me"), [d, p] = N({ v: 1 }), [f, v] = N([]), [C, x] = N(null), [h, S] = N(null), [g, y] = N(null), [b, _] = N(!1), [k, A] = N(null), U = fe(
    () => [{ kind: "me", id: "me", label: "Me" }, ...o],
    [o]
  ), $ = se(async () => {
    if (n != null && n.send)
      try {
        const T = await n.send("anx.ai-agents.virtual-employees.list", {}), O = ci(T);
        i(
          O.map((J) => {
            if (!J || typeof J != "object") return null;
            const V = J, me = String(V.id || V._id || V.virtualEmployeeId || "");
            if (!me) return null;
            const X = String(V.displayName || V.name || me);
            return { kind: "agent", id: me, label: X };
          }).filter((J) => !!J)
        );
      } catch {
        i([]);
      }
  }, [n]), L = se(async () => {
    if (n != null && n.send) {
      x(null);
      try {
        const T = await n.send("anx.inference.avatar-assets.list", {}), O = ci(T).map(ug).filter((V) => !!V), J = a || null;
        v(
          O.filter(
            (V) => V.visibility === "public" && V.validationStatus === "verified" ? !0 : J != null && V.ownerId === J
          )
        );
      } catch (T) {
        x(
          T instanceof Error ? T.message : "Avatar catalog unavailable (commands may not be deployed yet)."
        ), v([]);
      }
    }
  }, [n, a]);
  if (W(() => {
    e && ($(), L());
  }, [e, $, L]), W(() => {
    const T = li.get(l) || { v: 1 };
    p(_r(T, { v: 1 })), S(null), y(null);
  }, [l]), !e) return null;
  const I = (T) => {
    p((O) => _r(O, { ...T, v: 1 }));
  }, R = async () => {
    if (d.vrmUrl && String(d.vrmUrl).startsWith("blob:")) {
      S("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    if (d.gestureManifestUrl && String(d.gestureManifestUrl).startsWith("blob:")) {
      S("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    _(!0), S(null), y(null);
    const T = { ...d, v: 1 };
    li.set(l, T);
    const O = $i(T);
    try {
      if (!(n != null && n.send)) {
        y("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const J = await n.send("anx.users.profile.update", {
          profile: O,
          ...O
        });
        if ((J == null ? void 0 : J.ok) === !1) {
          S(J.message || "Profile update failed");
          return;
        }
      } else {
        const J = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: O.presence,
          vrmUrl: O.vrmUrl,
          avatar3dUrl: O.avatar3dUrl,
          publicProfile: O
        });
        if ((J == null ? void 0 : J.ok) === !1) {
          S(J.message || "Agent update failed");
          return;
        }
      }
      y("Saved");
    } catch (J) {
      S(J instanceof Error ? J.message : String(J));
    } finally {
      _(!1);
    }
  }, M = async (T) => {
    if (!(!T || !(n != null && n.send))) {
      A(null), _(!0);
      try {
        const O = await T.arrayBuffer(), J = new Uint8Array(O);
        let V = "";
        for (let ae = 0; ae < J.length; ae += 1) V += String.fromCharCode(J[ae]);
        const me = btoa(V), X = T.name.toLowerCase(), ie = X.endsWith(".vrma") ? "vrma" : X.endsWith(".vrm") ? "vrm" : void 0, ce = await n.send("anx.inference.avatar-assets.upload", {
          filename: T.name,
          mimeType: T.type || "application/octet-stream",
          dataBase64: me,
          visibility: "private",
          license: "owner",
          ...ie ? { kind: ie } : {}
        });
        if ((ce == null ? void 0 : ce.ok) === !1) {
          A(ce.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const ge = ce.responseObject || ce.data, K = ge && typeof ge.id == "string" ? ge.id : null;
        if (K) {
          const ae = ii({
            id: K,
            url: ge == null ? void 0 : ge.url,
            kind: (ge == null ? void 0 : ge.kind) || ie,
            validationStatus: (ge == null ? void 0 : ge.validationStatus) || "pending_admin"
          });
          ae ? I(ae) : A("Upload did not return a catalog URL.");
        } else
          A("Upload did not return a catalog asset id.");
        await L();
      } catch (O) {
        A(
          O instanceof Error ? O.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        _(!1);
      }
    }
  }, B = async (T, O) => {
    if (!(!(n != null && n.send) || !r)) {
      _(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: T,
          validationStatus: O
        }), await L();
      } catch (J) {
        x(J instanceof Error ? J.message : "set-validation failed");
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
              children: U.map((T) => /* @__PURE__ */ s("option", { value: T.id, children: T.label }, T.id))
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
                I({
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
                I({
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
              onChange: (T) => I({ defaultMood: T.target.value || null })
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
              onChange: (T) => I({ voiceId: T.target.value || null, fishVoiceId: T.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__config-field nexus-chat__config-check", children: [
          /* @__PURE__ */ s(
            "input",
            {
              type: "checkbox",
              checked: ((D = d.settings) == null ? void 0 : D.lip_sync_enabled) !== !1,
              onChange: (T) => I({ settings: { ...d.settings, lip_sync_enabled: T.target.checked } })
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
              disabled: b || !n,
              onChange: (T) => {
                var O;
                return void M(((O = T.target.files) == null ? void 0 : O[0]) || null);
              }
            }
          ),
          k ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: k }) : null,
          /* @__PURE__ */ s("ul", { className: "nexus-chat__asset-list", children: f.map((T) => {
            var O, J;
            return /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !T.url || T.url.startsWith("blob:"),
                  onClick: () => {
                    const V = ii(T);
                    V && I(V);
                  },
                  children: "Use"
                }
              ),
              oh(T) && T.url && !T.url.startsWith("blob:") ? /* @__PURE__ */ s(
                Et,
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
                  ((J = T.details) == null ? void 0 : J.aiReview) == null ? "null" : JSON.stringify(T.details.aiReview)
                ] })
              ] }),
              r ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: b,
                    onClick: () => void B(T.id, "verified"),
                    children: "Verify"
                  }
                ),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: b,
                    onClick: () => void B(T.id, "rejected"),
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
            disabled: b,
            onClick: () => void R(),
            children: "Save presence"
          }
        ) }),
        h ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: h }) : null,
        g ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: g }) : null
      ]
    }
  ) });
}
function hg({
  conversationId: e,
  title: t,
  store: n = Ct
}) {
  const r = Ar(e, n), a = r.speaking, o = r.autoVoice;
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
const fg = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function mg(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const ui = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function pg(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function di(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return Nl(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const nc = "anx-chat-session-list:latest-only";
function gg(e = !1) {
  try {
    const t = localStorage.getItem(nc);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function yg(e) {
  try {
    localStorage.setItem(nc, e ? "1" : "0");
  } catch {
  }
}
function hi(e) {
  const [t, n] = N("all"), [r, a] = N(""), [o, i] = N(!1), [l, c] = N(!1), [d, p] = N(() => gg(!1)), [f, v] = N({}), [C, x] = N(null), h = G(null), g = e.identities.filter((I) => !e.hiddenKeys.includes(I.key)).length > 1, y = fe(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), b = (I) => {
    if (!I) return null;
    const R = e.identities.find((M) => M.orgId === I);
    return (R == null ? void 0 : R.label) || null;
  }, _ = fe(() => {
    const I = ui.find((R) => R.id === t);
    return I ? `Filter: ${I.label}` : "Filter";
  }, [t]), { rows: k, nestedByParent: A } = fe(() => {
    const I = r.trim().toLowerCase(), { parents: R, children: M } = lm(e.rows), B = /* @__PURE__ */ new Map();
    for (const T of R) {
      const O = im(T, e.rows, {
        parentFocused: T.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      O.length && B.set(T.conversationId, O);
    }
    let D = [...R, ...M].filter((T) => Zf(T, t)).filter((T) => !I || `${T.title} ${T.summary} ${T.agentName || ""}`.toLowerCase().includes(I) ? !0 : yn(T) ? !1 : (B.get(T.conversationId) || []).some(
      (J) => `${J.title} ${J.summary}`.toLowerCase().includes(I)
    )).sort((T, O) => O.updatedAt - T.updatedAt);
    return d && (D = cm(D, { isActive: (T) => T.id === e.activeRowId })), { rows: D, nestedByParent: B };
  }, [e.rows, e.activeRowId, t, r, d]), U = () => {
    i(!1), c(!1), x(null);
  };
  W(() => {
    const I = (R) => {
      const M = h.current;
      M && R.target instanceof Node && M.contains(R.target) || (U(), v((B) => Object.values(B).some(Boolean) ? {} : B));
    };
    return document.addEventListener("pointerdown", I, !0), () => document.removeEventListener("pointerdown", I, !0);
  }, []);
  const $ = () => {
    p((I) => (yg(!I), !I));
  }, L = (I, R) => {
    R.preventDefault(), R.stopPropagation(), i(!1), c(!1), x({ row: I, x: R.clientX || 0, y: R.clientY || 0 });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__inbox", ref: h, children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ u("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ s("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ s(Qh, { className: "nexus-chat__session-search-icon", size: 14 }),
        /* @__PURE__ */ s(
          "input",
          {
            value: r,
            type: "search",
            onChange: (I) => a(I.target.value),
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
            onClick: (I) => {
              I.stopPropagation(), c(!1), i((R) => !R);
            },
            children: /* @__PURE__ */ s(Jh, { size: 14 })
          }
        ),
        o ? /* @__PURE__ */ s("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: ui.map((I) => /* @__PURE__ */ s(
          "li",
          {
            role: "option",
            "aria-selected": t === I.id,
            className: `nexus-chat__session-dropdown-item${t === I.id ? " is-active" : ""}`,
            onClick: (R) => {
              R.stopPropagation(), n(I.id), i(!1);
            },
            children: I.label
          },
          I.id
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
            onClick: (I) => {
              I.stopPropagation(), i(!1), c((R) => !R);
            },
            children: /* @__PURE__ */ s(Xh, { size: 15 })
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
                  onClick: (I) => {
                    var R;
                    I.stopPropagation(), c(!1), (R = e.onNewConversation) == null || R.call(e, "new-agent");
                  },
                  children: "Message agent"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (I) => {
                    var R;
                    I.stopPropagation(), c(!1), (R = e.onNewConversation) == null || R.call(e, "new-dm");
                  },
                  children: "Direct message"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (I) => {
                    var R;
                    I.stopPropagation(), c(!1), (R = e.onNewConversation) == null || R.call(e, "new-group");
                  },
                  children: "New group"
                }
              )
            ]
          }
        ) : null
      ] })
    ] }),
    e.identities.length > 1 ? /* @__PURE__ */ s("div", { className: "nexus-chat__identity-row", role: "toolbar", "aria-label": "Identities", children: e.identities.map((I) => {
      const R = e.hiddenKeys.includes(I.key), M = dm(I, e.identityStatus), B = Nl(M), D = pg(I);
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${I.orgId ? "" : " nexus-chat__identity-chip--private"}${R ? " is-hidden" : ""}${B ? " is-error" : ""}`,
          title: di(I, R, M),
          "aria-label": di(I, R, M),
          "aria-pressed": !R,
          onClick: (T) => {
            T.stopPropagation(), e.onToggleIdentity(I.key);
          },
          children: D ? /* @__PURE__ */ s(
            Et,
            {
              src: D,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: cn(I.label) })
            }
          ) : /* @__PURE__ */ s("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: cn(I.label) }) })
        },
        I.key
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-quickbar", children: [
      /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: `nexus-chat__session-archive${e.archivedActive ? " is-active" : ""}`,
          onClick: (I) => {
            var R;
            I.stopPropagation(), (R = e.onOpenArchived) == null || R.call(e);
          },
          children: [
            /* @__PURE__ */ s(ef, { size: 12 }),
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
          onClick: (I) => {
            I.stopPropagation(), $();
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
      e.loading && !k.length ? [0, 1, 2, 3].map((I) => /* @__PURE__ */ s("div", { className: "nexus-chat__skeleton" }, I)) : null,
      !e.loading && !k.length ? /* @__PURE__ */ s("p", { className: "nexus-chat__empty", children: "No conversations yet. Start a chat with an agent." }) : null,
      k.map((I) => {
        var J;
        const R = Ma(I, e.highlightAgentId), M = om(I, b(I.orgId)), B = am(I, e.activityConnectionStatus || "disconnected"), D = A.get(I.conversationId) || [], T = !!f[I.conversationId], O = D.filter((V) => V.streaming).length;
        return /* @__PURE__ */ u(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === I.id ? " is-active" : ""}${R ? " nexus-chat__session-row--highlight" : ""}${T ? " is-nest-open" : ""}`,
            "aria-current": R ? "true" : void 0,
            onClick: () => e.onOpen(I),
            onContextMenu: (V) => L(I, V),
            children: [
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
                ka(I, g) ? /* @__PURE__ */ s(
                  Et,
                  {
                    src: ka(I, g) || "",
                    alt: ((J = I.ownerAttribution) == null ? void 0 : J.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-face", children: I.avatarUrl ? /* @__PURE__ */ s(
                    Et,
                    {
                      src: I.avatarUrl,
                      alt: "",
                      fallback: cn(I.avatarName || I.title)
                    }
                  ) : /* @__PURE__ */ s("span", { className: "nexus-chat__session-initials", children: cn(I.avatarName || I.title) }) }),
                  /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${B}`,
                      title: sm(B),
                      "aria-hidden": "true"
                    }
                  ),
                  I.kind === "agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--ai", children: "AI" }) : I.kind === "group" || I.kind === "room" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--group", children: "G" }) : null
                ] })
              ] }),
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-body", children: [
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-top", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-title", children: I.title }),
                  y.has(I.conversationId) ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--approval",
                      title: "Tool run awaiting approval",
                      children: "Approval"
                    }
                  ) : null,
                  I.streaming ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--streaming",
                      title: "Generating",
                      children: "…"
                    }
                  ) : null,
                  I.backgroundSubAgentCompleted && !D.length ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--done",
                      title: "Background subagent finished",
                      children: "Done"
                    }
                  ) : null,
                  I.unreadCount > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-unread", children: I.unreadCount }) : null,
                  /* @__PURE__ */ s(hg, { conversationId: I.conversationId, title: `Voice: ${I.title}` })
                ] }),
                D.length || I.activeSubAgentCount || I.summary || M ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-subtitle", children: [
                  D.length ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${O ? " is-live" : ""}${T ? " is-open" : ""}`,
                      "aria-expanded": T,
                      title: O ? `${O} running · click to ${T ? "collapse" : "expand"}` : `Subagents · click to ${T ? "collapse" : "expand"}`,
                      onClick: (V) => {
                        V.stopPropagation(), v((me) => me[I.conversationId] ? {} : { [I.conversationId]: !0 });
                      },
                      children: [
                        O ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: O && O === D.length ? O === 1 ? "1 subagent" : `${O} subagents` : O ? `${O}/${D.length} subagents` : D.length === 1 ? "1 subagent" : `${D.length} subagents` }),
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: T ? "▾" : "▸" })
                      ]
                    }
                  ) : I.activeSubAgentCount ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: I.activeSubAgentCount === 1 ? "1 subagent" : `${I.activeSubAgentCount} subagents` })
                  ] }) : I.summary ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-subtitle-text", children: I.summary }) : null,
                  M && !D.length && !I.activeSubAgentCount ? /* @__PURE__ */ s("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${M.tone}`, children: M.text }) : null
                ] }) : null,
                T && D.length ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest", role: "list", onClick: (V) => V.stopPropagation(), children: D.map((V) => /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${V.id === e.activeRowId ? " is-active" : ""}${V.streaming ? " is-live" : ""}`,
                    title: V.title,
                    onClick: (me) => {
                      me.stopPropagation(), e.onOpen(V);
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
                  "aria-label": `Actions for ${I.title}`,
                  onClick: (V) => L(I, V),
                  children: /* @__PURE__ */ s(Zh, { size: 14 })
                }
              )
            ]
          },
          I.id
        );
      })
    ] }),
    C ? /* @__PURE__ */ s(
      "div",
      {
        className: "nexus-chat__session-menu-root",
        role: "presentation",
        onClick: () => x(null),
        onContextMenu: (I) => {
          I.preventDefault(), x(null);
        },
        children: /* @__PURE__ */ s(
          "ul",
          {
            className: "nexus-chat__session-context",
            role: "menu",
            style: { top: C.y, left: C.x },
            children: mg(C.row).map((I) => /* @__PURE__ */ s(
              "li",
              {
                role: "menuitem",
                onClick: (R) => {
                  var M;
                  R.stopPropagation(), x(null), (M = e.onRowAction) == null || M.call(e, I, C.row);
                },
                children: fg[I]
              },
              I
            ))
          }
        )
      }
    ) : null
  ] });
}
function fi(e) {
  return !e || e.type !== "agent" ? !1 : !!(e.scope === "org" || e.orgId);
}
function bg(e, t) {
  const n = Array.isArray(e) ? e.filter(Boolean) : [];
  return t === "agent" ? n.filter((r) => r.type === "agent" || r.type === "asset_agent") : n.filter((r) => r.type === "user");
}
function mi(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => String(r.name || "").toLowerCase().includes(n)) : e;
}
function pi(e) {
  return e.filter((t) => t.contacts.length);
}
function vg(e, t, n = "general") {
  if (t !== "agent")
    return [{ id: "people", label: null, contacts: e }];
  const r = e.filter((d) => d.type === "agent"), a = e.filter((d) => d.type === "asset_agent"), o = r.filter((d) => !fi(d)), i = r.filter((d) => fi(d)), l = a.filter((d) => d.relation !== "operator"), c = a.filter((d) => d.relation === "operator");
  return pi(n === "assets" ? [
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ] : [
    { id: "own_agents", label: "Own agents", contacts: o },
    { id: "org_agents", label: "Org agents", contacts: i },
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ]);
}
function _g(e) {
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
function xg(e) {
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
function Ig(e) {
  const t = /* @__PURE__ */ new Map();
  for (const l of e.grants) {
    const c = un(l == null ? void 0 : l.clientId);
    if (!c) continue;
    const d = un(l.clientName) || c;
    t.has(c) || t.set(c, d);
  }
  const n = /* @__PURE__ */ new Map();
  for (const l of e.contacts)
    if (!(l.type !== "agent" && l.type !== "asset_agent"))
      for (const c of xg(l))
        n.has(c) || n.set(c, l);
  const r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const l of e.installs) {
    if ((l == null ? void 0 : l.enabled) === !1) continue;
    const c = un(l == null ? void 0 : l.oauthClientId);
    if (!c) continue;
    const d = l.target && typeof l.target == "object" ? l.target : {}, p = un(d.veId);
    if (!p) continue;
    const f = n.get(p);
    if (!f) continue;
    let v = r.get(c);
    v || (v = [], r.set(c, v), a.set(c, /* @__PURE__ */ new Set()));
    const C = String(f.id || "").trim();
    !C || a.get(c).has(C) || (a.get(c).add(C), v.push(f));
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
function Cg(e) {
  return e.filter((t) => t.agents.length > 0).map((t) => ({ id: `app:${t.clientId}`, label: t.label, contacts: t.agents }));
}
function gi(e, t = Date.now()) {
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
function yi(e) {
  return e === "agent" ? "Message agent" : "Direct message";
}
function bi(e, t) {
  return e !== "agent" ? "Search people…" : t === "assets" ? "Search assets…" : t === "apps" ? "Search app agents…" : "Search agents and assets…";
}
function kg(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : t === "apps" ? "No app agents found" : "No agents found";
}
function Ng(e) {
  return String(e.id || "").trim();
}
function vi(e) {
  const [t, n] = N(""), [r, a] = N(""), [o, i] = N("general"), [l, c] = N(!1);
  W(() => {
    e.open && (n(""), a(""), i("general"), c(!1));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const x = (h) => {
      h.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", x), () => document.removeEventListener("keydown", x);
  }, [e.open, e.onClose]);
  const d = fe(() => {
    if (e.mode === "agent" && o === "apps")
      return Cg(e.apps || []).map((h) => ({
        ...h,
        contacts: mi(h.contacts, t)
      }));
    const x = mi(
      _g(bg(e.contacts, e.mode)),
      t
    );
    return vg(x, e.mode, o);
  }, [e.contacts, e.mode, e.apps, o, t]), p = fe(
    () => d.reduce((x, h) => x + h.contacts.length, 0),
    [d]
  ), f = fe(
    () => new Set((e.resumableContactIds || []).map((x) => String(x || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  if (!e.open) return null;
  const v = e.mode === "agent", C = (x) => e.onSelect({
    contact: x,
    name: r.trim(),
    forceNew: v ? !0 : l
  });
  return /* @__PURE__ */ u("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": yi(e.mode), children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__picker-backdrop", onClick: e.onClose }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ u("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ s("strong", { children: yi(e.mode) }),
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
              onChange: (x) => a(x.target.value)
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
              onChange: (x) => c(x.target.checked)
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
            placeholder: bi(e.mode, o),
            "aria-label": bi(e.mode, o),
            onChange: (x) => n(x.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          d.map((x) => /* @__PURE__ */ u("li", { className: "nexus-chat__picker-group", children: [
            x.label ? /* @__PURE__ */ s("div", { className: "nexus-chat__picker-group-label", children: x.label }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__picker-group-list", children: x.contacts.map((h) => {
              var y;
              const S = Ng(h), g = v ? (y = e.lastByContactId) == null ? void 0 : y[S] : void 0;
              return /* @__PURE__ */ u("li", { className: "nexus-chat__picker-item", children: [
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": "false",
                    className: "nexus-chat__picker-row",
                    disabled: e.saving,
                    onClick: () => C(h),
                    children: [
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-avatar", children: h.avatarUrl ? /* @__PURE__ */ s(
                        Et,
                        {
                          src: h.avatarUrl,
                          alt: "",
                          fallback: cn(h.name)
                        }
                      ) : cn(h.name) }),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-name", children: h.name }),
                      e.mode === "dm" && f.has(S) ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
                      h.type === "asset_agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Asset" }) : null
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
                      title: `Open the last conversation (${gi(g.updatedAt)})`,
                      onClick: () => {
                        var b;
                        return (b = e.onOpenLast) == null ? void 0 : b.call(e, h);
                      },
                      children: [
                        "Open last · ",
                        gi(g.updatedAt)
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
                      onClick: () => C(h),
                      children: "New Chat"
                    }
                  )
                ] }) : null
              ] }, h.id);
            }) })
          ] }, x.id)),
          p ? null : /* @__PURE__ */ s("li", { className: "nexus-chat__picker-empty", children: kg(e.mode, o) })
        ] })
      ] })
    ] })
  ] });
}
function ga(e, t) {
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
async function wg(e, t) {
  const n = (i, l) => e.send(i, l).catch(() => null), [r, a, o] = await Promise.all([
    n("anx.oauth2.grants.list", { limit: 100 }),
    n("anx.oauth2.org.grants.list", { limit: 100 }),
    n("anx.ai-agents.app-installs.list", {})
  ]);
  return Ig({
    grants: [...ga(r, ["items", "grants"]), ...ga(a, ["items", "grants"])],
    installs: ga(o, ["installs"]),
    contacts: t
  });
}
function Ya(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function Sg(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: Ya(t, n) };
  }).filter((t) => t.id);
}
function Ag(e) {
  return (e || []).filter((t) => t && t.type === "asset_agent").map((t) => {
    const n = String(t.assetId || ""), r = String(t.assetAgentKey || "");
    return {
      key: `asset_agent:${n}:${r}`,
      type: "asset_agent",
      id: n,
      assetAgentKey: r,
      label: Ya(t, r || n)
    };
  }).filter((t) => t.id && t.assetAgentKey);
}
function Tg(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: Ya(t, t.id) })).filter((t) => t.id);
}
const Sr = 30 * 24 * 3600, Mg = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(Sr), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function Eg(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : Sr;
}
function Rg(e) {
  const [t, n] = N(""), [r, a] = N([]), [o, i] = N([]), [l, c] = N([]), [d, p] = N(String(Sr));
  W(() => {
    e.open && (n(""), a([]), i([]), c([]), p(String(Sr)));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const g = (y) => {
      y.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", g), () => document.removeEventListener("keydown", g);
  }, [e.open, e.onCancel]);
  const f = fe(() => Sg(e.contacts), [e.contacts]), v = fe(() => Ag(e.contacts), [e.contacts]), C = fe(() => Tg(e.contacts), [e.contacts]), x = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const h = (g, y, b) => {
    y(g.includes(b) ? g.filter((_) => _ !== b) : [...g, b]);
  }, S = () => {
    if (!x) return;
    const g = [
      ...r.map((b) => f.find((_) => _.key === b)).filter((b) => !!b).map((b) => ({ type: "agent", id: b.id, displayName: b.label })),
      ...o.map((b) => v.find((_) => _.key === b)).filter((b) => !!b).map((b) => ({
        type: "asset_agent",
        id: b.id,
        assetAgentKey: b.assetAgentKey,
        displayName: b.label
      }))
    ], y = l.map((b) => C.find((_) => _.key === b)).filter((b) => !!b).map((b) => ({ type: "user", id: b.id, displayName: b.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: g,
      participants: y,
      messageTtlSeconds: Eg(d),
      createInviteForHumans: y.length > 0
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
                onChange: () => h(r, a, g.key)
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
                onChange: () => h(o, i, g.key)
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
                onChange: () => h(l, c, g.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        /* @__PURE__ */ u("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ s("span", { children: "Message retention" }),
          /* @__PURE__ */ s("select", { value: d, onChange: (g) => p(g.target.value), children: Mg.map((g) => /* @__PURE__ */ s("option", { value: g.value, children: g.label }, g.value)) })
        ] }),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("div", { className: "nexus-chat__picker-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: e.saving, onClick: e.onCancel, children: "Cancel" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: !x,
              onClick: S,
              children: e.saving ? "Creating…" : "Create"
            }
          )
        ] })
      ] }) })
    ] })
  ] });
}
async function Pg(e, t, n) {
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
const rc = 25;
async function Lg(e, t) {
  const n = String(t.id || "").trim();
  if (!n) return null;
  let r;
  try {
    r = await e.listRooms();
  } catch {
    return null;
  }
  const a = String(t.name || "").trim().toLowerCase(), o = r.filter((i) => String(i.type || "") === "dm").filter((i) => a ? (Array.isArray(i.participantNames) ? i.participantNames : []).some((c) => String(c || "").trim().toLowerCase() === a) : !0).slice(0, rc);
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
async function Ug(e) {
  let t;
  try {
    t = await e.listRooms();
  } catch {
    return [];
  }
  const n = t.filter((a) => String(a.type || "") === "dm").slice(0, rc), r = /* @__PURE__ */ new Set();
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
async function $g(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const o = await Lg(e, t);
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
async function Bg(e, t) {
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
const Dg = 0.125, Og = -2, Fg = 3, ac = "anx-chat-text-scale-delta";
function hn(e) {
  return Number.isFinite(e) ? Math.max(Og, Math.min(Fg, Math.round(e))) : 0;
}
function jg(e) {
  return 1 + hn(e) * Dg;
}
function qg(e, t = "14px") {
  const n = hn(e);
  return n === 0 ? null : `calc(${t} * ${jg(n)})`;
}
function Hg(e = 0) {
  try {
    const t = localStorage.getItem(ac);
    return t == null ? hn(e) : hn(Number(t));
  } catch {
    return hn(e);
  }
}
function Wg(e) {
  try {
    localStorage.setItem(ac, String(hn(e)));
  } catch {
  }
}
function zg(e, t) {
  if (!e) return;
  const n = qg(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function Vg(e) {
  var l, c;
  const t = !!((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) != null && c.trim()), n = Xu({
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
    highlightAgentId: Qu(e.highlightAgentId)
  };
}
function _i({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const a = Zu({ runs: e, ledger: t });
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
function xi({
  className: e,
  compact: t,
  ...n
}) {
  const r = Bi(n);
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
function Kg(e) {
  var r, a, o;
  const t = (a = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && a.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? nd(t, e.contactName) : ((o = e.contactName) == null ? void 0 : o.trim()) || "Nexus Chat",
    avatarUrl: td((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: ed({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function Gg(e) {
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
const Ii = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], Yg = {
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
function Jg(e) {
  const t = Yg[e];
  return t || e.replace(/_/g, " ").replace(/\b\w/g, (n) => n.toUpperCase());
}
function Ci(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? null : e;
}
function ki(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function sc(e) {
  const t = Ci(e.snapshot), r = (Array.isArray(t == null ? void 0 : t.categories) ? t.categories : []).map((p) => Ci(p)).filter((p) => !!p).map((p) => ({
    category: String(p.category || "other"),
    tokens: ki(p.tokens) ?? 0,
    pct: ki(p.pct) ?? 0
  })).filter((p) => p.tokens > 0 || p.pct > 0);
  let a = 25;
  const o = r.map((p, f) => {
    const v = Math.max(0, Math.min(100, Math.round(p.pct))), C = {
      category: p.category,
      label: Jg(p.category),
      pct: v,
      color: Ii[f % Ii.length] || "#aaaaaa",
      offset: a
    };
    return a -= v, C;
  }), i = rd({
    snapshot: t ?? null,
    tokensUsed: e.tokensUsed ?? null,
    maxContextTokens: e.maxContextTokens ?? null
  }), l = i.pct, c = i.label, d = (t == null ? void 0 : t.measured) !== !1 && Array.isArray(t == null ? void 0 : t.categories);
  return { pct: l, tokenLabel: c, slices: o, measured: d };
}
function Ta({ model: e }) {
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
function Xg({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, a] = N(!1), [o, i] = N(!1), [l, c] = N(null), d = e == null ? void 0 : e.usage, p = n ?? (e == null ? void 0 : e.conversationId) ?? null, f = !!(p && !(e != null && e.roomId) && (t != null && t.compactConversation)), v = sc({
    snapshot: d == null ? void 0 : d.contextSnapshot,
    tokensUsed: d == null ? void 0 : d.tokensUsed,
    maxContextTokens: d == null ? void 0 : d.maxContextTokens
  }), C = Pa(d), x = () => {
    !p || !t || (i(!0), c(null), t.compactConversation({ conversationId: p }).catch((h) => c(h instanceof Error ? h.message : "Compact failed")).finally(() => i(!1)));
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
        children: /* @__PURE__ */ s(dn, { usage: d, compact: !0 })
      }
    ),
    r ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => a(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (h) => h.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => a(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Ta, { model: v }),
          v.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: v.slices.map((h) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: h.color } }),
              h.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              h.pct,
              "%"
            ] })
          ] }, h.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: v.tokenLabel }),
          C.hasAny ? /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(dn, { usage: d }) }) : null,
          f ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: o,
              onClick: x,
              children: o ? "Compacting…" : "Compact"
            }
          ) }) : null,
          l ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: l }) : null
        ]
      }
    ) }) : null
  ] });
}
function oc({
  levels: e,
  value: t,
  onChange: n
}) {
  if (e && !e.length) return null;
  const r = tl(e), a = nl(t, e), o = Math.max(0, r.indexOf(a));
  return /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning-head", children: [
      /* @__PURE__ */ s("span", { children: "Reasoning" }),
      /* @__PURE__ */ s("span", { "data-nexus-reasoning": "", children: yr(a) })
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
        "aria-valuetext": yr(a),
        "data-nexus-reasoning": "",
        onChange: (i) => {
          const l = r[Number(i.target.value)];
          l && n(l);
        }
      }
    ),
    /* @__PURE__ */ s("div", { className: "nexus-chat__reasoning-stops", children: r.map((i) => /* @__PURE__ */ s("span", { className: i === a ? "is-active" : void 0, children: yr(i) }, i)) })
  ] });
}
const Ni = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function ya(e) {
  const t = e.trim();
  if (!t || Ni.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || Ni.test(r) ? null : r;
}
function Qg(e) {
  const t = ya(e.label || "");
  if (t) return t;
  const n = ya(e.externalModelId || "");
  return n || ya(e.id || "");
}
function Zg(e) {
  const t = Ur($r(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function ey(e) {
  if (!e) return null;
  const t = {
    name: Qg(e),
    author: Zg(e),
    price: Ka(e),
    intel: Ga(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function ty(e, t, n) {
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
function ny(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function ry(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function ay({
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
  effectiveModel: f = null,
  modelsError: v = null,
  chat: C = null,
  conversationId: x = null
}) {
  const [h, S] = N(!1), [g, y] = N(!1), [b, _] = N(null), k = e == null ? void 0 : e.usage, A = x ?? (e == null ? void 0 : e.conversationId) ?? null, U = !!(A && !(e != null && e.roomId) && (C != null && C.compactConversation)), $ = () => {
    !A || !C || (y(!0), _(null), C.compactConversation({ conversationId: A }).catch((D) => _(D instanceof Error ? D.message : "Compact failed")).finally(() => y(!1)));
  }, L = sc({
    snapshot: k == null ? void 0 : k.contextSnapshot,
    tokensUsed: k == null ? void 0 : k.tokensUsed,
    maxContextTokens: k == null ? void 0 : k.maxContextTokens
  }), I = t.length ? ey(f ?? null) : null, R = ry(L), M = Pa(k), B = ny({
    modelsError: v,
    modelCount: t.length,
    loading: n
  });
  return p === "advanced" ? /* @__PURE__ */ u("details", { className: "nexus-chat__advanced", open: void 0, children: [
    /* @__PURE__ */ s("summary", { children: "Advanced" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__advanced-body", children: [
      c ? d : null,
      /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(
        Nr,
        {
          models: t,
          value: r,
          loading: n,
          onChange: a
        }
      ) }),
      /* @__PURE__ */ s(
        oc,
        {
          levels: o,
          value: i,
          onChange: l
        }
      ),
      B ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: v ? "alert" : void 0, children: B }) : null,
      I ? /* @__PURE__ */ u("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        I.name ? /* @__PURE__ */ s("strong", { children: I.name }) : null,
        I.author ? /* @__PURE__ */ s("span", { children: I.author }) : null,
        I.price ? /* @__PURE__ */ s("span", { title: "Catalog price", children: I.price }) : null,
        I.intel ? /* @__PURE__ */ s("span", { title: "Intelligence score", children: I.intel }) : null
      ] }) : null,
      R ? /* @__PURE__ */ u("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ s(Ta, { model: L }),
        L.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: L.slices.map((D) => /* @__PURE__ */ u("li", { children: [
          /* @__PURE__ */ u("span", { children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: D.color } }),
            D.label
          ] }),
          /* @__PURE__ */ u("span", { children: [
            D.pct,
            "%"
          ] })
        ] }, D.category)) }) : L.tokenLabel && L.tokenLabel !== "—" ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: L.tokenLabel }) : null
      ] }) : null,
      M.hasAny ? /* @__PURE__ */ s("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ s(dn, { usage: k }) }) : null
    ] })
  ] }) : c ? d ? /* @__PURE__ */ s("div", { className: "nexus-chat__usage", "data-nexus-surface": "nexus-login", children: d }) : null : /* @__PURE__ */ u("div", { className: "nexus-chat__usage", children: [
    /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(Nr, { models: t, value: r, loading: n, onChange: a }) }),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__usage-bars-btn",
        "data-nexus-context": "",
        title: "Context usage and prompt-cache hit rate",
        onClick: () => S(!0),
        children: /* @__PURE__ */ s(dn, { usage: k, compact: !0 })
      }
    ),
    h ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => S(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (D) => D.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => S(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Ta, { model: L }),
          L.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: L.slices.map((D) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: D.color } }),
              D.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              D.pct,
              "%"
            ] })
          ] }, D.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: L.tokenLabel }),
          /* @__PURE__ */ s(dn, { usage: k }),
          U ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: g,
              onClick: $,
              children: g ? "Compacting…" : "Compact"
            }
          ) }) : null,
          b ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: b }) : null
        ]
      }
    ) }) : null
  ] });
}
function sy(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function oy(e) {
  var l, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((d) => d.token && !t.has(d.key)), r = ((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) == null ? void 0 : c.trim()) || "", a = e.status || "active", o = [], i = [];
  return await Promise.all(
    n.map(async (d) => {
      try {
        const p = sy(
          await e.send(d, "anx.communicate.conversations.list", { limit: 50, status: a })
        ), f = Xf(p, ["conversations", "items", "rows"]);
        for (const v of f) {
          if (!v || typeof v != "object") continue;
          const C = kl(v, {
            key: d.key,
            label: d.label,
            logo: um(d),
            orgId: d.orgId
          });
          C && (r && !wl([C], r).length || i.push(C));
        }
      } catch (p) {
        o.push(`${d.label}: ${p instanceof Error ? p.message : "Could not load conversations"}`);
      }
    })
  ), { rows: Al(i), errors: o };
}
function iy(e) {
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
function ly(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  return t.data && typeof t.data == "object" ? t.data : t.responseObject && typeof t.responseObject == "object" ? t.responseObject : t;
}
function wi(e) {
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
function cy(e) {
  return Array.isArray(e.messages) ? e.messages : Array.isArray(e.turns) ? e.turns : [];
}
async function Si(e) {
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
    return t.rehydrateTurns(wi(a), { conversationId: r, detachStream: !0 }), { turnCount: a.length, via: "list" };
  if (n && e.expectsContent)
    try {
      const o = await n.send("anx.communicate.conversations.get", { conversationId: r });
      if (!(o && typeof o == "object" && "ok" in o && o.ok === !1)) {
        const l = cy(ly(o));
        if (l.length)
          return t.rehydrateTurns(wi(l), { conversationId: r, detachStream: !0 }), { turnCount: l.length, via: "get" };
      }
    } catch {
    }
  return t.rehydrateTurns([], { conversationId: r, detachStream: !0 }), { turnCount: 0, via: "none" };
}
function Ai(e) {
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
const uy = [];
function dy({
  chat: e,
  createOptions: t,
  client: n,
  theme: r,
  slots: a,
  homeLayout: o,
  homeWidgets: i,
  homeCache: l,
  homePublicFilesBaseUrl: c,
  onHomeOpenUrl: d,
  onHomeOpenWidget: p,
  onHomeActionPerformed: f,
  openFileRequest: v,
  onHomeInstallApp: C,
  onHomeGrant: x,
  features: h,
  collapsed: S,
  className: g,
  layout: y = "app",
  onPostToHost: b,
  onInboxEvent: _,
  locale: k,
  isAdmin: A,
  currentUserId: U,
  identities: $ = uy,
  agentTarget: L = null,
  lockedAgent: I = null,
  highlightAgentId: R = null,
  conversationList: M,
  pageContext: B = null,
  tools: D,
  clientTools: T = null,
  pageTools: O = null,
  dataAccessTransport: J = "command",
  openQuestion: V = null,
  activePlan: me = null,
  onQuestionAnswered: X,
  voiceInterruptPolicy: ie = "skip_current",
  voiceIdleTimeoutMs: ce,
  speakFallback: ge = null,
  chunkingConfig: K = null,
  onError: ae,
  displayName: Y,
  avatarUrl: ke,
  fallbackTransport: Ee = null,
  nexusUnavailable: z = !1,
  nexusLogin: ue = null,
  modelPickerFilter: ve,
  permissionSummary: He = null,
  workingOnLedger: Ke,
  onChatReady: Te,
  grantUrl: Rt,
  onOpenVoiceSettings: an,
  voiceCostMinor: Nt = null,
  voiceCostCurrency: Vt = null
}) {
  var Fs, js, qs, Hs, Ws, zs, Vs, Ks, Gs, Ys, Js, Xs, Qs;
  const tt = G(null), je = G(ae), Pt = G(() => {
  });
  je.current = ae;
  const _t = G(Te);
  _t.current = Te;
  const Lt = G(null), Oe = G(""), Re = fe(
    () => Bd(h),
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
  ), Kt = G(Ee);
  Kt.current = Ee;
  const it = G(D);
  it.current = D;
  const Ge = G(T);
  Ge.current = T;
  const Ne = G(O);
  Ne.current = O;
  const Gt = G(ve);
  Gt.current = ve;
  const Ue = fe(() => {
    const m = I ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!m) return null;
    const w = ke !== void 0 ? ke || void 0 : m.avatarUrl;
    return ad({
      ...m,
      displayName: Y || m.displayName,
      avatarUrl: w
    });
  }, [
    I == null ? void 0 : I.virtualEmployeeId,
    I == null ? void 0 : I.displayName,
    I == null ? void 0 : I.avatarUrl,
    (Fs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Fs.virtualEmployeeId,
    (js = t == null ? void 0 : t.lockedAgent) == null ? void 0 : js.displayName,
    (qs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : qs.avatarUrl,
    e,
    Y,
    ke
  ]), he = fe(
    () => Vg({
      contacts: Re.contacts,
      groups: Re.groups,
      lockedAgent: Ue,
      conversationList: M,
      highlightAgentId: R
    }),
    [Re.contacts, Re.groups, Ue, M, R]
  ), nt = G({}), Ut = G({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), q = fe(() => {
    var E, te;
    if (e) return e;
    const m = n || (t == null ? void 0 : t.client);
    if (!m)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const w = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (j) => {
        var ee, oe, _e, Le;
        (oe = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onScaRequired) == null || oe.call(ee, j), (Le = (_e = nt.current).onScaRequired) == null || Le.call(_e, j);
      },
      onDataAccessApproval: (j) => {
        var ee, oe, _e, Le;
        (oe = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onDataAccessApproval) == null || oe.call(ee, j), (Le = (_e = nt.current).onDataAccessApproval) == null || Le.call(_e, j);
      },
      onPermissionElevationRequired: (j) => {
        var ee, oe, _e, Le;
        (oe = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onPermissionElevationRequired) == null || oe.call(ee, j), (Le = (_e = nt.current).onPermissionElevationRequired) == null || Le.call(_e, j);
      },
      onClientToolRequest: async (j) => {
        var ee, oe, _e, Le;
        await ((oe = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onClientToolRequest) == null ? void 0 : oe.call(ee, j)), await ((Le = (_e = nt.current).onClientToolRequest) == null ? void 0 : Le.call(_e, j));
      },
      onPendingPause: (j) => {
        var ee, oe, _e, Le;
        (oe = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onPendingPause) == null || oe.call(ee, j), (Le = (_e = nt.current).onPendingPause) == null || Le.call(_e, j);
      },
      onModeChanged: (j) => {
        var ee, oe, _e, Le;
        (oe = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onModeChanged) == null || oe.call(ee, j), (Le = (_e = nt.current).onModeChanged) == null || Le.call(_e, j);
      },
      onError: (j) => {
        var Le, ln, cr;
        (ln = (Le = t == null ? void 0 : t.hooks) == null ? void 0 : Le.onError) == null || ln.call(Le, j);
        const ee = Gg(j), oe = Ut.current, _e = pd({
          current: oe.sessionError,
          message: ee.message,
          code: ee.code,
          presence: oe.presence,
          nexusReplyDelivered: oe.nexusReplyDelivered
        });
        oe.sessionError = _e, Pt.current(_e), (cr = je.current) == null || cr.call(je, ee);
      }
    };
    return sd({
      ...t,
      client: m,
      hooks: w,
      features: { ...t == null ? void 0 : t.features, ...Dd(Re) },
      lockedAgent: Ue ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: Ee,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (E = it.current) != null && E.length ? it.current : t == null ? void 0 : t.tools,
      clientTools: (te = Ge.current) != null && te.length ? Ge.current : t == null ? void 0 : t.clientTools,
      pageTools: Ne.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, Re, Ue, Ee]);
  W(() => {
    q.setHostPageContext(B ?? null);
  }, [q, B]), W(() => {
    var m;
    (m = _t.current) == null || m.call(_t, q);
  }, [q]), W(() => {
    ah(q, Ne.current ?? null);
  }, [q, O]), W(() => {
    nh(q, it.current);
  }, [q, D]), W(() => {
    rh(q, Ge.current);
  }, [q, T]);
  const ne = n || (t == null ? void 0 : t.client), wt = G(q);
  wt.current = q;
  const Ce = G(ne);
  Ce.current = ne;
  const Me = G(null), [$t, qe] = N(od());
  W(() => {
    if (!ne || !L) return;
    let m = !1;
    return id(ne).resolve(L).then((E) => {
      m || qe((te) => ld(te, E.data));
    }).catch((E) => {
      const te = E && typeof E == "object" && "code" in E ? String(E.code) : "", j = E && typeof E == "object" && "httpStatus" in E ? Number(E.httpStatus) : void 0, ee = E && typeof E == "object" && "switchOffer" in E ? E.switchOffer : null;
      m || qe((oe) => cd(oe, { httpStatus: j, code: te, switchOffer: ee }));
    }), () => {
      m = !0;
    };
  }, [ne, L]);
  const { state: de, panel: H } = Fd(q), xt = de.pendingPause ?? null, [lt, ut] = N("none"), [St, pt] = N(!1), [At, P] = N(!1), [Q, Z] = N(!1), [pe, be] = N(!1), [$e, Fe] = N(!1), [rt, Be] = N(null), [Je, Ye] = N(null), [Xe, bn] = N([]), [Br, Yt] = N([]), [$n, Jt] = N(null), [Xt, Bn] = N("chat"), [vn, _n] = N(!1), [Bt, F] = N(k || "en"), [re, ye] = N(r), [Se, at] = N([]), [dt, Pe] = N(null), [yt, xn] = N([]), [Ja, Dn] = N(!1), [On, Xa] = N([]), [sn, In] = N(null), [We, Qa] = N(null), [Cn, Za] = N(!1), [Fn, lc] = N(() => Hg(0)), [Dt, Dr] = N("background"), [cc, es] = N(!1), [ze, Or] = N([]), ts = G([]);
  ts.current = ze;
  const [Fr, jn] = N(null), [uc, jr] = N(null), [dc, qn] = N([]), [kn, qr] = N(!1), [st, Ot] = N(null);
  W(() => {
    if (!st || ze.some((w) => w.id === st)) return;
    const m = ze.find((w) => w.modelRef === st);
    m && Ot(m.id);
  }, [ze, st]);
  const [ns, Hn] = N("xhigh"), [rs, as] = N([]), [ss, Wn] = N(null), [hc, zn] = N(null), [fc, os] = N(!1), [mc, Vn] = N(null), [pc, Hr] = N(!1), [gc, is] = N(!1), [Kn, Wr] = N(!1), [Nn, on] = N(!1), [It, ls] = N(null), [cs, yc] = N(!0), [Gn, Yn] = N(null), [Jn, Xn] = N(null), [us, wn] = N([]), [ds, bc] = N(
    null
  ), [Sn, hs] = N(null);
  Pt.current = hs;
  const fs = se((m) => {
    if (Lt.current = m, !m || !Oe.current) return;
    const w = Oe.current;
    Oe.current = "", m(w);
  }, []), ms = se((m) => {
    const w = Lt.current;
    if (w) {
      w(m);
      return;
    }
    Oe.current = zi(Oe.current, m);
  }, []), Qt = (H == null ? void 0 : H.contactId) || de.selectedAgentId, Zt = fe(() => {
    const m = Sl(yt, de.contacts);
    return he.conversationList !== "drawer" || !Ue ? m : wl(m, Ue.virtualEmployeeId);
  }, [yt, de.contacts, he.conversationList, Ue]), De = Zt.find((m) => m.id === sn) || null, ps = fe(() => {
    var j;
    const m = /* @__PURE__ */ new Set(), w = (j = H == null ? void 0 : H.turns) != null && j.length ? H.turns : de.turns;
    for (const ee of w)
      for (const oe of ee.toolEvents || [])
        if (oe.status === "needs_approval") {
          const _e = String(ee.conversationId || "");
          _e && m.add(_e);
        }
    const E = (H == null ? void 0 : H.conversationId) || de.conversationId || "";
    return m.size || !E ? Array.from(m) : w.some(
      (ee) => (ee.toolEvents || []).some((oe) => oe.status === "needs_approval")
    ) ? [E] : [];
  }, [H == null ? void 0 : H.turns, H == null ? void 0 : H.conversationId, de.turns, de.conversationId]), Qn = Mn(de.contacts, Qt || (De == null ? void 0 : De.contactId) || "") || null, we = Qn || (De ? {
    id: De.contactId || De.conversationId,
    name: De.title,
    type: De.kind === "agent" ? "agent" : De.kind === "human" ? "user" : "group",
    avatarUrl: De.avatarUrl,
    agentId: De.kind === "agent" ? De.contactId : null
  } : null), gs = Mn(de.contacts, $n || "") || null, le = (H == null ? void 0 : H.conversationId) || de.conversationId, zr = Re.homeDashboard !== !1 && y !== "column", vc = zr && !S && (St || !le && !We), Vr = G(null), _c = fe(() => l || (t != null && t.cacheAdapter ? lo(t.cacheAdapter) : (Vr.current || (Vr.current = lo(new ud())), Vr.current)), [l, t == null ? void 0 : t.cacheAdapter]), ct = fe(() => $.find((m) => m.key === (De == null ? void 0 : De.identityKey)) || $.find((m) => m.token) || null, [$, De == null ? void 0 : De.identityKey]), xc = fe(
    () => {
      const m = (ct == null ? void 0 : ct.userId) || U || void 0, w = (ct == null ? void 0 : ct.orgId) || void 0;
      return {
        key: `${m || "anon"}:${w || "personal"}`,
        userId: m,
        orgId: w,
        locale: Bt
      };
    },
    [ct, U, Bt]
  ), Ic = fe(() => {
    const m = ne;
    return {
      async send(w, E, te) {
        if (!m) throw new Error("The chat client is not connected");
        return ct && m.updateAuth && m.updateAuth({
          identity: {
            token: ct.token,
            userId: ct.userId,
            orgId: ct.orgId,
            role: ct.role,
            deviceId: ct.deviceId
          }
        }), m.send(w, E, te);
      }
    };
  }, [ne, ct]), ys = (((Hs = H == null ? void 0 : H.usage) == null ? void 0 : Hs.displayCostMinor) ?? ((Ws = H == null ? void 0 : H.usage) == null ? void 0 : Ws.costCents) ?? 0) + (Nt ?? 0), bs = ys > 0 ? Ll(
    ys,
    ((zs = H == null ? void 0 : H.usage) == null ? void 0 : zs.displayCurrency) ?? Vt ?? null
  ) : null, Zn = Ar(le), er = Zn.autoVoice, vs = fe(() => {
    const m = le || "", w = m && Zt.find((E) => E.conversationId === m) || (De && (!m || De.conversationId === m) ? De : null);
    return w != null && w.ownerAttribution ? ka(w, !1) : null;
  }, [De, le, Zt]), gt = de.history, _s = se(() => {
    q.loadOlderHistory({ conversationId: le || void 0 });
  }, [q, le]), An = fe(() => {
    if (!We) return null;
    const m = !!We.contactId;
    return {
      id: We.contactId || We.conversationId || "",
      name: We.title,
      type: We.roomId ? "group" : m ? "agent" : "user",
      avatarUrl: We.avatarUrl,
      agentId: null
    };
  }, [We]), Kr = fe(() => {
    if (!We) return !1;
    const m = (H == null ? void 0 : H.conversationId) || de.conversationId || "", w = (H == null ? void 0 : H.roomId) || "";
    return !m && !w ? !1 : !!(We.conversationId && We.conversationId === m || We.roomId && We.roomId === w);
  }, [H == null ? void 0 : H.conversationId, H == null ? void 0 : H.roomId, We, de.conversationId]), en = Kr ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...An, avatarUrl: (An == null ? void 0 : An.avatarUrl) || (we == null ? void 0 : we.avatarUrl) || null }
  ) : we || An;
  W(() => {
    if (!We) return;
    const m = (H == null ? void 0 : H.conversationId) || de.conversationId || "", w = (H == null ? void 0 : H.roomId) || "";
    !m && !w || Kr || We.roomId && !m || We.conversationId && !w || Qa(null);
  }, [H == null ? void 0 : H.conversationId, H == null ? void 0 : H.roomId, Kr, We, de.conversationId]);
  const xs = fe(() => {
    var m;
    return sn || (le ? ((m = Zt.find((w) => w.conversationId === le)) == null ? void 0 : m.id) ?? null : null);
  }, [sn, le, Zt]), Qe = Kg({
    lockedAgent: Ue,
    contactName: Y || (en == null ? void 0 : en.name),
    contactSelected: !!en,
    serverAvatarUrl: en == null ? void 0 : en.avatarUrl,
    hostAvatarUrl: ke,
    fallback: z
  }), Ft = fe(() => {
    const m = ze.find((w) => w.id === st);
    return m ? dd(
      m.externalModelId || m.id,
      m.category,
      m.capabilities
    ) ?? [] : null;
  }, [ze, st]), tr = fe(
    () => hd((H == null ? void 0 : H.turns) || de.turns),
    [H == null ? void 0 : H.turns, de.turns]
  ), nr = fe(
    () => He ? Bi(He) : null,
    [He]
  ), rr = fe(
    () => Ft && !Ft.length ? null : nl(ns, Ft),
    [ns, Ft]
  ), Is = fe(
    () => Pp(st, ze),
    [st, ze]
  ), Gr = !!(H != null && H.streaming || de.streaming), Cs = G(null);
  Cs.current = le ?? null;
  const ks = G(null);
  W(() => {
    let m = q.getState().streaming;
    return q.subscribe(() => {
      const w = q.getState();
      m && !w.streaming && (ks.current = {
        conversationId: w.conversationId ?? null,
        at: Date.now()
      }), m = w.streaming;
    });
  }, [q]);
  const Cc = se(
    (m) => {
      var eo, to;
      const w = (m == null ? void 0 : m.data) || {}, E = typeof w.conversationId == "string" ? w.conversationId : "";
      if (!E) return;
      const te = typeof w.unreadDelta == "number" ? w.unreadDelta : 0, j = typeof w.kind == "string" ? w.kind : "", ee = !!te || j === "message" || j === "new_message", oe = wt.current.getState(), _e = oe.turns[oe.turns.length - 1], Le = !!(_e && _e.role === "assistant" && (_e.text || "").trim()), ln = ks.current, cr = Le && (oe.streaming || !!(ln && ln.conversationId === E && Date.now() - ln.at < 1e4));
      if (typeof w.generationInProgress == "boolean" || j === "generation") {
        const nn = w.generationInProgress === !0;
        if (xn(
          (rn) => rn.map(
            (Tn) => Tn.conversationId === E ? { ...Tn, streaming: nn, updatedAt: Date.now() } : Tn
          )
        ), !ee) {
          nn || (eo = Me.current) == null || eo.call(Me), _ == null || _(m);
          return;
        }
      }
      if (!ee) return;
      const Zs = typeof w.preview == "string" ? w.preview : "";
      xn(
        (nn) => nn.map(
          (rn) => rn.conversationId === E ? {
            ...rn,
            unreadCount: Math.max(0, (rn.unreadCount || 0) + (te || 0)),
            ...Zs ? { summary: Zs } : {},
            updatedAt: Date.now()
          } : rn
        )
      );
      const Lc = Cs.current === E, Uc = typeof document > "u" || document.visibilityState === "visible";
      if (Lc && Uc) {
        const nn = typeof w.messageId == "string" ? w.messageId : null;
        !(nn ? wt.current.getState().turns.some((Tn) => Tn.id === nn) : !1) && !cr && Si({
          chat: wt.current,
          client: Ce.current,
          conversationId: E,
          expectsContent: !0
        });
      } else
        (to = Me.current) == null || to.call(Me);
      _ == null || _(m);
    },
    [q, ne, _]
  ), Ae = jd({
    chat: q,
    client: ne,
    conversationId: le,
    contactId: Qt,
    contactStatus: Qn == null ? void 0 : Qn.contactStatus,
    streaming: Gr,
    nexusUnavailable: z,
    fallbackTransport: Ee,
    onInboxEvent: Cc
  });
  Ut.current = {
    presence: Ae.presence,
    nexusReplyDelivered: Ae.nexusReplyDelivered,
    sessionError: Sn
  }, W(() => {
    Ae.presence !== "online" && !Ae.nexusReplyDelivered || hs((m) => m && fd(m) ? null : m);
  }, [Ae.nexusReplyDelivered, Ae.presence]);
  const tn = se(
    (m) => {
      bc(m), b == null || b({
        type: "scaRequired",
        authRequestId: m.authRequestId,
        command: m.command
      });
    },
    [b]
  );
  W(() => {
    nt.current.onScaRequired = tn, nt.current.onDataAccessApproval = (m) => {
      const w = Ai(m);
      w && Xn(w);
    }, nt.current.onPermissionElevationRequired = (m) => {
      wn(
        (w) => oi(
          w,
          si([m], {
            conversationId: le,
            callId: (m == null ? void 0 : m.callId) ?? null
          })[0] ?? m
        )
      );
    }, nt.current.onClientToolRequest = async (m) => {
      Yn(m);
    };
  }, [tn, le]), W(() => {
    wn([]);
  }, [le]), W(() => {
    if (!Qe.mountGrants || !(ne != null && ne.send) || !le) return;
    let m = !1;
    return (async () => {
      try {
        const [w, E] = await Promise.all([
          ne.send("anx.ai-agents.elevations.list", {
            conversationId: le,
            status: ["pending"]
          }),
          ne.send("anx.communicate.conversations.get", { conversationId: le }).catch(() => null)
        ]);
        if (m) return;
        const te = tc(cg(w)), j = E && typeof E == "object" ? E.responseObject ?? E.data ?? E : null, ee = j && typeof j == "object" ? (() => {
          const oe = j, _e = typeof oe.pendingClientToolCallId == "string" ? oe.pendingClientToolCallId : "", Le = oe.pendingPause && typeof oe.pendingPause.callId == "string" ? oe.pendingPause.callId : "";
          return _e || Le;
        })() : "";
        wn(
          si(te, {
            conversationId: le,
            callId: ee || null
          })
        );
      } catch {
      }
    })(), () => {
      m = !0;
    };
  }, [Qe.mountGrants, ne, le]), W(() => {
    if (!(t != null && t.hooks)) return;
    const m = t.hooks, w = { ...m };
    return m.onScaRequired = (E) => {
      var te;
      (te = w.onScaRequired) == null || te.call(w, E), tn(E);
    }, m.onDataAccessApproval = (E) => {
      var j;
      (j = w.onDataAccessApproval) == null || j.call(w, E);
      const te = Ai(E);
      te && Xn(te);
    }, m.onPermissionElevationRequired = (E) => {
      var te;
      (te = w.onPermissionElevationRequired) == null || te.call(w, E), wn((j) => oi(j, E));
    }, m.onClientToolRequest = async (E) => {
      var te;
      await ((te = w.onClientToolRequest) == null ? void 0 : te.call(w, E)), Yn(E);
    }, () => {
      Object.assign(m, w);
    };
  }, [t, tn]), W(() => {
    tt.current && re && Fi(tt.current, re);
  }, [re]), W(() => {
    zg(tt.current, Fn);
  }, [Fn]);
  const Ns = se(() => {
    le && Ct.setAutoVoice(le, !er);
  }, [le, er]), ws = se((m) => {
    lc((w) => {
      const E = Math.max(-2, Math.min(3, m));
      return E === w ? w : (Wg(E), E);
    });
  }, []), ot = se(async () => {
    if (!he.showConversationList) return;
    const m = he.conversationList === "drawer" ? Ue : null;
    Pe(null);
    const w = !!($.length && ne);
    try {
      await q.loadContacts();
    } catch (E) {
      if (Pe(E instanceof Error ? E.message : "Could not load contacts"), !w) return;
    }
    if (w) {
      Dn(!0);
      try {
        const E = await oy({
          identities: $,
          hiddenKeys: On,
          lockedAgent: m,
          status: Cn ? "archived" : "active",
          send: iy(ne)
        });
        xn(E.rows), E.errors.length && !E.rows.length ? Pe(E.errors.join(" ")) : E.errors.length && Pe(E.errors[0]);
      } catch (E) {
        Pe(E instanceof Error ? E.message : "Could not load conversations");
      } finally {
        Dn(!1);
      }
      return;
    }
    Dn(!0);
    try {
      try {
        const E = await q.listConversations({
          status: Cn ? "archived" : "active",
          limit: 100
        });
        at(m ? so(E, m) : E), xn(
          pm(
            m ? so(E, m) : E,
            q.getState().contacts
          )
        );
      } catch (E) {
        at([]), xn([]), Pe(E instanceof Error ? E.message : "Could not load conversations");
      }
    } finally {
      Dn(!1);
    }
  }, [q, he.showConversationList, he.conversationList, ne, $, On, Ue == null ? void 0 : Ue.virtualEmployeeId, Cn]);
  Me.current = ot, W(() => {
    he.conversationList === "drawer" && !Nn || ot();
  }, [ot, he.conversationList, Nn]), W(() => {
    !he.showContactsTab && he.showRoomsTab && ut("rooms"), !he.showContactsTab && !he.showRoomsTab && ut("none");
  }, [he.showContactsTab, he.showRoomsTab]);
  const Ss = se(
    async (m) => {
      if (pt(!1), Ue && !Ma(
        {
          virtualEmployeeId: m.virtualEmployeeId,
          agentId: m.agentId,
          contactId: m.contactId,
          id: m.contactId
        },
        Ue.virtualEmployeeId
      ))
        return;
      he.showConversationDrawer && on(!1);
      const w = $.find((oe) => oe.key === m.identityKey), E = ne;
      w && (E != null && E.updateAuth) && E.updateAuth({
        identity: {
          token: w.token,
          userId: w.userId,
          orgId: w.orgId,
          role: w.role,
          deviceId: w.deviceId
        }
      }), In(m.id), he.showConversationDrawer && on(!1);
      const te = hm(
        m,
        (oe) => Mn(q.getState().contacts, oe)
      );
      Qa({
        title: m.title,
        avatarUrl: m.avatarUrl,
        contactId: te ?? m.contactId ?? null,
        conversationId: m.conversationId || null,
        roomId: m.roomId
      });
      const j = m.lastModelId ?? null, ee = j ? ze.find((oe) => oe.id === j || oe.modelRef === j) : null;
      if (Ot((ee == null ? void 0 : ee.id) ?? j), m.roomId && !m.conversationId) {
        q.rehydrateTurns([], { roomId: m.roomId, detachStream: !0 });
        try {
          await q.streamInit({ roomId: m.roomId });
        } catch (oe) {
          Pe(oe instanceof Error ? oe.message : "Could not open the room");
        }
        return;
      }
      if (!(!m.conversationId || !ne))
        try {
          await Si({
            chat: q,
            client: ne,
            conversationId: m.conversationId,
            expectsContent: m.messageCount > 0 || !!m.summary
          }), await q.streamInit({ conversationId: m.conversationId, contactId: te });
        } catch (oe) {
          Pe(oe instanceof Error ? oe.message : "Could not open conversation");
        }
    },
    [q, he.showConversationDrawer, ne, $, Ue, ze]
  ), ar = se(
    async (m, w) => {
      const E = await q.resetConversation(m, w || void 0);
      q.rehydrateTurns([], { conversationId: E.conversationId, detachStream: !0 }), await q.streamInit({ conversationId: E.conversationId, contactId: m.id }), q.observeSubAgents({ conversationId: E.conversationId });
    },
    [q]
  ), As = se(
    async (m, w) => {
      Pe(null);
      const E = ne, te = $.find((j) => j.key === w.identityKey);
      te && (E != null && E.updateAuth) && E.updateAuth({
        identity: {
          token: te.token,
          userId: te.userId,
          orgId: te.orgId,
          role: te.role,
          deviceId: te.deviceId
        }
      });
      try {
        if (m === "rename") {
          const ee = (window.prompt("Rename conversation", w.title) || "").trim();
          if (!ee || ee === w.title) return;
          w.kind === "group" || w.kind === "room" ? await q.updateRoom({ roomId: w.conversationId, name: ee }) : ne && await ne.send("anx.communicate.conversations.update", {
            conversationId: w.conversationId,
            title: ee
          });
        } else if (m === "archive")
          await q.archiveConversation(w.conversationId);
        else if (m === "delete")
          await q.deleteConversation(w.conversationId);
        else if (m === "reset") {
          const j = Mn(q.getState().contacts, w.contactId || "");
          j && await ar(j, w.conversationId);
        } else m === "leave_group" && await q.leaveRoom({ roomId: w.conversationId, action: "leave" });
        await ot();
      } catch (j) {
        Pe(j instanceof Error ? j.message : "The action failed");
      }
    },
    [q, ne, $, ot, ar]
  ), Ts = se(
    (m) => {
      if (Be(null), Ye(null), m === "new-group") {
        if (!he.showRoomsTab) return;
        be(!0);
        return;
      }
      if (he.showContactsTab) {
        if (m === "new-agent") {
          P(!0);
          return;
        }
        Z(!0), Ug(q).then(bn).catch(() => bn([]));
      }
    },
    [q, he.showContactsTab, he.showRoomsTab]
  ), kc = se(
    async (m) => {
      Fe(!0), Be(null);
      try {
        await Pg(q, m.contact, { title: m.name }), P(!1), In(null), await ot();
      } catch (w) {
        Be(w instanceof Error ? w.message : "Could not start the conversation");
      } finally {
        Fe(!1);
      }
    },
    [q, ot]
  ), Ms = G(de.contacts);
  Ms.current = de.contacts, W(() => {
    if (!At || !ne) return;
    let m = !1;
    return wg(ne, Ms.current).then((w) => {
      m || Yt(w);
    }).catch(() => {
      m || Yt([]);
    }), () => {
      m = !0;
    };
  }, [At, ne]);
  const Nc = fe(() => {
    const m = {};
    for (const w of yt) {
      const E = String(w.contactId || "").trim();
      if (!E || !w.conversationId) continue;
      const te = m[E];
      (!te || w.updatedAt > te.updatedAt) && (m[E] = { conversationId: w.conversationId, updatedAt: w.updatedAt });
    }
    return m;
  }, [yt]), wc = se(
    async (m) => {
      Fe(!0), Be(null);
      try {
        await Wt(q, m.id, m, { forceNew: !1 }), P(!1), In(null), await ot();
      } catch (w) {
        Be(w instanceof Error ? w.message : "Could not open the conversation");
      } finally {
        Fe(!1);
      }
    },
    [q, ot]
  ), Sc = se(
    async (m) => {
      Fe(!0), Be(null);
      try {
        await $g(q, m.contact, {
          title: m.name,
          forceNew: m.forceNew
        }), Z(!1), In(null), await ot();
      } catch (w) {
        Be(w instanceof Error ? w.message : "Could not start the direct message");
      } finally {
        Fe(!1);
      }
    },
    [q, ot]
  ), Ac = se(
    async (m) => {
      Fe(!0), Be(null);
      try {
        const { roomId: w, inviteCode: E } = await Bg(q, m);
        In(null), await ot(), E ? Ye({ token: E, expiresAt: "" }) : be(!1);
      } catch (w) {
        Be(w instanceof Error ? w.message : "Could not create the room");
      } finally {
        Fe(!1);
      }
    },
    [q, ot]
  );
  W(() => {
    const m = window.localStorage, w = go(m);
    w != null && Wr(w), ls(Rh(m));
    let E = !1;
    return Oh().then((te) => {
      E || yc(te);
    }), () => {
      E = !0;
    };
  }, []), W(() => {
    const m = !!(le || Qt || sn), w = window.matchMedia("(max-width: 720px)").matches;
    Mh({
      stored: go(window.localStorage),
      narrow: w,
      threadOpen: m
    }) === !0 && Wr(!0);
  }, [Qt, sn, le]), W(() => {
    if (z) {
      Or([]), jn(null), jr(null), qn([]), qr(!1);
      return;
    }
    let m = !1;
    qr(!0), jn(null);
    const w = (we == null ? void 0 : we.virtualEmployeeId) || void 0;
    return (ne ? Rp(ne, { employeeId: w }) : q.listAvailableModels().then(
      (te) => te.models.map((j) => ({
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
    )).then((te) => {
      var _e;
      if (m) return;
      const j = Gt.current, ee = j ? te.filter(j) : te;
      Or(ee), jn(null), jr(((_e = te.defaultModelId) == null ? void 0 : _e.trim()) || null);
    }).catch((te) => {
      if (!m) {
        Or([]), jr(null);
        const j = te instanceof Error ? te.message.trim() : "";
        jn(j || "Models could not be loaded.");
      }
    }).finally(() => {
      m || qr(!1);
    }), () => {
      m = !0;
    };
  }, [q, ne, we == null ? void 0 : we.virtualEmployeeId, z]), W(() => {
    if (!ne || z) {
      qn([]);
      return;
    }
    let m = !1;
    return Li(ne, "stt").then((w) => {
      m || qn(
        w.map((E) => {
          var te;
          return {
            id: E.id,
            label: E.displayName,
            externalModelId: E.externalModelId || void 0,
            capabilities: (te = E.capabilities) != null && te.length ? E.capabilities : ["stt"],
            category: "stt",
            modalityTransport: E.modalityTransport
          };
        })
      );
    }).catch((w) => {
      console.warn("anx.chat.stt models failed", w instanceof Error ? w.message : w), m || qn([]);
    }), () => {
      m = !0;
    };
  }, [ne, z]), W(() => {
    z || q.observeSubAgents({ conversationId: le || null });
  }, [q, le, z]);
  const Yr = se(async () => {
    var m, w, E, te;
    if (!(ne != null && ne.send) || !le) {
      zn(null);
      return;
    }
    os(!0), Vn(null);
    try {
      const j = await ne.send("anx.workspace.list", {
        conversationId: le
      });
      if ((j == null ? void 0 : j.ok) === !1) {
        Vn(j.message || "Failed to list workspace"), zn(null);
        return;
      }
      const ee = ((m = j == null ? void 0 : j.data) == null ? void 0 : m.items) || ((w = j == null ? void 0 : j.data) == null ? void 0 : w.workspaces) || ((E = j == null ? void 0 : j.responseObject) == null ? void 0 : E.items) || ((te = j == null ? void 0 : j.responseObject) == null ? void 0 : te.workspaces) || [];
      zn(Array.isArray(ee) && ee[0] ? ee[0] : null);
    } catch (j) {
      Vn(j instanceof Error ? j.message : String(j)), zn(null);
    } finally {
      os(!1);
    }
  }, [ne, le]);
  W(() => {
    Yr();
  }, [Yr]), W(() => {
    if (!b) return;
    const m = de.contacts.reduce((w, E) => w + (E.unreadCount || 0), 0);
    b({ type: "unread", count: m });
  }, [b, de.contacts]), W(() => {
    if (!b) return;
    let m = null;
    return m = Wi({
      postToHost: b,
      onFromHost: (w) => {
        var E, te;
        if (w.type === "theme" && ye(w.theme), w.type === "locale" && F(w.locale), w.type === "route" && (Bn(w.route === "scene" ? "scene" : "chat"), w.route === "scene" && _n(!0)), w.type === "appRoute" && q.setAppRouteContext(w.context), w.type === "wakeUnlock" && ((E = q.setWakeUnlocked) == null || E.call(q, w.unlocked)), w.type === "openContact" && w.contactId) {
          if (Ue && w.contactId !== Ue.virtualEmployeeId) return;
          Wt(q, w.contactId).then((j) => {
            const ee = j.lastModelId ?? null, oe = ee ? ts.current.find((_e) => _e.id === ee || _e.modelRef === ee) : null;
            Ot((oe == null ? void 0 : oe.id) ?? ee);
          });
        }
        if (w.type === "prefillComposer") {
          const j = (te = w.contactId) == null ? void 0 : te.trim(), ee = Ue && j && j !== Ue.virtualEmployeeId ? { ...w, contactId: void 0 } : w;
          th({
            chat: q,
            message: ee,
            ensureChatRoute: () => Bn("chat"),
            applyDraft: ms
          });
        }
      }
    }), () => m == null ? void 0 : m.dispose();
  }, [ms, q, Ue, b]);
  const jt = se((m) => {
    const w = `${m.id}:${m.name}`;
    as((E) => E.some((te) => te.tabId === w) ? E : [...E, { ...m, tabId: w }]), Wn(w);
  }, []), sr = (v == null ? void 0 : v.token) ?? 0, Es = G(0);
  W(() => {
    !v || !sr || Es.current !== sr && (Es.current = sr, jt(v.file));
  }, [v, sr, jt]);
  const Rs = se((m) => {
    as((w) => {
      const E = w.filter((te) => te.tabId !== m);
      return Wn((te) => {
        var j;
        return te !== m ? te : ((j = E[E.length - 1]) == null ? void 0 : j.tabId) || null;
      }), E;
    });
  }, []), Tc = se(async () => {
    we && await ar(we, le);
  }, [we, le, ar]), Ps = ze.find((m) => m.id === st) || null, Mc = ty(ze, st, uc), Ze = Ah({
    prefs: It,
    phoneAvailable: cs,
    models: [...ze, ...dc],
    directSupported: po(Ps),
    preferWorkload: (It == null ? void 0 : It.method) !== "phone"
  }), Ls = md(Ze.sttModel), or = Ea(ze), ir = (m) => {
    ls(m), Ph(window.localStorage, m);
  }, Ec = () => {
    Wr((m) => {
      const w = !m;
      return Th(window.localStorage, w), w;
    });
  }, Us = a == null ? void 0 : a.header, $s = a == null ? void 0 : a.headerActions, Bs = a == null ? void 0 : a.empty, Rc = Re.adminPanels && Xt === "admin", Jr = (Vs = H == null ? void 0 : H.turns) != null && Vs.length ? H.turns : de.turns, Ds = he.showConversationDrawer && Nn && !S ? /* @__PURE__ */ s("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => on(!1), children: /* @__PURE__ */ u(
    "aside",
    {
      className: "nexus-chat__past-dialog",
      role: "dialog",
      "aria-label": "Past conversations",
      onClick: (m) => m.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__past-dialog-head", children: [
          /* @__PURE__ */ s("strong", { children: "Past conversations" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => on(!1), children: "Close" })
        ] }),
        /* @__PURE__ */ s(
          hi,
          {
            identities: $,
            hiddenKeys: On,
            rows: Zt,
            loading: Ja,
            error: dt,
            activeRowId: xs,
            activityConnectionStatus: Ae.presence,
            pendingApprovalConversationIds: ps,
            archivedActive: Cn,
            onToggleIdentity: (m) => Xa(
              (w) => w.includes(m) ? w.filter((E) => E !== m) : [...w, m]
            ),
            onOpen: (m) => void Ss(m),
            onRetry: () => void ot(),
            onOpenArchived: () => Za((m) => !m),
            onNewConversation: Ts,
            onRowAction: (m, w) => void As(m, w)
          }
        )
      ]
    }
  ) }) : null, Os = Qe.mountGrants && us.length ? /* @__PURE__ */ s(
    ec,
    {
      prompts: us,
      client: ne,
      chat: q,
      conversationId: le,
      onChange: wn,
      onSca: tn
    }
  ) : null;
  if (y === "column")
    return /* @__PURE__ */ u(
      "div",
      {
        ref: tt,
        className: `nexus-chat nexus-chat--column${g ? ` ${g}` : ""}`,
        lang: Bt,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-bar", children: [
            he.showConversationDrawer ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__past",
                "aria-label": "Past conversations",
                "aria-expanded": Nn,
                onClick: () => on((m) => !m),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ s("span", {}),
            /* @__PURE__ */ s(Xg, { panel: H, chat: q, conversationId: le })
          ] }),
          Ds,
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-thread", children: [
            tr.length || Ke && Ke.length ? /* @__PURE__ */ s(_i, { runs: tr, ledger: Ke }) : null,
            nr && !oo(nr) ? /* @__PURE__ */ u("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ s("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ s(xi, { ...He || {} })
            ] }) : null,
            Sn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Sn }) }) : null,
            Qe.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ s(ai, { info: ds }),
              Gn ? /* @__PURE__ */ s(
                Xo,
                {
                  request: Gn,
                  chat: q,
                  onResolved: () => Yn(null)
                }
              ) : null,
              Jn ? /* @__PURE__ */ s(
                ei,
                {
                  prompt: Jn,
                  client: ne,
                  dataAccessTransport: J,
                  conversationId: le,
                  chat: q,
                  onResponded: () => Xn(null),
                  onSca: tn
                }
              ) : null,
              xt ? /* @__PURE__ */ s(
                Ko,
                {
                  card: xt,
                  chat: q,
                  onResolved: () => {
                  }
                }
              ) : null,
              V ? /* @__PURE__ */ s(
                Yo,
                {
                  question: V,
                  chat: q,
                  conversationId: le,
                  onAnswered: X
                }
              ) : null
            ] }) : null,
            me ? /* @__PURE__ */ s(Jo, { plan: Go(me) }) : null,
            Qe.mountApprovals ? /* @__PURE__ */ s(Eo, { chat: q, turns: Jr }) : null,
            Qe.mountSubagents ? /* @__PURE__ */ s(Lo, { chat: q, client: ne, turns: Jr }) : null,
            /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
              Qe.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ s(
                xr,
                {
                  turns: Jr,
                  streaming: (H == null ? void 0 : H.streaming) || de.streaming,
                  empty: "",
                  chat: q,
                  conversationId: le,
                  onOpenFile: jt,
                  historyHasMore: gt == null ? void 0 : gt.hasMore,
                  historyLoadingMore: gt == null ? void 0 : gt.loadingMore,
                  onLoadOlder: _s
                }
              ),
              /* @__PURE__ */ s(
                Vo,
                {
                  tabs: rs,
                  activeTabId: ss,
                  onSelectTab: Wn,
                  onCloseTab: Rs
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__model-row", children: [
            Re.modelPicker ? /* @__PURE__ */ s(
              Nr,
              {
                models: ze,
                value: st,
                loading: kn,
                onChange: Ot
              }
            ) : null,
            /* @__PURE__ */ s(
              oc,
              {
                levels: Ft,
                value: rr,
                onChange: Hn
              }
            ),
            bs ? /* @__PURE__ */ s(
              "span",
              {
                className: "nexus-chat__model-row-cost",
                title: "Conversation cost (LLM + speech)",
                children: bs
              }
            ) : null
          ] }),
          Fr ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: "alert", children: Fr }) : null,
          L ? /* @__PURE__ */ s(
            So,
            {
              gate: $t,
              onSelectFunding: (m) => qe((w) => io(w, m))
            }
          ) : null,
          Os,
          /* @__PURE__ */ s(
            Co,
            {
              chat: q,
              contacts: de.contacts,
              conversationId: le,
              contactId: Qt,
              streaming: Gr,
              slots: a,
              sendQueue: Ae.queue,
              threadKey: Ae.threadKey,
              queueBannerText: Ae.bannerText,
              queueCount: Ae.queueCount,
              bypassFallback: Ae.bypassFallback,
              onFlushQueue: Ae.retry,
              onCancelQueue: Ae.cancel,
              onQueued: Ae.noteQueued,
              onNexusReply: Ae.noteNexusReply,
              onTransportFailure: Ae.noteTransportFailure,
              models: ze,
              modelsLoading: kn,
              selectedModelId: st,
              onSelectModel: Ot,
              modelOverride: Is,
              reasoningEffort: rr,
              reasoningLevels: Ft,
              onReasoningEffort: Hn,
              showModelPicker: !1,
              autoVoice: er,
              onToggleAutoVoice: Ns,
              ttsEnabled: Re.tts,
              idleTimeoutMs: ce,
              speakFallback: ge,
              chunkingConfig: K ?? void 0,
              voiceInterruptPolicy: ie,
              textScaleDelta: Fn,
              onTextScaleDelta: ws,
              dictationEnabled: Re.dictation,
              dictationMethod: Ze.method,
              sttModelId: ((Ks = Ze.sttModel) == null ? void 0 : Ks.id) || ((Gs = Ze.sttModel) == null ? void 0 : Gs.modelRef) || null,
              sttLive: Ls,
              grantMissing: !!z,
              dictationNote: Ze.note,
              commandClient: ne,
              onOpenFile: jt,
              hideCompact: !0,
              callsEnabled: Re.calls,
              onRegisterDraftSetter: fs
            }
          )
        ]
      }
    );
  const Xr = Re.voice && (vn || Xt === "scene"), Pc = !!(S || Xt === "scene"), lr = !S && Xt !== "scene";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: tt,
      className: `nexus-chat${S ? " nexus-chat--collapsed" : ""}${g ? ` ${g}` : ""}`,
      lang: Bt,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__header", children: Us ? /* @__PURE__ */ s(Us, { chat: q, locale: Bt }) : /* @__PURE__ */ u(vt, { children: [
          he.showConversationDrawer ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Past conversations",
              "aria-expanded": Nn,
              onClick: () => on((m) => !m),
              children: "Past conversations"
            }
          ) : null,
          he.showSidebar ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": Kn ? "Show conversations" : "Hide conversations",
              "aria-expanded": !Kn,
              onClick: Ec,
              children: Kn ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ u("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
              vs ? /* @__PURE__ */ s(
                Et,
                {
                  src: vs,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              Qe.avatarUrl ? /* @__PURE__ */ s(
                Et,
                {
                  src: Qe.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ s("span", { children: Qe.title }),
            nr && !oo(nr) ? /* @__PURE__ */ s(xi, { ...He || {}, compact: !0 }) : null
          ] }),
          we ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                _n(!0), Dr("background");
              },
              children: "Call"
            }
          ) : null,
          $s ? /* @__PURE__ */ s($s, { chat: q, contact: we }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => es(!0), children: "Config" }),
          Re.adminPanels ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => Bn((m) => m === "admin" ? "chat" : "admin"),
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
        (Ys = de.permissionDenied) != null && Ys.length ? /* @__PURE__ */ u("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ u("span", { children: [
            "This app is missing",
            " ",
            de.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          Rt ? /* @__PURE__ */ s("a", { href: Rt, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        Rc ? /* @__PURE__ */ s(Xm, {}) : /* @__PURE__ */ u("div", { className: "nexus-chat__shell", children: [
          he.showSidebar && !S && !Kn ? /* @__PURE__ */ u("aside", { className: "nexus-chat__sidebar", children: [
            zr || he.showContactsTab || he.showRoomsTab ? /* @__PURE__ */ u("div", { className: "nexus-chat__tabs", children: [
              zr ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab nexus-chat__tab--home${St ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": St,
                  "aria-label": "Home",
                  title: "Home",
                  onClick: () => {
                    pt(!0), ut("none");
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
              he.showContactsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${lt === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": lt === "contacts",
                  onClick: () => {
                    pt(!1), ut((m) => m === "contacts" ? "none" : "contacts");
                  },
                  children: "Contacts"
                }
              ) : null,
              he.showRoomsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${lt === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": lt === "rooms",
                  onClick: () => {
                    pt(!1), ut((m) => m === "rooms" ? "none" : "rooms");
                  },
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ s(
              hi,
              {
                identities: $,
                hiddenKeys: On,
                rows: Zt,
                loading: Ja,
                error: dt,
                activeRowId: xs,
                highlightAgentId: he.highlightAgentId,
                activityConnectionStatus: Ae.presence,
                pendingApprovalConversationIds: ps,
                archivedActive: Cn,
                onToggleIdentity: (m) => Xa(
                  (w) => w.includes(m) ? w.filter((E) => E !== m) : [...w, m]
                ),
                onOpen: (m) => void Ss(m),
                onRetry: () => void ot(),
                onOpenArchived: () => Za((m) => !m),
                onNewConversation: Ts,
                onRowAction: (m, w) => void As(m, w)
              }
            ),
            lt === "contacts" && he.showNewDm ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ s(
              lh,
              {
                chat: q,
                contacts: de.contacts,
                conversationRows: Se,
                activeContactId: Qt,
                highlightAgentId: he.highlightAgentId,
                slots: a,
                onActionSheet: he.showContactSheet ? (m) => Jt(m) : void 0
              }
            ) }) : null,
            lt === "rooms" && he.showRoomsTab ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ s(Mm, { chat: q }) }) : null
          ] }) : null,
          Ds,
          /* @__PURE__ */ u("main", { className: "nexus-chat__main", children: [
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
              /* @__PURE__ */ u("div", { className: "nexus-chat__callbar", role: "group", "aria-label": "Call controls", children: [
                /* @__PURE__ */ s("span", { children: Qe.title }),
                [
                  ["background", "Background"],
                  ["transcript", "Transcript"],
                  ["avatar", "Avatar"]
                ].map(([m, w]) => /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Dt === m ? " is-on" : ""}`,
                    "aria-pressed": Dt === m,
                    "aria-label": w,
                    title: w,
                    onClick: () => Dr(m),
                    children: w
                  },
                  m
                ))
              ] })
            ) : null,
            Sn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Sn }) }) : null,
            vc ? /* @__PURE__ */ s(
              Ld,
              {
                chat: q,
                client: Ic,
                identity: xc,
                cache: _c,
                publicFilesBaseUrl: c ?? (t == null ? void 0 : t.publicFilesBaseUrl) ?? void 0,
                layout: o,
                widgets: i,
                locale: Bt,
                onOpenUrl: d,
                onOpenFile: jt,
                onOpenWidget: p,
                onActionPerformed: f,
                onInstallApp: C,
                onGrant: x,
                onError: (m) => Pe(m)
              }
            ) : /* @__PURE__ */ u(vt, { children: [
              Qe.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
                /* @__PURE__ */ s(ai, { info: ds }),
                Gn ? /* @__PURE__ */ s(
                  Xo,
                  {
                    request: Gn,
                    chat: q,
                    onResolved: () => Yn(null)
                  }
                ) : null,
                Jn ? /* @__PURE__ */ s(
                  ei,
                  {
                    prompt: Jn,
                    client: ne,
                    dataAccessTransport: J,
                    conversationId: le,
                    chat: q,
                    onResponded: () => Xn(null),
                    onSca: tn
                  }
                ) : null,
                xt ? /* @__PURE__ */ s(
                  Ko,
                  {
                    card: xt,
                    chat: q,
                    onResolved: () => {
                    }
                  }
                ) : null,
                V ? /* @__PURE__ */ s(
                  Yo,
                  {
                    question: V,
                    chat: q,
                    conversationId: le,
                    onAnswered: X
                  }
                ) : null
              ] }) : null,
              me ? /* @__PURE__ */ s(Jo, { plan: Go(me) }) : null,
              Qe.mountApprovals ? /* @__PURE__ */ s(Eo, { chat: q, turns: (H == null ? void 0 : H.turns) || de.turns }) : null,
              tr.length || Ke && Ke.length ? /* @__PURE__ */ s(_i, { runs: tr, ledger: Ke }) : null,
              Qe.mountSubagents ? /* @__PURE__ */ s(
                Lo,
                {
                  chat: q,
                  client: ne,
                  turns: (H == null ? void 0 : H.turns) || de.turns
                }
              ) : null,
              /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
                Qe.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
                Xr ? /* @__PURE__ */ s("div", { style: Dt === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ s(
                  Tm,
                  {
                    chat: q,
                    client: ne,
                    contact: we,
                    conversationId: le,
                    turns: (H == null ? void 0 : H.turns) || [],
                    streaming: (H == null ? void 0 : H.streaming) || de.streaming,
                    collapsed: Pc,
                    view: Dt,
                    autoStart: !0,
                    autoSpeak: Dt !== "background",
                    ttsEnabled: Re.tts,
                    idleTimeoutMs: ce,
                    speakFallback: ge,
                    chunkingConfig: K ?? void 0,
                    vrmEnabled: Re.companionVrm,
                    onView: Dr,
                    onVoiceActive: (m) => b == null ? void 0 : b({ type: "voiceActive", active: m }),
                    onVoiceState: (m) => b == null ? void 0 : b({
                      type: "voiceState",
                      active: m.active,
                      muted: m.muted,
                      status: m.status,
                      title: Qe.title,
                      avatarUrl: (we == null ? void 0 : we.avatarUrl) || null,
                      errorMessage: m.errorMessage,
                      contactId: (we == null ? void 0 : we.id) ?? null,
                      agentId: (we == null ? void 0 : we.agentId) ?? (we == null ? void 0 : we.virtualEmployeeId) ?? null
                    })
                  }
                ) }) : null,
                Dt === "background" || !Xr ? /* @__PURE__ */ s(
                  xr,
                  {
                    turns: (H == null ? void 0 : H.turns) || de.turns,
                    streaming: (H == null ? void 0 : H.streaming) || de.streaming,
                    empty: Bs ? /* @__PURE__ */ s(Bs, {}) : Qe.empty,
                    chat: q,
                    conversationId: le,
                    onOpenFile: jt,
                    historyHasMore: gt == null ? void 0 : gt.hasMore,
                    historyLoadingMore: gt == null ? void 0 : gt.loadingMore,
                    onLoadOlder: _s,
                    speakingTurnId: Zn.turnId,
                    autoVoice: Zn.autoVoice,
                    onCancelSpeak: () => {
                      le && Ct.cancelSpeech(le);
                    },
                    onToggleAutoVoice: () => {
                      le && Ct.setAutoVoice(le, !Zn.autoVoice);
                    },
                    onOpenVoiceSettings: an
                  }
                ) : null,
                /* @__PURE__ */ s(
                  Vo,
                  {
                    tabs: rs,
                    activeTabId: ss,
                    onSelectTab: Wn,
                    onCloseTab: Rs
                  }
                )
              ] }),
              lr && L ? /* @__PURE__ */ s(
                So,
                {
                  gate: $t,
                  onSelectFunding: (m) => qe((w) => io(w, m))
                }
              ) : null,
              lr ? /* @__PURE__ */ s(
                ay,
                {
                  panel: H,
                  models: Re.modelPicker ? ze : [],
                  modelsLoading: kn,
                  selectedModelId: st,
                  onSelectModel: Ot,
                  reasoningLevels: Ft,
                  reasoningEffort: rr,
                  onReasoningEffort: Hn,
                  unavailable: z,
                  nexusLogin: ue,
                  effectiveModel: Mc,
                  modelsError: Fr,
                  chat: q,
                  conversationId: le
                }
              ) : null,
              lr ? Os : null,
              lr ? /* @__PURE__ */ s(
                Co,
                {
                  chat: q,
                  contacts: de.contacts,
                  conversationId: le,
                  contactId: Qt,
                  streaming: Gr,
                  slots: a,
                  sendQueue: Ae.queue,
                  threadKey: Ae.threadKey,
                  queueBannerText: Ae.bannerText,
                  queueCount: Ae.queueCount,
                  bypassFallback: Ae.bypassFallback,
                  onFlushQueue: Ae.retry,
                  onCancelQueue: Ae.cancel,
                  onQueued: Ae.noteQueued,
                  onNexusReply: Ae.noteNexusReply,
                  onTransportFailure: Ae.noteTransportFailure,
                  models: ze,
                  modelsLoading: kn,
                  selectedModelId: st,
                  onSelectModel: Ot,
                  modelOverride: Is,
                  reasoningEffort: rr,
                  reasoningLevels: Ft,
                  onReasoningEffort: Hn,
                  showModelPicker: Lh(),
                  autoVoice: er,
                  onToggleAutoVoice: Ns,
                  ttsEnabled: Re.tts,
                  idleTimeoutMs: ce,
                  speakFallback: ge,
                  chunkingConfig: K ?? void 0,
                  autoSpeak: Dt === "background" || !Xr,
                  voiceInterruptPolicy: ie,
                  textScaleDelta: Fn,
                  onTextScaleDelta: ws,
                  dictationEnabled: Re.dictation,
                  dictationMethod: Ze.method,
                  sttModelId: ((Js = Ze.sttModel) == null ? void 0 : Js.id) || ((Xs = Ze.sttModel) == null ? void 0 : Xs.modelRef) || null,
                  sttLive: Ls,
                  grantMissing: !!z,
                  dictationNote: Ze.note,
                  commandClient: ne,
                  onOpenFile: jt,
                  hideCompact: !0,
                  callsEnabled: Re.calls,
                  onRegisterDraftSetter: fs
                }
              ) : null
            ] })
          ] })
        ] }),
        he.showContactSheet && gs ? /* @__PURE__ */ s(
          gm,
          {
            contact: gs,
            chat: q,
            client: ne,
            onClose: () => Jt(null)
          }
        ) : null,
        /* @__PURE__ */ s(
          eg,
          {
            open: pc,
            client: ne,
            conversationId: le,
            workspace: hc,
            loading: fc,
            error: mc,
            onClose: () => Hr(!1),
            onChanged: () => void Yr(),
            onError: (m) => Vn(m),
            onOpenItem: (m) => jt({
              id: m.fileId || m.id,
              name: m.label || m.fileId || m.id,
              mimeType: m.mimeType,
              url: m.url || m.previewUrl || m.downloadUrl,
              downloadUrl: m.downloadUrl || m.url
            }),
            onUpload: () => {
              Hr(!1);
            }
          }
        ),
        cc ? /* @__PURE__ */ u("div", { className: "nexus-chat__sheet", role: "dialog", "aria-label": "Chat options", children: [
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
                  disabled: !cs,
                  onChange: () => ir({ method: "phone", sttModelId: (It == null ? void 0 : It.sttModelId) || null })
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
                  disabled: !or.length,
                  onChange: () => {
                    var m, w;
                    return ir({
                      method: "model",
                      sttModelId: ((m = Ze.sttModel) == null ? void 0 : m.id) || ((w = or[0]) == null ? void 0 : w.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            Ze.method === "model" && or.length ? /* @__PURE__ */ s(
              "select",
              {
                "aria-label": "Speech model",
                value: ((Qs = Ze.sttModel) == null ? void 0 : Qs.id) || "",
                onChange: (m) => ir({ method: "model", sttModelId: m.target.value || null }),
                children: or.map((m) => /* @__PURE__ */ s("option", { value: m.id || m.modelRef, children: m.label || m.id }, m.id || m.modelRef))
              }
            ) : null,
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: Ze.method === "direct",
                  disabled: !po(Ps),
                  onChange: () => ir({ method: "direct", sttModelId: (It == null ? void 0 : It.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            Ze.note ? /* @__PURE__ */ s("p", { className: "nexus-chat__hint", children: Ze.note }) : null
          ] }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => is(!0), children: "Avatar config" }),
          we ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => void Tc(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => Hr(!0), children: "Workspace" }),
          Re.modelPicker ? /* @__PURE__ */ s(
            Nr,
            {
              models: ze,
              value: st,
              loading: kn,
              onChange: Ot
            }
          ) : null,
          /* @__PURE__ */ s(
            Jm,
            {
              panel: H,
              chat: q,
              client: ne,
              conversationId: le,
              voiceCostMinor: Nt,
              voiceCostCurrency: Vt
            }
          ),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => es(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ s(
          dg,
          {
            open: gc,
            onClose: () => is(!1),
            client: ne,
            isAdmin: A,
            currentUserId: U
          }
        ),
        /* @__PURE__ */ s(
          vi,
          {
            open: At,
            mode: "agent",
            contacts: de.contacts,
            allowName: !0,
            apps: Br,
            lastByContactId: Nc,
            onOpenLast: (m) => void wc(m),
            saving: $e,
            error: rt,
            onClose: () => P(!1),
            onSelect: (m) => void kc(m)
          }
        ),
        /* @__PURE__ */ s(
          vi,
          {
            open: Q,
            mode: "dm",
            contacts: de.contacts,
            allowName: !0,
            resumableContactIds: Xe,
            saving: $e,
            error: rt,
            onClose: () => Z(!1),
            onSelect: (m) => void Sc(m)
          }
        ),
        /* @__PURE__ */ s(
          Rg,
          {
            open: pe,
            contacts: de.contacts,
            saving: $e,
            error: rt,
            inviteToken: Je == null ? void 0 : Je.token,
            inviteExpiresAt: Je == null ? void 0 : Je.expiresAt,
            onCancel: () => {
              be(!1), Ye(null), Be(null);
            },
            onDone: () => {
              be(!1), Ye(null);
            },
            onSubmit: (m) => void Ac(m)
          }
        )
      ]
    }
  );
}
const Tt = {
  width: 760,
  height: 700,
  minWidth: 360,
  minHeight: 420,
  maxWidthRatio: 0.94,
  maxHeightRatio: 0.9,
  splitRatio: 0.5
};
function ht(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function ic(e, t, n, r, a, o) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const i = ht(e, n, window.innerWidth * a), l = ht(t, r, window.innerHeight * o);
  return {
    x: Math.max(8, window.innerWidth - i - 20),
    y: Math.max(8, window.innerHeight - l - 84),
    width: i,
    height: l
  };
}
function hy(e, t, n, r, a) {
  const o = ic(Tt.width, Tt.height, t, n, r, a);
  if (!e) return o;
  const i = ht(Number(e.width) || o.width, t, typeof window > "u" ? o.width : window.innerWidth * r), l = ht(Number(e.height) || o.height, n, typeof window > "u" ? o.height : window.innerHeight * a), c = ht(Number(e.x) || o.x, 8, typeof window > "u" ? o.x : Math.max(8, window.innerWidth - i - 8)), d = ht(Number(e.y) || o.y, 8, typeof window > "u" ? o.y : Math.max(8, window.innerHeight - l - 8));
  return { x: c, y: d, width: i, height: l };
}
function Oy({
  title: e = "Nexus chat",
  storageKey: t = "nexus-chat-widget-shell-v1",
  defaultMode: n = "floating",
  defaultWidth: r = Tt.width,
  defaultHeight: a = Tt.height,
  minWidth: o = Tt.minWidth,
  minHeight: i = Tt.minHeight,
  maxWidthRatio: l = Tt.maxWidthRatio,
  maxHeightRatio: c = Tt.maxHeightRatio,
  splitRatio: d = Tt.splitRatio,
  onModeChange: p,
  ...f
}) {
  const [v, C] = N(!1), [x, h] = N(n), [S, g] = N(
    () => ic(r, a, o, i, l, c)
  ), [y, b] = N(() => ht(d, 0.22, 0.7)), [_, k] = N(null), A = G(null);
  W(() => {
    try {
      const I = localStorage.getItem(t);
      if (!I) return;
      const R = JSON.parse(I);
      (R.mode === "floating" || R.mode === "split") && h(R.mode), R.layout && g(hy(R.layout, o, i, l, c)), typeof R.splitRatio == "number" && b(ht(R.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, o, i, l, c]), W(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: x, layout: S, splitRatio: y }));
    } catch {
    }
  }, [t, x, S, y]);
  const U = se(
    (I) => {
      h(I), p == null || p(I);
    },
    [p]
  ), $ = se(
    (I, R) => {
      R.preventDefault(), A.current = {
        startX: R.clientX,
        startY: R.clientY,
        startLayout: S,
        startRatio: y
      }, k(I);
    },
    [S, y]
  );
  W(() => {
    if (!_) return;
    const I = (M) => {
      const B = A.current;
      if (!B || typeof window > "u") return;
      const D = M.clientX - B.startX, T = M.clientY - B.startY;
      _ === "move" ? g((O) => ({
        ...O,
        x: ht(B.startLayout.x + D, 8, Math.max(8, window.innerWidth - O.width - 8)),
        y: ht(B.startLayout.y + T, 8, Math.max(8, window.innerHeight - O.height - 8))
      })) : _ === "resize" ? g((O) => ({
        ...O,
        width: ht(B.startLayout.width + D, o, window.innerWidth * l),
        height: ht(B.startLayout.height + T, i, window.innerHeight * c)
      })) : _ === "split" && b(ht(B.startRatio - D / window.innerWidth, 0.22, 0.7));
    }, R = () => k(null);
    return window.addEventListener("pointermove", I), window.addEventListener("pointerup", R), () => {
      window.removeEventListener("pointermove", I), window.removeEventListener("pointerup", R);
    };
  }, [_, o, i, l, c]);
  const L = fe(
    () => x === "split" ? { width: `${y * 100}%` } : { left: S.x, top: S.y, width: S.width, height: S.height },
    [x, y, S]
  );
  return /* @__PURE__ */ u("div", { className: "nexus-chat-widget-shell", "data-mode": x, children: [
    /* @__PURE__ */ s(
      "button",
      {
        className: "nexus-chat-widget-shell__fab",
        type: "button",
        title: v ? "Close Nexus chat" : "Nexus chat",
        onClick: () => C((I) => !I),
        children: v ? "×" : "💬"
      }
    ),
    v ? /* @__PURE__ */ u(
      "div",
      {
        className: `nexus-chat-widget-shell__panel nexus-chat-widget-shell__panel--${x}`,
        style: L,
        children: [
          /* @__PURE__ */ u(
            "div",
            {
              className: "nexus-chat-widget-shell__bar",
              onPointerDown: (I) => {
                x === "floating" && $("move", I);
              },
              children: [
                /* @__PURE__ */ s("strong", { children: e }),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    title: x === "split" ? "Float the chat" : "Split screen",
                    onClick: () => U(x === "split" ? "floating" : "split"),
                    children: x === "split" ? "Float" : "Split"
                  }
                ),
                /* @__PURE__ */ s("button", { type: "button", title: "Close", onClick: () => C(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ s("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ s(dy, { ...f }) }),
          x === "floating" ? /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__resize",
              title: "Resize",
              onPointerDown: (I) => $("resize", I)
            }
          ) : /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__split-handle",
              title: "Resize split",
              onPointerDown: (I) => $("split", I)
            }
          )
        ]
      }
    ) : null
  ] });
}
async function fy(e) {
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
async function Fy() {
  return !!await fy({});
}
const Ti = Ra("nexus-chat-react");
function jy({ subjectId: e, initial: t, onSave: n }) {
  var l;
  const r = fe(
    () => _r(Ti.get(e), t || { v: 1 }),
    [e, t]
  ), [a, o] = N(r), i = (c) => {
    o((d) => _r(d, { ...c, v: 1 }));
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
          Ti.set(e, c), n == null || n(c, $i(c));
        },
        children: "Save presence"
      }
    ),
    /* @__PURE__ */ s("p", { style: { fontSize: 12, color: "var(--nx-chat-muted)", margin: 0 }, children: "Persists locally and emits a profile patch (`presence` + `vrmUrl` / `avatar3dUrl`) for existing update commands. Portal ClusterEditor reads the same fields." })
  ] });
}
function my(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function qy({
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
          /* @__PURE__ */ s("span", { "aria-hidden": !0, children: my(i) }),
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
function gr() {
  return `chat-cache-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
const py = 15e3;
function Hy(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((o) => {
    const i = t.get(o.requestId);
    i && (t.delete(o.requestId), clearTimeout(i.timer), i.resolve(o));
  }), r = (o) => new Promise((i) => {
    const l = setTimeout(() => {
      t.has(o.requestId) && (t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 }));
    }, py);
    t.set(o.requestId, { resolve: i, timer: l });
    try {
      e.send(o);
    } catch {
      clearTimeout(l), t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 });
    }
  });
  return {
    async get(o) {
      const i = await r({ type: "chatCacheRequest", requestId: gr(), op: "get", key: o });
      return i.ok && typeof i.value == "string" ? i.value : null;
    },
    async set(o, i) {
      await r({ type: "chatCacheRequest", requestId: gr(), op: "set", key: o, value: i });
    },
    async delete(o) {
      await r({ type: "chatCacheRequest", requestId: gr(), op: "delete", key: o });
    },
    async keys() {
      const o = await r({ type: "chatCacheRequest", requestId: gr(), op: "keys" });
      return o.ok && Array.isArray(o.keys) ? o.keys : [];
    },
    dispose() {
      n();
      for (const [, o] of t) clearTimeout(o.timer);
      t.clear();
    }
  };
}
const Mi = [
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
function Wy(e) {
  const t = () => {
    var r;
    return ((r = e.getScreen()) == null ? void 0 : r.tools) || [];
  }, n = new Set(Mi.map((r) => r.name));
  return {
    schemas() {
      const r = /* @__PURE__ */ new Map();
      for (const a of [...Mi, ...t()])
        r.set(a.name, a);
      return [...r.values()];
    },
    canExecute(r) {
      return n.has(r) ? !0 : t().some((a) => a.name === r) && typeof e.runHostTool == "function";
    },
    async execute(r, a) {
      if (r === "anx.page.search") return gy(e.getSitemap(), a);
      if (r === "anx.page.understand") return by(e.getScreen());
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
function gy(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((o) => ({ page: o, score: yy(o, n) })).filter((o) => o.score > 0).sort((o, i) => i.score - o.score).slice(0, r).map((o) => o.page) } : { ok: !1, hits: [] };
}
function yy(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), a = (e.summary || "").toLowerCase();
  let o = 0;
  return (n === t || r === t) && (o += 100), n.includes(t) && (o += 40), r.includes(t) && (o += 25), a.includes(t) && (o += 10), o;
}
function by(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function zy() {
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
function Vy(e) {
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
      }, c = vy() ? await xy(l) : await _y(t, r, n.token, l), d = Number(c.responseCode ?? c.status ?? 0), p = c.responseObject ?? c.data ?? c;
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
function vy() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function _y(e, t, n, r) {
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
function xy(e) {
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
  Xm as AdminRoutes,
  Eo as ApprovalsStrip,
  Yo as AskUserChoiceWidget,
  ch as CHAT_MARKDOWN_ROOT_CLASS,
  Et as CachedAvatarImage,
  Ld as ChatHome,
  gh as CheckBackCard,
  Xo as ClientToolGrantCard,
  Co as Composer,
  dg as ConfigSheet,
  gm as ContactActionSheet,
  lh as ContactList,
  wd as DARK_THEME,
  Yy as DEFAULT_FEATURES,
  $d as DEFAULT_REACT_FEATURES,
  Nd as DEFAULT_THEME,
  ei as DataAccessPromptCard,
  yh as ExplainActionChip,
  Rl as FALLBACK_VOICE_VRM,
  Vo as FileViewer,
  So as FundingQuickSelect,
  Jf as GuestContinue,
  Mi as HOST_GENERIC_PAGE_TOOLS,
  qd as HOST_PREFILL_TEXT_MAX,
  Lp as HTML_PURIFY_CONFIG,
  Up as HTML_VIEWER_CSP,
  Sd as LIGHT_THEME,
  Nr as ModelPicker,
  Oo as ModelPickerRow,
  Ad as NEXUS_THEME_PRESETS,
  dy as NexusChatApp,
  Oy as NexusChatWidgetShell,
  Ve as PREVIEW_KIND,
  Ko as PendingPauseCardView,
  $y as PermissionElevationCard,
  ec as PermissionElevationDock,
  xi as PermissionSummaryCard,
  Jo as PlanCardView,
  bh as PrecedentUsedChip,
  jy as PresenceStudio,
  Mm as RoomsPanel,
  ai as ScaRequiredBanner,
  Jm as SpendChip,
  Lo as SubAgentsStrip,
  lf as TTS_DIALOG_TEST_PHRASE,
  xr as ThreadView,
  vh as ToolTimelineRow,
  ol as TtsSettingsDialog,
  Ly as UNTITLED_CONVERSATION_LABEL,
  dn as UsageBars,
  hg as VoiceActivityIcon,
  Jy as VoiceActivityStore,
  xm as VoiceAvatarCanvas,
  Tm as VoiceLayout,
  Im as WAKE_NOT_AUTH_COPY,
  Sm as WakeMicIndicator,
  _i as WorkingOnStrip,
  eg as WorkspacePopup,
  qy as WorkspaceStrip,
  rh as applyClientToolsProps,
  ah as applyPageToolsProp,
  My as applyThemePresetToElement,
  Fi as applyThemeToElement,
  nh as applyToolsProps,
  Vh as blobToInlineAudio,
  Pp as buildModelOverride,
  Xy as buildPermissionSummary,
  Qy as buildWorkingOnSummary,
  Ym as contextUsagePercent,
  Cl as conversationTitleOf,
  Dd as coreFeaturesFromReact,
  sf as createAutoSpeakQueue,
  Wi as createHostBridge,
  Wy as createHostPageTools,
  Zy as createNexusChat,
  eb as createPresenceStore,
  Vy as createRegionCommandClient,
  zy as createSendQueue,
  tb as createVoiceModeState,
  Hy as createWebViewChatCacheAdapter,
  Kp as detectPreviewKind,
  Jd as drainStashedHostMessages,
  ym as embodimentLipSyncEnabled,
  nb as explainHasReason,
  rb as explainInputFromRun,
  ab as explainLastAction,
  sb as findChatContact,
  Uo as formatContextTokensLabel,
  zl as hostingBadges,
  Qo as isDataAccessAppForbidden,
  oh as isPictureCatalogAsset,
  Ey as listenWindowMessages,
  ji as loadConversationHistory,
  Rp as loadPickerModels,
  fy as loadWakeEngine,
  ob as maskAudience,
  Tp as mergeEntitledModelsForPicker,
  ib as mergeParticipantPresenceV1,
  xp as mergePickerModels,
  Bd as mergeReactFeatures,
  lb as modeLabel,
  Dp as normalizeSheetView,
  tf as normalizeVoiceInterruptPolicy,
  Wt as openContactThread,
  Wd as parseHostMessage,
  cb as parseModeChangedEvent,
  ub as parseParticipantPresenceV1,
  db as parsePendingPauseCard,
  hb as parsePlanCard,
  fb as parsePlanPointer,
  mb as parseUserChoiceQuestion,
  By as pendingElevationPrompt,
  tc as pendingElevationPrompts,
  pb as permissionSummaryIsEmpty,
  Zo as planDataAccessResponse,
  Go as planFromPointer,
  gb as planProgressLabel,
  El as playAssistantEmbodiment,
  Ao as playSessionRoutine,
  Uy as policyBadges,
  Ry as readAutoVoice,
  Tl as readEmbodimentProfile,
  yb as readPresenceFromProfile,
  wm as readWakeWordConfig,
  Dy as removeElevationPrompt,
  dh as renderChatMarkdown,
  Bp as renderMarkdown,
  Ml as resolveEmbodimentFace,
  Ur as resolveModelProvider,
  Td as resolveThemePreset,
  Aa as sanitizeHtml,
  Wa as sanitizeProviderIconUrl,
  rf as shouldClearQueueOnSend,
  nf as shouldStopOnSend,
  sh as sortContactsForList,
  al as spokenTurnKey,
  zh as startMicCapture,
  Yd as stashHostMessage,
  Um as subAgentChipLabel,
  bb as summarizeArgs,
  Lm as summarizeSubAgentChip,
  Md as themeToCssVars,
  vm as unplayedAssistantTurns,
  cg as unwrapElevationList,
  oi as upsertElevationPrompt,
  Fd as useChatPanel,
  qi as useChatState,
  Od as useCompanionState,
  vb as useModeTransition,
  Ar as useVoiceActivity,
  _b as voiceActivityStore,
  Fy as wakeEngineAvailable,
  km as wakeIndicatorFacts,
  Cm as wakeIndicatorView,
  Nm as wakeToggleVisible,
  si as withElevationResumeBinding,
  xb as workingOnRunsFromTurns,
  Pm as worstSubAgentStatus,
  zo as wrapSanitizedHtmlDocument,
  Py as writeAutoVoice,
  Ib as writePresenceIntoProfilePatch
};
