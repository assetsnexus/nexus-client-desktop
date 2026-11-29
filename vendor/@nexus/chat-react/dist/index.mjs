import { jsxs as u, jsx as s, Fragment as xt } from "react/jsx-runtime";
import { useRef as V, useMemo as fe, useCallback as se, useState as C, useEffect as z, useSyncExternalStore as Mi, useLayoutEffect as Ei, useId as Uc } from "react";
import { findChatContact as An, DEFAULT_FEATURES as $c, createOutgoingSendQueue as Bc, createOutgoingQueueMetrics as Dc, StreamEndpointResolver as Oc, subscribeConversationActivity as Fc, sessionListPresence as jc, outgoingThreadKey as qc, fallbackTransportSelected as Hc, shouldHoldOutgoingForNexus as Wc, outgoingQueueBannerText as zc, reduceReachLatch as lr, flushOutgoingMessages as Vc, shouldAutoFlushOutgoing as Kc, voiceActivityStore as Tt, buildContactThreadIndex as Gc, conversationHighlightsAgent as Ta, partitionTimelineRuns as Yc, selectPromotedCheckBackRun as Jc, parseScheduleCheckBackResult as Xc, isCheckBackOverdue as to, isScheduleCheckBackTool as Ri, isCheckBackWaiting as Qc, checkBackRemainingMs as Zc, isCheckBackTriggerSettledError as eu, formatCheckBackCountdown as tu, explainLastAction as nu, parsePrecedentUse as ru, parseMediaImages as au, presentToolRunRow as su, explainHasReason as ou, explainInputFromRun as iu, isVoiceBubble as lu, isPostedFromVoice as cu, filterSttModelsForPicker as Ma, modelHasSttCapability as no, DictationFailure as Ut, micFailureCode as uu, DEFAULT_SPEECH_CHUNKING_CONFIG as du, hashContent as hu, splitSpeechChunks as fu, nextSpeechChunk as mu, getContactTts as pu, listAudioModels as Pi, listTtsVoices as gu, setContactTts as yu, clearContactTts as ro, createAndPollTts as bu, playAudioUrl as vu, parseMentions as _u, isRetryableOutgoingFailure as xu, latestUnsentUserTurnId as Iu, decideDictationCapture as Xr, createLiveSttSession as Cu, connectLiveSttWebSocket as ku, transcribeOrNull as Nu, transcriptionFailureCode as wu, uploadOptsForChatFileDestination as Su, fundingQuickSelectModel as Au, guestContinuePresentation as Tu, UNTITLED_CONVERSATION_LABEL as Mu, resolveConversationLabel as Li, ownerMarkUrl as Eu, parseOwnerAttribution as Ru, conversationPartnerNameOf as Pu, createPresenceStore as Ea, createVoiceModeState as Lu, readPresenceFromProfile as Uu, createSpeakTurnController as $u, collectSubAgentRuns as Bu, visibleSubAgentStripRuns as Du, isActiveSubAgentStripStatus as Ou, messageAgentRun as Fu, getAgentRun as ju, cancelAgentRun as qu, resumeAgentRun as Hu, pauseAgentRun as Wu, usageBarModel as Ra, HOSTING_BADGE_LABELS as zu, DATA_POLICY_BADGE_LABELS as Qr, modelPriceSymbols as Vu, chatModelPriceLevel as Ku, isChatAgentPickerModel as Gu, modeLabel as Tn, planProgressLabel as Yu, mergeParticipantPresenceV1 as br, writePresenceIntoProfilePatch as Ui, resolveConversationListMode as Ju, parseHighlightAgentId as Xu, buildWorkingOnSummary as Qu, buildPermissionSummary as $i, threadEmptyLabel as Zu, resolveDisplayAvatar as ed, lockedAgentVisibleName as td, contextUsageModel as nd, parseLockedAgent as rd, createNexusChat as ad, initialFundingGate as sd, createAgentAccessClient as od, applyAccessDecision as id, applyTurnFailure as ld, MemoryChatCacheAdapter as cd, resolveReasoningEffortLevels as ud, workingOnRunsFromTurns as dd, isUnreachableLabel as hd, filterConversationsForLockedAgent as ao, modelSupportsSttStream as fd, permissionSummaryIsEmpty as so, selectFunding as oo, sessionErrorAfterFailure as md } from "@nexus/chat-core";
import { DEFAULT_FEATURES as Gy, VoiceActivityStore as Yy, buildPermissionSummary as Jy, buildWorkingOnSummary as Xy, createNexusChat as Qy, createPresenceStore as Zy, createVoiceModeState as eb, explainHasReason as tb, explainInputFromRun as nb, explainLastAction as rb, findChatContact as ab, maskAudience as sb, mergeParticipantPresenceV1 as ob, modeLabel as ib, parseModeChangedEvent as lb, parseParticipantPresenceV1 as cb, parsePendingPauseCard as ub, parsePlanCard as db, parsePlanPointer as hb, parseUserChoiceQuestion as fb, permissionSummaryIsEmpty as mb, planProgressLabel as pb, readPresenceFromProfile as gb, summarizeArgs as yb, useModeTransition as bb, voiceActivityStore as vb, workingOnRunsFromTurns as _b, writePresenceIntoProfilePatch as xb } from "@nexus/chat-core";
import { registerNativeHomeWidgets as pd, registerHomeWidgets as gd, resolveHomeLayout as yd, homeCacheKey as bd, readCachedHomeWidget as vd, runHomeWidget as _d, writeCachedHomeWidget as xd, homeCacheFromAdapter as io } from "@nexus/chat-home";
import { shouldPersistAssetUrl as lo, fetchCachedPictureObjectUrl as Id } from "@nexus/character-kit/asset-cache";
import { marked as Pa } from "marked";
import Bi from "dompurify";
var Di = {
  bg: "#0f1117",
  surface: "#1a1d27",
  text: "#e8eaef",
  muted: "#8b919e",
  accent: "#5b8def",
  border: "#2a2f3d",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
}, Cd = {
  bg: "#f6f8fb",
  surface: "#ffffff",
  text: "#0f172a",
  muted: "#64748b",
  accent: "#2563eb",
  border: "#dbe2ea",
  fontFamily: "'Open Sans Variable', 'Open Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
function La(e) {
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
const kd = La(Di), Nd = La(Di), wd = La(Cd), Sd = {
  light: wd,
  dark: Nd
};
function Ad(e) {
  return Sd[e === "light" ? "light" : "dark"];
}
const co = {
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
function Td(e = {}) {
  const t = { ...kd, ...e }, n = {};
  for (const r of Object.keys(co)) {
    const a = t[r];
    a != null && a !== "" && (n[co[r]] = String(a));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function Oi(e, t = {}) {
  const n = Td(t);
  for (const [r, a] of Object.entries(n))
    e.style.setProperty(r, a);
}
function Ty(e, t) {
  Oi(e, Ad(t));
}
async function Wt(e, t, n, r) {
  const a = n || An(e.getState().contacts, t) || { id: t };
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
async function Fi(e, t, n) {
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
const Md = {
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
function uo(e, t) {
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
function Ed(e) {
  return Array.isArray(e) ? e.filter((t) => t && typeof t == "object") : [];
}
function Ie(e) {
  return typeof e == "string" && e.trim() ? e : void 0;
}
function Rd(e) {
  return Array.isArray(e) ? e.map((t) => Ie(t)).filter((t) => !!t) : [];
}
function ho(e) {
  const t = (e ?? "").trim().split(/\s+/).filter(Boolean);
  if (!t.length) return "?";
  const n = t[0][0] ?? "", r = t.length > 1 ? t[t.length - 1][0] ?? "" : "";
  return `${n}${r}`.toUpperCase() || "?";
}
function Pd({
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
  t: m,
  onOpenAgent: h,
  onOpenUrl: v,
  onOpenFile: I,
  onOpenWidget: g,
  onInstallApp: p,
  onGrant: A,
  onError: b
}) {
  const y = V(m);
  y.current = m;
  const _ = V(v);
  _.current = v;
  const x = V(h);
  x.current = h;
  const k = V(I);
  k.current = I;
  const S = V(b);
  S.current = b;
  const U = fe(
    () => ({
      key: n.key,
      userId: n.userId,
      orgId: n.orgId,
      locale: n.locale
    }),
    [n.key, n.userId, n.orgId, n.locale]
  ), O = se(
    (W) => y.current ? y.current(W) : Md[W] ?? W,
    []
  ), [P, w] = C({}), [E, R] = C([]), $ = V(0), B = JSON.stringify(o ?? {});
  z(() => {
    l && pd(), i != null && i.length && gd(i), R(yd(o));
  }, [B, i, l]);
  const T = fe(
    () => ({
      command: { send: (W, ne) => t.send(W, ne) },
      cache: r,
      identity: U,
      publicFilesBaseUrl: a,
      locale: d,
      t: O,
      openConversation: (W) => {
        x.current ? x.current(W) : e && Wt(e, W);
      },
      openUrl: (W) => {
        var ne;
        return (ne = _.current) == null ? void 0 : ne.call(_, W);
      },
      now: () => Date.now()
    }),
    [t, r, U, a, d, O, e]
  ), D = se(
    async (W, ne) => {
      const oe = $.current;
      w((xe) => {
        var Q;
        return {
          ...xe,
          [W.id]: { variant: ne, result: ((Q = xe[W.id]) == null ? void 0 : Q.result) ?? null, loading: !0 }
        };
      });
      const ue = bd(W.id, U.key, ne), X = await vd(r, ue);
      if (oe !== $.current) return;
      X && w((xe) => ({ ...xe, [W.id]: { variant: ne, result: X, loading: !0 } }));
      const Ne = await _d(W, T, { variant: ne });
      oe === $.current && (await xd(r, ue, Ne), w((xe) => ({ ...xe, [W.id]: { variant: ne, result: Ne, loading: !1 } })));
    },
    [r, T, U.key]
  ), G = se(() => {
    var W, ne;
    $.current += 1;
    for (const oe of E) {
      const ue = oe.defaultVariant || ((ne = (W = oe.variants) == null ? void 0 : W[0]) == null ? void 0 : ne.id);
      D(oe, ue).catch((X) => {
        var Ne;
        (Ne = S.current) == null || Ne.call(S, X instanceof Error ? X.message : String(X));
      });
    }
  }, [E, D]);
  z(() => (G(), () => {
    $.current += 1;
  }), [G, c]);
  const K = se(
    (W, ne) => {
      $.current += 1, D(W, ne.id).catch(
        (oe) => {
          var ue;
          return (ue = S.current) == null ? void 0 : ue.call(S, oe instanceof Error ? oe.message : String(oe));
        }
      );
    },
    [D]
  ), pe = se(
    (W) => {
      (x.current ? Promise.resolve(x.current(W)) : e ? Wt(e, W) : Promise.resolve()).catch(
        (oe) => {
          var ue;
          return (ue = S.current) == null ? void 0 : ue.call(S, oe instanceof Error ? oe.message : String(oe));
        }
      );
    },
    [e]
  ), J = se((W) => {
    var ne;
    if (k.current) {
      k.current(W);
      return;
    }
    W.openPath && ((ne = _.current) == null || ne.call(_, W.openPath));
  }, []), ce = se(
    async (W, ne, oe, ue) => {
      var X;
      try {
        await oe.perform(T, ue);
      } catch (Ne) {
        (X = S.current) == null || X.call(S, Ne instanceof Error ? Ne.message : String(Ne));
      }
      await D(W, ne);
    },
    [T, D]
  );
  return E.length ? /* @__PURE__ */ u("div", { className: "nexus-chat-home", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat-home__head", children: [
      /* @__PURE__ */ s("h2", { children: O("home.title") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: G, children: O("home.refresh") })
    ] }),
    /* @__PURE__ */ s("div", { className: "nexus-chat-home__grid", children: E.map((W) => {
      var ue, X, Ne;
      const ne = P[W.id], oe = (ne == null ? void 0 : ne.variant) || W.defaultVariant || ((X = (ue = W.variants) == null ? void 0 : ue[0]) == null ? void 0 : X.id);
      return /* @__PURE__ */ u("section", { className: "nexus-chat-home__card", "aria-label": O(W.titleKey), children: [
        /* @__PURE__ */ u("header", { className: "nexus-chat-home__card-head", children: [
          /* @__PURE__ */ s("h3", { children: O(W.titleKey) }),
          (Ne = W.variants) != null && Ne.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__variants", role: "tablist", children: W.variants.map((xe) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": xe.id === oe,
              className: `nexus-chat-home__variant${xe.id === oe ? " is-on" : ""}`,
              onClick: () => K(W, xe),
              children: O(xe.titleKey)
            },
            xe.id
          )) }) : null
        ] }),
        /* @__PURE__ */ s(
          Ld,
          {
            def: W,
            state: ne,
            label: O,
            locale: d,
            openAgent: pe,
            openFile: J,
            onOpenUrl: v,
            onInstallApp: p,
            onGrant: A,
            onOpenWidget: g,
            onAction: (xe, Q) => void ce(W, oe, xe, Q),
            onRetry: () => void D(W, oe)
          }
        )
      ] }, W.id);
    }) })
  ] }) : null;
}
function Ld({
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
  onRetry: h
}) {
  var b;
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
      /* @__PURE__ */ s("p", { children: ((b = v.error) == null ? void 0 : b.message) || n("home.empty") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: h, children: n("home.retry") })
    ] });
  if (v.status === "empty")
    return /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.empty") });
  const I = Ed(v.data), g = (y) => {
    var _;
    return ((_ = e.itemActions) == null ? void 0 : _.call(e, y)) ?? [];
  }, p = v.total !== void 0 && v.total > I.length ? /* @__PURE__ */ s(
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
    return /* @__PURE__ */ u(xt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: I.map((y, _) => {
        const x = Ie(y.id) || String(_), k = y.read === !0, S = Ie(y.priority), U = Ie(y.sourceLabel), O = Ie(y.body), P = uo(Ie(y.createdAt), r), w = Rd(y.tags), E = g(y).find((R) => R.id === "mark-read");
        return /* @__PURE__ */ u(
          "li",
          {
            className: `nexus-chat-home__notif${k ? "" : " is-unread"}`,
            children: [
              Ie(y.avatarUrl) ? /* @__PURE__ */ s(
                "img",
                {
                  className: "nexus-chat-home__avatar",
                  src: String(y.avatarUrl),
                  alt: ""
                }
              ) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: ho(U || Ie(y.title)) }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-copy", children: [
                /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-title", children: [
                  S ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat-home__priority nexus-chat-home__priority--${S.toLowerCase()}`,
                      children: S
                    }
                  ) : null,
                  /* @__PURE__ */ s("strong", { children: Ie(y.title) })
                ] }),
                U ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: U }) : null,
                O ? /* @__PURE__ */ s("p", { className: "nexus-chat-home__clamp", children: O }) : null,
                w.length ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__tags", children: w.slice(0, 3).map((R) => /* @__PURE__ */ s("span", { className: "nexus-chat-home__tag", children: R }, R)) }) : null
              ] }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
                P ? /* @__PURE__ */ s("span", { children: P }) : null,
                !k && E ? /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat-home__linkbtn",
                    onClick: () => m(E, y),
                    children: n(E.titleKey)
                  }
                ) : null
              ] })
            ]
          },
          x
        );
      }) }),
      p
    ] });
  if (e.id === "apps")
    return /* @__PURE__ */ u(xt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: I.map((y, _) => {
        const x = Ie(y.clientId) || String(_), k = Ie(y.name), S = Array.isArray(y.agents) ? y.agents : [], U = S.length ? Ie(S[0].id) : void 0, O = Ie(y.homepageUrl), P = Ie(y.logoUrl);
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__app", children: [
          P ? /* @__PURE__ */ s("img", { className: "nexus-chat-home__logo", src: P, alt: "" }) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__logo nexus-chat-home__logo--fallback", children: ho(k) }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-body", children: [
            /* @__PURE__ */ s("strong", { children: k }),
            Ie(y.tagline) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(y.tagline) }) : null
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
            O ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => i == null ? void 0 : i(O),
                disabled: !i,
                children: n("home.apps.open")
              }
            ) : null
          ] })
        ] }, x);
      }) }),
      p
    ] });
  const A = e.id === "recent-files";
  return /* @__PURE__ */ u(xt, { children: [
    /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: I.map((y, _) => {
      const x = Ie(y.id) || Ie(y.clientId) || String(_), k = Ie(y.title) || Ie(y.name) || Ie(y.leadTitle) || x, S = Ie(y.subtitle) || Ie(y.body) || Ie(y.tagline), U = uo(
        Ie(y.updatedAt) || Ie(y.createdAt) || Ie(y.dueAt),
        r
      ), O = Ie(y.deepLink) || Ie(y.openPath), P = Ie(y.source), w = A ? Ie(y.sourceName) || n(P === "data_room" ? "home.recentFiles.dataRoom" : P === "workspace" ? "home.recentFiles.workspace" : "home.recentFiles.storage") : void 0, E = g(y);
      return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat-home__row-main",
            onClick: () => {
              if (A) {
                o({
                  id: x,
                  name: Ie(y.name) || k,
                  mimeType: Ie(y.contentType),
                  openPath: Ie(y.openPath)
                });
                return;
              }
              O && (i == null || i(O));
            },
            disabled: !O && !A,
            children: [
              /* @__PURE__ */ s("strong", { children: k }),
              w ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__source", children: w }) : null,
              S ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: S }) : null
            ]
          }
        ),
        /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
          Ie(y.status) ? /* @__PURE__ */ s("span", { children: String(y.status) }) : null,
          U ? /* @__PURE__ */ s("span", { children: U }) : null,
          E.map(($) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__linkbtn",
              onClick: () => m($, y),
              children: n($.titleKey)
            },
            $.id
          ))
        ] })
      ] }, x);
    }) }),
    p
  ] });
}
const Ud = {
  ...$c,
  adminPanels: !1,
  homeDashboard: !0
};
function $d(e) {
  return { ...Ud, ...e || {} };
}
function Bd(e) {
  const { adminPanels: t, homeDashboard: n, ...r } = e;
  return r;
}
function ji(e) {
  return Mi(
    (t) => e.subscribe(t),
    () => e.getState(),
    () => e.getState()
  );
}
function Dd(e) {
  return Mi(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function Od(e) {
  const t = ji(e), n = t.panels[t.activePanelIndex] || null;
  return { state: t, panel: n };
}
const Zr = {
  info: (e, t) => {
    console.info(e, t);
  },
  warn: (e, t) => {
    console.warn(e, t);
  }
};
function Fd(e) {
  var J;
  const t = V(null);
  t.current || (t.current = Bc());
  const n = t.current, r = V(Dc({ logger: Zr })), [a, o] = C(0), [i, l] = C("disconnected"), [c, d] = C(!1), [m, h] = C(!1), v = V(!1), I = V(!1), g = () => o((ce) => ce + 1), {
    chat: p,
    client: A,
    conversationId: b,
    contactId: y,
    contactStatus: _,
    streaming: x,
    nexusUnavailable: k,
    fallbackTransport: S
  } = e;
  z(() => (d(p.hasLiveStream()), p.subscribe(() => {
    d(p.hasLiveStream());
  })), [p]);
  const U = V(e.onInboxEvent);
  U.current = e.onInboxEvent, z(() => {
    if (!(A != null && A.send)) return;
    const ce = new Oc();
    return Fc({
      client: A,
      streamResolver: ce,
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
      onEvent: (W) => {
        var ne;
        return (ne = U.current) == null ? void 0 : ne.call(U, W);
      },
      onConnectionStatus: (W) => l(W)
    });
  }, [p, A]);
  const O = jc({
    contactStatus: _,
    activityConnectionStatus: i,
    liveStreamConnected: c
  }), P = qc({ conversationId: b, contactId: y }), w = k || Hc(S), E = Wc({
    hostUnavailable: w,
    presence: O,
    nexusReplyDelivered: m
  }), R = n.listForThread(P), $ = zc({
    count: R.length,
    lastError: (J = R[0]) == null ? void 0 : J.lastError,
    presence: O,
    nexusReplyDelivered: m
  }), B = se(() => {
    h((ce) => lr(ce, { type: "nexus_reply" })), v.current = !1;
  }, []), T = se(() => {
    let ce = !1;
    try {
      ce = p.hasLiveStream();
    } catch {
      ce = !1;
    }
    h((W) => lr(W, { type: "transport_failure", liveStreamConnected: ce }));
  }, [p]), D = se(
    async (ce) => {
      if (I.current) return;
      const W = n.listForThread(P);
      if (W.length) {
        I.current = !0;
        try {
          if (await Vc({
            items: W,
            reason: ce,
            threadKey: P,
            metrics: r.current,
            logger: Zr,
            shouldSend: (oe) => n.list().some((ue) => ue.id === oe.id),
            send: async (oe) => {
              const ue = await p.sendMessage(oe.text, {
                conversationId: b || void 0,
                contactId: y || void 0,
                attachments: oe.attachmentRefs,
                ...oe.modelOverride ? { modelOverride: oe.modelOverride } : {},
                ...oe.reasoningEffort ? { reasoningEffort: oe.reasoningEffort } : {},
                bypassFallback: !0
              });
              return ue.ok && ue.transport !== "fallback" && h((X) => lr(X, { type: "nexus_reply" })), ue;
            },
            onSent: (oe) => n.remove(oe.id),
            onFailed: (oe, ue) => n.markError(oe.id, ue)
          }) === "failed") {
            let oe = !1;
            try {
              oe = p.hasLiveStream();
            } catch {
              oe = !1;
            }
            h(
              (ue) => lr(ue, { type: "transport_failure", liveStreamConnected: oe })
            );
          }
        } finally {
          I.current = !1, g();
        }
      }
    },
    [p, y, b, n, P]
  );
  z(() => {
    if (!(O === "online" || m)) {
      v.current = !1;
      return;
    }
    Kc({
      pending: n.listForThread(P).length,
      streaming: x,
      presence: O,
      nexusReplyDelivered: m,
      flushAttempted: v.current
    }) && (v.current = !0, D("auto"));
  }, [D, m, O, n, a, x, P]);
  const G = se(() => {
    v.current = !0, D("manual");
  }, [D]), K = se(() => {
    const ce = n.cancelThread(P);
    if (!ce.length) {
      Zr.warn("outgoing_queue_cancel_empty", { threadKey: P });
      return;
    }
    const W = ce.map((ne) => ne.localTurnId).filter((ne) => !!ne);
    W.length && p.discardLocalUnsentTurns(W), r.current.record("cancelled", ce.length), g();
  }, [p, n, P]), pe = se(() => {
    r.current.record("enqueued"), g();
  }, []);
  return {
    queue: n,
    revision: a,
    queueCount: R.length,
    bannerText: $,
    // Holding for Nexus is the only reason to skip the host fallback.
    // A missing grant does not. The queue flush retries Nexus on its own.
    bypassFallback: E,
    presence: O,
    nexusReplyDelivered: m,
    threadKey: P,
    retry: G,
    cancel: K,
    noteNexusReply: B,
    noteTransportFailure: T,
    noteQueued: pe
  };
}
function wr(e, t = Tt) {
  const [n, r] = C(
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
const jd = 4e3;
function _t(e) {
  return !!e && typeof e == "object";
}
function qd(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (!_t(n) || typeof n.token != "string" || !n.token) continue;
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
function Hd(e) {
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return null;
    }
  if (!_t(t) || typeof t.type != "string") return null;
  switch (t.type) {
    case "auth":
      if (typeof t.token != "string") return null;
      const n = qd(t.identities);
      return {
        type: "auth",
        token: t.token,
        identity: _t(t.identity) ? t.identity : {},
        apiBaseUrl: typeof t.apiBaseUrl == "string" ? t.apiBaseUrl : void 0,
        ...n ? { identities: n } : {}
      };
    case "voiceCommand":
      return t.action !== "mute" && t.action !== "hangup" && t.action !== "expand" ? null : { type: "voiceCommand", action: t.action };
    case "theme":
      return { type: "theme", theme: _t(t.theme) ? t.theme : {} };
    case "locale":
      return { type: "locale", locale: String(t.locale || "en") };
    case "route":
      return {
        type: "route",
        route: t.route === "scene" ? "scene" : "chat",
        params: _t(t.params) ? t.params : void 0
      };
    case "appRoute":
      return {
        type: "appRoute",
        context: _t(t.context) ? t.context : null
      };
    case "wakeUnlock":
      return { type: "wakeUnlock", unlocked: t.unlocked !== !1 };
    case "openContact":
      return { type: "openContact", contactId: String(t.contactId || "") };
    case "pageSitemap":
      return { type: "pageSitemap", pages: Wd(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: Vd(t.screen) };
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
      return Kd(t);
    default:
      return null;
  }
}
function Wd(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!_t(n)) continue;
    const r = typeof n.path == "string" ? n.path.trim() : "";
    r && t.push({
      path: r,
      title: typeof n.title == "string" ? n.title : r,
      ...typeof n.summary == "string" ? { summary: n.summary } : {}
    });
  }
  return t;
}
function zd(e) {
  if (!_t(e)) return null;
  const t = typeof e.name == "string" ? e.name.trim() : "";
  if (!t) return null;
  const n = _t(e.parameters) ? e.parameters : null;
  return {
    name: t,
    description: typeof e.description == "string" ? e.description : void 0,
    ...n ? {
      parameters: {
        type: typeof n.type == "string" ? n.type : "object",
        properties: _t(n.properties) ? n.properties : {},
        ...Array.isArray(n.required) ? { required: n.required.map(String) } : {}
      }
    } : {}
  };
}
function Vd(e) {
  if (!_t(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(zd).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function Kd(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, jd);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let qi = [];
function Ua() {
  return typeof window > "u" ? qi : window.__ANX_PENDING_HOST_MSGS || [];
}
function $a(e) {
  if (typeof window > "u") {
    qi = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function Gd(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = Ua();
  $a([...t.filter((n) => n.type !== e.type), e]);
}
function Yd() {
  const e = Ua();
  return $a(e.filter((t) => t.type === "prefillComposer")), e;
}
function Jd(e) {
  $a(Ua().filter((t) => t.type !== e));
}
function Hi(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = Hd(n.data);
    r && (Gd(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of Yd())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function My(e, t) {
  const n = Hi({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const Xd = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function Qd(e, t) {
  var a;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && Xd.has(r.contactType) ? r.contactId : ((a = e.selectedAgentId) == null ? void 0 : a.trim()) || "";
}
function Zd(e, t) {
  var a;
  const n = Qd(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function eh(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = Zd(n, e.message.contactId);
    t = !!r, r && Wt(e.chat, r).catch((a) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: a instanceof Error ? a.message : String(a)
      });
    });
  } finally {
    Jd("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function th(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function nh(e, t) {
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
function rh(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function ah(e, t) {
  if (t != null && t.length) {
    const n = Gc(e, t), r = new Map(n.map((a, o) => [a.contactId, o]));
    return [...e].sort(
      (a, o) => (r.get(a.id) ?? 999) - (r.get(o.id) ?? 999)
    );
  }
  return [...e].sort((n, r) => {
    const a = n.unreadCount || 0, o = r.unreadCount || 0;
    return o !== a ? o - a : n.name.localeCompare(r.name, void 0, { sensitivity: "base" });
  });
}
function $t({
  src: e,
  assetId: t,
  alt: n = "",
  className: r,
  style: a,
  fallback: o = null
}) {
  const [i, l] = C(!1), [c, d] = C(() => e ? lo(e) ? null : e : null);
  return z(() => {
    if (l(!1), !e) {
      d(null);
      return;
    }
    if (!lo(e)) {
      d(e);
      return;
    }
    let m = !1, h = null;
    return d(null), Id(e, { assetId: t }).then((v) => {
      if (m) {
        URL.revokeObjectURL(v);
        return;
      }
      h = v, d(v);
    }).catch(() => {
      m || d(e);
    }), () => {
      m = !0, h && URL.revokeObjectURL(h);
    };
  }, [e, t]), !c || i ? /* @__PURE__ */ s(xt, { children: o }) : /* @__PURE__ */ s("img", { src: c, alt: n, className: r, style: a, onError: () => l(!0) });
}
function sh(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function oh({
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
        /* @__PURE__ */ s("div", { className: "nexus-chat__avatar", children: e.avatarUrl ? /* @__PURE__ */ s($t, { src: e.avatarUrl, alt: "", fallback: i }) : i }),
        /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: e.name }),
          /* @__PURE__ */ s("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: e.type })
        ] }),
        (e.unreadCount || 0) > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__badge", children: e.unreadCount }) : null
      ]
    }
  );
}
function ih({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: a,
  slots: o,
  onActionSheet: i
}) {
  const l = ah(t, n), c = o == null ? void 0 : o.contactRow, d = async (m) => {
    await Wt(e, m.id, m);
  };
  return /* @__PURE__ */ s("div", { className: "nexus-chat__list", role: "list", children: l.map((m) => {
    const h = m.id === r;
    return c ? /* @__PURE__ */ s("div", { role: "listitem", children: /* @__PURE__ */ s(
      c,
      {
        contact: m,
        active: h,
        onOpen: () => void d(m)
      }
    ) }, m.id) : /* @__PURE__ */ s(
      oh,
      {
        contact: m,
        active: h,
        highlighted: Ta(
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
Pa.setOptions({ gfm: !0, breaks: !0 });
const lh = "nexus-chat-markdown";
function ch(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var a;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (a = n.parentNode) == null || a.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function uh(e) {
  const t = Pa.parse(String(e || ""), { async: !1 }), n = Bi.sanitize(t, { USE_PROFILES: { html: !0 } });
  return ch(n);
}
function dh(e) {
  return e === "error" || e === "reverted";
}
function hh(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function fh(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return Jc(t);
}
function mh(e) {
  const t = e.runs, n = t.filter((i) => dh(i.status)).length, r = hh(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: a, plain: o } = Yc(t);
  if (!e.expanded) {
    const i = e.streaming, l = [...t].reverse().find((d) => d.status === "running") ?? t[t.length - 1], c = l && "tool" in l && l.tool || "a tool";
    return {
      mode: i ? "working" : "summary",
      items: a.map((d) => ({ run: d, fadeLevel: 0 })),
      hiddenCount: o.length,
      errorCount: n,
      summary: i ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: i ? null : fh(t)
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
function ph({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = Xc(e.result), [a, o] = C(Date.now()), [i, l] = C(!1), [c, d] = C(null), [m, h] = C(!1);
  if (z(() => {
    if (!r || r.wakeUp) return;
    const A = window.setInterval(() => o(Date.now()), 250);
    return () => window.clearInterval(A);
  }, [r]), z(() => {
    !r || r.wakeUp || m || !t || to(r, a) && (h(!0), p());
  }, [r, a, t, m]), !Ri(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ s("span", { children: "Check-back complete" }) });
  const v = Qc(r, a), I = Zc(r, a), g = to(r, a);
  async function p() {
    if (!(!t || i)) {
      l(!0), d(null);
      try {
        await n.triggerCheckBack(t);
      } catch (A) {
        eu(A) ? d(null) : d(A instanceof Error ? A.message : String(A));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: "Check-back" }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ s("div", { children: v && !g ? tu(I / 1e3) : g ? "Due now" : "—" })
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
function gh({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, o] = C(!1), i = t ?? a, l = nu(r);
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
function yh({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = ru(e.result), [a, o] = C(""), [i, l] = C(!1), [c, d] = C(!1), [m, h] = C(!1), [v, I] = C(null);
  if (!r) return null;
  const g = async () => {
    if (!(c || m)) {
      d(!0), I(null);
      try {
        const p = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: a.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!p.ok) {
          I(p.message || "Could not mark as not applicable");
          return;
        }
        h(!0), l(!1);
      } catch (p) {
        I(p instanceof Error ? p.message : String(p));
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
            p.key === "Enter" && g();
          }
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: c,
          onClick: () => void g(),
          children: "Send"
        }
      )
    ] }) : null,
    v ? /* @__PURE__ */ s("span", { className: "nexus-chat__error", children: v }) : null
  ] });
}
function fo(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function bh({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [o, i] = C(() => fo(a));
  z(() => {
    fo(a) && i(!0);
  }, [a]);
  const l = a === "error" || a === "mode_blocked" || a === "reverted" ? "nexus-chat__tool-row--error" : a === "needs_approval" ? "nexus-chat__tool-row--approval" : "";
  if (t && Ri(e.tool))
    return /* @__PURE__ */ u("div", { className: `nexus-chat__tool-row ${l}`.trim(), children: [
      /* @__PURE__ */ s("strong", { children: e.label || e.tool }),
      /* @__PURE__ */ u("span", { children: [
        " · ",
        a
      ] }),
      /* @__PURE__ */ s(ph, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = au(e.result), d = su(e), m = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
  return /* @__PURE__ */ u("div", { className: `nexus-chat__tool-row ${l}${o ? " nexus-chat__tool-row--open" : ""}`.trim(), children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__tool-head",
        "aria-expanded": o,
        onClick: () => i((h) => !h),
        children: [
          /* @__PURE__ */ s("strong", { children: d.name }),
          d.server ? /* @__PURE__ */ s("span", { className: "nexus-chat__tool-server", children: d.server }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat__tool-status", children: d.status }),
          /* @__PURE__ */ s("span", { className: "nexus-chat__tool-chev", "aria-hidden": "true", children: o ? "▾" : "▸" })
        ]
      }
    ),
    ou(e) ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(gh, { ...iu(e) }) }) : null,
    t ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(yh, { run: e, chat: t, conversationId: n }) }) : null,
    c.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__media-strip", role: "list", children: c.map((h) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__media-thumb",
        title: h.label,
        onClick: () => r == null ? void 0 : r({
          id: h.fileId || `img-${h.index}-${h.imageUrl}`,
          name: h.label || `Image ${h.index}`,
          mimeType: "image/*",
          url: h.imageUrl
        }),
        children: /* @__PURE__ */ s("img", { src: h.imageUrl, alt: h.label })
      },
      `${h.index}-${h.imageUrl}`
    )) }) : null,
    d.files.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: d.files.map((h, v) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => r == null ? void 0 : r({
          id: h.fileId || `file-${h.label}-${v}`,
          name: h.label,
          mimeType: h.mimeType,
          url: h.presignedUrl,
          downloadUrl: h.presignedUrl
        }),
        children: h.label
      },
      `${h.fileId || h.label}-${v}`
    )) }) : null,
    o ? /* @__PURE__ */ u("div", { className: "nexus-chat__tool-details", children: [
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null,
      d.resultText ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: d.resultText }) : null,
      m ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: m }) : null
    ] }) : null
  ] });
}
function vh({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: a
}) {
  const [o, i] = C(!1), l = mh({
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
              bh,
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
const _h = 80, xh = 48;
function Ih(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function Ch(e, t) {
  const n = Ih(e), r = "mimeType" in e && e.mimeType || null;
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
function vr({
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
  onCancelSpeak: h,
  onToggleAutoVoice: v,
  onOpenVoiceSettings: I,
  chunkHighlight: g = !0
}) {
  const p = V(null), A = wr(a ?? null), b = V(!0), y = V(a ?? null), _ = V(null), x = V(!1);
  if (Ei(() => {
    const S = p.current;
    if (!S) return;
    const U = y.current !== (a ?? null);
    y.current = a ?? null;
    const O = _.current;
    if (!U && O) {
      const P = S.scrollHeight - O.height;
      P > 0 && (S.scrollTop += P), _.current = null, b.current = !1;
      return;
    }
    (U || b.current) && (S.scrollTop = S.scrollHeight, b.current = !0);
  }, [e, t, a]), z(() => {
    l || (x.current = !1);
  }, [l]), z(() => {
    if (!p.current || !t || !b.current) return;
    let U = 0;
    const O = () => {
      p.current && b.current && (p.current.scrollTop = p.current.scrollHeight, U = requestAnimationFrame(O));
    };
    return U = requestAnimationFrame(O), () => cancelAnimationFrame(U);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const k = () => {
    if (!c || !i || l || x.current) return;
    const S = p.current;
    x.current = !0, _.current = S ? { count: e.length, height: S.scrollHeight } : null, c();
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: p,
      className: "nexus-chat__thread",
      role: "log",
      "aria-live": "polite",
      onScroll: () => {
        const S = p.current;
        S && (b.current = S.scrollHeight - S.scrollTop - S.clientHeight <= _h, S.scrollTop <= xh && k());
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
        e.map((S) => {
          var R;
          const U = S.role === "user", O = !U && t && S === e[e.length - 1] && !((R = S.text) != null && R.trim()), P = lu(S), w = cu(S), E = S.id === d;
          return /* @__PURE__ */ u(
            "div",
            {
              "data-turn-id": S.id,
              className: `nexus-chat__turn nexus-chat__turn--${U ? "user" : "assistant"}${O ? " nexus-chat__turn--streaming" : ""}${P ? " nexus-chat__turn--voice" : ""}${w ? " nexus-chat__turn--chat-only" : ""}${E ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": P ? "voice" : w ? "chat_only" : void 0,
              style: E ? { position: "relative" } : void 0,
              children: [
                E ? /* @__PURE__ */ u("div", { className: "nexus-chat__speaking-controls", children: [
                  /* @__PURE__ */ s("button", { type: "button", onClick: h, title: "Stop speaking", "aria-label": "Stop speaking", children: "⏹" }),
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
                  I ? /* @__PURE__ */ s("button", { type: "button", onClick: I, title: "Voice settings", "aria-label": "Voice settings", children: "⚙️" }) : null
                ] }) : null,
                S.senderName || P ? /* @__PURE__ */ u("div", { style: { fontSize: 11, color: "var(--nx-chat-muted)", marginBottom: 4 }, children: [
                  P ? /* @__PURE__ */ s("span", { title: "Spoken in a call", children: "🎙 " }) : null,
                  S.senderName
                ] }) : null,
                w ? /* @__PURE__ */ s(
                  "div",
                  {
                    className: "nexus-chat__posted-from-voice",
                    style: { fontSize: 10, fontStyle: "italic", color: "var(--nx-chat-muted)", marginBottom: 2 },
                    children: "posted from voice"
                  }
                ) : null,
                S.pending ? /* @__PURE__ */ s("div", { style: { fontSize: 11, fontStyle: "italic", color: "var(--nx-chat-muted)", marginTop: 2 }, children: "transcribing…" }) : null,
                S.compaction ? /* @__PURE__ */ u("div", { className: "nexus-chat__compaction", children: [
                  "Compacted",
                  S.compaction.beforeTokens != null || S.compaction.afterTokens != null ? ` · ${S.compaction.beforeTokens ?? "?"} → ${S.compaction.afterTokens ?? "?"} tok` : "",
                  S.compaction.summary ? ` — ${S.compaction.summary}` : ""
                ] }) : null,
                S.text ? /* @__PURE__ */ s(
                  "div",
                  {
                    className: lh,
                    dangerouslySetInnerHTML: { __html: uh(S.text) }
                  }
                ) : null,
                (S.attachments || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: (S.attachments || []).map(($, B) => {
                  const T = Ch($, B);
                  return /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__chip nexus-chat__chip--clickable",
                      onClick: () => o == null ? void 0 : o(T),
                      children: T.name
                    },
                    `${S.id}-att-${B}`
                  );
                }) }) : null,
                (S.cards || []).map(($, B) => /* @__PURE__ */ u("article", { className: "nexus-chat__fallback-card", "data-nexus-card": $.kind || "card", children: [
                  $.title ? /* @__PURE__ */ s("strong", { children: $.title }) : null,
                  $.body ? /* @__PURE__ */ s("p", { children: $.body }) : null
                ] }, $.id || `${S.id}-card-${B}`)),
                /* @__PURE__ */ s(
                  vh,
                  {
                    runs: S.toolEvents || [],
                    streaming: !!(t && S === e[e.length - 1] && !U),
                    chat: r,
                    conversationId: a,
                    onOpenFile: o
                  }
                ),
                E && g && A.chunk ? /* @__PURE__ */ s("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
                  length: Math.max(A.chunk.total, A.chunk.index + 1)
                }).map(($, B) => /* @__PURE__ */ s(
                  "span",
                  {
                    className: `nexus-chat__chunk-dot${B < A.chunk.index ? " is-done" : B === A.chunk.index ? " is-playing" : " is-queued"}`
                  },
                  B
                )) }) : null,
                S.deliveryStatus === "failed" && S.deliveryError ? /* @__PURE__ */ u("div", { style: { color: "#e55353", fontSize: 12, marginTop: 6 }, children: [
                  "Send failed: ",
                  S.deliveryError.message
                ] }) : null
              ]
            },
            S.id
          );
        })
      ]
    }
  );
}
function Wi(e, t) {
  const n = t.trim();
  return n ? e.trim() ? /\s$/.test(e) ? `${e}${n}` : `${e} ${n}` : n : e;
}
const zi = "anx.chat.dictation", Vi = "anx.chat.listCollapsed", kh = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function Nh(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function Ki(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function mo(e) {
  return e ? Nh(e).some((r) => kh.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function wh(e) {
  const t = Ma(e || []);
  return t.find((r) => Ki(r).includes("whisper")) || t[0] || null;
}
function Sh(e) {
  var i, l;
  const t = e.models || [], n = Ma(t), r = ((i = e.prefs) == null ? void 0 : i.sttModelId) || "", a = n.find((c) => c.id === r || c.modelRef === r) || wh(n), o = ((l = e.prefs) == null ? void 0 : l.method) || "phone";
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
    return a && no(a) ? { method: "model", sttModel: a, note: null } : {
      method: "phone",
      sttModel: null,
      note: e.phoneAvailable ? "No speech model is on this subscription. Using the phone microphone." : "No speech model is on this subscription."
    };
  if (e.preferWorkload && a && no(a))
    return { method: "model", sttModel: a, note: null };
  if (e.phoneAvailable) return { method: "phone", sttModel: a, note: null };
  if (a) {
    const c = Ki(a).includes("whisper");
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
function po(e) {
  try {
    const t = e.getItem(Vi);
    if (t === "1") return !0;
    if (t === "0") return !1;
  } catch {
  }
  return null;
}
function Ah(e, t) {
  try {
    e.setItem(Vi, t ? "1" : "0");
  } catch {
  }
}
function Th(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function Mh(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function go(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function Eh(e) {
  try {
    const t = e.getItem(zi);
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
function Rh(e, t) {
  try {
    e.setItem(zi, JSON.stringify(t));
  } catch {
  }
}
function Ph() {
  return !1;
}
const Gi = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function Lh(e, t) {
  return ("filename" in e && typeof e.filename == "string" ? e.filename.trim() : "") || `Attachment ${t + 1}`;
}
function yo(e, t) {
  var o;
  const n = t == null ? void 0 : t.trim();
  if (!n) return null;
  const r = e.find((i) => i.id === n);
  if (!r || r.type !== "agent" && r.type !== "asset_agent") return null;
  const a = (r.agentId || r.id).trim();
  return a ? { agentId: a, virtualEmployeeId: ((o = r.virtualEmployeeId) == null ? void 0 : o.trim()) || null } : null;
}
function Uh(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && Gi.has(n.status)))
      return n;
  }
  return null;
}
function $h(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function Bh(e, t) {
  var l, c, d, m, h, v, I;
  const n = Uh(e), r = !!(t != null && t.callSid && t.status && !Gi.has(t.status)), a = n == null ? void 0 : n.dialIn, o = ((l = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : l.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, i = ((d = a == null ? void 0 : a.accessCode) == null ? void 0 : d.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((m = n == null ? void 0 : n.toMasked) == null ? void 0 : m.trim()) || null,
    dialIn: o || i ? { phone: o, accessCode: i } : null,
    error: n ? ((h = n.errorMessage) == null ? void 0 : h.trim()) || ((v = t == null ? void 0 : t.errorMessage) == null ? void 0 : v.trim()) || null : ((I = t == null ? void 0 : t.errorMessage) == null ? void 0 : I.trim()) || $h(e)
  };
}
function Sr() {
  return window;
}
function ya() {
  if (typeof window > "u") return !1;
  const e = Sr();
  return !!(e.SpeechRecognition || e.webkitSpeechRecognition);
}
function Yi() {
  var e;
  return typeof window > "u" ? !1 : typeof ((e = Sr().ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
function Ar(e) {
  var n;
  const t = (n = Sr().ReactNativeWebView) == null ? void 0 : n.postMessage;
  t && t(JSON.stringify(e));
}
function Ji(e) {
  if (typeof e == "string")
    try {
      const t = JSON.parse(e);
      return t && typeof t == "object" ? t : null;
    } catch {
      return null;
    }
  return e && typeof e == "object" ? e : null;
}
function Dh(e = 1500) {
  return ya() ? Promise.resolve(!0) : Yi() ? new Promise((t) => {
    let n = !1;
    const r = (i) => {
      n || (n = !0, window.removeEventListener("message", a), clearTimeout(o), t(i));
    }, a = (i) => {
      const l = Ji(i.data);
      (l == null ? void 0 : l.type) === "speechAvailability" && r(l.available === !0);
    }, o = setTimeout(() => r(!1), e);
    window.addEventListener("message", a), Ar({ type: "speechProbe" });
  }) : Promise.resolve(!1);
}
function Oh(e) {
  const t = Sr(), n = t.SpeechRecognition || t.webkitSpeechRecognition;
  if (!n) throw new Error("Speech recognition is not available on this device.");
  const r = new n();
  r.lang = e || "en-US", r.continuous = !0, r.interimResults = !0;
  let a = "", o = null;
  return r.onresult = (i) => {
    var d, m;
    const l = [], c = i.results;
    if (c) {
      for (let h = 0; h < c.length; h++) {
        const v = (m = (d = c[h]) == null ? void 0 : d[0]) == null ? void 0 : m.transcript;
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
function Fh(e) {
  return new Promise((t, n) => {
    let r = !1;
    const a = (l, c) => {
      r || (r = !0, window.removeEventListener("message", o), clearTimeout(i), l ? n(l) : t(c));
    }, o = (l) => {
      const c = Ji(l.data);
      if (!(!c || c.type !== "speechResult" || c.requestId !== e)) {
        if (typeof c.error == "string" && c.error) {
          a(new Error(c.error), "");
          return;
        }
        a(null, typeof c.text == "string" ? c.text : "");
      }
    }, i = setTimeout(() => a(new Error("Speech recognition timed out."), ""), 2e4);
    window.addEventListener("message", o), Ar({ type: "speechStart", requestId: e });
  });
}
function jh(e) {
  Ar({ type: "speechStop", requestId: e });
}
function bo(e) {
  Ar({ type: "speechCancel", requestId: e });
}
function qh() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function Hh(e) {
  const t = e.now ?? (() => Date.now()), { recorder: n, releaseStream: r, mimeType: a } = e, o = [], i = t();
  let l = () => {
  }, c = () => {
  };
  const d = new Promise((g, p) => {
    l = g, c = p;
  });
  let m = !1, h = !1;
  const v = (g) => {
    m || (m = !0, r(), g ? c(g) : l(new Blob(o, { type: n.mimeType || a })));
  };
  n.ondataavailable = (g) => {
    g.data.size && o.push(g.data), e.onChunk && g.data.size && g.data.arrayBuffer().then((p) => {
      var A;
      return (A = e.onChunk) == null ? void 0 : A.call(e, p);
    }).catch(() => {
    });
  }, n.onerror = () => v(new Error("Recording failed.")), n.onstop = () => v();
  const I = () => {
    if (!(h || m))
      if (h = !0, n.state !== "inactive")
        try {
          n.stop();
        } catch {
          v();
        }
      else
        v();
  };
  return {
    stop: () => (I(), d),
    cancel: I,
    elapsedMs: () => Math.max(0, t() - i)
  };
}
async function Wh(e) {
  var o;
  if (typeof navigator > "u" || !((o = navigator.mediaDevices) != null && o.getUserMedia))
    throw new Ut("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new Ut("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (i) {
    throw new Ut(uu(i));
  }
  const n = qh(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), a = Hh({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((i) => i.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), a;
}
async function zh(e, t) {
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
function dt(e, t) {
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
function Vh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...dt(t, e), children: /* @__PURE__ */ s("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function Xi({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...dt(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ s("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ s("path", { d: "M12 18v3.5" })
  ] });
}
function Qi({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...dt(t, e), children: /* @__PURE__ */ s("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function ba({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...dt(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ s("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ s("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function Zi({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...dt(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ s("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function vo({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...dt(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M12 20V4" }),
    /* @__PURE__ */ s("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function Kh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...dt(t, e), children: /* @__PURE__ */ s("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function Gh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...dt(t, e), children: /* @__PURE__ */ s("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function Yh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...dt(t, e), children: /* @__PURE__ */ s("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function Jh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...dt(t, e), children: /* @__PURE__ */ s("path", { d: "M12 5v14M5 12h14" }) });
}
function Xh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...dt(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ s("path", { d: "m16 16 4 4" })
  ] });
}
function Qh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...dt(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function Zh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...dt(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "3", y: "4.5", width: "18", height: "4.5", rx: "1.2" }),
    /* @__PURE__ */ s("path", { d: "M5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18.5V9" }),
    /* @__PURE__ */ s("path", { d: "M10 13h4" })
  ] });
}
const _o = ["low", "high", "xhigh"];
function el(e) {
  if (!(e != null && e.length)) return [..._o];
  const t = _o.filter((n) => e.includes(n));
  return t.length ? [...t] : [...e];
}
function pr(e) {
  return e === "xhigh" ? "xHigh" : e === "none" ? "None" : e.charAt(0).toUpperCase() + e.slice(1);
}
function tl(e, t) {
  const n = el(t);
  return e && n.includes(e) ? e : n[n.length - 1];
}
function ef(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function tf(e) {
  return e !== "off";
}
function nf(e) {
  return e === "clear_queue";
}
const ea = {
  speaking: !1,
  text: null,
  turnId: null,
  agentId: null,
  audioUrl: null,
  chunk: null
};
function rf(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function af(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let a = { ...ea }, o = !1, i = !1;
  const l = (g) => g ?? "__default__", c = (g) => {
    const p = { ...a, ...g };
    p.speaking === a.speaking && p.text === a.text && p.turnId === a.turnId && p.agentId === a.agentId && p.audioUrl === a.audioUrl && rf(p.chunk, a.chunk) || (a = p, r.forEach((A) => {
      try {
        A(a);
      } catch {
      }
    }));
  };
  function d(g) {
    const p = l(g);
    let A = t.get(p);
    return A || (A = e.createController(g), t.set(p, A)), A;
  }
  function m(g, p) {
    return g.chunk ? { ...g.chunk, status: p } : null;
  }
  async function h() {
    var g, p;
    if (!o) {
      o = !0;
      try {
        for (; n.length > 0 && !i; ) {
          const A = n.shift();
          c({
            speaking: !0,
            text: A.text,
            turnId: A.turnId,
            agentId: A.agentId,
            chunk: m(A, "playing")
          });
          try {
            const b = d(A.agentId);
            if (A.prepared && typeof b.playPrepared == "function") {
              const y = await A.prepared;
              y ? (c({ audioUrl: y.audioUrl }), await b.playPrepared(y.audioUrl)) : (await b.speak(A.text, { forceRecreate: !0 }), c({ audioUrl: ((g = b.getState) == null ? void 0 : g.call(b).audioUrl) ?? null }));
            } else
              await b.speak(A.text, { forceRecreate: !0 }), c({ audioUrl: ((p = b.getState) == null ? void 0 : p.call(b).audioUrl) ?? null });
          } catch (b) {
            console.warn("[chat] auto-speak chunk failed", b);
          }
          A.chunk && c({ chunk: m(A, "done") });
        }
      } finally {
        o = !1, n.length === 0 && c({ ...ea });
      }
    }
  }
  const v = () => {
    for (const g of t.values())
      try {
        g.cancel();
      } catch {
      }
  }, I = () => {
    var g;
    for (const p of n)
      try {
        (g = p.prepareAbort) == null || g.abort();
      } catch {
      }
  };
  return {
    speak(g, p, A = null, b = null) {
      var S;
      const y = String(g || "").trim();
      if (!y) return;
      i = !1;
      const _ = l(p);
      if (!(!!A && n.some((U) => l(U.agentId) === _ && U.turnId === A))) {
        for (let U = n.length - 1; U >= 0; U -= 1)
          if (l(n[U].agentId) === _) {
            try {
              (S = n[U].prepareAbort) == null || S.abort();
            } catch {
            }
            n.splice(U, 1);
          }
      }
      const k = { text: y, agentId: p, turnId: A, chunk: b };
      if (e.parallel !== !1) {
        const U = d(p);
        if (typeof U.prepare == "function") {
          const O = typeof AbortController < "u" ? new AbortController() : void 0;
          k.prepareAbort = O, k.prepared = U.prepare(y, { signal: O == null ? void 0 : O.signal }).catch(() => null);
        }
      }
      n.push(k), h();
    },
    interrupt() {
      var p;
      const g = ef(((p = e.getInterruptPolicy) == null ? void 0 : p.call(e)) ?? "skip_current");
      tf(g) && (v(), nf(g) && (I(), n.length = 0));
    },
    cancel() {
      i = !0, I(), n.length = 0, v(), c({ ...ea });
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
    subscribe(g) {
      return r.add(g), g(a), () => {
        r.delete(g);
      };
    }
  };
}
const nl = "anx-chat-auto-voice";
function Ey(e = !1) {
  try {
    const t = localStorage.getItem(nl);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function Ry(e) {
  try {
    localStorage.setItem(nl, e ? "1" : "0");
  } catch {
  }
}
function rl(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function sf(e) {
  const t = e.trim();
  let n = 5381;
  for (let r = 0; r < t.length; r += 1)
    n = (n << 5) + n + t.charCodeAt(r) | 0;
  return `${t.length}:${n}`;
}
function al(e) {
  const {
    conversationId: t,
    agentId: n,
    createController: r,
    getInterruptPolicy: a,
    turns: o,
    streaming: i,
    autoVoice: l,
    enabled: c = !0,
    chunkingConfig: d = du,
    idleTimeoutMs: m = 15 * 60 * 1e3,
    store: h = Tt
  } = e, v = V(r);
  v.current = r;
  const I = V(a);
  I.current = a;
  const g = V(n);
  g.current = n;
  const p = V(t);
  p.current = t;
  const A = V(d);
  A.current = d;
  const b = V(null);
  b.current === null && (b.current = af({
    createController: (E) => v.current(E),
    getInterruptPolicy: () => {
      var E;
      return ((E = I.current) == null ? void 0 : E.call(I)) ?? "skip_current";
    },
    parallel: A.current.parallel
  }));
  const y = b.current, [_, x] = C(() => y.getState());
  z(() => y.subscribe((R) => {
    x(R);
    const $ = p.current;
    $ && (R.speaking && R.text ? h.speakingStart($, R.turnId ?? "", R.text, {
      agentId: R.agentId,
      source: "auto",
      chunk: R.chunk,
      audioUrl: R.audioUrl
    }) : h.speakingEnd($, { source: "auto" }), R.chunk && h.chunkProgress($, R.chunk, R.audioUrl));
  }), [y, h]), z(() => t ? h.subscribe((R) => {
    if (R.conversationId === t) {
      if (R.type === "cancel-speech") {
        y.cancel();
        return;
      }
      R.type === "auto-voice-toggle" && !R.enabled && y.cancel();
    }
  }) : void 0, [t, y, h]), z(() => {
    l || y.cancel();
  }, [l, y]);
  const k = V(/* @__PURE__ */ new Map()), S = V(/* @__PURE__ */ new Map());
  z(() => {
    var ce;
    if (!l || !c) return;
    const E = o[o.length - 1];
    if (!E || E.role !== "assistant" || !((ce = E.text) != null && ce.trim())) return;
    const R = E.text.trim(), $ = rl(E), B = p.current, T = sf(R);
    if (!i && B && h.isSpoken(B, T)) return;
    const D = o.lastIndexOf(E), G = [...o.slice(0, D)].reverse().find((W) => W.role === "user");
    if (B && G && !h.isLocalUserTurn(B, hu(G.text || ""))) {
      h.markSpoken(B, T);
      return;
    }
    if (B && h.isStandby(m)) {
      h.markSpoken(B, T);
      return;
    }
    let K = k.current.get($) ?? 0;
    const pe = fu(R, A.current).length;
    let J = S.current.get($) ?? 0;
    for (; ; ) {
      const W = mu(R, K, i, A.current);
      if (!W) break;
      K = W.to, k.current.set($, K);
      const ne = J;
      if (J += 1, S.current.set($, J), W.skip) {
        B && h.chunkProgress(B, {
          index: ne,
          total: pe,
          from: W.from,
          to: W.to,
          status: "done"
        });
        continue;
      }
      y.speak(W.text, g.current, E.id ?? null, {
        index: ne,
        total: pe,
        from: W.from,
        to: W.to
      });
    }
    !i && K >= R.length && B && h.markSpoken(B, T);
  }, [l, c, i, o, y, h, m]);
  const [U, O] = C(() => l && h.isStandby(m));
  z(() => {
    var T;
    const E = () => O(l && h.isStandby(m));
    E();
    const R = h.getLastLocalActivityAt();
    if (R == null) return;
    const $ = Math.max(0, R + m - Date.now()), B = setTimeout(E, $ + 1e3);
    return (T = B.unref) == null || T.call(B), () => clearTimeout(B);
  }, [h, m, o, i, l]);
  const P = se(() => {
    y.cancel();
  }, [y]), w = se(() => {
    y.interrupt();
  }, [y]);
  return {
    queue: y,
    speaking: _.speaking,
    speakingText: _.text,
    speakingTurnId: _.turnId,
    cancel: P,
    interrupt: w,
    standby: U
  };
}
const of = "Hi, this is how I sound.";
function cr(e) {
  return e instanceof Error ? e.message : String(e ?? "");
}
function sl({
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
  const [h, v] = C(null), [I, g] = C([]), [p, A] = C([]), [b, y] = C(!1), [_, x] = C(null), [k, S] = C(""), [U, O] = C(""), [P, w] = C(!1), [E, R] = C(!1), [$, B] = C(null), [T, D] = C(null), G = V(null), K = se(() => {
    const Q = G.current;
    if (Q) {
      try {
        Q.pause(), Q.src = "";
      } catch {
      }
      G.current = null;
    }
  }, []);
  z(() => {
    if (!e) return;
    let Q = !1;
    return y(!0), x(null), B(null), D(null), (async () => {
      try {
        const [we, Ce] = await Promise.all([
          r ? pu(n, { agentId: r, virtualAgentId: a }).catch(() => null) : Promise.resolve(null),
          Pi(n, "tts").catch(() => [])
        ]);
        if (Q) return;
        v(we), g(Ce), S((we == null ? void 0 : we.ttsModelId) ?? ""), O((we == null ? void 0 : we.ttsVoicePreset) ?? "");
      } catch (we) {
        Q || x(cr(we) || "Could not load voice settings.");
      } finally {
        Q || y(!1);
      }
    })(), () => {
      Q = !0;
    };
  }, [e, n, r, a]), z(() => {
    if (!e) return;
    const Q = k || (h == null ? void 0 : h.effectiveTtsModelId) || i || "";
    if (!n || !Q) {
      A([]);
      return;
    }
    let we = !1;
    return gu(n, { modelId: Q }).then((Ce) => {
      we || A(Ce.voices);
    }).catch(() => {
      we || A([]);
    }), () => {
      we = !0;
    };
  }, [e, n, k, h == null ? void 0 : h.effectiveTtsModelId, i]), z(() => K, [K, k]);
  const pe = (h == null ? void 0 : h.canAdjust) !== !1 && !!r, J = !!(h != null && h.ttsModelId), ce = fe(
    () => {
      var Q;
      return k || (h == null ? void 0 : h.effectiveTtsModelId) || i || ((Q = I.find((we) => we.runnable !== !1)) == null ? void 0 : Q.id) || "";
    },
    [k, h == null ? void 0 : h.effectiveTtsModelId, i, I]
  ), W = fe(
    () => U || (k ? "" : h == null ? void 0 : h.effectiveVoicePreset) || (k ? "" : l) || "",
    [U, k, h == null ? void 0 : h.effectiveVoicePreset, l]
  ), ne = fe(() => {
    const Q = p.map((Ce) => ({ id: Ce.id, title: Ce.title || Ce.id })), we = U.trim();
    return we && !Q.some((Ce) => Ce.id === we) && Q.unshift({ id: we, title: `${we} (custom)` }), Q;
  }, [p, U]), oe = se(async () => {
    if (!(!n || !r)) {
      w(!0), B(null), D(null);
      try {
        const Q = k ? await yu(n, {
          agentId: r,
          ttsModelId: k,
          ttsVoicePreset: U.trim() || null,
          virtualAgentId: a
        }) : await ro(n, { agentId: r, virtualAgentId: a });
        v(Q), S((Q == null ? void 0 : Q.ttsModelId) ?? ""), O((Q == null ? void 0 : Q.ttsVoicePreset) ?? ""), D(k ? "Voice saved." : "Reset to the agent default."), m == null || m();
      } catch (Q) {
        B(cr(Q) || "Could not save voice settings.");
      } finally {
        w(!1);
      }
    }
  }, [n, r, a, k, U, m]), ue = se(async () => {
    if (!(!n || !r)) {
      w(!0), B(null), D(null);
      try {
        const Q = await ro(n, { agentId: r, virtualAgentId: a });
        v(Q), S(""), O(""), D("Reset to the agent default."), m == null || m();
      } catch (Q) {
        B(cr(Q) || "Could not reset voice settings.");
      } finally {
        w(!1);
      }
    }
  }, [n, r, a, m]), X = se(async () => {
    if (!(!n || !ce)) {
      K(), R(!0), B(null), D(null);
      try {
        const Q = await bu(
          n,
          {
            model: ce,
            text: of,
            voice: W || void 0,
            voiceSampleRef: k ? void 0 : c ?? void 0,
            voiceSampleTranscript: k ? void 0 : d ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!Q.ok) {
          B(Q.errorMessage || "The voice test failed.");
          return;
        }
        G.current = await vu(Q.audioUrl);
      } catch (Q) {
        B(cr(Q) || "The voice test failed.");
      } finally {
        R(!1);
      }
    }
  }, [
    n,
    ce,
    W,
    k,
    c,
    d,
    K
  ]);
  if (!e) return null;
  const Ne = I.find((Q) => Q.id === ce) ?? null, xe = (Ne == null ? void 0 : Ne.displayName) || ce || "—";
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
        b ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading voice settings…" }) : null,
        _ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: _ }) : null,
        b ? null : /* @__PURE__ */ u(xt, { children: [
          /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: J ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              xe,
              W ? ` · ${W}` : ""
            ] }),
            !J && (h != null && h.effectiveTtsModelId) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
            !(h != null && h.effectiveTtsModelId) && !i ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "No model pinned; the subscription's first TTS model is used." }) : null
          ] }),
          pe ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Override for this agent" }),
            /* @__PURE__ */ u("label", { className: "nexus-chat__tts-field", children: [
              /* @__PURE__ */ s("span", { children: "Model" }),
              /* @__PURE__ */ u(
                "select",
                {
                  className: "nexus-chat__select",
                  value: k,
                  disabled: P || !n,
                  onChange: (Q) => {
                    S(Q.target.value), O("");
                  },
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Use agent default" }),
                    I.map((Q) => /* @__PURE__ */ s("option", { value: Q.id, children: Q.displayName || Q.id }, Q.id))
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
                  disabled: P || !n || !ce,
                  onChange: (Q) => O(Q.target.value),
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Model default" }),
                    ne.map((Q) => /* @__PURE__ */ s("option", { value: Q.id, children: Q.title }, Q.id))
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
                  onClick: () => void oe(),
                  children: P ? "Saving…" : "Save"
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: P || !n || !J,
                  onClick: () => void ue(),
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
              disabled: E || !n || !ce,
              onClick: () => void X(),
              children: E ? "Testing…" : "Test voice"
            }
          ) }),
          $ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: $ }) : null,
          T ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: T }) : null
        ] })
      ]
    }
  ) });
}
function xo(e) {
  return e instanceof Error ? e.message : e == null ? "" : String(e);
}
function Io({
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
  onFlushQueue: h,
  onCancelQueue: v,
  onQueued: I,
  onNexusReply: g,
  onTransportFailure: p,
  modelOverride: A,
  reasoningEffort: b = null,
  reasoningLevels: y = null,
  onReasoningEffort: _,
  autoVoice: x = !1,
  onToggleAutoVoice: k,
  autoSpeak: S = !0,
  ttsEnabled: U = !0,
  idleTimeoutMs: O,
  speakFallback: P = null,
  chunkingConfig: w,
  voiceInterruptPolicy: E = "skip_current",
  textScaleDelta: R = 0,
  onTextScaleDelta: $,
  dictationEnabled: B = !0,
  dictationMethod: T = "phone",
  sttModelId: D = null,
  sttLive: G = !1,
  grantMissing: K = !1,
  dictationNote: pe = null,
  commandClient: J,
  onOpenFile: ce,
  callsEnabled: W = !0,
  onRegisterDraftSetter: ne
}) {
  var wt, vt, St;
  const [oe, ue] = C(""), [X, Ne] = C([]), [xe, Q] = C(null), [we, Ce] = C(null), [Oe, st] = C("idle"), Re = V(null), Vt = V(null), Kt = V(null), Et = V({
    agentId: null,
    virtualEmployeeId: null
  }), It = V(E);
  It.current = E;
  const Ze = V(null), We = V(null), Ct = V(null);
  z(() => {
    if (ne)
      return ne((L) => {
        ue((Y) => Wi(Y, L));
      }), () => ne(null);
  }, [ne]), z(() => {
    const L = Kt.current;
    L && (L.style.height = "auto", L.style.height = `${Math.min(L.scrollHeight, 160)}px`);
  }, [oe]);
  const Bt = fe(() => {
    if (xe == null) return [];
    const L = xe.toLowerCase();
    return t.filter((Y) => Y.name.toLowerCase().includes(L)).slice(0, 8);
  }, [t, xe]), gt = (L) => {
    const Y = L.match(/@([^\s@[]*)$/);
    Q(Y ? Y[1] : null);
  }, ge = se(async (L = !1) => {
    var $e;
    const Y = oe.trim();
    if (!Y && !X.length) return;
    const he = _u(Y).cleanText || Y, ve = (ze, et, tt) => {
      i.enqueue({
        threadKey: l,
        text: he,
        attachmentRefs: X,
        modelOverride: A || void 0,
        reasoningEffort: b,
        localTurnId: tt,
        hold: ze,
        ...et ? { lastError: et } : {}
      }) && (tt && e.discardLocalUnsentTurns([tt]), ue(""), Ne([]), I == null || I());
    };
    if (a && !L) {
      ve("streaming");
      return;
    }
    let Se;
    try {
      x && (($e = Ze.current) == null || $e.interrupt()), Se = await e.sendMessage(he, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: X.length ? X : void 0,
        ...A ? { modelOverride: A } : {},
        ...b ? { reasoningEffort: b } : {},
        ...m ? { bypassFallback: !0 } : {},
        ...x ? { voiceMode: !0 } : {},
        ...L ? { deliveryMode: "steer" } : {}
      });
    } catch (ze) {
      Se = { ok: !1, code: "exception", message: ze instanceof Error ? ze.message : "Nexus could not be reached. Try again shortly." };
    }
    if (Se.ok) {
      ue(""), Ne([]), Se.transport !== "fallback" && (g == null || g());
      return;
    }
    if (!xu({ code: Se.code, message: Se.message })) return;
    const Qe = Se.localTurnId || Iu(e.getState().turns);
    ve("unreachable", Se.message, Qe), p == null || p();
  }, [
    m,
    e,
    r,
    n,
    A,
    g,
    I,
    p,
    X,
    b,
    i,
    a,
    oe,
    l
  ]), nn = async (L) => {
    if (!(L != null && L.length)) return;
    Ce(null);
    const Y = Su("conversation", {
      conversationId: n || void 0
    }), Z = [];
    for (const he of Array.from(L))
      try {
        const ve = await e.uploadAttachment(he, Y);
        ve != null && ve.descriptor && Z.push(ve.descriptor);
      } catch (ve) {
        Ce(ve instanceof Error ? ve.message : String(ve));
      }
    Ne((he) => [...he, ...Z]), Re.current && (Re.current.value = "");
  }, kt = (L) => {
    const Y = `@[${L.name}](${L.id}) `;
    ue((Z) => Z.replace(/@([^\s@[]*)$/, Y)), Q(null);
  }, ot = se((L) => {
    const Y = L.trim();
    Y && ue((Z) => Z ? `${Z} ${Y}` : Y);
  }, []), Ke = se(async () => {
    if (!We.current) {
      if (K) {
        Ce("Sign in with Nexus to chat.");
        return;
      }
      Ct.current = null, Ce(null), st("recording");
      try {
        if (T === "phone" && (ya() || Yi()))
          if (ya()) {
            const Y = Oh(typeof navigator < "u" ? navigator.language : "en-US");
            We.current = {
              cancel: () => Y.abort(),
              finish: async (Z) => {
                if (!Z) {
                  Y.abort();
                  return;
                }
                const he = Y.stop();
                ot(he);
                const ve = Xr({
                  liveText: he,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: Y.error()
                });
                if (ve.action === "fail") throw new Ut(ve.code);
              }
            };
          } else {
            const Y = `stt_${Date.now()}`, Z = Fh(Y);
            Z.catch((he) => {
              console.warn("anx.chat.dictation native speech ended", he);
            }), We.current = {
              cancel: () => bo(Y),
              finish: async (he) => {
                if (!he) {
                  bo(Y);
                  return;
                }
                jh(Y);
                const ve = await Z;
                ot(ve);
                const Se = Xr({
                  liveText: ve,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1
                });
                if (Se.action === "fail") throw new Ut(Se.code);
              }
            };
          }
        else {
          if (T === "phone")
            throw new Ut("speech-unavailable", { message: pe });
          {
            let Y = "", Z = null;
            if (G && J && D && T !== "direct") {
              const ve = await Cu(J, { modelId: D }), Se = Array.isArray(ve.endpoints) ? ve.endpoints[0] : null;
              ve.token && Se && (Z = ku({
                wsUrl: Se,
                token: ve.token,
                modelId: ve.modelId || D,
                onPartial: (Qe) => {
                  Y = Qe;
                },
                onFinal: (Qe) => {
                  Y = `${Y} ${Qe}`.trim();
                }
              }));
            }
            const he = await Wh({
              onChunk: Z ? (ve) => Z == null ? void 0 : Z.send(ve) : void 0
            });
            We.current = {
              cancel: () => {
                he.cancel(), Z == null || Z.close();
              },
              finish: async (ve) => {
                var et;
                if (!ve) {
                  he.cancel(), Z == null || Z.close();
                  return;
                }
                const Se = he.elapsedMs(), Qe = await he.stop();
                Z == null || Z.close();
                const $e = Xr({
                  liveText: Y,
                  blobBytes: Qe.size,
                  captureMs: Se,
                  rail: T === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(J && D)
                });
                if ($e.action === "fail")
                  throw new Ut(
                    $e.code,
                    $e.code === "no-speech-model" ? { message: pe } : {}
                  );
                if ($e.action === "insert") {
                  ot($e.text);
                  return;
                }
                if ($e.action === "send-audio") {
                  const tt = await zh(Qe, "voice-message.webm"), Ve = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [tt],
                    ...A ? { modelOverride: A } : {},
                    ...b ? { reasoningEffort: b } : {},
                    bypassFallback: !0
                  });
                  if (!Ve.ok) throw new Error(Ve.message || "Could not send the recording.");
                  return;
                }
                st("working");
                let ze;
                try {
                  ze = await Nu(J, {
                    modelId: D,
                    audioBlob: Qe
                  });
                } catch (tt) {
                  const Ve = xo(tt);
                  throw console.warn("anx.chat.dictation transcribe failed", Ve), new Ut(wu(tt));
                }
                if (!((et = ze.text) != null && et.trim())) throw new Ut("no-transcript");
                ot(ze.text);
              }
            };
          }
        }
        const L = Ct.current;
        if (L && We.current) {
          const Y = We.current;
          We.current = null, await Y.finish(L === "commit"), st("idle");
        }
      } catch (L) {
        We.current = null, st("idle");
        const Y = xo(L) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", Y), Ce(Y);
      }
    }
  }, [
    ot,
    e,
    J,
    r,
    n,
    T,
    pe,
    K,
    A,
    b,
    G,
    D
  ]), Me = se(async (L) => {
    const Y = We.current;
    if (We.current = null, !Y) {
      Ct.current = L ? "commit" : "cancel", st("idle");
      return;
    }
    st(L ? "working" : "idle");
    try {
      await Y.finish(L);
    } catch (Z) {
      const he = Z instanceof Error ? Z.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", he), Ce(he);
    } finally {
      st("idle");
    }
  }, []), Le = (L) => {
    if (L.button === 0) {
      L.preventDefault();
      try {
        L.currentTarget.setPointerCapture(L.pointerId);
      } catch {
      }
      Ke();
    }
  }, me = (L) => {
    if (Oe !== "recording" && Oe !== "cancel") return;
    const Y = L.currentTarget.getBoundingClientRect(), Z = go(Y, L.clientX, L.clientY);
    st(Z ? "cancel" : "recording");
  }, Xe = (L) => {
    const Y = L.currentTarget.getBoundingClientRect(), Z = go(Y, L.clientX, L.clientY);
    Me(Mh({ leftTarget: Z }) === "commit");
  }, Gt = ji(e), [H, re] = C(!1), [it, Yt] = C(!1), ye = Bh(Gt.calls, e.getVoiceSurface()), Ue = yo(t, r);
  Et.current = {
    agentId: (Ue == null ? void 0 : Ue.agentId) ?? r ?? null,
    virtualEmployeeId: (Ue == null ? void 0 : Ue.virtualEmployeeId) ?? null
  };
  const Nt = V(P);
  Nt.current = P;
  const le = al({
    conversationId: n ?? null,
    agentId: (Ue == null ? void 0 : Ue.agentId) ?? r ?? null,
    createController: (L) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const Y = Et.current, Z = Nt.current;
      return e.createSpeakTurn({
        agentId: L,
        virtualAgentId: (Y == null ? void 0 : Y.virtualEmployeeId) ?? null,
        fallbackModelId: (Z == null ? void 0 : Z.modelId) ?? null,
        fallbackVoiceId: (Z == null ? void 0 : Z.voiceId) ?? null,
        fallbackVoiceSampleRef: (Z == null ? void 0 : Z.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (Z == null ? void 0 : Z.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => It.current,
    turns: Gt.turns,
    streaming: !!a,
    autoVoice: x,
    enabled: S,
    idleTimeoutMs: O,
    chunkingConfig: w
  });
  Ze.current = le;
  const q = se(
    async (L) => {
      if (re(!1), !W) return;
      const Y = yo(t, r);
      if (!Y) {
        const Z = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), Ce(Z);
        return;
      }
      Ce(null);
      try {
        L === "browser" ? await e.startBrowserCall({
          agentId: Y.agentId,
          conversationId: n || void 0,
          virtualAgentId: Y.virtualEmployeeId
        }) : L === "phone" ? await e.createOutboundCall({
          agentId: Y.agentId,
          conversationId: n || void 0,
          virtualAgentId: Y.virtualEmployeeId
        }) : await e.prepareInboundCall(Y.agentId);
      } catch (Z) {
        const he = Z instanceof Error ? Z.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: L, message: he }), Ce(he);
      }
    },
    [W, e, r, t, n]
  ), yt = se(async () => {
    re(!1);
    const L = ye.agentId, Y = ye.callSid;
    if (!(!L || !Y)) {
      Ce(null);
      try {
        await e.endCall({ agentId: L, callSid: Y });
      } catch (Z) {
        const he = Z instanceof Error ? Z.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: he }), Ce(he);
      }
    }
  }, [ye.agentId, ye.callSid, e]), ft = {
    attachments: {
      pending: X.map((L, Y) => ({ name: Lh(L, Y) })),
      pick: () => {
        var L;
        return (L = Re.current) == null ? void 0 : L.click();
      },
      remove: (L) => Ne((Y) => Y.filter((Z, he) => he !== L))
    },
    dictation: {
      phase: Oe,
      note: pe,
      onPointerDown: Le,
      onPointerMove: me,
      onPointerUp: Xe,
      onPointerCancel: () => void Me(!1)
    },
    call: {
      supported: !!(W && Ue),
      active: ye.active,
      status: ye.status,
      toMasked: ye.toMasked,
      dialIn: ye.dialIn,
      start: q,
      end: yt
    },
    error: we || ye.error
  }, ct = d > 0 ? /* @__PURE__ */ u("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ s("span", { children: c || `${d} queued message${d > 1 ? "s" : ""}` }),
    /* @__PURE__ */ u("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => h == null ? void 0 : h(), children: "Retry" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => v == null ? void 0 : v(), children: "Cancel" })
    ] })
  ] }) : null, bt = /* @__PURE__ */ s(
    "input",
    {
      ref: Re,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (L) => void nn(L.target.files)
    }
  );
  if (o != null && o.composer) {
    const L = o.composer;
    return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
      ct,
      /* @__PURE__ */ s(
        L,
        {
          chat: e,
          text: oe,
          setText: ue,
          send: ge,
          streaming: a,
          controls: ft
        }
      ),
      bt
    ] });
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
    ct,
    X.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: X.map((L, Y) => {
      const Z = L.filename || "attachment", he = L.kind === "entity" ? L.previewUrl || L.url || L.downloadUrl || null : L.kind === "inline" ? `data:${L.mimeType};base64,${L.dataBase64}` : null;
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => ce == null ? void 0 : ce({
            id: L.kind === "entity" ? L.ref : `pending-${Y}`,
            name: Z,
            mimeType: "mimeType" in L ? L.mimeType : null,
            url: he
          }),
          children: Z
        },
        Y
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__composer-wrap", children: [
      Bt.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__mention-menu", role: "listbox", children: Bt.map((L) => /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: "nexus-chat__mention-item",
          onClick: () => kt(L),
          children: [
            "@",
            L.name
          ]
        },
        L.id
      )) }) : null,
      Oe === "recording" || Oe === "cancel" ? /* @__PURE__ */ s("div", { className: "nexus-chat__record", role: "status", children: Oe === "cancel" ? "Release to cancel" : "Recording… release to insert, slide off to cancel" }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat__composer-box", children: [
        /* @__PURE__ */ s(
          "textarea",
          {
            ref: Kt,
            className: "nexus-chat__input",
            value: oe,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (L) => {
              ue(L.target.value), gt(L.target.value);
            },
            onKeyDown: (L) => {
              L.key === "Enter" && !L.shiftKey && (L.preventDefault(), ge(L.metaKey || L.ctrlKey));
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
                  return (L = Re.current) == null ? void 0 : L.click();
                },
                "aria-label": "Attach files",
                title: "Attach files",
                children: /* @__PURE__ */ s(Vh, {})
              }
            ),
            B ? /* @__PURE__ */ s(
              "button",
              {
                ref: Vt,
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__hold${Oe === "recording" ? " nexus-chat__hold--recording" : ""}${Oe === "cancel" ? " nexus-chat__hold--cancel" : ""}`,
                "aria-label": "Hold to talk",
                title: Oe === "recording" ? "Recording… release to insert" : "Hold to talk",
                disabled: Oe === "working",
                onPointerDown: Le,
                onPointerMove: me,
                onPointerUp: Xe,
                onPointerCancel: () => void Me(!1),
                onContextMenu: (L) => L.preventDefault(),
                children: /* @__PURE__ */ s(Xi, {})
              }
            ) : null,
            W ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${ye.active ? " is-on" : ""}`,
                "aria-label": ye.active ? "End call" : "Call",
                title: ye.active ? "End call" : "Call",
                "aria-expanded": H,
                disabled: !ft.call.supported && !ye.active,
                onClick: () => {
                  if (ye.active) {
                    yt();
                    return;
                  }
                  re((L) => !L);
                },
                children: /* @__PURE__ */ s(Qi, {})
              }
            ) : null,
            U ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${x ? " is-on" : ""}${le.speaking ? " is-speaking" : ""}${x && le.standby ? " is-standby" : ""}`,
                "aria-pressed": x ? "true" : "false",
                "aria-label": `Auto voice: ${x ? "on" : "off"}`,
                title: x ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  x && le.cancel(), k == null || k();
                },
                children: [
                  /* @__PURE__ */ s(ba, {}),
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
                onClick: () => Yt(!0),
                children: /* @__PURE__ */ s(Zi, {})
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
            y && y.length && _ ? /* @__PURE__ */ s(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: b ?? "",
                onChange: (L) => _(L.target.value),
                children: y.map((L) => /* @__PURE__ */ s("option", { value: L, children: pr(L) }, L))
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
                  Ce(null), e.cancelConversation({ conversationId: n }).catch((L) => Ce(L instanceof Error ? L.message : String(L)));
                },
                children: /* @__PURE__ */ s(Gh, {})
              }
            ) : null,
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": a ? "Queue message" : "Send message",
                title: a ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !oe.trim() && !X.length,
                onClick: () => void ge(),
                children: a ? /* @__PURE__ */ s(Kh, {}) : /* @__PURE__ */ s(vo, {})
              }
            ),
            a && (oe.trim() || X.length) ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void ge(!0),
                children: /* @__PURE__ */ s(vo, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (wt = ye.dialIn) != null && wt.phone || (vt = ye.dialIn) != null && vt.accessCode ? /* @__PURE__ */ u("div", { className: "nexus-chat__call-detail", role: "status", children: [
        ye.dialIn.phone ? `Dial ${ye.dialIn.phone}` : "Dial in",
        ye.dialIn.accessCode ? ` · code ${ye.dialIn.accessCode}` : ""
      ] }) : null,
      ye.active && ye.toMasked ? /* @__PURE__ */ s("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${ye.toMasked}` }) : null,
      H && W ? /* @__PURE__ */ u("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void q("browser"), children: "Browser call" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void q("phone"), children: "Call my phone" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void q("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    we || ye.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: we || ye.error }) : null,
    /* @__PURE__ */ s(
      sl,
      {
        open: it,
        onClose: () => Yt(!1),
        client: J ?? null,
        agentId: (Ue == null ? void 0 : Ue.agentId) ?? r ?? null,
        virtualAgentId: (Ue == null ? void 0 : Ue.virtualEmployeeId) ?? null,
        agentName: ((St = t.find((L) => L.id === r)) == null ? void 0 : St.name) ?? null,
        fallbackModelId: (P == null ? void 0 : P.modelId) ?? null,
        fallbackVoiceId: (P == null ? void 0 : P.voiceId) ?? null,
        fallbackVoiceSampleRef: (P == null ? void 0 : P.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (P == null ? void 0 : P.voiceSampleTranscript) ?? null
      }
    ),
    bt
  ] });
}
var Rn = {}, lf = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, ol = {}, ht = {};
let Ba;
const cf = [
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
ht.getSymbolSize = function(t) {
  if (!t) throw new Error('"version" cannot be null or undefined');
  if (t < 1 || t > 40) throw new Error('"version" should be in range from 1 to 40');
  return t * 4 + 17;
};
ht.getSymbolTotalCodewords = function(t) {
  return cf[t];
};
ht.getBCHDigit = function(e) {
  let t = 0;
  for (; e !== 0; )
    t++, e >>>= 1;
  return t;
};
ht.setToSJISFunction = function(t) {
  if (typeof t != "function")
    throw new Error('"toSJISFunc" is not a valid function.');
  Ba = t;
};
ht.isKanjiModeEnabled = function() {
  return typeof Ba < "u";
};
ht.toSJIS = function(t) {
  return Ba(t);
};
var Tr = {};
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
})(Tr);
function il() {
  this.buffer = [], this.length = 0;
}
il.prototype = {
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
var uf = il;
function Pn(e) {
  if (!e || e < 1)
    throw new Error("BitMatrix size must be defined and greater than 0");
  this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e);
}
Pn.prototype.set = function(e, t, n, r) {
  const a = e * this.size + t;
  this.data[a] = n, r && (this.reservedBit[a] = !0);
};
Pn.prototype.get = function(e, t) {
  return this.data[e * this.size + t];
};
Pn.prototype.xor = function(e, t, n) {
  this.data[e * this.size + t] ^= n;
};
Pn.prototype.isReserved = function(e, t) {
  return this.reservedBit[e * this.size + t];
};
var df = Pn, ll = {};
(function(e) {
  const t = ht.getSymbolSize;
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
})(ll);
var cl = {};
const hf = ht.getSymbolSize, Co = 7;
cl.getPositions = function(t) {
  const n = hf(t);
  return [
    // top-left
    [0, 0],
    // top-right
    [n - Co, 0],
    // bottom-left
    [0, n - Co]
  ];
};
var ul = {};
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
    for (let h = 0; h < o; h++) {
      l = c = 0, d = m = null;
      for (let v = 0; v < o; v++) {
        let I = a.get(h, v);
        I === d ? l++ : (l >= 5 && (i += t.N1 + (l - 5)), d = I, l = 1), I = a.get(v, h), I === m ? c++ : (c >= 5 && (i += t.N1 + (c - 5)), m = I, c = 1);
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
})(ul);
var Mr = {};
const Ht = Tr, ur = [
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
], dr = [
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
Mr.getBlocksCount = function(t, n) {
  switch (n) {
    case Ht.L:
      return ur[(t - 1) * 4 + 0];
    case Ht.M:
      return ur[(t - 1) * 4 + 1];
    case Ht.Q:
      return ur[(t - 1) * 4 + 2];
    case Ht.H:
      return ur[(t - 1) * 4 + 3];
    default:
      return;
  }
};
Mr.getTotalCodewordsCount = function(t, n) {
  switch (n) {
    case Ht.L:
      return dr[(t - 1) * 4 + 0];
    case Ht.M:
      return dr[(t - 1) * 4 + 1];
    case Ht.Q:
      return dr[(t - 1) * 4 + 2];
    case Ht.H:
      return dr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
var dl = {}, Er = {};
const Mn = new Uint8Array(512), _r = new Uint8Array(256);
(function() {
  let t = 1;
  for (let n = 0; n < 255; n++)
    Mn[n] = t, _r[t] = n, t <<= 1, t & 256 && (t ^= 285);
  for (let n = 255; n < 512; n++)
    Mn[n] = Mn[n - 255];
})();
Er.log = function(t) {
  if (t < 1) throw new Error("log(" + t + ")");
  return _r[t];
};
Er.exp = function(t) {
  return Mn[t];
};
Er.mul = function(t, n) {
  return t === 0 || n === 0 ? 0 : Mn[_r[t] + _r[n]];
};
(function(e) {
  const t = Er;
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
})(dl);
const hl = dl;
function Da(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
Da.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = hl.generateECPolynomial(this.degree);
};
Da.prototype.encode = function(t) {
  if (!this.genPoly)
    throw new Error("Encoder not initialized");
  const n = new Uint8Array(t.length + this.degree);
  n.set(t);
  const r = hl.mod(n, this.genPoly), a = this.degree - r.length;
  if (a > 0) {
    const o = new Uint8Array(this.degree);
    return o.set(r, a), o;
  }
  return r;
};
var ff = Da, fl = {}, zt = {}, Oa = {};
Oa.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var Mt = {};
const ml = "[0-9]+", mf = "[A-Z $%*+\\-./:]+";
let En = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
En = En.replace(/u/g, "\\u");
const pf = "(?:(?![A-Z0-9 $%*+\\-./:]|" + En + `)(?:.|[\r
]))+`;
Mt.KANJI = new RegExp(En, "g");
Mt.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
Mt.BYTE = new RegExp(pf, "g");
Mt.NUMERIC = new RegExp(ml, "g");
Mt.ALPHANUMERIC = new RegExp(mf, "g");
const gf = new RegExp("^" + En + "$"), yf = new RegExp("^" + ml + "$"), bf = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
Mt.testKanji = function(t) {
  return gf.test(t);
};
Mt.testNumeric = function(t) {
  return yf.test(t);
};
Mt.testAlphanumeric = function(t) {
  return bf.test(t);
};
(function(e) {
  const t = Oa, n = Mt;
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
  const t = ht, n = Mr, r = Tr, a = zt, o = Oa, i = 7973, l = t.getBCHDigit(i);
  function c(v, I, g) {
    for (let p = 1; p <= 40; p++)
      if (I <= e.getCapacity(p, g, v))
        return p;
  }
  function d(v, I) {
    return a.getCharCountIndicator(v, I) + 4;
  }
  function m(v, I) {
    let g = 0;
    return v.forEach(function(p) {
      const A = d(p.mode, I);
      g += A + p.getBitsLength();
    }), g;
  }
  function h(v, I) {
    for (let g = 1; g <= 40; g++)
      if (m(v, g) <= e.getCapacity(g, I, a.MIXED))
        return g;
  }
  e.from = function(I, g) {
    return o.isValid(I) ? parseInt(I, 10) : g;
  }, e.getCapacity = function(I, g, p) {
    if (!o.isValid(I))
      throw new Error("Invalid QR Code version");
    typeof p > "u" && (p = a.BYTE);
    const A = t.getSymbolTotalCodewords(I), b = n.getTotalCodewordsCount(I, g), y = (A - b) * 8;
    if (p === a.MIXED) return y;
    const _ = y - d(p, I);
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
  }, e.getBestVersionForData = function(I, g) {
    let p;
    const A = r.from(g, r.M);
    if (Array.isArray(I)) {
      if (I.length > 1)
        return h(I, A);
      if (I.length === 0)
        return 1;
      p = I[0];
    } else
      p = I;
    return c(p.mode, p.getLength(), A);
  }, e.getEncodedBits = function(I) {
    if (!o.isValid(I) || I < 7)
      throw new Error("Invalid QR Code version");
    let g = I << 12;
    for (; t.getBCHDigit(g) - l >= 0; )
      g ^= i << t.getBCHDigit(g) - l;
    return I << 12 | g;
  };
})(fl);
var pl = {};
const va = ht, gl = 1335, vf = 21522, ko = va.getBCHDigit(gl);
pl.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; va.getBCHDigit(a) - ko >= 0; )
    a ^= gl << va.getBCHDigit(a) - ko;
  return (r << 10 | a) ^ vf;
};
var yl = {};
const _f = zt;
function fn(e) {
  this.mode = _f.NUMERIC, this.data = e.toString();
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
var xf = fn;
const If = zt, ta = [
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
  this.mode = If.ALPHANUMERIC, this.data = e;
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
    let r = ta.indexOf(this.data[n]) * 45;
    r += ta.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(ta.indexOf(this.data[n]), 6);
};
var Cf = mn;
const kf = zt;
function pn(e) {
  this.mode = kf.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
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
var Nf = pn;
const wf = zt, Sf = ht;
function gn(e) {
  this.mode = wf.KANJI, this.data = e;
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
    let n = Sf.toSJIS(this.data[t]);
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
var Af = gn, bl = { exports: {} };
(function(e) {
  var t = {
    single_source_shortest_paths: function(n, r, a) {
      var o = {}, i = {};
      i[r] = 0;
      var l = t.PriorityQueue.make();
      l.push(r, 0);
      for (var c, d, m, h, v, I, g, p, A; !l.empty(); ) {
        c = l.pop(), d = c.value, h = c.cost, v = n[d] || {};
        for (m in v)
          v.hasOwnProperty(m) && (I = v[m], g = h + I, p = i[m], A = typeof i[m] > "u", (A || p > g) && (i[m] = g, l.push(m, g), o[m] = d));
      }
      if (typeof a < "u" && typeof i[a] > "u") {
        var b = ["Could not find a path from ", r, " to ", a, "."].join("");
        throw new Error(b);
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
})(bl);
var Tf = bl.exports;
(function(e) {
  const t = zt, n = xf, r = Cf, a = Nf, o = Af, i = Mt, l = ht, c = Tf;
  function d(b) {
    return unescape(encodeURIComponent(b)).length;
  }
  function m(b, y, _) {
    const x = [];
    let k;
    for (; (k = b.exec(_)) !== null; )
      x.push({
        data: k[0],
        index: k.index,
        mode: y,
        length: k[0].length
      });
    return x;
  }
  function h(b) {
    const y = m(i.NUMERIC, t.NUMERIC, b), _ = m(i.ALPHANUMERIC, t.ALPHANUMERIC, b);
    let x, k;
    return l.isKanjiModeEnabled() ? (x = m(i.BYTE, t.BYTE, b), k = m(i.KANJI, t.KANJI, b)) : (x = m(i.BYTE_KANJI, t.BYTE, b), k = []), y.concat(_, x, k).sort(function(U, O) {
      return U.index - O.index;
    }).map(function(U) {
      return {
        data: U.data,
        mode: U.mode,
        length: U.length
      };
    });
  }
  function v(b, y) {
    switch (y) {
      case t.NUMERIC:
        return n.getBitsLength(b);
      case t.ALPHANUMERIC:
        return r.getBitsLength(b);
      case t.KANJI:
        return o.getBitsLength(b);
      case t.BYTE:
        return a.getBitsLength(b);
    }
  }
  function I(b) {
    return b.reduce(function(y, _) {
      const x = y.length - 1 >= 0 ? y[y.length - 1] : null;
      return x && x.mode === _.mode ? (y[y.length - 1].data += _.data, y) : (y.push(_), y);
    }, []);
  }
  function g(b) {
    const y = [];
    for (let _ = 0; _ < b.length; _++) {
      const x = b[_];
      switch (x.mode) {
        case t.NUMERIC:
          y.push([
            x,
            { data: x.data, mode: t.ALPHANUMERIC, length: x.length },
            { data: x.data, mode: t.BYTE, length: x.length }
          ]);
          break;
        case t.ALPHANUMERIC:
          y.push([
            x,
            { data: x.data, mode: t.BYTE, length: x.length }
          ]);
          break;
        case t.KANJI:
          y.push([
            x,
            { data: x.data, mode: t.BYTE, length: d(x.data) }
          ]);
          break;
        case t.BYTE:
          y.push([
            { data: x.data, mode: t.BYTE, length: d(x.data) }
          ]);
      }
    }
    return y;
  }
  function p(b, y) {
    const _ = {}, x = { start: {} };
    let k = ["start"];
    for (let S = 0; S < b.length; S++) {
      const U = b[S], O = [];
      for (let P = 0; P < U.length; P++) {
        const w = U[P], E = "" + S + P;
        O.push(E), _[E] = { node: w, lastCount: 0 }, x[E] = {};
        for (let R = 0; R < k.length; R++) {
          const $ = k[R];
          _[$] && _[$].node.mode === w.mode ? (x[$][E] = v(_[$].lastCount + w.length, w.mode) - v(_[$].lastCount, w.mode), _[$].lastCount += w.length) : (_[$] && (_[$].lastCount = w.length), x[$][E] = v(w.length, w.mode) + 4 + t.getCharCountIndicator(w.mode, y));
        }
      }
      k = O;
    }
    for (let S = 0; S < k.length; S++)
      x[k[S]].end = 0;
    return { map: x, table: _ };
  }
  function A(b, y) {
    let _;
    const x = t.getBestModeForData(b);
    if (_ = t.from(y, x), _ !== t.BYTE && _.bit < x.bit)
      throw new Error('"' + b + '" cannot be encoded with mode ' + t.toString(_) + `.
 Suggested mode is: ` + t.toString(x));
    switch (_ === t.KANJI && !l.isKanjiModeEnabled() && (_ = t.BYTE), _) {
      case t.NUMERIC:
        return new n(b);
      case t.ALPHANUMERIC:
        return new r(b);
      case t.KANJI:
        return new o(b);
      case t.BYTE:
        return new a(b);
    }
  }
  e.fromArray = function(y) {
    return y.reduce(function(_, x) {
      return typeof x == "string" ? _.push(A(x, null)) : x.data && _.push(A(x.data, x.mode)), _;
    }, []);
  }, e.fromString = function(y, _) {
    const x = h(y, l.isKanjiModeEnabled()), k = g(x), S = p(k, _), U = c.find_path(S.map, "start", "end"), O = [];
    for (let P = 1; P < U.length - 1; P++)
      O.push(S.table[U[P]].node);
    return e.fromArray(I(O));
  }, e.rawSplit = function(y) {
    return e.fromArray(
      h(y, l.isKanjiModeEnabled())
    );
  };
})(yl);
const Rr = ht, na = Tr, Mf = uf, Ef = df, Rf = ll, Pf = cl, _a = ul, xa = Mr, Lf = ff, xr = fl, Uf = pl, $f = zt, ra = yl;
function Bf(e, t) {
  const n = e.size, r = Pf.getPositions(t);
  for (let a = 0; a < r.length; a++) {
    const o = r[a][0], i = r[a][1];
    for (let l = -1; l <= 7; l++)
      if (!(o + l <= -1 || n <= o + l))
        for (let c = -1; c <= 7; c++)
          i + c <= -1 || n <= i + c || (l >= 0 && l <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && c >= 2 && c <= 4 ? e.set(o + l, i + c, !0, !0) : e.set(o + l, i + c, !1, !0));
  }
}
function Df(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function Of(e, t) {
  const n = Rf.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const a = n[r][0], o = n[r][1];
    for (let i = -2; i <= 2; i++)
      for (let l = -2; l <= 2; l++)
        i === -2 || i === 2 || l === -2 || l === 2 || i === 0 && l === 0 ? e.set(a + i, o + l, !0, !0) : e.set(a + i, o + l, !1, !0);
  }
}
function Ff(e, t) {
  const n = e.size, r = xr.getEncodedBits(t);
  let a, o, i;
  for (let l = 0; l < 18; l++)
    a = Math.floor(l / 3), o = l % 3 + n - 8 - 3, i = (r >> l & 1) === 1, e.set(a, o, i, !0), e.set(o, a, i, !0);
}
function aa(e, t, n) {
  const r = e.size, a = Uf.getEncodedBits(t, n);
  let o, i;
  for (o = 0; o < 15; o++)
    i = (a >> o & 1) === 1, o < 6 ? e.set(o, 8, i, !0) : o < 8 ? e.set(o + 1, 8, i, !0) : e.set(r - 15 + o, 8, i, !0), o < 8 ? e.set(8, r - o - 1, i, !0) : o < 9 ? e.set(8, 15 - o - 1 + 1, i, !0) : e.set(8, 15 - o - 1, i, !0);
  e.set(r - 8, 8, 1, !0);
}
function jf(e, t) {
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
function qf(e, t, n) {
  const r = new Mf();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), $f.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const a = Rr.getSymbolTotalCodewords(e), o = xa.getTotalCodewordsCount(e, t), i = (a - o) * 8;
  for (r.getLengthInBits() + 4 <= i && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const l = (i - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return Hf(r, e, t);
}
function Hf(e, t, n) {
  const r = Rr.getSymbolTotalCodewords(t), a = xa.getTotalCodewordsCount(t, n), o = r - a, i = xa.getBlocksCount(t, n), l = r % i, c = i - l, d = Math.floor(r / i), m = Math.floor(o / i), h = m + 1, v = d - m, I = new Lf(v);
  let g = 0;
  const p = new Array(i), A = new Array(i);
  let b = 0;
  const y = new Uint8Array(e.buffer);
  for (let U = 0; U < i; U++) {
    const O = U < c ? m : h;
    p[U] = y.slice(g, g + O), A[U] = I.encode(p[U]), g += O, b = Math.max(b, O);
  }
  const _ = new Uint8Array(r);
  let x = 0, k, S;
  for (k = 0; k < b; k++)
    for (S = 0; S < i; S++)
      k < p[S].length && (_[x++] = p[S][k]);
  for (k = 0; k < v; k++)
    for (S = 0; S < i; S++)
      _[x++] = A[S][k];
  return _;
}
function Wf(e, t, n, r) {
  let a;
  if (Array.isArray(e))
    a = ra.fromArray(e);
  else if (typeof e == "string") {
    let d = t;
    if (!d) {
      const m = ra.rawSplit(e);
      d = xr.getBestVersionForData(m, n);
    }
    a = ra.fromString(e, d || 40);
  } else
    throw new Error("Invalid data");
  const o = xr.getBestVersionForData(a, n);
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
  const i = qf(t, n, a), l = Rr.getSymbolSize(t), c = new Ef(l);
  return Bf(c, t), Df(c), Of(c, t), aa(c, n, 0), t >= 7 && Ff(c, t), jf(c, i), isNaN(r) && (r = _a.getBestMask(
    c,
    aa.bind(null, c, n)
  )), _a.applyMask(r, c), aa(c, n, r), {
    modules: c,
    version: t,
    errorCorrectionLevel: n,
    maskPattern: r,
    segments: a
  };
}
ol.create = function(t, n) {
  if (typeof t > "u" || t === "")
    throw new Error("No input text");
  let r = na.M, a, o;
  return typeof n < "u" && (r = na.from(n.errorCorrectionLevel, na.M), a = xr.from(n.version), o = _a.from(n.maskPattern), n.toSJISFunc && Rr.setToSJISFunction(n.toSJISFunc)), Wf(t, a, r, o);
};
var vl = {}, Fa = {};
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
    const i = a.modules.size, l = a.modules.data, c = e.getScale(i, o), d = Math.floor((i + o.margin * 2) * c), m = o.margin * c, h = [o.color.light, o.color.dark];
    for (let v = 0; v < d; v++)
      for (let I = 0; I < d; I++) {
        let g = (v * d + I) * 4, p = o.color.light;
        if (v >= m && I >= m && v < d - m && I < d - m) {
          const A = Math.floor((v - m) / c), b = Math.floor((I - m) / c);
          p = h[l[A * i + b] ? 1 : 0];
        }
        r[g++] = p.r, r[g++] = p.g, r[g++] = p.b, r[g] = p.a;
      }
  };
})(Fa);
(function(e) {
  const t = Fa;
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
    const m = t.getImageWidth(o.modules.size, c), h = d.getContext("2d"), v = h.createImageData(m, m);
    return t.qrToImageData(v.data, o, c), n(h, d, m), h.putImageData(v, 0, 0), d;
  }, e.renderToDataURL = function(o, i, l) {
    let c = l;
    typeof c > "u" && (!i || !i.getContext) && (c = i, i = void 0), c || (c = {});
    const d = e.render(o, i, c), m = c.type || "image/png", h = c.rendererOpts || {};
    return d.toDataURL(m, h.quality);
  };
})(vl);
var _l = {};
const zf = Fa;
function No(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function sa(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function Vf(e, t, n) {
  let r = "", a = 0, o = !1, i = 0;
  for (let l = 0; l < e.length; l++) {
    const c = Math.floor(l % t), d = Math.floor(l / t);
    !c && !o && (o = !0), e[l] ? (i++, l > 0 && c > 0 && e[l - 1] || (r += o ? sa("M", c + n, 0.5 + d + n) : sa("m", a, 0), a = 0, o = !1), c + 1 < t && e[l + 1] || (r += sa("h", i), i = 0)) : a++;
  }
  return r;
}
_l.render = function(t, n, r) {
  const a = zf.getOptions(n), o = t.modules.size, i = t.modules.data, l = o + a.margin * 2, c = a.color.light.a ? "<path " + No(a.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", d = "<path " + No(a.color.dark, "stroke") + ' d="' + Vf(i, o, a.margin) + '"/>', m = 'viewBox="0 0 ' + l + " " + l + '"', v = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + m + ' shape-rendering="crispEdges">' + c + d + `</svg>
`;
  return typeof r == "function" && r(null, v), v;
};
const Kf = lf, Ia = ol, xl = vl, Gf = _l;
function ja(e, t, n, r, a) {
  const o = [].slice.call(arguments, 1), i = o.length, l = typeof o[i - 1] == "function";
  if (!l && !Kf())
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
        const m = Ia.create(n, r);
        c(e(m, t, r));
      } catch (m) {
        d(m);
      }
    });
  }
  try {
    const c = Ia.create(n, r);
    a(null, e(c, t, r));
  } catch (c) {
    a(c);
  }
}
Rn.create = Ia.create;
Rn.toCanvas = ja.bind(null, xl.render);
Rn.toDataURL = ja.bind(null, xl.renderToDataURL);
Rn.toString = ja.bind(null, function(e, t, n) {
  return Gf.render(e, n);
});
function Yf({ presentation: e }) {
  const [t, n] = C(""), r = e.kind === "qr" ? e.url : "";
  return z(() => {
    let a = !1;
    if (n(""), !!r)
      return Rn.toDataURL(r, { margin: 1, width: 240, errorCorrectionLevel: "M" }).then((o) => {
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
function wo({
  gate: e,
  currencyExponent: t = 2,
  busy: n = !1,
  onSelectFunding: r,
  onRenew: a,
  onByok: o,
  surface: i = "browser"
}) {
  const l = Au(e, t), [c, d] = C(""), m = Tu({
    outcome: e.phase === "login_required" ? "login_required" : "chat",
    loginUrl: e.loginUrl,
    surface: i
  });
  if (!l.visible && e.phase !== "denied" && e.phase !== "login_required") return null;
  const h = e.decision && e.decision.mode === "caller_required" ? e.decision.options.ownerResale : null;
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
    l.showResale && h ? /* @__PURE__ */ u("label", { className: "nexus-funding-quick__pass", children: [
      "Pass amount (",
      h.minPassMinor,
      h.maxPassMinor != null ? `–${h.maxPassMinor}` : "",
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
    /* @__PURE__ */ s(Yf, { presentation: m })
  ] });
}
function oa(e) {
  return e && typeof e == "object" ? e : null;
}
function Jf(e, t) {
  if (Array.isArray(e)) return e;
  const n = oa(e);
  if (!n) return [];
  for (const a of t)
    if (Array.isArray(n[a])) return n[a];
  const r = oa(n.data) || oa(n.responseObject);
  if (!r) return [];
  for (const a of t)
    if (Array.isArray(r[a])) return r[a];
  return [];
}
function Xf(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function Qf(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function Je(e, t) {
  for (const n of t) {
    const r = e[n];
    if (typeof r == "string" && r.trim()) return r.trim();
  }
  return "";
}
function Zf(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const Py = Mu, em = Pu;
function Il(e) {
  return Li(e);
}
function tm(e, t) {
  const n = Je(e, [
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
function Cl(e, t) {
  const n = Je(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = Xf(e), a = Il(e), o = Je(e, ["parentConversationId"]) || null, i = Je(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: Ru(e.ownerAttribution),
    orgId: Je(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: Je(e, ["roomId"]) || null,
    contactId: Je(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: Je(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: Je(e, ["agentId"]) || null,
    title: a,
    summary: tm(e, a),
    messageCount: ia(e, ["messageCount"]),
    avatarUrl: hm(e),
    avatarName: Je(e, ["agentName"]) || em(e) || a,
    agentName: Je(e, ["agentName"]) || null,
    kind: r,
    scope: Je(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: Zf(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: ia(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: ia(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: o,
    conversationRole: i === "primary" || i === "subagent" || i === "agent_run" || i === "notifications" ? i : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: nm(e.assetPresence),
    lastModelId: Je(e, ["lastModelId"]) || null,
    lastPreferredHostingType: Je(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: Je(e, ["lastReasoningEffort"]) || null
  };
}
function ia(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function nm(e) {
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
function rm(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function am(e) {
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
function sm(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function yn(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function om(e, t, n = {}) {
  return t.filter(
    (a) => yn(a) && a.parentConversationId === e.conversationId
  ).filter((a) => a.streaming || a.id === n.activeRowId ? !0 : n.parentFocused ? !1 : a.unreadCount > 0).sort((a, o) => Number(o.streaming) - Number(a.streaming) || o.updatedAt - a.updatedAt);
}
function im(e) {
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
function lm(e, t = {}) {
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
function Ca(e, t) {
  return Eu({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function cm(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function um(e, t) {
  const n = t == null ? void 0 : t[e.key];
  return n === "expired" || n === "error" ? n : e.expired ? "expired" : e.status === "error" ? "error" : e.status === "expired" ? "expired" : "ok";
}
function kl(e) {
  return e === "expired" || e === "error";
}
function Nl(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => [r.virtualEmployeeId, r.agentId, r.contactId].map((o) => (o || "").trim()).filter(Boolean).includes(n)) : [];
}
function dm(e, t) {
  const n = [e.contactId, e.virtualEmployeeId, e.agentId].map((r) => (r || "").trim()).filter(Boolean);
  for (const r of n) {
    const a = t(r), o = a != null && a.id ? String(a.id).trim() : "";
    if (o) return o;
  }
  return n[0];
}
function la(e, t) {
  const n = e[t];
  return n && typeof n == "object" && !Array.isArray(n) ? n : null;
}
function hm(e) {
  const t = Je(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = la(e, "agent") || la(e, "virtualEmployee") || la(e, "contact");
  return n && Je(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
}
function wl(e, t) {
  return e.map((n) => {
    const r = t.find((l) => {
      const c = [l.id, l.virtualEmployeeId, l.agentId].map((m) => (m || "").trim()).filter(Boolean);
      return [n.contactId, n.virtualEmployeeId, n.agentId].map((m) => (m || "").trim()).filter(Boolean).some((m) => c.includes(m));
    }), a = typeof (r == null ? void 0 : r.avatarUrl) == "string" ? r.avatarUrl.trim() : "", o = typeof n.avatarUrl == "string" ? n.avatarUrl.trim() : "", i = a || o || null;
    return i === n.avatarUrl ? n : { ...n, avatarUrl: i };
  });
}
function Sl(e) {
  return [...e].sort((t, n) => n.updatedAt - t.updatedAt || t.title.localeCompare(n.title));
}
const fm = "__single__";
function mm(e, t = [], n = {}) {
  const r = [];
  for (const a of e) {
    const o = Cl(a, {
      key: fm,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    o && r.push(o);
  }
  return Sl(wl(r, t));
}
function pm({ contact: e, chat: t, client: n, onClose: r }) {
  var m, h, v;
  const [a, o] = C([]), [i, l] = C(!1);
  if (z(() => {
    e && (async () => {
      try {
        if (typeof t.history == "function") {
          const A = await t.history(e, { includeArchived: !0 });
          o(
            A.map((b) => ({
              conversationId: b.conversationId,
              displayTitle: b.displayTitle,
              title: b.title,
              agentName: b.agentName,
              lastActivityAt: b.lastActivityAt,
              status: b.status
            }))
          );
          return;
        }
        if (!n) return;
        const I = await n.send("anx.communicate.conversations.list", {
          contactId: e.id,
          limit: 20
        }), g = I && typeof I == "object" && "data" in I ? I.data : I, p = Array.isArray(g == null ? void 0 : g.items) ? g.items : Array.isArray(g == null ? void 0 : g.conversations) ? g.conversations : [];
        o(p);
      } catch {
        o([]);
      }
    })();
  }, [t, n, e]), !e) return null;
  const c = ((m = a.find((I) => String(I.status || "active").toLowerCase() !== "archived")) == null ? void 0 : m.conversationId) || ((h = a[0]) == null ? void 0 : h.conversationId), d = ((v = t.getState().panels[t.getState().activePanelIndex]) == null ? void 0 : v.conversationId) || t.getState().conversationId;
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
              n ? Fi(n, t, I.conversationId).then(r) : t.listMessages(I.conversationId).then((g) => {
                t.rehydrateTurns(
                  g.map((p) => ({
                    id: p.id,
                    role: String(p.role || "assistant"),
                    content: String(p.content ?? p.text ?? "")
                  })),
                  { conversationId: I.conversationId, detachStream: !0 }
                ), r();
              });
            },
            children: [
              "Open ",
              Il(I),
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
function gr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Al(e) {
  if (!e) return null;
  const t = e.embodiment;
  if (gr(t)) return t;
  if (t === null) return null;
  const n = e.settings;
  return gr(n) && gr(n.embodiment) ? n.embodiment : null;
}
function gm(e) {
  if (gr(e))
    return typeof e.lipSyncEnabled == "boolean" ? e.lipSyncEnabled : void 0;
}
function Tl(e, t = "owner") {
  const n = e == null ? void 0 : e.embodimentFace;
  return n === "public" || n === "owner" ? n : t;
}
function Ml(e, t, n = {}) {
  if (!e || !t || !t.trim()) return !1;
  const r = n.enabled !== !1;
  return e.playEmbodimentInlineTags ? (e.playEmbodimentInlineTags(t, { enabled: r, source: "chat", face: n.face }), !0) : e.playInlineTags ? (e.playInlineTags(t, { enabled: r, source: "chat" }), !0) : !1;
}
function So(e, t, n = {}) {
  return e != null && e.playEmbodimentRoutine ? (e.playEmbodimentRoutine(t, { source: "session", face: n.face }), !0) : !1;
}
function Ao(e, t) {
  if (!(e != null && e.setMood)) return !1;
  const n = typeof t == "string" ? t.trim() : "";
  return n ? (e.setMood(n, "agent", "emotion"), !0) : !1;
}
function ym(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, a = t.now ?? (() => Date.now());
  let o = null, i, l = null, c = Number.NEGATIVE_INFINITY;
  const d = (m) => {
    Ao(e, m), o = m;
  };
  return (m) => {
    var g, p, A;
    if (!e || !m) return;
    const h = typeof m.presenceMood == "string" ? m.presenceMood.trim() : "";
    h && h !== o && d(h);
    const v = m.lastReactionBeat;
    v != null && v.cue && (l == null || v.seq > l) && (Ml(e, v.cue, { face: n, enabled: !0 }), l = v.seq, v.mood && v.mood !== o && d(v.mood), (g = t.onBeatPlayed) == null || g.call(t, v.seq));
    const I = m.phase;
    if (I !== i) {
      if (I === "listening") {
        const b = a();
        b - c >= r && (c = b, (p = e.playEmbodimentRoutine) == null || p.call(e, "onListen", { source: "companion", face: n }));
      } else if (I === "thinking")
        (A = e.playEmbodimentRoutine) == null || A.call(e, "onThink", { source: "companion", face: n });
      else if (i === "thinking" || i === "speaking") {
        const b = h || (m.defaultMood ?? "");
        b && (Ao(e, b), o = b);
      }
      i = I;
    }
  };
}
function bm(e, t) {
  const n = [];
  return e.forEach((r, a) => {
    if (r.role !== "assistant") return;
    const o = typeof r.text == "string" ? r.text : "";
    if (!o.trim()) return;
    const i = r.id != null ? String(r.id) : `idx:${a}:${o.length}`;
    t.has(i) || (t.add(i), n.push({ key: i, text: o }));
  }), n;
}
const El = "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm";
function vm(e, t) {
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
  }, r = Al(e);
  return {
    vrmUrl: n.vrmUrl || El,
    gestureManifestUrl: n.gestureManifestUrl || void 0,
    mood: n.mood || "neutral",
    clothes: n.clothes,
    lipSyncEnabled: n.lipSyncEnabled !== !1,
    embodiment: r ?? n.embodiment ?? null,
    validationStatus: n.validationStatus ?? e.vrmValidationStatus ?? null
  };
}
function _m({
  presence: e,
  playbackStream: t,
  audioContext: n,
  className: r,
  style: a,
  sceneMode: o = !1,
  onHostReady: i
}) {
  var _;
  const [l, c] = C(null), [d, m] = C(null), [h, v] = C(null), I = i, g = se(
    (x) => {
      v(x), I == null || I(x);
    },
    [I]
  );
  if (z(() => {
    let x = !1;
    return import(
      /* webpackChunkName: "nexus-character-react" */
      "@nexus/character-react"
    ).then((k) => {
      x || c(k);
    }).catch((k) => {
      x || m(k instanceof Error ? k.message : "Failed to load avatar module");
    }), () => {
      x = !0;
    };
  }, []), z(() => {
    var S;
    if (!h) return;
    if (!(gm(Al(e)) === !1 ? !1 : ((S = e == null ? void 0 : e.settings) == null ? void 0 : S.lip_sync_enabled) !== !1) || !t) {
      h.stopLipSync();
      return;
    }
    (async () => {
      var U;
      try {
        n && await ((U = h.ensureLipSync) == null ? void 0 : U.call(h, n)), await h.speakWithLipSync(t, n || void 0);
      } catch {
      }
    })();
  }, [h, t, n, (_ = e == null ? void 0 : e.settings) == null ? void 0 : _.lip_sync_enabled]), d)
    return /* @__PURE__ */ u("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: [
      "Avatar unavailable: ",
      d
    ] });
  if (!l)
    return /* @__PURE__ */ s("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: "Loading 3D avatar…" });
  const p = vm(
    e,
    l.presenceToCompanionProps
  ), A = {
    width: "100%",
    height: "100%",
    minHeight: 220,
    ...a
  }, b = l.CompanionSceneCanvas;
  if (o && b)
    return /* @__PURE__ */ s(
      b,
      {
        presence: e,
        className: r,
        style: A,
        onHostReady: g
      }
    );
  const y = l.CompanionCanvas;
  return /* @__PURE__ */ s(
    y,
    {
      vrmUrl: (p == null ? void 0 : p.vrmUrl) ?? El,
      gestureManifestUrl: p == null ? void 0 : p.gestureManifestUrl,
      mood: (p == null ? void 0 : p.mood) ?? "neutral",
      clothes: p == null ? void 0 : p.clothes,
      lipSyncEnabled: (p == null ? void 0 : p.lipSyncEnabled) !== !1,
      embodiment: (p == null ? void 0 : p.embodiment) ?? null,
      embodimentFace: Tl(e),
      validationStatus: (p == null ? void 0 : p.validationStatus) ?? null,
      className: r,
      style: A,
      onHostReady: g
    }
  );
}
const xm = "The wake word only opens a voice session. It never signs you in and never approves anything.", To = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function Im(e) {
  var i, l;
  if (!e)
    return {
      state: "off",
      label: To.off,
      detail: "",
      live: !1,
      pulse: !1,
      canToggle: !1,
      unavailable: !1
    };
  const t = e.state, n = t === "unavailable", r = t === "wake_listening" && e.listening && e.micActive, a = ((i = e.phrase) == null ? void 0 : i.trim()) || "", o = ((l = e.message) == null ? void 0 : l.trim()) || (n ? "Wake-word detection is not available on this device." : t === "wake_listening" && a ? `Say “${a}” to start a call.` : t === "suspended" ? "Wake is paused while the surface is closed or the device is locked." : t === "active" ? "Wake is paused during the call." : "");
  return {
    state: t,
    label: To[t],
    detail: o,
    live: r,
    pulse: r || t === "opening",
    canToggle: !n,
    unavailable: n
  };
}
function Cm(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function km(e) {
  return !!e && e.state !== "unavailable";
}
function Nm(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function wm({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: a
}) {
  const [o, i] = C(!1), [l, c] = C(!1), d = Im(e);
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
            onClick: () => i((h) => !h),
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
              /* @__PURE__ */ s("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: Cm(e).map((h) => /* @__PURE__ */ u("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: h.label }),
                /* @__PURE__ */ s("span", { children: h.value })
              ] }, h.label)) }),
              d.detail ? /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: d.detail }) : null,
              /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: xm }),
              km(e) ? /* @__PURE__ */ s(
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
const Sm = Ea("nexus-chat-react");
function Am({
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
  autoSpeak: h = !0,
  ttsEnabled: v = !0,
  idleTimeoutMs: I,
  chunkingConfig: g,
  vrmEnabled: p = !0,
  mirrorPlayback: A = !1,
  voiceInterruptPolicy: b = "skip_current",
  presence: y,
  onPlaybackStream: _,
  onVoiceActive: x,
  view: k,
  onView: S,
  onVoiceState: U,
  onSpeakState: O,
  conversationId: P,
  autoStart: w,
  sceneMode: E = !1,
  onAvatarHost: R,
  splitAxis: $ = "vertical",
  initialLayout: B = "split",
  hideWakeIndicator: T = !1,
  captureEnabled: D = !0
}) {
  const G = wr(P ?? null), K = P ? G.autoVoice : d, pe = se(() => {
    if (P) {
      Tt.setAutoVoice(P, !K);
      return;
    }
    m == null || m();
  }, [P, K, m]), J = fe(
    () => Lu({ layout: B, splitRatio: 0.45 }),
    [B]
  ), [ce, W] = C(J.get()), [ne, oe] = C(
    B === "transcript" ? "transcript" : "avatar"
  ), ue = V(!1), [X, Ne] = C(() => e.getVoiceSurface()), [xe, Q] = C(null), [we, Ce] = C(null);
  z(() => J.subscribe(W), [J]), z(
    () => e.subscribe(() => {
      Ne(e.getVoiceSurface());
    }),
    [e]
  );
  const [Oe, st] = C(null);
  z(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const F = e.subscribeWakeState(st);
    return st(e.getWakeState()), F;
  }, [e]), z(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), z(() => {
    const F = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(F);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const Re = y || (t ? Sm.get(t.id) || Uu(t) : null);
  z(() => {
    if (typeof e.configureWake != "function") return;
    const F = Nm(Re);
    e.configureWake(F ?? null);
  }, [e, Re == null ? void 0 : Re.wakeWord]);
  const Vt = V(null), Kt = V(/* @__PURE__ */ new Set()), [Et, It] = C(0), Ze = Tl(Re), We = V(
    null
  ), Ct = se(
    (F) => {
      Vt.current = F, We.current = F ? ym(F, { face: Ze }) : null, It((ae) => ae + 1), R == null || R(F);
    },
    [R, Ze]
  );
  z(() => {
    const F = Vt.current;
    if (!F) return;
    const ae = bm(n, Kt.current);
    for (const be of ae)
      Ml(F, be.text, { face: Ze, profile: Re == null ? void 0 : Re.embodiment });
  }, [n, Et, Ze, Re == null ? void 0 : Re.embodiment]);
  const Bt = Dd(e);
  z(() => {
    var F;
    (F = We.current) == null || F.call(We, Bt);
  }, [Bt, Et]), z(() => {
    var F;
    (F = e.setCompanionDefaultMood) == null || F.call(e, (Re == null ? void 0 : Re.defaultMood) ?? null);
  }, [e, Re == null ? void 0 : Re.defaultMood]);
  const gt = V(!1);
  z(() => {
    const F = Vt.current;
    if (!F) return;
    const ae = X.status === "live" || X.status === "connecting";
    ae && !gt.current ? So(F, "greeting", { face: Ze }) : !ae && gt.current && So(F, "farewell", { face: Ze }), gt.current = ae;
  }, [X.status, Et, Ze]);
  const ge = se(
    (F, ae) => {
      Q(F), Ce(ae.audioContext ?? null), _ == null || _(F, ae);
    },
    [_]
  ), nn = V(ge);
  nn.current = ge;
  const kt = V("");
  kt.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", z(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((F, ae) => {
        ge(F, {
          agentId: ae.agentId,
          conversationId: ae.conversationId,
          source: "webrtc"
        });
      });
  }, [e, ge]);
  const [ot, Ke] = C(null), [Me, Le] = C({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [me, Xe] = C(!1), [Gt, H] = C(null), re = V(null), it = V(null), Yt = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  z(() => {
    const F = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      it.current = null;
      return;
    }
    const ae = e.createSpeakTurn({
      agentId: F,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (Ae, nt) => {
        ge(Ae, {
          agentId: F,
          conversationId: e.getState().conversationId,
          audioContext: nt,
          source: "tts"
        });
      }
    });
    it.current = ae;
    const be = ae.subscribe(Le);
    return () => {
      be(), ae.dispose(), it.current === ae && (it.current = null);
    };
  }, [e, Yt, ge]);
  const ye = Me.phase === "processing" || Me.phase === "playing";
  z(() => {
    Me.phase === "playing" || Me.phase === "processing" || re.current !== null && (re.current = null, H(null));
  }, [Me.phase]);
  const Ue = V({
    agentId: null,
    ve: null
  });
  Ue.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const Nt = V(b);
  Nt.current = b;
  const le = al({
    conversationId: P ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (F) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const ae = Ue.current;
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
        onPlaybackStream: (be, Ae) => {
          const nt = kt.current;
          nt && F && F !== nt || nn.current(be, {
            agentId: F ?? nt,
            conversationId: e.getState().conversationId,
            audioContext: Ae,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => Nt.current,
    turns: n,
    streaming: !!r,
    autoVoice: K,
    enabled: h,
    idleTimeoutMs: I,
    chunkingConfig: g
  }), q = V(null);
  z(() => {
    const F = [...n].reverse().find((be) => be.role === "user"), ae = F ? rl({ ...F, role: "user" }) : null;
    if (ae && ae !== q.current) {
      const be = q.current !== null;
      q.current = ae, be && le.interrupt();
    }
  }, [n, le]);
  const yt = se(async () => {
    var be;
    if (!D) {
      Ke("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      Ke("Open an agent conversation before starting a call.");
      return;
    }
    Ke(null);
    const F = t.agentId || t.id, ae = e.getState().conversationId;
    x == null || x(!0), J.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: F,
        conversationId: ae,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const Ae = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      Ae && ge(Ae, { agentId: F, conversationId: ae, source: "webrtc" });
    } catch {
      Ke("The call could not start. Speaking the last reply instead."), x == null || x(!1), J.set({ active: !1 });
      const Ae = [...n].reverse().find((Be) => {
        var Fe;
        return Be.role === "assistant" && ((Fe = Be.text) == null ? void 0 : Fe.trim());
      }), nt = ((be = Ae == null ? void 0 : Ae.text) == null ? void 0 : be.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: F,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Fe, mt) => {
          ge(Fe, {
            agentId: F,
            conversationId: ae,
            audioContext: mt,
            source: "tts"
          }), x == null || x(!!Fe), J.set({ active: !!Fe });
        }
      }).speak(nt) : o && $u({
        client: o,
        agentId: F,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Fe, mt) => {
          ge(Fe, {
            agentId: F,
            conversationId: ae,
            audioContext: mt,
            source: "tts"
          });
        }
      }).speak(nt);
    }
  }, [e, o, t, ge, x, n, J, D]), ft = V(!1);
  z(() => {
    !w || ft.current || D && (ft.current = !0, yt());
  }, [w, yt, D]), z(() => {
    if (D) return;
    const F = X.callSid;
    if (!F) return;
    const ae = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    ae && e.endCall({ agentId: ae, callSid: F });
  }, [D, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, X.callSid]), z(() => {
    const F = (ae) => {
      const be = ae.data;
      if (!(!be || be.type !== "voiceCommand") && (be.action === "mute" && e.toggleMute(), be.action === "expand" && (S == null || S("transcript")), be.action === "hangup")) {
        const Ae = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        X.callSid && e.endCall({ agentId: Ae, callSid: X.callSid }), x == null || x(!1), S == null || S("background");
      }
    };
    return window.addEventListener("message", F), () => window.removeEventListener("message", F);
  }, [e, t, S, x, X.callSid]);
  const ct = V(U);
  ct.current = U;
  const bt = V(x);
  bt.current = x;
  const wt = V(null);
  z(() => {
    var Be, Fe;
    const F = X.status === "live" || X.status === "connecting", ae = ot || X.errorMessage || null, be = !!X.muted, Ae = `${F}|${be}|${X.status}|${ae ?? ""}`;
    Ae !== wt.current && (wt.current = Ae, (Be = ct.current) == null || Be.call(ct, { active: F, muted: be, status: X.status, errorMessage: ae }), (Fe = bt.current) == null || Fe.call(bt, F)), J.get().active !== F && J.set({ active: F });
  }, [ot, X.errorMessage, X.muted, X.status, J]);
  const vt = V(O);
  vt.current = O;
  const St = V(null), L = Me.phase === "playing" || Me.phase === "processing", Y = L || le.speaking, Z = L ? Me.text : le.speakingText, he = L ? Gt : le.speakingTurnId, ve = L ? Me.phase : le.speaking ? "playing" : "idle";
  z(() => {
    if (!A || !P || Y) return;
    const F = G.audioUrl;
    if (!F) return;
    let ae = !1, be = null, Ae = null;
    return (async () => {
      try {
        const nt = globalThis, Be = nt.AudioContext ?? nt.webkitAudioContext;
        if (!Be) return;
        Ae = new Be(), be = new Audio(F), be.muted = !0;
        const Fe = Ae.createMediaElementSource(be), mt = Ae.createMediaStreamDestination();
        if (Fe.connect(mt), Fe.connect(Ae.destination), await be.play(), ae) return;
        Q(mt.stream), Ce(Ae);
      } catch {
      }
    })(), () => {
      ae = !0;
      try {
        be == null || be.pause();
      } catch {
      }
      try {
        Ae == null || Ae.close();
      } catch {
      }
      Q(null), Ce(null);
    };
  }, [A, P, Y, G.audioUrl]), z(() => {
    var ae;
    const F = `${Y}|${ve}|${Z ?? ""}|${he ?? ""}`;
    F !== St.current && (St.current = F, (ae = vt.current) == null || ae.call(vt, {
      speaking: Y,
      text: Z,
      turnId: he,
      phase: ve
    }), P && (L && he ? Tt.speakingStart(P, he, Me.text ?? "", {
      agentId: kt.current || null,
      source: "manual"
    }) : L || Tt.speakingEnd(P, { source: "manual" })));
  }, [Y, ve, Z, he, P, L, Me.text]), z(() => P ? Tt.subscribe((ae) => {
    var be;
    ae.type !== "cancel-speech" || ae.conversationId !== P || (be = it.current) == null || be.cancel();
  }) : void 0, [P]), z(() => {
    const F = (be) => {
      if (!ue.current) return;
      const Ae = $ === "horizontal" ? Math.min(75, Math.max(25, be.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, be.clientY / window.innerHeight * 100));
      J.set({ splitRatio: Ae / 100, layout: "split" });
    }, ae = () => {
      ue.current = !1;
    };
    return window.addEventListener("mousemove", F), window.addEventListener("mouseup", ae), () => {
      window.removeEventListener("mousemove", F), window.removeEventListener("mouseup", ae);
    };
  }, [J, $]);
  const Se = (F) => J.set({ layout: F }), Qe = k ?? ne, $e = (F) => {
    oe(F), S == null || S(F), F === "transcript" ? Se("transcript") : F === "avatar" ? Se("avatar") : S || Se("avatar");
  }, ze = ce.layout === "avatar" || ce.layout === "split", et = /* @__PURE__ */ s("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: i || (p && ze ? /* @__PURE__ */ s(
    _m,
    {
      presence: Re,
      playbackStream: xe,
      audioContext: we,
      sceneMode: E,
      onHostReady: Ct
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ s(
    $t,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), tt = X.status === "live" || X.status === "paused" || X.status === "connecting", Ve = [...n].reverse().find((F) => {
    var ae;
    return F.role === "assistant" && ((ae = F.text) == null ? void 0 : ae.trim());
  }), Ln = typeof e.createSpeakTurn == "function", Un = !!(Ve != null && Ve.text) && Ln, rn = Me.phase === "needs_setup" ? {
    message: Me.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : Me.phase === "error" ? { message: Me.errorMessage || "Voice playback failed.", cta: null } : null, bn = /* @__PURE__ */ s(
    "div",
    {
      className: `nexus-chat__voice-status${rn ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: rn ? /* @__PURE__ */ u(xt, { children: [
        /* @__PURE__ */ s("span", { children: rn.message }),
        rn.cta === "setup" ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__icon-btn nexus-chat__icon-btn--label",
            style: { marginLeft: 8 },
            onClick: () => c == null ? void 0 : c(),
            children: "Set up voice"
          }
        ) : null
      ] }) : ot || X.errorMessage || `Status: ${X.status}`
    }
  ), Rt = /* @__PURE__ */ u("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !T && Oe ? /* @__PURE__ */ s(
      wm,
      {
        snapshot: Oe,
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
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Qe === F ? " is-on" : ""}`,
        "aria-pressed": Qe === F,
        title: ae,
        onClick: () => $e(F),
        children: ae
      },
      F
    )),
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: X.status === "live" || X.status === "connecting",
        title: D ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void yt(),
        children: [
          /* @__PURE__ */ s(Qi, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: X.status === "live" ? "Connected" : X.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    v ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${Me.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !Un && !ye,
        "aria-pressed": Me.phase === "playing",
        title: ye ? "Stop speaking" : Me.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const F = it.current;
          if (ye) {
            F == null || F.cancel(), Ke(null);
            return;
          }
          if (!(Ve != null && Ve.text) || !F) {
            Ke(
              Ln ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          Ke(null), re.current = Ve.id, H(Ve.id), F.speak(Ve.text);
        },
        children: [
          /* @__PURE__ */ s(ba, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: Me.phase === "playing" ? "Stop" : Me.phase === "processing" ? "Preparing…" : Me.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    v ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${K ? " is-on" : ""}${le.speaking ? " is-speaking" : ""}${K && le.standby ? " is-standby" : ""}`,
        "aria-pressed": K,
        title: K ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          K && le.cancel(), pe();
        },
        children: [
          /* @__PURE__ */ s(ba, {}),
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
        onClick: () => Xe(!0),
        children: /* @__PURE__ */ s(Zi, {})
      }
    ) : null,
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${X.muted ? " is-on" : ""}`,
        "aria-disabled": !tt,
        "aria-pressed": !!X.muted,
        title: X.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!tt) {
            Ke("No live call to mute.");
            return;
          }
          Ke(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ s(Xi, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: X.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${X.paused ? " is-on" : ""}`,
        "aria-disabled": !tt,
        "aria-pressed": !!X.paused,
        title: X.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!tt) {
            Ke("No live call to pause.");
            return;
          }
          Ke(null), e.pauseOrResumeCall();
        },
        children: X.paused ? "Resume" : "Pause"
      }
    ),
    X.callSid ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
        title: "End call",
        onClick: () => void e.endCall({ agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", callSid: X.callSid }),
        children: "End"
      }
    ) : null,
    /* @__PURE__ */ s(
      sl,
      {
        open: me,
        onClose: () => Xe(!1),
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
        X.status
      ] }),
      ze ? /* @__PURE__ */ s("div", { style: { width: "100%", height: 160 }, children: et }) : null,
      Rt
    ] });
  const an = Z ?? G.text, vn = (Y || G.speaking) && an ? /* @__PURE__ */ s("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: an }) : null, Pt = {
    speakingTurnId: he,
    autoVoice: K,
    onCancelSpeak: () => {
      var F;
      (F = it.current) == null || F.cancel(), le.cancel();
    },
    onToggleAutoVoice: pe,
    onOpenVoiceSettings: c
  };
  if (ce.layout === "avatar")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      et,
      vn,
      Rt,
      bn
    ] }) });
  if (ce.layout === "transcript")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", children: [
      Rt,
      /* @__PURE__ */ s(vr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...Pt })
    ] }) });
  const $r = Math.round(ce.splitRatio * 100);
  return /* @__PURE__ */ u(
    "div",
    {
      className: `nexus-chat__voice${$ === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${$r}%` },
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          et,
          vn,
          Rt,
          bn
        ] }),
        /* @__PURE__ */ s(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              ue.current = !0;
            },
            "aria-hidden": !0
          }
        ),
        /* @__PURE__ */ s("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ s(vr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...Pt }) })
      ]
    }
  );
}
function Tm({ chat: e }) {
  var y;
  const [t, n] = C([]), [r, a] = C(null), [o, i] = C(""), [l, c] = C(""), [d, m] = C(""), [h, v] = C(""), [I, g] = C(null), p = se(async () => {
    const _ = await e.listRooms();
    n(_);
  }, [e]);
  z(() => {
    p();
  }, [p]);
  const A = async () => {
    const { roomId: _ } = await e.createRoom({
      title: o.trim() || "New room",
      type: "group"
    });
    i(""), await p();
    const x = await e.getRoom(_);
    a(x);
  }, b = async (_) => {
    const x = await e.getRoom(_.id);
    a(x), await e.streamInit({ roomId: _.id });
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
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: () => void A(), children: "Create" })
    ] }),
    t.map((_) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__contact",
        onClick: () => void b(_),
        children: /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: Li(_) }),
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
            value: h,
            onChange: (_) => v(_.target.value)
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const _ = h.trim();
              _ && e.sendMessage(_, { roomId: r.id }).then((x) => {
                x.ok ? (v(""), g(null)) : g(x.message || "Send failed");
              }).catch((x) => {
                g(x instanceof Error ? x.message : "Send failed");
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
function Mm(e) {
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
function Mo({ chat: e, turns: t }) {
  const n = Mm(t), [r, a] = C(null);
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
const Em = {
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
function Eo(e) {
  return Em[String(e || "").toLowerCase()] ?? 30;
}
function Rm(e) {
  if (!e.length) return "idle";
  let t = e[0], n = Eo(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const a = e[r], o = Eo(a.status);
    o > n && (t = a, n = o);
  }
  return t.status || "running";
}
function Pm(e, t) {
  const n = Bu(e), r = Du(n, t);
  if (!r.length) return null;
  const a = Rm(r);
  return {
    count: r.length,
    worstStatus: a,
    runs: r,
    hasError: r.some((o) => !!o.error) || ["error", "failed", "timeout"].includes(String(a).toLowerCase())
  };
}
function Lm(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const a = e.runs[0], o = (r = a == null ? void 0 : a.name) == null ? void 0 : r.trim();
    if (o) return `${o} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const Um = "#1a1d27", Rl = "#e8eaef", $m = "#2a2f3d", Bm = 2e3, Dm = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function Om(e, t) {
  return e === !0 && t > 0;
}
function Fm(e, t) {
  const n = String(e.status || "").toLowerCase(), r = Ou(n), a = n === "paused", o = n === "awaiting_approval", i = t.hasClient && !!(e.runId && String(e.runId).trim()), l = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: i && r && !a && !o,
    resume: i && a,
    cancel: i && r,
    openChat: l || i,
    steer: i && r
  };
}
function jm(e, t = Bm) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function yr(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function ca(e) {
  return `rgb(${yr(e.r)}, ${yr(e.g)}, ${yr(e.b)})`;
}
function qt(e) {
  return Number.parseInt(e, 16);
}
function hr(e) {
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
function qm(e) {
  const t = (n) => {
    const r = yr(n) / 255;
    return r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * t(e.r) + 0.7152 * t(e.g) + 0.0722 * t(e.b);
}
function Ro(e, t) {
  const n = e.a + t.a * (1 - e.a);
  if (n <= 0) return { r: t.r, g: t.g, b: t.b, a: 1 };
  const r = (a, o) => (a * e.a + o * t.a * (1 - e.a)) / n;
  return { r: r(e.r, t.r), g: r(e.g, t.g), b: r(e.b, t.b), a: 1 };
}
function Hm(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function Wm(e) {
  return qm(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function zm(e) {
  const t = hr(e.text) ?? hr(Rl), n = hr(e.surface), r = hr(e.border), a = n && n.a >= 0.92 ? { ...n, a: 1 } : Wm(t), o = n ? Ro(n, a) : a, i = r && r.a >= 0.2 ? Ro(r, o) : Hm({ ...t }, o, 0.35);
  return {
    backgroundColor: ca(o),
    color: ca({ ...t }),
    borderColor: ca(i)
  };
}
function Vm(e) {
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
    surface: (a == null ? void 0 : a.backgroundColor) || Um,
    text: (a == null ? void 0 : a.color) || Rl,
    border: (a == null ? void 0 : a.borderTopColor) || $m
  };
  return n.remove(), o;
}
function Km({
  run: e,
  busy: t,
  controls: n,
  onPause: r,
  onResume: a,
  onCancel: o,
  onOpen: i,
  onSteer: l
}) {
  var I, g, p;
  const [c, d] = C("steer"), [m, h] = C(""), v = m.trim().length > 0 && !t;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: ((I = e.name) == null ? void 0 : I.trim()) || e.mission }),
      (g = e.name) != null && g.trim() && ((p = e.description) != null && p.trim()) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.description }) : null,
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
        onSubmit: (A) => {
          A.preventDefault(), v && l(m, c).then((b) => {
            b && h("");
          });
        },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: Dm.map((A) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: `nexus-chat__btn${c === A.value ? " nexus-chat__btn--primary" : ""}`,
              "aria-pressed": c === A.value,
              title: A.hint,
              disabled: t,
              onClick: () => d(A.value),
              children: A.label
            },
            A.value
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
                onChange: (A) => h(A.target.value)
              }
            ),
            /* @__PURE__ */ s("button", { type: "submit", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: !v, children: "Send" })
          ] })
        ]
      }
    ) : null
  ] });
}
function ua(e) {
  return e instanceof Error ? e.message : String(e);
}
function Po({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, a] = C(!1), [o, i] = C(null), [l, c] = C(null), d = V(null), m = V(null), h = Uc(), v = Pm(n), I = (v == null ? void 0 : v.runs.length) ?? 0, g = Om(r, I);
  if (Ei(() => {
    const y = m.current, _ = d.current;
    if (!g || !y || !_) return;
    const x = zm(Vm(_));
    y.style.backgroundColor = x.backgroundColor, y.style.backgroundImage = "none", y.style.color = x.color, y.style.borderColor = x.borderColor;
  }, [g, I]), z(() => {
    if (!g) return;
    const y = (x) => {
      x.key === "Escape" && a(!1);
    }, _ = (x) => {
      const k = d.current;
      !k || k.contains(x.target) || a(!1);
    };
    return document.addEventListener("keydown", y), document.addEventListener("pointerdown", _), () => {
      document.removeEventListener("keydown", y), document.removeEventListener("pointerdown", _);
    };
  }, [g]), !v)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const p = async (y, _) => {
    if (!(!t || !_.runId)) {
      c(_.id), i(null);
      try {
        await y(t, { runId: _.runId, workloadId: _.runId });
      } catch (x) {
        i(ua(x));
      } finally {
        c(null);
      }
    }
  }, A = async (y) => {
    c(y.id), i(null);
    try {
      let _ = y.linkedConversationId || null;
      if (!_ && t && y.runId && (_ = (await ju(t, { runId: y.runId, workloadId: y.runId })).linkedConversationId || null), !_) {
        i("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await Fi(t, e, _);
      else {
        const x = await e.listMessages(_);
        e.rehydrateTurns(
          x.map((k) => ({
            id: k.id,
            role: String(k.role || "assistant"),
            content: String(k.content ?? k.text ?? "")
          })),
          { conversationId: _, detachStream: !0 }
        );
      }
      a(!1);
    } catch (_) {
      i(ua(_));
    } finally {
      c(null);
    }
  }, b = async (y, _, x) => {
    if (!t || !y.runId) return !1;
    const k = jm(_);
    if (!k.ok)
      return i(k.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(y.id), i(null);
    try {
      return await Fu(t, {
        runId: y.runId,
        workloadId: y.runId,
        text: k.text,
        delivery: x
      }), !0;
    } catch (S) {
      return i(ua(S)), !1;
    } finally {
      c(null);
    }
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      className: `nexus-chat__subagents${g ? " nexus-chat__subagents--open" : ""}`,
      "data-nexus-surface": "subagents",
      "data-open": g ? "true" : "false",
      role: "region",
      "aria-label": "Sub-agents",
      children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: `nexus-chat__chip nexus-chat__chip--clickable${v.hasError ? " nexus-chat__chip--warn" : ""}`,
            "aria-expanded": g,
            "aria-controls": h,
            onClick: (y) => {
              y.preventDefault(), y.stopPropagation(), a((_) => !_);
            },
            children: Lm(v)
          }
        ),
        g ? /* @__PURE__ */ u(
          "div",
          {
            ref: m,
            id: h,
            className: "nexus-chat__subagents-overlay",
            role: "dialog",
            "aria-label": "Sub-agent details",
            children: [
              v.runs.map((y) => {
                const _ = Fm(y, { hasClient: !!t });
                return /* @__PURE__ */ s(
                  Km,
                  {
                    run: y,
                    busy: l === y.id,
                    controls: _,
                    onPause: () => void p(Wu, y),
                    onResume: () => void p(Hu, y),
                    onCancel: () => void p(qu, y),
                    onOpen: () => void A(y),
                    onSteer: (x, k) => b(y, x, k)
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
function Gm(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null || r == null ? null : Math.min(100, Math.max(0, Math.round(n / r * 100)));
}
function Lo(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null && r == null ? "—" : r == null ? n != null && n > 0 ? `${n} tok` : "—" : `${n ?? 0} / ${r} tok`;
}
function dn({
  usage: e,
  compact: t = !1,
  title: n = "Context usage and prompt-cache hit rate"
}) {
  const r = Ra(e);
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
function Pl(e, t) {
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
function Ym({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: a,
  voiceCostCurrency: o
}) {
  const [i, l] = C(!1), [c, d] = C(null), [m, h] = C(!1), [v, I] = C(null), [g, p] = C([]), [A, b] = C(!1), [y, _] = C(null), [x, k] = C(null), [S, U] = C(!1), O = e == null ? void 0 : e.usage, P = e == null ? void 0 : e.credits, w = e == null ? void 0 : e.spendLimits, E = O == null ? void 0 : O.tokensUsed, R = O == null ? void 0 : O.maxContextTokens, $ = Gm(E, R), B = [];
  $ != null && B.push(`${$}%`), B.push(Lo(E, R));
  const D = ((O == null ? void 0 : O.displayCostMinor) ?? (O == null ? void 0 : O.costCents) ?? null ?? 0) + (a ?? 0);
  D > 0 && B.push(Pl(D, (O == null ? void 0 : O.displayCurrency) ?? o ?? null)), (P == null ? void 0 : P.availableCents) != null && B.push(`bal ${(P.availableCents / 100).toFixed(2)}`), w != null && w.reached && B.push("limit reached");
  const G = r || (e == null ? void 0 : e.conversationId) || null, K = se(async () => {
    if (!(!(n != null && n.send) || !G)) {
      h(!0), I(null);
      try {
        const J = await n.send("anx.communicate.conversations.context-details", {
          conversationId: G
        });
        d((J == null ? void 0 : J.responseObject) || (J == null ? void 0 : J.data) || null);
      } catch (J) {
        I(J instanceof Error ? J.message : "Failed to load context details");
      } finally {
        h(!1);
      }
    }
  }, [n, G]), pe = se(async () => {
    if (!(n != null && n.send) || !G) {
      p([]);
      return;
    }
    b(!0);
    try {
      const J = await n.send("anx.ai-agents.elevations.list", {
        conversationId: G,
        status: ["active", "pending"]
      }), ce = (J == null ? void 0 : J.responseObject) || (J == null ? void 0 : J.data) || [];
      p(Array.isArray(ce) ? ce : []);
    } catch {
      p([]);
    } finally {
      b(!1);
    }
  }, [n, G]);
  return z(() => {
    i && (K(), pe());
  }, [i, K, pe]), !e || !B.length ? null : /* @__PURE__ */ u(xt, { children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => l(!0),
        title: "Context & cost",
        children: B.join(" · ")
      }
    ) }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => l(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context details",
        onClick: (J) => J.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l(!1), children: "×" })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__context-pct", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-pct-value", children: $ == null ? "—" : `${$}%` }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: Lo(E, R) }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(dn, { usage: O }) })
          ] }),
          m ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          v ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: v }) : null,
          c != null && c.toolCatalog ? /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: "Tool catalog" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              "Active packs: ",
              (c.toolCatalog.activePacks || []).length
            ] }),
            (c.toolCatalog.activePacks || []).map((J) => /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              J.name,
              J.toolCount != null ? ` · ${J.toolCount} tools` : ""
            ] }, J.name))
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
            A ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading…" }) : null,
            !A && !g.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "None" }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-list", children: g.map((J) => /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ u("span", { children: [
                (J.packs || []).join(", ") || "commands",
                " · ",
                J.status || "—"
              ] }),
              J.status === "active" ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: y === J.elevationId,
                  onClick: () => {
                    n != null && n.send && (_(J.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: J.elevationId }).then(() => pe()).catch(
                      (ce) => I(ce instanceof Error ? ce.message : "Revoke failed")
                    ).finally(() => _(null)));
                  },
                  children: "Revoke"
                }
              ) : null
            ] }, J.elevationId)) })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__btn--primary",
                disabled: !G || S,
                onClick: () => {
                  G && (U(!0), k(null), t.compactConversation({ conversationId: G }).then(() => {
                    K();
                  }).catch((J) => {
                    k(J instanceof Error ? J.message : "Compact failed");
                  }).finally(() => U(!1)));
                },
                children: S ? "Compacting…" : "Compact"
              }
            ),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: m,
                onClick: () => {
                  K(), pe();
                },
                children: "Refresh context"
              }
            )
          ] }),
          x ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: x }) : null
        ]
      }
    ) }) : null
  ] });
}
const da = [
  { id: "brain", title: "Brain" },
  { id: "memory", title: "Memory" },
  { id: "automations", title: "Automations" },
  { id: "cost", title: "Cost" },
  { id: "proxy-key", title: "Proxy key" }
];
function Jm() {
  const [e, t] = C("brain"), n = da.find((r) => r.id === e) || da[0];
  return /* @__PURE__ */ u("div", { style: { display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }, children: [
    /* @__PURE__ */ s("nav", { className: "nexus-chat__admin-nav", "aria-label": "Admin", children: da.map((r) => /* @__PURE__ */ s(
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
function Xm(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function Ll(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function qa(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function Ul(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function $l(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function Ha(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const Qm = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function ke(e, t) {
  return `${Qm}/${e}/${t}`;
}
function Bl(e) {
  return {
    deepseek: { label: "DeepSeek", color: "#4d6bfe", iconUrl: ke(e, "deepseek.png") },
    openai: { label: "OpenAI", color: "#10a37f", iconUrl: ke(e, "openai.png") },
    gpt: { label: "OpenAI", color: "#10a37f", iconUrl: ke(e, "openai.png") },
    anthropic: { label: "Anthropic", color: "#d4a27f", iconUrl: ke(e, "anthropic.png") },
    claude: { label: "Anthropic", color: "#d4a27f", iconUrl: ke(e, "claude.png") },
    google: { label: "Google", color: "#4285f4", iconUrl: ke(e, "gemini-color.png") },
    gemini: { label: "Google", color: "#4285f4", iconUrl: ke(e, "gemini-color.png") },
    "meta-llama": { label: "Meta", color: "#0668e1", iconUrl: ke(e, "meta-color.png") },
    meta: { label: "Meta", color: "#0668e1", iconUrl: ke(e, "meta-color.png") },
    llama: { label: "Meta", color: "#0668e1", iconUrl: ke(e, "meta-color.png") },
    mistralai: { label: "Mistral", color: "#ff7000", iconUrl: ke(e, "mistral.png") },
    mistral: { label: "Mistral", color: "#ff7000", iconUrl: ke(e, "mistral.png") },
    qwen: { label: "Qwen", color: "#615ced", iconUrl: ke(e, "qwen-color.png") },
    alibaba: { label: "Qwen", color: "#615ced", iconUrl: ke(e, "qwen-color.png") },
    xai: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: ke(e, "xai.png") },
    grok: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: ke(e, "grok.png") },
    cohere: { label: "Cohere", color: "#39594d", iconUrl: ke(e, "cohere-color.png") },
    perplexity: { label: "Perplexity", color: "#22b8cd", iconUrl: ke(e, "perplexity-color.png") },
    moonshot: { label: "Moonshot", color: "#161616", iconUrl: ke(e, "moonshot.png") },
    moonshotai: { label: "Moonshot", color: "#161616", iconUrl: ke(e, "moonshot.png") },
    amazon: { label: "Amazon", color: "#ff9900", iconUrl: ke(e, "aws.png") },
    aws: { label: "Amazon", color: "#ff9900", iconUrl: ke(e, "aws.png") },
    bedrock: { label: "Amazon", color: "#ff9900", iconUrl: ke(e, "bedrock.png") },
    azure: { label: "Azure", color: "#0078d4", iconUrl: ke(e, "azure.png") },
    azureai: { label: "Azure", color: "#0078d4", iconUrl: ke(e, "azureai.png") },
    microsoft: { label: "Microsoft", color: "#00a4ef", iconUrl: ke(e, "microsoft.png") },
    together: { label: "Together", color: "#0f6fff", iconUrl: ke(e, "together.png") },
    togethercomputer: { label: "Together", color: "#0f6fff", iconUrl: ke(e, "together.png") },
    fireworks: { label: "Fireworks", color: "#5019c5", iconUrl: ke(e, "fireworks.png") },
    "fireworks-ai": { label: "Fireworks", color: "#5019c5", iconUrl: ke(e, "fireworks.png") },
    huggingface: { label: "Hugging Face", color: "#ffd21e", iconUrl: ke(e, "huggingface.png") },
    nvidia: { label: "NVIDIA", color: "#76b900", iconUrl: ke(e, "nvidia-color.png") },
    openrouter: { label: "OpenRouter", color: "#6566f1", iconUrl: ke(e, "openrouter.png") }
  };
}
const Zm = Bl("dark"), ep = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function Dl(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function Uo(e) {
  const t = Dl(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function tp(e, t) {
  const n = Dl(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function np(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function Pr(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? Zm : Bl("light"), r = Ha(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), o = a && !ep.has(a) ? a : "";
  if (r) {
    const c = o || Uo(e.modelId) || "model";
    return {
      prefix: c,
      label: o || c,
      color: "#8a96a3",
      iconUrl: r
    };
  }
  const i = o || Uo(e.modelId);
  if (!i) return { prefix: "", label: "Model", color: "#8a96a3" };
  const l = n[i];
  return l ? { prefix: i, ...l } : { prefix: i, label: i, color: np(i) };
}
const Ol = "nexus-chat-model-recent", Fl = 5;
function ka() {
  try {
    const e = localStorage.getItem(Ol);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, Fl) : [];
  } catch {
    return [];
  }
}
function rp(e) {
  const t = e.trim();
  if (!t) return ka();
  const n = [t, ...ka().filter((r) => r !== t)].slice(0, Fl);
  try {
    localStorage.setItem(Ol, JSON.stringify(n));
  } catch {
  }
  return n;
}
const jl = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), ap = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, sp = /^\d{10,}-[a-z0-9]+$/i;
function Ir(e) {
  const t = String(e ?? "").trim();
  return !!t && (ap.test(t) || sp.test(t));
}
function Lr(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !jl.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: Ha(e.iconUrl)
  };
}
const op = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function $o(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function ip(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = op.exec(n);
  if (!r) return n;
  const a = r[2].trim();
  if (!a) return n;
  const o = $o(r[1]);
  return !o || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map($o).filter(Boolean).includes(o) ? n : a;
}
function Wa(e) {
  const t = String(e.label ?? "").trim(), n = t && !Ir(t) ? t : "", r = tp(e.externalModelId || e.id), a = n || (Ir(r) ? "" : r), o = Pr(Lr(e));
  return ip(a, o) || a;
}
function lp(e) {
  const t = String(e.externalModelId ?? "").trim();
  if (t) {
    if (t.includes("/")) return t;
    const r = String(e.providerId ?? "").trim().toLowerCase();
    return r && !jl.has(r) ? `${r}/${t}` : t;
  }
  const n = String(e.id ?? "").trim().replace(/^static:/i, "").trim();
  return !n || n.includes("::") || Ir(n) ? null : n;
}
function ql(e) {
  const t = String(e.label ?? "").trim(), n = t && !Ir(t) ? t : Wa(e), r = lp(e), a = [];
  return n && a.push(n), r && r !== n && a.push(r), a.length ? a.join(`
`) : null;
}
function za(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function Va(e) {
  const t = za(e);
  if (t != null) {
    const a = Ul(t);
    return a === "—" ? null : a === "free" ? "free" : `${a}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = Vu(Ku(n));
  return r && r !== "–" ? r : $l(n) || null;
}
function Hl(e) {
  const t = [], n = (r, a, o) => {
    if (typeof o != "number" || !Number.isFinite(o)) return;
    const i = Ul(o);
    if (i === "—") return;
    const l = i === "free" ? "free" : `${i}/M`;
    t.push({ key: r, label: a, text: l, tone: qa(o), value: o });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function Ka(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = Xm(e);
  return t === "—" ? null : t;
}
const Bo = {
  public_cloud: "Public cloud",
  managed_cloud: "Managed cloud",
  private_cloud: "Private cloud",
  edge_processing: "Edge"
};
function Wl(e, t) {
  const n = Array.isArray(e) ? e.map((a) => String(a)) : [];
  return [...new Set(n)].filter((a) => a in Bo).map((a) => {
    const o = zu[a] || a, i = Bo[a], l = !!(t != null && t.preferred && t.preferred === a);
    return {
      key: a,
      short: o,
      icon: a === "edge_processing" ? "☀" : void 0,
      label: l ? `${i} (preferred)` : i,
      preferred: l
    };
  });
}
function Ly(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in Qr).map((r) => ({
    key: r,
    short: Qr[r].short,
    label: Qr[r].label
  }));
}
function ha(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function cp(e) {
  const t = e.costCurrency || "USD", n = [], r = ha(e.inputPerM, t), a = ha(e.outputPerM, t), o = ha(e.cachedPerM, t);
  if (r && n.push(`In: ${r}`), a && n.push(`Out: ${a}`), o) {
    const c = e.cachedPerMSource === "derived";
    n.push(`Cached: ${o}${c ? " (est. 10% of input)" : ""}`);
  }
  const i = e.chatPriceCreditsPerMillion, l = $l(i);
  return l && n.push(`Billing: ${l}`), {
    lines: n,
    hasUsd: !!(r || a || o),
    hasCredits: !!l
  };
}
function zl(e) {
  const { lines: t } = cp(e);
  return t.length ? t.join(`
`) : null;
}
function Cr({ models: e, value: t, loading: n, disabled: r, onChange: a }) {
  const o = V(null), [i, l] = C(!1), [c, d] = C(""), [m, h] = C({ left: 0, top: 0, width: 520 }), [v, I] = C(
    () => typeof localStorage > "u" ? [] : ka()
  ), g = fe(() => {
    const R = /* @__PURE__ */ new Map();
    for (const $ of e) R.set($.id, $);
    return R;
  }, [e]), p = fe(() => {
    const R = [];
    for (const $ of v) {
      const B = g.get($);
      B && R.push(B);
    }
    return R.slice(0, 5);
  }, [v, g]), A = fe(() => {
    const R = c.trim().toLowerCase();
    return R ? e.filter(($) => `${$.id} ${$.label} ${$.externalModelId || ""} ${$.providerId || ""}`.toLowerCase().includes(R)) : e;
  }, [e, c]), b = t && g.get(t) || null, y = se(() => {
    const R = o.current;
    if (!R) return;
    const $ = R.getBoundingClientRect(), B = Math.max(280, window.innerWidth - 16), T = Math.max(480, Math.round($.width + 300)), D = Math.min(680, T, B);
    let G = $.right - D;
    G = Math.max(8, Math.min(G, window.innerWidth - D - 8));
    let K = $.bottom + 4;
    const pe = 420;
    K + pe > window.innerHeight - 8 && (K = Math.max(8, $.top - pe - 4)), h({ left: G, top: K, width: D });
  }, []);
  z(() => {
    if (!i) return;
    y();
    function R(B) {
      B.key === "Escape" && l(!1);
    }
    function $(B) {
      var D;
      const T = document.getElementById("nexus-chat-model-menu");
      (D = o.current) != null && D.contains(B.target) || T != null && T.contains(B.target) || l(!1);
    }
    return window.addEventListener("keydown", R), window.addEventListener("mousedown", $), window.addEventListener("resize", y), () => {
      window.removeEventListener("keydown", R), window.removeEventListener("mousedown", $), window.removeEventListener("resize", y);
    };
  }, [i, y]);
  function _(R) {
    R && I(rp(R)), a(R), l(!1), d("");
  }
  const x = n ? "Loading…" : e.length ? b ? Wa(b) : "Agent default" : "No LLM catalog", k = b ? Pr(Lr(b)) : null, S = b ? Hl(b) : [], U = b && !S.length ? Va(b) : null, O = b ? Ka(b.intelligenceIndex) : null, P = b ? ql(b) : null, w = b ? zl(b) : null, E = b ? Wl(b.availableHostingTypes, { preferred: b.preferredHostingType }) : [];
  return /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker", ref: o, children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat-model-picker-trigger",
        disabled: r || n || !e.length,
        "aria-haspopup": "listbox",
        "aria-expanded": i,
        title: P || void 0,
        "aria-label": P || void 0,
        onClick: () => {
          r || n || !e.length || l((R) => !R);
        },
        children: [
          k ? /* @__PURE__ */ s(Vl, { provider: k }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-trigger-label", children: x }),
          S.length || U || O || E.length ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            E.length ? /* @__PURE__ */ s(Kl, { badges: E }) : null,
            S.length || U ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-price-col", title: w || "Catalog price", children: [
              S.map((R) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${R.tone}`, children: [
                /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: R.label }),
                " ",
                R.text
              ] }, R.key)),
              !S.length && U ? /* @__PURE__ */ s(
                "span",
                {
                  className: `nexus-chat-model-price ${qa(
                    (b ? za(b) : null) ?? (b == null ? void 0 : b.chatPriceCreditsPerMillion)
                  )}`,
                  children: U
                }
              ) : null
            ] }) : null,
            O ? /* @__PURE__ */ s("span", { className: `nexus-chat-model-intel ${Ll(b == null ? void 0 : b.intelligenceIndex)}`, title: "Intelligence score", children: O }) : null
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
          p.length && !c.trim() ? /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker-recent", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat-model-picker-section-label", children: "Recent" }),
            p.map((R) => /* @__PURE__ */ s(
              Do,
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
            A.map((R) => /* @__PURE__ */ s(Do, { model: R, active: R.id === t, onSelect: () => _(R.id) }, R.id)),
            A.length ? null : /* @__PURE__ */ s("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function Vl({
  provider: e
}) {
  const [t, n] = C(!1), r = e.prefix ? `${e.label} (${e.prefix})` : e.label;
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
function Kl({ badges: e }) {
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
function Do({
  model: e,
  active: t,
  onSelect: n
}) {
  const r = Pr(Lr(e)), a = Wa(e), o = ql(e), i = Hl(e), l = i.length ? null : Va(e), c = Ka(e.intelligenceIndex), d = zl(e), m = Wl(e.availableHostingTypes, {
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
          /* @__PURE__ */ s(Vl, { provider: r }),
          /* @__PURE__ */ s("strong", { children: a })
        ] }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-hosting", children: /* @__PURE__ */ s(Kl, { badges: m }) }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-intel", children: c ? /* @__PURE__ */ s(
          "span",
          {
            className: `nexus-chat-model-intel ${Ll(e.intelligenceIndex)}`,
            title: "Intelligence score",
            children: c
          }
        ) : /* @__PURE__ */ s("span", { className: "nexus-chat-model-col-empty", title: "No intelligence score", children: "—" }) }),
        /* @__PURE__ */ u("span", { className: "nexus-chat-model-col nexus-chat-model-col-price", title: d || "Catalog price", children: [
          i.map((h) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${h.tone}`, children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: h.label }),
            " ",
            h.text
          ] }, h.key)),
          !i.length && l ? /* @__PURE__ */ s(
            "span",
            {
              className: `nexus-chat-model-price ${qa(za(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: l
            }
          ) : null
        ] })
      ]
    }
  );
}
const up = 1e5, dp = 0.1;
function hp(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function fp(e) {
  const t = String(e || "").trim().toLowerCase().replace(/[^a-z_]/g, "");
  return t === "cache_read" || t === "token_in_cache_read" || t === "token_cache_read" || t === "cached_input" || t === "input_cache_read";
}
function kr(e) {
  const t = [e.costPricing, e.suggestedCostPricing], n = [];
  for (const r of t)
    if (Array.isArray(r))
      for (const a of r) a && typeof a == "object" && n.push(a);
    else r && typeof r == "object" && n.push(r);
  return n;
}
function Gl(e) {
  return typeof e != "number" || !Number.isFinite(e) ? null : e / up * 1e6;
}
function Na(e, t) {
  const n = t === "input" ? "token_in" : "token_out";
  for (const a of kr(e)) {
    const o = t === "input" ? a.inputUsdPerMillion ?? a.input_per_m ?? a.inputPerMillion : a.outputUsdPerMillion ?? a.output_per_m ?? a.outputPerMillion;
    if (typeof o == "number" && Number.isFinite(o)) return o;
  }
  const r = t === "input" ? e.inputUsdPerMillion ?? e.input_per_m : e.outputUsdPerMillion ?? e.output_per_m;
  if (typeof r == "number" && Number.isFinite(r)) return r;
  for (const a of kr(e)) {
    if (hp(a.unit) !== n) continue;
    const o = Gl(a.unitPriceMillicents);
    if (o != null) return o;
  }
  return null;
}
function mp(e) {
  const t = kr(e);
  for (const r of t) {
    if (!fp(r.unit)) continue;
    const a = Gl(r.unitPriceMillicents);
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
function pp(e) {
  const t = mp(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = Na(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * dp, source: "derived" };
}
function gp(e) {
  for (const t of kr(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function yp(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const bp = [
  "public_cloud",
  "managed_cloud",
  "private_cloud",
  "edge_processing"
], Oo = {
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
function wa(e) {
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(bp), r = [];
  for (const a of t) {
    const o = String(a ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), i = Oo[o] || Oo[o.replace(/_cloud$/, "")];
    i && n.has(i) && !r.includes(i) && r.push(i);
  }
  return r;
}
function vp(e) {
  const t = wa(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : wa(e.preferredHostingType);
}
function Yl(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((i) => String(i)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, a = wa(
    e.preferredHostingType || e.hostingType
  )[0], o = pp(e);
  return {
    id: t,
    modelRef: typeof e.modelRef == "string" ? e.modelRef : void 0,
    label: String(e.catalogDisplayName || e.displayName || e.name || e.label || t),
    externalModelId: e.externalModelId != null ? String(e.externalModelId) : void 0,
    providerId: e.providerId != null ? String(e.providerId) : null,
    // http(s) URLs only — a `data:`/base64 payload is dropped here so it can
    // never ride into a picker list (and the row falls back to the letter badge).
    iconUrl: Ha(
      typeof e.iconUrl == "string" ? e.iconUrl : typeof e.providerIconUrl == "string" ? e.providerIconUrl : typeof e.logoUrl == "string" ? e.logoUrl : null
    ),
    intelligenceIndex: yp(e),
    inputPerM: Na(e, "input"),
    outputPerM: Na(e, "output"),
    cachedPerM: o.cachedPerM,
    cachedPerMSource: o.source,
    costCurrency: gp(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: a,
    availableHostingTypes: vp(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((i) => String(i)) : void 0
  };
}
function _p(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of [...t, ...e]) {
    const a = Yl(r);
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
      availableHostingTypes: Jl(
        o.availableHostingTypes,
        a.availableHostingTypes
      ),
      preferredHostingType: a.preferredHostingType || o.preferredHostingType,
      iconUrl: a.iconUrl || o.iconUrl,
      providerId: a.providerId || o.providerId,
      dataPolicyBadges: Xl(o.dataPolicyBadges, a.dataPolicyBadges)
    });
  }
  return [...n.values()].filter(
    (r) => Gu({
      capabilities: r.capabilities,
      category: r.category,
      externalModelId: r.externalModelId
    })
  );
}
function Jl(e, t) {
  const n = [...e];
  for (const r of t) n.includes(r) || n.push(r);
  return n;
}
function Xl(e, t) {
  const n = [];
  for (const r of [...e ?? [], ...t ?? []])
    r && !n.includes(r) && n.push(r);
  return n.length ? n : void 0;
}
const xp = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), Fo = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function Ql(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), a = [t, n, r].filter(Boolean), o = [];
  for (const i of a)
    o.push(i), !i.startsWith("~") && !i.startsWith("openrouter/") && o.push(`openrouter/${i}`);
  return [...new Set(o)];
}
function Ip(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), a = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", o = /* @__PURE__ */ new Set();
  for (const i of [n, a, r, t]) {
    for (const c of Ql(i)) o.add(c);
    const l = String(i || "").trim();
    l && o.add(l);
  }
  return o;
}
function Cp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of [
      n.id,
      n.modelRef,
      n.externalModelId,
      String(n.modelRef || "").replace(/^static:/, ""),
      ...Ql(n.externalModelId)
    ]) {
      const a = String(r || "").trim();
      a && !t.has(a) && t.set(a, n);
      const o = a.toLowerCase();
      o && !t.has(o) && t.set(o, n);
    }
  return t;
}
function kp(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function Np(e, t) {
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
function wp(e) {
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
function Sp(e, t) {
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
    availableHostingTypes: Jl(
      e.availableHostingTypes,
      t.availableHostingTypes
    ),
    dataPolicyBadges: Xl(e.dataPolicyBadges, t.dataPolicyBadges)
  };
}
function Ap(e) {
  var o;
  const t = wp(e.entitlementsPayload || {}), n = _p(e.availableRows || [], e.catalogRows || []), r = Cp(n), a = /* @__PURE__ */ new Map();
  for (const i of t) {
    const l = String(i.id || i._id || i.modelId || "").trim();
    if (!l) continue;
    const c = i.subscriptionId ? String(i.subscriptionId) : "", d = String(i.source || "").trim(), m = Array.isArray(i.routes) && i.routes.length > 0;
    if (!c && !m || d && !xp.has(d) && !l.startsWith("private::") && !l.startsWith("reseller::") && !m)
      continue;
    const h = kp(r, Ip(i)), v = Np(i, h);
    if (!v) continue;
    const I = (h != null && h.id && Fo.test(String(h.id)) ? String(h.id) : null) || (i.inferenceCatalogModelId && Fo.test(String(i.inferenceCatalogModelId)) ? String(i.inferenceCatalogModelId) : null), g = I || (h == null ? void 0 : h.id) || v, p = I || (h != null && h.id ? h.id : g.startsWith("static:") ? g : `static:${g}`), A = Array.isArray(i.routes) ? i.routes : [], b = (o = A.find((x) => Array.isArray(x.pricing) && x.pricing.length)) == null ? void 0 : o.pricing, y = A.map((x) => x.hostingType || x.preferredHostingType).find((x) => typeof x == "string" && x), _ = Yl({
      ...i,
      id: g,
      modelRef: p,
      displayName: (h == null ? void 0 : h.label) || i.name || i.displayName || v,
      name: (h == null ? void 0 : h.label) || i.name || i.displayName || v,
      category: i.category || (h == null ? void 0 : h.category) || "chat",
      capabilities: i.capabilities || (h == null ? void 0 : h.capabilities),
      externalModelId: i.externalModelId || (h == null ? void 0 : h.externalModelId) || v,
      preferredHostingType: i.preferredHostingType || y || (h == null ? void 0 : h.preferredHostingType),
      availableHostingTypes: i.availableHostingTypes || (h == null ? void 0 : h.availableHostingTypes),
      hostingType: i.hostingType || y || (h == null ? void 0 : h.preferredHostingType),
      dataPolicyBadges: i.dataPolicyBadges || (h == null ? void 0 : h.dataPolicyBadges),
      intelligenceIndex: i.intelligenceIndex ?? (h == null ? void 0 : h.intelligenceIndex),
      iconUrl: h == null ? void 0 : h.iconUrl,
      providerId: i.providerId || (h == null ? void 0 : h.providerId),
      providerIconUrl: h == null ? void 0 : h.iconUrl,
      costPricing: i.costPricing || b,
      suggestedCostPricing: i.suggestedCostPricing,
      chatPriceCreditsPerMillion: i.chatPriceCreditsPerMillion ?? (h == null ? void 0 : h.chatPriceCreditsPerMillion),
      visionSupported: i.visionSupported === !0 || (h == null ? void 0 : h.visionSupported) === !0,
      subscriptionId: c || void 0
    });
    _ && (_.modelRef = p, h ? a.set(g, Sp(_, { ...h, id: g, modelRef: p })) : a.set(g, { ..._, id: g, modelRef: p }));
  }
  return [...a.values()];
}
function fr(e) {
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
function jo(e) {
  return !(!e || typeof e != "object" || "ok" in e && e.ok === !1);
}
function qo(e) {
  return !e || typeof e != "object" ? !0 : e.ok !== !0;
}
function Tp(e) {
  if (e && typeof e == "object") {
    const t = e;
    if (typeof t.message == "string" && t.message.trim()) return t.message;
    if (typeof t.error == "string" && t.error.trim()) return t.error;
  }
  return "entitlements.list failed";
}
function Ho(e) {
  return Array.isArray(e.models) ? e.models : Array.isArray(e.items) ? e.items : [];
}
function Mp(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function Ep(e, t) {
  const n = typeof (t == null ? void 0 : t.employeeId) == "string" ? t.employeeId.trim() : "", [r, a] = await Promise.all([
    e.send("anx.inference.models.available", {}),
    e.send("anx.inference.models.list", { publishedOnly: !1 })
  ]);
  let o = await e.send(
    "anx.ai-agents.entitlements.list",
    n ? { employeeId: n } : {}
  );
  if (n) {
    const v = fr(o);
    (qo(o) || !Mp(v)) && (o = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (qo(o))
    throw new Error(Tp(o));
  const i = jo(r) ? Ho(fr(r)) : [], l = jo(a) ? Ho(fr(a)) : [], c = fr(o), d = Ap({
    availableRows: i,
    catalogRows: l,
    entitlementsPayload: c
  }), m = c.defaultModel ?? c.defaultModelId, h = typeof m == "string" && m.trim() ? m.trim() : null;
  return Object.assign(d, { defaultModelId: h });
}
function Rp(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((d) => d.id === n || d.modelRef === n), a = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, o = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, i = String(o).replace(/^static:/i, "");
  let l;
  a.test(i) ? l = i : String(o).startsWith("static:") ? l = String(o) : l = `static:${i}`;
  const c = { modelId: l };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const Pp = Object.freeze({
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
}), Lp = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function Up(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function Sa(e, t) {
  const n = Up(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, Pp) || "");
}
function Wo(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${Lp}"></head><body>${t}</body></html>`;
}
function $p(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return Sa(typeof n == "string" ? n : "", t.purify);
}
function Bp(e = {}) {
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
const He = Object.freeze({
  TEXT: "text",
  MARKDOWN: "markdown",
  HTML: "html",
  PDF: "pdf",
  IMAGE: "image",
  OFFICE_WORD: "office-word",
  OFFICE_SHEET: "office-sheet",
  OFFICE_SLIDE: "office-slide",
  OTHER: "other"
}), Dp = /^image\//, Op = /^application\/pdf$/, Fp = /^(text\/html|application\/xhtml\+xml)$/, jp = /^(text\/markdown|text\/x-markdown)$/, qp = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, Hp = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), Wp = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), zp = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function Vp(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return Dp.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? He.IMAGE : Op.test(n) || /\.pdf$/i.test(r) ? He.PDF : Fp.test(n) || /\.html?$/i.test(r) ? He.HTML : jp.test(n) || /\.md$/i.test(r) ? He.MARKDOWN : Hp.has(n) || /\.(docx|doc|odt)$/i.test(r) ? He.OFFICE_WORD : Wp.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? He.TEXT : He.OFFICE_SHEET : zp.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? He.OFFICE_SLIDE : qp.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? He.TEXT : He.OTHER;
}
const fa = 2e5;
function Kp(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function Gp(e) {
  const n = await (await import("./jszip.min-DN0gYE6Q.js").then((l) => l.j)).default.loadAsync(e), r = Object.keys(n.files).filter((l) => /^ppt\/slides\/slide\d+\.xml$/i.test(l)).sort((l, c) => {
    var h, v;
    const d = Number(((h = l.match(/slide(\d+)/i)) == null ? void 0 : h[1]) || 0), m = Number(((v = c.match(/slide(\d+)/i)) == null ? void 0 : v[1]) || 0);
    return d - m;
  }), a = [], o = Object.keys(n.files).filter((l) => l.startsWith("ppt/media/"));
  for (const l of o.slice(0, 12)) {
    const c = await n.file(l).async("blob");
    (c.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|emf|wmf)$/i.test(l)) && (/\.(png|jpe?g|gif|webp)$/i.test(l) || c.type.startsWith("image/")) && a.push(URL.createObjectURL(c));
  }
  const i = [];
  for (let l = 0; l < r.length; l += 1) {
    const c = r[l], d = await n.file(c).async("string"), m = Kp(d);
    i.push({ index: l + 1, text: m, images: l === 0 ? a : [] });
  }
  return i;
}
async function Yp(e, t) {
  const n = Vp(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
  if (!r && n !== He.OTHER)
    return { kind: "other", downloadUrl: null, message: "No URL available for this file." };
  if (n === He.IMAGE && r)
    return { kind: "image", objectUrl: r };
  if (n === He.PDF && r)
    return { kind: "pdf", objectUrl: r };
  if (!r)
    return { kind: "other", downloadUrl: null, message: "No preview available." };
  const a = await fetch(r);
  if (!a.ok)
    throw new Error(`Failed to fetch file (${a.status})`);
  const o = await a.arrayBuffer();
  if (n === He.TEXT)
    return { kind: "text", text: new TextDecoder().decode(o).slice(0, fa) };
  if (n === He.MARKDOWN) {
    const i = new TextDecoder().decode(o).slice(0, fa);
    return { kind: "markdown", html: $p(i, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === He.HTML) {
    const i = new TextDecoder().decode(o).slice(0, fa), l = Sa(i, t.purify);
    return { kind: "html", srcdoc: Wo(l) };
  }
  if (n === He.OFFICE_WORD) {
    const i = await import("./index-aTRBWGVt.js").then((m) => m.i), c = await (i.default || i).convertToHtml({ arrayBuffer: o }), d = Sa((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: Wo(d) };
  }
  if (n === He.OFFICE_SHEET) {
    const i = await import("./xlsx-sGWAEn_t.js"), l = i.read(o, { type: "array", cellDates: !0 }), c = l.SheetNames || [], d = c[0], m = d ? l.Sheets[d] : null, h = m ? i.utils.sheet_to_json(m, { header: 1, defval: "" }) : [], v = Bp({
      sheetName: d || "Sheet",
      rows: h,
      sheets: c.map((I) => ({ name: I }))
    });
    return {
      kind: "office-sheet",
      sheetName: v.sheetName,
      rows: v.rows,
      sheets: c
    };
  }
  if (n === He.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await Gp(o), downloadUrl: r };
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
function Jp(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function Xp({ preview: e, name: t }) {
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
    /* @__PURE__ */ s("table", { children: /* @__PURE__ */ s("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ s("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((a, o) => /* @__PURE__ */ s("td", { children: Jp(a) }, o)) }, r)) }) })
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
function Qp({ file: e }) {
  const [t, n] = C(null), [r, a] = C(null), [o, i] = C(!0);
  return z(() => {
    let l = !1;
    return i(!0), a(null), n(null), Yp(e, {
      purify: Bi,
      parseMarkdown: (c) => Pa.parse(String(c || ""), { async: !1 })
    }).then((c) => {
      l || n(c);
    }).catch((c) => {
      l || a(c instanceof Error ? c.message : String(c));
    }).finally(() => {
      l || i(!1);
    }), () => {
      l = !0;
    };
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), o ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ s(Xp, { preview: t, name: e.name }) : null;
}
function zo({ tabs: e, activeTabId: t, onSelectTab: n, onCloseTab: r }) {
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
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ s(Qp, { file: a }, a.tabId) })
  ] });
}
function ma(e, t) {
  if (!e) return t;
  const n = e.error;
  return typeof e.message == "string" && e.message || (n == null ? void 0 : n.message) || t;
}
function Zp({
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
  onUpload: h
}) {
  if (!e) return null;
  const v = async () => {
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
      d(ma(p, "Failed to create workspace"));
      return;
    }
    c();
  }, I = async (p) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const A = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: p.id
    });
    if ((A == null ? void 0 : A.ok) === !1) {
      d(ma(A, "Failed to remove item"));
      return;
    }
    c();
  }, g = async () => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const p = await t.send("anx.workspace.unlink", {
      workspaceId: r.id,
      conversationId: n || void 0
    });
    if ((p == null ? void 0 : p.ok) === !1) {
      d(ma(p, "Failed to unlink workspace"));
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
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: () => void g(), children: "Unlink" })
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
                onClick: () => void I(p),
                children: "Remove"
              }
            )
          ] }, p.id)) })
        ] }) : null,
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: h, children: "Upload" }),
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
function Vo({
  card: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = C(null), [o, i] = C(!1), l = async (c) => {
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
    eg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ s(
    ng,
    {
      card: e,
      busy: o,
      error: r,
      onAllow: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ s(
    tg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ s(
    rg,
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
function eg({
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
      e.mode ? ` · ${Tn(e.mode)} mode` : ""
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
function tg({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDecline: a
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Mode switch request", children: [
    /* @__PURE__ */ s("strong", { children: "Switch mode?" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      Tn(e.from),
      " → ",
      Tn(e.to)
    ] }),
    e.reason ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.reason }) : null,
    e.planRef ? /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      "Plan: ",
      e.planRef
    ] }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: [
        "Switch to ",
        Tn(e.to)
      ] }),
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: [
        "Stay in ",
        Tn(e.from)
      ] })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function ng({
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
function rg({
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
const ag = [
  { id: "user", label: "Just me" },
  { id: "org", label: "My organization" },
  { id: "agent", label: "This agent" }
];
function Ko(e) {
  return {
    title: e.title || "Active plan",
    status: e.status,
    todos: e.todos
  };
}
function Go({
  question: e,
  chat: t,
  conversationId: n,
  onAnswered: r
}) {
  const [a, o] = C([]), [i, l] = C(""), [c, d] = C(!1), [m, h] = C(null), [v, I] = C(e.rememberDecision === !0), [g, p] = C("user"), [A, b] = C(""), y = (k) => {
    o((S) => e.multiSelect ? S.includes(k) ? S.filter((U) => U !== k) : [...S, k] : S.includes(k) ? [] : [k]);
  }, _ = a.length > 0 || i.trim().length > 0, x = async () => {
    if (_) {
      d(!0), h(null);
      try {
        const k = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: i.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: v, scope: g, why: A.trim() || null } } : {}
        });
        if (k && typeof k == "object" && "ok" in k && k.ok === !1) {
          h(k.message || "Failed to send answer");
          return;
        }
        r == null || r();
      } catch (k) {
        h(k instanceof Error ? k.message : String(k));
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
            onChange: (k) => I(k.target.checked)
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
              value: g,
              disabled: c,
              onChange: (k) => p(k.target.value),
              children: ag.map((k) => /* @__PURE__ */ s("option", { value: k.id, children: k.label }, k.id))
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
            value: A,
            disabled: c,
            onChange: (k) => b(k.target.value)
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
        onClick: () => void x(),
        children: "Send"
      }
    ) }),
    m ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: m }) : null
  ] });
}
function Yo({
  plan: e
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__plan-card", role: "region", "aria-label": "Active plan", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__plan-head", children: [
      /* @__PURE__ */ s("strong", { children: e.title }),
      /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        e.status || "active",
        " · ",
        Yu(e.todos).label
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
function Jo({
  request: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = C(null), [o, i] = C(!1), l = async (c) => {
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
function Xo(e) {
  var a, o;
  if (!e || typeof e != "object") return !1;
  const t = e;
  if ([t.code, t.kind, (a = t.error) == null ? void 0 : a.code, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.code)].some((i) => i === "APP_ACCESS_FORBIDDEN" || i === "APP_COMMAND_FORBIDDEN")) return !0;
  const r = [t.message, (o = t.error) == null ? void 0 : o.message, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.message)].filter(Boolean).join(" ");
  return /APP_ACCESS_FORBIDDEN|not available to app identities|OAuth2 app grant/i.test(r);
}
function Qo(e) {
  const { grantId: t, decision: n, selectedScope: r = null, transport: a = "command" } = e, o = n !== "deny_once" && r ? { scope: r } : {};
  return a === "client-tool-result" ? {
    command: "anx.communicate.client-tool.result",
    payload: { result: { approved: n === "allow_once" || n === "allow_always", decision: n, grantId: t, ...o } }
  } : {
    command: "anx.security.data-access.respond",
    payload: { grantId: t, decision: n, ...o }
  };
}
function Zo({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  dataAccessTransport: a = "command",
  onResponded: o,
  onSca: i
}) {
  var p;
  const [l, c] = C(null), [d, m] = C(!1), [h, v] = C(
    (p = e.scopeChoices) != null && p[0] ? `${e.scopeChoices[0].kind}:${e.scopeChoices[0].id}` : ""
  ), I = async (A, b) => {
    var k;
    const _ = Qo({
      grantId: e.grantId,
      decision: A,
      selectedScope: b,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const S = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: _
      });
      if (S.ok) {
        o();
        return;
      }
      c(S.message || "Failed to record decision");
      return;
    }
    const x = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: _
    }));
    if (x && x.ok === !1) {
      c(((k = x.error) == null ? void 0 : k.message) || x.message || "Failed to record decision");
      return;
    }
    o();
  }, g = async (A) => {
    var _;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    m(!0), c(null);
    const b = (e.scopeChoices || []).find((x) => `${x.kind}:${x.id}` === h), y = b && !b.isLeaf ? { kind: b.kind, id: b.id } : null;
    try {
      if (a === "client-tool-result") {
        await I(A, y);
        return;
      }
      if (!(t != null && t.send)) {
        o();
        return;
      }
      const x = Qo({
        grantId: e.grantId,
        decision: A,
        selectedScope: y,
        transport: "command"
      }), k = await t.send(x.command, x.payload);
      if ((k == null ? void 0 : k.kind) === "sca_required" || (k == null ? void 0 : k.responseCode) === 202) {
        i == null || i({
          authRequestId: k.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((k == null ? void 0 : k.ok) === !1) {
        if (Xo(k)) {
          await I(A, y);
          return;
        }
        c(((_ = k.error) == null ? void 0 : _.message) || k.message || "Failed to record decision");
        return;
      }
      o();
    } catch (x) {
      if (Xo(x))
        try {
          await I(
            A,
            b && !b.isLeaf ? { kind: b.kind, id: b.id } : null
          );
          return;
        } catch (k) {
          c(k instanceof Error ? k.message : String(k));
          return;
        }
      c(x instanceof Error ? x.message : String(x));
    } finally {
      m(!1);
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Data access approval", children: [
    /* @__PURE__ */ s("strong", { children: "Data access required" }),
    /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.message }),
    (e.scopeChoices || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__grant-scopes", children: (e.scopeChoices || []).map((A) => {
      const b = `${A.kind}:${A.id}`;
      return /* @__PURE__ */ u("label", { children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "radio",
            name: "data-access-scope",
            checked: h === b,
            onChange: () => v(b)
          }
        ),
        " ",
        A.label
      ] }, b);
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void g("allow_once"), children: "Once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void g("allow_always"), children: "Always" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void g("deny_once"), children: "Deny once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void g("deny_always"), children: "Never" })
    ] }),
    l ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: l }) : null
  ] });
}
function sg(e) {
  return [...e.commandNames || [], ...e.command ? [e.command] : []].filter((t, n, r) => t.trim() && r.indexOf(t) === n).slice(0, 6);
}
function ei(e) {
  return !!(e.requiredOnboardingType && !e.onboardingSatisfied);
}
async function ti(e, t, n) {
  var o, i, l, c, d, m, h;
  if (!(e != null && e.send)) return { kind: "ok" };
  const r = await e.send("anx.ai-agents.elevations.respond", {
    elevationId: t,
    decision: n
  });
  if ((r == null ? void 0 : r.kind) === "sca_required" || (r == null ? void 0 : r.responseCode) === 202)
    return { kind: "sca", authRequestId: r.authRequestId ?? null };
  if (!((r == null ? void 0 : r.ok) === !0 || (r == null ? void 0 : r.kind) === "ok" || (r == null ? void 0 : r.responseCode) === 200 || ((o = r == null ? void 0 : r.response) == null ? void 0 : o.responseCode) === 200)) {
    const v = ((i = r == null ? void 0 : r.error) == null ? void 0 : i.message) || ((c = (l = r == null ? void 0 : r.errorObjects) == null ? void 0 : l[0]) == null ? void 0 : c.message) || ((h = (m = (d = r == null ? void 0 : r.response) == null ? void 0 : d.errorObjects) == null ? void 0 : m[0]) == null ? void 0 : h.message) || (r == null ? void 0 : r.message) || "Failed to record decision";
    return n !== "deny" && /in status 'active'/.test(v) ? { kind: "ok" } : { kind: "error", message: v };
  }
  return { kind: "ok" };
}
async function ni(e, t) {
  const n = String(t.callId || "").trim();
  return !(e != null && e.resumeClientTool) || !n ? { ok: !0 } : e.resumeClientTool({
    callId: n,
    conversationId: t.conversationId || void 0,
    result: { approved: t.decision !== "deny", decision: t.decision }
  });
}
function Zl({
  prompts: e,
  client: t,
  chat: n,
  conversationId: r,
  onChange: a,
  onSca: o
}) {
  const [i, l] = C(null), [c, d] = C(null), [m, h] = C(!1);
  if (!e.length) return null;
  const v = e.filter((b) => b.elevationId && !ei(b)), I = async (b, y) => {
    const _ = String(b.elevationId || "").trim();
    if (!_) {
      l("Missing elevationId");
      return;
    }
    d(_), l(null);
    try {
      const x = await ti(t, _, y);
      if (x.kind === "sca") {
        o == null || o({
          authRequestId: x.authRequestId,
          command: "anx.ai-agents.elevations.respond"
        });
        return;
      }
      if (x.kind === "error") {
        l(x.message);
        return;
      }
      a(e.filter((k) => k.elevationId !== _)), await ni(n, {
        callId: b.callId,
        conversationId: b.conversationId ?? r,
        decision: y
      });
    } catch (x) {
      l(x instanceof Error ? x.message : String(x));
    } finally {
      d(null);
    }
  }, g = async (b) => {
    if (!v.length) return;
    h(!0), l(null);
    const y = [...e], _ = [], x = /* @__PURE__ */ new Set();
    let k;
    try {
      for (const S of v) {
        const U = String(S.elevationId || "").trim();
        if (!U) continue;
        const O = await ti(t, U, b);
        if (O.kind === "sca") {
          o == null || o({
            authRequestId: O.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (O.kind === "error") {
          _.push(`${S.pack || U}: ${O.message}`);
          continue;
        }
        const P = y.findIndex((E) => E.elevationId === U);
        P >= 0 && y.splice(P, 1);
        const w = String(S.callId || "").trim();
        w && (x.add(w), k = k ?? S.conversationId);
      }
      a(y), _.length && l(_[0]);
      for (const S of x)
        await ni(n, {
          callId: S,
          conversationId: k ?? r,
          decision: b
        });
    } catch (S) {
      l(S instanceof Error ? S.message : String(S));
    } finally {
      h(!1);
    }
  }, p = m || c != null, A = e.length > 1;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-dock", role: "region", "aria-label": "Permission elevation", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__elevation-head", children: /* @__PURE__ */ s("strong", { children: A ? `Permissions needed (${e.length})` : "Permission needed" }) }),
    A && v.length > 1 ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          disabled: p,
          onClick: () => void g("deny"),
          children: "Deny all"
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: p,
          onClick: () => void g("allow_session"),
          children: "Allow all for conversation"
        }
      )
    ] }) : null,
    /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-items", children: e.map((b) => {
      const y = String(b.elevationId || ""), _ = ei(b), x = sg(b), k = c === y || m;
      return /* @__PURE__ */ u("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-item-head", children: [
          b.pack ? /* @__PURE__ */ s("span", { className: "nexus-chat__elevation-pack", children: b.pack }) : null,
          /* @__PURE__ */ s("p", { className: "nexus-chat__elevation-reason", children: b.reason || b.message || "This action needs your approval before the agent can continue." })
        ] }),
        x.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-commands", children: x.map((S) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ s("code", { children: S }) }, S)) }) : null,
        _ ? /* @__PURE__ */ u("div", { className: "nexus-chat__error", children: [
          "Complete ",
          b.requiredOnboardingType,
          " onboarding before granting this permission."
        ] }) : /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: k,
              onClick: () => void I(b, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: k,
              onClick: () => void I(b, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: k,
              onClick: () => void I(b, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: k,
              onClick: () => void I(b, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        _ ? null : /* @__PURE__ */ u("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ s("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, y || x[0] || b.pack || "elevation");
    }) }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: og(i) }) : null
  ] });
}
function Uy({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  onResponded: a,
  onSca: o
}) {
  return /* @__PURE__ */ s(
    Zl,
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
function og(e) {
  return e === "COMMAND_NOT_ALLOWED" || e.includes("COMMAND_NOT_ALLOWED") ? "This app cannot record that decision yet." : /OAuth2 app grant|APP_COMMAND_FORBIDDEN/i.test(e) ? "Sign in again so this app can approve agent permissions." : e;
}
function ri({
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
function ig(e) {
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
function ec(e) {
  if (!Array.isArray(e) || !e.length) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (String(r.status || "").toLowerCase() !== "pending") continue;
    const a = ig(r);
    !(a != null && a.elevationId) || n.has(a.elevationId) || (n.add(a.elevationId), t.push(a));
  }
  return t;
}
function $y(e) {
  return ec(e)[0] || null;
}
function ai(e, t = {}) {
  const n = Array.isArray(e) ? e : [], r = t.conversationId || null, a = t.callId || null;
  return n.map((o) => ({
    ...o,
    conversationId: o.conversationId ?? r,
    callId: o.callId ?? a
  }));
}
function lg(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  if (t.ok === !1) return [];
  const n = t.responseObject ?? t.data;
  return Array.isArray(n) ? n : [];
}
function si(e, t) {
  if (!t) return [...e];
  const n = String(t.elevationId || "").trim();
  if (!n) return [...e];
  const r = { ...t, elevationId: n }, a = e.findIndex((i) => i.elevationId === n);
  if (a < 0) return [...e, r];
  const o = [...e];
  return o[a] = { ...o[a], ...r }, o;
}
function By(e, t) {
  const n = String(t || "").trim();
  return n ? e.filter((r) => r.elevationId !== n) : [...e];
}
function oi(e) {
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
const ii = Ea("nexus-chat-react");
function li(e) {
  if (!e || typeof e != "object") return [];
  const t = e, n = t.responseObject ?? t.data ?? t;
  if (Array.isArray(n)) return n;
  if (n && typeof n == "object") {
    const r = n.items || n.assets;
    if (Array.isArray(r)) return r;
  }
  return [];
}
function cg(e) {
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
function ug({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: a }) {
  var B;
  const [o, i] = C([]), [l, c] = C("me"), [d, m] = C({ v: 1 }), [h, v] = C([]), [I, g] = C(null), [p, A] = C(null), [b, y] = C(null), [_, x] = C(!1), [k, S] = C(null), U = fe(
    () => [{ kind: "me", id: "me", label: "Me" }, ...o],
    [o]
  ), O = se(async () => {
    if (n != null && n.send)
      try {
        const T = await n.send("anx.ai-agents.virtual-employees.list", {}), D = li(T);
        i(
          D.map((G) => {
            if (!G || typeof G != "object") return null;
            const K = G, pe = String(K.id || K._id || K.virtualEmployeeId || "");
            if (!pe) return null;
            const J = String(K.displayName || K.name || pe);
            return { kind: "agent", id: pe, label: J };
          }).filter((G) => !!G)
        );
      } catch {
        i([]);
      }
  }, [n]), P = se(async () => {
    if (n != null && n.send) {
      g(null);
      try {
        const T = await n.send("anx.inference.avatar-assets.list", {}), D = li(T).map(cg).filter((K) => !!K), G = a || null;
        v(
          D.filter(
            (K) => K.visibility === "public" && K.validationStatus === "verified" ? !0 : G != null && K.ownerId === G
          )
        );
      } catch (T) {
        g(
          T instanceof Error ? T.message : "Avatar catalog unavailable (commands may not be deployed yet)."
        ), v([]);
      }
    }
  }, [n, a]);
  if (z(() => {
    e && (O(), P());
  }, [e, O, P]), z(() => {
    const T = ii.get(l) || { v: 1 };
    m(br(T, { v: 1 })), A(null), y(null);
  }, [l]), !e) return null;
  const w = (T) => {
    m((D) => br(D, { ...T, v: 1 }));
  }, E = async () => {
    if (d.vrmUrl && String(d.vrmUrl).startsWith("blob:")) {
      A("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    if (d.gestureManifestUrl && String(d.gestureManifestUrl).startsWith("blob:")) {
      A("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    x(!0), A(null), y(null);
    const T = { ...d, v: 1 };
    ii.set(l, T);
    const D = Ui(T);
    try {
      if (!(n != null && n.send)) {
        y("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const G = await n.send("anx.users.profile.update", {
          profile: D,
          ...D
        });
        if ((G == null ? void 0 : G.ok) === !1) {
          A(G.message || "Profile update failed");
          return;
        }
      } else {
        const G = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: D.presence,
          vrmUrl: D.vrmUrl,
          avatar3dUrl: D.avatar3dUrl,
          publicProfile: D
        });
        if ((G == null ? void 0 : G.ok) === !1) {
          A(G.message || "Agent update failed");
          return;
        }
      }
      y("Saved");
    } catch (G) {
      A(G instanceof Error ? G.message : String(G));
    } finally {
      x(!1);
    }
  }, R = async (T) => {
    if (!(!T || !(n != null && n.send))) {
      S(null), x(!0);
      try {
        const D = await T.arrayBuffer(), G = new Uint8Array(D);
        let K = "";
        for (let ue = 0; ue < G.length; ue += 1) K += String.fromCharCode(G[ue]);
        const pe = btoa(K), J = T.name.toLowerCase(), ce = J.endsWith(".vrma") ? "vrma" : J.endsWith(".vrm") ? "vrm" : void 0, W = await n.send("anx.inference.avatar-assets.upload", {
          filename: T.name,
          mimeType: T.type || "application/octet-stream",
          dataBase64: pe,
          visibility: "private",
          license: "owner",
          ...ce ? { kind: ce } : {}
        });
        if ((W == null ? void 0 : W.ok) === !1) {
          S(W.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const ne = W.responseObject || W.data, oe = ne && typeof ne.id == "string" ? ne.id : null;
        if (oe) {
          const ue = oi({
            id: oe,
            url: ne == null ? void 0 : ne.url,
            kind: (ne == null ? void 0 : ne.kind) || ce,
            validationStatus: (ne == null ? void 0 : ne.validationStatus) || "pending_admin"
          });
          ue ? w(ue) : S("Upload did not return a catalog URL.");
        } else
          S("Upload did not return a catalog asset id.");
        await P();
      } catch (D) {
        S(
          D instanceof Error ? D.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        x(!1);
      }
    }
  }, $ = async (T, D) => {
    if (!(!(n != null && n.send) || !r)) {
      x(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: T,
          validationStatus: D
        }), await P();
      } catch (G) {
        g(G instanceof Error ? G.message : "set-validation failed");
      } finally {
        x(!1);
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
                const D = T.target.value || null;
                if (D != null && D.startsWith("blob:")) {
                  S("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                w({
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
                  S("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                w({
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
              onChange: (T) => w({ defaultMood: T.target.value || null })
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
              onChange: (T) => w({ voiceId: T.target.value || null, fishVoiceId: T.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__config-field nexus-chat__config-check", children: [
          /* @__PURE__ */ s(
            "input",
            {
              type: "checkbox",
              checked: ((B = d.settings) == null ? void 0 : B.lip_sync_enabled) !== !1,
              onChange: (T) => w({ settings: { ...d.settings, lip_sync_enabled: T.target.checked } })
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
                var D;
                return void R(((D = T.target.files) == null ? void 0 : D[0]) || null);
              }
            }
          ),
          k ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: k }) : null,
          /* @__PURE__ */ s("ul", { className: "nexus-chat__asset-list", children: h.map((T) => {
            var D, G;
            return /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !T.url || T.url.startsWith("blob:"),
                  onClick: () => {
                    const K = oi(T);
                    K && w(K);
                  },
                  children: "Use"
                }
              ),
              sh(T) && T.url && !T.url.startsWith("blob:") ? /* @__PURE__ */ s(
                $t,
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
                  ((G = T.details) == null ? void 0 : G.aiReview) == null ? "null" : JSON.stringify(T.details.aiReview)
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
            onClick: () => void E(),
            children: "Save presence"
          }
        ) }),
        p ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: p }) : null,
        b ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: b }) : null
      ]
    }
  ) });
}
function dg({
  conversationId: e,
  title: t,
  store: n = Tt
}) {
  const r = wr(e, n), a = r.speaking, o = r.autoVoice;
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
const hg = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function fg(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const ci = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function mg(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function ui(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return kl(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const tc = "anx-chat-session-list:latest-only";
function pg(e = !1) {
  try {
    const t = localStorage.getItem(tc);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function gg(e) {
  try {
    localStorage.setItem(tc, e ? "1" : "0");
  } catch {
  }
}
function di(e) {
  const [t, n] = C("all"), [r, a] = C(""), [o, i] = C(!1), [l, c] = C(!1), [d, m] = C(() => pg(!1)), [h, v] = C({}), [I, g] = C(null), p = V(null), b = e.identities.filter((w) => !e.hiddenKeys.includes(w.key)).length > 1, y = fe(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), _ = (w) => {
    if (!w) return null;
    const E = e.identities.find((R) => R.orgId === w);
    return (E == null ? void 0 : E.label) || null;
  }, x = fe(() => {
    const w = ci.find((E) => E.id === t);
    return w ? `Filter: ${w.label}` : "Filter";
  }, [t]), { rows: k, nestedByParent: S } = fe(() => {
    const w = r.trim().toLowerCase(), { parents: E, children: R } = im(e.rows), $ = /* @__PURE__ */ new Map();
    for (const T of E) {
      const D = om(T, e.rows, {
        parentFocused: T.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      D.length && $.set(T.conversationId, D);
    }
    let B = [...E, ...R].filter((T) => Qf(T, t)).filter((T) => !w || `${T.title} ${T.summary} ${T.agentName || ""}`.toLowerCase().includes(w) ? !0 : yn(T) ? !1 : ($.get(T.conversationId) || []).some(
      (G) => `${G.title} ${G.summary}`.toLowerCase().includes(w)
    )).sort((T, D) => D.updatedAt - T.updatedAt);
    return d && (B = lm(B, { isActive: (T) => T.id === e.activeRowId })), { rows: B, nestedByParent: $ };
  }, [e.rows, e.activeRowId, t, r, d]), U = () => {
    i(!1), c(!1), g(null);
  };
  z(() => {
    const w = (E) => {
      const R = p.current;
      R && E.target instanceof Node && R.contains(E.target) || (U(), v(($) => Object.values($).some(Boolean) ? {} : $));
    };
    return document.addEventListener("pointerdown", w, !0), () => document.removeEventListener("pointerdown", w, !0);
  }, []);
  const O = () => {
    m((w) => (gg(!w), !w));
  }, P = (w, E) => {
    E.preventDefault(), E.stopPropagation(), i(!1), c(!1), g({ row: w, x: E.clientX || 0, y: E.clientY || 0 });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__inbox", ref: p, children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ u("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ s("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ s(Xh, { className: "nexus-chat__session-search-icon", size: 14 }),
        /* @__PURE__ */ s(
          "input",
          {
            value: r,
            type: "search",
            onChange: (w) => a(w.target.value),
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
            title: x,
            "aria-label": x,
            "aria-haspopup": "listbox",
            "aria-expanded": o,
            onClick: (w) => {
              w.stopPropagation(), c(!1), i((E) => !E);
            },
            children: /* @__PURE__ */ s(Yh, { size: 14 })
          }
        ),
        o ? /* @__PURE__ */ s("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: ci.map((w) => /* @__PURE__ */ s(
          "li",
          {
            role: "option",
            "aria-selected": t === w.id,
            className: `nexus-chat__session-dropdown-item${t === w.id ? " is-active" : ""}`,
            onClick: (E) => {
              E.stopPropagation(), n(w.id), i(!1);
            },
            children: w.label
          },
          w.id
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
            onClick: (w) => {
              w.stopPropagation(), i(!1), c((E) => !E);
            },
            children: /* @__PURE__ */ s(Jh, { size: 15 })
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
                  onClick: (w) => {
                    var E;
                    w.stopPropagation(), c(!1), (E = e.onNewConversation) == null || E.call(e, "new-agent");
                  },
                  children: "Message agent"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (w) => {
                    var E;
                    w.stopPropagation(), c(!1), (E = e.onNewConversation) == null || E.call(e, "new-dm");
                  },
                  children: "Direct message"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (w) => {
                    var E;
                    w.stopPropagation(), c(!1), (E = e.onNewConversation) == null || E.call(e, "new-group");
                  },
                  children: "New group"
                }
              )
            ]
          }
        ) : null
      ] })
    ] }),
    e.identities.length > 1 ? /* @__PURE__ */ s("div", { className: "nexus-chat__identity-row", role: "toolbar", "aria-label": "Identities", children: e.identities.map((w) => {
      const E = e.hiddenKeys.includes(w.key), R = um(w, e.identityStatus), $ = kl(R), B = mg(w);
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${w.orgId ? "" : " nexus-chat__identity-chip--private"}${E ? " is-hidden" : ""}${$ ? " is-error" : ""}`,
          title: ui(w, E, R),
          "aria-label": ui(w, E, R),
          "aria-pressed": !E,
          onClick: (T) => {
            T.stopPropagation(), e.onToggleIdentity(w.key);
          },
          children: B ? /* @__PURE__ */ s(
            $t,
            {
              src: B,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: cn(w.label) })
            }
          ) : /* @__PURE__ */ s("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: cn(w.label) }) })
        },
        w.key
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-quickbar", children: [
      /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: `nexus-chat__session-archive${e.archivedActive ? " is-active" : ""}`,
          onClick: (w) => {
            var E;
            w.stopPropagation(), (E = e.onOpenArchived) == null || E.call(e);
          },
          children: [
            /* @__PURE__ */ s(Zh, { size: 12 }),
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
          onClick: (w) => {
            w.stopPropagation(), O();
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
      e.loading && !k.length ? [0, 1, 2, 3].map((w) => /* @__PURE__ */ s("div", { className: "nexus-chat__skeleton" }, w)) : null,
      !e.loading && !k.length ? /* @__PURE__ */ s("p", { className: "nexus-chat__empty", children: "No conversations yet. Start a chat with an agent." }) : null,
      k.map((w) => {
        var G;
        const E = Ta(w, e.highlightAgentId), R = sm(w, _(w.orgId)), $ = rm(w, e.activityConnectionStatus || "disconnected"), B = S.get(w.conversationId) || [], T = !!h[w.conversationId], D = B.filter((K) => K.streaming).length;
        return /* @__PURE__ */ u(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === w.id ? " is-active" : ""}${E ? " nexus-chat__session-row--highlight" : ""}${T ? " is-nest-open" : ""}`,
            "aria-current": E ? "true" : void 0,
            onClick: () => e.onOpen(w),
            onContextMenu: (K) => P(w, K),
            children: [
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
                Ca(w, b) ? /* @__PURE__ */ s(
                  $t,
                  {
                    src: Ca(w, b) || "",
                    alt: ((G = w.ownerAttribution) == null ? void 0 : G.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-face", children: w.avatarUrl ? /* @__PURE__ */ s(
                    $t,
                    {
                      src: w.avatarUrl,
                      alt: "",
                      fallback: cn(w.avatarName || w.title)
                    }
                  ) : /* @__PURE__ */ s("span", { className: "nexus-chat__session-initials", children: cn(w.avatarName || w.title) }) }),
                  /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${$}`,
                      title: am($),
                      "aria-hidden": "true"
                    }
                  ),
                  w.kind === "agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--ai", children: "AI" }) : w.kind === "group" || w.kind === "room" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--group", children: "G" }) : null
                ] })
              ] }),
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-body", children: [
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-top", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-title", children: w.title }),
                  y.has(w.conversationId) ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--approval",
                      title: "Tool run awaiting approval",
                      children: "Approval"
                    }
                  ) : null,
                  w.streaming ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--streaming",
                      title: "Generating",
                      children: "…"
                    }
                  ) : null,
                  w.backgroundSubAgentCompleted && !B.length ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--done",
                      title: "Background subagent finished",
                      children: "Done"
                    }
                  ) : null,
                  w.unreadCount > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-unread", children: w.unreadCount }) : null,
                  /* @__PURE__ */ s(dg, { conversationId: w.conversationId, title: `Voice: ${w.title}` })
                ] }),
                B.length || w.activeSubAgentCount || w.summary || R ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-subtitle", children: [
                  B.length ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${D ? " is-live" : ""}${T ? " is-open" : ""}`,
                      "aria-expanded": T,
                      title: D ? `${D} running · click to ${T ? "collapse" : "expand"}` : `Subagents · click to ${T ? "collapse" : "expand"}`,
                      onClick: (K) => {
                        K.stopPropagation(), v((pe) => pe[w.conversationId] ? {} : { [w.conversationId]: !0 });
                      },
                      children: [
                        D ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: D && D === B.length ? D === 1 ? "1 subagent" : `${D} subagents` : D ? `${D}/${B.length} subagents` : B.length === 1 ? "1 subagent" : `${B.length} subagents` }),
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: T ? "▾" : "▸" })
                      ]
                    }
                  ) : w.activeSubAgentCount ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: w.activeSubAgentCount === 1 ? "1 subagent" : `${w.activeSubAgentCount} subagents` })
                  ] }) : w.summary ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-subtitle-text", children: w.summary }) : null,
                  R && !B.length && !w.activeSubAgentCount ? /* @__PURE__ */ s("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${R.tone}`, children: R.text }) : null
                ] }) : null,
                T && B.length ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest", role: "list", onClick: (K) => K.stopPropagation(), children: B.map((K) => /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${K.id === e.activeRowId ? " is-active" : ""}${K.streaming ? " is-live" : ""}`,
                    title: K.title,
                    onClick: (pe) => {
                      pe.stopPropagation(), e.onOpen(K);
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
                  "aria-label": `Actions for ${w.title}`,
                  onClick: (K) => P(w, K),
                  children: /* @__PURE__ */ s(Qh, { size: 14 })
                }
              )
            ]
          },
          w.id
        );
      })
    ] }),
    I ? /* @__PURE__ */ s(
      "div",
      {
        className: "nexus-chat__session-menu-root",
        role: "presentation",
        onClick: () => g(null),
        onContextMenu: (w) => {
          w.preventDefault(), g(null);
        },
        children: /* @__PURE__ */ s(
          "ul",
          {
            className: "nexus-chat__session-context",
            role: "menu",
            style: { top: I.y, left: I.x },
            children: fg(I.row).map((w) => /* @__PURE__ */ s(
              "li",
              {
                role: "menuitem",
                onClick: (E) => {
                  var R;
                  E.stopPropagation(), g(null), (R = e.onRowAction) == null || R.call(e, w, I.row);
                },
                children: hg[w]
              },
              w
            ))
          }
        )
      }
    ) : null
  ] });
}
function hi(e) {
  return !e || e.type !== "agent" ? !1 : !!(e.scope === "org" || e.orgId);
}
function yg(e, t) {
  const n = Array.isArray(e) ? e.filter(Boolean) : [];
  return t === "agent" ? n.filter((r) => r.type === "agent" || r.type === "asset_agent") : n.filter((r) => r.type === "user");
}
function fi(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => String(r.name || "").toLowerCase().includes(n)) : e;
}
function mi(e) {
  return e.filter((t) => t.contacts.length);
}
function bg(e, t, n = "general") {
  if (t !== "agent")
    return [{ id: "people", label: null, contacts: e }];
  const r = e.filter((d) => d.type === "agent"), a = e.filter((d) => d.type === "asset_agent"), o = r.filter((d) => !hi(d)), i = r.filter((d) => hi(d)), l = a.filter((d) => d.relation !== "operator"), c = a.filter((d) => d.relation === "operator");
  return mi(n === "assets" ? [
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ] : [
    { id: "own_agents", label: "Own agents", contacts: o },
    { id: "org_agents", label: "Org agents", contacts: i },
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ]);
}
function vg(e) {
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
function _g(e) {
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
function xg(e) {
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
      for (const c of _g(l))
        n.has(c) || n.set(c, l);
  const r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const l of e.installs) {
    if ((l == null ? void 0 : l.enabled) === !1) continue;
    const c = un(l == null ? void 0 : l.oauthClientId);
    if (!c) continue;
    const d = l.target && typeof l.target == "object" ? l.target : {}, m = un(d.veId);
    if (!m) continue;
    const h = n.get(m);
    if (!h) continue;
    let v = r.get(c);
    v || (v = [], r.set(c, v), a.set(c, /* @__PURE__ */ new Set()));
    const I = String(h.id || "").trim();
    !I || a.get(c).has(I) || (a.get(c).add(I), v.push(h));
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
function Ig(e) {
  return e.filter((t) => t.agents.length > 0).map((t) => ({ id: `app:${t.clientId}`, label: t.label, contacts: t.agents }));
}
function pi(e, t = Date.now()) {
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
function gi(e) {
  return e === "agent" ? "Message agent" : "Direct message";
}
function yi(e, t) {
  return e !== "agent" ? "Search people…" : t === "assets" ? "Search assets…" : t === "apps" ? "Search app agents…" : "Search agents and assets…";
}
function Cg(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : t === "apps" ? "No app agents found" : "No agents found";
}
function kg(e) {
  return String(e.id || "").trim();
}
function bi(e) {
  const [t, n] = C(""), [r, a] = C(""), [o, i] = C("general"), [l, c] = C(!1);
  z(() => {
    e.open && (n(""), a(""), i("general"), c(!1));
  }, [e.open]), z(() => {
    if (!e.open) return;
    const g = (p) => {
      p.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", g), () => document.removeEventListener("keydown", g);
  }, [e.open, e.onClose]);
  const d = fe(() => {
    if (e.mode === "agent" && o === "apps")
      return Ig(e.apps || []).map((p) => ({
        ...p,
        contacts: fi(p.contacts, t)
      }));
    const g = fi(
      vg(yg(e.contacts, e.mode)),
      t
    );
    return bg(g, e.mode, o);
  }, [e.contacts, e.mode, e.apps, o, t]), m = fe(
    () => d.reduce((g, p) => g + p.contacts.length, 0),
    [d]
  ), h = fe(
    () => new Set((e.resumableContactIds || []).map((g) => String(g || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  if (!e.open) return null;
  const v = e.mode === "agent", I = (g) => e.onSelect({
    contact: g,
    name: r.trim(),
    forceNew: v ? !0 : l
  });
  return /* @__PURE__ */ u("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": gi(e.mode), children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__picker-backdrop", onClick: e.onClose }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ u("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ s("strong", { children: gi(e.mode) }),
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
              onChange: (g) => a(g.target.value)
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
              onChange: (g) => c(g.target.checked)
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
            placeholder: yi(e.mode, o),
            "aria-label": yi(e.mode, o),
            onChange: (g) => n(g.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          d.map((g) => /* @__PURE__ */ u("li", { className: "nexus-chat__picker-group", children: [
            g.label ? /* @__PURE__ */ s("div", { className: "nexus-chat__picker-group-label", children: g.label }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__picker-group-list", children: g.contacts.map((p) => {
              var y;
              const A = kg(p), b = v ? (y = e.lastByContactId) == null ? void 0 : y[A] : void 0;
              return /* @__PURE__ */ u("li", { className: "nexus-chat__picker-item", children: [
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": "false",
                    className: "nexus-chat__picker-row",
                    disabled: e.saving,
                    onClick: () => I(p),
                    children: [
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-avatar", children: p.avatarUrl ? /* @__PURE__ */ s(
                        $t,
                        {
                          src: p.avatarUrl,
                          alt: "",
                          fallback: cn(p.name)
                        }
                      ) : cn(p.name) }),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-name", children: p.name }),
                      e.mode === "dm" && h.has(A) ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
                      p.type === "asset_agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Asset" }) : null
                    ]
                  }
                ),
                v ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-row-actions", children: [
                  b && e.onOpenLast ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__picker-row-action",
                      disabled: e.saving,
                      title: `Open the last conversation (${pi(b.updatedAt)})`,
                      onClick: () => {
                        var _;
                        return (_ = e.onOpenLast) == null ? void 0 : _.call(e, p);
                      },
                      children: [
                        "Open last · ",
                        pi(b.updatedAt)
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
                      onClick: () => I(p),
                      children: "New Chat"
                    }
                  )
                ] }) : null
              ] }, p.id);
            }) })
          ] }, g.id)),
          m ? null : /* @__PURE__ */ s("li", { className: "nexus-chat__picker-empty", children: Cg(e.mode, o) })
        ] })
      ] })
    ] })
  ] });
}
function pa(e, t) {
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
async function Ng(e, t) {
  const n = (i, l) => e.send(i, l).catch(() => null), [r, a, o] = await Promise.all([
    n("anx.oauth2.grants.list", { limit: 100 }),
    n("anx.oauth2.org.grants.list", { limit: 100 }),
    n("anx.ai-agents.app-installs.list", {})
  ]);
  return xg({
    grants: [...pa(r, ["items", "grants"]), ...pa(a, ["items", "grants"])],
    installs: pa(o, ["installs"]),
    contacts: t
  });
}
function Ga(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function wg(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: Ga(t, n) };
  }).filter((t) => t.id);
}
function Sg(e) {
  return (e || []).filter((t) => t && t.type === "asset_agent").map((t) => {
    const n = String(t.assetId || ""), r = String(t.assetAgentKey || "");
    return {
      key: `asset_agent:${n}:${r}`,
      type: "asset_agent",
      id: n,
      assetAgentKey: r,
      label: Ga(t, r || n)
    };
  }).filter((t) => t.id && t.assetAgentKey);
}
function Ag(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: Ga(t, t.id) })).filter((t) => t.id);
}
const Nr = 30 * 24 * 3600, Tg = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(Nr), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function Mg(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : Nr;
}
function Eg(e) {
  const [t, n] = C(""), [r, a] = C([]), [o, i] = C([]), [l, c] = C([]), [d, m] = C(String(Nr));
  z(() => {
    e.open && (n(""), a([]), i([]), c([]), m(String(Nr)));
  }, [e.open]), z(() => {
    if (!e.open) return;
    const b = (y) => {
      y.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", b), () => document.removeEventListener("keydown", b);
  }, [e.open, e.onCancel]);
  const h = fe(() => wg(e.contacts), [e.contacts]), v = fe(() => Sg(e.contacts), [e.contacts]), I = fe(() => Ag(e.contacts), [e.contacts]), g = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const p = (b, y, _) => {
    y(b.includes(_) ? b.filter((x) => x !== _) : [...b, _]);
  }, A = () => {
    if (!g) return;
    const b = [
      ...r.map((_) => h.find((x) => x.key === _)).filter((_) => !!_).map((_) => ({ type: "agent", id: _.id, displayName: _.label })),
      ...o.map((_) => v.find((x) => x.key === _)).filter((_) => !!_).map((_) => ({
        type: "asset_agent",
        id: _.id,
        assetAgentKey: _.assetAgentKey,
        displayName: _.label
      }))
    ], y = l.map((_) => I.find((x) => x.key === _)).filter((_) => !!_).map((_) => ({ type: "user", id: _.id, displayName: _.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: b,
      participants: y,
      messageTtlSeconds: Mg(d),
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
              onChange: (b) => n(b.target.value),
              onKeyDown: (b) => {
                b.key === "Enter" && (b.preventDefault(), A());
              }
            }
          )
        ] }),
        h.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: h.map((b) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: r.includes(b.key),
                onChange: () => p(r, a, b.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: b.label })
          ] }, b.key)) })
        ] }) : null,
        v.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Asset agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: v.map((b) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: o.includes(b.key),
                onChange: () => p(o, i, b.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: b.label })
          ] }, b.key)) })
        ] }) : null,
        I.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "People" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: I.map((b) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
            /* @__PURE__ */ s(
              "input",
              {
                type: "checkbox",
                checked: l.includes(b.key),
                onChange: () => p(l, c, b.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: b.label })
          ] }, b.key)) })
        ] }) : null,
        /* @__PURE__ */ u("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ s("span", { children: "Message retention" }),
          /* @__PURE__ */ s("select", { value: d, onChange: (b) => m(b.target.value), children: Tg.map((b) => /* @__PURE__ */ s("option", { value: b.value, children: b.label }, b.value)) })
        ] }),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("div", { className: "nexus-chat__picker-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: e.saving, onClick: e.onCancel, children: "Cancel" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: !g,
              onClick: A,
              children: e.saving ? "Creating…" : "Create"
            }
          )
        ] })
      ] }) })
    ] })
  ] });
}
async function Rg(e, t, n) {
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
const nc = 25;
async function Pg(e, t) {
  const n = String(t.id || "").trim();
  if (!n) return null;
  let r;
  try {
    r = await e.listRooms();
  } catch {
    return null;
  }
  const a = String(t.name || "").trim().toLowerCase(), o = r.filter((i) => String(i.type || "") === "dm").filter((i) => a ? (Array.isArray(i.participantNames) ? i.participantNames : []).some((c) => String(c || "").trim().toLowerCase() === a) : !0).slice(0, nc);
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
async function Lg(e) {
  let t;
  try {
    t = await e.listRooms();
  } catch {
    return [];
  }
  const n = t.filter((a) => String(a.type || "") === "dm").slice(0, nc), r = /* @__PURE__ */ new Set();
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
async function Ug(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const o = await Pg(e, t);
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
async function $g(e, t) {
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
const Bg = 0.125, Dg = -2, Og = 3, rc = "anx-chat-text-scale-delta";
function hn(e) {
  return Number.isFinite(e) ? Math.max(Dg, Math.min(Og, Math.round(e))) : 0;
}
function Fg(e) {
  return 1 + hn(e) * Bg;
}
function jg(e, t = "14px") {
  const n = hn(e);
  return n === 0 ? null : `calc(${t} * ${Fg(n)})`;
}
function qg(e = 0) {
  try {
    const t = localStorage.getItem(rc);
    return t == null ? hn(e) : hn(Number(t));
  } catch {
    return hn(e);
  }
}
function Hg(e) {
  try {
    localStorage.setItem(rc, String(hn(e)));
  } catch {
  }
}
function Wg(e, t) {
  if (!e) return;
  const n = jg(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function zg(e) {
  var l, c;
  const t = !!((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) != null && c.trim()), n = Ju({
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
    highlightAgentId: Xu(e.highlightAgentId)
  };
}
function vi({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const a = Qu({ runs: e, ledger: t });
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
function _i({
  className: e,
  compact: t,
  ...n
}) {
  const r = $i(n);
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
function Vg(e) {
  var r, a, o;
  const t = (a = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && a.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? td(t, e.contactName) : ((o = e.contactName) == null ? void 0 : o.trim()) || "Nexus Chat",
    avatarUrl: ed((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: Zu({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function Kg(e) {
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
const xi = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], Gg = {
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
function Yg(e) {
  const t = Gg[e];
  return t || e.replace(/_/g, " ").replace(/\b\w/g, (n) => n.toUpperCase());
}
function Ii(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? null : e;
}
function Ci(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function ac(e) {
  const t = Ii(e.snapshot), r = (Array.isArray(t == null ? void 0 : t.categories) ? t.categories : []).map((m) => Ii(m)).filter((m) => !!m).map((m) => ({
    category: String(m.category || "other"),
    tokens: Ci(m.tokens) ?? 0,
    pct: Ci(m.pct) ?? 0
  })).filter((m) => m.tokens > 0 || m.pct > 0);
  let a = 25;
  const o = r.map((m, h) => {
    const v = Math.max(0, Math.min(100, Math.round(m.pct))), I = {
      category: m.category,
      label: Yg(m.category),
      pct: v,
      color: xi[h % xi.length] || "#aaaaaa",
      offset: a
    };
    return a -= v, I;
  }), i = nd({
    snapshot: t ?? null,
    tokensUsed: e.tokensUsed ?? null,
    maxContextTokens: e.maxContextTokens ?? null
  }), l = i.pct, c = i.label, d = (t == null ? void 0 : t.measured) !== !1 && Array.isArray(t == null ? void 0 : t.categories);
  return { pct: l, tokenLabel: c, slices: o, measured: d };
}
function Aa({ model: e }) {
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
function Jg({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, a] = C(!1), [o, i] = C(!1), [l, c] = C(null), d = e == null ? void 0 : e.usage, m = n ?? (e == null ? void 0 : e.conversationId) ?? null, h = !!(m && !(e != null && e.roomId) && (t != null && t.compactConversation)), v = ac({
    snapshot: d == null ? void 0 : d.contextSnapshot,
    tokensUsed: d == null ? void 0 : d.tokensUsed,
    maxContextTokens: d == null ? void 0 : d.maxContextTokens
  }), I = Ra(d), g = () => {
    !m || !t || (i(!0), c(null), t.compactConversation({ conversationId: m }).catch((p) => c(p instanceof Error ? p.message : "Compact failed")).finally(() => i(!1)));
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
        onClick: (p) => p.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => a(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Aa, { model: v }),
          v.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: v.slices.map((p) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: p.color } }),
              p.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              p.pct,
              "%"
            ] })
          ] }, p.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: v.tokenLabel }),
          I.hasAny ? /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(dn, { usage: d }) }) : null,
          h ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: o,
              onClick: g,
              children: o ? "Compacting…" : "Compact"
            }
          ) }) : null,
          l ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: l }) : null
        ]
      }
    ) }) : null
  ] });
}
function sc({
  levels: e,
  value: t,
  onChange: n
}) {
  if (e && !e.length) return null;
  const r = el(e), a = tl(t, e), o = Math.max(0, r.indexOf(a));
  return /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning-head", children: [
      /* @__PURE__ */ s("span", { children: "Reasoning" }),
      /* @__PURE__ */ s("span", { "data-nexus-reasoning": "", children: pr(a) })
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
        "aria-valuetext": pr(a),
        "data-nexus-reasoning": "",
        onChange: (i) => {
          const l = r[Number(i.target.value)];
          l && n(l);
        }
      }
    ),
    /* @__PURE__ */ s("div", { className: "nexus-chat__reasoning-stops", children: r.map((i) => /* @__PURE__ */ s("span", { className: i === a ? "is-active" : void 0, children: pr(i) }, i)) })
  ] });
}
const ki = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function ga(e) {
  const t = e.trim();
  if (!t || ki.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || ki.test(r) ? null : r;
}
function Xg(e) {
  const t = ga(e.label || "");
  if (t) return t;
  const n = ga(e.externalModelId || "");
  return n || ga(e.id || "");
}
function Qg(e) {
  const t = Pr(Lr(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function Zg(e) {
  if (!e) return null;
  const t = {
    name: Xg(e),
    author: Qg(e),
    price: Va(e),
    intel: Ka(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function ey(e, t, n) {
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
function ty(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function ny(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function ry({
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
  effectiveModel: h = null,
  modelsError: v = null,
  chat: I = null,
  conversationId: g = null
}) {
  const [p, A] = C(!1), [b, y] = C(!1), [_, x] = C(null), k = e == null ? void 0 : e.usage, S = g ?? (e == null ? void 0 : e.conversationId) ?? null, U = !!(S && !(e != null && e.roomId) && (I != null && I.compactConversation)), O = () => {
    !S || !I || (y(!0), x(null), I.compactConversation({ conversationId: S }).catch((B) => x(B instanceof Error ? B.message : "Compact failed")).finally(() => y(!1)));
  }, P = ac({
    snapshot: k == null ? void 0 : k.contextSnapshot,
    tokensUsed: k == null ? void 0 : k.tokensUsed,
    maxContextTokens: k == null ? void 0 : k.maxContextTokens
  }), w = t.length ? Zg(h ?? null) : null, E = ny(P), R = Ra(k), $ = ty({
    modelsError: v,
    modelCount: t.length,
    loading: n
  });
  return m === "advanced" ? /* @__PURE__ */ u("details", { className: "nexus-chat__advanced", open: void 0, children: [
    /* @__PURE__ */ s("summary", { children: "Advanced" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__advanced-body", children: [
      c ? d : null,
      /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(
        Cr,
        {
          models: t,
          value: r,
          loading: n,
          onChange: a
        }
      ) }),
      /* @__PURE__ */ s(
        sc,
        {
          levels: o,
          value: i,
          onChange: l
        }
      ),
      $ ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: v ? "alert" : void 0, children: $ }) : null,
      w ? /* @__PURE__ */ u("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        w.name ? /* @__PURE__ */ s("strong", { children: w.name }) : null,
        w.author ? /* @__PURE__ */ s("span", { children: w.author }) : null,
        w.price ? /* @__PURE__ */ s("span", { title: "Catalog price", children: w.price }) : null,
        w.intel ? /* @__PURE__ */ s("span", { title: "Intelligence score", children: w.intel }) : null
      ] }) : null,
      E ? /* @__PURE__ */ u("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ s(Aa, { model: P }),
        P.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: P.slices.map((B) => /* @__PURE__ */ u("li", { children: [
          /* @__PURE__ */ u("span", { children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: B.color } }),
            B.label
          ] }),
          /* @__PURE__ */ u("span", { children: [
            B.pct,
            "%"
          ] })
        ] }, B.category)) }) : P.tokenLabel && P.tokenLabel !== "—" ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: P.tokenLabel }) : null
      ] }) : null,
      R.hasAny ? /* @__PURE__ */ s("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ s(dn, { usage: k }) }) : null
    ] })
  ] }) : c ? d ? /* @__PURE__ */ s("div", { className: "nexus-chat__usage", "data-nexus-surface": "nexus-login", children: d }) : null : /* @__PURE__ */ u("div", { className: "nexus-chat__usage", children: [
    /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(Cr, { models: t, value: r, loading: n, onChange: a }) }),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__usage-bars-btn",
        "data-nexus-context": "",
        title: "Context usage and prompt-cache hit rate",
        onClick: () => A(!0),
        children: /* @__PURE__ */ s(dn, { usage: k, compact: !0 })
      }
    ),
    p ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => A(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (B) => B.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => A(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Aa, { model: P }),
          P.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: P.slices.map((B) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: B.color } }),
              B.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              B.pct,
              "%"
            ] })
          ] }, B.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: P.tokenLabel }),
          /* @__PURE__ */ s(dn, { usage: k }),
          U ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: b,
              onClick: O,
              children: b ? "Compacting…" : "Compact"
            }
          ) }) : null,
          _ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: _ }) : null
        ]
      }
    ) }) : null
  ] });
}
function ay(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function sy(e) {
  var l, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((d) => d.token && !t.has(d.key)), r = ((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) == null ? void 0 : c.trim()) || "", a = e.status || "active", o = [], i = [];
  return await Promise.all(
    n.map(async (d) => {
      try {
        const m = ay(
          await e.send(d, "anx.communicate.conversations.list", { limit: 50, status: a })
        ), h = Jf(m, ["conversations", "items", "rows"]);
        for (const v of h) {
          if (!v || typeof v != "object") continue;
          const I = Cl(v, {
            key: d.key,
            label: d.label,
            logo: cm(d),
            orgId: d.orgId
          });
          I && (r && !Nl([I], r).length || i.push(I));
        }
      } catch (m) {
        o.push(`${d.label}: ${m instanceof Error ? m.message : "Could not load conversations"}`);
      }
    })
  ), { rows: Sl(i), errors: o };
}
function oy(e) {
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
function iy(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  return t.data && typeof t.data == "object" ? t.data : t.responseObject && typeof t.responseObject == "object" ? t.responseObject : t;
}
function Ni(e) {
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
function ly(e) {
  return Array.isArray(e.messages) ? e.messages : Array.isArray(e.turns) ? e.turns : [];
}
async function wi(e) {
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
    return t.rehydrateTurns(Ni(a), { conversationId: r, detachStream: !0 }), { turnCount: a.length, via: "list" };
  if (n && e.expectsContent)
    try {
      const o = await n.send("anx.communicate.conversations.get", { conversationId: r });
      if (!(o && typeof o == "object" && "ok" in o && o.ok === !1)) {
        const l = ly(iy(o));
        if (l.length)
          return t.rehydrateTurns(Ni(l), { conversationId: r, detachStream: !0 }), { turnCount: l.length, via: "get" };
      }
    } catch {
    }
  return t.rehydrateTurns([], { conversationId: r, detachStream: !0 }), { turnCount: 0, via: "none" };
}
function Si(e) {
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
const cy = [];
function uy({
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
  onHomeOpenWidget: m,
  openFileRequest: h,
  onHomeInstallApp: v,
  onHomeGrant: I,
  features: g,
  collapsed: p,
  className: A,
  layout: b = "app",
  onPostToHost: y,
  onInboxEvent: _,
  locale: x,
  isAdmin: k,
  currentUserId: S,
  identities: U = cy,
  agentTarget: O = null,
  lockedAgent: P = null,
  highlightAgentId: w = null,
  conversationList: E,
  pageContext: R = null,
  tools: $,
  clientTools: B = null,
  pageTools: T = null,
  dataAccessTransport: D = "command",
  openQuestion: G = null,
  activePlan: K = null,
  onQuestionAnswered: pe,
  voiceInterruptPolicy: J = "skip_current",
  voiceIdleTimeoutMs: ce,
  speakFallback: W = null,
  chunkingConfig: ne = null,
  onError: oe,
  displayName: ue,
  avatarUrl: X,
  fallbackTransport: Ne = null,
  nexusUnavailable: xe = !1,
  nexusLogin: Q = null,
  modelPickerFilter: we,
  permissionSummary: Ce = null,
  workingOnLedger: Oe,
  onChatReady: st,
  grantUrl: Re,
  onOpenVoiceSettings: Vt,
  voiceCostMinor: Kt = null,
  voiceCostCurrency: Et = null
}) {
  var Os, Fs, js, qs, Hs, Ws, zs, Vs, Ks, Gs, Ys, Js, Xs;
  const It = V(null), Ze = V(oe), We = V(() => {
  });
  Ze.current = oe;
  const Ct = V(st);
  Ct.current = st;
  const Bt = V(null), gt = V(""), ge = fe(
    () => $d(g),
    [
      g == null ? void 0 : g.contacts,
      g == null ? void 0 : g.groups,
      g == null ? void 0 : g.aiGroups,
      g == null ? void 0 : g.userDatabases,
      g == null ? void 0 : g.modelPicker,
      g == null ? void 0 : g.modelPricing,
      g == null ? void 0 : g.publicEdgeBadges,
      g == null ? void 0 : g.agentContextDetails,
      g == null ? void 0 : g.agentApprovals,
      g == null ? void 0 : g.encryptionModes,
      g == null ? void 0 : g.spendLimits,
      g == null ? void 0 : g.calls,
      g == null ? void 0 : g.adminPanels
    ]
  ), nn = V(Ne);
  nn.current = Ne;
  const kt = V($);
  kt.current = $;
  const ot = V(B);
  ot.current = B;
  const Ke = V(T);
  Ke.current = T;
  const Me = V(we);
  Me.current = we;
  const Le = fe(() => {
    const f = P ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!f) return null;
    const N = X !== void 0 ? X || void 0 : f.avatarUrl;
    return rd({
      ...f,
      displayName: ue || f.displayName,
      avatarUrl: N
    });
  }, [
    P == null ? void 0 : P.virtualEmployeeId,
    P == null ? void 0 : P.displayName,
    P == null ? void 0 : P.avatarUrl,
    (Os = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Os.virtualEmployeeId,
    (Fs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Fs.displayName,
    (js = t == null ? void 0 : t.lockedAgent) == null ? void 0 : js.avatarUrl,
    e,
    ue,
    X
  ]), me = fe(
    () => zg({
      contacts: ge.contacts,
      groups: ge.groups,
      lockedAgent: Le,
      conversationList: E,
      highlightAgentId: w
    }),
    [ge.contacts, ge.groups, Le, E, w]
  ), Xe = V({}), Gt = V({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), H = fe(() => {
    var M, te;
    if (e) return e;
    const f = n || (t == null ? void 0 : t.client);
    if (!f)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const N = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (j) => {
        var ee, ie, _e, Pe;
        (ie = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onScaRequired) == null || ie.call(ee, j), (Pe = (_e = Xe.current).onScaRequired) == null || Pe.call(_e, j);
      },
      onDataAccessApproval: (j) => {
        var ee, ie, _e, Pe;
        (ie = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onDataAccessApproval) == null || ie.call(ee, j), (Pe = (_e = Xe.current).onDataAccessApproval) == null || Pe.call(_e, j);
      },
      onPermissionElevationRequired: (j) => {
        var ee, ie, _e, Pe;
        (ie = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onPermissionElevationRequired) == null || ie.call(ee, j), (Pe = (_e = Xe.current).onPermissionElevationRequired) == null || Pe.call(_e, j);
      },
      onClientToolRequest: async (j) => {
        var ee, ie, _e, Pe;
        await ((ie = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onClientToolRequest) == null ? void 0 : ie.call(ee, j)), await ((Pe = (_e = Xe.current).onClientToolRequest) == null ? void 0 : Pe.call(_e, j));
      },
      onPendingPause: (j) => {
        var ee, ie, _e, Pe;
        (ie = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onPendingPause) == null || ie.call(ee, j), (Pe = (_e = Xe.current).onPendingPause) == null || Pe.call(_e, j);
      },
      onModeChanged: (j) => {
        var ee, ie, _e, Pe;
        (ie = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onModeChanged) == null || ie.call(ee, j), (Pe = (_e = Xe.current).onModeChanged) == null || Pe.call(_e, j);
      },
      onError: (j) => {
        var Pe, ln, ir;
        (ln = (Pe = t == null ? void 0 : t.hooks) == null ? void 0 : Pe.onError) == null || ln.call(Pe, j);
        const ee = Kg(j), ie = Gt.current, _e = md({
          current: ie.sessionError,
          message: ee.message,
          code: ee.code,
          presence: ie.presence,
          nexusReplyDelivered: ie.nexusReplyDelivered
        });
        ie.sessionError = _e, We.current(_e), (ir = Ze.current) == null || ir.call(Ze, ee);
      }
    };
    return ad({
      ...t,
      client: f,
      hooks: N,
      features: { ...t == null ? void 0 : t.features, ...Bd(ge) },
      lockedAgent: Le ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: Ne,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (M = kt.current) != null && M.length ? kt.current : t == null ? void 0 : t.tools,
      clientTools: (te = ot.current) != null && te.length ? ot.current : t == null ? void 0 : t.clientTools,
      pageTools: Ke.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, ge, Le, Ne]);
  z(() => {
    H.setHostPageContext(R ?? null);
  }, [H, R]), z(() => {
    var f;
    (f = Ct.current) == null || f.call(Ct, H);
  }, [H]), z(() => {
    rh(H, Ke.current ?? null);
  }, [H, T]), z(() => {
    th(H, kt.current);
  }, [H, $]), z(() => {
    nh(H, ot.current);
  }, [H, B]);
  const re = n || (t == null ? void 0 : t.client), it = V(H);
  it.current = H;
  const Yt = V(re);
  Yt.current = re;
  const ye = V(null), [Ue, Nt] = C(sd());
  z(() => {
    if (!re || !O) return;
    let f = !1;
    return od(re).resolve(O).then((M) => {
      f || Nt((te) => id(te, M.data));
    }).catch((M) => {
      const te = M && typeof M == "object" && "code" in M ? String(M.code) : "", j = M && typeof M == "object" && "httpStatus" in M ? Number(M.httpStatus) : void 0, ee = M && typeof M == "object" && "switchOffer" in M ? M.switchOffer : null;
      f || Nt((ie) => ld(ie, { httpStatus: j, code: te, switchOffer: ee }));
    }), () => {
      f = !0;
    };
  }, [re, O]);
  const { state: le, panel: q } = Od(H), yt = le.pendingPause ?? null, [ft, ct] = C("none"), [bt, wt] = C(!1), [vt, St] = C(!1), [L, Y] = C(!1), [Z, he] = C(!1), [ve, Se] = C(!1), [Qe, $e] = C(null), [ze, et] = C(null), [tt, Ve] = C([]), [Ln, Un] = C([]), [rn, bn] = C(null), [Rt, an] = C("chat"), [Ur, vn] = C(!1), [Pt, $r] = C(x || "en"), [F, ae] = C(r), [be, Ae] = C([]), [nt, Be] = C(null), [Fe, mt] = C([]), [Ya, $n] = C(!1), [Bn, Ja] = C([]), [sn, _n] = C(null), [je, Xa] = C(null), [xn, Qa] = C(!1), [Dn, ic] = C(() => qg(0)), [Dt, Br] = C("background"), [lc, Za] = C(!1), [qe, Dr] = C([]), es = V([]);
  es.current = qe;
  const [Or, On] = C(null), [cc, Fr] = C(null), [uc, Fn] = C([]), [In, jr] = C(!1), [rt, Ot] = C(null);
  z(() => {
    if (!rt || qe.some((N) => N.id === rt)) return;
    const f = qe.find((N) => N.modelRef === rt);
    f && Ot(f.id);
  }, [qe, rt]);
  const [ts, jn] = C("xhigh"), [ns, rs] = C([]), [as, qn] = C(null), [dc, Hn] = C(null), [hc, ss] = C(!1), [fc, Wn] = C(null), [mc, qr] = C(!1), [pc, os] = C(!1), [zn, Hr] = C(!1), [Cn, on] = C(!1), [At, is] = C(null), [ls, gc] = C(!0), [Vn, Kn] = C(null), [Gn, Yn] = C(null), [cs, kn] = C([]), [us, yc] = C(
    null
  ), [Nn, ds] = C(null);
  We.current = ds;
  const hs = se((f) => {
    if (Bt.current = f, !f || !gt.current) return;
    const N = gt.current;
    gt.current = "", f(N);
  }, []), fs = se((f) => {
    const N = Bt.current;
    if (N) {
      N(f);
      return;
    }
    gt.current = Wi(gt.current, f);
  }, []), Jt = (q == null ? void 0 : q.contactId) || le.selectedAgentId, Xt = fe(() => {
    const f = wl(Fe, le.contacts);
    return me.conversationList !== "drawer" || !Le ? f : Nl(f, Le.virtualEmployeeId);
  }, [Fe, le.contacts, me.conversationList, Le]), De = Xt.find((f) => f.id === sn) || null, ms = fe(() => {
    var j;
    const f = /* @__PURE__ */ new Set(), N = (j = q == null ? void 0 : q.turns) != null && j.length ? q.turns : le.turns;
    for (const ee of N)
      for (const ie of ee.toolEvents || [])
        if (ie.status === "needs_approval") {
          const _e = String(ee.conversationId || "");
          _e && f.add(_e);
        }
    const M = (q == null ? void 0 : q.conversationId) || le.conversationId || "";
    return f.size || !M ? Array.from(f) : N.some(
      (ee) => (ee.toolEvents || []).some((ie) => ie.status === "needs_approval")
    ) ? [M] : [];
  }, [q == null ? void 0 : q.turns, q == null ? void 0 : q.conversationId, le.turns, le.conversationId]), Jn = An(le.contacts, Jt || (De == null ? void 0 : De.contactId) || "") || null, Te = Jn || (De ? {
    id: De.contactId || De.conversationId,
    name: De.title,
    type: De.kind === "agent" ? "agent" : De.kind === "human" ? "user" : "group",
    avatarUrl: De.avatarUrl,
    agentId: De.kind === "agent" ? De.contactId : null
  } : null), ps = An(le.contacts, rn || "") || null, de = (q == null ? void 0 : q.conversationId) || le.conversationId, Wr = ge.homeDashboard !== !1 && b !== "column", bc = Wr && !p && (bt || !de && !je), zr = V(null), vc = fe(() => l || (t != null && t.cacheAdapter ? io(t.cacheAdapter) : (zr.current || (zr.current = io(new cd())), zr.current)), [l, t == null ? void 0 : t.cacheAdapter]), lt = fe(() => U.find((f) => f.key === (De == null ? void 0 : De.identityKey)) || U.find((f) => f.token) || null, [U, De == null ? void 0 : De.identityKey]), _c = fe(
    () => {
      const f = (lt == null ? void 0 : lt.userId) || S || void 0, N = (lt == null ? void 0 : lt.orgId) || void 0;
      return {
        key: `${f || "anon"}:${N || "personal"}`,
        userId: f,
        orgId: N,
        locale: Pt
      };
    },
    [lt, S, Pt]
  ), xc = fe(() => {
    const f = re;
    return {
      async send(N, M, te) {
        if (!f) throw new Error("The chat client is not connected");
        return lt && f.updateAuth && f.updateAuth({
          identity: {
            token: lt.token,
            userId: lt.userId,
            orgId: lt.orgId,
            role: lt.role,
            deviceId: lt.deviceId
          }
        }), f.send(N, M, te);
      }
    };
  }, [re, lt]), gs = (((qs = q == null ? void 0 : q.usage) == null ? void 0 : qs.displayCostMinor) ?? ((Hs = q == null ? void 0 : q.usage) == null ? void 0 : Hs.costCents) ?? 0) + (Kt ?? 0), ys = gs > 0 ? Pl(
    gs,
    ((Ws = q == null ? void 0 : q.usage) == null ? void 0 : Ws.displayCurrency) ?? Et ?? null
  ) : null, Xn = wr(de), Qn = Xn.autoVoice, bs = fe(() => {
    const f = de || "", N = f && Xt.find((M) => M.conversationId === f) || (De && (!f || De.conversationId === f) ? De : null);
    return N != null && N.ownerAttribution ? Ca(N, !1) : null;
  }, [De, de, Xt]), pt = le.history, vs = se(() => {
    H.loadOlderHistory({ conversationId: de || void 0 });
  }, [H, de]), wn = fe(() => {
    if (!je) return null;
    const f = !!je.contactId;
    return {
      id: je.contactId || je.conversationId || "",
      name: je.title,
      type: je.roomId ? "group" : f ? "agent" : "user",
      avatarUrl: je.avatarUrl,
      agentId: null
    };
  }, [je]), Vr = fe(() => {
    if (!je) return !1;
    const f = (q == null ? void 0 : q.conversationId) || le.conversationId || "", N = (q == null ? void 0 : q.roomId) || "";
    return !f && !N ? !1 : !!(je.conversationId && je.conversationId === f || je.roomId && je.roomId === N);
  }, [q == null ? void 0 : q.conversationId, q == null ? void 0 : q.roomId, je, le.conversationId]), Qt = Vr ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...wn, avatarUrl: (wn == null ? void 0 : wn.avatarUrl) || (Te == null ? void 0 : Te.avatarUrl) || null }
  ) : Te || wn;
  z(() => {
    if (!je) return;
    const f = (q == null ? void 0 : q.conversationId) || le.conversationId || "", N = (q == null ? void 0 : q.roomId) || "";
    !f && !N || Vr || je.roomId && !f || je.conversationId && !N || Xa(null);
  }, [q == null ? void 0 : q.conversationId, q == null ? void 0 : q.roomId, Vr, je, le.conversationId]);
  const _s = fe(() => {
    var f;
    return sn || (de ? ((f = Xt.find((N) => N.conversationId === de)) == null ? void 0 : f.id) ?? null : null);
  }, [sn, de, Xt]), Ge = Vg({
    lockedAgent: Le,
    contactName: ue || (Qt == null ? void 0 : Qt.name),
    contactSelected: !!Qt,
    serverAvatarUrl: Qt == null ? void 0 : Qt.avatarUrl,
    hostAvatarUrl: X,
    fallback: xe
  }), Ft = fe(() => {
    const f = qe.find((N) => N.id === rt);
    return f ? ud(
      f.externalModelId || f.id,
      f.category,
      f.capabilities
    ) ?? [] : null;
  }, [qe, rt]), Zn = fe(
    () => dd((q == null ? void 0 : q.turns) || le.turns),
    [q == null ? void 0 : q.turns, le.turns]
  ), er = fe(
    () => Ce ? $i(Ce) : null,
    [Ce]
  ), tr = fe(
    () => Ft && !Ft.length ? null : tl(ts, Ft),
    [ts, Ft]
  ), xs = fe(
    () => Rp(rt, qe),
    [rt, qe]
  ), Kr = !!(q != null && q.streaming || le.streaming), Is = V(null);
  Is.current = de ?? null;
  const Cs = V(null);
  z(() => {
    let f = H.getState().streaming;
    return H.subscribe(() => {
      const N = H.getState();
      f && !N.streaming && (Cs.current = {
        conversationId: N.conversationId ?? null,
        at: Date.now()
      }), f = N.streaming;
    });
  }, [H]);
  const Ic = se(
    (f) => {
      var Zs, eo;
      const N = (f == null ? void 0 : f.data) || {}, M = typeof N.conversationId == "string" ? N.conversationId : "";
      if (!M) return;
      const te = typeof N.unreadDelta == "number" ? N.unreadDelta : 0, j = typeof N.kind == "string" ? N.kind : "", ee = !!te || j === "message" || j === "new_message", ie = it.current.getState(), _e = ie.turns[ie.turns.length - 1], Pe = !!(_e && _e.role === "assistant" && (_e.text || "").trim()), ln = Cs.current, ir = Pe && (ie.streaming || !!(ln && ln.conversationId === M && Date.now() - ln.at < 1e4));
      if (typeof N.generationInProgress == "boolean" || j === "generation") {
        const en = N.generationInProgress === !0;
        if (mt(
          (tn) => tn.map(
            (Sn) => Sn.conversationId === M ? { ...Sn, streaming: en, updatedAt: Date.now() } : Sn
          )
        ), !ee) {
          en || (Zs = ye.current) == null || Zs.call(ye), _ == null || _(f);
          return;
        }
      }
      if (!ee) return;
      const Qs = typeof N.preview == "string" ? N.preview : "";
      mt(
        (en) => en.map(
          (tn) => tn.conversationId === M ? {
            ...tn,
            unreadCount: Math.max(0, (tn.unreadCount || 0) + (te || 0)),
            ...Qs ? { summary: Qs } : {},
            updatedAt: Date.now()
          } : tn
        )
      );
      const Pc = Is.current === M, Lc = typeof document > "u" || document.visibilityState === "visible";
      if (Pc && Lc) {
        const en = typeof N.messageId == "string" ? N.messageId : null;
        !(en ? it.current.getState().turns.some((Sn) => Sn.id === en) : !1) && !ir && wi({
          chat: it.current,
          client: Yt.current,
          conversationId: M,
          expectsContent: !0
        });
      } else
        (eo = ye.current) == null || eo.call(ye);
      _ == null || _(f);
    },
    [H, re, _]
  ), Ee = Fd({
    chat: H,
    client: re,
    conversationId: de,
    contactId: Jt,
    contactStatus: Jn == null ? void 0 : Jn.contactStatus,
    streaming: Kr,
    nexusUnavailable: xe,
    fallbackTransport: Ne,
    onInboxEvent: Ic
  });
  Gt.current = {
    presence: Ee.presence,
    nexusReplyDelivered: Ee.nexusReplyDelivered,
    sessionError: Nn
  }, z(() => {
    Ee.presence !== "online" && !Ee.nexusReplyDelivered || ds((f) => f && hd(f) ? null : f);
  }, [Ee.nexusReplyDelivered, Ee.presence]);
  const Zt = se(
    (f) => {
      yc(f), y == null || y({
        type: "scaRequired",
        authRequestId: f.authRequestId,
        command: f.command
      });
    },
    [y]
  );
  z(() => {
    Xe.current.onScaRequired = Zt, Xe.current.onDataAccessApproval = (f) => {
      const N = Si(f);
      N && Yn(N);
    }, Xe.current.onPermissionElevationRequired = (f) => {
      kn(
        (N) => si(
          N,
          ai([f], {
            conversationId: de,
            callId: (f == null ? void 0 : f.callId) ?? null
          })[0] ?? f
        )
      );
    }, Xe.current.onClientToolRequest = async (f) => {
      Kn(f);
    };
  }, [Zt, de]), z(() => {
    kn([]);
  }, [de]), z(() => {
    if (!Ge.mountGrants || !(re != null && re.send) || !de) return;
    let f = !1;
    return (async () => {
      try {
        const [N, M] = await Promise.all([
          re.send("anx.ai-agents.elevations.list", {
            conversationId: de,
            status: ["pending"]
          }),
          re.send("anx.communicate.conversations.get", { conversationId: de }).catch(() => null)
        ]);
        if (f) return;
        const te = ec(lg(N)), j = M && typeof M == "object" ? M.responseObject ?? M.data ?? M : null, ee = j && typeof j == "object" ? (() => {
          const ie = j, _e = typeof ie.pendingClientToolCallId == "string" ? ie.pendingClientToolCallId : "", Pe = ie.pendingPause && typeof ie.pendingPause.callId == "string" ? ie.pendingPause.callId : "";
          return _e || Pe;
        })() : "";
        kn(
          ai(te, {
            conversationId: de,
            callId: ee || null
          })
        );
      } catch {
      }
    })(), () => {
      f = !0;
    };
  }, [Ge.mountGrants, re, de]), z(() => {
    if (!(t != null && t.hooks)) return;
    const f = t.hooks, N = { ...f };
    return f.onScaRequired = (M) => {
      var te;
      (te = N.onScaRequired) == null || te.call(N, M), Zt(M);
    }, f.onDataAccessApproval = (M) => {
      var j;
      (j = N.onDataAccessApproval) == null || j.call(N, M);
      const te = Si(M);
      te && Yn(te);
    }, f.onPermissionElevationRequired = (M) => {
      var te;
      (te = N.onPermissionElevationRequired) == null || te.call(N, M), kn((j) => si(j, M));
    }, f.onClientToolRequest = async (M) => {
      var te;
      await ((te = N.onClientToolRequest) == null ? void 0 : te.call(N, M)), Kn(M);
    }, () => {
      Object.assign(f, N);
    };
  }, [t, Zt]), z(() => {
    It.current && F && Oi(It.current, F);
  }, [F]), z(() => {
    Wg(It.current, Dn);
  }, [Dn]);
  const ks = se(() => {
    de && Tt.setAutoVoice(de, !Qn);
  }, [de, Qn]), Ns = se((f) => {
    ic((N) => {
      const M = Math.max(-2, Math.min(3, f));
      return M === N ? N : (Hg(M), M);
    });
  }, []), at = se(async () => {
    if (!me.showConversationList) return;
    const f = me.conversationList === "drawer" ? Le : null;
    Be(null);
    const N = !!(U.length && re);
    try {
      await H.loadContacts();
    } catch (M) {
      if (Be(M instanceof Error ? M.message : "Could not load contacts"), !N) return;
    }
    if (N) {
      $n(!0);
      try {
        const M = await sy({
          identities: U,
          hiddenKeys: Bn,
          lockedAgent: f,
          status: xn ? "archived" : "active",
          send: oy(re)
        });
        mt(M.rows), M.errors.length && !M.rows.length ? Be(M.errors.join(" ")) : M.errors.length && Be(M.errors[0]);
      } catch (M) {
        Be(M instanceof Error ? M.message : "Could not load conversations");
      } finally {
        $n(!1);
      }
      return;
    }
    $n(!0);
    try {
      try {
        const M = await H.listConversations({
          status: xn ? "archived" : "active",
          limit: 100
        });
        Ae(f ? ao(M, f) : M), mt(
          mm(
            f ? ao(M, f) : M,
            H.getState().contacts
          )
        );
      } catch (M) {
        Ae([]), mt([]), Be(M instanceof Error ? M.message : "Could not load conversations");
      }
    } finally {
      $n(!1);
    }
  }, [H, me.showConversationList, me.conversationList, re, U, Bn, Le == null ? void 0 : Le.virtualEmployeeId, xn]);
  ye.current = at, z(() => {
    me.conversationList === "drawer" && !Cn || at();
  }, [at, me.conversationList, Cn]), z(() => {
    !me.showContactsTab && me.showRoomsTab && ct("rooms"), !me.showContactsTab && !me.showRoomsTab && ct("none");
  }, [me.showContactsTab, me.showRoomsTab]);
  const ws = se(
    async (f) => {
      if (wt(!1), Le && !Ta(
        {
          virtualEmployeeId: f.virtualEmployeeId,
          agentId: f.agentId,
          contactId: f.contactId,
          id: f.contactId
        },
        Le.virtualEmployeeId
      ))
        return;
      me.showConversationDrawer && on(!1);
      const N = U.find((ie) => ie.key === f.identityKey), M = re;
      N && (M != null && M.updateAuth) && M.updateAuth({
        identity: {
          token: N.token,
          userId: N.userId,
          orgId: N.orgId,
          role: N.role,
          deviceId: N.deviceId
        }
      }), _n(f.id), me.showConversationDrawer && on(!1);
      const te = dm(
        f,
        (ie) => An(H.getState().contacts, ie)
      );
      Xa({
        title: f.title,
        avatarUrl: f.avatarUrl,
        contactId: te ?? f.contactId ?? null,
        conversationId: f.conversationId || null,
        roomId: f.roomId
      });
      const j = f.lastModelId ?? null, ee = j ? qe.find((ie) => ie.id === j || ie.modelRef === j) : null;
      if (Ot((ee == null ? void 0 : ee.id) ?? j), f.roomId && !f.conversationId) {
        H.rehydrateTurns([], { roomId: f.roomId, detachStream: !0 });
        try {
          await H.streamInit({ roomId: f.roomId });
        } catch (ie) {
          Be(ie instanceof Error ? ie.message : "Could not open the room");
        }
        return;
      }
      if (!(!f.conversationId || !re))
        try {
          await wi({
            chat: H,
            client: re,
            conversationId: f.conversationId,
            expectsContent: f.messageCount > 0 || !!f.summary
          }), await H.streamInit({ conversationId: f.conversationId, contactId: te });
        } catch (ie) {
          Be(ie instanceof Error ? ie.message : "Could not open conversation");
        }
    },
    [H, me.showConversationDrawer, re, U, Le, qe]
  ), nr = se(
    async (f, N) => {
      const M = await H.resetConversation(f, N || void 0);
      H.rehydrateTurns([], { conversationId: M.conversationId, detachStream: !0 }), await H.streamInit({ conversationId: M.conversationId, contactId: f.id }), H.observeSubAgents({ conversationId: M.conversationId });
    },
    [H]
  ), Ss = se(
    async (f, N) => {
      Be(null);
      const M = re, te = U.find((j) => j.key === N.identityKey);
      te && (M != null && M.updateAuth) && M.updateAuth({
        identity: {
          token: te.token,
          userId: te.userId,
          orgId: te.orgId,
          role: te.role,
          deviceId: te.deviceId
        }
      });
      try {
        if (f === "rename") {
          const ee = (window.prompt("Rename conversation", N.title) || "").trim();
          if (!ee || ee === N.title) return;
          N.kind === "group" || N.kind === "room" ? await H.updateRoom({ roomId: N.conversationId, name: ee }) : re && await re.send("anx.communicate.conversations.update", {
            conversationId: N.conversationId,
            title: ee
          });
        } else if (f === "archive")
          await H.archiveConversation(N.conversationId);
        else if (f === "delete")
          await H.deleteConversation(N.conversationId);
        else if (f === "reset") {
          const j = An(H.getState().contacts, N.contactId || "");
          j && await nr(j, N.conversationId);
        } else f === "leave_group" && await H.leaveRoom({ roomId: N.conversationId, action: "leave" });
        await at();
      } catch (j) {
        Be(j instanceof Error ? j.message : "The action failed");
      }
    },
    [H, re, U, at, nr]
  ), As = se(
    (f) => {
      if ($e(null), et(null), f === "new-group") {
        if (!me.showRoomsTab) return;
        he(!0);
        return;
      }
      if (me.showContactsTab) {
        if (f === "new-agent") {
          St(!0);
          return;
        }
        Y(!0), Lg(H).then(Ve).catch(() => Ve([]));
      }
    },
    [H, me.showContactsTab, me.showRoomsTab]
  ), Cc = se(
    async (f) => {
      Se(!0), $e(null);
      try {
        await Rg(H, f.contact, { title: f.name }), St(!1), _n(null), await at();
      } catch (N) {
        $e(N instanceof Error ? N.message : "Could not start the conversation");
      } finally {
        Se(!1);
      }
    },
    [H, at]
  ), Ts = V(le.contacts);
  Ts.current = le.contacts, z(() => {
    if (!vt || !re) return;
    let f = !1;
    return Ng(re, Ts.current).then((N) => {
      f || Un(N);
    }).catch(() => {
      f || Un([]);
    }), () => {
      f = !0;
    };
  }, [vt, re]);
  const kc = fe(() => {
    const f = {};
    for (const N of Fe) {
      const M = String(N.contactId || "").trim();
      if (!M || !N.conversationId) continue;
      const te = f[M];
      (!te || N.updatedAt > te.updatedAt) && (f[M] = { conversationId: N.conversationId, updatedAt: N.updatedAt });
    }
    return f;
  }, [Fe]), Nc = se(
    async (f) => {
      Se(!0), $e(null);
      try {
        await Wt(H, f.id, f, { forceNew: !1 }), St(!1), _n(null), await at();
      } catch (N) {
        $e(N instanceof Error ? N.message : "Could not open the conversation");
      } finally {
        Se(!1);
      }
    },
    [H, at]
  ), wc = se(
    async (f) => {
      Se(!0), $e(null);
      try {
        await Ug(H, f.contact, {
          title: f.name,
          forceNew: f.forceNew
        }), Y(!1), _n(null), await at();
      } catch (N) {
        $e(N instanceof Error ? N.message : "Could not start the direct message");
      } finally {
        Se(!1);
      }
    },
    [H, at]
  ), Sc = se(
    async (f) => {
      Se(!0), $e(null);
      try {
        const { roomId: N, inviteCode: M } = await $g(H, f);
        _n(null), await at(), M ? et({ token: M, expiresAt: "" }) : he(!1);
      } catch (N) {
        $e(N instanceof Error ? N.message : "Could not create the room");
      } finally {
        Se(!1);
      }
    },
    [H, at]
  );
  z(() => {
    const f = window.localStorage, N = po(f);
    N != null && Hr(N), is(Eh(f));
    let M = !1;
    return Dh().then((te) => {
      M || gc(te);
    }), () => {
      M = !0;
    };
  }, []), z(() => {
    const f = !!(de || Jt || sn), N = window.matchMedia("(max-width: 720px)").matches;
    Th({
      stored: po(window.localStorage),
      narrow: N,
      threadOpen: f
    }) === !0 && Hr(!0);
  }, [Jt, sn, de]), z(() => {
    if (xe) {
      Dr([]), On(null), Fr(null), Fn([]), jr(!1);
      return;
    }
    let f = !1;
    jr(!0), On(null);
    const N = (Te == null ? void 0 : Te.virtualEmployeeId) || void 0;
    return (re ? Ep(re, { employeeId: N }) : H.listAvailableModels().then(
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
      if (f) return;
      const j = Me.current, ee = j ? te.filter(j) : te;
      Dr(ee), On(null), Fr(((_e = te.defaultModelId) == null ? void 0 : _e.trim()) || null);
    }).catch((te) => {
      if (!f) {
        Dr([]), Fr(null);
        const j = te instanceof Error ? te.message.trim() : "";
        On(j || "Models could not be loaded.");
      }
    }).finally(() => {
      f || jr(!1);
    }), () => {
      f = !0;
    };
  }, [H, re, Te == null ? void 0 : Te.virtualEmployeeId, xe]), z(() => {
    if (!re || xe) {
      Fn([]);
      return;
    }
    let f = !1;
    return Pi(re, "stt").then((N) => {
      f || Fn(
        N.map((M) => {
          var te;
          return {
            id: M.id,
            label: M.displayName,
            externalModelId: M.externalModelId || void 0,
            capabilities: (te = M.capabilities) != null && te.length ? M.capabilities : ["stt"],
            category: "stt",
            modalityTransport: M.modalityTransport
          };
        })
      );
    }).catch((N) => {
      console.warn("anx.chat.stt models failed", N instanceof Error ? N.message : N), f || Fn([]);
    }), () => {
      f = !0;
    };
  }, [re, xe]), z(() => {
    xe || H.observeSubAgents({ conversationId: de || null });
  }, [H, de, xe]);
  const Gr = se(async () => {
    var f, N, M, te;
    if (!(re != null && re.send) || !de) {
      Hn(null);
      return;
    }
    ss(!0), Wn(null);
    try {
      const j = await re.send("anx.workspace.list", {
        conversationId: de
      });
      if ((j == null ? void 0 : j.ok) === !1) {
        Wn(j.message || "Failed to list workspace"), Hn(null);
        return;
      }
      const ee = ((f = j == null ? void 0 : j.data) == null ? void 0 : f.items) || ((N = j == null ? void 0 : j.data) == null ? void 0 : N.workspaces) || ((M = j == null ? void 0 : j.responseObject) == null ? void 0 : M.items) || ((te = j == null ? void 0 : j.responseObject) == null ? void 0 : te.workspaces) || [];
      Hn(Array.isArray(ee) && ee[0] ? ee[0] : null);
    } catch (j) {
      Wn(j instanceof Error ? j.message : String(j)), Hn(null);
    } finally {
      ss(!1);
    }
  }, [re, de]);
  z(() => {
    Gr();
  }, [Gr]), z(() => {
    if (!y) return;
    const f = le.contacts.reduce((N, M) => N + (M.unreadCount || 0), 0);
    y({ type: "unread", count: f });
  }, [y, le.contacts]), z(() => {
    if (!y) return;
    let f = null;
    return f = Hi({
      postToHost: y,
      onFromHost: (N) => {
        var M, te;
        if (N.type === "theme" && ae(N.theme), N.type === "locale" && $r(N.locale), N.type === "route" && (an(N.route === "scene" ? "scene" : "chat"), N.route === "scene" && vn(!0)), N.type === "appRoute" && H.setAppRouteContext(N.context), N.type === "wakeUnlock" && ((M = H.setWakeUnlocked) == null || M.call(H, N.unlocked)), N.type === "openContact" && N.contactId) {
          if (Le && N.contactId !== Le.virtualEmployeeId) return;
          Wt(H, N.contactId).then((j) => {
            const ee = j.lastModelId ?? null, ie = ee ? es.current.find((_e) => _e.id === ee || _e.modelRef === ee) : null;
            Ot((ie == null ? void 0 : ie.id) ?? ee);
          });
        }
        if (N.type === "prefillComposer") {
          const j = (te = N.contactId) == null ? void 0 : te.trim(), ee = Le && j && j !== Le.virtualEmployeeId ? { ...N, contactId: void 0 } : N;
          eh({
            chat: H,
            message: ee,
            ensureChatRoute: () => an("chat"),
            applyDraft: fs
          });
        }
      }
    }), () => f == null ? void 0 : f.dispose();
  }, [fs, H, Le, y]);
  const jt = se((f) => {
    const N = `${f.id}:${f.name}`;
    rs((M) => M.some((te) => te.tabId === N) ? M : [...M, { ...f, tabId: N }]), qn(N);
  }, []), rr = (h == null ? void 0 : h.token) ?? 0, Ms = V(0);
  z(() => {
    !h || !rr || Ms.current !== rr && (Ms.current = rr, jt(h.file));
  }, [h, rr, jt]);
  const Es = se((f) => {
    rs((N) => {
      const M = N.filter((te) => te.tabId !== f);
      return qn((te) => {
        var j;
        return te !== f ? te : ((j = M[M.length - 1]) == null ? void 0 : j.tabId) || null;
      }), M;
    });
  }, []), Ac = se(async () => {
    Te && await nr(Te, de);
  }, [Te, de, nr]), Rs = qe.find((f) => f.id === rt) || null, Tc = ey(qe, rt, cc), Ye = Sh({
    prefs: At,
    phoneAvailable: ls,
    models: [...qe, ...uc],
    directSupported: mo(Rs),
    preferWorkload: (At == null ? void 0 : At.method) !== "phone"
  }), Ps = fd(Ye.sttModel), ar = Ma(qe), sr = (f) => {
    is(f), Rh(window.localStorage, f);
  }, Mc = () => {
    Hr((f) => {
      const N = !f;
      return Ah(window.localStorage, N), N;
    });
  }, Ls = a == null ? void 0 : a.header, Us = a == null ? void 0 : a.headerActions, $s = a == null ? void 0 : a.empty, Ec = ge.adminPanels && Rt === "admin", Yr = (zs = q == null ? void 0 : q.turns) != null && zs.length ? q.turns : le.turns, Bs = me.showConversationDrawer && Cn && !p ? /* @__PURE__ */ s("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => on(!1), children: /* @__PURE__ */ u(
    "aside",
    {
      className: "nexus-chat__past-dialog",
      role: "dialog",
      "aria-label": "Past conversations",
      onClick: (f) => f.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__past-dialog-head", children: [
          /* @__PURE__ */ s("strong", { children: "Past conversations" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => on(!1), children: "Close" })
        ] }),
        /* @__PURE__ */ s(
          di,
          {
            identities: U,
            hiddenKeys: Bn,
            rows: Xt,
            loading: Ya,
            error: nt,
            activeRowId: _s,
            activityConnectionStatus: Ee.presence,
            pendingApprovalConversationIds: ms,
            archivedActive: xn,
            onToggleIdentity: (f) => Ja(
              (N) => N.includes(f) ? N.filter((M) => M !== f) : [...N, f]
            ),
            onOpen: (f) => void ws(f),
            onRetry: () => void at(),
            onOpenArchived: () => Qa((f) => !f),
            onNewConversation: As,
            onRowAction: (f, N) => void Ss(f, N)
          }
        )
      ]
    }
  ) }) : null, Ds = Ge.mountGrants && cs.length ? /* @__PURE__ */ s(
    Zl,
    {
      prompts: cs,
      client: re,
      chat: H,
      conversationId: de,
      onChange: kn,
      onSca: Zt
    }
  ) : null;
  if (b === "column")
    return /* @__PURE__ */ u(
      "div",
      {
        ref: It,
        className: `nexus-chat nexus-chat--column${A ? ` ${A}` : ""}`,
        lang: Pt,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-bar", children: [
            me.showConversationDrawer ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__past",
                "aria-label": "Past conversations",
                "aria-expanded": Cn,
                onClick: () => on((f) => !f),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ s("span", {}),
            /* @__PURE__ */ s(Jg, { panel: q, chat: H, conversationId: de })
          ] }),
          Bs,
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-thread", children: [
            Zn.length || Oe && Oe.length ? /* @__PURE__ */ s(vi, { runs: Zn, ledger: Oe }) : null,
            er && !so(er) ? /* @__PURE__ */ u("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ s("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ s(_i, { ...Ce || {} })
            ] }) : null,
            Nn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Nn }) }) : null,
            Ge.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ s(ri, { info: us }),
              Vn ? /* @__PURE__ */ s(
                Jo,
                {
                  request: Vn,
                  chat: H,
                  onResolved: () => Kn(null)
                }
              ) : null,
              Gn ? /* @__PURE__ */ s(
                Zo,
                {
                  prompt: Gn,
                  client: re,
                  dataAccessTransport: D,
                  conversationId: de,
                  chat: H,
                  onResponded: () => Yn(null),
                  onSca: Zt
                }
              ) : null,
              yt ? /* @__PURE__ */ s(
                Vo,
                {
                  card: yt,
                  chat: H,
                  onResolved: () => {
                  }
                }
              ) : null,
              G ? /* @__PURE__ */ s(
                Go,
                {
                  question: G,
                  chat: H,
                  conversationId: de,
                  onAnswered: pe
                }
              ) : null
            ] }) : null,
            K ? /* @__PURE__ */ s(Yo, { plan: Ko(K) }) : null,
            Ge.mountApprovals ? /* @__PURE__ */ s(Mo, { chat: H, turns: Yr }) : null,
            Ge.mountSubagents ? /* @__PURE__ */ s(Po, { chat: H, client: re, turns: Yr }) : null,
            /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
              Ge.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ s(
                vr,
                {
                  turns: Yr,
                  streaming: (q == null ? void 0 : q.streaming) || le.streaming,
                  empty: "",
                  chat: H,
                  conversationId: de,
                  onOpenFile: jt,
                  historyHasMore: pt == null ? void 0 : pt.hasMore,
                  historyLoadingMore: pt == null ? void 0 : pt.loadingMore,
                  onLoadOlder: vs
                }
              ),
              /* @__PURE__ */ s(
                zo,
                {
                  tabs: ns,
                  activeTabId: as,
                  onSelectTab: qn,
                  onCloseTab: Es
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__model-row", children: [
            ge.modelPicker ? /* @__PURE__ */ s(
              Cr,
              {
                models: qe,
                value: rt,
                loading: In,
                onChange: Ot
              }
            ) : null,
            /* @__PURE__ */ s(
              sc,
              {
                levels: Ft,
                value: tr,
                onChange: jn
              }
            ),
            ys ? /* @__PURE__ */ s(
              "span",
              {
                className: "nexus-chat__model-row-cost",
                title: "Conversation cost (LLM + speech)",
                children: ys
              }
            ) : null
          ] }),
          Or ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: "alert", children: Or }) : null,
          O ? /* @__PURE__ */ s(
            wo,
            {
              gate: Ue,
              onSelectFunding: (f) => Nt((N) => oo(N, f))
            }
          ) : null,
          Ds,
          /* @__PURE__ */ s(
            Io,
            {
              chat: H,
              contacts: le.contacts,
              conversationId: de,
              contactId: Jt,
              streaming: Kr,
              slots: a,
              sendQueue: Ee.queue,
              threadKey: Ee.threadKey,
              queueBannerText: Ee.bannerText,
              queueCount: Ee.queueCount,
              bypassFallback: Ee.bypassFallback,
              onFlushQueue: Ee.retry,
              onCancelQueue: Ee.cancel,
              onQueued: Ee.noteQueued,
              onNexusReply: Ee.noteNexusReply,
              onTransportFailure: Ee.noteTransportFailure,
              models: qe,
              modelsLoading: In,
              selectedModelId: rt,
              onSelectModel: Ot,
              modelOverride: xs,
              reasoningEffort: tr,
              reasoningLevels: Ft,
              onReasoningEffort: jn,
              showModelPicker: !1,
              autoVoice: Qn,
              onToggleAutoVoice: ks,
              ttsEnabled: ge.tts,
              idleTimeoutMs: ce,
              speakFallback: W,
              chunkingConfig: ne ?? void 0,
              voiceInterruptPolicy: J,
              textScaleDelta: Dn,
              onTextScaleDelta: Ns,
              dictationEnabled: ge.dictation,
              dictationMethod: Ye.method,
              sttModelId: ((Vs = Ye.sttModel) == null ? void 0 : Vs.id) || ((Ks = Ye.sttModel) == null ? void 0 : Ks.modelRef) || null,
              sttLive: Ps,
              grantMissing: !!xe,
              dictationNote: Ye.note,
              commandClient: re,
              onOpenFile: jt,
              hideCompact: !0,
              callsEnabled: ge.calls,
              onRegisterDraftSetter: hs
            }
          )
        ]
      }
    );
  const Jr = ge.voice && (Ur || Rt === "scene"), Rc = !!(p || Rt === "scene"), or = !p && Rt !== "scene";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: It,
      className: `nexus-chat${p ? " nexus-chat--collapsed" : ""}${A ? ` ${A}` : ""}`,
      lang: Pt,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__header", children: Ls ? /* @__PURE__ */ s(Ls, { chat: H, locale: Pt }) : /* @__PURE__ */ u(xt, { children: [
          me.showConversationDrawer ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Past conversations",
              "aria-expanded": Cn,
              onClick: () => on((f) => !f),
              children: "Past conversations"
            }
          ) : null,
          me.showSidebar ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": zn ? "Show conversations" : "Hide conversations",
              "aria-expanded": !zn,
              onClick: Mc,
              children: zn ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ u("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
              bs ? /* @__PURE__ */ s(
                $t,
                {
                  src: bs,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              Ge.avatarUrl ? /* @__PURE__ */ s(
                $t,
                {
                  src: Ge.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ s("span", { children: Ge.title }),
            er && !so(er) ? /* @__PURE__ */ s(_i, { ...Ce || {}, compact: !0 }) : null
          ] }),
          Te ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                vn(!0), Br("background");
              },
              children: "Call"
            }
          ) : null,
          Us ? /* @__PURE__ */ s(Us, { chat: H, contact: Te }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => Za(!0), children: "Config" }),
          ge.adminPanels ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => an((f) => f === "admin" ? "chat" : "admin"),
              children: "Admin"
            }
          ) : null,
          y ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => y({ type: "minimize" }),
              children: "−"
            }
          ) : null
        ] }) }),
        (Gs = le.permissionDenied) != null && Gs.length ? /* @__PURE__ */ u("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ u("span", { children: [
            "This app is missing",
            " ",
            le.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          Re ? /* @__PURE__ */ s("a", { href: Re, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        Ec ? /* @__PURE__ */ s(Jm, {}) : /* @__PURE__ */ u("div", { className: "nexus-chat__shell", children: [
          me.showSidebar && !p && !zn ? /* @__PURE__ */ u("aside", { className: "nexus-chat__sidebar", children: [
            Wr || me.showContactsTab || me.showRoomsTab ? /* @__PURE__ */ u("div", { className: "nexus-chat__tabs", children: [
              Wr ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab nexus-chat__tab--home${bt ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": bt,
                  "aria-label": "Home",
                  title: "Home",
                  onClick: () => {
                    wt(!0), ct("none");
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
                  className: `nexus-chat__tab${ft === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": ft === "contacts",
                  onClick: () => {
                    wt(!1), ct((f) => f === "contacts" ? "none" : "contacts");
                  },
                  children: "Contacts"
                }
              ) : null,
              me.showRoomsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${ft === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": ft === "rooms",
                  onClick: () => {
                    wt(!1), ct((f) => f === "rooms" ? "none" : "rooms");
                  },
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ s(
              di,
              {
                identities: U,
                hiddenKeys: Bn,
                rows: Xt,
                loading: Ya,
                error: nt,
                activeRowId: _s,
                highlightAgentId: me.highlightAgentId,
                activityConnectionStatus: Ee.presence,
                pendingApprovalConversationIds: ms,
                archivedActive: xn,
                onToggleIdentity: (f) => Ja(
                  (N) => N.includes(f) ? N.filter((M) => M !== f) : [...N, f]
                ),
                onOpen: (f) => void ws(f),
                onRetry: () => void at(),
                onOpenArchived: () => Qa((f) => !f),
                onNewConversation: As,
                onRowAction: (f, N) => void Ss(f, N)
              }
            ),
            ft === "contacts" && me.showNewDm ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ s(
              ih,
              {
                chat: H,
                contacts: le.contacts,
                conversationRows: be,
                activeContactId: Jt,
                highlightAgentId: me.highlightAgentId,
                slots: a,
                onActionSheet: me.showContactSheet ? (f) => bn(f) : void 0
              }
            ) }) : null,
            ft === "rooms" && me.showRoomsTab ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ s(Tm, { chat: H }) }) : null
          ] }) : null,
          Bs,
          /* @__PURE__ */ u("main", { className: "nexus-chat__main", children: [
            Ur && Dt === "background" ? (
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
                /* @__PURE__ */ s("span", { children: Ge.title }),
                [
                  ["background", "Background"],
                  ["transcript", "Transcript"],
                  ["avatar", "Avatar"]
                ].map(([f, N]) => /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Dt === f ? " is-on" : ""}`,
                    "aria-pressed": Dt === f,
                    "aria-label": N,
                    title: N,
                    onClick: () => Br(f),
                    children: N
                  },
                  f
                ))
              ] })
            ) : null,
            Nn ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: Nn }) }) : null,
            bc ? /* @__PURE__ */ s(
              Pd,
              {
                chat: H,
                client: xc,
                identity: _c,
                cache: vc,
                publicFilesBaseUrl: c ?? (t == null ? void 0 : t.publicFilesBaseUrl) ?? void 0,
                layout: o,
                widgets: i,
                locale: Pt,
                onOpenUrl: d,
                onOpenFile: jt,
                onOpenWidget: m,
                onInstallApp: v,
                onGrant: I,
                onError: (f) => Be(f)
              }
            ) : /* @__PURE__ */ u(xt, { children: [
              Ge.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
                /* @__PURE__ */ s(ri, { info: us }),
                Vn ? /* @__PURE__ */ s(
                  Jo,
                  {
                    request: Vn,
                    chat: H,
                    onResolved: () => Kn(null)
                  }
                ) : null,
                Gn ? /* @__PURE__ */ s(
                  Zo,
                  {
                    prompt: Gn,
                    client: re,
                    dataAccessTransport: D,
                    conversationId: de,
                    chat: H,
                    onResponded: () => Yn(null),
                    onSca: Zt
                  }
                ) : null,
                yt ? /* @__PURE__ */ s(
                  Vo,
                  {
                    card: yt,
                    chat: H,
                    onResolved: () => {
                    }
                  }
                ) : null,
                G ? /* @__PURE__ */ s(
                  Go,
                  {
                    question: G,
                    chat: H,
                    conversationId: de,
                    onAnswered: pe
                  }
                ) : null
              ] }) : null,
              K ? /* @__PURE__ */ s(Yo, { plan: Ko(K) }) : null,
              Ge.mountApprovals ? /* @__PURE__ */ s(Mo, { chat: H, turns: (q == null ? void 0 : q.turns) || le.turns }) : null,
              Zn.length || Oe && Oe.length ? /* @__PURE__ */ s(vi, { runs: Zn, ledger: Oe }) : null,
              Ge.mountSubagents ? /* @__PURE__ */ s(
                Po,
                {
                  chat: H,
                  client: re,
                  turns: (q == null ? void 0 : q.turns) || le.turns
                }
              ) : null,
              /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
                Ge.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
                Jr ? /* @__PURE__ */ s("div", { style: Dt === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ s(
                  Am,
                  {
                    chat: H,
                    client: re,
                    contact: Te,
                    conversationId: de,
                    turns: (q == null ? void 0 : q.turns) || [],
                    streaming: (q == null ? void 0 : q.streaming) || le.streaming,
                    collapsed: Rc,
                    view: Dt,
                    autoStart: !0,
                    autoSpeak: Dt !== "background",
                    ttsEnabled: ge.tts,
                    idleTimeoutMs: ce,
                    speakFallback: W,
                    chunkingConfig: ne ?? void 0,
                    vrmEnabled: ge.companionVrm,
                    onView: Br,
                    onVoiceActive: (f) => y == null ? void 0 : y({ type: "voiceActive", active: f }),
                    onVoiceState: (f) => y == null ? void 0 : y({
                      type: "voiceState",
                      active: f.active,
                      muted: f.muted,
                      status: f.status,
                      title: Ge.title,
                      avatarUrl: (Te == null ? void 0 : Te.avatarUrl) || null,
                      errorMessage: f.errorMessage,
                      contactId: (Te == null ? void 0 : Te.id) ?? null,
                      agentId: (Te == null ? void 0 : Te.agentId) ?? (Te == null ? void 0 : Te.virtualEmployeeId) ?? null
                    })
                  }
                ) }) : null,
                Dt === "background" || !Jr ? /* @__PURE__ */ s(
                  vr,
                  {
                    turns: (q == null ? void 0 : q.turns) || le.turns,
                    streaming: (q == null ? void 0 : q.streaming) || le.streaming,
                    empty: $s ? /* @__PURE__ */ s($s, {}) : Ge.empty,
                    chat: H,
                    conversationId: de,
                    onOpenFile: jt,
                    historyHasMore: pt == null ? void 0 : pt.hasMore,
                    historyLoadingMore: pt == null ? void 0 : pt.loadingMore,
                    onLoadOlder: vs,
                    speakingTurnId: Xn.turnId,
                    autoVoice: Xn.autoVoice,
                    onCancelSpeak: () => {
                      de && Tt.cancelSpeech(de);
                    },
                    onToggleAutoVoice: () => {
                      de && Tt.setAutoVoice(de, !Xn.autoVoice);
                    },
                    onOpenVoiceSettings: Vt
                  }
                ) : null,
                /* @__PURE__ */ s(
                  zo,
                  {
                    tabs: ns,
                    activeTabId: as,
                    onSelectTab: qn,
                    onCloseTab: Es
                  }
                )
              ] }),
              or && O ? /* @__PURE__ */ s(
                wo,
                {
                  gate: Ue,
                  onSelectFunding: (f) => Nt((N) => oo(N, f))
                }
              ) : null,
              or ? /* @__PURE__ */ s(
                ry,
                {
                  panel: q,
                  models: ge.modelPicker ? qe : [],
                  modelsLoading: In,
                  selectedModelId: rt,
                  onSelectModel: Ot,
                  reasoningLevels: Ft,
                  reasoningEffort: tr,
                  onReasoningEffort: jn,
                  unavailable: xe,
                  nexusLogin: Q,
                  effectiveModel: Tc,
                  modelsError: Or,
                  chat: H,
                  conversationId: de
                }
              ) : null,
              or ? Ds : null,
              or ? /* @__PURE__ */ s(
                Io,
                {
                  chat: H,
                  contacts: le.contacts,
                  conversationId: de,
                  contactId: Jt,
                  streaming: Kr,
                  slots: a,
                  sendQueue: Ee.queue,
                  threadKey: Ee.threadKey,
                  queueBannerText: Ee.bannerText,
                  queueCount: Ee.queueCount,
                  bypassFallback: Ee.bypassFallback,
                  onFlushQueue: Ee.retry,
                  onCancelQueue: Ee.cancel,
                  onQueued: Ee.noteQueued,
                  onNexusReply: Ee.noteNexusReply,
                  onTransportFailure: Ee.noteTransportFailure,
                  models: qe,
                  modelsLoading: In,
                  selectedModelId: rt,
                  onSelectModel: Ot,
                  modelOverride: xs,
                  reasoningEffort: tr,
                  reasoningLevels: Ft,
                  onReasoningEffort: jn,
                  showModelPicker: Ph(),
                  autoVoice: Qn,
                  onToggleAutoVoice: ks,
                  ttsEnabled: ge.tts,
                  idleTimeoutMs: ce,
                  speakFallback: W,
                  chunkingConfig: ne ?? void 0,
                  autoSpeak: Dt === "background" || !Jr,
                  voiceInterruptPolicy: J,
                  textScaleDelta: Dn,
                  onTextScaleDelta: Ns,
                  dictationEnabled: ge.dictation,
                  dictationMethod: Ye.method,
                  sttModelId: ((Ys = Ye.sttModel) == null ? void 0 : Ys.id) || ((Js = Ye.sttModel) == null ? void 0 : Js.modelRef) || null,
                  sttLive: Ps,
                  grantMissing: !!xe,
                  dictationNote: Ye.note,
                  commandClient: re,
                  onOpenFile: jt,
                  hideCompact: !0,
                  callsEnabled: ge.calls,
                  onRegisterDraftSetter: hs
                }
              ) : null
            ] })
          ] })
        ] }),
        me.showContactSheet && ps ? /* @__PURE__ */ s(
          pm,
          {
            contact: ps,
            chat: H,
            client: re,
            onClose: () => bn(null)
          }
        ) : null,
        /* @__PURE__ */ s(
          Zp,
          {
            open: mc,
            client: re,
            conversationId: de,
            workspace: dc,
            loading: hc,
            error: fc,
            onClose: () => qr(!1),
            onChanged: () => void Gr(),
            onError: (f) => Wn(f),
            onOpenItem: (f) => jt({
              id: f.fileId || f.id,
              name: f.label || f.fileId || f.id,
              mimeType: f.mimeType,
              url: f.url || f.previewUrl || f.downloadUrl,
              downloadUrl: f.downloadUrl || f.url
            }),
            onUpload: () => {
              qr(!1);
            }
          }
        ),
        lc ? /* @__PURE__ */ u("div", { className: "nexus-chat__sheet", role: "dialog", "aria-label": "Chat options", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-handle" }),
          /* @__PURE__ */ u("fieldset", { className: "nexus-chat__dictation", children: [
            /* @__PURE__ */ s("legend", { children: "Voice input" }),
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: Ye.method === "phone",
                  disabled: !ls,
                  onChange: () => sr({ method: "phone", sttModelId: (At == null ? void 0 : At.sttModelId) || null })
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
                  checked: Ye.method === "model",
                  disabled: !ar.length,
                  onChange: () => {
                    var f, N;
                    return sr({
                      method: "model",
                      sttModelId: ((f = Ye.sttModel) == null ? void 0 : f.id) || ((N = ar[0]) == null ? void 0 : N.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            Ye.method === "model" && ar.length ? /* @__PURE__ */ s(
              "select",
              {
                "aria-label": "Speech model",
                value: ((Xs = Ye.sttModel) == null ? void 0 : Xs.id) || "",
                onChange: (f) => sr({ method: "model", sttModelId: f.target.value || null }),
                children: ar.map((f) => /* @__PURE__ */ s("option", { value: f.id || f.modelRef, children: f.label || f.id }, f.id || f.modelRef))
              }
            ) : null,
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: Ye.method === "direct",
                  disabled: !mo(Rs),
                  onChange: () => sr({ method: "direct", sttModelId: (At == null ? void 0 : At.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            Ye.note ? /* @__PURE__ */ s("p", { className: "nexus-chat__hint", children: Ye.note }) : null
          ] }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => os(!0), children: "Avatar config" }),
          Te ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => void Ac(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => qr(!0), children: "Workspace" }),
          ge.modelPicker ? /* @__PURE__ */ s(
            Cr,
            {
              models: qe,
              value: rt,
              loading: In,
              onChange: Ot
            }
          ) : null,
          /* @__PURE__ */ s(
            Ym,
            {
              panel: q,
              chat: H,
              client: re,
              conversationId: de,
              voiceCostMinor: Kt,
              voiceCostCurrency: Et
            }
          ),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => Za(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ s(
          ug,
          {
            open: pc,
            onClose: () => os(!1),
            client: re,
            isAdmin: k,
            currentUserId: S
          }
        ),
        /* @__PURE__ */ s(
          bi,
          {
            open: vt,
            mode: "agent",
            contacts: le.contacts,
            allowName: !0,
            apps: Ln,
            lastByContactId: kc,
            onOpenLast: (f) => void Nc(f),
            saving: ve,
            error: Qe,
            onClose: () => St(!1),
            onSelect: (f) => void Cc(f)
          }
        ),
        /* @__PURE__ */ s(
          bi,
          {
            open: L,
            mode: "dm",
            contacts: le.contacts,
            allowName: !0,
            resumableContactIds: tt,
            saving: ve,
            error: Qe,
            onClose: () => Y(!1),
            onSelect: (f) => void wc(f)
          }
        ),
        /* @__PURE__ */ s(
          Eg,
          {
            open: Z,
            contacts: le.contacts,
            saving: ve,
            error: Qe,
            inviteToken: ze == null ? void 0 : ze.token,
            inviteExpiresAt: ze == null ? void 0 : ze.expiresAt,
            onCancel: () => {
              he(!1), et(null), $e(null);
            },
            onDone: () => {
              he(!1), et(null);
            },
            onSubmit: (f) => void Sc(f)
          }
        )
      ]
    }
  );
}
const Lt = {
  width: 760,
  height: 700,
  minWidth: 360,
  minHeight: 420,
  maxWidthRatio: 0.94,
  maxHeightRatio: 0.9,
  splitRatio: 0.5
};
function ut(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function oc(e, t, n, r, a, o) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const i = ut(e, n, window.innerWidth * a), l = ut(t, r, window.innerHeight * o);
  return {
    x: Math.max(8, window.innerWidth - i - 20),
    y: Math.max(8, window.innerHeight - l - 84),
    width: i,
    height: l
  };
}
function dy(e, t, n, r, a) {
  const o = oc(Lt.width, Lt.height, t, n, r, a);
  if (!e) return o;
  const i = ut(Number(e.width) || o.width, t, typeof window > "u" ? o.width : window.innerWidth * r), l = ut(Number(e.height) || o.height, n, typeof window > "u" ? o.height : window.innerHeight * a), c = ut(Number(e.x) || o.x, 8, typeof window > "u" ? o.x : Math.max(8, window.innerWidth - i - 8)), d = ut(Number(e.y) || o.y, 8, typeof window > "u" ? o.y : Math.max(8, window.innerHeight - l - 8));
  return { x: c, y: d, width: i, height: l };
}
function Dy({
  title: e = "Nexus chat",
  storageKey: t = "nexus-chat-widget-shell-v1",
  defaultMode: n = "floating",
  defaultWidth: r = Lt.width,
  defaultHeight: a = Lt.height,
  minWidth: o = Lt.minWidth,
  minHeight: i = Lt.minHeight,
  maxWidthRatio: l = Lt.maxWidthRatio,
  maxHeightRatio: c = Lt.maxHeightRatio,
  splitRatio: d = Lt.splitRatio,
  onModeChange: m,
  ...h
}) {
  const [v, I] = C(!1), [g, p] = C(n), [A, b] = C(
    () => oc(r, a, o, i, l, c)
  ), [y, _] = C(() => ut(d, 0.22, 0.7)), [x, k] = C(null), S = V(null);
  z(() => {
    try {
      const w = localStorage.getItem(t);
      if (!w) return;
      const E = JSON.parse(w);
      (E.mode === "floating" || E.mode === "split") && p(E.mode), E.layout && b(dy(E.layout, o, i, l, c)), typeof E.splitRatio == "number" && _(ut(E.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, o, i, l, c]), z(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: g, layout: A, splitRatio: y }));
    } catch {
    }
  }, [t, g, A, y]);
  const U = se(
    (w) => {
      p(w), m == null || m(w);
    },
    [m]
  ), O = se(
    (w, E) => {
      E.preventDefault(), S.current = {
        startX: E.clientX,
        startY: E.clientY,
        startLayout: A,
        startRatio: y
      }, k(w);
    },
    [A, y]
  );
  z(() => {
    if (!x) return;
    const w = (R) => {
      const $ = S.current;
      if (!$ || typeof window > "u") return;
      const B = R.clientX - $.startX, T = R.clientY - $.startY;
      x === "move" ? b((D) => ({
        ...D,
        x: ut($.startLayout.x + B, 8, Math.max(8, window.innerWidth - D.width - 8)),
        y: ut($.startLayout.y + T, 8, Math.max(8, window.innerHeight - D.height - 8))
      })) : x === "resize" ? b((D) => ({
        ...D,
        width: ut($.startLayout.width + B, o, window.innerWidth * l),
        height: ut($.startLayout.height + T, i, window.innerHeight * c)
      })) : x === "split" && _(ut($.startRatio - B / window.innerWidth, 0.22, 0.7));
    }, E = () => k(null);
    return window.addEventListener("pointermove", w), window.addEventListener("pointerup", E), () => {
      window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", E);
    };
  }, [x, o, i, l, c]);
  const P = fe(
    () => g === "split" ? { width: `${y * 100}%` } : { left: A.x, top: A.y, width: A.width, height: A.height },
    [g, y, A]
  );
  return /* @__PURE__ */ u("div", { className: "nexus-chat-widget-shell", "data-mode": g, children: [
    /* @__PURE__ */ s(
      "button",
      {
        className: "nexus-chat-widget-shell__fab",
        type: "button",
        title: v ? "Close Nexus chat" : "Nexus chat",
        onClick: () => I((w) => !w),
        children: v ? "×" : "💬"
      }
    ),
    v ? /* @__PURE__ */ u(
      "div",
      {
        className: `nexus-chat-widget-shell__panel nexus-chat-widget-shell__panel--${g}`,
        style: P,
        children: [
          /* @__PURE__ */ u(
            "div",
            {
              className: "nexus-chat-widget-shell__bar",
              onPointerDown: (w) => {
                g === "floating" && O("move", w);
              },
              children: [
                /* @__PURE__ */ s("strong", { children: e }),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    title: g === "split" ? "Float the chat" : "Split screen",
                    onClick: () => U(g === "split" ? "floating" : "split"),
                    children: g === "split" ? "Float" : "Split"
                  }
                ),
                /* @__PURE__ */ s("button", { type: "button", title: "Close", onClick: () => I(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ s("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ s(uy, { ...h }) }),
          g === "floating" ? /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__resize",
              title: "Resize",
              onPointerDown: (w) => O("resize", w)
            }
          ) : /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__split-handle",
              title: "Resize split",
              onPointerDown: (w) => O("split", w)
            }
          )
        ]
      }
    ) : null
  ] });
}
async function hy(e) {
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
async function Oy() {
  return !!await hy({});
}
const Ai = Ea("nexus-chat-react");
function Fy({ subjectId: e, initial: t, onSave: n }) {
  var l;
  const r = fe(
    () => br(Ai.get(e), t || { v: 1 }),
    [e, t]
  ), [a, o] = C(r), i = (c) => {
    o((d) => br(d, { ...c, v: 1 }));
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
          Ai.set(e, c), n == null || n(c, Ui(c));
        },
        children: "Save presence"
      }
    ),
    /* @__PURE__ */ s("p", { style: { fontSize: 12, color: "var(--nx-chat-muted)", margin: 0 }, children: "Persists locally and emits a profile patch (`presence` + `vrmUrl` / `avatar3dUrl`) for existing update commands. Portal ClusterEditor reads the same fields." })
  ] });
}
function fy(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function jy({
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
          /* @__PURE__ */ s("span", { "aria-hidden": !0, children: fy(i) }),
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
function mr() {
  return `chat-cache-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
const my = 15e3;
function qy(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((o) => {
    const i = t.get(o.requestId);
    i && (t.delete(o.requestId), clearTimeout(i.timer), i.resolve(o));
  }), r = (o) => new Promise((i) => {
    const l = setTimeout(() => {
      t.has(o.requestId) && (t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 }));
    }, my);
    t.set(o.requestId, { resolve: i, timer: l });
    try {
      e.send(o);
    } catch {
      clearTimeout(l), t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 });
    }
  });
  return {
    async get(o) {
      const i = await r({ type: "chatCacheRequest", requestId: mr(), op: "get", key: o });
      return i.ok && typeof i.value == "string" ? i.value : null;
    },
    async set(o, i) {
      await r({ type: "chatCacheRequest", requestId: mr(), op: "set", key: o, value: i });
    },
    async delete(o) {
      await r({ type: "chatCacheRequest", requestId: mr(), op: "delete", key: o });
    },
    async keys() {
      const o = await r({ type: "chatCacheRequest", requestId: mr(), op: "keys" });
      return o.ok && Array.isArray(o.keys) ? o.keys : [];
    },
    dispose() {
      n();
      for (const [, o] of t) clearTimeout(o.timer);
      t.clear();
    }
  };
}
const Ti = [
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
function Hy(e) {
  const t = () => {
    var r;
    return ((r = e.getScreen()) == null ? void 0 : r.tools) || [];
  }, n = new Set(Ti.map((r) => r.name));
  return {
    schemas() {
      const r = /* @__PURE__ */ new Map();
      for (const a of [...Ti, ...t()])
        r.set(a.name, a);
      return [...r.values()];
    },
    canExecute(r) {
      return n.has(r) ? !0 : t().some((a) => a.name === r) && typeof e.runHostTool == "function";
    },
    async execute(r, a) {
      if (r === "anx.page.search") return py(e.getSitemap(), a);
      if (r === "anx.page.understand") return yy(e.getScreen());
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
function py(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((o) => ({ page: o, score: gy(o, n) })).filter((o) => o.score > 0).sort((o, i) => i.score - o.score).slice(0, r).map((o) => o.page) } : { ok: !1, hits: [] };
}
function gy(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), a = (e.summary || "").toLowerCase();
  let o = 0;
  return (n === t || r === t) && (o += 100), n.includes(t) && (o += 40), r.includes(t) && (o += 25), a.includes(t) && (o += 10), o;
}
function yy(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function Wy() {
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
function zy(e) {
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
      }, c = by() ? await _y(l) : await vy(t, r, n.token, l), d = Number(c.responseCode ?? c.status ?? 0), m = c.responseObject ?? c.data ?? c;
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
function by() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function vy(e, t, n, r) {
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
function _y(e) {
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
  Jm as AdminRoutes,
  Mo as ApprovalsStrip,
  Go as AskUserChoiceWidget,
  lh as CHAT_MARKDOWN_ROOT_CLASS,
  $t as CachedAvatarImage,
  Pd as ChatHome,
  ph as CheckBackCard,
  Jo as ClientToolGrantCard,
  Io as Composer,
  ug as ConfigSheet,
  pm as ContactActionSheet,
  ih as ContactList,
  Nd as DARK_THEME,
  Gy as DEFAULT_FEATURES,
  Ud as DEFAULT_REACT_FEATURES,
  kd as DEFAULT_THEME,
  Zo as DataAccessPromptCard,
  gh as ExplainActionChip,
  El as FALLBACK_VOICE_VRM,
  zo as FileViewer,
  wo as FundingQuickSelect,
  Yf as GuestContinue,
  Ti as HOST_GENERIC_PAGE_TOOLS,
  jd as HOST_PREFILL_TEXT_MAX,
  Pp as HTML_PURIFY_CONFIG,
  Lp as HTML_VIEWER_CSP,
  wd as LIGHT_THEME,
  Cr as ModelPicker,
  Do as ModelPickerRow,
  Sd as NEXUS_THEME_PRESETS,
  uy as NexusChatApp,
  Dy as NexusChatWidgetShell,
  He as PREVIEW_KIND,
  Vo as PendingPauseCardView,
  Uy as PermissionElevationCard,
  Zl as PermissionElevationDock,
  _i as PermissionSummaryCard,
  Yo as PlanCardView,
  yh as PrecedentUsedChip,
  Fy as PresenceStudio,
  Tm as RoomsPanel,
  ri as ScaRequiredBanner,
  Ym as SpendChip,
  Po as SubAgentsStrip,
  of as TTS_DIALOG_TEST_PHRASE,
  vr as ThreadView,
  bh as ToolTimelineRow,
  sl as TtsSettingsDialog,
  Py as UNTITLED_CONVERSATION_LABEL,
  dn as UsageBars,
  dg as VoiceActivityIcon,
  Yy as VoiceActivityStore,
  _m as VoiceAvatarCanvas,
  Am as VoiceLayout,
  xm as WAKE_NOT_AUTH_COPY,
  wm as WakeMicIndicator,
  vi as WorkingOnStrip,
  Zp as WorkspacePopup,
  jy as WorkspaceStrip,
  nh as applyClientToolsProps,
  rh as applyPageToolsProp,
  Ty as applyThemePresetToElement,
  Oi as applyThemeToElement,
  th as applyToolsProps,
  zh as blobToInlineAudio,
  Rp as buildModelOverride,
  Jy as buildPermissionSummary,
  Xy as buildWorkingOnSummary,
  Gm as contextUsagePercent,
  Il as conversationTitleOf,
  Bd as coreFeaturesFromReact,
  af as createAutoSpeakQueue,
  Hi as createHostBridge,
  Hy as createHostPageTools,
  Qy as createNexusChat,
  Zy as createPresenceStore,
  zy as createRegionCommandClient,
  Wy as createSendQueue,
  eb as createVoiceModeState,
  qy as createWebViewChatCacheAdapter,
  Vp as detectPreviewKind,
  Yd as drainStashedHostMessages,
  gm as embodimentLipSyncEnabled,
  tb as explainHasReason,
  nb as explainInputFromRun,
  rb as explainLastAction,
  ab as findChatContact,
  Lo as formatContextTokensLabel,
  Wl as hostingBadges,
  Xo as isDataAccessAppForbidden,
  sh as isPictureCatalogAsset,
  My as listenWindowMessages,
  Fi as loadConversationHistory,
  Ep as loadPickerModels,
  hy as loadWakeEngine,
  sb as maskAudience,
  Ap as mergeEntitledModelsForPicker,
  ob as mergeParticipantPresenceV1,
  _p as mergePickerModels,
  $d as mergeReactFeatures,
  ib as modeLabel,
  Bp as normalizeSheetView,
  ef as normalizeVoiceInterruptPolicy,
  Wt as openContactThread,
  Hd as parseHostMessage,
  lb as parseModeChangedEvent,
  cb as parseParticipantPresenceV1,
  ub as parsePendingPauseCard,
  db as parsePlanCard,
  hb as parsePlanPointer,
  fb as parseUserChoiceQuestion,
  $y as pendingElevationPrompt,
  ec as pendingElevationPrompts,
  mb as permissionSummaryIsEmpty,
  Qo as planDataAccessResponse,
  Ko as planFromPointer,
  pb as planProgressLabel,
  Ml as playAssistantEmbodiment,
  So as playSessionRoutine,
  Ly as policyBadges,
  Ey as readAutoVoice,
  Al as readEmbodimentProfile,
  gb as readPresenceFromProfile,
  Nm as readWakeWordConfig,
  By as removeElevationPrompt,
  uh as renderChatMarkdown,
  $p as renderMarkdown,
  Tl as resolveEmbodimentFace,
  Pr as resolveModelProvider,
  Ad as resolveThemePreset,
  Sa as sanitizeHtml,
  Ha as sanitizeProviderIconUrl,
  nf as shouldClearQueueOnSend,
  tf as shouldStopOnSend,
  ah as sortContactsForList,
  rl as spokenTurnKey,
  Wh as startMicCapture,
  Gd as stashHostMessage,
  Lm as subAgentChipLabel,
  yb as summarizeArgs,
  Pm as summarizeSubAgentChip,
  Td as themeToCssVars,
  bm as unplayedAssistantTurns,
  lg as unwrapElevationList,
  si as upsertElevationPrompt,
  Od as useChatPanel,
  ji as useChatState,
  Dd as useCompanionState,
  bb as useModeTransition,
  wr as useVoiceActivity,
  vb as voiceActivityStore,
  Oy as wakeEngineAvailable,
  Cm as wakeIndicatorFacts,
  Im as wakeIndicatorView,
  km as wakeToggleVisible,
  ai as withElevationResumeBinding,
  _b as workingOnRunsFromTurns,
  Rm as worstSubAgentStatus,
  Wo as wrapSanitizedHtmlDocument,
  Ry as writeAutoVoice,
  xb as writePresenceIntoProfilePatch
};
