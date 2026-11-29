import { jsxs as u, jsx as s, Fragment as It } from "react/jsx-runtime";
import { useRef as V, useMemo as he, useCallback as ae, useState as N, useEffect as W, useSyncExternalStore as Ri, useLayoutEffect as Pi, useId as Dc } from "react";
import { findChatContact as En, DEFAULT_FEATURES as Oc, createOutgoingSendQueue as Fc, createOutgoingQueueMetrics as jc, StreamEndpointResolver as qc, subscribeConversationActivity as Hc, sessionListPresence as Wc, outgoingThreadKey as zc, fallbackTransportSelected as Vc, shouldHoldOutgoingForNexus as Kc, outgoingQueueBannerText as Gc, reduceReachLatch as dr, flushOutgoingMessages as Yc, shouldAutoFlushOutgoing as Jc, voiceActivityStore as wt, buildContactThreadIndex as Xc, conversationHighlightsAgent as Ea, partitionTimelineRuns as Qc, selectPromotedCheckBackRun as Zc, parseScheduleCheckBackResult as eu, isCheckBackOverdue as ro, isScheduleCheckBackTool as Li, isCheckBackWaiting as tu, checkBackRemainingMs as nu, isCheckBackTriggerSettledError as ru, formatCheckBackCountdown as au, explainLastAction as su, parsePrecedentUse as ou, parseMediaImages as iu, presentToolRunRow as lu, explainHasReason as cu, explainInputFromRun as uu, isVoiceBubble as du, isPostedFromVoice as hu, filterSttModelsForPicker as Ra, modelHasSttCapability as ao, DictationFailure as Rt, micFailureCode as fu, DEFAULT_SPEECH_CHUNKING_CONFIG as mu, hashContent as pu, splitSpeechChunks as gu, nextSpeechChunk as yu, getContactTts as bu, listAudioModels as Ui, listTtsVoices as vu, setContactTts as _u, clearContactTts as so, createAndPollTts as xu, playAudioUrl as Iu, parseMentions as Cu, isRetryableOutgoingFailure as ku, latestUnsentUserTurnId as Nu, decideDictationCapture as Zr, createLiveSttSession as wu, connectLiveSttWebSocket as Su, transcribeOrNull as Au, transcriptionFailureCode as Tu, uploadOptsForChatFileDestination as Mu, fundingQuickSelectModel as Eu, guestContinuePresentation as Ru, UNTITLED_CONVERSATION_LABEL as Pu, resolveConversationLabel as $i, ownerMarkUrl as Lu, parseOwnerAttribution as Uu, conversationPartnerNameOf as $u, createPresenceStore as Pa, createVoiceModeState as Bu, readPresenceFromProfile as Du, createSpeakTurnController as Ou, collectSubAgentRuns as Fu, visibleSubAgentStripRuns as ju, isActiveSubAgentStripStatus as qu, messageAgentRun as Hu, getAgentRun as Wu, cancelAgentRun as zu, resumeAgentRun as Vu, pauseAgentRun as Ku, usageBarModel as La, HOSTING_BADGE_LABELS as Gu, DATA_POLICY_BADGE_LABELS as ea, modelPriceSymbols as Yu, chatModelPriceLevel as Ju, isChatAgentPickerModel as Xu, modeLabel as Rn, planProgressLabel as Qu, mergeParticipantPresenceV1 as xr, writePresenceIntoProfilePatch as Bi, resolveConversationListMode as Zu, parseHighlightAgentId as ed, buildWorkingOnSummary as td, buildPermissionSummary as Di, threadEmptyLabel as nd, resolveDisplayAvatar as rd, lockedAgentVisibleName as ad, contextUsageModel as sd, parseLockedAgent as od, createNexusChat as id, initialFundingGate as ld, createAgentAccessClient as cd, applyAccessDecision as ud, applyTurnFailure as dd, MemoryChatCacheAdapter as hd, resolveReasoningEffortLevels as fd, workingOnRunsFromTurns as md, isUnreachableLabel as pd, filterConversationsForLockedAgent as oo, modelSupportsSttStream as gd, permissionSummaryIsEmpty as io, selectFunding as lo, sessionErrorAfterFailure as yd } from "@nexus/chat-core";
import { DEFAULT_FEATURES as Xy, VoiceActivityStore as Qy, buildPermissionSummary as Zy, buildWorkingOnSummary as eb, createNexusChat as tb, createPresenceStore as nb, createVoiceModeState as rb, explainHasReason as ab, explainInputFromRun as sb, explainLastAction as ob, findChatContact as ib, maskAudience as lb, mergeParticipantPresenceV1 as cb, modeLabel as ub, parseModeChangedEvent as db, parseParticipantPresenceV1 as hb, parsePendingPauseCard as fb, parsePlanCard as mb, parsePlanPointer as pb, parseUserChoiceQuestion as gb, permissionSummaryIsEmpty as yb, planProgressLabel as bb, readPresenceFromProfile as vb, summarizeArgs as _b, useModeTransition as xb, voiceActivityStore as Ib, workingOnRunsFromTurns as Cb, writePresenceIntoProfilePatch as kb } from "@nexus/chat-core";
import { registerNativeHomeWidgets as bd, registerHomeWidgets as vd, resolveHomeLayout as _d, homeCacheKey as xd, readCachedHomeWidget as Id, runHomeWidget as Cd, writeCachedHomeWidget as kd, homeCacheFromAdapter as co } from "@nexus/chat-home";
import { shouldPersistAssetUrl as uo, fetchCachedPictureObjectUrl as Nd } from "@nexus/character-kit/asset-cache";
import { marked as Ua } from "marked";
import Oi from "dompurify";
var Fi = {
  bg: "#0f1117",
  surface: "#1a1d27",
  text: "#e8eaef",
  muted: "#8b919e",
  accent: "#5b8def",
  border: "#2a2f3d",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
}, wd = {
  bg: "#f6f8fb",
  surface: "#ffffff",
  text: "#0f172a",
  muted: "#64748b",
  accent: "#2563eb",
  border: "#dbe2ea",
  fontFamily: "'Open Sans Variable', 'Open Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
};
function $a(e) {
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
const Sd = $a(Fi), Ad = $a(Fi), Td = $a(wd), Md = {
  light: Td,
  dark: Ad
};
function Ed(e) {
  return Md[e === "light" ? "light" : "dark"];
}
const ho = {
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
function Rd(e = {}) {
  const t = { ...Sd, ...e }, n = {};
  for (const r of Object.keys(ho)) {
    const a = t[r];
    a != null && a !== "" && (n[ho[r]] = String(a));
  }
  return t.density === "compact" ? (n["--nx-chat-gap"] = "6px", n["--nx-chat-pad"] = "8px") : (n["--nx-chat-gap"] = "10px", n["--nx-chat-pad"] = "12px"), n;
}
function ji(e, t = {}) {
  const n = Rd(t);
  for (const [r, a] of Object.entries(n))
    e.style.setProperty(r, a);
}
function Ry(e, t) {
  ji(e, Ed(t));
}
async function zt(e, t, n, r) {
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
async function qi(e, t, n) {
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
const Pd = {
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
function fo(e, t) {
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
function Ld(e) {
  return Array.isArray(e) ? e.filter((t) => t && typeof t == "object") : [];
}
function xe(e) {
  return typeof e == "string" && e.trim() ? e : void 0;
}
function Ud(e) {
  return Array.isArray(e) ? e.map((t) => xe(t)).filter((t) => !!t) : [];
}
function mo(e) {
  const t = (e ?? "").trim().split(/\s+/).filter(Boolean);
  if (!t.length) return "?";
  const n = t[0][0] ?? "", r = t.length > 1 ? t[t.length - 1][0] ?? "" : "";
  return `${n}${r}`.toUpperCase() || "?";
}
function $d({
  chat: e,
  client: t,
  identity: n,
  cache: r,
  identities: a,
  sendAs: o,
  publicFilesBaseUrl: i,
  layout: l,
  widgets: c,
  enableNativeWidgets: d = !0,
  refreshToken: p = 0,
  locale: f,
  t: b,
  onOpenAgent: C,
  onOpenUrl: _,
  onOpenFile: m,
  onOpenWidget: S,
  onActionPerformed: g,
  onInstallApp: y,
  onGrant: v,
  onError: x
}) {
  const w = V(b);
  w.current = b;
  const A = V(_);
  A.current = _;
  const O = V(C);
  O.current = C;
  const U = V(m);
  U.current = m;
  const E = V(x);
  E.current = x;
  const k = V(g);
  k.current = g;
  const R = V(o);
  R.current = o;
  const P = (a ?? []).map((z) => `${z.key}:${z.kind}:${z.orgId ?? ""}`).join("|"), $ = he(() => {
    if (a != null && a.length)
      return a.map((z) => ({ ...z }));
  }, [P]), D = $ != null && $.length ? $.map((z) => z.key).sort().join(",") : n.key, T = he(
    () => ({
      key: n.key,
      userId: n.userId,
      orgId: n.orgId,
      locale: n.locale
    }),
    [n.key, n.userId, n.orgId, n.locale]
  ), B = ae(
    (z) => w.current ? w.current(z) : Pd[z] ?? z,
    []
  ), [X, K] = N({}), [me, G] = N([]), oe = V(0), ce = JSON.stringify(l ?? {});
  W(() => {
    d && bd(), c != null && c.length && vd(c), G(_d(l));
  }, [ce, c, d]);
  const ge = he(
    () => ({
      command: { send: (z, re) => t.send(z, re) },
      cache: r,
      identity: T,
      identities: $,
      publicFilesBaseUrl: i,
      locale: f,
      t: B,
      openConversation: (z) => {
        O.current ? O.current(z) : e && zt(e, z);
      },
      openUrl: (z) => {
        var re;
        return (re = A.current) == null ? void 0 : re.call(A, z);
      },
      sendAs: (z, re, de) => R.current ? R.current(z, re, de) : t.send(re, de),
      now: () => Date.now()
    }),
    [t, r, T, $, i, f, B, e]
  ), fe = ae(
    async (z, re) => {
      const de = oe.current;
      K((Ue) => {
        var ct;
        return {
          ...Ue,
          [z.id]: { variant: re, result: ((ct = Ue[z.id]) == null ? void 0 : ct.result) ?? null, loading: !0 }
        };
      });
      const ke = xd(z.id, D, re), ye = await Id(r, ke);
      if (de !== oe.current) return;
      ye && K((Ue) => ({ ...Ue, [z.id]: { variant: re, result: ye, loading: !0 } }));
      const qe = await Cd(z, ge, { variant: re });
      de === oe.current && (await kd(r, ke, qe), K((Ue) => ({ ...Ue, [z.id]: { variant: re, result: qe, loading: !1 } })));
    },
    [r, ge, D]
  ), ve = ae(() => {
    var z, re;
    oe.current += 1;
    for (const de of me) {
      const ke = de.defaultVariant || ((re = (z = de.variants) == null ? void 0 : z[0]) == null ? void 0 : re.id);
      fe(de, ke).catch((ye) => {
        var qe;
        (qe = E.current) == null || qe.call(E, ye instanceof Error ? ye.message : String(ye));
      });
    }
  }, [me, fe]);
  W(() => (ve(), () => {
    oe.current += 1;
  }), [ve, p]);
  const se = ae(
    (z, re) => {
      oe.current += 1, fe(z, re.id).catch(
        (de) => {
          var ke;
          return (ke = E.current) == null ? void 0 : ke.call(E, de instanceof Error ? de.message : String(de));
        }
      );
    },
    [fe]
  ), Je = ae(
    (z) => {
      (O.current ? Promise.resolve(O.current(z)) : e ? zt(e, z) : Promise.resolve()).catch(
        (de) => {
          var ke;
          return (ke = E.current) == null ? void 0 : ke.call(E, de instanceof Error ? de.message : String(de));
        }
      );
    },
    [e]
  ), rt = ae((z) => {
    var re;
    if (U.current) {
      U.current(z);
      return;
    }
    z.openPath && ((re = A.current) == null || re.call(A, z.openPath));
  }, []), Y = ae(
    async (z, re, de, ke) => {
      var ye, qe;
      try {
        await de.perform(ge, ke), (ye = k.current) == null || ye.call(k, z.id, de.id);
      } catch (Ue) {
        (qe = E.current) == null || qe.call(E, Ue instanceof Error ? Ue.message : String(Ue));
      }
      await fe(z, re);
    },
    [ge, fe]
  );
  return me.length ? /* @__PURE__ */ u("div", { className: "nexus-chat-home", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat-home__head", children: [
      /* @__PURE__ */ s("h2", { children: B("home.title") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: ve, children: B("home.refresh") })
    ] }),
    /* @__PURE__ */ s("div", { className: "nexus-chat-home__grid", children: me.map((z) => {
      var ke, ye, qe;
      const re = X[z.id], de = (re == null ? void 0 : re.variant) || z.defaultVariant || ((ye = (ke = z.variants) == null ? void 0 : ke[0]) == null ? void 0 : ye.id);
      return /* @__PURE__ */ u("section", { className: "nexus-chat-home__card", "aria-label": B(z.titleKey), children: [
        /* @__PURE__ */ u("header", { className: "nexus-chat-home__card-head", children: [
          /* @__PURE__ */ s("h3", { children: B(z.titleKey) }),
          (qe = z.variants) != null && qe.length ? /* @__PURE__ */ s("div", { className: "nexus-chat-home__variants", role: "tablist", children: z.variants.map((Ue) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": Ue.id === de,
              className: `nexus-chat-home__variant${Ue.id === de ? " is-on" : ""}`,
              onClick: () => se(z, Ue),
              children: B(Ue.titleKey)
            },
            Ue.id
          )) }) : null
        ] }),
        /* @__PURE__ */ s(
          Bd,
          {
            def: z,
            state: re,
            label: B,
            locale: f,
            openAgent: Je,
            openFile: rt,
            onOpenUrl: _,
            onInstallApp: y,
            onGrant: v,
            onOpenWidget: S,
            onAction: (Ue, ct) => void Y(z, de, Ue, ct),
            onRetry: () => void fe(z, de)
          }
        )
      ] }, z.id);
    }) })
  ] }) : null;
}
function Bd({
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
  const { result: b } = t;
  if (b.status === "permission" && b.gap) {
    const y = b.gap;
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
  if (b.status === "error")
    return /* @__PURE__ */ u("div", { className: "nexus-chat-home__gap", children: [
      /* @__PURE__ */ s("p", { children: ((g = b.error) == null ? void 0 : g.message) || n("home.empty") }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: f, children: n("home.retry") })
    ] });
  if (b.status === "empty")
    return /* @__PURE__ */ s("p", { className: "nexus-chat-home__muted", children: n("home.empty") });
  const C = Ld(b.data), _ = (y) => {
    var v;
    return ((v = e.itemActions) == null ? void 0 : v.call(e, y)) ?? [];
  }, m = b.total !== void 0 && b.total > C.length ? /* @__PURE__ */ s(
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
    return /* @__PURE__ */ u(It, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: C.map((y, v) => {
        const x = xe(y.id) || String(v), w = y.read === !0, A = xe(y.priority), O = xe(y.sourceLabel), U = xe(y.body), E = fo(xe(y.createdAt), r), k = Ud(y.tags), R = _(y).find((P) => P.id === "mark-read");
        return /* @__PURE__ */ u(
          "li",
          {
            className: `nexus-chat-home__notif${w ? "" : " is-unread"}`,
            children: [
              xe(y.avatarUrl) ? /* @__PURE__ */ s(
                "img",
                {
                  className: "nexus-chat-home__avatar",
                  src: String(y.avatarUrl),
                  alt: ""
                }
              ) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__avatar nexus-chat-home__avatar--fallback", children: mo(O || xe(y.title)) }),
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
                O ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: O }) : null,
                U ? /* @__PURE__ */ s("p", { className: "nexus-chat-home__clamp", children: U }) : null,
                k.length ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__tags", children: k.slice(0, 3).map((P) => /* @__PURE__ */ s("span", { className: "nexus-chat-home__tag", children: P }, P)) }) : null
              ] }),
              /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
                xe(y.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(y.identityLabel) }) : null,
                E ? /* @__PURE__ */ s("span", { children: E }) : null,
                !w && R ? /* @__PURE__ */ s(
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
          x
        );
      }) }),
      m
    ] });
  if (e.id === "apps")
    return /* @__PURE__ */ u(It, { children: [
      /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: C.map((y, v) => {
        const x = xe(y.clientId) || String(v), w = xe(y.name), A = Array.isArray(y.agents) ? y.agents : [], O = A.length ? xe(A[0].id) : void 0, U = xe(y.homepageUrl), E = xe(y.logoUrl);
        return /* @__PURE__ */ u("li", { className: "nexus-chat-home__app", children: [
          E ? /* @__PURE__ */ s("img", { className: "nexus-chat-home__logo", src: E, alt: "" }) : /* @__PURE__ */ s("span", { className: "nexus-chat-home__logo nexus-chat-home__logo--fallback", children: mo(w) }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-body", children: [
            /* @__PURE__ */ s("strong", { children: w }),
            xe(y.tagline) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: String(y.tagline) }) : null
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat-home__app-actions", children: [
            O ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => a(O),
                children: n("home.apps.chat")
              }
            ) : null,
            U ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                onClick: () => i == null ? void 0 : i(U),
                disabled: !i,
                children: n("home.apps.open")
              }
            ) : null
          ] })
        ] }, x);
      }) }),
      m
    ] });
  const S = e.id === "recent-files";
  return /* @__PURE__ */ u(It, { children: [
    /* @__PURE__ */ s("ul", { className: "nexus-chat-home__list", children: C.map((y, v) => {
      const x = xe(y.id) || xe(y.clientId) || String(v), w = xe(y.title) || xe(y.name) || xe(y.leadTitle) || x, A = xe(y.subtitle) || xe(y.body) || xe(y.tagline), O = fo(
        xe(y.updatedAt) || xe(y.createdAt) || xe(y.dueAt),
        r
      ), U = xe(y.deepLink) || xe(y.openPath), E = xe(y.source), k = S ? xe(y.sourceName) || n(E === "data_room" ? "home.recentFiles.dataRoom" : E === "workspace" ? "home.recentFiles.workspace" : "home.recentFiles.storage") : void 0, R = _(y);
      return /* @__PURE__ */ u("li", { className: "nexus-chat-home__row", children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "nexus-chat-home__row-main",
            onClick: () => {
              if (S) {
                const $ = xe(y.url);
                o({
                  id: x,
                  name: xe(y.name) || w,
                  mimeType: xe(y.contentType),
                  url: $,
                  downloadUrl: $,
                  openPath: xe(y.openPath)
                });
                return;
              }
              U && (i == null || i(U));
            },
            disabled: !U && !S,
            children: [
              /* @__PURE__ */ s("strong", { children: w }),
              k ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__source", children: k }) : null,
              A ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__muted", children: A }) : null
            ]
          }
        ),
        /* @__PURE__ */ u("div", { className: "nexus-chat-home__row-meta", children: [
          xe(y.identityLabel) ? /* @__PURE__ */ s("span", { className: "nexus-chat-home__identity", children: String(y.identityLabel) }) : null,
          xe(y.status) ? /* @__PURE__ */ s("span", { children: String(y.status) }) : null,
          O ? /* @__PURE__ */ s("span", { children: O }) : null,
          R.map(($) => /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat-home__linkbtn",
              onClick: () => p($, y),
              children: n($.titleKey)
            },
            $.id
          ))
        ] })
      ] }, x);
    }) }),
    m
  ] });
}
const Dd = {
  ...Oc,
  adminPanels: !1,
  homeDashboard: !0
};
function Od(e) {
  return { ...Dd, ...e || {} };
}
function Fd(e) {
  const { adminPanels: t, homeDashboard: n, ...r } = e;
  return r;
}
function Hi(e) {
  return Ri(
    (t) => e.subscribe(t),
    () => e.getState(),
    () => e.getState()
  );
}
function jd(e) {
  return Ri(
    (t) => e.subscribe(t),
    () => e.getState().companionState,
    () => e.getState().companionState
  );
}
function qd(e) {
  const t = Hi(e), n = t.panels[t.activePanelIndex] || null;
  return { state: t, panel: n };
}
const ta = {
  info: (e, t) => {
    console.info(e, t);
  },
  warn: (e, t) => {
    console.warn(e, t);
  }
};
function Hd(e) {
  var G;
  const t = V(null);
  t.current || (t.current = Fc());
  const n = t.current, r = V(jc({ logger: ta })), [a, o] = N(0), [i, l] = N("disconnected"), [c, d] = N(!1), [p, f] = N(!1), b = V(!1), C = V(!1), _ = () => o((oe) => oe + 1), {
    chat: m,
    client: S,
    conversationId: g,
    contactId: y,
    contactStatus: v,
    streaming: x,
    nexusUnavailable: w,
    fallbackTransport: A
  } = e;
  W(() => (d(m.hasLiveStream()), m.subscribe(() => {
    d(m.hasLiveStream());
  })), [m]);
  const O = V(e.onInboxEvent);
  O.current = e.onInboxEvent, W(() => {
    if (!(S != null && S.send)) return;
    const oe = new qc();
    return Hc({
      client: S,
      streamResolver: oe,
      isLiveConnected: () => {
        try {
          return m.hasLiveStream();
        } catch {
          return !1;
        }
      },
      // Was a no-op, so a background agent message (self-wake / reminder) never
      // reached the host: the sidebar badge stayed stale and an open thread
      // stayed blank until the user clicked the conversation again.
      onEvent: (ce) => {
        var ge;
        return (ge = O.current) == null ? void 0 : ge.call(O, ce);
      },
      onConnectionStatus: (ce) => l(ce)
    });
  }, [m, S]);
  const U = Wc({
    contactStatus: v,
    activityConnectionStatus: i,
    liveStreamConnected: c
  }), E = zc({ conversationId: g, contactId: y }), k = w || Vc(A), R = Kc({
    hostUnavailable: k,
    presence: U,
    nexusReplyDelivered: p
  }), P = n.listForThread(E), $ = Gc({
    count: P.length,
    lastError: (G = P[0]) == null ? void 0 : G.lastError,
    presence: U,
    nexusReplyDelivered: p
  }), D = ae(() => {
    f((oe) => dr(oe, { type: "nexus_reply" })), b.current = !1;
  }, []), T = ae(() => {
    let oe = !1;
    try {
      oe = m.hasLiveStream();
    } catch {
      oe = !1;
    }
    f((ce) => dr(ce, { type: "transport_failure", liveStreamConnected: oe }));
  }, [m]), B = ae(
    async (oe) => {
      if (C.current) return;
      const ce = n.listForThread(E);
      if (ce.length) {
        C.current = !0;
        try {
          if (await Yc({
            items: ce,
            reason: oe,
            threadKey: E,
            metrics: r.current,
            logger: ta,
            shouldSend: (fe) => n.list().some((ve) => ve.id === fe.id),
            send: async (fe) => {
              const ve = await m.sendMessage(fe.text, {
                conversationId: g || void 0,
                contactId: y || void 0,
                attachments: fe.attachmentRefs,
                ...fe.modelOverride ? { modelOverride: fe.modelOverride } : {},
                ...fe.reasoningEffort ? { reasoningEffort: fe.reasoningEffort } : {},
                bypassFallback: !0
              });
              return ve.ok && ve.transport !== "fallback" && f((se) => dr(se, { type: "nexus_reply" })), ve;
            },
            onSent: (fe) => n.remove(fe.id),
            onFailed: (fe, ve) => n.markError(fe.id, ve)
          }) === "failed") {
            let fe = !1;
            try {
              fe = m.hasLiveStream();
            } catch {
              fe = !1;
            }
            f(
              (ve) => dr(ve, { type: "transport_failure", liveStreamConnected: fe })
            );
          }
        } finally {
          C.current = !1, _();
        }
      }
    },
    [m, y, g, n, E]
  );
  W(() => {
    if (!(U === "online" || p)) {
      b.current = !1;
      return;
    }
    Jc({
      pending: n.listForThread(E).length,
      streaming: x,
      presence: U,
      nexusReplyDelivered: p,
      flushAttempted: b.current
    }) && (b.current = !0, B("auto"));
  }, [B, p, U, n, a, x, E]);
  const X = ae(() => {
    b.current = !0, B("manual");
  }, [B]), K = ae(() => {
    const oe = n.cancelThread(E);
    if (!oe.length) {
      ta.warn("outgoing_queue_cancel_empty", { threadKey: E });
      return;
    }
    const ce = oe.map((ge) => ge.localTurnId).filter((ge) => !!ge);
    ce.length && m.discardLocalUnsentTurns(ce), r.current.record("cancelled", oe.length), _();
  }, [m, n, E]), me = ae(() => {
    r.current.record("enqueued"), _();
  }, []);
  return {
    queue: n,
    revision: a,
    queueCount: P.length,
    bannerText: $,
    // Holding for Nexus is the only reason to skip the host fallback.
    // A missing grant does not. The queue flush retries Nexus on its own.
    bypassFallback: R,
    presence: U,
    nexusReplyDelivered: p,
    threadKey: E,
    retry: X,
    cancel: K,
    noteNexusReply: D,
    noteTransportFailure: T,
    noteQueued: me
  };
}
function Tr(e, t = wt) {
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
const Wd = 4e3;
function xt(e) {
  return !!e && typeof e == "object";
}
function zd(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (!xt(n) || typeof n.token != "string" || !n.token) continue;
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
function Vd(e) {
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return null;
    }
  if (!xt(t) || typeof t.type != "string") return null;
  switch (t.type) {
    case "auth":
      if (typeof t.token != "string") return null;
      const n = zd(t.identities);
      return {
        type: "auth",
        token: t.token,
        identity: xt(t.identity) ? t.identity : {},
        apiBaseUrl: typeof t.apiBaseUrl == "string" ? t.apiBaseUrl : void 0,
        ...n ? { identities: n } : {}
      };
    case "voiceCommand":
      return t.action !== "mute" && t.action !== "hangup" && t.action !== "expand" ? null : { type: "voiceCommand", action: t.action };
    case "theme":
      return { type: "theme", theme: xt(t.theme) ? t.theme : {} };
    case "locale":
      return { type: "locale", locale: String(t.locale || "en") };
    case "route":
      return {
        type: "route",
        route: t.route === "scene" ? "scene" : "chat",
        params: xt(t.params) ? t.params : void 0
      };
    case "appRoute":
      return {
        type: "appRoute",
        context: xt(t.context) ? t.context : null
      };
    case "wakeUnlock":
      return { type: "wakeUnlock", unlocked: t.unlocked !== !1 };
    case "openContact":
      return { type: "openContact", contactId: String(t.contactId || "") };
    case "pageSitemap":
      return { type: "pageSitemap", pages: Kd(t.pages) };
    case "pageScreen":
      return { type: "pageScreen", screen: Yd(t.screen) };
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
      return Jd(t);
    default:
      return null;
  }
}
function Kd(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!xt(n)) continue;
    const r = typeof n.path == "string" ? n.path.trim() : "";
    r && t.push({
      path: r,
      title: typeof n.title == "string" ? n.title : r,
      ...typeof n.summary == "string" ? { summary: n.summary } : {}
    });
  }
  return t;
}
function Gd(e) {
  if (!xt(e)) return null;
  const t = typeof e.name == "string" ? e.name.trim() : "";
  if (!t) return null;
  const n = xt(e.parameters) ? e.parameters : null;
  return {
    name: t,
    description: typeof e.description == "string" ? e.description : void 0,
    ...n ? {
      parameters: {
        type: typeof n.type == "string" ? n.type : "object",
        properties: xt(n.properties) ? n.properties : {},
        ...Array.isArray(n.required) ? { required: n.required.map(String) } : {}
      }
    } : {}
  };
}
function Yd(e) {
  if (!xt(e)) return null;
  const t = typeof e.path == "string" ? e.path.trim() : "";
  if (!t) return null;
  const n = Array.isArray(e.tools) ? e.tools.map(Gd).filter((r) => !!r) : [];
  return {
    path: t,
    title: typeof e.title == "string" ? e.title : t,
    ...typeof e.summary == "string" ? { summary: e.summary } : {},
    ...typeof e.instructions == "string" ? { instructions: e.instructions } : {},
    ...n.length ? { tools: n } : {}
  };
}
function Jd(e) {
  if (typeof e.text != "string") return null;
  const t = e.text.slice(0, Wd);
  if (!t.trim()) return null;
  const n = typeof e.contactId == "string" && e.contactId.trim() ? e.contactId.trim() : void 0;
  return n ? { type: "prefillComposer", text: t, contactId: n } : { type: "prefillComposer", text: t };
}
let Wi = [];
function Ba() {
  return typeof window > "u" ? Wi : window.__ANX_PENDING_HOST_MSGS || [];
}
function Da(e) {
  if (typeof window > "u") {
    Wi = e;
    return;
  }
  window.__ANX_PENDING_HOST_MSGS = e;
}
function Xd(e) {
  if (e.type === "clientToolResult" || e.type === "chatCacheResult") return;
  const t = Ba();
  Da([...t.filter((n) => n.type !== e.type), e]);
}
function Qd() {
  const e = Ba();
  return Da(e.filter((t) => t.type === "prefillComposer")), e;
}
function Zd(e) {
  Da(Ba().filter((t) => t.type !== e));
}
function zi(e) {
  const t = (n) => {
    if (e.targetOrigin && n.origin !== e.targetOrigin) return;
    const r = Vd(n.data);
    r && (Xd(r), e.onFromHost(r));
  };
  if (typeof window < "u") {
    window.addEventListener("message", t);
    for (const n of Qd())
      e.onFromHost(n);
  }
  return {
    postToHost: e.postToHost,
    dispose: () => {
      typeof window < "u" && window.removeEventListener("message", t);
    }
  };
}
function Py(e, t) {
  const n = zi({
    postToHost: () => {
    },
    onFromHost: e,
    targetOrigin: t
  });
  return () => n.dispose();
}
const eh = /* @__PURE__ */ new Set(["agent", "asset_agent"]);
function th(e, t) {
  var a;
  const n = (t == null ? void 0 : t.trim()) || "";
  if (n) return n;
  const r = e.panels[e.activePanelIndex];
  return r != null && r.contactId && r.contactType && eh.has(r.contactType) ? r.contactId : ((a = e.selectedAgentId) == null ? void 0 : a.trim()) || "";
}
function nh(e, t) {
  var a;
  const n = th(e, t), r = ((a = e.panels[e.activePanelIndex]) == null ? void 0 : a.contactId) || "";
  return !n || n === r ? null : n;
}
function rh(e) {
  let t = !1;
  try {
    e.ensureChatRoute(), e.applyDraft(e.message.text);
    const n = e.chat.getState(), r = nh(n, e.message.contactId);
    t = !!r, r && zt(e.chat, r).catch((a) => {
      console.warn("[nexus-chat] prefillComposer open contact failed", {
        contactId: r,
        message: a instanceof Error ? a.message : String(a)
      });
    });
  } finally {
    Zd("prefillComposer");
  }
  console.info("[nexus-chat] prefillComposer applied", {
    chars: e.message.text.length,
    contactId: e.message.contactId || null,
    openedContact: t
  });
}
function ah(e, t) {
  var n;
  for (const r of t || [])
    (n = r == null ? void 0 : r.descriptor) != null && n.name && e.registerTool(r.descriptor, r.handler);
}
function sh(e, t) {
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
function oh(e, t) {
  var n;
  (n = e.setPageTools) == null || n.call(e, t ?? null);
}
function ih(e, t) {
  if (t != null && t.length) {
    const n = Xc(e, t), r = new Map(n.map((a, o) => [a.contactId, o]));
    return [...e].sort(
      (a, o) => (r.get(a.id) ?? 999) - (r.get(o.id) ?? 999)
    );
  }
  return [...e].sort((n, r) => {
    const a = n.unreadCount || 0, o = r.unreadCount || 0;
    return o !== a ? o - a : n.name.localeCompare(r.name, void 0, { sensitivity: "base" });
  });
}
function Pt({
  src: e,
  assetId: t,
  alt: n = "",
  className: r,
  style: a,
  fallback: o = null
}) {
  const [i, l] = N(!1), [c, d] = N(() => e ? uo(e) ? null : e : null);
  return W(() => {
    if (l(!1), !e) {
      d(null);
      return;
    }
    if (!uo(e)) {
      d(e);
      return;
    }
    let p = !1, f = null;
    return d(null), Nd(e, { assetId: t }).then((b) => {
      if (p) {
        URL.revokeObjectURL(b);
        return;
      }
      f = b, d(b);
    }).catch(() => {
      p || d(e);
    }), () => {
      p = !0, f && URL.revokeObjectURL(f);
    };
  }, [e, t]), !c || i ? /* @__PURE__ */ s(It, { children: o }) : /* @__PURE__ */ s("img", { src: c, alt: n, className: r, style: a, onError: () => l(!0) });
}
function lh(e) {
  const t = (e.kind || "").toLowerCase();
  if (t === "picture" || t === "image" || t === "portrait") return !0;
  if (t === "vrm" || t === "vrma" || t === "manifest") return !1;
  const n = e.url || "";
  return /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(n);
}
function ch({
  contact: e,
  active: t,
  highlighted: n,
  onOpen: r,
  onContext: a,
  onLongPress: o
}) {
  var d, p;
  const i = ((p = (d = e.name) == null ? void 0 : d.slice(0, 1)) == null ? void 0 : p.toUpperCase()) || "?", l = V(null), c = () => {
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
        /* @__PURE__ */ s("div", { className: "nexus-chat__avatar", children: e.avatarUrl ? /* @__PURE__ */ s(Pt, { src: e.avatarUrl, alt: "", fallback: i }) : i }),
        /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: e.name }),
          /* @__PURE__ */ s("div", { style: { fontSize: 12, color: "var(--nx-chat-muted)" }, children: e.type })
        ] }),
        (e.unreadCount || 0) > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__badge", children: e.unreadCount }) : null
      ]
    }
  );
}
function uh({
  chat: e,
  contacts: t,
  conversationRows: n,
  activeContactId: r,
  highlightAgentId: a,
  slots: o,
  onActionSheet: i
}) {
  const l = ih(t, n), c = o == null ? void 0 : o.contactRow, d = async (p) => {
    await zt(e, p.id, p);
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
      ch,
      {
        contact: p,
        active: f,
        highlighted: Ea(
          {
            virtualEmployeeId: p.virtualEmployeeId,
            agentId: p.agentId,
            contactId: p.id,
            id: p.id
          },
          a
        ),
        onOpen: () => void d(p),
        onContext: (b) => {
          b.preventDefault(), i == null || i(p.id);
        },
        onLongPress: () => i == null ? void 0 : i(p.id)
      },
      p.id
    );
  }) });
}
Ua.setOptions({ gfm: !0, breaks: !0 });
const dh = "nexus-chat-markdown";
function hh(e) {
  if (typeof document > "u" || !e.includes("<table")) return e;
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("table").forEach((n) => {
    var a;
    const r = document.createElement("div");
    r.className = "nexus-chat-markdown-table-wrap", (a = n.parentNode) == null || a.insertBefore(r, n), r.appendChild(n);
  }), t.innerHTML;
}
function fh(e) {
  const t = Ua.parse(String(e || ""), { async: !1 }), n = Oi.sanitize(t, { USE_PROFILES: { html: !0 } });
  return hh(n);
}
function mh(e) {
  return e === "error" || e === "reverted";
}
function ph(e, t) {
  const n = e === 1 ? "1 tool called" : `${e} tools called`;
  return t <= 0 ? n : `${n} · ${t === 1 ? "1 error" : `${t} errors`}`;
}
function gh(e) {
  const t = e.filter(
    (n) => typeof n.tool == "string"
  );
  return Zc(t);
}
function yh(e) {
  const t = e.runs, n = t.filter((i) => mh(i.status)).length, r = ph(t.length, n);
  if (!t.length)
    return {
      mode: "empty",
      items: [],
      hiddenCount: 0,
      errorCount: n,
      summary: r,
      promotedCheckBack: null
    };
  const { pinned: a, plain: o } = Qc(t);
  if (!e.expanded) {
    const i = e.streaming, l = [...t].reverse().find((d) => d.status === "running") ?? t[t.length - 1], c = l && "tool" in l && l.tool || "a tool";
    return {
      mode: i ? "working" : "summary",
      items: a.map((d) => ({ run: d, fadeLevel: 0 })),
      hiddenCount: o.length,
      errorCount: n,
      summary: i ? `Working on: ${String(c)} · ${r}` : r,
      promotedCheckBack: i ? null : gh(t)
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
function bh({
  run: e,
  conversationId: t,
  chat: n
}) {
  const r = eu(e.result), [a, o] = N(Date.now()), [i, l] = N(!1), [c, d] = N(null), [p, f] = N(!1);
  if (W(() => {
    if (!r || r.wakeUp) return;
    const S = window.setInterval(() => o(Date.now()), 250);
    return () => window.clearInterval(S);
  }, [r]), W(() => {
    !r || r.wakeUp || p || !t || ro(r, a) && (f(!0), m());
  }, [r, a, t, p]), !Li(e.tool) || !r) return null;
  if (r.wakeUp)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__checkback", children: /* @__PURE__ */ s("span", { children: "Check-back complete" }) });
  const b = tu(r, a), C = nu(r, a), _ = ro(r, a);
  async function m() {
    if (!(!t || i)) {
      l(!0), d(null);
      try {
        await n.triggerCheckBack(t);
      } catch (S) {
        ru(S) ? d(null) : d(S instanceof Error ? S.message : String(S));
      } finally {
        l(!1);
      }
    }
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__checkback", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: "Check-back" }),
      /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: r.reason }),
      /* @__PURE__ */ s("div", { children: b && !_ ? au(C / 1e3) : _ ? "Due now" : "—" })
    ] }),
    t ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn",
        disabled: i,
        onClick: () => void m(),
        children: i ? "Triggering…" : "Resume now"
      }
    ) : null,
    c ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: c }) : null
  ] });
}
function vh({
  className: e,
  open: t,
  onToggle: n,
  ...r
}) {
  const [a, o] = N(!1), i = t ?? a, l = su(r);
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
function _h({
  run: e,
  chat: t,
  conversationId: n
}) {
  const r = ou(e.result), [a, o] = N(""), [i, l] = N(!1), [c, d] = N(!1), [p, f] = N(!1), [b, C] = N(null);
  if (!r) return null;
  const _ = async () => {
    if (!(c || p)) {
      d(!0), C(null);
      try {
        const m = await t.markPrecedentNotApplicable({
          decisionId: r.decisionId,
          reason: a.trim() || "Did not fit this case",
          ...r.usageId ? { usageRefId: r.usageId } : {},
          conversationId: n ?? void 0
        });
        if (!m.ok) {
          C(m.message || "Could not mark as not applicable");
          return;
        }
        f(!0), l(!1);
      } catch (m) {
        C(m instanceof Error ? m.message : String(m));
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
          onClick: () => l((m) => !m),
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
          onChange: (m) => o(m.target.value),
          onKeyDown: (m) => {
            m.key === "Enter" && _();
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
    b ? /* @__PURE__ */ s("span", { className: "nexus-chat__error", children: b }) : null
  ] });
}
function po(e) {
  return e === "error" || e === "reverted" || e === "needs_approval" || e === "mode_blocked";
}
function xh({ run: e, chat: t, conversationId: n, onOpenFile: r }) {
  const a = e.status || "running", [o, i] = N(() => po(a));
  W(() => {
    po(a) && i(!0);
  }, [a]);
  const l = a === "error" || a === "mode_blocked" || a === "reverted" ? "nexus-chat__tool-row--error" : a === "needs_approval" ? "nexus-chat__tool-row--approval" : "";
  if (t && Li(e.tool))
    return /* @__PURE__ */ u("div", { className: `nexus-chat__tool-row ${l}`.trim(), children: [
      /* @__PURE__ */ s("strong", { children: e.label || e.tool }),
      /* @__PURE__ */ u("span", { children: [
        " · ",
        a
      ] }),
      /* @__PURE__ */ s(bh, { run: e, chat: t, conversationId: n }),
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null
    ] });
  const c = iu(e.result), d = lu(e), p = Object.keys(e.args || {}).length ? JSON.stringify(e.args, null, 2) : "";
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
    cu(e) ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(vh, { ...uu(e) }) }) : null,
    t ? /* @__PURE__ */ s("div", { style: { margin: "2px 0 6px" }, children: /* @__PURE__ */ s(_h, { run: e, chat: t, conversationId: n }) }) : null,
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
    d.files.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: d.files.map((f, b) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__chip nexus-chat__chip--clickable",
        onClick: () => r == null ? void 0 : r({
          id: f.fileId || `file-${f.label}-${b}`,
          name: f.label,
          mimeType: f.mimeType,
          url: f.presignedUrl,
          downloadUrl: f.presignedUrl
        }),
        children: f.label
      },
      `${f.fileId || f.label}-${b}`
    )) }) : null,
    o ? /* @__PURE__ */ u("div", { className: "nexus-chat__tool-details", children: [
      e.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: e.error }) : null,
      d.resultText ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: d.resultText }) : null,
      p ? /* @__PURE__ */ s("pre", { className: "nexus-chat__tool-result", children: p }) : null
    ] }) : null
  ] });
}
function Ih({
  runs: e,
  streaming: t,
  chat: n,
  conversationId: r,
  onOpenFile: a
}) {
  const [o, i] = N(!1), l = yh({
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
              xh,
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
const Ch = 80, kh = 48;
function Nh(e) {
  return "filename" in e && e.filename ? e.filename : e.kind === "entity" ? e.ref || "attachment" : e.kind === "bucket" && e.path || "attachment";
}
function wh(e, t) {
  const n = Nh(e), r = "mimeType" in e && e.mimeType || null;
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
function Ir({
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
  onToggleAutoVoice: b,
  onOpenVoiceSettings: C,
  chunkHighlight: _ = !0
}) {
  const m = V(null), S = Tr(a ?? null), g = V(!0), y = V(a ?? null), v = V(null), x = V(!1);
  if (Pi(() => {
    const A = m.current;
    if (!A) return;
    const O = y.current !== (a ?? null);
    y.current = a ?? null;
    const U = v.current;
    if (!O && U) {
      const E = A.scrollHeight - U.height;
      E > 0 && (A.scrollTop += E), v.current = null, g.current = !1;
      return;
    }
    (O || g.current) && (A.scrollTop = A.scrollHeight, g.current = !0);
  }, [e, t, a]), W(() => {
    l || (x.current = !1);
  }, [l]), W(() => {
    if (!m.current || !t || !g.current) return;
    let O = 0;
    const U = () => {
      m.current && g.current && (m.current.scrollTop = m.current.scrollHeight, O = requestAnimationFrame(U));
    };
    return O = requestAnimationFrame(U), () => cancelAnimationFrame(O);
  }, [t]), !e.length && !t)
    return /* @__PURE__ */ s("div", { className: "nexus-chat__empty", children: n ?? "Select a contact to start chatting." });
  const w = () => {
    if (!c || !i || l || x.current) return;
    const A = m.current;
    x.current = !0, v.current = A ? { count: e.length, height: A.scrollHeight } : null, c();
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: m,
      className: "nexus-chat__thread",
      role: "log",
      "aria-live": "polite",
      onScroll: () => {
        const A = m.current;
        A && (g.current = A.scrollHeight - A.scrollTop - A.clientHeight <= Ch, A.scrollTop <= kh && w());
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
          const O = A.role === "user", U = !O && t && A === e[e.length - 1] && !((P = A.text) != null && P.trim()), E = du(A), k = hu(A), R = A.id === d;
          return /* @__PURE__ */ u(
            "div",
            {
              "data-turn-id": A.id,
              className: `nexus-chat__turn nexus-chat__turn--${O ? "user" : "assistant"}${U ? " nexus-chat__turn--streaming" : ""}${E ? " nexus-chat__turn--voice" : ""}${k ? " nexus-chat__turn--chat-only" : ""}${R ? " nexus-chat__turn--speaking" : ""}`,
              "data-nexus-modality": E ? "voice" : k ? "chat_only" : void 0,
              style: R ? { position: "relative" } : void 0,
              children: [
                R ? /* @__PURE__ */ u("div", { className: "nexus-chat__speaking-controls", children: [
                  /* @__PURE__ */ s("button", { type: "button", onClick: f, title: "Stop speaking", "aria-label": "Stop speaking", children: "⏹" }),
                  /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      onClick: b,
                      title: p ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-label": p ? "Disable auto TTS" : "Enable auto TTS",
                      "aria-pressed": p ? "true" : "false",
                      children: p ? "🔊" : "🔇"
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
                    className: dh,
                    dangerouslySetInnerHTML: { __html: fh(A.text) }
                  }
                ) : null,
                (A.attachments || []).length ? /* @__PURE__ */ s("div", { className: "nexus-chat__file-chips", children: (A.attachments || []).map(($, D) => {
                  const T = wh($, D);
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
                (A.cards || []).map(($, D) => /* @__PURE__ */ u("article", { className: "nexus-chat__fallback-card", "data-nexus-card": $.kind || "card", children: [
                  $.title ? /* @__PURE__ */ s("strong", { children: $.title }) : null,
                  $.body ? /* @__PURE__ */ s("p", { children: $.body }) : null
                ] }, $.id || `${A.id}-card-${D}`)),
                /* @__PURE__ */ s(
                  Ih,
                  {
                    runs: A.toolEvents || [],
                    streaming: !!(t && A === e[e.length - 1] && !O),
                    chat: r,
                    conversationId: a,
                    onOpenFile: o
                  }
                ),
                R && _ && S.chunk ? /* @__PURE__ */ s("div", { className: "nexus-chat__chunk-progress", "aria-hidden": !0, children: Array.from({
                  length: Math.max(S.chunk.total, S.chunk.index + 1)
                }).map(($, D) => /* @__PURE__ */ s(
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
function Vi(e, t) {
  const n = t.trim();
  return n ? e.trim() ? /\s$/.test(e) ? `${e}${n}` : `${e} ${n}` : n : e;
}
const Ki = "anx.chat.dictation", Gi = "anx.chat.listCollapsed", Sh = /* @__PURE__ */ new Set([
  "audio_input",
  "input_audio",
  "audio",
  "multimodal_audio",
  "realtime_duplex"
]);
function Ah(e) {
  return Array.isArray(e == null ? void 0 : e.capabilities) ? e.capabilities.map((t) => String(t).toLowerCase()) : [];
}
function Yi(e) {
  return [e.id, e.modelRef, e.label, e.displayName, e.externalModelId].filter(Boolean).join(" ").toLowerCase();
}
function go(e) {
  return e ? Ah(e).some((r) => Sh.has(r) || r.includes("audio_input")) ? !0 : String(e.modalityTransport || "").toLowerCase() === "realtime_duplex" : !1;
}
function Th(e) {
  const t = Ra(e || []);
  return t.find((r) => Yi(r).includes("whisper")) || t[0] || null;
}
function Mh(e) {
  var i, l;
  const t = e.models || [], n = Ra(t), r = ((i = e.prefs) == null ? void 0 : i.sttModelId) || "", a = n.find((c) => c.id === r || c.modelRef === r) || Th(n), o = ((l = e.prefs) == null ? void 0 : l.method) || "phone";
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
    return a && ao(a) ? { method: "model", sttModel: a, note: null } : {
      method: "phone",
      sttModel: null,
      note: e.phoneAvailable ? "No speech model is on this subscription. Using the phone microphone." : "No speech model is on this subscription."
    };
  if (e.preferWorkload && a && ao(a))
    return { method: "model", sttModel: a, note: null };
  if (e.phoneAvailable) return { method: "phone", sttModel: a, note: null };
  if (a) {
    const c = Yi(a).includes("whisper");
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
function yo(e) {
  try {
    const t = e.getItem(Gi);
    if (t === "1") return !0;
    if (t === "0") return !1;
  } catch {
  }
  return null;
}
function Eh(e, t) {
  try {
    e.setItem(Gi, t ? "1" : "0");
  } catch {
  }
}
function Rh(e) {
  return e.stored != null ? null : e.narrow && e.threadOpen ? !0 : null;
}
function Ph(e) {
  return e.leftTarget ? "cancel" : "commit";
}
function bo(e, t, n) {
  return t < e.left || t > e.right || n < e.top || n > e.bottom;
}
function Lh(e) {
  try {
    const t = e.getItem(Ki);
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
function Uh(e, t) {
  try {
    e.setItem(Ki, JSON.stringify(t));
  } catch {
  }
}
function $h() {
  return !1;
}
const Ji = /* @__PURE__ */ new Set(["ended", "idle", "error", "failed"]);
function Bh(e, t) {
  return ("filename" in e && typeof e.filename == "string" ? e.filename.trim() : "") || `Attachment ${t + 1}`;
}
function vo(e, t) {
  var o;
  const n = t == null ? void 0 : t.trim();
  if (!n) return null;
  const r = e.find((i) => i.id === n);
  if (!r || r.type !== "agent" && r.type !== "asset_agent") return null;
  const a = (r.agentId || r.id).trim();
  return a ? { agentId: a, virtualEmployeeId: ((o = r.virtualEmployeeId) == null ? void 0 : o.trim()) || null } : null;
}
function Dh(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n != null && n.callSid && !(n.status && Ji.has(n.status)))
      return n;
  }
  return null;
}
function Oh(e) {
  var t;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (r != null && r.callSid)
      return ((t = r.errorMessage) == null ? void 0 : t.trim()) || null;
  }
  return null;
}
function Fh(e, t) {
  var l, c, d, p, f, b, C;
  const n = Dh(e), r = !!(t != null && t.callSid && t.status && !Ji.has(t.status)), a = n == null ? void 0 : n.dialIn, o = ((l = a == null ? void 0 : a.phoneDisplay) == null ? void 0 : l.trim()) || ((c = a == null ? void 0 : a.phoneE164) == null ? void 0 : c.trim()) || null, i = ((d = a == null ? void 0 : a.accessCode) == null ? void 0 : d.trim()) || null;
  return {
    active: !!n || r,
    status: (n == null ? void 0 : n.status) || r && (t == null ? void 0 : t.status) || null,
    agentId: (n == null ? void 0 : n.agentId) || (t == null ? void 0 : t.agentId) || null,
    callSid: (n == null ? void 0 : n.callSid) || r && (t == null ? void 0 : t.callSid) || null,
    toMasked: ((p = n == null ? void 0 : n.toMasked) == null ? void 0 : p.trim()) || null,
    dialIn: o || i ? { phone: o, accessCode: i } : null,
    error: n ? ((f = n.errorMessage) == null ? void 0 : f.trim()) || ((b = t == null ? void 0 : t.errorMessage) == null ? void 0 : b.trim()) || null : ((C = t == null ? void 0 : t.errorMessage) == null ? void 0 : C.trim()) || Oh(e)
  };
}
function Mr() {
  return window;
}
function va() {
  if (typeof window > "u") return !1;
  const e = Mr();
  return !!(e.SpeechRecognition || e.webkitSpeechRecognition);
}
function Xi() {
  var e;
  return typeof window > "u" ? !1 : typeof ((e = Mr().ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
function Er(e) {
  var n;
  const t = (n = Mr().ReactNativeWebView) == null ? void 0 : n.postMessage;
  t && t(JSON.stringify(e));
}
function Qi(e) {
  if (typeof e == "string")
    try {
      const t = JSON.parse(e);
      return t && typeof t == "object" ? t : null;
    } catch {
      return null;
    }
  return e && typeof e == "object" ? e : null;
}
function jh(e = 1500) {
  return va() ? Promise.resolve(!0) : Xi() ? new Promise((t) => {
    let n = !1;
    const r = (i) => {
      n || (n = !0, window.removeEventListener("message", a), clearTimeout(o), t(i));
    }, a = (i) => {
      const l = Qi(i.data);
      (l == null ? void 0 : l.type) === "speechAvailability" && r(l.available === !0);
    }, o = setTimeout(() => r(!1), e);
    window.addEventListener("message", a), Er({ type: "speechProbe" });
  }) : Promise.resolve(!1);
}
function qh(e) {
  const t = Mr(), n = t.SpeechRecognition || t.webkitSpeechRecognition;
  if (!n) throw new Error("Speech recognition is not available on this device.");
  const r = new n();
  r.lang = e || "en-US", r.continuous = !0, r.interimResults = !0;
  let a = "", o = null;
  return r.onresult = (i) => {
    var d, p;
    const l = [], c = i.results;
    if (c) {
      for (let f = 0; f < c.length; f++) {
        const b = (p = (d = c[f]) == null ? void 0 : d[0]) == null ? void 0 : p.transcript;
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
function Hh(e) {
  return new Promise((t, n) => {
    let r = !1;
    const a = (l, c) => {
      r || (r = !0, window.removeEventListener("message", o), clearTimeout(i), l ? n(l) : t(c));
    }, o = (l) => {
      const c = Qi(l.data);
      if (!(!c || c.type !== "speechResult" || c.requestId !== e)) {
        if (typeof c.error == "string" && c.error) {
          a(new Error(c.error), "");
          return;
        }
        a(null, typeof c.text == "string" ? c.text : "");
      }
    }, i = setTimeout(() => a(new Error("Speech recognition timed out."), ""), 2e4);
    window.addEventListener("message", o), Er({ type: "speechStart", requestId: e });
  });
}
function Wh(e) {
  Er({ type: "speechStop", requestId: e });
}
function _o(e) {
  Er({ type: "speechCancel", requestId: e });
}
function zh() {
  return typeof MediaRecorder > "u" ? "audio/webm" : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "audio/webm";
}
function Vh(e) {
  const t = e.now ?? (() => Date.now()), { recorder: n, releaseStream: r, mimeType: a } = e, o = [], i = t();
  let l = () => {
  }, c = () => {
  };
  const d = new Promise((_, m) => {
    l = _, c = m;
  });
  let p = !1, f = !1;
  const b = (_) => {
    p || (p = !0, r(), _ ? c(_) : l(new Blob(o, { type: n.mimeType || a })));
  };
  n.ondataavailable = (_) => {
    _.data.size && o.push(_.data), e.onChunk && _.data.size && _.data.arrayBuffer().then((m) => {
      var S;
      return (S = e.onChunk) == null ? void 0 : S.call(e, m);
    }).catch(() => {
    });
  }, n.onerror = () => b(new Error("Recording failed.")), n.onstop = () => b();
  const C = () => {
    if (!(f || p))
      if (f = !0, n.state !== "inactive")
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
async function Kh(e) {
  var o;
  if (typeof navigator > "u" || !((o = navigator.mediaDevices) != null && o.getUserMedia))
    throw new Rt("mic-unavailable");
  if (typeof MediaRecorder > "u")
    throw new Rt("mic-unavailable");
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  } catch (i) {
    throw new Rt(fu(i));
  }
  const n = zh(), r = new MediaRecorder(
    t,
    MediaRecorder.isTypeSupported(n) ? { mimeType: n } : void 0
  ), a = Vh({
    recorder: r,
    mimeType: n,
    releaseStream: () => t.getTracks().forEach((i) => i.stop()),
    onChunk: e == null ? void 0 : e.onChunk
  });
  return r.start(e != null && e.onChunk ? 250 : void 0), a;
}
async function Gh(e, t) {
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
function gt(e, t) {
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
function Yh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...gt(t, e), children: /* @__PURE__ */ s("path", { d: "M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.4-8.4a3.7 3.7 0 1 1 5.2 5.2l-8.4 8.4a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" }) });
}
function Zi({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...gt(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "9", y: "2.5", width: "6", height: "11", rx: "3" }),
    /* @__PURE__ */ s("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }),
    /* @__PURE__ */ s("path", { d: "M12 18v3.5" })
  ] });
}
function el({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...gt(t, e), children: /* @__PURE__ */ s("path", { d: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" }) });
}
function _a({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...gt(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M4 9.5h3l4-3.5v12l-4-3.5H4z" }),
    /* @__PURE__ */ s("path", { d: "M15 9.2a4 4 0 0 1 0 5.6" }),
    /* @__PURE__ */ s("path", { d: "M17.8 6.6a7.6 7.6 0 0 1 0 10.8" })
  ] });
}
function tl({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...gt(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ s("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] });
}
function xo({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...gt(t, e), children: [
    /* @__PURE__ */ s("path", { d: "M12 20V4" }),
    /* @__PURE__ */ s("path", { d: "m5.5 10.5 6.5-6.5 6.5 6.5" })
  ] });
}
function Jh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...gt(t, e), children: /* @__PURE__ */ s("path", { d: "M4 7h16M4 12h16M4 17h10" }) });
}
function Xh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...gt(t, e), children: /* @__PURE__ */ s("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }) });
}
function Qh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...gt(t, e), children: /* @__PURE__ */ s("path", { d: "M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z" }) });
}
function Zh({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ s("svg", { ...gt(t, e), children: /* @__PURE__ */ s("path", { d: "M12 5v14M5 12h14" }) });
}
function ef({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...gt(t, e), children: [
    /* @__PURE__ */ s("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ s("path", { d: "m16 16 4 4" })
  ] });
}
function tf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...gt(t, e), strokeWidth: 0, fill: "currentColor", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "5.5", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "1.6" }),
    /* @__PURE__ */ s("circle", { cx: "12", cy: "18.5", r: "1.6" })
  ] });
}
function nf({ className: e, size: t = 16 }) {
  return /* @__PURE__ */ u("svg", { ...gt(t, e), children: [
    /* @__PURE__ */ s("rect", { x: "3", y: "4.5", width: "18", height: "4.5", rx: "1.2" }),
    /* @__PURE__ */ s("path", { d: "M5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18.5V9" }),
    /* @__PURE__ */ s("path", { d: "M10 13h4" })
  ] });
}
const Io = ["low", "high", "xhigh"];
function nl(e) {
  if (!(e != null && e.length)) return [...Io];
  const t = Io.filter((n) => e.includes(n));
  return t.length ? [...t] : [...e];
}
function br(e) {
  return e === "xhigh" ? "xHigh" : e === "none" ? "None" : e.charAt(0).toUpperCase() + e.slice(1);
}
function rl(e, t) {
  const n = nl(t);
  return e && n.includes(e) ? e : n[n.length - 1];
}
function rf(e) {
  return e === "clear_queue" || e === "off" ? e : "skip_current";
}
function af(e) {
  return e !== "off";
}
function sf(e) {
  return e === "clear_queue";
}
const na = {
  speaking: !1,
  text: null,
  turnId: null,
  agentId: null,
  audioUrl: null,
  chunk: null
};
function of(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.index === t.index && e.status === t.status && e.from === t.from && e.to === t.to;
}
function lf(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  let a = { ...na }, o = !1, i = !1;
  const l = (_) => _ ?? "__default__", c = (_) => {
    const m = { ...a, ..._ };
    m.speaking === a.speaking && m.text === a.text && m.turnId === a.turnId && m.agentId === a.agentId && m.audioUrl === a.audioUrl && of(m.chunk, a.chunk) || (a = m, r.forEach((S) => {
      try {
        S(a);
      } catch {
      }
    }));
  };
  function d(_) {
    const m = l(_);
    let S = t.get(m);
    return S || (S = e.createController(_), t.set(m, S)), S;
  }
  function p(_, m) {
    return _.chunk ? { ..._.chunk, status: m } : null;
  }
  async function f() {
    var _, m;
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
              y ? (c({ audioUrl: y.audioUrl }), await g.playPrepared(y.audioUrl)) : (await g.speak(S.text, { forceRecreate: !0 }), c({ audioUrl: ((_ = g.getState) == null ? void 0 : _.call(g).audioUrl) ?? null }));
            } else
              await g.speak(S.text, { forceRecreate: !0 }), c({ audioUrl: ((m = g.getState) == null ? void 0 : m.call(g).audioUrl) ?? null });
          } catch (g) {
            console.warn("[chat] auto-speak chunk failed", g);
          }
          S.chunk && c({ chunk: p(S, "done") });
        }
      } finally {
        o = !1, n.length === 0 && c({ ...na });
      }
    }
  }
  const b = () => {
    for (const _ of t.values())
      try {
        _.cancel();
      } catch {
      }
  }, C = () => {
    var _;
    for (const m of n)
      try {
        (_ = m.prepareAbort) == null || _.abort();
      } catch {
      }
  };
  return {
    speak(_, m, S = null, g = null) {
      var A;
      const y = String(_ || "").trim();
      if (!y) return;
      i = !1;
      const v = l(m);
      if (!(!!S && n.some((O) => l(O.agentId) === v && O.turnId === S))) {
        for (let O = n.length - 1; O >= 0; O -= 1)
          if (l(n[O].agentId) === v) {
            try {
              (A = n[O].prepareAbort) == null || A.abort();
            } catch {
            }
            n.splice(O, 1);
          }
      }
      const w = { text: y, agentId: m, turnId: S, chunk: g };
      if (e.parallel !== !1) {
        const O = d(m);
        if (typeof O.prepare == "function") {
          const U = typeof AbortController < "u" ? new AbortController() : void 0;
          w.prepareAbort = U, w.prepared = O.prepare(y, { signal: U == null ? void 0 : U.signal }).catch(() => null);
        }
      }
      n.push(w), f();
    },
    interrupt() {
      var m;
      const _ = rf(((m = e.getInterruptPolicy) == null ? void 0 : m.call(e)) ?? "skip_current");
      af(_) && (b(), sf(_) && (C(), n.length = 0));
    },
    cancel() {
      i = !0, C(), n.length = 0, b(), c({ ...na });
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
const al = "anx-chat-auto-voice";
function Ly(e = !1) {
  try {
    const t = localStorage.getItem(al);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function Uy(e) {
  try {
    localStorage.setItem(al, e ? "1" : "0");
  } catch {
  }
}
function sl(e) {
  const t = (e.id || "").trim();
  return t || `${e.role || "assistant"}:${(e.text || "").slice(0, 64)}`;
}
function cf(e) {
  const t = e.trim();
  let n = 5381;
  for (let r = 0; r < t.length; r += 1)
    n = (n << 5) + n + t.charCodeAt(r) | 0;
  return `${t.length}:${n}`;
}
function ol(e) {
  const {
    conversationId: t,
    agentId: n,
    createController: r,
    getInterruptPolicy: a,
    turns: o,
    streaming: i,
    autoVoice: l,
    enabled: c = !0,
    chunkingConfig: d = mu,
    idleTimeoutMs: p = 15 * 60 * 1e3,
    store: f = wt
  } = e, b = V(r);
  b.current = r;
  const C = V(a);
  C.current = a;
  const _ = V(n);
  _.current = n;
  const m = V(t);
  m.current = t;
  const S = V(d);
  S.current = d;
  const g = V(null);
  g.current === null && (g.current = lf({
    createController: (R) => b.current(R),
    getInterruptPolicy: () => {
      var R;
      return ((R = C.current) == null ? void 0 : R.call(C)) ?? "skip_current";
    },
    parallel: S.current.parallel
  }));
  const y = g.current, [v, x] = N(() => y.getState());
  W(() => y.subscribe((P) => {
    x(P);
    const $ = m.current;
    $ && (P.speaking && P.text ? f.speakingStart($, P.turnId ?? "", P.text, {
      agentId: P.agentId,
      source: "auto",
      chunk: P.chunk,
      audioUrl: P.audioUrl
    }) : f.speakingEnd($, { source: "auto" }), P.chunk && f.chunkProgress($, P.chunk, P.audioUrl));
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
  const w = V(/* @__PURE__ */ new Map()), A = V(/* @__PURE__ */ new Map());
  W(() => {
    var oe;
    if (!l || !c) return;
    const R = o[o.length - 1];
    if (!R || R.role !== "assistant" || !((oe = R.text) != null && oe.trim())) return;
    const P = R.text.trim(), $ = sl(R), D = m.current, T = cf(P);
    if (!i && D && f.isSpoken(D, T)) return;
    const B = o.lastIndexOf(R), X = [...o.slice(0, B)].reverse().find((ce) => ce.role === "user");
    if (D && X && !f.isLocalUserTurn(D, pu(X.text || ""))) {
      f.markSpoken(D, T);
      return;
    }
    if (D && f.isStandby(p)) {
      f.markSpoken(D, T);
      return;
    }
    let K = w.current.get($) ?? 0;
    const me = gu(P, S.current).length;
    let G = A.current.get($) ?? 0;
    for (; ; ) {
      const ce = yu(P, K, i, S.current);
      if (!ce) break;
      K = ce.to, w.current.set($, K);
      const ge = G;
      if (G += 1, A.current.set($, G), ce.skip) {
        D && f.chunkProgress(D, {
          index: ge,
          total: me,
          from: ce.from,
          to: ce.to,
          status: "done"
        });
        continue;
      }
      y.speak(ce.text, _.current, R.id ?? null, {
        index: ge,
        total: me,
        from: ce.from,
        to: ce.to
      });
    }
    !i && K >= P.length && D && f.markSpoken(D, T);
  }, [l, c, i, o, y, f, p]);
  const [O, U] = N(() => l && f.isStandby(p));
  W(() => {
    var T;
    const R = () => U(l && f.isStandby(p));
    R();
    const P = f.getLastLocalActivityAt();
    if (P == null) return;
    const $ = Math.max(0, P + p - Date.now()), D = setTimeout(R, $ + 1e3);
    return (T = D.unref) == null || T.call(D), () => clearTimeout(D);
  }, [f, p, o, i, l]);
  const E = ae(() => {
    y.cancel();
  }, [y]), k = ae(() => {
    y.interrupt();
  }, [y]);
  return {
    queue: y,
    speaking: v.speaking,
    speakingText: v.text,
    speakingTurnId: v.turnId,
    cancel: E,
    interrupt: k,
    standby: O
  };
}
const uf = "Hi, this is how I sound.";
function hr(e) {
  return e instanceof Error ? e.message : String(e ?? "");
}
function il({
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
  const [f, b] = N(null), [C, _] = N([]), [m, S] = N([]), [g, y] = N(!1), [v, x] = N(null), [w, A] = N(""), [O, U] = N(""), [E, k] = N(!1), [R, P] = N(!1), [$, D] = N(null), [T, B] = N(null), X = V(null), K = ae(() => {
    const Y = X.current;
    if (Y) {
      try {
        Y.pause(), Y.src = "";
      } catch {
      }
      X.current = null;
    }
  }, []);
  W(() => {
    if (!e) return;
    let Y = !1;
    return y(!0), x(null), D(null), B(null), (async () => {
      try {
        const [z, re] = await Promise.all([
          r ? bu(n, { agentId: r, virtualAgentId: a }).catch(() => null) : Promise.resolve(null),
          Ui(n, "tts").catch(() => [])
        ]);
        if (Y) return;
        b(z), _(re), A((z == null ? void 0 : z.ttsModelId) ?? ""), U((z == null ? void 0 : z.ttsVoicePreset) ?? "");
      } catch (z) {
        Y || x(hr(z) || "Could not load voice settings.");
      } finally {
        Y || y(!1);
      }
    })(), () => {
      Y = !0;
    };
  }, [e, n, r, a]), W(() => {
    if (!e) return;
    const Y = w || (f == null ? void 0 : f.effectiveTtsModelId) || i || "";
    if (!n || !Y) {
      S([]);
      return;
    }
    let z = !1;
    return vu(n, { modelId: Y }).then((re) => {
      z || S(re.voices);
    }).catch(() => {
      z || S([]);
    }), () => {
      z = !0;
    };
  }, [e, n, w, f == null ? void 0 : f.effectiveTtsModelId, i]), W(() => K, [K, w]);
  const me = (f == null ? void 0 : f.canAdjust) !== !1 && !!r, G = !!(f != null && f.ttsModelId), oe = he(
    () => {
      var Y;
      return w || (f == null ? void 0 : f.effectiveTtsModelId) || i || ((Y = C.find((z) => z.runnable !== !1)) == null ? void 0 : Y.id) || "";
    },
    [w, f == null ? void 0 : f.effectiveTtsModelId, i, C]
  ), ce = he(
    () => O || (w ? "" : f == null ? void 0 : f.effectiveVoicePreset) || (w ? "" : l) || "",
    [O, w, f == null ? void 0 : f.effectiveVoicePreset, l]
  ), ge = he(() => {
    const Y = m.map((re) => ({ id: re.id, title: re.title || re.id })), z = O.trim();
    return z && !Y.some((re) => re.id === z) && Y.unshift({ id: z, title: `${z} (custom)` }), Y;
  }, [m, O]), fe = ae(async () => {
    if (!(!n || !r)) {
      k(!0), D(null), B(null);
      try {
        const Y = w ? await _u(n, {
          agentId: r,
          ttsModelId: w,
          ttsVoicePreset: O.trim() || null,
          virtualAgentId: a
        }) : await so(n, { agentId: r, virtualAgentId: a });
        b(Y), A((Y == null ? void 0 : Y.ttsModelId) ?? ""), U((Y == null ? void 0 : Y.ttsVoicePreset) ?? ""), B(w ? "Voice saved." : "Reset to the agent default."), p == null || p();
      } catch (Y) {
        D(hr(Y) || "Could not save voice settings.");
      } finally {
        k(!1);
      }
    }
  }, [n, r, a, w, O, p]), ve = ae(async () => {
    if (!(!n || !r)) {
      k(!0), D(null), B(null);
      try {
        const Y = await so(n, { agentId: r, virtualAgentId: a });
        b(Y), A(""), U(""), B("Reset to the agent default."), p == null || p();
      } catch (Y) {
        D(hr(Y) || "Could not reset voice settings.");
      } finally {
        k(!1);
      }
    }
  }, [n, r, a, p]), se = ae(async () => {
    if (!(!n || !oe)) {
      K(), P(!0), D(null), B(null);
      try {
        const Y = await xu(
          n,
          {
            model: oe,
            text: uf,
            voice: ce || void 0,
            voiceSampleRef: w ? void 0 : c ?? void 0,
            voiceSampleTranscript: w ? void 0 : d ?? void 0
          },
          { intervalMs: 800, maxAttempts: 60 }
        );
        if (!Y.ok) {
          D(Y.errorMessage || "The voice test failed.");
          return;
        }
        X.current = await Iu(Y.audioUrl);
      } catch (Y) {
        D(hr(Y) || "The voice test failed.");
      } finally {
        P(!1);
      }
    }
  }, [
    n,
    oe,
    ce,
    w,
    c,
    d,
    K
  ]);
  if (!e) return null;
  const Je = C.find((Y) => Y.id === oe) ?? null, rt = (Je == null ? void 0 : Je.displayName) || oe || "—";
  return /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: t, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      className: "nexus-chat__sheet nexus-chat__context-panel nexus-chat__tts-dialog",
      role: "dialog",
      "aria-label": "Voice settings",
      onClick: (Y) => Y.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
          /* @__PURE__ */ s("strong", { children: o ? `Voice · ${o}` : "Voice settings" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: t, "aria-label": "Close", children: "×" })
        ] }),
        g ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading voice settings…" }) : null,
        v ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: v }) : null,
        g ? null : /* @__PURE__ */ u(It, { children: [
          /* @__PURE__ */ u("section", { className: "nexus-chat__context-section", children: [
            /* @__PURE__ */ s("h4", { children: G ? "Custom voice" : "Agent default" }),
            /* @__PURE__ */ u("div", { className: "nexus-chat__muted", children: [
              rt,
              ce ? ` · ${ce}` : ""
            ] }),
            !G && (f != null && f.effectiveTtsModelId) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "From the agent profile." }) : null,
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
                  value: w,
                  disabled: E || !n,
                  onChange: (Y) => {
                    A(Y.target.value), U("");
                  },
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Use agent default" }),
                    C.map((Y) => /* @__PURE__ */ s("option", { value: Y.id, children: Y.displayName || Y.id }, Y.id))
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
                  value: O,
                  disabled: E || !n || !oe,
                  onChange: (Y) => U(Y.target.value),
                  children: [
                    /* @__PURE__ */ s("option", { value: "", children: "Model default" }),
                    ge.map((Y) => /* @__PURE__ */ s("option", { value: Y.id, children: Y.title }, Y.id))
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
                  onClick: () => void fe(),
                  children: E ? "Saving…" : "Save"
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: E || !n || !G,
                  onClick: () => void ve(),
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
              disabled: R || !n || !oe,
              onClick: () => void se(),
              children: R ? "Testing…" : "Test voice"
            }
          ) }),
          $ ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: $ }) : null,
          T ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: T }) : null
        ] })
      ]
    }
  ) });
}
function Co(e) {
  return e instanceof Error ? e.message : e == null ? "" : String(e);
}
function ko({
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
  onCancelQueue: b,
  onQueued: C,
  onNexusReply: _,
  onTransportFailure: m,
  modelOverride: S,
  reasoningEffort: g = null,
  reasoningLevels: y = null,
  onReasoningEffort: v,
  autoVoice: x = !1,
  onToggleAutoVoice: w,
  autoSpeak: A = !0,
  ttsEnabled: O = !0,
  idleTimeoutMs: U,
  speakFallback: E = null,
  chunkingConfig: k,
  voiceInterruptPolicy: R = "skip_current",
  textScaleDelta: P = 0,
  onTextScaleDelta: $,
  dictationEnabled: D = !0,
  dictationMethod: T = "phone",
  sttModelId: B = null,
  sttLive: X = !1,
  grantMissing: K = !1,
  dictationNote: me = null,
  commandClient: G,
  onOpenFile: oe,
  callsEnabled: ce = !0,
  onRegisterDraftSetter: ge
}) {
  var Tt, bt, Mt;
  const [fe, ve] = N(""), [se, Je] = N([]), [rt, Y] = N(null), [z, re] = N(null), [de, ke] = N("idle"), ye = V(null), qe = V(null), Ue = V(null), ct = V({
    agentId: null,
    virtualEmployeeId: null
  }), Kt = V(R);
  Kt.current = R;
  const nt = V(null), He = V(null), Lt = V(null);
  W(() => {
    if (ge)
      return ge((L) => {
        ve((J) => Vi(J, L));
      }), () => ge(null);
  }, [ge]), W(() => {
    const L = Ue.current;
    L && (L.style.height = "auto", L.style.height = `${Math.min(L.scrollHeight, 160)}px`);
  }, [fe]);
  const Ct = he(() => {
    if (rt == null) return [];
    const L = rt.toLowerCase();
    return t.filter((J) => J.name.toLowerCase().includes(L)).slice(0, 8);
  }, [t, rt]), Ut = (L) => {
    const J = L.match(/@([^\s@[]*)$/);
    Y(J ? J[1] : null);
  }, Fe = ae(async (L = !1) => {
    var st;
    const J = fe.trim();
    if (!J && !se.length) return;
    const be = Cu(J).cleanText || J, Ie = (De, Xe, Ye) => {
      i.enqueue({
        threadKey: l,
        text: be,
        attachmentRefs: se,
        modelOverride: S || void 0,
        reasoningEffort: g,
        localTurnId: Ye,
        hold: De,
        ...Xe ? { lastError: Xe } : {}
      }) && (Ye && e.discardLocalUnsentTurns([Ye]), ve(""), Je([]), C == null || C());
    };
    if (a && !L) {
      Ie("streaming");
      return;
    }
    let Be;
    try {
      x && ((st = nt.current) == null || st.interrupt()), Be = await e.sendMessage(be, {
        conversationId: n || void 0,
        contactId: r || void 0,
        attachments: se.length ? se : void 0,
        ...S ? { modelOverride: S } : {},
        ...g ? { reasoningEffort: g } : {},
        ...p ? { bypassFallback: !0 } : {},
        ...x ? { voiceMode: !0 } : {},
        ...L ? { deliveryMode: "steer" } : {}
      });
    } catch (De) {
      Be = { ok: !1, code: "exception", message: De instanceof Error ? De.message : "Nexus could not be reached. Try again shortly." };
    }
    if (Be.ok) {
      ve(""), Je([]), Be.transport !== "fallback" && (_ == null || _());
      return;
    }
    if (!ku({ code: Be.code, message: Be.message })) return;
    const je = Be.localTurnId || Nu(e.getState().turns);
    Ie("unreachable", Be.message, je), m == null || m();
  }, [
    p,
    e,
    r,
    n,
    S,
    _,
    C,
    m,
    se,
    g,
    i,
    a,
    fe,
    l
  ]), Re = async (L) => {
    if (!(L != null && L.length)) return;
    re(null);
    const J = Mu("conversation", {
      conversationId: n || void 0
    }), Z = [];
    for (const be of Array.from(L))
      try {
        const Ie = await e.uploadAttachment(be, J);
        Ie != null && Ie.descriptor && Z.push(Ie.descriptor);
      } catch (Ie) {
        re(Ie instanceof Error ? Ie.message : String(Ie));
      }
    Je((be) => [...be, ...Z]), ye.current && (ye.current.value = "");
  }, Gt = (L) => {
    const J = `@[${L.name}](${L.id}) `;
    ve((Z) => Z.replace(/@([^\s@[]*)$/, J)), Y(null);
  }, ut = ae((L) => {
    const J = L.trim();
    J && ve((Z) => Z ? `${Z} ${J}` : J);
  }, []), Ge = ae(async () => {
    if (!He.current) {
      if (K) {
        re("Sign in with Nexus to chat.");
        return;
      }
      Lt.current = null, re(null), ke("recording");
      try {
        if (T === "phone" && (va() || Xi()))
          if (va()) {
            const J = qh(typeof navigator < "u" ? navigator.language : "en-US");
            He.current = {
              cancel: () => J.abort(),
              finish: async (Z) => {
                if (!Z) {
                  J.abort();
                  return;
                }
                const be = J.stop();
                ut(be);
                const Ie = Zr({
                  liveText: be,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1,
                  recognitionError: J.error()
                });
                if (Ie.action === "fail") throw new Rt(Ie.code);
              }
            };
          } else {
            const J = `stt_${Date.now()}`, Z = Hh(J);
            Z.catch((be) => {
              console.warn("anx.chat.dictation native speech ended", be);
            }), He.current = {
              cancel: () => _o(J),
              finish: async (be) => {
                if (!be) {
                  _o(J);
                  return;
                }
                Wh(J);
                const Ie = await Z;
                ut(Ie);
                const Be = Zr({
                  liveText: Ie,
                  blobBytes: 0,
                  captureMs: 0,
                  rail: "phone",
                  hasSpeechModel: !1
                });
                if (Be.action === "fail") throw new Rt(Be.code);
              }
            };
          }
        else {
          if (T === "phone")
            throw new Rt("speech-unavailable", { message: me });
          {
            let J = "", Z = null;
            if (X && G && B && T !== "direct") {
              const Ie = await wu(G, { modelId: B }), Be = Array.isArray(Ie.endpoints) ? Ie.endpoints[0] : null;
              Ie.token && Be && (Z = Su({
                wsUrl: Be,
                token: Ie.token,
                modelId: Ie.modelId || B,
                onPartial: (je) => {
                  J = je;
                },
                onFinal: (je) => {
                  J = `${J} ${je}`.trim();
                }
              }));
            }
            const be = await Kh({
              onChunk: Z ? (Ie) => Z == null ? void 0 : Z.send(Ie) : void 0
            });
            He.current = {
              cancel: () => {
                be.cancel(), Z == null || Z.close();
              },
              finish: async (Ie) => {
                var Xe;
                if (!Ie) {
                  be.cancel(), Z == null || Z.close();
                  return;
                }
                const Be = be.elapsedMs(), je = await be.stop();
                Z == null || Z.close();
                const st = Zr({
                  liveText: J,
                  blobBytes: je.size,
                  captureMs: Be,
                  rail: T === "direct" ? "direct" : "model",
                  hasSpeechModel: !!(G && B)
                });
                if (st.action === "fail")
                  throw new Rt(
                    st.code,
                    st.code === "no-speech-model" ? { message: me } : {}
                  );
                if (st.action === "insert") {
                  ut(st.text);
                  return;
                }
                if (st.action === "send-audio") {
                  const Ye = await Gh(je, "voice-message.webm"), Qe = await e.sendMessage("Voice message", {
                    conversationId: n || void 0,
                    contactId: r || void 0,
                    attachments: [Ye],
                    ...S ? { modelOverride: S } : {},
                    ...g ? { reasoningEffort: g } : {},
                    bypassFallback: !0
                  });
                  if (!Qe.ok) throw new Error(Qe.message || "Could not send the recording.");
                  return;
                }
                ke("working");
                let De;
                try {
                  De = await Au(G, {
                    modelId: B,
                    audioBlob: je
                  });
                } catch (Ye) {
                  const Qe = Co(Ye);
                  throw console.warn("anx.chat.dictation transcribe failed", Qe), new Rt(Tu(Ye));
                }
                if (!((Xe = De.text) != null && Xe.trim())) throw new Rt("no-transcript");
                ut(De.text);
              }
            };
          }
        }
        const L = Lt.current;
        if (L && He.current) {
          const J = He.current;
          He.current = null, await J.finish(L === "commit"), ke("idle");
        }
      } catch (L) {
        He.current = null, ke("idle");
        const J = Co(L) || "Could not start the microphone.";
        console.warn("anx.chat.dictation start failed", J), re(J);
      }
    }
  }, [
    ut,
    e,
    G,
    r,
    n,
    T,
    me,
    K,
    S,
    g,
    X,
    B
  ]), Se = ae(async (L) => {
    const J = He.current;
    if (He.current = null, !J) {
      Lt.current = L ? "commit" : "cancel", ke("idle");
      return;
    }
    ke(L ? "working" : "idle");
    try {
      await J.finish(L);
    } catch (Z) {
      const be = Z instanceof Error ? Z.message : "Speech recognition failed.";
      console.warn("anx.chat.dictation finish failed", be), re(be);
    } finally {
      ke("idle");
    }
  }, []), Yt = (L) => {
    if (L.button === 0) {
      L.preventDefault();
      try {
        L.currentTarget.setPointerCapture(L.pointerId);
      } catch {
      }
      Ge();
    }
  }, $e = (L) => {
    if (de !== "recording" && de !== "cancel") return;
    const J = L.currentTarget.getBoundingClientRect(), Z = bo(J, L.clientX, L.clientY);
    ke(Z ? "cancel" : "recording");
  }, pe = (L) => {
    const J = L.currentTarget.getBoundingClientRect(), Z = bo(J, L.clientX, L.clientY);
    Se(Ph({ leftTarget: Z }) === "commit");
  }, at = Hi(e), [$t, q] = N(!1), [te, At] = N(!1), we = Fh(at.calls, e.getVoiceSurface()), Ee = vo(t, r);
  ct.current = {
    agentId: (Ee == null ? void 0 : Ee.agentId) ?? r ?? null,
    virtualEmployeeId: (Ee == null ? void 0 : Ee.virtualEmployeeId) ?? null
  };
  const Bt = V(E);
  Bt.current = E;
  const We = ol({
    conversationId: n ?? null,
    agentId: (Ee == null ? void 0 : Ee.agentId) ?? r ?? null,
    createController: (L) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const J = ct.current, Z = Bt.current;
      return e.createSpeakTurn({
        agentId: L,
        virtualAgentId: (J == null ? void 0 : J.virtualEmployeeId) ?? null,
        fallbackModelId: (Z == null ? void 0 : Z.modelId) ?? null,
        fallbackVoiceId: (Z == null ? void 0 : Z.voiceId) ?? null,
        fallbackVoiceSampleRef: (Z == null ? void 0 : Z.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (Z == null ? void 0 : Z.voiceSampleTranscript) ?? null
      });
    },
    getInterruptPolicy: () => Kt.current,
    turns: at.turns,
    streaming: !!a,
    autoVoice: x,
    enabled: A,
    idleTimeoutMs: U,
    chunkingConfig: k
  });
  nt.current = We;
  const ue = ae(
    async (L) => {
      if (q(!1), !ce) return;
      const J = vo(t, r);
      if (!J) {
        const Z = "Open an agent conversation before starting a call.";
        console.warn("anx.chat.call start skipped", { reason: "no-agent" }), re(Z);
        return;
      }
      re(null);
      try {
        L === "browser" ? await e.startBrowserCall({
          agentId: J.agentId,
          conversationId: n || void 0,
          virtualAgentId: J.virtualEmployeeId
        }) : L === "phone" ? await e.createOutboundCall({
          agentId: J.agentId,
          conversationId: n || void 0,
          virtualAgentId: J.virtualEmployeeId
        }) : await e.prepareInboundCall(J.agentId);
      } catch (Z) {
        const be = Z instanceof Error ? Z.message : "The call could not start.";
        console.warn("anx.chat.call start failed", { mode: L, message: be }), re(be);
      }
    },
    [ce, e, r, t, n]
  ), H = ae(async () => {
    q(!1);
    const L = we.agentId, J = we.callSid;
    if (!(!L || !J)) {
      re(null);
      try {
        await e.endCall({ agentId: L, callSid: J });
      } catch (Z) {
        const be = Z instanceof Error ? Z.message : "Could not end the call.";
        console.warn("anx.chat.call end failed", { message: be }), re(be);
      }
    }
  }, [we.agentId, we.callSid, e]), kt = {
    attachments: {
      pending: se.map((L, J) => ({ name: Bh(L, J) })),
      pick: () => {
        var L;
        return (L = ye.current) == null ? void 0 : L.click();
      },
      remove: (L) => Je((J) => J.filter((Z, be) => be !== L))
    },
    dictation: {
      phase: de,
      note: me,
      onPointerDown: Yt,
      onPointerMove: $e,
      onPointerUp: pe,
      onPointerCancel: () => void Se(!1)
    },
    call: {
      supported: !!(ce && Ee),
      active: we.active,
      status: we.status,
      toMasked: we.toMasked,
      dialIn: we.dialIn,
      start: ue,
      end: H
    },
    error: z || we.error
  }, dt = d > 0 ? /* @__PURE__ */ u("div", { className: "nexus-chat__queue", role: "status", "data-nexus-queue": "", children: [
    /* @__PURE__ */ s("span", { children: c || `${d} queued message${d > 1 ? "s" : ""}` }),
    /* @__PURE__ */ u("span", { className: "nexus-chat__queue-actions", children: [
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => f == null ? void 0 : f(), children: "Retry" }),
      /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Cancel queued messages", onClick: () => b == null ? void 0 : b(), children: "Cancel" })
    ] })
  ] }) : null, ft = /* @__PURE__ */ s(
    "input",
    {
      ref: ye,
      type: "file",
      multiple: !0,
      hidden: !0,
      onChange: (L) => void Re(L.target.files)
    }
  );
  if (o != null && o.composer) {
    const L = o.composer;
    return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
      dt,
      /* @__PURE__ */ s(
        L,
        {
          chat: e,
          text: fe,
          setText: ve,
          send: Fe,
          streaming: a,
          controls: kt
        }
      ),
      ft
    ] });
  }
  return /* @__PURE__ */ u("div", { className: "nexus-chat__composer", children: [
    dt,
    se.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__strip", children: se.map((L, J) => {
      const Z = L.filename || "attachment", be = L.kind === "entity" ? L.previewUrl || L.url || L.downloadUrl || null : L.kind === "inline" ? `data:${L.mimeType};base64,${L.dataBase64}` : null;
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__chip nexus-chat__chip--clickable",
          onClick: () => oe == null ? void 0 : oe({
            id: L.kind === "entity" ? L.ref : `pending-${J}`,
            name: Z,
            mimeType: "mimeType" in L ? L.mimeType : null,
            url: be
          }),
          children: Z
        },
        J
      );
    }) }) : null,
    /* @__PURE__ */ u("div", { className: "nexus-chat__composer-wrap", children: [
      Ct.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__mention-menu", role: "listbox", children: Ct.map((L) => /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: "nexus-chat__mention-item",
          onClick: () => Gt(L),
          children: [
            "@",
            L.name
          ]
        },
        L.id
      )) }) : null,
      de === "recording" || de === "cancel" ? /* @__PURE__ */ s("div", { className: "nexus-chat__record", role: "status", children: de === "cancel" ? "Release to cancel" : "Recording… release to insert, slide off to cancel" }) : null,
      /* @__PURE__ */ u("div", { className: "nexus-chat__composer-box", children: [
        /* @__PURE__ */ s(
          "textarea",
          {
            ref: Ue,
            className: "nexus-chat__input",
            value: fe,
            placeholder: a ? "Queued until the current turn finishes…" : "Message",
            rows: 1,
            onChange: (L) => {
              ve(L.target.value), Ut(L.target.value);
            },
            onKeyDown: (L) => {
              L.key === "Enter" && !L.shiftKey && (L.preventDefault(), Fe(L.metaKey || L.ctrlKey));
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
                  return (L = ye.current) == null ? void 0 : L.click();
                },
                "aria-label": "Attach files",
                title: "Attach files",
                children: /* @__PURE__ */ s(Yh, {})
              }
            ),
            D ? /* @__PURE__ */ s(
              "button",
              {
                ref: qe,
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__hold${de === "recording" ? " nexus-chat__hold--recording" : ""}${de === "cancel" ? " nexus-chat__hold--cancel" : ""}`,
                "aria-label": "Hold to talk",
                title: de === "recording" ? "Recording… release to insert" : "Hold to talk",
                disabled: de === "working",
                onPointerDown: Yt,
                onPointerMove: $e,
                onPointerUp: pe,
                onPointerCancel: () => void Se(!1),
                onContextMenu: (L) => L.preventDefault(),
                children: /* @__PURE__ */ s(Zi, {})
              }
            ) : null,
            ce ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn${we.active ? " is-on" : ""}`,
                "aria-label": we.active ? "End call" : "Call",
                title: we.active ? "End call" : "Call",
                "aria-expanded": $t,
                disabled: !kt.call.supported && !we.active,
                onClick: () => {
                  if (we.active) {
                    H();
                    return;
                  }
                  q((L) => !L);
                },
                children: /* @__PURE__ */ s(el, {})
              }
            ) : null,
            O ? /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${x ? " is-on" : ""}${We.speaking ? " is-speaking" : ""}${x && We.standby ? " is-standby" : ""}`,
                "aria-pressed": x ? "true" : "false",
                "aria-label": `Auto voice: ${x ? "on" : "off"}`,
                title: x ? "Auto voice: on" : "Auto voice: off",
                onClick: () => {
                  x && We.cancel(), w == null || w();
                },
                children: [
                  /* @__PURE__ */ s(_a, {}),
                  /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: "Auto voice" })
                ]
              }
            ) : null,
            O ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__icon-btn",
                "aria-label": "Voice settings",
                title: "Voice settings",
                onClick: () => At(!0),
                children: /* @__PURE__ */ s(tl, {})
              }
            ) : null,
            $ ? /* @__PURE__ */ u(It, { children: [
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
            y && y.length && v ? /* @__PURE__ */ s(
              "select",
              {
                className: "nexus-chat__select",
                "aria-label": "Reasoning effort",
                title: "Reasoning effort",
                value: g ?? "",
                onChange: (L) => v(L.target.value),
                children: y.map((L) => /* @__PURE__ */ s("option", { value: L, children: br(L) }, L))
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
                  re(null), e.cancelConversation({ conversationId: n }).catch((L) => re(L instanceof Error ? L.message : String(L)));
                },
                children: /* @__PURE__ */ s(Xh, {})
              }
            ) : null,
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send",
                "aria-label": a ? "Queue message" : "Send message",
                title: a ? "Queue message (⌘/Ctrl+Enter to send now)" : "Send message",
                disabled: !fe.trim() && !se.length,
                onClick: () => void Fe(),
                children: a ? /* @__PURE__ */ s(Jh, {}) : /* @__PURE__ */ s(xo, {})
              }
            ),
            a && (fe.trim() || se.length) ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__send nexus-chat__send--force",
                "aria-label": "Send now and interrupt",
                title: "Send now — interrupts the running turn",
                onClick: () => void Fe(!0),
                children: /* @__PURE__ */ s(xo, {})
              }
            ) : null
          ] })
        ] })
      ] }),
      (Tt = we.dialIn) != null && Tt.phone || (bt = we.dialIn) != null && bt.accessCode ? /* @__PURE__ */ u("div", { className: "nexus-chat__call-detail", role: "status", children: [
        we.dialIn.phone ? `Dial ${we.dialIn.phone}` : "Dial in",
        we.dialIn.accessCode ? ` · code ${we.dialIn.accessCode}` : ""
      ] }) : null,
      we.active && we.toMasked ? /* @__PURE__ */ s("div", { className: "nexus-chat__call-detail", role: "status", children: `Calling ${we.toMasked}` }) : null,
      $t && ce ? /* @__PURE__ */ u("div", { className: "nexus-chat__mention-menu", role: "menu", "aria-label": "Call", children: [
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void ue("browser"), children: "Browser call" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void ue("phone"), children: "Call my phone" }),
        /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__mention-item", onClick: () => void ue("dial-in"), children: "Dial in" })
      ] }) : null
    ] }),
    z || we.error ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: z || we.error }) : null,
    /* @__PURE__ */ s(
      il,
      {
        open: te,
        onClose: () => At(!1),
        client: G ?? null,
        agentId: (Ee == null ? void 0 : Ee.agentId) ?? r ?? null,
        virtualAgentId: (Ee == null ? void 0 : Ee.virtualEmployeeId) ?? null,
        agentName: ((Mt = t.find((L) => L.id === r)) == null ? void 0 : Mt.name) ?? null,
        fallbackModelId: (E == null ? void 0 : E.modelId) ?? null,
        fallbackVoiceId: (E == null ? void 0 : E.voiceId) ?? null,
        fallbackVoiceSampleRef: (E == null ? void 0 : E.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (E == null ? void 0 : E.voiceSampleTranscript) ?? null
      }
    ),
    ft
  ] });
}
var Un = {}, df = function() {
  return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
}, ll = {}, yt = {};
let Oa;
const hf = [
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
yt.getSymbolSize = function(t) {
  if (!t) throw new Error('"version" cannot be null or undefined');
  if (t < 1 || t > 40) throw new Error('"version" should be in range from 1 to 40');
  return t * 4 + 17;
};
yt.getSymbolTotalCodewords = function(t) {
  return hf[t];
};
yt.getBCHDigit = function(e) {
  let t = 0;
  for (; e !== 0; )
    t++, e >>>= 1;
  return t;
};
yt.setToSJISFunction = function(t) {
  if (typeof t != "function")
    throw new Error('"toSJISFunc" is not a valid function.');
  Oa = t;
};
yt.isKanjiModeEnabled = function() {
  return typeof Oa < "u";
};
yt.toSJIS = function(t) {
  return Oa(t);
};
var Rr = {};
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
})(Rr);
function cl() {
  this.buffer = [], this.length = 0;
}
cl.prototype = {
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
var ff = cl;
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
var mf = $n, ul = {};
(function(e) {
  const t = yt.getSymbolSize;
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
})(ul);
var dl = {};
const pf = yt.getSymbolSize, No = 7;
dl.getPositions = function(t) {
  const n = pf(t);
  return [
    // top-left
    [0, 0],
    // top-right
    [n - No, 0],
    // bottom-left
    [0, n - No]
  ];
};
var hl = {};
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
      for (let b = 0; b < o; b++) {
        let C = a.get(f, b);
        C === d ? l++ : (l >= 5 && (i += t.N1 + (l - 5)), d = C, l = 1), C = a.get(b, f), C === p ? c++ : (c >= 5 && (i += t.N1 + (c - 5)), p = C, c = 1);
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
})(hl);
var Pr = {};
const Wt = Rr, fr = [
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
], mr = [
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
Pr.getBlocksCount = function(t, n) {
  switch (n) {
    case Wt.L:
      return fr[(t - 1) * 4 + 0];
    case Wt.M:
      return fr[(t - 1) * 4 + 1];
    case Wt.Q:
      return fr[(t - 1) * 4 + 2];
    case Wt.H:
      return fr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
Pr.getTotalCodewordsCount = function(t, n) {
  switch (n) {
    case Wt.L:
      return mr[(t - 1) * 4 + 0];
    case Wt.M:
      return mr[(t - 1) * 4 + 1];
    case Wt.Q:
      return mr[(t - 1) * 4 + 2];
    case Wt.H:
      return mr[(t - 1) * 4 + 3];
    default:
      return;
  }
};
var fl = {}, Lr = {};
const Pn = new Uint8Array(512), Cr = new Uint8Array(256);
(function() {
  let t = 1;
  for (let n = 0; n < 255; n++)
    Pn[n] = t, Cr[t] = n, t <<= 1, t & 256 && (t ^= 285);
  for (let n = 255; n < 512; n++)
    Pn[n] = Pn[n - 255];
})();
Lr.log = function(t) {
  if (t < 1) throw new Error("log(" + t + ")");
  return Cr[t];
};
Lr.exp = function(t) {
  return Pn[t];
};
Lr.mul = function(t, n) {
  return t === 0 || n === 0 ? 0 : Pn[Cr[t] + Cr[n]];
};
(function(e) {
  const t = Lr;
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
})(fl);
const ml = fl;
function Fa(e) {
  this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
}
Fa.prototype.initialize = function(t) {
  this.degree = t, this.genPoly = ml.generateECPolynomial(this.degree);
};
Fa.prototype.encode = function(t) {
  if (!this.genPoly)
    throw new Error("Encoder not initialized");
  const n = new Uint8Array(t.length + this.degree);
  n.set(t);
  const r = ml.mod(n, this.genPoly), a = this.degree - r.length;
  if (a > 0) {
    const o = new Uint8Array(this.degree);
    return o.set(r, a), o;
  }
  return r;
};
var gf = Fa, pl = {}, Vt = {}, ja = {};
ja.isValid = function(t) {
  return !isNaN(t) && t >= 1 && t <= 40;
};
var St = {};
const gl = "[0-9]+", yf = "[A-Z $%*+\\-./:]+";
let Ln = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
Ln = Ln.replace(/u/g, "\\u");
const bf = "(?:(?![A-Z0-9 $%*+\\-./:]|" + Ln + `)(?:.|[\r
]))+`;
St.KANJI = new RegExp(Ln, "g");
St.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
St.BYTE = new RegExp(bf, "g");
St.NUMERIC = new RegExp(gl, "g");
St.ALPHANUMERIC = new RegExp(yf, "g");
const vf = new RegExp("^" + Ln + "$"), _f = new RegExp("^" + gl + "$"), xf = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
St.testKanji = function(t) {
  return vf.test(t);
};
St.testNumeric = function(t) {
  return _f.test(t);
};
St.testAlphanumeric = function(t) {
  return xf.test(t);
};
(function(e) {
  const t = ja, n = St;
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
})(Vt);
(function(e) {
  const t = yt, n = Pr, r = Rr, a = Vt, o = ja, i = 7973, l = t.getBCHDigit(i);
  function c(b, C, _) {
    for (let m = 1; m <= 40; m++)
      if (C <= e.getCapacity(m, _, b))
        return m;
  }
  function d(b, C) {
    return a.getCharCountIndicator(b, C) + 4;
  }
  function p(b, C) {
    let _ = 0;
    return b.forEach(function(m) {
      const S = d(m.mode, C);
      _ += S + m.getBitsLength();
    }), _;
  }
  function f(b, C) {
    for (let _ = 1; _ <= 40; _++)
      if (p(b, _) <= e.getCapacity(_, C, a.MIXED))
        return _;
  }
  e.from = function(C, _) {
    return o.isValid(C) ? parseInt(C, 10) : _;
  }, e.getCapacity = function(C, _, m) {
    if (!o.isValid(C))
      throw new Error("Invalid QR Code version");
    typeof m > "u" && (m = a.BYTE);
    const S = t.getSymbolTotalCodewords(C), g = n.getTotalCodewordsCount(C, _), y = (S - g) * 8;
    if (m === a.MIXED) return y;
    const v = y - d(m, C);
    switch (m) {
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
  }, e.getBestVersionForData = function(C, _) {
    let m;
    const S = r.from(_, r.M);
    if (Array.isArray(C)) {
      if (C.length > 1)
        return f(C, S);
      if (C.length === 0)
        return 1;
      m = C[0];
    } else
      m = C;
    return c(m.mode, m.getLength(), S);
  }, e.getEncodedBits = function(C) {
    if (!o.isValid(C) || C < 7)
      throw new Error("Invalid QR Code version");
    let _ = C << 12;
    for (; t.getBCHDigit(_) - l >= 0; )
      _ ^= i << t.getBCHDigit(_) - l;
    return C << 12 | _;
  };
})(pl);
var yl = {};
const xa = yt, bl = 1335, If = 21522, wo = xa.getBCHDigit(bl);
yl.getEncodedBits = function(t, n) {
  const r = t.bit << 3 | n;
  let a = r << 10;
  for (; xa.getBCHDigit(a) - wo >= 0; )
    a ^= bl << xa.getBCHDigit(a) - wo;
  return (r << 10 | a) ^ If;
};
var vl = {};
const Cf = Vt;
function mn(e) {
  this.mode = Cf.NUMERIC, this.data = e.toString();
}
mn.getBitsLength = function(t) {
  return 10 * Math.floor(t / 3) + (t % 3 ? t % 3 * 3 + 1 : 0);
};
mn.prototype.getLength = function() {
  return this.data.length;
};
mn.prototype.getBitsLength = function() {
  return mn.getBitsLength(this.data.length);
};
mn.prototype.write = function(t) {
  let n, r, a;
  for (n = 0; n + 3 <= this.data.length; n += 3)
    r = this.data.substr(n, 3), a = parseInt(r, 10), t.put(a, 10);
  const o = this.data.length - n;
  o > 0 && (r = this.data.substr(n), a = parseInt(r, 10), t.put(a, o * 3 + 1));
};
var kf = mn;
const Nf = Vt, ra = [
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
function pn(e) {
  this.mode = Nf.ALPHANUMERIC, this.data = e;
}
pn.getBitsLength = function(t) {
  return 11 * Math.floor(t / 2) + 6 * (t % 2);
};
pn.prototype.getLength = function() {
  return this.data.length;
};
pn.prototype.getBitsLength = function() {
  return pn.getBitsLength(this.data.length);
};
pn.prototype.write = function(t) {
  let n;
  for (n = 0; n + 2 <= this.data.length; n += 2) {
    let r = ra.indexOf(this.data[n]) * 45;
    r += ra.indexOf(this.data[n + 1]), t.put(r, 11);
  }
  this.data.length % 2 && t.put(ra.indexOf(this.data[n]), 6);
};
var wf = pn;
const Sf = Vt;
function gn(e) {
  this.mode = Sf.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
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
var Af = gn;
const Tf = Vt, Mf = yt;
function yn(e) {
  this.mode = Tf.KANJI, this.data = e;
}
yn.getBitsLength = function(t) {
  return t * 13;
};
yn.prototype.getLength = function() {
  return this.data.length;
};
yn.prototype.getBitsLength = function() {
  return yn.getBitsLength(this.data.length);
};
yn.prototype.write = function(e) {
  let t;
  for (t = 0; t < this.data.length; t++) {
    let n = Mf.toSJIS(this.data[t]);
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
var Ef = yn, _l = { exports: {} };
(function(e) {
  var t = {
    single_source_shortest_paths: function(n, r, a) {
      var o = {}, i = {};
      i[r] = 0;
      var l = t.PriorityQueue.make();
      l.push(r, 0);
      for (var c, d, p, f, b, C, _, m, S; !l.empty(); ) {
        c = l.pop(), d = c.value, f = c.cost, b = n[d] || {};
        for (p in b)
          b.hasOwnProperty(p) && (C = b[p], _ = f + C, m = i[p], S = typeof i[p] > "u", (S || m > _) && (i[p] = _, l.push(p, _), o[p] = d));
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
})(_l);
var Rf = _l.exports;
(function(e) {
  const t = Vt, n = kf, r = wf, a = Af, o = Ef, i = St, l = yt, c = Rf;
  function d(g) {
    return unescape(encodeURIComponent(g)).length;
  }
  function p(g, y, v) {
    const x = [];
    let w;
    for (; (w = g.exec(v)) !== null; )
      x.push({
        data: w[0],
        index: w.index,
        mode: y,
        length: w[0].length
      });
    return x;
  }
  function f(g) {
    const y = p(i.NUMERIC, t.NUMERIC, g), v = p(i.ALPHANUMERIC, t.ALPHANUMERIC, g);
    let x, w;
    return l.isKanjiModeEnabled() ? (x = p(i.BYTE, t.BYTE, g), w = p(i.KANJI, t.KANJI, g)) : (x = p(i.BYTE_KANJI, t.BYTE, g), w = []), y.concat(v, x, w).sort(function(O, U) {
      return O.index - U.index;
    }).map(function(O) {
      return {
        data: O.data,
        mode: O.mode,
        length: O.length
      };
    });
  }
  function b(g, y) {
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
    return g.reduce(function(y, v) {
      const x = y.length - 1 >= 0 ? y[y.length - 1] : null;
      return x && x.mode === v.mode ? (y[y.length - 1].data += v.data, y) : (y.push(v), y);
    }, []);
  }
  function _(g) {
    const y = [];
    for (let v = 0; v < g.length; v++) {
      const x = g[v];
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
  function m(g, y) {
    const v = {}, x = { start: {} };
    let w = ["start"];
    for (let A = 0; A < g.length; A++) {
      const O = g[A], U = [];
      for (let E = 0; E < O.length; E++) {
        const k = O[E], R = "" + A + E;
        U.push(R), v[R] = { node: k, lastCount: 0 }, x[R] = {};
        for (let P = 0; P < w.length; P++) {
          const $ = w[P];
          v[$] && v[$].node.mode === k.mode ? (x[$][R] = b(v[$].lastCount + k.length, k.mode) - b(v[$].lastCount, k.mode), v[$].lastCount += k.length) : (v[$] && (v[$].lastCount = k.length), x[$][R] = b(k.length, k.mode) + 4 + t.getCharCountIndicator(k.mode, y));
        }
      }
      w = U;
    }
    for (let A = 0; A < w.length; A++)
      x[w[A]].end = 0;
    return { map: x, table: v };
  }
  function S(g, y) {
    let v;
    const x = t.getBestModeForData(g);
    if (v = t.from(y, x), v !== t.BYTE && v.bit < x.bit)
      throw new Error('"' + g + '" cannot be encoded with mode ' + t.toString(v) + `.
 Suggested mode is: ` + t.toString(x));
    switch (v === t.KANJI && !l.isKanjiModeEnabled() && (v = t.BYTE), v) {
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
    return y.reduce(function(v, x) {
      return typeof x == "string" ? v.push(S(x, null)) : x.data && v.push(S(x.data, x.mode)), v;
    }, []);
  }, e.fromString = function(y, v) {
    const x = f(y, l.isKanjiModeEnabled()), w = _(x), A = m(w, v), O = c.find_path(A.map, "start", "end"), U = [];
    for (let E = 1; E < O.length - 1; E++)
      U.push(A.table[O[E]].node);
    return e.fromArray(C(U));
  }, e.rawSplit = function(y) {
    return e.fromArray(
      f(y, l.isKanjiModeEnabled())
    );
  };
})(vl);
const Ur = yt, aa = Rr, Pf = ff, Lf = mf, Uf = ul, $f = dl, Ia = hl, Ca = Pr, Bf = gf, kr = pl, Df = yl, Of = Vt, sa = vl;
function Ff(e, t) {
  const n = e.size, r = $f.getPositions(t);
  for (let a = 0; a < r.length; a++) {
    const o = r[a][0], i = r[a][1];
    for (let l = -1; l <= 7; l++)
      if (!(o + l <= -1 || n <= o + l))
        for (let c = -1; c <= 7; c++)
          i + c <= -1 || n <= i + c || (l >= 0 && l <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && c >= 2 && c <= 4 ? e.set(o + l, i + c, !0, !0) : e.set(o + l, i + c, !1, !0));
  }
}
function jf(e) {
  const t = e.size;
  for (let n = 8; n < t - 8; n++) {
    const r = n % 2 === 0;
    e.set(n, 6, r, !0), e.set(6, n, r, !0);
  }
}
function qf(e, t) {
  const n = Uf.getPositions(t);
  for (let r = 0; r < n.length; r++) {
    const a = n[r][0], o = n[r][1];
    for (let i = -2; i <= 2; i++)
      for (let l = -2; l <= 2; l++)
        i === -2 || i === 2 || l === -2 || l === 2 || i === 0 && l === 0 ? e.set(a + i, o + l, !0, !0) : e.set(a + i, o + l, !1, !0);
  }
}
function Hf(e, t) {
  const n = e.size, r = kr.getEncodedBits(t);
  let a, o, i;
  for (let l = 0; l < 18; l++)
    a = Math.floor(l / 3), o = l % 3 + n - 8 - 3, i = (r >> l & 1) === 1, e.set(a, o, i, !0), e.set(o, a, i, !0);
}
function oa(e, t, n) {
  const r = e.size, a = Df.getEncodedBits(t, n);
  let o, i;
  for (o = 0; o < 15; o++)
    i = (a >> o & 1) === 1, o < 6 ? e.set(o, 8, i, !0) : o < 8 ? e.set(o + 1, 8, i, !0) : e.set(r - 15 + o, 8, i, !0), o < 8 ? e.set(8, r - o - 1, i, !0) : o < 9 ? e.set(8, 15 - o - 1 + 1, i, !0) : e.set(8, 15 - o - 1, i, !0);
  e.set(r - 8, 8, 1, !0);
}
function Wf(e, t) {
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
function zf(e, t, n) {
  const r = new Pf();
  n.forEach(function(c) {
    r.put(c.mode.bit, 4), r.put(c.getLength(), Of.getCharCountIndicator(c.mode, e)), c.write(r);
  });
  const a = Ur.getSymbolTotalCodewords(e), o = Ca.getTotalCodewordsCount(e, t), i = (a - o) * 8;
  for (r.getLengthInBits() + 4 <= i && r.put(0, 4); r.getLengthInBits() % 8 !== 0; )
    r.putBit(0);
  const l = (i - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++)
    r.put(c % 2 ? 17 : 236, 8);
  return Vf(r, e, t);
}
function Vf(e, t, n) {
  const r = Ur.getSymbolTotalCodewords(t), a = Ca.getTotalCodewordsCount(t, n), o = r - a, i = Ca.getBlocksCount(t, n), l = r % i, c = i - l, d = Math.floor(r / i), p = Math.floor(o / i), f = p + 1, b = d - p, C = new Bf(b);
  let _ = 0;
  const m = new Array(i), S = new Array(i);
  let g = 0;
  const y = new Uint8Array(e.buffer);
  for (let O = 0; O < i; O++) {
    const U = O < c ? p : f;
    m[O] = y.slice(_, _ + U), S[O] = C.encode(m[O]), _ += U, g = Math.max(g, U);
  }
  const v = new Uint8Array(r);
  let x = 0, w, A;
  for (w = 0; w < g; w++)
    for (A = 0; A < i; A++)
      w < m[A].length && (v[x++] = m[A][w]);
  for (w = 0; w < b; w++)
    for (A = 0; A < i; A++)
      v[x++] = S[A][w];
  return v;
}
function Kf(e, t, n, r) {
  let a;
  if (Array.isArray(e))
    a = sa.fromArray(e);
  else if (typeof e == "string") {
    let d = t;
    if (!d) {
      const p = sa.rawSplit(e);
      d = kr.getBestVersionForData(p, n);
    }
    a = sa.fromString(e, d || 40);
  } else
    throw new Error("Invalid data");
  const o = kr.getBestVersionForData(a, n);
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
  const i = zf(t, n, a), l = Ur.getSymbolSize(t), c = new Lf(l);
  return Ff(c, t), jf(c), qf(c, t), oa(c, n, 0), t >= 7 && Hf(c, t), Wf(c, i), isNaN(r) && (r = Ia.getBestMask(
    c,
    oa.bind(null, c, n)
  )), Ia.applyMask(r, c), oa(c, n, r), {
    modules: c,
    version: t,
    errorCorrectionLevel: n,
    maskPattern: r,
    segments: a
  };
}
ll.create = function(t, n) {
  if (typeof t > "u" || t === "")
    throw new Error("No input text");
  let r = aa.M, a, o;
  return typeof n < "u" && (r = aa.from(n.errorCorrectionLevel, aa.M), a = kr.from(n.version), o = Ia.from(n.maskPattern), n.toSJISFunc && Ur.setToSJISFunction(n.toSJISFunc)), Kf(t, a, r, o);
};
var xl = {}, qa = {};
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
    for (let b = 0; b < d; b++)
      for (let C = 0; C < d; C++) {
        let _ = (b * d + C) * 4, m = o.color.light;
        if (b >= p && C >= p && b < d - p && C < d - p) {
          const S = Math.floor((b - p) / c), g = Math.floor((C - p) / c);
          m = f[l[S * i + g] ? 1 : 0];
        }
        r[_++] = m.r, r[_++] = m.g, r[_++] = m.b, r[_] = m.a;
      }
  };
})(qa);
(function(e) {
  const t = qa;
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
    const p = t.getImageWidth(o.modules.size, c), f = d.getContext("2d"), b = f.createImageData(p, p);
    return t.qrToImageData(b.data, o, c), n(f, d, p), f.putImageData(b, 0, 0), d;
  }, e.renderToDataURL = function(o, i, l) {
    let c = l;
    typeof c > "u" && (!i || !i.getContext) && (c = i, i = void 0), c || (c = {});
    const d = e.render(o, i, c), p = c.type || "image/png", f = c.rendererOpts || {};
    return d.toDataURL(p, f.quality);
  };
})(xl);
var Il = {};
const Gf = qa;
function So(e, t) {
  const n = e.a / 255, r = t + '="' + e.hex + '"';
  return n < 1 ? r + " " + t + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function ia(e, t, n) {
  let r = e + t;
  return typeof n < "u" && (r += " " + n), r;
}
function Yf(e, t, n) {
  let r = "", a = 0, o = !1, i = 0;
  for (let l = 0; l < e.length; l++) {
    const c = Math.floor(l % t), d = Math.floor(l / t);
    !c && !o && (o = !0), e[l] ? (i++, l > 0 && c > 0 && e[l - 1] || (r += o ? ia("M", c + n, 0.5 + d + n) : ia("m", a, 0), a = 0, o = !1), c + 1 < t && e[l + 1] || (r += ia("h", i), i = 0)) : a++;
  }
  return r;
}
Il.render = function(t, n, r) {
  const a = Gf.getOptions(n), o = t.modules.size, i = t.modules.data, l = o + a.margin * 2, c = a.color.light.a ? "<path " + So(a.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "", d = "<path " + So(a.color.dark, "stroke") + ' d="' + Yf(i, o, a.margin) + '"/>', p = 'viewBox="0 0 ' + l + " " + l + '"', b = '<svg xmlns="http://www.w3.org/2000/svg" ' + (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") + p + ' shape-rendering="crispEdges">' + c + d + `</svg>
`;
  return typeof r == "function" && r(null, b), b;
};
const Jf = df, ka = ll, Cl = xl, Xf = Il;
function Ha(e, t, n, r, a) {
  const o = [].slice.call(arguments, 1), i = o.length, l = typeof o[i - 1] == "function";
  if (!l && !Jf())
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
        const p = ka.create(n, r);
        c(e(p, t, r));
      } catch (p) {
        d(p);
      }
    });
  }
  try {
    const c = ka.create(n, r);
    a(null, e(c, t, r));
  } catch (c) {
    a(c);
  }
}
Un.create = ka.create;
Un.toCanvas = Ha.bind(null, Cl.render);
Un.toDataURL = Ha.bind(null, Cl.renderToDataURL);
Un.toString = Ha.bind(null, function(e, t, n) {
  return Xf.render(e, n);
});
function Qf({ presentation: e }) {
  const [t, n] = N(""), r = e.kind === "qr" ? e.url : "";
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
function Ao({
  gate: e,
  currencyExponent: t = 2,
  busy: n = !1,
  onSelectFunding: r,
  onRenew: a,
  onByok: o,
  surface: i = "browser"
}) {
  const l = Eu(e, t), [c, d] = N(""), p = Ru({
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
    l.modalityGaps.map((b) => /* @__PURE__ */ s("p", { className: "nexus-funding-quick__gap", children: b }, b)),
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
          onChange: (b) => d(b.target.value),
          "aria-label": "Pass amount"
        }
      )
    ] }) : null,
    l.resalePrices.map((b) => /* @__PURE__ */ s("p", { className: "nexus-funding-quick__gap", children: b.label }, b.modality)),
    /* @__PURE__ */ s(Qf, { presentation: p })
  ] });
}
function la(e) {
  return e && typeof e == "object" ? e : null;
}
function Zf(e, t) {
  if (Array.isArray(e)) return e;
  const n = la(e);
  if (!n) return [];
  for (const a of t)
    if (Array.isArray(n[a])) return n[a];
  const r = la(n.data) || la(n.responseObject);
  if (!r) return [];
  for (const a of t)
    if (Array.isArray(r[a])) return r[a];
  return [];
}
function em(e) {
  const t = `${e.kind || ""} ${e.type || ""} ${e.participantKind || ""} ${e.roomKind || ""}`.toLowerCase();
  return t.includes("room") || t.includes("group") ? t.includes("room") && !t.includes("group") ? "room" : "group" : t.includes("agent") || e.agentId || e.virtualEmployeeId ? "agent" : "human";
}
function tm(e, t) {
  return t === "all" ? !0 : t === "pinned" ? e.pinned : t === "humans" ? e.kind === "human" : t === "agents" ? e.kind === "agent" : t === "groups" ? e.kind === "group" || e.kind === "room" : !0;
}
function tt(e, t) {
  for (const n of t) {
    const r = e[n];
    if (typeof r == "string" && r.trim()) return r.trim();
  }
  return "";
}
function nm(e) {
  const t = e.updatedAt || e.lastActivityAt || e.lastMessageAt || e.createdAt;
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const n = Date.parse(t);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}
const $y = Pu, rm = $u;
function kl(e) {
  return $i(e);
}
function am(e, t) {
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
function un(e) {
  var n;
  const t = e.trim().split(/\s+/).filter(Boolean);
  return t.length >= 2 ? (t[0][0] + t[1][0]).toUpperCase() : ((n = t[0]) == null ? void 0 : n.slice(0, 2).toUpperCase()) || "?";
}
function Nl(e, t) {
  const n = tt(e, ["conversationId", "id", "_id"]);
  if (!n) return null;
  const r = em(e), a = kl(e), o = tt(e, ["parentConversationId"]) || null, i = tt(e, ["conversationRole"]).toLowerCase();
  return {
    id: `${t.key}|${n}`,
    identityKey: t.key,
    identityLabel: t.label,
    identityLogo: t.logo,
    ownerAttribution: Uu(e.ownerAttribution),
    orgId: tt(e, ["orgId", "agentOrgId"]) || null,
    identityOrgId: t.orgId ?? null,
    conversationId: n,
    roomId: tt(e, ["roomId"]) || null,
    contactId: tt(e, ["contactId", "agentId", "peerId"]) || null,
    virtualEmployeeId: tt(e, ["virtualEmployeeId", "anxVeId"]) || null,
    agentId: tt(e, ["agentId"]) || null,
    title: a,
    summary: am(e, a),
    messageCount: ca(e, ["messageCount"]),
    avatarUrl: pm(e),
    avatarName: tt(e, ["agentName"]) || rm(e) || a,
    agentName: tt(e, ["agentName"]) || null,
    kind: r,
    scope: tt(e, ["scope"]) || null,
    unreadCount: Number(e.unreadCount || e.unread || 0) || 0,
    updatedAt: nm(e),
    pinned: !!e.pinned,
    streaming: !!(e.generationInProgress || e.isStreaming || e.streaming),
    activeSubAgentCount: ca(e, ["activeSubAgentCount", "activeSubagentCount"]),
    subagentCount: ca(e, ["subagentCount"]),
    backgroundSubAgentCompleted: !!e.backgroundSubAgentCompleted,
    parentConversationId: o,
    conversationRole: i === "primary" || i === "subagent" || i === "agent_run" || i === "notifications" ? i : null,
    contactStatus: e.contactStatus === "available" || e.contactStatus === "away" || e.contactStatus === "disabled" ? e.contactStatus : null,
    assetPresence: sm(e.assetPresence),
    lastModelId: tt(e, ["lastModelId"]) || null,
    lastPreferredHostingType: tt(e, ["lastPreferredHostingType"]) || null,
    lastReasoningEffort: tt(e, ["lastReasoningEffort"]) || null
  };
}
function ca(e, t) {
  for (const n of t) {
    const r = Number(e[n]);
    if (Number.isFinite(r)) return r;
  }
  return 0;
}
function sm(e) {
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
function om(e, t) {
  return e.contactStatus === "disabled" ? "disabled" : e.assetPresence ? e.assetPresence : e.contactStatus === "available" ? "online" : t === "error" ? "error" : t === "connected" || t === "online" ? "online" : t === "connecting" ? "connecting" : "offline";
}
function im(e) {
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
function lm(e, t) {
  return e.kind !== "agent" ? null : e.scope === "global" ? { key: "platform", text: "Platform", tone: "platform" } : e.orgId ? { key: "org", text: (t || "").trim() || "Organization", tone: "org" } : { key: "private", text: "Private", tone: "private" };
}
function bn(e) {
  return e.conversationRole === "subagent" || e.conversationRole === "agent_run" || !!e.parentConversationId;
}
function cm(e, t, n = {}) {
  return t.filter(
    (a) => bn(a) && a.parentConversationId === e.conversationId
  ).filter((a) => a.streaming || a.id === n.activeRowId ? !0 : n.parentFocused ? !1 : a.unreadCount > 0).sort((a, o) => Number(o.streaming) - Number(a.streaming) || o.updatedAt - a.updatedAt);
}
function um(e) {
  const t = new Set(
    e.filter((a) => !bn(a) && a.conversationId).map((a) => a.conversationId)
  ), n = [], r = [];
  for (const a of e) {
    if (!bn(a)) {
      n.push(a);
      continue;
    }
    a.parentConversationId && t.has(a.parentConversationId) || a.streaming && r.push(a);
  }
  return { parents: n, children: r };
}
function dm(e, t = {}) {
  const n = (o) => o.kind === "room" || o.kind === "group" ? null : (o.contactId || o.virtualEmployeeId || o.agentId || "").trim() || null, r = /* @__PURE__ */ new Map();
  e.forEach((o, i) => {
    var d;
    if (bn(o) || o.pinned || (d = t.isActive) != null && d.call(t, o)) return;
    const l = n(o);
    if (!l) return;
    const c = r.get(l);
    (c == null || o.updatedAt > e[c].updatedAt) && r.set(l, i);
  });
  const a = new Set(r.values());
  return e.filter((o, i) => {
    var c;
    return !n(o) || bn(o) || o.pinned || (c = t.isActive) != null && c.call(t, o) ? !0 : a.has(i);
  });
}
function Na(e, t) {
  return Lu({
    ownerAttribution: e.ownerAttribution,
    listingIdentityLogo: e.identityLogo,
    showListingIdentity: t
  });
}
function hm(e) {
  return e.orgId ? e.orgLogo || null : e.avatarUrl || null;
}
function fm(e, t) {
  const n = t == null ? void 0 : t[e.key];
  return n === "expired" || n === "error" ? n : e.expired ? "expired" : e.status === "error" ? "error" : e.status === "expired" ? "expired" : "ok";
}
function wl(e) {
  return e === "expired" || e === "error";
}
function Sl(e, t) {
  const n = t.trim();
  return n ? e.filter((r) => [r.virtualEmployeeId, r.agentId, r.contactId].map((o) => (o || "").trim()).filter(Boolean).includes(n)) : [];
}
function mm(e, t) {
  const n = [e.contactId, e.virtualEmployeeId, e.agentId].map((r) => (r || "").trim()).filter(Boolean);
  for (const r of n) {
    const a = t(r), o = a != null && a.id ? String(a.id).trim() : "";
    if (o) return o;
  }
  return n[0];
}
function ua(e, t) {
  const n = e[t];
  return n && typeof n == "object" && !Array.isArray(n) ? n : null;
}
function pm(e) {
  const t = tt(e, ["avatarUrl", "photoUrl", "imageUrl", "profilePicture"]);
  if (t) return t;
  const n = ua(e, "agent") || ua(e, "virtualEmployee") || ua(e, "contact");
  return n && tt(n, ["avatarUrl", "profilePicture", "photoUrl", "imageUrl"]) || null;
}
function Al(e, t) {
  return e.map((n) => {
    const r = t.find((l) => {
      const c = [l.id, l.virtualEmployeeId, l.agentId].map((p) => (p || "").trim()).filter(Boolean);
      return [n.contactId, n.virtualEmployeeId, n.agentId].map((p) => (p || "").trim()).filter(Boolean).some((p) => c.includes(p));
    }), a = typeof (r == null ? void 0 : r.avatarUrl) == "string" ? r.avatarUrl.trim() : "", o = typeof n.avatarUrl == "string" ? n.avatarUrl.trim() : "", i = a || o || null;
    return i === n.avatarUrl ? n : { ...n, avatarUrl: i };
  });
}
function Tl(e) {
  return [...e].sort((t, n) => n.updatedAt - t.updatedAt || t.title.localeCompare(n.title));
}
const gm = "__single__";
function ym(e, t = [], n = {}) {
  const r = [];
  for (const a of e) {
    const o = Nl(a, {
      key: gm,
      label: n.label || "",
      logo: n.logo ?? null,
      orgId: n.orgId ?? null
    });
    o && r.push(o);
  }
  return Tl(Al(r, t));
}
function bm({ contact: e, chat: t, client: n, onClose: r }) {
  var p, f, b;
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
        }), _ = C && typeof C == "object" && "data" in C ? C.data : C, m = Array.isArray(_ == null ? void 0 : _.items) ? _.items : Array.isArray(_ == null ? void 0 : _.conversations) ? _.conversations : [];
        o(m);
      } catch {
        o([]);
      }
    })();
  }, [t, n, e]), !e) return null;
  const c = ((p = a.find((C) => String(C.status || "active").toLowerCase() !== "archived")) == null ? void 0 : p.conversationId) || ((f = a[0]) == null ? void 0 : f.conversationId), d = ((b = t.getState().panels[t.getState().activePanelIndex]) == null ? void 0 : b.conversationId) || t.getState().conversationId;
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
              n ? qi(n, t, C.conversationId).then(r) : t.listMessages(C.conversationId).then((_) => {
                t.rehydrateTurns(
                  _.map((m) => ({
                    id: m.id,
                    role: String(m.role || "assistant"),
                    content: String(m.content ?? m.text ?? "")
                  })),
                  { conversationId: C.conversationId, detachStream: !0 }
                ), r();
              });
            },
            children: [
              "Open ",
              kl(C),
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
              onClick: () => void zt(t, e.id, e).then(r),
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
function vr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ml(e) {
  if (!e) return null;
  const t = e.embodiment;
  if (vr(t)) return t;
  if (t === null) return null;
  const n = e.settings;
  return vr(n) && vr(n.embodiment) ? n.embodiment : null;
}
function vm(e) {
  if (vr(e))
    return typeof e.lipSyncEnabled == "boolean" ? e.lipSyncEnabled : void 0;
}
function El(e, t = "owner") {
  const n = e == null ? void 0 : e.embodimentFace;
  return n === "public" || n === "owner" ? n : t;
}
function Rl(e, t, n = {}) {
  if (!e || !t || !t.trim()) return !1;
  const r = n.enabled !== !1;
  return e.playEmbodimentInlineTags ? (e.playEmbodimentInlineTags(t, { enabled: r, source: "chat", face: n.face }), !0) : e.playInlineTags ? (e.playInlineTags(t, { enabled: r, source: "chat" }), !0) : !1;
}
function To(e, t, n = {}) {
  return e != null && e.playEmbodimentRoutine ? (e.playEmbodimentRoutine(t, { source: "session", face: n.face }), !0) : !1;
}
function Mo(e, t) {
  if (!(e != null && e.setMood)) return !1;
  const n = typeof t == "string" ? t.trim() : "";
  return n ? (e.setMood(n, "agent", "emotion"), !0) : !1;
}
function _m(e, t = {}) {
  const n = t.face ?? "owner", r = t.listenCooldownMs ?? 4e3, a = t.now ?? (() => Date.now());
  let o = null, i, l = null, c = Number.NEGATIVE_INFINITY;
  const d = (p) => {
    Mo(e, p), o = p;
  };
  return (p) => {
    var _, m, S;
    if (!e || !p) return;
    const f = typeof p.presenceMood == "string" ? p.presenceMood.trim() : "";
    f && f !== o && d(f);
    const b = p.lastReactionBeat;
    b != null && b.cue && (l == null || b.seq > l) && (Rl(e, b.cue, { face: n, enabled: !0 }), l = b.seq, b.mood && b.mood !== o && d(b.mood), (_ = t.onBeatPlayed) == null || _.call(t, b.seq));
    const C = p.phase;
    if (C !== i) {
      if (C === "listening") {
        const g = a();
        g - c >= r && (c = g, (m = e.playEmbodimentRoutine) == null || m.call(e, "onListen", { source: "companion", face: n }));
      } else if (C === "thinking")
        (S = e.playEmbodimentRoutine) == null || S.call(e, "onThink", { source: "companion", face: n });
      else if (i === "thinking" || i === "speaking") {
        const g = f || (p.defaultMood ?? "");
        g && (Mo(e, g), o = g);
      }
      i = C;
    }
  };
}
function xm(e, t) {
  const n = [];
  return e.forEach((r, a) => {
    if (r.role !== "assistant") return;
    const o = typeof r.text == "string" ? r.text : "";
    if (!o.trim()) return;
    const i = r.id != null ? String(r.id) : `idx:${a}:${o.length}`;
    t.has(i) || (t.add(i), n.push({ key: i, text: o }));
  }), n;
}
const Pl = "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm";
function Im(e, t) {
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
  }, r = Ml(e);
  return {
    vrmUrl: n.vrmUrl || Pl,
    gestureManifestUrl: n.gestureManifestUrl || void 0,
    mood: n.mood || "neutral",
    clothes: n.clothes,
    lipSyncEnabled: n.lipSyncEnabled !== !1,
    embodiment: r ?? n.embodiment ?? null,
    validationStatus: n.validationStatus ?? e.vrmValidationStatus ?? null
  };
}
function Cm({
  presence: e,
  playbackStream: t,
  audioContext: n,
  className: r,
  style: a,
  sceneMode: o = !1,
  onHostReady: i
}) {
  var v;
  const [l, c] = N(null), [d, p] = N(null), [f, b] = N(null), C = i, _ = ae(
    (x) => {
      b(x), C == null || C(x);
    },
    [C]
  );
  if (W(() => {
    let x = !1;
    return import(
      /* webpackChunkName: "nexus-character-react" */
      "@nexus/character-react"
    ).then((w) => {
      x || c(w);
    }).catch((w) => {
      x || p(w instanceof Error ? w.message : "Failed to load avatar module");
    }), () => {
      x = !0;
    };
  }, []), W(() => {
    var A;
    if (!f) return;
    if (!(vm(Ml(e)) === !1 ? !1 : ((A = e == null ? void 0 : e.settings) == null ? void 0 : A.lip_sync_enabled) !== !1) || !t) {
      f.stopLipSync();
      return;
    }
    (async () => {
      var O;
      try {
        n && await ((O = f.ensureLipSync) == null ? void 0 : O.call(f, n)), await f.speakWithLipSync(t, n || void 0);
      } catch {
      }
    })();
  }, [f, t, n, (v = e == null ? void 0 : e.settings) == null ? void 0 : v.lip_sync_enabled]), d)
    return /* @__PURE__ */ u("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: [
      "Avatar unavailable: ",
      d
    ] });
  if (!l)
    return /* @__PURE__ */ s("div", { className: r, style: { padding: 12, color: "var(--nx-chat-muted)", ...a }, children: "Loading 3D avatar…" });
  const m = Im(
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
        onHostReady: _
      }
    );
  const y = l.CompanionCanvas;
  return /* @__PURE__ */ s(
    y,
    {
      vrmUrl: (m == null ? void 0 : m.vrmUrl) ?? Pl,
      gestureManifestUrl: m == null ? void 0 : m.gestureManifestUrl,
      mood: (m == null ? void 0 : m.mood) ?? "neutral",
      clothes: m == null ? void 0 : m.clothes,
      lipSyncEnabled: (m == null ? void 0 : m.lipSyncEnabled) !== !1,
      embodiment: (m == null ? void 0 : m.embodiment) ?? null,
      embodimentFace: El(e),
      validationStatus: (m == null ? void 0 : m.validationStatus) ?? null,
      className: r,
      style: S,
      onHostReady: _
    }
  );
}
const km = "The wake word only opens a voice session. It never signs you in and never approves anything.", Eo = {
  off: "Wake off",
  wake_listening: "Listening",
  opening: "Opening",
  active: "In call",
  unavailable: "Wake unavailable",
  suspended: "Wake paused"
};
function Nm(e) {
  var i, l;
  if (!e)
    return {
      state: "off",
      label: Eo.off,
      detail: "",
      live: !1,
      pulse: !1,
      canToggle: !1,
      unavailable: !1
    };
  const t = e.state, n = t === "unavailable", r = t === "wake_listening" && e.listening && e.micActive, a = ((i = e.phrase) == null ? void 0 : i.trim()) || "", o = ((l = e.message) == null ? void 0 : l.trim()) || (n ? "Wake-word detection is not available on this device." : t === "wake_listening" && a ? `Say “${a}” to start a call.` : t === "suspended" ? "Wake is paused while the surface is closed or the device is locked." : t === "active" ? "Wake is paused during the call." : "");
  return {
    state: t,
    label: Eo[t],
    detail: o,
    live: r,
    pulse: r || t === "opening",
    canToggle: !n,
    unavailable: n
  };
}
function wm(e) {
  var n;
  if (!e) return [];
  const t = [
    { label: "Surface", value: e.surface },
    { label: "State", value: e.state.replace(/_/g, " ") }
  ];
  return (n = e.phrase) != null && n.trim() && t.push({ label: "Phrase", value: e.phrase.trim() }), t.push({ label: "Authentication", value: "Wake never authenticates or approves" }), t;
}
function Sm(e) {
  return !!e && e.state !== "unavailable";
}
function Am(e) {
  const t = e == null ? void 0 : e.wakeWord;
  if (!t || typeof t != "object" || t.enabled !== !0) return null;
  const n = { enabled: !0 };
  return typeof t.phrase == "string" && t.phrase.trim() && (n.phrase = t.phrase.trim()), typeof t.engine == "string" && t.engine.trim() && (n.engine = t.engine.trim()), typeof t.sensitivity == "number" && Number.isFinite(t.sensitivity) && (n.sensitivity = Math.min(1, Math.max(0, t.sensitivity))), typeof t.requireUnlocked == "boolean" && (n.requireUnlocked = t.requireUnlocked), Array.isArray(t.surfaces) && (n.surfaces = t.surfaces.filter((r) => typeof r == "string")), typeof t.modelId == "string" && t.modelId.trim() && (n.modelId = t.modelId.trim()), typeof t.externalEngineId == "string" && t.externalEngineId.trim() && (n.externalEngineId = t.externalEngineId.trim()), typeof t.templateRef == "string" && t.templateRef.trim() && (n.templateRef = t.templateRef.trim()), Array.isArray(t.sampleRefs) && (n.sampleRefs = t.sampleRefs.filter((r) => typeof r == "string")), n;
}
function Tm({
  snapshot: e,
  onOptIn: t,
  onOptOut: n,
  className: r,
  compact: a
}) {
  const [o, i] = N(!1), [l, c] = N(!1), d = Nm(e);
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
              /* @__PURE__ */ s("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }, children: wm(e).map((f) => /* @__PURE__ */ u("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ s("span", { style: { color: "var(--nx-chat-muted, #8b949e)" }, children: f.label }),
                /* @__PURE__ */ s("span", { children: f.value })
              ] }, f.label)) }),
              d.detail ? /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: d.detail }) : null,
              /* @__PURE__ */ s("div", { style: { color: "var(--nx-chat-muted, #8b949e)", marginBottom: 8 }, children: km }),
              Sm(e) ? /* @__PURE__ */ s(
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
const Mm = Pa("nexus-chat-react");
function Em({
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
  ttsEnabled: b = !0,
  idleTimeoutMs: C,
  chunkingConfig: _,
  vrmEnabled: m = !0,
  mirrorPlayback: S = !1,
  voiceInterruptPolicy: g = "skip_current",
  presence: y,
  onPlaybackStream: v,
  onVoiceActive: x,
  view: w,
  onView: A,
  onVoiceState: O,
  onSpeakState: U,
  conversationId: E,
  autoStart: k,
  sceneMode: R = !1,
  onAvatarHost: P,
  splitAxis: $ = "vertical",
  initialLayout: D = "split",
  hideWakeIndicator: T = !1,
  captureEnabled: B = !0
}) {
  const X = Tr(E ?? null), K = E ? X.autoVoice : d, me = ae(() => {
    if (E) {
      wt.setAutoVoice(E, !K);
      return;
    }
    p == null || p();
  }, [E, K, p]), G = he(
    () => Bu({ layout: D, splitRatio: 0.45 }),
    [D]
  ), [oe, ce] = N(G.get()), [ge, fe] = N(
    D === "transcript" ? "transcript" : "avatar"
  ), ve = V(!1), [se, Je] = N(() => e.getVoiceSurface()), [rt, Y] = N(null), [z, re] = N(null);
  W(() => G.subscribe(ce), [G]), W(
    () => e.subscribe(() => {
      Je(e.getVoiceSurface());
    }),
    [e]
  );
  const [de, ke] = N(null);
  W(() => {
    if (typeof e.subscribeWakeState != "function") return;
    const j = e.subscribeWakeState(ke);
    return ke(e.getWakeState()), j;
  }, [e]), W(() => {
    if (typeof e.setWakeSurfaceOpen == "function")
      return e.setWakeSurfaceOpen(!0), () => e.setWakeSurfaceOpen(!1);
  }, [e]), W(() => {
    const j = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null;
    typeof e.setWakeAgentId == "function" && e.setWakeAgentId(j);
  }, [e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id]);
  const ye = y || (t ? Mm.get(t.id) || Du(t) : null);
  W(() => {
    if (typeof e.configureWake != "function") return;
    const j = Am(ye);
    e.configureWake(j ?? null);
  }, [e, ye == null ? void 0 : ye.wakeWord]);
  const qe = V(null), Ue = V(/* @__PURE__ */ new Set()), [ct, Kt] = N(0), nt = El(ye), He = V(
    null
  ), Lt = ae(
    (j) => {
      qe.current = j, He.current = j ? _m(j, { face: nt }) : null, Kt((ne) => ne + 1), P == null || P(j);
    },
    [P, nt]
  );
  W(() => {
    const j = qe.current;
    if (!j) return;
    const ne = xm(n, Ue.current);
    for (const _e of ne)
      Rl(j, _e.text, { face: nt, profile: ye == null ? void 0 : ye.embodiment });
  }, [n, ct, nt, ye == null ? void 0 : ye.embodiment]);
  const Ct = jd(e);
  W(() => {
    var j;
    (j = He.current) == null || j.call(He, Ct);
  }, [Ct, ct]), W(() => {
    var j;
    (j = e.setCompanionDefaultMood) == null || j.call(e, (ye == null ? void 0 : ye.defaultMood) ?? null);
  }, [e, ye == null ? void 0 : ye.defaultMood]);
  const Ut = V(!1);
  W(() => {
    const j = qe.current;
    if (!j) return;
    const ne = se.status === "live" || se.status === "connecting";
    ne && !Ut.current ? To(j, "greeting", { face: nt }) : !ne && Ut.current && To(j, "farewell", { face: nt }), Ut.current = ne;
  }, [se.status, ct, nt]);
  const Fe = ae(
    (j, ne) => {
      Y(j), re(ne.audioContext ?? null), v == null || v(j, ne);
    },
    [v]
  ), Re = V(Fe);
  Re.current = Fe;
  const Gt = V("");
  Gt.current = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", W(() => {
    if (typeof e.subscribeRemotePlaybackStream == "function")
      return e.subscribeRemotePlaybackStream((j, ne) => {
        Fe(j, {
          agentId: ne.agentId,
          conversationId: ne.conversationId,
          source: "webrtc"
        });
      });
  }, [e, Fe]);
  const [ut, Ge] = N(null), [Se, Yt] = N({
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  }), [$e, pe] = N(!1), [at, $t] = N(null), q = V(null), te = V(null), At = `${(t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || ""}|${(t == null ? void 0 : t.virtualEmployeeId) || ""}|${(l == null ? void 0 : l.modelId) || ""}`;
  W(() => {
    const j = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    if (typeof e.createSpeakTurn != "function") {
      te.current = null;
      return;
    }
    const ne = e.createSpeakTurn({
      agentId: j,
      virtualAgentId: (t == null ? void 0 : t.virtualEmployeeId) || null,
      fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
      fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
      fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
      fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
      onPlaybackStream: (Te, ot) => {
        Fe(Te, {
          agentId: j,
          conversationId: e.getState().conversationId,
          audioContext: ot,
          source: "tts"
        });
      }
    });
    te.current = ne;
    const _e = ne.subscribe(Yt);
    return () => {
      _e(), ne.dispose(), te.current === ne && (te.current = null);
    };
  }, [e, At, Fe]);
  const we = Se.phase === "processing" || Se.phase === "playing";
  W(() => {
    Se.phase === "playing" || Se.phase === "processing" || q.current !== null && (q.current = null, $t(null));
  }, [Se.phase]);
  const Ee = V({
    agentId: null,
    ve: null
  });
  Ee.current = {
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    ve: (t == null ? void 0 : t.virtualEmployeeId) || null
  };
  const Bt = V(g);
  Bt.current = g;
  const We = ol({
    conversationId: E ?? null,
    agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || null,
    createController: (j) => {
      if (typeof e.createSpeakTurn != "function")
        return { speak: async () => {
        }, cancel: () => {
        } };
      const ne = Ee.current;
      return e.createSpeakTurn({
        agentId: j,
        virtualAgentId: (ne == null ? void 0 : ne.ve) ?? null,
        fallbackModelId: (l == null ? void 0 : l.modelId) ?? null,
        fallbackVoiceId: (l == null ? void 0 : l.voiceId) ?? null,
        fallbackVoiceSampleRef: (l == null ? void 0 : l.voiceSampleRef) ?? null,
        fallbackVoiceSampleTranscript: (l == null ? void 0 : l.voiceSampleTranscript) ?? null,
        // Auto-spoken replies must drive the avatar's lip-sync too — the
        // manual Speak button already did, but the auto-voice path did not.
        // Scope to the bound agent so a second agent's stream cannot animate
        // this avatar.
        onPlaybackStream: (_e, Te) => {
          const ot = Gt.current;
          ot && j && j !== ot || Re.current(_e, {
            agentId: j ?? ot,
            conversationId: e.getState().conversationId,
            audioContext: Te,
            source: "tts"
          });
        }
      });
    },
    getInterruptPolicy: () => Bt.current,
    turns: n,
    streaming: !!r,
    autoVoice: K,
    enabled: f,
    idleTimeoutMs: C,
    chunkingConfig: _
  }), ue = V(null);
  W(() => {
    const j = [...n].reverse().find((_e) => _e.role === "user"), ne = j ? sl({ ...j, role: "user" }) : null;
    if (ne && ne !== ue.current) {
      const _e = ue.current !== null;
      ue.current = ne, _e && We.interrupt();
    }
  }, [n, We]);
  const H = ae(async () => {
    var _e;
    if (!B) {
      Ge("Another window owns the microphone right now. Say its wake word or focus it, then try again.");
      return;
    }
    if (!t || t.type !== "agent" && t.type !== "asset_agent") {
      Ge("Open an agent conversation before starting a call.");
      return;
    }
    Ge(null);
    const j = t.agentId || t.id, ne = e.getState().conversationId;
    x == null || x(!0), G.set({ active: !0 });
    try {
      await e.startBrowserCall({
        agentId: j,
        conversationId: ne,
        virtualAgentId: t.virtualEmployeeId || null
      });
      const Te = typeof e.getRemotePlaybackStream == "function" ? e.getRemotePlaybackStream() : null;
      Te && Fe(Te, { agentId: j, conversationId: ne, source: "webrtc" });
    } catch {
      Ge("The call could not start. Speaking the last reply instead."), x == null || x(!1), G.set({ active: !1 });
      const Te = [...n].reverse().find((mt) => {
        var Pe;
        return mt.role === "assistant" && ((Pe = mt.text) == null ? void 0 : Pe.trim());
      }), ot = ((_e = Te == null ? void 0 : Te.text) == null ? void 0 : _e.trim()) || `Hello${t.name ? `, I'm ${t.name}` : ""}. Voice call is unavailable; using text-to-speech.`;
      typeof e.createSpeakTurn == "function" ? e.createSpeakTurn({
        agentId: j,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Pe, _t) => {
          Fe(Pe, {
            agentId: j,
            conversationId: ne,
            audioContext: _t,
            source: "tts"
          }), x == null || x(!!Pe), G.set({ active: !!Pe });
        }
      }).speak(ot) : o && Ou({
        client: o,
        agentId: j,
        virtualAgentId: t.virtualEmployeeId || null,
        onPlaybackStream: (Pe, _t) => {
          Fe(Pe, {
            agentId: j,
            conversationId: ne,
            audioContext: _t,
            source: "tts"
          });
        }
      }).speak(ot);
    }
  }, [e, o, t, Fe, x, n, G, B]), kt = V(!1);
  W(() => {
    !k || kt.current || B && (kt.current = !0, H());
  }, [k, H, B]), W(() => {
    if (B) return;
    const j = se.callSid;
    if (!j) return;
    const ne = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
    ne && e.endCall({ agentId: ne, callSid: j });
  }, [B, e, t == null ? void 0 : t.agentId, t == null ? void 0 : t.id, se.callSid]), W(() => {
    const j = (ne) => {
      const _e = ne.data;
      if (!(!_e || _e.type !== "voiceCommand") && (_e.action === "mute" && e.toggleMute(), _e.action === "expand" && (A == null || A("transcript")), _e.action === "hangup")) {
        const Te = (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "";
        se.callSid && e.endCall({ agentId: Te, callSid: se.callSid }), x == null || x(!1), A == null || A("background");
      }
    };
    return window.addEventListener("message", j), () => window.removeEventListener("message", j);
  }, [e, t, A, x, se.callSid]);
  const dt = V(O);
  dt.current = O;
  const ft = V(x);
  ft.current = x;
  const Tt = V(null);
  W(() => {
    var mt, Pe;
    const j = se.status === "live" || se.status === "connecting", ne = ut || se.errorMessage || null, _e = !!se.muted, Te = `${j}|${_e}|${se.status}|${ne ?? ""}`;
    Te !== Tt.current && (Tt.current = Te, (mt = dt.current) == null || mt.call(dt, { active: j, muted: _e, status: se.status, errorMessage: ne }), (Pe = ft.current) == null || Pe.call(ft, j)), G.get().active !== j && G.set({ active: j });
  }, [ut, se.errorMessage, se.muted, se.status, G]);
  const bt = V(U);
  bt.current = U;
  const Mt = V(null), L = Se.phase === "playing" || Se.phase === "processing", J = L || We.speaking, Z = L ? Se.text : We.speakingText, be = L ? at : We.speakingTurnId, Ie = L ? Se.phase : We.speaking ? "playing" : "idle";
  W(() => {
    if (!S || !E || J) return;
    const j = X.audioUrl;
    if (!j) return;
    let ne = !1, _e = null, Te = null;
    return (async () => {
      try {
        const ot = globalThis, mt = ot.AudioContext ?? ot.webkitAudioContext;
        if (!mt) return;
        Te = new mt(), _e = new Audio(j), _e.muted = !0;
        const Pe = Te.createMediaElementSource(_e), _t = Te.createMediaStreamDestination();
        if (Pe.connect(_t), Pe.connect(Te.destination), await _e.play(), ne) return;
        Y(_t.stream), re(Te);
      } catch {
      }
    })(), () => {
      ne = !0;
      try {
        _e == null || _e.pause();
      } catch {
      }
      try {
        Te == null || Te.close();
      } catch {
      }
      Y(null), re(null);
    };
  }, [S, E, J, X.audioUrl]), W(() => {
    var ne;
    const j = `${J}|${Ie}|${Z ?? ""}|${be ?? ""}`;
    j !== Mt.current && (Mt.current = j, (ne = bt.current) == null || ne.call(bt, {
      speaking: J,
      text: Z,
      turnId: be,
      phase: Ie
    }), E && (L && be ? wt.speakingStart(E, be, Se.text ?? "", {
      agentId: Gt.current || null,
      source: "manual"
    }) : L || wt.speakingEnd(E, { source: "manual" })));
  }, [J, Ie, Z, be, E, L, Se.text]), W(() => E ? wt.subscribe((ne) => {
    var _e;
    ne.type !== "cancel-speech" || ne.conversationId !== E || (_e = te.current) == null || _e.cancel();
  }) : void 0, [E]), W(() => {
    const j = (_e) => {
      if (!ve.current) return;
      const Te = $ === "horizontal" ? Math.min(75, Math.max(25, _e.clientX / window.innerWidth * 100)) : Math.min(75, Math.max(25, _e.clientY / window.innerHeight * 100));
      G.set({ splitRatio: Te / 100, layout: "split" });
    }, ne = () => {
      ve.current = !1;
    };
    return window.addEventListener("mousemove", j), window.addEventListener("mouseup", ne), () => {
      window.removeEventListener("mousemove", j), window.removeEventListener("mouseup", ne);
    };
  }, [G, $]);
  const Be = (j) => G.set({ layout: j }), je = w ?? ge, st = (j) => {
    fe(j), A == null || A(j), j === "transcript" ? Be("transcript") : j === "avatar" ? Be("avatar") : A || Be("avatar");
  }, De = oe.layout === "avatar" || oe.layout === "split", Xe = /* @__PURE__ */ s("div", { className: "nexus-chat__voice-avatar", style: { flex: 1, minHeight: 0 }, children: i || (m && De ? /* @__PURE__ */ s(
    Cm,
    {
      presence: ye,
      playbackStream: rt,
      audioContext: z,
      sceneMode: R,
      onHostReady: Lt
    }
  ) : t != null && t.avatarUrl ? /* @__PURE__ */ s(
    Pt,
    {
      src: t.avatarUrl,
      alt: "",
      style: { maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 },
      fallback: "🎙️"
    }
  ) : "🎙️") }), Ye = se.status === "live" || se.status === "paused" || se.status === "connecting", Qe = [...n].reverse().find((j) => {
    var ne;
    return j.role === "assistant" && ((ne = j.text) == null ? void 0 : ne.trim());
  }), vn = typeof e.createSpeakTurn == "function", Dr = !!(Qe != null && Qe.text) && vn, Jt = Se.phase === "needs_setup" ? {
    message: Se.errorMessage || "Set up a voice (TTS) model to speak replies.",
    cta: c ? "setup" : null
  } : Se.phase === "error" ? { message: Se.errorMessage || "Voice playback failed.", cta: null } : null, Bn = /* @__PURE__ */ s(
    "div",
    {
      className: `nexus-chat__voice-status${Jt ? " is-warning" : ""}`,
      style: { fontSize: 12, color: "var(--nx-chat-muted)", marginTop: 8 },
      children: Jt ? /* @__PURE__ */ u(It, { children: [
        /* @__PURE__ */ s("span", { children: Jt.message }),
        Jt.cta === "setup" ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__icon-btn nexus-chat__icon-btn--label",
            style: { marginLeft: 8 },
            onClick: () => c == null ? void 0 : c(),
            children: "Set up voice"
          }
        ) : null
      ] }) : ut || se.errorMessage || `Status: ${se.status}`
    }
  ), Xt = /* @__PURE__ */ u("div", { className: "nexus-chat__voice-bar", role: "group", "aria-label": "Voice controls", children: [
    !T && de ? /* @__PURE__ */ s(
      Tm,
      {
        snapshot: de,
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
    ].map(([j, ne]) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${je === j ? " is-on" : ""}`,
        "aria-pressed": je === j,
        title: ne,
        onClick: () => st(j),
        children: ne
      },
      j
    )),
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__voice-btn--primary",
        disabled: se.status === "live" || se.status === "connecting",
        title: B ? void 0 : "Another window owns the microphone. Focus it (or say its wake word) to take over.",
        onClick: () => void H(),
        children: [
          /* @__PURE__ */ s(el, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: se.status === "live" ? "Connected" : se.status === "connecting" ? "Calling…" : "Start call" })
        ]
      }
    ),
    b ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${Se.phase === "playing" ? " is-on" : ""}`,
        "aria-disabled": !Dr && !we,
        "aria-pressed": Se.phase === "playing",
        title: we ? "Stop speaking" : Se.phase === "done" ? "Replay last reply" : "Speak (TTS)",
        onClick: () => {
          const j = te.current;
          if (we) {
            j == null || j.cancel(), Ge(null);
            return;
          }
          if (!(Qe != null && Qe.text) || !j) {
            Ge(
              vn ? "Nothing to speak yet — send or receive a reply first." : "Text-to-speech is unavailable in this build."
            );
            return;
          }
          Ge(null), q.current = Qe.id, $t(Qe.id), j.speak(Qe.text);
        },
        children: [
          /* @__PURE__ */ s(_a, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: Se.phase === "playing" ? "Stop" : Se.phase === "processing" ? "Preparing…" : Se.phase === "done" ? "Replay" : "Speak (TTS)" })
        ]
      }
    ) : null,
    b ? /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label nexus-chat__icon-btn--auto-voice${K ? " is-on" : ""}${We.speaking ? " is-speaking" : ""}${K && We.standby ? " is-standby" : ""}`,
        "aria-pressed": K,
        title: K ? "Auto voice: on" : "Auto voice: off",
        onClick: () => {
          K && We.cancel(), me();
        },
        children: [
          /* @__PURE__ */ s(_a, {}),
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
        onClick: () => pe(!0),
        children: /* @__PURE__ */ s(tl, {})
      }
    ) : null,
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--label${se.muted ? " is-on" : ""}`,
        "aria-disabled": !Ye,
        "aria-pressed": !!se.muted,
        title: se.muted ? "Unmute" : "Mute",
        onClick: () => {
          if (!Ye) {
            Ge("No live call to mute.");
            return;
          }
          Ge(null), e.toggleMute();
        },
        children: [
          /* @__PURE__ */ s(Zi, {}),
          /* @__PURE__ */ s("span", { className: "nexus-chat__icon-btn-label", children: se.muted ? "Unmute" : "Mute" })
        ]
      }
    ),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${se.paused ? " is-on" : ""}`,
        "aria-disabled": !Ye,
        "aria-pressed": !!se.paused,
        title: se.paused ? "Resume" : "Pause",
        onClick: () => {
          if (!Ye) {
            Ge("No live call to pause.");
            return;
          }
          Ge(null), e.pauseOrResumeCall();
        },
        children: se.paused ? "Resume" : "Pause"
      }
    ),
    se.callSid ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__icon-btn nexus-chat__icon-btn--text",
        title: "End call",
        onClick: () => void e.endCall({ agentId: (t == null ? void 0 : t.agentId) || (t == null ? void 0 : t.id) || "", callSid: se.callSid }),
        children: "End"
      }
    ) : null,
    /* @__PURE__ */ s(
      il,
      {
        open: $e,
        onClose: () => pe(!1),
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
        se.status
      ] }),
      De ? /* @__PURE__ */ s("div", { style: { width: "100%", height: 160 }, children: Xe }) : null,
      Xt
    ] });
  const Qt = Z ?? X.text, _n = (J || X.speaking) && Qt ? /* @__PURE__ */ s("div", { className: "nexus-chat__voice-subtitle", "aria-live": "polite", children: Qt }) : null, xn = {
    speakingTurnId: be,
    autoVoice: K,
    onCancelSpeak: () => {
      var j;
      (j = te.current) == null || j.cancel(), We.cancel();
    },
    onToggleAutoVoice: me,
    onOpenVoiceSettings: c
  };
  if (oe.layout === "avatar")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--avatar-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
      Xe,
      _n,
      Xt,
      Bn
    ] }) });
  if (oe.layout === "transcript")
    return /* @__PURE__ */ s("div", { className: "nexus-chat__voice nexus-chat__voice--transcript-only", children: /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", children: [
      Xt,
      /* @__PURE__ */ s(Ir, { turns: n, streaming: r, empty: "Transcript will appear here.", ...xn })
    ] }) });
  const Dt = Math.round(oe.splitRatio * 100);
  return /* @__PURE__ */ u(
    "div",
    {
      className: `nexus-chat__voice${$ === "horizontal" ? " nexus-chat__voice--hsplit" : ""}`,
      style: { "--nx-voice-split": `${Dt}%` },
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__voice-pane", style: { position: "relative" }, children: [
          Xe,
          _n,
          Xt,
          Bn
        ] }),
        /* @__PURE__ */ s(
          "div",
          {
            className: "nexus-chat__voice-handle",
            onMouseDown: () => {
              ve.current = !0;
            },
            "aria-hidden": !0
          }
        ),
        /* @__PURE__ */ s("div", { className: "nexus-chat__voice-pane", children: /* @__PURE__ */ s(Ir, { turns: n, streaming: r, empty: "Transcript will appear here.", ...xn }) })
      ]
    }
  );
}
function Rm({ chat: e }) {
  var y;
  const [t, n] = N([]), [r, a] = N(null), [o, i] = N(""), [l, c] = N(""), [d, p] = N(""), [f, b] = N(""), [C, _] = N(null), m = ae(async () => {
    const v = await e.listRooms();
    n(v);
  }, [e]);
  W(() => {
    m();
  }, [m]);
  const S = async () => {
    const { roomId: v } = await e.createRoom({
      title: o.trim() || "New room",
      type: "group"
    });
    i(""), await m();
    const x = await e.getRoom(v);
    a(x);
  }, g = async (v) => {
    const x = await e.getRoom(v.id);
    a(x), await e.streamInit({ roomId: v.id });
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
        onClick: () => void g(v),
        children: /* @__PURE__ */ u("div", { className: "nexus-chat__contact-meta", children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__contact-name", children: $i(v) }),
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
            onChange: (v) => b(v.target.value)
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "nexus-chat__btn nexus-chat__btn--primary",
            onClick: () => {
              const v = f.trim();
              v && e.sendMessage(v, { roomId: r.id }).then((x) => {
                x.ok ? (b(""), _(null)) : _(x.message || "Send failed");
              }).catch((x) => {
                _(x instanceof Error ? x.message : "Send failed");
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
            onChange: (v) => p(v.target.value)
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
function Pm(e) {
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
function Ro({ chat: e, turns: t }) {
  const n = Pm(t), [r, a] = N(null);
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
const Lm = {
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
function Po(e) {
  return Lm[String(e || "").toLowerCase()] ?? 30;
}
function Um(e) {
  if (!e.length) return "idle";
  let t = e[0], n = Po(t.status);
  for (let r = 1; r < e.length; r += 1) {
    const a = e[r], o = Po(a.status);
    o > n && (t = a, n = o);
  }
  return t.status || "running";
}
function $m(e, t) {
  const n = Fu(e), r = ju(n, t);
  if (!r.length) return null;
  const a = Um(r);
  return {
    count: r.length,
    worstStatus: a,
    runs: r,
    hasError: r.some((o) => !!o.error) || ["error", "failed", "timeout"].includes(String(a).toLowerCase())
  };
}
function Bm(e) {
  var r;
  const t = e.count;
  if (t === 1) {
    const a = e.runs[0], o = (r = a == null ? void 0 : a.name) == null ? void 0 : r.trim();
    if (o) return `${o} · ${e.worstStatus}`;
  }
  return `${t} ${t === 1 ? "sub-agent" : "sub-agents"} · ${e.worstStatus}`;
}
const Dm = "#1a1d27", Ll = "#e8eaef", Om = "#2a2f3d", Fm = 2e3, jm = [
  { value: "queue", label: "Queue", hint: "Deliver after the current step" },
  { value: "interrupt", label: "Interrupt", hint: "Stop current work and inject now" },
  { value: "steer", label: "Steer", hint: "Soft guidance without a hard interrupt" }
];
function qm(e, t) {
  return e === !0 && t > 0;
}
function Hm(e, t) {
  const n = String(e.status || "").toLowerCase(), r = qu(n), a = n === "paused", o = n === "awaiting_approval", i = t.hasClient && !!(e.runId && String(e.runId).trim()), l = !!(e.linkedConversationId && String(e.linkedConversationId).trim());
  return {
    pause: i && r && !a && !o,
    resume: i && a,
    cancel: i && r,
    openChat: l || i,
    steer: i && r
  };
}
function Wm(e, t = Fm) {
  const n = String(e || "").trim();
  return n ? n.length > t ? { ok: !1, reason: "too_long" } : { ok: !0, text: n } : { ok: !1, reason: "empty" };
}
function _r(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(255, Math.round(e))) : 0;
}
function da(e) {
  return `rgb(${_r(e.r)}, ${_r(e.g)}, ${_r(e.b)})`;
}
function Ht(e) {
  return Number.parseInt(e, 16);
}
function pr(e) {
  const t = String(e || "").trim().toLowerCase();
  if (!t) return null;
  if (t === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
  const n = t.match(/^#([0-9a-f]{3,8})$/);
  if (n) {
    const a = n[1];
    if (a.length === 3 || a.length === 4) {
      const o = Ht(a[0] + a[0]), i = Ht(a[1] + a[1]), l = Ht(a[2] + a[2]), c = a.length === 4 ? Ht(a[3] + a[3]) / 255 : 1;
      return { r: o, g: i, b: l, a: c };
    }
    return a.length === 6 || a.length === 8 ? {
      r: Ht(a.slice(0, 2)),
      g: Ht(a.slice(2, 4)),
      b: Ht(a.slice(4, 6)),
      a: a.length === 8 ? Ht(a.slice(6, 8)) / 255 : 1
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
function zm(e) {
  const t = (n) => {
    const r = _r(n) / 255;
    return r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * t(e.r) + 0.7152 * t(e.g) + 0.0722 * t(e.b);
}
function Lo(e, t) {
  const n = e.a + t.a * (1 - e.a);
  if (n <= 0) return { r: t.r, g: t.g, b: t.b, a: 1 };
  const r = (a, o) => (a * e.a + o * t.a * (1 - e.a)) / n;
  return { r: r(e.r, t.r), g: r(e.g, t.g), b: r(e.b, t.b), a: 1 };
}
function Vm(e, t, n) {
  return {
    r: e.r * n + t.r * (1 - n),
    g: e.g * n + t.g * (1 - n),
    b: e.b * n + t.b * (1 - n),
    a: 1
  };
}
function Km(e) {
  return zm(e) < 0.45 ? { r: 255, g: 255, b: 255, a: 1 } : { r: 26, g: 29, b: 39, a: 1 };
}
function Gm(e) {
  const t = pr(e.text) ?? pr(Ll), n = pr(e.surface), r = pr(e.border), a = n && n.a >= 0.92 ? { ...n, a: 1 } : Km(t), o = n ? Lo(n, a) : a, i = r && r.a >= 0.2 ? Lo(r, o) : Vm({ ...t }, o, 0.35);
  return {
    backgroundColor: da(o),
    color: da({ ...t }),
    borderColor: da(i)
  };
}
function Ym(e) {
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
    surface: (a == null ? void 0 : a.backgroundColor) || Dm,
    text: (a == null ? void 0 : a.color) || Ll,
    border: (a == null ? void 0 : a.borderTopColor) || Om
  };
  return n.remove(), o;
}
function Jm({
  run: e,
  busy: t,
  controls: n,
  onPause: r,
  onResume: a,
  onCancel: o,
  onOpen: i,
  onSteer: l
}) {
  var C, _, m;
  const [c, d] = N("steer"), [p, f] = N(""), b = p.trim().length > 0 && !t;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__subagents-row", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("strong", { children: ((C = e.name) == null ? void 0 : C.trim()) || e.mission }),
      (_ = e.name) != null && _.trim() && ((m = e.description) != null && m.trim()) ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: e.description }) : null,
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
          S.preventDefault(), b && l(p, c).then((g) => {
            g && f("");
          });
        },
        children: [
          /* @__PURE__ */ s("div", { className: "nexus-chat__subagents-delivery", role: "group", "aria-label": "Message delivery", children: jm.map((S) => /* @__PURE__ */ s(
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
            /* @__PURE__ */ s("button", { type: "submit", className: "nexus-chat__btn nexus-chat__btn--primary", disabled: !b, children: "Send" })
          ] })
        ]
      }
    ) : null
  ] });
}
function ha(e) {
  return e instanceof Error ? e.message : String(e);
}
function Uo({
  chat: e,
  client: t,
  turns: n
}) {
  const [r, a] = N(!1), [o, i] = N(null), [l, c] = N(null), d = V(null), p = V(null), f = Dc(), b = $m(n), C = (b == null ? void 0 : b.runs.length) ?? 0, _ = qm(r, C);
  if (Pi(() => {
    const y = p.current, v = d.current;
    if (!_ || !y || !v) return;
    const x = Gm(Ym(v));
    y.style.backgroundColor = x.backgroundColor, y.style.backgroundImage = "none", y.style.color = x.color, y.style.borderColor = x.borderColor;
  }, [_, C]), W(() => {
    if (!_) return;
    const y = (x) => {
      x.key === "Escape" && a(!1);
    }, v = (x) => {
      const w = d.current;
      !w || w.contains(x.target) || a(!1);
    };
    return document.addEventListener("keydown", y), document.addEventListener("pointerdown", v), () => {
      document.removeEventListener("keydown", y), document.removeEventListener("pointerdown", v);
    };
  }, [_]), !b)
    return /* @__PURE__ */ s("div", { "data-nexus-surface": "subagents", hidden: !0 });
  const m = async (y, v) => {
    if (!(!t || !v.runId)) {
      c(v.id), i(null);
      try {
        await y(t, { runId: v.runId, workloadId: v.runId });
      } catch (x) {
        i(ha(x));
      } finally {
        c(null);
      }
    }
  }, S = async (y) => {
    c(y.id), i(null);
    try {
      let v = y.linkedConversationId || null;
      if (!v && t && y.runId && (v = (await Wu(t, { runId: y.runId, workloadId: y.runId })).linkedConversationId || null), !v) {
        i("Sub-agent conversation is not available yet");
        return;
      }
      if (t)
        await qi(t, e, v);
      else {
        const x = await e.listMessages(v);
        e.rehydrateTurns(
          x.map((w) => ({
            id: w.id,
            role: String(w.role || "assistant"),
            content: String(w.content ?? w.text ?? "")
          })),
          { conversationId: v, detachStream: !0 }
        );
      }
      a(!1);
    } catch (v) {
      i(ha(v));
    } finally {
      c(null);
    }
  }, g = async (y, v, x) => {
    if (!t || !y.runId) return !1;
    const w = Wm(v);
    if (!w.ok)
      return i(w.reason === "too_long" ? "Message is too long" : "Enter a message"), !1;
    c(y.id), i(null);
    try {
      return await Hu(t, {
        runId: y.runId,
        workloadId: y.runId,
        text: w.text,
        delivery: x
      }), !0;
    } catch (A) {
      return i(ha(A)), !1;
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
            className: `nexus-chat__chip nexus-chat__chip--clickable${b.hasError ? " nexus-chat__chip--warn" : ""}`,
            "aria-expanded": _,
            "aria-controls": f,
            onClick: (y) => {
              y.preventDefault(), y.stopPropagation(), a((v) => !v);
            },
            children: Bm(b)
          }
        ),
        _ ? /* @__PURE__ */ u(
          "div",
          {
            ref: p,
            id: f,
            className: "nexus-chat__subagents-overlay",
            role: "dialog",
            "aria-label": "Sub-agent details",
            children: [
              b.runs.map((y) => {
                const v = Hm(y, { hasClient: !!t });
                return /* @__PURE__ */ s(
                  Jm,
                  {
                    run: y,
                    busy: l === y.id,
                    controls: v,
                    onPause: () => void m(Ku, y),
                    onResume: () => void m(Vu, y),
                    onCancel: () => void m(zu, y),
                    onOpen: () => void S(y),
                    onSteer: (x, w) => g(y, x, w)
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
function Xm(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null || r == null ? null : Math.min(100, Math.max(0, Math.round(n / r * 100)));
}
function $o(e, t) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : null, r = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
  return n == null && r == null ? "—" : r == null ? n != null && n > 0 ? `${n} tok` : "—" : `${n ?? 0} / ${r} tok`;
}
function hn({
  usage: e,
  compact: t = !1,
  title: n = "Context usage and prompt-cache hit rate"
}) {
  const r = La(e);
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
function Ul(e, t) {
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
function Qm({
  panel: e,
  chat: t,
  client: n,
  conversationId: r,
  voiceCostMinor: a,
  voiceCostCurrency: o
}) {
  const [i, l] = N(!1), [c, d] = N(null), [p, f] = N(!1), [b, C] = N(null), [_, m] = N([]), [S, g] = N(!1), [y, v] = N(null), [x, w] = N(null), [A, O] = N(!1), U = e == null ? void 0 : e.usage, E = e == null ? void 0 : e.credits, k = e == null ? void 0 : e.spendLimits, R = U == null ? void 0 : U.tokensUsed, P = U == null ? void 0 : U.maxContextTokens, $ = Xm(R, P), D = [];
  $ != null && D.push(`${$}%`), D.push($o(R, P));
  const B = ((U == null ? void 0 : U.displayCostMinor) ?? (U == null ? void 0 : U.costCents) ?? null ?? 0) + (a ?? 0);
  B > 0 && D.push(Ul(B, (U == null ? void 0 : U.displayCurrency) ?? o ?? null)), (E == null ? void 0 : E.availableCents) != null && D.push(`bal ${(E.availableCents / 100).toFixed(2)}`), k != null && k.reached && D.push("limit reached");
  const X = r || (e == null ? void 0 : e.conversationId) || null, K = ae(async () => {
    if (!(!(n != null && n.send) || !X)) {
      f(!0), C(null);
      try {
        const G = await n.send("anx.communicate.conversations.context-details", {
          conversationId: X
        });
        d((G == null ? void 0 : G.responseObject) || (G == null ? void 0 : G.data) || null);
      } catch (G) {
        C(G instanceof Error ? G.message : "Failed to load context details");
      } finally {
        f(!1);
      }
    }
  }, [n, X]), me = ae(async () => {
    if (!(n != null && n.send) || !X) {
      m([]);
      return;
    }
    g(!0);
    try {
      const G = await n.send("anx.ai-agents.elevations.list", {
        conversationId: X,
        status: ["active", "pending"]
      }), oe = (G == null ? void 0 : G.responseObject) || (G == null ? void 0 : G.data) || [];
      m(Array.isArray(oe) ? oe : []);
    } catch {
      m([]);
    } finally {
      g(!1);
    }
  }, [n, X]);
  return W(() => {
    i && (K(), me());
  }, [i, K, me]), !e || !D.length ? null : /* @__PURE__ */ u(It, { children: [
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
        onClick: (G) => G.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => l(!1), children: "×" })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__context-pct", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-pct-value", children: $ == null ? "—" : `${$}%` }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: $o(R, P) }),
            /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(hn, { usage: U }) })
          ] }),
          p ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: "Loading context…" }) : null,
          b ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: b }) : null,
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
            S ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading…" }) : null,
            !S && !_.length ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "None" }) : null,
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
                    n != null && n.send && (v(G.elevationId), n.send("anx.ai-agents.elevations.revoke", { elevationId: G.elevationId }).then(() => me()).catch(
                      (oe) => C(oe instanceof Error ? oe.message : "Revoke failed")
                    ).finally(() => v(null)));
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
                disabled: !X || A,
                onClick: () => {
                  X && (O(!0), w(null), t.compactConversation({ conversationId: X }).then(() => {
                    K();
                  }).catch((G) => {
                    w(G instanceof Error ? G.message : "Compact failed");
                  }).finally(() => O(!1)));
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
                  K(), me();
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
const fa = [
  { id: "brain", title: "Brain" },
  { id: "memory", title: "Memory" },
  { id: "automations", title: "Automations" },
  { id: "cost", title: "Cost" },
  { id: "proxy-key", title: "Proxy key" }
];
function Zm() {
  const [e, t] = N("brain"), n = fa.find((r) => r.id === e) || fa[0];
  return /* @__PURE__ */ u("div", { style: { display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }, children: [
    /* @__PURE__ */ s("nav", { className: "nexus-chat__admin-nav", "aria-label": "Admin", children: fa.map((r) => /* @__PURE__ */ s(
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
function ep(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function $l(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e < 15 ? "low" : e < 30 ? "mid" : e < 45 ? "high" : "top";
}
function Wa(e) {
  return e == null || !Number.isFinite(e) ? "unknown" : e <= 0 ? "free" : e < 0.5 ? "low" : e < 5 ? "mid" : "high";
}
function Bl(e) {
  return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "free" : e < 0.01 ? `$${e.toFixed(3)}` : e < 1 ? `$${e.toFixed(2)}` : e < 10 ? `$${e.toFixed(2)}` : `$${e.toFixed(1)}`;
}
function Dl(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? "" : e >= 10 ? `${Math.round(e)} cr/M` : e >= 1 ? `${e.toFixed(1)} cr/M` : `${e.toFixed(2)} cr/M`;
}
function za(e) {
  const t = String(e ?? "").trim();
  return !t || !/^https?:\/\//i.test(t) || t.length > 2048 ? null : t;
}
const tp = "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png";
function Ne(e, t) {
  return `${tp}/${e}/${t}`;
}
function Ol(e) {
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
const np = Ol("dark"), rp = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]);
function Fl(e) {
  let t = e.trim().replace(/^~+/, "");
  const n = t.indexOf(":");
  return n > 0 && !t.slice(0, n).includes("/") && (t = t.slice(n + 1).replace(/^~+/, "")), t;
}
function Bo(e) {
  const t = Fl(e), n = t.indexOf("/");
  return n <= 0 ? "" : t.slice(0, n).toLowerCase().replace(/^[^a-z0-9]+/, "");
}
function ap(e, t) {
  const n = Fl(e), r = n.lastIndexOf("/");
  return r >= 0 ? n.slice(r + 1) : n || e;
}
function sp(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
  return `hsl(${t % 360} 42% 55%)`;
}
function $r(e) {
  const n = (e.theme === "light" ? "light" : "dark") === "dark" ? np : Ol("light"), r = za(e.iconUrl), a = String(e.providerId || "").trim().toLowerCase(), o = a && !rp.has(a) ? a : "";
  if (r) {
    const c = o || Bo(e.modelId) || "model";
    return {
      prefix: c,
      label: o || c,
      color: "#8a96a3",
      iconUrl: r
    };
  }
  const i = o || Bo(e.modelId);
  if (!i) return { prefix: "", label: "Model", color: "#8a96a3" };
  const l = n[i];
  return l ? { prefix: i, ...l } : { prefix: i, label: i, color: sp(i) };
}
const jl = "nexus-chat-model-recent", ql = 5;
function wa() {
  try {
    const e = localStorage.getItem(jl);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map((n) => String(n || "").trim()).filter(Boolean).slice(0, ql) : [];
  } catch {
    return [];
  }
}
function op(e) {
  const t = e.trim();
  if (!t) return wa();
  const n = [t, ...wa().filter((r) => r !== t)].slice(0, ql);
  try {
    localStorage.setItem(jl, JSON.stringify(n));
  } catch {
  }
  return n;
}
const Hl = /* @__PURE__ */ new Set(["openrouter", "nexus", "assetsnexus", "comfy"]), ip = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, lp = /^\d{10,}-[a-z0-9]+$/i;
function Nr(e) {
  const t = String(e ?? "").trim();
  return !!t && (ip.test(t) || lp.test(t));
}
function Br(e) {
  const t = String(e.providerId || "").trim().toLowerCase(), n = t && !Hl.has(t) ? t : null;
  return {
    modelId: e.externalModelId || e.id,
    providerId: n,
    iconUrl: za(e.iconUrl)
  };
}
const cp = /^(.{1,32}?)\s*:\s*(\S.*)$/;
function Do(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function up(e, t) {
  const n = String(e ?? "").trim();
  if (!n) return n;
  const r = cp.exec(n);
  if (!r) return n;
  const a = r[2].trim();
  if (!a) return n;
  const o = Do(r[1]);
  return !o || ![t == null ? void 0 : t.label, t == null ? void 0 : t.prefix].map(Do).filter(Boolean).includes(o) ? n : a;
}
function Va(e) {
  const t = String(e.label ?? "").trim(), n = t && !Nr(t) ? t : "", r = ap(e.externalModelId || e.id), a = n || (Nr(r) ? "" : r), o = $r(Br(e));
  return up(a, o) || a;
}
function dp(e) {
  const t = String(e.externalModelId ?? "").trim();
  if (t) {
    if (t.includes("/")) return t;
    const r = String(e.providerId ?? "").trim().toLowerCase();
    return r && !Hl.has(r) ? `${r}/${t}` : t;
  }
  const n = String(e.id ?? "").trim().replace(/^static:/i, "").trim();
  return !n || n.includes("::") || Nr(n) ? null : n;
}
function Wl(e) {
  const t = String(e.label ?? "").trim(), n = t && !Nr(t) ? t : Va(e), r = dp(e), a = [];
  return n && a.push(n), r && r !== n && a.push(r), a.length ? a.join(`
`) : null;
}
function Ka(e) {
  return typeof e.outputPerM == "number" && Number.isFinite(e.outputPerM) ? e.outputPerM : typeof e.inputPerM == "number" && Number.isFinite(e.inputPerM) ? e.inputPerM : null;
}
function Ga(e) {
  const t = Ka(e);
  if (t != null) {
    const a = Bl(t);
    return a === "—" ? null : a === "free" ? "free" : `${a}/M`;
  }
  const n = e.chatPriceCreditsPerMillion;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0) return null;
  const r = Yu(Ju(n));
  return r && r !== "–" ? r : Dl(n) || null;
}
function zl(e) {
  const t = [], n = (r, a, o) => {
    if (typeof o != "number" || !Number.isFinite(o)) return;
    const i = Bl(o);
    if (i === "—") return;
    const l = i === "free" ? "free" : `${i}/M`;
    t.push({ key: r, label: a, text: l, tone: Wa(o), value: o });
  };
  return n("in", "In", e.inputPerM), n("out", "Out", e.outputPerM), t;
}
function Ya(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const t = ep(e);
  return t === "—" ? null : t;
}
const Oo = {
  public_cloud: "Public cloud",
  managed_cloud: "Managed cloud",
  private_cloud: "Private cloud",
  edge_processing: "Edge"
};
function Vl(e, t) {
  const n = Array.isArray(e) ? e.map((a) => String(a)) : [];
  return [...new Set(n)].filter((a) => a in Oo).map((a) => {
    const o = Gu[a] || a, i = Oo[a], l = !!(t != null && t.preferred && t.preferred === a);
    return {
      key: a,
      short: o,
      icon: a === "edge_processing" ? "☀" : void 0,
      label: l ? `${i} (preferred)` : i,
      preferred: l
    };
  });
}
function By(e) {
  const t = Array.isArray(e) ? e.map((r) => String(r)) : [];
  return [...new Set(t)].filter((r) => r in ea).map((r) => ({
    key: r,
    short: ea[r].short,
    label: ea[r].label
  }));
}
function ma(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  if (e === 0) return "free";
  const n = e >= 1 ? `$${e.toFixed(2)}` : e >= 0.01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
  return `${t !== "USD" ? `${t} ` : ""}${n}/M tokens`;
}
function hp(e) {
  const t = e.costCurrency || "USD", n = [], r = ma(e.inputPerM, t), a = ma(e.outputPerM, t), o = ma(e.cachedPerM, t);
  if (r && n.push(`In: ${r}`), a && n.push(`Out: ${a}`), o) {
    const c = e.cachedPerMSource === "derived";
    n.push(`Cached: ${o}${c ? " (est. 10% of input)" : ""}`);
  }
  const i = e.chatPriceCreditsPerMillion, l = Dl(i);
  return l && n.push(`Billing: ${l}`), {
    lines: n,
    hasUsd: !!(r || a || o),
    hasCredits: !!l
  };
}
function Kl(e) {
  const { lines: t } = hp(e);
  return t.length ? t.join(`
`) : null;
}
function wr({ models: e, value: t, loading: n, disabled: r, onChange: a }) {
  const o = V(null), [i, l] = N(!1), [c, d] = N(""), [p, f] = N({ left: 0, top: 0, width: 520 }), [b, C] = N(
    () => typeof localStorage > "u" ? [] : wa()
  ), _ = he(() => {
    const P = /* @__PURE__ */ new Map();
    for (const $ of e) P.set($.id, $);
    return P;
  }, [e]), m = he(() => {
    const P = [];
    for (const $ of b) {
      const D = _.get($);
      D && P.push(D);
    }
    return P.slice(0, 5);
  }, [b, _]), S = he(() => {
    const P = c.trim().toLowerCase();
    return P ? e.filter(($) => `${$.id} ${$.label} ${$.externalModelId || ""} ${$.providerId || ""}`.toLowerCase().includes(P)) : e;
  }, [e, c]), g = t && _.get(t) || null, y = ae(() => {
    const P = o.current;
    if (!P) return;
    const $ = P.getBoundingClientRect(), D = Math.max(280, window.innerWidth - 16), T = Math.max(480, Math.round($.width + 300)), B = Math.min(680, T, D);
    let X = $.right - B;
    X = Math.max(8, Math.min(X, window.innerWidth - B - 8));
    let K = $.bottom + 4;
    const me = 420;
    K + me > window.innerHeight - 8 && (K = Math.max(8, $.top - me - 4)), f({ left: X, top: K, width: B });
  }, []);
  W(() => {
    if (!i) return;
    y();
    function P(D) {
      D.key === "Escape" && l(!1);
    }
    function $(D) {
      var B;
      const T = document.getElementById("nexus-chat-model-menu");
      (B = o.current) != null && B.contains(D.target) || T != null && T.contains(D.target) || l(!1);
    }
    return window.addEventListener("keydown", P), window.addEventListener("mousedown", $), window.addEventListener("resize", y), () => {
      window.removeEventListener("keydown", P), window.removeEventListener("mousedown", $), window.removeEventListener("resize", y);
    };
  }, [i, y]);
  function v(P) {
    P && C(op(P)), a(P), l(!1), d("");
  }
  const x = n ? "Loading…" : e.length ? g ? Va(g) : "Agent default" : "No LLM catalog", w = g ? $r(Br(g)) : null, A = g ? zl(g) : [], O = g && !A.length ? Ga(g) : null, U = g ? Ya(g.intelligenceIndex) : null, E = g ? Wl(g) : null, k = g ? Kl(g) : null, R = g ? Vl(g.availableHostingTypes, { preferred: g.preferredHostingType }) : [];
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
          w ? /* @__PURE__ */ s(Gl, { provider: w }) : null,
          /* @__PURE__ */ s("span", { className: "nexus-chat-model-picker-trigger-label", children: x }),
          A.length || O || U || R.length ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-picker-trigger-meta", children: [
            R.length ? /* @__PURE__ */ s(Yl, { badges: R }) : null,
            A.length || O ? /* @__PURE__ */ u("span", { className: "nexus-chat-model-price-col", title: k || "Catalog price", children: [
              A.map((P) => /* @__PURE__ */ u("span", { className: `nexus-chat-model-price ${P.tone}`, children: [
                /* @__PURE__ */ s("span", { className: "nexus-chat-model-price-label", children: P.label }),
                " ",
                P.text
              ] }, P.key)),
              !A.length && O ? /* @__PURE__ */ s(
                "span",
                {
                  className: `nexus-chat-model-price ${Wa(
                    (g ? Ka(g) : null) ?? (g == null ? void 0 : g.chatPriceCreditsPerMillion)
                  )}`,
                  children: O
                }
              ) : null
            ] }) : null,
            U ? /* @__PURE__ */ s("span", { className: `nexus-chat-model-intel ${$l(g == null ? void 0 : g.intelligenceIndex)}`, title: "Intelligence score", children: U }) : null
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
              onChange: (P) => d(P.target.value)
            }
          ) }),
          m.length && !c.trim() ? /* @__PURE__ */ u("div", { className: "nexus-chat-model-picker-recent", children: [
            /* @__PURE__ */ s("div", { className: "nexus-chat-model-picker-section-label", children: "Recent" }),
            m.map((P) => /* @__PURE__ */ s(
              Fo,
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
            S.map((P) => /* @__PURE__ */ s(Fo, { model: P, active: P.id === t, onSelect: () => v(P.id) }, P.id)),
            S.length ? null : /* @__PURE__ */ s("p", { className: "nexus-chat-model-picker-empty", children: "No matches" })
          ] })
        ]
      }
    ) : null
  ] });
}
function Gl({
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
function Yl({ badges: e }) {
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
function Fo({
  model: e,
  active: t,
  onSelect: n
}) {
  const r = $r(Br(e)), a = Va(e), o = Wl(e), i = zl(e), l = i.length ? null : Ga(e), c = Ya(e.intelligenceIndex), d = Kl(e), p = Vl(e.availableHostingTypes, {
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
          /* @__PURE__ */ s(Gl, { provider: r }),
          /* @__PURE__ */ s("strong", { children: a })
        ] }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-hosting", children: /* @__PURE__ */ s(Yl, { badges: p }) }),
        /* @__PURE__ */ s("span", { className: "nexus-chat-model-col nexus-chat-model-col-intel", children: c ? /* @__PURE__ */ s(
          "span",
          {
            className: `nexus-chat-model-intel ${$l(e.intelligenceIndex)}`,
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
              className: `nexus-chat-model-price ${Wa(Ka(e) ?? e.chatPriceCreditsPerMillion)}`,
              children: l
            }
          ) : null
        ] })
      ]
    }
  );
}
const fp = 1e5, mp = 0.1;
function pp(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "token_in" || t === "tokens_in" || t === "input_tokens" ? "token_in" : t === "token_out" || t === "tokens_out" || t === "output_tokens" ? "token_out" : null;
}
function gp(e) {
  const t = String(e || "").trim().toLowerCase().replace(/[^a-z_]/g, "");
  return t === "cache_read" || t === "token_in_cache_read" || t === "token_cache_read" || t === "cached_input" || t === "input_cache_read";
}
function Sr(e) {
  const t = [e.costPricing, e.suggestedCostPricing], n = [];
  for (const r of t)
    if (Array.isArray(r))
      for (const a of r) a && typeof a == "object" && n.push(a);
    else r && typeof r == "object" && n.push(r);
  return n;
}
function Jl(e) {
  return typeof e != "number" || !Number.isFinite(e) ? null : e / fp * 1e6;
}
function Sa(e, t) {
  const n = t === "input" ? "token_in" : "token_out";
  for (const a of Sr(e)) {
    const o = t === "input" ? a.inputUsdPerMillion ?? a.input_per_m ?? a.inputPerMillion : a.outputUsdPerMillion ?? a.output_per_m ?? a.outputPerMillion;
    if (typeof o == "number" && Number.isFinite(o)) return o;
  }
  const r = t === "input" ? e.inputUsdPerMillion ?? e.input_per_m : e.outputUsdPerMillion ?? e.output_per_m;
  if (typeof r == "number" && Number.isFinite(r)) return r;
  for (const a of Sr(e)) {
    if (pp(a.unit) !== n) continue;
    const o = Jl(a.unitPriceMillicents);
    if (o != null) return o;
  }
  return null;
}
function yp(e) {
  const t = Sr(e);
  for (const r of t) {
    if (!gp(r.unit)) continue;
    const a = Jl(r.unitPriceMillicents);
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
function bp(e) {
  const t = yp(e);
  if (t != null) return { cachedPerM: t, source: "catalog" };
  const n = Sa(e, "input");
  return n == null ? { cachedPerM: null, source: null } : { cachedPerM: n * mp, source: "derived" };
}
function vp(e) {
  for (const t of Sr(e)) {
    const n = t.currency;
    if (typeof n == "string" && n.trim()) return n.trim().toUpperCase();
  }
  return null;
}
function _p(e) {
  if (typeof e.intelligenceIndex == "number" && Number.isFinite(e.intelligenceIndex))
    return e.intelligenceIndex;
  const t = e.metadata && typeof e.metadata == "object" ? e.metadata : null, n = (t != null && t.intelligence && typeof t.intelligence == "object" ? t.intelligence : null) || (e.intelligence && typeof e.intelligence == "object" ? e.intelligence : null), r = (n == null ? void 0 : n.index) ?? (n == null ? void 0 : n.intelligenceIndex);
  return typeof r == "number" && Number.isFinite(r) ? r : null;
}
const xp = [
  "public_cloud",
  "managed_cloud",
  "private_cloud",
  "edge_processing"
], jo = {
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
function Aa(e) {
  const t = Array.isArray(e) ? e : e == null || e === "" ? [] : [e], n = new Set(xp), r = [];
  for (const a of t) {
    const o = String(a ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_"), i = jo[o] || jo[o.replace(/_cloud$/, "")];
    i && n.has(i) && !r.includes(i) && r.push(i);
  }
  return r;
}
function Ip(e) {
  const t = Aa(
    e.availableHostingTypes ?? e.hostingTypes ?? e.hostingType
  );
  return t.length ? t : Aa(e.preferredHostingType);
}
function Xl(e) {
  if (!e || e.active === !1) return null;
  const t = String(e.id || e.modelId || e._id || "").trim();
  if (!t) return null;
  const n = Array.isArray(e.capabilities) ? e.capabilities.map((i) => String(i)) : [], r = typeof e.chatPriceCreditsPerMillion == "number" ? e.chatPriceCreditsPerMillion : typeof e.priceCreditsPerMillion == "number" ? e.priceCreditsPerMillion : null, a = Aa(
    e.preferredHostingType || e.hostingType
  )[0], o = bp(e);
  return {
    id: t,
    modelRef: typeof e.modelRef == "string" ? e.modelRef : void 0,
    label: String(e.catalogDisplayName || e.displayName || e.name || e.label || t),
    externalModelId: e.externalModelId != null ? String(e.externalModelId) : void 0,
    providerId: e.providerId != null ? String(e.providerId) : null,
    // http(s) URLs only — a `data:`/base64 payload is dropped here so it can
    // never ride into a picker list (and the row falls back to the letter badge).
    iconUrl: za(
      typeof e.iconUrl == "string" ? e.iconUrl : typeof e.providerIconUrl == "string" ? e.providerIconUrl : typeof e.logoUrl == "string" ? e.logoUrl : null
    ),
    intelligenceIndex: _p(e),
    inputPerM: Sa(e, "input"),
    outputPerM: Sa(e, "output"),
    cachedPerM: o.cachedPerM,
    cachedPerMSource: o.source,
    costCurrency: vp(e),
    chatPriceCreditsPerMillion: r,
    preferredHostingType: a,
    availableHostingTypes: Ip(e),
    visionSupported: typeof e.visionSupported == "boolean" ? e.visionSupported : void 0,
    subscriptionIds: e.subscriptionId ? [String(e.subscriptionId)] : void 0,
    capabilities: n,
    category: e.category != null ? String(e.category) : null,
    dataPolicyBadges: Array.isArray(e.dataPolicyBadges) ? e.dataPolicyBadges.map((i) => String(i)) : void 0
  };
}
function Cp(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of [...t, ...e]) {
    const a = Xl(r);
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
      availableHostingTypes: Ql(
        o.availableHostingTypes,
        a.availableHostingTypes
      ),
      preferredHostingType: a.preferredHostingType || o.preferredHostingType,
      iconUrl: a.iconUrl || o.iconUrl,
      providerId: a.providerId || o.providerId,
      dataPolicyBadges: Zl(o.dataPolicyBadges, a.dataPolicyBadges)
    });
  }
  return [...n.values()].filter(
    (r) => Xu({
      capabilities: r.capabilities,
      category: r.category,
      externalModelId: r.externalModelId
    })
  );
}
function Ql(e, t) {
  const n = [...e];
  for (const r of t) n.includes(r) || n.push(r);
  return n;
}
function Zl(e, t) {
  const n = [];
  for (const r of [...e ?? [], ...t ?? []])
    r && !n.includes(r) && n.push(r);
  return n.length ? n : void 0;
}
const kp = /* @__PURE__ */ new Set(["private_byok", "native", "heavy"]), qo = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function ec(e) {
  const t = String(e || "").trim();
  if (!t) return [];
  const n = t.startsWith("~") ? t.slice(1) : t, r = n.replace(/-latest$/i, ""), a = [t, n, r].filter(Boolean), o = [];
  for (const i of a)
    o.push(i), !i.startsWith("~") && !i.startsWith("openrouter/") && o.push(`openrouter/${i}`);
  return [...new Set(o)];
}
function Np(e) {
  const t = String(e.id || e._id || e.modelId || "").trim(), n = String(e.externalModelId || "").trim(), r = String(e.modelKey || "").trim(), a = t.startsWith("private::") ? t.slice(9).split("::").slice(1).join("::") : "", o = /* @__PURE__ */ new Set();
  for (const i of [n, a, r, t]) {
    for (const c of ec(i)) o.add(c);
    const l = String(i || "").trim();
    l && o.add(l);
  }
  return o;
}
function wp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of [
      n.id,
      n.modelRef,
      n.externalModelId,
      String(n.modelRef || "").replace(/^static:/, ""),
      ...ec(n.externalModelId)
    ]) {
      const a = String(r || "").trim();
      a && !t.has(a) && t.set(a, n);
      const o = a.toLowerCase();
      o && !t.has(o) && t.set(o, n);
    }
  return t;
}
function Sp(e, t) {
  for (const n of t) {
    const r = e.get(n) || e.get(String(n).toLowerCase());
    if (r) return r;
  }
  return null;
}
function Ap(e, t) {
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
function Tp(e) {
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
function Mp(e, t) {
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
    availableHostingTypes: Ql(
      e.availableHostingTypes,
      t.availableHostingTypes
    ),
    dataPolicyBadges: Zl(e.dataPolicyBadges, t.dataPolicyBadges)
  };
}
function Ep(e) {
  var o;
  const t = Tp(e.entitlementsPayload || {}), n = Cp(e.availableRows || [], e.catalogRows || []), r = wp(n), a = /* @__PURE__ */ new Map();
  for (const i of t) {
    const l = String(i.id || i._id || i.modelId || "").trim();
    if (!l) continue;
    const c = i.subscriptionId ? String(i.subscriptionId) : "", d = String(i.source || "").trim(), p = Array.isArray(i.routes) && i.routes.length > 0;
    if (!c && !p || d && !kp.has(d) && !l.startsWith("private::") && !l.startsWith("reseller::") && !p)
      continue;
    const f = Sp(r, Np(i)), b = Ap(i, f);
    if (!b) continue;
    const C = (f != null && f.id && qo.test(String(f.id)) ? String(f.id) : null) || (i.inferenceCatalogModelId && qo.test(String(i.inferenceCatalogModelId)) ? String(i.inferenceCatalogModelId) : null), _ = C || (f == null ? void 0 : f.id) || b, m = C || (f != null && f.id ? f.id : _.startsWith("static:") ? _ : `static:${_}`), S = Array.isArray(i.routes) ? i.routes : [], g = (o = S.find((x) => Array.isArray(x.pricing) && x.pricing.length)) == null ? void 0 : o.pricing, y = S.map((x) => x.hostingType || x.preferredHostingType).find((x) => typeof x == "string" && x), v = Xl({
      ...i,
      id: _,
      modelRef: m,
      displayName: (f == null ? void 0 : f.label) || i.name || i.displayName || b,
      name: (f == null ? void 0 : f.label) || i.name || i.displayName || b,
      category: i.category || (f == null ? void 0 : f.category) || "chat",
      capabilities: i.capabilities || (f == null ? void 0 : f.capabilities),
      externalModelId: i.externalModelId || (f == null ? void 0 : f.externalModelId) || b,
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
    v && (v.modelRef = m, f ? a.set(_, Mp(v, { ...f, id: _, modelRef: m })) : a.set(_, { ...v, id: _, modelRef: m }));
  }
  return [...a.values()];
}
function gr(e) {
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
function Ho(e) {
  return !(!e || typeof e != "object" || "ok" in e && e.ok === !1);
}
function Wo(e) {
  return !e || typeof e != "object" ? !0 : e.ok !== !0;
}
function Rp(e) {
  if (e && typeof e == "object") {
    const t = e;
    if (typeof t.message == "string" && t.message.trim()) return t.message;
    if (typeof t.error == "string" && t.error.trim()) return t.error;
  }
  return "entitlements.list failed";
}
function zo(e) {
  return Array.isArray(e.models) ? e.models : Array.isArray(e.items) ? e.items : [];
}
function Pp(e) {
  if (Array.isArray(e.models) && e.models.length) return !0;
  const t = e.bySource;
  return t && typeof t == "object" ? Object.values(t).some((n) => Array.isArray(n) && n.length > 0) : !1;
}
async function Lp(e, t) {
  const n = typeof (t == null ? void 0 : t.employeeId) == "string" ? t.employeeId.trim() : "", [r, a] = await Promise.all([
    e.send("anx.inference.models.available", {}),
    e.send("anx.inference.models.list", { publishedOnly: !1 })
  ]);
  let o = await e.send(
    "anx.ai-agents.entitlements.list",
    n ? { employeeId: n } : {}
  );
  if (n) {
    const b = gr(o);
    (Wo(o) || !Pp(b)) && (o = await e.send("anx.ai-agents.entitlements.list", {}));
  }
  if (Wo(o))
    throw new Error(Rp(o));
  const i = Ho(r) ? zo(gr(r)) : [], l = Ho(a) ? zo(gr(a)) : [], c = gr(o), d = Ep({
    availableRows: i,
    catalogRows: l,
    entitlementsPayload: c
  }), p = c.defaultModel ?? c.defaultModelId, f = typeof p == "string" && p.trim() ? p.trim() : null;
  return Object.assign(d, { defaultModelId: f });
}
function Up(e, t) {
  const n = e == null ? "" : String(e).trim();
  if (!n || n === "__agent_default__") return null;
  const r = t.find((d) => d.id === n || d.modelRef === n), a = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, o = (r == null ? void 0 : r.modelRef) || (r == null ? void 0 : r.id) || n, i = String(o).replace(/^static:/i, "");
  let l;
  a.test(i) ? l = i : String(o).startsWith("static:") ? l = String(o) : l = `static:${i}`;
  const c = { modelId: l };
  return r != null && r.externalModelId && (c.externalModelId = r.externalModelId), r != null && r.preferredHostingType && (c.preferredHostingType = r.preferredHostingType), typeof (r == null ? void 0 : r.visionSupported) == "boolean" && (c.visionSupported = r.visionSupported), c;
}
const $p = Object.freeze({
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
}), Bp = "default-src 'none'; img-src data: blob: https:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function Dp(e) {
  return e && typeof e.sanitize == "function" ? e : null;
}
function Ta(e, t) {
  const n = Dp(t), r = String(e ?? "");
  if (!n || typeof n.sanitize != "function")
    throw new Error("DOMPurify is required to render HTML");
  return String(n.sanitize(r, $p) || "");
}
function Vo(e) {
  const t = String(e || "");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${Bp}"></head><body>${t}</body></html>`;
}
function Op(e, t) {
  if (typeof t.parse != "function")
    throw new Error("Markdown parser is required");
  const n = t.parse(String(e || ""));
  return Ta(typeof n == "string" ? n : "", t.purify);
}
function Fp(e = {}) {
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
}), jp = /^image\//, qp = /^application\/pdf$/, Hp = /^(text\/html|application\/xhtml\+xml)$/, Wp = /^(text\/markdown|text\/x-markdown)$/, zp = /^(text\/|application\/(json|xml|javascript|x-javascript|csv|x-yaml|toml))/, Vp = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.oasis.opendocument.text"
]), Kp = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/csv"
]), Gp = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.oasis.opendocument.presentation"
]);
function Yp(e, t) {
  const n = String(e || "").toLowerCase().split(";")[0].trim(), r = String(t || "");
  return jp.test(n) || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/i.test(r) ? Ke.IMAGE : qp.test(n) || /\.pdf$/i.test(r) ? Ke.PDF : Hp.test(n) || /\.html?$/i.test(r) ? Ke.HTML : Wp.test(n) || /\.md$/i.test(r) ? Ke.MARKDOWN : Vp.has(n) || /\.(docx|doc|odt)$/i.test(r) ? Ke.OFFICE_WORD : Kp.has(n) || /\.(xlsx|xls|ods|csv)$/i.test(r) ? n === "text/csv" || /\.csv$/i.test(r) ? Ke.TEXT : Ke.OFFICE_SHEET : Gp.has(n) || /\.(pptx|ppt|odp)$/i.test(r) ? Ke.OFFICE_SLIDE : zp.test(n) || /\.(txt|json|csv|xml|log|ya?ml|js|mjs|cjs|ts|tsx|jsx|css|vue|toml|py|sh|bash|rb|go|rs|java|c|cpp|h|hpp)$/i.test(
    r
  ) ? Ke.TEXT : Ke.OTHER;
}
const pa = 2e5;
function Jp(e) {
  return e.replace(/<a:t[^>]*>/g, "").replace(/<\/a:t>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
async function Xp(e) {
  const n = await (await import("./jszip.min-DN0gYE6Q.js").then((l) => l.j)).default.loadAsync(e), r = Object.keys(n.files).filter((l) => /^ppt\/slides\/slide\d+\.xml$/i.test(l)).sort((l, c) => {
    var f, b;
    const d = Number(((f = l.match(/slide(\d+)/i)) == null ? void 0 : f[1]) || 0), p = Number(((b = c.match(/slide(\d+)/i)) == null ? void 0 : b[1]) || 0);
    return d - p;
  }), a = [], o = Object.keys(n.files).filter((l) => l.startsWith("ppt/media/"));
  for (const l of o.slice(0, 12)) {
    const c = await n.file(l).async("blob");
    (c.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|emf|wmf)$/i.test(l)) && (/\.(png|jpe?g|gif|webp)$/i.test(l) || c.type.startsWith("image/")) && a.push(URL.createObjectURL(c));
  }
  const i = [];
  for (let l = 0; l < r.length; l += 1) {
    const c = r[l], d = await n.file(c).async("string"), p = Jp(d);
    i.push({ index: l + 1, text: p, images: l === 0 ? a : [] });
  }
  return i;
}
async function Qp(e, t) {
  const n = Yp(e.mimeType, e.name), r = e.url || e.downloadUrl || null;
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
    return { kind: "markdown", html: Op(i, { parse: t.parseMarkdown, purify: t.purify }) };
  }
  if (n === Ke.HTML) {
    const i = new TextDecoder().decode(o).slice(0, pa), l = Ta(i, t.purify);
    return { kind: "html", srcdoc: Vo(l) };
  }
  if (n === Ke.OFFICE_WORD) {
    const i = await import("./index-aTRBWGVt.js").then((p) => p.i), c = await (i.default || i).convertToHtml({ arrayBuffer: o }), d = Ta((c == null ? void 0 : c.value) || "", t.purify);
    return { kind: "office-word", srcdoc: Vo(d) };
  }
  if (n === Ke.OFFICE_SHEET) {
    const i = await import("./xlsx-sGWAEn_t.js"), l = i.read(o, { type: "array", cellDates: !0 }), c = l.SheetNames || [], d = c[0], p = d ? l.Sheets[d] : null, f = p ? i.utils.sheet_to_json(p, { header: 1, defval: "" }) : [], b = Fp({
      sheetName: d || "Sheet",
      rows: f,
      sheets: c.map((C) => ({ name: C }))
    });
    return {
      kind: "office-sheet",
      sheetName: b.sheetName,
      rows: b.rows,
      sheets: c
    };
  }
  if (n === Ke.OFFICE_SLIDE)
    try {
      return { kind: "office-slide", slides: await Xp(o), downloadUrl: r };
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
function Zp(e) {
  return e == null ? "" : typeof e == "object" && e && "text" in e ? String(e.text) : String(e);
}
function eg({ preview: e, name: t }) {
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
    /* @__PURE__ */ s("table", { children: /* @__PURE__ */ s("tbody", { children: e.rows.slice(0, 200).map((n, r) => /* @__PURE__ */ s("tr", { children: (Array.isArray(n) ? n : [n]).slice(0, 40).map((a, o) => /* @__PURE__ */ s("td", { children: Zp(a) }, o)) }, r)) }) })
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
function tg({ file: e }) {
  const [t, n] = N(null), [r, a] = N(null), [o, i] = N(!0);
  return W(() => {
    let l = !1;
    return i(!0), a(null), n(null), Qp(e, {
      purify: Oi,
      parseMarkdown: (c) => Ua.parse(String(c || ""), { async: !1 })
    }).then((c) => {
      l || n(c);
    }).catch((c) => {
      l || a(c instanceof Error ? c.message : String(c));
    }).finally(() => {
      l || i(!1);
    }), () => {
      l = !0;
    };
  }, [e.id, e.url, e.downloadUrl, e.name, e.mimeType]), o ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: "Loading preview…" }) : r ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: r }) : t ? /* @__PURE__ */ s(eg, { preview: t, name: e.name }) : null;
}
function Ko({ tabs: e, activeTabId: t, onSelectTab: n, onCloseTab: r }) {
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
    /* @__PURE__ */ s("div", { className: "nexus-chat__viewer-body", children: /* @__PURE__ */ s(tg, { file: a }, a.tabId) })
  ] });
}
function ga(e, t) {
  if (!e) return t;
  const n = e.error;
  return typeof e.message == "string" && e.message || (n == null ? void 0 : n.message) || t;
}
function ng({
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
  const b = async () => {
    if (!(t != null && t.send)) return;
    if (r) {
      c();
      return;
    }
    const m = await t.send("anx.workspace.create", {
      name: "Chat workspace",
      conversationId: n || void 0
    });
    if ((m == null ? void 0 : m.ok) === !1) {
      d(ga(m, "Failed to create workspace"));
      return;
    }
    c();
  }, C = async (m) => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const S = await t.send("anx.workspace.items.remove", {
      workspaceId: r.id,
      itemId: m.id
    });
    if ((S == null ? void 0 : S.ok) === !1) {
      d(ga(S, "Failed to remove item"));
      return;
    }
    c();
  }, _ = async () => {
    if (!(t != null && t.send) || !(r != null && r.id)) return;
    const m = await t.send("anx.workspace.unlink", {
      workspaceId: r.id,
      conversationId: n || void 0
    });
    if ((m == null ? void 0 : m.ok) === !1) {
      d(ga(m, "Failed to unlink workspace"));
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
      onClick: (m) => m.stopPropagation(),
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
          /* @__PURE__ */ s("ul", { className: "nexus-chat__workspace-list", children: (r.items || []).map((m) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => p(m), children: m.label || m.fileId || m.id }),
            /* @__PURE__ */ s("span", { className: "nexus-chat__muted", children: m.mimeType || "—" }),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn",
                disabled: o,
                onClick: () => void C(m),
                children: "Remove"
              }
            )
          ] }, m.id)) })
        ] }) : null,
        /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-actions", children: [
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", disabled: o, onClick: f, children: "Upload" }),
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
function Go({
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
    rg,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0 })),
      onContinueAgent: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !0, switchToMode: "agent" })),
      onDeny: () => void l(() => t.resolveApproval({ callId: e.callId, approved: !1 }))
    }
  ) : e.kind === "org_context" ? /* @__PURE__ */ s(
    sg,
    {
      card: e,
      busy: o,
      error: r,
      onAllow: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "allow_thread" })),
      onDeny: () => void l(() => t.resolveOrgContext({ callId: e.callId, decision: "deny" }))
    }
  ) : e.kind === "mode_switch" ? /* @__PURE__ */ s(
    ag,
    {
      card: e,
      busy: o,
      error: r,
      onApprove: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !0 })),
      onDecline: () => void l(() => t.resolveModeSwitch({ callId: e.callId, approved: !1 }))
    }
  ) : /* @__PURE__ */ s(
    og,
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
function rg({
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
function ag({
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
function sg({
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
function og({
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
const ig = [
  { id: "user", label: "Just me" },
  { id: "org", label: "My organization" },
  { id: "agent", label: "This agent" }
];
function Yo(e) {
  return {
    title: e.title || "Active plan",
    status: e.status,
    todos: e.todos
  };
}
function Jo({
  question: e,
  chat: t,
  conversationId: n,
  onAnswered: r
}) {
  const [a, o] = N([]), [i, l] = N(""), [c, d] = N(!1), [p, f] = N(null), [b, C] = N(e.rememberDecision === !0), [_, m] = N("user"), [S, g] = N(""), y = (w) => {
    o((A) => e.multiSelect ? A.includes(w) ? A.filter((O) => O !== w) : [...A, w] : A.includes(w) ? [] : [w]);
  }, v = a.length > 0 || i.trim().length > 0, x = async () => {
    if (v) {
      d(!0), f(null);
      try {
        const w = await t.answerQuestion({
          questionId: e.questionId,
          selectedIds: a,
          customText: i.trim() || null,
          conversationId: n ?? void 0,
          ...e.rememberDecision ? { persist: { enabled: b, scope: _, why: S.trim() || null } } : {}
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
            checked: b,
            disabled: c,
            onChange: (w) => C(w.target.checked)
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
              value: _,
              disabled: c,
              onChange: (w) => m(w.target.value),
              children: ig.map((w) => /* @__PURE__ */ s("option", { value: w.id, children: w.label }, w.id))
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
            onChange: (w) => g(w.target.value)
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
        onClick: () => void x(),
        children: "Send"
      }
    ) }),
    p ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: p }) : null
  ] });
}
function Xo({
  plan: e
}) {
  return /* @__PURE__ */ u("div", { className: "nexus-chat__plan-card", role: "region", "aria-label": "Active plan", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__plan-head", children: [
      /* @__PURE__ */ s("strong", { children: e.title }),
      /* @__PURE__ */ u("span", { className: "nexus-chat__muted", children: [
        e.status || "active",
        " · ",
        Qu(e.todos).label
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
function Qo({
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
function Zo(e) {
  var a, o;
  if (!e || typeof e != "object") return !1;
  const t = e;
  if ([t.code, t.kind, (a = t.error) == null ? void 0 : a.code, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.code)].some((i) => i === "APP_ACCESS_FORBIDDEN" || i === "APP_COMMAND_FORBIDDEN")) return !0;
  const r = [t.message, (o = t.error) == null ? void 0 : o.message, ...(t.errorObjects || []).map((i) => i == null ? void 0 : i.message)].filter(Boolean).join(" ");
  return /APP_ACCESS_FORBIDDEN|not available to app identities|OAuth2 app grant/i.test(r);
}
function ei(e) {
  const { grantId: t, decision: n, selectedScope: r = null, transport: a = "command" } = e, o = n !== "deny_once" && r ? { scope: r } : {};
  return a === "client-tool-result" ? {
    command: "anx.communicate.client-tool.result",
    payload: { result: { approved: n === "allow_once" || n === "allow_always", decision: n, grantId: t, ...o } }
  } : {
    command: "anx.security.data-access.respond",
    payload: { grantId: t, decision: n, ...o }
  };
}
function ti({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  dataAccessTransport: a = "command",
  onResponded: o,
  onSca: i
}) {
  var m;
  const [l, c] = N(null), [d, p] = N(!1), [f, b] = N(
    (m = e.scopeChoices) != null && m[0] ? `${e.scopeChoices[0].kind}:${e.scopeChoices[0].id}` : ""
  ), C = async (S, g) => {
    var w;
    const v = ei({
      grantId: e.grantId,
      decision: S,
      selectedScope: g,
      transport: "client-tool-result"
    }).payload.result;
    if (n != null && n.resumeClientTool && e.callId) {
      const A = await n.resumeClientTool({
        callId: e.callId,
        conversationId: r || void 0,
        result: v
      });
      if (A.ok) {
        o();
        return;
      }
      c(A.message || "Failed to record decision");
      return;
    }
    const x = await (t == null ? void 0 : t.send("anx.communicate.client-tool.result", {
      conversationId: r || void 0,
      callId: e.callId,
      result: v
    }));
    if (x && x.ok === !1) {
      c(((w = x.error) == null ? void 0 : w.message) || x.message || "Failed to record decision");
      return;
    }
    o();
  }, _ = async (S) => {
    var v;
    if (!e.grantId) {
      c("Missing grantId");
      return;
    }
    p(!0), c(null);
    const g = (e.scopeChoices || []).find((x) => `${x.kind}:${x.id}` === f), y = g && !g.isLeaf ? { kind: g.kind, id: g.id } : null;
    try {
      if (a === "client-tool-result") {
        await C(S, y);
        return;
      }
      if (!(t != null && t.send)) {
        o();
        return;
      }
      const x = ei({
        grantId: e.grantId,
        decision: S,
        selectedScope: y,
        transport: "command"
      }), w = await t.send(x.command, x.payload);
      if ((w == null ? void 0 : w.kind) === "sca_required" || (w == null ? void 0 : w.responseCode) === 202) {
        i == null || i({
          authRequestId: w.authRequestId ?? null,
          command: "anx.security.data-access.respond"
        });
        return;
      }
      if ((w == null ? void 0 : w.ok) === !1) {
        if (Zo(w)) {
          await C(S, y);
          return;
        }
        c(((v = w.error) == null ? void 0 : v.message) || w.message || "Failed to record decision");
        return;
      }
      o();
    } catch (x) {
      if (Zo(x))
        try {
          await C(
            S,
            g && !g.isLeaf ? { kind: g.kind, id: g.id } : null
          );
          return;
        } catch (w) {
          c(w instanceof Error ? w.message : String(w));
          return;
        }
      c(x instanceof Error ? x.message : String(x));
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
            onChange: () => b(g)
          }
        ),
        " ",
        S.label
      ] }, g);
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
function lg(e) {
  return [...e.commandNames || [], ...e.command ? [e.command] : []].filter((t, n, r) => t.trim() && r.indexOf(t) === n).slice(0, 6);
}
function ni(e) {
  return !!(e.requiredOnboardingType && !e.onboardingSatisfied);
}
async function ri(e, t, n) {
  var o, i, l, c, d, p, f;
  if (!(e != null && e.send)) return { kind: "ok" };
  const r = await e.send("anx.ai-agents.elevations.respond", {
    elevationId: t,
    decision: n
  });
  if ((r == null ? void 0 : r.kind) === "sca_required" || (r == null ? void 0 : r.responseCode) === 202)
    return { kind: "sca", authRequestId: r.authRequestId ?? null };
  if (!((r == null ? void 0 : r.ok) === !0 || (r == null ? void 0 : r.kind) === "ok" || (r == null ? void 0 : r.responseCode) === 200 || ((o = r == null ? void 0 : r.response) == null ? void 0 : o.responseCode) === 200)) {
    const b = ((i = r == null ? void 0 : r.error) == null ? void 0 : i.message) || ((c = (l = r == null ? void 0 : r.errorObjects) == null ? void 0 : l[0]) == null ? void 0 : c.message) || ((f = (p = (d = r == null ? void 0 : r.response) == null ? void 0 : d.errorObjects) == null ? void 0 : p[0]) == null ? void 0 : f.message) || (r == null ? void 0 : r.message) || "Failed to record decision";
    return n !== "deny" && /in status 'active'/.test(b) ? { kind: "ok" } : { kind: "error", message: b };
  }
  return { kind: "ok" };
}
async function ai(e, t) {
  const n = String(t.callId || "").trim();
  return !(e != null && e.resumeClientTool) || !n ? { ok: !0 } : e.resumeClientTool({
    callId: n,
    conversationId: t.conversationId || void 0,
    result: { approved: t.decision !== "deny", decision: t.decision }
  });
}
function tc({
  prompts: e,
  client: t,
  chat: n,
  conversationId: r,
  onChange: a,
  onSca: o
}) {
  const [i, l] = N(null), [c, d] = N(null), [p, f] = N(!1);
  if (!e.length) return null;
  const b = e.filter((g) => g.elevationId && !ni(g)), C = async (g, y) => {
    const v = String(g.elevationId || "").trim();
    if (!v) {
      l("Missing elevationId");
      return;
    }
    d(v), l(null);
    try {
      const x = await ri(t, v, y);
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
      a(e.filter((w) => w.elevationId !== v)), await ai(n, {
        callId: g.callId,
        conversationId: g.conversationId ?? r,
        decision: y
      });
    } catch (x) {
      l(x instanceof Error ? x.message : String(x));
    } finally {
      d(null);
    }
  }, _ = async (g) => {
    if (!b.length) return;
    f(!0), l(null);
    const y = [...e], v = [], x = /* @__PURE__ */ new Set();
    let w;
    try {
      for (const A of b) {
        const O = String(A.elevationId || "").trim();
        if (!O) continue;
        const U = await ri(t, O, g);
        if (U.kind === "sca") {
          o == null || o({
            authRequestId: U.authRequestId,
            command: "anx.ai-agents.elevations.respond"
          });
          break;
        }
        if (U.kind === "error") {
          v.push(`${A.pack || O}: ${U.message}`);
          continue;
        }
        const E = y.findIndex((R) => R.elevationId === O);
        E >= 0 && y.splice(E, 1);
        const k = String(A.callId || "").trim();
        k && (x.add(k), w = w ?? A.conversationId);
      }
      a(y), v.length && l(v[0]);
      for (const A of x)
        await ai(n, {
          callId: A,
          conversationId: w ?? r,
          decision: g
        });
    } catch (A) {
      l(A instanceof Error ? A.message : String(A));
    } finally {
      f(!1);
    }
  }, m = p || c != null, S = e.length > 1;
  return /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-dock", role: "region", "aria-label": "Permission elevation", children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__elevation-head", children: /* @__PURE__ */ s("strong", { children: S ? `Permissions needed (${e.length})` : "Permission needed" }) }),
    S && b.length > 1 ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions nexus-chat__elevation-bulk", children: [
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn",
          disabled: m,
          onClick: () => void _("deny"),
          children: "Deny all"
        }
      ),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: "nexus-chat__btn nexus-chat__btn--primary",
          disabled: m,
          onClick: () => void _("allow_session"),
          children: "Allow all for conversation"
        }
      )
    ] }) : null,
    /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-items", children: e.map((g) => {
      const y = String(g.elevationId || ""), v = ni(g), x = lg(g), w = c === y || p;
      return /* @__PURE__ */ u("li", { className: "nexus-chat__elevation-item", children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__elevation-item-head", children: [
          g.pack ? /* @__PURE__ */ s("span", { className: "nexus-chat__elevation-pack", children: g.pack }) : null,
          /* @__PURE__ */ s("p", { className: "nexus-chat__elevation-reason", children: g.reason || g.message || "This action needs your approval before the agent can continue." })
        ] }),
        x.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__elevation-commands", children: x.map((A) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ s("code", { children: A }) }, A)) }) : null,
        v ? /* @__PURE__ */ u("div", { className: "nexus-chat__error", children: [
          "Complete ",
          g.requiredOnboardingType,
          " onboarding before granting this permission."
        ] }) : /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: w,
              onClick: () => void C(g, "deny"),
              children: "Deny"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: w,
              onClick: () => void C(g, "allow_once"),
              children: "Allow once"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: w,
              onClick: () => void C(g, "allow_session"),
              children: "Allow for conversation"
            }
          ),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              disabled: w,
              onClick: () => void C(g, "allow_always"),
              children: "Allow always (this agent)"
            }
          )
        ] }),
        v ? null : /* @__PURE__ */ u("p", { className: "nexus-chat__elevation-hint", children: [
          /* @__PURE__ */ s("strong", { children: "Allow always" }),
          " applies to your future conversations with this agent only — it never grants anything to other people who chat with this agent."
        ] })
      ] }, y || x[0] || g.pack || "elevation");
    }) }),
    i ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: cg(i) }) : null
  ] });
}
function Dy({
  prompt: e,
  client: t,
  chat: n,
  conversationId: r,
  onResponded: a,
  onSca: o
}) {
  return /* @__PURE__ */ s(
    tc,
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
function cg(e) {
  return e === "COMMAND_NOT_ALLOWED" || e.includes("COMMAND_NOT_ALLOWED") ? "This app cannot record that decision yet." : /OAuth2 app grant|APP_COMMAND_FORBIDDEN/i.test(e) ? "Sign in again so this app can approve agent permissions." : e;
}
function si({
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
function ug(e) {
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
function nc(e) {
  if (!Array.isArray(e) || !e.length) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (String(r.status || "").toLowerCase() !== "pending") continue;
    const a = ug(r);
    !(a != null && a.elevationId) || n.has(a.elevationId) || (n.add(a.elevationId), t.push(a));
  }
  return t;
}
function Oy(e) {
  return nc(e)[0] || null;
}
function oi(e, t = {}) {
  const n = Array.isArray(e) ? e : [], r = t.conversationId || null, a = t.callId || null;
  return n.map((o) => ({
    ...o,
    conversationId: o.conversationId ?? r,
    callId: o.callId ?? a
  }));
}
function dg(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  if (t.ok === !1) return [];
  const n = t.responseObject ?? t.data;
  return Array.isArray(n) ? n : [];
}
function ii(e, t) {
  if (!t) return [...e];
  const n = String(t.elevationId || "").trim();
  if (!n) return [...e];
  const r = { ...t, elevationId: n }, a = e.findIndex((i) => i.elevationId === n);
  if (a < 0) return [...e, r];
  const o = [...e];
  return o[a] = { ...o[a], ...r }, o;
}
function Fy(e, t) {
  const n = String(t || "").trim();
  return n ? e.filter((r) => r.elevationId !== n) : [...e];
}
function li(e) {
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
const ci = Pa("nexus-chat-react");
function ui(e) {
  if (!e || typeof e != "object") return [];
  const t = e, n = t.responseObject ?? t.data ?? t;
  if (Array.isArray(n)) return n;
  if (n && typeof n == "object") {
    const r = n.items || n.assets;
    if (Array.isArray(r)) return r;
  }
  return [];
}
function hg(e) {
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
function fg({ open: e, onClose: t, client: n, isAdmin: r, currentUserId: a }) {
  var D;
  const [o, i] = N([]), [l, c] = N("me"), [d, p] = N({ v: 1 }), [f, b] = N([]), [C, _] = N(null), [m, S] = N(null), [g, y] = N(null), [v, x] = N(!1), [w, A] = N(null), O = he(
    () => [{ kind: "me", id: "me", label: "Me" }, ...o],
    [o]
  ), U = ae(async () => {
    if (n != null && n.send)
      try {
        const T = await n.send("anx.ai-agents.virtual-employees.list", {}), B = ui(T);
        i(
          B.map((X) => {
            if (!X || typeof X != "object") return null;
            const K = X, me = String(K.id || K._id || K.virtualEmployeeId || "");
            if (!me) return null;
            const G = String(K.displayName || K.name || me);
            return { kind: "agent", id: me, label: G };
          }).filter((X) => !!X)
        );
      } catch {
        i([]);
      }
  }, [n]), E = ae(async () => {
    if (n != null && n.send) {
      _(null);
      try {
        const T = await n.send("anx.inference.avatar-assets.list", {}), B = ui(T).map(hg).filter((K) => !!K), X = a || null;
        b(
          B.filter(
            (K) => K.visibility === "public" && K.validationStatus === "verified" ? !0 : X != null && K.ownerId === X
          )
        );
      } catch (T) {
        _(
          T instanceof Error ? T.message : "Avatar catalog unavailable (commands may not be deployed yet)."
        ), b([]);
      }
    }
  }, [n, a]);
  if (W(() => {
    e && (U(), E());
  }, [e, U, E]), W(() => {
    const T = ci.get(l) || { v: 1 };
    p(xr(T, { v: 1 })), S(null), y(null);
  }, [l]), !e) return null;
  const k = (T) => {
    p((B) => xr(B, { ...T, v: 1 }));
  }, R = async () => {
    if (d.vrmUrl && String(d.vrmUrl).startsWith("blob:")) {
      S("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    if (d.gestureManifestUrl && String(d.gestureManifestUrl).startsWith("blob:")) {
      S("Do not save blob: URLs. Upload an asset to the catalog first.");
      return;
    }
    x(!0), S(null), y(null);
    const T = { ...d, v: 1 };
    ci.set(l, T);
    const B = Bi(T);
    try {
      if (!(n != null && n.send)) {
        y("Saved locally (no command client).");
        return;
      }
      if (l === "me") {
        const X = await n.send("anx.users.profile.update", {
          profile: B,
          ...B
        });
        if ((X == null ? void 0 : X.ok) === !1) {
          S(X.message || "Profile update failed");
          return;
        }
      } else {
        const X = await n.send("anx.ai-agents.virtual-employees.update", {
          id: l,
          employeeId: l,
          presence: B.presence,
          vrmUrl: B.vrmUrl,
          avatar3dUrl: B.avatar3dUrl,
          publicProfile: B
        });
        if ((X == null ? void 0 : X.ok) === !1) {
          S(X.message || "Agent update failed");
          return;
        }
      }
      y("Saved");
    } catch (X) {
      S(X instanceof Error ? X.message : String(X));
    } finally {
      x(!1);
    }
  }, P = async (T) => {
    if (!(!T || !(n != null && n.send))) {
      A(null), x(!0);
      try {
        const B = await T.arrayBuffer(), X = new Uint8Array(B);
        let K = "";
        for (let ve = 0; ve < X.length; ve += 1) K += String.fromCharCode(X[ve]);
        const me = btoa(K), G = T.name.toLowerCase(), oe = G.endsWith(".vrma") ? "vrma" : G.endsWith(".vrm") ? "vrm" : void 0, ce = await n.send("anx.inference.avatar-assets.upload", {
          filename: T.name,
          mimeType: T.type || "application/octet-stream",
          dataBase64: me,
          visibility: "private",
          license: "owner",
          ...oe ? { kind: oe } : {}
        });
        if ((ce == null ? void 0 : ce.ok) === !1) {
          A(ce.message || "Upload failed (catalog may not be deployed yet).");
          return;
        }
        const ge = ce.responseObject || ce.data, fe = ge && typeof ge.id == "string" ? ge.id : null;
        if (fe) {
          const ve = li({
            id: fe,
            url: ge == null ? void 0 : ge.url,
            kind: (ge == null ? void 0 : ge.kind) || oe,
            validationStatus: (ge == null ? void 0 : ge.validationStatus) || "pending_admin"
          });
          ve ? k(ve) : A("Upload did not return a catalog URL.");
        } else
          A("Upload did not return a catalog asset id.");
        await E();
      } catch (B) {
        A(
          B instanceof Error ? B.message : "Upload failed (catalog may not be deployed yet)."
        );
      } finally {
        x(!1);
      }
    }
  }, $ = async (T, B) => {
    if (!(!(n != null && n.send) || !r)) {
      x(!0);
      try {
        await n.send("anx.inference.avatar-assets.set-validation", {
          assetId: T,
          validationStatus: B
        }), await E();
      } catch (X) {
        _(X instanceof Error ? X.message : "set-validation failed");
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
              children: O.map((T) => /* @__PURE__ */ s("option", { value: T.id, children: T.label }, T.id))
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
                  A("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                k({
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
                  A("blob: URLs are not allowed — upload via the catalog.");
                  return;
                }
                k({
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
              onChange: (T) => k({ defaultMood: T.target.value || null })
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
              onChange: (T) => k({ voiceId: T.target.value || null, fishVoiceId: T.target.value || null })
            }
          )
        ] }),
        /* @__PURE__ */ u("label", { className: "nexus-chat__config-field nexus-chat__config-check", children: [
          /* @__PURE__ */ s(
            "input",
            {
              type: "checkbox",
              checked: ((D = d.settings) == null ? void 0 : D.lip_sync_enabled) !== !1,
              onChange: (T) => k({ settings: { ...d.settings, lip_sync_enabled: T.target.checked } })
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
              disabled: v || !n,
              onChange: (T) => {
                var B;
                return void P(((B = T.target.files) == null ? void 0 : B[0]) || null);
              }
            }
          ),
          w ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: w }) : null,
          /* @__PURE__ */ s("ul", { className: "nexus-chat__asset-list", children: f.map((T) => {
            var B, X;
            return /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: "nexus-chat__btn",
                  disabled: !T.url || T.url.startsWith("blob:"),
                  onClick: () => {
                    const K = li(T);
                    K && k(K);
                  },
                  children: "Use"
                }
              ),
              lh(T) && T.url && !T.url.startsWith("blob:") ? /* @__PURE__ */ s(
                Pt,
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
                  ((X = T.details) == null ? void 0 : X.aiReview) == null ? "null" : JSON.stringify(T.details.aiReview)
                ] })
              ] }),
              r ? /* @__PURE__ */ u("div", { className: "nexus-chat__grant-actions", children: [
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: v,
                    onClick: () => void $(T.id, "verified"),
                    children: "Verify"
                  }
                ),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: "nexus-chat__btn",
                    disabled: v,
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
            disabled: v,
            onClick: () => void R(),
            children: "Save presence"
          }
        ) }),
        m ? /* @__PURE__ */ s("div", { className: "nexus-chat__error", children: m }) : null,
        g ? /* @__PURE__ */ s("div", { className: "nexus-chat__muted", children: g }) : null
      ]
    }
  ) });
}
function mg({
  conversationId: e,
  title: t,
  store: n = wt
}) {
  const r = Tr(e, n), a = r.speaking, o = r.autoVoice;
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
const pg = {
  rename: "Rename",
  archive: "Archive",
  delete: "Delete",
  leave_group: "Leave group",
  reset: "Reset conversation",
  room_settings: "Room settings"
};
function gg(e) {
  return e.kind === "group" ? ["rename", "archive", "leave_group", "room_settings"] : e.kind === "agent" ? ["rename", "archive", "delete", "reset"] : ["rename", "archive", "delete"];
}
const di = [
  { id: "all", label: "All" },
  { id: "humans", label: "Humans" },
  { id: "agents", label: "Agents" },
  { id: "groups", label: "Groups" },
  { id: "pinned", label: "Pinned" }
];
function yg(e) {
  const t = e.orgId ? e.orgLogo : e.avatarUrl;
  return typeof t == "string" && t.trim() ? t : null;
}
function hi(e, t, n) {
  const r = e.label || (e.orgId ? "Organization" : "Private");
  return wl(n) ? `${r} · sign in again` : t ? `${r} · hidden` : r;
}
const rc = "anx-chat-session-list:latest-only";
function bg(e = !1) {
  try {
    const t = localStorage.getItem(rc);
    return t == null ? e : t === "1" || t === "true";
  } catch {
    return e;
  }
}
function vg(e) {
  try {
    localStorage.setItem(rc, e ? "1" : "0");
  } catch {
  }
}
function fi(e) {
  const [t, n] = N("all"), [r, a] = N(""), [o, i] = N(!1), [l, c] = N(!1), [d, p] = N(() => bg(!1)), [f, b] = N({}), [C, _] = N(null), m = V(null), g = e.identities.filter((k) => !e.hiddenKeys.includes(k.key)).length > 1, y = he(
    () => new Set(e.pendingApprovalConversationIds || []),
    [e.pendingApprovalConversationIds]
  ), v = (k) => {
    if (!k) return null;
    const R = e.identities.find((P) => P.orgId === k);
    return (R == null ? void 0 : R.label) || null;
  }, x = he(() => {
    const k = di.find((R) => R.id === t);
    return k ? `Filter: ${k.label}` : "Filter";
  }, [t]), { rows: w, nestedByParent: A } = he(() => {
    const k = r.trim().toLowerCase(), { parents: R, children: P } = um(e.rows), $ = /* @__PURE__ */ new Map();
    for (const T of R) {
      const B = cm(T, e.rows, {
        parentFocused: T.id === e.activeRowId,
        activeRowId: e.activeRowId
      });
      B.length && $.set(T.conversationId, B);
    }
    let D = [...R, ...P].filter((T) => tm(T, t)).filter((T) => !k || `${T.title} ${T.summary} ${T.agentName || ""}`.toLowerCase().includes(k) ? !0 : bn(T) ? !1 : ($.get(T.conversationId) || []).some(
      (X) => `${X.title} ${X.summary}`.toLowerCase().includes(k)
    )).sort((T, B) => B.updatedAt - T.updatedAt);
    return d && (D = dm(D, { isActive: (T) => T.id === e.activeRowId })), { rows: D, nestedByParent: $ };
  }, [e.rows, e.activeRowId, t, r, d]), O = () => {
    i(!1), c(!1), _(null);
  };
  W(() => {
    const k = (R) => {
      const P = m.current;
      P && R.target instanceof Node && P.contains(R.target) || (O(), b(($) => Object.values($).some(Boolean) ? {} : $));
    };
    return document.addEventListener("pointerdown", k, !0), () => document.removeEventListener("pointerdown", k, !0);
  }, []);
  const U = () => {
    p((k) => (vg(!k), !k));
  }, E = (k, R) => {
    R.preventDefault(), R.stopPropagation(), i(!1), c(!1), _({ row: k, x: R.clientX || 0, y: R.clientY || 0 });
  };
  return /* @__PURE__ */ u("div", { className: "nexus-chat__inbox", ref: m, children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__session-toolbar", role: "toolbar", "aria-label": "Conversations", children: [
      /* @__PURE__ */ u("label", { className: "nexus-chat__session-search", children: [
        /* @__PURE__ */ s("span", { className: "nexus-chat__sr", children: "Search conversations" }),
        /* @__PURE__ */ s(ef, { className: "nexus-chat__session-search-icon", size: 14 }),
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
            title: x,
            "aria-label": x,
            "aria-haspopup": "listbox",
            "aria-expanded": o,
            onClick: (k) => {
              k.stopPropagation(), c(!1), i((R) => !R);
            },
            children: /* @__PURE__ */ s(Qh, { size: 14 })
          }
        ),
        o ? /* @__PURE__ */ s("ul", { className: "nexus-chat__session-dropdown", role: "listbox", "aria-label": "Filter conversations", children: di.map((k) => /* @__PURE__ */ s(
          "li",
          {
            role: "option",
            "aria-selected": t === k.id,
            className: `nexus-chat__session-dropdown-item${t === k.id ? " is-active" : ""}`,
            onClick: (R) => {
              R.stopPropagation(), n(k.id), i(!1);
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
              k.stopPropagation(), i(!1), c((R) => !R);
            },
            children: /* @__PURE__ */ s(Zh, { size: 15 })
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
                    var R;
                    k.stopPropagation(), c(!1), (R = e.onNewConversation) == null || R.call(e, "new-agent");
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
                    var R;
                    k.stopPropagation(), c(!1), (R = e.onNewConversation) == null || R.call(e, "new-dm");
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
                    var R;
                    k.stopPropagation(), c(!1), (R = e.onNewConversation) == null || R.call(e, "new-group");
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
      const R = e.hiddenKeys.includes(k.key), P = fm(k, e.identityStatus), $ = wl(P), D = yg(k);
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          className: `nexus-chat__identity-chip${k.orgId ? "" : " nexus-chat__identity-chip--private"}${R ? " is-hidden" : ""}${$ ? " is-error" : ""}`,
          title: hi(k, R, P),
          "aria-label": hi(k, R, P),
          "aria-pressed": !R,
          onClick: (T) => {
            T.stopPropagation(), e.onToggleIdentity(k.key);
          },
          children: D ? /* @__PURE__ */ s(
            Pt,
            {
              src: D,
              alt: "",
              className: "nexus-chat__identity-logo",
              fallback: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: un(k.label) })
            }
          ) : /* @__PURE__ */ s("span", { className: "nexus-chat__identity-logo", children: /* @__PURE__ */ s("span", { className: "nexus-chat__identity-initials", children: un(k.label) }) })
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
            var R;
            k.stopPropagation(), (R = e.onOpenArchived) == null || R.call(e);
          },
          children: [
            /* @__PURE__ */ s(nf, { size: 12 }),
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
            k.stopPropagation(), U();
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
        var X;
        const R = Ea(k, e.highlightAgentId), P = lm(k, v(k.orgId)), $ = om(k, e.activityConnectionStatus || "disconnected"), D = A.get(k.conversationId) || [], T = !!f[k.conversationId], B = D.filter((K) => K.streaming).length;
        return /* @__PURE__ */ u(
          "div",
          {
            role: "listitem",
            className: `nexus-chat__session-row${e.activeRowId === k.id ? " is-active" : ""}${R ? " nexus-chat__session-row--highlight" : ""}${T ? " is-nest-open" : ""}`,
            "aria-current": R ? "true" : void 0,
            onClick: () => e.onOpen(k),
            onContextMenu: (K) => E(k, K),
            children: [
              /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
                Na(k, g) ? /* @__PURE__ */ s(
                  Pt,
                  {
                    src: Na(k, g) || "",
                    alt: ((X = k.ownerAttribution) == null ? void 0 : X.label) || "",
                    className: "nexus-chat__session-owner",
                    fallback: ""
                  }
                ) : null,
                /* @__PURE__ */ u("span", { className: "nexus-chat__session-avatar", children: [
                  /* @__PURE__ */ s("span", { className: "nexus-chat__session-face", children: k.avatarUrl ? /* @__PURE__ */ s(
                    Pt,
                    {
                      src: k.avatarUrl,
                      alt: "",
                      fallback: un(k.avatarName || k.title)
                    }
                  ) : /* @__PURE__ */ s("span", { className: "nexus-chat__session-initials", children: un(k.avatarName || k.title) }) }),
                  /* @__PURE__ */ s(
                    "span",
                    {
                      className: `nexus-chat__session-presence is-${$}`,
                      title: im($),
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
                  k.backgroundSubAgentCompleted && !D.length ? /* @__PURE__ */ s(
                    "span",
                    {
                      className: "nexus-chat__session-badge nexus-chat__session-badge--done",
                      title: "Background subagent finished",
                      children: "Done"
                    }
                  ) : null,
                  k.unreadCount > 0 ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-unread", children: k.unreadCount }) : null,
                  /* @__PURE__ */ s(mg, { conversationId: k.conversationId, title: `Voice: ${k.title}` })
                ] }),
                D.length || k.activeSubAgentCount || k.summary || P ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-subtitle", children: [
                  D.length ? /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: `nexus-chat__session-nest-toggle${B ? " is-live" : ""}${T ? " is-open" : ""}`,
                      "aria-expanded": T,
                      title: B ? `${B} running · click to ${T ? "collapse" : "expand"}` : `Subagents · click to ${T ? "collapse" : "expand"}`,
                      onClick: (K) => {
                        K.stopPropagation(), b((me) => me[k.conversationId] ? {} : { [k.conversationId]: !0 });
                      },
                      children: [
                        B ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }) : null,
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: B && B === D.length ? B === 1 ? "1 subagent" : `${B} subagents` : B ? `${B}/${D.length} subagents` : D.length === 1 ? "1 subagent" : `${D.length} subagents` }),
                        /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-chev", "aria-hidden": "true", children: T ? "▾" : "▸" })
                      ]
                    }
                  ) : k.activeSubAgentCount ? /* @__PURE__ */ u("span", { className: "nexus-chat__session-nest-toggle is-live", children: [
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-pulse", "aria-hidden": "true" }),
                    /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest-label", children: k.activeSubAgentCount === 1 ? "1 subagent" : `${k.activeSubAgentCount} subagents` })
                  ] }) : k.summary ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-subtitle-text", children: k.summary }) : null,
                  P && !D.length && !k.activeSubAgentCount ? /* @__PURE__ */ s("span", { className: `nexus-chat__session-badge nexus-chat__session-badge--${P.tone}`, children: P.text }) : null
                ] }) : null,
                T && D.length ? /* @__PURE__ */ s("span", { className: "nexus-chat__session-nest", role: "list", onClick: (K) => K.stopPropagation(), children: D.map((K) => /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "listitem",
                    className: `nexus-chat__session-nest-item${K.id === e.activeRowId ? " is-active" : ""}${K.streaming ? " is-live" : ""}`,
                    title: K.title,
                    onClick: (me) => {
                      me.stopPropagation(), e.onOpen(K);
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
                  "aria-label": `Actions for ${k.title}`,
                  onClick: (K) => E(k, K),
                  children: /* @__PURE__ */ s(tf, { size: 14 })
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
            children: gg(C.row).map((k) => /* @__PURE__ */ s(
              "li",
              {
                role: "menuitem",
                onClick: (R) => {
                  var P;
                  R.stopPropagation(), _(null), (P = e.onRowAction) == null || P.call(e, k, C.row);
                },
                children: pg[k]
              },
              k
            ))
          }
        )
      }
    ) : null
  ] });
}
function mi(e) {
  return !e || e.type !== "agent" ? !1 : !!(e.scope === "org" || e.orgId);
}
function _g(e, t) {
  const n = Array.isArray(e) ? e.filter(Boolean) : [];
  return t === "agent" ? n.filter((r) => r.type === "agent" || r.type === "asset_agent") : n.filter((r) => r.type === "user");
}
function pi(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((r) => String(r.name || "").toLowerCase().includes(n)) : e;
}
function gi(e) {
  return e.filter((t) => t.contacts.length);
}
function xg(e, t, n = "general") {
  if (t !== "agent")
    return [{ id: "people", label: null, contacts: e }];
  const r = e.filter((d) => d.type === "agent"), a = e.filter((d) => d.type === "asset_agent"), o = r.filter((d) => !mi(d)), i = r.filter((d) => mi(d)), l = a.filter((d) => d.relation !== "operator"), c = a.filter((d) => d.relation === "operator");
  return gi(n === "assets" ? [
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ] : [
    { id: "own_agents", label: "Own agents", contacts: o },
    { id: "org_agents", label: "Org agents", contacts: i },
    { id: "own_assets", label: "Own assets", contacts: l },
    { id: "other_assets", label: "Other assets", contacts: c }
  ]);
}
function Ig(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const r of e) {
    const a = String((r == null ? void 0 : r.id) || "").trim();
    !a || t.has(a) || (t.add(a), n.push(r));
  }
  return n;
}
function dn(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Cg(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of [e.id, e.virtualEmployeeId, e.agentId, e.assetId]) {
    const r = dn(n);
    r && t.add(r);
  }
  for (const n of e.aliases || []) {
    const r = dn(n);
    r && t.add(r);
  }
  return Array.from(t);
}
function kg(e) {
  const t = /* @__PURE__ */ new Map();
  for (const l of e.grants) {
    const c = dn(l == null ? void 0 : l.clientId);
    if (!c) continue;
    const d = dn(l.clientName) || c;
    t.has(c) || t.set(c, d);
  }
  const n = /* @__PURE__ */ new Map();
  for (const l of e.contacts)
    if (!(l.type !== "agent" && l.type !== "asset_agent"))
      for (const c of Cg(l))
        n.has(c) || n.set(c, l);
  const r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const l of e.installs) {
    if ((l == null ? void 0 : l.enabled) === !1) continue;
    const c = dn(l == null ? void 0 : l.oauthClientId);
    if (!c) continue;
    const d = l.target && typeof l.target == "object" ? l.target : {}, p = dn(d.veId);
    if (!p) continue;
    const f = n.get(p);
    if (!f) continue;
    let b = r.get(c);
    b || (b = [], r.set(c, b), a.set(c, /* @__PURE__ */ new Set()));
    const C = String(f.id || "").trim();
    !C || a.get(c).has(C) || (a.get(c).add(C), b.push(f));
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
function Ng(e) {
  return e.filter((t) => t.agents.length > 0).map((t) => ({ id: `app:${t.clientId}`, label: t.label, contacts: t.agents }));
}
function yi(e, t = Date.now()) {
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
function bi(e) {
  return e === "agent" ? "Message agent" : "Direct message";
}
function vi(e, t) {
  return e !== "agent" ? "Search people…" : t === "assets" ? "Search assets…" : t === "apps" ? "Search app agents…" : "Search agents and assets…";
}
function wg(e, t) {
  return e !== "agent" ? "No people found" : t === "assets" ? "No talkable assets" : t === "apps" ? "No app agents found" : "No agents found";
}
function Sg(e) {
  return String(e.id || "").trim();
}
function _i(e) {
  const [t, n] = N(""), [r, a] = N(""), [o, i] = N("general"), [l, c] = N(!1);
  W(() => {
    e.open && (n(""), a(""), i("general"), c(!1));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const _ = (m) => {
      m.key === "Escape" && e.onClose();
    };
    return document.addEventListener("keydown", _), () => document.removeEventListener("keydown", _);
  }, [e.open, e.onClose]);
  const d = he(() => {
    if (e.mode === "agent" && o === "apps")
      return Ng(e.apps || []).map((m) => ({
        ...m,
        contacts: pi(m.contacts, t)
      }));
    const _ = pi(
      Ig(_g(e.contacts, e.mode)),
      t
    );
    return xg(_, e.mode, o);
  }, [e.contacts, e.mode, e.apps, o, t]), p = he(
    () => d.reduce((_, m) => _ + m.contacts.length, 0),
    [d]
  ), f = he(
    () => new Set((e.resumableContactIds || []).map((_) => String(_ || "").trim()).filter(Boolean)),
    [e.resumableContactIds]
  );
  if (!e.open) return null;
  const b = e.mode === "agent", C = (_) => e.onSelect({
    contact: _,
    name: r.trim(),
    forceNew: b ? !0 : l
  });
  return /* @__PURE__ */ u("div", { className: "nexus-chat__picker", role: "dialog", "aria-modal": "true", "aria-label": bi(e.mode), children: [
    /* @__PURE__ */ s("div", { className: "nexus-chat__picker-backdrop", onClick: e.onClose }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__picker-panel", children: [
      /* @__PURE__ */ u("div", { className: "nexus-chat__picker-head", children: [
        /* @__PURE__ */ s("strong", { children: bi(e.mode) }),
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
            placeholder: vi(e.mode, o),
            "aria-label": vi(e.mode, o),
            onChange: (_) => n(_.target.value)
          }
        ),
        e.error ? /* @__PURE__ */ s("p", { className: "nexus-chat__picker-error", role: "alert", children: e.error }) : null,
        /* @__PURE__ */ u("ul", { className: "nexus-chat__picker-list", role: "listbox", children: [
          d.map((_) => /* @__PURE__ */ u("li", { className: "nexus-chat__picker-group", children: [
            _.label ? /* @__PURE__ */ s("div", { className: "nexus-chat__picker-group-label", children: _.label }) : null,
            /* @__PURE__ */ s("ul", { className: "nexus-chat__picker-group-list", children: _.contacts.map((m) => {
              var y;
              const S = Sg(m), g = b ? (y = e.lastByContactId) == null ? void 0 : y[S] : void 0;
              return /* @__PURE__ */ u("li", { className: "nexus-chat__picker-item", children: [
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": "false",
                    className: "nexus-chat__picker-row",
                    disabled: e.saving,
                    onClick: () => C(m),
                    children: [
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-avatar", children: m.avatarUrl ? /* @__PURE__ */ s(
                        Pt,
                        {
                          src: m.avatarUrl,
                          alt: "",
                          fallback: un(m.name)
                        }
                      ) : un(m.name) }),
                      /* @__PURE__ */ s("span", { className: "nexus-chat__picker-name", children: m.name }),
                      e.mode === "dm" && f.has(S) ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Resume" }) : null,
                      m.type === "asset_agent" ? /* @__PURE__ */ s("span", { className: "nexus-chat__picker-tag", children: "Asset" }) : null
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
                      title: `Open the last conversation (${yi(g.updatedAt)})`,
                      onClick: () => {
                        var v;
                        return (v = e.onOpenLast) == null ? void 0 : v.call(e, m);
                      },
                      children: [
                        "Open last · ",
                        yi(g.updatedAt)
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
                      onClick: () => C(m),
                      children: "New Chat"
                    }
                  )
                ] }) : null
              ] }, m.id);
            }) })
          ] }, _.id)),
          p ? null : /* @__PURE__ */ s("li", { className: "nexus-chat__picker-empty", children: wg(e.mode, o) })
        ] })
      ] })
    ] })
  ] });
}
function ya(e, t) {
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
async function Ag(e, t) {
  const n = (i, l) => e.send(i, l).catch(() => null), [r, a, o] = await Promise.all([
    n("anx.oauth2.grants.list", { limit: 100 }),
    n("anx.oauth2.org.grants.list", { limit: 100 }),
    n("anx.ai-agents.app-installs.list", {})
  ]);
  return kg({
    grants: [...ya(r, ["items", "grants"]), ...ya(a, ["items", "grants"])],
    installs: ya(o, ["installs"]),
    contacts: t
  });
}
function Ja(e, t) {
  return (typeof e.name == "string" ? e.name.trim() : "") || t;
}
function Tg(e) {
  return (e || []).filter((t) => t && t.type === "agent").map((t) => {
    const n = String(t.virtualEmployeeId || t.agentId || t.id || "");
    return { key: `agent:${n}`, type: "agent", id: n, label: Ja(t, n) };
  }).filter((t) => t.id);
}
function Mg(e) {
  return (e || []).filter((t) => t && t.type === "asset_agent").map((t) => {
    const n = String(t.assetId || ""), r = String(t.assetAgentKey || "");
    return {
      key: `asset_agent:${n}:${r}`,
      type: "asset_agent",
      id: n,
      assetAgentKey: r,
      label: Ja(t, r || n)
    };
  }).filter((t) => t.id && t.assetAgentKey);
}
function Eg(e) {
  return (e || []).filter((t) => t && t.type === "user").map((t) => ({ key: `user:${t.id}`, type: "user", id: t.id, label: Ja(t, t.id) })).filter((t) => t.id);
}
const Ar = 30 * 24 * 3600, Rg = [
  { value: String(7 * 24 * 3600), label: "7 days" },
  { value: String(Ar), label: "30 days (default)", isDefault: !0 },
  { value: String(90 * 24 * 3600), label: "90 days" },
  { value: "off", label: "Keep indefinitely" }
];
function Pg(e) {
  if (e === "off") return null;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : Ar;
}
function Lg(e) {
  const [t, n] = N(""), [r, a] = N([]), [o, i] = N([]), [l, c] = N([]), [d, p] = N(String(Ar));
  W(() => {
    e.open && (n(""), a([]), i([]), c([]), p(String(Ar)));
  }, [e.open]), W(() => {
    if (!e.open) return;
    const g = (y) => {
      y.key === "Escape" && e.onCancel();
    };
    return document.addEventListener("keydown", g), () => document.removeEventListener("keydown", g);
  }, [e.open, e.onCancel]);
  const f = he(() => Tg(e.contacts), [e.contacts]), b = he(() => Mg(e.contacts), [e.contacts]), C = he(() => Eg(e.contacts), [e.contacts]), _ = t.trim().length > 0 && !e.saving;
  if (!e.open) return null;
  const m = (g, y, v) => {
    y(g.includes(v) ? g.filter((x) => x !== v) : [...g, v]);
  }, S = () => {
    if (!_) return;
    const g = [
      ...r.map((v) => f.find((x) => x.key === v)).filter((v) => !!v).map((v) => ({ type: "agent", id: v.id, displayName: v.label })),
      ...o.map((v) => b.find((x) => x.key === v)).filter((v) => !!v).map((v) => ({
        type: "asset_agent",
        id: v.id,
        assetAgentKey: v.assetAgentKey,
        displayName: v.label
      }))
    ], y = l.map((v) => C.find((x) => x.key === v)).filter((v) => !!v).map((v) => ({ type: "user", id: v.id, displayName: v.label }));
    e.onSubmit({
      title: t.trim(),
      encryptionMode: "server_group_v1",
      aiParticipants: g,
      participants: y,
      messageTtlSeconds: Pg(d),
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
      ] }) : /* @__PURE__ */ u(It, { children: [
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
                onChange: () => m(r, a, g.key)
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
                onChange: () => m(o, i, g.key)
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
                onChange: () => m(l, c, g.key)
              }
            ),
            /* @__PURE__ */ s("span", { children: g.label })
          ] }, g.key)) })
        ] }) : null,
        /* @__PURE__ */ u("label", { className: "nexus-chat__picker-field", children: [
          /* @__PURE__ */ s("span", { children: "Message retention" }),
          /* @__PURE__ */ s("select", { value: d, onChange: (g) => p(g.target.value), children: Rg.map((g) => /* @__PURE__ */ s("option", { value: g.value, children: g.label }, g.value)) })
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
              onClick: S,
              children: e.saving ? "Creating…" : "Create"
            }
          )
        ] })
      ] }) })
    ] })
  ] });
}
async function Ug(e, t, n) {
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
  const { conversationId: r } = await zt(e, t.id, t, { forceNew: !0 });
  return { conversationId: r, roomId: null };
}
const ac = 25;
async function $g(e, t) {
  const n = String(t.id || "").trim();
  if (!n) return null;
  let r;
  try {
    r = await e.listRooms();
  } catch {
    return null;
  }
  const a = String(t.name || "").trim().toLowerCase(), o = r.filter((i) => String(i.type || "") === "dm").filter((i) => a ? (Array.isArray(i.participantNames) ? i.participantNames : []).some((c) => String(c || "").trim().toLowerCase() === a) : !0).slice(0, ac);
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
async function Bg(e) {
  let t;
  try {
    t = await e.listRooms();
  } catch {
    return [];
  }
  const n = t.filter((a) => String(a.type || "") === "dm").slice(0, ac), r = /* @__PURE__ */ new Set();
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
async function Dg(e, t, n) {
  const r = typeof (n == null ? void 0 : n.title) == "string" ? n.title.trim() : "";
  if (!(n != null && n.forceNew)) {
    const o = await $g(e, t);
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
async function Og(e, t) {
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
const Fg = 0.125, jg = -2, qg = 3, sc = "anx-chat-text-scale-delta";
function fn(e) {
  return Number.isFinite(e) ? Math.max(jg, Math.min(qg, Math.round(e))) : 0;
}
function Hg(e) {
  return 1 + fn(e) * Fg;
}
function Wg(e, t = "14px") {
  const n = fn(e);
  return n === 0 ? null : `calc(${t} * ${Hg(n)})`;
}
function zg(e = 0) {
  try {
    const t = localStorage.getItem(sc);
    return t == null ? fn(e) : fn(Number(t));
  } catch {
    return fn(e);
  }
}
function Vg(e) {
  try {
    localStorage.setItem(sc, String(fn(e)));
  } catch {
  }
}
function Kg(e, t) {
  if (!e) return;
  const n = Wg(t);
  n ? e.style.setProperty("--nx-chat-font-size", n) : e.style.removeProperty("--nx-chat-font-size");
}
function Gg(e) {
  var l, c;
  const t = !!((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) != null && c.trim()), n = Zu({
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
    highlightAgentId: ed(e.highlightAgentId)
  };
}
function xi({
  runs: e,
  ledger: t,
  className: n,
  onSelect: r
}) {
  const a = td({ runs: e, ledger: t });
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
function Ii({
  className: e,
  compact: t,
  ...n
}) {
  const r = Di(n);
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
function Yg(e) {
  var r, a, o;
  const t = (a = (r = e.lockedAgent) == null ? void 0 : r.virtualEmployeeId) != null && a.trim() ? e.lockedAgent : null, n = !e.fallback;
  return {
    title: t ? ad(t, e.contactName) : ((o = e.contactName) == null ? void 0 : o.trim()) || "Nexus Chat",
    avatarUrl: rd((t == null ? void 0 : t.avatarUrl) || e.hostAvatarUrl, e.serverAvatarUrl),
    empty: nd({
      lockedAgent: t,
      contactSelected: e.contactSelected
    }),
    mountApprovals: n,
    mountSubagents: n,
    mountGrants: n,
    mountToolTimeline: n
  };
}
function Jg(e) {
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
const Ci = ["#51cbce", "#6bd098", "#fbc658", "#ef8157", "#9368e9", "#aaaaaa", "#51bcda", "#f3a4b5"], Xg = {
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
function Qg(e) {
  const t = Xg[e];
  return t || e.replace(/_/g, " ").replace(/\b\w/g, (n) => n.toUpperCase());
}
function ki(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? null : e;
}
function Ni(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function oc(e) {
  const t = ki(e.snapshot), r = (Array.isArray(t == null ? void 0 : t.categories) ? t.categories : []).map((p) => ki(p)).filter((p) => !!p).map((p) => ({
    category: String(p.category || "other"),
    tokens: Ni(p.tokens) ?? 0,
    pct: Ni(p.pct) ?? 0
  })).filter((p) => p.tokens > 0 || p.pct > 0);
  let a = 25;
  const o = r.map((p, f) => {
    const b = Math.max(0, Math.min(100, Math.round(p.pct))), C = {
      category: p.category,
      label: Qg(p.category),
      pct: b,
      color: Ci[f % Ci.length] || "#aaaaaa",
      offset: a
    };
    return a -= b, C;
  }), i = sd({
    snapshot: t ?? null,
    tokensUsed: e.tokensUsed ?? null,
    maxContextTokens: e.maxContextTokens ?? null
  }), l = i.pct, c = i.label, d = (t == null ? void 0 : t.measured) !== !1 && Array.isArray(t == null ? void 0 : t.categories);
  return { pct: l, tokenLabel: c, slices: o, measured: d };
}
function Ma({ model: e }) {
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
function Zg({
  panel: e,
  chat: t,
  conversationId: n
}) {
  const [r, a] = N(!1), [o, i] = N(!1), [l, c] = N(null), d = e == null ? void 0 : e.usage, p = n ?? (e == null ? void 0 : e.conversationId) ?? null, f = !!(p && !(e != null && e.roomId) && (t != null && t.compactConversation)), b = oc({
    snapshot: d == null ? void 0 : d.contextSnapshot,
    tokensUsed: d == null ? void 0 : d.tokensUsed,
    maxContextTokens: d == null ? void 0 : d.maxContextTokens
  }), C = La(d), _ = () => {
    !p || !t || (i(!0), c(null), t.compactConversation({ conversationId: p }).catch((m) => c(m instanceof Error ? m.message : "Compact failed")).finally(() => i(!1)));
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
        children: /* @__PURE__ */ s(hn, { usage: d, compact: !0 })
      }
    ),
    r ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => a(!1), role: "presentation", children: /* @__PURE__ */ u(
      "div",
      {
        className: "nexus-chat__sheet nexus-chat__context-panel",
        role: "dialog",
        "aria-label": "Context",
        onClick: (m) => m.stopPropagation(),
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__sheet-header", children: [
            /* @__PURE__ */ s("strong", { children: "Context" }),
            /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => a(!1), children: "×" })
          ] }),
          /* @__PURE__ */ s(Ma, { model: b }),
          b.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: b.slices.map((m) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: m.color } }),
              m.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              m.pct,
              "%"
            ] })
          ] }, m.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: b.tokenLabel }),
          C.hasAny ? /* @__PURE__ */ s("div", { className: "nexus-chat__context-bars", "data-nexus-usage": "", children: /* @__PURE__ */ s(hn, { usage: d }) }) : null,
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
function ic({
  levels: e,
  value: t,
  onChange: n
}) {
  if (e && !e.length) return null;
  const r = nl(e), a = rl(t, e), o = Math.max(0, r.indexOf(a));
  return /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning", children: [
    /* @__PURE__ */ u("div", { className: "nexus-chat__reasoning-head", children: [
      /* @__PURE__ */ s("span", { children: "Reasoning" }),
      /* @__PURE__ */ s("span", { "data-nexus-reasoning": "", children: br(a) })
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
        "aria-valuetext": br(a),
        "data-nexus-reasoning": "",
        onChange: (i) => {
          const l = r[Number(i.target.value)];
          l && n(l);
        }
      }
    ),
    /* @__PURE__ */ s("div", { className: "nexus-chat__reasoning-stops", children: r.map((i) => /* @__PURE__ */ s("span", { className: i === a ? "is-active" : void 0, children: br(i) }, i)) })
  ] });
}
const wi = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function ba(e) {
  const t = e.trim();
  if (!t || wi.test(t)) return null;
  const n = t.lastIndexOf("/"), r = (n >= 0 ? t.slice(n + 1) : t).replace(/^static:/i, "").trim();
  return !r || wi.test(r) ? null : r;
}
function ey(e) {
  const t = ba(e.label || "");
  if (t) return t;
  const n = ba(e.externalModelId || "");
  return n || ba(e.id || "");
}
function ty(e) {
  const t = $r(Br(e));
  if (!t.prefix && t.label === "Model") return null;
  const n = t.label.trim();
  return n && n !== "Model" ? n : null;
}
function ny(e) {
  if (!e) return null;
  const t = {
    name: ey(e),
    author: ty(e),
    price: Ga(e),
    intel: Ya(e.intelligenceIndex)
  };
  return !t.name && !t.author && !t.price && !t.intel ? null : t;
}
function ry(e, t, n) {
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
function ay(e) {
  if (e.loading) return null;
  const t = String(e.modelsError || "").trim();
  return t || (e.modelCount === 0 ? "No models are available." : null);
}
function sy(e) {
  return e.slices.length > 0 || e.pct != null ? !0 : !!e.tokenLabel && e.tokenLabel !== "—";
}
function oy({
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
  modelsError: b = null,
  chat: C = null,
  conversationId: _ = null
}) {
  const [m, S] = N(!1), [g, y] = N(!1), [v, x] = N(null), w = e == null ? void 0 : e.usage, A = _ ?? (e == null ? void 0 : e.conversationId) ?? null, O = !!(A && !(e != null && e.roomId) && (C != null && C.compactConversation)), U = () => {
    !A || !C || (y(!0), x(null), C.compactConversation({ conversationId: A }).catch((D) => x(D instanceof Error ? D.message : "Compact failed")).finally(() => y(!1)));
  }, E = oc({
    snapshot: w == null ? void 0 : w.contextSnapshot,
    tokensUsed: w == null ? void 0 : w.tokensUsed,
    maxContextTokens: w == null ? void 0 : w.maxContextTokens
  }), k = t.length ? ny(f ?? null) : null, R = sy(E), P = La(w), $ = ay({
    modelsError: b,
    modelCount: t.length,
    loading: n
  });
  return p === "advanced" ? /* @__PURE__ */ u("details", { className: "nexus-chat__advanced", open: void 0, children: [
    /* @__PURE__ */ s("summary", { children: "Advanced" }),
    /* @__PURE__ */ u("div", { className: "nexus-chat__advanced-body", children: [
      c ? d : null,
      /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(
        wr,
        {
          models: t,
          value: r,
          loading: n,
          onChange: a
        }
      ) }),
      /* @__PURE__ */ s(
        ic,
        {
          levels: o,
          value: i,
          onChange: l
        }
      ),
      $ ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: b ? "alert" : void 0, children: $ }) : null,
      k ? /* @__PURE__ */ u("div", { className: "nexus-chat__model-facts", "data-nexus-model-facts": "", children: [
        k.name ? /* @__PURE__ */ s("strong", { children: k.name }) : null,
        k.author ? /* @__PURE__ */ s("span", { children: k.author }) : null,
        k.price ? /* @__PURE__ */ s("span", { title: "Catalog price", children: k.price }) : null,
        k.intel ? /* @__PURE__ */ s("span", { title: "Intelligence score", children: k.intel }) : null
      ] }) : null,
      R ? /* @__PURE__ */ u("div", { "data-nexus-context": "", children: [
        /* @__PURE__ */ s(Ma, { model: E }),
        E.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: E.slices.map((D) => /* @__PURE__ */ u("li", { children: [
          /* @__PURE__ */ u("span", { children: [
            /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: D.color } }),
            D.label
          ] }),
          /* @__PURE__ */ u("span", { children: [
            D.pct,
            "%"
          ] })
        ] }, D.category)) }) : E.tokenLabel && E.tokenLabel !== "—" ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: E.tokenLabel }) : null
      ] }) : null,
      P.hasAny ? /* @__PURE__ */ s("div", { "data-nexus-usage": "", title: "Context usage and prompt-cache hit rate", children: /* @__PURE__ */ s(hn, { usage: w }) }) : null
    ] })
  ] }) : c ? d ? /* @__PURE__ */ s("div", { className: "nexus-chat__usage", "data-nexus-surface": "nexus-login", children: d }) : null : /* @__PURE__ */ u("div", { className: "nexus-chat__usage", children: [
    /* @__PURE__ */ s("div", { "data-nexus-model": "", children: /* @__PURE__ */ s(wr, { models: t, value: r, loading: n, onChange: a }) }),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "nexus-chat__btn nexus-chat__usage-bars-btn",
        "data-nexus-context": "",
        title: "Context usage and prompt-cache hit rate",
        onClick: () => S(!0),
        children: /* @__PURE__ */ s(hn, { usage: w, compact: !0 })
      }
    ),
    m ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-backdrop", onClick: () => S(!1), role: "presentation", children: /* @__PURE__ */ u(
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
          /* @__PURE__ */ s(Ma, { model: E }),
          E.slices.length ? /* @__PURE__ */ s("ul", { className: "nexus-chat__donut-legend", children: E.slices.map((D) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("span", { children: [
              /* @__PURE__ */ s("span", { className: "nexus-chat__donut-dot", style: { background: D.color } }),
              D.label
            ] }),
            /* @__PURE__ */ u("span", { children: [
              D.pct,
              "%"
            ] })
          ] }, D.category)) }) : /* @__PURE__ */ s("p", { className: "nexus-chat__muted", children: E.tokenLabel }),
          /* @__PURE__ */ s(hn, { usage: w }),
          O ? /* @__PURE__ */ s("div", { className: "nexus-chat__sheet-actions", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn nexus-chat__btn--primary",
              disabled: g,
              onClick: U,
              children: g ? "Compacting…" : "Compact"
            }
          ) }) : null,
          v ? /* @__PURE__ */ s("p", { className: "nexus-chat__error", children: v }) : null
        ]
      }
    ) }) : null
  ] });
}
function iy(e) {
  if (!e || typeof e != "object") return e;
  const t = e;
  if (t.ok === !1)
    throw new Error(typeof t.message == "string" ? t.message : "Chat command failed");
  return t.data ?? t.responseObject ?? e;
}
async function ly(e) {
  var l, c;
  const t = new Set(e.hiddenKeys), n = e.identities.filter((d) => d.token && !t.has(d.key)), r = ((c = (l = e.lockedAgent) == null ? void 0 : l.virtualEmployeeId) == null ? void 0 : c.trim()) || "", a = e.status || "active", o = [], i = [];
  return await Promise.all(
    n.map(async (d) => {
      try {
        const p = iy(
          await e.send(d, "anx.communicate.conversations.list", { limit: 50, status: a })
        ), f = Zf(p, ["conversations", "items", "rows"]);
        for (const b of f) {
          if (!b || typeof b != "object") continue;
          const C = Nl(b, {
            key: d.key,
            label: d.label,
            logo: hm(d),
            orgId: d.orgId
          });
          C && (r && !Sl([C], r).length || i.push(C));
        }
      } catch (p) {
        o.push(`${d.label}: ${p instanceof Error ? p.message : "Could not load conversations"}`);
      }
    })
  ), { rows: Tl(i), errors: o };
}
function cy(e) {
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
function uy(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  return t.data && typeof t.data == "object" ? t.data : t.responseObject && typeof t.responseObject == "object" ? t.responseObject : t;
}
function Si(e) {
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
function dy(e) {
  return Array.isArray(e.messages) ? e.messages : Array.isArray(e.turns) ? e.turns : [];
}
async function Ai(e) {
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
    return t.rehydrateTurns(Si(a), { conversationId: r, detachStream: !0 }), { turnCount: a.length, via: "list" };
  if (n && e.expectsContent)
    try {
      const o = await n.send("anx.communicate.conversations.get", { conversationId: r });
      if (!(o && typeof o == "object" && "ok" in o && o.ok === !1)) {
        const l = dy(uy(o));
        if (l.length)
          return t.rehydrateTurns(Si(l), { conversationId: r, detachStream: !0 }), { turnCount: l.length, via: "get" };
      }
    } catch {
    }
  return t.rehydrateTurns([], { conversationId: r, detachStream: !0 }), { turnCount: 0, via: "none" };
}
function Ti(e) {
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
const hy = [];
function fy({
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
  openFileRequest: b,
  onHomeInstallApp: C,
  onHomeGrant: _,
  features: m,
  collapsed: S,
  className: g,
  layout: y = "app",
  onPostToHost: v,
  onInboxEvent: x,
  locale: w,
  isAdmin: A,
  currentUserId: O,
  identities: U = hy,
  agentTarget: E = null,
  lockedAgent: k = null,
  highlightAgentId: R = null,
  conversationList: P,
  pageContext: $ = null,
  tools: D,
  clientTools: T = null,
  pageTools: B = null,
  dataAccessTransport: X = "command",
  openQuestion: K = null,
  activePlan: me = null,
  onQuestionAnswered: G,
  voiceInterruptPolicy: oe = "skip_current",
  voiceIdleTimeoutMs: ce,
  speakFallback: ge = null,
  chunkingConfig: fe = null,
  onError: ve,
  displayName: se,
  avatarUrl: Je,
  fallbackTransport: rt = null,
  nexusUnavailable: Y = !1,
  nexusLogin: z = null,
  modelPickerFilter: re,
  permissionSummary: de = null,
  workingOnLedger: ke,
  onChatReady: ye,
  grantUrl: qe,
  onOpenVoiceSettings: Ue,
  voiceCostMinor: ct = null,
  voiceCostCurrency: Kt = null
}) {
  var js, qs, Hs, Ws, zs, Vs, Ks, Gs, Ys, Js, Xs, Qs, Zs;
  const nt = V(null), He = V(ve), Lt = V(() => {
  });
  He.current = ve;
  const Ct = V(ye);
  Ct.current = ye;
  const Ut = V(null), Fe = V(""), Re = he(
    () => Od(m),
    [
      m == null ? void 0 : m.contacts,
      m == null ? void 0 : m.groups,
      m == null ? void 0 : m.aiGroups,
      m == null ? void 0 : m.userDatabases,
      m == null ? void 0 : m.modelPicker,
      m == null ? void 0 : m.modelPricing,
      m == null ? void 0 : m.publicEdgeBadges,
      m == null ? void 0 : m.agentContextDetails,
      m == null ? void 0 : m.agentApprovals,
      m == null ? void 0 : m.encryptionModes,
      m == null ? void 0 : m.spendLimits,
      m == null ? void 0 : m.calls,
      m == null ? void 0 : m.adminPanels
    ]
  ), Gt = V(rt);
  Gt.current = rt;
  const ut = V(D);
  ut.current = D;
  const Ge = V(T);
  Ge.current = T;
  const Se = V(B);
  Se.current = B;
  const Yt = V(re);
  Yt.current = re;
  const $e = he(() => {
    const h = k ?? (t == null ? void 0 : t.lockedAgent) ?? (e == null ? void 0 : e.lockedAgent) ?? null;
    if (!h) return null;
    const I = Je !== void 0 ? Je || void 0 : h.avatarUrl;
    return od({
      ...h,
      displayName: se || h.displayName,
      avatarUrl: I
    });
  }, [
    k == null ? void 0 : k.virtualEmployeeId,
    k == null ? void 0 : k.displayName,
    k == null ? void 0 : k.avatarUrl,
    (js = t == null ? void 0 : t.lockedAgent) == null ? void 0 : js.virtualEmployeeId,
    (qs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : qs.displayName,
    (Hs = t == null ? void 0 : t.lockedAgent) == null ? void 0 : Hs.avatarUrl,
    e,
    se,
    Je
  ]), pe = he(
    () => Gg({
      contacts: Re.contacts,
      groups: Re.groups,
      lockedAgent: $e,
      conversationList: P,
      highlightAgentId: R
    }),
    [Re.contacts, Re.groups, $e, P, R]
  ), at = V({}), $t = V({
    presence: "offline",
    nexusReplyDelivered: !1,
    sessionError: null
  }), q = he(() => {
    var M, Q;
    if (e) return e;
    const h = n || (t == null ? void 0 : t.client);
    if (!h)
      throw new Error("NexusChatApp requires `chat`, `createOptions`, or `client`");
    const I = {
      ...(t == null ? void 0 : t.hooks) || {},
      onScaRequired: (F) => {
        var ee, ie, Ce, Le;
        (ie = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onScaRequired) == null || ie.call(ee, F), (Le = (Ce = at.current).onScaRequired) == null || Le.call(Ce, F);
      },
      onDataAccessApproval: (F) => {
        var ee, ie, Ce, Le;
        (ie = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onDataAccessApproval) == null || ie.call(ee, F), (Le = (Ce = at.current).onDataAccessApproval) == null || Le.call(Ce, F);
      },
      onPermissionElevationRequired: (F) => {
        var ee, ie, Ce, Le;
        (ie = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onPermissionElevationRequired) == null || ie.call(ee, F), (Le = (Ce = at.current).onPermissionElevationRequired) == null || Le.call(Ce, F);
      },
      onClientToolRequest: async (F) => {
        var ee, ie, Ce, Le;
        await ((ie = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onClientToolRequest) == null ? void 0 : ie.call(ee, F)), await ((Le = (Ce = at.current).onClientToolRequest) == null ? void 0 : Le.call(Ce, F));
      },
      onPendingPause: (F) => {
        var ee, ie, Ce, Le;
        (ie = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onPendingPause) == null || ie.call(ee, F), (Le = (Ce = at.current).onPendingPause) == null || Le.call(Ce, F);
      },
      onModeChanged: (F) => {
        var ee, ie, Ce, Le;
        (ie = (ee = t == null ? void 0 : t.hooks) == null ? void 0 : ee.onModeChanged) == null || ie.call(ee, F), (Le = (Ce = at.current).onModeChanged) == null || Le.call(Ce, F);
      },
      onError: (F) => {
        var Le, cn, ur;
        (cn = (Le = t == null ? void 0 : t.hooks) == null ? void 0 : Le.onError) == null || cn.call(Le, F);
        const ee = Jg(F), ie = $t.current, Ce = yd({
          current: ie.sessionError,
          message: ee.message,
          code: ee.code,
          presence: ie.presence,
          nexusReplyDelivered: ie.nexusReplyDelivered
        });
        ie.sessionError = Ce, Lt.current(Ce), (ur = He.current) == null || ur.call(He, ee);
      }
    };
    return id({
      ...t,
      client: h,
      hooks: I,
      features: { ...t == null ? void 0 : t.features, ...Fd(Re) },
      lockedAgent: $e ?? (t == null ? void 0 : t.lockedAgent) ?? null,
      fallbackTransport: rt,
      // Register standing tools + page tools when this host builds the
      // controller, so a `client`-only mount can still inject in-page tools.
      tools: (M = ut.current) != null && M.length ? ut.current : t == null ? void 0 : t.tools,
      clientTools: (Q = Ge.current) != null && Q.length ? Ge.current : t == null ? void 0 : t.clientTools,
      pageTools: Se.current ?? (t == null ? void 0 : t.pageTools) ?? null
    });
  }, [e, n, t, Re, $e, rt]);
  W(() => {
    q.setHostPageContext($ ?? null);
  }, [q, $]), W(() => {
    var h;
    (h = Ct.current) == null || h.call(Ct, q);
  }, [q]), W(() => {
    oh(q, Se.current ?? null);
  }, [q, B]), W(() => {
    ah(q, ut.current);
  }, [q, D]), W(() => {
    sh(q, Ge.current);
  }, [q, T]);
  const te = n || (t == null ? void 0 : t.client), At = V(q);
  At.current = q;
  const we = V(te);
  we.current = te;
  const Ee = V(null), [Bt, We] = N(ld());
  W(() => {
    if (!te || !E) return;
    let h = !1;
    return cd(te).resolve(E).then((M) => {
      h || We((Q) => ud(Q, M.data));
    }).catch((M) => {
      const Q = M && typeof M == "object" && "code" in M ? String(M.code) : "", F = M && typeof M == "object" && "httpStatus" in M ? Number(M.httpStatus) : void 0, ee = M && typeof M == "object" && "switchOffer" in M ? M.switchOffer : null;
      h || We((ie) => dd(ie, { httpStatus: F, code: Q, switchOffer: ee }));
    }), () => {
      h = !0;
    };
  }, [te, E]);
  const { state: ue, panel: H } = qd(q), kt = ue.pendingPause ?? null, [dt, ft] = N("none"), [Tt, bt] = N(!1), [Mt, L] = N(!1), [J, Z] = N(!1), [be, Ie] = N(!1), [Be, je] = N(!1), [st, De] = N(null), [Xe, Ye] = N(null), [Qe, vn] = N([]), [Dr, Jt] = N([]), [Bn, Xt] = N(null), [Qt, Dn] = N("chat"), [_n, xn] = N(!1), [Dt, j] = N(w || "en"), [ne, _e] = N(r), [Te, ot] = N([]), [mt, Pe] = N(null), [_t, In] = N([]), [Xa, On] = N(!1), [Fn, Qa] = N([]), [on, Cn] = N(null), [ze, Za] = N(null), [kn, es] = N(!1), [jn, cc] = N(() => zg(0)), [Ot, Or] = N("background"), [uc, ts] = N(!1), [Ve, Fr] = N([]), ns = V([]);
  ns.current = Ve;
  const [jr, qn] = N(null), [dc, qr] = N(null), [hc, Hn] = N([]), [Nn, Hr] = N(!1), [it, Ft] = N(null);
  W(() => {
    if (!it || Ve.some((I) => I.id === it)) return;
    const h = Ve.find((I) => I.modelRef === it);
    h && Ft(h.id);
  }, [Ve, it]);
  const [rs, Wn] = N("xhigh"), [as, ss] = N([]), [os, zn] = N(null), [fc, Vn] = N(null), [mc, is] = N(!1), [pc, Kn] = N(null), [gc, Wr] = N(!1), [yc, ls] = N(!1), [Gn, zr] = N(!1), [wn, ln] = N(!1), [Nt, cs] = N(null), [us, bc] = N(!0), [Yn, Jn] = N(null), [Xn, Qn] = N(null), [ds, Sn] = N([]), [hs, vc] = N(
    null
  ), [An, fs] = N(null);
  Lt.current = fs;
  const ms = ae((h) => {
    if (Ut.current = h, !h || !Fe.current) return;
    const I = Fe.current;
    Fe.current = "", h(I);
  }, []), ps = ae((h) => {
    const I = Ut.current;
    if (I) {
      I(h);
      return;
    }
    Fe.current = Vi(Fe.current, h);
  }, []), Zt = (H == null ? void 0 : H.contactId) || ue.selectedAgentId, en = he(() => {
    const h = Al(_t, ue.contacts);
    return pe.conversationList !== "drawer" || !$e ? h : Sl(h, $e.virtualEmployeeId);
  }, [_t, ue.contacts, pe.conversationList, $e]), Oe = en.find((h) => h.id === on) || null, gs = he(() => {
    var F;
    const h = /* @__PURE__ */ new Set(), I = (F = H == null ? void 0 : H.turns) != null && F.length ? H.turns : ue.turns;
    for (const ee of I)
      for (const ie of ee.toolEvents || [])
        if (ie.status === "needs_approval") {
          const Ce = String(ee.conversationId || "");
          Ce && h.add(Ce);
        }
    const M = (H == null ? void 0 : H.conversationId) || ue.conversationId || "";
    return h.size || !M ? Array.from(h) : I.some(
      (ee) => (ee.toolEvents || []).some((ie) => ie.status === "needs_approval")
    ) ? [M] : [];
  }, [H == null ? void 0 : H.turns, H == null ? void 0 : H.conversationId, ue.turns, ue.conversationId]), Zn = En(ue.contacts, Zt || (Oe == null ? void 0 : Oe.contactId) || "") || null, Ae = Zn || (Oe ? {
    id: Oe.contactId || Oe.conversationId,
    name: Oe.title,
    type: Oe.kind === "agent" ? "agent" : Oe.kind === "human" ? "user" : "group",
    avatarUrl: Oe.avatarUrl,
    agentId: Oe.kind === "agent" ? Oe.contactId : null
  } : null), ys = En(ue.contacts, Bn || "") || null, le = (H == null ? void 0 : H.conversationId) || ue.conversationId, Vr = Re.homeDashboard !== !1 && y !== "column", _c = Vr && !S && (Tt || !le && !ze), Kr = V(null), xc = he(() => l || (t != null && t.cacheAdapter ? co(t.cacheAdapter) : (Kr.current || (Kr.current = co(new hd())), Kr.current)), [l, t == null ? void 0 : t.cacheAdapter]), ht = he(() => U.find((h) => h.key === (Oe == null ? void 0 : Oe.identityKey)) || U.find((h) => h.token) || null, [U, Oe == null ? void 0 : Oe.identityKey]), tn = he(
    () => {
      const h = (ht == null ? void 0 : ht.userId) || O || void 0, I = (ht == null ? void 0 : ht.orgId) || void 0;
      return {
        key: `${h || "anon"}:${I || "personal"}`,
        userId: h,
        orgId: I,
        locale: Dt
      };
    },
    [ht, O, Dt]
  ), Ic = he(() => {
    const h = U.filter((I) => !!I.token).map((I) => ({
      key: I.key,
      label: I.label,
      userId: I.userId,
      orgId: I.orgId ?? void 0,
      role: I.role ?? void 0,
      kind: I.orgId ? "org" : "private"
    }));
    return h.length ? h : [
      {
        key: tn.key,
        label: tn.orgId ? "Organisation" : "Private",
        userId: tn.userId,
        orgId: tn.orgId,
        kind: tn.orgId ? "org" : "private"
      }
    ];
  }, [U, tn]), Cc = ae(
    async (h, I, M) => {
      const Q = te;
      if (!Q) throw new Error("The chat client is not connected");
      const F = U.find((ee) => ee.key === h);
      return F && Q.updateAuth && Q.updateAuth({
        identity: {
          token: F.token,
          userId: F.userId,
          orgId: F.orgId,
          role: F.role,
          deviceId: F.deviceId
        }
      }), Q.send(I, M);
    },
    [te, U]
  ), kc = he(() => {
    const h = te;
    return {
      async send(I, M, Q) {
        if (!h) throw new Error("The chat client is not connected");
        return ht && h.updateAuth && h.updateAuth({
          identity: {
            token: ht.token,
            userId: ht.userId,
            orgId: ht.orgId,
            role: ht.role,
            deviceId: ht.deviceId
          }
        }), h.send(I, M, Q);
      }
    };
  }, [te, ht]), bs = (((Ws = H == null ? void 0 : H.usage) == null ? void 0 : Ws.displayCostMinor) ?? ((zs = H == null ? void 0 : H.usage) == null ? void 0 : zs.costCents) ?? 0) + (ct ?? 0), vs = bs > 0 ? Ul(
    bs,
    ((Vs = H == null ? void 0 : H.usage) == null ? void 0 : Vs.displayCurrency) ?? Kt ?? null
  ) : null, er = Tr(le), tr = er.autoVoice, _s = he(() => {
    const h = le || "", I = h && en.find((M) => M.conversationId === h) || (Oe && (!h || Oe.conversationId === h) ? Oe : null);
    return I != null && I.ownerAttribution ? Na(I, !1) : null;
  }, [Oe, le, en]), vt = ue.history, xs = ae(() => {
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
  }, [ze]), Gr = he(() => {
    if (!ze) return !1;
    const h = (H == null ? void 0 : H.conversationId) || ue.conversationId || "", I = (H == null ? void 0 : H.roomId) || "";
    return !h && !I ? !1 : !!(ze.conversationId && ze.conversationId === h || ze.roomId && ze.roomId === I);
  }, [H == null ? void 0 : H.conversationId, H == null ? void 0 : H.roomId, ze, ue.conversationId]), nn = Gr ? (
    // The row's title wins; fall back to the resolved contact for a picture the
    // row did not carry (portal `sessionAvatarUrl` precedence is the reverse,
    // but the row is the only source that is guaranteed to be the open thread).
    { ...Tn, avatarUrl: (Tn == null ? void 0 : Tn.avatarUrl) || (Ae == null ? void 0 : Ae.avatarUrl) || null }
  ) : Ae || Tn;
  W(() => {
    if (!ze) return;
    const h = (H == null ? void 0 : H.conversationId) || ue.conversationId || "", I = (H == null ? void 0 : H.roomId) || "";
    !h && !I || Gr || ze.roomId && !h || ze.conversationId && !I || Za(null);
  }, [H == null ? void 0 : H.conversationId, H == null ? void 0 : H.roomId, Gr, ze, ue.conversationId]);
  const Is = he(() => {
    var h;
    return on || (le ? ((h = en.find((I) => I.conversationId === le)) == null ? void 0 : h.id) ?? null : null);
  }, [on, le, en]), Ze = Yg({
    lockedAgent: $e,
    contactName: se || (nn == null ? void 0 : nn.name),
    contactSelected: !!nn,
    serverAvatarUrl: nn == null ? void 0 : nn.avatarUrl,
    hostAvatarUrl: Je,
    fallback: Y
  }), jt = he(() => {
    const h = Ve.find((I) => I.id === it);
    return h ? fd(
      h.externalModelId || h.id,
      h.category,
      h.capabilities
    ) ?? [] : null;
  }, [Ve, it]), nr = he(
    () => md((H == null ? void 0 : H.turns) || ue.turns),
    [H == null ? void 0 : H.turns, ue.turns]
  ), rr = he(
    () => de ? Di(de) : null,
    [de]
  ), ar = he(
    () => jt && !jt.length ? null : rl(rs, jt),
    [rs, jt]
  ), Cs = he(
    () => Up(it, Ve),
    [it, Ve]
  ), Yr = !!(H != null && H.streaming || ue.streaming), ks = V(null);
  ks.current = le ?? null;
  const Ns = V(null);
  W(() => {
    let h = q.getState().streaming;
    return q.subscribe(() => {
      const I = q.getState();
      h && !I.streaming && (Ns.current = {
        conversationId: I.conversationId ?? null,
        at: Date.now()
      }), h = I.streaming;
    });
  }, [q]);
  const Nc = ae(
    (h) => {
      var to, no;
      const I = (h == null ? void 0 : h.data) || {}, M = typeof I.conversationId == "string" ? I.conversationId : "";
      if (!M) return;
      const Q = typeof I.unreadDelta == "number" ? I.unreadDelta : 0, F = typeof I.kind == "string" ? I.kind : "", ee = !!Q || F === "message" || F === "new_message", ie = At.current.getState(), Ce = ie.turns[ie.turns.length - 1], Le = !!(Ce && Ce.role === "assistant" && (Ce.text || "").trim()), cn = Ns.current, ur = Le && (ie.streaming || !!(cn && cn.conversationId === M && Date.now() - cn.at < 1e4));
      if (typeof I.generationInProgress == "boolean" || F === "generation") {
        const an = I.generationInProgress === !0;
        if (In(
          (sn) => sn.map(
            (Mn) => Mn.conversationId === M ? { ...Mn, streaming: an, updatedAt: Date.now() } : Mn
          )
        ), !ee) {
          an || (to = Ee.current) == null || to.call(Ee), x == null || x(h);
          return;
        }
      }
      if (!ee) return;
      const eo = typeof I.preview == "string" ? I.preview : "";
      In(
        (an) => an.map(
          (sn) => sn.conversationId === M ? {
            ...sn,
            unreadCount: Math.max(0, (sn.unreadCount || 0) + (Q || 0)),
            ...eo ? { summary: eo } : {},
            updatedAt: Date.now()
          } : sn
        )
      );
      const $c = ks.current === M, Bc = typeof document > "u" || document.visibilityState === "visible";
      if ($c && Bc) {
        const an = typeof I.messageId == "string" ? I.messageId : null;
        !(an ? At.current.getState().turns.some((Mn) => Mn.id === an) : !1) && !ur && Ai({
          chat: At.current,
          client: we.current,
          conversationId: M,
          expectsContent: !0
        });
      } else
        (no = Ee.current) == null || no.call(Ee);
      x == null || x(h);
    },
    [q, te, x]
  ), Me = Hd({
    chat: q,
    client: te,
    conversationId: le,
    contactId: Zt,
    contactStatus: Zn == null ? void 0 : Zn.contactStatus,
    streaming: Yr,
    nexusUnavailable: Y,
    fallbackTransport: rt,
    onInboxEvent: Nc
  });
  $t.current = {
    presence: Me.presence,
    nexusReplyDelivered: Me.nexusReplyDelivered,
    sessionError: An
  }, W(() => {
    Me.presence !== "online" && !Me.nexusReplyDelivered || fs((h) => h && pd(h) ? null : h);
  }, [Me.nexusReplyDelivered, Me.presence]);
  const rn = ae(
    (h) => {
      vc(h), v == null || v({
        type: "scaRequired",
        authRequestId: h.authRequestId,
        command: h.command
      });
    },
    [v]
  );
  W(() => {
    at.current.onScaRequired = rn, at.current.onDataAccessApproval = (h) => {
      const I = Ti(h);
      I && Qn(I);
    }, at.current.onPermissionElevationRequired = (h) => {
      Sn(
        (I) => ii(
          I,
          oi([h], {
            conversationId: le,
            callId: (h == null ? void 0 : h.callId) ?? null
          })[0] ?? h
        )
      );
    }, at.current.onClientToolRequest = async (h) => {
      Jn(h);
    };
  }, [rn, le]), W(() => {
    Sn([]);
  }, [le]), W(() => {
    if (!Ze.mountGrants || !(te != null && te.send) || !le) return;
    let h = !1;
    return (async () => {
      try {
        const [I, M] = await Promise.all([
          te.send("anx.ai-agents.elevations.list", {
            conversationId: le,
            status: ["pending"]
          }),
          te.send("anx.communicate.conversations.get", { conversationId: le }).catch(() => null)
        ]);
        if (h) return;
        const Q = nc(dg(I)), F = M && typeof M == "object" ? M.responseObject ?? M.data ?? M : null, ee = F && typeof F == "object" ? (() => {
          const ie = F, Ce = typeof ie.pendingClientToolCallId == "string" ? ie.pendingClientToolCallId : "", Le = ie.pendingPause && typeof ie.pendingPause.callId == "string" ? ie.pendingPause.callId : "";
          return Ce || Le;
        })() : "";
        Sn(
          oi(Q, {
            conversationId: le,
            callId: ee || null
          })
        );
      } catch {
      }
    })(), () => {
      h = !0;
    };
  }, [Ze.mountGrants, te, le]), W(() => {
    if (!(t != null && t.hooks)) return;
    const h = t.hooks, I = { ...h };
    return h.onScaRequired = (M) => {
      var Q;
      (Q = I.onScaRequired) == null || Q.call(I, M), rn(M);
    }, h.onDataAccessApproval = (M) => {
      var F;
      (F = I.onDataAccessApproval) == null || F.call(I, M);
      const Q = Ti(M);
      Q && Qn(Q);
    }, h.onPermissionElevationRequired = (M) => {
      var Q;
      (Q = I.onPermissionElevationRequired) == null || Q.call(I, M), Sn((F) => ii(F, M));
    }, h.onClientToolRequest = async (M) => {
      var Q;
      await ((Q = I.onClientToolRequest) == null ? void 0 : Q.call(I, M)), Jn(M);
    }, () => {
      Object.assign(h, I);
    };
  }, [t, rn]), W(() => {
    nt.current && ne && ji(nt.current, ne);
  }, [ne]), W(() => {
    Kg(nt.current, jn);
  }, [jn]);
  const ws = ae(() => {
    le && wt.setAutoVoice(le, !tr);
  }, [le, tr]), Ss = ae((h) => {
    cc((I) => {
      const M = Math.max(-2, Math.min(3, h));
      return M === I ? I : (Vg(M), M);
    });
  }, []), lt = ae(async () => {
    if (!pe.showConversationList) return;
    const h = pe.conversationList === "drawer" ? $e : null;
    Pe(null);
    const I = !!(U.length && te);
    try {
      await q.loadContacts();
    } catch (M) {
      if (Pe(M instanceof Error ? M.message : "Could not load contacts"), !I) return;
    }
    if (I) {
      On(!0);
      try {
        const M = await ly({
          identities: U,
          hiddenKeys: Fn,
          lockedAgent: h,
          status: kn ? "archived" : "active",
          send: cy(te)
        });
        In(M.rows), M.errors.length && !M.rows.length ? Pe(M.errors.join(" ")) : M.errors.length && Pe(M.errors[0]);
      } catch (M) {
        Pe(M instanceof Error ? M.message : "Could not load conversations");
      } finally {
        On(!1);
      }
      return;
    }
    On(!0);
    try {
      try {
        const M = await q.listConversations({
          status: kn ? "archived" : "active",
          limit: 100
        });
        ot(h ? oo(M, h) : M), In(
          ym(
            h ? oo(M, h) : M,
            q.getState().contacts
          )
        );
      } catch (M) {
        ot([]), In([]), Pe(M instanceof Error ? M.message : "Could not load conversations");
      }
    } finally {
      On(!1);
    }
  }, [q, pe.showConversationList, pe.conversationList, te, U, Fn, $e == null ? void 0 : $e.virtualEmployeeId, kn]);
  Ee.current = lt, W(() => {
    pe.conversationList === "drawer" && !wn || lt();
  }, [lt, pe.conversationList, wn]), W(() => {
    !pe.showContactsTab && pe.showRoomsTab && ft("rooms"), !pe.showContactsTab && !pe.showRoomsTab && ft("none");
  }, [pe.showContactsTab, pe.showRoomsTab]);
  const As = ae(
    async (h) => {
      if (bt(!1), $e && !Ea(
        {
          virtualEmployeeId: h.virtualEmployeeId,
          agentId: h.agentId,
          contactId: h.contactId,
          id: h.contactId
        },
        $e.virtualEmployeeId
      ))
        return;
      pe.showConversationDrawer && ln(!1);
      const I = U.find((ie) => ie.key === h.identityKey), M = te;
      I && (M != null && M.updateAuth) && M.updateAuth({
        identity: {
          token: I.token,
          userId: I.userId,
          orgId: I.orgId,
          role: I.role,
          deviceId: I.deviceId
        }
      }), Cn(h.id), pe.showConversationDrawer && ln(!1);
      const Q = mm(
        h,
        (ie) => En(q.getState().contacts, ie)
      );
      Za({
        title: h.title,
        avatarUrl: h.avatarUrl,
        contactId: Q ?? h.contactId ?? null,
        conversationId: h.conversationId || null,
        roomId: h.roomId
      });
      const F = h.lastModelId ?? null, ee = F ? Ve.find((ie) => ie.id === F || ie.modelRef === F) : null;
      if (Ft((ee == null ? void 0 : ee.id) ?? F), h.roomId && !h.conversationId) {
        q.rehydrateTurns([], { roomId: h.roomId, detachStream: !0 });
        try {
          await q.streamInit({ roomId: h.roomId });
        } catch (ie) {
          Pe(ie instanceof Error ? ie.message : "Could not open the room");
        }
        return;
      }
      if (!(!h.conversationId || !te))
        try {
          await Ai({
            chat: q,
            client: te,
            conversationId: h.conversationId,
            expectsContent: h.messageCount > 0 || !!h.summary
          }), await q.streamInit({ conversationId: h.conversationId, contactId: Q });
        } catch (ie) {
          Pe(ie instanceof Error ? ie.message : "Could not open conversation");
        }
    },
    [q, pe.showConversationDrawer, te, U, $e, Ve]
  ), sr = ae(
    async (h, I) => {
      const M = await q.resetConversation(h, I || void 0);
      q.rehydrateTurns([], { conversationId: M.conversationId, detachStream: !0 }), await q.streamInit({ conversationId: M.conversationId, contactId: h.id }), q.observeSubAgents({ conversationId: M.conversationId });
    },
    [q]
  ), Ts = ae(
    async (h, I) => {
      Pe(null);
      const M = te, Q = U.find((F) => F.key === I.identityKey);
      Q && (M != null && M.updateAuth) && M.updateAuth({
        identity: {
          token: Q.token,
          userId: Q.userId,
          orgId: Q.orgId,
          role: Q.role,
          deviceId: Q.deviceId
        }
      });
      try {
        if (h === "rename") {
          const ee = (window.prompt("Rename conversation", I.title) || "").trim();
          if (!ee || ee === I.title) return;
          I.kind === "group" || I.kind === "room" ? await q.updateRoom({ roomId: I.conversationId, name: ee }) : te && await te.send("anx.communicate.conversations.update", {
            conversationId: I.conversationId,
            title: ee
          });
        } else if (h === "archive")
          await q.archiveConversation(I.conversationId);
        else if (h === "delete")
          await q.deleteConversation(I.conversationId);
        else if (h === "reset") {
          const F = En(q.getState().contacts, I.contactId || "");
          F && await sr(F, I.conversationId);
        } else h === "leave_group" && await q.leaveRoom({ roomId: I.conversationId, action: "leave" });
        await lt();
      } catch (F) {
        Pe(F instanceof Error ? F.message : "The action failed");
      }
    },
    [q, te, U, lt, sr]
  ), Ms = ae(
    (h) => {
      if (De(null), Ye(null), h === "new-group") {
        if (!pe.showRoomsTab) return;
        Ie(!0);
        return;
      }
      if (pe.showContactsTab) {
        if (h === "new-agent") {
          L(!0);
          return;
        }
        Z(!0), Bg(q).then(vn).catch(() => vn([]));
      }
    },
    [q, pe.showContactsTab, pe.showRoomsTab]
  ), wc = ae(
    async (h) => {
      je(!0), De(null);
      try {
        await Ug(q, h.contact, { title: h.name }), L(!1), Cn(null), await lt();
      } catch (I) {
        De(I instanceof Error ? I.message : "Could not start the conversation");
      } finally {
        je(!1);
      }
    },
    [q, lt]
  ), Es = V(ue.contacts);
  Es.current = ue.contacts, W(() => {
    if (!Mt || !te) return;
    let h = !1;
    return Ag(te, Es.current).then((I) => {
      h || Jt(I);
    }).catch(() => {
      h || Jt([]);
    }), () => {
      h = !0;
    };
  }, [Mt, te]);
  const Sc = he(() => {
    const h = {};
    for (const I of _t) {
      const M = String(I.contactId || "").trim();
      if (!M || !I.conversationId) continue;
      const Q = h[M];
      (!Q || I.updatedAt > Q.updatedAt) && (h[M] = { conversationId: I.conversationId, updatedAt: I.updatedAt });
    }
    return h;
  }, [_t]), Ac = ae(
    async (h) => {
      je(!0), De(null);
      try {
        await zt(q, h.id, h, { forceNew: !1 }), L(!1), Cn(null), await lt();
      } catch (I) {
        De(I instanceof Error ? I.message : "Could not open the conversation");
      } finally {
        je(!1);
      }
    },
    [q, lt]
  ), Tc = ae(
    async (h) => {
      je(!0), De(null);
      try {
        await Dg(q, h.contact, {
          title: h.name,
          forceNew: h.forceNew
        }), Z(!1), Cn(null), await lt();
      } catch (I) {
        De(I instanceof Error ? I.message : "Could not start the direct message");
      } finally {
        je(!1);
      }
    },
    [q, lt]
  ), Mc = ae(
    async (h) => {
      je(!0), De(null);
      try {
        const { roomId: I, inviteCode: M } = await Og(q, h);
        Cn(null), await lt(), M ? Ye({ token: M, expiresAt: "" }) : Ie(!1);
      } catch (I) {
        De(I instanceof Error ? I.message : "Could not create the room");
      } finally {
        je(!1);
      }
    },
    [q, lt]
  );
  W(() => {
    const h = window.localStorage, I = yo(h);
    I != null && zr(I), cs(Lh(h));
    let M = !1;
    return jh().then((Q) => {
      M || bc(Q);
    }), () => {
      M = !0;
    };
  }, []), W(() => {
    const h = !!(le || Zt || on), I = window.matchMedia("(max-width: 720px)").matches;
    Rh({
      stored: yo(window.localStorage),
      narrow: I,
      threadOpen: h
    }) === !0 && zr(!0);
  }, [Zt, on, le]), W(() => {
    if (Y) {
      Fr([]), qn(null), qr(null), Hn([]), Hr(!1);
      return;
    }
    let h = !1;
    Hr(!0), qn(null);
    const I = (Ae == null ? void 0 : Ae.virtualEmployeeId) || void 0;
    return (te ? Lp(te, { employeeId: I }) : q.listAvailableModels().then(
      (Q) => Q.models.map((F) => ({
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
    )).then((Q) => {
      var Ce;
      if (h) return;
      const F = Yt.current, ee = F ? Q.filter(F) : Q;
      Fr(ee), qn(null), qr(((Ce = Q.defaultModelId) == null ? void 0 : Ce.trim()) || null);
    }).catch((Q) => {
      if (!h) {
        Fr([]), qr(null);
        const F = Q instanceof Error ? Q.message.trim() : "";
        qn(F || "Models could not be loaded.");
      }
    }).finally(() => {
      h || Hr(!1);
    }), () => {
      h = !0;
    };
  }, [q, te, Ae == null ? void 0 : Ae.virtualEmployeeId, Y]), W(() => {
    if (!te || Y) {
      Hn([]);
      return;
    }
    let h = !1;
    return Ui(te, "stt").then((I) => {
      h || Hn(
        I.map((M) => {
          var Q;
          return {
            id: M.id,
            label: M.displayName,
            externalModelId: M.externalModelId || void 0,
            capabilities: (Q = M.capabilities) != null && Q.length ? M.capabilities : ["stt"],
            category: "stt",
            modalityTransport: M.modalityTransport
          };
        })
      );
    }).catch((I) => {
      console.warn("anx.chat.stt models failed", I instanceof Error ? I.message : I), h || Hn([]);
    }), () => {
      h = !0;
    };
  }, [te, Y]), W(() => {
    Y || q.observeSubAgents({ conversationId: le || null });
  }, [q, le, Y]);
  const Jr = ae(async () => {
    var h, I, M, Q;
    if (!(te != null && te.send) || !le) {
      Vn(null);
      return;
    }
    is(!0), Kn(null);
    try {
      const F = await te.send("anx.workspace.list", {
        conversationId: le
      });
      if ((F == null ? void 0 : F.ok) === !1) {
        Kn(F.message || "Failed to list workspace"), Vn(null);
        return;
      }
      const ee = ((h = F == null ? void 0 : F.data) == null ? void 0 : h.items) || ((I = F == null ? void 0 : F.data) == null ? void 0 : I.workspaces) || ((M = F == null ? void 0 : F.responseObject) == null ? void 0 : M.items) || ((Q = F == null ? void 0 : F.responseObject) == null ? void 0 : Q.workspaces) || [];
      Vn(Array.isArray(ee) && ee[0] ? ee[0] : null);
    } catch (F) {
      Kn(F instanceof Error ? F.message : String(F)), Vn(null);
    } finally {
      is(!1);
    }
  }, [te, le]);
  W(() => {
    Jr();
  }, [Jr]), W(() => {
    if (!v) return;
    const h = ue.contacts.reduce((I, M) => I + (M.unreadCount || 0), 0);
    v({ type: "unread", count: h });
  }, [v, ue.contacts]), W(() => {
    if (!v) return;
    let h = null;
    return h = zi({
      postToHost: v,
      onFromHost: (I) => {
        var M, Q;
        if (I.type === "theme" && _e(I.theme), I.type === "locale" && j(I.locale), I.type === "route" && (Dn(I.route === "scene" ? "scene" : "chat"), I.route === "scene" && xn(!0)), I.type === "appRoute" && q.setAppRouteContext(I.context), I.type === "wakeUnlock" && ((M = q.setWakeUnlocked) == null || M.call(q, I.unlocked)), I.type === "openContact" && I.contactId) {
          if ($e && I.contactId !== $e.virtualEmployeeId) return;
          zt(q, I.contactId).then((F) => {
            const ee = F.lastModelId ?? null, ie = ee ? ns.current.find((Ce) => Ce.id === ee || Ce.modelRef === ee) : null;
            Ft((ie == null ? void 0 : ie.id) ?? ee);
          });
        }
        if (I.type === "prefillComposer") {
          const F = (Q = I.contactId) == null ? void 0 : Q.trim(), ee = $e && F && F !== $e.virtualEmployeeId ? { ...I, contactId: void 0 } : I;
          rh({
            chat: q,
            message: ee,
            ensureChatRoute: () => Dn("chat"),
            applyDraft: ps
          });
        }
      }
    }), () => h == null ? void 0 : h.dispose();
  }, [ps, q, $e, v]);
  const qt = ae((h) => {
    const I = `${h.id}:${h.name}`;
    ss((M) => M.some((Q) => Q.tabId === I) ? M : [...M, { ...h, tabId: I }]), zn(I);
  }, []), or = (b == null ? void 0 : b.token) ?? 0, Rs = V(0);
  W(() => {
    !b || !or || Rs.current !== or && (Rs.current = or, qt(b.file));
  }, [b, or, qt]);
  const Ps = ae((h) => {
    ss((I) => {
      const M = I.filter((Q) => Q.tabId !== h);
      return zn((Q) => {
        var F;
        return Q !== h ? Q : ((F = M[M.length - 1]) == null ? void 0 : F.tabId) || null;
      }), M;
    });
  }, []), Ec = ae(async () => {
    Ae && await sr(Ae, le);
  }, [Ae, le, sr]), Ls = Ve.find((h) => h.id === it) || null, Rc = ry(Ve, it, dc), et = Mh({
    prefs: Nt,
    phoneAvailable: us,
    models: [...Ve, ...hc],
    directSupported: go(Ls),
    preferWorkload: (Nt == null ? void 0 : Nt.method) !== "phone"
  }), Us = gd(et.sttModel), ir = Ra(Ve), lr = (h) => {
    cs(h), Uh(window.localStorage, h);
  }, Pc = () => {
    zr((h) => {
      const I = !h;
      return Eh(window.localStorage, I), I;
    });
  }, $s = a == null ? void 0 : a.header, Bs = a == null ? void 0 : a.headerActions, Ds = a == null ? void 0 : a.empty, Lc = Re.adminPanels && Qt === "admin", Xr = (Ks = H == null ? void 0 : H.turns) != null && Ks.length ? H.turns : ue.turns, Os = pe.showConversationDrawer && wn && !S ? /* @__PURE__ */ s("div", { className: "nexus-chat__past-backdrop", role: "presentation", onClick: () => ln(!1), children: /* @__PURE__ */ u(
    "aside",
    {
      className: "nexus-chat__past-dialog",
      role: "dialog",
      "aria-label": "Past conversations",
      onClick: (h) => h.stopPropagation(),
      children: [
        /* @__PURE__ */ u("div", { className: "nexus-chat__past-dialog-head", children: [
          /* @__PURE__ */ s("strong", { children: "Past conversations" }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => ln(!1), children: "Close" })
        ] }),
        /* @__PURE__ */ s(
          fi,
          {
            identities: U,
            hiddenKeys: Fn,
            rows: en,
            loading: Xa,
            error: mt,
            activeRowId: Is,
            activityConnectionStatus: Me.presence,
            pendingApprovalConversationIds: gs,
            archivedActive: kn,
            onToggleIdentity: (h) => Qa(
              (I) => I.includes(h) ? I.filter((M) => M !== h) : [...I, h]
            ),
            onOpen: (h) => void As(h),
            onRetry: () => void lt(),
            onOpenArchived: () => es((h) => !h),
            onNewConversation: Ms,
            onRowAction: (h, I) => void Ts(h, I)
          }
        )
      ]
    }
  ) }) : null, Fs = Ze.mountGrants && ds.length ? /* @__PURE__ */ s(
    tc,
    {
      prompts: ds,
      client: te,
      chat: q,
      conversationId: le,
      onChange: Sn,
      onSca: rn
    }
  ) : null;
  if (y === "column")
    return /* @__PURE__ */ u(
      "div",
      {
        ref: nt,
        className: `nexus-chat nexus-chat--column${g ? ` ${g}` : ""}`,
        lang: Dt,
        "data-nexus-layout": "column",
        children: [
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-bar", children: [
            pe.showConversationDrawer ? /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: "nexus-chat__btn nexus-chat__past",
                "aria-label": "Past conversations",
                "aria-expanded": wn,
                onClick: () => ln((h) => !h),
                children: "Past conversations"
              }
            ) : /* @__PURE__ */ s("span", {}),
            /* @__PURE__ */ s(Zg, { panel: H, chat: q, conversationId: le })
          ] }),
          Os,
          /* @__PURE__ */ u("div", { className: "nexus-chat__column-thread", children: [
            nr.length || ke && ke.length ? /* @__PURE__ */ s(xi, { runs: nr, ledger: ke }) : null,
            rr && !io(rr) ? /* @__PURE__ */ u("details", { className: "nexus-chat__permission-card", children: [
              /* @__PURE__ */ s("summary", { className: "nexus-chat__chip", children: "What this agent can do" }),
              /* @__PURE__ */ s(Ii, { ...de || {} })
            ] }) : null,
            An ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: An }) }) : null,
            Ze.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
              /* @__PURE__ */ s(si, { info: hs }),
              Yn ? /* @__PURE__ */ s(
                Qo,
                {
                  request: Yn,
                  chat: q,
                  onResolved: () => Jn(null)
                }
              ) : null,
              Xn ? /* @__PURE__ */ s(
                ti,
                {
                  prompt: Xn,
                  client: te,
                  dataAccessTransport: X,
                  conversationId: le,
                  chat: q,
                  onResponded: () => Qn(null),
                  onSca: rn
                }
              ) : null,
              kt ? /* @__PURE__ */ s(
                Go,
                {
                  card: kt,
                  chat: q,
                  onResolved: () => {
                  }
                }
              ) : null,
              K ? /* @__PURE__ */ s(
                Jo,
                {
                  question: K,
                  chat: q,
                  conversationId: le,
                  onAnswered: G
                }
              ) : null
            ] }) : null,
            me ? /* @__PURE__ */ s(Xo, { plan: Yo(me) }) : null,
            Ze.mountApprovals ? /* @__PURE__ */ s(Ro, { chat: q, turns: Xr }) : null,
            Ze.mountSubagents ? /* @__PURE__ */ s(Uo, { chat: q, client: te, turns: Xr }) : null,
            /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
              Ze.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
              /* @__PURE__ */ s(
                Ir,
                {
                  turns: Xr,
                  streaming: (H == null ? void 0 : H.streaming) || ue.streaming,
                  empty: "",
                  chat: q,
                  conversationId: le,
                  onOpenFile: qt,
                  historyHasMore: vt == null ? void 0 : vt.hasMore,
                  historyLoadingMore: vt == null ? void 0 : vt.loadingMore,
                  onLoadOlder: xs
                }
              ),
              /* @__PURE__ */ s(
                Ko,
                {
                  tabs: as,
                  activeTabId: os,
                  onSelectTab: zn,
                  onCloseTab: Ps
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ u("div", { className: "nexus-chat__model-row", children: [
            Re.modelPicker ? /* @__PURE__ */ s(
              wr,
              {
                models: Ve,
                value: it,
                loading: Nn,
                onChange: Ft
              }
            ) : null,
            /* @__PURE__ */ s(
              ic,
              {
                levels: jt,
                value: ar,
                onChange: Wn
              }
            ),
            vs ? /* @__PURE__ */ s(
              "span",
              {
                className: "nexus-chat__model-row-cost",
                title: "Conversation cost (LLM + speech)",
                children: vs
              }
            ) : null
          ] }),
          jr ? /* @__PURE__ */ s("p", { className: "nexus-chat__muted", role: "alert", children: jr }) : null,
          E ? /* @__PURE__ */ s(
            Ao,
            {
              gate: Bt,
              onSelectFunding: (h) => We((I) => lo(I, h))
            }
          ) : null,
          Fs,
          /* @__PURE__ */ s(
            ko,
            {
              chat: q,
              contacts: ue.contacts,
              conversationId: le,
              contactId: Zt,
              streaming: Yr,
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
              selectedModelId: it,
              onSelectModel: Ft,
              modelOverride: Cs,
              reasoningEffort: ar,
              reasoningLevels: jt,
              onReasoningEffort: Wn,
              showModelPicker: !1,
              autoVoice: tr,
              onToggleAutoVoice: ws,
              ttsEnabled: Re.tts,
              idleTimeoutMs: ce,
              speakFallback: ge,
              chunkingConfig: fe ?? void 0,
              voiceInterruptPolicy: oe,
              textScaleDelta: jn,
              onTextScaleDelta: Ss,
              dictationEnabled: Re.dictation,
              dictationMethod: et.method,
              sttModelId: ((Gs = et.sttModel) == null ? void 0 : Gs.id) || ((Ys = et.sttModel) == null ? void 0 : Ys.modelRef) || null,
              sttLive: Us,
              grantMissing: !!Y,
              dictationNote: et.note,
              commandClient: te,
              onOpenFile: qt,
              hideCompact: !0,
              callsEnabled: Re.calls,
              onRegisterDraftSetter: ms
            }
          )
        ]
      }
    );
  const Qr = Re.voice && (_n || Qt === "scene"), Uc = !!(S || Qt === "scene"), cr = !S && Qt !== "scene";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: nt,
      className: `nexus-chat${S ? " nexus-chat--collapsed" : ""}${g ? ` ${g}` : ""}`,
      lang: Dt,
      children: [
        /* @__PURE__ */ s("div", { className: "nexus-chat__header", children: $s ? /* @__PURE__ */ s($s, { chat: q, locale: Dt }) : /* @__PURE__ */ u(It, { children: [
          pe.showConversationDrawer ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Past conversations",
              "aria-expanded": wn,
              onClick: () => ln((h) => !h),
              children: "Past conversations"
            }
          ) : null,
          pe.showSidebar ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": Gn ? "Show conversations" : "Hide conversations",
              "aria-expanded": !Gn,
              onClick: Pc,
              children: Gn ? "Chats" : "Hide"
            }
          ) : null,
          /* @__PURE__ */ u("strong", { "data-nexus-title": "", style: { flex: 1, display: "inline-flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ u("span", { className: "nexus-chat__session-stack", children: [
              _s ? /* @__PURE__ */ s(
                Pt,
                {
                  src: _s,
                  alt: "",
                  className: "nexus-chat__session-owner",
                  fallback: null
                }
              ) : null,
              Ze.avatarUrl ? /* @__PURE__ */ s(
                Pt,
                {
                  src: Ze.avatarUrl,
                  alt: "",
                  className: "nexus-chat__header-avatar",
                  fallback: null
                }
              ) : null
            ] }),
            /* @__PURE__ */ s("span", { children: Ze.title }),
            rr && !io(rr) ? /* @__PURE__ */ s(Ii, { ...de || {}, compact: !0 }) : null
          ] }),
          Ae ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              "aria-label": "Call",
              onClick: () => {
                xn(!0), Or("background");
              },
              children: "Call"
            }
          ) : null,
          Bs ? /* @__PURE__ */ s(Bs, { chat: q, contact: Ae }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", "aria-label": "Config", onClick: () => ts(!0), children: "Config" }),
          Re.adminPanels ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => Dn((h) => h === "admin" ? "chat" : "admin"),
              children: "Admin"
            }
          ) : null,
          v ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: "nexus-chat__btn",
              onClick: () => v({ type: "minimize" }),
              children: "−"
            }
          ) : null
        ] }) }),
        (Js = ue.permissionDenied) != null && Js.length ? /* @__PURE__ */ u("div", { className: "nexus-chat__permission-banner", role: "status", children: [
          /* @__PURE__ */ u("span", { children: [
            "This app is missing",
            " ",
            ue.permissionDenied.length === 1 ? "a permission" : "permissions",
            " for some chat features."
          ] }),
          qe ? /* @__PURE__ */ s("a", { href: qe, target: "_blank", rel: "noopener", children: "Grant in Nexus" }) : null
        ] }) : null,
        Lc ? /* @__PURE__ */ s(Zm, {}) : /* @__PURE__ */ u("div", { className: "nexus-chat__shell", children: [
          pe.showSidebar && !S && !Gn ? /* @__PURE__ */ u("aside", { className: "nexus-chat__sidebar", children: [
            Vr || pe.showContactsTab || pe.showRoomsTab ? /* @__PURE__ */ u("div", { className: "nexus-chat__tabs", children: [
              Vr ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab nexus-chat__tab--home${Tt ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": Tt,
                  "aria-label": "Home",
                  title: "Home",
                  onClick: () => {
                    bt(!0), ft("none");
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
              pe.showContactsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${dt === "contacts" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": dt === "contacts",
                  onClick: () => {
                    bt(!1), ft((h) => h === "contacts" ? "none" : "contacts");
                  },
                  children: "Contacts"
                }
              ) : null,
              pe.showRoomsTab ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: `nexus-chat__tab${dt === "rooms" ? " nexus-chat__tab--active" : ""}`,
                  "aria-pressed": dt === "rooms",
                  onClick: () => {
                    bt(!1), ft((h) => h === "rooms" ? "none" : "rooms");
                  },
                  children: "Rooms"
                }
              ) : null
            ] }) : null,
            /* @__PURE__ */ s(
              fi,
              {
                identities: U,
                hiddenKeys: Fn,
                rows: en,
                loading: Xa,
                error: mt,
                activeRowId: Is,
                highlightAgentId: pe.highlightAgentId,
                activityConnectionStatus: Me.presence,
                pendingApprovalConversationIds: gs,
                archivedActive: kn,
                onToggleIdentity: (h) => Qa(
                  (I) => I.includes(h) ? I.filter((M) => M !== h) : [...I, h]
                ),
                onOpen: (h) => void As(h),
                onRetry: () => void lt(),
                onOpenArchived: () => es((h) => !h),
                onNewConversation: Ms,
                onRowAction: (h, I) => void Ts(h, I)
              }
            ),
            dt === "contacts" && pe.showNewDm ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Contacts", children: /* @__PURE__ */ s(
              uh,
              {
                chat: q,
                contacts: ue.contacts,
                conversationRows: Te,
                activeContactId: Zt,
                highlightAgentId: pe.highlightAgentId,
                slots: a,
                onActionSheet: pe.showContactSheet ? (h) => Xt(h) : void 0
              }
            ) }) : null,
            dt === "rooms" && pe.showRoomsTab ? /* @__PURE__ */ s("div", { className: "nexus-chat__sidebar-entry", "aria-label": "Rooms", children: /* @__PURE__ */ s(Rm, { chat: q }) }) : null
          ] }) : null,
          Os,
          /* @__PURE__ */ u("main", { className: "nexus-chat__main", children: [
            _n && Ot === "background" ? (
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
                ].map(([h, I]) => /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    className: `nexus-chat__icon-btn nexus-chat__icon-btn--text${Ot === h ? " is-on" : ""}`,
                    "aria-pressed": Ot === h,
                    "aria-label": I,
                    title: I,
                    onClick: () => Or(h),
                    children: I
                  },
                  h
                ))
              ] })
            ) : null,
            An ? /* @__PURE__ */ s("div", { className: "nexus-chat__banner", role: "alert", children: /* @__PURE__ */ s("span", { children: An }) }) : null,
            _c ? /* @__PURE__ */ s(
              $d,
              {
                chat: q,
                client: kc,
                identity: tn,
                identities: Ic,
                sendAs: Cc,
                cache: xc,
                publicFilesBaseUrl: c ?? (t == null ? void 0 : t.publicFilesBaseUrl) ?? void 0,
                layout: o,
                widgets: i,
                locale: Dt,
                onOpenUrl: d,
                onOpenFile: qt,
                onOpenWidget: p,
                onActionPerformed: f,
                onInstallApp: C,
                onGrant: _,
                onError: (h) => Pe(h)
              }
            ) : /* @__PURE__ */ u(It, { children: [
              Ze.mountGrants ? /* @__PURE__ */ u("div", { "data-nexus-surface": "grants", children: [
                /* @__PURE__ */ s(si, { info: hs }),
                Yn ? /* @__PURE__ */ s(
                  Qo,
                  {
                    request: Yn,
                    chat: q,
                    onResolved: () => Jn(null)
                  }
                ) : null,
                Xn ? /* @__PURE__ */ s(
                  ti,
                  {
                    prompt: Xn,
                    client: te,
                    dataAccessTransport: X,
                    conversationId: le,
                    chat: q,
                    onResponded: () => Qn(null),
                    onSca: rn
                  }
                ) : null,
                kt ? /* @__PURE__ */ s(
                  Go,
                  {
                    card: kt,
                    chat: q,
                    onResolved: () => {
                    }
                  }
                ) : null,
                K ? /* @__PURE__ */ s(
                  Jo,
                  {
                    question: K,
                    chat: q,
                    conversationId: le,
                    onAnswered: G
                  }
                ) : null
              ] }) : null,
              me ? /* @__PURE__ */ s(Xo, { plan: Yo(me) }) : null,
              Ze.mountApprovals ? /* @__PURE__ */ s(Ro, { chat: q, turns: (H == null ? void 0 : H.turns) || ue.turns }) : null,
              nr.length || ke && ke.length ? /* @__PURE__ */ s(xi, { runs: nr, ledger: ke }) : null,
              Ze.mountSubagents ? /* @__PURE__ */ s(
                Uo,
                {
                  chat: q,
                  client: te,
                  turns: (H == null ? void 0 : H.turns) || ue.turns
                }
              ) : null,
              /* @__PURE__ */ u("div", { className: "nexus-chat__thread-row", children: [
                Ze.mountToolTimeline ? /* @__PURE__ */ s("div", { "data-nexus-surface": "tool-timeline", hidden: !0 }) : null,
                Qr ? /* @__PURE__ */ s("div", { style: Ot === "background" ? { display: "none" } : void 0, children: /* @__PURE__ */ s(
                  Em,
                  {
                    chat: q,
                    client: te,
                    contact: Ae,
                    conversationId: le,
                    turns: (H == null ? void 0 : H.turns) || [],
                    streaming: (H == null ? void 0 : H.streaming) || ue.streaming,
                    collapsed: Uc,
                    view: Ot,
                    autoStart: !0,
                    autoSpeak: Ot !== "background",
                    ttsEnabled: Re.tts,
                    idleTimeoutMs: ce,
                    speakFallback: ge,
                    chunkingConfig: fe ?? void 0,
                    vrmEnabled: Re.companionVrm,
                    onView: Or,
                    onVoiceActive: (h) => v == null ? void 0 : v({ type: "voiceActive", active: h }),
                    onVoiceState: (h) => v == null ? void 0 : v({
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
                Ot === "background" || !Qr ? /* @__PURE__ */ s(
                  Ir,
                  {
                    turns: (H == null ? void 0 : H.turns) || ue.turns,
                    streaming: (H == null ? void 0 : H.streaming) || ue.streaming,
                    empty: Ds ? /* @__PURE__ */ s(Ds, {}) : Ze.empty,
                    chat: q,
                    conversationId: le,
                    onOpenFile: qt,
                    historyHasMore: vt == null ? void 0 : vt.hasMore,
                    historyLoadingMore: vt == null ? void 0 : vt.loadingMore,
                    onLoadOlder: xs,
                    speakingTurnId: er.turnId,
                    autoVoice: er.autoVoice,
                    onCancelSpeak: () => {
                      le && wt.cancelSpeech(le);
                    },
                    onToggleAutoVoice: () => {
                      le && wt.setAutoVoice(le, !er.autoVoice);
                    },
                    onOpenVoiceSettings: Ue
                  }
                ) : null,
                /* @__PURE__ */ s(
                  Ko,
                  {
                    tabs: as,
                    activeTabId: os,
                    onSelectTab: zn,
                    onCloseTab: Ps
                  }
                )
              ] }),
              cr && E ? /* @__PURE__ */ s(
                Ao,
                {
                  gate: Bt,
                  onSelectFunding: (h) => We((I) => lo(I, h))
                }
              ) : null,
              cr ? /* @__PURE__ */ s(
                oy,
                {
                  panel: H,
                  models: Re.modelPicker ? Ve : [],
                  modelsLoading: Nn,
                  selectedModelId: it,
                  onSelectModel: Ft,
                  reasoningLevels: jt,
                  reasoningEffort: ar,
                  onReasoningEffort: Wn,
                  unavailable: Y,
                  nexusLogin: z,
                  effectiveModel: Rc,
                  modelsError: jr,
                  chat: q,
                  conversationId: le
                }
              ) : null,
              cr ? Fs : null,
              cr ? /* @__PURE__ */ s(
                ko,
                {
                  chat: q,
                  contacts: ue.contacts,
                  conversationId: le,
                  contactId: Zt,
                  streaming: Yr,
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
                  selectedModelId: it,
                  onSelectModel: Ft,
                  modelOverride: Cs,
                  reasoningEffort: ar,
                  reasoningLevels: jt,
                  onReasoningEffort: Wn,
                  showModelPicker: $h(),
                  autoVoice: tr,
                  onToggleAutoVoice: ws,
                  ttsEnabled: Re.tts,
                  idleTimeoutMs: ce,
                  speakFallback: ge,
                  chunkingConfig: fe ?? void 0,
                  autoSpeak: Ot === "background" || !Qr,
                  voiceInterruptPolicy: oe,
                  textScaleDelta: jn,
                  onTextScaleDelta: Ss,
                  dictationEnabled: Re.dictation,
                  dictationMethod: et.method,
                  sttModelId: ((Xs = et.sttModel) == null ? void 0 : Xs.id) || ((Qs = et.sttModel) == null ? void 0 : Qs.modelRef) || null,
                  sttLive: Us,
                  grantMissing: !!Y,
                  dictationNote: et.note,
                  commandClient: te,
                  onOpenFile: qt,
                  hideCompact: !0,
                  callsEnabled: Re.calls,
                  onRegisterDraftSetter: ms
                }
              ) : null
            ] })
          ] })
        ] }),
        pe.showContactSheet && ys ? /* @__PURE__ */ s(
          bm,
          {
            contact: ys,
            chat: q,
            client: te,
            onClose: () => Xt(null)
          }
        ) : null,
        /* @__PURE__ */ s(
          ng,
          {
            open: gc,
            client: te,
            conversationId: le,
            workspace: fc,
            loading: mc,
            error: pc,
            onClose: () => Wr(!1),
            onChanged: () => void Jr(),
            onError: (h) => Kn(h),
            onOpenItem: (h) => qt({
              id: h.fileId || h.id,
              name: h.label || h.fileId || h.id,
              mimeType: h.mimeType,
              url: h.url || h.previewUrl || h.downloadUrl,
              downloadUrl: h.downloadUrl || h.url
            }),
            onUpload: () => {
              Wr(!1);
            }
          }
        ),
        uc ? /* @__PURE__ */ u("div", { className: "nexus-chat__sheet", role: "dialog", "aria-label": "Chat options", children: [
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
                  disabled: !us,
                  onChange: () => lr({ method: "phone", sttModelId: (Nt == null ? void 0 : Nt.sttModelId) || null })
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
                  disabled: !ir.length,
                  onChange: () => {
                    var h, I;
                    return lr({
                      method: "model",
                      sttModelId: ((h = et.sttModel) == null ? void 0 : h.id) || ((I = ir[0]) == null ? void 0 : I.id) || null
                    });
                  }
                }
              ),
              "Speech model"
            ] }),
            et.method === "model" && ir.length ? /* @__PURE__ */ s(
              "select",
              {
                "aria-label": "Speech model",
                value: ((Zs = et.sttModel) == null ? void 0 : Zs.id) || "",
                onChange: (h) => lr({ method: "model", sttModelId: h.target.value || null }),
                children: ir.map((h) => /* @__PURE__ */ s("option", { value: h.id || h.modelRef, children: h.label || h.id }, h.id || h.modelRef))
              }
            ) : null,
            /* @__PURE__ */ u("label", { children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: "dictation-method",
                  checked: et.method === "direct",
                  disabled: !go(Ls),
                  onChange: () => lr({ method: "direct", sttModelId: (Nt == null ? void 0 : Nt.sttModelId) || null })
                }
              ),
              "Send audio to this model"
            ] }),
            et.note ? /* @__PURE__ */ s("p", { className: "nexus-chat__hint", children: et.note }) : null
          ] }),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => ls(!0), children: "Avatar config" }),
          Ae ? /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => void Ec(), children: "Reset conversation" }) : null,
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => Wr(!0), children: "Workspace" }),
          Re.modelPicker ? /* @__PURE__ */ s(
            wr,
            {
              models: Ve,
              value: it,
              loading: Nn,
              onChange: Ft
            }
          ) : null,
          /* @__PURE__ */ s(
            Qm,
            {
              panel: H,
              chat: q,
              client: te,
              conversationId: le,
              voiceCostMinor: ct,
              voiceCostCurrency: Kt
            }
          ),
          /* @__PURE__ */ s("button", { type: "button", className: "nexus-chat__btn", onClick: () => ts(!1), children: "Close" })
        ] }) : null,
        /* @__PURE__ */ s(
          fg,
          {
            open: yc,
            onClose: () => ls(!1),
            client: te,
            isAdmin: A,
            currentUserId: O
          }
        ),
        /* @__PURE__ */ s(
          _i,
          {
            open: Mt,
            mode: "agent",
            contacts: ue.contacts,
            allowName: !0,
            apps: Dr,
            lastByContactId: Sc,
            onOpenLast: (h) => void Ac(h),
            saving: Be,
            error: st,
            onClose: () => L(!1),
            onSelect: (h) => void wc(h)
          }
        ),
        /* @__PURE__ */ s(
          _i,
          {
            open: J,
            mode: "dm",
            contacts: ue.contacts,
            allowName: !0,
            resumableContactIds: Qe,
            saving: Be,
            error: st,
            onClose: () => Z(!1),
            onSelect: (h) => void Tc(h)
          }
        ),
        /* @__PURE__ */ s(
          Lg,
          {
            open: be,
            contacts: ue.contacts,
            saving: Be,
            error: st,
            inviteToken: Xe == null ? void 0 : Xe.token,
            inviteExpiresAt: Xe == null ? void 0 : Xe.expiresAt,
            onCancel: () => {
              Ie(!1), Ye(null), De(null);
            },
            onDone: () => {
              Ie(!1), Ye(null);
            },
            onSubmit: (h) => void Mc(h)
          }
        )
      ]
    }
  );
}
const Et = {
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
function lc(e, t, n, r, a, o) {
  if (typeof window > "u") return { x: 48, y: 48, width: e, height: t };
  const i = pt(e, n, window.innerWidth * a), l = pt(t, r, window.innerHeight * o);
  return {
    x: Math.max(8, window.innerWidth - i - 20),
    y: Math.max(8, window.innerHeight - l - 84),
    width: i,
    height: l
  };
}
function my(e, t, n, r, a) {
  const o = lc(Et.width, Et.height, t, n, r, a);
  if (!e) return o;
  const i = pt(Number(e.width) || o.width, t, typeof window > "u" ? o.width : window.innerWidth * r), l = pt(Number(e.height) || o.height, n, typeof window > "u" ? o.height : window.innerHeight * a), c = pt(Number(e.x) || o.x, 8, typeof window > "u" ? o.x : Math.max(8, window.innerWidth - i - 8)), d = pt(Number(e.y) || o.y, 8, typeof window > "u" ? o.y : Math.max(8, window.innerHeight - l - 8));
  return { x: c, y: d, width: i, height: l };
}
function jy({
  title: e = "Nexus chat",
  storageKey: t = "nexus-chat-widget-shell-v1",
  defaultMode: n = "floating",
  defaultWidth: r = Et.width,
  defaultHeight: a = Et.height,
  minWidth: o = Et.minWidth,
  minHeight: i = Et.minHeight,
  maxWidthRatio: l = Et.maxWidthRatio,
  maxHeightRatio: c = Et.maxHeightRatio,
  splitRatio: d = Et.splitRatio,
  onModeChange: p,
  ...f
}) {
  const [b, C] = N(!1), [_, m] = N(n), [S, g] = N(
    () => lc(r, a, o, i, l, c)
  ), [y, v] = N(() => pt(d, 0.22, 0.7)), [x, w] = N(null), A = V(null);
  W(() => {
    try {
      const k = localStorage.getItem(t);
      if (!k) return;
      const R = JSON.parse(k);
      (R.mode === "floating" || R.mode === "split") && m(R.mode), R.layout && g(my(R.layout, o, i, l, c)), typeof R.splitRatio == "number" && v(pt(R.splitRatio, 0.22, 0.7));
    } catch {
    }
  }, [t, o, i, l, c]), W(() => {
    try {
      localStorage.setItem(t, JSON.stringify({ mode: _, layout: S, splitRatio: y }));
    } catch {
    }
  }, [t, _, S, y]);
  const O = ae(
    (k) => {
      m(k), p == null || p(k);
    },
    [p]
  ), U = ae(
    (k, R) => {
      R.preventDefault(), A.current = {
        startX: R.clientX,
        startY: R.clientY,
        startLayout: S,
        startRatio: y
      }, w(k);
    },
    [S, y]
  );
  W(() => {
    if (!x) return;
    const k = (P) => {
      const $ = A.current;
      if (!$ || typeof window > "u") return;
      const D = P.clientX - $.startX, T = P.clientY - $.startY;
      x === "move" ? g((B) => ({
        ...B,
        x: pt($.startLayout.x + D, 8, Math.max(8, window.innerWidth - B.width - 8)),
        y: pt($.startLayout.y + T, 8, Math.max(8, window.innerHeight - B.height - 8))
      })) : x === "resize" ? g((B) => ({
        ...B,
        width: pt($.startLayout.width + D, o, window.innerWidth * l),
        height: pt($.startLayout.height + T, i, window.innerHeight * c)
      })) : x === "split" && v(pt($.startRatio - D / window.innerWidth, 0.22, 0.7));
    }, R = () => w(null);
    return window.addEventListener("pointermove", k), window.addEventListener("pointerup", R), () => {
      window.removeEventListener("pointermove", k), window.removeEventListener("pointerup", R);
    };
  }, [x, o, i, l, c]);
  const E = he(
    () => _ === "split" ? { width: `${y * 100}%` } : { left: S.x, top: S.y, width: S.width, height: S.height },
    [_, y, S]
  );
  return /* @__PURE__ */ u("div", { className: "nexus-chat-widget-shell", "data-mode": _, children: [
    /* @__PURE__ */ s(
      "button",
      {
        className: "nexus-chat-widget-shell__fab",
        type: "button",
        title: b ? "Close Nexus chat" : "Nexus chat",
        onClick: () => C((k) => !k),
        children: b ? "×" : "💬"
      }
    ),
    b ? /* @__PURE__ */ u(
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
                _ === "floating" && U("move", k);
              },
              children: [
                /* @__PURE__ */ s("strong", { children: e }),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    title: _ === "split" ? "Float the chat" : "Split screen",
                    onClick: () => O(_ === "split" ? "floating" : "split"),
                    children: _ === "split" ? "Float" : "Split"
                  }
                ),
                /* @__PURE__ */ s("button", { type: "button", title: "Close", onClick: () => C(!1), children: "×" })
              ]
            }
          ),
          /* @__PURE__ */ s("div", { className: "nexus-chat-widget-shell__body", children: /* @__PURE__ */ s(fy, { ...f }) }),
          _ === "floating" ? /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__resize",
              title: "Resize",
              onPointerDown: (k) => U("resize", k)
            }
          ) : /* @__PURE__ */ s(
            "div",
            {
              className: "nexus-chat-widget-shell__split-handle",
              title: "Resize split",
              onPointerDown: (k) => U("split", k)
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
async function qy() {
  return !!await py({});
}
const Mi = Pa("nexus-chat-react");
function Hy({ subjectId: e, initial: t, onSave: n }) {
  var l;
  const r = he(
    () => xr(Mi.get(e), t || { v: 1 }),
    [e, t]
  ), [a, o] = N(r), i = (c) => {
    o((d) => xr(d, { ...c, v: 1 }));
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
          Mi.set(e, c), n == null || n(c, Bi(c));
        },
        children: "Save presence"
      }
    ),
    /* @__PURE__ */ s("p", { style: { fontSize: 12, color: "var(--nx-chat-muted)", margin: 0 }, children: "Persists locally and emits a profile patch (`presence` + `vrmUrl` / `avatar3dUrl`) for existing update commands. Portal ClusterEditor reads the same fields." })
  ] });
}
function gy(e) {
  const t = String(e.mimeType || "").toLowerCase(), n = String(e.label || "");
  return t.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(n) ? "🖼" : t.includes("pdf") || /\.pdf$/i.test(n) ? "📄" : "📎";
}
function Wy({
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
          /* @__PURE__ */ s("span", { "aria-hidden": !0, children: gy(i) }),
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
function yr() {
  return `chat-cache-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
const yy = 15e3;
function zy(e) {
  const t = /* @__PURE__ */ new Map(), n = e.onResult((o) => {
    const i = t.get(o.requestId);
    i && (t.delete(o.requestId), clearTimeout(i.timer), i.resolve(o));
  }), r = (o) => new Promise((i) => {
    const l = setTimeout(() => {
      t.has(o.requestId) && (t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 }));
    }, yy);
    t.set(o.requestId, { resolve: i, timer: l });
    try {
      e.send(o);
    } catch {
      clearTimeout(l), t.delete(o.requestId), i({ type: "chatCacheResult", requestId: o.requestId, ok: !1 });
    }
  });
  return {
    async get(o) {
      const i = await r({ type: "chatCacheRequest", requestId: yr(), op: "get", key: o });
      return i.ok && typeof i.value == "string" ? i.value : null;
    },
    async set(o, i) {
      await r({ type: "chatCacheRequest", requestId: yr(), op: "set", key: o, value: i });
    },
    async delete(o) {
      await r({ type: "chatCacheRequest", requestId: yr(), op: "delete", key: o });
    },
    async keys() {
      const o = await r({ type: "chatCacheRequest", requestId: yr(), op: "keys" });
      return o.ok && Array.isArray(o.keys) ? o.keys : [];
    },
    dispose() {
      n();
      for (const [, o] of t) clearTimeout(o.timer);
      t.clear();
    }
  };
}
const Ei = [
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
function Vy(e) {
  const t = () => {
    var r;
    return ((r = e.getScreen()) == null ? void 0 : r.tools) || [];
  }, n = new Set(Ei.map((r) => r.name));
  return {
    schemas() {
      const r = /* @__PURE__ */ new Map();
      for (const a of [...Ei, ...t()])
        r.set(a.name, a);
      return [...r.values()];
    },
    canExecute(r) {
      return n.has(r) ? !0 : t().some((a) => a.name === r) && typeof e.runHostTool == "function";
    },
    async execute(r, a) {
      if (r === "anx.page.search") return by(e.getSitemap(), a);
      if (r === "anx.page.understand") return _y(e.getScreen());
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
function by(e, t) {
  const n = String(t.query || "").trim().toLowerCase(), r = typeof t.limit == "number" && t.limit > 0 ? t.limit : 10;
  return n ? { ok: !0, hits: e.map((o) => ({ page: o, score: vy(o, n) })).filter((o) => o.score > 0).sort((o, i) => i.score - o.score).slice(0, r).map((o) => o.page) } : { ok: !1, hits: [] };
}
function vy(e, t) {
  const n = (e.title || "").toLowerCase(), r = (e.path || "").toLowerCase(), a = (e.summary || "").toLowerCase();
  let o = 0;
  return (n === t || r === t) && (o += 100), n.includes(t) && (o += 40), r.includes(t) && (o += 25), a.includes(t) && (o += 10), o;
}
function _y(e) {
  return e ? {
    ok: !0,
    instructions: e.instructions || `App screen ${e.title} (${e.path}). No per-screen instructions registered.`,
    extraFunctionSchemas: e.tools || [],
    commands: []
  } : { ok: !0, instructions: "No app screen is registered.", commands: [] };
}
function Ky() {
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
function Gy(e) {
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
      }, c = xy() ? await Cy(l) : await Iy(t, r, n.token, l), d = Number(c.responseCode ?? c.status ?? 0), p = c.responseObject ?? c.data ?? c;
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
function xy() {
  var e;
  return typeof window < "u" && typeof ((e = window.ReactNativeWebView) == null ? void 0 : e.postMessage) == "function";
}
async function Iy(e, t, n, r) {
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
function Cy(e) {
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
  Zm as AdminRoutes,
  Ro as ApprovalsStrip,
  Jo as AskUserChoiceWidget,
  dh as CHAT_MARKDOWN_ROOT_CLASS,
  Pt as CachedAvatarImage,
  $d as ChatHome,
  bh as CheckBackCard,
  Qo as ClientToolGrantCard,
  ko as Composer,
  fg as ConfigSheet,
  bm as ContactActionSheet,
  uh as ContactList,
  Ad as DARK_THEME,
  Xy as DEFAULT_FEATURES,
  Dd as DEFAULT_REACT_FEATURES,
  Sd as DEFAULT_THEME,
  ti as DataAccessPromptCard,
  vh as ExplainActionChip,
  Pl as FALLBACK_VOICE_VRM,
  Ko as FileViewer,
  Ao as FundingQuickSelect,
  Qf as GuestContinue,
  Ei as HOST_GENERIC_PAGE_TOOLS,
  Wd as HOST_PREFILL_TEXT_MAX,
  $p as HTML_PURIFY_CONFIG,
  Bp as HTML_VIEWER_CSP,
  Td as LIGHT_THEME,
  wr as ModelPicker,
  Fo as ModelPickerRow,
  Md as NEXUS_THEME_PRESETS,
  fy as NexusChatApp,
  jy as NexusChatWidgetShell,
  Ke as PREVIEW_KIND,
  Go as PendingPauseCardView,
  Dy as PermissionElevationCard,
  tc as PermissionElevationDock,
  Ii as PermissionSummaryCard,
  Xo as PlanCardView,
  _h as PrecedentUsedChip,
  Hy as PresenceStudio,
  Rm as RoomsPanel,
  si as ScaRequiredBanner,
  Qm as SpendChip,
  Uo as SubAgentsStrip,
  uf as TTS_DIALOG_TEST_PHRASE,
  Ir as ThreadView,
  xh as ToolTimelineRow,
  il as TtsSettingsDialog,
  $y as UNTITLED_CONVERSATION_LABEL,
  hn as UsageBars,
  mg as VoiceActivityIcon,
  Qy as VoiceActivityStore,
  Cm as VoiceAvatarCanvas,
  Em as VoiceLayout,
  km as WAKE_NOT_AUTH_COPY,
  Tm as WakeMicIndicator,
  xi as WorkingOnStrip,
  ng as WorkspacePopup,
  Wy as WorkspaceStrip,
  sh as applyClientToolsProps,
  oh as applyPageToolsProp,
  Ry as applyThemePresetToElement,
  ji as applyThemeToElement,
  ah as applyToolsProps,
  Gh as blobToInlineAudio,
  Up as buildModelOverride,
  Zy as buildPermissionSummary,
  eb as buildWorkingOnSummary,
  Xm as contextUsagePercent,
  kl as conversationTitleOf,
  Fd as coreFeaturesFromReact,
  lf as createAutoSpeakQueue,
  zi as createHostBridge,
  Vy as createHostPageTools,
  tb as createNexusChat,
  nb as createPresenceStore,
  Gy as createRegionCommandClient,
  Ky as createSendQueue,
  rb as createVoiceModeState,
  zy as createWebViewChatCacheAdapter,
  Yp as detectPreviewKind,
  Qd as drainStashedHostMessages,
  vm as embodimentLipSyncEnabled,
  ab as explainHasReason,
  sb as explainInputFromRun,
  ob as explainLastAction,
  ib as findChatContact,
  $o as formatContextTokensLabel,
  Vl as hostingBadges,
  Zo as isDataAccessAppForbidden,
  lh as isPictureCatalogAsset,
  Py as listenWindowMessages,
  qi as loadConversationHistory,
  Lp as loadPickerModels,
  py as loadWakeEngine,
  lb as maskAudience,
  Ep as mergeEntitledModelsForPicker,
  cb as mergeParticipantPresenceV1,
  Cp as mergePickerModels,
  Od as mergeReactFeatures,
  ub as modeLabel,
  Fp as normalizeSheetView,
  rf as normalizeVoiceInterruptPolicy,
  zt as openContactThread,
  Vd as parseHostMessage,
  db as parseModeChangedEvent,
  hb as parseParticipantPresenceV1,
  fb as parsePendingPauseCard,
  mb as parsePlanCard,
  pb as parsePlanPointer,
  gb as parseUserChoiceQuestion,
  Oy as pendingElevationPrompt,
  nc as pendingElevationPrompts,
  yb as permissionSummaryIsEmpty,
  ei as planDataAccessResponse,
  Yo as planFromPointer,
  bb as planProgressLabel,
  Rl as playAssistantEmbodiment,
  To as playSessionRoutine,
  By as policyBadges,
  Ly as readAutoVoice,
  Ml as readEmbodimentProfile,
  vb as readPresenceFromProfile,
  Am as readWakeWordConfig,
  Fy as removeElevationPrompt,
  fh as renderChatMarkdown,
  Op as renderMarkdown,
  El as resolveEmbodimentFace,
  $r as resolveModelProvider,
  Ed as resolveThemePreset,
  Ta as sanitizeHtml,
  za as sanitizeProviderIconUrl,
  sf as shouldClearQueueOnSend,
  af as shouldStopOnSend,
  ih as sortContactsForList,
  sl as spokenTurnKey,
  Kh as startMicCapture,
  Xd as stashHostMessage,
  Bm as subAgentChipLabel,
  _b as summarizeArgs,
  $m as summarizeSubAgentChip,
  Rd as themeToCssVars,
  xm as unplayedAssistantTurns,
  dg as unwrapElevationList,
  ii as upsertElevationPrompt,
  qd as useChatPanel,
  Hi as useChatState,
  jd as useCompanionState,
  xb as useModeTransition,
  Tr as useVoiceActivity,
  Ib as voiceActivityStore,
  qy as wakeEngineAvailable,
  wm as wakeIndicatorFacts,
  Nm as wakeIndicatorView,
  Sm as wakeToggleVisible,
  oi as withElevationResumeBinding,
  Cb as workingOnRunsFromTurns,
  Um as worstSubAgentStatus,
  Vo as wrapSanitizedHtmlDocument,
  Uy as writeAutoVoice,
  kb as writePresenceIntoProfilePatch
};
