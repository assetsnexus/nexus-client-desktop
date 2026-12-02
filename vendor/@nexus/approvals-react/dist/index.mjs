import { jsxs as l, jsx as a, Fragment as k } from "react/jsx-runtime";
import { useMemo as U, useState as i, useCallback as u, useEffect as ee } from "react";
import { requiredVerification as G, needsProof as ae, isVerificationComplete as W } from "@nexus/approvals-core";
const ne = {
  title: "Approvals",
  refresh: "Refresh",
  loading: "Loading…",
  error: "Could not load approvals.",
  empty: "Nothing needs your decision.",
  approvalsTitle: "Pending approvals",
  approvalsEmpty: "No pending AI approvals.",
  elevationsTitle: "Permission requests",
  elevationsEmpty: "No pending permission requests.",
  grantsTitle: "Permanent grants",
  grantsEmpty: "No permanent grants.",
  approve: "Approve",
  reject: "Reject",
  revoke: "Revoke",
  reviewInPortal: "Review in portal",
  cancel: "Cancel",
  confirm: "Confirm",
  passwordLabel: "Password",
  codeLabel: "2FA code",
  methodLabel: "Method",
  verificationTitle: "Verify to approve",
  verificationHint: "This approval needs a stronger proof before it counts.",
  rejectTitle: "Reject request",
  rejectHint: "Optionally tell the agent what to change.",
  approved: "Approved.",
  rejected: "Rejected.",
  revoked: "Revoked.",
  actionFailed: "The action could not be completed.",
  requiredApprovals: (n, o) => `${n} of ${o} approvals`
};
function z(n) {
  return n instanceof Error && n.message ? n.message : typeof n == "string" ? n : "";
}
function R(n) {
  if (!n) return "";
  const o = Date.parse(n);
  return Number.isFinite(o) ? new Intl.DateTimeFormat(void 0, { dateStyle: "medium", timeStyle: "short" }).format(o) : "";
}
function se(n) {
  return n.preview ? n.preview : n.commandName;
}
function le(n) {
  return n.commandNames[0] || (n.packs[0] ? `pack:${n.packs[0]}` : "Command approval");
}
function te(n) {
  const o = [];
  return n.pack && o.push(n.pack), n.commandNames.length && o.push(n.commandNames.join(", ")), n.resourceRef && o.push(`${n.resourceRef.type}:${n.resourceRef.id}`), o.join(" · ") || "Permanent grant";
}
function ce({
  client: n,
  userId: o,
  orgId: L,
  portalUrl: f,
  onOpenUrl: w,
  labels: M,
  onChanged: x
}) {
  const s = U(() => ({ ...ne, ...M ?? {} }), [M]), [c, J] = i(null), [q, K] = i(!0), [H, b] = i(null), [$, S] = i(null), [d, V] = i(null), [t, v] = i(null), [m, I] = i(""), [_, j] = i(""), [N, C] = i(""), [D, B] = i([]), [A, E] = i(""), h = u(async () => {
    b(null);
    try {
      const e = await n.list({ userId: o, orgId: L });
      J(e);
    } catch (e) {
      b(z(e) || s.error);
    } finally {
      K(!1);
    }
  }, [n, o, L, s.error]);
  ee(() => {
    h();
  }, [h]);
  const p = u(
    async (e, r, y) => {
      V(e), b(null), S(null);
      try {
        await r(), S(y), v(null), I(""), j(""), E(""), await h(), x == null || x();
      } catch (g) {
        b(z(g) || s.actionFailed);
      } finally {
        V(null);
      }
    },
    [h, x, s.actionFailed]
  ), Q = u(
    async (e) => {
      var y;
      const r = G(e);
      if (!ae(r)) {
        await p(e.approvalId, () => n.approveApproval(e.approvalId, { verificationType: r }), s.approved);
        return;
      }
      if (v({ kind: "verify", approval: e, verification: r }), I(""), j(""), C(""), r === "2fa")
        try {
          const g = await n.listAuthMethods();
          B(g), C(((y = g[0]) == null ? void 0 : y.id) ?? "");
        } catch {
          B([]);
        }
    },
    [n, p, s.approved]
  ), X = u(async () => {
    if (!t || t.kind !== "verify") return;
    const { approval: e, verification: r } = t;
    W(r, { password: m, twoFactorCode: _ }) && await p(
      e.approvalId,
      () => n.approveApproval(e.approvalId, {
        verificationType: r,
        ...r === "knowledge" ? { password: m } : {},
        ...r === "2fa" ? { twoFactorCode: _, ...N ? { twoFactorMethod: N } : {} } : {}
      }),
      s.approved
    );
  }, [n, t, m, _, N, p, s.approved]), Y = u(async () => {
    !t || t.kind !== "reject" || await p(
      t.approval.approvalId,
      () => n.rejectApproval(t.approval.approvalId, A),
      s.rejected
    );
  }, [n, t, A, p, s.rejected]), Z = u(() => {
    if (!f) return;
    const e = `${f.replace(/\/+$/, "")}/user/ai-employees/approvals`;
    w ? w(e) : typeof window < "u" && window.open(e, "_blank", "noopener");
  }, [f, w]), F = (c == null ? void 0 : c.approvals) ?? [], T = (c == null ? void 0 : c.elevations) ?? [], P = (c == null ? void 0 : c.grants) ?? [], O = !q && F.length === 0 && T.length === 0 && P.length === 0;
  return /* @__PURE__ */ l("div", { className: "nexus-approvals", children: [
    /* @__PURE__ */ l("div", { className: "nexus-approvals__toolbar", children: [
      /* @__PURE__ */ a("h2", { className: "nexus-approvals__title", children: s.title }),
      /* @__PURE__ */ a("span", { className: "nexus-approvals__spacer" }),
      /* @__PURE__ */ a("button", { type: "button", className: "nexus-approvals__btn", onClick: () => void h(), children: s.refresh })
    ] }),
    H ? /* @__PURE__ */ a("p", { className: "nexus-approvals__error", children: H }) : null,
    $ ? /* @__PURE__ */ a("p", { className: "nexus-approvals__notice", children: $ }) : null,
    q ? /* @__PURE__ */ a("p", { className: "nexus-approvals__muted", children: s.loading }) : O ? /* @__PURE__ */ a("p", { className: "nexus-approvals__muted", children: s.empty }) : /* @__PURE__ */ l(k, { children: [
      F.length ? /* @__PURE__ */ l("section", { className: "nexus-approvals__section", children: [
        /* @__PURE__ */ a("h3", { className: "nexus-approvals__section-title", children: s.approvalsTitle }),
        F.map((e) => {
          const r = G(e);
          return /* @__PURE__ */ l("article", { className: "nexus-approvals__card", children: [
            /* @__PURE__ */ a("strong", { className: "nexus-approvals__headline", children: se(e) }),
            /* @__PURE__ */ l("div", { className: "nexus-approvals__meta", children: [
              /* @__PURE__ */ a("span", { children: e.commandName }),
              e.virtualEmployeeId ? /* @__PURE__ */ l("span", { children: [
                "agent: ",
                e.virtualEmployeeId
              ] }) : null,
              e.channel ? /* @__PURE__ */ a("span", { children: e.channel }) : null,
              /* @__PURE__ */ a("span", { children: s.requiredApprovals(e.approvedCount, e.requiredApprovals) }),
              r !== "acknowledge" ? /* @__PURE__ */ a("span", { className: "nexus-approvals__proof", children: r === "2fa" ? "2FA" : "password" }) : null,
              e.createdAt ? /* @__PURE__ */ a("span", { children: R(e.createdAt) }) : null
            ] }),
            e.context ? /* @__PURE__ */ a("p", { className: "nexus-approvals__muted", children: e.context }) : null,
            /* @__PURE__ */ l("div", { className: "nexus-approvals__actions", children: [
              /* @__PURE__ */ a(
                "button",
                {
                  type: "button",
                  className: "nexus-approvals__btn nexus-approvals__btn--primary",
                  disabled: d === e.approvalId,
                  onClick: () => void Q(e),
                  children: s.approve
                }
              ),
              /* @__PURE__ */ a(
                "button",
                {
                  type: "button",
                  className: "nexus-approvals__btn nexus-approvals__btn--danger",
                  disabled: d === e.approvalId,
                  onClick: () => {
                    v({ kind: "reject", approval: e }), E("");
                  },
                  children: s.reject
                }
              )
            ] })
          ] }, e.approvalId);
        })
      ] }) : null,
      T.length ? /* @__PURE__ */ l("section", { className: "nexus-approvals__section", children: [
        /* @__PURE__ */ a("h3", { className: "nexus-approvals__section-title", children: s.elevationsTitle }),
        T.map((e) => /* @__PURE__ */ l("article", { className: "nexus-approvals__card", children: [
          /* @__PURE__ */ a("strong", { className: "nexus-approvals__headline", children: le(e) }),
          /* @__PURE__ */ l("div", { className: "nexus-approvals__meta", children: [
            e.virtualEmployeeId ? /* @__PURE__ */ l("span", { children: [
              "agent: ",
              e.virtualEmployeeId
            ] }) : null,
            e.conversationId ? /* @__PURE__ */ l("span", { children: [
              "conversation: ",
              e.conversationId
            ] }) : null,
            e.packs.length ? /* @__PURE__ */ l("span", { children: [
              "pack: ",
              e.packs.join(", ")
            ] }) : null,
            e.expiresAt ? /* @__PURE__ */ l("span", { children: [
              "expires: ",
              R(e.expiresAt)
            ] }) : null
          ] }),
          e.reason ? /* @__PURE__ */ a("p", { className: "nexus-approvals__muted", children: e.reason }) : null,
          /* @__PURE__ */ l("div", { className: "nexus-approvals__actions", children: [
            /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                className: "nexus-approvals__btn nexus-approvals__btn--primary",
                disabled: d === e.elevationId,
                onClick: () => void p(e.elevationId, () => n.approveElevation(e.elevationId), s.approved),
                children: s.approve
              }
            ),
            /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                className: "nexus-approvals__btn nexus-approvals__btn--danger",
                disabled: d === e.elevationId,
                onClick: () => void p(e.elevationId, () => n.revokeElevation(e.elevationId), s.rejected),
                children: s.reject
              }
            )
          ] })
        ] }, e.elevationId))
      ] }) : null,
      P.length ? /* @__PURE__ */ l("section", { className: "nexus-approvals__section", children: [
        /* @__PURE__ */ a("h3", { className: "nexus-approvals__section-title", children: s.grantsTitle }),
        P.map((e) => /* @__PURE__ */ l("article", { className: "nexus-approvals__card nexus-approvals__card--grant", children: [
          /* @__PURE__ */ a("strong", { className: "nexus-approvals__headline", children: te(e) }),
          /* @__PURE__ */ l("div", { className: "nexus-approvals__meta", children: [
            e.virtualEmployeeId ? /* @__PURE__ */ l("span", { children: [
              "agent: ",
              e.virtualEmployeeId
            ] }) : null,
            e.allowedChatModes.length ? /* @__PURE__ */ a("span", { children: e.allowedChatModes.join(", ") }) : null,
            e.createdAt ? /* @__PURE__ */ a("span", { children: R(e.createdAt) }) : null
          ] }),
          /* @__PURE__ */ l("div", { className: "nexus-approvals__actions", children: [
            /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                className: "nexus-approvals__btn nexus-approvals__btn--danger",
                disabled: d === e.grantId,
                onClick: () => void p(e.grantId, () => n.revokeGrant(e.grantId), s.revoked),
                children: s.revoke
              }
            ),
            f ? /* @__PURE__ */ a("button", { type: "button", className: "nexus-approvals__btn", onClick: Z, children: s.reviewInPortal }) : null
          ] })
        ] }, e.grantId))
      ] }) : null
    ] }),
    t ? /* @__PURE__ */ a("div", { className: "nexus-approvals__overlay", role: "dialog", "aria-modal": "true", children: /* @__PURE__ */ a("div", { className: "nexus-approvals__dialog", children: t.kind === "verify" ? /* @__PURE__ */ l(k, { children: [
      /* @__PURE__ */ a("h3", { className: "nexus-approvals__dialog-title", children: s.verificationTitle }),
      /* @__PURE__ */ a("p", { className: "nexus-approvals__muted", children: s.verificationHint }),
      t.verification === "knowledge" ? /* @__PURE__ */ l("label", { className: "nexus-approvals__field", children: [
        /* @__PURE__ */ a("span", { children: s.passwordLabel }),
        /* @__PURE__ */ a(
          "input",
          {
            type: "password",
            value: m,
            autoFocus: !0,
            onChange: (e) => I(e.target.value)
          }
        )
      ] }) : /* @__PURE__ */ l(k, { children: [
        /* @__PURE__ */ l("label", { className: "nexus-approvals__field", children: [
          /* @__PURE__ */ a("span", { children: s.codeLabel }),
          /* @__PURE__ */ a(
            "input",
            {
              inputMode: "numeric",
              value: _,
              autoFocus: !0,
              onChange: (e) => j(e.target.value)
            }
          )
        ] }),
        D.length > 1 ? /* @__PURE__ */ l("label", { className: "nexus-approvals__field", children: [
          /* @__PURE__ */ a("span", { children: s.methodLabel }),
          /* @__PURE__ */ a("select", { value: N, onChange: (e) => C(e.target.value), children: D.map((e) => /* @__PURE__ */ a("option", { value: e.id, children: e.label }, e.id)) })
        ] }) : null
      ] }),
      /* @__PURE__ */ l("div", { className: "nexus-approvals__actions", children: [
        /* @__PURE__ */ a("button", { type: "button", className: "nexus-approvals__btn", onClick: () => v(null), children: s.cancel }),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            className: "nexus-approvals__btn nexus-approvals__btn--primary",
            disabled: d === t.approval.approvalId || !W(t.verification, { password: m, twoFactorCode: _ }),
            onClick: () => void X(),
            children: s.confirm
          }
        )
      ] })
    ] }) : /* @__PURE__ */ l(k, { children: [
      /* @__PURE__ */ a("h3", { className: "nexus-approvals__dialog-title", children: s.rejectTitle }),
      /* @__PURE__ */ a("p", { className: "nexus-approvals__muted", children: s.rejectHint }),
      /* @__PURE__ */ a("label", { className: "nexus-approvals__field", children: /* @__PURE__ */ a(
        "textarea",
        {
          value: A,
          autoFocus: !0,
          rows: 3,
          onChange: (e) => E(e.target.value)
        }
      ) }),
      /* @__PURE__ */ l("div", { className: "nexus-approvals__actions", children: [
        /* @__PURE__ */ a("button", { type: "button", className: "nexus-approvals__btn", onClick: () => v(null), children: s.cancel }),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            className: "nexus-approvals__btn nexus-approvals__btn--danger",
            disabled: d === t.approval.approvalId,
            onClick: () => void Y(),
            children: s.reject
          }
        )
      ] })
    ] }) }) }) : null
  ] });
}
export {
  ce as ApprovalsPanel,
  ce as default
};
