import { jsxs as l, jsx as o } from "react/jsx-runtime";
import { useMemo as T, useState as f, useRef as C, useCallback as $, useEffect as H } from "react";
import { describeCanvasPermissions as ee, CanvasErrorCollector as ne, loadCanvasDocument as te, buildCanvasSrcdoc as re, createCanvasHostBridge as ae, canvasLabel as ie } from "@nexus/canvas";
function q(e) {
  const t = e.tools === "all" ? "all tools" : (e.tools ?? []).join(", "), s = (e.capabilities ?? []).join(", "), a = [t ? `tools: ${t}` : "", s ? `capabilities: ${s}` : ""].filter(Boolean).join("; ");
  return `${e.clientId}${a ? ` — ${a}` : ""}${e.reason ? ` (${e.reason})` : ""}`;
}
function N(e) {
  const t = ee(e), s = [];
  return t.requiredCommands.length && s.push({ key: "commands.required", label: "Commands · required", values: t.requiredCommands }), t.optionalCommands.length && s.push({ key: "commands.optional", label: "Commands · optional", values: t.optionalCommands }), t.http.length && s.push({
    key: "http",
    label: "HTTP origins",
    values: t.http.map(
      (a) => `${a.origin} (${(a.methods ?? ["GET"]).join(", ")})${a.reason ? ` — ${a.reason}` : ""}`
    )
  }), t.clientEvents.length && s.push({ key: "events", label: "Client events", values: t.clientEvents }), t.libs.length && s.push({
    key: "libs",
    label: "Libraries",
    values: t.libs.map((a) => a.name ? `${a.name} — ${a.url}` : a.url)
  }), t.apps.required.length && s.push({
    key: "apps.required",
    label: "Nexus apps · required",
    values: t.apps.required.map(q)
  }), t.apps.optional.length && s.push({
    key: "apps.optional",
    label: "Nexus apps · optional",
    values: t.apps.optional.map(q)
  }), s;
}
function oe(e, t = "Canvas") {
  return e && e.name || t;
}
function se(e) {
  return e ? e.kind === "mini-app" ? "mini-app" : "markdown" : "";
}
function le(e) {
  return e ? e.kind === "mini-app" ? e.revisionNo : e.file.revisionNo ?? 0 : 0;
}
function P(e) {
  return e <= 0 ? "No errors" : e === 1 ? "1 error" : `${e} errors`;
}
function B(e) {
  if (e.kind === "markdown")
    return [
      `Help me edit the canvas "${e.name}" (markdown).`,
      `fileId: ${e.file.fileId}.`,
      "Read it with anx.storage.file.read-text, then apply changes with anx.storage.file.apply-edits (pass ifMatchRevision from the read).",
      "Make a minimal, targeted edit and explain what you changed."
    ].join(" ");
  const t = e.manifest.entry ?? "index.html", s = N(e.manifest).filter((a) => a.key.startsWith("commands")).flatMap((a) => a.values).join(", ") || "none declared";
  return [
    `Help me edit the canvas "${e.name}" (mini-app folder).`,
    `folderId: ${e.folderId}${e.workspaceId ? `, workspaceId: ${e.workspaceId}` : ""}.`,
    `Entry: ${t}. Manifest commands: ${s}.`,
    "List the folder with anx.storage.bucket.list-files, read files with anx.storage.file.read-text and patch them with anx.storage.file.apply-edits.",
    "Keep the manifest permissions minimal and do not remove existing functionality."
  ].join(" ");
}
function de(e) {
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
function ce(e) {
  return [e.workspaceId ?? "", e.folderId ?? "", e.fileId ?? "", e.name ?? ""].join("|");
}
function me({
  command: e,
  canvas: t,
  theme: s = "dark",
  renderMarkdown: a,
  onEditWithAi: S,
  renderEditAction: g,
  onClose: I,
  onError: y,
  compact: D = !1,
  className: M,
  style: K
}) {
  const i = T(() => de(s), [s]), [n, G] = f(null), [j, L] = f(null), [v, R] = f(!0), [O, V] = f(!1), [W, F] = f(!1), [, m] = f(0), u = C(new ne()), E = C(null), z = C(null), J = ce(t), x = $(async () => {
    R(!0), L(null), u.current.clear(), m((r) => r + 1);
    try {
      const r = await te(e, t);
      G(r);
    } catch (r) {
      const d = r instanceof Error ? r : new Error(String(r ?? "Canvas failed to load"));
      L(d.message), y == null || y(d);
    } finally {
      R(!1);
    }
  }, [e, J]);
  H(() => {
    x();
  }, [x]), H(() => {
    const r = (d) => {
      const b = z.current;
      b && b.handleMessage(d).then(() => m((A) => A + 1));
    };
    return window.addEventListener("message", r), () => window.removeEventListener("message", r);
  }, []);
  const Q = T(() => !n || n.kind !== "mini-app" ? "" : re(n.manifest, { html: n.html, css: n.css, js: n.js }), [n]), U = $(() => {
    var r;
    !n || n.kind !== "mini-app" || (z.current = ae({
      manifest: n.manifest,
      target: ((r = E.current) == null ? void 0 : r.contentWindow) ?? null,
      errors: u.current,
      host: {
        command: (d, b) => e.send(d, b)
      },
      onReady: () => m((d) => d + 1)
    }));
  }, [n, e]), c = u.current.count(), k = n && n.kind === "mini-app" ? N(n.manifest) : [], w = oe(n, t.name ? ie(t.name) : "Canvas"), X = $(async () => {
    const r = u.current.toText();
    try {
      await navigator.clipboard.writeText(r);
    } catch {
    }
  }, []), Y = {
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    height: D ? 320 : "100%",
    background: i.bg,
    color: i.text,
    border: `1px solid ${i.border}`,
    borderRadius: 10,
    overflow: "hidden",
    ...K
  }, Z = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 10px",
    borderBottom: `1px solid ${i.border}`,
    background: i.panel,
    fontSize: 12
  }, p = {
    font: "inherit",
    fontSize: 11,
    color: i.text,
    background: "transparent",
    border: `1px solid ${i.border}`,
    borderRadius: 6,
    padding: "2px 8px",
    cursor: "pointer"
  }, _ = {
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 0.4,
    color: i.muted,
    border: `1px solid ${i.border}`,
    borderRadius: 999,
    padding: "1px 7px"
  }, h = { color: i.muted, fontSize: 12 };
  return /* @__PURE__ */ l("section", { className: M, style: Y, "aria-label": `Canvas: ${w}`, children: [
    /* @__PURE__ */ l("header", { style: Z, children: [
      /* @__PURE__ */ o("strong", { style: { fontSize: 12, flex: "0 1 auto", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: w }),
      n ? /* @__PURE__ */ o("span", { style: _, children: se(n) }) : null,
      n ? /* @__PURE__ */ l("span", { style: h, children: [
        "rev ",
        le(n)
      ] }) : null,
      /* @__PURE__ */ o("span", { style: { flex: 1 } }),
      n && n.kind === "mini-app" && k.length ? /* @__PURE__ */ o("button", { type: "button", style: p, onClick: () => V((r) => !r), children: "Data access" }) : null,
      /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          style: { ...p, color: c ? i.danger : i.text },
          onClick: () => F((r) => !r),
          title: "Canvas errors (copy and paste into agent chat)",
          children: P(c)
        }
      ),
      g && n ? g({ prompt: B(n), document: n }) : null,
      !g && S && n ? /* @__PURE__ */ o("button", { type: "button", style: p, onClick: () => S(B(n), n), children: "Edit with AI" }) : null,
      /* @__PURE__ */ o("button", { type: "button", style: p, onClick: () => void x(), disabled: v, children: v ? "Loading…" : "Reload" }),
      I ? /* @__PURE__ */ o("button", { type: "button", style: p, onClick: I, "aria-label": "Close canvas", children: "✕" }) : null
    ] }),
    O && k.length ? /* @__PURE__ */ l("div", { style: { padding: "8px 10px", borderBottom: `1px solid ${i.border}`, background: i.panel }, children: [
      /* @__PURE__ */ o("p", { style: { ...h, margin: "0 0 6px" }, children: "This canvas declares access to:" }),
      /* @__PURE__ */ o("ul", { style: { margin: 0, paddingLeft: 16, fontSize: 12, lineHeight: 1.5 }, children: k.map((r) => /* @__PURE__ */ l("li", { children: [
        /* @__PURE__ */ l("strong", { children: [
          r.label,
          ":"
        ] }),
        " ",
        r.values.join(", ")
      ] }, r.key)) })
    ] }) : null,
    W ? /* @__PURE__ */ l("div", { style: { padding: "8px 10px", borderBottom: `1px solid ${i.border}`, background: i.panel }, children: [
      /* @__PURE__ */ l("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }, children: [
        /* @__PURE__ */ o("strong", { style: { fontSize: 12 }, children: P(c) }),
        /* @__PURE__ */ o("button", { type: "button", style: p, onClick: () => void X(), disabled: !c, children: "Copy errors" }),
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
            color: c ? i.danger : i.muted,
            whiteSpace: "pre-wrap"
          },
          children: c ? u.current.toText() : "No errors in this canvas."
        }
      )
    ] }) : null,
    /* @__PURE__ */ l("div", { style: { flex: 1, minHeight: 0, position: "relative", overflow: "auto" }, children: [
      v && !n ? /* @__PURE__ */ o("p", { style: { padding: 16, ...h }, children: "Loading canvas…" }) : null,
      j ? /* @__PURE__ */ o("p", { style: { padding: 16, color: i.danger, fontSize: 12 }, role: "alert", children: j }) : null,
      (n == null ? void 0 : n.kind) === "markdown" ? /* @__PURE__ */ l("div", { style: { padding: 16, fontSize: 13, lineHeight: 1.6 }, children: [
        n.truncated ? /* @__PURE__ */ o("p", { style: { ...h, marginTop: 0 }, children: "Preview truncated — open the file to see all of it." }) : null,
        a ? a(n.content) : /* @__PURE__ */ o("pre", { style: { whiteSpace: "pre-wrap" }, children: n.content })
      ] }) : null,
      (n == null ? void 0 : n.kind) === "mini-app" ? /* @__PURE__ */ o(
        "iframe",
        {
          ref: E,
          title: `Canvas: ${w}`,
          sandbox: "allow-scripts",
          srcDoc: Q,
          onLoad: U,
          style: { width: "100%", height: "100%", border: 0, background: "#fff" }
        }
      ) : null
    ] })
  ] });
}
export {
  me as CanvasViewer,
  B as buildCanvasEditPrompt,
  P as canvasErrorSummary,
  se as canvasKindLabel,
  N as canvasPermissionRows,
  le as canvasRevision,
  oe as canvasTitle
};
