import { jsxs as u, jsx as s, Fragment as wt } from "react/jsx-runtime";
import { useRef as K, useMemo as he, useCallback as ae, useState as S, useEffect as W, useSyncExternalStore as Pi, useLayoutEffect as Li, useId as Oc } from "react";
import { findChatContact as En, DEFAULT_FEATURES as Fc, createOutgoingSendQueue as jc, createOutgoingQueueMetrics as qc, StreamEndpointResolver as Hc, subscribeConversationActivity as Wc, sessionListPresence as zc, outgoingThreadKey as Vc, fallbackTransportSelected as Kc, shouldHoldOutgoingForNexus as Gc, outgoingQueueBannerText as Yc, reduceReachLatch as fr, flushOutgoingMessages as Jc, shouldAutoFlushOutgoing as Xc, voiceActivityStore as Pt, buildContactThreadIndex as Qc, conversationHighlightsAgent as Ra, partitionTimelineRuns as Zc, selectPromotedCheckBackRun as eu, parseScheduleCheckBackResult as tu, isCheckBackOverdue as ao, isScheduleCheckBackTool as Ui, isCheckBackWaiting as nu, checkBackRemainingMs as ru, isCheckBackTriggerSettledError as au, formatCheckBackCountdown as su, explainLastAction as ou, parsePrecedentUse as iu, parseMediaImages as lu, presentToolRunRow as cu, explainHasReason as uu, explainInputFromRun as du, isVoiceBubble as hu, isPostedFromVoice as fu, filterSttModelsForPicker as Pa, modelHasSttCapability as so, DictationFailure as $t, micFailureCode as mu, DEFAULT_SPEECH_CHUNKING_CONFIG as gu, hashContent as pu, splitSpeechChunks as yu, nextSpeechChunk as bu, getContactTts as vu, listAudioModels as $i, listTtsVoices as _u, setContactTts as xu, clearContactTts as oo, createAndPollTts as Iu, playAudioUrl as Cu, parseMentions as ku, isRetryableOutgoingFailure as Nu, latestUnsentUserTurnId as wu, decideDictationCapture as ea, createLiveSttSession as Su, connectLiveSttWebSocket as Au, transcribeOrNull as Tu, transcriptionFailureCode as Mu, uploadOptsForChatFileDestination as Eu, fundingQuickSelectModel as Ru, guestContinuePresentation as Pu, UNTITLED_CONVERSATION_LABEL as Lu, resolveConversationLabel as Bi, ownerMarkUrl as Uu, parseOwnerAttribution as $u, conversationPartnerNameOf as Bu, createPresenceStore as La, createVoiceModeState as Du, readPresenceFromProfile as Ou, createSpeakTurnController as Fu, collectSubAgentRuns as ju, visibleSubAgentStripRuns as qu, isActiveSubAgentStripStatus as Hu, messageAgentRun as Wu, getAgentRun as zu, cancelAgentRun as Vu, resumeAgentRun as Ku, pauseAgentRun as Gu, usageBarModel as Ua, HOSTING_BADGE_LABELS as Yu, DATA_POLICY_BADGE_LABELS as ta, modelPriceSymbols as Ju, chatModelPriceLevel as Xu, isChatAgentPickerModel as Qu, modeLabel as Rn, planProgressLabel as Zu, mergeParticipantPresenceV1 as Cr, writePresenceIntoProfilePatch as Di, resolveConversationListMode as ed, parseHighlightAgentId as td, buildWorkingOnSummary as nd, buildPermissionSummary as Oi, threadEmptyLabel as rd, resolveDisplayAvatar as ad, lockedAgentVisibleName as sd, contextUsageModel as od, parseLockedAgent as id, createNexusChat as ld, initialFundingGate as cd, createAgentAccessClient as ud, applyAccessDecision as dd, applyTurnFailure as hd, MemoryChatCacheAdapter as fd, resolveReasoningEffortLevels as md, workingOnRunsFromTurns as gd, isUnreachableLabel as pd, filterConversationsForLockedAgent as io, modelSupportsSttStream as yd, permissionSummaryIsEmpty as lo, selectFunding as co, sessionErrorAfterFailure as bd } from "@nexus/chat-core";
import { DEFAULT_FEATURES as Qy, VoiceActivityStore as Zy, buildPermissionSummary as eb, buildWorkingOnSummary as tb, createNexusChat as nb, createPresenceStore as rb, createVoiceModeState as ab, explainHasReason as sb, explainInputFromRun as ob, explainLastAction as ib, findChatContact as lb, maskAudience as cb, mergeParticipantPresenceV1 as ub, modeLabel as db, parseModeChangedEvent as hb, parseParticipantPresenceV1 as fb, parsePendingPauseCard as mb, parsePlanCard as gb, parsePlanPointer as pb, parseUserChoiceQuestion as yb, permissionSummaryIsEmpty as bb, planProgressLabel as vb, readPresenceFromProfile as _b, summarizeArgs as xb, useModeTransition as Ib, voiceActivityStore as Cb, workingOnRunsFromTurns as kb, writePresenceIntoProfilePatch as Nb } from "@nexus/chat-core";
import { registerNativeHomeWidgets as vd, registerHomeWidgets as _d, resolveHomeLayout as xd, homeCacheKey as Id, readCachedHomeWidget as Cd, runHomeWidget as kd, writeCachedHomeWidget as Nd, homeCacheFromAdapter as uo } from "@nexus/chat-home";
import { shouldPersistAssetUrl as ho, fetchCachedPictureObjectUrl as wd } from "@nexus/character-kit/asset-cache";
import { marked as $a } from "marked";
import Fi from "dompurify";
var ji = {
  bg: "#0f1117",
  surface: "#1a1d27",
  text: "#e8eaef",
  muted: "#8b919e",
  accent: "#5b8def",
  border: "#2a2f3d",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
}, Sd = {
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
const Ad = Ba(ji), Td = Ba(ji), Md = Ba(Sd), Ed = {
  light: Md,
  dark: Td
};
function Rd(e) {
  return Ed[e === "light" ? "light" : "dark"];
}
const fo = {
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
function Pd(e = {}) {
  const t = { ...Ad, ...e }, n = {};
  for (const r of Object.keys(fo)) {
    const a = t[r];
    a != null && a !== "" && (n[fo[r]] = String(a));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function qi(e, t = {}) {
  const n = Pd(t);
  for (const [r, a] of Object.entries(n))
    e.style.setProperty(r, a);
}
function Py(e, t) {
  qi(e, Rd(t));
}
async function Vt(e, t, n, r) {
  const a = n || En(e.getState().contacts, t) || { id: t };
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
async function Hi(e, t, n) {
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
const Ld = {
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
function mo(e, t) {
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
function Ud(e) {
  return Array.isArray(e) ? e.filter((t) => t && typeof t == "object") : [];
}
function Ie(e) {
  return typeof e == "string" && e.trim() ? e : void 0;
}
function $d(e) {
  return Array.isArray(e) ? e.map((t) => Ie(t)).filter((t) => !!t) : [];
}
function go(e) {
  const t = (e ?? "").trim().split(/\s+/).filter(Boolean);
  if (!t.length) return "?";
  const n = t[0][0] ?? "", r = t.length > 1 ? t[t.length - 1][0] ?? "" : "";
  return `${n}${r}`.toUpperCase() || "?";
}
function Bd({
  chat: e,
  client: t,
  identity: n,
  cache: r,
  identities: a,
  sendAs: o,
  publicFilesBaseUrl: i,
  layout: l,
  applets: c,
  widgets: d,
  enableNativeWidgets: m = !0,
  refreshToken: f = 0,
  locale: v,
  t: C,
  onOpenAgent: _,
  onOpenUrl: g,
  onOpenFile: x,
  onOpenWidget: p,
  onActionPerformed: y,
  onInstallApp: I,
  onGrant: b,
  onError: w
}) {
  const A = K(C);
  A.current = C;
  const $ = K(g);
  $.current = g;
  const j = K(_);
  j.current = _;
  const E = K(x);
  E.current = x;
  const k = K(w);
  k.current = w;
  const T = K(y);
  T.current = y;
  const P = K(o);
  P.current = o;
  const D = (a ?? []).map((z) => `${z.key}:${z.kind}:${z.orgId ?? ""}`).join("|"), U = he(() => {
    if (a != null && a.length)
      return a.map((z) => ({ ...z }));
  }, [D]), M = U != null && U.length ? U.map((z) => z.key).sort().join(",") : n.key, F = he(
    () => ({
      key: n.key,
      userId: n.userId,
      orgId: n.orgId,
      locale: n.locale
    }),
    [n.key, n.userId, n.orgId, n.locale]
  ), V = ae(
    (z) => A.current ? A.current(z) : Ld[z] ?? z,
    []
  ), [J, pe] = S({}), [G, oe] = S([]), ie = K(0), xe = JSON.stringify(l ?? {});
  W(() => {
    m && vd();
    const z = [...c ?? [], ...d ?? []];
    z.length && _d(z), oe(xd(l));
  }, [xe, c, d, m]);
  const be = he(
    () => ({
      command: { send: (z, ue) => t.send(z, ue) },
      cache: r,
      identity: F,
      identities: U,
      publicFilesBaseUrl: i,
      locale: v,
      t: V,
      openConversation: (z) => {
        j.current ? j.current(z) : e && Vt(e, z);
      },
      openUrl: (z) => {
        var ue;
        return (ue = $.current) == null ? void 0 : ue.call($, z);
      },
      sendAs: (z, ue, fe) => P.current ? P.current(z, ue, fe) : t.send(ue, fe),
      now: () => Date.now()
    }),
    [t, r, F, U, i, v, V, e]
  ), me = ae(
    async (z, ue) => {
      const fe = ie.current;
      pe((Ee) => {
        var vt;
        return {
          ...Ee,
          [z.id]: { variant: ue, result: ((vt = Ee[z.id]) == null ? void 0 : vt.result) ?? null, loading: !0 }
        };
      });
      const ce = Id(z.id, M, ue), De = await Cd(r, ce);
      if (fe !== ie.current) return;
      De && pe((Ee) => ({ ...Ee, [z.id]: { variant: ue, result: De, loading: !0 } }));
      const We = await kd(z, be, { variant: ue });
      fe === ie.current && (await Nd(r, ce, We), pe((Ee) => ({ ...Ee, [z.id]: { variant: ue, result: We, loading: !1 } })));
    },
    [r, be, M]
  ), te = ae(() => {
    var z, ue;
    ie.current += 1;
    for (const fe of G) {
      const ce = fe.defaultVariant || ((ue = (z = fe.variants) == null ? void 0 : z[0]) == null ? void 0 : ue.id);
      me(fe, ce).catch((De) => {
        var We;
        (We = k.current) == null || We.call(k, De instanceof Error ? De.message : String(De));
      });
    }
  }, [G, me]);
  W(() => (te(), () => {
    ie.current += 1;
  }), [te, f]);
  const nt = ae(
    (z, ue) => {
      ie.current += 1, me(z, ue.id).catch(
        (fe) => {
          var ce;
          return (ce = k.current) == null ? void 0 : ce.call(k, fe instanceof Error ? fe.message : String(fe));
        }
      );
    },
    [me]
  ), lt = ae(
    (z) => {
      (j.current ? Promise.resolve(j.current(z)) : e ? Vt(e, z) : Promise.resolve()).catch(
        (fe) => {
          var ce;
          return (ce = k.current) == null ? void 0 : ce.call(k, fe instanceof Error ? fe.message : String(fe));
        }
      );
    },
    [e]
  ), Q = ae((z) => {
    var ue;
    if (E.current) {
      E.current(z);
      return;
    }
    z.openPath && ((ue = $.current) == null || ue.call($, z.openPath));
  }, []), ve = ae(
    async (z, ue, fe, ce) => {
      var De, We;
      try {
        await fe.perform(be, ce), (De = T.current) == null || De.call(T, z.id, fe.id);
      } catch (Ee) {
        (We = k.current) == null || We.call(k, Ee instanceof Error ? Ee.message : String(Ee));
      }
      await me(z, ue);
    },
    [be, me]
  );
  return G.length ? /* @__PURE__ */ u("div", { className: "nexus-chat-home", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat-home__head", children: [
      /* @__PURE__ */ s("h2", { children: V("home.title") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: te, children: V("home.refresh") })
    ] }),
    /* @__PURE__ */ s("div", { className: "nexus-chat-home__grid", children: G.map((z) => {
      var ce, De, We;
      const ue = J[z.id], fe = (ue == null ? void 0 : ue.variant) || z.defaultVariant || ((De = (ce = z.variants) == null ? void 0 : ce[0]) == null ? void 0 : De.id);
      return /* @__PURE__ */ u("section", { className: "nexus-chat-home__card", "aria-label": V(z.titleKey), children: [
        /* @__PURE__ */ u("header", { className: "nexus-chat-home__card-head", children: [
          /* @__PURE__ */ s("h3", { children: V(z.titleKey) }),
          (We = z.variants) != null && We.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__variants", role: "tablist", children: z.variants.map((Ee) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": Ee.id === fe,
              className: `nexus-chat-home__variant${Ee.id === fe ? " is-on" : ""}`,
              onClick: () => nt(z, Ee),
              children: V(Ee.titleKey)
            },
            Ee.id
          )) }) : null
        ] }),
        /* @__PURE__ */ s(
          Dd,
          {
            def: z,
            state: ue,
            label: V,
            locale: v,
            openAgent: lt,
            openFile: Q,
            onOpenUrl: g,
            onInstallApp: I,
            onGrant: b,
            onOpenWidget: p,
            onAction: (Ee, vt) => void ve(z, fe, Ee, vt),
            onRetry: () => void me(z, fe)
          }
        )
      ] }, z.id);
    }) })
  ] }) : null;
}
function Dd({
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
  onRetry: f
}) {
  var p;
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
      /* @__PURE__ */ s("p", { children: ((p = v.error) == null ? void 0 : p.message) || n("home.empty") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: f, children: n("home.retry") })
    ] });
  if (v.status === "empty")
    return /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.empty") });
  const C = Ud(v.data), _ = (y) => {
    var I;
    return ((I = e.itemActions) == null ? void 0 : I.call(e, y)) ?? [];
  }, g = v.total !== void 0 && v.total > C.length ? /* @__PURE__ */ s(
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
    return /* @__PURE__ */ u(wt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: C.map((y, I) => {
        const b = Ie(y.id) || String(I), w = y.read === !0, A = Ie(y.priority), $ = Ie(y.sourceLabel), j = Ie(y.body), E = mo(Ie(y.createdAt), r), k = $d(y.tags), T = _(y).find((P) => P.id === "mark-read");
        return /* @__PURE__ */ u(
          "li",
          {
            className: `nexus-chat-home__notif${w ? "" : " is-unread"}`,
            children: [
              Ie(y.avatarUrl) ? /* @__PURE__ */ s(
                "img",
                {
                  className: "nexus-chat-home__avatar",
                  src: String(y.avatarUrl),
                  alt: ""
                }
              ) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: go($ || Ie(y.title)) }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-copy", children: [
                /* @__PURE__ */ u("div", { className: "nexus-chat-home__notif-title", children: [
                  A ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat-home__priority nexus-chat-home__priority--${A.toLowerCase()}`,
                      children: A
                    }
                  ) : null,
                  /* @__PURE__ */ s("strong", { children: Ie(y.title) })
                ] }),
                $ ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: $ }) : null,
                j ? /* @__PURE__ */ s("p", { className: "nexus-chat-home__clamp", children: j }) : null,
                k.length ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__tags", children: k.slice(0, 3).map((P) => /* @__PURE__ */ s("span", { className: "nexus-chat-home__tag", children: P }, P)) }) : null
              ] }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
                Ie(y.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(y.identityLabel) }) : null,
                E ? /* @__PURE__ */ s("span", { children: E }) : null,
                !w && T ? /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat-home__linkbtn",
                    onClick: () => m(T, y),
                    children: n(T.titleKey)
                  }
                ) : null
              ] })
            ]
          },
          b
        );
      }) }),
      g
    ] });
  if (e.id === "apps")
    return /* @__PURE__ */ u(wt, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: C.map((y, I) => {
        const b = Ie(y.clientId) || String(I), w = Ie(y.name), A = Array.isArray(y.agents) ? y.agents : [], $ = A.length ? Ie(A[0].id) : void 0, j = Ie(y.homepageUrl), E = Ie(y.logoUrl);
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__app", children: [
          E ? /* @__PURE__ */ s("img", { className: "nexus-chat-home__logo", src: E, alt: "" }) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__logo nexus-chat-home__logo--fallback", children: go(w) }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-body", children: [
            /* @__PURE__ */ s("strong", { children: w }),
            Ie(y.tagline) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(y.tagline) }) : null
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
            j ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => i == null ? void 0 : i(j),
                disabled: !i,
                children: n("home.apps.open")
              }
            ) : null
          ] })
        ] }, b);
      }) }),
      g
    ] });
  const x = e.id === "recent-files";
  return /* @__PURE__ */ u(wt, { children: [
    /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: C.map((y, I) => {
      const b = Ie(y.id) || Ie(y.clientId) || String(I), w = Ie(y.title) || Ie(y.name) || Ie(y.leadTitle) || b, A = Ie(y.subtitle) || Ie(y.body) || Ie(y.tagline), $ = mo(
        Ie(y.updatedAt) || Ie(y.createdAt) || Ie(y.dueAt),
        r
      ), j = Ie(y.deepLink) || Ie(y.openPath), E = Ie(y.source), k = x ? Ie(y.sourceName) || n(E === "data_room" ? "home.recentFiles.dataRoom" : E === "workspace" ? "home.recentFiles.workspace" : "home.recentFiles.storage") : void 0, T = _(y);
      return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat-home__row-main",
            onClick: () => {
              if (x) {
                const D = Ie(y.url);
                o({
                  id: b,
                  name: Ie(y.name) || w,
                  mimeType: Ie(y.contentType),
                  url: D,
                  downloadUrl: D,
                  openPath: Ie(y.openPath)
                });
                return;
              }
              j && (i == null || i(j));
            },
            disabled: !j && !x,
            children: [
              /* @__PURE__ */ s("strong", { children: w }),
              k ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__source", children: k }) : null,
              A ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: A }) : null
            ]
          }
        ),
        /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
          Ie(y.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(y.identityLabel) }) : null,
          Ie(y.status) ? /* @__PURE__ */ s("span", { children: String(y.status) }) : null,
          $ ? /* @__PURE__ */ s("span", { children: $ }) : null,
          T.map((D) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__linkbtn",
              onClick: () => m(D, y),
              children: n(D.titleKey)
            },
            D.id
          ))
        ] })
      ] }, b);
    }) }),
    g
  ] });
}
const Od = {
  ...Fc,
  adminPanels: !1,
  homeDashboard: !0
};
function Fd(e) {
  return { ...Od, ...e || {} };
}
function jd(e) {
  const { adminPanels: t, homeDashboard: n, ...r } = e;
  return r;
}
function Wi(e) {
  return Pi(
    (t) => e.subscribe(t),
    () => e.getState(),
    () => e.getState()
  );
}
function qd(e) {
  return Pi(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function Hd(e) {
  const t = Wi(e), n = t.panels[t.activePanelIndex] || null;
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
function Wd(e) {
  var G;
  const t = K(null);
  t.current || (t.current = jc());
  const n = t.current, r = K(qc({ logger: na })), [a, o] = S(0), [i, l] = S("disconnected"), [c, d] = S(!1), [m, f] = S(!1), v = K(!1), C = K(!1), _ = () => o((oe) => oe + 1), {
    chat: g,
    client: x,
    conversationId: p,
    contactId: y,
    contactStatus: I,
    streaming: b,
    nexusUnavailable: w,
    fallbackTransport: A
  } = e;
  W(() => (d(g.hasLiveStream()), g.subscribe(() => {
    d(g.hasLiveStream());
  })), [g]);
  const $ = K(e.onInboxEvent);
  $.current = e.onInboxEvent, W(() => {
    if (!(x != null && x.send)) return;
    const oe = new Hc();
    return Wc({
      client: x,
      streamResolver: oe,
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
      onEvent: (ie) => {
        var xe;
        return (xe = $.current) == null ? void 0 : xe.call($, ie);
      },
      onConnectionStatus: (ie) => l(ie)
    });
  }, [g, x]);
  const j = zc({
    contactStatus: I,
    activityConnectionStatus: i,
    liveStreamConnected: c
  }), E = Vc({ conversationId: p, contactId: y }), k = w || Kc(A), T = Gc({
    hostUnavailable: k,
    presence: j,
    nexusReplyDelivered: m
  }), P = n.listForThread(E), D = Yc({
    count: P.length,
    lastError: (G = P[0]) == null ? void 0 : G.lastError,
    presence: j,
    nexusReplyDelivered: m
  }), U = ae(() => {
    f((oe) => fr(oe, { type: "nexus_reply" })), v.current = !1;
  }, []), M = ae(() => {
    let oe = !1;
    try {
      oe = g.hasLiveStream();
    } catch {
      oe = !1;
    }
    f((ie) => fr(ie, { type: "transport_failure", liveStreamConnected: oe }));
  }, [g]), F = ae(
    async (oe) => {
      if (C.current) return;
      const ie = n.listForThread(E);
      if (ie.length) {
        C.current = !0;
        try {
          if (await Jc({
            items: ie,
            reason: oe,
            threadKey: E,
            metrics: r.current,
            logger: na,
            shouldSend: (be) => n.list().some((me) => me.id === be.id),
            send: async (be) => {
              const me = await g.sendMessage(be.text, {
                conversationId: p || void 0,
                contactId: y || void 0,
                attachments: be.attachmentRefs,
                ...be.modelOverride ? { modelOverride: be.modelOverride } : {},
                ...be.reasoningEffort ? { reasoningEffort: be.reasoningEffort } : {},
                bypassFallback: !0
              });
              return me.ok && me.transport !== "fallback" && f((te) => fr(te, { type: "nexus_reply" })), me;
            },
            onSent: (be) => n.remove(be.id),
            onFailed: (be, me) => n.markError(be.id, me)
          }) === "failed") {
            let be = !1;
            try {
              be = g.hasLiveStream();
            } catch {
              be = !1;
            }
            f(
              (me) => fr(me, { type: "transport_failure", liveStreamConnected: be })
            );
          }
        } finally {
          C.current = !1, _();
        }
      }
    },
    [g, y, p, n, E]
  );
  W(() => {
    if (!(j === "online" || m)) {
      v.current = !1;
      return;
    }
    Xc({
      pending: n.listForThread(E).length,
      streaming: b,
      presence: j,
      nexusReplyDelivered: m,
      flushAttempted: v.current
    }) && (v.current = !0, F("auto"));
  }, [F, m, j, n, a, b, E]);
  const V = ae(() => {
    v.current = !0, F("manual");
  }, [F]), J = ae(() => {
    const oe = n.cancelThread(E);
    if (!oe.length) {
      na.warn("outgoing_queue_cancel_empty", { threadKey: E });
      return;
    }
    const ie = oe.map((xe) => xe.localTurnId).filter((xe) => !!xe);
    ie.length && g.discardLocalUnsentTurns(ie), r.current.record("cancelled", oe.length), _();
  }, [g, n, E]), pe = ae(() => {
    r.current.record("enqueued"), _();
  }, []);
  return {
    queue: n,
    revision: a,
    queueCount: P.length,
    bannerText: D,
    // Holding for Nexus is the only reason to skip the host fallback.
    // A missing grant does not. The queue flush retries Nexus on its own.
    bypassFallback: T,
    presence: j,
    nexusReplyDelivered: m,
    threadKey: E,
    retry: V,
    cancel: J,
    noteNexusReply: U,
    noteTransportFailure: M,
    noteQueued: pe
  };
}
function Er(e, t = Pt) {
  const [n, r] = S(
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
const zd = 4e3;
function Nt(e) {
  return !!e && typeof e == "object";
}
function Vd(e) {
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
function Kd(e) {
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
      const n = Vd(t.identities);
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
      return { type: "pageSitemap", pages: Gd(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: Jd(t.screen) };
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
      return Xd(t);
    default:
      return null;
  }
}
function Gd(e) {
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
function Yd(e) {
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
function Jd(e) {
  if (!Nt(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(Yd).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function Xd(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, zd);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let zi = [];
function Da() {
  return typeof window > "u" ? zi : window.__ANX_PENDING_HOST_MSGS || [];
}
function Oa(e) {
  if (typeof window > "u") {
    zi = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function Qd(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = Da();
  Oa([...t.filter((n) => n.type !== e.type), e]);
}
function Zd() {
  const e = Da();
  return Oa(e.filter((t) => t.type === "prefillComposer")), e;
}
function eh(e) {
  Oa(Da().filter((t) => t.type !== e));
}
function Vi(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = Kd(n.data);
    r && (Qd(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of Zd())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function Ly(e, t) {
  const n = Vi({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const th = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function nh(e, t) {
  var a;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && th.has(r.contactType) ? r.contactId : ((a = e.selectedAgentId) == null ? void 0 : a.trim()) || "";
}
function rh(e, t) {
  var a;
  const n = nh(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function ah(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = rh(n, e.message.contactId);
    t = !!r, r && Vt(e.chat, r).catch((a) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: a instanceof Error ? a.message : String(a)
      });
    });
  } finally {
    eh("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function sh(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function oh(e, t) {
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
function ih(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function lh(e, t) {
  if (t != null && t.length) {
    const n = Qc(e, t), r = new Map(n.map((a, o) => [a.contactId, o]));
    return [...e].sort(
      (a, o) => (r.get(a.id) ?? 999) - (r.get(o.id) ?? 999)
    );
  }
  return [...e].sort((n, r) => {
    const a = n.unreadCount || 0, o = r.unreadCount || 0;
    return o !== a ? o - a : n.name.localeCompare(r.name, void 0, { sensitivity: "base" });
  });
}
function Bt({
  src: e,
  assetId: t,
  alt: n = "",
  className: r,
  style: a,
  fallback: o = null
}) {
  const [i, l] = S(!1), [c, d] = S(() => e ? ho(e) ? null : e : null);
  return W(() => {
    if (l(!1), !e) {
      d(null);
      return;
    }
    if (!ho(e)) {
      d(e);
      return;
    }
    let m = !1, f = null;
    return d(null), wd(e, { assetId: t }).then((v) => {
      if (m) {
        URL.revokeObjectURL(v);
        return;
      }
      f = v, d(v);
    }).catch(() => {
      m || d(e);
    }), () => {
      m = !0, f && URL.revokeObjectURL(f);
    };
  }, [e, t]), !c || i ? /* @__PURE__ */ s(wt, { children: o }) : /* @__PURE__ */ s("img", { src: c, alt: n, className: r, style: a, onError: () => l(!0) });
}
function ch(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function uh({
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
        /* @__PURE__ */ s("div", { className: "nexus-chat__avatar", children: e.avatarUrl ? /* @__PURE__ */ s(Bt, { src: e.avatarUrl, alt: "", fallback: i }) : i }),
        /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: e.name }),
          /* @__PURE__ */ s("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: e.type })
        ] }),
        (e.unreadCount || 0) > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__badge", children: e.unreadCount }) : null
      ]
    }
  );
}
function dh({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: a,
  slots: o,
  onActionSheet: i
}) {
  const l = lh(t, n), c = o == null ? void 0 : o.contactRow, d = async (m) => {
    await Vt(e, m.id, m);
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
      uh,
      {
        contact: m,
        active: f,
        highlighted: Ra(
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
$a.setOptions({ gfm: !0, breaks: !0 });
const hh = "nexus-chat-markdown";
function fh(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var a;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (a = n.parentNode) == null || a.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function mh(e) {
  const t = $a.parse(String(e || ""), { async: !1 }), n = Fi.sanitize(t, { USE_PROFILES: { html: !0 } });
  return fh(n);
}
function gh(e) {
  return e === "error" || e === "reverted";
}
function ph(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function yh(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return eu(t);
}
function bh(e) {
  const t = e.runs, n = t.filter((i) => gh(i.status)).length, r = ph(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: a, plain: o } = Zc(t);
  if (!e.expanded) {
    const i = e.streaming, l = [...t].reverse().find((d) => d.status === "running") ?? t[t.length - 1], c = l && "tool" in l && l.tool || "a tool";
    return {
      mode: i ? "working" : "summary",
      items: a.map((d) => ({ run: d, fadeLevel: 0 })),
      hiddenCount: o.length,
      errorCount: n,
      summary: i ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: i ? null : yh(t)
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
function vh({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = tu(e.result), [a, o] = S(Date.now()), [i, l] = S(!1), [c, d] = S(null), [m, f] = S(!1);
  if (W(() => {
    if (!r || r.wakeUp) return;
    const x = window.setInterval(() => o(Date.now()), 250);
    return () => window.clearInterval(x);
  }, [r]), W(() => {
    !r || r.wakeUp || m || !t || ao(r, a) && (f(!0), g());
  }, [r, a, t, m]), !Ui(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ s("span", { children: "Check-back complete" }) });
  const v = nu(r, a), C = ru(r, a), _ = ao(r, a);
  async function g() {
    if (!(!t || i)) {
      l(!0), d(null);
      try {
        await n.triggerCheckBack(t);
      } catch (x) {
        au(x) ? d(null) : d(x instanceof Error ? x.message : String(x));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: "Check-back" }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ s("div", { children: v && !_ ? su(C / 1e3) : _ ? "Due now" : "—" })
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
function _h({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, o] = S(!1), i = t ?? a, l = ou(r);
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
function xh({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = iu(e.result), [a, o] = S(""), [i, l] = S(!1), [c, d] = S(!1), [m, f] = S(!1), [v, C] = S(null);
  if (!r) return null;
  const _ = async () => {
    if (!(c || m)) {
      d(!0), C(null);
      try {
        const g = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: a.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!g.ok) {
          C(g.message || "Could not mark as not applicable");
          return;
        }
        f(!0), l(!1);
      } catch (g) {
        C(g instanceof Error ? g.message : String(g));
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
            g.key === "Enter" && _();
          }
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: c,
          onClick: () => void _(),
          children: "Send"
        }
      )
    ] }) : null,
    v ? /* @__PURE__ */ s("span", { className: "nexus-chat__error", children: v }) : null
  ] });
}
function po(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function Ih({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [o, i] = S(() => po(a));
  W(() => {
    po(a) && i(!0);
  }, [a]);
  const l = a === "error" || a === "mode_blocked" || a === "reverted" ? "nexus-chat__tool-row--error" : a === "needs_approval" ? "nexus-chat__tool-row--approval" : "";
  if (t && Ui(e.tool))
    return /* @__PURE__ */ u("div", { className: `nexus-chat__tool-row ${l}`.trim(), children: [
      /* @__PURE__ */ s("strong", { children: e.label || e.tool }),
      /* @__PURE__ */ u("span", { children: [
        " · ",
        a
      ] }),
      /* @__PURE__ */ s(vh, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = lu(e.result), d = cu(e), m = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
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
    uu(e) ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(_h, { ...du(e) }) }) : null,
    t ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(xh, { run: e, chat: t, conversationId: n }) }) : null,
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
      m ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: m }) : null
    ] }) : null
  ] });
}
function Ch({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: a
}) {
  const [o, i] = S(!1), l = bh({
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
              Ih,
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
const kh = 80, Nh = 48;
function wh(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function Sh(e, t) {
  const n = wh(e), r = "mimeType" in e && e.mimeType || null;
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
  onToggleAutoVoice: v,
  onOpenVoiceSettings: C,
  chunkHighlight: _ = !0
}) {
  const g = K(null), x = Er(a ?? null), p = K(!0), y = K(a ?? null), I = K(null), b = K(!1);
  if (Li(() => {
    const A = g.current;
    if (!A) return;
    const $ = y.current !== (a ?? null);
    y.current = a ?? null;
    const j = I.current;
    if (!$ && j) {
      const E = A.scrollHeight - j.height;
      E > 0 && (A.scrollTop += E), I.current = null, p.current = !1;
      return;
    }
    ($ || p.current) && (A.scrollTop = A.scrollHeight, p.current = !0);
  }, [e, t, a]), W(() => {
    l || (b.current = !1);
  }, [l]), W(() => {
    if (!g.current || !t || !p.current) return;
    let $ = 0;
    const j = () => {
      g.current && p.current && (g.current.scrollTop = g.current.scrollHeight, $ = requestAnimationFrame(j));
    };
    return $ = requestAnimationFrame(j), () => cancelAnimationFrame($);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const w = () => {
    if (!c || !i || l || b.current) return;
    const A = g.current;
    b.current = !0, I.current = A ? { count: e.length, height: A.scrollHeight } : null, c();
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
        A && (p.current = A.scrollHeight - A.scrollTop - A.clientHeight <= kh, A.scrollTop <= Nh && w());
      },
      children: [
        l ? /* @__PURE__ */ s("div", { className: "nexus-chat__load-older", style: { textAlign: "center", fontSize: 11, color: "var(--nx-chat-muted)" }, children: "Loading older messages…" }) : i && c ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__load-older nexus-chat__chip nexus-chat__chip--clickable",
            onClick: w,
            children: "Load older messages"
          }
        ) : null,
        e.map((A) => {
          var P;
          const $ = A.role === "user", j = !$ && t && A === e[e.length - 1] && !((P = A.text) != null && P.trim()), E = hu(A), k = fu(A), T = A.id === d;
          return /* @__PURE__ */ u(
            "div",
            {
              "data-turn-id": A.id,
              className: `nexus-chat__turn nexus-chat__turn--${$ ? "user" : "assistant"}${j ? " nexus-chat__turn--streaming" : ""}${E ? " nexus-chat__turn--voice" : ""}${k ? " nexus-chat__turn--chat-only" : ""}${T ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": E ? "voice" : k ? "chat_only" : void 0,
              style: T ? { position: "relative" } : void 0,
              children: [
                T ? /* @__PURE__ */ u("div", { className: "nexus-chat__speaking-controls", children: [
                  /* @__PURE__ */ s("button", { type: "button", onClick: f, title: "Stop speaking", "aria-label": "Stop speaking", children: "⏹" }),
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
                  C ? /* @__PURE__ */ s("button", { type: "button", onClick: C, title: "Voice settings", "aria-label": "Voice settings", children: "⚙️" }) : null
                ] }) : null,
                A.senderName || E ? /* @__PURE__ */ u("div", { style: { fontSize: 11, color: "var(--nx-chat-muted)", marginBottom: 4 }, children: [
                  E ? /* @__PURE__ */ s("span", { title: "Spoken in a call", children: "🎙 " }) : null,
                  A.senderName
                ] }) : null,
                k ? /* @__PURE__ */ s(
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
                    className: hh,
                    dangerouslySetInnerHTML: { __html: mh(A.text) }
                  }
                ) : null,
                (A.attachments || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: (A.attachments || []).map((D, U) => {
                  const M = Sh(D, U);
                  return /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__chip nexus-chat__chip--clickable",
                      onClick: () => o == null ? void 0 : o(M),
                      children: M.name
                    },
                    `${A.id}-att-${U}`
                  );
                }) }) : null,
                (A.cards || []).map((D, U) => /* @__PURE__ */ u("article", { className: "nexus-chat__fallback-card", "data-nexus-card": D.kind || "card", children: [
                  D.title ? /* @__PURE__ */ s("strong", { children: D.title }) : null,
                  D.body ? /* @__PURE__ */ s("p", { children: D.body }) : null
                ] }, D.id || `${A.id}-card-${U}`)),
                /* @__PURE__ */ s(
                  Ch,
                  {
                    runs: A.toolEvents || [],
                    streaming: !!(t && A === e[e.length - 1] && !$),
                    chat: r,
                    conversationId: a,
                    onOpenFile: o
                  }
                ),
                T && _ && x.chunk ? /* @__PURE__ */ s("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
                  length: Math.max(x.chunk.total, x.chunk.index + 1)
                }).map((D, U) => /* @__PURE__ */ s(
                  "span",
                  {
                    className: `nexus-chat__chunk-dot${U < x.chunk.index ? " is-done" : U === x.chunk.index ? " is-playing" : " is-queued"}`
                  },
                  U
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
function Ki(e, t) {
  const n = t.trim();
  return n ? e.trim() ? /\s$/.test(e) ? `${e}${n}` : `${e} ${n}` : n : e;
}
const Gi = "anx.chat.dictation", Yi = "anx.chat.listCollapsed", Ah = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function Th(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function Ji(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function yo(e) {
  return e ? Th(e).some((r) => Ah.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function Mh(e) {
  const t = Pa(e || []);
  return t.find((r) => Ji(r).includes("whisper")) || t[0] || null;
}
function Eh(e) {
  var i, l;
  const t = e.models || [], n = Pa(t), r = ((i = e.prefs) == null ? void 0 : i.sttModelId) || "", a = n.find((c) => c.id === r || c.modelRef === r) || Mh(n), o = ((l = e.prefs) == null ? void 0 : l.method) || "phone";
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
    return a && so(a) ? { method: "model", sttModel: a, note: null } : {
      method: "phone",
      sttModel: null,
      note: e.phoneAvailable ? "No speech model is on this subscription. Using the phone microphone." : "No speech model is on this subscription."
    };
  if (e.preferWorkload && a && so(a))
    return { method: "model", sttModel: a, note: null };
  if (e.phoneAvailable) return { method: "phone", sttModel: a, note: null };
  if (a) {
    const c = Ji(a).includes("whisper");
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
function bo(e) {
  try {
    const t = e.getItem(Yi);
    if (t === "1") return !0;
    if (t === "0") return !1;
  } catch {
  }
  return null;
}
function Rh(e, t) {
  try {
    e.setItem(Yi, t ? "1" : "0");
  } catch {
  }
}
function Ph(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function Lh(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function vo(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function Uh(e) {
  try {
    const t = e.getItem(Gi);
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
function $h(e, t) {
  try {
    e.setItem(Gi, JSON.stringify(t));
  } catch {
  }
}
function Bh() {
  return !1;
}
const Xi = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function Dh(e, t) {
  return ("filename" in e && typeof e.filename == "string" ? e.filename.trim() : "") || `Attachment ${t + 1}`;
}
function _o(e, t) {
  var o;
  const n = t == null ? void 0 : t.trim();
  if (!n) return null;
  const r = e.find((i) => i.id === n);
  if (!r || r.type !== "agent" && r.type !== "asset_agent") return null;
  const a = (r.agentId || r.id).trim();
  return a ? { agentId: a, virtualEmployeeId: ((o = r.virtualEmployeeId) == null ? void 0 : o.trim()) || null } : null;
}
function Oh(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && Xi.has(n.status)))
      return n;
  }
  return null;
}
function Fh(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function jh(e, t) {
  var l, c, d, m, f, v, C;
  const n = Oh(e), r = !!(t != null && t.callSid && t.status && !Xi.has(t.status)), a = n == null ? void 0 : n.dialIn, o = ((l = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : l.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, i = ((d = a == null ? void 0 : a.accessCode) == null ? void 0 : d.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((m = n == null ? void 0 : n.toMasked) == null ? void 0 : m.trim()) || null,
    dialIn: o || i ? { phone: o, accessCode: i } : null,
    error: n ? ((f = n.errorMessage) == null ? void 0 : f.trim()) || ((v = t == null ? void 0 : t.errorMessage) == null ? void 0 : v.trim()) || null : ((C = t == null ? void 0 : t.errorMessage) == null ? void 0 : C.trim()) || Fh(e)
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
function Qi() {
  var e;
  return typeof window > "u" ? !1 : typeof ((e = Rr().ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
function Pr(e) {
  var n;
  const t = (n = Rr().ReactNativeWebView) == null ? void 0 : n.postMessage;
  t && t(JSON.stringify(e));
}
function Zi(e) {
  if (typeof e == "string")
    try {
      const t = JSON.parse(e);
      return t && typeof t == "object" ? t : null;
    } catch {
      return null;
    }
  return e && typeof e == "object" ? e : null;
}
function qh(e = 1500) {
  return _a() ? Promise.resolve(!0) : Qi() ? new Promise((t) => {
    let n = !1;
    const r = (i) => {
      n || (n = !0, window.removeEventListener("message", a), clearTimeout(o), t(i));
    }, a = (i) => {
      const l = Zi(i.data);
      (l == null ? void 0 : l.type) === "speechAvailability" && r(l.available === !0);
    }, o = setTimeout(() => r(!1), e);
    window.addEventListener("message", a), Pr({ type: "speechProbe" });
  }) : Promise.resolve(!1);
}
function Hh(e) {
  const t = Rr(), n = t.SpeechRecognition || t.webkitSpeechRecognition;
  if (!n) throw new Error("Speech recognition is not available on this device.");
  const r = new n();
  r.lang = e || "en-US", r.continuous = !0, r.interimResults = !0;
  let a = "", o = null;
  return r.onresult = (i) => {
    var d, m;
    const l = [], c = i.results;
    if (c) {
      for (let f = 0; f < c.length; f++) {
        const v = (m = (d = c[f]) == null ? void 0 : d[0]) == null ? void 0 : m.transcript;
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
function Wh(e) {
  return new Promise((t, n) => {
    let r = !1;
    const a = (l, c) => {
      r || (r = !0, window.removeEventListener("message", o), clearTimeout(i), l ? n(l) : t(c));
    }, o = (l) => {
      const c = Zi(l.data);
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
function zh(e) {
  Pr({ type: "speechStop", requestId: e });
}
function xo(e) {
  Pr({ type: "speechCancel", requestId: e });
}
function Vh() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function Kh(e) {
  const t = e.now ?? (() => Date.now()), { recorder: n, releaseStream: r, mimeType: a } = e, o = [], i = t();
  let l = () => {
  }, c = () => {
  };
  const d = new Promise((_, g) => {
    l = _, c = g;
  });
  let m = !1, f = !1;
  const v = (_) => {
    m || (m = !0, r(), _ ? c(_) : l(new Blob(o, { type: n.mimeType || a })));
  };
  n.ondataavailable = (_) => {
    _.data.size && o.push(_.data), e.onChunk && _.data.size && _.data.arrayBuffer().then((g) => {
      var x;
      return (x = e.onChunk) == null ? void 0 : x.call(e, g);
    }).catch(() => {
    });
  }, n.onerror = () => v(new Error("Recording failed.")), n.onstop = () => v();
  const C = () => {
    if (!(f || m))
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
async function Gh(e) {
  var o;
  if (typeof navigator > "u" || !((o = navigator.mediaDevices) != null && o.getUserMedia))
    throw new $t("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new $t("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (i) {
    throw new $t(mu(i));
  }
  const n = Vh(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), a = Kh({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((i) => i.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), a;
}
async function Yh(e, t) {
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
function yt(e, t) {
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
function Jh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...yt(t, e), children: /* @__PURE__ */ s("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function el({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...yt(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ s("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ s("path", { d: "M12 18v3.5" })
  ] });
}
function tl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...yt(t, e), children: /* @__PURE__ */ s("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function xa({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...yt(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ s("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ s("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function nl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...yt(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ s("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function Io({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...yt(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M12 20V4" }),
    /* @__PURE__ */ s("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function Xh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...yt(t, e), children: /* @__PURE__ */ s("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function Qh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...yt(t, e), children: /* @__PURE__ */ s("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function Zh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...yt(t, e), children: /* @__PURE__ */ s("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function ef({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...yt(t, e), children: /* @__PURE__ */ s("path", { d: "M12 5v14M5 12h14" }) });
}
function tf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...yt(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ s("path", { d: "m16 16 4 4" })
  ] });
}
function nf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...yt(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function rf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...yt(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "3", y: "4.5", width: "18", height: "4.5", rx: "1.2" }),
    /* @__PURE__ */ s("path", { d: "M5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18.5V9" }),
    /* @__PURE__ */ s("path", { d: "M10 13h4" })
  ] });
}
const Co = ["low", "high", "xhigh"];
function rl(e) {
  if (!(e != null && e.length)) return [...Co];
  const t = Co.filter((n) => e.includes(n));
  return t.length ? [...t] : [...e];
}
function _r(e) {
  return e === "xhigh" ? "xHigh" : e === "none" ? "None" : e.charAt(0).toUpperCase() + e.slice(1);
}
function al(e, t) {
  const n = rl(t);
  return e && n.includes(e) ? e : n[n.length - 1];
}
function af(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function sf(e) {
  return e !== "off";
}
function of(e) {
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
function lf(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function cf(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let a = { ...ra }, o = !1, i = !1;
  const l = (_) => _ ?? "__default__", c = (_) => {
    const g = { ...a, ..._ };
    g.speaking === a.speaking && g.text === a.text && g.turnId === a.turnId && g.agentId === a.agentId && g.audioUrl === a.audioUrl && lf(g.chunk, a.chunk) || (a = g, r.forEach((x) => {
      try {
        x(a);
      } catch {
      }
    }));
  };
  function d(_) {
    const g = l(_);
    let x = t.get(g);
    return x || (x = e.createController(_), t.set(g, x)), x;
  }
  function m(_, g) {
    return _.chunk ? { ..._.chunk, status: g } : null;
  }
  async function f() {
    var _, g;
    if (!o) {
      o = !0;
      try {
        for (; n.length > 0 && !i; ) {
          const x = n.shift();
          c({
            speaking: !0,
            text: x.text,
            turnId: x.turnId,
            agentId: x.agentId,
            chunk: m(x, "playing")
          });
          try {
            const p = d(x.agentId);
            if (x.prepared && typeof p.playPrepared == "function") {
              const y = await x.prepared;
              y ? (c({ audioUrl: y.audioUrl }), await p.playPrepared(y.audioUrl)) : (await p.speak(x.text, { forceRecreate: !0 }), c({ audioUrl: ((_ = p.getState) == null ? void 0 : _.call(p).audioUrl) ?? null }));
            } else
              await p.speak(x.text, { forceRecreate: !0 }), c({ audioUrl: ((g = p.getState) == null ? void 0 : g.call(p).audioUrl) ?? null });
          } catch (p) {
            console.warn("[chat] auto-speak chunk failed", p);
          }
          x.chunk && c({ chunk: m(x, "done") });
        }
      } finally {
        o = !1, n.length === 0 && c({ ...ra });
      }
    }
  }
  const v = () => {
    for (const _ of t.values())
      try {
        _.cancel();
      } catch {
      }
  }, C = () => {
    var _;
    for (const g of n)
      try {
        (_ = g.prepareAbort) == null || _.abort();
      } catch {
      }
  };
  return {
    speak(_, g, x = null, p = null) {
      var A;
      const y = String(_ || "").trim();
      if (!y) return;
      i = !1;
      const I = l(g);
      if (!(!!x && n.some(($) => l($.agentId) === I && $.turnId === x))) {
        for (let $ = n.length - 1; $ >= 0; $ -= 1)
          if (l(n[$].agentId) === I) {
            try {
              (A = n[$].prepareAbort) == null || A.abort();
            } catch {
            }
            n.splice($, 1);
          }
      }
      const w = { text: y, agentId: g, turnId: x, chunk: p };
      if (e.parallel !== !1) {
        const $ = d(g);
        if (typeof $.prepare == "function") {
          const j = typeof AbortController < "u" ? new AbortController() : void 0;
          w.prepareAbort = j, w.prepared = $.prepare(y, { signal: j == null ? void 0 : j.signal }).catch(() => null);
        }
      }
      n.push(w), f();
    },
    interrupt() {
      var g;
      const _ = af(((g = e.getInterruptPolicy) == null ? void 0 : g.call(e)) ?? "skip_current");
      sf(_) && (v(), of(_) && (C(), n.length = 0));
    },
    cancel() {
      i = !0, C(), n.length = 0, v(), c({ ...ra });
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
    subscribe(_) {
      return r.add(_), _(a), () => {
        r.delete(_);
      };
    }
  };
}
const sl = "anx-chat-auto-voice";
function Uy(e = !1) {
  try {
    const t = localStorage.getItem(sl);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function $y(e) {
  try {
    localStorage.setItem(sl, e ? "1" : "0");
  } catch {
  }
}
function ol(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function uf(e) {
  const t = e.trim();
  let n = 5381;
  for (let r = 0; r < t.length; r += 1)
    n = (n << 5) + n + t.charCodeAt(r) | 0;
  return `${t.length}:${n}`;
}
function il(e) {
  const {
    conversationId: t,
    agentId: n,
    createController: r,
    getInterruptPolicy: a,
    turns: o,
    streaming: i,
    autoVoice: l,
    enabled: c = !0,
    chunkingConfig: d = gu,
    idleTimeoutMs: m = 15 * 60 * 1e3,
    store: f = Pt
  } = e, v = K(r);
  v.current = r;
  const C = K(a);
  C.current = a;
  const _ = K(n);
  _.current = n;
  const g = K(t);
  g.current = t;
  const x = K(d);
  x.current = d;
  const p = K(null);
  p.current === null && (p.current = cf({
    createController: (T) => v.current(T),
    getInterruptPolicy: () => {
      var T;
      return ((T = C.current) == null ? void 0 : T.call(C)) ?? "skip_current";
    },
    parallel: x.current.parallel
  }));
  const y = p.current, [I, b] = S(() => y.getState());
  W(() => y.subscribe((P) => {
    b(P);
    const D = g.current;
    D && (P.speaking && P.text ? f.speakingStart(D, P.turnId ?? "", P.text, {
      agentId: P.agentId,
      source: "auto",
      chunk: P.chunk,
      audioUrl: P.audioUrl
    }) : f.speakingEnd(D, { source: "auto" }), P.chunk && f.chunkProgress(D, P.chunk, P.audioUrl));
  }), [y, f]), W(() => t ? f.subscribe((P) => {
    if (P.conversationId === t) {
      if (P.type === "cancel-speech") {
        y.cancel();
        return;
      }
      P.type === "auto-voice-toggle" && !P.enabled && y.cancel();
    }
  }) : void 0, [t, y, f]), W(() => {
    l || y.cancel();
  }, [l, y]);
  const w = K(/* @__PURE__ */ new Map()), A = K(/* @__PURE__ */ new Map());
  W(() => {
    var oe;
    if (!l || !c) return;
    const T = o[o.length - 1];
    if (!T || T.role !== "assistant" || !((oe = T.text) != null && oe.trim())) return;
    const P = T.text.trim(), D = ol(T), U = g.current, M = uf(P);
    if (!i && U && f.isSpoken(U, M)) return;
    const F = o.lastIndexOf(T), V = [...o.slice(0, F)].reverse().find((ie) => ie.role === "user");
    if (U && V && !f.isLocalUserTurn(U, pu(V.text || ""))) {
      f.markSpoken(U, M);
      return;
    }
    if (U && f.isStandby(m)) {
      f.markSpoken(U, M);
      return;
    }
    let J = w.current.get(D) ?? 0;
    const pe = yu(P, x.current).length;
    let G = A.current.get(D) ?? 0;
    for (; ; ) {
      const ie = bu(P, J, i, x.current);
      if (!ie) break;
      J = ie.to, w.current.set(D, J);
      const xe = G;
      if (G += 1, A.current.set(D, G), ie.skip) {
        U && f.chunkProgress(U, {
          index: xe,
          total: pe,
          from: ie.from,
          to: ie.to,
          status: "done"
        });
        continue;
      }
      y.speak(ie.text, _.current, T.id ?? null, {
        index: xe,
        total: pe,
        from: ie.from,
        to: ie.to
      });
    }
    !i && J >= P.length && U && f.markSpoken(U, M);
  }, [l, c, i, o, y, f, m]);
  const [$, j] = S(() => l && f.isStandby(m));
  W(() => {
    var M;
    const T = () => j(l && f.isStandby(m));
    T();
    const P = f.getLastLocalActivityAt();
    if (P == null) return;
    const D = Math.max(0, P + m - Date.now()), U = setTimeout(T, D + 1e3);
    return (M = U.unref) == null || M.call(U), () => clearTimeout(U);
  }, [f, m, o, i, l]);
  const E = ae(() => {
    y.cancel();
  }, [y]), k = ae(() => {
    y.interrupt();
  }, [y]);
  return {
    queue: y,
    speaking: I.speaking,
    speakingText: I.text,
    speakingTurnId: I.turnId,
    cancel: E,
    interrupt: k,
    standby: $
  };
}
const df = "Hi, this is how I sound.";
function mr(e) {
  return e instanceof Error ? e.message : String(e ?? "");
}
function ll({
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
  const [f, v] = S(null), [C, _] = S([]), [g, x] = S([]), [p, y] = S(!1), [I, b] = S(null), [w, A] = S(""), [$, j] = S(""), [E, k] = S(!1), [T, P] = S(!1), [D, U] = S(null), [M, F] = S(null), V = K(null), J = ae(() => {
    const Q = V.current;
    if (Q) {
      try {
        Q.pause(), Q.src = "";
      } catch {
      }
      V.current = null;
    }
  }, []);
  W(() => {
    if (!e) return;
    let Q = !1;
    return y(!0), b(null), U(null), F(null), (async () => {
      try {
        const [ve, z] = await Promise.all([
          r ? vu(n, { agentId: r, virtualAgentId: a }).catch(() => null) : Promise.resolve(null),
          $i(n, "tts").catch(() => [])
        ]);
        if (Q) return;
        v(ve), _(z), A((ve == null ? void 0 : ve.ttsModelId) ?? ""), j((ve == null ? void 0 : ve.ttsVoicePreset) ?? "");
      } catch (ve) {
        Q || b(mr(ve) || "Could not load voice settings.");
      } finally {
        Q || y(!1);
      }
    })(), () => {
      Q = !0;
    };
  }, [e, n, r, a]), W(() => {
    if (!e) return;
    const Q = w || (f == null ? void 0 : f.effectiveTtsModelId) || i || "";
    if (!n || !Q) {
      x([]);
      return;
    }
    let ve = !1;
    return _u(n, { modelId: Q }).then((z) => {
      ve || x(z.voices);
    }).catch(() => {
      ve || x([]);
    }), () => {
      ve = !0;
    };
  }, [e, n, w, f == null ? void 0 : f.effectiveTtsModelId, i]), W(() => J, [J, w]);
  const pe = (f == null ? void 0 : f.canAdjust) !== !1 && !!r, G = !!(f != null && f.ttsModelId), oe = he(
    () => {
      var Q;
      return w || (f == null ? void 0 : f.effectiveTtsModelId) || i || ((Q = C.find((ve) => ve.runnable !== !1)) == null ? void 0 : Q.id) || "";
    },
    [w, f == null ? void 0 : f.effectiveTtsModelId, i, C]
  ), ie = he(
    () => $ || (w ? "" : f == null ? void 0 : f.effectiveVoicePreset) || (w ? "" : l) || "",
    [$, w, f == null ? void 0 : f.effectiveVoicePreset, l]
  ), xe = he(() => {
    const Q = g.map((z) => ({ id: z.id, title: z.title || z.id })), ve = $.trim();
    return ve && !Q.some((z) => z.id === ve) && Q.unshift({ id: ve, title: `${ve} (custom)` }), Q;
  }, [g, $]), be = ae(async () => {
    if (!(!n || !r)) {
      k(!0), U(null), F(null);
      try {
        const Q = w ? await xu(n, {
          agentId: r,
          ttsModelId: w,
          ttsVoicePreset: $.trim() || null,
          virtualAgentId: a
        }) : await oo(n, { agentId: r, virtualAgentId: a });
        v(Q), A((Q == null ? void 0 : Q.ttsModelId) ?? ""), j((Q == null ? void 0 : Q.ttsVoicePreset) ?? ""), F(w ? "Voice saved." : "Reset to the agent default."), m == null || m();
      } catch (Q) {
        U(mr(Q) || "Could not save voice settings.");
      } finally {
        k(!1);
      }
    }
  }, [n, r, a, w, $, m]), me = ae(async () => {
    if (!(!n || !r)) {
      k(!0), U(null), F(null);
      try {
        const Q = await oo(n, { agentId: r, virtualAgentId: a });
        v(Q), A(""), j(""), F("Reset to the agent default."), m == null || m();
      } catch (Q) {
        U(mr(Q) || "Could not reset voice settings.");
      } finally {
        k(!1);
      }
    }
  }, [n, r, a, m]), te = ae(async () => {
    if (!(!n || !oe)) {
      J(), P(!0), U(null), F(null);
      try {
        const Q = await Iu(
          n,
          {
            model: oe,
            text: df,
            voice: ie || void 0,
            voiceSampleRef: w ? void 0 : c ?? void 0,
            voiceSampleTranscript: w ? void 0 : d ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!Q.ok) {
          U(Q.errorMessage || "The voice test failed.");
          return;
        }
        V.current = await Cu(Q.audioUrl);
      } catch (Q) {
        U(mr(Q) || "The voice test failed.");
      } finally {
        P(!1);
      }
    }
  }, [
    n,
    oe,
    ie,
    w,
    c,
    d,
    J
  ]);
  if (!e) return null;
  const nt = C.find((Q) => Q.id === oe) ?? null, lt = (nt == null ? void 0 : nt.displayName) || oe || "—";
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
        p ? null : /* @__PURE__ */ u(wt, { children: [
          /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: G ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              lt,
              ie ? ` · ${ie}` : ""
            ] }),
            !G && (f != null && f.effectiveTtsModelId) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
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
                  value: w,
                  disabled: E || !n,
                  onChange: (Q) => {
                    A(Q.target.value), j("");
                  },
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Use agent default" }),
                    C.map((Q) => /* @__PURE__ */ s("option", { value: Q.id, children: Q.displayName || Q.id }, Q.id))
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
                  value: $,
                  disabled: E || !n || !oe,
                  onChange: (Q) => j(Q.target.value),
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Model default" }),
                    xe.map((Q) => /* @__PURE__ */ s("option", { value: Q.id, children: Q.title }, Q.id))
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
                  disabled: E || !n,
                  onClick: () => void be(),
                  children: E ? "Saving…" : "Save"
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: E || !n || !G,
                  onClick: () => void me(),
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
              disabled: T || !n || !oe,
              onClick: () => void te(),
              children: T ? "Testing…" : "Test voice"
            }
          ) }),
          D ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: D }) : null,
          M ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: M }) : null
        ] })
      ]
    }
  ) });
}
function ko(e) {
  return e instanceof Error ? e.message : e == null ? "" : String(e);
}
function No({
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
  onCancelQueue: v,
  onQueued: C,
  onNexusReply: _,
  onTransportFailure: g,
  modelOverride: x,
  reasoningEffort: p = null,
  reasoningLevels: y = null,
  onReasoningEffort: I,
  autoVoice: b = !1,
  onToggleAutoVoice: w,
  autoSpeak: A = !0,
  ttsEnabled: $ = !0,
  idleTimeoutMs: j,
  speakFallback: E = null,
  chunkingConfig: k,
  voiceInterruptPolicy: T = "skip_current",
  textScaleDelta: P = 0,
  onTextScaleDelta: D,
  dictationEnabled: U = !0,
  dictationMethod: M = "phone",
  sttModelId: F = null,
  sttLive: V = !1,
  grantMissing: J = !1,
  dictationNote: pe = null,
  commandClient: G,
  onOpenFile: oe,
  callsEnabled: ie = !0,
  onRegisterDraftSetter: xe
}) {
  var Ct, kt, Et;
  const [be, me] = S(""), [te, nt] = S([]), [lt, Q] = S(null), [ve, z] = S(null), [ue, fe] = S("idle"), ce = K(null), De = K(null), We = K(null), Ee = K({
    agentId: null,
    virtualEmployeeId: null
  }), vt = K(T);
  vt.current = T;
  const ht = K(null), Oe = K(null), St = K(null);
  W(() => {
    if (xe)
      return xe((L) => {
        me((Y) => Ki(Y, L));
      }), () => xe(null);
  }, [xe]), W(() => {
    const L = We.current;
    L && (L.style.height = "auto", L.style.height = `${Math.min(L.scrollHeight, 160)}px`);
  }, [be]);
  const Dt = he(() => {
    if (lt == null) return [];
    const L = lt.toLowerCase();
    return t.filter((Y) => Y.name.toLowerCase().includes(L)).slice(0, 8);
  }, [t, lt]), At = (L) => {
    const Y = L.match(/@([^\s@[]*)$/);
    Q(Y ? Y[1] : null);
  }, Ge = ae(async (L = !1) => {
    var je;
    const Y = be.trim();
    if (!Y && !te.length) return;
    const ge = ku(Y).cleanText || Y, Ne = (st, Fe, qe) => {
      i.enqueue({
        threadKey: l,
        text: ge,
        attachmentRefs: te,
        modelOverride: x || void 0,
        reasoningEffort: p,
        localTurnId: qe,
        hold: st,
        ...Fe ? { lastError: Fe } : {}
      }) && (qe && e.discardLocalUnsentTurns([qe]), me(""), nt([]), C == null || C());
    };
    if (a && !L) {
      Ne("streaming");
      return;
    }
    let Ue;
    try {
      b && ((je = ht.current) == null || je.interrupt()), Ue = await e.sendMessage(ge, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: te.length ? te : void 0,
        ...x ? { modelOverride: x } : {},
        ...p ? { reasoningEffort: p } : {},
        ...m ? { bypassFallback: !0 } : {},
        ...b ? { voiceMode: !0 } : {},
        ...L ? { deliveryMode: "steer" } : {}
      });
    } catch (st) {
      Ue = { ok: !1, code: "exception", message: st instanceof Error ? st.message : "Nexus could not be reached. Try again shortly." };
    }
    if (Ue.ok) {
      me(""), nt([]), Ue.transport !== "fallback" && (_ == null || _());
      return;
    }
    if (!Nu({ code: Ue.code, message: Ue.message })) return;
    const at = Ue.localTurnId || wu(e.getState().turns);
    Ne("unreachable", Ue.message, at), g == null || g();
  }, [
    m,
    e,
    r,
    n,
    x,
    _,
    C,
    g,
    te,
    p,
    i,
    a,
    be,
    l
  ]), Tt = async (L) => {
    if (!(L != null && L.length)) return;
    z(null);
    const Y = Eu("conversation", {
      conversationId: n || void 0
    }), ee = [];
    for (const ge of Array.from(L))
      try {
        const Ne = await e.uploadAttachment(ge, Y);
        Ne != null && Ne.descriptor && ee.push(Ne.descriptor);
      } catch (Ne) {
        z(Ne instanceof Error ? Ne.message : String(Ne));
      }
    nt((ge) => [...ge, ...ee]), ce.current && (ce.current.value = "");
  }, Re = (L) => {
    const Y = `@[${L.name}](${L.id}) `;
    me((ee) => ee.replace(/@([^\s@[]*)$/, Y)), Q(null);
  }, It = ae((L) => {
    const Y = L.trim();
    Y && me((ee) => ee ? `${ee} ${Y}` : Y);
  }, []), Ye = ae(async () => {
    if (!Oe.current) {
      if (J) {
        z("Sign in with Nexus to chat.");
        return;
      }
      St.current = null, z(null), fe("recording");
      try {
        if (M === "phone" && (_a() || Qi()))
          if (_a()) {
            const Y = Hh(typeof navigator < "u" ? navigator.language : "en-US");
            Oe.current = {
              cancel: () => Y.abort(),
              finish: async (ee) => {
                if (!ee) {
                  Y.abort();
                  return;
                }
                const ge = Y.stop();
                It(ge);
                const Ne = ea({
                  liveText: ge,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: Y.error()
                });
                if (Ne.action === "fail") throw new $t(Ne.code);
              }
            };
          } else {
            const Y = `stt_${Date.now()}`, ee = Wh(Y);
            ee.catch((ge) => {
              console.warn("anx.chat.dictation native speech ended", ge);
            }), Oe.current = {
              cancel: () => xo(Y),
              finish: async (ge) => {
                if (!ge) {
                  xo(Y);
                  return;
                }
                zh(Y);
                const Ne = await ee;
                It(Ne);
                const Ue = ea({
                  liveText: Ne,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1
                });
                if (Ue.action === "fail") throw new $t(Ue.code);
              }
            };
          }
        else {
          if (M === "phone")
            throw new $t("speech-unavailable", { message: pe });
          {
            let Y = "", ee = null;
            if (V && G && F && M !== "direct") {
              const Ne = await Su(G, { modelId: F }), Ue = Array.isArray(Ne.endpoints) ? Ne.endpoints[0] : null;
              Ne.token && Ue && (ee = Au({
                wsUrl: Ue,
                token: Ne.token,
                modelId: Ne.modelId || F,
                onPartial: (at) => {
                  Y = at;
                },
                onFinal: (at) => {
                  Y = `${Y} ${at}`.trim();
                }
              }));
            }
            const ge = await Gh({
              onChunk: ee ? (Ne) => ee == null ? void 0 : ee.send(Ne) : void 0
            });
            Oe.current = {
              cancel: () => {
                ge.cancel(), ee == null || ee.close();
              },
              finish: async (Ne) => {
                var Fe;
                if (!Ne) {
                  ge.cancel(), ee == null || ee.close();
                  return;
                }
                const Ue = ge.elapsedMs(), at = await ge.stop();
                ee == null || ee.close();
                const je = ea({
                  liveText: Y,
                  blobBytes: at.size,
                  captureMs: Ue,
                  rail: M === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(G && F)
                });
                if (je.action === "fail")
                  throw new $t(
                    je.code,
                    je.code === "no-speech-model" ? { message: pe } : {}
                  );
                if (je.action === "insert") {
                  It(je.text);
                  return;
                }
                if (je.action === "send-audio") {
                  const qe = await Yh(at, "voice-message.webm"), He = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [qe],
                    ...x ? { modelOverride: x } : {},
                    ...p ? { reasoningEffort: p } : {},
                    bypassFallback: !0
                  });
                  if (!He.ok) throw new Error(He.message || "Could not send the recording.");
                  return;
                }
                fe("working");
                let st;
                try {
                  st = await Tu(G, {
                    modelId: F,
                    audioBlob: at
                  });
                } catch (qe) {
                  const He = ko(qe);
                  throw console.warn("anx.chat.dictation transcribe failed", He), new $t(Mu(qe));
                }
                if (!((Fe = st.text) != null && Fe.trim())) throw new $t("no-transcript");
                It(st.text);
              }
            };
          }
        }
        const L = St.current;
        if (L && Oe.current) {
          const Y = Oe.current;
          Oe.current = null, await Y.finish(L === "commit"), fe("idle");
        }
      } catch (L) {
        Oe.current = null, fe("idle");
        const Y = ko(L) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", Y), z(Y);
      }
    }
  }, [
    It,
    e,
    G,
    r,
    n,
    M,
    pe,
    J,
    x,
    p,
    V,
    F
  ]), Se = ae(async (L) => {
    const Y = Oe.current;
    if (Oe.current = null, !Y) {
      St.current = L ? "commit" : "cancel", fe("idle");
      return;
    }
    fe(L ? "working" : "idle");
    try {
      await Y.finish(L);
    } catch (ee) {
      const ge = ee instanceof Error ? ee.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", ge), z(ge);
    } finally {
      fe("idle");
    }
  }, []), Ot = (L) => {
    if (L.button === 0) {
      L.preventDefault();
      try {
        L.currentTarget.setPointerCapture(L.pointerId);
      } catch {
      }
      Ye();
    }
  }, Gt = (L) => {
    if (ue !== "recording" && ue !== "cancel") return;
    const Y = L.currentTarget.getBoundingClientRect(), ee = vo(Y, L.clientX, L.clientY);
    fe(ee ? "cancel" : "recording");
  }, Pe = (L) => {
    const Y = L.currentTarget.getBoundingClientRect(), ee = vo(Y, L.clientX, L.clientY);
    Se(Lh({ leftTarget: ee }) === "commit");
  }, ye = Wi(e), [rt, Mt] = S(!1), [q, ne] = S(!1), ke = jh(ye.calls, e.getVoiceSurface()), $e = _o(t, r);
  Ee.current = {
    agentId: ($e == null ? void 0 : $e.agentId) ?? r ?? null,
    virtualEmployeeId: ($e == null ? void 0 : $e.virtualEmployeeId) ?? null
  };
  const ft = K(E);
  ft.current = E;
  const Je = il({
    conversationId: n ?? null,
    agentId: ($e == null ? void 0 : $e.agentId) ?? r ?? null,
    createController: (L) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const Y = Ee.current, ee = ft.current;
      return e.createSpeakTurn({
        agentId: L,
        virtualAgentId: (Y == null ? void 0 : Y.virtualEmployeeId) ?? null,
        fallbackModelId: (ee == null ? void 0 : ee.modelId) ?? null,
        fallbackVoiceId: (ee == null ? void 0 : ee.voiceId) ?? null,
        fallbackVoiceSampleRef: (ee == null ? void 0 : ee.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (ee == null ? void 0 : ee.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => vt.current,
    turns: ye.turns,
    streaming: !!a,
    autoVoice: b,
    enabled: A,
    idleTimeoutMs: j,
    chunkingConfig: k
  });
  ht.current = Je;
  const mt = ae(
    async (L) => {
      if (Mt(!1), !ie) return;
      const Y = _o(t, r);
      if (!Y) {
        const ee = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), z(ee);
        return;
      }
      z(null);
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
      } catch (ee) {
        const ge = ee instanceof Error ? ee.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: L, message: ge }), z(ge);
      }
    },
    [ie, e, r, t, n]
  ), de = ae(async () => {
    Mt(!1);
    const L = ke.agentId, Y = ke.callSid;
    if (!(!L || !Y)) {
      z(null);
      try {
        await e.endCall({ agentId: L, callSid: Y });
      } catch (ee) {
        const ge = ee instanceof Error ? ee.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: ge }), z(ge);
      }
    }
  }, [ke.agentId, ke.callSid, e]), H = {
    attachments: {
      pending: te.map((L, Y) => ({ name: Dh(L, Y) })),
      pick: () => {
        var L;
        return (L = ce.current) == null ? void 0 : L.click();
      },
      remove: (L) => nt((Y) => Y.filter((ee, ge) => ge !== L))
    },
    dictation: {
      phase: ue,
      note: pe,
      onPointerDown: Ot,
      onPointerMove: Gt,
      onPointerUp: Pe,
      onPointerCancel: () => void Se(!1)
    },
    call: {
      supported: !!(ie && $e),
      active: ke.active,
      status: ke.status,
      toMasked: ke.toMasked,
      dialIn: ke.dialIn,
      start: mt,
      end: de
    },
    error: ve || ke.error
  }, _t = d > 0 ? /* @__PURE__ */ u("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ s("span", { children: c || `${d} queued message${d > 1 ? "s" : ""}` }),
    /* @__PURE__ */ u("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => f == null ? void 0 : f(), children: "Retry" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => v == null ? void 0 : v(), children: "Cancel" })
    ] })
  ] }) : null, ct = /* @__PURE__ */ s(
    "input",
    {
      ref: ce,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (L) => void Tt(L.target.files)
    }
  );
  if (o != null && o.composer) {
    const L = o.composer;
    return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
      _t,
      /* @__PURE__ */ s(
        L,
        {
          chat: e,
          text: be,
          setText: me,
          send: Ge,
          streaming: a,
          controls: H
        }
      ),
      ct
    ] });
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
    _t,
    te.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: te.map((L, Y) => {
      const ee = L.filename || "attachment", ge = L.kind === "entity" ? L.previewUrl || L.url || L.downloadUrl || null : L.kind === "inline" ? `data:${L.mimeType};base64,${L.dataBase64}` : null;
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => oe == null ? void 0 : oe({
            id: L.kind === "entity" ? L.ref : `pending-${Y}`,
            name: ee,
            mimeType: "mimeType" in L ? L.mimeType : null,
            url: ge
          }),
          children: ee
        },
        Y
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__composer-wrap", children: [
      Dt.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__mention-menu", role: "listbox", children: Dt.map((L) => /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: "nexus-chat__mention-item",
          onClick: () => Re(L),
          children: [
            "@",
            L.name
          ]
        },
        L.id
      )) }) : null,
      ue === "recording" || ue === "cancel" ? /* @__PURE__ */ s("div", { className: "nexus-chat__record", role: "status", children: ue === "cancel" ? "Release to cancel" : "Recording… release to insert, slide off to cancel" }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat__composer-box", children: [
        /* @__PURE__ */ s(
          "textarea",
          {
            ref: We,
            className: "nexus-chat__input",
            value: be,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (L) => {
              me(L.target.value), At(L.target.value);
            },
            onKeyDown: (L) => {
              L.key === "Enter" && !L.shiftKey && (L.preventDefault(), Ge(L.metaKey || L.ctrlKey));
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
                  return (L = ce.current) == null ? void 0 : L.click();
                },
                "aria-label": "Attach files",
                title: "Attach files",
                children: /* @__PURE__ */ s(Jh, {})
              }
            ),
            U ? /* @__PURE__ */ s(
              "button",
              {
                ref: De,
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__hold${ue === "recording" ? " nexus-chat__hold--recording" : ""}${ue === "cancel" ? " nexus-chat__hold--cancel" : ""}`,
                "aria-label": "Hold to talk",
                title: ue === "recording" ? "Recording… release to insert" : "Hold to talk",
                disabled: ue === "working",
                onPointerDown: Ot,
                onPointerMove: Gt,
                onPointerUp: Pe,
                onPointerCancel: () => void Se(!1),
                onContextMenu: (L) => L.preventDefault(),
                children: /* @__PURE__ */ s(el, {})
              }
            ) : null,
            ie ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${ke.active ? " is-on" : ""}`,
                "aria-label": ke.active ? "End call" : "Call",
                title: ke.active ? "End call" : "Call",
                "aria-expanded": rt,
                disabled: !H.call.supported && !ke.active,
                onClick: () => {
                  if (ke.active) {
                    de();
                    return;
                  }
                  Mt((L) => !L);
                },
                children: /* @__PURE__ */ s(tl, {})
              }
            ) : null,
            $ ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${b ? " is-on" : ""}${Je.speaking ? " is-speaking" : ""}${b && Je.standby ? " is-standby" : ""}`,
                "aria-pressed": b ? "true" : "false",
                "aria-label": `Auto voice: ${b ? "on" : "off"}`,
                title: b ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  b && Je.cancel(), w == null || w();
                },
                children: [
                  /* @__PURE__ */ s(xa, {}),
                  /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
                ]
              }
            ) : null,
            $ ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                "aria-label": "Voice settings",
                title: "Voice settings",
                onClick: () => ne(!0),
                children: /* @__PURE__ */ s(nl, {})
              }
            ) : null,
            D ? /* @__PURE__ */ u(wt, { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
                  "aria-label": "Decrease chat text size",
                  title: "Decrease chat text size",
                  onClick: () => D(Math.max(-2, P - 1)),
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
                  onClick: () => D(Math.min(3, P + 1)),
                  children: "+A"
                }
              )
            ] }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__composer-bar-right", children: [
            y && y.length && I ? /* @__PURE__ */ s(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: p ?? "",
                onChange: (L) => I(L.target.value),
                children: y.map((L) => /* @__PURE__ */ s("option", { value: L, children: _r(L) }, L))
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
                  z(null), e.cancelConversation({ conversationId: n }).catch((L) => z(L instanceof Error ? L.message : String(L)));
                },
                children: /* @__PURE__ */ s(Qh, {})
              }
            ) : null,
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": a ? "Queue message" : "Send message",
                title: a ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !be.trim() && !te.length,
                onClick: () => void Ge(),
                children: a ? /* @__PURE__ */ s(Xh, {}) : /* @__PURE__ */ s(Io, {})
              }
            ),
            a && (be.trim() || te.length) ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void Ge(!0),
                children: /* @__PURE__ */ s(Io, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (Ct = ke.dialIn) != null && Ct.phone || (kt = ke.dialIn) != null && kt.accessCode ? /* @__PURE__ */ u("div", { className: "nexus-chat__call-detail", role: "status", children: [
        ke.dialIn.phone ? `Dial ${ke.dialIn.phone}` : "Dial in",
        ke.dialIn.accessCode ? ` · code ${ke.dialIn.accessCode}` : ""
      ] }) : null,
      ke.active && ke.toMasked ? /* @__PURE__ */ s("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${ke.toMasked}` }) : null,
      rt && ie ? /* @__PURE__ */ u("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void mt("browser"), children: "Browser call" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void mt("phone"), children: "Call my phone" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void mt("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    ve || ke.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: ve || ke.error }) : null,
    /* @__PURE__ */ s(
      ll,
      {
        open: q,
        onClose: () => ne(!1),
        client: G ?? null,
        agentId: ($e == null ? void 0 : $e.agentId) ?? r ?? null,
        virtualAgentId: ($e == null ? void 0 : $e.virtualEmployeeId) ?? null,
        agentName: ((Et = t.find((L) => L.id === r)) == null ? void 0 : Et.name) ?? null,
        fallbackModelId: (E == null ? void 0 : E.modelId) ?? null,
        fallbackVoiceId: (E == null ? void 0 : E.voiceId) ?? null,
        fallbackVoiceSampleRef: (E == null ? void 0 : E.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (E == null ? void 0 : E.voiceSampleTranscript) ?? null
      }
    ),
    ct
  ] });
}
var Un = {}, hf = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, cl = {}, bt = {};
let Fa;
const ff = [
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
  return ff[t];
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
  Fa = t;
};
bt.isKanjiModeEnabled = function() {
  return typeof Fa < "u";
};
bt.toSJIS = function(t) {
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
function ul() {
  this.buffer = [], this.length = 0;
}
ul.prototype = {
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
var mf = ul;
function $n(e) {
  if (!e || e < 1)
    throw new Error("BitMatrix size must be defined and greater than 0");
  this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e);
}
$n.prototype.set = function(e, t, n, r) {
  const a = e * this.size + t;
  this.data[a] = n, r && (this.reservedBit[a] = !0);
};
$n.prototype.get = function(e, t) {
  return this.data[e * this.size + t];
};
$n.prototype.xor = function(e, t, n) {
  this.data[e * this.size + t] ^= n;
};
$n.prototype.isReserved = function(e, t) {
  return this.reservedBit[e * this.size + t];
};
var gf = $n, dl = {};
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
})(dl);
var hl = {};
const pf = bt.getSymbolSize, wo = 7;
hl.getPositions = function(t) {
  const n = pf(t);
  return [
    // top-left
    [0, 0],
    // top-right
    [n - wo, 0],
    // bottom-left
    [0, n - wo]
  ];
};
var fl = {};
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
      for (let v = 0; v < o; v++) {
        let C = a.get(f, v);
        C === d ? l++ : (l >= 5 && (i += t.N1 + (l - 5)), d = C, l = 1), C = a.get(v, f), C === m ? c++ : (c >= 5 && (i += t.N1 + (c - 5)), m = C, c = 1);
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
})(fl);
var Ur = {};
const zt = Lr, gr = [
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
], pr = [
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
    case zt.L:
      return gr[(t - 1) * 4 + 0];
    case zt.M:
      return gr[(t - 1) * 4 + 1];
    case zt.Q:
      return gr[(t - 1) * 4 + 2];
    case zt.H:
      return gr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
Ur.getTotalCodewordsCount = function(t, n) {
  switch (n) {
    case zt.L:
      return pr[(t - 1) * 4 + 0];
    case zt.M:
      return pr[(t - 1) * 4 + 1];
    case zt.Q:
      return pr[(t - 1) * 4 + 2];
    case zt.H:
      return pr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
var ml = {}, $r = {};
const Pn = new Uint8Array(512), Nr = new Uint8Array(256);
(function() {
  let t = 1;
  for (let n = 0; n < 255; n++)
    Pn[n] = t, Nr[t] = n, t <<= 1, t & 256 && (t ^= 285);
  for (let n = 255; n < 512; n++)
    Pn[n] = Pn[n - 255];
})();
$r.log = function(t) {
  if (t < 1) throw new Error("log(" + t + ")");
  return Nr[t];
};
$r.exp = function(t) {
  return Pn[t];
};
$r.mul = function(t, n) {
  return t === 0 || n === 0 ? 0 : Pn[Nr[t] + Nr[n]];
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
})(ml);
const gl = ml;
function ja(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
ja.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = gl.generateECPolynomial(this.degree);
};
ja.prototype.encode = function(t) {
  if (!this.genPoly)
    throw new Error("Encoder not initialized");
  const n = new Uint8Array(t.length + this.degree);
  n.set(t);
  const r = gl.mod(n, this.genPoly), a = this.degree - r.length;
  if (a > 0) {
    const o = new Uint8Array(this.degree);
    return o.set(r, a), o;
  }
  return r;
};
var yf = ja, pl = {}, Kt = {}, qa = {};
qa.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var Lt = {};
const yl = "[0-9]+", bf = "[A-Z $%*+\\-./:]+";
let Ln = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
Ln = Ln.replace(/u/g, "\\u");
const vf = "(?:(?![A-Z0-9 $%*+\\-./:]|" + Ln + `)(?:.|[\r
]))+`;
Lt.KANJI = new RegExp(Ln, "g");
Lt.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
Lt.BYTE = new RegExp(vf, "g");
Lt.NUMERIC = new RegExp(yl, "g");
Lt.ALPHANUMERIC = new RegExp(bf, "g");
const _f = new RegExp("^" + Ln + "$"), xf = new RegExp("^" + yl + "$"), If = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
Lt.testKanji = function(t) {
  return _f.test(t);
};
Lt.testNumeric = function(t) {
  return xf.test(t);
};
Lt.testAlphanumeric = function(t) {
  return If.test(t);
};
(function(e) {
  const t = qa, n = Lt;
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
})(Kt);
(function(e) {
  const t = bt, n = Ur, r = Lr, a = Kt, o = qa, i = 7973, l = t.getBCHDigit(i);
  function c(v, C, _) {
    for (let g = 1; g <= 40; g++)
      if (C <= e.getCapacity(g, _, v))
        return g;
  }
  function d(v, C) {
    return a.getCharCountIndicator(v, C) + 4;
  }
  function m(v, C) {
    let _ = 0;
    return v.forEach(function(g) {
      const x = d(g.mode, C);
      _ += x + g.getBitsLength();
    }), _;
  }
  function f(v, C) {
    for (let _ = 1; _ <= 40; _++)
      if (m(v, _) <= e.getCapacity(_, C, a.MIXED))
        return _;
  }
  e.from = function(C, _) {
    return o.isValid(C) ? parseInt(C, 10) : _;
  }, e.getCapacity = function(C, _, g) {
    if (!o.isValid(C))
      throw new Error("Invalid QR Code version");
    typeof g > "u" && (g = a.BYTE);
    const x = t.getSymbolTotalCodewords(C), p = n.getTotalCodewordsCount(C, _), y = (x - p) * 8;
    if (g === a.MIXED) return y;
    const I = y - d(g, C);
    switch (g) {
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
  }, e.getBestVersionForData = function(C, _) {
    let g;
    const x = r.from(_, r.M);
    if (Array.isArray(C)) {
      if (C.length > 1)
        return f(C, x);
      if (C.length === 0)
        return 1;
      g = C[0];
    } else
      g = C;
    return c(g.mode, g.getLength(), x);
  }, e.getEncodedBits = function(C) {
    if (!o.isValid(C) || C < 7)
      throw new Error("Invalid QR Code version");
    let _ = C << 12;
    for (; t.getBCHDigit(_) - l >= 0; )
      _ ^= i << t.getBCHDigit(_) - l;
    return C << 12 | _;
  };
})(pl);
var bl = {};
const Ia = bt, vl = 1335, Cf = 21522, So = Ia.getBCHDigit(vl);
bl.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; Ia.getBCHDigit(a) - So >= 0; )
    a ^= vl << Ia.getBCHDigit(a) - So;
  return (r << 10 | a) ^ Cf;
};
var _l = {};
const kf = Kt;
function fn(e) {
  this.mode = kf.NUMERIC, this.data = e.toString();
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
var Nf = fn;
const wf = Kt, aa = [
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
  this.mode = wf.ALPHANUMERIC, this.data = e;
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
    let r = aa.indexOf(this.data[n]) * 45;
    r += aa.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(aa.indexOf(this.data[n]), 6);
};
var Sf = mn;
const Af = Kt;
function gn(e) {
  this.mode = Af.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
}
gn.getBitsLength = function(t) {
  return t * 8;
};
gn.prototype.getLength = function() {
  return this.data.length;
};
gn.prototype.getBitsLength = function() {
  return gn.getBitsLength(this.data.length);
};
gn.prototype.write = function(e) {
  for (let t = 0, n = this.data.length; t < n; t++)
    e.put(this.data[t], 8);
};
var Tf = gn;
const Mf = Kt, Ef = bt;
function pn(e) {
  this.mode = Mf.KANJI, this.data = e;
}
pn.getBitsLength = function(t) {
  return t * 13;
};
pn.prototype.getLength = function() {
  return this.data.length;
};
pn.prototype.getBitsLength = function() {
  return pn.getBitsLength(this.data.length);
};
pn.prototype.write = function(e) {
  let t;
  for (t = 0; t < this.data.length; t++) {
    let n = Ef.toSJIS(this.data[t]);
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
var Rf = pn, xl = { exports: {} };
(function(e) {
  var t = {
    single_source_shortest_paths: function(n, r, a) {
      var o = {}, i = {};
      i[r] = 0;
      var l = t.PriorityQueue.make();
      l.push(r, 0);
      for (var c, d, m, f, v, C, _, g, x; !l.empty(); ) {
        c = l.pop(), d = c.value, f = c.cost, v = n[d] || {};
        for (m in v)
          v.hasOwnProperty(m) && (C = v[m], _ = f + C, g = i[m], x = typeof i[m] > "u", (x || g > _) && (i[m] = _, l.push(m, _), o[m] = d));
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
})(xl);
var Pf = xl.exports;
(function(e) {
  const t = Kt, n = Nf, r = Sf, a = Tf, o = Rf, i = Lt, l = bt, c = Pf;
  function d(p) {
    return unescape(encodeURIComponent(p)).length;
  }
  function m(p, y, I) {
    const b = [];
    let w;
    for (; (w = p.exec(I)) !== null; )
      b.push({
        data: w[0],
        index: w.index,
        mode: y,
        length: w[0].length
      });
    return b;
  }
  function f(p) {
    const y = m(i.NUMERIC, t.NUMERIC, p), I = m(i.ALPHANUMERIC, t.ALPHANUMERIC, p);
    let b, w;
    return l.isKanjiModeEnabled() ? (b = m(i.BYTE, t.BYTE, p), w = m(i.KANJI, t.KANJI, p)) : (b = m(i.BYTE_KANJI, t.BYTE, p), w = []), y.concat(I, b, w).sort(function($, j) {
      return $.index - j.index;
    }).map(function($) {
      return {
        data: $.data,
        mode: $.mode,
        length: $.length
      };
    });
  }
  function v(p, y) {
    switch (y) {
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
  function C(p) {
    return p.reduce(function(y, I) {
      const b = y.length - 1 >= 0 ? y[y.length - 1] : null;
      return b && b.mode === I.mode ? (y[y.length - 1].data += I.data, y) : (y.push(I), y);
    }, []);
  }
  function _(p) {
    const y = [];
    for (let I = 0; I < p.length; I++) {
      const b = p[I];
      switch (b.mode) {
        case t.NUMERIC:
          y.push([
            b,
            { data: b.data, mode: t.ALPHANUMERIC, length: b.length },
            { data: b.data, mode: t.BYTE, length: b.length }
          ]);
          break;
        case t.ALPHANUMERIC:
          y.push([
            b,
            { data: b.data, mode: t.BYTE, length: b.length }
          ]);
          break;
        case t.KANJI:
          y.push([
            b,
            { data: b.data, mode: t.BYTE, length: d(b.data) }
          ]);
          break;
        case t.BYTE:
          y.push([
            { data: b.data, mode: t.BYTE, length: d(b.data) }
          ]);
      }
    }
    return y;
  }
  function g(p, y) {
    const I = {}, b = { start: {} };
    let w = ["start"];
    for (let A = 0; A < p.length; A++) {
      const $ = p[A], j = [];
      for (let E = 0; E < $.length; E++) {
        const k = $[E], T = "" + A + E;
        j.push(T), I[T] = { node: k, lastCount: 0 }, b[T] = {};
        for (let P = 0; P < w.length; P++) {
          const D = w[P];
          I[D] && I[D].node.mode === k.mode ? (b[D][T] = v(I[D].lastCount + k.length, k.mode) - v(I[D].lastCount, k.mode), I[D].lastCount += k.length) : (I[D] && (I[D].lastCount = k.length), b[D][T] = v(k.length, k.mode) + 4 + t.getCharCountIndicator(k.mode, y));
        }
      }
      w = j;
    }
    for (let A = 0; A < w.length; A++)
      b[w[A]].end = 0;
    return { map: b, table: I };
  }
  function x(p, y) {
    let I;
    const b = t.getBestModeForData(p);
    if (I = t.from(y, b), I !== t.BYTE && I.bit < b.bit)
      throw new Error('"' + p + '" cannot be encoded with mode ' + t.toString(I) + `.
 Suggested mode is: ` + t.toString(b));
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
  e.fromArray = function(y) {
    return y.reduce(function(I, b) {
      return typeof b == "string" ? I.push(x(b, null)) : b.data && I.push(x(b.data, b.mode)), I;
    }, []);
  }, e.fromString = function(y, I) {
    const b = f(y, l.isKanjiModeEnabled()), w = _(b), A = g(w, I), $ = c.find_path(A.map, "start", "end"), j = [];
    for (let E = 1; E < $.length - 1; E++)
      j.push(A.table[$[E]].node);
    return e.fromArray(C(j));
  }, e.rawSplit = function(y) {
    return e.fromArray(
      f(y, l.isKanjiModeEnabled())
    );
  };
})(_l);
const Br = bt, sa = Lr, Lf = mf, Uf = gf, $f = dl, Bf = hl, Ca = fl, ka = Ur, Df = yf, wr = pl, Of = bl, Ff = Kt, oa = _l;
function jf(e, t) {
  const n = e.size, r = Bf.getPositions(t);
  for (let a = 0; a < r.length; a++) {
    const o = r[a][0], i = r[a][1];
    for (let l = -1; l <= 7; l++)
      if (!(o + l <= -1 || n <= o + l))
        for (let c = -1; c <= 7; c++)
          i + c <= -1 || n <= i + c || (l >= 0 && l <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && c >= 2 && c <= 4 ? e.set(o + l, i + c, !0, !0) : e.set(o + l, i + c, !1, !0));
  }
}
function qf(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function Hf(e, t) {
  const n = $f.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const a = n[r][0], o = n[r][1];
    for (let i = -2; i <= 2; i++)
      for (let l = -2; l <= 2; l++)
        i === -2 || i === 2 || l === -2 || l === 2 || i === 0 && l === 0 ? e.set(a + i, o + l, !0, !0) : e.set(a + i, o + l, !1, !0);
  }
}
function Wf(e, t) {
  const n = e.size, r = wr.getEncodedBits(t);
  let a, o, i;
  for (let l = 0; l < 18; l++)
    a = Math.floor(l / 3), o = l % 3 + n - 8 - 3, i = (r >> l & 1) === 1, e.set(a, o, i, !0), e.set(o, a, i, !0);
}
function ia(e, t, n) {
  const r = e.size, a = Of.getEncodedBits(t, n);
  let o, i;
  for (o = 0; o < 15; o++)
    i = (a >> o & 1) === 1, o < 6 ? e.set(o, 8, i, !0) : o < 8 ? e.set(o + 1, 8, i, !0) : e.set(r - 15 + o, 8, i, !0), o < 8 ? e.set(8, r - o - 1, i, !0) : o < 9 ? e.set(8, 15 - o - 1 + 1, i, !0) : e.set(8, 15 - o - 1, i, !0);
  e.set(r - 8, 8, 1, !0);
}
function zf(e, t) {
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
function Vf(e, t, n) {
  const r = new Lf();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), Ff.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const a = Br.getSymbolTotalCodewords(e), o = ka.getTotalCodewordsCount(e, t), i = (a - o) * 8;
  for (r.getLengthInBits() + 4 <= i && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const l = (i - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return Kf(r, e, t);
}
function Kf(e, t, n) {
  const r = Br.getSymbolTotalCodewords(t), a = ka.getTotalCodewordsCount(t, n), o = r - a, i = ka.getBlocksCount(t, n), l = r % i, c = i - l, d = Math.floor(r / i), m = Math.floor(o / i), f = m + 1, v = d - m, C = new Df(v);
  let _ = 0;
  const g = new Array(i), x = new Array(i);
  let p = 0;
  const y = new Uint8Array(e.buffer);
  for (let $ = 0; $ < i; $++) {
    const j = $ < c ? m : f;
    g[$] = y.slice(_, _ + j), x[$] = C.encode(g[$]), _ += j, p = Math.max(p, j);
  }
  const I = new Uint8Array(r);
  let b = 0, w, A;
  for (w = 0; w < p; w++)
    for (A = 0; A < i; A++)
      w < g[A].length && (I[b++] = g[A][w]);
  for (w = 0; w < v; w++)
    for (A = 0; A < i; A++)
      I[b++] = x[A][w];
  return I;
}
function Gf(e, t, n, r) {
  let a;
  if (Array.isArray(e))
    a = oa.fromArray(e);
  else if (typeof e == "string") {
    let d = t;
    if (!d) {
      const m = oa.rawSplit(e);
      d = wr.getBestVersionForData(m, n);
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
  const i = Vf(t, n, a), l = Br.getSymbolSize(t), c = new Uf(l);
  return jf(c, t), qf(c), Hf(c, t), ia(c, n, 0), t >= 7 && Wf(c, t), zf(c, i), isNaN(r) && (r = Ca.getBestMask(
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
cl.create = function(t, n) {
  if (typeof t > "u" || t === "")
    throw new Error("No input text");
  let r = sa.M, a, o;
  return typeof n < "u" && (r = sa.from(n.errorCorrectionLevel, sa.M), a = wr.from(n.version), o = Ca.from(n.maskPattern), n.toSJISFunc && Br.setToSJISFunction(n.toSJISFunc)), Gf(t, a, r, o);
};
var Il = {}, Ha = {};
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
    for (let v = 0; v < d; v++)
      for (let C = 0; C < d; C++) {
        let _ = (v * d + C) * 4, g = o.color.light;
        if (v >= m && C >= m && v < d - m && C < d - m) {
          const x = Math.floor((v - m) / c), p = Math.floor((C - m) / c);
          g = f[l[x * i + p] ? 1 : 0];
        }
        r[_++] = g.r, r[_++] = g.g, r[_++] = g.b, r[_] = g.a;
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
    const m = t.getImageWidth(o.modules.size, c), f = d.getContext("2d"), v = f.createImageData(m, m);
    return t.qrToImageData(v.data, o, c), n(f, d, m), f.putImageData(v, 0, 0), d;
  }, e.renderToDataURL = function(o, i, l) {
    let c = l;
    typeof c > "u" && (!i || !i.getContext) && (c = i, i = void 0), c || (c = {});
    const d = e.render(o, i, c), m = c.type || "image/png", f = c.rendererOpts || {};
    return d.toDataURL(m, f.quality);
  };
})(Il);
var Cl = {};
const Yf = Ha;
function Ao(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function la(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function Jf(e, t, n) {
  let r = "", a = 0, o = !1, i = 0;
  for (let l = 0; l < e.length; l++) {
    const c = Math.floor(l % t), d = Math.floor(l / t);
    !c && !o && (o = !0), e[l] ? (i++, l > 0 && c > 0 && e[l - 1] || (r += o ? la("M", c + n, 0.5 + d + n) : la("m", a, 0), a = 0, o = !1), c + 1 < t && e[l + 1] || (r += la("h", i), i = 0)) : a++;
  }
  return r;
}
Cl.render = function(t, n, r) {
  const a = Yf.getOptions(n), o = t.modules.size, i = t.modules.data, l = o + a.margin * 2, c = a.color.light.a ? "<path " + Ao(a.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", d = "<path " + Ao(a.color.dark, "stroke") + ' d="' + Jf(i, o, a.margin) + '"/>', m = 'viewBox="0 0 ' + l + " " + l + '"', v = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + m + ' shape-rendering="crispEdges">' + c + d + `</svg>
`;
  return typeof r == "function" && r(null, v), v;
};
const Xf = hf, Na = cl, kl = Il, Qf = Cl;
function Wa(e, t, n, r, a) {
  const o = [].slice.call(arguments, 1), i = o.length, l = typeof o[i - 1] == "function";
  if (!l && !Xf())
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
        const m = Na.create(n, r);
        c(e(m, t, r));
      } catch (m) {
        d(m);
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
Un.create = Na.create;
Un.toCanvas = Wa.bind(null, kl.render);
Un.toDataURL = Wa.bind(null, kl.renderToDataURL);
Un.toString = Wa.bind(null, function(e, t, n) {
  return Qf.render(e, n);
});
function Zf({ presentation: e }) {
  const [t, n] = S(""), r = e.kind === "qr" ? e.url : "";
  return W(() => {
    let a = !1;
    if (n(""), !!r)
      return Un.toDataURL(r, { margin: 1, width: 240, errorCorrectionLevel: "M" }).then((o) => {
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
function To({
  gate: e,
  currencyExponent: t = 2,
  busy: n = !1,
  onSelectFunding: r,
  onRenew: a,
  onByok: o,
  surface: i = "browser"
}) {
  const l = Ru(e, t), [c, d] = S(""), m = Pu({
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
    /* @__PURE__ */ s(Zf, { presentation: m })
  ] });
}
function ca(e) {
  return e && typeof e == "object" ? e : null;
}
function em(e, t) {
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
function tm(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function nm(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function tt(e, t) {
  for (const n of t) {
    const r = e[n];
    if (typeof r == "string" && r.trim()) return r.trim();
  }
  return "";
}
function rm(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const By = Lu, am = Bu;
function Nl(e) {
  return Bi(e);
}
function sm(e, t) {
  const n = tt(e, [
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
function wl(e, t) {
  const n = tt(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = tm(e), a = Nl(e), o = tt(e, ["parentConversationId"]) || null, i = tt(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: $u(e.ownerAttribution),
    orgId: tt(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: tt(e, ["roomId"]) || null,
    contactId: tt(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: tt(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: tt(e, ["agentId"]) || null,
    title: a,
    summary: sm(e, a),
    messageCount: ua(e, ["messageCount"]),
    avatarUrl: pm(e),
    avatarName: tt(e, ["agentName"]) || am(e) || a,
    agentName: tt(e, ["agentName"]) || null,
    kind: r,
    scope: tt(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: rm(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: ua(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: ua(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: o,
    conversationRole: i === "primary" || i === "subagent" || i === "agent_run" || i === "notifications" ? i : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: om(e.assetPresence),
    lastModelId: tt(e, ["lastModelId"]) || null,
    lastPreferredHostingType: tt(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: tt(e, ["lastReasoningEffort"]) || null
  };
}
function ua(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function om(e) {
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
function im(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function lm(e) {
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
function cm(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function yn(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function um(e, t, n = {}) {
  return t.filter(
    (a) => yn(a) && a.parentConversationId === e.conversationId
  ).filter((a) => a.streaming || a.id === n.activeRowId ? !0 : n.parentFocused ? !1 : a.unreadCount > 0).sort((a, o) => Number(o.streaming) - Number(a.streaming) || o.updatedAt - a.updatedAt);
}
function dm(e) {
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
function hm(e, t = {}) {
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
function wa(e, t) {
  return Uu({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function fm(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function mm(e, t) {
  const n = t == null ? void 0 : t[e.key];
  return n === "expired" || n === "error" ? n : e.expired ? "expired" : e.status === "error" ? "error" : e.status === "expired" ? "expired" : "ok";
}
function Sl(e) {
  return e === "expired" || e === "error";
}
function Al(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => [r.virtualEmployeeId, r.agentId, r.contactId].map((o) => (o || "").trim()).filter(Boolean).includes(n)) : [];
}
function gm(e, t) {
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
function pm(e) {
  const t = tt(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = da(e, "agent") || da(e, "virtualEmployee") || da(e, "contact");
  return n && tt(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
}
function Tl(e, t) {
  return e.map((n) => {
    const r = t.find((l) => {
      const c = [l.id, l.virtualEmployeeId, l.agentId].map((m) => (m || "").trim()).filter(Boolean);
      return [n.contactId, n.virtualEmployeeId, n.agentId].map((m) => (m || "").trim()).filter(Boolean).some((m) => c.includes(m));
    }), a = typeof (r == null ? void 0 : r.avatarUrl) == "string" ? r.avatarUrl.trim() : "", o = typeof n.avatarUrl == "string" ? n.avatarUrl.trim() : "", i = a || o || null;
    return i === n.avatarUrl ? n : { ...n, avatarUrl: i };
  });
}
function Ml(e) {
  return [...e].sort((t, n) => n.updatedAt - t.updatedAt || t.title.localeCompare(n.title));
}
const ym = "__single__";
function bm(e, t = [], n = {}) {
  const r = [];
  for (const a of e) {
    const o = wl(a, {
      key: ym,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    o && r.push(o);
  }
  return Ml(Tl(r, t));
}
function vm({ contact: e, chat: t, client: n, onClose: r }) {
  var m, f, v;
  const [a, o] = S([]), [i, l] = S(!1);
  if (W(() => {
    e && (async () => {
      try {
        if (typeof t.history == "function") {
          const x = await t.history(e, { includeArchived: !0 });
          o(
            x.map((p) => ({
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
        const C = await n.send("anx.communicate.conversations.list", {
          contactId: e.id,
          limit: 20
        }), _ = C && typeof C == "object" && "data" in C ? C.data : C, g = Array.isArray(_ == null ? void 0 : _.items) ? _.items : Array.isArray(_ == null ? void 0 : _.conversations) ? _.conversations : [];
        o(g);
      } catch {
        o([]);
      }
    })();
  }, [t, n, e]), !e) return null;
  const c = ((m = a.find((C) => String(C.status || "active").toLowerCase() !== "archived")) == null ? void 0 : m.conversationId) || ((f = a[0]) == null ? void 0 : f.conversationId), d = ((v = t.getState().panels[t.getState().activePanelIndex]) == null ? void 0 : v.conversationId) || t.getState().conversationId;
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
              n ? Hi(n, t, C.conversationId).then(r) : t.listMessages(C.conversationId).then((_) => {
                t.rehydrateTurns(
                  _.map((g) => ({
                    id: g.id,
                    role: String(g.role || "assistant"),
                    content: String(g.content ?? g.text ?? "")
                  })),
                  { conversationId: C.conversationId, detachStream: !0 }
                ), r();
              });
            },
            children: [
              "Open ",
              Nl(C),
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
              onClick: () => void Vt(t, e.id, e).then(r),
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
function xr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function El(e) {
  if (!e) return null;
  const t = e.embodiment;
  if (xr(t)) return t;
  if (t === null) return null;
  const n = e.settings;
  return xr(n) && xr(n.embodiment) ? n.embodiment : null;
}
function _m(e) {
  if (xr(e))
    return typeof e.lipSyncEnabled == "boolean" ? e.lipSyncEnabled : void 0;
}
function Rl(e, t = "owner") {
  const n = e == null ? void 0 : e.embodimentFace;
  return n === "public" || n === "owner" ? n : t;
}
function Pl(e, t, n = {}) {
  if (!e || !t || !t.trim()) return !1;
  const r = n.enabled !== !1;
  return e.playEmbodimentInlineTags ? (e.playEmbodimentInlineTags(t, { enabled: r, source: "chat", face: n.face }), !0) : e.playInlineTags ? (e.playInlineTags(t, { enabled: r, source: "chat" }), !0) : !1;
}
function Mo(e, t, n = {}) {
  return e != null && e.playEmbodimentRoutine ? (e.playEmbodimentRoutine(t, { source: "session", face: n.face }), !0) : !1;
}
function Eo(e, t) {
  if (!(e != null && e.setMood)) return !1;
  const n = typeof t == "string" ? t.trim() : "";
  return n ? (e.setMood(n, "agent", "emotion"), !0) : !1;
}
function xm(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, a = t.now ?? (() => Date.now());
  let o = null, i, l = null, c = Number.NEGATIVE_INFINITY;
  const d = (m) => {
    Eo(e, m), o = m;
  };
  return (m) => {
    var _, g, x;
    if (!e || !m) return;
    const f = typeof m.presenceMood == "string" ? m.presenceMood.trim() : "";
    f && f !== o && d(f);
    const v = m.lastReactionBeat;
    v != null && v.cue && (l == null || v.seq > l) && (Pl(e, v.cue, { face: n, enabled: !0 }), l = v.seq, v.mood && v.mood !== o && d(v.mood), (_ = t.onBeatPlayed) == null || _.call(t, v.seq));
    const C = m.phase;
    if (C !== i) {
      if (C === "listening") {
        const p = a();
        p - c >= r && (c = p, (g = e.playEmbodimentRoutine) == null || g.call(e, "onListen", { source: "companion", face: n }));
      } else if (C === "thinking")
        (x = e.playEmbodimentRoutine) == null || x.call(e, "onThink", { source: "companion", face: n });
      else if (i === "thinking" || i === "speaking") {
        const p = f || (m.defaultMood ?? "");
        p && (Eo(e, p), o = p);
      }
      i = C;
    }
  };
}
function Im(e, t) {
  const n = [];
  return e.forEach((r, a) => {
    if (r.role !== "assistant") return;
    const o = typeof r.text == "string" ? r.text : "";
    if (!o.trim()) return;
    const i = r.id != null ? String(r.id) : `idx:${a}:${o.length}`;
    t.has(i) || (t.add(i), n.push({ key: i, text: o }));
  }), n;
}
const Ll = "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm";
function Cm(e, t) {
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
  }, r = El(e);
  return {
    vrmUrl: n.vrmUrl || Ll,
    gestureManifestUrl: n.gestureManifestUrl || void 0,
    mood: n.mood || "neutral",
    clothes: n.clothes,
    lipSyncEnabled: n.lipSyncEnabled !== !1,
    embodiment: r ?? n.embodiment ?? null,
    validationStatus: n.validationStatus ?? e.vrmValidationStatus ?? null
  };
}
function km({
  presence: e,
  playbackStream: t,
  audioContext: n,
  className: r,
  style: a,
  sceneMode: o = !1,
  onHostReady: i
}) {
  var I;
  const [l, c] = S(null), [d, m] = S(null), [f, v] = S(null), C = i, _ = ae(
    (b) => {
      v(b), C == null || C(b);
    },
    [C]
  );
  if (W(() => {
    let b = !1;
    return import(
      /* webpackChunkName: "nexus-character-react" */
      "@nexus/character-react"
    ).then((w) => {
      b || c(w);
    }).catch((w) => {
      b || m(w instanceof Error ? w.message : "Failed to load avatar module");
    }), () => {
      b = !0;
    };
  }, []), W(() => {
    var A;
    if (!f) return;
    if (!(_m(El(e)) === !1 ? !1 : ((A = e == null ? void 0 : e.settings) == null ? void 0 : A.lip_sync_enabled) !== !1) || !t) {
      f.stopLipSync();
      return;
    }
    (async () => {
      var $;
      try {
        n && await (($ = f.ensureLipSync) == null ? void 0 : $.call(f, n)), await f.speakWithLipSync(t, n || void 0);
      } catch {
      }
    })();
  }, [f, t, n, (I = e == null ? void 0 : e.settings) == null ? void 0 : I.lip_sync_enabled]), d)
    return /* @__PURE__ */ u("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: [
      "Avatar unavailable: ",
      d
    ] });
  if (!l)
    return /* @__PURE__ */ s("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: "Loading 3D avatar…" });
  const g = Cm(
    e,
    l.presenceToCompanionProps
  ), x = {
    width: "100%",
    height: "100%",
    minHeight: 220,
    ...a
  }, p = l.CompanionSceneCanvas;
  if (o && p)
    return /* @__PURE__ */ s(
      p,
      {
        presence: e,
        className: r,
        style: x,
        onHostReady: _
      }
    );
  const y = l.CompanionCanvas;
  return /* @__PURE__ */ s(
    y,
    {
      vrmUrl: (g == null ? void 0 : g.vrmUrl) ?? Ll,
      gestureManifestUrl: g == null ? void 0 : g.gestureManifestUrl,
      mood: (g == null ? void 0 : g.mood) ?? "neutral",
      clothes: g == null ? void 0 : g.clothes,
      lipSyncEnabled: (g == null ? void 0 : g.lipSyncEnabled) !== !1,
      embodiment: (g == null ? void 0 : g.embodiment) ?? null,
      embodimentFace: Rl(e),
      validationStatus: (g == null ? void 0 : g.validationStatus) ?? null,
      className: r,
      style: x,
      onHostReady: _
    }
  );
}
const Nm = "The wake word only opens a voice session. It never signs you in and never approves anything.", Ro = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function wm(e) {
  var i, l;
  if (!e)
    return {
      state: "off",
      label: Ro.off,
      detail: "",
      live: !1,
      pulse: !1,
      canToggle: !1,
      unavailable: !1
    };
  const t = e.state, n = t === "unavailable", r = t === "wake_listening" && e.listening && e.micActive, a = ((i = e.phrase) == null ? void 0 : i.trim()) || "", o = ((l = e.message) == null ? void 0 : l.trim()) || (n ? "Wake-word detection is not available on this device." : t === "wake_listening" && a ? `Say “${a}” to start a call.` : t === "suspended" ? "Wake is paused while the surface is closed or the device is locked." : t === "active" ? "Wake is paused during the call." : "");
  return {
    state: t,
    label: Ro[t],
    detail: o,
    live: r,
    pulse: r || t === "opening",
    canToggle: !n,
    unavailable: n
  };
}
function Sm(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function Am(e) {
  return !!e && e.state !== "unavailable";
}
function Tm(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function Mm({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: a
}) {
  const [o, i] = S(!1), [l, c] = S(!1), d = wm(e);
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
              /* @__PURE__ */ s("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: Sm(e).map((f) => /* @__PURE__ */ u("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: f.label }),
                /* @__PURE__ */ s("span", { children: f.value })
              ] }, f.label)) }),
              d.detail ? /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: d.detail }) : null,
              /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: Nm }),
              Am(e) ? /* @__PURE__ */ s(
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
const Em = La("nexus-chat-react");
function Rm({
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
  ttsEnabled: v = !0,
  idleTimeoutMs: C,
  chunkingConfig: _,
  vrmEnabled: g = !0,
  mirrorPlayback: x = !1,
  voiceInterruptPolicy: p = "skip_current",
  presence: y,
  onPlaybackStream: I,
  onVoiceActive: b,
  view: w,
  onView: A,
  onVoiceState: $,
  onSpeakState: j,
  conversationId: E,
  autoStart: k,
  sceneMode: T = !1,
  onAvatarHost: P,
  splitAxis: D = "vertical",
  initialLayout: U = "split",
  hideWakeIndicator: M = !1,
  captureEnabled: F = !0
}) {
  const V = Er(E ?? null), J = E ? V.autoVoice : d, pe = ae(() => {
    if (E) {
      Pt.setAutoVoice(E, !J);
      return;
    }
    m == null || m();
  }, [E, J, m]), G = he(
    () => Du({ layout: U, splitRatio: 0.45 }),
    [U]
  ), [oe, ie] = S(G.get()), [xe, be] = S(
    U === "transcript" ? "transcript" : "avatar"
  ), me = K(!1), [te, nt] = S(() => e.getVoiceSurface()), [lt, Q] = S(null), [ve, z] = S(null);
  W(() => G.subscribe(ie), [G]), W(
    () => e.subscribe(() => {
      nt(e.getVoiceSurface());
    }),
    [e]
  );
  const [ue, fe] = S(null);
  W(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const O = e.subscribeWakeState(fe);
    return fe(e.getWakeState()), O;
  }, [e]), W(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), W(() => {
    const O = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(O);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const ce = y || (t ? Em.get(t.id) || Ou(t) : null);
  W(() => {
    if (typeof e.configureWake != "function") return;
    const O = Tm(ce);
    e.configureWake(O ?? null);
  }, [e, ce == null ? void 0 : ce.wakeWord]);
  const De = K(null), We = K(/* @__PURE__ */ new Set()), [Ee, vt] = S(0), ht = Rl(ce), Oe = K(
    null
  ), St = ae(
    (O) => {
      De.current = O, Oe.current = O ? xm(O, { face: ht }) : null, vt((re) => re + 1), P == null || P(O);
    },
    [P, ht]
  );
  W(() => {
    const O = De.current;
    if (!O) return;
    const re = Im(n, We.current);
    for (const _e of re)
      Pl(O, _e.text, { face: ht, profile: ce == null ? void 0 : ce.embodiment });
  }, [n, Ee, ht, ce == null ? void 0 : ce.embodiment]);
  const Dt = qd(e);
  W(() => {
    var O;
    (O = Oe.current) == null || O.call(Oe, Dt);
  }, [Dt, Ee]), W(() => {
    var O;
    (O = e.setCompanionDefaultMood) == null || O.call(e, (ce == null ? void 0 : ce.defaultMood) ?? null);
  }, [e, ce == null ? void 0 : ce.defaultMood]);
  const At = K(!1);
  W(() => {
    const O = De.current;
    if (!O) return;
    const re = te.status === "live" || te.status === "connecting";
    re && !At.current ? Mo(O, "greeting", { face: ht }) : !re && At.current && Mo(O, "farewell", { face: ht }), At.current = re;
  }, [te.status, Ee, ht]);
  const Ge = ae(
    (O, re) => {
      Q(O), z(re.audioContext ?? null), I == null || I(O, re);
    },
    [I]
  ), Tt = K(Ge);
  Tt.current = Ge;
  const Re = K("");
  Re.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", W(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((O, re) => {
        Ge(O, {
          agentId: re.agentId,
          conversationId: re.conversationId,
          source: "webrtc"
        });
      });
  }, [e, Ge]);
  const [It, Ye] = S(null), [Se, Ot] = S({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [Gt, Pe] = S(!1), [ye, rt] = S(null), Mt = K(null), q = K(null), ne = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  W(() => {
    const O = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      q.current = null;
      return;
    }
    const re = e.createSpeakTurn({
      agentId: O,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (Te, ut) => {
        Ge(Te, {
          agentId: O,
          conversationId: e.getState().conversationId,
          audioContext: ut,
          source: "tts"
        });
      }
    });
    q.current = re;
    const _e = re.subscribe(Ot);
    return () => {
      _e(), re.dispose(), q.current === re && (q.current = null);
    };
  }, [e, ne, Ge]);
  const ke = Se.phase === "processing" || Se.phase === "playing";
  W(() => {
    Se.phase === "playing" || Se.phase === "processing" || Mt.current !== null && (Mt.current = null, rt(null));
  }, [Se.phase]);
  const $e = K({
    agentId: null,
    ve: null
  });
  $e.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const ft = K(p);
  ft.current = p;
  const Je = il({
    conversationId: E ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (O) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const re = $e.current;
      return e.createSpeakTurn({
        agentId: O,
        virtualAgentId: (re == null ? void 0 : re.ve) ?? null,
        fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
        fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
        fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
        // Auto-spoken replies must drive the avatar's lip-sync too — the
        // manual Speak button already did, but the auto-voice path did not.
        // Scope to the bound agent so a second agent's stream cannot animate
        // this avatar.
        onPlaybackStream: (_e, Te) => {
          const ut = Re.current;
          ut && O && O !== ut || Tt.current(_e, {
            agentId: O ?? ut,
            conversationId: e.getState().conversationId,
            audioContext: Te,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => ft.current,
    turns: n,
    streaming: !!r,
    autoVoice: J,
    enabled: f,
    idleTimeoutMs: C,
    chunkingConfig: _
  }), mt = K(null);
  W(() => {
    const O = [...n].reverse().find((_e) => _e.role === "user"), re = O ? ol({ ...O, role: "user" }) : null;
    if (re && re !== mt.current) {
      const _e = mt.current !== null;
      mt.current = re, _e && Je.interrupt();
    }
  }, [n, Je]);
  const de = ae(async () => {
    var _e;
    if (!F) {
      Ye("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      Ye("Open an agent conversation before starting a call.");
      return;
    }
    Ye(null);
    const O = t.agentId || t.id, re = e.getState().conversationId;
    b == null || b(!0), G.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: O,
        conversationId: re,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const Te = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      Te && Ge(Te, { agentId: O, conversationId: re, source: "webrtc" });
    } catch {
      Ye("The call could not start. Speaking the last reply instead."), b == null || b(!1), G.set({ active: !1 });
      const Te = [...n].reverse().find((gt) => {
        var Qe;
        return gt.role === "assistant" && ((Qe = gt.text) == null ? void 0 : Qe.trim());
      }), ut = ((_e = Te == null ? void 0 : Te.text) == null ? void 0 : _e.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: O,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Qe, Xe) => {
          Ge(Qe, {
            agentId: O,
            conversationId: re,
            audioContext: Xe,
            source: "tts"
          }), b == null || b(!!Qe), G.set({ active: !!Qe });
        }
      }).speak(ut) : o && Fu({
        client: o,
        agentId: O,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Qe, Xe) => {
          Ge(Qe, {
            agentId: O,
            conversationId: re,
            audioContext: Xe,
            source: "tts"
          });
        }
      }).speak(ut);
    }
  }, [e, o, t, Ge, b, n, G, F]), H = K(!1);
  W(() => {
    !k || H.current || F && (H.current = !0, de());
  }, [k, de, F]), W(() => {
    if (F) return;
    const O = te.callSid;
    if (!O) return;
    const re = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    re && e.endCall({ agentId: re, callSid: O });
  }, [F, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, te.callSid]), W(() => {
    const O = (re) => {
      const _e = re.data;
      if (!(!_e || _e.type !== "voiceCommand") && (_e.action === "mute" && e.toggleMute(), _e.action === "expand" && (A == null || A("transcript")), _e.action === "hangup")) {
        const Te = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        te.callSid && e.endCall({ agentId: Te, callSid: te.callSid }), b == null || b(!1), A == null || A("background");
      }
    };
    return window.addEventListener("message", O), () => window.removeEventListener("message", O);
  }, [e, t, A, b, te.callSid]);
  const _t = K($);
  _t.current = $;
  const ct = K(b);
  ct.current = b;
  const Ct = K(null);
  W(() => {
    var gt, Qe;
    const O = te.status === "live" || te.status === "connecting", re = It || te.errorMessage || null, _e = !!te.muted, Te = `${O}|${_e}|${te.status}|${re ?? ""}`;
    Te !== Ct.current && (Ct.current = Te, (gt = _t.current) == null || gt.call(_t, { active: O, muted: _e, status: te.status, errorMessage: re }), (Qe = ct.current) == null || Qe.call(ct, O)), G.get().active !== O && G.set({ active: O });
  }, [It, te.errorMessage, te.muted, te.status, G]);
  const kt = K(j);
  kt.current = j;
  const Et = K(null), L = Se.phase === "playing" || Se.phase === "processing", Y = L || Je.speaking, ee = L ? Se.text : Je.speakingText, ge = L ? ye : Je.speakingTurnId, Ne = L ? Se.phase : Je.speaking ? "playing" : "idle";
  W(() => {
    if (!x || !E || Y) return;
    const O = V.audioUrl;
    if (!O) return;
    let re = !1, _e = null, Te = null;
    return (async () => {
      try {
        const ut = globalThis, gt = ut.AudioContext ?? ut.webkitAudioContext;
        if (!gt) return;
        Te = new gt(), _e = new Audio(O), _e.muted = !0;
        const Qe = Te.createMediaElementSource(_e), Xe = Te.createMediaStreamDestination();
        if (Qe.connect(Xe), Qe.connect(Te.destination), await _e.play(), re) return;
        Q(Xe.stream), z(Te);
      } catch {
      }
    })(), () => {
      re = !0;
      try {
        _e == null || _e.pause();
      } catch {
      }
      try {
        Te == null || Te.close();
      } catch {
      }
      Q(null), z(null);
    };
  }, [x, E, Y, V.audioUrl]), W(() => {
    var re;
    const O = `${Y}|${Ne}|${ee ?? ""}|${ge ?? ""}`;
    O !== Et.current && (Et.current = O, (re = kt.current) == null || re.call(kt, {
      speaking: Y,
      text: ee,
      turnId: ge,
      phase: Ne
    }), E && (L && ge ? Pt.speakingStart(E, ge, Se.text ?? "", {
      agentId: Re.current || null,
      source: "manual"
    }) : L || Pt.speakingEnd(E, { source: "manual" })));
  }, [Y, Ne, ee, ge, E, L, Se.text]), W(() => E ? Pt.subscribe((re) => {
    var _e;
    re.type !== "cancel-speech" || re.conversationId !== E || (_e = q.current) == null || _e.cancel();
  }) : void 0, [E]), W(() => {
    const O = (_e) => {
      if (!me.current) return;
      const Te = D === "horizontal" ? Math.min(75, Math.max(25, _e.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, _e.clientY / window.innerHeight * 100));
      G.set({ splitRatio: Te / 100, layout: "split" });
    }, re = () => {
      me.current = !1;
    };
    return window.addEventListener("mousemove", O), window.addEventListener("mouseup", re), () => {
      window.removeEventListener("mousemove", O), window.removeEventListener("mouseup", re);
    };
  }, [G, D]);
  const Ue = (O) => G.set({ layout: O }), at = w ?? xe, je = (O) => {
    be(O), A == null || A(O), O === "transcript" ? Ue("transcript") : O === "avatar" ? Ue("avatar") : A || Ue("avatar");
  }, st = oe.layout === "avatar" || oe.layout === "split", Fe = /* @__PURE__ */ s("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: i || (g && st ? /* @__PURE__ */ s(
    km,
    {
      presence: ce,
      playbackStream: lt,
      audioContext: ve,
      sceneMode: T,
      onHostReady: St
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ s(
    Bt,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), qe = te.status === "live" || te.status === "paused" || te.status === "connecting", He = [...n].reverse().find((O) => {
    var re;
    return O.role === "assistant" && ((re = O.text) == null ? void 0 : re.trim());
  }), Bn = typeof e.createSpeakTurn == "function", Dn = !!(He != null && He.text) && Bn, nn = Se.phase === "needs_setup" ? {
    message: Se.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : Se.phase === "error" ? { message: Se.errorMessage || "Voice playback failed.", cta: null } : null, bn = /* @__PURE__ */ s(
    "div",
    {
      className: `nexus-chat__voice-status${nn ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: nn ? /* @__PURE__ */ u(wt, { children: [
        /* @__PURE__ */ s("span", { children: nn.message }),
        nn.cta === "setup" ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__icon-btn nexus-chat__icon-btn--label",
            style: { marginLeft: 8 },
            onClick: () => c == null ? void 0 : c(),
            children: "Set up voice"
          }
        ) : null
      ] }) : It || te.errorMessage || `Status: ${te.status}`
    }
  ), rn = /* @__PURE__ */ u("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !M && ue ? /* @__PURE__ */ s(
      Mm,
      {
        snapshot: ue,
        onOptIn: () => {
          var O;
          (O = e.optInWake) == null || O.call(e);
        },
        onOptOut: () => {
          var O;
          return (O = e.optOutWake) == null ? void 0 : O.call(e);
        }
      }
    ) : null,
    [
      ["background", "Background"],
      ["transcript", "Transcript"],
      ["avatar", "Avatar"]
    ].map(([O, re]) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${at === O ? " is-on" : ""}`,
        "aria-pressed": at === O,
        title: re,
        onClick: () => je(O),
        children: re
      },
      O
    )),
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: te.status === "live" || te.status === "connecting",
        title: F ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void de(),
        children: [
          /* @__PURE__ */ s(tl, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: te.status === "live" ? "Connected" : te.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    v ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${Se.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !Dn && !ke,
        "aria-pressed": Se.phase === "playing",
        title: ke ? "Stop speaking" : Se.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const O = q.current;
          if (ke) {
            O == null || O.cancel(), Ye(null);
            return;
          }
          if (!(He != null && He.text) || !O) {
            Ye(
              Bn ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          Ye(null), Mt.current = He.id, rt(He.id), O.speak(He.text);
        },
        children: [
          /* @__PURE__ */ s(xa, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: Se.phase === "playing" ? "Stop" : Se.phase === "processing" ? "Preparing…" : Se.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    v ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${J ? " is-on" : ""}${Je.speaking ? " is-speaking" : ""}${J && Je.standby ? " is-standby" : ""}`,
        "aria-pressed": J,
        title: J ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          J && Je.cancel(), pe();
        },
        children: [
          /* @__PURE__ */ s(xa, {}),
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
        onClick: () => Pe(!0),
        children: /* @__PURE__ */ s(nl, {})
      }
    ) : null,
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${te.muted ? " is-on" : ""}`,
        "aria-disabled": !qe,
        "aria-pressed": !!te.muted,
        title: te.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!qe) {
            Ye("No live call to mute.");
            return;
          }
          Ye(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ s(el, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: te.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${te.paused ? " is-on" : ""}`,
        "aria-disabled": !qe,
        "aria-pressed": !!te.paused,
        title: te.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!qe) {
            Ye("No live call to pause.");
            return;
          }
          Ye(null), e.pauseOrResumeCall();
        },
        children: te.paused ? "Resume" : "Pause"
      }
    ),
    te.callSid ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
        title: "End call",
        onClick: () => void e.endCall({ agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", callSid: te.callSid }),
        children: "End"
      }
    ) : null,
    /* @__PURE__ */ s(
      ll,
      {
        open: Gt,
        onClose: () => Pe(!1),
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
        te.status
      ] }),
      st ? /* @__PURE__ */ s("div", { style: { width: "100%", height: 160 }, children: Fe }) : null,
      rn
    ] });
  const vn = ee ?? V.text, an = (Y || V.speaking) && vn ? /* @__PURE__ */ s("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: vn }) : null, xn = {
    speakingTurnId: ge,
    autoVoice: J,
    onCancelSpeak: () => {
      var O;
      (O = q.current) == null || O.cancel(), Je.cancel();
    },
    onToggleAutoVoice: pe,
    onOpenVoiceSettings: c
  };
  if (oe.layout === "avatar")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      Fe,
      an,
      rn,
      bn
    ] }) });
  if (oe.layout === "transcript")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", children: [
      rn,
      /* @__PURE__ */ s(kr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...xn })
    ] }) });
  const On = Math.round(oe.splitRatio * 100);
  return /* @__PURE__ */ u(
    "div",
    {
      className: `nexus-chat__voice${D === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${On}%` },
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          Fe,
          an,
          rn,
          bn
        ] }),
        /* @__PURE__ */ s(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              me.current = !0;
            },
            "aria-hidden": !0
          }
        ),
        /* @__PURE__ */ s("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ s(kr, { turns: n, streaming: r, empty: "Transcript will appear here.", ...xn }) })
      ]
    }
  );
}
function Pm({ chat: e }) {
  var y;
  const [t, n] = S([]), [r, a] = S(null), [o, i] = S(""), [l, c] = S(""), [d, m] = S(""), [f, v] = S(""), [C, _] = S(null), g = ae(async () => {
    const I = await e.listRooms();
    n(I);
  }, [e]);
  W(() => {
    g();
  }, [g]);
  const x = async () => {
    const { roomId: I } = await e.createRoom({
      title: o.trim() || "New room",
      type: "group"
    });
    i(""), await g();
    const b = await e.getRoom(I);
    a(b);
  }, p = async (I) => {
    const b = await e.getRoom(I.id);
    a(b), await e.streamInit({ roomId: I.id });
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
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", onClick: () => void x(), children: "Create" })
    ] }),
    t.map((I) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__contact",
        onClick: () => void p(I),
        children: /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: Bi(I) }),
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
            onChange: (I) => v(I.target.value)
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const I = f.trim();
              I && e.sendMessage(I, { roomId: r.id }).then((b) => {
                b.ok ? (v(""), _(null)) : _(b.message || "Send failed");
              }).catch((b) => {
                _(b instanceof Error ? b.message : "Send failed");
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
function Lm(e) {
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
function Po({ chat: e, turns: t }) {
  const n = Lm(t), [r, a] = S(null);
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
const Um = {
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
function Lo(e) {
  return Um[String(e || "").toLowerCase()] ?? 30;
}
function $m(e) {
  if (!e.length) return "idle";
  let t = e[0], n = Lo(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const a = e[r], o = Lo(a.status);
    o > n && (t = a, n = o);
  }
  return t.status || "running";
}
function Bm(e, t) {
  const n = ju(e), r = qu(n, t);
  if (!r.length) return null;
  const a = $m(r);
  return {
    count: r.length,
    worstStatus: a,
    runs: r,
    hasError: r.some((o) => !!o.error) || ["error", "failed", "timeout"].includes(String(a).toLowerCase())
  };
}
function Dm(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const a = e.runs[0], o = (r = a == null ? void 0 : a.name) == null ? void 0 : r.trim();
    if (o) return `${o} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const Om = "#1a1d27", Ul = "#e8eaef", Fm = "#2a2f3d", jm = 2e3, qm = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function Hm(e, t) {
  return e === !0 && t > 0;
}
function Wm(e, t) {
  const n = String(e.status || "").toLowerCase(), r = Hu(n), a = n === "paused", o = n === "awaiting_approval", i = t.hasClient && !!(e.runId && String(e.runId).trim()), l = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: i && r && !a && !o,
    resume: i && a,
    cancel: i && r,
    openChat: l || i,
    steer: i && r
  };
}
function zm(e, t = jm) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function Ir(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function ha(e) {
  return `rgb(${Ir(e.r)}, ${Ir(e.g)}, ${Ir(e.b)})`;
}
function Wt(e) {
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
      const o = Wt(a[0] + a[0]), i = Wt(a[1] + a[1]), l = Wt(a[2] + a[2]), c = a.length === 4 ? Wt(a[3] + a[3]) / 255 : 1;
      return { r: o, g: i, b: l, a: c };
    }
    return a.length === 6 || a.length === 8 ? {
      r: Wt(a.slice(0, 2)),
      g: Wt(a.slice(2, 4)),
      b: Wt(a.slice(4, 6)),
      a: a.length === 8 ? Wt(a.slice(6, 8)) / 255 : 1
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
function Vm(e) {
  const t = (n) => {
    const r = Ir(n) / 255;
    return r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * t(e.r) + 0.7152 * t(e.g) + 0.0722 * t(e.b);
}
function Uo(e, t) {
  const n = e.a + t.a * (1 - e.a);
  if (n <= 0) return { r: t.r, g: t.g, b: t.b, a: 1 };
  const r = (a, o) => (a * e.a + o * t.a * (1 - e.a)) / n;
  return { r: r(e.r, t.r), g: r(e.g, t.g), b: r(e.b, t.b), a: 1 };
}
function Km(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function Gm(e) {
  return Vm(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function Ym(e) {
  const t = yr(e.text) ?? yr(Ul), n = yr(e.surface), r = yr(e.border), a = n && n.a >= 0.92 ? { ...n, a: 1 } : Gm(t), o = n ? Uo(n, a) : a, i = r && r.a >= 0.2 ? Uo(r, o) : Km({ ...t }, o, 0.35);
  return {
    backgroundColor: ha(o),
    color: ha({ ...t }),
    borderColor: ha(i)
  };
}
function Jm(e) {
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
    surface: (a == null ? void 0 : a.backgroundColor) || Om,
    text: (a == null ? void 0 : a.color) || Ul,
    border: (a == null ? void 0 : a.borderTopColor) || Fm
  };
  return n.remove(), o;
}
function Xm({
  run: e,
  busy: t,
  controls: n,
  onPause: r,
  onResume: a,
  onCancel: o,
  onOpen: i,
  onSteer: l
}) {
  var C, _, g;
  const [c, d] = S("steer"), [m, f] = S(""), v = m.trim().length > 0 && !t;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: ((C = e.name) == null ? void 0 : C.trim()) || e.mission }),
      (_ = e.name) != null && _.trim() && ((g = e.description) != null && g.trim()) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.description }) : null,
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
        onSubmit: (x) => {
          x.preventDefault(), v && l(m, c).then((p) => {
            p && f("");
          });
        },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: qm.map((x) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: `nexus-chat__btn${c === x.value ? " nexus-chat__btn--primary" : ""}`,
              "aria-pressed": c === x.value,
              title: x.hint,
              disabled: t,
              onClick: () => d(x.value),
              children: x.label
            },
            x.value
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
                onChange: (x) => f(x.target.value)
              }
            ),
            /* @__PURE__ */ s("button", { type: "submit", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: !v, children: "Send" })
          ] })
        ]
      }
    ) : null
  ] });
}
function fa(e) {
  return e instanceof Error ? e.message : String(e);
}
function $o({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, a] = S(!1), [o, i] = S(null), [l, c] = S(null), d = K(null), m = K(null), f = Oc(), v = Bm(n), C = (v == null ? void 0 : v.runs.length) ?? 0, _ = Hm(r, C);
  if (Li(() => {
    const y = m.current, I = d.current;
    if (!_ || !y || !I) return;
    const b = Ym(Jm(I));
    y.style.backgroundColor = b.backgroundColor, y.style.backgroundImage = "none", y.style.color = b.color, y.style.borderColor = b.borderColor;
  }, [_, C]), W(() => {
    if (!_) return;
    const y = (b) => {
      b.key === "Escape" && a(!1);
    }, I = (b) => {
      const w = d.current;
      !w || w.contains(b.target) || a(!1);
    };
    return document.addEventListener("keydown", y), document.addEventListener("pointerdown", I), () => {
      document.removeEventListener("keydown", y), document.removeEventListener("pointerdown", I);
    };
  }, [_]), !v)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const g = async (y, I) => {
    if (!(!t || !I.runId)) {
      c(I.id), i(null);
      try {
        await y(t, { runId: I.runId, workloadId: I.runId });
      } catch (b) {
        i(fa(b));
      } finally {
        c(null);
      }
    }
  }, x = async (y) => {
    c(y.id), i(null);
    try {
      let I = y.linkedConversationId || null;
      if (!I && t && y.runId && (I = (await zu(t, { runId: y.runId, workloadId: y.runId })).linkedConversationId || null), !I) {
        i("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await Hi(t, e, I);
      else {
        const b = await e.listMessages(I);
        e.rehydrateTurns(
          b.map((w) => ({
            id: w.id,
            role: String(w.role || "assistant"),
            content: String(w.content ?? w.text ?? "")
          })),
          { conversationId: I, detachStream: !0 }
        );
      }
      a(!1);
    } catch (I) {
      i(fa(I));
    } finally {
      c(null);
    }
  }, p = async (y, I, b) => {
    if (!t || !y.runId) return !1;
    const w = zm(I);
    if (!w.ok)
      return i(w.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(y.id), i(null);
    try {
      return await Wu(t, {
        runId: y.runId,
        workloadId: y.runId,
        text: w.text,
        delivery: b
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
      className: `nexus-chat__subagents${_ ? " nexus-chat__subagents--open" : ""}`,
      "data-nexus-surface": "subagents",
      "data-open": _ ? "true" : "false",
      role: "region",
      "aria-label": "Sub-agents",
      children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: `nexus-chat__chip nexus-chat__chip--clickable${v.hasError ? " nexus-chat__chip--warn" : ""}`,
            "aria-expanded": _,
            "aria-controls": f,
            onClick: (y) => {
              y.preventDefault(), y.stopPropagation(), a((I) => !I);
            },
            children: Dm(v)
          }
        ),
        _ ? /* @__PURE__ */ u(
          "div",
          {
            ref: m,
            id: f,
            className: "nexus-chat__subagents-overlay",
            role: "dialog",
            "aria-label": "Sub-agent details",
            children: [
              v.runs.map((y) => {
                const I = Wm(y, { hasClient: !!t });
                return /* @__PURE__ */ s(
                  Xm,
                  {
                    run: y,
                    busy: l === y.id,
                    controls: I,
                    onPause: () => void g(Gu, y),
                    onResume: () => void g(Ku, y),
                    onCancel: () => void g(Vu, y),
                    onOpen: () => void x(y),
                    onSteer: (b, w) => p(y, b, w)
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
function Qm(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null || r == null ? null : Math.min(100, Math.max(0, Math.round(n / r * 100)));
}
function Bo(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null && r == null ? "—" : r == null ? n != null && n > 0 ? `${n} tok` : "—" : `${n ?? 0} / ${r} tok`;
}
function dn({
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
function $l(e, t) {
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
function Zm({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: a,
  voiceCostCurrency: o
}) {
  const [i, l] = S(!1), [c, d] = S(null), [m, f] = S(!1), [v, C] = S(null), [_, g] = S([]), [x, p] = S(!1), [y, I] = S(null), [b, w] = S(null), [A, $] = S(!1), j = e == null ? void 0 : e.usage, E = e == null ? void 0 : e.credits, k = e == null ? void 0 : e.spendLimits, T = j == null ? void 0 : j.tokensUsed, P = j == null ? void 0 : j.maxContextTokens, D = Qm(T, P), U = [];
  D != null && U.push(`${D}%`), U.push(Bo(T, P));
  const F = ((j == null ? void 0 : j.displayCostMinor) ?? (j == null ? void 0 : j.costCents) ?? null ?? 0) + (a ?? 0);
  F > 0 && U.push($l(F, (j == null ? void 0 : j.displayCurrency) ?? o ?? null)), (E == null ? void 0 : E.availableCents) != null && U.push(`bal ${(E.availableCents / 100).toFixed(2)}`), k != null && k.reached && U.push("limit reached");
  const V = r || (e == null ? void 0 : e.conversationId) || null, J = ae(async () => {
    if (!(!(n != null && n.send) || !V)) {
      f(!0), C(null);
      try {
        const G = await n.send("anx.communicate.conversations.context-details", {
          conversationId: V
        });
        d((G == null ? void 0 : G.responseObject) || (G == null ? void 0 : G.data) || null);
      } catch (G) {
        C(G instanceof Error ? G.message : "Failed to load context details");
      } finally {
        f(!1);
      }
    }
  }, [n, V]), pe = ae(async () => {
    if (!(n != null && n.send) || !V) {
      g([]);
      return;
    }
    p(!0);
    try {
      const G = await n.send("anx.ai-agents.elevations.list", {
        conversationId: V,
        status: ["active", "pending"]
      }), oe = (G == null ? void 0 : G.responseObject) || (G == null ? void 0 : G.data) || [];
      g(Array.isArray(oe) ? oe : []);
    } catch {
      g([]);
    } finally {
      p(!1);
    }
  }, [n, V]);
  return W(() => {
    i && (J(), pe());
  }, [i, J, pe]), !e || !U.length ? null : /* @__PURE__ */ u(wt, { children: [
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
        onClick: (G) => G.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l(!1), children: "×" })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__context-pct", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-pct-value", children: D == null ? "—" : `${D}%` }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: Bo(T, P) }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(dn, { usage: j }) })
          ] }),
          m ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          v ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: v }) : null,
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
            x ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading…" }) : null,
            !x && !_.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "None" }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-list", children: _.map((G) => /* @__PURE__ */ u("li", { children: [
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
                  disabled: y === G.elevationId,
                  onClick: () => {
                    n != null && n.send && (I(G.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: G.elevationId }).then(() => pe()).catch(
                      (oe) => C(oe instanceof Error ? oe.message : "Revoke failed")
                    ).finally(() => I(null)));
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
                disabled: !V || A,
                onClick: () => {
                  V && ($(!0), w(null), t.compactConversation({ conversationId: V }).then(() => {
                    J();
                  }).catch((G) => {
                    w(G instanceof Error ? G.message : "Compact failed");
                  }).finally(() => $(!1)));
                },
                children: A ? "Compacting…" : "Compact"
              }
            ),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: m,
                onClick: () => {
                  J(), pe();
                },
                children: "Refresh context"
              }
            )
          ] }),
          b ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: b }) : null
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
function eg() {
  const [e, t] = S("brain"), n = ma.find((r) => r.id === e) || ma[0];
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
function tg(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function Bl(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function za(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function Dl(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function Ol(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function Va(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const ng = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function we(e, t) {
  return `${ng}/${e}/${t}`;
}
function Fl(e) {
  return {
    deepseek: { label: "DeepSeek", color: "#4d6bfe", iconUrl: we(e, "deepseek.png") },
    openai: { label: "OpenAI", color: "#10a37f", iconUrl: we(e, "openai.png") },
    gpt: { label: "OpenAI", color: "#10a37f", iconUrl: we(e, "openai.png") },
    anthropic: { label: "Anthropic", color: "#d4a27f", iconUrl: we(e, "anthropic.png") },
    claude: { label: "Anthropic", color: "#d4a27f", iconUrl: we(e, "claude.png") },
    google: { label: "Google", color: "#4285f4", iconUrl: we(e, "gemini-color.png") },
    gemini: { label: "Google", color: "#4285f4", iconUrl: we(e, "gemini-color.png") },
    "meta-llama": { label: "Meta", color: "#0668e1", iconUrl: we(e, "meta-color.png") },
    meta: { label: "Meta", color: "#0668e1", iconUrl: we(e, "meta-color.png") },
    llama: { label: "Meta", color: "#0668e1", iconUrl: we(e, "meta-color.png") },
    mistralai: { label: "Mistral", color: "#ff7000", iconUrl: we(e, "mistral.png") },
    mistral: { label: "Mistral", color: "#ff7000", iconUrl: we(e, "mistral.png") },
    qwen: { label: "Qwen", color: "#615ced", iconUrl: we(e, "qwen-color.png") },
    alibaba: { label: "Qwen", color: "#615ced", iconUrl: we(e, "qwen-color.png") },
    xai: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: we(e, "xai.png") },
    grok: { label: "xAI", color: e === "light" ? "#111111" : "#e8e8e8", iconUrl: we(e, "grok.png") },
    cohere: { label: "Cohere", color: "#39594d", iconUrl: we(e, "cohere-color.png") },
    perplexity: { label: "Perplexity", color: "#22b8cd", iconUrl: we(e, "perplexity-color.png") },
    moonshot: { label: "Moonshot", color: "#161616", iconUrl: we(e, "moonshot.png") },
    moonshotai: { label: "Moonshot", color: "#161616", iconUrl: we(e, "moonshot.png") },
    amazon: { label: "Amazon", color: "#ff9900", iconUrl: we(e, "aws.png") },
    aws: { label: "Amazon", color: "#ff9900", iconUrl: we(e, "aws.png") },
    bedrock: { label: "Amazon", color: "#ff9900", iconUrl: we(e, "bedrock.png") },
    azure: { label: "Azure", color: "#0078d4", iconUrl: we(e, "azure.png") },
    azureai: { label: "Azure", color: "#0078d4", iconUrl: we(e, "azureai.png") },
    microsoft: { label: "Microsoft", color: "#00a4ef", iconUrl: we(e, "microsoft.png") },
    together: { label: "Together", color: "#0f6fff", iconUrl: we(e, "together.png") },
    togethercomputer: { label: "Together", color: "#0f6fff", iconUrl: we(e, "together.png") },
    fireworks: { label: "Fireworks", color: "#5019c5", iconUrl: we(e, "fireworks.png") },
    "fireworks-ai": { label: "Fireworks", color: "#5019c5", iconUrl: we(e, "fireworks.png") },
    huggingface: { label: "Hugging Face", color: "#ffd21e", iconUrl: we(e, "huggingface.png") },
    nvidia: { label: "NVIDIA", color: "#76b900", iconUrl: we(e, "nvidia-color.png") },
    openrouter: { label: "OpenRouter", color: "#6566f1", iconUrl: we(e, "openrouter.png") }
  };
}
const rg = Fl("dark"), ag = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function jl(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function Do(e) {
  const t = jl(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function sg(e, t) {
  const n = jl(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function og(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function Dr(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? rg : Fl("light"), r = Va(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), o = a && !ag.has(a) ? a : "";
  if (r) {
    const c = o || Do(e.modelId) || "model";
    return {
      prefix: c,
      label: o || c,
      color: "#8a96a3",
      iconUrl: r
    };
  }
  const i = o || Do(e.modelId);
  if (!i) return { prefix: "", label: "Model", color: "#8a96a3" };
  const l = n[i];
  return l ? { prefix: i, ...l } : { prefix: i, label: i, color: og(i) };
}
const ql = "nexus-chat-model-recent", Hl = 5;
function Sa() {
  try {
    const e = localStorage.getItem(ql);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, Hl) : [];
  } catch {
    return [];
  }
}
function ig(e) {
  const t = e.trim();
  if (!t) return Sa();
  const n = [t, ...Sa().filter((r) => r !== t)].slice(0, Hl);
  try {
    localStorage.setItem(ql, JSON.stringify(n));
  } catch {
  }
  return n;
}
const Wl = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), lg = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, cg = /^\d{10,}-[a-z0-9]+$/i;
function Sr(e) {
  const t = String(e ?? "").trim();
  return !!t && (lg.test(t) || cg.test(t));
}
function Or(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !Wl.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: Va(e.iconUrl)
  };
}
const ug = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function Oo(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function dg(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = ug.exec(n);
  if (!r) return n;
  const a = r[2].trim();
  if (!a) return n;
  const o = Oo(r[1]);
  return !o || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map(Oo).filter(Boolean).includes(o) ? n : a;
}
function Ka(e) {
  const t = String(e.label ?? "").trim(), n = t && !Sr(t) ? t : "", r = sg(e.externalModelId || e.id), a = n || (Sr(r) ? "" : r), o = Dr(Or(e));
  return dg(a, o) || a;
}
function hg(e) {
  const t = String(e.externalModelId ?? "").trim();
  if (t) {
    if (t.includes("/")) return t;
    const r = String(e.providerId ?? "").trim().toLowerCase();
    return r && !Wl.has(r) ? `${r}/${t}` : t;
  }
  const n = String(e.id ?? "").trim().replace(/^static:/i, "").trim();
  return !n || n.includes("::") || Sr(n) ? null : n;
}
function zl(e) {
  const t = String(e.label ?? "").trim(), n = t && !Sr(t) ? t : Ka(e), r = hg(e), a = [];
  return n && a.push(n), r && r !== n && a.push(r), a.length ? a.join(`
`) : null;
}
function Ga(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function Ya(e) {
  const t = Ga(e);
  if (t != null) {
    const a = Dl(t);
    return a === "—" ? null : a === "free" ? "free" : `${a}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = Ju(Xu(n));
  return r && r !== "–" ? r : Ol(n) || null;
}
function Vl(e) {
  const t = [], n = (r, a, o) => {
    if (typeof o != "number" || !Number.isFinite(o)) return;
    const i = Dl(o);
    if (i === "—") return;
    const l = i === "free" ? "free" : `${i}/M`;
    t.push({ key: r, label: a, text: l, tone: za(o), value: o });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function Ja(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = tg(e);
  return t === "—" ? null : t;
}
const Fo = {
  public_cloud: "Public cloud",
  managed_cloud: "Managed cloud",
  private_cloud: "Private cloud",
  edge_processing: "Edge"
};
function Kl(e, t) {
  const n = Array.isArray(e) ? e.map((a) => String(a)) : [];
  return [...new Set(n)].filter((a) => a in Fo).map((a) => {
    const o = Yu[a] || a, i = Fo[a], l = !!(t != null && t.preferred && t.preferred === a);
    return {
      key: a,
      short: o,
      icon: a === "edge_processing" ? "☀" : void 0,
      label: l ? `${i} (preferred)` : i,
      preferred: l
    };
  });
}
function Dy(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in ta).map((r) => ({
    key: r,
    short: ta[r].short,
    label: ta[r].label
  }));
}
function ga(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function fg(e) {
  const t = e.costCurrency || "USD", n = [], r = ga(e.inputPerM, t), a = ga(e.outputPerM, t), o = ga(e.cachedPerM, t);
  if (r && n.push(`In: ${r}`), a && n.push(`Out: ${a}`), o) {
    const c = e.cachedPerMSource === "derived";
    n.push(`Cached: ${o}${c ? " (est. 10% of input)" : ""}`);
  }
  const i = e.chatPriceCreditsPerMillion, l = Ol(i);
  return l && n.push(`Billing: ${l}`), {
    lines: n,
    hasUsd: !!(r || a || o),
    hasCredits: !!l
  };
}
function Gl(e) {
  const { lines: t } = fg(e);
  return t.length ? t.join(`
`) : null;
}
function Ar({ models: e, value: t, loading: n, disabled: r, onChange: a }) {
  const o = K(null), [i, l] = S(!1), [c, d] = S(""), [m, f] = S({ left: 0, top: 0, width: 520 }), [v, C] = S(
    () => typeof localStorage > "u" ? [] : Sa()
  ), _ = he(() => {
    const P = /* @__PURE__ */ new Map();
    for (const D of e) P.set(D.id, D);
    return P;
  }, [e]), g = he(() => {
    const P = [];
    for (const D of v) {
      const U = _.get(D);
      U && P.push(U);
    }
    return P.slice(0, 5);
  }, [v, _]), x = he(() => {
    const P = c.trim().toLowerCase();
    return P ? e.filter((D) => `${D.id} ${D.label} ${D.externalModelId || ""} ${D.providerId || ""}`.toLowerCase().includes(P)) : e;
  }, [e, c]), p = t && _.get(t) || null, y = ae(() => {
    const P = o.current;
    if (!P) return;
    const D = P.getBoundingClientRect(), U = Math.max(280, window.innerWidth - 16), M = Math.max(480, Math.round(D.width + 300)), F = Math.min(680, M, U);
    let V = D.right - F;
    V = Math.max(8, Math.min(V, window.innerWidth - F - 8));
    let J = D.bottom + 4;
    const pe = 420;
    J + pe > window.innerHeight - 8 && (J = Math.max(8, D.top - pe - 4)), f({ left: V, top: J, width: F });
  }, []);
  W(() => {
    if (!i) return;
    y();
    function P(U) {
      U.key === "Escape" && l(!1);
    }
    function D(U) {
      var F;
      const M = document.getElementById("nexus-chat-model-menu");
      (F = o.current) != null && F.contains(U.target) || M != null && M.contains(U.target) || l(!1);
    }
    return window.addEventListener("keydown", P), window.addEventListener("mousedown", D), window.addEventListener("resize", y), () => {
      window.removeEventListener("keydown", P), window.removeEventListener("mousedown", D), window.removeEventListener("resize", y);
    };
  }, [i, y]);
  function I(P) {
    P && C(ig(P)), a(P), l(!1), d("");
  }
  const b = n ? "Loading…" : e.length ? p ? Ka(p) : "Agent default" : "No LLM catalog", w = p ? Dr(Or(p)) : null, A = p ? Vl(p) : [], $ = p && !A.length ? Ya(p) : null, j = p ? Ja(p.intelligenceIndex) : null, E = p ? zl(p) : null, k = p ? Gl(p) : null, T = p ? Kl(p.availableHostingTypes, { preferred: p.preferredHostingType }) : [];
  return /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker", ref: o, children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat-model-picker-trigger",
        disabled: r || n || !e.length,
        "aria-haspopup": "listbox",
        "aria-expanded": i,
        title: E || void 0,
        "aria-label": E || void 0,
        onClick: () => {
          r || n || !e.length || l((P) => !P);
        },
        children: [
          w ? /* @__PURE__ */ s(Yl, { provider: w }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-trigger-label", children: b }),
          A.length || $ || j || T.length ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            T.length ? /* @__PURE__ */ s(Jl, { badges: T }) : null,
            A.length || $ ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-price-col", title: k || "Catalog price", children: [
              A.map((P) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${P.tone}`, children: [
                /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: P.label }),
                " ",
                P.text
              ] }, P.key)),
              !A.length && $ ? /* @__PURE__ */ s(
                "span",
                {
                  className: `nexus-chat-model-price ${za(
                    (p ? Ga(p) : null) ?? (p == null ? void 0 : p.chatPriceCreditsPerMillion)
                  )}`,
                  children: $
                }
              ) : null
            ] }) : null,
            j ? /* @__PURE__ */ s("span", { className: `nexus-chat-model-intel ${Bl(p == null ? void 0 : p.intelligenceIndex)}`, title: "Intelligence score", children: j }) : null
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
              jo,
              {
                model: P,
                active: P.id === t,
                onSelect: () => I(P.id)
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
                onClick: () => I(null),
                children: /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-name", children: /* @__PURE__ */ s("strong", { children: "Agent default" }) })
              }
            ),
            x.map((P) => /* @__PURE__ */ s(jo, { model: P, active: P.id === t, onSelect: () => I(P.id) }, P.id)),
            x.length ? null : /* @__PURE__ */ s("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function Yl({
  provider: e
}) {
  const [t, n] = S(!1), r = e.prefix ? `${e.label} (${e.prefix})` : e.label;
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
function Jl({ badges: e }) {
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
function jo({
  model: e,
  active: t,
  onSelect: n
}) {
  const r = Dr(Or(e)), a = Ka(e), o = zl(e), i = Vl(e), l = i.length ? null : Ya(e), c = Ja(e.intelligenceIndex), d = Gl(e), m = Kl(e.availableHostingTypes, {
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
          /* @__PURE__ */ s(Yl, { provider: r }),
          /* @__PURE__ */ s("strong", { children: a })
        ] }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-hosting", children: /* @__PURE__ */ s(Jl, { badges: m }) }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-intel", children: c ? /* @__PURE__ */ s(
          "span",
          {
            className: `nexus-chat-model-intel ${Bl(e.intelligenceIndex)}`,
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
              className: `nexus-chat-model-price ${za(Ga(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: l
            }
          ) : null
        ] })
      ]
    }
  );
}
const mg = 1e5, gg = 0.1;
function pg(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function yg(e) {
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
function Xl(e) {
  return typeof e != "number" || !Number.isFinite(e) ? null : e / mg * 1e6;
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
    if (pg(a.unit) !== n) continue;
    const o = Xl(a.unitPriceMillicents);
    if (o != null) return o;
  }
  return null;
}
function bg(e) {
  const t = Tr(e);
  for (const r of t) {
    if (!yg(r.unit)) continue;
    const a = Xl(r.unitPriceMillicents);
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
function vg(e) {
  const t = bg(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = Aa(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * gg, source: "derived" };
}
function _g(e) {
  for (const t of Tr(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function xg(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const Ig = [
  "public_cloud",
  "managed_cloud",
  "private_cloud",
  "edge_processing"
], qo = {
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
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(Ig), r = [];
  for (const a of t) {
    const o = String(a ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), i = qo[o] || qo[o.replace(/_cloud$/, "")];
    i && n.has(i) && !r.includes(i) && r.push(i);
  }
  return r;
}
function Cg(e) {
  const t = Ta(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : Ta(e.preferredHostingType);
}
function Ql(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((i) => String(i)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, a = Ta(
    e.preferredHostingType || e.hostingType
  )[0], o = vg(e);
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
    intelligenceIndex: xg(e),
    inputPerM: Aa(e, "input"),
    outputPerM: Aa(e, "output"),
    cachedPerM: o.cachedPerM,
    cachedPerMSource: o.source,
    costCurrency: _g(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: a,
    availableHostingTypes: Cg(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((i) => String(i)) : void 0
  };
}
function kg(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of [...t, ...e]) {
    const a = Ql(r);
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
      availableHostingTypes: Zl(
        o.availableHostingTypes,
        a.availableHostingTypes
      ),
      preferredHostingType: a.preferredHostingType || o.preferredHostingType,
      iconUrl: a.iconUrl || o.iconUrl,
      providerId: a.providerId || o.providerId,
      dataPolicyBadges: ec(o.dataPolicyBadges, a.dataPolicyBadges)
    });
  }
  return [...n.values()].filter(
    (r) => Qu({
      capabilities: r.capabilities,
      category: r.category,
      externalModelId: r.externalModelId
    })
  );
}
function Zl(e, t) {
  const n = [...e];
  for (const r of t) n.includes(r) || n.push(r);
  return n;
}
function ec(e, t) {
  const n = [];
  for (const r of [...e ?? [], ...t ?? []])
    r && !n.includes(r) && n.push(r);
  return n.length ? n : void 0;
}
const Ng = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), Ho = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function tc(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), a = [t, n, r].filter(Boolean), o = [];
  for (const i of a)
    o.push(i), !i.startsWith("~") && !i.startsWith("openrouter/") && o.push(`openrouter/${i}`);
  return [...new Set(o)];
}
function wg(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), a = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", o = /* @__PURE__ */ new Set();
  for (const i of [n, a, r, t]) {
    for (const c of tc(i)) o.add(c);
    const l = String(i || "").trim();
    l && o.add(l);
  }
  return o;
}
function Sg(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of [
      n.id,
      n.modelRef,
      n.externalModelId,
      String(n.modelRef || "").replace(/^static:/, ""),
      ...tc(n.externalModelId)
    ]) {
      const a = String(r || "").trim();
      a && !t.has(a) && t.set(a, n);
      const o = a.toLowerCase();
      o && !t.has(o) && t.set(o, n);
    }
  return t;
}
function Ag(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function Tg(e, t) {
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
function Mg(e) {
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
function Eg(e, t) {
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
    availableHostingTypes: Zl(
      e.availableHostingTypes,
      t.availableHostingTypes
    ),
    dataPolicyBadges: ec(e.dataPolicyBadges, t.dataPolicyBadges)
  };
}
function Rg(e) {
  var o;
  const t = Mg(e.entitlementsPayload || {}), n = kg(e.availableRows || [], e.catalogRows || []), r = Sg(n), a = /* @__PURE__ */ new Map();
  for (const i of t) {
    const l = String(i.id || i._id || i.modelId || "").trim();
    if (!l) continue;
    const c = i.subscriptionId ? String(i.subscriptionId) : "", d = String(i.source || "").trim(), m = Array.isArray(i.routes) && i.routes.length > 0;
    if (!c && !m || d && !Ng.has(d) && !l.startsWith("private::") && !l.startsWith("reseller::") && !m)
      continue;
    const f = Ag(r, wg(i)), v = Tg(i, f);
    if (!v) continue;
    const C = (f != null && f.id && Ho.test(String(f.id)) ? String(f.id) : null) || (i.inferenceCatalogModelId && Ho.test(String(i.inferenceCatalogModelId)) ? String(i.inferenceCatalogModelId) : null), _ = C || (f == null ? void 0 : f.id) || v, g = C || (f != null && f.id ? f.id : _.startsWith("static:") ? _ : `static:${_}`), x = Array.isArray(i.routes) ? i.routes : [], p = (o = x.find((b) => Array.isArray(b.pricing) && b.pricing.length)) == null ? void 0 : o.pricing, y = x.map((b) => b.hostingType || b.preferredHostingType).find((b) => typeof b == "string" && b), I = Ql({
      ...i,
      id: _,
      modelRef: g,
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
      costPricing: i.costPricing || p,
      suggestedCostPricing: i.suggestedCostPricing,
      chatPriceCreditsPerMillion: i.chatPriceCreditsPerMillion ?? (f == null ? void 0 : f.chatPriceCreditsPerMillion),
      visionSupported: i.visionSupported === !0 || (f == null ? void 0 : f.visionSupported) === !0,
      subscriptionId: c || void 0
    });
    I && (I.modelRef = g, f ? a.set(_, Eg(I, { ...f, id: _, modelRef: g })) : a.set(_, { ...I, id: _, modelRef: g }));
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
function Wo(e) {
  return !(!e || typeof e != "object" || "ok" in e && e.ok === !1);
}
function zo(e) {
  return !e || typeof e != "object" ? !0 : e.ok !== !0;
}
function Pg(e) {
  if (e && typeof e == "object") {
    const t = e;
    if (typeof t.message == "string" && t.message.trim()) return t.message;
    if (typeof t.error == "string" && t.error.trim()) return t.error;
  }
  return "entitlements.list failed";
}
function Vo(e) {
  return Array.isArray(e.models) ? e.models : Array.isArray(e.items) ? e.items : [];
}
function Lg(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function Ug(e, t) {
  const n = typeof (t == null ? void 0 : t.employeeId) == "string" ? t.employeeId.trim() : "", [r, a] = await Promise.all([
    e.send("anx.inference.models.available", {}),
    e.send("anx.inference.models.list", { publishedOnly: !1 })
  ]);
  let o = await e.send(
    "anx.ai-agents.entitlements.list",
    n ? { employeeId: n } : {}
  );
  if (n) {
    const v = br(o);
    (zo(o) || !Lg(v)) && (o = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (zo(o))
    throw new Error(Pg(o));
  const i = Wo(r) ? Vo(br(r)) : [], l = Wo(a) ? Vo(br(a)) : [], c = br(o), d = Rg({
    availableRows: i,
    catalogRows: l,
    entitlementsPayload: c
  }), m = c.defaultModel ?? c.defaultModelId, f = typeof m == "string" && m.trim() ? m.trim() : null;
  return Object.assign(d, { defaultModelId: f });
}
function $g(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((d) => d.id === n || d.modelRef === n), a = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, o = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, i = String(o).replace(/^static:/i, "");
  let l;
  a.test(i) ? l = i : String(o).startsWith("static:") ? l = String(o) : l = `static:${i}`;
  const c = { modelId: l };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const Bg = Object.freeze({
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
}), Dg = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function Og(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function Ma(e, t) {
  const n = Og(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, Bg) || "");
}
function Ko(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${Dg}"></head><body>${t}</body></html>`;
}
function Fg(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return Ma(typeof n == "string" ? n : "", t.purify);
}
function jg(e = {}) {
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
}), qg = /^image\//, Hg = /^application\/pdf$/, Wg = /^(text\/html|application\/xhtml\+xml)$/, zg = /^(text\/markdown|text\/x-markdown)$/, Vg = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, Kg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), Gg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), Yg = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function Jg(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return qg.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? Ke.IMAGE : Hg.test(n) || /\.pdf$/i.test(r) ? Ke.PDF : Wg.test(n) || /\.html?$/i.test(r) ? Ke.HTML : zg.test(n) || /\.md$/i.test(r) ? Ke.MARKDOWN : Kg.has(n) || /\.(docx|doc|odt)$/i.test(r) ? Ke.OFFICE_WORD : Gg.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? Ke.TEXT : Ke.OFFICE_SHEET : Yg.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? Ke.OFFICE_SLIDE : Vg.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? Ke.TEXT : Ke.OTHER;
}
const pa = 2e5;
function Xg(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function Qg(e) {
  const n = await (await import("./jszip.min-DN0gYE6Q.js").then((l) => l.j)).default.loadAsync(e), r = Object.keys(n.files).filter((l) => /^ppt\/slides\/slide\d+\.xml$/i.test(l)).sort((l, c) => {
    var f, v;
    const d = Number(((f = l.match(/slide(\d+)/i)) == null ? void 0 : f[1]) || 0), m = Number(((v = c.match(/slide(\d+)/i)) == null ? void 0 : v[1]) || 0);
    return d - m;
  }), a = [], o = Object.keys(n.files).filter((l) => l.startsWith("ppt/media/"));
  for (const l of o.slice(0, 12)) {
    const c = await n.file(l).async("blob");
    (c.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|emf|wmf)$/i.test(l)) && (/\.(png|jpe?g|gif|webp)$/i.test(l) || c.type.startsWith("image/")) && a.push(URL.createObjectURL(c));
  }
  const i = [];
  for (let l = 0; l < r.length; l += 1) {
    const c = r[l], d = await n.file(c).async("string"), m = Xg(d);
    i.push({ index: l + 1, text: m, images: l === 0 ? a : [] });
  }
  return i;
}
async function Zg(e, t) {
  const n = Jg(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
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
    return { kind: "text", text: new TextDecoder().decode(o).slice(0, pa) };
  if (n === Ke.MARKDOWN) {
    const i = new TextDecoder().decode(o).slice(0, pa);
    return { kind: "markdown", html: Fg(i, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === Ke.HTML) {
    const i = new TextDecoder().decode(o).slice(0, pa), l = Ma(i, t.purify);
    return { kind: "html", srcdoc: Ko(l) };
  }
  if (n === Ke.OFFICE_WORD) {
    const i = await import("./index-aTRBWGVt.js").then((m) => m.i), c = await (i.default || i).convertToHtml({ arrayBuffer: o }), d = Ma((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: Ko(d) };
  }
  if (n === Ke.OFFICE_SHEET) {
    const i = await import("./xlsx-sGWAEn_t.js"), l = i.read(o, { type: "array", cellDates: !0 }), c = l.SheetNames || [], d = c[0], m = d ? l.Sheets[d] : null, f = m ? i.utils.sheet_to_json(m, { header: 1, defval: "" }) : [], v = jg({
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
  if (n === Ke.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await Qg(o), downloadUrl: r };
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
function ep(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function tp({ preview: e, name: t }) {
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
    /* @__PURE__ */ s("table", { children: /* @__PURE__ */ s("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ s("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((a, o) => /* @__PURE__ */ s("td", { children: ep(a) }, o)) }, r)) }) })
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
function np({ file: e }) {
  const [t, n] = S(null), [r, a] = S(null), [o, i] = S(!0);
  return W(() => {
    let l = !1;
    return i(!0), a(null), n(null), Zg(e, {
      purify: Fi,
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
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), o ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ s(tp, { preview: t, name: e.name }) : null;
}
function Go({ tabs: e, activeTabId: t, onSelectTab: n, onCloseTab: r }) {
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
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ s(np, { file: a }, a.tabId) })
  ] });
}
function ya(e, t) {
  if (!e) return t;
  const n = e.error;
  return typeof e.message == "string" && e.message || (n == null ? void 0 : n.message) || t;
}
function rp({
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
  const v = async () => {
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
  }, C = async (g) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const x = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: g.id
    });
    if ((x == null ? void 0 : x.ok) === !1) {
      d(ya(x, "Failed to remove item"));
      return;
    }
    c();
  }, _ = async () => {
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
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: () => void _(), children: "Unlink" })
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
                onClick: () => void C(g),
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
              onClick: () => void v(),
              children: r ? "Refresh" : "Create workspace"
            }
          )
        ] })
      ]
    }
  ) });
}
function Yo({
  card: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = S(null), [o, i] = S(!1), l = async (c) => {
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
    ap,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ s(
    op,
    {
      card: e,
      busy: o,
      error: r,
      onAllow: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ s(
    sp,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ s(
    ip,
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
function ap({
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
      e.mode ? ` · ${Rn(e.mode)} mode` : ""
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
function sp({
  card: e,
  busy: t,
  error: n,
  onApprove: r,
  onDecline: a
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Mode switch request", children: [
    /* @__PURE__ */ s("strong", { children: "Switch mode?" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      Rn(e.from),
      " → ",
      Rn(e.to)
    ] }),
    e.reason ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.reason }) : null,
    e.planRef ? /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
      "Plan: ",
      e.planRef
    ] }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: t, onClick: r, children: [
        "Switch to ",
        Rn(e.to)
      ] }),
      /* @__PURE__ */ u("button", { type: "button", className: "nexus-chat__btn", disabled: t, onClick: a, children: [
        "Stay in ",
        Rn(e.from)
      ] })
    ] }),
    n ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: n }) : null
  ] });
}
function op({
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
function ip({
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
const lp = [
  { id: "user", label: "Just me" },
  { id: "org", label: "My organization" },
  { id: "agent", label: "This agent" }
];
function Jo(e) {
  return {
    title: e.title || "Active plan",
    status: e.status,
    todos: e.todos
  };
}
function Xo({
  question: e,
  chat: t,
  conversationId: n,
  onAnswered: r
}) {
  const [a, o] = S([]), [i, l] = S(""), [c, d] = S(!1), [m, f] = S(null), [v, C] = S(e.rememberDecision === !0), [_, g] = S("user"), [x, p] = S(""), y = (w) => {
    o((A) => e.multiSelect ? A.includes(w) ? A.filter(($) => $ !== w) : [...A, w] : A.includes(w) ? [] : [w]);
  }, I = a.length > 0 || i.trim().length > 0, b = async () => {
    if (I) {
      d(!0), f(null);
      try {
        const w = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: i.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: v, scope: _, why: x.trim() || null } } : {}
        });
        if (w && typeof w == "object" && "ok" in w && w.ok === !1) {
          f(w.message || "Failed to send answer");
          return;
        }
        r == null || r();
      } catch (w) {
        f(w instanceof Error ? w.message : String(w));
      } finally {
        d(!1);
      }
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card nexus-ask-choice", role: "region", "aria-label": "Agent question", children: [
    /* @__PURE__ */ s("strong", { children: e.question }),
    e.summary ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.summary }) : null,
    /* @__PURE__ */ s("div", { className: "nexus-ask-choice__options", children: e.options.map((w) => /* @__PURE__ */ u("label", { className: "nexus-ask-choice__option", children: [
      /* @__PURE__ */ s(
        "input",
        {
          type: e.multiSelect ? "checkbox" : "radio",
          name: `ask-${e.questionId}`,
          checked: a.includes(w.id),
          disabled: c,
          onChange: () => y(w.id)
        }
      ),
      " ",
      w.label,
      w.recommended ? /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: " (recommended)" }) : null,
      w.description ? /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        " — ",
        w.description
      ] }) : null
    ] }, w.id)) }),
    /* @__PURE__ */ s(
      "input",
      {
        className: "nexus-ask-choice__custom",
        type: "text",
        placeholder: "Or type your own answer…",
        "aria-label": "Type your own answer",
        value: i,
        disabled: c,
        onChange: (w) => l(w.target.value)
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
            onChange: (w) => C(w.target.checked)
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
              value: _,
              disabled: c,
              onChange: (w) => g(w.target.value),
              children: lp.map((w) => /* @__PURE__ */ s("option", { value: w.id, children: w.label }, w.id))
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
            value: x,
            disabled: c,
            onChange: (w) => p(w.target.value)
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
        onClick: () => void b(),
        children: "Send"
      }
    ) }),
    m ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: m }) : null
  ] });
}
function Qo({
  plan: e
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__plan-card", role: "region", "aria-label": "Active plan", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__plan-head", children: [
      /* @__PURE__ */ s("strong", { children: e.title }),
      /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        e.status || "active",
        " · ",
        Zu(e.todos).label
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
function Zo({
  request: e,
  chat: t,
  onResolved: n
}) {
  const [r, a] = S(null), [o, i] = S(!1), l = async (c) => {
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
function ei(e) {
  var a, o;
  if (!e || typeof e != "object") return !1;
  const t = e;
  if ([t.code, t.kind, (a = t.error) == null ? void 0 : a.code, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.code)].some((i) => i === "APP_ACCESS_FORBIDDEN" || i === "APP_COMMAND_FORBIDDEN")) return !0;
  const r = [t.message, (o = t.error) == null ? void 0 : o.message, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.message)].filter(Boolean).join(" ");
  return /APP_ACCESS_FORBIDDEN|not available to app identities|OAuth2 app grant/i.test(r);
}
function ti(e) {
  const { grantId: t, decision: n, selectedScope: r = null, transport: a = "command" } = e, o = n !== "deny_once" && r ? { scope: r } : {};
  return a === "client-tool-result" ? {
    command: "anx.communicate.client-tool.result",
    payload: { result: { approved: n === "allow_once" || n === "allow_always", decision: n, grantId: t, ...o } }
  } : {
    command: "anx.security.data-access.respond",
    payload: { grantId: t, decision: n, ...o }
  };
}
function ni({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  dataAccessTransport: a = "command",
  onResponded: o,
  onSca: i
}) {
  var g;
  const [l, c] = S(null), [d, m] = S(!1), [f, v] = S(
    (g = e.scopeChoices) != null && g[0] ? `${e.scopeChoices[0].kind}:${e.scopeChoices[0].id}` : ""
  ), C = async (x, p) => {
    var w;
    const I = ti({
      grantId: e.grantId,
      decision: x,
      selectedScope: p,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const A = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: I
      });
      if (A.ok) {
        o();
        return;
      }
      c(A.message || "Failed to record decision");
      return;
    }
    const b = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: I
    }));
    if (b && b.ok === !1) {
      c(((w = b.error) == null ? void 0 : w.message) || b.message || "Failed to record decision");
      return;
    }
    o();
  }, _ = async (x) => {
    var I;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    m(!0), c(null);
    const p = (e.scopeChoices || []).find((b) => `${b.kind}:${b.id}` === f), y = p && !p.isLeaf ? { kind: p.kind, id: p.id } : null;
    try {
      if (a === "client-tool-result") {
        await C(x, y);
        return;
      }
      if (!(t != null && t.send)) {
        o();
        return;
      }
      const b = ti({
        grantId: e.grantId,
        decision: x,
        selectedScope: y,
        transport: "command"
      }), w = await t.send(b.command, b.payload);
      if ((w == null ? void 0 : w.kind) === "sca_required" || (w == null ? void 0 : w.responseCode) === 202) {
        i == null || i({
          authRequestId: w.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((w == null ? void 0 : w.ok) === !1) {
        if (ei(w)) {
          await C(x, y);
          return;
        }
        c(((I = w.error) == null ? void 0 : I.message) || w.message || "Failed to record decision");
        return;
      }
      o();
    } catch (b) {
      if (ei(b))
        try {
          await C(
            x,
            p && !p.isLeaf ? { kind: p.kind, id: p.id } : null
          );
          return;
        } catch (w) {
          c(w instanceof Error ? w.message : String(w));
          return;
        }
      c(b instanceof Error ? b.message : String(b));
    } finally {
      m(!1);
    }
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__grant-card", role: "region", "aria-label": "Data access approval", children: [
    /* @__PURE__ */ s("strong", { children: "Data access required" }),
    /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: e.message }),
    (e.scopeChoices || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__grant-scopes", children: (e.scopeChoices || []).map((x) => {
      const p = `${x.kind}:${x.id}`;
      return /* @__PURE__ */ u("label", { children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "radio",
            name: "data-access-scope",
            checked: f === p,
            onChange: () => v(p)
          }
        ),
        " ",
        x.label
      ] }, p);
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void _("allow_once"), children: "Once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void _("allow_always"), children: "Always" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void _("deny_once"), children: "Deny once" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: d, onClick: () => void _("deny_always"), children: "Never" })
    ] }),
    l ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: l }) : null
  ] });
}
function cp(e) {
  return [...e.commandNames || [], ...e.command ? [e.command] : []].filter((t, n, r) => t.trim() && r.indexOf(t) === n).slice(0, 6);
}
function ri(e) {
  return !!(e.requiredOnboardingType && !e.onboardingSatisfied);
}
async function ai(e, t, n) {
  var o, i, l, c, d, m, f;
  if (!(e != null && e.send)) return { kind: "ok" };
  const r = await e.send("anx.ai-agents.elevations.respond", {
    elevationId: t,
    decision: n
  });
  if ((r == null ? void 0 : r.kind) === "sca_required" || (r == null ? void 0 : r.responseCode) === 202)
    return { kind: "sca", authRequestId: r.authRequestId ?? null };
  if (!((r == null ? void 0 : r.ok) === !0 || (r == null ? void 0 : r.kind) === "ok" || (r == null ? void 0 : r.responseCode) === 200 || ((o = r == null ? void 0 : r.response) == null ? void 0 : o.responseCode) === 200)) {
    const v = ((i = r == null ? void 0 : r.error) == null ? void 0 : i.message) || ((c = (l = r == null ? void 0 : r.errorObjects) == null ? void 0 : l[0]) == null ? void 0 : c.message) || ((f = (m = (d = r == null ? void 0 : r.response) == null ? void 0 : d.errorObjects) == null ? void 0 : m[0]) == null ? void 0 : f.message) || (r == null ? void 0 : r.message) || "Failed to record decision";
    return n !== "deny" && /in status 'active'/.test(v) ? { kind: "ok" } : { kind: "error", message: v };
  }
  return { kind: "ok" };
}
async function si(e, t) {
  const n = String(t.callId || "").trim();
  return !(e != null && e.resumeClientTool) || !n ? { ok: !0 } : e.resumeClientTool({
    callId: n,
    conversationId: t.conversationId || void 0,
    result: { approved: t.decision !== "deny", decision: t.decision }
  });
}
function nc({
  prompts: e,
  client: t,
  chat: n,
  conversationId: r,
  onChange: a,
  onSca: o
}) {
  const [i, l] = S(null), [c, d] = S(null), [m, f] = S(!1);
  if (!e.length) return null;
  const v = e.filter((p) => p.elevationId && !ri(p)), C = async (p, y) => {
    const I = String(p.elevationId || "").trim();
    if (!I) {
      l("Missing elevationId");
      return;
    }
    d(I), l(null);
    try {
      const b = await ai(t, I, y);
      if (b.kind === "sca") {
        o == null || o({
          authRequestId: b.authRequestId,
          command: "anx.ai-agents.elevations.respond"
        });
        return;
      }
      if (b.kind === "error") {
        l(b.message);
        return;
      }
      a(e.filter((w) => w.elevationId !== I)), await si(n, {
        callId: p.callId,
        conversationId: p.conversationId ?? r,
        decision: y
      });
    } catch (b) {
      l(b instanceof Error ? b.message : String(b));
    } finally {
      d(null);
    }
  }, _ = async (p) => {
    if (!v.length) return;
    f(!0), l(null);
    const y = [...e], I = [], b = /* @__PURE__ */ new Set();
    let w;
    try {
      for (const A of v) {
        const $ = String(A.elevationId || "").trim();
        if (!$) continue;
        const j = await ai(t, $, p);
        if (j.kind === "sca") {
          o == null || o({
            authRequestId: j.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (j.kind === "error") {
          I.push(`${A.pack || $}: ${j.message}`);
          continue;
        }
        const E = y.findIndex((T) => T.elevationId === $);
        E >= 0 && y.splice(E, 1);
        const k = String(A.callId || "").trim();
        k && (b.add(k), w = w ?? A.conversationId);
      }
      a(y), I.length && l(I[0]);
      for (const A of b)
        await si(n, {
          callId: A,
          conversationId: w ?? r,
          decision: p
        });
    } catch (A) {
      l(A instanceof Error ? A.message : String(A));
    } finally {
      f(!1);
    }
  }, g = m || c != null, x = e.length > 1;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-dock", role: "region", "aria-label": "Permission elevation", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__elevation-head", children: /* @__PURE__ */ s("strong", { children: x ? `Permissions needed (${e.length})` : "Permission needed" }) }),
    x && v.length > 1 ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          disabled: g,
          onClick: () => void _("deny"),
          children: "Deny all"
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: g,
          onClick: () => void _("allow_session"),
          children: "Allow all for conversation"
        }
      )
    ] }) : null,
    /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-items", children: e.map((p) => {
      const y = String(p.elevationId || ""), I = ri(p), b = cp(p), w = c === y || m;
      return /* @__PURE__ */ u("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-item-head", children: [
          p.pack ? /* @__PURE__ */ s("span", { className: "nexus-chat__elevation-pack", children: p.pack }) : null,
          /* @__PURE__ */ s("p", { className: "nexus-chat__elevation-reason", children: p.reason || p.message || "This action needs your approval before the agent can continue." })
        ] }),
        b.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-commands", children: b.map((A) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ s("code", { children: A }) }, A)) }) : null,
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
              disabled: w,
              onClick: () => void C(p, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: w,
              onClick: () => void C(p, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: w,
              onClick: () => void C(p, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: w,
              onClick: () => void C(p, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        I ? null : /* @__PURE__ */ u("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ s("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, y || b[0] || p.pack || "elevation");
    }) }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: up(i) }) : null
  ] });
}
function Oy({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  onResponded: a,
  onSca: o
}) {
  return /* @__PURE__ */ s(
    nc,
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
function up(e) {
  return e === "COMMAND_NOT_ALLOWED" || e.includes("COMMAND_NOT_ALLOWED") ? "This app cannot record that decision yet." : /OAuth2 app grant|APP_COMMAND_FORBIDDEN/i.test(e) ? "Sign in again so this app can approve agent permissions." : e;
}
function oi({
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
function dp(e) {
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
function rc(e) {
  if (!Array.isArray(e) || !e.length) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (String(r.status || "").toLowerCase() !== "pending") continue;
    const a = dp(r);
    !(a != null && a.elevationId) || n.has(a.elevationId) || (n.add(a.elevationId), t.push(a));
  }
  return t;
}
function Fy(e) {
  return rc(e)[0] || null;
}
function ii(e, t = {}) {
  const n = Array.isArray(e) ? e : [], r = t.conversationId || null, a = t.callId || null;
  return n.map((o) => ({
    ...o,
    conversationId: o.conversationId ?? r,
    callId: o.callId ?? a
  }));
}
function hp(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  if (t.ok === !1) return [];
  const n = t.responseObject ?? t.data;
  return Array.isArray(n) ? n : [];
}
function li(e, t) {
  if (!t) return [...e];
  const n = String(t.elevationId || "").trim();
  if (!n) return [...e];
  const r = { ...t, elevationId: n }, a = e.findIndex((i) => i.elevationId === n);
  if (a < 0) return [...e, r];
  const o = [...e];
  return o[a] = { ...o[a], ...r }, o;
}
function jy(e, t) {
  const n = String(t || "").trim();
  return n ? e.filter((r) => r.elevationId !== n) : [...e];
}
function ci(e) {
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
const ui = La("nexus-chat-react");
function di(e) {
  if (!e || typeof e != "object") return [];
  const t = e, n = t.responseObject ?? t.data ?? t;
  if (Array.isArray(n)) return n;
  if (n && typeof n == "object") {
    const r = n.items || n.assets;
    if (Array.isArray(r)) return r;
  }
  return [];
}
function fp(e) {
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
function mp({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: a }) {
  var U;
  const [o, i] = S([]), [l, c] = S("me"), [d, m] = S({ v: 1 }), [f, v] = S([]), [C, _] = S(null), [g, x] = S(null), [p, y] = S(null), [I, b] = S(!1), [w, A] = S(null), $ = he(
    () => [{ kind: "me", id: "me", label: "Me" }, ...o],
    [o]
  ), j = ae(async () => {
    if (n != null && n.send)
      try {
        const M = await n.send("anx.ai-agents.virtual-employees.list", {}), F = di(M);
        i(
          F.map((V) => {
            if (!V || typeof V != "object") return null;
            const J = V, pe = String(J.id || J._id || J.virtualEmployeeId || "");
            if (!pe) return null;
            const G = String(J.displayName || J.name || pe);
            return { kind: "agent", id: pe, label: G };
          }).filter((V) => !!V)
        );
      } catch {
        i([]);
      }
  }, [n]), E = ae(async () => {
    if (n != null && n.send) {
      _(null);
      try {
        const M = await n.send("anx.inference.avatar-assets.list", {}), F = di(M).map(fp).filter((J) => !!J), V = a || null;
        v(
          F.filter(
            (J) => J.visibility === "public" && J.validationStatus === "verified" ? !0 : V != null && J.ownerId === V
          )
        );
      } catch (M) {
        _(
          M instanceof Error ? M.message : "Avatar catalog unavailable (commands may not be deployed yet)."
        ), v([]);
      }
    }
  }, [n, a]);
  if (W(() => {
    e && (j(), E());
  }, [e, j, E]), W(() => {
    const M = ui.get(l) || { v: 1 };
    m(Cr(M, { v: 1 })), x(null), y(null);
  }, [l]), !e) return null;
  const k = (M) => {
    m((F) => Cr(F, { ...M, v: 1 }));
  }, T = async () => {
    if (d.vrmUrl && String(d.vrmUrl).startsWith("blob:")) {
      x("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    if (d.gestureManifestUrl && String(d.gestureManifestUrl).startsWith("blob:")) {
      x("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    b(!0), x(null), y(null);
    const M = { ...d, v: 1 };
    ui.set(l, M);
    const F = Di(M);
    try {
      if (!(n != null && n.send)) {
        y("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const V = await n.send("anx.users.profile.update", {
          profile: F,
          ...F
        });
        if ((V == null ? void 0 : V.ok) === !1) {
          x(V.message || "Profile update failed");
          return;
        }
      } else {
        const V = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: F.presence,
          vrmUrl: F.vrmUrl,
          avatar3dUrl: F.avatar3dUrl,
          publicProfile: F
        });
        if ((V == null ? void 0 : V.ok) === !1) {
          x(V.message || "Agent update failed");
          return;
        }
      }
      y("Saved");
    } catch (V) {
      x(V instanceof Error ? V.message : String(V));
    } finally {
      b(!1);
    }
  }, P = async (M) => {
    if (!(!M || !(n != null && n.send))) {
      A(null), b(!0);
      try {
        const F = await M.arrayBuffer(), V = new Uint8Array(F);
        let J = "";
        for (let me = 0; me < V.length; me += 1) J += String.fromCharCode(V[me]);
        const pe = btoa(J), G = M.name.toLowerCase(), oe = G.endsWith(".vrma") ? "vrma" : G.endsWith(".vrm") ? "vrm" : void 0, ie = await n.send("anx.inference.avatar-assets.upload", {
          filename: M.name,
          mimeType: M.type || "application/octet-stream",
          dataBase64: pe,
          visibility: "private",
          license: "owner",
          ...oe ? { kind: oe } : {}
        });
        if ((ie == null ? void 0 : ie.ok) === !1) {
          A(ie.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const xe = ie.responseObject || ie.data, be = xe && typeof xe.id == "string" ? xe.id : null;
        if (be) {
          const me = ci({
            id: be,
            url: xe == null ? void 0 : xe.url,
            kind: (xe == null ? void 0 : xe.kind) || oe,
            validationStatus: (xe == null ? void 0 : xe.validationStatus) || "pending_admin"
          });
          me ? k(me) : A("Upload did not return a catalog URL.");
        } else
          A("Upload did not return a catalog asset id.");
        await E();
      } catch (F) {
        A(
          F instanceof Error ? F.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        b(!1);
      }
    }
  }, D = async (M, F) => {
    if (!(!(n != null && n.send) || !r)) {
      b(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: M,
          validationStatus: F
        }), await E();
      } catch (V) {
        _(V instanceof Error ? V.message : "set-validation failed");
      } finally {
        b(!1);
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
              children: $.map((M) => /* @__PURE__ */ s("option", { value: M.id, children: M.label }, M.id))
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
                const F = M.target.value || null;
                if (F != null && F.startsWith("blob:")) {
                  A("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                k({
                  vrmUrl: F,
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
                const F = M.target.value || null;
                if (F != null && F.startsWith("blob:")) {
                  A("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                k({
                  gestureManifestUrl: F,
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
              onChange: (M) => k({ defaultMood: M.target.value || null })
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
              onChange: (M) => k({ voiceId: M.target.value || null, fishVoiceId: M.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__config-field nexus-chat__config-check", children: [
          /* @__PURE__ */ s(
            "input",
            {
              type: "checkbox",
              checked: ((U = d.settings) == null ? void 0 : U.lip_sync_enabled) !== !1,
              onChange: (M) => k({ settings: { ...d.settings, lip_sync_enabled: M.target.checked } })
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
              disabled: I || !n,
              onChange: (M) => {
                var F;
                return void P(((F = M.target.files) == null ? void 0 : F[0]) || null);
              }
            }
          ),
          w ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: w }) : null,
          /* @__PURE__ */ s("ul", { className: "nexus-chat__asset-list", children: f.map((M) => {
            var F, V;
            return /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !M.url || M.url.startsWith("blob:"),
                  onClick: () => {
                    const J = ci(M);
                    J && k(J);
                  },
                  children: "Use"
                }
              ),
              ch(M) && M.url && !M.url.startsWith("blob:") ? /* @__PURE__ */ s(
                Bt,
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
                  ((F = M.details) == null ? void 0 : F.clamav) == null ? "—" : JSON.stringify(M.details.clamav)
                ] }),
                /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
                  "aiReview: ",
                  ((V = M.details) == null ? void 0 : V.aiReview) == null ? "null" : JSON.stringify(M.details.aiReview)
                ] })
              ] }),
              r ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: I,
                    onClick: () => void D(M.id, "verified"),
                    children: "Verify"
                  }
                ),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: I,
                    onClick: () => void D(M.id, "rejected"),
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
            disabled: I,
            onClick: () => void T(),
            children: "Save presence"
          }
        ) }),
        g ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: g }) : null,
        p ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: p }) : null
      ]
    }
  ) });
}
function gp({
  conversationId: e,
  title: t,
  store: n = Pt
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
const pp = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function yp(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const hi = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function bp(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function fi(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return Sl(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const ac = "anx-chat-session-list:latest-only";
function vp(e = !1) {
  try {
    const t = localStorage.getItem(ac);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function _p(e) {
  try {
    localStorage.setItem(ac, e ? "1" : "0");
  } catch {
  }
}
function mi(e) {
  const [t, n] = S("all"), [r, a] = S(""), [o, i] = S(!1), [l, c] = S(!1), [d, m] = S(() => vp(!1)), [f, v] = S({}), [C, _] = S(null), g = K(null), p = e.identities.filter((k) => !e.hiddenKeys.includes(k.key)).length > 1, y = he(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), I = (k) => {
    if (!k) return null;
    const T = e.identities.find((P) => P.orgId === k);
    return (T == null ? void 0 : T.label) || null;
  }, b = he(() => {
    const k = hi.find((T) => T.id === t);
    return k ? `Filter: ${k.label}` : "Filter";
  }, [t]), { rows: w, nestedByParent: A } = he(() => {
    const k = r.trim().toLowerCase(), { parents: T, children: P } = dm(e.rows), D = /* @__PURE__ */ new Map();
    for (const M of T) {
      const F = um(M, e.rows, {
        parentFocused: M.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      F.length && D.set(M.conversationId, F);
    }
    let U = [...T, ...P].filter((M) => nm(M, t)).filter((M) => !k || `${M.title} ${M.summary} ${M.agentName || ""}`.toLowerCase().includes(k) ? !0 : yn(M) ? !1 : (D.get(M.conversationId) || []).some(
      (V) => `${V.title} ${V.summary}`.toLowerCase().includes(k)
    )).sort((M, F) => F.updatedAt - M.updatedAt);
    return d && (U = hm(U, { isActive: (M) => M.id === e.activeRowId })), { rows: U, nestedByParent: D };
  }, [e.rows, e.activeRowId, t, r, d]), $ = () => {
    i(!1), c(!1), _(null);
  };
  W(() => {
    const k = (T) => {
      const P = g.current;
      P && T.target instanceof Node && P.contains(T.target) || ($(), v((D) => Object.values(D).some(Boolean) ? {} : D));
    };
    return document.addEventListener("pointerdown", k, !0), () => document.removeEventListener("pointerdown", k, !0);
  }, []);
  const j = () => {
    m((k) => (_p(!k), !k));
  }, E = (k, T) => {
    T.preventDefault(), T.stopPropagation(), i(!1), c(!1), _({ row: k, x: T.clientX || 0, y: T.clientY || 0 });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__inbox", ref: g, children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ u("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ s("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ s(tf, { className: "nexus-chat__session-search-icon", size: 14 }),
        /* @__PURE__ */ s(
          "input",
          {
            value: r,
            type: "search",
            onChange: (k) => a(k.target.value),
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
            title: b,
            "aria-label": b,
            "aria-haspopup": "listbox",
            "aria-expanded": o,
            onClick: (k) => {
              k.stopPropagation(), c(!1), i((T) => !T);
            },
            children: /* @__PURE__ */ s(Zh, { size: 14 })
          }
        ),
        o ? /* @__PURE__ */ s("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: hi.map((k) => /* @__PURE__ */ s(
          "li",
          {
            role: "option",
            "aria-selected": t === k.id,
            className: `nexus-chat__session-dropdown-item${t === k.id ? " is-active" : ""}`,
            onClick: (T) => {
              T.stopPropagation(), n(k.id), i(!1);
            },
            children: k.label
          },
          k.id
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
            onClick: (k) => {
              k.stopPropagation(), i(!1), c((T) => !T);
            },
            children: /* @__PURE__ */ s(ef, { size: 15 })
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
                  onClick: (k) => {
                    var T;
                    k.stopPropagation(), c(!1), (T = e.onNewConversation) == null || T.call(e, "new-agent");
                  },
                  children: "Message agent"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (k) => {
                    var T;
                    k.stopPropagation(), c(!1), (T = e.onNewConversation) == null || T.call(e, "new-dm");
                  },
                  children: "Direct message"
                }
              ),
              /* @__PURE__ */ s(
                "li",
                {
                  role: "menuitem",
                  className: "nexus-chat__session-dropdown-item",
                  onClick: (k) => {
                    var T;
                    k.stopPropagation(), c(!1), (T = e.onNewConversation) == null || T.call(e, "new-group");
                  },
                  children: "New group"
                }
              )
            ]
          }
        ) : null
      ] })
    ] }),
    e.identities.length > 1 ? /* @__PURE__ */ s("div", { className: "nexus-chat__identity-row", role: "toolbar", "aria-label": "Identities", children: e.identities.map((k) => {
      const T = e.hiddenKeys.includes(k.key), P = mm(k, e.identityStatus), D = Sl(P), U = bp(k);
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${k.orgId ? "" : " nexus-chat__identity-chip--private"}${T ? " is-hidden" : ""}${D ? " is-error" : ""}`,
          title: fi(k, T, P),
          "aria-label": fi(k, T, P),
          "aria-pressed": !T,
          onClick: (M) => {
            M.stopPropagation(), e.onToggleIdentity(k.key);
          },
          children: U ? /* @__PURE__ */ s(
            Bt,
            {
              src: U,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: cn(k.label) })
            }
          ) : /* @__PURE__ */ s("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: cn(k.label) }) })
        },
        k.key
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-quickbar", children: [
      /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: `nexus-chat__session-archive${e.archivedActive ? " is-active" : ""}`,
          onClick: (k) => {
            var T;
            k.stopPropagation(), (T = e.onOpenArchived) == null || T.call(e);
          },
          children: [
            /* @__PURE__ */ s(rf, { size: 12 }),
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
          onClick: (k) => {
            k.stopPropagation(), j();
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
      e.loading && !w.length ? [0, 1, 2, 3].map((k) => /* @__PURE__ */ s("div", { className: "nexus-chat__skeleton" }, k)) : null,
      !e.loading && !w.length ? /* @__PURE__ */ s("p", { className: "nexus-chat__empty", children: "No conversations yet. Start a chat with an agent." }) : null,
      w.map((k) => {
        var V;
        const T = Ra(k, e.highlightAgentId), P = cm(k, I(k.orgId)), D = im(k, e.activityConnectionStatus || "disconnected"), U = A.get(k.conversationId) || [], M = !!f[k.conversationId], F = U.filter((J) => J.streaming).length;
        return /* @__PURE__ */ u(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === k.id ? " is-active" : ""}${T ? " nexus-chat__session-row--highlight" : ""}${M ? " is-nest-open" : ""}`,
            "aria-current": T ? "true" : void 0,
            onClick: () => e.onOpen(k),
            onContextMenu: (J) => E(k, J),
            children: [
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
                wa(k, p) ? /* @__PURE__ */ s(
                  Bt,
                  {
                    src: wa(k, p) || "",
                    alt: ((V = k.ownerAttribution) == null ? void 0 : V.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-face", children: k.avatarUrl ? /* @__PURE__ */ s(
                    Bt,
                    {
                      src: k.avatarUrl,
                      alt: "",
                      fallback: cn(k.avatarName || k.title)
                    }
                  ) : /* @__PURE__ */ s("span", { className: "nexus-chat__session-initials", children: cn(k.avatarName || k.title) }) }),
                  /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${D}`,
                      title: lm(D),
                      "aria-hidden": "true"
                    }
                  ),
                  k.kind === "agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--ai", children: "AI" }) : k.kind === "group" || k.kind === "room" ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-overlay nexus-chat__session-overlay--group", children: "G" }) : null
                ] })
              ] }),
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-body", children: [
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-top", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-title", children: k.title }),
                  y.has(k.conversationId) ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--approval",
                      title: "Tool run awaiting approval",
                      children: "Approval"
                    }
                  ) : null,
                  k.streaming ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--streaming",
                      title: "Generating",
                      children: "…"
                    }
                  ) : null,
                  k.backgroundSubAgentCompleted && !U.length ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--done",
                      title: "Background subagent finished",
                      children: "Done"
                    }
                  ) : null,
                  k.unreadCount > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-unread", children: k.unreadCount }) : null,
                  /* @__PURE__ */ s(gp, { conversationId: k.conversationId, title: `Voice: ${k.title}` })
                ] }),
                U.length || k.activeSubAgentCount || k.summary || P ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-subtitle", children: [
                  U.length ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${F ? " is-live" : ""}${M ? " is-open" : ""}`,
                      "aria-expanded": M,
                      title: F ? `${F} running · click to ${M ? "collapse" : "expand"}` : `Subagents · click to ${M ? "collapse" : "expand"}`,
                      onClick: (J) => {
                        J.stopPropagation(), v((pe) => pe[k.conversationId] ? {} : { [k.conversationId]: !0 });
                      },
                      children: [
                        F ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: F && F === U.length ? F === 1 ? "1 subagent" : `${F} subagents` : F ? `${F}/${U.length} subagents` : U.length === 1 ? "1 subagent" : `${U.length} subagents` }),
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: M ? "▾" : "▸" })
                      ]
                    }
                  ) : k.activeSubAgentCount ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: k.activeSubAgentCount === 1 ? "1 subagent" : `${k.activeSubAgentCount} subagents` })
                  ] }) : k.summary ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-subtitle-text", children: k.summary }) : null,
                  P && !U.length && !k.activeSubAgentCount ? /* @__PURE__ */ s("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${P.tone}`, children: P.text }) : null
                ] }) : null,
                M && U.length ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest", role: "list", onClick: (J) => J.stopPropagation(), children: U.map((J) => /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${J.id === e.activeRowId ? " is-active" : ""}${J.streaming ? " is-live" : ""}`,
                    title: J.title,
                    onClick: (pe) => {
                      pe.stopPropagation(), e.onOpen(J);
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
                  "aria-label": `Actions for ${k.title}`,
                  onClick: (J) => E(k, J),
                  children: /* @__PURE__ */ s(nf, { size: 14 })
                }
              )
            ]
          },
          k.id
        );
      })
    ] }),
    C ? /* @__PURE__ */ s(
      "div",
      {
        className: "nexus-chat__session-menu-root",
        role: "presentation",
        onClick: () => _(null),
        onContextMenu: (k) => {
          k.preventDefault(), _(null);
        },
        children: /* @__PURE__ */ s(
          "ul",
          {
            className: "nexus-chat__session-context",
            role: "menu",
            style: { top: C.y, left: C.x },
            children: yp(C.row).map((k) => /* @__PURE__ */ s(
              "li",
              {
                role: "menuitem",
                onClick: (T) => {
                  var P;
                  T.stopPropagation(), _(null), (P = e.onRowAction) == null || P.call(e, k, C.row);
                },
                children: pp[k]
              },
              k
            ))
          }
        )
      }
    ) : null
  ] });
}
function gi(e) {
  return !e || e.type !== "agent" ? !1 : !!(e.scope === "org" || e.orgId);
}
function xp(e, t) {
  const n = Array.isArray(e) ? e.filter(Boolean) : [];
  return t === "agent" ? n.filter((r) => r.type === "agent" || r.type === "asset_agent") : n.filter((r) => r.type === "user");
}
function pi(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => String(r.name || "").toLowerCase().includes(n)) : e;
}
function yi(e) {
  return e.filter((t) => t.contacts.length);
}
function Ip(e, t, n = "general") {
  if (t !== "agent")
    return [{ id: "people", label: null, contacts: e }];
  const r = e.filter((d) => d.type === "agent"), a = e.filter((d) => d.type === "asset_agent"), o = r.filter((d) => !gi(d)), i = r.filter((d) => gi(d)), l = a.filter((d) => d.relation !== "operator"), c = a.filter((d) => d.relation === "operator");
  return yi(n === "assets" ? [
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ] : [
    { id: "own_agents", label: "Own agents", contacts: o },
    { id: "org_agents", label: "Org agents", contacts: i },
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ]);
}
function Cp(e) {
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
function kp(e) {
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
function Np(e) {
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
      for (const c of kp(l))
        n.has(c) || n.set(c, l);
  const r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const l of e.installs) {
    if ((l == null ? void 0 : l.enabled) === !1) continue;
    const c = un(l == null ? void 0 : l.oauthClientId);
    if (!c) continue;
    const d = l.target && typeof l.target == "object" ? l.target : {}, m = un(d.veId);
    if (!m) continue;
    const f = n.get(m);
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
function wp(e) {
  return e.filter((t) => t.agents.length > 0).map((t) => ({ id: `app:${t.clientId}`, label: t.label, contacts: t.agents }));
}
function bi(e, t = Date.now()) {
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
function vi(e) {
  return e === "agent" ? "Message agent" : "Direct message";
}
function _i(e, t) {
  return e !== "agent" ? "Search people…" : t === "assets" ? "Search assets…" : t === "apps" ? "Search app agents…" : "Search agents and assets…";
}
function Sp(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : t === "apps" ? "No app agents found" : "No agents found";
}
function Ap(e) {
  return String(e.id || "").trim();
}
function xi(e) {
  const [t, n] = S(""), [r, a] = S(""), [o, i] = S("general"), [l, c] = S(!1);
  W(() => {
    e.open && (n(""), a(""), i("general"), c(!1));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const _ = (g) => {
      g.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", _), () => document.removeEventListener("keydown", _);
  }, [e.open, e.onClose]);
  const d = he(() => {
    if (e.mode === "agent" && o === "apps")
      return wp(e.apps || []).map((g) => ({
        ...g,
        contacts: pi(g.contacts, t)
      }));
    const _ = pi(
      Cp(xp(e.contacts, e.mode)),
      t
    );
    return Ip(_, e.mode, o);
  }, [e.contacts, e.mode, e.apps, o, t]), m = he(
    () => d.reduce((_, g) => _ + g.contacts.length, 0),
    [d]
  ), f = he(
    () => new Set((e.resumableContactIds || []).map((_) => String(_ || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  if (!e.open) return null;
  const v = e.mode === "agent", C = (_) => e.onSelect({
    contact: _,
    name: r.trim(),
    forceNew: v ? !0 : l
  });
  return /* @__PURE__ */ u("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": vi(e.mode), children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__picker-backdrop", onClick: e.onClose }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ u("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ s("strong", { children: vi(e.mode) }),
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
              onChange: (_) => a(_.target.value)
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
              onChange: (_) => c(_.target.checked)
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
            placeholder: _i(e.mode, o),
            "aria-label": _i(e.mode, o),
            onChange: (_) => n(_.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          d.map((_) => /* @__PURE__ */ u("li", { className: "nexus-chat__picker-group", children: [
            _.label ? /* @__PURE__ */ s("div", { className: "nexus-chat__picker-group-label", children: _.label }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__picker-group-list", children: _.contacts.map((g) => {
              var y;
              const x = Ap(g), p = v ? (y = e.lastByContactId) == null ? void 0 : y[x] : void 0;
              return /* @__PURE__ */ u("li", { className: "nexus-chat__picker-item", children: [
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": "false",
                    className: "nexus-chat__picker-row",
                    disabled: e.saving,
                    onClick: () => C(g),
                    children: [
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-avatar", children: g.avatarUrl ? /* @__PURE__ */ s(
                        Bt,
                        {
                          src: g.avatarUrl,
                          alt: "",
                          fallback: cn(g.name)
                        }
                      ) : cn(g.name) }),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-name", children: g.name }),
                      e.mode === "dm" && f.has(x) ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
                      g.type === "asset_agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Asset" }) : null
                    ]
                  }
                ),
                v ? /* @__PURE__ */ u("div", { className: "nexus-chat__picker-row-actions", children: [
                  p && e.onOpenLast ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: "nexus-chat__picker-row-action",
                      disabled: e.saving,
                      title: `Open the last conversation (${bi(p.updatedAt)})`,
                      onClick: () => {
                        var I;
                        return (I = e.onOpenLast) == null ? void 0 : I.call(e, g);
                      },
                      children: [
                        "Open last · ",
                        bi(p.updatedAt)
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
                      onClick: () => C(g),
                      children: "New Chat"
                    }
                  )
                ] }) : null
              ] }, g.id);
            }) })
          ] }, _.id)),
          m ? null : /* @__PURE__ */ s("li", { className: "nexus-chat__picker-empty", children: Sp(e.mode, o) })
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
async function Tp(e, t) {
  const n = (i, l) => e.send(i, l).catch(() => null), [r, a, o] = await Promise.all([
    n("anx.oauth2.grants.list", { limit: 100 }),
    n("anx.oauth2.org.grants.list", { limit: 100 }),
    n("anx.ai-agents.app-installs.list", {})
  ]);
  return Np({
    grants: [...ba(r, ["items", "grants"]), ...ba(a, ["items", "grants"])],
    installs: ba(o, ["installs"]),
    contacts: t
  });
}
function Xa(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function Mp(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: Xa(t, n) };
  }).filter((t) => t.id);
}
function Ep(e) {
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
function Rp(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: Xa(t, t.id) })).filter((t) => t.id);
}
const Mr = 30 * 24 * 3600, Pp = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(Mr), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function Lp(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : Mr;
}
function Up(e) {
  const [t, n] = S(""), [r, a] = S([]), [o, i] = S([]), [l, c] = S([]), [d, m] = S(String(Mr));
  W(() => {
    e.open && (n(""), a([]), i([]), c([]), m(String(Mr)));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const p = (y) => {
      y.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", p), () => document.removeEventListener("keydown", p);
  }, [e.open, e.onCancel]);
  const f = he(() => Mp(e.contacts), [e.contacts]), v = he(() => Ep(e.contacts), [e.contacts]), C = he(() => Rp(e.contacts), [e.contacts]), _ = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const g = (p, y, I) => {
    y(p.includes(I) ? p.filter((b) => b !== I) : [...p, I]);
  }, x = () => {
    if (!_) return;
    const p = [
      ...r.map((I) => f.find((b) => b.key === I)).filter((I) => !!I).map((I) => ({ type: "agent", id: I.id, displayName: I.label })),
      ...o.map((I) => v.find((b) => b.key === I)).filter((I) => !!I).map((I) => ({
        type: "asset_agent",
        id: I.id,
        assetAgentKey: I.assetAgentKey,
        displayName: I.label
      }))
    ], y = l.map((I) => C.find((b) => b.key === I)).filter((I) => !!I).map((I) => ({ type: "user", id: I.id, displayName: I.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: p,
      participants: y,
      messageTtlSeconds: Lp(d),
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
      ] }) : /* @__PURE__ */ u(wt, { children: [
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
                p.key === "Enter" && (p.preventDefault(), x());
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
        v.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "Asset agents" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: v.map((p) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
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
        C.length ? /* @__PURE__ */ u("fieldset", { className: "nexus-chat__picker-fieldset", children: [
          /* @__PURE__ */ s("legend", { children: "People" }),
          /* @__PURE__ */ s("div", { className: "nexus-chat__picker-checklist", children: C.map((p) => /* @__PURE__ */ u("label", { className: "nexus-chat__picker-check", children: [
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
          /* @__PURE__ */ s("select", { value: d, onChange: (p) => m(p.target.value), children: Pp.map((p) => /* @__PURE__ */ s("option", { value: p.value, children: p.label }, p.value)) })
        ] }),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("div", { className: "nexus-chat__picker-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: e.saving, onClick: e.onCancel, children: "Cancel" }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: !_,
              onClick: x,
              children: e.saving ? "Creating…" : "Create"
            }
          )
        ] })
      ] }) })
    ] })
  ] });
}
async function $p(e, t, n) {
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
  const { conversationId: r } = await Vt(e, t.id, t, { forceNew: !0 });
  return { conversationId: r, roomId: null };
}
const sc = 25;
async function Bp(e, t) {
  const n = String(t.id || "").trim();
  if (!n) return null;
  let r;
  try {
    r = await e.listRooms();
  } catch {
    return null;
  }
  const a = String(t.name || "").trim().toLowerCase(), o = r.filter((i) => String(i.type || "") === "dm").filter((i) => a ? (Array.isArray(i.participantNames) ? i.participantNames : []).some((c) => String(c || "").trim().toLowerCase() === a) : !0).slice(0, sc);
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
async function Dp(e) {
  let t;
  try {
    t = await e.listRooms();
  } catch {
    return [];
  }
  const n = t.filter((a) => String(a.type || "") === "dm").slice(0, sc), r = /* @__PURE__ */ new Set();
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
async function Op(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const o = await Bp(e, t);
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
async function Fp(e, t) {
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
const jp = 0.125, qp = -2, Hp = 3, oc = "anx-chat-text-scale-delta";
function hn(e) {
  return Number.isFinite(e) ? Math.max(qp, Math.min(Hp, Math.round(e))) : 0;
}
function Wp(e) {
  return 1 + hn(e) * jp;
}
function zp(e, t = "14px") {
  const n = hn(e);
  return n === 0 ? null : `calc(${t} * ${Wp(n)})`;
}
function Vp(e = 0) {
  try {
    const t = localStorage.getItem(oc);
    return t == null ? hn(e) : hn(Number(t));
  } catch {
    return hn(e);
  }
}
function Kp(e) {
  try {
    localStorage.setItem(oc, String(hn(e)));
  } catch {
  }
}
function Gp(e, t) {
  if (!e) return;
  const n = zp(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function Yp(e) {
  var l, c;
  const t = !!((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) != null && c.trim()), n = ed({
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
    highlightAgentId: td(e.highlightAgentId)
  };
}
function Ii({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const a = nd({ runs: e, ledger: t });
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
function Ci({
  className: e,
  compact: t,
  ...n
}) {
  const r = Oi(n);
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
function Jp(e) {
  var r, a, o;
  const t = (a = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && a.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? sd(t, e.contactName) : ((o = e.contactName) == null ? void 0 : o.trim()) || "Nexus Chat",
    avatarUrl: ad((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: rd({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function Xp(e) {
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
const ki = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], Qp = {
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
function Zp(e) {
  const t = Qp[e];
  return t || e.replace(/_/g, " ").replace(/\b\w/g, (n) => n.toUpperCase());
}
function Ni(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? null : e;
}
function wi(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function ic(e) {
  const t = Ni(e.snapshot), r = (Array.isArray(t == null ? void 0 : t.categories) ? t.categories : []).map((m) => Ni(m)).filter((m) => !!m).map((m) => ({
    category: String(m.category || "other"),
    tokens: wi(m.tokens) ?? 0,
    pct: wi(m.pct) ?? 0
  })).filter((m) => m.tokens > 0 || m.pct > 0);
  let a = 25;
  const o = r.map((m, f) => {
    const v = Math.max(0, Math.min(100, Math.round(m.pct))), C = {
      category: m.category,
      label: Zp(m.category),
      pct: v,
      color: ki[f % ki.length] || "#aaaaaa",
      offset: a
    };
    return a -= v, C;
  }), i = od({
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
function ey({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, a] = S(!1), [o, i] = S(!1), [l, c] = S(null), d = e == null ? void 0 : e.usage, m = n ?? (e == null ? void 0 : e.conversationId) ?? null, f = !!(m && !(e != null && e.roomId) && (t != null && t.compactConversation)), v = ic({
    snapshot: d == null ? void 0 : d.contextSnapshot,
    tokensUsed: d == null ? void 0 : d.tokensUsed,
    maxContextTokens: d == null ? void 0 : d.maxContextTokens
  }), C = Ua(d), _ = () => {
    !m || !t || (i(!0), c(null), t.compactConversation({ conversationId: m }).catch((g) => c(g instanceof Error ? g.message : "Compact failed")).finally(() => i(!1)));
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
        onClick: (g) => g.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => a(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Ea, { model: v }),
          v.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: v.slices.map((g) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: g.color } }),
              g.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              g.pct,
              "%"
            ] })
          ] }, g.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: v.tokenLabel }),
          C.hasAny ? /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(dn, { usage: d }) }) : null,
          f ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: o,
              onClick: _,
              children: o ? "Compacting…" : "Compact"
            }
          ) }) : null,
          l ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: l }) : null
        ]
      }
    ) }) : null
  ] });
}
function lc({
  levels: e,
  value: t,
  onChange: n
}) {
  if (e && !e.length) return null;
  const r = rl(e), a = al(t, e), o = Math.max(0, r.indexOf(a));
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
const Si = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function va(e) {
  const t = e.trim();
  if (!t || Si.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || Si.test(r) ? null : r;
}
function ty(e) {
  const t = va(e.label || "");
  if (t) return t;
  const n = va(e.externalModelId || "");
  return n || va(e.id || "");
}
function ny(e) {
  const t = Dr(Or(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function ry(e) {
  if (!e) return null;
  const t = {
    name: ty(e),
    author: ny(e),
    price: Ya(e),
    intel: Ja(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function ay(e, t, n) {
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
function sy(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function oy(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function iy({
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
  modelsError: v = null,
  chat: C = null,
  conversationId: _ = null
}) {
  const [g, x] = S(!1), [p, y] = S(!1), [I, b] = S(null), w = e == null ? void 0 : e.usage, A = _ ?? (e == null ? void 0 : e.conversationId) ?? null, $ = !!(A && !(e != null && e.roomId) && (C != null && C.compactConversation)), j = () => {
    !A || !C || (y(!0), b(null), C.compactConversation({ conversationId: A }).catch((U) => b(U instanceof Error ? U.message : "Compact failed")).finally(() => y(!1)));
  }, E = ic({
    snapshot: w == null ? void 0 : w.contextSnapshot,
    tokensUsed: w == null ? void 0 : w.tokensUsed,
    maxContextTokens: w == null ? void 0 : w.maxContextTokens
  }), k = t.length ? ry(f ?? null) : null, T = oy(E), P = Ua(w), D = sy({
    modelsError: v,
    modelCount: t.length,
    loading: n
  });
  return m === "advanced" ? /* @__PURE__ */ u("details", { className: "nexus-chat__advanced", open: void 0, children: [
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
        lc,
        {
          levels: o,
          value: i,
          onChange: l
        }
      ),
      D ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: v ? "alert" : void 0, children: D }) : null,
      k ? /* @__PURE__ */ u("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        k.name ? /* @__PURE__ */ s("strong", { children: k.name }) : null,
        k.author ? /* @__PURE__ */ s("span", { children: k.author }) : null,
        k.price ? /* @__PURE__ */ s("span", { title: "Catalog price", children: k.price }) : null,
        k.intel ? /* @__PURE__ */ s("span", { title: "Intelligence score", children: k.intel }) : null
      ] }) : null,
      T ? /* @__PURE__ */ u("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ s(Ea, { model: E }),
        E.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: E.slices.map((U) => /* @__PURE__ */ u("li", { children: [
          /* @__PURE__ */ u("span", { children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: U.color } }),
            U.label
          ] }),
          /* @__PURE__ */ u("span", { children: [
            U.pct,
            "%"
          ] })
        ] }, U.category)) }) : E.tokenLabel && E.tokenLabel !== "—" ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: E.tokenLabel }) : null
      ] }) : null,
      P.hasAny ? /* @__PURE__ */ s("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ s(dn, { usage: w }) }) : null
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
        onClick: () => x(!0),
        children: /* @__PURE__ */ s(dn, { usage: w, compact: !0 })
      }
    ),
    g ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => x(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (U) => U.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => x(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Ea, { model: E }),
          E.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: E.slices.map((U) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: U.color } }),
              U.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              U.pct,
              "%"
            ] })
          ] }, U.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: E.tokenLabel }),
          /* @__PURE__ */ s(dn, { usage: w }),
          $ ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: p,
              onClick: j,
              children: p ? "Compacting…" : "Compact"
            }
          ) }) : null,
          I ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: I }) : null
        ]
      }
    ) }) : null
  ] });
}
function ly(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function cy(e) {
  var l, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((d) => d.token && !t.has(d.key)), r = ((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) == null ? void 0 : c.trim()) || "", a = e.status || "active", o = [], i = [];
  return await Promise.all(
    n.map(async (d) => {
      try {
        const m = ly(
          await e.send(d, "anx.communicate.conversations.list", { limit: 50, status: a })
        ), f = em(m, ["conversations", "items", "rows"]);
        for (const v of f) {
          if (!v || typeof v != "object") continue;
          const C = wl(v, {
            key: d.key,
            label: d.label,
            logo: fm(d),
            orgId: d.orgId
          });
          C && (r && !Al([C], r).length || i.push(C));
        }
      } catch (m) {
        o.push(`${d.label}: ${m instanceof Error ? m.message : "Could not load conversations"}`);
      }
    })
  ), { rows: Ml(i), errors: o };
}
function uy(e) {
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
function dy(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  return t.data && typeof t.data == "object" ? t.data : t.responseObject && typeof t.responseObject == "object" ? t.responseObject : t;
}
function Ai(e) {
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
function hy(e) {
  return Array.isArray(e.messages) ? e.messages : Array.isArray(e.turns) ? e.turns : [];
}
async function Ti(e) {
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
    return t.rehydrateTurns(Ai(a), { conversationId: r, detachStream: !0 }), { turnCount: a.length, via: "list" };
  if (n && e.expectsContent)
    try {
      const o = await n.send("anx.communicate.conversations.get", { conversationId: r });
      if (!(o && typeof o == "object" && "ok" in o && o.ok === !1)) {
        const l = hy(dy(o));
        if (l.length)
          return t.rehydrateTurns(Ai(l), { conversationId: r, detachStream: !0 }), { turnCount: l.length, via: "get" };
      }
    } catch {
    }
  return t.rehydrateTurns([], { conversationId: r, detachStream: !0 }), { turnCount: 0, via: "none" };
}
function Mi(e) {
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
const fy = [];
function my({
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
  onHomeOpenUrl: m,
  onHomeOpenWidget: f,
  onHomeActionPerformed: v,
  openFileRequest: C,
  onHomeInstallApp: _,
  onHomeGrant: g,
  features: x,
  collapsed: p,
  className: y,
  layout: I = "app",
  onPostToHost: b,
  onInboxEvent: w,
  locale: A,
  isAdmin: $,
  currentUserId: j,
  identities: E = fy,
  agentTarget: k = null,
  lockedAgent: T = null,
  highlightAgentId: P = null,
  conversationList: D,
  pageContext: U = null,
  tools: M,
  clientTools: F = null,
  pageTools: V = null,
  dataAccessTransport: J = "command",
  openQuestion: pe = null,
  activePlan: G = null,
  onQuestionAnswered: oe,
  voiceInterruptPolicy: ie = "skip_current",
  voiceIdleTimeoutMs: xe,
  speakFallback: be = null,
  chunkingConfig: me = null,
  onError: te,
  displayName: nt,
  avatarUrl: lt,
  fallbackTransport: Q = null,
  nexusUnavailable: ve = !1,
  nexusLogin: z = null,
  modelPickerFilter: ue,
  permissionSummary: fe = null,
  workingOnLedger: ce,
  onChatReady: De,
  grantUrl: We,
  onOpenVoiceSettings: Ee,
  voiceCostMinor: vt = null,
  voiceCostCurrency: ht = null
}) {
  var qs, Hs, Ws, zs, Vs, Ks, Gs, Ys, Js, Xs, Qs, Zs, eo;
  const Oe = K(null), St = K(te), Dt = K(() => {
  });
  St.current = te;
  const At = K(De);
  At.current = De;
  const Ge = K(null), Tt = K(""), Re = he(
    () => Fd(x),
    [
      x == null ? void 0 : x.contacts,
      x == null ? void 0 : x.groups,
      x == null ? void 0 : x.aiGroups,
      x == null ? void 0 : x.userDatabases,
      x == null ? void 0 : x.modelPicker,
      x == null ? void 0 : x.modelPricing,
      x == null ? void 0 : x.publicEdgeBadges,
      x == null ? void 0 : x.agentContextDetails,
      x == null ? void 0 : x.agentApprovals,
      x == null ? void 0 : x.encryptionModes,
      x == null ? void 0 : x.spendLimits,
      x == null ? void 0 : x.calls,
      x == null ? void 0 : x.adminPanels
    ]
  ), It = K(Q);
  It.current = Q;
  const Ye = K(M);
  Ye.current = M;
  const Se = K(F);
  Se.current = F;
  const Ot = K(V);
  Ot.current = V;
  const Gt = K(ue);
  Gt.current = ue;
  const Pe = he(() => {
    const h = T ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!h) return null;
    const N = lt !== void 0 ? lt || void 0 : h.avatarUrl;
    return id({
      ...h,
      displayName: nt || h.displayName,
      avatarUrl: N
    });
  }, [
    T == null ? void 0 : T.virtualEmployeeId,
    T == null ? void 0 : T.displayName,
    T == null ? void 0 : T.avatarUrl,
    (qs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : qs.virtualEmployeeId,
    (Hs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Hs.displayName,
    (Ws = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Ws.avatarUrl,
    e,
    nt,
    lt
  ]), ye = he(
    () => Yp({
      contacts: Re.contacts,
      groups: Re.groups,
      lockedAgent: Pe,
      conversationList: D,
      highlightAgentId: P
    }),
    [Re.contacts, Re.groups, Pe, D, P]
  ), rt = K({}), Mt = K({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), q = he(() => {
    var R, X;
    if (e) return e;
    const h = n || (t == null ? void 0 : t.client);
    if (!h)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const N = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (B) => {
        var Z, se, Ce, Le;
        (se = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onScaRequired) == null || se.call(Z, B), (Le = (Ce = rt.current).onScaRequired) == null || Le.call(Ce, B);
      },
      onDataAccessApproval: (B) => {
        var Z, se, Ce, Le;
        (se = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onDataAccessApproval) == null || se.call(Z, B), (Le = (Ce = rt.current).onDataAccessApproval) == null || Le.call(Ce, B);
      },
      onPermissionElevationRequired: (B) => {
        var Z, se, Ce, Le;
        (se = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onPermissionElevationRequired) == null || se.call(Z, B), (Le = (Ce = rt.current).onPermissionElevationRequired) == null || Le.call(Ce, B);
      },
      onClientToolRequest: async (B) => {
        var Z, se, Ce, Le;
        await ((se = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onClientToolRequest) == null ? void 0 : se.call(Z, B)), await ((Le = (Ce = rt.current).onClientToolRequest) == null ? void 0 : Le.call(Ce, B));
      },
      onPendingPause: (B) => {
        var Z, se, Ce, Le;
        (se = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onPendingPause) == null || se.call(Z, B), (Le = (Ce = rt.current).onPendingPause) == null || Le.call(Ce, B);
      },
      onModeChanged: (B) => {
        var Z, se, Ce, Le;
        (se = (Z = t == null ? void 0 : t.hooks) == null ? void 0 : Z.onModeChanged) == null || se.call(Z, B), (Le = (Ce = rt.current).onModeChanged) == null || Le.call(Ce, B);
      },
      onError: (B) => {
        var Le, ln, hr;
        (ln = (Le = t == null ? void 0 : t.hooks) == null ? void 0 : Le.onError) == null || ln.call(Le, B);
        const Z = Xp(B), se = Mt.current, Ce = bd({
          current: se.sessionError,
          message: Z.message,
          code: Z.code,
          presence: se.presence,
          nexusReplyDelivered: se.nexusReplyDelivered
        });
        se.sessionError = Ce, Dt.current(Ce), (hr = St.current) == null || hr.call(St, Z);
      }
    };
    return ld({
      ...t,
      client: h,
      hooks: N,
      features: { ...t == null ? void 0 : t.features, ...jd(Re) },
      lockedAgent: Pe ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: Q,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (R = Ye.current) != null && R.length ? Ye.current : t == null ? void 0 : t.tools,
      clientTools: (X = Se.current) != null && X.length ? Se.current : t == null ? void 0 : t.clientTools,
      pageTools: Ot.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, Re, Pe, Q]);
  W(() => {
    q.setHostPageContext(U ?? null);
  }, [q, U]), W(() => {
    var h;
    (h = At.current) == null || h.call(At, q);
  }, [q]), W(() => {
    ih(q, Ot.current ?? null);
  }, [q, V]), W(() => {
    sh(q, Ye.current);
  }, [q, M]), W(() => {
    oh(q, Se.current);
  }, [q, F]);
  const ne = n || (t == null ? void 0 : t.client), ke = K(q);
  ke.current = q;
  const $e = K(ne);
  $e.current = ne;
  const ft = K(null), [Je, mt] = S(cd());
  W(() => {
    if (!ne || !k) return;
    let h = !1;
    return ud(ne).resolve(k).then((R) => {
      h || mt((X) => dd(X, R.data));
    }).catch((R) => {
      const X = R && typeof R == "object" && "code" in R ? String(R.code) : "", B = R && typeof R == "object" && "httpStatus" in R ? Number(R.httpStatus) : void 0, Z = R && typeof R == "object" && "switchOffer" in R ? R.switchOffer : null;
      h || mt((se) => hd(se, { httpStatus: B, code: X, switchOffer: Z }));
    }), () => {
      h = !0;
    };
  }, [ne, k]);
  const { state: de, panel: H } = Hd(q), _t = de.pendingPause ?? null, [ct, Ct] = S("none"), [kt, Et] = S(!1), [L, Y] = S(!1), [ee, ge] = S(!1), [Ne, Ue] = S(!1), [at, je] = S(!1), [st, Fe] = S(null), [qe, He] = S(null), [Bn, Dn] = S([]), [nn, bn] = S([]), [rn, vn] = S(null), [_n, an] = S("chat"), [xn, On] = S(!1), [O, re] = S(A || "en"), [_e, Te] = S(r), [ut, gt] = S([]), [Qe, Xe] = S(null), [Fn, In] = S([]), [Qa, jn] = S(!1), [qn, Za] = S([]), [sn, Cn] = S(null), [ze, es] = S(null), [kn, ts] = S(!1), [Hn, uc] = S(() => Vp(0)), [Ft, Fr] = S("background"), [dc, ns] = S(!1), [Ve, jr] = S([]), rs = K([]);
  rs.current = Ve;
  const [qr, Wn] = S(null), [hc, Hr] = S(null), [fc, zn] = S([]), [Nn, Wr] = S(!1), [ot, jt] = S(null);
  W(() => {
    if (!ot || Ve.some((N) => N.id === ot)) return;
    const h = Ve.find((N) => N.modelRef === ot);
    h && jt(h.id);
  }, [Ve, ot]);
  const [as, Vn] = S("xhigh"), [ss, os] = S([]), [is, Kn] = S(null), [mc, Gn] = S(null), [gc, ls] = S(!1), [pc, Yn] = S(null), [yc, zr] = S(!1), [bc, cs] = S(!1), [Jn, Vr] = S(!1), [wn, on] = S(!1), [Rt, us] = S(null), [ds, vc] = S(!0), [Xn, Qn] = S(null), [Zn, er] = S(null), [hs, Sn] = S([]), [fs, _c] = S(
    null
  ), [An, ms] = S(null);
  Dt.current = ms;
  const gs = ae((h) => {
    if (Ge.current = h, !h || !Tt.current) return;
    const N = Tt.current;
    Tt.current = "", h(N);
  }, []), ps = ae((h) => {
    const N = Ge.current;
    if (N) {
      N(h);
      return;
    }
    Tt.current = Ki(Tt.current, h);
  }, []), Yt = (H == null ? void 0 : H.contactId) || de.selectedAgentId, Jt = he(() => {
    const h = Tl(Fn, de.contacts);
    return ye.conversationList !== "drawer" || !Pe ? h : Al(h, Pe.virtualEmployeeId);
  }, [Fn, de.contacts, ye.conversationList, Pe]), Be = Jt.find((h) => h.id === sn) || null, ys = he(() => {
    var B;
    const h = /* @__PURE__ */ new Set(), N = (B = H == null ? void 0 : H.turns) != null && B.length ? H.turns : de.turns;
    for (const Z of N)
      for (const se of Z.toolEvents || [])
        if (se.status === "needs_approval") {
          const Ce = String(Z.conversationId || "");
          Ce && h.add(Ce);
        }
    const R = (H == null ? void 0 : H.conversationId) || de.conversationId || "";
    return h.size || !R ? Array.from(h) : N.some(
      (Z) => (Z.toolEvents || []).some((se) => se.status === "needs_approval")
    ) ? [R] : [];
  }, [H == null ? void 0 : H.turns, H == null ? void 0 : H.conversationId, de.turns, de.conversationId]), tr = En(de.contacts, Yt || (Be == null ? void 0 : Be.contactId) || "") || null, Ae = tr || (Be ? {
    id: Be.contactId || Be.conversationId,
    name: Be.title,
    type: Be.kind === "agent" ? "agent" : Be.kind === "human" ? "user" : "group",
    avatarUrl: Be.avatarUrl,
    agentId: Be.kind === "agent" ? Be.contactId : null
  } : null), bs = En(de.contacts, rn || "") || null, le = (H == null ? void 0 : H.conversationId) || de.conversationId, Kr = Re.homeDashboard !== !1 && I !== "column", xc = Kr && !p && (kt || !le && !ze), Gr = K(null), Ic = he(() => c || (t != null && t.cacheAdapter ? uo(t.cacheAdapter) : (Gr.current || (Gr.current = uo(new fd())), Gr.current)), [c, t == null ? void 0 : t.cacheAdapter]), dt = he(() => E.find((h) => h.key === (Be == null ? void 0 : Be.identityKey)) || E.find((h) => h.token) || null, [E, Be == null ? void 0 : Be.identityKey]), Xt = he(
    () => {
      const h = (dt == null ? void 0 : dt.userId) || j || void 0, N = (dt == null ? void 0 : dt.orgId) || void 0;
      return {
        key: `${h || "anon"}:${N || "personal"}`,
        userId: h,
        orgId: N,
        locale: O
      };
    },
    [dt, j, O]
  ), Cc = he(() => {
    const h = E.filter((N) => !!N.token).map((N) => ({
      key: N.key,
      label: N.label,
      userId: N.userId,
      orgId: N.orgId ?? void 0,
      role: N.role ?? void 0,
      kind: N.orgId ? "org" : "private"
    }));
    return h.length ? h : [
      {
        key: Xt.key,
        label: Xt.orgId ? "Organisation" : "Private",
        userId: Xt.userId,
        orgId: Xt.orgId,
        kind: Xt.orgId ? "org" : "private"
      }
    ];
  }, [E, Xt]), kc = ae(
    async (h, N, R) => {
      const X = ne;
      if (!X) throw new Error("The chat client is not connected");
      const B = E.find((Z) => Z.key === h);
      return B && X.updateAuth && X.updateAuth({
        identity: {
          token: B.token,
          userId: B.userId,
          orgId: B.orgId,
          role: B.role,
          deviceId: B.deviceId
        }
      }), X.send(N, R);
    },
    [ne, E]
  ), Nc = he(() => {
    const h = ne;
    return {
      async send(N, R, X) {
        if (!h) throw new Error("The chat client is not connected");
        return dt && h.updateAuth && h.updateAuth({
          identity: {
            token: dt.token,
            userId: dt.userId,
            orgId: dt.orgId,
            role: dt.role,
            deviceId: dt.deviceId
          }
        }), h.send(N, R, X);
      }
    };
  }, [ne, dt]), vs = (((zs = H == null ? void 0 : H.usage) == null ? void 0 : zs.displayCostMinor) ?? ((Vs = H == null ? void 0 : H.usage) == null ? void 0 : Vs.costCents) ?? 0) + (vt ?? 0), _s = vs > 0 ? $l(
    vs,
    ((Ks = H == null ? void 0 : H.usage) == null ? void 0 : Ks.displayCurrency) ?? ht ?? null
  ) : null, nr = Er(le), rr = nr.autoVoice, xs = he(() => {
    const h = le || "", N = h && Jt.find((R) => R.conversationId === h) || (Be && (!h || Be.conversationId === h) ? Be : null);
    return N != null && N.ownerAttribution ? wa(N, !1) : null;
  }, [Be, le, Jt]), xt = de.history, Is = ae(() => {
    q.loadOlderHistory({ conversationId: le || void 0 });
  }, [q, le]), Tn = he(() => {
    if (!ze) return null;
    const h = !!ze.contactId;
    return {
      id: ze.contactId || ze.conversationId || "",
      name: ze.title,
      type: ze.roomId ? "group" : h ? "agent" : "user",
      avatarUrl: ze.avatarUrl,
      agentId: null
    };
  }, [ze]), Yr = he(() => {
    if (!ze) return !1;
    const h = (H == null ? void 0 : H.conversationId) || de.conversationId || "", N = (H == null ? void 0 : H.roomId) || "";
    return !h && !N ? !1 : !!(ze.conversationId && ze.conversationId === h || ze.roomId && ze.roomId === N);
  }, [H == null ? void 0 : H.conversationId, H == null ? void 0 : H.roomId, ze, de.conversationId]), Qt = Yr ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...Tn, avatarUrl: (Tn == null ? void 0 : Tn.avatarUrl) || (Ae == null ? void 0 : Ae.avatarUrl) || null }
  ) : Ae || Tn;
  W(() => {
    if (!ze) return;
    const h = (H == null ? void 0 : H.conversationId) || de.conversationId || "", N = (H == null ? void 0 : H.roomId) || "";
    !h && !N || Yr || ze.roomId && !h || ze.conversationId && !N || es(null);
  }, [H == null ? void 0 : H.conversationId, H == null ? void 0 : H.roomId, Yr, ze, de.conversationId]);
  const Cs = he(() => {
    var h;
    return sn || (le ? ((h = Jt.find((N) => N.conversationId === le)) == null ? void 0 : h.id) ?? null : null);
  }, [sn, le, Jt]), Ze = Jp({
    lockedAgent: Pe,
    contactName: nt || (Qt == null ? void 0 : Qt.name),
    contactSelected: !!Qt,
    serverAvatarUrl: Qt == null ? void 0 : Qt.avatarUrl,
    hostAvatarUrl: lt,
    fallback: ve
  }), qt = he(() => {
    const h = Ve.find((N) => N.id === ot);
    return h ? md(
      h.externalModelId || h.id,
      h.category,
      h.capabilities
    ) ?? [] : null;
  }, [Ve, ot]), ar = he(
    () => gd((H == null ? void 0 : H.turns) || de.turns),
    [H == null ? void 0 : H.turns, de.turns]
  ), sr = he(
    () => fe ? Oi(fe) : null,
    [fe]
  ), or = he(
    () => qt && !qt.length ? null : al(as, qt),
    [as, qt]
  ), ks = he(
    () => $g(ot, Ve),
    [ot, Ve]
  ), Jr = !!(H != null && H.streaming || de.streaming), Ns = K(null);
  Ns.current = le ?? null;
  const ws = K(null);
  W(() => {
    let h = q.getState().streaming;
    return q.subscribe(() => {
      const N = q.getState();
      h && !N.streaming && (ws.current = {
        conversationId: N.conversationId ?? null,
        at: Date.now()
      }), h = N.streaming;
    });
  }, [q]);
  const wc = ae(
    (h) => {
      var no, ro;
      const N = (h == null ? void 0 : h.data) || {}, R = typeof N.conversationId == "string" ? N.conversationId : "";
      if (!R) return;
      const X = typeof N.unreadDelta == "number" ? N.unreadDelta : 0, B = typeof N.kind == "string" ? N.kind : "", Z = !!X || B === "message" || B === "new_message", se = ke.current.getState(), Ce = se.turns[se.turns.length - 1], Le = !!(Ce && Ce.role === "assistant" && (Ce.text || "").trim()), ln = ws.current, hr = Le && (se.streaming || !!(ln && ln.conversationId === R && Date.now() - ln.at < 1e4));
      if (typeof N.generationInProgress == "boolean" || B === "generation") {
        const en = N.generationInProgress === !0;
        if (In(
          (tn) => tn.map(
            (Mn) => Mn.conversationId === R ? { ...Mn, streaming: en, updatedAt: Date.now() } : Mn
          )
        ), !Z) {
          en || (no = ft.current) == null || no.call(ft), w == null || w(h);
          return;
        }
      }
      if (!Z) return;
      const to = typeof N.preview == "string" ? N.preview : "";
      In(
        (en) => en.map(
          (tn) => tn.conversationId === R ? {
            ...tn,
            unreadCount: Math.max(0, (tn.unreadCount || 0) + (X || 0)),
            ...to ? { summary: to } : {},
            updatedAt: Date.now()
          } : tn
        )
      );
      const Bc = Ns.current === R, Dc = typeof document > "u" || document.visibilityState === "visible";
      if (Bc && Dc) {
        const en = typeof N.messageId == "string" ? N.messageId : null;
        !(en ? ke.current.getState().turns.some((Mn) => Mn.id === en) : !1) && !hr && Ti({
          chat: ke.current,
          client: $e.current,
          conversationId: R,
          expectsContent: !0
        });
      } else
        (ro = ft.current) == null || ro.call(ft);
      w == null || w(h);
    },
    [q, ne, w]
  ), Me = Wd({
    chat: q,
    client: ne,
    conversationId: le,
    contactId: Yt,
    contactStatus: tr == null ? void 0 : tr.contactStatus,
    streaming: Jr,
    nexusUnavailable: ve,
    fallbackTransport: Q,
    onInboxEvent: wc
  });
  Mt.current = {
    presence: Me.presence,
    nexusReplyDelivered: Me.nexusReplyDelivered,
    sessionError: An
  }, W(() => {
    Me.presence !== "online" && !Me.nexusReplyDelivered || ms((h) => h && pd(h) ? null : h);
  }, [Me.nexusReplyDelivered, Me.presence]);
  const Zt = ae(
    (h) => {
      _c(h), b == null || b({
        type: "scaRequired",
        authRequestId: h.authRequestId,
        command: h.command
      });
    },
    [b]
  );
  W(() => {
    rt.current.onScaRequired = Zt, rt.current.onDataAccessApproval = (h) => {
      const N = Mi(h);
      N && er(N);
    }, rt.current.onPermissionElevationRequired = (h) => {
      Sn(
        (N) => li(
          N,
          ii([h], {
            conversationId: le,
            callId: (h == null ? void 0 : h.callId) ?? null
          })[0] ?? h
        )
      );
    }, rt.current.onClientToolRequest = async (h) => {
      Qn(h);
    };
  }, [Zt, le]), W(() => {
    Sn([]);
  }, [le]), W(() => {
    if (!Ze.mountGrants || !(ne != null && ne.send) || !le) return;
    let h = !1;
    return (async () => {
      try {
        const [N, R] = await Promise.all([
          ne.send("anx.ai-agents.elevations.list", {
            conversationId: le,
            status: ["pending"]
          }),
          ne.send("anx.communicate.conversations.get", { conversationId: le }).catch(() => null)
        ]);
        if (h) return;
        const X = rc(hp(N)), B = R && typeof R == "object" ? R.responseObject ?? R.data ?? R : null, Z = B && typeof B == "object" ? (() => {
          const se = B, Ce = typeof se.pendingClientToolCallId == "string" ? se.pendingClientToolCallId : "", Le = se.pendingPause && typeof se.pendingPause.callId == "string" ? se.pendingPause.callId : "";
          return Ce || Le;
        })() : "";
        Sn(
          ii(X, {
            conversationId: le,
            callId: Z || null
          })
        );
      } catch {
      }
    })(), () => {
      h = !0;
    };
  }, [Ze.mountGrants, ne, le]), W(() => {
    if (!(t != null && t.hooks)) return;
    const h = t.hooks, N = { ...h };
    return h.onScaRequired = (R) => {
      var X;
      (X = N.onScaRequired) == null || X.call(N, R), Zt(R);
    }, h.onDataAccessApproval = (R) => {
      var B;
      (B = N.onDataAccessApproval) == null || B.call(N, R);
      const X = Mi(R);
      X && er(X);
    }, h.onPermissionElevationRequired = (R) => {
      var X;
      (X = N.onPermissionElevationRequired) == null || X.call(N, R), Sn((B) => li(B, R));
    }, h.onClientToolRequest = async (R) => {
      var X;
      await ((X = N.onClientToolRequest) == null ? void 0 : X.call(N, R)), Qn(R);
    }, () => {
      Object.assign(h, N);
    };
  }, [t, Zt]), W(() => {
    Oe.current && _e && qi(Oe.current, _e);
  }, [_e]), W(() => {
    Gp(Oe.current, Hn);
  }, [Hn]);
  const Ss = ae(() => {
    le && Pt.setAutoVoice(le, !rr);
  }, [le, rr]), As = ae((h) => {
    uc((N) => {
      const R = Math.max(-2, Math.min(3, h));
      return R === N ? N : (Kp(R), R);
    });
  }, []), it = ae(async () => {
    if (!ye.showConversationList) return;
    const h = ye.conversationList === "drawer" ? Pe : null;
    Xe(null);
    const N = !!(E.length && ne);
    try {
      await q.loadContacts();
    } catch (R) {
      if (Xe(R instanceof Error ? R.message : "Could not load contacts"), !N) return;
    }
    if (N) {
      jn(!0);
      try {
        const R = await cy({
          identities: E,
          hiddenKeys: qn,
          lockedAgent: h,
          status: kn ? "archived" : "active",
          send: uy(ne)
        });
        In(R.rows), R.errors.length && !R.rows.length ? Xe(R.errors.join(" ")) : R.errors.length && Xe(R.errors[0]);
      } catch (R) {
        Xe(R instanceof Error ? R.message : "Could not load conversations");
      } finally {
        jn(!1);
      }
      return;
    }
    jn(!0);
    try {
      try {
        const R = await q.listConversations({
          status: kn ? "archived" : "active",
          limit: 100
        });
        gt(h ? io(R, h) : R), In(
          bm(
            h ? io(R, h) : R,
            q.getState().contacts
          )
        );
      } catch (R) {
        gt([]), In([]), Xe(R instanceof Error ? R.message : "Could not load conversations");
      }
    } finally {
      jn(!1);
    }
  }, [q, ye.showConversationList, ye.conversationList, ne, E, qn, Pe == null ? void 0 : Pe.virtualEmployeeId, kn]);
  ft.current = it, W(() => {
    ye.conversationList === "drawer" && !wn || it();
  }, [it, ye.conversationList, wn]), W(() => {
    !ye.showContactsTab && ye.showRoomsTab && Ct("rooms"), !ye.showContactsTab && !ye.showRoomsTab && Ct("none");
  }, [ye.showContactsTab, ye.showRoomsTab]);
  const Ts = ae(
    async (h) => {
      if (Et(!1), Pe && !Ra(
        {
          virtualEmployeeId: h.virtualEmployeeId,
          agentId: h.agentId,
          contactId: h.contactId,
          id: h.contactId
        },
        Pe.virtualEmployeeId
      ))
        return;
      ye.showConversationDrawer && on(!1);
      const N = E.find((se) => se.key === h.identityKey), R = ne;
      N && (R != null && R.updateAuth) && R.updateAuth({
        identity: {
          token: N.token,
          userId: N.userId,
          orgId: N.orgId,
          role: N.role,
          deviceId: N.deviceId
        }
      }), Cn(h.id), ye.showConversationDrawer && on(!1);
      const X = gm(
        h,
        (se) => En(q.getState().contacts, se)
      );
      es({
        title: h.title,
        avatarUrl: h.avatarUrl,
        contactId: X ?? h.contactId ?? null,
        conversationId: h.conversationId || null,
        roomId: h.roomId
      });
      const B = h.lastModelId ?? null, Z = B ? Ve.find((se) => se.id === B || se.modelRef === B) : null;
      if (jt((Z == null ? void 0 : Z.id) ?? B), h.roomId && !h.conversationId) {
        q.rehydrateTurns([], { roomId: h.roomId, detachStream: !0 });
        try {
          await q.streamInit({ roomId: h.roomId });
        } catch (se) {
          Xe(se instanceof Error ? se.message : "Could not open the room");
        }
        return;
      }
      if (!(!h.conversationId || !ne))
        try {
          await Ti({
            chat: q,
            client: ne,
            conversationId: h.conversationId,
            expectsContent: h.messageCount > 0 || !!h.summary
          }), await q.streamInit({ conversationId: h.conversationId, contactId: X });
        } catch (se) {
          Xe(se instanceof Error ? se.message : "Could not open conversation");
        }
    },
    [q, ye.showConversationDrawer, ne, E, Pe, Ve]
  ), ir = ae(
    async (h, N) => {
      const R = await q.resetConversation(h, N || void 0);
      q.rehydrateTurns([], { conversationId: R.conversationId, detachStream: !0 }), await q.streamInit({ conversationId: R.conversationId, contactId: h.id }), q.observeSubAgents({ conversationId: R.conversationId });
    },
    [q]
  ), Ms = ae(
    async (h, N) => {
      Xe(null);
      const R = ne, X = E.find((B) => B.key === N.identityKey);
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
          const Z = (window.prompt("Rename conversation", N.title) || "").trim();
          if (!Z || Z === N.title) return;
          N.kind === "group" || N.kind === "room" ? await q.updateRoom({ roomId: N.conversationId, name: Z }) : ne && await ne.send("anx.communicate.conversations.update", {
            conversationId: N.conversationId,
            title: Z
          });
        } else if (h === "archive")
          await q.archiveConversation(N.conversationId);
        else if (h === "delete")
          await q.deleteConversation(N.conversationId);
        else if (h === "reset") {
          const B = En(q.getState().contacts, N.contactId || "");
          B && await ir(B, N.conversationId);
        } else h === "leave_group" && await q.leaveRoom({ roomId: N.conversationId, action: "leave" });
        await it();
      } catch (B) {
        Xe(B instanceof Error ? B.message : "The action failed");
      }
    },
    [q, ne, E, it, ir]
  ), Es = ae(
    (h) => {
      if (Fe(null), He(null), h === "new-group") {
        if (!ye.showRoomsTab) return;
        Ue(!0);
        return;
      }
      if (ye.showContactsTab) {
        if (h === "new-agent") {
          Y(!0);
          return;
        }
        ge(!0), Dp(q).then(Dn).catch(() => Dn([]));
      }
    },
    [q, ye.showContactsTab, ye.showRoomsTab]
  ), Sc = ae(
    async (h) => {
      je(!0), Fe(null);
      try {
        await $p(q, h.contact, { title: h.name }), Y(!1), Cn(null), await it();
      } catch (N) {
        Fe(N instanceof Error ? N.message : "Could not start the conversation");
      } finally {
        je(!1);
      }
    },
    [q, it]
  ), Rs = K(de.contacts);
  Rs.current = de.contacts, W(() => {
    if (!L || !ne) return;
    let h = !1;
    return Tp(ne, Rs.current).then((N) => {
      h || bn(N);
    }).catch(() => {
      h || bn([]);
    }), () => {
      h = !0;
    };
  }, [L, ne]);
  const Ac = he(() => {
    const h = {};
    for (const N of Fn) {
      const R = String(N.contactId || "").trim();
      if (!R || !N.conversationId) continue;
      const X = h[R];
      (!X || N.updatedAt > X.updatedAt) && (h[R] = { conversationId: N.conversationId, updatedAt: N.updatedAt });
    }
    return h;
  }, [Fn]), Tc = ae(
    async (h) => {
      je(!0), Fe(null);
      try {
        await Vt(q, h.id, h, { forceNew: !1 }), Y(!1), Cn(null), await it();
      } catch (N) {
        Fe(N instanceof Error ? N.message : "Could not open the conversation");
      } finally {
        je(!1);
      }
    },
    [q, it]
  ), Mc = ae(
    async (h) => {
      je(!0), Fe(null);
      try {
        await Op(q, h.contact, {
          title: h.name,
          forceNew: h.forceNew
        }), ge(!1), Cn(null), await it();
      } catch (N) {
        Fe(N instanceof Error ? N.message : "Could not start the direct message");
      } finally {
        je(!1);
      }
    },
    [q, it]
  ), Ec = ae(
    async (h) => {
      je(!0), Fe(null);
      try {
        const { roomId: N, inviteCode: R } = await Fp(q, h);
        Cn(null), await it(), R ? He({ token: R, expiresAt: "" }) : Ue(!1);
      } catch (N) {
        Fe(N instanceof Error ? N.message : "Could not create the room");
      } finally {
        je(!1);
      }
    },
    [q, it]
  );
  W(() => {
    const h = window.localStorage, N = bo(h);
    N != null && Vr(N), us(Uh(h));
    let R = !1;
    return qh().then((X) => {
      R || vc(X);
    }), () => {
      R = !0;
    };
  }, []), W(() => {
    const h = !!(le || Yt || sn), N = window.matchMedia("(max-width: 720px)").matches;
    Ph({
      stored: bo(window.localStorage),
      narrow: N,
      threadOpen: h
    }) === !0 && Vr(!0);
  }, [Yt, sn, le]), W(() => {
    if (ve) {
      jr([]), Wn(null), Hr(null), zn([]), Wr(!1);
      return;
    }
    let h = !1;
    Wr(!0), Wn(null);
    const N = (Ae == null ? void 0 : Ae.virtualEmployeeId) || void 0;
    return (ne ? Ug(ne, { employeeId: N }) : q.listAvailableModels().then(
      (X) => X.models.map((B) => ({
        id: B.id,
        modelRef: B.modelRef,
        label: B.displayName,
        externalModelId: B.externalModelId || void 0,
        providerId: B.providerId,
        intelligenceIndex: B.intelligenceIndex,
        inputPerM: null,
        outputPerM: null,
        cachedPerM: null,
        cachedPerMSource: null,
        costCurrency: null,
        chatPriceCreditsPerMillion: B.chatPriceCreditsPerMillion,
        preferredHostingType: B.preferredHostingType || void 0,
        availableHostingTypes: B.availableHostingTypes || [],
        visionSupported: B.visionSupported,
        capabilities: B.capabilities,
        category: B.category,
        dataPolicyBadges: B.dataPolicyBadges
      }))
    )).then((X) => {
      var Ce;
      if (h) return;
      const B = Gt.current, Z = B ? X.filter(B) : X;
      jr(Z), Wn(null), Hr(((Ce = X.defaultModelId) == null ? void 0 : Ce.trim()) || null);
    }).catch((X) => {
      if (!h) {
        jr([]), Hr(null);
        const B = X instanceof Error ? X.message.trim() : "";
        Wn(B || "Models could not be loaded.");
      }
    }).finally(() => {
      h || Wr(!1);
    }), () => {
      h = !0;
    };
  }, [q, ne, Ae == null ? void 0 : Ae.virtualEmployeeId, ve]), W(() => {
    if (!ne || ve) {
      zn([]);
      return;
    }
    let h = !1;
    return $i(ne, "stt").then((N) => {
      h || zn(
        N.map((R) => {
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
    }).catch((N) => {
      console.warn("anx.chat.stt models failed", N instanceof Error ? N.message : N), h || zn([]);
    }), () => {
      h = !0;
    };
  }, [ne, ve]), W(() => {
    ve || q.observeSubAgents({ conversationId: le || null });
  }, [q, le, ve]);
  const Xr = ae(async () => {
    var h, N, R, X;
    if (!(ne != null && ne.send) || !le) {
      Gn(null);
      return;
    }
    ls(!0), Yn(null);
    try {
      const B = await ne.send("anx.workspace.list", {
        conversationId: le
      });
      if ((B == null ? void 0 : B.ok) === !1) {
        Yn(B.message || "Failed to list workspace"), Gn(null);
        return;
      }
      const Z = ((h = B == null ? void 0 : B.data) == null ? void 0 : h.items) || ((N = B == null ? void 0 : B.data) == null ? void 0 : N.workspaces) || ((R = B == null ? void 0 : B.responseObject) == null ? void 0 : R.items) || ((X = B == null ? void 0 : B.responseObject) == null ? void 0 : X.workspaces) || [];
      Gn(Array.isArray(Z) && Z[0] ? Z[0] : null);
    } catch (B) {
      Yn(B instanceof Error ? B.message : String(B)), Gn(null);
    } finally {
      ls(!1);
    }
  }, [ne, le]);
  W(() => {
    Xr();
  }, [Xr]), W(() => {
    if (!b) return;
    const h = de.contacts.reduce((N, R) => N + (R.unreadCount || 0), 0);
    b({ type: "unread", count: h });
  }, [b, de.contacts]), W(() => {
    if (!b) return;
    let h = null;
    return h = Vi({
      postToHost: b,
      onFromHost: (N) => {
        var R, X;
        if (N.type === "theme" && Te(N.theme), N.type === "locale" && re(N.locale), N.type === "route" && (an(N.route === "scene" ? "scene" : "chat"), N.route === "scene" && On(!0)), N.type === "appRoute" && q.setAppRouteContext(N.context), N.type === "wakeUnlock" && ((R = q.setWakeUnlocked) == null || R.call(q, N.unlocked)), N.type === "openContact" && N.contactId) {
          if (Pe && N.contactId !== Pe.virtualEmployeeId) return;
          Vt(q, N.contactId).then((B) => {
            const Z = B.lastModelId ?? null, se = Z ? rs.current.find((Ce) => Ce.id === Z || Ce.modelRef === Z) : null;
            jt((se == null ? void 0 : se.id) ?? Z);
          });
        }
        if (N.type === "prefillComposer") {
          const B = (X = N.contactId) == null ? void 0 : X.trim(), Z = Pe && B && B !== Pe.virtualEmployeeId ? { ...N, contactId: void 0 } : N;
          ah({
            chat: q,
            message: Z,
            ensureChatRoute: () => an("chat"),
            applyDraft: ps
          });
        }
      }
    }), () => h == null ? void 0 : h.dispose();
  }, [ps, q, Pe, b]);
  const Ht = ae((h) => {
    const N = `${h.id}:${h.name}`;
    os((R) => R.some((X) => X.tabId === N) ? R : [...R, { ...h, tabId: N }]), Kn(N);
  }, []), lr = (C == null ? void 0 : C.token) ?? 0, Ps = K(0);
  W(() => {
    !C || !lr || Ps.current !== lr && (Ps.current = lr, Ht(C.file));
  }, [C, lr, Ht]);
  const Ls = ae((h) => {
    os((N) => {
      const R = N.filter((X) => X.tabId !== h);
      return Kn((X) => {
        var B;
        return X !== h ? X : ((B = R[R.length - 1]) == null ? void 0 : B.tabId) || null;
      }), R;
    });
  }, []), Rc = ae(async () => {
    Ae && await ir(Ae, le);
  }, [Ae, le, ir]), Us = Ve.find((h) => h.id === ot) || null, Pc = ay(Ve, ot, hc), et = Eh({
    prefs: Rt,
    phoneAvailable: ds,
    models: [...Ve, ...fc],
    directSupported: yo(Us),
    preferWorkload: (Rt == null ? void 0 : Rt.method) !== "phone"
  }), $s = yd(et.sttModel), cr = Pa(Ve), ur = (h) => {
    us(h), $h(window.localStorage, h);
  }, Lc = () => {
    Vr((h) => {
      const N = !h;
      return Rh(window.localStorage, N), N;
    });
  }, Bs = a == null ? void 0 : a.header, Ds = a == null ? void 0 : a.headerActions, Os = a == null ? void 0 : a.empty, Uc = Re.adminPanels && _n === "admin", Qr = (Gs = H == null ? void 0 : H.turns) != null && Gs.length ? H.turns : de.turns, Fs = ye.showConversationDrawer && wn && !p ? /* @__PURE__ */ s("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => on(!1), children: /* @__PURE__ */ u(
    "aside",
    {
      className: "nexus-chat__past-dialog",
      role: "dialog",
      "aria-label": "Past conversations",
      onClick: (h) => h.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__past-dialog-head", children: [
          /* @__PURE__ */ s("strong", { children: "Past conversations" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => on(!1), children: "Close" })
        ] }),
        /* @__PURE__ */ s(
          mi,
          {
            identities: E,
            hiddenKeys: qn,
            rows: Jt,
            loading: Qa,
            error: Qe,
            activeRowId: Cs,
            activityConnectionStatus: Me.presence,
            pendingApprovalConversationIds: ys,
            archivedActive: kn,
            onToggleIdentity: (h) => Za(
              (N) => N.includes(h) ? N.filter((R) => R !== h) : [...N, h]
            ),
            onOpen: (h) => void Ts(h),
            onRetry: () => void it(),
            onOpenArchived: () => ts((h) => !h),
            onNewConversation: Es,
            onRowAction: (h, N) => void Ms(h, N)
          }
        )
      ]
    }
  ) }) : null, js = Ze.mountGrants && hs.length ? /* @__PURE__ */ s(
    nc,
    {
      prompts: hs,
      client: ne,
      chat: q,
      conversationId: le,
      onChange: Sn,
      onSca: Zt
    }
  ) : null;
  if (I === "column")
    return /* @__PURE__ */ u(
      "div",
      {
        ref: Oe,
        className: `nexus-chat nexus-chat--column${y ? ` ${y}` : ""}`,
        lang: O,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-bar", children: [
            ye.showConversationDrawer ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__past",
                "aria-label": "Past conversations",
                "aria-expanded": wn,
                onClick: () => on((h) => !h),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ s("span", {}),
            /* @__PURE__ */ s(ey, { panel: H, chat: q, conversationId: le })
          ] }),
          Fs,
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-thread", children: [
            ar.length || ce && ce.length ? /* @__PURE__ */ s(Ii, { runs: ar, ledger: ce }) : null,
            sr && !lo(sr) ? /* @__PURE__ */ u("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ s("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ s(Ci, { ...fe || {} })
            ] }) : null,
            An ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: An }) }) : null,
            Ze.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ s(oi, { info: fs }),
              Xn ? /* @__PURE__ */ s(
                Zo,
                {
                  request: Xn,
                  chat: q,
                  onResolved: () => Qn(null)
                }
              ) : null,
              Zn ? /* @__PURE__ */ s(
                ni,
                {
                  prompt: Zn,
                  client: ne,
                  dataAccessTransport: J,
                  conversationId: le,
                  chat: q,
                  onResponded: () => er(null),
                  onSca: Zt
                }
              ) : null,
              _t ? /* @__PURE__ */ s(
                Yo,
                {
                  card: _t,
                  chat: q,
                  onResolved: () => {
                  }
                }
              ) : null,
              pe ? /* @__PURE__ */ s(
                Xo,
                {
                  question: pe,
                  chat: q,
                  conversationId: le,
                  onAnswered: oe
                }
              ) : null
            ] }) : null,
            G ? /* @__PURE__ */ s(Qo, { plan: Jo(G) }) : null,
            Ze.mountApprovals ? /* @__PURE__ */ s(Po, { chat: q, turns: Qr }) : null,
            Ze.mountSubagents ? /* @__PURE__ */ s($o, { chat: q, client: ne, turns: Qr }) : null,
            /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
              Ze.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ s(
                kr,
                {
                  turns: Qr,
                  streaming: (H == null ? void 0 : H.streaming) || de.streaming,
                  empty: "",
                  chat: q,
                  conversationId: le,
                  onOpenFile: Ht,
                  historyHasMore: xt == null ? void 0 : xt.hasMore,
                  historyLoadingMore: xt == null ? void 0 : xt.loadingMore,
                  onLoadOlder: Is
                }
              ),
              /* @__PURE__ */ s(
                Go,
                {
                  tabs: ss,
                  activeTabId: is,
                  onSelectTab: Kn,
                  onCloseTab: Ls
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__model-row", children: [
            Re.modelPicker ? /* @__PURE__ */ s(
              Ar,
              {
                models: Ve,
                value: ot,
                loading: Nn,
                onChange: jt
              }
            ) : null,
            /* @__PURE__ */ s(
              lc,
              {
                levels: qt,
                value: or,
                onChange: Vn
              }
            ),
            _s ? /* @__PURE__ */ s(
              "span",
              {
                className: "nexus-chat__model-row-cost",
                title: "Conversation cost (LLM + speech)",
                children: _s
              }
            ) : null
          ] }),
          qr ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: "alert", children: qr }) : null,
          k ? /* @__PURE__ */ s(
            To,
            {
              gate: Je,
              onSelectFunding: (h) => mt((N) => co(N, h))
            }
          ) : null,
          js,
          /* @__PURE__ */ s(
            No,
            {
              chat: q,
              contacts: de.contacts,
              conversationId: le,
              contactId: Yt,
              streaming: Jr,
              slots: a,
              sendQueue: Me.queue,
              threadKey: Me.threadKey,
              queueBannerText: Me.bannerText,
              queueCount: Me.queueCount,
              bypassFallback: Me.bypassFallback,
              onFlushQueue: Me.retry,
              onCancelQueue: Me.cancel,
              onQueued: Me.noteQueued,
              onNexusReply: Me.noteNexusReply,
              onTransportFailure: Me.noteTransportFailure,
              models: Ve,
              modelsLoading: Nn,
              selectedModelId: ot,
              onSelectModel: jt,
              modelOverride: ks,
              reasoningEffort: or,
              reasoningLevels: qt,
              onReasoningEffort: Vn,
              showModelPicker: !1,
              autoVoice: rr,
              onToggleAutoVoice: Ss,
              ttsEnabled: Re.tts,
              idleTimeoutMs: xe,
              speakFallback: be,
              chunkingConfig: me ?? void 0,
              voiceInterruptPolicy: ie,
              textScaleDelta: Hn,
              onTextScaleDelta: As,
              dictationEnabled: Re.dictation,
              dictationMethod: et.method,
              sttModelId: ((Ys = et.sttModel) == null ? void 0 : Ys.id) || ((Js = et.sttModel) == null ? void 0 : Js.modelRef) || null,
              sttLive: $s,
              grantMissing: !!ve,
              dictationNote: et.note,
              commandClient: ne,
              onOpenFile: Ht,
              hideCompact: !0,
              callsEnabled: Re.calls,
              onRegisterDraftSetter: gs
            }
          )
        ]
      }
    );
  const Zr = Re.voice && (xn || _n === "scene"), $c = !!(p || _n === "scene"), dr = !p && _n !== "scene";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: Oe,
      className: `nexus-chat${p ? " nexus-chat--collapsed" : ""}${y ? ` ${y}` : ""}`,
      lang: O,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__header", children: Bs ? /* @__PURE__ */ s(Bs, { chat: q, locale: O }) : /* @__PURE__ */ u(wt, { children: [
          ye.showConversationDrawer ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Past conversations",
              "aria-expanded": wn,
              onClick: () => on((h) => !h),
              children: "Past conversations"
            }
          ) : null,
          ye.showSidebar ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": Jn ? "Show conversations" : "Hide conversations",
              "aria-expanded": !Jn,
              onClick: Lc,
              children: Jn ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ u("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
              xs ? /* @__PURE__ */ s(
                Bt,
                {
                  src: xs,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              Ze.avatarUrl ? /* @__PURE__ */ s(
                Bt,
                {
                  src: Ze.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ s("span", { children: Ze.title }),
            sr && !lo(sr) ? /* @__PURE__ */ s(Ci, { ...fe || {}, compact: !0 }) : null
          ] }),
          Ae ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                On(!0), Fr("background");
              },
              children: "Call"
            }
          ) : null,
          Ds ? /* @__PURE__ */ s(Ds, { chat: q, contact: Ae }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => ns(!0), children: "Config" }),
          Re.adminPanels ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => an((h) => h === "admin" ? "chat" : "admin"),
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
        (Xs = de.permissionDenied) != null && Xs.length ? /* @__PURE__ */ u("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ u("span", { children: [
            "This app is missing",
            " ",
            de.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          We ? /* @__PURE__ */ s("a", { href: We, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        Uc ? /* @__PURE__ */ s(eg, {}) : /* @__PURE__ */ u("div", { className: "nexus-chat__shell", children: [
          ye.showSidebar && !p && !Jn ? /* @__PURE__ */ u("aside", { className: "nexus-chat__sidebar", children: [
            Kr || ye.showContactsTab || ye.showRoomsTab ? /* @__PURE__ */ u("div", { className: "nexus-chat__tabs", children: [
              Kr ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab nexus-chat__tab--home${kt ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": kt,
                  "aria-label": "Home",
                  title: "Home",
                  onClick: () => {
                    Et(!0), Ct("none");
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
                  className: `nexus-chat__tab${ct === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": ct === "contacts",
                  onClick: () => {
                    Et(!1), Ct((h) => h === "contacts" ? "none" : "contacts");
                  },
                  children: "Contacts"
                }
              ) : null,
              ye.showRoomsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${ct === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": ct === "rooms",
                  onClick: () => {
                    Et(!1), Ct((h) => h === "rooms" ? "none" : "rooms");
                  },
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ s(
              mi,
              {
                identities: E,
                hiddenKeys: qn,
                rows: Jt,
                loading: Qa,
                error: Qe,
                activeRowId: Cs,
                highlightAgentId: ye.highlightAgentId,
                activityConnectionStatus: Me.presence,
                pendingApprovalConversationIds: ys,
                archivedActive: kn,
                onToggleIdentity: (h) => Za(
                  (N) => N.includes(h) ? N.filter((R) => R !== h) : [...N, h]
                ),
                onOpen: (h) => void Ts(h),
                onRetry: () => void it(),
                onOpenArchived: () => ts((h) => !h),
                onNewConversation: Es,
                onRowAction: (h, N) => void Ms(h, N)
              }
            ),
            ct === "contacts" && ye.showNewDm ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ s(
              dh,
              {
                chat: q,
                contacts: de.contacts,
                conversationRows: ut,
                activeContactId: Yt,
                highlightAgentId: ye.highlightAgentId,
                slots: a,
                onActionSheet: ye.showContactSheet ? (h) => vn(h) : void 0
              }
            ) }) : null,
            ct === "rooms" && ye.showRoomsTab ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ s(Pm, { chat: q }) }) : null
          ] }) : null,
          Fs,
          /* @__PURE__ */ u("main", { className: "nexus-chat__main", children: [
            xn && Ft === "background" ? (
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
                /* @__PURE__ */ s("span", { children: Ze.title }),
                [
                  ["background", "Background"],
                  ["transcript", "Transcript"],
                  ["avatar", "Avatar"]
                ].map(([h, N]) => /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Ft === h ? " is-on" : ""}`,
                    "aria-pressed": Ft === h,
                    "aria-label": N,
                    title: N,
                    onClick: () => Fr(h),
                    children: N
                  },
                  h
                ))
              ] })
            ) : null,
            An ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: An }) }) : null,
            xc ? /* @__PURE__ */ s(
              Bd,
              {
                chat: q,
                client: Nc,
                identity: Xt,
                identities: Cc,
                sendAs: kc,
                cache: Ic,
                publicFilesBaseUrl: d ?? (t == null ? void 0 : t.publicFilesBaseUrl) ?? void 0,
                layout: o,
                applets: i,
                widgets: l,
                locale: O,
                onOpenUrl: m,
                onOpenFile: Ht,
                onOpenWidget: f,
                onActionPerformed: v,
                onInstallApp: _,
                onGrant: g,
                onError: (h) => Xe(h)
              }
            ) : /* @__PURE__ */ u(wt, { children: [
              Ze.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
                /* @__PURE__ */ s(oi, { info: fs }),
                Xn ? /* @__PURE__ */ s(
                  Zo,
                  {
                    request: Xn,
                    chat: q,
                    onResolved: () => Qn(null)
                  }
                ) : null,
                Zn ? /* @__PURE__ */ s(
                  ni,
                  {
                    prompt: Zn,
                    client: ne,
                    dataAccessTransport: J,
                    conversationId: le,
                    chat: q,
                    onResponded: () => er(null),
                    onSca: Zt
                  }
                ) : null,
                _t ? /* @__PURE__ */ s(
                  Yo,
                  {
                    card: _t,
                    chat: q,
                    onResolved: () => {
                    }
                  }
                ) : null,
                pe ? /* @__PURE__ */ s(
                  Xo,
                  {
                    question: pe,
                    chat: q,
                    conversationId: le,
                    onAnswered: oe
                  }
                ) : null
              ] }) : null,
              G ? /* @__PURE__ */ s(Qo, { plan: Jo(G) }) : null,
              Ze.mountApprovals ? /* @__PURE__ */ s(Po, { chat: q, turns: (H == null ? void 0 : H.turns) || de.turns }) : null,
              ar.length || ce && ce.length ? /* @__PURE__ */ s(Ii, { runs: ar, ledger: ce }) : null,
              Ze.mountSubagents ? /* @__PURE__ */ s(
                $o,
                {
                  chat: q,
                  client: ne,
                  turns: (H == null ? void 0 : H.turns) || de.turns
                }
              ) : null,
              /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
                Ze.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
                Zr ? /* @__PURE__ */ s("div", { style: Ft === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ s(
                  Rm,
                  {
                    chat: q,
                    client: ne,
                    contact: Ae,
                    conversationId: le,
                    turns: (H == null ? void 0 : H.turns) || [],
                    streaming: (H == null ? void 0 : H.streaming) || de.streaming,
                    collapsed: $c,
                    view: Ft,
                    autoStart: !0,
                    autoSpeak: Ft !== "background",
                    ttsEnabled: Re.tts,
                    idleTimeoutMs: xe,
                    speakFallback: be,
                    chunkingConfig: me ?? void 0,
                    vrmEnabled: Re.companionVrm,
                    onView: Fr,
                    onVoiceActive: (h) => b == null ? void 0 : b({ type: "voiceActive", active: h }),
                    onVoiceState: (h) => b == null ? void 0 : b({
                      type: "voiceState",
                      active: h.active,
                      muted: h.muted,
                      status: h.status,
                      title: Ze.title,
                      avatarUrl: (Ae == null ? void 0 : Ae.avatarUrl) || null,
                      errorMessage: h.errorMessage,
                      contactId: (Ae == null ? void 0 : Ae.id) ?? null,
                      agentId: (Ae == null ? void 0 : Ae.agentId) ?? (Ae == null ? void 0 : Ae.virtualEmployeeId) ?? null
                    })
                  }
                ) }) : null,
                Ft === "background" || !Zr ? /* @__PURE__ */ s(
                  kr,
                  {
                    turns: (H == null ? void 0 : H.turns) || de.turns,
                    streaming: (H == null ? void 0 : H.streaming) || de.streaming,
                    empty: Os ? /* @__PURE__ */ s(Os, {}) : Ze.empty,
                    chat: q,
                    conversationId: le,
                    onOpenFile: Ht,
                    historyHasMore: xt == null ? void 0 : xt.hasMore,
                    historyLoadingMore: xt == null ? void 0 : xt.loadingMore,
                    onLoadOlder: Is,
                    speakingTurnId: nr.turnId,
                    autoVoice: nr.autoVoice,
                    onCancelSpeak: () => {
                      le && Pt.cancelSpeech(le);
                    },
                    onToggleAutoVoice: () => {
                      le && Pt.setAutoVoice(le, !nr.autoVoice);
                    },
                    onOpenVoiceSettings: Ee
                  }
                ) : null,
                /* @__PURE__ */ s(
                  Go,
                  {
                    tabs: ss,
                    activeTabId: is,
                    onSelectTab: Kn,
                    onCloseTab: Ls
                  }
                )
              ] }),
              dr && k ? /* @__PURE__ */ s(
                To,
                {
                  gate: Je,
                  onSelectFunding: (h) => mt((N) => co(N, h))
                }
              ) : null,
              dr ? /* @__PURE__ */ s(
                iy,
                {
                  panel: H,
                  models: Re.modelPicker ? Ve : [],
                  modelsLoading: Nn,
                  selectedModelId: ot,
                  onSelectModel: jt,
                  reasoningLevels: qt,
                  reasoningEffort: or,
                  onReasoningEffort: Vn,
                  unavailable: ve,
                  nexusLogin: z,
                  effectiveModel: Pc,
                  modelsError: qr,
                  chat: q,
                  conversationId: le
                }
              ) : null,
              dr ? js : null,
              dr ? /* @__PURE__ */ s(
                No,
                {
                  chat: q,
                  contacts: de.contacts,
                  conversationId: le,
                  contactId: Yt,
                  streaming: Jr,
                  slots: a,
                  sendQueue: Me.queue,
                  threadKey: Me.threadKey,
                  queueBannerText: Me.bannerText,
                  queueCount: Me.queueCount,
                  bypassFallback: Me.bypassFallback,
                  onFlushQueue: Me.retry,
                  onCancelQueue: Me.cancel,
                  onQueued: Me.noteQueued,
                  onNexusReply: Me.noteNexusReply,
                  onTransportFailure: Me.noteTransportFailure,
                  models: Ve,
                  modelsLoading: Nn,
                  selectedModelId: ot,
                  onSelectModel: jt,
                  modelOverride: ks,
                  reasoningEffort: or,
                  reasoningLevels: qt,
                  onReasoningEffort: Vn,
                  showModelPicker: Bh(),
                  autoVoice: rr,
                  onToggleAutoVoice: Ss,
                  ttsEnabled: Re.tts,
                  idleTimeoutMs: xe,
                  speakFallback: be,
                  chunkingConfig: me ?? void 0,
                  autoSpeak: Ft === "background" || !Zr,
                  voiceInterruptPolicy: ie,
                  textScaleDelta: Hn,
                  onTextScaleDelta: As,
                  dictationEnabled: Re.dictation,
                  dictationMethod: et.method,
                  sttModelId: ((Qs = et.sttModel) == null ? void 0 : Qs.id) || ((Zs = et.sttModel) == null ? void 0 : Zs.modelRef) || null,
                  sttLive: $s,
                  grantMissing: !!ve,
                  dictationNote: et.note,
                  commandClient: ne,
                  onOpenFile: Ht,
                  hideCompact: !0,
                  callsEnabled: Re.calls,
                  onRegisterDraftSetter: gs
                }
              ) : null
            ] })
          ] })
        ] }),
        ye.showContactSheet && bs ? /* @__PURE__ */ s(
          vm,
          {
            contact: bs,
            chat: q,
            client: ne,
            onClose: () => vn(null)
          }
        ) : null,
        /* @__PURE__ */ s(
          rp,
          {
            open: yc,
            client: ne,
            conversationId: le,
            workspace: mc,
            loading: gc,
            error: pc,
            onClose: () => zr(!1),
            onChanged: () => void Xr(),
            onError: (h) => Yn(h),
            onOpenItem: (h) => Ht({
              id: h.fileId || h.id,
              name: h.label || h.fileId || h.id,
              mimeType: h.mimeType,
              url: h.url || h.previewUrl || h.downloadUrl,
              downloadUrl: h.downloadUrl || h.url
            }),
            onUpload: () => {
              zr(!1);
            }
          }
        ),
        dc ? /* @__PURE__ */ u("div", { className: "nexus-chat__sheet", role: "dialog", "aria-label": "Chat options", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-handle" }),
          /* @__PURE__ */ u("fieldset", { className: "nexus-chat__dictation", children: [
            /* @__PURE__ */ s("legend", { children: "Voice input" }),
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: et.method === "phone",
                  disabled: !ds,
                  onChange: () => ur({ method: "phone", sttModelId: (Rt == null ? void 0 : Rt.sttModelId) || null })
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
                  checked: et.method === "model",
                  disabled: !cr.length,
                  onChange: () => {
                    var h, N;
                    return ur({
                      method: "model",
                      sttModelId: ((h = et.sttModel) == null ? void 0 : h.id) || ((N = cr[0]) == null ? void 0 : N.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            et.method === "model" && cr.length ? /* @__PURE__ */ s(
              "select",
              {
                "aria-label": "Speech model",
                value: ((eo = et.sttModel) == null ? void 0 : eo.id) || "",
                onChange: (h) => ur({ method: "model", sttModelId: h.target.value || null }),
                children: cr.map((h) => /* @__PURE__ */ s("option", { value: h.id || h.modelRef, children: h.label || h.id }, h.id || h.modelRef))
              }
            ) : null,
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: et.method === "direct",
                  disabled: !yo(Us),
                  onChange: () => ur({ method: "direct", sttModelId: (Rt == null ? void 0 : Rt.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            et.note ? /* @__PURE__ */ s("p", { className: "nexus-chat__hint", children: et.note }) : null
          ] }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => cs(!0), children: "Avatar config" }),
          Ae ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => void Rc(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => zr(!0), children: "Workspace" }),
          Re.modelPicker ? /* @__PURE__ */ s(
            Ar,
            {
              models: Ve,
              value: ot,
              loading: Nn,
              onChange: jt
            }
          ) : null,
          /* @__PURE__ */ s(
            Zm,
            {
              panel: H,
              chat: q,
              client: ne,
              conversationId: le,
              voiceCostMinor: vt,
              voiceCostCurrency: ht
            }
          ),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => ns(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ s(
          mp,
          {
            open: bc,
            onClose: () => cs(!1),
            client: ne,
            isAdmin: $,
            currentUserId: j
          }
        ),
        /* @__PURE__ */ s(
          xi,
          {
            open: L,
            mode: "agent",
            contacts: de.contacts,
            allowName: !0,
            apps: nn,
            lastByContactId: Ac,
            onOpenLast: (h) => void Tc(h),
            saving: at,
            error: st,
            onClose: () => Y(!1),
            onSelect: (h) => void Sc(h)
          }
        ),
        /* @__PURE__ */ s(
          xi,
          {
            open: ee,
            mode: "dm",
            contacts: de.contacts,
            allowName: !0,
            resumableContactIds: Bn,
            saving: at,
            error: st,
            onClose: () => ge(!1),
            onSelect: (h) => void Mc(h)
          }
        ),
        /* @__PURE__ */ s(
          Up,
          {
            open: Ne,
            contacts: de.contacts,
            saving: at,
            error: st,
            inviteToken: qe == null ? void 0 : qe.token,
            inviteExpiresAt: qe == null ? void 0 : qe.expiresAt,
            onCancel: () => {
              Ue(!1), He(null), Fe(null);
            },
            onDone: () => {
              Ue(!1), He(null);
            },
            onSubmit: (h) => void Ec(h)
          }
        )
      ]
    }
  );
}
const Ut = {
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
function cc(e, t, n, r, a, o) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const i = pt(e, n, window.innerWidth * a), l = pt(t, r, window.innerHeight * o);
  return {
    x: Math.max(8, window.innerWidth - i - 20),
    y: Math.max(8, window.innerHeight - l - 84),
    width: i,
    height: l
  };
}
function gy(e, t, n, r, a) {
  const o = cc(Ut.width, Ut.height, t, n, r, a);
  if (!e) return o;
  const i = pt(Number(e.width) || o.width, t, typeof window > "u" ? o.width : window.innerWidth * r), l = pt(Number(e.height) || o.height, n, typeof window > "u" ? o.height : window.innerHeight * a), c = pt(Number(e.x) || o.x, 8, typeof window > "u" ? o.x : Math.max(8, window.innerWidth - i - 8)), d = pt(Number(e.y) || o.y, 8, typeof window > "u" ? o.y : Math.max(8, window.innerHeight - l - 8));
  return { x: c, y: d, width: i, height: l };
}
function qy({
  title: e = "Nexus chat",
  storageKey: t = "nexus-chat-widget-shell-v1",
  defaultMode: n = "floating",
  defaultWidth: r = Ut.width,
  defaultHeight: a = Ut.height,
  minWidth: o = Ut.minWidth,
  minHeight: i = Ut.minHeight,
  maxWidthRatio: l = Ut.maxWidthRatio,
  maxHeightRatio: c = Ut.maxHeightRatio,
  splitRatio: d = Ut.splitRatio,
  onModeChange: m,
  ...f
}) {
  const [v, C] = S(!1), [_, g] = S(n), [x, p] = S(
    () => cc(r, a, o, i, l, c)
  ), [y, I] = S(() => pt(d, 0.22, 0.7)), [b, w] = S(null), A = K(null);
  W(() => {
    try {
      const k = localStorage.getItem(t);
      if (!k) return;
      const T = JSON.parse(k);
      (T.mode === "floating" || T.mode === "split") && g(T.mode), T.layout && p(gy(T.layout, o, i, l, c)), typeof T.splitRatio == "number" && I(pt(T.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, o, i, l, c]), W(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: _, layout: x, splitRatio: y }));
    } catch {
    }
  }, [t, _, x, y]);
  const $ = ae(
    (k) => {
      g(k), m == null || m(k);
    },
    [m]
  ), j = ae(
    (k, T) => {
      T.preventDefault(), A.current = {
        startX: T.clientX,
        startY: T.clientY,
        startLayout: x,
        startRatio: y
      }, w(k);
    },
    [x, y]
  );
  W(() => {
    if (!b) return;
    const k = (P) => {
      const D = A.current;
      if (!D || typeof window > "u") return;
      const U = P.clientX - D.startX, M = P.clientY - D.startY;
      b === "move" ? p((F) => ({
        ...F,
        x: pt(D.startLayout.x + U, 8, Math.max(8, window.innerWidth - F.width - 8)),
        y: pt(D.startLayout.y + M, 8, Math.max(8, window.innerHeight - F.height - 8))
      })) : b === "resize" ? p((F) => ({
        ...F,
        width: pt(D.startLayout.width + U, o, window.innerWidth * l),
        height: pt(D.startLayout.height + M, i, window.innerHeight * c)
      })) : b === "split" && I(pt(D.startRatio - U / window.innerWidth, 0.22, 0.7));
    }, T = () => w(null);
    return window.addEventListener("pointermove", k), window.addEventListener("pointerup", T), () => {
      window.removeEventListener("pointermove", k), window.removeEventListener("pointerup", T);
    };
  }, [b, o, i, l, c]);
  const E = he(
    () => _ === "split" ? { width: `${y * 100}%` } : { left: x.x, top: x.y, width: x.width, height: x.height },
    [_, y, x]
  );
  return /* @__PURE__ */ u("div", { className: "nexus-chat-widget-shell", "data-mode": _, children: [
    /* @__PURE__ */ s(
      "button",
      {
        className: "nexus-chat-widget-shell__fab",
        type: "button",
        title: v ? "Close Nexus chat" : "Nexus chat",
        onClick: () => C((k) => !k),
        children: v ? "×" : "💬"
      }
    ),
    v ? /* @__PURE__ */ u(
      "div",
      {
        className: `nexus-chat-widget-shell__panel nexus-chat-widget-shell__panel--${_}`,
        style: E,
        children: [
          /* @__PURE__ */ u(
            "div",
            {
              className: "nexus-chat-widget-shell__bar",
              onPointerDown: (k) => {
                _ === "floating" && j("move", k);
              },
              children: [
                /* @__PURE__ */ s("strong", { children: e }),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    title: _ === "split" ? "Float the chat" : "Split screen",
                    onClick: () => $(_ === "split" ? "floating" : "split"),
                    children: _ === "split" ? "Float" : "Split"
                  }
                ),
                /* @__PURE__ */ s("button", { type: "button", title: "Close", onClick: () => C(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ s("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ s(my, { ...f }) }),
          _ === "floating" ? /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__resize",
              title: "Resize",
              onPointerDown: (k) => j("resize", k)
            }
          ) : /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__split-handle",
              title: "Resize split",
              onPointerDown: (k) => j("split", k)
            }
          )
        ]
      }
    ) : null
  ] });
}
async function py(e) {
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
async function Hy() {
  return !!await py({});
}
const Ei = La("nexus-chat-react");
function Wy({ subjectId: e, initial: t, onSave: n }) {
  var l;
  const r = he(
    () => Cr(Ei.get(e), t || { v: 1 }),
    [e, t]
  ), [a, o] = S(r), i = (c) => {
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
          Ei.set(e, c), n == null || n(c, Di(c));
        },
        children: "Save presence"
      }
    ),
    /* @__PURE__ */ s("p", { style: { fontSize: 12, color: "var(--nx-chat-muted)", margin: 0 }, children: "Persists locally and emits a profile patch (`presence` + `vrmUrl` / `avatar3dUrl`) for existing update commands. Portal ClusterEditor reads the same fields." })
  ] });
}
function yy(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function zy({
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
          /* @__PURE__ */ s("span", { "aria-hidden": !0, children: yy(i) }),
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
const by = 15e3;
function Vy(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((o) => {
    const i = t.get(o.requestId);
    i && (t.delete(o.requestId), clearTimeout(i.timer), i.resolve(o));
  }), r = (o) => new Promise((i) => {
    const l = setTimeout(() => {
      t.has(o.requestId) && (t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 }));
    }, by);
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
const Ri = [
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
function Ky(e) {
  const t = () => {
    var r;
    return ((r = e.getScreen()) == null ? void 0 : r.tools) || [];
  }, n = new Set(Ri.map((r) => r.name));
  return {
    schemas() {
      const r = /* @__PURE__ */ new Map();
      for (const a of [...Ri, ...t()])
        r.set(a.name, a);
      return [...r.values()];
    },
    canExecute(r) {
      return n.has(r) ? !0 : t().some((a) => a.name === r) && typeof e.runHostTool == "function";
    },
    async execute(r, a) {
      if (r === "anx.page.search") return vy(e.getSitemap(), a);
      if (r === "anx.page.understand") return xy(e.getScreen());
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
function vy(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((o) => ({ page: o, score: _y(o, n) })).filter((o) => o.score > 0).sort((o, i) => i.score - o.score).slice(0, r).map((o) => o.page) } : { ok: !1, hits: [] };
}
function _y(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), a = (e.summary || "").toLowerCase();
  let o = 0;
  return (n === t || r === t) && (o += 100), n.includes(t) && (o += 40), r.includes(t) && (o += 25), a.includes(t) && (o += 10), o;
}
function xy(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function Gy() {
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
function Yy(e) {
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
      }, c = Iy() ? await ky(l) : await Cy(t, r, n.token, l), d = Number(c.responseCode ?? c.status ?? 0), m = c.responseObject ?? c.data ?? c;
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
function Iy() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function Cy(e, t, n, r) {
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
function ky(e) {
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
  eg as AdminRoutes,
  Po as ApprovalsStrip,
  Xo as AskUserChoiceWidget,
  hh as CHAT_MARKDOWN_ROOT_CLASS,
  Bt as CachedAvatarImage,
  Bd as ChatHome,
  vh as CheckBackCard,
  Zo as ClientToolGrantCard,
  No as Composer,
  mp as ConfigSheet,
  vm as ContactActionSheet,
  dh as ContactList,
  Td as DARK_THEME,
  Qy as DEFAULT_FEATURES,
  Od as DEFAULT_REACT_FEATURES,
  Ad as DEFAULT_THEME,
  ni as DataAccessPromptCard,
  _h as ExplainActionChip,
  Ll as FALLBACK_VOICE_VRM,
  Go as FileViewer,
  To as FundingQuickSelect,
  Zf as GuestContinue,
  Ri as HOST_GENERIC_PAGE_TOOLS,
  zd as HOST_PREFILL_TEXT_MAX,
  Bg as HTML_PURIFY_CONFIG,
  Dg as HTML_VIEWER_CSP,
  Md as LIGHT_THEME,
  Ar as ModelPicker,
  jo as ModelPickerRow,
  Ed as NEXUS_THEME_PRESETS,
  my as NexusChatApp,
  qy as NexusChatWidgetShell,
  Ke as PREVIEW_KIND,
  Yo as PendingPauseCardView,
  Oy as PermissionElevationCard,
  nc as PermissionElevationDock,
  Ci as PermissionSummaryCard,
  Qo as PlanCardView,
  xh as PrecedentUsedChip,
  Wy as PresenceStudio,
  Pm as RoomsPanel,
  oi as ScaRequiredBanner,
  Zm as SpendChip,
  $o as SubAgentsStrip,
  df as TTS_DIALOG_TEST_PHRASE,
  kr as ThreadView,
  Ih as ToolTimelineRow,
  ll as TtsSettingsDialog,
  By as UNTITLED_CONVERSATION_LABEL,
  dn as UsageBars,
  gp as VoiceActivityIcon,
  Zy as VoiceActivityStore,
  km as VoiceAvatarCanvas,
  Rm as VoiceLayout,
  Nm as WAKE_NOT_AUTH_COPY,
  Mm as WakeMicIndicator,
  Ii as WorkingOnStrip,
  rp as WorkspacePopup,
  zy as WorkspaceStrip,
  oh as applyClientToolsProps,
  ih as applyPageToolsProp,
  Py as applyThemePresetToElement,
  qi as applyThemeToElement,
  sh as applyToolsProps,
  Yh as blobToInlineAudio,
  $g as buildModelOverride,
  eb as buildPermissionSummary,
  tb as buildWorkingOnSummary,
  Qm as contextUsagePercent,
  Nl as conversationTitleOf,
  jd as coreFeaturesFromReact,
  cf as createAutoSpeakQueue,
  Vi as createHostBridge,
  Ky as createHostPageTools,
  nb as createNexusChat,
  rb as createPresenceStore,
  Yy as createRegionCommandClient,
  Gy as createSendQueue,
  ab as createVoiceModeState,
  Vy as createWebViewChatCacheAdapter,
  Jg as detectPreviewKind,
  Zd as drainStashedHostMessages,
  _m as embodimentLipSyncEnabled,
  sb as explainHasReason,
  ob as explainInputFromRun,
  ib as explainLastAction,
  lb as findChatContact,
  Bo as formatContextTokensLabel,
  Kl as hostingBadges,
  ei as isDataAccessAppForbidden,
  ch as isPictureCatalogAsset,
  Ly as listenWindowMessages,
  Hi as loadConversationHistory,
  Ug as loadPickerModels,
  py as loadWakeEngine,
  cb as maskAudience,
  Rg as mergeEntitledModelsForPicker,
  ub as mergeParticipantPresenceV1,
  kg as mergePickerModels,
  Fd as mergeReactFeatures,
  db as modeLabel,
  jg as normalizeSheetView,
  af as normalizeVoiceInterruptPolicy,
  Vt as openContactThread,
  Kd as parseHostMessage,
  hb as parseModeChangedEvent,
  fb as parseParticipantPresenceV1,
  mb as parsePendingPauseCard,
  gb as parsePlanCard,
  pb as parsePlanPointer,
  yb as parseUserChoiceQuestion,
  Fy as pendingElevationPrompt,
  rc as pendingElevationPrompts,
  bb as permissionSummaryIsEmpty,
  ti as planDataAccessResponse,
  Jo as planFromPointer,
  vb as planProgressLabel,
  Pl as playAssistantEmbodiment,
  Mo as playSessionRoutine,
  Dy as policyBadges,
  Uy as readAutoVoice,
  El as readEmbodimentProfile,
  _b as readPresenceFromProfile,
  Tm as readWakeWordConfig,
  jy as removeElevationPrompt,
  mh as renderChatMarkdown,
  Fg as renderMarkdown,
  Rl as resolveEmbodimentFace,
  Dr as resolveModelProvider,
  Rd as resolveThemePreset,
  Ma as sanitizeHtml,
  Va as sanitizeProviderIconUrl,
  of as shouldClearQueueOnSend,
  sf as shouldStopOnSend,
  lh as sortContactsForList,
  ol as spokenTurnKey,
  Gh as startMicCapture,
  Qd as stashHostMessage,
  Dm as subAgentChipLabel,
  xb as summarizeArgs,
  Bm as summarizeSubAgentChip,
  Pd as themeToCssVars,
  Im as unplayedAssistantTurns,
  hp as unwrapElevationList,
  li as upsertElevationPrompt,
  Hd as useChatPanel,
  Wi as useChatState,
  qd as useCompanionState,
  Ib as useModeTransition,
  Er as useVoiceActivity,
  Cb as voiceActivityStore,
  Hy as wakeEngineAvailable,
  Sm as wakeIndicatorFacts,
  wm as wakeIndicatorView,
  Am as wakeToggleVisible,
  ii as withElevationResumeBinding,
  kb as workingOnRunsFromTurns,
  $m as worstSubAgentStatus,
  Ko as wrapSanitizedHtmlDocument,
  $y as writeAutoVoice,
  Nb as writePresenceIntoProfilePatch
};
