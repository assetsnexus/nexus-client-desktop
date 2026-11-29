import { jsxs as l, jsx as o } from "react/jsx-runtime";
import { useMemo as z, useState as f, useRef as w, useCallback as C, useEffect as T } from "react";
import { describeCanvasPermissions as Z, CanvasErrorCollector as _, loadCanvasDocument as ee, buildCanvasSrcdoc as ne, createCanvasHostBridge as te, canvasLabel as re } from "@nexus/canvas";
function H(e) {
  const t = e.tools === "all" ? "all tools" : (e.tools ?? []).join(", "), s = (e.capabilities ?? []).join(", "), i = [t ? `tools: ${t}` : "", s ? `capabilities: ${s}` : ""].filter(Boolean).join("; ");
  return `${e.clientId}${i ? ` — ${i}` : ""}${e.reason ? ` (${e.reason})` : ""}`;
}
function P(e) {
  const t = Z(e), s = [];
  return t.requiredCommands.length && s.push({ key: "commands.required", label: "Commands · required", values: t.requiredCommands }), t.optionalCommands.length && s.push({ key: "commands.optional", label: "Commands · optional", values: t.optionalCommands }), t.http.length && s.push({
    key: "http",
    label: "HTTP origins",
    values: t.http.map(
      (i) => `${i.origin} (${(i.methods ?? ["GET"]).join(", ")})${i.reason ? ` — ${i.reason}` : ""}`
    )
  }), t.clientEvents.length && s.push({ key: "events", label: "Client events", values: t.clientEvents }), t.libs.length && s.push({
    key: "libs",
    label: "Libraries",
    values: t.libs.map((i) => i.name ? `${i.name} — ${i.url}` : i.url)
  }), t.apps.required.length && s.push({
    key: "apps.required",
    label: "Nexus apps · required",
    values: t.apps.required.map(H)
  }), t.apps.optional.length && s.push({
    key: "apps.optional",
    label: "Nexus apps · optional",
    values: t.apps.optional.map(H)
  }), s;
}
function ie(e, t = "Canvas") {
  return e && e.name || t;
}
function ae(e) {
  return e ? e.kind === "mini-app" ? "mini-app" : "markdown" : "";
}
function oe(e) {
  return e ? e.kind === "mini-app" ? e.revisionNo : e.file.revisionNo ?? 0 : 0;
}
function q(e) {
  return e <= 0 ? "No errors" : e === 1 ? "1 error" : `${e} errors`;
}
function se(e) {
  if (e.kind === "markdown")
    return [
      `Help me edit the canvas "${e.name}" (markdown).`,
      `fileId: ${e.file.fileId}.`,
      "Read it with anx.storage.file.read-text, then apply changes with anx.storage.file.apply-edits (pass ifMatchRevision from the read).",
      "Make a minimal, targeted edit and explain what you changed."
    ].join(" ");
  const t = e.manifest.entry ?? "index.html", s = P(e.manifest).filter((i) => i.key.startsWith("commands")).flatMap((i) => i.values).join(", ") || "none declared";
  return [
    `Help me edit the canvas "${e.name}" (mini-app folder).`,
    `folderId: ${e.folderId}${e.workspaceId ? `, workspaceId: ${e.workspaceId}` : ""}.`,
    `Entry: ${t}. Manifest commands: ${s}.`,
    "List the folder with anx.storage.bucket.list-files, read files with anx.storage.file.read-text and patch them with anx.storage.file.apply-edits.",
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
  theme: s = "dark",
  renderMarkdown: i,
  onEditWithAi: $,
  onClose: S,
  onError: g,
  compact: B = !1,
  className: N,
  style: D
}) {
  const a = z(() => le(s), [s]), [n, M] = f(null), [I, j] = f(null), [y, E] = f(!0), [K, G] = f(!1), [O, V] = f(!1), [, m] = f(0), u = w(new _()), L = w(null), R = w(null), W = de(t), v = C(async () => {
    E(!0), j(null), u.current.clear(), m((r) => r + 1);
    try {
      const r = await ee(e, t);
      M(r);
    } catch (r) {
      const d = r instanceof Error ? r : new Error(String(r ?? "Canvas failed to load"));
      j(d.message), g == null || g(d);
    } finally {
      E(!1);
    }
  }, [e, W]);
  T(() => {
    v();
  }, [v]), T(() => {
    const r = (d) => {
      const b = R.current;
      b && b.handleMessage(d).then(() => m((Y) => Y + 1));
    };
    return window.addEventListener("message", r), () => window.removeEventListener("message", r);
  }, []);
  const A = z(() => !n || n.kind !== "mini-app" ? "" : ne(n.manifest, { html: n.html, css: n.css, js: n.js }), [n]), F = C(() => {
    var r;
    !n || n.kind !== "mini-app" || (R.current = te({
      manifest: n.manifest,
      target: ((r = L.current) == null ? void 0 : r.contentWindow) ?? null,
      errors: u.current,
      host: {
        command: (d, b) => e.send(d, b)
      },
      onReady: () => m((d) => d + 1)
    }));
  }, [n, e]), c = u.current.count(), x = n && n.kind === "mini-app" ? P(n.manifest) : [], k = ie(n, t.name ? re(t.name) : "Canvas"), J = C(async () => {
    const r = u.current.toText();
    try {
      await navigator.clipboard.writeText(r);
    } catch {
    }
  }, []), Q = {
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
  }, U = {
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
  return /* @__PURE__ */ l("section", { className: N, style: Q, "aria-label": `Canvas: ${k}`, children: [
    /* @__PURE__ */ l("header", { style: U, children: [
      /* @__PURE__ */ o("strong", { style: { fontSize: 12, flex: "0 1 auto", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: k }),
      n ? /* @__PURE__ */ o("span", { style: X, children: ae(n) }) : null,
      n ? /* @__PURE__ */ l("span", { style: h, children: [
        "rev ",
        oe(n)
      ] }) : null,
      /* @__PURE__ */ o("span", { style: { flex: 1 } }),
      n && n.kind === "mini-app" && x.length ? /* @__PURE__ */ o("button", { type: "button", style: p, onClick: () => G((r) => !r), children: "Data access" }) : null,
      /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          style: { ...p, color: c ? a.danger : a.text },
          onClick: () => V((r) => !r),
          title: "Canvas errors (copy and paste into agent chat)",
          children: q(c)
        }
      ),
      $ && n ? /* @__PURE__ */ o("button", { type: "button", style: p, onClick: () => $(se(n), n), children: "Edit with AI" }) : null,
      /* @__PURE__ */ o("button", { type: "button", style: p, onClick: () => void v(), disabled: y, children: y ? "Loading…" : "Reload" }),
      S ? /* @__PURE__ */ o("button", { type: "button", style: p, onClick: S, "aria-label": "Close canvas", children: "✕" }) : null
    ] }),
    K && x.length ? /* @__PURE__ */ l("div", { style: { padding: "8px 10px", borderBottom: `1px solid ${a.border}`, background: a.panel }, children: [
      /* @__PURE__ */ o("p", { style: { ...h, margin: "0 0 6px" }, children: "This canvas declares access to:" }),
      /* @__PURE__ */ o("ul", { style: { margin: 0, paddingLeft: 16, fontSize: 12, lineHeight: 1.5 }, children: x.map((r) => /* @__PURE__ */ l("li", { children: [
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
        /* @__PURE__ */ o("strong", { style: { fontSize: 12 }, children: q(c) }),
        /* @__PURE__ */ o("button", { type: "button", style: p, onClick: () => void J(), disabled: !c, children: "Copy errors" }),
        /* @__PURE__ */ o(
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
      /* @__PURE__ */ o(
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
      y && !n ? /* @__PURE__ */ o("p", { style: { padding: 16, ...h }, children: "Loading canvas…" }) : null,
      I ? /* @__PURE__ */ o("p", { style: { padding: 16, color: a.danger, fontSize: 12 }, role: "alert", children: I }) : null,
      (n == null ? void 0 : n.kind) === "markdown" ? /* @__PURE__ */ l("div", { style: { padding: 16, fontSize: 13, lineHeight: 1.6 }, children: [
        n.truncated ? /* @__PURE__ */ o("p", { style: { ...h, marginTop: 0 }, children: "Preview truncated — open the file to see all of it." }) : null,
        i ? i(n.content) : /* @__PURE__ */ o("pre", { style: { whiteSpace: "pre-wrap" }, children: n.content })
      ] }) : null,
      (n == null ? void 0 : n.kind) === "mini-app" ? /* @__PURE__ */ o(
        "iframe",
        {
          ref: L,
          title: `Canvas: ${k}`,
          sandbox: "allow-scripts",
          srcDoc: A,
          onLoad: F,
          style: { width: "100%", height: "100%", border: 0, background: "#fff" }
        }
      ) : null
    ] })
  ] });
}
export {
  fe as CanvasViewer,
  se as buildCanvasEditPrompt,
  q as canvasErrorSummary,
  ae as canvasKindLabel,
  P as canvasPermissionRows,
  oe as canvasRevision,
  ie as canvasTitle
};
