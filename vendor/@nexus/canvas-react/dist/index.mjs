import { jsxs as l, jsx as i } from "react/jsx-runtime";
import { useMemo as T, useState as f, useRef as w, useCallback as C, useEffect as H } from "react";
import { describeCanvasPermissions as Z, CanvasErrorCollector as _, loadCanvasDocument as ee, buildCanvasSrcdoc as ne, createCanvasHostBridge as te, canvasLabel as re } from "@nexus/canvas";
function q(e) {
  const t = e.tools === "all" ? "all tools" : (e.tools ?? []).join(", "), o = (e.capabilities ?? []).join(", "), s = [t ? `tools: ${t}` : "", o ? `capabilities: ${o}` : ""].filter(Boolean).join("; ");
  return `${e.clientId}${s ? ` — ${s}` : ""}${e.reason ? ` (${e.reason})` : ""}`;
}
function P(e) {
  const t = Z(e), o = [];
  return t.requiredCommands.length && o.push({ key: "commands.required", label: "Commands · required", values: t.requiredCommands }), t.optionalCommands.length && o.push({ key: "commands.optional", label: "Commands · optional", values: t.optionalCommands }), t.http.length && o.push({
    key: "http",
    label: "HTTP origins",
    values: t.http.map(
      (s) => `${s.origin} (${(s.methods ?? ["GET"]).join(", ")})${s.reason ? ` — ${s.reason}` : ""}`
    )
  }), t.clientEvents.length && o.push({ key: "events", label: "Client events", values: t.clientEvents }), t.libs.length && o.push({
    key: "libs",
    label: "Libraries",
    values: t.libs.map((s) => s.name ? `${s.name} — ${s.url}` : s.url)
  }), t.apps.required.length && o.push({
    key: "apps.required",
    label: "Nexus apps · required",
    values: t.apps.required.map(q)
  }), t.apps.optional.length && o.push({
    key: "apps.optional",
    label: "Nexus apps · optional",
    values: t.apps.optional.map(q)
  }), o;
}
function ae(e, t = "Canvas") {
  return e && e.name || t;
}
function ie(e) {
  return e ? e.kind === "mini-app" ? "mini-app" : "markdown" : "";
}
function oe(e) {
  return e ? e.kind === "mini-app" ? e.revisionNo : e.file.revisionNo ?? 0 : 0;
}
function I(e) {
  return e <= 0 ? "No errors" : e === 1 ? "1 error" : `${e} errors`;
}
function se(e) {
  if (e.kind === "markdown")
    return [
      `Help me edit the canvas "${e.name}" (markdown).`,
      "Use anx.storage.file.read-text to read it and anx.storage.file.apply-edits to apply changes.",
      "Make a minimal, targeted edit and explain what you changed."
    ].join(" ");
  const t = e.manifest.entry ?? "index.html";
  return [
    `Help me edit the canvas "${e.name}" (mini-app folder).`,
    `Entry: ${t}. Manifest commands: ${P(e.manifest).filter((o) => o.key.startsWith("commands")).flatMap((o) => o.values).join(", ") || "none declared"}.`,
    "Read files with anx.storage.file.read-text and patch them with anx.storage.file.apply-edits.",
    "Keep the manifest permissions minimal and do not remove existing functionality."
  ].join(" ");
}
function le(e) {
  return e === "light" ? {
    bg: "#ffffff",
    panel: "#f6f8fa",
    border: "#d7dee6",
    text: "#1f2933",
    muted: "#646f7c",
    accent: "#0b6bcb",
    danger: "#b42318"
  } : {
    bg: "#0e1318",
    panel: "#141b22",
    border: "#24303b",
    text: "#e8eef6",
    muted: "#93a1b0",
    accent: "#5aa9ff",
    danger: "#ff7b72"
  };
}
function de(e) {
  return [e.workspaceId ?? "", e.folderId ?? "", e.fileId ?? "", e.name ?? ""].join("|");
}
function fe({
  command: e,
  canvas: t,
  theme: o = "dark",
  renderMarkdown: s,
  onEditWithAi: $,
  onClose: S,
  onError: g,
  compact: B = !1,
  className: N,
  style: D
}) {
  const a = T(() => le(o), [o]), [n, M] = f(null), [j, E] = f(null), [y, L] = f(!0), [K, G] = f(!1), [O, U] = f(!1), [, m] = f(0), u = w(new _()), R = w(null), z = w(null), V = de(t), v = C(async () => {
    L(!0), E(null), u.current.clear(), m((r) => r + 1);
    try {
      const r = await ee(e, t);
      M(r);
    } catch (r) {
      const d = r instanceof Error ? r : new Error(String(r ?? "Canvas failed to load"));
      E(d.message), g == null || g(d);
    } finally {
      L(!1);
    }
  }, [e, V]);
  H(() => {
    v();
  }, [v]), H(() => {
    const r = (d) => {
      const b = z.current;
      b && b.handleMessage(d).then(() => m((Y) => Y + 1));
    };
    return window.addEventListener("message", r), () => window.removeEventListener("message", r);
  }, []);
  const W = T(() => !n || n.kind !== "mini-app" ? "" : ne(n.manifest, { html: n.html, css: n.css, js: n.js }), [n]), A = C(() => {
    var r;
    !n || n.kind !== "mini-app" || (z.current = te({
      manifest: n.manifest,
      target: ((r = R.current) == null ? void 0 : r.contentWindow) ?? null,
      errors: u.current,
      host: {
        command: (d, b) => e.send(d, b)
      },
      onReady: () => m((d) => d + 1)
    }));
  }, [n, e]), c = u.current.count(), x = n && n.kind === "mini-app" ? P(n.manifest) : [], k = ae(n, t.name ? re(t.name) : "Canvas"), F = C(async () => {
    const r = u.current.toText();
    try {
      await navigator.clipboard.writeText(r);
    } catch {
    }
  }, []), J = {
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    height: B ? 320 : "100%",
    background: a.bg,
    color: a.text,
    border: `1px solid ${a.border}`,
    borderRadius: 10,
    overflow: "hidden",
    ...D
  }, Q = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 10px",
    borderBottom: `1px solid ${a.border}`,
    background: a.panel,
    fontSize: 12
  }, p = {
    font: "inherit",
    fontSize: 11,
    color: a.text,
    background: "transparent",
    border: `1px solid ${a.border}`,
    borderRadius: 6,
    padding: "2px 8px",
    cursor: "pointer"
  }, X = {
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 0.4,
    color: a.muted,
    border: `1px solid ${a.border}`,
    borderRadius: 999,
    padding: "1px 7px"
  }, h = { color: a.muted, fontSize: 12 };
  return /* @__PURE__ */ l("section", { className: N, style: J, "aria-label": `Canvas: ${k}`, children: [
    /* @__PURE__ */ l("header", { style: Q, children: [
      /* @__PURE__ */ i("strong", { style: { fontSize: 12, flex: "0 1 auto", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: k }),
      n ? /* @__PURE__ */ i("span", { style: X, children: ie(n) }) : null,
      n ? /* @__PURE__ */ l("span", { style: h, children: [
        "rev ",
        oe(n)
      ] }) : null,
      /* @__PURE__ */ i("span", { style: { flex: 1 } }),
      n && n.kind === "mini-app" && x.length ? /* @__PURE__ */ i("button", { type: "button", style: p, onClick: () => G((r) => !r), children: "Data access" }) : null,
      /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          style: { ...p, color: c ? a.danger : a.text },
          onClick: () => U((r) => !r),
          title: "Canvas errors (copy and paste into agent chat)",
          children: I(c)
        }
      ),
      $ && n ? /* @__PURE__ */ i("button", { type: "button", style: p, onClick: () => $(se(n), n), children: "Edit with AI" }) : null,
      /* @__PURE__ */ i("button", { type: "button", style: p, onClick: () => void v(), disabled: y, children: y ? "Loading…" : "Reload" }),
      S ? /* @__PURE__ */ i("button", { type: "button", style: p, onClick: S, "aria-label": "Close canvas", children: "✕" }) : null
    ] }),
    K && x.length ? /* @__PURE__ */ l("div", { style: { padding: "8px 10px", borderBottom: `1px solid ${a.border}`, background: a.panel }, children: [
      /* @__PURE__ */ i("p", { style: { ...h, margin: "0 0 6px" }, children: "This canvas declares access to:" }),
      /* @__PURE__ */ i("ul", { style: { margin: 0, paddingLeft: 16, fontSize: 12, lineHeight: 1.5 }, children: x.map((r) => /* @__PURE__ */ l("li", { children: [
        /* @__PURE__ */ l("strong", { children: [
          r.label,
          ":"
        ] }),
        " ",
        r.values.join(", ")
      ] }, r.key)) })
    ] }) : null,
    O ? /* @__PURE__ */ l("div", { style: { padding: "8px 10px", borderBottom: `1px solid ${a.border}`, background: a.panel }, children: [
      /* @__PURE__ */ l("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }, children: [
        /* @__PURE__ */ i("strong", { style: { fontSize: 12 }, children: I(c) }),
        /* @__PURE__ */ i("button", { type: "button", style: p, onClick: () => void F(), disabled: !c, children: "Copy errors" }),
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            style: p,
            onClick: () => {
              u.current.clear(), m((r) => r + 1);
            },
            disabled: !c,
            children: "Clear"
          }
        )
      ] }),
      /* @__PURE__ */ i(
        "pre",
        {
          style: {
            margin: 0,
            maxHeight: 160,
            overflow: "auto",
            fontSize: 11,
            color: c ? a.danger : a.muted,
            whiteSpace: "pre-wrap"
          },
          children: c ? u.current.toText() : "No errors in this canvas."
        }
      )
    ] }) : null,
    /* @__PURE__ */ l("div", { style: { flex: 1, minHeight: 0, position: "relative", overflow: "auto" }, children: [
      y && !n ? /* @__PURE__ */ i("p", { style: { padding: 16, ...h }, children: "Loading canvas…" }) : null,
      j ? /* @__PURE__ */ i("p", { style: { padding: 16, color: a.danger, fontSize: 12 }, role: "alert", children: j }) : null,
      (n == null ? void 0 : n.kind) === "markdown" ? /* @__PURE__ */ l("div", { style: { padding: 16, fontSize: 13, lineHeight: 1.6 }, children: [
        n.truncated ? /* @__PURE__ */ i("p", { style: { ...h, marginTop: 0 }, children: "Preview truncated — open the file to see all of it." }) : null,
        s ? s(n.content) : /* @__PURE__ */ i("pre", { style: { whiteSpace: "pre-wrap" }, children: n.content })
      ] }) : null,
      (n == null ? void 0 : n.kind) === "mini-app" ? /* @__PURE__ */ i(
        "iframe",
        {
          ref: R,
          title: `Canvas: ${k}`,
          sandbox: "allow-scripts",
          srcDoc: W,
          onLoad: A,
          style: { width: "100%", height: "100%", border: 0, background: "#fff" }
        }
      ) : null
    ] })
  ] });
}
export {
  fe as CanvasViewer,
  se as buildCanvasEditPrompt,
  I as canvasErrorSummary,
  ie as canvasKindLabel,
  P as canvasPermissionRows,
  oe as canvasRevision,
  ae as canvasTitle
};
